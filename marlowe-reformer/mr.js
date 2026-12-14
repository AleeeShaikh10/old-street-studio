(()=>{
const doc=document.documentElement;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
doc.classList.add('js');
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];

const mb=$('.menu'),nav=$('#nav');
if(mb){mb.addEventListener('click',()=>{const o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');mb.setAttribute('aria-expanded','false');mb.focus()}})}

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});
$$('.rv').forEach((el,i)=>{if(!el.classList.contains('ph'))el.style.setProperty('--d',(i%4)*.06+'s');io.observe(el)});

/* class finder */
const fp=$('#fp');
if(fp){
 const D=JSON.parse(fp.dataset.find),tabs=$$('[role=tab]'),fa=$('.fa',fp),im=$('[data-fimg]',fp);
 const set=(k,focus)=>{
  const d=D[k];tabs.forEach(t=>{const on=t.dataset.k===k;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;if(on){fp.setAttribute('aria-labelledby',t.id);if(focus)t.focus()}});
  $('[data-fcls]',fp).textContent=d.cls;$('[data-fwhy]',fp).textContent=d.why;$('[data-fprice]',fp).textContent=d.price;$('[data-ftimes]',fp).textContent=d.times;
  const n=d.img.split('/').pop();
  const ok=()=>{im.srcset=`${d.img}-800.jpg 800w, ${d.img}-1400.jpg 1400w`;im.src=`${d.img}-1400.jpg`;im.alt=d.alt||''};
  if(RM){ok()}else{im.style.opacity=0;setTimeout(()=>{ok();im.onload=()=>{im.style.opacity=1};setTimeout(()=>im.style.opacity=1,250)},150);fa.classList.remove('swap');void fa.offsetWidth;fa.classList.add('swap')}
 };
 tabs.forEach((t,i)=>{t.tabIndex=i?-1:0;t.addEventListener('click',()=>set(t.dataset.k));
  t.addEventListener('keydown',e=>{let j=i;if(e.key==='ArrowRight')j=(i+1)%tabs.length;else if(e.key==='ArrowLeft')j=(i-1+tabs.length)%tabs.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=tabs.length-1;else return;e.preventDefault();set(tabs[j].dataset.k,true)})});
}


/* day one: the class clock follows the step in view */
const d1=$$('.d1');
if(d1.length){
 const stg=$$('.stg'),clk=$('[data-clock]'),bar=$('[data-bar]');
 const mins=d1.map(x=>x.dataset.t);
 let cur=-1,tween;
 const toSec=t=>+t;
 const fmt=n=>Math.round(n)+' min';
 const go=i=>{
  if(i===cur)return;const from=cur<0?0:toSec(mins[cur]),to=toSec(mins[i]);cur=i;
  d1.forEach((x,j)=>x.classList.toggle('act',j===i));stg.forEach((x,j)=>x.classList.toggle('on',j===i));
  bar.style.transform='scaleX('+(to/50)+')';
  cancelAnimationFrame(tween);
  if(RM){clk.textContent=fmt(to);return}
  const t0=performance.now(),dur=650;
  const step=t=>{const k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3);clk.textContent=fmt(from+(to-from)*e);if(k<1)tween=requestAnimationFrame(step)};
  tween=requestAnimationFrame(step);
 };
 const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)go(d1.indexOf(e.target))}),{rootMargin:'-45% 0px -45% 0px'});
 d1.forEach(x=>o.observe(x));
 go(0);
}

/* schedule day tabs */
const wk=$('.week');
if(wk){const days=$$('.day',wk),tabs=$$('[data-d]',wk);
 const setDay=i=>{days.forEach((d,j)=>d.classList.toggle('on',j===i));tabs.forEach((t,j)=>t.setAttribute('aria-pressed',j===i))};
 tabs.forEach((t,i)=>t.addEventListener('click',()=>setDay(i)));setDay((new Date().getDay()+6)%7)}

/* form */
const f=$('.fm');
if(f)f.addEventListener('submit',e=>{e.preventDefault();const s=$('.fs');
 s.textContent=(!$('#n').value||!$('#e').value)?'Add your name and email.':'This is a concept site, so nothing was sent. A live studio would confirm your class by email.'});
})();
(()=>{const s=document.querySelector('.sticky'),c=document.querySelector('.close');
if(s&&c)new IntersectionObserver(e=>s.classList.toggle('away',e[0].isIntersecting)).observe(c)})();
