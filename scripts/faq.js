document.querySelectorAll('.faq-trigger').forEach(trigger => {
  trigger.addEventListener('click', () => {
    const item = trigger.closest('.faq-item');
    const isOpen = item.classList.contains('is-open');

    document.querySelectorAll('.faq-item').forEach(i => {
      i.classList.remove('is-open');
      i.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
      const body = i.querySelector('.faq-body-inner');
      if (body) body.style.maxHeight = null;
    });

    if (!isOpen) {
      item.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
      const body = item.querySelector('.faq-body-inner');
      if (body) body.style.maxHeight = body.scrollHeight + 'px';
    }
  });
});