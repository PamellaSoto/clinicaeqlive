(function () {
  const a = document.createElement('a');
  a.className = 'fab fab--whatsapp';
  a.href = 'http://api.whatsapp.com/send/?phone=%2B5521967815767&text=Ol%C3%A1%2C+vim+do+site+e+gostaria+de+come%C3%A7ar+meu+acompanhamento+com+a+Eqlive%21&type=phone_number&app_absent=0';
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.setAttribute('aria-label', 'Falar no WhatsApp');
  a.innerHTML = `<img src="/icons/whatsapp.svg" alt="" aria-hidden="true" width="12" height="12" />`;

  document.body.appendChild(a);
})();