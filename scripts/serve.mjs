/* Servidor local para conferir o build: npm run build && npm run preview  →  http://localhost:4173 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const PORT = +process.env.PORT || 4173;
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.mp4': 'video/mp4', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8' };

http.createServer((req, res) => {
  const u = new URL(req.url, 'http://x');
  let p = decodeURIComponent(u.pathname);
  // igual à Vercel (cleanUrls): /contato.html → /contato, /index.html → /
  const clean = p.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '').replace(/(.)\/$/, '$1');
  if (clean !== p) { res.writeHead(308, { Location: clean + u.search }); return res.end(); }
  const isFile = x => fs.existsSync(x) && fs.statSync(x).isFile();
  let f = path.join(DIR, path.normalize(p));
  if (f.startsWith(DIR) && !isFile(f)) f = [f + '.html', path.join(f, 'index.html')].find(isFile) || f;
  if (!f.startsWith(DIR) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404, { 'Content-Type': TYPES['.html'] }); return fs.createReadStream(path.join(DIR, '404.html')).pipe(res); }
  const size = fs.statSync(f).size, type = TYPES[path.extname(f)] || 'application/octet-stream', range = req.headers.range;
  if (range) { // vídeos precisam de "range" para tocar
    const [s, e] = range.replace('bytes=', '').split('-'), start = +s, end = e ? +e : size - 1;
    res.writeHead(206, { 'Content-Type': type, 'Content-Range': `bytes ${start}-${end}/${size}`, 'Accept-Ranges': 'bytes', 'Content-Length': end - start + 1 });
    return fs.createReadStream(f, { start, end }).pipe(res);
  }
  res.writeHead(200, { 'Content-Type': type, 'Content-Length': size });
  fs.createReadStream(f).pipe(res);
}).listen(PORT, () => console.log(`http://localhost:${PORT}`));
