// Diagnóstico no próprio aparelho: com ?debug no endereço, escreve na tela o que as figuras fizeram e o que falhou.
// Sem ?debug, só vai para o console.
let box;
const on=()=>typeof location!=='undefined'&&new URLSearchParams(location.search).has('debug');
const text=v=>v instanceof Error?`${v.name}: ${v.message}\n${(v.stack||'').split('\n').slice(0,4).join('\n')}`:String(v?.message??v?.type??v);
function write(line){
 if(!box){box=document.createElement('pre');box.style.cssText='position:fixed;left:8px;right:8px;bottom:8px;max-height:55vh;overflow:auto;z-index:99999;margin:0;padding:10px;background:#000;color:#fff;font:11px/1.4 monospace;white-space:pre-wrap;word-break:break-word;border-radius:8px';
  document.body.appendChild(box);
  const gl=document.createElement('canvas').getContext('webgl2');
  box.textContent=`${navigator.userAgent}\ntela ${innerWidth}x${innerHeight} @${devicePixelRatio} · webgl2 ${gl?'sim':'não'} · menos movimento ${matchMedia('(prefers-reduced-motion: reduce)').matches?'sim':'não'}\n`;
  addEventListener('error',e=>write('erro na página: '+text(e.error||e.message)));
  addEventListener('unhandledrejection',e=>write('promessa rejeitada: '+text(e.reason)));
  const ce=console.error;console.error=(...a)=>{write('console: '+a.map(text).join(' '));ce(...a)};
 }
 box.textContent+=line+'\n';
}
export function log(line){if(on())write(line)}
export function report(where,e){if(on())write(`FALHOU ${where}: ${text(e)}`);else console.error(where,e)}
