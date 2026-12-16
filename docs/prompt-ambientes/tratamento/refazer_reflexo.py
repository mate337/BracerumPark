import sys, numpy as np
from PIL import Image, ImageFilter
src, out, W = sys.argv[1], sys.argv[2], int(sys.argv[3])  # W = linha d'água (px)
im = Image.open(src).convert('RGB'); a = np.asarray(im).astype(float)
H = a.shape[0]; n = H - W
top = a[W-n:W][::-1].copy()                      # cena acima da linha d'água, espelhada
# ondulação suave: desloca cada linha na horizontal, mais forte longe da margem
rows = np.arange(n); amp = 0.3 + 1.8*(rows/n)
shift = (amp*np.sin(rows/6.0) + 0.5*amp*np.sin(rows/13.0+1.3)).round().astype(int)
for i in range(n): top[i] = np.roll(top[i], shift[i], axis=0)
ref = Image.fromarray(top.astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.7))
ref = ref.filter(ImageFilter.BoxBlur(0)).resize((ref.width, ref.height//3)).resize((ref.width, ref.height))
r = np.asarray(ref).astype(float)
# água: escurece com a distância e puxa para o verde-azulado da própria água
agua = np.array([38, 64, 70.])
k = (0.92 - 0.20*(rows/n))[:,None,None]
mix = (0.08 + 0.20*(rows/n))[:,None,None]
r = (r*k)*(1-mix) + agua*mix
# brilho de céu na água perto do fundo da imagem (como na foto original)
b = a.copy(); b[W:] = r
# transição de 5 px na margem
for i in range(5):
    t = (i+1)/6; b[W+i] = a[W+i]*(1-t) + r[i]*t
Image.fromarray(np.clip(b,0,255).astype(np.uint8)).save(out, quality=95)
