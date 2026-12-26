(()=>{
const root=document.documentElement;
const theme=document.querySelector('.theme-control'), motion=document.querySelector('.motion-control');
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
function update(){
 const dark=root.dataset.theme==='dark', paused=root.dataset.motion==='off'||reduced.matches;
 theme.querySelector('span').textContent=dark?'☀':'☾';
 theme.setAttribute('aria-label',dark?'Cambiar a modo claro':'Cambiar a modo oscuro');
 theme.title=theme.getAttribute('aria-label');
 motion.querySelector('span').textContent=paused?'▶':'Ⅱ';
 motion.setAttribute('aria-pressed',String(paused));
 motion.setAttribute('aria-label',paused?'Reanudar animaciones':'Pausar animaciones');motion.title=motion.getAttribute('aria-label');
 if(reduced.matches){motion.disabled=true;motion.title='Movimiento reducido según la configuración del dispositivo';motion.setAttribute('aria-label',motion.title)}else motion.disabled=false;
}
theme.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('shud-theme',root.dataset.theme)}catch(e){}update()});
motion.addEventListener('click',()=>{root.dataset.motion=root.dataset.motion==='off'?'on':'off';try{localStorage.setItem('shud-motion',root.dataset.motion)}catch(e){}update()});
reduced.addEventListener?.('change',update);update();
const items=document.querySelectorAll('main > section:not(#preguntas), .study-card, .quick-nav > a, .hero-copy, .hero-art');
if('IntersectionObserver' in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('arrived');io.unobserve(e.target)}}),{threshold:.08});items.forEach(e=>io.observe(e))}

// Preguntas honestas: cada tarjeta entra desde la izquierda al acercarse al viewport.
// El HTML nativo mantiene respuestas accesibles y disponibles incluso si falla JS.
const questions=[...document.querySelectorAll('#preguntas .questions details')];
if(questions.length && 'IntersectionObserver' in window){
 const faqObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
   if(entry.isIntersecting){
    const row=entry.target;row.classList.add('faq-visible');faqObserver.unobserve(row);
   }
  });
 },{threshold:.12,rootMargin:'0px 0px -14px 0px'});
 questions.forEach((row,index)=>{
  row.style.setProperty('--faq-delay',Math.min(index,4)*85+'ms');
  row.classList.add('faq-ready');
  row.addEventListener('focusin',()=>{row.classList.add('faq-visible');faqObserver.unobserve(row)},{once:true});
  faqObserver.observe(row);
 });
}

const progress=document.querySelector('.scroll-progress span'), top=document.querySelector('.back-top');
let queued=false;function render(){const max=document.documentElement.scrollHeight-innerHeight;const y=Math.max(0,scrollY);progress.style.transform='scaleX('+Math.min(1,max>0?y/max:0)+')';top.hidden=y<550;queued=false}
addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(render)}},{passive:true});addEventListener('resize',render);render();
top.addEventListener('click',()=>window.scrollTo({top:0,behavior:root.dataset.motion==='off'||reduced.matches?'instant':'smooth'}));
})();
