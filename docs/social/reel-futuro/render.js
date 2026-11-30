// Gera o reel vertical (1080×1920, 30 fps, com trilha) a partir do index.html, quadro a quadro.
//   node docs/social/reel-futuro/render.js            → reel-futuro.mp4 ao lado deste arquivo
// Passos: eventos.json (linha do tempo) → trilha.py (música + efeitos, trilha.wav) → quadros → MP4 com áudio.
// Precisa de: Helvetica, ou a Nimbus Sans (apt install fonts-urw-base35); python3 com numpy e scipy; ffmpeg.
//   node docs/social/reel-futuro/render.js 0.5 4 15   → só os quadros desses tempos (PNG), para conferir
const { chromium } = require('playwright');
const { spawn, spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const FPS = 30;
const dir = __dirname;
const tempos = process.argv.slice(2).map(Number);

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.join(dir, 'index.html'));
  await page.evaluate(() => window.pronto);
  await page.evaluate(() => document.fonts.ready);
  const dur = await page.evaluate(() => window.DURACAO);

  if (tempos.length) {
    for (const t of tempos) {
      await page.evaluate(t => render(t), t);
      await page.screenshot({ path: path.join(dir, `quadro-${t}.png`) });
    }
    await browser.close();
    return;
  }

  // trilha sincronizada com a animação
  fs.writeFileSync(path.join(dir, 'eventos.json'), JSON.stringify(await page.evaluate(() => eventos()), null, 1));
  const py = spawnSync('python3', [path.join(dir, 'trilha.py')], { stdio: 'inherit' });
  if (py.status !== 0) throw new Error('trilha.py falhou');

  const total = Math.round(dur * FPS);
  const out = path.join(dir, 'reel-futuro.mp4');
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-i', path.join(dir, 'trilha.wav'),
    '-map', '0:v', '-map', '1:a', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '48000', '-c:a', 'aac', '-b:a', '192k',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-pix_fmt', 'yuv420p', '-profile:v', 'high',
    '-shortest', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let f = 0; f < total; f++) {
    await page.evaluate(t => render(t), f / FPS);
    const buf = await page.screenshot({ type: 'jpeg', quality: 95 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (f % 60 === 0) process.stdout.write(`${f}/${total}\n`);
  }
  ff.stdin.end();
  await new Promise(r => ff.on('close', r));
  await browser.close();
  console.log('ok', out, (total / FPS).toFixed(2) + ' s');
})();
