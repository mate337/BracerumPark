// Gera o card animado (1080×1920, 30 fps) a partir do index.html, quadro a quadro.
//   node docs/social/card-investimento/render.js                → card-investimento.mp4 (texto do card enviado)
//   node docs/social/card-investimento/render.js corrigida      → card-investimento-corrigida.mp4
//   node docs/social/card-investimento/render.js original 0 4.4 → só os quadros desses tempos (PNG)
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');

const FPS = 30;
const dir = __dirname;
const [versao = 'original', ...resto] = process.argv.slice(2);
const tempos = resto.map(Number);

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.join(dir, 'index.html') + '?v=' + versao);
  await page.evaluate(() => window.pronto);
  const dur = await page.evaluate(() => window.DURACAO);

  if (tempos.length) {
    for (const t of tempos) {
      await page.evaluate(t => render(t), t);
      await page.screenshot({ path: path.join(dir, `quadro-${versao}-${t}.png`) });
    }
    return browser.close();
  }
  const out = path.join(dir, versao === 'original' ? 'card-investimento.mp4' : `card-investimento-${versao}.mp4`);
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-pix_fmt', 'yuv420p', '-profile:v', 'high',
    '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const total = Math.round(dur * FPS);
  for (let f = 0; f < total; f++) {
    await page.evaluate(t => render(t), f / FPS);
    const buf = await page.screenshot({ type: 'jpeg', quality: 95 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
  }
  ff.stdin.end();
  await new Promise(r => ff.on('close', r));
  await browser.close();
  console.log('ok', out, (total / FPS).toFixed(2) + ' s');
})();
