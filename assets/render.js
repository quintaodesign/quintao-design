/* =========================================================
   Quintão Design — modelos de HTML compartilhados
   Usado pelo navegador (site.js) e pelo build (scripts/build.mjs),
   que gera as páginas já preenchidas para Google e miniaturas de link.
   Aqui só entra HTML puro: nada de document/DOM.
   ========================================================= */
(function (G) {
G.QRender = function (ROOT) {
  const { SITE, CASES, POSTS, TESTIMONIALS } = G;
  const A = p => ROOT + 'assets/' + p;
  const U = {
    home: ROOT + 'index.html', cases: ROOT + 'projetos.html', services: ROOT + 'index.html#servicos',
    about: ROOT + 'sobre.html', blog: ROOT + 'insights.html', contact: ROOT + 'contato.html', thanks: ROOT + 'obrigado.html', nf: ROOT + '404.html',
    privacy: ROOT + 'legal/privacidade.html', terms: ROOT + 'legal/termos.html',
    case: s => ROOT + 'projetos/' + s + '.html', post: s => ROOT + 'insights/' + s + '.html',
  };
  /* WhatsApp: SITE.whatsapp em data.js liga os botões; vazio = botões escondidos */
  const WA = (SITE.whatsapp || '').replace(/\D/g, '');
  const WA_SHOW = !!WA;
  const waLink = (msg = 'Olá! Vim pelo site da Quintão Design e quero conversar sobre a minha marca.') => `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
  const WA_ICON = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.8 14.1c-.24.68-1.42 1.3-1.95 1.34-.5.05-.97.23-3.27-.68-2.77-1.09-4.52-3.92-4.66-4.1-.13-.18-1.11-1.48-1.11-2.82 0-1.34.7-2 .95-2.28.25-.27.54-.34.72-.34h.52c.17 0 .39-.06.61.47.23.54.77 1.88.84 2.01.07.14.11.3.02.48-.09.18-.14.29-.27.45-.14.16-.29.35-.41.47-.14.14-.28.28-.12.55.16.27.7 1.16 1.51 1.88 1.04.93 1.91 1.21 2.18 1.35.27.14.43.11.59-.07.16-.18.68-.79.86-1.07.18-.27.36-.23.61-.14.25.09 1.59.75 1.86.89.27.14.45.2.52.32.07.11.07.66-.17 1.34Z"/></svg>`;
  const NOTE = SITE.formKey ? 'Respondemos em até <b>2 dias úteis.</b>' : WA ? 'Seus dados seguem pelo WhatsApp e <b>o atendimento começa na hora.</b>' : 'Respondemos em até <b>2 dias úteis.</b>';
  const roll = t => `<span class="roll"><span>${t}</span><span>${t}</span></span>`;
  const br = t => t.replace(/\n/g, '<br>');
  const isVid = p => /\.mp4$/.test(p);
  const media = (p, alt = '', cls = '', poster = '') => isVid(p)
    ? `<video class="${cls}" src="${A(p)}"${poster ? ` poster="${A(poster)}"` : ''} autoplay muted loop playsinline preload="metadata" aria-label="${alt}"></video>`
    : `<img class="${cls}" src="${A(p)}" alt="${alt}" loading="lazy">`;

  /* logo Quintão: letras em currentColor, ponto final na cor da marca */
  const LOGO = `<svg class="qlogo" viewBox="0 0 226.736 36.038" role="img" aria-label="Quintão"><path fill="currentColor" d="M 27.791 4.94 C 21.154 1.838 14.216 1.877 7.73 4.94 C 10.106 1.685 13.952 0 17.76 0 C 21.531 0 25.453 1.723 27.791 4.94 Z M 27.828 31.06 C 25.49 34.277 21.606 36.038 17.76 36.038 C 13.914 36.038 10.03 34.277 7.655 31.021 C 14.178 34.2 21.229 34.2 27.828 31.021 Z M 30.619 28.264 C 33.673 21.715 33.748 14.553 30.619 7.851 C 33.748 10.149 35.483 14.055 35.521 17.885 C 35.558 21.868 33.899 25.736 30.619 28.302 Z M 4.902 28.226 C 1.735 25.851 0 21.945 0 18.115 C 0 14.17 1.697 10.226 4.902 7.813 C 1.81 14.477 1.81 21.447 4.902 28.187 Z M 168.666 27.613 C 165.838 26.196 164.858 22.596 166.743 20.068 C 169.911 15.779 181.336 15.434 186.464 14.974 C 187.068 11.834 185.484 9.689 182.43 8.923 C 177.603 7.698 172.663 8.196 167.95 10.226 C 167.761 9.46 167.761 8.732 167.874 7.889 C 172.626 6.74 177.377 5.974 182.166 7.009 C 185.484 7.736 188.501 9.843 188.501 13.596 L 188.501 28.379 L 186.653 28.417 L 186.577 26.081 C 181.789 28.417 173.681 30.026 168.742 27.574 Z M 182.015 26.119 C 183.636 25.66 185.107 25.162 186.577 24.281 L 186.577 16.813 C 181.411 17.196 173.87 17.502 169.496 20.068 C 168.515 20.757 167.799 21.715 167.799 22.826 C 167.799 23.936 168.365 25.047 169.383 25.698 C 172.626 27.804 178.433 27.038 182.052 26.119 Z M 72.851 28.8 L 65.913 27.345 C 61.539 29.298 55.543 29.298 51.207 27.498 C 47.135 25.813 44.91 22.06 44.91 17.694 C 44.91 13.098 47.285 9.23 51.659 7.621 C 55.883 6.089 60.634 6.051 64.933 7.583 C 70.061 9.383 72.286 14.017 71.645 19.379 C 71.343 21.983 70.174 24.051 68.289 25.889 L 73.492 26.885 Z M 69.571 19.915 C 70.4 15.357 68.854 10.8 64.216 9.23 C 59.352 7.583 50.754 7.698 47.964 13.098 C 46.946 15.089 46.795 17.234 47.059 19.417 C 47.474 22.672 49.586 25.162 52.715 26.157 C 58.334 27.957 68.213 27.574 69.571 19.877 Z M 220.137 21.447 C 217.611 29.336 206.864 29.987 200.492 27.651 C 196.193 26.081 193.855 22.213 193.855 17.732 C 193.855 13.251 196.08 9.46 200.303 7.813 C 206.6 5.362 217.347 5.974 220.024 13.596 C 220.929 16.162 220.967 18.919 220.137 21.485 Z M 218.553 19.647 C 219.232 15.128 217.762 10.8 213.199 9.23 C 208.599 7.621 200.718 7.698 197.437 12.179 C 196.155 13.979 195.816 16.047 195.853 18.23 C 195.929 22.098 198.191 25.2 201.924 26.311 C 207.656 27.996 217.385 27.46 218.516 19.685 Z M 99.586 7.009 L 99.586 28.34 C 98.983 28.455 98.342 28.455 97.587 28.417 L 97.587 24.817 C 93.025 27.804 87.746 30.064 82.429 28.647 C 79.412 27.843 77.301 25.315 77.301 22.06 L 77.301 7.009 C 77.942 6.932 78.507 6.932 79.224 7.009 L 79.224 22.443 C 79.299 24.74 80.845 26.54 82.957 26.962 C 88.236 28.034 93.477 25.928 97.55 22.596 L 97.55 7.009 C 98.228 6.932 98.719 6.932 99.548 7.009 Z M 132.542 8.655 C 127.301 7.43 121.796 9.613 117.648 12.945 L 117.648 28.379 L 115.687 28.379 L 115.687 7.009 C 116.403 6.932 117.007 6.932 117.61 6.97 L 117.61 10.762 C 122.399 7.774 127.716 5.438 133.221 7.047 C 136.313 7.928 138.085 10.532 138.085 13.787 L 138.085 28.417 L 136.087 28.417 L 136.087 13.06 C 136.011 10.877 134.503 9.153 132.505 8.655 Z M 153.621 28.379 L 151.773 28.417 L 151.736 8.694 L 142.158 8.694 L 142.158 6.932 L 153.621 6.932 Z M 106.675 6.932 L 108.598 6.932 L 108.598 28.455 L 106.675 28.455 Z M 183.108 1.494 C 183.184 2.489 182.731 3.523 182.052 4.098 C 178.96 6.817 174.511 -0.115 173.794 4.711 L 172.324 4.711 C 172.362 3.523 172.776 2.604 173.455 2.03 C 174.398 1.226 175.567 1.264 176.623 1.723 L 179.564 3.064 C 179.903 3.217 180.657 3.217 180.997 2.987 C 181.336 2.796 181.562 2.145 181.713 1.609 C 181.826 1.264 182.731 1.34 183.108 1.494 Z M 155.657 9.46 C 155.657 8.064 156.771 6.932 158.146 6.932 C 159.52 6.932 160.635 8.064 160.635 9.46 C 160.635 10.856 159.52 11.987 158.146 11.987 C 156.771 11.987 155.657 10.856 155.657 9.46 Z"/><path class="dot" fill="var(--accent)" d="M 221.759 25.928 C 221.759 24.532 222.873 23.4 224.247 23.4 C 225.622 23.4 226.736 24.532 226.736 25.928 C 226.736 27.324 225.622 28.455 224.247 28.455 C 222.873 28.455 221.759 27.324 221.759 25.928 Z"/></svg>`;

  /* ---------- partes compartilhadas ---------- */
  const GO = '<svg class="go" viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 11.5l7-7M5.5 4.5h6v6"/></svg><i class="fx" aria-hidden="true"></i>';
  const HEADER = `
<header id="hdr">
  <div class="hl">
    <a href="${U.home}" class="logo" aria-label="Quintão — início">${LOGO}</a>
  </div>
  <nav aria-label="Principal">
    <a href="${U.cases}">${roll('PROJETOS')}<span class="cnt">[0${CASES.length}]</span></a><span class="sl">/</span>
    <a href="${U.services}">${roll('SERVIÇOS')}</a><span class="sl">/</span>
    <a href="${U.about}">${roll('SOBRE')}</a><span class="sl">/</span>
    <a href="${U.blog}">${roll('INSIGHTS')}</a><span class="sl">/</span>
    <a href="${U.contact}">${roll('CONTATO')}</a>
  </nav>
  <a class="btn btn-go hcta" href="${U.contact}">${roll('Iniciar um projeto')}${GO}</a>
  <button class="mbtn" id="mbtn" aria-label="Menu" aria-expanded="false"><span id="mlbl">MENU</span><i></i></button>
</header>
<div class="mmenu" id="mmenu">
  <a class="big-l" href="${U.home}"><span>Início</span></a>
  <a class="big-l" href="${U.cases}"><span>Projetos</span></a>
  <a class="big-l" href="${U.services}"><span>Serviços</span></a>
  <a class="big-l" href="${U.about}"><span>Sobre</span></a>
  <a class="big-l" href="${U.blog}"><span>Insights</span></a>
  <a class="big-l" href="${U.contact}"><span>Contato</span></a>
  <div class="mfoot"><a href="mailto:${SITE.email}">${SITE.email}</a><span>${SITE.city}</span></div>
</div>`;

  const mq = (words, cls = '') => `<div class="mq ${cls}"><div class="tr" data-words="${words}"></div></div>`;

  const FORM_FULL = () => `
<form class="js-form full" novalidate>
  <div class="f2">
    <div class="fld"><input type="text" name="name" placeholder="Nome*" autocomplete="name" required></div>
    <div class="fld"><input type="text" name="company" placeholder="Empresa*" autocomplete="organization" required></div>
    <div class="fld"><input type="email" name="email" placeholder="E-mail*" autocomplete="email" required></div>
    <div class="fld"><input type="tel" name="phone" placeholder="WhatsApp com DDD*" autocomplete="tel" required></div>
    <div class="fld sel"><select name="budget" required><option value="" selected disabled>Faixa de investimento*</option><option>Até R$ 3.500</option><option>R$ 3.500 a R$ 6.000</option><option>R$ 6.000 a R$ 12.000</option><option>Acima de R$ 12.000</option></select></div>
    <div class="fld sel"><select name="timeline" required><option value="" selected disabled>Prazo desejado*</option><option>Até 3 semanas</option><option>3 a 5 semanas</option><option>Mais de 5 semanas</option></select></div>
  </div>
  <div class="fld"><textarea name="message" placeholder="Conte em poucas linhas o que você precisa e qual o principal desafio da marca hoje" rows="3"></textarea></div>
  <input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true" style="display:none">
  <p class="ferr t12" role="alert"></p>
  <button class="btn" type="submit">${roll('Enviar mensagem')}</button>
</form>`;

  /* letreiro + rodapé (vai junto com o CTA; na página de contato vai sozinho, sem um segundo formulário) */
  const FOOT = `
  <div class="fmq">
    ${mq('Estratégia|Identidade Visual|Web Design')}
    ${mq('Design Gráfico|Branding|UX/UI', 'rev')}
    <div class="badge">
      <svg viewBox="0 0 170 170"><defs><path id="circ" d="M85,85 m-64,0 a64,64 0 1,1 128,0 a64,64 0 1,1 -128,0"/></defs>
      <text font-family="Geist, sans-serif" font-size="15" font-weight="600" fill="var(--accent)"><textPath href="#circ" textLength="402" lengthAdjust="spacing">ESTRATÉGIA • IDENTIDADE • DESIGN • QUINTÃO •&#160;</textPath></text></svg>
      <svg class="ico" viewBox="0 0 35.521 36.038" aria-hidden="true"><path fill="var(--accent)" d="M 27.791 4.94 C 21.154 1.838 14.216 1.877 7.73 4.94 C 10.106 1.685 13.952 0 17.76 0 C 21.531 0 25.453 1.723 27.791 4.94 Z M 27.828 31.06 C 25.49 34.277 21.606 36.038 17.76 36.038 C 13.914 36.038 10.03 34.277 7.655 31.021 C 14.178 34.2 21.229 34.2 27.828 31.021 Z M 30.619 28.264 C 33.673 21.715 33.748 14.553 30.619 7.851 C 33.748 10.149 35.483 14.055 35.521 17.885 C 35.558 21.868 33.899 25.736 30.619 28.302 Z M 4.902 28.226 C 1.735 25.851 0 21.945 0 18.115 C 0 14.17 1.697 10.226 4.902 7.813 C 1.81 14.477 1.81 21.447 4.902 28.187 Z"/></svg>
    </div>
  </div>
  <footer>
    <div>
      <a href="${U.home}" class="flogo" aria-label="Quintão — início">${LOGO}</a>
      <a class="fmail" href="mailto:${SITE.email}">${SITE.email}</a>
      <div class="t14 ftel">Rio de Janeiro, Brasil</div>
    </div>
    <div class="fcols">
      <div><h6>Navegação</h6><ul>
        <li><a href="${U.cases}">${roll('Projetos')}</a></li><li><a href="${U.services}">${roll('Serviços')}</a></li>
        <li><a href="${U.about}">${roll('Sobre')}</a></li><li><a href="${U.blog}">${roll('Insights')}</a></li><li><a href="${U.contact}">${roll('Contato')}</a></li></ul></div>
      <div><h6>Legal</h6><ul>
        <li><a href="${U.privacy}">${roll('Privacidade')}</a></li><li><a href="${U.terms}">${roll('Termos de uso')}</a></li></ul></div>
      <div><h6>Social</h6><ul>
        <li><a href="${SITE.instagram}" target="_blank" rel="noopener">${roll('Instagram')}</a></li>
        <li><a href="${SITE.linkedin}" target="_blank" rel="noopener">${roll('LinkedIn')}</a></li></ul></div>
    </div>
  </footer>
  <div class="fbot"><span class="lbl">© <span data-year>${new Date().getFullYear()}</span> Quintão Design. Todos os direitos reservados.</span><span class="lbl">Criado pela <b>Quintão</b></span></div>
`;
  const FOOTER = `<section class="cta cta-foot" id="cta">${FOOT}</section>`;

  const CTA = `
<section class="cta" id="cta">
  <div class="cgrid">
    <div class="cl">
      <p>Se a sua marca ainda parece menor do que o seu negócio, <b>vamos conversar sobre como mudar isso.</b></p>
      <div class="who"><i style="background-image:url(${A('images/jhonattas.webp')})"></i><div><div class="t14">/Jhonattas Quintão</div><div class="cap">Fundador e Diretor de Criação</div></div></div>
    </div>
    <div class="cr">
      <h2 class="sw">Vamos<br>conversar.</h2>
      <p class="t12 intro">Conte um pouco sobre o seu negócio. Numa conversa de 15 minutos, entendemos o momento da sua marca e explicamos <b>os próximos passos.</b></p>
      ${FORM_FULL()}
      <p class="t12 note">${NOTE}</p>
    </div>
  </div>
  ${FOOT}
</section>`;

  const LROW = (l, r, dot = true) => `<div class="lrow"><span class="lbl">${dot ? '<span class="dt"></span>' : ''}${l}</span><span class="c">+</span><span class="lbl">${r}</span></div>`;

  const FAQ_BLOCK = `
<section class="sec faq" id="faq-sec">
  ${LROW('(06) — FAQ', 'As respostas')}
  <h2 class="h74 ttl sw">Perguntas frequentes sobre trabalhar com a Quintão Design.</h2>
  <div class="fgrid">
    <div class="fside"><p class="t12">Não encontrou a sua dúvida? Conte um pouco do seu negócio e a gente responde.</p><a class="btn btn-go" href="${U.contact}">${roll('Iniciar um projeto')}${GO}</a></div>
    <div class="fl" id="faq"></div>
  </div>
</section>`;

  const caseCard = c => `
<article class="case" data-cat="${c.industry}" data-q="${(c.name + ' ' + c.positioning.statement + ' ' + c.industry + ' ' + c.cat + ' ' + c.slug).toLowerCase()}">
  <div class="bg px" data-speed="0.12"><img src="${A(c.cover)}" alt="" loading="lazy"></div>
  <a href="${U.case(c.slug)}" class="card">
    <div class="th${c.thumb ? ' motion' : ''}">${c.video || (c.thumb && isVid(c.thumb)) ? media(c.video || c.thumb, c.alt, '', c.cover) : `<img src="${A(c.thumb || c.cover)}" alt="${c.alt}" loading="lazy">`}
      <i class="corner tl"></i><i class="corner tr2"></i><i class="corner bl"></i><i class="corner br"></i>
      <span class="clogo">${c.name}</span></div>
    <div class="meta"><h3>${c.name} — ${c.positioning.statement}</h3><span class="t12">${c.year} . ${c.industry}</span></div>
  </a>
</article>`;

  const postCard = (p, cls = '') => `
<a href="${U.post(p.slug)}" class="post ${cls}"><img src="${A(p.image)}" alt="${p.alt}" loading="lazy"><span class="pl">+</span>
<span class="pcat lbl">${p.cat} · ${p.date}</span>
<h5>${p.title}</h5><p class="t12">${p.excerpt}</p></a>`;

  const testimonialCards = () => TESTIMONIALS.map(t => `
  <figure class="tcard rv">
    <div class="stars" aria-label="5 de 5 estrelas">★★★★★</div>
    <blockquote>${t[0]}</blockquote>
    <figcaption><i style="background-image:url(${A(t[3])})"></i><div><div class="nm">${t[1]}</div><div class="t12 mute">${t[2]}</div></div></figcaption>
  </figure>`).join('');

  /* ---------- página de projeto ---------- */
  const caseMain = slug => {
    const i = CASES.findIndex(c => c.slug === slug), c = CASES[i], next = CASES[(i + 1) % CASES.length];
    const block = {
      S01: ['Contexto', `<h3>${c.context}</h3>`],
      S02: ['O problema\nreal', `<h3>${c.problem.asked}</h3><p class="t12"><b>O que precisava ser resolvido —</b> ${c.problem.real}</p>`],
      S03: ['Diagnóstico', `<h3 class="qt">“${c.diagnosis.insight}”</h3><ul class="finds">${c.diagnosis.findings.map(f => `<li class="t12">${f}</li>`).join('')}</ul>`],
      S04: ['Posiciona-\nmento', `<h3>${c.positioning.statement}</h3><p class="t12">${c.positioning.description}</p><div class="tags-c">${c.positioning.tone.map(t => `<span class="t12">${t}</span>`).join('')}</div>`],
      S05: ['Da estratégia\nà identidade', `<div class="idt">${c.identity.map(([t, x]) => `<div><h4>${t}</h4><p class="t12">${x}</p></div>`).join('')}</div>`],
      S06: ['Aplicações', `<div class="tags-c out">${c.touchpoints.map(t => `<span class="t12">${t}</span>`).join('')}</div>`],
      S07: ['Resultado', `<h3>${c.outcome}</h3>`],
    };
    let html = '', group = [];
    const flush = () => { if (group.length) { html += `<div class="cd-media${c.compact ? ' compact' : ''}">${group.map(p => `<figure class="cd-m rv">${media(p, `Aplicação da identidade visual ${c.name}`)}</figure>`).join('')}</div>`; group = []; } };
    c.layout.forEach(b => {
      if (/^S0\d$/.test(b)) { flush(); const [t, body] = block[b]; html += `<section class="cd-sec"><div class="cd-h"><span class="lbl">(${b.slice(1)})</span><h2 class="sw">${br(t)}</h2></div><div class="cd-body rv">${body}</div></section>`; }
      else group.push(b);
    });
    flush();
    return `
  <div class="hero-wrap"><section class="cd-hero hero">
    <div class="hero-bg"><img src="${A(c.cover)}" alt=""></div>
    <div class="cd-in hero-in" id="heroIn">
      <h1 class="h124 hi">${c.positioning.statement.replace(/\.$/, '')}</h1>
      <div class="cd-bot hi">
        <div class="cd-left">
          <div class="cd-logo">${c.name}</div>
          <p class="t12">${c.summary}</p>
          <a class="btn" href="${U.contact}">${roll('Iniciar um projeto')}</a>
        </div>
        <div class="cd-info t12">
          <div class="r"><span class="k">Cliente</span><span>${c.name}</span></div>
          <div class="r"><span class="k">Setor</span><span>${c.industry}</span></div>
          <div class="r"><span class="k">Ano</span><span>${c.year}</span></div>
          <div class="r"><span class="k">Duração</span><span>${c.duration}</span></div>
        </div>
      </div>
    </div>
  </section></div>
  <section class="cd-cover"><div class="cd-m rv">${c.video ? media(c.video, c.alt, '', c.cover) : `<img src="${A(c.cover)}" alt="${c.alt}">`}</div></section>
  ${html}
  <div class="cd-end"></div>
  ${mq('Próximo projeto|Veja também|Próximo case', 'dark')}
  <section class="cases">${caseCard(next)}</section>`;
  };

  /* ---------- artigo (insight) ---------- */
  /* textos dos artigos: links internos escritos como href="/..." viram relativos à página;
     uma seção pode ser um texto, ou uma lista de parágrafos e blocos HTML (<ul>...) */
  const links = s => s.replace(/href="\//g, `href="${ROOT}`);
  const body = t => (Array.isArray(t) ? t : [t]).map(x => x.startsWith('<') ? links(x) : `<p class="t12">${links(x)}</p>`).join('');
  const postMain = slug => {
    const p = POSTS.find(x => x.slug === slug);
    const rel = POSTS.filter(x => x.slug !== slug).slice(0, 2);
    return `
  <section class="sec post-wrap">
    <div class="post-img"><img src="${A(p.image)}" alt="${p.alt}"></div>
    <article class="article">
      <p class="meta hi">${p.cat} · ${p.read}</p>
      <h1 class="hi">${p.title}</h1>
      <p class="meta hi">${p.excerpt}</p>
      <p class="meta date hi">${p.date} · por Jhonattas Quintão</p>
      <div class="ptags hi">${p.tags.map(t => `<span class="t12">${t}</span>`).join('')}</div>
      <p class="lead rv">${p.intro}</p>
      ${p.sections.map(([h, t]) => `<div class="rv"><h2 class="h4">${h}</h2>${body(t)}</div>`).join('')}
      ${p.faq ? `<div class="rv pfaq"><h2 class="h4">Perguntas frequentes</h2>${p.faq.map(([q, a]) => `<h3>${q}</h3><p class="t12">${links(a)}</p>`).join('')}</div>` : ''}
      ${p.closing ? `<p class="closing rv">${links(p.closing)}</p>` : ''}
      <a class="btn rv" href="${U.contact}">${roll('Vamos conversar')}</a>
    </article>
  </section>
  <section class="sec">
    ${LROW('Mais insights', 'Relacionados', false)}
    <h2 class="h74 ttl sw">Mais ideias para marcas que querem ser lembradas</h2>
    <div class="related rv">${rel.map(x => postCard(x)).join('')}</div>
  </section>`;
  };

  /* listas que aparecem nas páginas fixas (id do elemento → HTML) */
  const lists = page => ({
    home: { caseList: CASES.map(caseCard).join(''), homeBlog: POSTS.filter(p => p.home).concat(POSTS.filter(p => !p.home)).slice(0, 3).map((p, i) => postCard(p, i === 0 ? 'wide' : '')).join(''), testis: testimonialCards() },
    cases: { caseList: CASES.map(caseCard).join('') },
    blog: { blogGrid: POSTS.map(p => postCard(p)).join('') },
    about: { aboutCases: CASES.slice(0, 2).map(caseCard).join('') },
    contact: { ctForm: FORM_FULL() },
  }[page] || {});

  return { GO, A, U, WA, WA_SHOW, waLink, WA_ICON, NOTE, roll, br, media, LOGO, HEADER, FORM_FULL, CTA, FOOTER, LROW, FAQ_BLOCK, mq, caseCard, postCard, testimonialCards, caseMain, postMain, lists };
};
})(typeof window !== 'undefined' ? window : globalThis);
