tailwind.config={theme:{borderRadius:{DEFAULT:'0',full:'0'},extend:{colors:{mori:'#EFE7D4',soga:'#6B3E1F',tan:'#B08B57',nila:'#1B2A55',tinta:'#2B1D12'},fontFamily:{serif:['"Playfair Display"','serif'],script:['"Pinyon Script"','cursive'],sans:['"Instrument Sans"','sans-serif']}}}};
document.head.insertAdjacentHTML('beforeend',`<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,900;1,500&family=Pinyon+Script&family=Instrument+Sans:wght@400;500;600&display=swap" rel="stylesheet"><style>
body{background:#EFE7D4 url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='2'/><feColorMatrix values='0 0 0 0 .4 0 0 0 0 .3 0 0 0 0 .2 0 0 0 .09 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")}
.nav{background:repeating-linear-gradient(100deg,rgba(255,255,255,.07) 0 2px,transparent 2px 9px),#B08B57;color:#fff}
.lencana{clip-path:polygon(0 0,100% 0,100% 80%,50% 100%,0 80%)}
#tunnel{position:fixed;inset:0;width:100%;height:100%;z-index:100;pointer-events:none;opacity:0;transition:opacity .6s}
#tunnel.on{opacity:1;pointer-events:all}
main{transition:transform 1s cubic-bezier(.5,0,1,1),opacity 1s}main.zoom{transform:scale(1.5);opacity:0}
.hero-t{text-shadow:0 2px 18px rgba(0,0,0,.45)}
.btn{display:inline-block;text-align:center;border:1px solid #6B3E1F;padding:.7rem 1.4rem;font-weight:600;transition:.2s}
.btn.f{background:#6B3E1F;color:#EFE7D4}.btn.f:hover{background:#1B2A55;border-color:#1B2A55}
.btn.o:hover{background:#6B3E1F;color:#EFE7D4}.btn.w{border-color:#fff;color:#fff}.btn.w:hover{background:#fff;color:#2B1D12}.btn.t{background:#B08B57;border-color:#B08B57;color:#fff}.btn.t:hover{background:#6B3E1F}
.rv{opacity:0;transform:translateY(28px);transition:opacity .9s cubic-bezier(.2,.7,.2,1),transform .9s cubic-bezier(.2,.7,.2,1);transition-delay:var(--d,0s)}
.rv.in{opacity:1;transform:none}
@keyframes rise{from{opacity:0;transform:translateY(36px)}to{opacity:1;transform:none}}
@keyframes clipIn{from{clip-path:inset(0 50% 0 50%)}to{clip-path:inset(0)}}
@keyframes down{from{transform:translateY(-100%)}}
@keyframes sl{from{transform:translateX(-100%)}}
.rise{animation:rise .9s cubic-bezier(.2,.7,.2,1) both;animation-delay:var(--d,0s)}
.hero-img{animation:clipIn 1.3s cubic-bezier(.7,0,.2,1) both}
.nav{animation:down .7s cubic-bezier(.2,.7,.2,1) both}
[data-rise]:not(.rise){opacity:0}[data-hero]:not(.hero-img){opacity:0}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}.rv{opacity:1;transform:none}}
</style>`);
const $=s=>document.querySelector(s),rp=n=>'Rp'+Math.round(n).toLocaleString('id-ID');
const S={g:(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},s:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const P=[
{id:1,n:'Kawung Soga',m:'kawung',t:'Tulis',d:'Solo',h:1250000,s:6,c:['#6B3E1F','#E6CFA3'],b:'Katun primissima',u:'Kain 2 m'},
{id:2,n:'Parang Rusak Nila',m:'parang',t:'Tulis',d:'Yogyakarta',h:1480000,s:3,c:['#1B2A55','#E9E2D0'],b:'Katun primissima',u:'Kain 2 m'},
{id:3,n:'Mega Mendung',m:'mendung',t:'Cap',d:'Cirebon',h:385000,s:14,c:['#2C4378','#EDE4CF'],b:'Katun dobby',u:'Kain 2 m'},
{id:4,n:'Truntum Mori',m:'truntum',t:'Cap',d:'Solo',h:340000,s:20,c:['#EFE7D4','#6B3E1F'],b:'Katun dobby',u:'Kain 2 m'},
{id:5,n:'Kemeja Kawung',m:'kawung',t:'Kombinasi',d:'Pekalongan',h:520000,s:9,c:['#8A5128','#EFE7D4'],b:'Katun halus',u:'S,M,L,XL'},
{id:6,n:'Outer Parang',m:'parang',t:'Kombinasi',d:'Solo',h:690000,s:4,c:['#2B1D12','#B08B57'],b:'Linen campur',u:'S,M,L,XL'},
{id:7,n:'Mendung Nila Tulis',m:'mendung',t:'Tulis',d:'Cirebon',h:1650000,s:2,c:['#1B2A55','#B08B57'],b:'Sutra',u:'Kain 2 m'},
{id:8,n:'Truntum Kopi',m:'truntum',t:'Cap',d:'Pekalongan',h:295000,s:18,c:['#4A2C1A','#E6CFA3'],b:'Katun dobby',u:'S,M,L,XL'},
{id:9,n:'Kawung Nila',m:'kawung',t:'Cap',d:'Yogyakarta',h:410000,s:11,c:['#1B2A55','#E6CFA3'],b:'Katun dobby',u:'Kain 2 m'},
{id:10,n:'Parang Barong Soga',m:'parang',t:'Tulis',d:'Solo',h:1900000,s:3,c:['#6B3E1F','#E9E2D0'],b:'Sutra',u:'Kain 2 m'},
{id:11,n:'Sarimbit Mendung',m:'mendung',t:'Kombinasi',d:'Cirebon',h:760000,s:7,c:['#2C4378','#B08B57'],b:'Katun halus',u:'S,M,L,XL'},
{id:12,n:'Truntum Gurdo',m:'truntum',t:'Cap',d:'Pekalongan',h:365000,s:15,c:['#241810','#E6CFA3'],b:'Katun dobby',u:'Kain 2 m'}];
/* Foto: img/p1.jpg sampai img/p12.jpg (p9 sampai p12 memakai p1 sampai p4 jika belum ada) dan img/hero.jpg. Jika tidak ada, dipakai motif SVG. */
P.forEach(p=>p.f=p.id>8?['img/p'+p.id+'.jpg','img/p'+(p.id-8)+'.jpg']:['img/p'+p.id+'.jpg']);
const stock=S.g('bk_stock',{});P.forEach(p=>{if(stock[p.id]!=null)p.s=stock[p.id]});
const saveStock=()=>S.s('bk_stock',Object.fromEntries(P.map(p=>[p.id,p.s])));
const gp=id=>P.find(p=>p.id==id);
let cart=S.g('bk_cart',{});const saveCart=()=>{S.s('bk_cart',cart)};
const cartN=()=>Object.values(cart).reduce((a,b)=>a+b.q,0);
let orders=S.g('bk_orders',null);
if(!orders){orders=[
{id:'BTK-1001',p:'Rani Aulia',hp:'081234567801',a:'Jl. Asia Afrika 12, Bandung',i:'Kawung Soga x1',it:[{id:1,q:1}],tot:1268000,k:'JNE Reguler',pay:'Transfer Bank',st:'Selesai',resi:'JNE88120931',t:'20 Nov'},
{id:'BTK-1002',p:'Dimas Prakoso',hp:'081234567802',a:'Jl. Slamet Riyadi 40, Solo',i:'Truntum Mori x2',it:[{id:4,q:2}],tot:698000,k:'J&T',pay:'QRIS',st:'Dikirim',resi:'JT55120934',t:'26 Nov'},
{id:'BTK-1003',p:'Sekar Wulan',hp:'081234567803',a:'Jl. Kesambi 7, Cirebon',i:'Mega Mendung x1',it:[{id:3,q:1}],tot:405000,k:'SiCepat',pay:'Transfer Bank',st:'Dikemas',resi:'',t:'27 Nov'},
{id:'BTK-1004',p:'Bagas Nugraha',hp:'081234567804',a:'Jl. Malioboro 3, Yogyakarta',i:'Outer Parang x1',it:[{id:6,q:1}],tot:710000,k:'JNE Reguler',pay:'COD',st:'Disetujui',resi:'',t:'28 Nov'},
{id:'BTK-1005',p:'Intan Permata',hp:'081234567805',a:'Jl. Dago 88, Bandung',i:'Parang Rusak Nila x1',it:[{id:2,q:1}],tot:1500000,k:'J&T',pay:'Transfer Bank',st:'Pending',resi:'',t:'29 Nov'},
{id:'BTK-1006',p:'Fajar Ramadhan',hp:'081234567806',a:'Jl. Pekalongan 21, Pekalongan',i:'Truntum Kopi x1',it:[{id:8,q:1}],tot:315000,k:'SiCepat',pay:'QRIS',st:'Ditolak',resi:'',t:'29 Nov'}];S.s('bk_orders',orders)}
const ST=['Pending','Disetujui','Dikemas','Dikirim','Selesai','Ditolak'];
const BC={Pending:'bg-amber-100 text-amber-800',Disetujui:'bg-emerald-100 text-emerald-800',Dikemas:'bg-sky-100 text-sky-800',Dikirim:'bg-indigo-100 text-indigo-800',Selesai:'bg-stone-200 text-stone-700',Ditolak:'bg-red-100 text-red-800'};
const badge=s=>'<span class="inline-block px-2 py-0.5 text-xs font-semibold '+BC[s]+'">'+s+'</span>';
function setStatus(o,nw){
 if(o.st!='Ditolak'&&nw=='Ditolak')o.it.forEach(x=>gp(x.id).s+=x.q);
 if(o.st=='Ditolak'&&nw!='Ditolak')o.it.forEach(x=>gp(x.id).s=Math.max(0,gp(x.id).s-x.q));
 if(nw=='Dikirim'&&!o.resi)o.resi=o.k.replace(/\W/g,'').slice(0,3).toUpperCase()+Math.floor(1e7+Math.random()*9e7);
 o.st=nw;saveStock();S.s('bk_orders',orders);
}
let authed=false;try{authed=sessionStorage.getItem('bk_auth')=='1'}catch(e){}

const M={
kawung:[40,c=>`<g fill="none" stroke="${c}" stroke-width="1.6"><circle cx="20" cy="0" r="14"/><circle cx="20" cy="40" r="14"/><circle cx="0" cy="20" r="14"/><circle cx="40" cy="20" r="14"/></g><circle cx="20" cy="20" r="2.4" fill="${c}"/>`],
parang:[40,c=>`<g fill="none" stroke="${c}" stroke-linecap="round"><path d="M-6 26C6 26 12 14 22 6S34 -2 46 -6" stroke-width="6"/><path d="M-6 46C6 46 12 34 22 26S34 18 46 14" stroke-width="6"/></g>`],
mendung:[48,c=>`<path d="M2 40a22 22 0 0 1 44 0M8 40a16 16 0 0 1 32 0M14 40a10 10 0 0 1 20 0M20 40a4 4 0 0 1 8 0" fill="none" stroke="${c}" stroke-width="1.8"/>`],
truntum:[24,c=>`<path d="M12 4l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="${c}"/>`]};
const art=(t,a,b)=>`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500" viewBox="0 0 200 250"><defs><pattern id="p" width="${M[t][0]}" height="${M[t][0]}" patternUnits="userSpaceOnUse">${M[t][1](b)}</pattern></defs><rect width="200" height="250" fill="${a}"/><rect width="200" height="250" fill="url(#p)"/></svg>`;
const ld=(us,s)=>new Promise(r=>{let k=0;const i=new Image();i.onload=()=>r(i);i.onerror=()=>{if(++k<us.length)i.src=us[k];else{const j=new Image();j.onload=()=>r(j);j.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s)}};i.src=us[0]});
const pi=(p,c,st)=>`<img src="${p.im.src}" class="${c}" style="${st||''}" alt="${p.n}">`;
function toast(t){const e=$('#toast');e.textContent=t;e.style.opacity=1;setTimeout(()=>e.style.opacity=0,2400)}

function nav(act){
 const lk=(h,t)=>`<a href="${h}" class="hover:underline ${act==h?'font-bold underline':''}">${t}</a>`,sl=authed?'dashboard.html':'login.html';
 document.body.insertAdjacentHTML('afterbegin',`<header class="nav sticky top-0 z-40 text-sm font-medium"><div class="max-w-6xl mx-auto h-[52px] px-5 flex items-center justify-between">
 <button class="md:hidden" aria-label="Menu" onclick="$('#mm').classList.toggle('hidden')"><svg class="w-6 h-6" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>
 <nav class="hidden md:flex gap-6">${lk('index.html','Beranda')}${lk('katalog.html','Katalog')}${lk('lacak.html','Lacak pesanan')}</nav>
 <a href="index.html" class="lencana absolute left-1/2 -translate-x-1/2 top-0 w-24 md:w-28 h-[104px] md:h-[118px] bg-[#EFE7D4] text-soga text-center pt-3 shadow-lg"><svg viewBox="0 0 60 14" class="w-10 md:w-12 mx-auto"><path d="M0 14L5 2L10 14ZM10 14L15 2L20 14ZM20 14L25 2L30 14ZM30 14L35 2L40 14ZM40 14L45 2L50 14ZM50 14L55 2L60 14Z" fill="#1B2A55"/></svg><b class="font-serif text-lg md:text-xl block leading-none mt-2">Batikus</b><span class="text-[10px] block mt-1 text-tinta/60">Batik Nusantara</span></a>
 <nav class="flex gap-6"><a href="${sl}" class="hidden md:inline hover:underline">Seller</a><a href="form-aksi.html" class="hover:underline ${act=='form-aksi.html'?'font-bold underline':''}">Keranjang (${cartN()})</a></nav></div>
 <div id="mm" class="hidden md:hidden bg-tinta/95 px-5 py-4 flex flex-col gap-3"><a href="index.html">Beranda</a><a href="katalog.html">Katalog</a><a href="lacak.html">Lacak pesanan</a><a href="${sl}">Seller</a></div></header>`);
}
function foot(){
 document.body.insertAdjacentHTML('beforeend',`<footer class="bg-soga text-mori/85 text-sm mt-16"><div class="max-w-6xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
 <div class="col-span-2 md:col-span-1"><b class="font-serif text-2xl text-mori">Batikus</b><p class="mt-2">Batik tulis, cap, dan kombinasi dari pengrajin Nusantara.</p></div>
 <div><b class="text-mori">Belanja</b><ul class="mt-2 space-y-1"><li><a href="katalog.html">Katalog</a></li><li><a href="form-aksi.html">Keranjang</a></li><li><a href="lacak.html">Lacak pesanan</a></li></ul></div>
 <div><b class="text-mori">Bantuan</b><ul class="mt-2 space-y-1"><li>Cara pemesanan</li><li>Pengiriman</li><li>Perawatan batik</li></ul></div>
 <div><b class="text-mori">Kontak</b><p class="mt-2">halo@batikus.id<br>Bandung, Jawa Barat</p></div></div>
 <div class="border-t border-mori/20 text-center text-xs py-4">Proyek demo frontend Batikus</div></footer>`);
}
async function boot(act,bare){
 const a=await Promise.all([ld(['img/hero.jpg'],art('kawung','#6B3E1F','#E6CFA3')),...P.map(p=>ld(p.f,art(p.m,p.c[0],p.c[1])))]);
 window.HERO=a[0];P.forEach((p,i)=>p.im=a[i+1]);
 document.body.insertAdjacentHTML('beforeend','<canvas id="tunnel"></canvas><div id="toast" class="fixed bottom-6 left-1/2 -translate-x-1/2 bg-tinta text-mori px-5 py-3 z-50 opacity-0 transition-opacity pointer-events-none"></div>');
 if(!bare){nav(act);foot()}
 document.querySelectorAll('[data-hero]').forEach(e=>{if(e.tagName=='IMG'&&!e.getAttribute('src'))e.src=HERO.src;e.classList.add('hero-img')});
 document.querySelectorAll('[data-rise]').forEach(e=>e.classList.add('rise'));
 reveal();
}
/* Animasi masuk: bagian halaman muncul pelan saat terlihat di layar */
function reveal(){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||!window.IntersectionObserver)return;
 const io=window._io||(window._io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1}));
 document.querySelectorAll('main > section, main > h1, main article, main figure, main fieldset, main aside > div, #kpi > div, #pesanan, #stok, #res > div, #my, footer, .stage').forEach(e=>{
  if(e.dataset.rv)return;e.dataset.rv=1;e.style.setProperty('--d',([...e.parentElement.children].indexOf(e)%4)*.09+'s');e.classList.add('rv');io.observe(e)});
}

/* ---------- Transisi tunnel: dinding irisan roda berisi foto, lalu panel tipis melebar jadi halaman produk ---------- */
function cover(x,im,X,Y,W,H){const s=Math.max(W/im.width,H/im.height),w=im.width*s,h=im.height*s;x.save();x.beginPath();x.rect(X,Y,W,H);x.clip();x.drawImage(im,X+(W-w)/2,Y+(H-h)/2,w,h);x.restore()}
function warpTo(p,el){
 const go=()=>{sessionStorage.setItem('bk_land',p.id);location.href='produk.html?id='+p.id};
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return go();
 const cv=$('#tunnel'),x=cv.getContext('2d'),w=cv.width=innerWidth,H=cv.height=innerHeight,r=el.getBoundingClientRect(),mn=$('main');
 mn.style.transformOrigin=(r.left+r.width/2)+'px '+(r.top+r.height/2+scrollY)+'px';mn.classList.add('zoom');cv.classList.add('on');
 const fills=P.map(q=>{try{const t=x.createPattern(q.im,'repeat');t.setTransform(new DOMMatrix().scale(.35));return t}catch(e){return q.c[0]}}),
 cx=w/2,cy=H/2,g=1.4,Wd=16,t0=performance.now(),D=3000,hs=n=>((n*2654435761)>>>0);
 (function f(now){
  const k=Math.min((now-t0)/D,1),S=Math.pow(k,1.7)*22,b=Math.floor(S),fr=S-b;
  x.fillStyle='#EFE7D4';x.fillRect(0,0,w,H);
  for(let j=0;j<16;j++){const id=j-b,r0=14*Math.pow(g,j+fr),r1=r0*g,sp=6.283/Wd,rot=id*1.3+k*(id%2?2.4:-2.4);
   for(let q=0;q<Wd;q++){const a0=rot+q*sp;x.fillStyle=fills[hs(id*31+q)%fills.length];x.beginPath();x.arc(cx,cy,r1,a0,a0+sp*.8);x.arc(cx,cy,r0,a0+sp*.8,a0,true);x.closePath();x.fill()}}
  x.fillStyle='#6B3E1F';x.beginPath();x.arc(cx,cy,5,0,6.283);x.fill();
  if(k>.5){x.globalAlpha=Math.min(1,(k-.5)*5);x.fillStyle='#EFE7D4';x.fillRect(0,0,w,H);x.globalAlpha=1}
  if(k>.62){const e0=(k-.62)/.38,e=e0*e0*(3-2*e0),pw=w*(.05+.95*e),ph=H*(.55+.45*e);cover(x,p.im,cx-pw/2,cy-ph/2,pw,ph)}
  if(k<1)requestAnimationFrame(f);else go();
 })(t0);
}
function landIn(p){
 if(sessionStorage.getItem('bk_land')!=p.id)return;sessionStorage.removeItem('bk_land');
 const cv=$('#tunnel'),x=cv.getContext('2d');cv.width=innerWidth;cv.height=innerHeight;cover(x,p.im,0,0,cv.width,cv.height);
 cv.style.transition='none';cv.classList.add('on');cv.offsetWidth;cv.style.transition='';requestAnimationFrame(()=>cv.classList.remove('on'));
}
