// Tombol magnet: tombol terdekat tertarik ke kursor, lalu kembali dengan pegas.
(()=>{
if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
const tenang=matchMedia('(prefers-reduced-motion:reduce)'),PILIH='.btn:not(.ans .btn),.ks span:not(.mg)';
const JARAK=64,TARIK=.38,MAKS=18,st=new Map();let mx=-1e4,my=-1e4,jalan=0,lalu=0;
const batas=(v,m)=>Math.max(-m,Math.min(m,v));
function isi(b){let s=b.firstElementChild;if(s?.classList.contains('mg'))return s;
  s=document.createElement('span');s.className='mg';s.style.cssText='display:inline-flex;align-items:center;gap:inherit;pointer-events:none;min-height:0;padding:0;border:0';
  s.append(...b.childNodes);b.append(s);return s}
function pilih(){if(tenang.matches||document.querySelector('dialog[open]'))return null;
  let hasil=null,dekat=JARAK;
  for(const b of document.querySelectorAll(PILIH)){const r=b.getBoundingClientRect();if(!r.width)continue;
    const o=st.get(b)||{x:0,y:0},cx=r.left-o.x+r.width/2,cy=r.top-o.y+r.height/2,dx=mx-cx,dy=my-cy;
    const d=Math.hypot(Math.max(0,Math.abs(dx)-r.width/2),Math.max(0,Math.abs(dy)-r.height/2));
    if(d<dekat){dekat=d;hasil={b,dx,dy,d}}}
  return hasil}
function gerak(t){const dt=Math.min(.032,(t-lalu)/1000||.016);lalu=t;
  const p=pilih();if(p&&!st.has(p.b))st.set(p.b,{x:0,y:0,vx:0,vy:0,s:isi(p.b)});
  for(const[b,o]of st){let tx=0,ty=0;
    if(p?.b===b){const k=TARIK*(1-p.d/JARAK*.75);tx=batas(p.dx*k,MAKS);ty=batas(p.dy*k,MAKS)}
    // pegas: kaku 210, redam 17, sedikit memantul saat lepas
    for(let i=0;i<2;i++){const h=dt/2;o.vx+=((tx-o.x)*210-o.vx*17)*h;o.vy+=((ty-o.y)*210-o.vy*17)*h;o.x+=o.vx*h;o.y+=o.vy*h}
    if(!b.isConnected||(!tx&&!ty&&Math.abs(o.x)+Math.abs(o.y)<.05&&Math.abs(o.vx)+Math.abs(o.vy)<.5)){b.style.translate=o.s.style.translate='';st.delete(b);continue}
    b.style.translate=o.x.toFixed(2)+'px '+o.y.toFixed(2)+'px';o.s.style.translate=(o.x*.4).toFixed(2)+'px '+(o.y*.4).toFixed(2)+'px'}
  jalan=st.size?requestAnimationFrame(gerak):0}
const bangun=()=>{if(!jalan){lalu=performance.now();jalan=requestAnimationFrame(gerak)}};
addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;mx=e.clientX;my=e.clientY;bangun()},{passive:true});
addEventListener('scroll',()=>{if(mx>-1e4)bangun()},{passive:true});
document.documentElement.addEventListener('pointerleave',()=>{mx=my=-1e4;bangun()});
})();
