// Líquido do contato. Corpo contínuo; gotas, bolhas e respingos são quadradinhos com os cantos da Impulso.
// mountLiquid() recebe os elementos e devolve a função que desmonta tudo.
export function mountLiquid({sec,cv,air,copy,pin:pinEl,footer}){
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const x=cv.getContext('2d'),ax=air.getContext('2d');if(!x||!ax)return()=>{};
const off=new AbortController(),signal=off.signal;let dead=false;footer.classList.add('liq-on');
const C=['#FF9A2E','#FF5411','#D93A00'],SIDE={'#FF9A2E':'#FF5411','#FF5411':'#D93A00','#D93A00':'#A82C00'};
let W,H,D,N,Z,U,full,lvl=0,T=0,vis=false,raf=0,t0=0,drops=[],bits=[],bub=[],left=[],next=.5,ly=null,on=false,drain=-1,plan=[],foot=0;
const h=new Float32Array(120),v=new Float32Array(120),d=new Float32Array(120),dv=new Float32Array(120),lag=new Float32Array(120),R=(a,b)=>a+Math.random()*(b-a);
const Ls=[{c:C[2],g:1.25,p:0,s:.9,a:7,y:38},{c:C[0],g:1.1,p:2,s:-1.1,a:6,y:18},{c:C[1],g:1,p:4,s:1.3,a:5,y:0}];
function size(){W=cv.clientWidth;H=cv.clientHeight;D=Math.min(devicePixelRatio||1,2);cv.width=W*D;cv.height=H*D;air.width=innerWidth*D;air.height=innerHeight*D;N=W<700?56:96;Z=W<700?.6:1;U=W<700?6:9;const b=copy;full=Math.max(.16,1-(b.offsetTop+b.offsetHeight+b.offsetParent.offsetTop+62*Z+22)/H)}
const at=(A,X)=>{const i=Math.max(0,Math.min(N-1.001,X/W*(N-1))),a=i|0,r=i-a,p=A[Math.max(0,a-1)],b=A[a],c=A[a+1],e=A[Math.min(N-1,a+2)];return b+.5*r*(c-p+r*(2*p-5*b+4*c-e+r*(3*(b-c)+e-p)))};
const Y=(X,o)=>H*(1-lvl)+10+(at(h,X)*o.g+Math.sin(X*.0052+o.p+T*o.s)*o.a+Math.sin(X*.0021-T*.6+o.p*2)*o.a*1.3-o.y)*Z*Math.min(1,lvl*9)+(lvl<.02?40:0)+at(d,X);
const hit=(X,f)=>{const i=X/W*(N-1);for(let j=0;j<N;j++){const e=(j-i)*W/N/(W<700?34:62);v[j]+=f*(1-e*e)*Math.exp(-e*e)}};
// a peça: dois cantos grandes, dois pequenos, e uma lateral mais escura
function leaf(g,X,Yy,s,c,a=0,side=true){g.save();g.translate(X,Yy);if(a)g.rotate(a);const r=[s*.46,s*.12,s*.46,s*.12],p=(o,col)=>{g.fillStyle=col;g.beginPath();g.roundRect(-s/2+o,-s/2+o,s,s,r);g.fill()};if(side)p(s*.16,SIDE[c]);p(0,c);g.restore()}
const DROP=['..0..','..0..','.000.','00111','11111','11122','.222.'],RING=['.00.','0..0','0..0','.00.'];
const cells=(m,f)=>m.forEach((l,j)=>[...l].forEach((ch,i)=>ch!='.'&&f(i-(l.length-1)/2,j-(m.length-1)/2,+ch)));
const splash=(X,Yy,n,f)=>{for(let i=0;i<n;i++)bits.push({x:X+R(-U,U),y:Yy-6,vx:R(-1,1)*190*f,vy:-R(130,400)*f,s:U*R(.55,1.15),c:C[i%3],a:R(0,6),w:R(-7,7)})};
// ao subir a página: colunas do líquido caem em tempos diferentes e soltam pedaços
function letGo(){drain=0;const a=R(0,6),b=R(0,6);for(let i=0;i<N;i++){const u=i/(N-1);lag[i]=Math.pow(.5+.27*Math.sin(u*(W<700?13:25)+a)+.23*Math.sin(u*(W<700?7:14)+b),1.5);dv[i]=0}
 plan=[];for(let i=1;i<N-1;i++)if(lag[i]>lag[i-1]&&lag[i]>=lag[i+1])plan.push({i,t:lag[i]*.5,big:true});for(let n=0;n<(W<700?7:15);n++){const i=1+(Math.random()*(N-2)|0);plan.push({i,t:R(.02,.4),big:false})}}
function detach(P,top){const X=P.i/(N-1)*W,y=Y(X,Ls[0])+top,u=U*(P.big?1.15:R(.8,1.3)),m=Math.abs(X-W/2)<copy.offsetWidth/2+U*4,wait=P.big?R(.3,.75):R(.1,.9),put=(a,b,c)=>left.push({x:X+a*u,y:y+b*u-u,v:0,m,s:u*.97,c,at:wait+R(0,.16)-b*.055,k:R(.7,1.1)});
 if(P.big&&Math.random()<.6)cells(DROP,(a,b,c)=>put(a,b,C[c]));else if(P.big)cells(['.00.','0011','1112','.22.'],(a,b,c)=>put(a,b,C[c]));else if(Math.random()<.4)cells(['01','12'],(a,b,c)=>put(a,b,C[c]));else put(0,0,C[Math.random()*3|0])}
function frame(n){raf=0;const dt=Math.min(.033,(n-t0)/1000);t0=n;const r=sec.getBoundingClientRect(),V=innerHeight,top=r.top;if(ly===null)ly=top;const ds=top-ly;ly=top;
 // chega: sobe sozinho; volta: escorre
 if(RM)on=true;else if(!on&&top<V*.55&&(ds<0||top<=2)){on=true;drain=-1;if(lvl<=0){d.fill(0);dv.fill(0)}}else if(on&&ds>0&&top>V*.03){on=false;if(lvl>.03)letGo()}
 const pin=RM?1:Math.max(0,Math.min(1,-top/Math.max(1,r.height-H)));
 if(on){const w=full*(.88+.12*pin);lvl+=RM?w-lvl:(w-lvl)*(1-Math.exp(-dt*3.4));for(let i=0;i<N;i++)d[i]*=Math.exp(-dt*7)}
 else if(drain>=0){drain+=dt;let low=1e9;for(let i=0;i<N;i++){if(drain>lag[i]*.5){dv[i]+=2300*dt;d[i]+=dv[i]*dt}low=Math.min(low,d[i])}plan=plan.filter(p=>{if(drain<p.t)return true;detach(p,pinEl.getBoundingClientRect().top);return false});if(low>lvl*H+90){drain=-1;lvl=0;d.fill(0);dv.fill(0)}}
 if(!RM){T+=dt;if(Math.abs(ds)<300)for(let i=0;i<N;i++)v[i]+=Math.max(-3,Math.min(3,ds*.03))*Math.sin(i/N*7+T*2);
  for(let s=0;s<2;s++){for(let i=0;i<N;i++){const a=h[i-1]??h[i],b=h[i+1]??h[i];v[i]=(v[i]+(a+b-2*h[i])*.24-h[i]*.01)*.976}for(let i=0;i<N;i++)h[i]=Math.max(-50,Math.min(50,h[i]+v[i]*.5))}}
 x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);
 if(!RM){next-=dt;if(next<0&&on&&lvl>.06){next=1.9;drops.push({x:W*(W<700?.965:.8),y:-40,v:60})}
  const u=W<700?4.2:7.5;drops=drops.filter(o=>{o.v+=1400*dt;o.y+=o.v*dt;if(o.y>Y(o.x,Ls[0])){if(on){hit(o.x,11);splash(Math.min(o.x,W-14),Y(o.x,Ls[0]),W<700?7:11,W<700?.75:1)}return false}cells(DROP,(a,b,c)=>leaf(x,o.x+a*u,o.y+b*u,u*.97,C[c]));return true});
  bits=bits.filter(b=>{b.vy+=1000*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.a+=b.w*dt;leaf(x,b.x,b.y,b.s,b.c,b.a);return b.vy<0||b.y<Y(b.x,Ls[0])+4})}
 for(const o of Ls){x.fillStyle=o.c;x.beginPath();x.moveTo(-5,H+9);for(let X=-5;X<=W+9;X+=W<700?5:8)x.lineTo(X,Math.min(H+9,Y(X,o)));x.lineTo(W+9,H+9);x.fill()}
 if(!RM&&on&&lvl>.1&&bub.length<(W<700?8:18)&&Math.random()<.07)bub.push({x:R(20,W-20),y:H+20,ring:Math.random()<.4,s:U*R(.6,1.15),p:R(0,6)});
 bub=bub.filter(b=>{b.y-=(b.ring?58:40)*dt;const X=b.x+Math.sin(T*1.4+b.p)*7,g=Math.max(0,Math.min(1,(H-b.y-40)/110)),s=b.s*g;if(s>.6){if(b.ring)cells(RING,(i,j)=>leaf(x,X+i*s,b.y+j*s,s*.95,C[0],0,false));else leaf(x,X,b.y,s,C[0],0,false)}
  if(b.y<Y(b.x,Ls[2])+b.s*(b.ring?2:1)){if(on){hit(b.x,-b.s*.07);splash(b.x,Y(b.x,Ls[0]),b.ring?4:2,.5)}return false}return b.y<H+40});
 // pedaços que ficaram para trás: presos à tela, caem depois; na coluna do texto (m) acompanham a seção, para nunca cruzar com ele
 if(left.length||air.dataset.on){ax.setTransform(D,0,0,D,0,0);ax.clearRect(0,0,innerWidth,V);const pt=pinEl.getBoundingClientRect().top;ax.save();ax.beginPath();ax.rect(0,0,innerWidth,Math.max(0,pt));ax.clip();left=left.filter(b=>{b.at-=dt;if(b.m&&ds>0)b.y+=ds;if(b.at>0)b.y+=9*dt;else{b.v+=1500*b.k*dt;b.y+=b.v*dt}if(b.y<pt+b.s)leaf(ax,b.x,b.y,b.s,b.c);leaf(x,b.x,b.y-pt,b.s,b.c);return b.y<V+30});ax.restore();air.dataset.on=left.length?1:''}
 foot=on?Math.max(0,Math.min(1,(lvl/full-.6)/.25)):Math.max(0,foot-dt*6);footer.style.opacity=foot;
 if((vis||left.length)&&!RM)raf=requestAnimationFrame(frame)}
const go=()=>{if(!raf){t0=performance.now();raf=requestAnimationFrame(frame)}};
const io=new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)go();else if(!left.length){on=false;drain=-1;lvl=0;d.fill(0);ly=null;drops=[];bits=[];bub=[]}});io.observe(sec);
addEventListener('resize',()=>{size();go()},{signal});document.fonts.ready.then(()=>{if(!dead){size();go()}});
return()=>{dead=true;off.abort();io.disconnect();cancelAnimationFrame(raf);raf=0;ax.clearRect(0,0,air.width,air.height);air.dataset.on='';footer.classList.remove('liq-on');footer.style.opacity=''};
}
