(()=>{
const doc=document.documentElement;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
doc.classList.add('js');
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const PRE={light:.18,medium:.55,heavy:.92};
const ORDER=['light','medium','heavy'];
const INFO={light:['Light','One spring. Slow counts.','Light Load'],medium:['Medium','Two springs. Steady flow.','Mid Load'],heavy:['Heavy','Three springs. Short rests.','Full Load']};
const nearest=p=>p<.365?'light':p<.735?'medium':'heavy';
let saved='';try{saved=localStorage.getItem('tp-load')||''}catch(e){}
const store=v=>{try{localStorage.setItem('tp-load',v)}catch(e){}};

/* menu */
const mb=$('.menu'),nav=$('#nav');
if(mb){mb.addEventListener('click',()=>{const o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');mb.setAttribute('aria-expanded','false');mb.focus()}})}

/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
$$('.rv,.bar').forEach((el,i)=>{if(el.classList.contains('rv'))el.style.setProperty('--d',(i%3)*.08+'s');io.observe(el)});

let setFilter=()=>{};
/* spring rigs: one physics value p drives coil, carriage, headline width, readout */
const rigs=[];
class Rig{
 constructor(el,kind){
  this.el=el;this.kind=kind;this.svg=el.tagName.toLowerCase()==='svg'?el:$('svg',el);
  this.path=$('.sp',this.svg);this.car=$('.car',el);this.cr=$('.cr',this.svg);this.tks=$('.tks',this.svg);
  this.mini=!this.car;this.p=0;this.t=0;this.v=0;this.last=-1;this.vis=false;this.drag=false;
  this.idle=!RM;this.phase=Math.random()*6;this.sel=null;this.name=null;this.lastW=null;
  this.x0=this.mini?10:12;this.layout();
 }
 layout(){
  const W=this.W=this.svg.clientWidth||this.el.clientWidth;
  this.carW=this.car?this.car.offsetWidth:44;
  this.R=this.mini?(W<420?20:26):(W<420?27:34);
  this.N=W<420?11:14;
  this.yc=this.mini?60:60;
  this.lmin=W<420?Math.max(120,W*.34):Math.max(70,W*.2);
  this.lmax=Math.max(this.lmin+40,W-this.x0-this.carW-4);
  if(this.tks){this.tks.innerHTML='';const labs=$$('.tk span',this.el);ORDER.forEach((k,i)=>{const x=this.xEnd(PRE[k])+this.carW/2;
   const l=document.createElementNS('http://www.w3.org/2000/svg','line');l.setAttribute('class','tk-l');l.setAttribute('x1',x);l.setAttribute('x2',x);l.setAttribute('y1',102);l.setAttribute('y2',118);this.tks.appendChild(l);
   if(labs[i])labs[i].style.left=x+'px'})}
  this.last=-1;this.render(true);
 }
 xEnd(p){return this.x0+this.lmin+p*(this.lmax-this.lmin)}
 step(dt,time){
  if(RM){this.p=this.t;this.v=0;return}
  if(this.drag){this.v=0;return}
  const tg=this.t+(this.idle?.012*Math.sin(time*1.4+this.phase):0);
  const a=95*(tg-this.p)-9.5*this.v;this.v+=a*dt;this.p+=this.v*dt;
  if(this.p<-.05){this.p=-.05;this.v=0}if(this.p>1.05){this.p=1.05;this.v=0}
 }
 render(force){
  const p=this.p;
  if(!force&&Math.abs(p-this.last)<.0004)return;
  this.last=p;
  const x0=this.x0,x1=this.xEnd(p),yc=this.yc,N=this.N,r=this.R*(1-.38*Math.max(0,Math.min(1,p))),kr=r*.9,S=N*14;
  let d=`M${x0} ${yc}`;
  for(let i=1;i<=S;i++){const u=i/S,t=u*N*6.2832,w=Math.min(1,u*N/.7,(1-u)*N/.7);
   d+=`L${(x0+(x1-x0)*u+kr*w*(1-Math.cos(t))).toFixed(1)} ${(yc+r*w*Math.sin(t)).toFixed(1)}`}
  this.path.setAttribute('d',d);
  if(this.car)this.car.style.transform=`translate3d(${x1.toFixed(1)}px,0,0)`;
  if(this.cr)this.cr.setAttribute('x',x1.toFixed(1));
  if(this.kind==='hero'){
   const nm=nearest(p);
   const h=$('[data-hero-h]');if(h)h.style.setProperty('--w',(62+63*Math.max(0,Math.min(1,p))).toFixed(2));
   if(nm!==this.name){this.name=nm;this.readout(nm)}
   this.car.setAttribute('aria-valuenow',Math.round(p*100));
   this.car.setAttribute('aria-valuetext',INFO[nm][0]+' load');
  }
 }
 readout(nm){const n=$('[data-name]'),d=$('[data-desc]');if(n)n.textContent=INFO[nm][0];if(d)d.textContent=INFO[nm][1]}
 select(k,kick){this.t=PRE[k];if(this.sel!==k){this.sel=k;store(k);$$('.ctl [data-p]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===k));setFilter(k)}
  if(kick&&!RM)this.v+=kick;if(RM){this.p=this.t;this.render(true)}}
}
const vio=new IntersectionObserver(es=>es.forEach(e=>{const r=e.target._rig;if(!r)return;r.vis=e.isIntersecting;
 if(e.isIntersecting&&r.kind==='band'&&!r.started){r.started=true;r.t=r.target;if(RM){r.p=r.t;r.render(true)}}}),{rootMargin:'80px'});
$$('[data-rig]').forEach(el=>{
 const kind=el.dataset.rig,r=new Rig(el,kind);el._rig=r;rigs.push(r);
 if(kind==='band'){r.target=parseFloat(el.dataset.p);r.p=RM?r.target:0;r.t=RM?r.target:0;r.render(true);
  const b=el.closest('[data-band]');if(b){const kick=()=>{if(!RM)r.v+=1.1};b.addEventListener('pointerenter',kick);b.addEventListener('focusin',kick)}}
 if(kind==='book'){r.p=r.t=PRE.medium;r.render(true)}
 vio.observe(el);
});
const hero=rigs.find(r=>r.kind==='hero');
if(hero){
 const car=hero.car;
 const k0=ORDER.includes(saved)?saved:'medium';
 hero.p=PRE[k0];hero.t=PRE[k0];hero.sel=null;hero.select(k0,0);hero.render(true);
 if(!RM)setTimeout(()=>{hero.v+=1.5},700);
 let grab=0;
 car.addEventListener('pointerdown',e=>{car.setPointerCapture(e.pointerId);hero.drag=true;car.classList.add('on','used');
  const b=hero.el.getBoundingClientRect();grab=e.clientX-b.left-hero.xEnd(hero.p);e.preventDefault()});
 car.addEventListener('pointermove',e=>{if(!hero.drag)return;const b=hero.el.getBoundingClientRect();
  const left=e.clientX-b.left-grab;hero.p=Math.max(0,Math.min(1,(left-hero.x0-hero.lmin)/(hero.lmax-hero.lmin)));hero.t=hero.p;hero.v=0});
 const up=()=>{if(!hero.drag)return;hero.drag=false;car.classList.remove('on');hero.select(nearest(hero.p),0)};
 car.addEventListener('pointerup',up);car.addEventListener('pointercancel',up);
 car.addEventListener('keydown',e=>{let i=ORDER.indexOf(nearest(hero.t));
  if(e.key==='ArrowRight'||e.key==='ArrowUp')i=Math.min(2,i+1);else if(e.key==='ArrowLeft'||e.key==='ArrowDown')i=Math.max(0,i-1);else if(e.key==='Home')i=0;else if(e.key==='End')i=2;else return;
  e.preventDefault();car.classList.add('used');hero.select(ORDER[i],.8)});
 $$('.ctl [data-p]').forEach(b=>b.addEventListener('click',()=>{car.classList.add('used');hero.select(b.dataset.p,.6)}));
}
const bk=$('#t');
if(bk){const brig=rigs.find(r=>r.kind==='book');
 const q=new URLSearchParams(location.search||location.hash.slice(1)).get('load');if(q&&PRE[q])bk.value=q;else if(PRE[saved])bk.value=saved;
 const upd=()=>{const k=bk.value;brig.t=PRE[k];if(RM){brig.p=brig.t;brig.render(true)}else brig.v+=.7;
  $('[data-pname]').textContent=INFO[k][2];$('[data-pdesc]').textContent=INFO[k][1];store(k)};
 bk.addEventListener('change',upd);upd();
 const f=$('.fm');f.addEventListener('submit',e=>{e.preventDefault();const s=$('.fs');
  s.textContent=(!$('#n').value||!$('#e').value)?'Add your name and email.':'This is a concept site, so nothing was sent. On a live site the studio would confirm your class by email.'});
}

/* scroll pull: big type widens with scroll speed, then recoils */
const pulls=$$('[data-pull]').map(el=>({el,base:parseFloat(el.dataset.base)||90,vis:false,last:-1}));
const pio=new IntersectionObserver(es=>es.forEach(e=>{const o=pulls.find(p=>p.el===e.target);if(o)o.vis=e.isIntersecting}));
pulls.forEach(o=>pio.observe(o.el));
let lastY=scrollY,pp=0,pv=0;
const narrow=matchMedia('(max-width:760px)');

/* week filter and day tabs */
const week=$('.week');
if(week){
 const cells=$$('.cell',week),fb=$$('[data-f]',week);
 setFilter=k=>{week.dataset.filter=k;cells.forEach(c=>c.classList.toggle('off',k!=='all'&&c.dataset.load!==k));fb.forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===k))};
 fb.forEach(b=>b.addEventListener('click',()=>setFilter(b.dataset.f)));
 const days=$$('.day',week),tabs=$$('[data-d]',week);
 const setDay=i=>{days.forEach((d,j)=>d.classList.toggle('on',j===i));tabs.forEach((t,j)=>t.setAttribute('aria-pressed',j===i))};
 tabs.forEach((t,i)=>t.addEventListener('click',()=>setDay(i)));
 setDay((new Date().getDay()+6)%7);
 if(hero&&hero.sel)setFilter(hero.sel);
}

/* one clock */
gsap.ticker.add((time,ms)=>{
 const dt=Math.min(.033,(ms||16)/1000);
 for(const r of rigs){if(!r.vis)continue;r.step(dt,time);r.render()}
 if(!RM&&pulls.length&&!narrow.matches){
  const y=scrollY,vel=Math.abs(y-lastY)/Math.max(dt,.008);lastY=y;
  const tg=Math.min(1,vel/2600);
  pv+=(140*(tg-pp)-13*pv)*dt;pp+=pv*dt;
  if(pp<0){pp=0;pv=0}
  for(const o of pulls){if(!o.vis)continue;const w=o.base+(125-o.base)*Math.min(1,pp);
   if(Math.abs(w-o.last)>.05){o.last=w;o.el.style.setProperty('--w',w.toFixed(1))}}
 }
});
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>rigs.forEach(r=>r.layout()),120)});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>rigs.forEach(r=>r.layout()));
})();
