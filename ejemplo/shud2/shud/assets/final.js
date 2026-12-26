(()=>{
const input=document.querySelector('#study-search'), filter=document.querySelector('#study-filter');
if(input&&filter){
 const cards=[...document.querySelectorAll('.study-card')];
 const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const update=()=>{const q=norm(input.value.trim());let count=0;cards.forEach(c=>{const visible=(!filter.value||c.dataset.category===filter.value)&&norm(c.textContent+' '+c.dataset.keywords).includes(q);c.hidden=!visible;if(visible)count++});document.querySelectorAll('.study-group').forEach(g=>g.hidden=!g.querySelector('.study-card:not([hidden])'));document.querySelector('#study-count').textContent=count+' '+(count===1?'estudio':'estudios');document.querySelector('#study-empty').hidden=count!==0};
 input.addEventListener('input',update);filter.addEventListener('change',update);
}
const reset=document.querySelector('#reset-preferences');
if(reset)reset.onclick=()=>{try{localStorage.removeItem('shud-theme');localStorage.removeItem('shud-motion')}catch(e){}location.reload()};
const root=document.querySelector('#inicio');
if(root){
 const routes={blog:'estudios/',lecturas:'lecturas/',recursos:'recursos/',humor:'humor/',contacto:'contacto/',tienda:'tienda/',proclamar:'estudios/proclamar/',pobreza:'estudios/pobreza/',enfermedad:'estudios/enfermedad/',legalidad:'estudios/legalidad/','sin-control':'estudios/sin-control/','justificados-por-la-fe':'estudios/justificados-por-la-fe/'};
 function oldHash(){const key=location.hash.slice(1);if(Object.hasOwn(routes,key))location.replace(routes[key]+'index.html')}
 oldHash();addEventListener('hashchange',oldHash);
}
})();
