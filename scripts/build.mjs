/* =========================================================
   Quintão Design — build do site (roda na Vercel a cada push)
   Copia o site para dist/ e, em cada página:
   - já entrega o conteúdo pronto (projetos, insights, listas, menu e rodapé) para o Google ler
   - adiciona canonical, Open Graph / Twitter (miniatura dos links) e dados estruturados (JSON-LD)
   Gera também: dist/og/*.jpg (miniaturas 1200x630), sitemap.xml e robots.txt.
   Uso: npm run build  (endereço do site: variável SITE_URL, ou https://www.quintaodesign.com.br)
   ========================================================= */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const SRC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(SRC, 'dist');
const BASE = (process.env.SITE_URL || 'https://www.quintaodesign.com.br').replace(/\/+$/, '');
const TODAY = new Date().toISOString().slice(0, 10);
const SKIP = new Set(['dist', 'node_modules', 'scripts', '.git', '.github', '.vercel', '.claude', 'package.json', 'package-lock.json', 'vercel.json', 'README.md', '.gitignore']);

/* ---------- 1. copia o site ---------- */
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
for (const f of fs.readdirSync(SRC)) if (!SKIP.has(f)) fs.cpSync(path.join(SRC, f), path.join(OUT, f), { recursive: true });

/* ---------- 2. carrega os dados e os modelos (os mesmos que o navegador usa) ---------- */
const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
for (const f of ['data.js', 'render.js']) vm.runInContext(fs.readFileSync(path.join(SRC, 'assets', f), 'utf8'), ctx, { filename: f });
const { SITE, CASES, POSTS, FAQ, QRender } = ctx;

/* ---------- 3. miniaturas para links (WhatsApp, LinkedIn, Instagram, Google) ---------- */
const OG_DIR = path.join(OUT, 'og'); fs.mkdirSync(OG_DIR, { recursive: true });
const asset = p => path.join(SRC, 'assets', p);
const ogFrom = (src, name) => sharp(asset(src)).resize(1200, 630, { fit: 'cover', position: 'attention' }).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(OG_DIR, name + '.jpg'));
const LOGO_W = fs.readFileSync(path.join(SRC, 'assets', 'render.js'), 'utf8').match(/<svg class="qlogo"[\s\S]*?<\/svg>/)[0]
  .replace('class="qlogo" ', 'xmlns="http://www.w3.org/2000/svg" width="640" height="102" ')
  .replace('fill="currentColor"', 'fill="#ffffff"').replace('fill="var(--accent)"', 'fill="#e35336"').replace(/ role="img" aria-label="Quintão"/, '');
async function ogDefault() {
  const bg = await sharp(asset('images/caires.webp')).resize(1200, 630, { fit: 'cover' }).blur(8).modulate({ brightness: 0.22 }).toBuffer();
  await sharp(bg).composite([{ input: Buffer.from(LOGO_W), gravity: 'center' }]).jpeg({ quality: 85, mozjpeg: true }).toFile(path.join(OG_DIR, 'default.jpg'));
}
await Promise.all([ogDefault(), sharp(path.join(SRC, 'restaurantes/images/kingdom-poke/06.webp')).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(OG_DIR, 'restaurantes.jpg')), ...CASES.map(c => ogFrom(c.cover, 'projeto-' + c.slug)), ...POSTS.map(p => ogFrom(p.image, 'insight-' + p.slug))]);

/* ---------- 4. ajuda ---------- */
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const MESES = { jan: 1, fev: 2, mar: 3, abr: 4, mai: 5, jun: 6, jul: 7, ago: 8, set: 9, out: 10, nov: 11, dez: 12 };
const isoDate = d => { const m = d.match(/(\d{1,2}) de (\w{3})\.? de (\d{4})/); return m ? `${m[3]}-${String(MESES[m[2]]).padStart(2, '0')}-${m[1].padStart(2, '0')}` : TODAY; };
const urlOf = rel => BASE + '/' + rel.replace(/\\/g, '/').replace(/(^|\/)index\.html$/, '').replace(/\.html$/, ''); // endereços sem .html
const ORG = {
  '@type': 'ProfessionalService', '@id': BASE + '/#org', name: SITE.name, url: BASE + '/', email: SITE.email,
  logo: BASE + '/assets/icon-600.png', image: BASE + '/og/default.jpg',
  description: 'Estúdio de branding: estratégia, identidade visual e presença digital para negócios que querem ser lembrados.',
  address: { '@type': 'PostalAddress', addressLocality: 'Rio de Janeiro', addressRegion: 'RJ', addressCountry: 'BR' },
  areaServed: 'BR', sameAs: [SITE.instagram, SITE.linkedin],
  founder: { '@type': 'Person', '@id': BASE + '/#jhonattas', name: 'Jhonattas Quintão', jobTitle: 'Fundador e Diretor de Criação', sameAs: [SITE.linkedin] },
  ...(SITE.whatsapp ? { telephone: '+' + SITE.whatsapp.replace(/\D/g, '') } : {}),
};
const crumbs = (...items) => ({ '@type': 'BreadcrumbList', itemListElement: items.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: url })) });

/* ---------- 5. processa cada página ---------- */
const NOINDEX = new Set(['obrigado.html', '404.html', 'restaurantes/index.html']); // restaurantes: oferta por tempo limitado, fora do Google
const sitemap = [];
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.html') ? [path.join(d, e.name)] : []);

for (const file of walk(OUT)) {
  const rel = path.relative(OUT, file).replace(/\\/g, '/');
  if (rel.startsWith('og/')) continue;
  let html = fs.readFileSync(file, 'utf8');
  const attr = n => (html.match(new RegExp(`<body[^>]*data-${n}="([^"]*)"`)) || [])[1];
  const page = attr('page'), root = attr('root') || '', slug = attr('slug');
  const Q = QRender(root);

  // conteúdo pronto
  html = html.replace('<div data-inc="header"></div>', Q.HEADER).replace('<div data-inc="cta"></div>', Q.CTA).replace('<div data-inc="footer"></div>', Q.FOOTER).replace('<div data-inc="faq"></div>', Q.FAQ_BLOCK);
  if (page === 'case') html = html.replace('<main id="main"></main>', `<main id="main">${Q.caseMain(slug)}</main>`);
  if (page === 'post') html = html.replace('<main id="main"></main>', `<main id="main">${Q.postMain(slug)}</main>`);
  for (const [id, inner] of Object.entries(Q.lists(page))) {
    html = html.replace(new RegExp(`(<(\\w+)[^>]*\\bid="${id}"[^>]*>)\\s*(</\\2>)`), (_, open, tag, close) => open + inner + close);
  }

  // metadados
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || SITE.name;
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
  const url = urlOf(rel);
  let image = BASE + '/og/default.jpg', type = 'website', alt = 'Quintão Design — branding e identidade visual';
  const ld = [];
  if (page === 'home') {
    ld.push(ORG, { '@type': 'WebSite', '@id': BASE + '/#site', url: BASE + '/', name: SITE.name, alternateName: ['Quintão', 'quintaodesign.com.br'], inLanguage: 'pt-BR', publisher: { '@id': BASE + '/#org' } });
    ld.push({ '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  } else if (page === 'case') {
    const c = CASES.find(x => x.slug === slug);
    image = `${BASE}/og/projeto-${slug}.jpg`; alt = c.alt; type = 'article';
    ld.push({
      '@type': 'CreativeWork', name: `${c.name} — ${c.cat}`, headline: c.positioning.statement, description: c.summary, url,
      image: BASE + '/assets/' + c.cover, dateCreated: c.year, genre: c.cat, keywords: [c.cat, c.industry, 'branding', ...c.touchpoints].join(', '),
      inLanguage: 'pt-BR', author: { '@id': BASE + '/#jhonattas' }, creator: { '@id': BASE + '/#org' }, about: { '@type': 'Organization', name: c.name },
    }, crumbs(['Início', BASE + '/'], ['Projetos', BASE + '/projetos'], [c.name, url]));
  } else if (page === 'post') {
    const p = POSTS.find(x => x.slug === slug);
    image = `${BASE}/og/insight-${slug}.jpg`; alt = p.alt; type = 'article';
    ld.push({
      '@type': 'BlogPosting', headline: p.title, description: p.excerpt, url, mainEntityOfPage: url, image: BASE + '/assets/' + p.image,
      datePublished: isoDate(p.date), dateModified: isoDate(p.date), inLanguage: 'pt-BR', keywords: p.tags.join(', '),
      author: { '@type': 'Person', '@id': BASE + '/#jhonattas', name: 'Jhonattas Quintão', url: BASE + '/sobre' },
      publisher: { '@type': 'Organization', '@id': BASE + '/#org', name: SITE.name, logo: { '@type': 'ImageObject', url: BASE + '/assets/icon-600.png' } },
    }, crumbs(['Início', BASE + '/'], ['Insights', BASE + '/insights'], [p.title, url]));
    const plain = s => s.replace(/<[^>]+>/g, '');
    if (p.faq) ld.push({ '@type': 'FAQPage', mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: plain(a) } })) });
  } else if (page === 'oferta') {
    image = BASE + '/og/restaurantes.jpg'; alt = 'Poke na embalagem criada para a Kingdom Poke';
  } else if (page === 'about') {
    ld.push({ '@type': 'AboutPage', url, name: title, about: { '@id': BASE + '/#org' } }, ORG);
  } else if (page === 'contact') {
    ld.push({ '@type': 'ContactPage', url, name: title, about: { '@id': BASE + '/#org' } });
  } else if (page === 'cases') {
    ld.push({ '@type': 'CollectionPage', url, name: title, hasPart: CASES.map(c => ({ '@type': 'CreativeWork', name: c.name, url: urlOf(`projetos/${c.slug}.html`) })) });
  } else if (page === 'blog') {
    ld.push({ '@type': 'Blog', url, name: title, blogPost: POSTS.map(p => ({ '@type': 'BlogPosting', headline: p.title, url: urlOf(`insights/${p.slug}.html`), datePublished: isoDate(p.date) })) });
  }
  const noindex = NOINDEX.has(rel);
  const meta = [
    `<link rel="canonical" href="${esc(url)}">`,
    noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large">',
    '<meta name="theme-color" content="#0f0f0f">',
    `<meta name="author" content="Jhonattas Quintão">`,
    `<meta property="og:type" content="${type}">`,
    `<meta property="og:site_name" content="${esc(SITE.name)}">`,
    '<meta property="og:locale" content="pt_BR">',
    `<meta property="og:title" content="${esc(title)}">`,
    `<meta property="og:description" content="${esc(desc)}">`,
    `<meta property="og:url" content="${esc(url)}">`,
    `<meta property="og:image" content="${esc(image)}">`,
    '<meta property="og:image:type" content="image/jpeg">',
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    `<meta property="og:image:alt" content="${esc(alt)}">`,
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:title" content="${esc(title)}">`,
    `<meta name="twitter:description" content="${esc(desc)}">`,
    `<meta name="twitter:image" content="${esc(image)}">`,
    `<link rel="apple-touch-icon" href="${BASE}/og/apple-touch-icon.png">`,
    '<link rel="icon" href="/favicon.ico" sizes="48x48">',
    '<link rel="icon" href="/favicon-192.png" type="image/png" sizes="192x192">',
    ...(ld.length ? [`<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': ld }).replace(/</g, '\\u003c')}</script>`] : []),
  ].join('\n');
  html = html.replace('</head>', meta + '\n</head>');
  fs.writeFileSync(file, html);
  if (!noindex) sitemap.push({ loc: url, pri: page === 'home' ? '1.0' : ['case', 'cases'].includes(page) ? '0.8' : page === 'legal' ? '0.2' : '0.6' });
}

/* ícone para iPhone / atalhos (PNG a partir do SVG) */
await sharp(Buffer.from(fs.readFileSync(asset('icon.svg')))).resize(180, 180, { fit: 'contain', background: '#0f0f0f' }).flatten({ background: '#0f0f0f' }).png().toFile(path.join(OG_DIR, 'apple-touch-icon.png'));

/* favicon na raiz do site (o Google procura /favicon.ico e prefere tamanhos múltiplos de 48px) */
const iconSvg = Buffer.from(fs.readFileSync(asset('icon.svg')));
const iconPng = n => sharp(iconSvg, { density: 300 }).resize(n, n).png().toBuffer();
fs.writeFileSync(path.join(OUT, 'favicon-192.png'), await iconPng(192));
fs.writeFileSync(path.join(OUT, 'favicon-48.png'), await iconPng(48));
{ // .ico com um PNG de 48x48 dentro
  const png = await iconPng(48), head = Buffer.alloc(22);
  head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(1, 4);
  head.writeUInt8(48, 6); head.writeUInt8(48, 7); head.writeUInt16LE(1, 10); head.writeUInt16LE(32, 12);
  head.writeUInt32LE(png.length, 14); head.writeUInt32LE(22, 18);
  fs.writeFileSync(path.join(OUT, 'favicon.ico'), Buffer.concat([head, png]));
}

/* ---------- 6. sitemap + robots ---------- */
sitemap.sort((a, b) => b.pri - a.pri || a.loc.localeCompare(b.loc));
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap.map(s => `  <url><loc>${esc(s.loc)}</loc><lastmod>${TODAY}</lastmod><priority>${s.pri}</priority></url>`).join('\n')}
</urlset>
`);
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${BASE}/sitemap.xml\n`);

console.log(`Build pronto em dist/ — ${sitemap.length} páginas no sitemap, base ${BASE}`);
