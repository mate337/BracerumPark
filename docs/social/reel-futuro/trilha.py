"""Trilha original do reel (sintetizada aqui — sem direitos de terceiros) + efeitos sonoros.

Lê eventos.json (gerado pelo render.js a partir do index.html) e grava trilha.wav (48 kHz, estéreo).
Música em Ré maior, um compasso por tema (3,6 s = 66,7 BPM), acorde muda quando o tema chega ao centro:
  pad quente · baixo · arpejo de piano elétrico · bumbo/shaker/estalo entrando aos poucos.
Efeitos: whoosh em cada passagem (da direita para a esquerda, como a fileira), clique suave a cada troca
de foto no cartão do centro, subida + impacto no fade para o preto e um sino quando o logo aparece.

  python3 docs/social/reel-futuro/trilha.py   (precisa de numpy e scipy)
"""
import json, os
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io import wavfile

AQUI = os.path.dirname(os.path.abspath(__file__))
EV = json.load(open(os.path.join(AQUI, 'eventos.json')))
SR = 48000
DUR = EV['DURACAO']
NS = int(DUR * SR) + SR
rng = np.random.default_rng(7)

def hz(m): return 440.0 * 2 ** ((m - 69) / 12)
def S(t): return int(round(t * SR))
def env_adsr(n, a, r, sustain=1.0):
    e = np.ones(n) * sustain
    na, nr = min(n, int(a * SR)), min(n, int(r * SR))
    if na: e[:na] = np.linspace(0, sustain, na) ** 1.6
    if nr: e[-nr:] *= np.linspace(1, 0, nr) ** 1.4
    return e
def add(buf, x, t, pan=0.0, g=1.0):
    """soma mono x em buf estéreo a partir de t, com pan (-1 esq … 1 dir)."""
    i = S(t)
    if i >= len(buf): return
    x = x[: len(buf) - i]
    l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    buf[i:i + len(x), 0] += x * l * g
    buf[i:i + len(x), 1] += x * r * g
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], 'band', fs=SR, output='sos'), x)

def reverb(st, seg=2.8, decay=0.75, lpf=6000):
    n = int(seg * SR); t = np.arange(n) / SR
    out = np.zeros((len(st) + n - 1, 2))
    for c in range(2):
        ir = rng.standard_normal(n) * np.exp(-t / decay * 3)
        ir = lp(ir, lpf); ir[: int(0.012 * SR)] *= np.linspace(0, 1, int(0.012 * SR))
        ir /= np.sqrt(np.sum(ir ** 2))
        out[:, c] = fftconvolve(st[:, c], ir)
    return out[: len(st)]

# ---------------------------------------------------------------- harmonia
T0, STEP, N = EV['T0'], EV['STEP'], EV['N']
T_FADE, FADE, FECHO = EV['T_FADE'], EV['FADE'], EV['FECHO']
BEAT = STEP / 4
PAD = {  # voicings
    'D':  [50, 57, 64, 66, 69], 'Bm': [47, 54, 62, 64, 69],
    'G':  [43, 50, 59, 62, 66], 'A':  [45, 52, 57, 62, 64], 'A3': [45, 52, 57, 61, 64],
    'Dfim': [38, 50, 57, 64, 66, 69, 73],
}
BAIXO = {'D': 38, 'Bm': 35, 'G': 31, 'A': 33}
ARP = {'D': [62, 66, 69, 74], 'Bm': [59, 62, 66, 71], 'G': [62, 66, 67, 71], 'A': [62, 64, 69, 74], 'A3': [61, 64, 69, 73]}
CICLO = ['D', 'Bm', 'G', 'A']

def pad_nota(m, dur, det=0.0):
    t = np.arange(int(dur * SR)) / SR
    f = hz(m) * 2 ** (det / 1200)
    vib = 1 + 0.0018 * np.sin(2 * np.pi * 4.7 * t + rng.random() * 6)
    ph = 2 * np.pi * np.cumsum(f * vib) / SR
    x = sum(np.sin(k * ph + rng.random()) / k ** 1.7 for k in range(1, 9))
    return x

musica = np.zeros((NS, 2))
pads = np.zeros((NS, 2))

def acorde(nome, t, dur, g=0.043, ataque=1.1, solta=1.6):
    for m in PAD[nome]:
        n = int((dur + solta) * SR)
        for c, det in ((0, -5), (1, 5)):
            x = pad_nota(m, dur + solta, det) * env_adsr(n, ataque, solta)
            i = S(t); q = min(n, NS - i)
            pads[i:i + q, c] += x[:q] * g

# introdução: Sol subindo até a chegada do primeiro tema
acorde('G', 0.0, T0, g=0.032, ataque=2.0)
for k in range(N):
    t = T0 + k * STEP
    nome = CICLO[k % 4]
    if nome == 'A':                       # suspensão resolve na metade do compasso
        acorde('A', t, STEP / 2 + 0.2); acorde('A3', t + STEP / 2, STEP / 2)
    else:
        acorde(nome, t, STEP)
# fecho: Ré cheio quando o logo aparece
acorde('Dfim', FECHO, DUR - FECHO, g=0.036, ataque=0.25, solta=3.2)

# corte do pad no fade: abafa a harmonia do último compasso enquanto escurece
cut = np.ones(NS)
a, b = S(T_FADE), S(FECHO)
cut[a:b] = np.linspace(1, 0.25, b - a); cut[b:] = 1
pads *= cut[:, None]
musica += lp(pads.T, 5200).T

# baixo
def baixo_nota(m, dur, g):
    t = np.arange(int(dur * SR)) / SR
    f = hz(m)
    x = np.sin(2 * np.pi * f * t) + 0.45 * np.sin(4 * np.pi * f * t) + 0.18 * np.sin(6 * np.pi * f * t)
    return x * np.exp(-t / 0.9) * env_adsr(len(t), 0.015, 0.15) * g
for k in range(N):
    t = T0 + k * STEP
    if t >= T_FADE: break
    g = 0.17 if k < 2 else 0.27
    m = BAIXO[CICLO[k % 4]]
    add(musica, baixo_nota(m, 1.6, g), t)
    add(musica, baixo_nota(m, 1.2, g * 0.7), t + 2 * BEAT)
    if k >= 2: add(musica, baixo_nota(m + 12, 0.6, g * 0.35), t + 3.5 * BEAT)

# arpejo de piano elétrico (FM leve), de colcheia em colcheia, a partir do 2º tema
arp_bus = np.zeros((NS, 2))
def ep(m, g, dur=1.1):
    t = np.arange(int(dur * SR)) / SR
    f = hz(m)
    mod = 1.4 * np.exp(-t / 0.18) * np.sin(2 * np.pi * f * t)
    x = np.sin(2 * np.pi * f * t + mod) + 0.12 * np.sin(2 * np.pi * 4 * f * t) * np.exp(-t / 0.08)
    return x * np.exp(-t / 0.42) * env_adsr(len(t), 0.004, 0.2) * g
PADRAO = [0, 2, 1, 3, 2, 1, 3, 2]
for k in range(1, N):
    t0 = T0 + k * STEP
    nome = CICLO[k % 4]
    for j in range(8):
        t = t0 + j * BEAT / 2
        if t >= T_FADE - 0.2: break
        acc = 'A3' if (nome == 'A' and j >= 4) else nome
        m = ARP[acc][PADRAO[j]] + (12 if (k >= 5 and j % 4 == 3) else 0)
        g = (0.2 if j % 2 == 0 else 0.14) * (0.7 if k < 3 else 1.0)
        add(arp_bus, ep(m, g), t, pan=0.35 if j % 2 else -0.35)
musica += arp_bus

# percussão
perc = np.zeros((NS, 2))
def bumbo(g):
    t = np.arange(int(0.45 * SR)) / SR
    f = 46 + 85 * np.exp(-t / 0.045)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.16)
    return x * g
def shaker(g):
    n = int(0.09 * SR); t = np.arange(n) / SR
    return hp(rng.standard_normal(n), 6500) * np.exp(-t / 0.018) * env_adsr(n, 0.006, 0.02) * g
def estalo(g):
    n = int(0.25 * SR); t = np.arange(n) / SR
    x = bp(rng.standard_normal(n), 1200, 5200) * np.exp(-t / 0.035)
    return x * g
for k in range(2, N):
    t0 = T0 + k * STEP
    for b in range(4):
        t = t0 + b * BEAT
        if t >= T_FADE: break
        if b in (0, 2): add(perc, bumbo(0.44 if k > 2 else 0.3), t)
        if k >= 5 and b in (1, 3): add(perc, estalo(0.12), t, pan=0.1)
        if k >= 4:
            for s in range(2):
                add(perc, shaker(0.065 if s == 0 else 0.042), t + s * BEAT / 2 + 0.01, pan=0.45)
musica += perc

# ---------------------------------------------------------------- efeitos
sfx = np.zeros((NS, 2))
def whoosh(pico, antes=1.0, depois=0.8, g=0.22, f0=350, f1=2600):
    """ruído com banda que sobe até o pico de velocidade da fileira e desce; vai da direita para a esquerda."""
    n = int((antes + depois) * SR); t = np.arange(n) / SR
    k = np.clip(t / antes, 0, 1); d = np.clip((t - antes) / depois, 0, 1)
    env = np.where(t < antes, k ** 2.2, (1 - d) ** 1.8)
    fc = np.where(t < antes, f0 + (f1 - f0) * k ** 1.5, f1 - (f1 - f0) * 0.6 * d)
    x = rng.standard_normal(n)
    # filtro de estado variável, passa-banda com centro móvel
    y = np.zeros(n); low = band = 0.0; q = 0.9
    fcoef = 2 * np.sin(np.pi * np.minimum(fc, SR / 6) / SR)
    for i in range(n):
        high = x[i] - low - q * band
        band += fcoef[i] * high
        low += fcoef[i] * band
        y[i] = band
    y = y / (np.max(np.abs(y)) + 1e-9) * env
    i0 = S(pico - antes)
    pan = np.clip(1.0 - 1.6 * t / (antes + depois), -0.7, 0.9)
    L, R = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    m = min(n, NS - i0)
    sfx[i0:i0 + m, 0] += (y * L * g)[:m]; sfx[i0:i0 + m, 1] += (y * R * g)[:m]

whoosh(1.55, antes=1.2, depois=0.9, g=0.5)                    # a fileira entra
for c in EV['chegadas'][:-1]:
    whoosh(c + STEP / 2, g=0.7)                                  # cada passagem, no pico de velocidade

def clique(g, pan):
    n = int(0.16 * SR); t = np.arange(n) / SR
    x = hp(rng.standard_normal(n), 2500) * np.exp(-t / 0.006) * 0.6
    x += np.sin(2 * np.pi * 1850 * t) * np.exp(-t / 0.05) * 0.25 + np.sin(2 * np.pi * 2770 * t) * np.exp(-t / 0.03) * 0.12
    return x * g
for e in EV['trocas']:
    add(sfx, clique(0.32, np.clip(e['d'] * 1.5, -0.5, 0.5)), e['t'] + 0.06)

# subida no fade para o preto (ruído que abre) + impacto no logo + sino
n = S(FECHO) - S(T_FADE - 0.4); t = np.arange(n) / SR
sub = hp(rng.standard_normal(n), 900) * (t / t[-1]) ** 3
sub = lp(sub, 9000)
add(sfx, sub, T_FADE - 0.4, g=0.3)
def impacto():
    n = int(3.2 * SR); t = np.arange(n) / SR
    f = 38 + 60 * np.exp(-t / 0.08)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.9)
    x += lp(rng.standard_normal(n), 1800) * np.exp(-t / 0.12) * 0.35
    return x
add(sfx, impacto(), FECHO, g=0.42)
def sino(m, g, dur=4.5):
    t = np.arange(int(dur * SR)) / SR; f = hz(m)
    parc = [(1, 1, 1.6), (2.01, 0.45, 0.9), (3.0, 0.22, 0.6), (4.16, 0.15, 0.4), (5.43, 0.08, 0.25)]
    x = sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t / d) for r, a, d in parc)
    return x * env_adsr(len(t), 0.003, 0.5) * g
for j, m in enumerate([74, 78, 81, 85]):            # Ré maior com 7ª, em cascata
    add(sfx, sino(m, 0.12), FECHO + 0.06 + j * 0.11, pan=-0.3 + j * 0.2)
add(sfx, sino(86, 0.08), FECHO + 1.2 + 0.05, pan=0.2)  # quando entra "Acesse o link da bio."

# ---------------------------------------------------------------- mix
seco = musica + sfx
molhado = reverb(lp(musica.T, 7000).T * 0.6 + sfx * 0.45)
mix = seco + molhado * 0.32
# fade final e entrada suave
fo = np.ones(NS)
a, b = S(DUR - 2.2), S(DUR)
fo[a:b] = np.linspace(1, 0, b - a) ** 1.5; fo[b:] = 0
fo[: S(0.4)] = np.linspace(0, 1, S(0.4))
mix *= fo[:, None]
mix = mix[: S(DUR)]
mix = np.tanh(mix / np.max(np.abs(mix)) * 1.15) * 0.89          # cola leve e teto em -1 dBFS
wavfile.write(os.path.join(AQUI, 'trilha.wav'), SR, (mix * 32767).astype(np.int16))
print('trilha.wav', round(len(mix) / SR, 2), 's')
