const $=s=>document.querySelector(s),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const ls={get:(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const FL={
 orange:{n:'Orange',bi:'#d9650a',bm:'#7a3304',bo:'#1c0a01',can1:'#ffa31a',can2:'#ff6a00',acc:'#ffe0a8',d:'The classic. Bright, bubbly orange fizz.'},
 grape:{n:'Grape',bi:'#7b2fb5',bm:'#341050',bo:'#0d0114',can1:'#a855f7',can2:'#5b21b6',acc:'#f1c8ff',d:'Big, bold grape with a smooth finish.'},
 pineapple:{n:'Pineapple',bi:'#b89a00',bm:'#564800',bo:'#141000',can1:'#ffe34d',can2:'#e8a800',acc:'#fff3a0',d:'Tropical sweetness with a tangy kick.'},
 strawberry:{n:'Strawberry',bi:'#c0233f',bm:'#5e0c1d',bo:'#150106',can1:'#ff5470',can2:'#c0102f',acc:'#ffc2cf',d:'Juicy strawberry, summer in every sip.'}};
const PRICE=2.49,KEYS=['bi','bm','bo','can1','can2','acc'];
function setTheme(f,save=true){const t=FL[f];KEYS.forEach(k=>document.documentElement.style.setProperty('--'+k,t[k]));if(save)ls.set('fanta_flavor',f)}
let uid=0;
function canSVG(f,vars){const t=FL[f],g='g'+uid++,a=vars?'style="stop-color:var(--can1)"':`stop-color="${t.can1}"`,b=vars?'style="stop-color:var(--can2)"':`stop-color="${t.can2}"`;
 return `<svg viewBox="0 0 200 380"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" ${a}/><stop offset="1" ${b}/></linearGradient><linearGradient id="${g}s" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset=".25" stop-color="#fff" stop-opacity=".45"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></linearGradient><linearGradient id="${g}m" x1="0" x2="1"><stop offset="0" stop-color="#8d949c"/><stop offset=".4" stop-color="#f3f6f8"/><stop offset="1" stop-color="#7c838b"/></linearGradient></defs>
<path d="M34 62h132l10 22v230l-10 22H34l-10-22V84z" fill="url(#${g})"/><path d="M34 62h132l10 22v230l-10 22H34l-10-22V84z" fill="url(#${g}s)"/>
<ellipse cx="100" cy="62" rx="66" ry="14" fill="url(#${g}m)"/><ellipse cx="100" cy="60" rx="52" ry="9" fill="#4b5158" opacity=".5"/><rect x="88" y="54" width="24" height="8" rx="4" fill="#d9dde0"/><rect x="24" y="334" width="152" height="10" fill="url(#${g}m)"/>
<path d="M24 140h152v120H24z" fill="rgba(255,255,255,.93)"/>
<text x="100" y="192" text-anchor="middle" font-family="Outfit,sans-serif" font-weight="900" font-size="46" fill="#1b4fd6" font-style="italic">FANTA</text>
<text class="t1" x="100" y="224" text-anchor="middle" font-family="Outfit,sans-serif" font-weight="700" font-size="15" fill="#161200" letter-spacing="3">${t.n.toUpperCase()}</text>
<text x="100" y="244" text-anchor="middle" font-family="Outfit,sans-serif" font-size="9" fill="#161200" letter-spacing="2">FAN CONCEPT</text>
<text x="100" y="112" text-anchor="middle" font-family="Outfit,sans-serif" font-weight="700" font-size="11" fill="#fff" opacity=".9" letter-spacing="3">SPARKLING</text>
<text x="100" y="296" text-anchor="middle" font-family="Outfit,sans-serif" font-weight="700" font-size="11" fill="#fff" opacity=".9" letter-spacing="3">12 FL OZ</text></svg>`}
// cart
let cart=ls.get('fanta_cart',{});
const money=n=>'$'+n.toFixed(2);
function drawCart(){const ks=Object.keys(cart).filter(k=>cart[k]>0),n=ks.reduce((s,k)=>s+cart[k],0);
 document.querySelectorAll('.ccount').forEach(e=>e.textContent=n);
 $('#items').innerHTML=ks.length?ks.map(k=>`<div class="it"><div class="cv">${canSVG(k)}</div><div><b>Fanta ${FL[k].n}</b><br><small>${money(PRICE)}</small></div><div class="q"><button data-d="-1" data-k="${k}">−</button>${cart[k]}<button data-d="1" data-k="${k}">+</button></div></div>`).join(''):'<p style="color:var(--muted);padding:1rem 0">Your cart is empty. Grab a can!</p>';
 $('#ctot').textContent=money(n*PRICE);ls.set('fanta_cart',cart)}
function addCart(f,open=true){cart[f]=(cart[f]||0)+1;drawCart();if(open)document.body.classList.add('cart-open')}
function boot(){
 document.body.insertAdjacentHTML('beforeend','<div id="shade"></div><aside id="cart"><h3>Your cart <button id="cx" aria-label="Close">×</button></h3><div id="items"></div><div class="tot"><span>Total</span><span id="ctot">$0.00</span></div><button class="pbtn" id="chk">Checkout <span class="plus">→</span></button><p id="cmsg" style="color:var(--muted);font-size:.8rem;margin-top:.8rem"></p></aside><div id="bubbles"></div>');
 $('#cx').onclick=$('#shade').onclick=()=>document.body.classList.remove('cart-open');
 document.querySelectorAll('.cartbtn').forEach(b=>b.onclick=()=>document.body.classList.add('cart-open'));
 $('#items').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;cart[k]=Math.max(0,cart[k]+ +b.dataset.d);drawCart()};
 $('#chk').onclick=()=>{const n=Object.values(cart).reduce((a,b)=>a+b,0);$('#cmsg').textContent=n?'Demo checkout only. No payment taken. Thanks for playing!':'Add something first.';if(n){cart={};drawCart()}};
 drawCart();
 if(!RM)setInterval(()=>{const b=document.createElement('div'),s=Math.random()*20+8,d=Math.random()*6+4;b.className='bub';b.style.cssText=`width:${s}px;height:${s}px;left:${Math.random()*100}%;animation-duration:${d}s;opacity:${Math.random()*.4+.2}`;$('#bubbles').appendChild(b);setTimeout(()=>b.remove(),d*1000)},400)}
setTheme(ls.get('fanta_flavor','orange'),false);
document.addEventListener('DOMContentLoaded',boot);
