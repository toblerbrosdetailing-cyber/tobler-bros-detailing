document.addEventListener('DOMContentLoaded',()=>{
  const menu=document.querySelector('.menu-button'),nav=document.querySelector('nav');
  if(menu&&nav)menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open)});
  const comparison=document.querySelector('[data-comparison]');
  if(comparison){const range=comparison.querySelector('input'),before=comparison.querySelector('.before');range.addEventListener('input',()=>before.style.width=range.value+'%')}
  document.querySelectorAll('.reveal').forEach(el=>new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible')}}),{threshold:.12}).observe(el));
  const filters=document.querySelectorAll('[data-filter]');filters.forEach(button=>button.addEventListener('click',()=>{filters.forEach(b=>b.classList.toggle('selected',b===button));document.querySelectorAll('.gallery-item').forEach(item=>item.style.display=button.dataset.filter==='all'||item.classList.contains(button.dataset.filter)?'block':'none')}));
  const lightbox=document.querySelector('.lightbox');document.querySelectorAll('.gallery-item').forEach(item=>item.addEventListener('click',e=>{e.preventDefault();lightbox.querySelector('img').src=item.href;lightbox.querySelector('img').alt=item.querySelector('img').alt;lightbox.classList.add('open')}));if(lightbox){lightbox.addEventListener('click',e=>{if(e.target===lightbox||e.target.tagName==='BUTTON')lightbox.classList.remove('open')});document.addEventListener('keydown',e=>{if(e.key==='Escape')lightbox.classList.remove('open')})}
  document.querySelector('.quote-form')?.addEventListener('submit',e=>{e.preventDefault();const b=e.currentTarget.querySelector('button');b.textContent='Request received - thank you!';b.disabled=true});

  document.querySelectorAll('[data-slider]').forEach(slider=>{
    const track=slider.querySelector('[data-slider-track]');
    const slides=[...track.children];
    const dotsWrap=slider.querySelector('[data-slider-dots]');
    const prev=slider.querySelector('[data-slider-prev]');
    const next=slider.querySelector('[data-slider-next]');
    slides.forEach((_,i)=>{
      const dot=document.createElement('button');
      dot.type='button';
      dot.setAttribute('aria-label','Go to photo '+(i+1));
      if(i===0)dot.classList.add('active');
      dot.addEventListener('click',()=>track.scrollTo({left:track.clientWidth*i,behavior:'smooth'}));
      dotsWrap.appendChild(dot);
    });
    const dots=[...dotsWrap.children];
    const goTo=i=>track.scrollTo({left:track.clientWidth*Math.max(0,Math.min(slides.length-1,i)),behavior:'smooth'});
    const current=()=>Math.round(track.scrollLeft/track.clientWidth);
    prev?.addEventListener('click',()=>goTo(current()-1));
    next?.addEventListener('click',()=>goTo(current()+1));
    track.addEventListener('scroll',()=>{
      const i=current();
      dots.forEach((d,di)=>d.classList.toggle('active',di===i));
    },{passive:true});
  });
});
