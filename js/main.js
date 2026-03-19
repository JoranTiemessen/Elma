document.addEventListener('DOMContentLoaded',()=>{
window.addEventListener('load',()=>{setTimeout(()=>document.getElementById('preloader').classList.add('loaded'),800)});
const n=document.getElementById('navbar');
window.addEventListener('scroll',()=>n.classList.toggle('scrolled',window.scrollY>60),{passive:true});
const h=document.getElementById('hamburger'),nl=document.getElementById('navLinks');
h.addEventListener('click',()=>{h.classList.toggle('active');nl.classList.toggle('active');document.body.style.overflow=nl.classList.contains('active')?'hidden':''});
document.querySelectorAll('.nav-link').forEach(l=>l.addEventListener('click',()=>{h.classList.remove('active');nl.classList.remove('active');document.body.style.overflow=''}));
const ss=document.querySelectorAll('section[id]'),nls=document.querySelectorAll('.nav-link');
window.addEventListener('scroll',()=>{const y=window.scrollY+200;ss.forEach(s=>{if(y>=s.offsetTop&&y<s.offsetTop+s.offsetHeight){const id=s.getAttribute('id');nls.forEach(l=>l.classList.toggle('active',l.getAttribute('href')==='#'+id))}})},{passive:true});
const o=new IntersectionObserver(e=>e.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');o.unobserve(e.target)}}),{threshold:.06,rootMargin:'0px 0px -30px 0px'});
document.querySelectorAll('.reveal').forEach(el=>o.observe(el));
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',function(e){const hr=this.getAttribute('href');if(hr==='#')return;e.preventDefault();const t=document.querySelector(hr);if(t)window.scrollTo({top:t.getBoundingClientRect().top+window.scrollY-n.offsetHeight-20,behavior:'smooth'})}));
const f=document.getElementById('contactForm');
if(f)f.addEventListener('submit',e=>{e.preventDefault();const b=f.querySelector('button[type="submit"]'),o=b.innerHTML;b.innerHTML='Verzonden!';b.style.background='#3ECFA0';b.disabled=true;setTimeout(()=>{b.innerHTML=o;b.style.background='';b.disabled=false;f.reset()},3000)});
});
