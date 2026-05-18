(function () {
  const btn = document.createElement('button');
  btn.id = 'goTop';
  btn.className = 'fab fab--top';
  btn.setAttribute('aria-label', 'Voltar ao topo');
  btn.innerHTML = `
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 19V5M5 12l7-7 7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `;

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.body.appendChild(btn);
})();