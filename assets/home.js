document.addEventListener('DOMContentLoaded',()=>{
const root=document.documentElement,order=Object.keys(FL);let cur=ls.get('fanta_flavor','orange');if(!FL[cur])cur='orange';
function slice(a,b,c,n,hole){let w='';for(let i=0;i<n;i++){const t=i*2*Math.PI/n;w+=`<line x1="50" y1="50" x2="${50+36*Math.cos(t)}" y2="${50+36*Math.sin(t)}" stroke="${a}" stroke-width="3"/>`}
 return `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="47" fill="${a}"/><circle cx="50" cy="50" r="41" fill="${b}"/><circle cx="50" cy="50" r="37" fill="${c}"/>${w}${hole?`<circle cx="50" cy="50" r="11" fill="${a}"/><g fill="${a}"><circle cx="30" cy="35" r="2.5"/><circle cx="70" cy="38" r="2.5"/><circle cx="32" cy="68" r="2.5"/><circle cx="68" cy="66" r="2.5"/><circle cx="50" cy="22" r="2.5"/><circle cx="50" cy="78" r="2.5"/></g>`:''}</svg>`}
function ball(c1,c2,c3,extra){const id='rb'+uid++;return `<svg viewBox="0 0 100 100"><defs><radialGradient id="${id}" cx=".35" cy=".3"><stop offset="0" stop-color="${c1}"/><stop offset=".6" stop-color="${c2}"/><stop offset="1" stop-color="${c3}"/></radialGradient></defs><circle cx="50" cy="55" r="40" fill="url(#${id})"/><ellipse cx="36" cy="42" rx="9" ry="6" fill="#fff" opacity=".45" transform="rotate(-30 36 42)"/>${extra}</svg>`}
const fruit=f=>({orange:()=>slice('#ff8a00','#ffe0b0','#ffb347',10,0),pineapple:()=>slice('#e0a800','#fff0a0','#ffe34d',0,1),
 grape:()=>ball('#c084fc','#7e22ce','#3b0764','<path d="M50 12l4 8 8-1-4 7 7 5-8 2 0 8-7-4-7 4 0-8-8-2 7-5-4-7 8 1z" fill="#14532d" opacity=".9" transform="translate(0 -4)"/>'),
 strawberry:()=>ball('#ff7a8f','#d91e43','#7a0820','<g fill="#ffe08a"><ellipse cx="38" cy="55" rx="1.6" ry="2.6"/><ellipse cx="55" cy="48" rx="1.6" ry="2.6"/><ellipse cx="62" cy="64" rx="1.6" ry="2.6"/><ellipse cx="45" cy="72" rx="1.6" ry="2.6"/><ellipse cx="30" cy="68" rx="1.6" ry="2.6"/></g><path d="M50 18l-10 8 10-3 10 3z" fill="#22a447"/>')}[f]());
$('#can').innerHTML=canSVG(cur,true);
$('#cards').innerHTML=order.map(k=>`<div class="card${k===cur?' on':''}" data-f="${k}"><div class="ci">${canSVG(k)}</div><div class="cinfo"><span>${FL[k].n}</span><span>$2.49</span></div></div>`).join('');
const SP=[[25,30,200,'f'],[60,42,90,'f'],[30,62,230,'f'],[15,48,130,'f'],[75,20,110,'f'],[45,75,170,'f'],[15,40,76,'b'],[50,55,66,'b'],[80,35,72,'b']];
const F=SP.map((p,i)=>{const el=document.createElement('div');el.className='fruit';el.style.cssText=`top:${p[0]}%;left:${p[1]}%;width:${p[2]}px;height:${p[2]}px`;el.innerHTML=fruit(cur);(p[3]==='f'?$('#ffg'):$('#fbg')).appendChild(el);return{el,rx:0,ry:0,a:Math.random()*360,bx:0,by:0,s:1,o:1,i}});
let sw=false,spin=0,blur=0;
function flip(f){if(sw||f===cur)return;sw=true;cur=f;ls.set('fanta_flavor',f);
 document.querySelectorAll('.card').forEach(c=>c.classList.toggle('on',c.dataset.f===f));
 const t={};KEYS.forEach(k=>t['--'+k]=FL[f][k]);gsap.to(root,{...t,duration:1.5,ease:'power2.inOut'});
 const o={v:0,b:0};
 gsap.to(o,{v:360,b:14,duration:.6,ease:'power2.in',onUpdate:()=>{spin=o.v;blur=o.b},onComplete(){$('#can .t1').textContent=FL[f].n.toUpperCase();
  gsap.to(o,{v:720,b:0,duration:1.5,ease:'back.out(0.7)',onUpdate:()=>{spin=o.v;blur=o.b},onComplete(){spin=0;blur=0}})}});
 let done=0;
 F.forEach(b=>{const el=b.el,w=el.offsetWidth/2,h=el.offsetHeight/2,cx=innerWidth/2-el.offsetLeft-w,cy=innerHeight/2-el.offsetTop-h;
  gsap.timeline().to(b,{bx:cx,by:cy,s:.1,o:0,duration:.5,ease:'power2.in',onComplete(){el.innerHTML=fruit(f)}}).to(b,{duration:.3}).to(b,{bx:(Math.random()-.5)*200,by:(Math.random()-.5)*200,s:1,o:1,duration:.9,ease:'back.out(1.5)',onComplete(){if(++done===F.length)sw=false}})})}
document.querySelectorAll('.card').forEach(c=>c.onclick=()=>flip(c.dataset.f));
const step=d=>flip(order[(order.indexOf(cur)+d+order.length)%order.length]);
$('#prev').onclick=()=>step(-1);$('#next').onclick=()=>step(1);
$('#shop').onclick=()=>addCart(cur);
let m={x:0,y:0,px:-999,py:-999},cm={x:0,y:0};
addEventListener('mousemove',e=>{m.x=e.clientX/innerWidth-.5;m.y=e.clientY/innerHeight-.5;m.px=e.clientX;m.py=e.clientY});
const can=$('#can'),fg=$('#ffg'),bg=$('#fbg');
function loop(){const t=Date.now()*.001;cm.x+=(m.x-cm.x)*.05;cm.y+=(m.y-cm.y)*.05;
 can.style.transform=`perspective(1000px) rotateZ(14deg) rotateY(${cm.x*40+spin}deg) rotateX(${-cm.y*18}deg)`;can.style.filter=blur?`blur(${blur}px)`:'none';
 fg.style.transform=`translate(${cm.x*60}px,${cm.y*60}px)`;bg.style.transform=`translate(${cm.x*-30}px,${cm.y*-30}px)`;
 F.forEach(b=>{let tx=0,ty=0,sp=1;
  if(!sw){const r=b.el.getBoundingClientRect(),dx=m.px-(r.left+r.width/2),dy=m.py-(r.top+r.height/2),d=Math.hypot(dx,dy)||1;
   if(d<400){const f=(400-d)/400;tx=dx/d*f*-80;ty=dy/d*f*-80;sp=1+f*5}b.rx+=(tx-b.rx)*.1;b.ry+=(ty-b.ry)*.1;b.a+=.2*sp}
  const dur=[5,7,6,8,5.5,6.5,9,11,10][b.i],ph=(t+b.i*.7)*(Math.PI*2/dur),fy=sw?0:Math.sin(ph)*15,fa=sw?0:Math.cos(ph)*6;
  b.el.style.transform=`translate(${b.rx+b.bx}px,${b.ry+b.by+fy}px) rotate(${b.a+fa}deg) scale(${b.s})`;b.el.style.opacity=b.o*(b.i>5?.65:1)});
 requestAnimationFrame(loop)}
if(!RM)loop();
});
