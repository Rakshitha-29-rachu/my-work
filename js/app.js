// App script: navigation transitions, theme toggle, mobile menu
(function(){
  const body = document.documentElement;
  const themeToggleButtons = document.querySelectorAll('#themeToggle');
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');

  function applyTheme(theme){
    if(theme === 'dark') body.setAttribute('data-theme','dark');
    else body.removeAttribute('data-theme');
    localStorage.setItem('theme',theme);
  }

  function initTheme(){
    const saved = localStorage.getItem('theme');
    if(saved) applyTheme(saved);
    else if(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) applyTheme('dark');
  }

  function toggleTheme(){
    const current = body.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    applyTheme(current === 'dark' ? 'light' : 'dark');
  }

  // Intercept links with data-link to animate transitions
  function initLinkInterceptions(){
    document.addEventListener('click', e => {
      const a = e.target.closest('a[data-link]');
      if(!a) return;
      const href = a.getAttribute('href');
      if(!href || href.startsWith('#')) return;
      e.preventDefault();
      const page = document.querySelector('.page-content');
      if(page){
        page.classList.add('fade-out');
        setTimeout(()=> window.location.href = href, 320);
      } else window.location.href = href;
      // close mobile nav if open
      if(mainNav && mainNav.classList.contains('open')) mainNav.classList.remove('open');
    });
  }

  function initHamburger(){
    if(!navToggle || !mainNav) return;
    navToggle.addEventListener('click', ()=> mainNav.classList.toggle('open'));
    // close menu when link clicked (for anchors without data-link)
    mainNav.addEventListener('click', e=>{
      const a = e.target.closest('a');
      if(a && mainNav.classList.contains('open')) mainNav.classList.remove('open');
    });
  }

  // Attach theme toggle handlers
  function initThemeToggles(){
    themeToggleButtons.forEach(btn => btn.addEventListener('click', toggleTheme));
  }

  document.addEventListener('DOMContentLoaded', ()=>{
    initTheme();
    initThemeToggles();
    initHamburger();
    initLinkInterceptions();
  });
})();
