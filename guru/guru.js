(() => {
  const sidebar = document.querySelector('.guru-sidebar');
  const toggle = document.querySelector('.guru-mobile-toggle');
  if (toggle && sidebar) toggle.addEventListener('click', () => sidebar.classList.toggle('open'));
  document.querySelectorAll('.guru-nav a').forEach(link => {
    if (link.href === location.href) link.classList.add('active');
    link.addEventListener('click', () => sidebar?.classList.remove('open'));
  });
  document.querySelectorAll('[data-back-mode]').forEach(link => {
    link.addEventListener('click', event => { event.preventDefault(); location.href = '../index.html'; });
  });
})();
