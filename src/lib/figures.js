/* eslint-disable @typescript-eslint/no-unused-expressions */
// Figuras em quadradinhos (three.js). Um renderizador só; cada figura copia o resultado para o seu canvas.
// Carregado por import dinâmico depois do texto; mountFigures() devolve a função que desmonta tudo.
import * as THREE from 'three';
import { MARKS } from './figure-marks';
import { log, report } from './debug';
const isDark=()=>document.documentElement.classList.contains('dark');
const O={c:'#FF9A2E',m:'#FF5411',e:'#D93A00'};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),toHex=a=>'#'+a.map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>{const A=rgb(a),B=rgb(b);return toHex(A.map((v,i)=>v+(B[i]-v)*t))};
// degradê contínuo entre os três laranjas
const flow=t=>{t=Math.max(0,Math.min(1,t));return t<.5?mix(O.c,O.m,t*2):mix(O.m,O.e,t*2-1)};
// ---------- desenho 2D -> grade de quadradinhos ----------
const S=700;
// o SVG é desenhado direto no canvas (Path2D). Carregado como imagem, o Safari do iPhone entregava o desenho em branco.
function paint(x,el,fill){const tag=el.tagName,at=n=>el.getAttribute(n);x.save();
 for(const [,op,args] of (at('transform')||'').matchAll(/(\w+)\(([^)]*)\)/g)){const v=args.trim().split(/[\s,]+/).map(Number);
  if(op=='matrix')x.transform(...v);else if(op=='translate')x.translate(v[0],v[1]||0);else if(op=='scale')x.scale(v[0],v[1]??v[0]);else if(op=='rotate'){x.translate(v[1]||0,v[2]||0);x.rotate(v[0]*Math.PI/180);x.translate(-(v[1]||0),-(v[2]||0))}}
 if(at('opacity'))x.globalAlpha*=+at('opacity');fill=at('fill')||fill;
 let p;if(tag=='path')p=new Path2D(at('d'));else if(tag=='circle'){p=new Path2D();p.arc(+at('cx'),+at('cy'),+at('r'),0,Math.PI*2)}
 if(p){if(fill!='none'){x.fillStyle=fill;x.fill(p,at('fill-rule')||'nonzero')}if(at('stroke')){x.strokeStyle=at('stroke');x.lineWidth=+(at('stroke-width')||1);x.stroke(p)}}
 for(const c of el.children)paint(x,c,fill);x.restore()}
const img=svg=>{const el=new DOMParser().parseFromString(svg,'image/svg+xml').documentElement,vb=el.getAttribute('viewBox').split(/\s+/).map(Number);return{el,vb}};
function place({el,vb},fat=0,sx=1){const k=Math.min((S-20)/vb[2],(S-20)/vb[3]),w=vb[2]*k*sx,h=vb[3]*k,ox=(S-w)/2,oy=S-10-h;return{draw:x=>{for(let a=-fat;a<=fat;a+=Math.max(1,fat))for(let b=-fat;b<=fat;b+=Math.max(1,fat)){x.save();x.translate(ox+a,oy+b);x.scale(w/vb[2],h/vb[3]);x.translate(-vb[0],-vb[1]);paint(x,el,'#000');x.restore()}},X:v=>ox+(v-vb[0])*k*sx,Y:v=>oy+(v-vb[1])*k}}
function grid(draw,max){const c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d',{willReadFrequently:true});draw(x);const d=x.getImageData(0,0,S,S).data;
 let x0=S,x1=0,y0=S,y1=0,area=0;for(let y=0;y<S;y++)for(let q=0;q<S;q++)if(d[(y*S+q)*4+3]>110){area++;if(q<x0)x0=q;if(q>x1)x1=q;if(y<y0)y0=y;if(y>y1)y1=y}
 if(!area)throw new Error('desenho vazio');
 const w=x1-x0+1,h=y1-y0+1;
 for(let st=Math.sqrt(area/max)*.94;;st*=1.012){const nx=Math.round(w/st),sx=(x0+x1)/2-(nx-1)/2*st,out=[];
  for(let j=0,y=y1+.5-st/2;y>y0-st*.3;y-=st,j++)for(let i=0;i<nx;i++){const X=sx+i*st;let n=0,r=0,g=0,b=0;
   for(let u=-2;u<=2;u++)for(let v=-2;v<=2;v++){const p=(Math.min(S-1,Math.max(0,y+v*st*.2|0))*S+Math.min(S-1,Math.max(0,X+u*st*.2|0)))*4;if(d[p+3]>110){n++;r+=d[p];g+=d[p+1];b+=d[p+2]}}
   if(n>=12)out.push({x:i-(nx-1)/2,y:j+.5,z:0,i,j,px:X,py:y,r:r/n,g:g/n,b:b/n,f:(y-y0)/h})}
  if(out.length<=max)return{cells:out,w:nx,h:h/st,st}}}
const near=pal=>q=>{let B=1e9,o;for(const p of pal){const v=rgb(p),d=(v[0]-q.r)**2+(v[1]-q.g)**2+(v[2]-q.b)**2;if(d<B){B=d;o=p}}return o};
const INK=()=>isDark()?'#F5EFEB':'#231F20';
const tpl=id=>MARKS[id.slice(2)].trim();
// cada forma devolve a grade e uma função de cor (que muda com o tema)
const F={
 async jarra(){// ticks saem do desenho e voltam como fileiras inteiras, na posição exata do SVG
  const raw=tpl('t-jarra'),ticks=[...raw.matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"[^>]*fill="([^"]+)"/g)].map(m=>({x:+m[1],y:+m[2],w:+m[3],h:+m[4],ink:m[5]=='currentColor'}));
  const p=place(img(raw.replace(/<rect[^>]*>(<\/rect>)?/g,'').replaceAll('currentColor','#010101'))),g=grid(p.draw,1080);
  for(const q of g.cells)q.k=q.r<128?'ink':q.py<p.Y(470)?'smoke':'liq';
  for(const t of ticks){const cy=p.Y(t.y+t.h/2);let best=1e9,row;for(const q of g.cells)if(Math.abs(q.py-cy)<best){best=Math.abs(q.py-cy);row=q.j}const line=g.cells.filter(q=>q.j==row),on=line.filter(q=>q.px>p.X(t.x)&&q.px<p.X(t.x+t.w)&&(!t.ink||line.some(n=>n.i==q.i+1&&n.k=='liq')));for(const q of on)q.mark=t.ink?'ink':'tick'}
  for(const q of g.cells)if(q.mark){q.k=q.mark;q.z=.3}
  const a=p.Y(925),b=p.Y(1290);return{...g,lay:2,col:q=>q.k=='ink'?INK():q.k=='liq'?flow((q.py-a)/(b-a)):O.m}},
 async martelo(){const g=grid(x=>{x.translate(350,350);x.rotate(.62);x.fillStyle='#000';x.beginPath();x.roundRect(-38,-130,76,450,30);x.fill();x.fillStyle='#f00';x.beginPath();x.roundRect(-190,-290,330,165,[30,14,14,30]);x.fill();x.beginPath();x.moveTo(130,-290);x.quadraticCurveTo(250,-280,262,-150);x.quadraticCurveTo(200,-205,130,-190);x.fill()},300);return{...g,lay:3,col:q=>q.r>128?'#F5EFEB':flow((q.f-.35)/.6)}},
 async grafico(){const g=grid(x=>{const b=(c,a,y,w,h)=>{x.fillStyle=c;x.fillRect(a,y,w,h)};b('#000',20,30,60,640);b('#000',20,610,660,60);b('#f00',140,400,120,180);b('#0f0',320,260,120,320);b('#00f',500,70,120,510)},300);return{...g,lay:3,col:q=>q.r>128?O.c:q.g>128?O.m:q.b>128?O.e:'#F5EFEB'}},
 async lampada(){const g=grid(x=>{x.fillStyle='#f00';x.beginPath();x.arc(350,250,205,0,7);x.fill();x.beginPath();x.moveTo(190,370);x.lineTo(510,370);x.lineTo(450,500);x.lineTo(250,500);x.fill();x.fillStyle='#000';x.fillRect(250,530,200,55);x.fillRect(285,612,130,55)},300);return{...g,lay:3,col:q=>q.r>128?flow(q.f/.72):'#F5EFEB'}},
 async dev(){const fam=getComputedStyle(document.documentElement).getPropertyValue('--font-impulso').trim()||'sans-serif';
  // só a fonte própria: a reserva do next/font é local(Arial), que o celular não tem, e derruba o load
  await document.fonts.load('200px '+fam.split(',')[0]).catch(e=>report('fonte do </>',e));const g=grid(x=>{x.font='100px '+fam;const w=x.measureText('</>').width;x.font=100*(S-20)/w+'px '+fam;x.fillText('</>',10,S*.7)},460);return{...g,lay:3,col:q=>flow(q.f)}},
 async dindin(){const p=place(img(tpl('t-dindin'))),g=grid(p.draw,1000);const c=near(['#3E8A62','#24563C','#E8B04A','#A8660A']);for(const q of g.cells)q.k=c(q);
  // moeda e o D serifado redesenhados na grade, no centro e no tamanho reais da logo
  const cx=p.X(999.85),cy=p.Y(1122),r=p.Y(1122+236)-cy;let m,bd=1e9;for(const q of g.cells){const d=Math.hypot(q.px-cx,q.py-cy);if(d<r)q.k='#E8B04A';else if(Math.hypot(q.px-cx-r*.07,q.py-cy-r*.09)<r*1.03)q.k='#A8660A';if(d<bd){bd=d;m=q}}
  const D=['111110.','0110011','0110011','0110011','0110011','0110011','0110011','111110.'];const oi=m.i-3,oj=m.j+4;const at=new Map(g.cells.map(q=>[q.i+','+q.j,q]));
  D.forEach((l,y)=>[...l].forEach((ch,x)=>{const q=at.get((oi+x)+','+(oj-y));if(q&&ch=='1'){q.k='#8A5206';q.z=.45}}));
  return{...g,lay:2,col:q=>q.k}},
 async domo(){const A=img(tpl('t-domo')),g=grid(place(A).draw,760),c=near(['#2C4A7C','#16233D']);for(const q of g.cells)q.k=c(q)=='#2C4A7C';return{...g,lay:3,col:q=>isDark()?(q.k?'#5F83B8':'#9BB8DE'):(q.k?'#2C4A7C':'#16233D')}},
 async micare(){const g=grid(place(img(tpl('t-micare')),5).draw,820);return{...g,lay:2,col:()=>isDark()?'#FAC9FF':'#781B80'}},
 async mind(){const g=grid(place(img(tpl('t-mind').replaceAll('currentColor','#010101').replace(/<path[^>]*opacity="0\.2"[^>]*>(<\/path>)?/,''))).draw,820),c=near(['#010101','#3fb950']);for(const q of g.cells)q.k=c(q)=='#010101';return{...g,lay:2,col:q=>q.k?INK():'#3fb950'}},
 async forge(){const g=grid(place(img(tpl('t-forge').replaceAll('currentColor','#010101'))).draw,900),c=near(['#010101','#EFAC39']);for(const q of g.cells)q.k=c(q)=='#010101';return{...g,lay:2,col:q=>q.k?INK():'#EFAC39'}}
};
// ---------- um renderizador só; cada figura copia o resultado para o seu canvas, que rola com a página ----------
export function mountFigures(){
const RMq=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fail=()=>document.body.classList.add('sem3d');
let R;try{R=new THREE.WebGLRenderer({antialias:true,alpha:true})}catch(e){report('renderizador 3D',e);fail();return()=>{}}
const off=new AbortController(),signal=off.signal;let dead=false,raf=0,io,ro,mo,geo,mat,im,floorGeo,floorM;
const destroy=()=>{if(dead)return;dead=true;off.abort();cancelAnimationFrame(raf);raf=0;io?.disconnect();ro?.disconnect();mo?.disconnect();geo?.dispose();mat?.dispose();im?.dispose();floorGeo?.dispose();floorM?.dispose();R.dispose();R.forceContextLoss()};
(async()=>{
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;R.toneMapping=THREE.NoToneMapping;R.setPixelRatio(1);R.setScissorTest(true);
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(22,1,1,80);
sc.add(new THREE.HemisphereLight(0xffffff,0xffeee2,1.95));const sun=new THREE.DirectionalLight(0xffffff,1.9);sun.position.set(-6,15,14);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-10,right:10,top:10,bottom:-9,near:1,far:50});sun.shadow.normalBias=.05;sun.shadow.radius=3;sc.add(sun);
floorM=new THREE.ShadowMaterial({color:0x2a1206,opacity:.2});floorGeo=new THREE.PlaneGeometry(90,90);const fl=new THREE.Mesh(floorGeo,floorM);fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;sc.add(fl);
// quadradinho sem chanfro (44 triângulos): a sombra desenha tudo de novo, então cada triângulo pesa dobrado
const s=new THREE.Shape(),a=.48,q=.37,t=.09;s.moveTo(-a+t,-a);s.lineTo(a-q,-a);s.quadraticCurveTo(a,-a,a,-a+q);s.lineTo(a,a-t);s.quadraticCurveTo(a,a,a-t,a);s.lineTo(-a+q,a);s.quadraticCurveTo(-a,a,-a,a-q);s.lineTo(-a,-a+t);s.quadraticCurveTo(-a,-a,-a+t,-a);
geo=new THREE.ExtrudeGeometry(s,{depth:.96,bevelEnabled:false,curveSegments:2});geo.translate(0,0,-.48);
const MAX=2300;mat=new THREE.MeshLambertMaterial();im=new THREE.InstancedMesh(geo,mat,MAX);im.castShadow=im.receiveShadow=true;im.frustumCulled=false;im.setColorAt(0,new THREE.Color());const grp=new THREE.Group();grp.add(im);sc.add(grp);
const rnd=(a,b)=>a+Math.random()*(b-a),E3=()=>new THREE.Vector3();
let DPR=Math.min(devicePixelRatio||1,2);
const slots=[];
class Slot{constructor(cv,g){this.cv=cv;this.g=g;this.cx=cv.getContext('2d');this.B=[];this.ry=this.tr=cv.dataset.vira?+cv.dataset.vira:-.16;this.seen=this.done=false;this.busy=0;this.time=0;
  for(const q of g.cells)for(let l=0;l<g.lay;l++)this.B.push({q,l,p:E3(),v:E3(),t:E3(),r:new THREE.Euler(),w:E3(),c:new THREE.Color(g.col(q)),tc:new THREE.Color(g.col(q)),at:0,free:false,s:1});this.size();this.pile()}
 size(){const r=this.cv.getBoundingClientRect();this.W=Math.max(2,Math.round(r.width*DPR));this.H=Math.max(2,Math.round(r.height*DPR));this.cv.width=this.W;this.cv.height=this.H;const as=this.W/this.H,g=this.g,k=+(this.cv.dataset.cabe||.78);
  this.u=Math.min(10*as*k/g.w,10*(+(this.cv.dataset.alt||.78))/g.h);for(const b of this.B)b.t.set(b.q.x*this.u,b.q.y*this.u,(b.l-(g.lay-1)/2+(b.l==g.lay-1?b.q.z:0))*this.u);if(this.done)for(const b of this.B)b.p.copy(b.t);this.busy=Math.max(this.busy,.1)}
 pile(){const w=this.g.w*this.u*.62;for(const b of this.B){if(this.cv.dataset.cai)b.p.set(rnd(-w,w),rnd(11,24),rnd(-1.5,1.5));else b.p.set(rnd(-w,w)*Math.sqrt(Math.random()),rnd(.3,1.4)*this.u*2,rnd(-1.6,1.6));b.r.set(rnd(-3,3),rnd(-3,3),rnd(-3,3))}}
 build(){this.done=false;for(const b of this.B){b.free=!!this.cv.dataset.cai||b.free;b.at=this.time+(b.q.y/this.g.h)*.9+rnd(0,.3)+(b.free?.25:.1)}this.busy=3.2}
 knock(){if(RMq||!this.done)return;this.done=false;for(const b of this.B){const d=Math.hypot(b.p.x,b.p.y-2)+.6;b.free=true;b.v.set(b.p.x/d*6+rnd(-1.5,1.5),rnd(0,6),rnd(-2,3));b.w.set(rnd(-8,8),rnd(-8,8),rnd(-8,8));b.at=this.time+1.5+(b.q.y/this.g.h)*.9+rnd(0,.3)}this.busy=4.6}
 still(){for(const b of this.B){b.p.copy(b.t);b.r.set(0,0,0);b.c.copy(b.tc)}this.done=true;this.busy=.05}
 paint(){for(const b of this.B)b.tc.set(this.g.col(b.q));if(RMq||!this.seen)for(const b of this.B)b.c.copy(b.tc);this.busy=Math.max(this.busy,.9)}
 step(dt){this.time+=dt;this.busy-=dt;const k=1-Math.exp(-dt*8),lim=Math.min(this.g.w*this.u*.75+.6,4.2*this.W/this.H-this.u);
  for(const b of this.B){if(this.time<b.at){if(b.free){b.v.y-=26*dt;b.p.addScaledVector(b.v,dt);b.r.x+=b.w.x*dt;b.r.y+=b.w.y*dt;b.r.z+=b.w.z*dt;const f=this.u*(.5+b.l*.5);if(b.p.y<f){b.p.y=f;b.v.y*=-.3;b.v.x*=.7;b.v.z*=.7;b.w.multiplyScalar(.6)}if(Math.abs(b.p.z)>1.8){b.p.z=Math.sign(b.p.z)*1.8;b.v.z*=-.4}if(Math.abs(b.p.x)>lim){b.p.x=Math.sign(b.p.x)*lim;b.v.x*=-.4}}}
   else{b.free=false;b.v.set(0,0,0);b.p.lerp(b.t,k);b.r.x-=b.r.x*k;b.r.y-=b.r.y*k;b.r.z-=b.r.z*k}b.c.lerp(b.tc,k)}
  if(this.busy<=0&&!this.done){for(const b of this.B){b.p.copy(b.t);b.r.set(0,0,0)}this.done=true}}
 draw(){const n=this.B.length;for(let i=0;i<n;i++){const b=this.B[i];Q.setFromEuler(b.r);im.setMatrixAt(i,M.compose(b.p,Q,V.set(this.u,this.u,this.u)));im.setColorAt(i,b.c)}im.count=n;im.instanceMatrix.needsUpdate=im.instanceColor.needsUpdate=true;
  floorM.opacity=isDark()||this.cv.dataset.escuro?.5:.17;grp.rotation.y=this.ry;cam.aspect=this.W/this.H;const d=5/Math.tan(11*Math.PI/180);cam.position.set(0,6.6,d);cam.lookAt(0,3.75,0);cam.updateProjectionMatrix();
  R.setViewport(0,0,this.W,this.H);R.setScissor(0,0,this.W,this.H);R.clear();R.render(sc,cam);this.cx.clearRect(0,0,this.W,this.H);this.cx.drawImage(R.domElement,0,R.domElement.height-this.H,this.W,this.H,0,0,this.W,this.H)}}
const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),V=E3();
// uma figura que falha some sozinha; as outras continuam
for(const cv of document.querySelectorAll('canvas[data-f]')){const name=cv.dataset.f;log('montando '+name);try{const g=await F[name]();if(dead)return;slots.push(new Slot(cv,g));log('ok '+name)}catch(e){report(name,e);const st=cv.closest('.st');if(st)st.style.visibility='hidden'}}
if(!slots.length){fail();destroy();return}
const fitR=()=>R.setSize(Math.max(...slots.map(s=>s.W)),Math.max(...slots.map(s=>s.H)),false);fitR();
let prev=0;const wake=()=>{if(!raf&&!document.hidden){prev=performance.now();raf=requestAnimationFrame(tick)}};
// qualidade automática: se os quadros seguidos demoram, este PC passa a desenhar sem sombra e em resolução 1x
let gaps=[],seq=false,lite=false;
const watch=gap=>{if(lite||gap>250)return;/* pausa longa é janela em segundo plano, não PC lento */gaps.push(gap);if(gaps.length<30)return;const med=gaps.sort((a,b)=>a-b)[15];gaps=[];if(med<=38)return;/* 38 ms: abaixo de ~26 quadros por segundo (30 fps de economia de bateria não conta) */
 lite=true;DPR=1;sun.castShadow=false;fl.visible=false;for(const s of slots){s.size();if(s.done)s.still()}fitR();for(const s of slots)s.draw()};
function tick(n){raf=0;if(seq)watch(n-prev);const dt=Math.min(.034,(n-prev)/1000);prev=n;let go=false;for(const s of slots){if(!s.vis)continue;const turn=Math.abs(s.tr-s.ry)>.002;if(s.busy>0||turn){if(!RMq)s.step(dt);else s.busy=0;s.ry+=(s.tr-s.ry)*.09;s.draw();go=true}}seq=go;if(go)raf=requestAnimationFrame(tick)}
io=new IntersectionObserver(es=>{for(const e of es){const s=slots.find(s=>s.cv==e.target);s.vis=e.isIntersecting;if(s.vis){s.busy=Math.max(s.busy,.05);if(!s.seen&&e.intersectionRatio>.35){s.seen=true;RMq?s.still():s.build()}}}wake()},{threshold:[0,.36,.6]});
for(const s of slots){io.observe(s.cv);if(RMq){s.still();continue}
 const hot=s.cv.closest('[data-hot]')||s.cv,base=s.tr;hot.addEventListener('pointermove',e=>{if(e.pointerType!='mouse')return;const r=hot.getBoundingClientRect();s.tr=((e.clientX-r.left)/r.width-.5)*.9;wake()},{passive:true,signal});hot.addEventListener('pointerleave',()=>{s.tr=base;wake()},{signal});
 if(!s.cv.closest('a'))s.cv.addEventListener('click',()=>{s.knock();wake()},{signal})}
let dark=isDark();mo=new MutationObserver(()=>{if(dark===isDark())return;dark=isDark();slots.forEach(s=>s.paint());wake()});mo.observe(document.documentElement,{attributes:true,attributeFilter:['class']});
ro=new ResizeObserver(es=>{for(const e of es){const s=slots.find(s=>s.cv==e.target),r=s.cv.getBoundingClientRect();if(Math.abs(Math.round(r.width*DPR)-s.W)>1||Math.abs(Math.round(r.height*DPR)-s.H)>1){s.size();fitR();if(s.seen&&s.done){s.still()}s.draw()}}wake()});for(const s of slots)ro.observe(s.cv);document.addEventListener('visibilitychange',wake,{signal});wake();
})().catch(e=>{report('figuras',e);fail();destroy()});
return destroy;
}
