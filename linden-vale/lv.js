(function(){
var d=document,h=d.documentElement;h.classList.add('js');
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
// menu
var mb=d.querySelector('.menu'),nv=d.querySelector('.nav');
if(mb){mb.addEventListener('click',function(){var o=nv.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
d.addEventListener('keydown',function(e){if(e.key==='Escape'&&nv.classList.contains('open')){nv.classList.remove('open');mb.setAttribute('aria-expanded','false');mb.focus()}})}
// hero strikes
var hero=d.querySelector('.hero');if(hero){requestAnimationFrame(function(){requestAnimationFrame(function(){hero.classList.add('go')})})}
// reveal
var rv=[].slice.call(d.querySelectorAll('.rv'));
if(!('IntersectionObserver' in window)||rm){rv.forEach(function(n){n.classList.add('in')})}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});rv.forEach(function(n){io.observe(n)})}
// skip list tabs
var tabs=[].slice.call(d.querySelectorAll('.chip'));
if(tabs.length){
var panels=tabs.map(function(t){return d.getElementById(t.getAttribute('aria-controls'))});
function show(i,focus){tabs.forEach(function(t,j){var on=i===j;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;panels[j].hidden=!on;panels[j].classList.remove('run')});
void panels[i].offsetWidth;panels[i].classList.add('run');if(focus)tabs[i].focus()}
tabs.forEach(function(t,i){t.addEventListener('click',function(){show(i)});
t.addEventListener('keydown',function(e){var k=e.key,n=null;
if(k==='ArrowRight'||k==='ArrowDown')n=(i+1)%tabs.length;
if(k==='ArrowLeft'||k==='ArrowUp')n=(i-1+tabs.length)%tabs.length;
if(k==='Home')n=0;if(k==='End')n=tabs.length-1;
if(n!==null){e.preventDefault();show(n,true)}})});
show(0)}
// form
var f=d.querySelector('form[data-concept]');
if(f){f.addEventListener('submit',function(e){e.preventDefault();var ok=d.getElementById('ok');ok.hidden=false;ok.focus();f.reset()})}
})();
