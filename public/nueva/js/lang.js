(()=>{const els=[...document.querySelectorAll('[data-en]')];els.forEach(e=>e.dataset.es=e.innerHTML);
const b=document.getElementById('lang');let l='es';
const set=v=>{l=v;els.forEach(e=>e.innerHTML=e.dataset[v]);document.documentElement.lang=v;b.textContent=v==='es'?'EN':'ES';try{localStorage.setItem('rge-lang',v)}catch(_){}};
b.addEventListener('click',()=>set(l==='es'?'en':'es'));
let s=null;try{s=localStorage.getItem('rge-lang')}catch(_){}
if(s==='en')set('en');})();
