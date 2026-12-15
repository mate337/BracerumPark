/* Renderiza os slides do carrossel em MP4 1080×1350 (30 fps) + PNG estático de cada um.
   Uso (na pasta do projeto):  node docs/instagram/carrossel-paraguai-2027/render.js [1 2 3 ...]
   Precisa de playwright (chromium) e ffmpeg. Saída em exports/. */
const {chromium}=require('playwright');
const {spawn}=require('child_process');
const path=require('path'),fs=require('fs');
const DIR=__dirname,OUT=path.join(DIR,'exports'),FPS=30;
const NAMES={1:'01-capa',2:'02-movimento',3:'03-empresas',4:'04-mercado',5:'05-cadeia',6:'06-vantagem',7:'07-bracerum-park'};
fs.mkdirSync(path.join(OUT,'estaticos'),{recursive:true});

async function slide(b,s){
  const p=await b.newPage({viewport:{width:1080,height:1350}});
  await p.goto('file://'+path.join(DIR,'index.html')+`?s=${s}&render`);
  await p.waitForFunction('window.READY',null,{timeout:30000});
  const [a,z]=await p.evaluate(s=>window.SEG[s],s);
  const n=Math.round((z-a)*FPS);
  const mp4=path.join(OUT,NAMES[s]+'.mp4');
  const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',String(FPS),'-c:v','mjpeg','-i','-',
    '-f','lavfi','-i','anullsrc=r=44100:cl=stereo','-shortest',
    '-c:v','libx264','-preset','slow','-crf','16','-pix_fmt','yuv420p','-profile:v','high','-r',String(FPS),
    '-c:a','aac','-b:a','64k','-movflags','+faststart',mp4],{stdio:['pipe','inherit','inherit']});
  const done=new Promise((r,j)=>ff.on('close',c=>c?j(new Error('ffmpeg '+c)):r()));
  for(let f=0;f<n;f++){
    await p.evaluate(T=>window.render(T),a+f/FPS);
    const buf=await p.screenshot({type:'jpeg',quality:96});
    if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));
  }
  ff.stdin.end();await done;
  /* estático: a capa é o primeiro quadro; os outros, o último */
  await p.evaluate(T=>window.render(T),s===1?a:z-1/FPS);
  await p.screenshot({path:path.join(OUT,'estaticos',NAMES[s]+'.png')});
  await p.close();console.log('ok',NAMES[s],n,'quadros');
}
(async()=>{
  const list=(process.argv.slice(2).length?process.argv.slice(2):Object.keys(NAMES)).map(Number);
  const b=await chromium.launch();
  const q=[...list];await Promise.all([0,1,2].map(async()=>{while(q.length)await slide(b,q.shift());}));
  await b.close();
})().catch(e=>{console.error(e);process.exit(1);});
