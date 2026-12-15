/* ==========================================================
   Carrossel Instagram — "Paraguai, o próximo endereço da indústria brasileira" (2027)
   Uma linha do tempo só, determinística: render(T) desenha o quadro do segundo T.
   Cada slide é um trecho dessa linha (SEG). O último quadro de um slide é o
   primeiro do seguinte — é isso que faz o match cut funcionar quando se arrasta.

   ?s=1..7        mostra o slide (parado no primeiro quadro)
   ?s=3&t=4.2     quadro do segundo 4,2 do slide 3
   ?s=all&play    toca o filme inteiro em loop (prévia)
   ?s=2&play      toca só o slide 2 em loop
   ?render        modo do render.js (sem escala, sem fundo)
   ========================================================== */
(function(){
'use strict';
const W=1080,H=1350,M=72,CW=936;
const NS='http://www.w3.org/2000/svg';
const A='../../../assets/';
const C={ink:'#0e0d0b',paper:'#f7f3ea',cream:'#fff8ef',sand:'#cbb88f',brown:'#473315',brown2:'#5f4a26'};

/* trechos de cada slide na linha do tempo (segundos) */
const SEG={1:[0,6],2:[6,15],3:[15,25],4:[25,35],5:[35,46],6:[46,56],7:[56,65]};
const O2=6,O3=15,O4=25,O5=35,O6=46,O7=56;

/* ---------- utilidades ---------- */
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const P=(t,t0,d)=>clamp((t-t0)/d);
const lerp=(a,b,p)=>a+(b-a)*p;
const E={
  out:p=>p>=1?1:1-Math.pow(2,-10*p),
  out3:p=>1-Math.pow(1-p,3),
  io:p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2,
  io4:p=>p<.5?8*p*p*p*p:1-Math.pow(-2*p+2,4)/2,
  in3:p=>p*p*p,
};
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);
  t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const hex=c=>[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];
const mix=(a,b,p)=>[lerp(a[0],b[0],p),lerp(a[1],b[1],p),lerp(a[2],b[2],p)];
const fmt=n=>Math.round(n).toLocaleString('pt-BR');

const stage=document.getElementById('stage');
function el(tag,cls,parent,html){const e=document.createElement(tag);if(cls)e.className=cls;
  if(html!=null)e.innerHTML=html;(parent||stage).appendChild(e);return e;}
function sv(tag,attrs,parent){const e=document.createElementNS(NS,tag);
  for(const k in attrs)e.setAttribute(k,attrs[k]);if(parent)parent.appendChild(e);return e;}
function block(cls,y,lines,o={}){
  const b=el('div','blk '+cls,o.parent);b.style.top=y+'px';
  if(o.x!=null)b.style.left=o.x+'px';if(o.w)b.style.width=o.w+'px';if(o.align)b.style.textAlign=o.align;
  b.innerHTML=lines.map(l=>`<span class="ln"><span>${l}</span></span>`).join('');
  b._s=[...b.querySelectorAll('.ln>span')];return b;}
/* entra linha a linha (de baixo, por máscara) e sai subindo/esmaecendo */
function show(b,T,tin,tout,st=.085,d=.95){
  b._s.forEach((s,i)=>{const p=E.out(P(T,tin+i*st,d));s.style.transform=`translateY(${(1-p)*112}%)`;});
  const o=tout==null?1:1-E.io(P(T,tout,.55));
  b.style.opacity=o;b.style.transform=o<1?`translateY(${-(1-o)*34}px)`:'';
  b.style.visibility=(T<tin-.01||o<=0)?'hidden':'visible';}
function fade(e,T,tin,tout,d=.6,din=.6){
  const o=E.io(P(T,tin,din))*(tout==null?1:1-E.io(P(T,tout,d)));
  e.style.opacity=o;e.style.visibility=o<=0.001?'hidden':'visible';return o;}

/* marca do Bracerum Park: seis triângulos (assets/favicon.svg, viewBox 540.37×216.17) */
const MARK=[[[108.07,108.07],[0,108.07],[108.07,216.17]],[[0,0],[108.07,0],[0,108.07]],
  [[324.23,108.07],[216.17,108.07],[324.23,216.17]],[[324.23,0],[432.3,0],[324.23,108.07]],
  [[432.3,108.07],[540.37,108.07],[432.3,216.17]],[[216.17,0],[324.23,0],[216.17,108.07]]];
const MW=540.37,MH=216.17;
const markPts=(m,tf)=>m.map(([x,y])=>tf(x,y).join(',')).join(' ');
/* triângulo da marca como nó (◤) */
const tri=(x,y,s)=>`${x-s/2},${y-s/2} ${x+s/2},${y-s/2} ${x-s/2},${y+s/2}`;

/* ponto mais "fundo" de um glifo (para mergulhar dentro dele no track matte) */
function deepest(draw){
  const k=4,w=W/k|0,h=H/k|0,cv=document.createElement('canvas');cv.width=w;cv.height=h;
  const g=cv.getContext('2d');g.scale(1/k,1/k);draw(g);
  const a=g.getImageData(0,0,w,h).data,D=new Int32Array(w*h).fill(-1),q=[];
  for(let i=0;i<w*h;i++)if(a[i*4+3]<128){D[i]=0;q.push(i);}
  for(let qi=0;qi<q.length;qi++){const i=q[qi],x=i%w,y=i/w|0;
    for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;
      if(nx<0||ny<0||nx>=w||ny>=h)continue;const j=ny*w+nx;if(D[j]<0){D[j]=D[i]+1;q.push(j);}}}
  let best=0,bi=0;for(let i=0;i<w*h;i++)if(D[i]>best){best=D[i];bi=i;}
  return {x:(bi%w)*k+k/2,y:(bi/w|0)*k+k/2,r:best*k};}

/* ==========================================================
   CONTEÚDO
   ========================================================== */
const CO=[ // empresas: valor em US$ mi (Lupo: R$ 30 mi ≈ US$ 5,8 mi)
  {n:'HAVAN',  v:250, val:'US$ 250 mi', d:'Até 8 megalojas · plano apresentado em dez/2026', c:'#fff8ef'},
  {n:'SUDATI', v:200, val:'+US$ 200 mi',d:'Compensados · obras em 2027, operação em 2028', c:'#cbb88f'},
  {n:'JBS',    v:70,  val:'US$ 70 mi',  d:'Avicultura · expansão em dois anos', c:'#a8915f'},
  {n:'PLUMA',  v:50,  val:'US$ 50 mi',  d:'Ovos férteis · Yhú, Caaguazú', c:'#e2d5b6'},
  {n:'KARSTEN',v:40,  val:'US$ 40 mi',  d:'1ª fábrica fora do Brasil · Minga Guazú', c:'#8a7247'},
  {n:'LUPO',   v:5.8, val:'R$ 30 mi',   d:'Fábrica no Paraguai · CD previsto para fev/2027', c:'#bfa77a'},
];
const TOT=CO.reduce((s,c)=>s+c.v,0);

/* ---------- camadas de fundo ---------- */
const photoA=el('div','layer photo');photoA.style.backgroundImage=`url(${A}web/fotos/park-aereo-rio.jpg)`;
const veilA=el('div','layer');veilA.style.background='linear-gradient(180deg,rgba(14,13,11,.86),rgba(14,13,11,.8) 45%,rgba(14,13,11,.93))';

/* track matte 1: tinta com o "2027" vazado, mostrando a vista aérea.
   Em canvas (destination-out): no SVG, a máscara de texto gigante sai invertida no Chromium. */
const matteA=el('canvas','layer');matteA.width=W;matteA.height=H;const mg=matteA.getContext('2d');
let LINEY=0;
function drawMatteA(zs,lineO){
  mg.setTransform(1,0,0,1,0,0);mg.globalCompositeOperation='source-over';
  mg.clearRect(0,0,W,H);mg.fillStyle=C.ink;mg.fillRect(0,0,W,H);
  if(lineO>0){mg.fillStyle=`rgba(203,184,143,${.5*lineO})`;mg.fillRect(M,LINEY,CW,1);}
  mg.globalCompositeOperation='destination-out';
  mg.setTransform(zs,0,0,zs,Z27.x*(1-zs),Z27.y*(1-zs));
  mg.font=`700 ${FS27}px "Noto Serif"`;mg.textAlign='center';mg.fillStyle='#000';mg.fillText('2027',540,BASE27);
  mg.globalCompositeOperation='source-over';mg.setTransform(1,0,0,1,0,0);}

/* track matte 2 (slides 6→7): a marca vazada mostrando a avenida do parque */
const photoB=el('div','layer photo');photoB.style.backgroundImage=`url(${A}web/fotos/park-boulevard-aereo.jpg)`;photoB.style.transformOrigin='50% 20%';
const matteB=sv('svg',{class:'layer',width:W,height:H,viewBox:`0 0 ${W} ${H}`},stage);
const mB=sv('mask',{id:'mB',maskUnits:'userSpaceOnUse',x:0,y:0,width:W,height:H},sv('defs',{},matteB));
sv('rect',{width:W,height:H,fill:'#fff'},mB);
const holeB=MARK.map(()=>sv('polygon',{fill:'#000'},mB));
sv('rect',{width:W,height:H,fill:C.ink,mask:'url(#mB)'},matteB);
const solidB=MARK.map(()=>sv('polygon',{fill:C.sand},matteB));
const veilB=el('div','layer');
veilB.style.background='linear-gradient(180deg,rgba(14,13,11,.55) 0,rgba(14,13,11,0) 16%,rgba(14,13,11,0) 26%,rgba(14,13,11,.82) 42%,rgba(14,13,11,.97) 58%,#0e0d0b 100%)';

/* ---------- barras (slides 2–3) ---------- */
const barY2=900, GAP=4;
const stackW=CO.map(c=>(CW-GAP*(CO.length-1))*c.v/TOT);
const stackX=[];{let x=M;CO.forEach((c,i)=>{stackX.push(x);x+=stackW[i]+GAP;});}
const ROW0=418,ROWH=137;
const rowBarY=i=>ROW0+i*ROWH+96;
const rowW=CO.map(c=>Math.max(6,CW*c.v/250));
const bars=CO.map(c=>{const b=el('div','bar');b.style.background=c.c;return b;});

/* ---------- canvas dos pontos (slides 4–5) ---------- */
const dotsCv=el('canvas','layer');dotsCv.width=W;dotsCv.height=H;const dg=dotsCv.getContext('2d');
const N=2354,GC=64,GS=14.6,GX=M+(CW-(GC-1)*GS)/2,GY=668;
const DOTS=[];

/* ---------- rede (slide 5) ---------- */
const HX=540,HY=800;
const net=sv('svg',{class:'layer',width:W,height:H,viewBox:`0 0 ${W} ${H}`},stage);
const cam=sv('g',{},net);
const gLinks=sv('g',{stroke:'rgba(203,184,143,.38)',fill:'none'},cam);
const gLines=sv('g',{stroke:'rgba(247,243,234,.42)',fill:'none'},cam);
const gNodes=sv('g',{},cam);
const gLab=sv('g',{},cam);
const SATS=['MATÉRIA-PRIMA','EMBALAGENS','TRANSPORTE','ARMAZENAGEM','MANUTENÇÃO','CONSTRUÇÃO','TECNOLOGIA','ALIMENTAÇÃO','SEGURANÇA','SERVIÇOS'];
const HUBS=[{n:'HAVAN',x:0,y:0,sats:SATS.length,rx:300,ry:245,main:true}];
['SUDATI','JBS','PLUMA','KARSTEN','LUPO'].forEach((n,i)=>{const a=(-90+i*72)*Math.PI/180;
  HUBS.push({n,x:Math.cos(a)*1060,y:Math.sin(a)*900,sats:7,rx:215,ry:180});});
const R5=rng(7);
HUBS.forEach((h,hi)=>{
  h.node=sv('polygon',{fill:h.main?C.sand:C.paper},gNodes);
  h.lab=sv('text',{'text-anchor':'middle','font-family':'Helvetica Neue,Helvetica,Arial,Liberation Sans','font-weight':700,fill:C.paper,'letter-spacing':'.18em'},gLab);
  h.lab.textContent=h.n;
  h.S=[];
  for(let i=0;i<h.sats;i++){
    const a=(-90+18+i*360/h.sats+(h.main?0:hi*11))*Math.PI/180;
    const s={x:h.x+Math.cos(a)*h.rx,y:h.y+Math.sin(a)*h.ry,a,
      line:sv('line',{},gLines),node:sv('polygon',{fill:h.main?C.paper:'rgba(247,243,234,.75)'},gNodes)};
    if(h.main){const ca=Math.cos(a),sa=Math.sin(a);
      s.lab=sv('text',{'font-family':'Helvetica Neue,Helvetica,Arial,Liberation Sans','font-weight':700,'font-size':16,
        'letter-spacing':'.14em',fill:'rgba(247,243,234,.82)',
        'text-anchor':ca>.35?'start':ca<-.35?'end':'middle'},gLab);
      s.lab.textContent=SATS[i];s.lx=s.x+ca*26;s.ly=s.y+sa*24+(Math.abs(ca)<=.35?(sa>0?14:-2):6);}
    h.S.push(s);}
});
/* ligações entre as cadeias: hubs vizinhos, hubs ao centro e fornecedores que se cruzam */
const LINKS=[];
for(let i=1;i<HUBS.length;i++){
  LINKS.push([HUBS[0],HUBS[i]]);LINKS.push([HUBS[i],HUBS[i%5+1]]);
  const a=HUBS[i],b=HUBS[i%5+1];
  for(let k=0;k<3;k++)LINKS.push([a.S[(R5()*a.S.length)|0],b.S[(R5()*b.S.length)|0]]);
  LINKS.push([HUBS[0].S[(R5()*HUBS[0].S.length)|0],a.S[(R5()*a.S.length)|0]]);}
LINKS.forEach(l=>l.el=sv('line',{},gLinks));
LINKS.forEach((l,i)=>l.d=R5()*.9);

/* ---------- linha do tempo (slide 6) ---------- */
const tl=sv('svg',{class:'layer',width:W,height:H,viewBox:`0 0 ${W} ${H}`},stage);
const LX=150,TY0=446,TDY=107;
const tlBase=sv('line',{x1:LX,x2:LX,stroke:'rgba(247,243,234,.3)','stroke-width':2},tl);
const tlHot=sv('line',{x1:LX,x2:LX,stroke:C.sand,'stroke-width':4},tl);
const EV=[ // data, empresa, texto, hub
  ['OUT/2025','JBS','anuncia US$ 70 mi e volta ao Paraguai'],
  ['MAR/2026','KARSTEN','inaugura a 1ª fábrica fora do Brasil'],
  ['OUT/2026','PLUMA','anuncia US$ 50 mi em Caaguazú'],
  ['DEZ/2026','HAVAN','apresenta plano de até 8 megalojas'],
  ['FEV/2027','LUPO','centro de distribuição previsto'],
  ['2027','SUDATI','obras da fábrica · operação em 2028'],
];
const evY=k=>TY0+k*TDY;

/* ---------- textos ---------- */
const T1={
  eb:block('eyebrow',262,['Indústria brasileira no Paraguai']),
  hd:block('hd hd-xl',772,['O Paraguai virou o','<em>próximo endereço</em>','da indústria brasileira.']),
  sub:block('body',1048,['Seis gigantes, mais de R$ 3 bilhões —','e uma cadeia inteira de negócios indo junto.']),
};
const swipe=el('div','swipe');swipe.innerHTML='<span>ARRASTE</span><i></i>';const swLine=swipe.querySelector('i');
const swSvg=sv('svg',{viewBox:`-4 -4 ${MW+8} ${MH+8}`},swipe);
const swPolys=MARK.map(m=>sv('polygon',{points:markPts(m,(x,y)=>[x,y]),fill:C.sand},swSvg));
const swDelay=MARK.map(m=>Math.min(...m.map(p=>p[0]))/MW);

const T2={
  eb:block('eyebrow',178,['01 — O movimento já começou']),
  hd:block('hd hd-l',218,['As grandes empresas','brasileiras <em>já entenderam</em>','o potencial do Paraguai.']),
  big:block('big',530,['<span style="font-size:150px">+ R$ <span class="roll"><span>'+'0123456789'.split('').join('</span><span>')+'</span><span>0</span><span>1</span><span>2</span><span>3</span></span></span> <em style="font-size:84px">bilhões</em>']),
  sub:block('body',712,['em investimentos realizados e anunciados por','apenas seis grandes empresas brasileiras.']),
  note:block('note',1236,['Valores anunciados pelas empresas e pela imprensa, convertidos a R$ 5,20 por dólar.','Inclui projetos ainda em planejamento, não só capital já desembolsado.']),
};
const rule2=el('div','rule');rule2.style.top='482px';
const rollCol=T2.big.querySelector('.roll');
const legs=CO.map((c,i)=>{const l=el('div','leg');l.innerHTML=`<i style="background:${c.c}"></i><div><b>${c.n}</b><s>${c.val}</s></div>`;
  l.style.left=(M+(i%3)*318)+'px';l.style.top=(barY2+58+((i/3)|0)*92)+'px';return l;});

const T3={
  eb:block('eyebrow',178,['02 — Quem está chegando']),
  hd:block('hd hd-l',218,['Seis empresas brasileiras.','<em>Um só destino.</em>']),
  note:block('note',1252,['Fontes: Exame, Forbes, InfoMoney, Infonegocios, Última Hora, ABC Color e MIC/Paraguai.','Valores anunciados; parte dos projetos ainda está em planejamento.']),
};
const rows=CO.map((c,i)=>{const y=ROW0+i*ROWH;return{
  name:block('row-name',y,[c.n]),
  desc:block('row-desc',y+32,[c.d],{w:640}),
  val:block('row-val',y+2,[c.val],{align:'right'}),
};});

const T4={
  eb:block('eyebrow',178,['03 — Um mercado em transformação']),
  hd:block('hd hd-l',218,['E esse movimento','<em>está só começando.</em>']),
  big:block('big',392,['<span style="font-size:138px" class="cnt">+0</span> <em style="font-size:64px">empresas</em>']),
  sub:block('body',552,['de 41 países demonstraram interesse em investir','no Paraguai — só em 2025.']),
  cap:block('note',1226,['Cada quadrado, uma empresa. Em destaque, os 41 países de origem.']),
  note:block('note',1262,['Fonte: MIC / REDIEX — empresas que manifestaram interesse em investir no Paraguai em 2025.']),
};
const cnt4=T4.big.querySelector('.cnt');

const T5={
  eb:block('eyebrow',178,['04 — O que isso muda?']),
  hd:block('hd hd-l',218,['Uma grande indústria','<em>nunca chega sozinha.</em>']),
  cap:block('body',398,['Só uma operação como a da Havan movimenta:'],{align:'center'}),
  end:block('hd hd-m',1172,['Cada novo investimento','<em>abre espaço para novos negócios.</em>']),
};

const T6={
  eb:block('eyebrow',178,['05 — Vantagem competitiva']),
  hd:block('hd hd-l',218,['Quem chega primeiro,','<em>conquista espaço.</em>']),
  end:block('body',1186,['Chegar antes da consolidação é construir relações, conquistar','clientes e entrar nas novas cadeias de fornecimento.']),
};
const evT=EV.map((e,k)=>({
  date:block('tl-date',evY(k)-6,[`${e[0]} <b>· ${e[1]}</b>`],{x:196,w:812}),
  desc:block('tl-desc',evY(k)+22,[e[2]],{x:196,w:812}),
}));
const you={date:block('tl-date',evY(6)-6,['2027 <b>· A JANELA ESTÁ ABERTA</b>'],{x:196,w:812}),
  desc:block('tl-you',evY(6)+20,['E a sua empresa?'],{x:196,w:812})};

const T7={
  eb:block('eyebrow',604,['06 — Bracerum Park']),
  hd:block('hd hd-xl',646,['Não espere o mercado','se consolidar <em>para</em>','<em>fazer parte dele.</em>']),
  sub:block('body',900,['Instale sua operação num ecossistema feito para conectar','indústria, serviços, logística e inovação.']),
  spec:block('spec',1010,['◤  Lotes industriais a partir de 1.250 m²','◤  Villeta · Paraguai · Mercosul']),
  tag:block('tag',1108,['Uma cidade feita para produzir.']),
};
const logo7=el('img','');logo7.src=A+'logo/logo-horizontal-cream.svg';
Object.assign(logo7.style,{position:'absolute',left:'72px',top:'1238px',height:'40px'});
const url7=el('div','url');url7.innerHTML='BRACERUMPARK.COM<small>Fale com a gente pelo link da bio</small>';
Object.assign(url7.style,{position:'absolute',right:'72px',top:'1228px'});

/* ---------- chrome ---------- */
const chLogo=el('img','chrome-logo');chLogo.src=A+'logo/logo-horizontal-cream.svg';
const chN=el('div','chrome-n');

/* ==========================================================
   PREPARO (depois das fontes): ajusta o 2027, acha os pontos de mergulho, monta os pontos
   ========================================================== */
let FS27=0,BASE27=0,Z27=null,DOT41=null;
function prep(){
  /* 2027: largura da coluna, topo do glifo em y=238 */
  const g=document.createElement('canvas').getContext('2d');
  g.font=`700 100px "Noto Serif"`;let m=g.measureText('2027');
  FS27=100*CW/(m.actualBoundingBoxLeft+m.actualBoundingBoxRight);
  g.font=`700 ${FS27}px "Noto Serif"`;m=g.measureText('2027');
  BASE27=318+m.actualBoundingBoxAscent;
  LINEY=BASE27+m.actualBoundingBoxDescent+44;
  Z27=deepest(c=>{c.font=`700 ${FS27}px "Noto Serif"`;c.textAlign='center';c.fillText('2027',540,BASE27);});

  /* "41" sobre a grade de pontos */
  const rows=Math.ceil(N/GC),gh=(rows-1)*GS;
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');
  c.font=`700 100px "Noto Serif"`;let m4=c.measureText('41');
  const fs=100*Math.min((gh+10)/(m4.actualBoundingBoxAscent),(CW-60)/(m4.actualBoundingBoxLeft+m4.actualBoundingBoxRight));
  c.font=`700 ${fs}px "Noto Serif"`;m4=c.measureText('41');
  c.textAlign='center';c.fillText('41',540,GY+gh/2+m4.actualBoundingBoxAscent/2);
  DOT41=c.getImageData(0,0,W,H).data;

  /* pontos: saem das barras do slide 3, vão para a grade, depois para o hub do slide 5 */
  const R=rng(11),sumW=rowW.reduce((a,b)=>a+b,0);let k=0;
  CO.forEach((co,i)=>{const n=i===CO.length-1?N-k:Math.round(N*rowW[i]/sumW);
    for(let j=0;j<n;j++,k++){
      const gx=GX+(k%GC)*GS,gy=GY+((k/GC)|0)*GS;
      const ins=DOT41[((gy|0)*W+(gx|0))*4+3]>128;
      DOTS.push({sx:M+(j+.5)*rowW[i]/n,sy:rowBarY(i)+3,gx,gy,col:hex(co.c),ins,
        d1:R()*1.3,d2:R()*.45+(ins?0:.15),d3:R()*.6});}});
}

/* ==========================================================
   RENDER(T)
   ========================================================== */
const ROLL=13;
function render(T){
  const Tc=Math.min(T,6); // capa em loop: o estado em 6 s é igual ao de 0 s

  /* ---- slide 1/2: foto aérea, 2027 vazado, mergulho ---- */
  const t2=T-O2;
  const zoom=E.io(P(t2,.55,1.55));
  const drift=Math.sin(2*Math.PI*Tc/6)*26;
  const phS=1.1+E.io(P(t2,.5,3.2))*.14;
  photoA.style.transform=`translate(${drift}px,${Math.cos(2*Math.PI*Tc/6)*8-8}px) scale(${phS+Math.sin(2*Math.PI*Tc/3)*.006})`;
  photoA.style.opacity=1-E.io(P(T,O3+.25,1.1));
  photoA.style.visibility=T>O3+1.4?'hidden':'visible';
  veilA.style.opacity=E.io(P(t2,1.75,.8))*(1-E.io(P(T,O3+.25,1.1)));
  const zs=Math.pow(80,zoom);
  matteA.style.visibility=t2>2.2?'hidden':'visible';
  if(t2<=2.2)drawMatteA(zs,1-E.io(P(t2,.25,.45)));

  /* ---- textos da capa ---- */
  show(T1.eb,T,-1,O2+.28);show(T1.hd,T,-1,O2+.2);show(T1.sub,T,-1,O2+.32);
  swipe.style.opacity=1-E.io(P(T,O2+.15,.45));
  swPolys.forEach((p,i)=>{const c=((Tc/1.5-swDelay[i]*.55)%1+1)%1;
    const b=Math.exp(-Math.pow((c-.3)/.13,2));
    p.setAttribute('opacity',.18+.82*b);p.setAttribute('transform',`translate(${b*70} 0)`);});
  {const c=((Tc/1.5)%1+1)%1;swLine.style.transform=`scaleX(${.55+.45*Math.exp(-Math.pow((c-.22)/.16,2))})`;}

  /* ---- slide 2 ---- */
  show(T2.eb,T,O2+2.15,O3+.1);show(T2.hd,T,O2+2.3,O3+.12);
  rule2.style.width=E.io(P(t2,2.85,.9))*CW+'px';rule2.style.opacity=1-E.io(P(T,O3+.1,.4));
  show(T2.big,T,O2+3.0,O3+.18);
  const rp=E.io(P(t2,3.15,1.4));
  rollCol.querySelectorAll('span').forEach(s=>s.style.transform=`translateY(${-rp*ROLL*100}%)`);
  show(T2.sub,T,O2+3.45,O3+.22);
  legs.forEach((l,i)=>{const p=E.out(P(t2,4.45+i*.13,.8));
    l.style.opacity=p*(1-E.io(P(T,O3+.1+i*.03,.4)));l.style.transform=`translateY(${(1-p)*16}px)`;});
  show(T2.note,T,O2+5.1,O3+.1);

  /* ---- barras: empilhadas (2) → uma por linha (3) → pontos (4) ---- */
  const t3=T-O3;
  bars.forEach((b,i)=>{
    const g=E.io(P(t2,4.3+i*.13,.7));                 // crescem no slide 2
    const m=E.io(P(t3,.55+i*.075,1.1));               // viajam para as linhas no slide 3
    const x=lerp(stackX[i],M,m),y=lerp(barY2,rowBarY(i),m);
    const w=lerp(stackW[i]*g,rowW[i],m),hh=lerp(18,6,m);
    b.style.transform=`translate(${x}px,${y}px)`;b.style.width=w+'px';b.style.height=hh+'px';
    b.style.visibility=(t2<4.3||T>=O4+.5)?'hidden':'visible';});

  /* ---- slide 3 ---- */
  show(T3.eb,T,O3+.85,O4+.12);show(T3.hd,T,O3+1.0,O4+.15);
  rows.forEach((r,i)=>{const t0=O3+1.55+i*.13;
    show(r.name,T,t0,O4+.18+i*.03);show(r.val,T,t0+.06,O4+.18+i*.03);show(r.desc,T,t0+.12,O4+.18+i*.03);});
  show(T3.note,T,O3+2.6,O4+.1);

  /* ---- slides 4–5: pontos ---- */
  const t4=T-O4,t5=T-O5;
  if(T>=O4+.5&&T<O5+2.2){
    dotsCv.style.visibility='visible';dg.clearRect(0,0,W,H);
    const cream=hex(C.cream),sand=hex(C.sand);
    for(const d of DOTS){
      const p1=E.io(P(t4,.6+d.d1,1.05)),p2=E.io(P(t4,3.9+d.d2,.7)),p3=E.in3(P(t5,.35+d.d3,.95));
      let x=lerp(d.sx,d.gx,p1),y=lerp(d.sy,d.gy,p1),s=lerp(6,5,p1),a=lerp(1,.5,p1);
      let col=mix(d.col,cream,p1);
      if(d.ins){col=mix(col,sand,p2);a=lerp(a,1,p2);s=lerp(s,6.2,p2);}else a=lerp(a,.13,p2);
      x=lerp(x,HX,p3);y=lerp(y,HY,p3);a*=1-p3;
      if(a<=.004)continue;
      dg.fillStyle=`rgba(${col[0]|0},${col[1]|0},${col[2]|0},${a})`;dg.fillRect(x-s/2,y-s/2,s,s);}
  }else dotsCv.style.visibility='hidden';
  show(T4.eb,T,O4+.85,O5+.1);show(T4.hd,T,O4+1.0,O5+.14);show(T4.big,T,O4+1.25,O5+.18);
  cnt4.textContent='+'+fmt(N*E.out3(P(t4,1.0,2.6)));
  show(T4.sub,T,O4+1.8,O5+.22);show(T4.cap,T,O4+4.9,O5+.1);show(T4.note,T,O4+5.2,O5+.1);

  /* ---- slide 5: rede, com a câmera recuando ---- */
  const t6=T-O6,t7=T-O7;
  const sc=lerp(1,.355,E.io(P(t5,5.0,2.1)));
  cam.setAttribute('transform',`translate(${HX} ${HY}) scale(${sc})`);
  cam.style.strokeWidth=(1.4/sc)+'px';
  net.style.visibility=(T<O5+.9||T>O7+1)?'hidden':'visible';
  const outNet=1-E.io(P(t6,.15,.75)); // satélites e ligações somem no slide 6
  HUBS.forEach((h,hi)=>{
    const pop=h.main?E.out(P(t5,1.15,.9)):E.io(P(t5,5.05+hi*.09,.9));
    /* hub: no slide 6 voa até o marcador da linha do tempo */
    const k=EV.findIndex(e=>e[1]===h.n);
    const f=E.io(P(t6,.55+k*.07,1.25));
    const tx=(LX-HX)/sc,ty=(evY(k)+16-HY)/sc;
    const hx=lerp(h.x,tx,f),hy=lerp(h.y,ty,f);
    const size=lerp(h.main?64:58,22/sc,f)*pop;
    h.node.setAttribute('points',tri(hx,hy,size));
    h.node.setAttribute('fill',f>0?`rgb(${mix(hex(h.main?C.sand:C.paper),hex(C.sand),f).map(v=>v|0)})`:(h.main?C.sand:C.paper));
    h.node.setAttribute('opacity',(1-E.io(P(t7,.1,.6))));
    const fs=(h.main?lerp(21,19/sc,E.io(P(t5,5.0,2.1))):19/sc);
    h.lab.setAttribute('font-size',fs);h.lab.setAttribute('x',hx);h.lab.setAttribute('y',hy+size/2+fs*1.45);
    h.lab.setAttribute('opacity',(h.main?E.io(P(t5,1.6,.6)):E.io(P(t5,6.2+hi*.06,.6)))*(1-E.io(P(t6,.3,.4))));
    h.S.forEach((s,i)=>{
      const p=h.main?E.out3(P(t5,1.95+i*.11,.55)):E.io(P(t5,5.25+hi*.09+i*.03,.8));
      s.line.setAttribute('x1',h.x);s.line.setAttribute('y1',h.y);
      s.line.setAttribute('x2',lerp(h.x,s.x,p));s.line.setAttribute('y2',lerp(h.y,s.y,p));
      s.line.setAttribute('opacity',outNet);
      const ns=(h.main?20:18)*E.out(P(p,.85,.15));
      s.node.setAttribute('points',tri(s.x,s.y,ns));s.node.setAttribute('opacity',outNet);
      if(s.lab){s.lab.setAttribute('x',s.lx);s.lab.setAttribute('y',s.ly);
        s.lab.setAttribute('opacity',E.io(P(t5,2.2+i*.11,.5))*(1-E.io(P(t5,4.8,.5))));}
    });
  });
  LINKS.forEach(l=>{const [a,b]=l,p=E.io(P(t5,6.3+l.d,.8));
    l.el.setAttribute('x1',a.x);l.el.setAttribute('y1',a.y);
    l.el.setAttribute('x2',lerp(a.x,b.x,p));l.el.setAttribute('y2',lerp(a.y,b.y,p));
    l.el.setAttribute('opacity',(p>0?1:0)*outNet);});
  show(T5.eb,T,O5+.95,O6+.1);show(T5.hd,T,O5+1.05,O6+.14);
  show(T5.cap,T,O5+1.85,O5+4.85);show(T5.end,T,O5+7.7,O6+.1);

  /* ---- slide 6: linha do tempo ---- */
  tl.style.visibility=(T<O6||T>O7+1)?'hidden':'visible';
  const lp=E.io(P(t6,1.1,1.6)),ytop=TY0-24,ybot=evY(6)+40;
  tlBase.setAttribute('y1',ytop);tlBase.setAttribute('y2',lerp(ytop,ybot,lp));
  const hp=E.io(P(t6,3.55,.9)),y27=evY(4)-14;
  tlHot.setAttribute('y1',y27);tlHot.setAttribute('y2',lerp(y27,ybot,hp));tlHot.setAttribute('opacity',hp>0?1:0);
  tl.style.opacity=1-E.io(P(t7,.1,.6));
  show(T6.eb,T,O6+.85,O7+.1);show(T6.hd,T,O6+.95,O7+.12);
  evT.forEach((e,k)=>{const t0=O6+1.55+k*.17;show(e.date,T,t0,O7+.12+k*.02);show(e.desc,T,t0+.08,O7+.12+k*.02);});
  show(you.date,T,O6+3.75,O7+.12);show(you.desc,T,O6+3.85,O7+.14);
  show(T6.end,T,O6+4.5,O7+.1);

  /* ---- marca: aparece na linha do tempo, vai ao centro e vira o track matte ---- */
  const mIn=E.out(P(t6,4.05,.8));
  const mv=E.io(P(t7,.35,1.15));
  let cx=lerp(LX,540,mv),cy=lerp(evY(6)+18,640,mv),k=lerp(46,230,mv)/MW*mIn;
  const pulse=1+Math.sin(Math.max(0,t6-4.85)*Math.PI*2/1.25)*.06*(t6>4.85?1:0)*(1-mv);
  k*=pulse;
  const base=(x,y)=>[cx+(x-MW/2)*k,cy+(y-MH/2)*k];
  /* incentro do triângulo do meio (embaixo): o ponto onde a câmera entra */
  const ic=[292.6,139.7],icS=base(ic[0],ic[1]);
  const z=Math.pow(95,E.io4(P(t7,1.75,1.45)));
  const tf=(x,y)=>{const b=base(x,y);return[icS[0]+(b[0]-icS[0])*z,icS[1]+(b[1]-icS[1])*z];};
  const showB=T>=O6+4.05;
  matteB.style.visibility=showB?'visible':'hidden';photoB.style.visibility=showB?'visible':'hidden';
  MARK.forEach((m,i)=>{const pts=markPts(m,tf);holeB[i].setAttribute('points',pts);solidB[i].setAttribute('points',pts);
    solidB[i].setAttribute('opacity',1-E.io(P(t7,1.35,.5)));});
  photoB.style.transform=`scale(${lerp(1.16,1.04,E.io(P(t7,1.5,3.2)))})`;
  matteB.style.opacity=1;if(t7>3.3)matteB.style.visibility='hidden';
  veilB.style.opacity=E.io(P(t7,2.75,.9));

  /* ---- slide 7 ---- */
  show(T7.eb,T,O7+3.05);show(T7.hd,T,O7+3.2);show(T7.sub,T,O7+3.8);
  show(T7.spec,T,O7+4.15,null,.12);show(T7.tag,T,O7+4.6);
  fade(logo7,T,O7+4.95,null,.6,.7);fade(url7,T,O7+5.05,null,.6,.7);
}

/* ==========================================================
   INÍCIO
   ========================================================== */
const Q=new URLSearchParams(location.search);
const S=Q.get('s')||'1';
const seg=S==='all'?[0,65]:SEG[S];
chN.textContent=S==='all'?'':`0${S} / 07`;
if(Q.has('render'))document.body.classList.add('render');
function fit(){if(document.body.classList.contains('render'))return;
  const k=Math.min(innerWidth/W,innerHeight/H);stage.style.transform=`scale(${k})`;}
addEventListener('resize',fit);fit();

Promise.all([
  document.fonts.load('700 100px "Noto Serif"'),document.fonts.load('500 100px "Noto Serif"'),
  document.fonts.load('600 100px "Noto Serif"'),document.fonts.load('italic 500 100px "Noto Serif"'),
  ...[photoA,photoB].map(p=>new Promise(r=>{const i=new Image();i.onload=i.onerror=r;i.src=p.style.backgroundImage.slice(5,-2);})),
  ...[chLogo,logo7].map(i=>i.complete?1:new Promise(r=>{i.onload=i.onerror=r;})),
]).then(()=>document.fonts.ready).then(()=>{
  prep();
  window.render=T=>render(T);window.SEG=SEG;
  const t=parseFloat(Q.get('t')||'0');render(seg[0]+t);
  if(Q.has('play')){
    if(S!=='all')chN.textContent=`0${S} / 07`;
    let t0=performance.now();
    const loop=now=>{let T=seg[0]+((now-t0)/1000)%(seg[1]-seg[0]);
      if(S==='all'){const n=Object.keys(SEG).find(k=>T>=SEG[k][0]&&T<SEG[k][1]);chN.textContent=`0${n} / 07`;}
      render(T);requestAnimationFrame(loop);};
    requestAnimationFrame(loop);
  }
  window.READY=true;
});
})();
