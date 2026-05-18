function initCarousel() {
  const track = document.getElementById('track');
  if (!track || track.dataset.initialized) return;
  track.dataset.initialized = 'true';

  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  const origCards = Array.from(track.querySelectorAll('.care-card'));
  const total = origCards.length;

  origCards.forEach(c => track.appendChild(c.cloneNode(true)));
  origCards.slice().reverse().forEach(c => track.insertBefore(c.cloneNode(true), track.firstChild));

  const allCards = Array.from(track.querySelectorAll('.care-card'));

  let current = total;
  let isAnimating = false;
  let startX = 0;
  let isDragging = false;

  function getCardWidth() {
    const card = allCards[0];
    // força reflow para garantir offsetWidth correto
    const w = card.getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(track).gap) || 20;
    return w + gap;
  }

  function setPosition(animated = true) {
    track.style.transition = animated
      ? 'transform .45s cubic-bezier(.4,0,.2,1)'
      : 'none';
    track.style.transform = `translate3d(-${current * getCardWidth()}px, 0, 0)`;
  }

  function step(dir) {
    if (isAnimating) return;
    isAnimating = true;
    current += dir;
    setPosition(true);
  }

  prevBtn?.addEventListener('click', () => step(-1));
  nextBtn?.addEventListener('click', () => step(1));

  track.addEventListener('transitionend', () => {
    isAnimating = false;
    if (current >= total * 2) { current = total;         setPosition(false); }
    if (current <  total)      { current = total * 2 - 1; setPosition(false); }
  });

  track.addEventListener('pointerdown', e => {
    isDragging = true;
    startX = e.clientX;
    track.classList.add('dragging');
    track.style.transition = 'none';
  });

  track.addEventListener('pointermove', e => {
    if (!isDragging) return;
    const dx = e.clientX - startX;
    track.style.transform = `translate3d(calc(-${current * getCardWidth()}px + ${dx}px), 0, 0)`;
  });

  const endDrag = e => {
    if (!isDragging) return;
    isDragging = false;
    track.classList.remove('dragging');
    const dx = e.clientX - startX;
    Math.abs(dx) > 50 ? step(dx < 0 ? 1 : -1) : setPosition(true);
  };

  track.addEventListener('pointerup', endDrag);
  track.addEventListener('pointerleave', endDrag);

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => setPosition(false), 100);
  });

  // aguarda imagens para offsetWidth correto
  const images = track.querySelectorAll('img');
  let loaded = 0;
  if (images.length === 0) {
    setPosition(false);
  } else {
    images.forEach(img => {
      if (img.complete) {
        if (++loaded === images.length) setPosition(false);
      } else {
        img.addEventListener('load',  () => { if (++loaded === images.length) setPosition(false); });
        img.addEventListener('error', () => { if (++loaded === images.length) setPosition(false); });
      }
    });
  }
}

window.addEventListener('load', initCarousel);