(()=>{
const doc=document.documentElement,RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
doc.classList.add('js');
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const mb=$('.menu'),nav=$('#nav');
if(mb){mb.addEventListener('click',()=>{const o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');mb.setAttribute('aria-expanded','false');mb.focus()}})}
const fm=$('.fm');
if(fm)fm.addEventListener('submit',e=>{e.preventDefault();const s=$('.fs');s.textContent=(!$('#n').value||!$('#e').value)?'Add your name and email.':'This is a concept site, so nothing was sent. A live studio would confirm your free first class by email.'});
const sy=$('.sticky'),hb=$('.hero .btn')||$('.ph-head');
const quiet=new Set(),upd=()=>{if(sy)sy.classList.toggle('away',quiet.size>0)};
$$('.visit,.ft,.close,.stage').forEach(el=>new IntersectionObserver(e=>{e[0].isIntersecting?quiet.add(el):quiet.delete(el);upd()}).observe(el));
if(sy&&hb)new IntersectionObserver(e=>sy.classList.toggle('show',!e[0].isIntersecting)).observe(hb);
$$('.car-w').forEach(()=>{});
if(RM||!window.gsap){doc.classList.add('nomo');$$('.rv').forEach(e=>e.classList.add('in'));return}
gsap.registerPlugin(ScrollTrigger);
const lenis=new Lenis({lerp:.09,smoothWheel:true,wheelMultiplier:.95});
lenis.on('scroll',ScrollTrigger.update);
gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);

/* idle: the hero stopwatch runs in real time */
const hd=$$('.htimer .d');
if(hd.length){const t0=performance.now();let lastS=-1;
 gsap.ticker.add(()=>{const s=Math.floor((performance.now()-t0)/1000)%3600;if(s===lastS)return;lastS=s;
  const mm=String(Math.floor(s/60)).padStart(2,'0'),ss=String(s%60).padStart(2,'0'),v=mm+ss;hd.forEach((d,i)=>{if(d.textContent!==v[i])d.textContent=v[i]})})}

/* the class clock: one driver, minute m from 0 to 50 */
const stage=$('.stage');
if(stage){
 const timer=$('.timer',stage),pn=$$('.pn',stage),mt=$('.meter .mv',stage);
 const B=[243,239,230],R=[255,74,28],K=[18,17,16];
 const S=[[0,B,K],[9,B,K],[13,R,K],[30,R,K],[34,K,B],[42,K,B],[46,B,K],[50,B,K]];
 const mix=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t));
 const col=m=>{for(let i=0;i<S.length-1;i++){const [m0,b0,f0]=S[i],[m1,b1,f1]=S[i+1];if(m<=m1){const t=m1===m0?1:Math.max(0,Math.min(1,(m-m0)/(m1-m0)));return [mix(b0,b1,t),mix(f0,f1,t)]}}return [B,K]};
 let M=0,A=0,last='',lp=-1,inView=false;
 const amp=m=>m<12?0:m<14?(m-12)/2:m<30?1:m<34?1-(m-30)/4:0;
 const setM=m=>{M=m;A=amp(m);
  const mm=String(Math.floor(m)).padStart(2,'0'),ss=String(Math.floor((m%1)*60)).padStart(2,'0'),v=mm+':'+ss;
  if(v!==last){last=v;timer.innerHTML=mm+'<span class="c">:</span>'+ss}
  const [bg,fg]=col(m);stage.style.backgroundColor=`rgb(${bg})`;stage.style.color=`rgb(${fg})`;
  stage.classList.toggle('hot',bg[0]!==243);
  stage.style.setProperty('--a',A.toFixed(3));
  if(mt)mt.textContent=A<.05?'Warming up':A>.95?'Peak shake':'Shaking';
  const i=m<10?0:m<30?1:m<42?2:3;if(i!==lp){lp=i;pn.forEach((p,j)=>p.classList.toggle('on',j===i))}};
 setM(0);
 ScrollTrigger.create({trigger:stage,start:'top top',end:'+=3600',pin:true,scrub:true,invalidateOnRefresh:true,onUpdate:s=>setM(s.progress*50),onToggle:s=>{inView=s.isActive}});
 gsap.ticker.add(()=>{if(!inView)return;if(A>.01)gsap.set(timer,{x:(Math.random()-.5)*A*14,y:(Math.random()-.5)*A*10,rotation:(Math.random()-.5)*A*1.6});else gsap.set(timer,{x:0,y:0,rotation:0})});
}

/* headline words rise from a mask */
$$('[data-split]').forEach(el=>{
 const walk=n=>{[...n.childNodes].forEach(ch=>{
  if(ch.nodeType===3){const frag=document.createDocumentFragment();ch.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){frag.append(' ');return}const o=document.createElement('span');o.className='word';const i=document.createElement('span');i.textContent=w;o.append(i);frag.append(o)});ch.replaceWith(frag)}
  else if(ch.nodeType===1)walk(ch)})};
 walk(el);
 const ws=$$('.word>span',el);
 gsap.set(ws,{yPercent:110});
 if(el.closest('.hero,.ph-head'))gsap.to(ws,{yPercent:0,duration:1.1,ease:'power3.out',stagger:.06,delay:.2});
 else ScrollTrigger.create({trigger:el,start:'top 88%',once:true,onEnter:()=>gsap.to(ws,{yPercent:0,duration:1,ease:'power3.out',stagger:.04})});
});
ScrollTrigger.batch('.rv',{start:'top 90%',once:true,onEnter:b=>{b.forEach((e,i)=>setTimeout(()=>e.classList.add('in'),i*80))}});
$$('[data-par]').forEach(im=>gsap.fromTo(im,{yPercent:-6},{yPercent:0,ease:'none',scrollTrigger:{trigger:im.parentElement,start:'top bottom',end:'bottom top',scrub:true}}));

/* entrance */
const tl=gsap.timeline({defaults:{ease:'power3.out'},delay:.05});
tl.fromTo('.hd',{y:-24,opacity:0},{y:0,opacity:1,duration:.8,clearProps:'transform'},0)
  .fromTo('.hero .lab,.ph-head .lab',{y:16,opacity:0},{y:0,opacity:1,duration:.7,clearProps:'transform'},.1)
  .fromTo('.hero .lead,.ph-head .lead',{y:24,opacity:0},{y:0,opacity:1,duration:.9,clearProps:'transform'},.7)
  .fromTo('.hero .cta-row',{y:24,opacity:0},{y:0,opacity:1,duration:.9,clearProps:'transform'},.9)
  .fromTo('.hph',{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0% 0 0 0)',duration:1.3,ease:'power4.out',clearProps:'clipPath'},.2)
  .fromTo('.hph img',{scale:1.3},{scale:1,duration:1.8,clearProps:'transform'},.2)
  .fromTo('.sticker',{scale:0,opacity:0,rotation:-60},{scale:1,opacity:1,rotation:-10,duration:.9,ease:'back.out(1.6)'},1.2)
  .fromTo('.htimer',{yPercent:60},{yPercent:0,duration:1.4,ease:'power4.out',clearProps:'transform'},.4);
setTimeout(()=>{$$('.hd,.hero .lead,.hero .cta-row,.hero .lab,.ph-head .lab,.ph-head .lead,.sticker').forEach(e=>{if(getComputedStyle(e).opacity==='0')e.style.opacity=1})},4500);
const st=$('.sticker');if(st)gsap.ticker.add(()=>gsap.set(st,{rotation:-10+Math.sin(performance.now()/1000*.8)*4}));

/* photos wipe open */
$$('.cph,.tg .ph,.duo .ph,.bg .ph,.mapw').forEach(ph=>gsap.fromTo(ph,{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0% 0 0 0)',duration:1.2,ease:'power3.out',clearProps:'clipPath',scrollTrigger:{trigger:ph,start:'top 88%',once:true}}));
$$('.crow,.wi,.prl li,.names li').forEach(r=>{r.style.opacity=0;ScrollTrigger.create({trigger:r,start:'top 92%',once:true,onEnter:()=>gsap.to(r,{opacity:1,duration:.8,ease:'power2.out'})})});

/* band drifts, skews with scroll speed */
const bt=$('.bt');
if(bt){const w=()=>bt.scrollWidth/3;let x=0,sk=0,vel=0;
 gsap.ticker.add((t,dt)=>{x-=dt*.001*70;if(-x>w())x+=w();vel*=.9;sk+=((Math.max(-6,Math.min(6,vel*-.002)))-sk)*.1;gsap.set(bt,{x,skewX:sk})});
 ScrollTrigger.create({trigger:'.band',start:'top bottom',end:'bottom top',onUpdate:self=>{vel=self.getVelocity();x-=vel*.003}});}
addEventListener('load',()=>ScrollTrigger.refresh());
})();
