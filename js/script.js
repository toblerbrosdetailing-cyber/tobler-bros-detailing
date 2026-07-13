document.addEventListener('DOMContentLoaded',()=>{
  const menu=document.querySelector('.menu-button'),nav=document.querySelector('nav');
  if(menu&&nav)menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open)});
  const comparison=document.querySelector('[data-comparison]');
  if(comparison){const range=comparison.querySelector('input'),before=comparison.querySelector('.before');range.addEventListener('input',()=>before.style.width=range.value+'%')}
  document.querySelectorAll('.reveal').forEach(el=>new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible')}}),{threshold:.12}).observe(el));
  const filters=document.querySelectorAll('[data-filter]');filters.forEach(button=>button.addEventListener('click',()=>{filters.forEach(b=>b.classList.toggle('selected',b===button));document.querySelectorAll('.gallery-item').forEach(item=>item.style.display=button.dataset.filter==='all'||item.classList.contains(button.dataset.filter)?'block':'none')}));
  const lightbox=document.querySelector('.lightbox');document.querySelectorAll('.gallery-item').forEach(item=>item.addEventListener('click',e=>{e.preventDefault();lightbox.querySelector('img').src=item.href;lightbox.querySelector('img').alt=item.querySelector('img').alt;lightbox.classList.add('open')}));if(lightbox)lightbox.addEventListener('click',e=>{if(e.target===lightbox||e.target.tagName==='BUTTON')lightbox.classList.remove('open')});
  document.querySelector('.quote-form')?.addEventListener('submit',e=>{e.preventDefault();const b=e.currentTarget.querySelector('button');b.textContent='Request received - thank you!';b.disabled=true});
});
