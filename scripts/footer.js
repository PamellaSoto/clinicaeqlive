/* ─────────────────────────────────────────────
   footer.js
   Injeta o rodapé em todas as páginas,
   seguindo a mesma lógica do layout.js (header).
   Uso: <script src="../scripts/footer.js" defer></script>
───────────────────────────────────────────── */

(function () {
  // ── Detecta profundidade do caminho para ajustar assets
  const depth = (window.location.pathname.match(/\//g) || []).length - 1;
  const base  = depth <= 1 ? './' : '../'.repeat(depth - 1);

  // ── HTML do footer
  const footerHTML = `
<footer class="site-footer">
  <div class="footer-inner">

    <!-- COLUNA: marca -->
    <div class="footer-brand">
      <a href="/" class="footer-logo-link">
        <img
          src="/public/clinica_eqlive_logo.webp"
          alt="Clínica Eqlive"
          class="footer-logo"
          loading="lazy"
          decoding="async"
        />
      </a>
      <p class="footer-tagline">Sua jornada para um atendimento excepcional.</p>
      <a href="/formulario.html" class="btn footer-cta">Agendar consulta</a>
      <div class="footer-social" role="list" aria-label="Redes sociais">
        <a href="https://www.facebook.com/p/Cl%C3%ADnica-Eqlive-61573857150257/" target="_blank" class="footer-social--link" aria-label="Facebook" role="listitem">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
        </a>
        <a href="https://www.instagram.com/clinica_eqlive/" target="_blank" class="footer-social--link" aria-label="Instagram" role="listitem">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
        </a>
        <a href="mailto:clinicaeqlive@gmail.com" target="_blank" class="footer-social--link" aria-label="E-mail" role="listitem">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
        </a>
      </div>
    </div>

    <!-- COLUNAS: navegação -->
    <nav class="footer-nav" aria-label="Links do rodapé">

      <!-- Áreas de cuidado (dividida em 2 sub-colunas) -->
      <div class="footer-col footer-col--wide">
        <span class="footer-col--heading">Áreas de cuidado</span>
        <div class="footer-col--split">
          <ul>
            <li><a href="/condicoes.html#obesidade-e-emagrecimento">Obesidade e Emagrecimento</a></li>
            <li><a href="/condicoes.html#diabetes-e-resistencia-a-insulina">Diabetes e Resistência a Insulina</a></li>
            <li><a href="/condicoes.html#pre-diabetes">Pré-Diabetes</a></li>
            <li><a href="/condicoes.html#saude-metabolica">Saúde Metabólica</a></li>
            <li><a href="/condicoes.html#desequilibrio-hormonal">Desequilíbrio Hormonal</a></li>
            <li><a href="/condicoes.html#menopausa">Menopausa</a></li>
            <li><a href="/condicoes.html#sindrome-dos-ovarios-policisticos">Síndrome dos Ovários Policísticos (SOP)</a></li>
            <li><a href="/condicoes.html#hipotireoidismo">Hipotireoidismo</a></li>
            <li><a href="/condicoes.html#tireoidite-de-hashimoto">Tireoidite de Hashimoto</a></li>
          </ul>
          <ul>
            <li><a href="/eqlive-essence.html">Programa Eqlive Essence</a></li>
            <li><a href="/condicoes.html#">Endocrinológica</a></li>
            <li><a href="/condicoes.html#">Nutrição</a></li>
            <li><a href="/condicoes.html#saude-intestinal">Saúde Intestinal</a></li>
            <li><a href="/condicoes.html#desintoxicacao">Desintoxicação</a></li>
            <li><a href="/condicoes.html#doencas-autoimunes">Doenças Autoimunes</a></li>
            <li><a href="/condicoes.html#longevidade-saudavel">Longevidade Saudável</a></li>
          </ul>
        </div>
      </div>

      <!-- Sobre a Eqlive -->
      <div class="footer-col">
        <span class="footer-col--heading">Sobre a Eqlive</span>
        <ul>
          <li><a href="/sobre.html">Nossa Abordagem</a></li>
          <li><a href="/sobre.html">Nossa História</a></li>
          <li><a href="/sobre.html">Nossa Equipe</a></li>
          <li><a href="/sobre.html">Depoimentos</a></li>
        </ul>
        <span class="footer-col--heading" style="margin-top: 24px;">O que oferecemos</span>
        <ul>
          <li><a href="/eqlive-essence.html">Programa Eqlive Essence</a></li>
          <li><a href="/endocrinologia.html">Endocrinológica</a></li>
          <li><a href="/nutricao.html">Nutrição</a></li>
        </ul>
      </div>

      <!-- Recursos + contato -->
      <div class="footer-col">
        <span class="footer-col--heading">Recursos</span>
        <ul>
          <li><a href="/perguntas-frequentes.html">Perguntas Frequentes</a></li>
          <li><a href="/blog.html">Conteúdos Educativos</a></li>
          <li><a href="https://wa.me/5521967815767">Fale com a gente</a></li>
        </ul>
        <address class="footer-address">
          <p>Rua Presidente Costa e Silva, 117<br>Sala 316 e 317<br>Centro, Itaboraí — RJ<br>24800-055</p>
          <a href="https://maps.app.goo.gl/c8kyX9xtQ9hfKrJo9" target="_blank" rel="noopener noreferrer" class="footer-map-link">Ver no Maps</a>
          <a href="mailto:comercial@clinicaeqlive.com" class="footer-contact-link">comercial@clinicaeqlive.com</a>
          <a href="https://wa.me/5521967815767" class="footer-contact-link">+55 (21) 96781-5767</a>
        </address>
      </div>

    </nav>
  </div>

  <!-- BARRA INFERIOR -->
  <div class="footer-bottom">
    <p>© <a href="/i">Clínica Eqlive</a>, todos os direitos reservados. R. Pres. Costa e Silva – 117, sala 317 – Itaboraí RJ, 24800-055.</p>
    <div class="footer-bottom--links">
      <span>Site desenvolvido por <a href="http://www.nova-web.digital" target="_blank" rel="noopener noreferrer">novaweb.digital</a></span>
    </div>
  </div>
</footer>
  `;

  // ── Injeta no body
  document.body.insertAdjacentHTML('beforeend', footerHTML);

  // ── CSS inline (evita dependência de arquivo extra)
  const css = `
/* ─── FOOTER ─────────────────────────────── */
.site-footer {
  background-color: var(--color-green-dark);
  color: var(--color-white);
  font-family: var(--body);
}

.footer-inner {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--gap-xl);
  padding: var(--section-py) var(--section-px);
}

@media (min-width: 769px) {
  .footer-inner {
    grid-template-columns: 240px 1fr;
    gap: var(--gap-2xl);
    align-items: start;
  }
}

/* ── Marca ── */
.footer-brand {
  display: flex;
  flex-direction: column;
  gap: var(--gap-md);
  align-items: flex-start;
}

.footer-logo-link {
  display: inline-block;
}

.footer-logo {
  height: 32px;
  width: auto;
  display: block;
  filter: brightness(0) invert(1);
}

.footer-tagline {
  font-size: 0.88rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.75);
  text-align: left;
  max-width: 220px;
}

.footer-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px 24px;
  border-radius: 999px;
  border: 1.5px solid rgba(255, 255, 255, 0.6);
  color: var(--color-white);
  font-size: 0.85rem;
  font-weight: 500;
  font-family: var(--body);
  transition: all 0.22s ease;
  background: transparent;
  text-decoration: none;
}

.footer-cta:hover {
  background-color: var(--color-white);
  color: var(--color-green-dark);
  border-color: var(--color-white);
  opacity: 1;
}

.footer-social {
  display: flex;
  gap: var(--gap-sm);
  align-items: center;
}

.footer-social--link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1.5px solid rgba(255, 255, 255, 0.3);
  color: var(--color-white);
  transition: all 0.22s ease;
}

.footer-social--link:hover {
  background-color: rgba(255, 255, 255, 0.12);
  border-color: rgba(255, 255, 255, 0.6);
  opacity: 1;
}

/* ── Navegação ── */
.footer-nav {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--gap-xl);
}

@media (min-width: 600px) {
  .footer-nav {
    grid-template-columns: 1fr 1fr;
  }
}

@media (min-width: 1025px) {
  .footer-nav {
    grid-template-columns: 2fr 1fr 1fr;
    gap: var(--gap-lg);
  }
}

.footer-col {
  display: flex;
  flex-direction: column;
  gap: var(--gap-sm);
}

.footer-col--wide {
  /* ocupa espaço extra no grid quando 3 colunas */
}

.footer-col--heading {
  display: block;
  font-family: var(--body);
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.5);
  margin-bottom: var(--gap-xs);
}

/* Split das áreas de cuidado */
.footer-col--split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--gap-xs) var(--gap-lg);
}

@media (max-width: 480px) {
  .footer-col--split {
    grid-template-columns: 1fr;
  }
}

.footer-col ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.footer-col ul li a {
  font-family: var(--body);
  font-size: 0.88rem;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.8);
  display: inline-block;
  padding: 5px 0;
  transition: color 0.2s ease, opacity 0.2s ease;
  text-decoration: none;
}

.footer-col ul li a:hover {
  color: var(--color-white);
  opacity: 1;
}

/* ── Endereço / contato ── */
.footer-address {
  display: flex;
  flex-direction: column;
  gap: var(--gap-xs);
  font-style: normal;
  margin-top: var(--gap-md);
}

.footer-address p {
  font-size: 0.85rem;
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.7);
  text-align: left;
}

.footer-map-link,
.footer-contact-link {
  font-family: var(--body);
  font-size: 0.85rem;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.8);
  text-decoration: underline;
  text-underline-offset: 3px;
  transition: color 0.2s ease;
}

.footer-map-link:hover,
.footer-contact-link:hover {
  color: var(--color-white);
  opacity: 1;
}

/* ── Barra inferior ── */
.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding: var(--gap-md) var(--section-px);
  display: flex;
  flex-direction: column;
  gap: var(--gap-sm);
  align-items: center;
  text-align: center;
}

.footer-bottom p,
.footer-bottom p a {
  font-size: 0.78rem;
  color: rgba(255, 255, 255, 0.45);
  line-height: 1.6;
  text-align: center;
}

.footer-bottom p a:hover {
  color: rgba(255, 255, 255, 0.75);
  opacity: 1;
}

.footer-bottom--links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--gap-xs);
  align-items: center;
  justify-content: center;
}

.footer-bottom--links a,
.footer-bottom--links span {
  font-family: var(--body);
  font-size: 0.78rem;
  color: rgba(255, 255, 255, 0.4);
  text-decoration: none;
  line-height: 1.6;
}

.footer-bottom--links a {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.footer-bottom--links a:hover {
  color: rgba(255, 255, 255, 0.75);
  opacity: 1;
}
  `;

  const style = document.createElement('style');
  style.id = 'footer-styles';
  style.textContent = css;
  document.head.appendChild(style);

})();