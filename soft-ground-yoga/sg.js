(()=>{
const doc=document.documentElement,RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
doc.classList.add('js');
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const mb=$('.menu'),nav=$('#nav');
if(mb){mb.addEventListener('click',()=>{const o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');mb.setAttribute('aria-expanded','false');mb.focus()}})}
const f=$('.fm');
if(f)f.addEventListener('submit',e=>{e.preventDefault();const s=$('.fs');s.textContent=(!$('#n').value||!$('#e').value)?'Add your name and email.':'This is a concept site, so nothing was sent. A live studio would confirm your first week by email.'});
const fu=$('.findus'),sy=$('.sticky'),hero=$('.hero');
const quiet=new Set(),upd=()=>{const q=quiet.size>0;if(fu)fu.classList.toggle('away',q);if(sy)sy.classList.toggle('away',q)};
$$('.visit,.ft,.close,.panel').forEach(el=>new IntersectionObserver(e=>{e[0].isIntersecting?quiet.add(el):quiet.delete(el);upd()}).observe(el));
const s=sy,hb=$('.hero .btn')||$('.ph-head');if(s&&hb)new IntersectionObserver(e=>s.classList.toggle('show',!e[0].isIntersecting)).observe(hb);

$$('.car-w').forEach(w=>{const c=$('.car',w),st=()=>Math.min(c.clientWidth*.8,620);
 $('.arr.l',w).addEventListener('click',()=>c.scrollBy({left:-st(),behavior:RM?'auto':'smooth'}));
 $('.arr.r',w).addEventListener('click',()=>c.scrollBy({left:st(),behavior:RM?'auto':'smooth'}))});
if(RM||!window.gsap){doc.classList.add('nomo');$$('.rv').forEach(e=>e.classList.add('in'));return}
gsap.registerPlugin(ScrollTrigger);

/* smooth scroll on the gsap clock */
const lenis=new Lenis({lerp:.09,smoothWheel:true,wheelMultiplier:.95});
lenis.on('scroll',ScrollTrigger.update);
gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);

/* one driver: the breath. in for 4s, out for 6s */
const lab=$('[data-breath]');let last='',B=0;
gsap.ticker.add(()=>{
 const t=(performance.now()/1000)%10;
 const b=t<4?(1-Math.cos(Math.PI*t/4))/2:(1+Math.cos(Math.PI*(t-4)/6))/2;
 B=b;doc.style.setProperty('--b',b.toFixed(4));
 if(lab){const w=t<4?'Breathe in':'Breathe out';if(w!==last){lab.textContent=w;last=w}}
});

/* headline words rise from a mask */
$$('[data-split]').forEach(el=>{
 const walk=n=>{[...n.childNodes].forEach(ch=>{
  if(ch.nodeType===3){const frag=document.createDocumentFragment();ch.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){frag.append(' ');return}const o=document.createElement('span');o.className='word';const i=document.createElement('span');i.textContent=w;o.append(i);frag.append(o)});ch.replaceWith(frag)}
  else if(ch.nodeType===1)walk(ch)})};
 walk(el);
 const ws=$$('.word>span',el);
 gsap.set(ws,{yPercent:110});
 ScrollTrigger.create({trigger:el,start:'top 88%',once:true,onEnter:()=>gsap.to(ws,{yPercent:0,duration:1.1,ease:'power3.out',stagger:.045})});
});

/* reveals */
ScrollTrigger.batch('.rv',{start:'top 90%',once:true,onEnter:b=>{b.forEach((e,i)=>setTimeout(()=>e.classList.add('in'),i*90))}});

/* photo parallax: image drifts inside its frame */
$$('[data-par]').forEach(im=>{
 gsap.fromTo(im,{yPercent:-7},{yPercent:7,ease:'none',scrollTrigger:{trigger:im.closest('.ph')||im.parentElement,start:'top bottom',end:'bottom top',scrub:true}});
});

/* hero and page-head entrance */
const tl=gsap.timeline({defaults:{ease:'power3.out'},delay:.15});
tl.fromTo('.hd',{y:-24,opacity:0},{y:0,opacity:1,duration:.9,clearProps:'transform'},0)
  .fromTo('.hero .breath,.ph-head .lab',{y:16,opacity:0},{y:0,opacity:1,duration:.8,clearProps:'transform'},.15)
  .fromTo('.hero .lead,.ph-head .lead',{y:26,opacity:0},{y:0,opacity:1,duration:1,clearProps:'transform'},.75)
  .fromTo('.hero .cta-row',{y:26,opacity:0},{y:0,opacity:1,duration:1,clearProps:'transform'},.95)
  .fromTo('.arch',{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0% 0 0 0)',duration:1.6,ease:'power4.out',},.3)
  .fromTo('.arch img',{scale:1.35},{scale:1.02,duration:2,ease:'power3.out',clearProps:'transform'},.3)
  .fromTo('.ring',{opacity:0},{opacity:.85,duration:2},.5)
  .fromTo('.findus',{opacity:0,x:80},{opacity:1,x:0,duration:1,clearProps:'transform'},1.6);
setTimeout(()=>{$$('.hd,.hero .lead,.hero .cta-row,.hero .breath,.arch,.ring,.findus').forEach(e=>{if(getComputedStyle(e).opacity==='0')e.style.opacity=1})},4500);

/* hero drifts apart on scroll */
if($('.hero')){
 gsap.to('.hero .hx',{yPercent:-10,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
 gsap.to('.hero .hp',{yPercent:-12,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
}

/* class cards rise in turn */
const cc=$$('.cc');
if(cc.length){gsap.set(cc,{y:70,opacity:0,rotate:1.5});
 ScrollTrigger.batch(cc,{start:'top 92%',once:true,onEnter:b=>gsap.to(b,{y:0,opacity:1,rotate:0,duration:1.1,ease:'power3.out',stagger:.12,clearProps:'transform,opacity'})});}

/* price numbers count up */
$$('.pp b').forEach(el=>{const m=/\$(\d+)/.exec(el.textContent);if(!m)return;const n=+m[1],o={v:0};
 ScrollTrigger.create({trigger:el,start:'top 90%',once:true,onEnter:()=>gsap.to(o,{v:n,duration:1.4,ease:'power2.out',onUpdate:()=>{el.textContent='$'+Math.round(o.v)},onComplete:()=>{el.textContent='$'+n}})});});

/* photos open like a window */
$$('.tg .ph,.duo .ph,.bg .ph,.mapw').forEach(ph=>{
 gsap.fromTo(ph,{clipPath:'inset(14% 14% 14% 14% round 36px)'},{clipPath:'inset(0% 0% 0% 0% round 30px)',duration:1.5,ease:'power3.out',clearProps:'clipPath',scrollTrigger:{trigger:ph,start:'top 88%',once:true}});
});

/* statement band drifts on the clock */
const bt=$('.bt');
if(bt){const w=()=>bt.scrollWidth/3;let x=0,sk=0,vel=0;
 gsap.ticker.add((t,dt)=>{x-=dt*.001*(26+B*30);if(-x>w())x+=w();vel*=.92;sk+=((Math.max(-8,Math.min(8,vel*-.0025)))-sk)*.08;gsap.set(bt,{x,skewX:sk})});
 ScrollTrigger.create({trigger:'.band',start:'top bottom',end:'bottom top',onUpdate:self=>{vel=self.getVelocity();x-=vel*.004}});}
addEventListener('load',()=>ScrollTrigger.refresh());
})();
