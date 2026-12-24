// Simulasi bisnis untuk studi kasus. Semua angka dihitung di sini, asumsinya ditulis di halaman.
{
const jt=1e6,id=(n,d=0)=>n.toLocaleString('id-ID',{maximumFractionDigits:d});
const rp=n=>{const a=Math.abs(n),s=n<0?'minus ':'';const q=a<1e4?10:100;return (s+(a>=999.5e6?`Rp ${id(a/1e9,2)} miliar`:a>=999500?`Rp ${id(a/jt,a<1e8?1:0)} juta`:`Rp ${id(Math.round(a/q)*q)}`)).replaceAll('Rp ','Rp\u00a0')};
const ax=n=>{const a=Math.abs(n);return n?(n<0?'minus ':'')+(a>=1e9?id(a/1e9,1)+' M':a>=jt?id(a/jt,1)+' jt':id(a/1e3)+' rb'):'0'};
const kas=(modal,bulan,f)=>{let c=-modal;const a=[c];for(let i=1;i<=bulan;i++){c+=f(i);a.push(c)}return a};
const balik=a=>{const i=a.findIndex(v=>v>=0);return i<0?0:i};
const M={
rimba:{x:'Bulan',in:{h:['Harga jual per pouch',60e3,130e3,5e3,85e3,rp],g:['Harga biji mentah per kg',70e3,200e3,2e3,106e3,rp],v:['Penjualan matang per bulan',300,2500,50,1200,n=>id(n)+' pouch']},
 sk:{'Hati hati':{h:80e3,g:120e3,v:900},'Dasar':{h:85e3,g:106e3,v:1200},'Optimis':{h:90e3,g:98e3,v:1600}},
 f({h,g,v}){const biji=g/.85*.2,m=h*.9-biji-8000,T=28*jt,vol=i=>i>=10?v:300+(v-300)*(i-1)/9,k=kas(150*jt,36,i=>vol(i)*m-T),L=v*m-T,b=balik(k),bep=m>0?Math.ceil(T/m):0;
  return{s:[[bep?id(bep)+' pouch':'Tidak ada','titik impas per bulan'],[rp(L),L<0?'rugi per bulan saat matang':'laba per bulan saat matang',L],[rp(Math.min(...k)),'posisi kas terdalam',-1],[b?'Bulan ke '+b:'Lewat 36 bulan','modal Rp 150 juta kembali',b?0:-1]],
  y:[{n:'Kas kumulatif',d:k}],pt:`Dari satu pouch seharga ${rp(h)}`,p:[['Biji kopi',biji],['Kemasan dan label',4500],['Sangrai dan tenaga',3500],['Komisi toko dan kirim',h*.1],['Sisa untuk biaya tetap dan laba',m,1]],
  r:[`Harga jual turun di bawah ${rp((T/v+biji+8000)/.9)} per pouch.`,`Biji mentah naik di atas ${rp((h*.9-8000-T/v)*.85/.2)} per kg.`,`Penjualan berhenti di ${id(Math.round(bep/2))} pouch per bulan, ruginya ${rp(Math.abs(Math.round(bep/2)*m-T))} setiap bulan.`]}}},
siklus:{x:'Bulan',in:{c:['Jumlah sapi',1,15,1,4,n=>id(n)+' ekor'],k:['Nilai kompos per kg',400,2500,100,1000,rp],p:['Pakan yang dihemat batang pisang',5,50,5,30,n=>n+'%']},
 sk:{'Hati hati':{c:4,k:700,p:20},'Dasar':{c:4,k:1000,p:30},'Optimis':{c:6,k:1200,p:35}},
 f({c,k,p}){const A=c*1500*k,B=c*12000*365*p/100,W=12*(150e3+25e3*c),S=600e3,n=A+B-W-S,q=kas(6*jt,24,()=>n/12),b=balik(q);
  return{s:[[rp(n),n<0?'rugi per tahun':'tambahan hasil per tahun',n],[b?'Bulan ke '+b:'Lewat 24 bulan','modal Rp 6 juta kembali',b?0:-1],[id(c*1.5,1)+' ton','kompos per tahun'],[rp(B),'pakan yang tidak perlu dibeli per tahun']],
  y:[{n:'Kas kumulatif',d:q}],pt:'Dalam satu tahun',p:[['Nilai kompos',A],['Pakan yang dihemat',B],['Tenaga tambahan',-W],['Langganan aplikasi',-S],['Tambahan hasil bersih',n,1]],
  r:[`Kompos tidak terpakai atau tidak terjual. Hasilnya menjadi ${rp(B-W-S)} per tahun.`,`Batang pisang tidak dicacah untuk pakan. Hasilnya menjadi ${rp(A-W-S)} per tahun.`,`Tenaga tambahan lebih dari ${rp((A+B-S)/12)} per bulan.`]}}},
agriwise:{x:'Panen yang rusak karena penyakit (%)',in:{l:['Luas kebun tomat',.1,2,.1,.5,n=>id(n,1)+' hektare'],r:['Panen rusak tanpa deteksi dini',0,60,5,20,n=>n+'%'],e:['Kerusakan yang berhasil dicegah',0,80,5,40,n=>n+'%']},
 sk:{'Hati hati':{l:.5,r:15,e:20},'Dasar':{l:.5,r:20,e:40},'Optimis':{l:.5,r:30,e:50}},
 f({l,r,e}){const R=95704255*l,C=62756129*l,S=750e3,a=L=>R*(1-L/100)-C,w=L=>R*(1-L/100*(1-e/100))-C-S,X=[...Array(13)].map((_,i)=>i*5),d=w(r)-a(r),b0=(1-C/R)*100,b1=Math.min(100,(1-(C+S)/R)*100/(1-e/100));
  return{xs:X,at:r/5,s:[[rp(d),d<0?'rugi tambahan per musim':'tambahan hasil per musim',d],[rp(w(r)),w(r)<0?'rugi musim itu dengan AGRIWISE':'laba musim itu dengan AGRIWISE',w(r)],[id(S/R*100,1)+'%','panen yang perlu diselamatkan agar biayanya tertutup'],[`${id(b0)}% ke ${id(b1)}%`,'batas kerusakan sebelum kebun merugi, tanpa dan dengan AGRIWISE']],
  y:[{n:'Dengan AGRIWISE',d:X.map(w)},{n:'Tanpa AGRIWISE',d:X.map(a)}],pt:`Satu musim di ${id(l,1)} hektare`,p:[['Penerimaan bila panen normal',R],['Panen yang rusak',-R*r/100],['Panen yang terselamatkan',R*r/100*e/100],['Biaya budidaya',-C],['Aplikasi dan waktu pengecekan',-S],['Laba musim itu',w(r),1]],
  r:[`Tidak ada serangan sama sekali. Biaya ${rp(S)} per musim tidak kembali.`,`Peringatan datang tapi tidak ditindaklanjuti di kebun.`,`Kerusakan melewati ${id(b1)}%. Kebun tetap merugi walau memakai aplikasi.`]}}},
seraloka:{x:'Bulan',in:{v:['Produksi tiap mitra per tahun',1,12,.5,5,n=>id(n,1)+' juta unit'],t:['Royalti dari harga jual',2,10,.5,5,n=>id(n,1)+'%'],j:['Jarak antar mitra baru',3,12,1,5,n=>n+' bulan']},
 sk:{'Hati hati':{v:4,t:5,j:7},'Dasar':{v:5,t:5,j:5},'Optimis':{v:6,t:5.5,j:4}},
 f({v,t,j}){const H=1800,ro=H*t/100,R=v*jt*ro/12,T=85*jt,n=i=>i<7?0:Math.min(8,1+Math.floor((i-7)/j)),k=kas(900*jt,48,i=>n(i)*R+(n(i)-n(i-1))*75*jt-T),b=balik(k),u=270-ro,L=n(48)*R-T;
  return{s:[[id(Math.ceil(T/R))+' mitra aktif','titik impas bulanan'],[rp(L),`${L<0?'rugi':'laba'} per bulan dengan ${n(48)} mitra`,L],[rp(Math.min(...k)),'posisi kas terdalam',-1],[b?'Bulan ke '+b:'Lewat 48 bulan','modal Rp 900 juta kembali',b?0:-1]],
  y:[{n:'Kas kumulatif',d:k}],pt:'Dari satu nampan seharga Rp 1.800 di pabrik mitra',p:[['Bahan serat',610],['Tenaga',290],['Energi pengeringan',240],['Kemas dan kirim',230],['Cetakan',160],['Royalti untuk SeraLoka',ro],['Sisa untuk mitra',u,1]],
  r:[`Hanya ${Math.max(1,Math.ceil(T/R)-1)} mitra yang jalan. Ruginya ${rp(Math.abs(Math.max(1,Math.ceil(T/R)-1)*R-T))} setiap bulan.`,`Mitra pertama mundur dari bulan ke 7. Setiap bulan tunggu memakan ${rp(T)}.`,u>0?`Mitra butuh ${id(Math.ceil(1e9/(u*v*jt/12)))} bulan untuk mengembalikan investasi Rp 1 miliar. Kalau terlalu lama, mereka tidak akan ikut.`:'Royalti setinggi ini menghabiskan seluruh sisa untuk mitra.']}}}
};
globalThis.ANGKA=M;
for(const el of document.querySelectorAll('[data-angka]')){
 const m=M[el.dataset.angka],q=s=>el.querySelector(s),v=Object.fromEntries(Object.entries(m.in).map(([k,a])=>[k,a[4]]));
 q('.ak-in').innerHTML=Object.entries(m.in).map(([k,a])=>`<label><span>${a[0]}</span><output></output><input type="range" data-k="${k}" min="${a[1]}" max="${a[2]}" step="${a[3]}" value="${a[4]}"></label>`).join('');
 q('.ak-sk').innerHTML=Object.keys(m.sk).map(k=>`<button type="button">${k}</button>`).join('');
 const G=q('.ak-g'),tip=q('.ak-tip');let R,geo;
 const chart=()=>{const W=Math.max(300,G.clientWidth),H=W<560?300:400,ml=W<560?88:112,mr=12,mt=16,mb=46,S=R.y,N=S[0].d.length,all=S.flatMap(s=>s.d).concat(0);let lo=Math.min(...all),hi=Math.max(...all);
  const raw=(hi-lo)/5,p=10**Math.floor(Math.log10(raw)),st=[1,2,2.5,5,10].map(a=>a*p).find(a=>a>=raw);lo=Math.floor(lo/st)*st;hi=Math.ceil(hi/st)*st;
  const X=i=>ml+(W-ml-mr)*i/(N-1),Y=n=>mt+(H-mt-mb)*(hi-n)/(hi-lo),z=Y(0);geo={X,Y,N,W,H,mt,mb};let o='';
  for(let t=lo;t<=hi+st/2;t+=st){const u=Math.abs(t)<st/1e6?0:t;o+=`<path d="M${ml} ${Y(u)}H${W-mr}" stroke="${u?'#0000001c':'#000'}" stroke-width="${u?1:1.5}"/><text x="${ml-10}" y="${Y(u)+4}" text-anchor="end">${ax(u)}</text>`}
  const xs=R.xs||[...Array(N).keys()],ev=R.xs?(W<560?4:2):(W<560?12:6);xs.forEach((t,i)=>{if(i%ev===0)o+=`<text x="${X(i)}" y="${H-24}" text-anchor="middle">${id(t)}</text>`});o+=`<text x="${ml+(W-ml-mr)/2}" y="${H-4}" text-anchor="middle">${m.x}</text>`;
  const L=d=>d.map((n,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(n).toFixed(1)).join('');
  if(S.length<2){const A=L(S[0].d)+`L${X(N-1)} ${z}L${X(0)} ${z}Z`;o+=`<clipPath id="ka"><rect x="0" y="0" width="${W}" height="${z}"/></clipPath><clipPath id="kb"><rect x="0" y="${z}" width="${W}" height="${H-z}"/></clipPath><g clip-path="url(#ka)"><path d="${A}" fill="#1f8a5b" fill-opacity=".2"/><path d="${L(S[0].d)}" fill="none" stroke="#1f8a5b" stroke-width="3"/></g><g clip-path="url(#kb)"><path d="${A}" fill="#cf5a2a" fill-opacity=".2"/><path d="${L(S[0].d)}" fill="none" stroke="#cf5a2a" stroke-width="3"/></g>`;
   const b=balik(S[0].d);if(b){const e=X(b)>W*.6;o+=`<circle cx="${X(b)}" cy="${Y(S[0].d[b])}" r="6" fill="#111" stroke="#fff" stroke-width="2"/><text class="t" x="${X(b)+(e?-10:10)}" y="${e?z-14:z+22}" text-anchor="${e?'end':'start'}">Modal kembali</text>`}}
  else S.forEach((s,i)=>{const c=i?'#cf5a2a':'#1f8a5b';o+=`<path d="${L(s.d)}" fill="none" stroke="${c}" stroke-width="3"${i?' stroke-dasharray="7 5"':''}/><circle cx="${X(R.at)}" cy="${Y(s.d[R.at])}" r="6" fill="${c}" stroke="#fff" stroke-width="2"/>`});
  o+=`<path class="cr" d="" stroke="#111" stroke-width="1"/>`;G.innerHTML=`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${el.dataset.alt}">${o}</svg>`};
 const show=e=>{const b=G.getBoundingClientRect(),i=Math.max(0,Math.min(geo.N-1,Math.round((e.clientX-b.left-geo.X(0))/(geo.X(1)-geo.X(0))))),x=geo.X(i);G.querySelector('.cr').setAttribute('d',`M${x} ${geo.mt}V${geo.H-geo.mb}`);tip.hidden=false;tip.innerHTML=`<b>${R.xs?R.xs[i]+'% rusak':'Bulan '+i}</b>`+R.y.map(s=>`<span>${R.y.length>1?s.n+': ':''}${rp(s.d[i])}</span>`).join('');tip.style.left=Math.max(0,Math.min(b.width-tip.offsetWidth,x+14))+'px'};
 G.onpointermove=G.onpointerdown=show;G.onpointerleave=()=>{tip.hidden=true;G.querySelector('.cr').setAttribute('d','')};
 const draw=()=>{R=m.f(v);for(const i of el.querySelectorAll('.ak-in input')){const k=i.dataset.k;i.value=v[k];const t=m.in[k][5](v[k]);i.previousElementSibling.textContent=t;i.setAttribute('aria-valuetext',t)}
  [...q('.ak-sk').children].forEach(b=>b.setAttribute('aria-pressed',Object.entries(m.sk[b.textContent]).every(([k,n])=>v[k]===n)));
  q('.ak-s').innerHTML=R.s.map(([a,b,t])=>`<li${t<0?' class="neg"':''}><b>${a}</b><span>${b}</span></li>`).join('');
  const mx=Math.max(...R.p.map(a=>Math.abs(a[1])));q('.ak-pt').textContent=R.pt;q('.ak-p').innerHTML=R.p.map(([a,n,t])=>`<li${t?' class="tot"':''}><span>${a}</span><b>${rp(n)}</b><i style="width:${Math.max(.6,Math.abs(n)/mx*100)}%;background:${t?(n<0?'#cf5a2a':'#1f8a5b'):n<0?'#cf5a2a99':'#1119'}"></i></li>`).join('');
  q('.ak-r').innerHTML=R.r.map(a=>`<li>${a}</li>`).join('');q('.ak-lg').innerHTML=R.y.length>1?R.y.map((s,i)=>`<span><i class="${i?'d':''}"></i>${s.n}</span>`).join(''):'<span><i class="d s"></i>Modal belum kembali</span><span><i></i>Modal sudah kembali</span>';chart()};
 q('.ak-in').oninput=e=>{v[e.target.dataset.k]=+e.target.value;draw()};
 q('.ak-sk').onclick=e=>{const b=e.target.closest('button');if(b){Object.assign(v,m.sk[b.textContent]);draw()}};
 draw();new ResizeObserver(chart).observe(G);
}
}
