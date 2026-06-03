const HEADER_CONFIG = {
  logo: {
    src: '/public/clinica_eqlive_logo.webp',
    alt: 'Clínica Eqlive',
  },
  cta: {
    label: 'Comece Aqui',
    href: '/formulario.html',
  },
  nav: [
    {
      label: 'Início',
      href: '/',
      active: true,
    },
    {
      label: 'Eqlive Essence',
      href: '/eqlive-essence.html',
    },
    {
      label: 'Condições',
      href: '#',
      dropdown: {
        columns: [
          {
            heading: 'Endocrinologia',
            links: [
              { label: 'Obesidade e Emagrecimento',           href: '/condicoes.html#obesidade-e-emagrecimento' },
              { label: 'Diabetes e Resistência à Insulina',   href: '/condicoes.html#diabetes-e-resistencia-a-insulina' },
              { label: 'Pré-Diabetes',                        href: '/condicoes.html#pre-diabetes' },
              { label: 'Saúde Metabólica',                    href: '/condicoes.html#saude-metabolica' },
              { label: 'Desequilíbrio Hormonal',              href: '/condicoes.html#desequilibrio-hormonal' },
              { label: 'Menopausa',                           href: '/condicoes.html#menopausa' },
              { label: 'Síndrome dos Ovários Policísticos (SOP)', href: '/condicoes.html#sindrome-dos-ovarios-policisticos' },
              { label: 'Hipotireoidismo',                     href: '/condicoes.html#hipotireoidismo' },
              { label: 'Tireoidite de Hashimoto',             href: '/condicoes.html#tireoidite-de-hashimoto' },
            ],
          },
          {
            heading: 'Nutrição',
            links: [
              { label: 'Saúde Intestinal',      href: '/condicoes.html#saude-intestinal' },
              { label: 'Desintoxicação',         href: '/condicoes.html#desintoxicacao' },
              { label: 'Doenças Autoimunes',     href: '/condicoes.html#doencas-autoimunes' },
              { label: 'Longevidade Saudável',   href: '/condicoes.html#longevidade-saudavel' },
            ],
            cta: { label: 'Questionário de Saúde', href: '/formulario.html' },
            footer: { label: 'Ver todas as condições', href: '/condicoes.html' },
          },
        ],
      },
    },
    {
      label: 'Atendimentos',
      href: '#',
      dropdown: {
        columns: [
          {
            heading: 'Modalidades',
            links: [
              { label: 'Eqlive Essence', href: '/eqlive-essence.html' },
              { label: 'Endocrinologia',        href: '/endocrinologia.html' },
              { label: 'Nutrição',      href: '/nutricao.html' },
            ],
          },
        ],
      },
    },
    {
      label: 'Sobre',
      href: '/sobre.html'
    },
    {
      label: 'Para quem é a Eqlive',
      href: '/para-quem-e.html',
    },
    {
      label: 'Blog',
      href: '/blog.html',
    },
    {
      label: 'FAQ',
      href: '/perguntas-frequentes.html',
    },
  ],
};

/* ─────────────────────────────────────────────
   BUILD — gera o HTML do header a partir do config
───────────────────────────────────────────── */
function buildDropdown(dropdown) {
  const cols = dropdown.columns
    .map((col) => {
      const links = col.links
        .map((l) => `<li><a href="${l.href}" class="dropdown-link">${l.label}</a></li>`)
        .join('');

      const ctaHtml = col.cta
        ? `<a href="${col.cta.href}" class="btn btn--primary dropdown-cta">${col.cta.label}</a>`
        : '';

      const footerHtml = col.footer
        ? `<a href="${col.footer.href}" class="dropdown-footer-link">${col.footer.label}</a>`
        : '';

      return `
        <div class="dropdown-col">
          <span class="dropdown-heading">${col.heading}</span>
          <ul class="dropdown-list">${links}</ul>
          ${ctaHtml}
          ${footerHtml}
        </div>`;
    })
    .join('');

  return `<div class="dropdown-panel" role="menu">${cols}</div>`;
}

function buildNavItems() {
  return HEADER_CONFIG.nav
    .map((item) => {
      const hasDropdown = !!item.dropdown;
      const activeClass = item.active ? ' active' : '';
      const dropdownClass = hasDropdown ? ' has-dropdown' : '';
      const ariaExpanded = hasDropdown ? ' aria-expanded="false" aria-haspopup="true"' : '';

      const chevron = hasDropdown
        ? `<svg class="chevron" width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
             <path d="M2 4L6 8L10 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
           </svg>`
        : '';

      const dropdownHtml = hasDropdown ? buildDropdown(item.dropdown) : '';

      return `
        <li class="nav-item${dropdownClass}">
          <a href="${item.href}" class="nav-item--link${activeClass}"${ariaExpanded}>
            ${item.label}${chevron}
          </a>
          ${dropdownHtml}
        </li>`;
    })
    .join('');
}

function buildHeader() {
  return `
    <header class="header--main" id="site-header" role="banner">
      <a href="/" class="logo-link" aria-label="Eqlive — página inicial">
        <img
          class="logo"
          src="${HEADER_CONFIG.logo.src}"
          alt="${HEADER_CONFIG.logo.alt}"
          loading="eager"
          decoding="async"
        />
      </a>

      <nav class="nav--desktop" aria-label="Navegação principal">
        <ul class="nav-links" role="list">
          ${buildNavItems()}
        </ul>
      </nav>

      <div class="nav--mobile-controls">
        <button
          class="hamburger"
          id="hamburger-btn"
          aria-label="Abrir menu"
          aria-expanded="false"
          aria-controls="mobile-menu"
        >
          <span class="hamburger-bar"></span>
          <span class="hamburger-bar"></span>
          <span class="hamburger-bar"></span>
        </button>
      </div>

      <a href="${HEADER_CONFIG.cta.href}" class="btn btn--border nav-cta">
        ${HEADER_CONFIG.cta.label}
      </a>
    </header>

    <div class="mobile-menu" id="mobile-menu" aria-hidden="true">
      ${buildMobileMenu()}
    </div>

    <div class="mobile-overlay" id="mobile-overlay" aria-hidden="true"></div>
  `;
}

/* ─────────────────────────────────────────────
   MOBILE MENU — accordion simples
───────────────────────────────────────────── */
function buildMobileMenu() {
  const items = HEADER_CONFIG.nav
    .map((item) => {
      if (!item.dropdown) {
        return `<li class="mob-item">
          <a href="${item.href}" class="mob-link${item.active ? ' active' : ''}">${item.label}</a>
        </li>`;
      }

      const allLinks = item.dropdown.columns
        .map((col) => {
          const heading = `<span class="mob-dropdown-heading">${col.heading}</span>`;
          const links = col.links
            .map((l) => `<li><a href="${l.href}" class="mob-dropdown-link">${l.label}</a></li>`)
            .join('');
          const ctaHtml = col.cta
            ? `<a href="${col.cta.href}" class="btn btn--primary mob-dropdown-cta">${col.cta.label}</a>`
            : '';
          const footerHtml = col.footer
            ? `<a href="${col.footer.href}" class="mob-dropdown-footer">${col.footer.label}</a>`
            : '';
          return `${heading}<ul class="mob-dropdown-list">${links}</ul>${ctaHtml}${footerHtml}`;
        })
        .join('');

      return `<li class="mob-item mob-item--accordion">
        <button class="mob-link mob-accordion-trigger" aria-expanded="false">
          ${item.label}
          <svg class="chevron" width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M2 4L6 8L10 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
        <div class="mob-accordion-panel" hidden>
          ${allLinks}
        </div>
      </li>`;
    })
    .join('');

  return `
    <nav aria-label="Menu mobile">
      <ul class="mob-nav-list" role="list">${items}</ul>
      <a href="${HEADER_CONFIG.cta.href}" class="btn btn--primary mob-cta">
        ${HEADER_CONFIG.cta.label}
      </a>
    </nav>
  `;
}

/* ─────────────────────────────────────────────
   INJECT — insere o header no topo do body
───────────────────────────────────────────── */
function injectHeader() {
  const container = document.createElement('div');
  container.innerHTML = buildHeader();
  document.body.insertBefore(container, document.body.firstChild);
}

// sticky header
function initSticky() {
  const header = document.getElementById('site-header');
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle('is-sticky', window.scrollY > 8);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
}

// desktop dropdowns
function initDesktopDropdowns() {
  const items = document.querySelectorAll('.nav-item.has-dropdown');

  items.forEach((item) => {
    const trigger = item.querySelector('.nav-item--link');
    const panel = item.querySelector('.dropdown-panel');
    if (!trigger || !panel) return;

    let closeTimer;

    const open = () => {
      clearTimeout(closeTimer);
      // fechar todos os outros
      items.forEach((other) => {
        if (other !== item) {
          other.classList.remove('is-open');
          other.querySelector('.nav-item--link')?.setAttribute('aria-expanded', 'false');
        }
      });
      item.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
    };

    const close = () => {
      closeTimer = setTimeout(() => {
        item.classList.remove('is-open');
        trigger.setAttribute('aria-expanded', 'false');
      }, 120);
    };

    item.addEventListener('mouseenter', open);
    item.addEventListener('mouseleave', close);
    panel.addEventListener('mouseenter', () => clearTimeout(closeTimer));
    panel.addEventListener('mouseleave', close);

    // teclado: Enter / Space abre, Escape fecha
    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        item.classList.contains('is-open') ? close() : open();
      }
      if (e.key === 'Escape') close();
    });
  });

  // clique fora fecha tudo
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-item.has-dropdown')) {
      items.forEach((item) => {
        item.classList.remove('is-open');
        item.querySelector('.nav-item--link')?.setAttribute('aria-expanded', 'false');
      });
    }
  });
}

// mobile menu
function initMobileMenu() {
  const btn = document.getElementById('hamburger-btn');
  const menu = document.getElementById('mobile-menu');
  const overlay = document.getElementById('mobile-overlay');
  const header = document.getElementById('site-header');
  if (!btn || !menu || !overlay) return;

  const openMenu = () => {
    menu.classList.add('is-open');
    overlay.classList.add('is-visible');
    btn.setAttribute('aria-expanded', 'true');
    btn.setAttribute('aria-label', 'Fechar menu');
    btn.classList.add('is-open');
    menu.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeMenu = () => {
    menu.classList.remove('is-open');
    overlay.classList.remove('is-visible');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', 'Abrir menu');
    btn.classList.remove('is-open');
    menu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  btn.addEventListener('click', () => {
    btn.getAttribute('aria-expanded') === 'true' ? closeMenu() : openMenu();
  });

  overlay.addEventListener('click', closeMenu);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });

  // accordion dentro do mobile menu
  const triggers = menu.querySelectorAll('.mob-accordion-trigger');
  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const panel = trigger.nextElementSibling;
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';

      triggers.forEach((other) => {
        if (other !== trigger) {
          other.setAttribute('aria-expanded', 'false');
          other.nextElementSibling?.setAttribute('hidden', '');
          other.closest('.mob-item')?.classList.remove('is-open');
        }
      });

      if (isOpen) {
        trigger.setAttribute('aria-expanded', 'false');
        panel.setAttribute('hidden', '');
        trigger.closest('.mob-item')?.classList.remove('is-open');
      } else {
        trigger.setAttribute('aria-expanded', 'true');
        panel.removeAttribute('hidden');
        trigger.closest('.mob-item')?.classList.add('is-open');
      }
    });
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });
}

function initActiveLink() {
  const currentPath = window.location.pathname;
  document.querySelectorAll('.nav-item--link').forEach((link) => {
    link.classList.remove('active');
    if (link.getAttribute('href') === currentPath) {
      link.classList.add('active');
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  injectHeader();
  initSticky();
  initDesktopDropdowns();
  initMobileMenu();
  initActiveLink();
});