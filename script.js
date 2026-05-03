// Cursor
const cur=document.getElementById('cur'),ring=document.getElementById('cur-r');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{
  mx=e.clientX;my=e.clientY;
  cur.style.left=(mx-6)+'px';cur.style.top=(my-6)+'px';
});
(function anim(){
  rx+=(mx-rx-20)*.13;ry+=(my-ry-20)*.13;
  ring.style.left=rx+'px';ring.style.top=ry+'px';
  requestAnimationFrame(anim);
})();

// Hover scale cursor
document.querySelectorAll('a,button').forEach(el=>{
  el.addEventListener('mouseenter',()=>{cur.style.transform='scale(3)';ring.style.opacity='0';});
  el.addEventListener('mouseleave',()=>{cur.style.transform='scale(1)';ring.style.opacity='1';});
});

// Scroll reveal
const obs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('vis');});
},{threshold:.1});
document.querySelectorAll('.rev,.tl-item').forEach(el=>obs.observe(el));

// Stagger grid cards
document.querySelectorAll('.skills-wrap .sk-card,.proj-grid .proj-card,.edu-grid .edu-card,.ach-grid .ach').forEach((el,i)=>{
  el.style.transitionDelay=(i*0.09)+'s';
});