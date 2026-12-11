/* =========================================================
   Quintão Design — partes compartilhadas + renderização das páginas
   <body data-page="home|cases|case|blog|post|about|contact|thanks|404|legal"
         data-root="" ou "../"  data-slug="...">
   ========================================================= */
(() => {
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const B = document.body;
/* modo leve: celular, tela de toque, economia de dados ou movimento reduzido → sem vídeo no hero, sem abertura animada e sem cursor */
const LITE = matchMedia('(max-width:760px), (hover:none), (prefers-reduced-motion:reduce)').matches || !!(navigator.connection && navigator.connection.saveData);
const PAGE = B.dataset.page;
const ROOT = B.dataset.root || '';
const SLUG = B.dataset.slug;
const QR = QRender(ROOT); // modelos de HTML em assets/render.js (o build usa os mesmos)
const { A, U, WA, WA_SHOW, waLink, WA_ICON, NOTE, roll, LOGO } = QR;
window.QLOGO = LOGO;

/* ---------------------------------------------------------
   Partes compartilhadas: no site publicado o build já entrega tudo
   preenchido; abrindo os arquivos direto, o navegador injeta aqui.
   --------------------------------------------------------- */
$$('[data-inc]').forEach(el => {
  const k = el.dataset.inc;
  el.outerHTML = { header: QR.HEADER, cta: QR.CTA, footer: QR.FOOTER, faq: QR.FAQ_BLOCK }[k] || '';
});
$$('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });

/* ---------------------------------------------------------
   Renderização por página (só preenche o que ainda estiver vazio)
   --------------------------------------------------------- */
const fill = (el, html) => { if (el && !el.children.length) el.innerHTML = html; };
Object.entries(QR.lists(PAGE)).forEach(([id, html]) => fill($('#' + id), html));
const R = {};

R.cases = () => {
  const list = $('#caseList');
  let cat = 'Todos', q = '';
  const apply = () => {
    let n = 0;
    $$('.case', list).forEach(el => {
      const ok = (cat === 'Todos' || el.dataset.cat === cat) && (!q || el.dataset.q.includes(q));
      el.classList.toggle('hidden', !ok);
      if (ok) { n++; el.classList.remove('enter'); void el.offsetWidth; el.classList.add('enter'); }
    });
    $('#empty').classList.toggle('show', !n);
    onScroll();
  };
  $$('.chip').forEach(ch => ch.addEventListener('click', () => {
    $$('.chip').forEach(c => c.classList.remove('on')); ch.classList.add('on'); cat = ch.dataset.cat; apply();
  }));
  $('#search').addEventListener('input', e => { q = e.target.value.trim().toLowerCase(); apply(); });
};

R.case = () => fill($('#main'), QR.caseMain(SLUG));
R.post = () => fill($('#main'), QR.postMain(SLUG));

R.about = () => {
  // missão / valores / visão: cartões com troca por setas (como no v0)
  const box = $('#mv'); if (!box) return;
  const cards = $$('.mv-card', box), txts = $$('.mv-txt .t', box), dots = $$('.mv-nav .d', box); let k = 0;
  const show = n => { k = (n + cards.length) % cards.length; cards.forEach((c, i) => c.classList.toggle('on', i === k)); txts.forEach((t, i) => t.classList.toggle('on', i === k)); dots.forEach((d, i) => d.classList.toggle('on', i === k)); };
  $('.mv-prev', box).addEventListener('click', () => show(k - 1));
  $('.mv-next', box).addEventListener('click', () => show(k + 1));
  dots.forEach((d, i) => d.addEventListener('click', () => show(i)));
};

R.contact = () => {
  const box = $('#ctImg');
  box.innerHTML = ['images/caires/14.webp', 'images/kingdom-poke/12.webp', 'images/borogodo/20.webp', 'images/garden-idiomas/05.webp'].map((s, i) => `<img class="${i ? '' : 'on'}" src="${A(s)}" alt="">`).join('');
  const imgs = $$('img', box); let k = 0;
  setInterval(() => { imgs[k].classList.remove('on'); k = (k + 1) % imgs.length; imgs[k].classList.add('on'); }, 3500);
};

(R[PAGE] || (() => {}))();
$$('.js-note').forEach(el => { el.innerHTML = NOTE; });
/* botões de WhatsApp: flutuante (sempre visível) e os marcados com .js-wa nas páginas */
$$('.js-wa').forEach(a => { if (!WA_SHOW) return a.remove(); a.href = waLink(); a.target = '_blank'; a.rel = 'noopener'; a.insertAdjacentHTML('afterbegin', WA_ICON); });
let waFab = null;
if (WA_SHOW) { const fab = waFab = document.createElement('a'); fab.className = 'wa-fab'; fab.href = waLink(); fab.target = '_blank'; fab.rel = 'noopener'; fab.setAttribute('aria-label', 'Conversar no WhatsApp'); fab.innerHTML = WA_ICON; B.appendChild(fab); }
// o botão flutuante some quando o rodapé ou o formulário estão na tela, para não cobrir nada
if (waFab && 'IntersectionObserver' in window) {
  const near = new Set();
  const ioW = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? near.add(e.target) : near.delete(e.target)); waFab.classList.toggle('away', near.size > 0); });
  $$('footer, .js-form').forEach(el => ioW.observe(el));
}

/* imagens com data-src="images/..." nas páginas estáticas */
$$('[data-src]').forEach(el => { el.src = A(el.dataset.src); });
$$('[data-bg]').forEach(el => { el.style.backgroundImage = `url(${A(el.dataset.bg)})`; });

/* ---------------------------------------------------------
   Letreiros
   --------------------------------------------------------- */
$$('.mq .tr').forEach(t => {
  const ws = t.dataset.words.split('|'); let one = '';
  for (let i = 0; i < 3; i++) ws.forEach(w => one += `<span class="it">${w}</span><span class="pl">+</span>`);
  t.innerHTML = one + one;
});

/* ---------------------------------------------------------
   FAQ (respostas digitadas)
   --------------------------------------------------------- */
const faqEl = $('#faq');
if (faqEl) {
  faqEl.innerHTML = FAQ.map((f, i) => `
  <div class="qa"><button aria-expanded="false"><span class="q"><span class="lbl">${String(i + 1).padStart(2, '0')}</span>${f[0]}</span><span class="ic"></span></button>
  <div class="ans"><p>${f[1]}</p></div></div>`).join('');
  // altura anima até o valor medido e depois fica "auto" (não corta no resize nem quando a fonte carrega)
  const settle = a => { const done = e => { if (e.propertyName !== 'height') return; a.removeEventListener('transitionend', done); if (a.parentElement.classList.contains('open')) a.style.height = 'auto'; }; a.addEventListener('transitionend', done); };
  const open = qa => { const a = $('.ans', qa); qa.classList.add('open'); $('button', qa).setAttribute('aria-expanded', 'true'); a.style.height = a.scrollHeight + 'px'; settle(a); };
  const close = qa => { const a = $('.ans', qa); if (!qa.classList.contains('open')) return; a.style.height = a.scrollHeight + 'px'; void a.offsetHeight; qa.classList.remove('open'); $('button', qa).setAttribute('aria-expanded', 'false'); a.style.height = '0px'; };
  $$('.qa', faqEl).forEach(qa => $('button', qa).addEventListener('click', () => {
    const was = qa.classList.contains('open'); $$('.qa', faqEl).forEach(close); if (!was) open(qa);
  }));
  const f = $('.qa', faqEl); f.classList.add('open'); $('button', f).setAttribute('aria-expanded', 'true'); $('.ans', f).style.height = 'auto';
}

/* ---------------------------------------------------------
   Formulários → validação + envio
   1) SITE.formKey (Web3Forms) preenchido: o pedido chega no seu e-mail e abre a página de obrigado
   2) sem chave, mas com WhatsApp: abre a conversa já com os dados
   3) sem nada: abre o programa de e-mail do visitante com a mensagem pronta (nenhum contato se perde)
   --------------------------------------------------------- */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
$$('.js-form').forEach(f => f.addEventListener('submit', e => {
  e.preventDefault();
  const v = n => (f.elements[n] ? f.elements[n].value.trim() : null);
  const bad = [];
  if ((v('name') || '').length < 2) bad.push(['name', 'Informe seu nome.']);
  if (v('company') !== null && !v('company')) bad.push(['company', 'Informe o nome da empresa.']);
  if (!EMAIL_RE.test(v('email') || '')) bad.push(['email', 'Informe um e-mail válido.']);
  const ph = v('phone'); if (ph !== null && (f.elements.phone.required || ph) && ph.replace(/\D/g, '').length < 10) bad.push(['phone', 'Informe um WhatsApp com DDD.']);
  if (v('budget') !== null && !v('budget')) bad.push(['budget', 'Selecione uma faixa.']);
  if (v('timeline') !== null && !v('timeline')) bad.push(['timeline', 'Selecione um prazo.']);
  $$('.fld', f).forEach(x => x.classList.remove('bad'));
  bad.forEach(([n]) => f.elements[n].closest('.fld').classList.add('bad'));
  $('.ferr', f).textContent = bad.length ? bad.map(b => b[1]).join(' ') : '';
  if (bad.length) { f.elements[bad[0][0]].focus(); return; }
  if (f.elements.botcheck && f.elements.botcheck.checked) return; // robô
  const btn = $('.btn', f), label = btn.innerHTML;
  const lines = [`Nome: ${v('name')}`, v('company') && `Empresa: ${v('company')}`, `E-mail: ${v('email')}`, v('phone') && `WhatsApp: ${v('phone')}`, v('budget') && `Investimento: ${v('budget')}`, v('timeline') && `Prazo: ${v('timeline')}`, v('message') && `Sobre o projeto: ${v('message')}`].filter(Boolean);
  if (SITE.formKey) {
    btn.innerHTML = roll('Enviando…'); btn.disabled = true;
    fetch('https://api.web3forms.com/submit', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: SITE.formKey, subject: `Novo contato pelo site — ${v('name')}${v('company') ? ' (' + v('company') + ')' : ''}`,
        from_name: 'Site Quintão Design', replyto: v('email'),
        nome: v('name'), empresa: v('company'), email: v('email'), whatsapp: v('phone'), investimento: v('budget'), prazo: v('timeline'), mensagem: v('message'), pagina: location.pathname,
      }),
    }).then(r => r.json()).then(d => { if (!d.success) throw d; go(U.thanks); })
      .catch(() => { btn.innerHTML = label; btn.disabled = false; $('.ferr', f).innerHTML = `Não foi possível enviar agora. Tente de novo ou escreva para <a href="mailto:${SITE.email}">${SITE.email}</a>.`; });
    return;
  }
  if (WA) { // abre o WhatsApp com os dados do formulário, para o atendimento seguir de lá
    const msg = ['Olá! Vim pelo site da Quintão Design.', ...lines.filter(l => !/^(E-mail|WhatsApp):/.test(l))].join('\n');
    f.outerHTML = `<div class="wa-done"><p class="t14">Pronto! Toque no botão para enviar seus dados pelo WhatsApp e começar o atendimento.</p><a class="btn wa-btn" href="${waLink(msg)}" target="_blank" rel="noopener">${WA_ICON}${roll('Enviar no WhatsApp')}</a></div>`;
    return;
  }
  location.href = `mailto:${SITE.email}?subject=${encodeURIComponent('Contato pelo site — ' + v('name'))}&body=${encodeURIComponent(lines.join('\n'))}`;
}));
$$('.fld select').forEach(s => s.addEventListener('change', () => s.classList.add('chosen')));

/* ---------------------------------------------------------
   Títulos com palavras que surgem
   --------------------------------------------------------- */
$$('.sw').forEach(el => {
  el.innerHTML = el.innerHTML.split(/(<br>|\n)/).map(part => (part === '<br>' || part === '\n') ? '<br>' :
    part.split(/(\s+)/).map((w, i) => w.trim() ? `<span class="w" style="transition-delay:${(i / 2) * 0.06}s">${w}</span>` : w).join('')).join('');
});

/* ---------------------------------------------------------
   Relógio / cursor / menu mobile
   --------------------------------------------------------- */
const clk = $('#clock');
if (clk) { const tick = () => clk.textContent = new Date().toLocaleTimeString('pt-BR', { timeZone: SITE.tz, hour12: false }); tick(); setInterval(tick, 1000); }

const cur = document.createElement('div'); cur.className = 'cursor'; B.appendChild(cur);
let mx = -100, my = -100, cx = -100, cy = -100;
addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
addEventListener('mousedown', () => cur.classList.add('down'));
addEventListener('mouseup', () => cur.classList.remove('down'));
document.addEventListener('mouseover', e => {
  cur.classList.toggle('hov', !!e.target.closest('a,button,.chip,label.search,select'));
  cur.classList.toggle('view', !!e.target.closest('.case .card,.post'));
});
document.addEventListener('mouseleave', () => { mx = my = -100; });
// cursor segue o mouse quase colado (antes .22 dava sensação de atraso); ajuste independente da taxa de quadros
let lastT = performance.now();
if (!LITE) (function loop(t = performance.now()) { const k = 1 - Math.pow(1 - .6, Math.min(4, (t - lastT) / 16.7)); lastT = t; cx += (mx - cx) * k; cy += (my - cy) * k; cur.style.transform = `translate3d(${cx - 8}px,${cy - 8}px,0)`; requestAnimationFrame(loop); })();
cur.innerHTML = '<span>Ver</span>';

const mbtn = $('#mbtn');
if (mbtn) {
  const toggle = (on = !B.classList.contains('menu-open')) => { B.classList.toggle('menu-open', on); mbtn.setAttribute('aria-expanded', on); $('#mlbl').textContent = on ? 'FECHAR' : 'MENU'; };
  mbtn.addEventListener('click', () => toggle());
  $$('#mmenu a').forEach(a => a.addEventListener('click', () => toggle(false)));
  addEventListener('keydown', e => e.key === 'Escape' && toggle(false));
}

/* ---------------------------------------------------------
   Embaralhar + contador + observador de revelação
   --------------------------------------------------------- */
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZÃÇÕ0123456789/#*+';
function scramble(el, total = 28, step = 35) {
  const to = el.dataset.text; let f = 0; clearInterval(el._s);
  el._s = setInterval(() => {
    f++; el.textContent = [...to].map((c, i) => c === ' ' ? ' ' : (f / total > i / to.length ? c : GLYPHS[Math.random() * GLYPHS.length | 0])).join('');
    if (f >= total) { el.textContent = to; clearInterval(el._s); }
  }, step);
}
function countUp(el) {
  const to = parseFloat(el.dataset.to), dec = +el.dataset.dec || 0, t0 = performance.now(), d = 1600;
  (function step(t) { const p = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - p, 3); el.textContent = (to * e).toFixed(dec); if (p < 1) requestAnimationFrame(step); })(t0);
}
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const t = e.target; t.classList.add('in');
  $$('.count', t).forEach(countUp);
  io.unobserve(t);
}), { threshold: .15 });
$$('.rv,.sw').forEach(el => io.observe(el));
const ioS = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.closest('#reel') || scramble(e.target))), { threshold: .5 });
$$('.scr').forEach(el => ioS.observe(el));
// vídeos só tocam quando estão na tela
const ioV = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) { const p = v.play(); p && p.catch(() => {}); } else v.pause(); }), { threshold: .05 });
$$('video').forEach(v => ioV.observe(v));

/* ---------------------------------------------------------
   Só na home
   --------------------------------------------------------- */
let big, bigChars = [], reel, reelPh, reelImgs = [], reelRow, reelIdx = -1;
const REEL_WORDS = [['Marcas', 'Estratégicas'], ['Identidade', 'Própria'], ['Mensagem', 'Clara'], ['Sistema', 'Consistente'], ['Marcas', 'Lembradas']];
if (PAGE === 'home') {
  $('#avs') && ($('#avs').innerHTML = TESTIMONIALS.map(t => `<i style="background-image:url(${A(t[3])})"></i>`).join(''));
  big = $('#big');
  big.innerHTML = big.textContent.split(/(\s+)/).map(w => w.trim() ? `<span style="display:inline-block">${[...w].map(c => `<span class="ch">${c}</span>`).join('')}</span>` : ' ').join('');
  bigChars = $$('.ch', big);
  reel = $('#reel'); reelPh = $('#reelPh'); reelRow = $('#reelRow');
  // composições gráficas (mesma linguagem dos cards de Missão, Valores e Visão) que trocam com o scroll
  const AC = 'var(--accent)', CR = '#f2e9dc', DK = '#1d1d1d';
  const lab = (t, c) => `<text x="18" y="28" fill="${c}" font-family="Geist, sans-serif" font-size="11" font-weight="500">${t}</text>`;
  const anim = (a, v, d) => `<animate attributeName="${a}" values="${v}" dur="${d}s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".6 0 .2 1;.6 0 .2 1"/>`;
  const ART = [
    `<rect width="247" height="358" fill="${AC}"/>${lab('01 — Estratégia', '#fff')}
     ${[120, 150, 180, 210].map(y => `<ellipse cx="124" cy="${y}" rx="92" ry="22" fill="none" stroke="#111" stroke-width="2.5"/>`).join('')}
     <circle cx="124" cy="120" r="17" fill="#fff">${anim('cy', '120;210;120', 4)}</circle>`,
    `<rect width="247" height="358" fill="${CR}"/>${lab('02 — Identidade', '#111')}
     ${[0, 1, 2, 3, 4, 5].map(n => `<circle cx="${64 + n * 24}" cy="180" r="34" fill="none" stroke="#111" stroke-width="2.5"/>`).join('')}
     <circle cx="64" cy="180" r="17" fill="${AC}">${anim('cx', '64;184;64', 4)}</circle>`,
    `<rect width="247" height="358" fill="${DK}"/>${lab('03 — Clareza', '#fff')}
     <circle cx="124" cy="178" r="96" fill="none" stroke="rgba(255,255,255,.2)"/>
     <circle cx="124" cy="178" r="66" fill="none" stroke="${AC}"/>
     <circle cx="124" cy="178" r="36" fill="none" stroke="rgba(255,255,255,.2)"/>
     <circle cx="124" cy="178" r="17" fill="${AC}"/>
     <g><circle cx="124" cy="112" r="5" fill="#fff"/><animateTransform attributeName="transform" type="rotate" from="0 124 178" to="360 124 178" dur="6s" repeatCount="indefinite"/></g>`,
    `<rect width="247" height="358" fill="#242424"/>${lab('04 — Sistema', '#fff')}
     ${[0, 1, 2].map(c => [0, 1, 2, 3].map(r => `<circle cx="${74 + c * 50}" cy="${104 + r * 50}" r="${c === 1 && r === 2 ? 17 : 5}" fill="${c === 1 && r === 2 ? AC : 'rgba(255,255,255,.35)'}">${c === 1 && r === 2 ? anim('r', '17;23;17', 2.4) : ''}</circle>`).join('')).join('')}
     <path d="M74 104 H174 V254 H74 Z" fill="none" stroke="rgba(255,255,255,.12)"/>`,
    `<rect width="247" height="358" fill="${CR}"/>${lab('05 — Presença', '#111')}
     <path d="M34 270 A90 90 0 0 1 214 270" fill="none" stroke="#111" stroke-width="2.5"/>
     <path d="M64 270 A60 60 0 0 1 184 270" fill="none" stroke="#111" stroke-width="2.5"/>
     <line x1="20" y1="270" x2="227" y2="270" stroke="#111" stroke-width="2.5"/>
     <circle cx="124" cy="270" r="22" fill="${AC}">${anim('cy', '270;150;270', 5)}</circle>`
  ];
  reelPh.innerHTML = ART.map((s, i) => `<svg class="${i ? '' : 'on'}" viewBox="0 0 247 358" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${s}</svg>`).join('');
  reelImgs = $$('svg', reelPh);
  // elementos gráficos animados no lugar das fotos (mesma linguagem dos cards de Missão/Valores/Visão)
  const SA = 'var(--accent)', CRM = '#f2e9dc', INK = '#111';
  const sp = (a, v, d) => `<animate attributeName="${a}" values="${v}" dur="${d}s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".6 0 .2 1;.6 0 .2 1"/>`;
  const SVC_ART = [
    [CRM, `<circle cx="95" cy="80" r="34" fill="none" stroke="${INK}" stroke-width="2.5"/>
      <rect x="128" y="46" width="68" height="68" fill="none" stroke="${INK}" stroke-width="2.5"/>
      <path d="M200 114 L234 46 L268 114 Z" fill="none" stroke="${INK}" stroke-width="2.5" transform="translate(-30 0)"/>
      <circle cx="95" cy="80" r="14" fill="${SA}">${sp('cx', '95;162;208;162;95', 6).replace('keyTimes="0;.5;1"', 'keyTimes="0;.25;.5;.75;1"').replace('keySplines=".6 0 .2 1;.6 0 .2 1"', 'keySplines=".6 0 .2 1;.6 0 .2 1;.6 0 .2 1;.6 0 .2 1"')}</circle>`],
    [INK, `<line x1="145" y1="14" x2="145" y2="146" stroke="rgba(255,255,255,.15)"/><line x1="60" y1="80" x2="230" y2="80" stroke="rgba(255,255,255,.15)"/>
      <circle cx="145" cy="80" r="62" fill="none" stroke="rgba(255,255,255,.22)"/>
      <circle cx="145" cy="80" r="42" fill="none" stroke="${SA}"/>
      <circle cx="145" cy="80" r="22" fill="none" stroke="rgba(255,255,255,.22)"/>
      <circle cx="145" cy="80" r="9" fill="${SA}">${sp('r', '9;13;9', 2.4)}</circle>
      <g><circle cx="145" cy="38" r="4" fill="#fff"/><animateTransform attributeName="transform" type="rotate" from="0 145 80" to="360 145 80" dur="7s" repeatCount="indefinite"/></g>`],
    [CRM, `<rect x="58" y="22" width="174" height="116" rx="8" fill="none" stroke="${INK}" stroke-width="2.5"/>
      <line x1="58" y1="44" x2="232" y2="44" stroke="${INK}" stroke-width="2.5"/>
      <circle cx="72" cy="33" r="3" fill="${INK}"/><circle cx="82" cy="33" r="3" fill="${INK}"/><circle cx="92" cy="33" r="3" fill="${INK}"/>
      <rect x="74" y="60" width="70" height="8" rx="4" fill="${INK}"/><rect x="74" y="76" width="96" height="5" rx="2.5" fill="rgba(0,0,0,.25)"/><rect x="74" y="87" width="80" height="5" rx="2.5" fill="rgba(0,0,0,.25)"/>
      <rect x="74" y="104" width="52" height="18" rx="9" fill="${SA}">${sp('width', '52;64;52', 2.4)}</rect>
      <circle cx="196" cy="90" r="22" fill="none" stroke="${INK}" stroke-width="2.5"/>
      <path d="M190 110 l6 -14 l6 14" fill="none" stroke="none"/>`],
    [INK, `<g fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1.5">
        <rect x="92" y="34" width="70" height="96" rx="4" transform="rotate(-12 127 82)"/>
        <rect x="112" y="30" width="70" height="96" rx="4" transform="rotate(-2 147 78)"/></g>
      <rect x="134" y="30" width="70" height="96" rx="4" fill="${CRM}" transform="rotate(8 169 78)"/>
      <circle cx="170" cy="70" r="16" fill="${SA}" transform="rotate(8 169 78)">${sp('cy', '64;88;64', 3.2)}</circle>`],
  ];
  // versão clean: cada serviço é um card que entra com o scroll e empilha sobre o anterior
  $('#srows').className = 'sstack'; $('#srows').removeAttribute('style');
  $('#srows').innerHTML = SERVICES.map((s, i) => `
  <div class="sitem" style="--i:${i}"><div class="srow rv"><div class="no">/0${i + 1}</div>
    <div><div class="kk"><span class="lbl">0${i + 1}</span><span class="t14">${s[0]}</span></div><h3>${s[1]}</h3>
    <div class="tags t12">${s[2].map(t => `<span>${t}</span>`).join('')}</div></div>
    <p class="t12">${s[3]}</p></div></div>`).join('');
  $$('.srow').forEach(el => io.observe(el));
  // o card de baixo encolhe e escurece um pouco quando o próximo passa por cima
  const SI = $$('.sitem');
  const stackFx = () => {
    SI.forEach((el, i) => {
      const nx = SI[i + 1]; if (!nx) return;
      const a = el.getBoundingClientRect(), b = nx.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, 1 - (b.top - a.top) / Math.max(1, a.height)));
      el.style.transform = p ? `scale(${1 - p * .05})` : '';
      el.style.filter = p ? `brightness(${1 - p * .35})` : '';
    });
  };
  addEventListener('scroll', () => requestAnimationFrame(stackFx), { passive: true }); addEventListener('resize', stackFx);
  let p = ''; for (let i = -10; i < 34; i++) { const x = i * 14; p += `<path d="M${x} 210 C ${x + 40} 140, ${x + 60} 60, ${x + 160} -10" />`; }
  const lines = `<svg class="lines" viewBox="0 0 310 205" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#fff" stroke-width=".6">${p}</svg>`;
  const ICONS = [ // diagnóstico (concha), estratégia (quadro tracejado), identidade (formas), entrega (globo)
    `<svg class="ic" viewBox="0 0 56 56" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M28 50c11 0 20-9 20-20 0-9-7-16-16-16-7 0-12 5-12 12 0 5 4 9 9 9 4 0 6-3 6-6"/><path d="M28 50C17 50 8 41 8 30"/></svg>`,
    `<svg class="ic" viewBox="0 0 56 56" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="5 5"><rect x="9" y="9" width="38" height="38" rx="3"/></svg>`,
    `<svg class="ic" viewBox="0 0 56 56" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"><circle cx="18" cy="18" r="9"/><rect x="31" y="31" width="16" height="16" rx="2"/><path d="M38 8l9 15H29z"/><path d="M9 47l9-16 9 16z"/></svg>`,
    `<svg class="ic" viewBox="0 0 56 56" fill="none" stroke="#fff" stroke-width="2"><circle cx="28" cy="28" r="20"/><ellipse cx="28" cy="28" rx="9" ry="20"/><path d="M8 28h40M12 18h32M12 38h32"/></svg>`,
  ];
  $('#pgrid').innerHTML = PROCESS.map((x, i) => `<div class="pc rv"><div class="art">${lines}${ICONS[i]}</div><div><div class="lbl">0${i + 1}</div><h4>${x[0]}</h4><p class="t12">${x[1]}</p></div></div>`).join('');
  $$('.pc').forEach(el => io.observe(el));
}
$$('.rv').forEach(el => io.observe(el)); // conteúdo gerado depois do primeiro observe

/* ---------------------------------------------------------
   Efeitos de rolagem
   --------------------------------------------------------- */
const hdr = $('#hdr'), heroIn = $('#heroIn');
const pxEls = $$('.px');
let lastY = scrollY;
function onScroll() {
  const y = scrollY, vh = innerHeight;
  if (hdr) {
    if (y > 120 && y > lastY + 2) hdr.classList.add('hide');
    else if (y < lastY - 2 || y < 120) hdr.classList.remove('hide');
    hdr.classList.toggle('solid', y > 80); // depois do topo o header ganha fundo escuro com desfoque para ficar legível
    // parou de rolar: o menu volta a aparecer para facilitar a navegação
    clearTimeout(hdr._idle); hdr._idle = setTimeout(() => hdr.classList.remove('hide'), 450);
  }
  lastY = y;
  // WhatsApp e "Iniciar um projeto" no header só aparecem depois do topo; somem quando o formulário do rodapé entra na tela
  const footCta = $('#cta'), footIn = footCta && footCta.getBoundingClientRect().top < vh * .85;
  const past = y > (heroIn ? vh * .75 : 320);
  if (waFab) waFab.classList.toggle('on', past);
  B.classList.toggle('show-cta', past && !footIn && !/contato/.test(location.pathname));
  if (heroIn && y < vh * 1.3) heroIn.style.transform = `translate3d(0,${-y * .22}px,0)`;
  if (big) {
    const r = big.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (vh * .8 - r.top) / (r.height + vh * .15)));
    const n = p * bigChars.length;
    bigChars.forEach((c, i) => c.style.color = `rgba(255,255,255,${.2 + .8 * (i < n ? Math.min(1, (n - i) / 6) : 0)})`);
  }
  pxEls.forEach(el => {
    const b = el.parentElement.getBoundingClientRect(); if (b.bottom < -200 || b.top > vh + 200) return;
    const c = (b.top + b.height / 2 - vh / 2);
    el.style.transform = `translate3d(0,${c * -(+el.dataset.speed)}px,0)` + (el.closest('.quote') ? ' scale(1.15)' : '');
  });
  if (reel) {
    const g = reel.getBoundingClientRect(), gp = Math.min(1, Math.max(0, -g.top / (g.height - vh)));
    const u = innerWidth <= 1100 ? innerWidth / 820 : Math.min(innerWidth / 1440, 1);
    reelPh.style.width = (innerWidth <= 1100 ? (.3 + .08 * gp) * Math.min(innerWidth, vh * .7) : (247 + 67 * gp) * u) + 'px';
    const idx = Math.min(reelImgs.length - 1, Math.floor(gp * reelImgs.length));
    reelImgs.forEach((im, i) => im.classList.toggle('on', i === idx));
    if (idx !== reelIdx) { // o título muda junto com o quadro e termina em "Marcas Lembradas"
      reelIdx = idx; const [wa, wb] = REEL_WORDS[idx] || REEL_WORDS[REEL_WORDS.length - 1];
      [[$('#reel h2.a'), wa], [$('#reel h2.b'), wb]].forEach(([el, w]) => { if (el.dataset.text !== w) { el.dataset.text = w; clearInterval(el._s); el.textContent = w; el.animate([{ opacity: 0, transform: 'translateY(30%)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.2,.8,.2,1)' }); } });
    }
    const enter = Math.min(1, Math.max(0, (vh - g.top) / vh));
    reelRow.style.transform = `translate3d(0,${(1 - enter) * 100}px,0)`;
  }
}
addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll);

/* ---------------------------------------------------------
   Transição entre páginas (véu)
   --------------------------------------------------------- */
const veil = document.createElement('div'); veil.className = 'veil'; B.appendChild(veil);
// como no Megus: troca direta, sem tela escura (View Transitions segura a página antiga até a nova pintar)
function go(href) { location.href = href; }
document.addEventListener('click', e => {
  const a = e.target.closest('a'); if (!a) return;
  const h = a.getAttribute('href');
  if (!h || h.startsWith('#') || h.startsWith('mailto:') || a.target === '_blank' || /^https?:/.test(h) || e.metaKey || e.ctrlKey) return;
  const url = new URL(h, location.href), norm = p => p.replace(/\/index\.html$/, '/');
  e.preventDefault();
  if (url.hash && norm(url.pathname) === norm(location.pathname)) { // âncora na mesma página → rolagem suave
    const t = document.getElementById(url.hash.slice(1)); if (t) { jumpTo(t); history.replaceState(null, '', url.hash); }
    return;
  }
  go(h);
});
addEventListener('pageshow', e => { if (e.persisted) B.classList.remove('leaving'); });

/* ---------------------------------------------------------
   Início: preloader na home, revelação simples nas outras
   --------------------------------------------------------- */
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
// entrada da página nova: os blocos visíveis sobem 60px enquanto aparecem, em cascata (como no Megus)
// como no Megus: o menu leva direto à seção (sem rolar pelo caminho) e o conteúdo dela aparece subindo
function jumpTo(t) {
  B.classList.remove('menu-open');
  t.scrollIntoView({ behavior: 'instant' });
  const rvs = $$('.rv', t).concat(t.matches('.rv') ? [t] : []);
  rvs.forEach(e => { e.style.transition = 'none'; e.classList.remove('in'); });
  void t.offsetHeight;
  requestAnimationFrame(() => rvs.forEach((e, i) => { e.style.transition = ''; e.style.transitionDelay = (i * 0.08) + 's'; e.classList.add('in'); setTimeout(() => e.style.transitionDelay = '', 1500); }));
  rise(t);
}
function rise(root) {
  let i = 0;
  (root ? [root] : [...B.children]).filter(s => !/^(HEADER|SCRIPT)$/.test(s.tagName) && !s.matches('.loader,.veil,.loader-zoom')).forEach(sec => {
    (sec.children.length ? [...sec.children] : [sec]).forEach(el => {
      if (el.matches('.rv,.hi') || el.querySelector('.rv,.hi') || getComputedStyle(el).position === 'fixed') return;
      const r = el.getBoundingClientRect(); if (r.top > innerHeight || r.bottom < 0 || !r.height) return;
      el.animate([{ opacity: 0, transform: 'translateY(60px)' }, { opacity: 1, transform: 'none' }], { duration: 900, delay: i++ * 80, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' });
    });
  });
}
function ready() {
  B.classList.remove('loading'); B.classList.add('ready');
  if (location.hash) { const t = document.getElementById(location.hash.slice(1)); t && setTimeout(() => jumpTo(t), 50); }
}
const HERO_BG = 'images/caires.webp';
// no celular/tablet usa a versão leve do vídeo (0,8 MB); sem vídeo só com 'reduzir movimento' ou economia de dados
const HERO_VIDEO = innerWidth <= 1100 ? 'videos/showreel-v14-bento-mobile.mp4' : 'videos/showreel-v14-bento.mp4';
const NO_VIDEO = matchMedia('(prefers-reduced-motion:reduce)').matches || !!(navigator.connection && navigator.connection.saveData);
// abertura da home: só o logo se montando
function intro() { introLogo(); }
// versão clean: tela preta só com o logo se montando no centro; depois ele sobe até o header e corre para a esquerda abrindo o site
function introLogo() {
  const ICON = `<svg class="ic" viewBox="0 0 35.521 36.038"><path class="a a1" fill="currentColor" d="M 27.791 4.94 C 21.154 1.838 14.216 1.877 7.73 4.94 C 10.106 1.685 13.952 0 17.76 0 C 21.531 0 25.453 1.723 27.791 4.94 Z"/><path class="a a2" fill="currentColor" d="M 27.828 31.06 C 25.49 34.277 21.606 36.038 17.76 36.038 C 13.914 36.038 10.03 34.277 7.655 31.021 C 14.178 34.2 21.229 34.2 27.828 31.021 Z"/><path class="a a3" fill="currentColor" d="M 30.619 28.264 C 33.673 21.715 33.748 14.553 30.619 7.851 C 33.748 10.149 35.483 14.055 35.521 17.885 C 35.558 21.868 33.899 25.736 30.619 28.302 Z"/><path class="a a4" fill="currentColor" d="M 4.902 28.226 C 1.735 25.851 0 21.945 0 18.115 C 0 14.17 1.697 10.226 4.902 7.813 C 1.81 14.477 1.81 21.447 4.902 28.187 Z"/></svg>`;
  const WORD = LOGO.replace('class="qlogo" viewBox="0 0 226.736 36.038"', 'class="wm" viewBox="42 0 184.736 36.038"');
  const z = document.createElement('div'); z.className = 'loader-zoom lz-logo big';
  Object.assign(z.style, { left: '0px', top: '0px', width: '100%', height: '100%' });
  z.innerHTML = `<div class="ilogo">${ICON}${WORD}</div>`;
  B.appendChild(z); $('#loader').remove();
  setTimeout(() => {
    const il = $('.ilogo', z), hl = $('header .logo .qlogo'), hd = $('header');
    il.classList.add('done');
    const f = il.getBoundingClientRect(), t = hl.getBoundingClientRect();
    const ty = new DOMMatrix(getComputedStyle(hd).transform).m42 || 0;
    const s = t.width / f.width;
    il.style.fontSize = getComputedStyle(il).fontSize; il.classList.add('fly'); B.appendChild(il);
    Object.assign(il.style, { left: f.left + 'px', top: f.top + 'px' });
    hl.style.opacity = 0;
    const y = t.top - ty - f.top, xc = (innerWidth - f.width * s) / 2 - f.left;
    requestAnimationFrame(() => requestAnimationFrame(() => { il.style.transform = `translate(${xc}px,${y}px) scale(${s})`; }));
    setTimeout(() => {
      ready(); il.classList.add('go'); z.classList.add('open');
      il.style.transform = `translate(${t.left - f.left}px,${y}px) scale(${s})`;
    }, 850);
    setTimeout(() => { hl.style.transition = 'none'; hl.style.opacity = ''; il.remove(); requestAnimationFrame(() => hl.style.transition = ''); }, 1850);
    setTimeout(() => z.remove(), 1900);
  }, 2100);
}
if (PAGE === 'home') {
  $('#heroBg').innerHTML = `<img src="${A(HERO_BG)}" alt="">` + (HERO_VIDEO && !NO_VIDEO ? `<video src="${A(HERO_VIDEO)}" autoplay muted loop playsinline preload="metadata" aria-hidden="true"></video>` : '');
  if (location.hash || LITE) { $('#loader').remove(); scrollTo(0, 0); onScroll(); requestAnimationFrame(ready); }
  else { scrollTo(0, 0); onScroll(); (document.fonts ? document.fonts.ready : Promise.resolve()).then(intro); }
} else {
  scrollTo(0, 0); onScroll(); rise(); requestAnimationFrame(() => requestAnimationFrame(ready));
}
})();