// Small interactions: mobile nav toggle, form validation, current year
(function(){
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  const header = document.querySelector('.site-header');
  const navToggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');

  if(navToggle && nav){
    navToggle.addEventListener('click', ()=>{
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      if(!expanded) nav.style.display = 'block'; else nav.style.display = '';
    });
    nav.querySelectorAll('a').forEach(a=>a.addEventListener('click', ()=>{ if(window.innerWidth<720) nav.style.display = ''; navToggle.setAttribute('aria-expanded','false'); }));
  }

  function updateHeaderScrolled(){
    if(!header) return;
    if(window.scrollY > 8) header.classList.add('scrolled'); else header.classList.remove('scrolled');
  }
  window.addEventListener('scroll', updateHeaderScrolled, {passive:true});
  updateHeaderScrolled();

  window.addEventListener('resize', ()=>{ if(window.innerWidth>=720 && nav) { nav.style.display = ''; navToggle && navToggle.setAttribute('aria-expanded','false'); } });

  const form = document.getElementById('contactForm');
  const formMsg = document.getElementById('formMsg');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const name = (form.name.value||'').trim();
      const email = (form.email.value||'').trim();
      const message = (form.message.value||'').trim();
      if(!name || !email || !message){
        formMsg.textContent = 'Please complete all fields.';
        formMsg.style.color = getComputedStyle(document.documentElement).getPropertyValue('--accent2') || '#FB7185';
        return;
      }
      formMsg.textContent = 'Thanks — message sent (demo).';
      form.reset();
    });
  }
})();
