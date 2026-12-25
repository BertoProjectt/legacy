// Imagen para compartir (og:image) de cada página: assets/og/<carpeta>.<idioma>.png
// Uso: node _tools/og.mjs <web compilada> [texto que debe contener la ruta]
// Necesita playwright y sharp. _includes/seo.html usa la imagen si existe y, si no, assets/og.png.
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';

const require = createRequire(process.env.OG_MODULES ? path.join(process.env.OG_MODULES, 'x.js') : import.meta.url);
const { chromium } = createRequire(import.meta.url)('playwright');
const sharp = require('sharp');

const [web, filtro = ''] = process.argv.slice(2);
const raiz = path.resolve(import.meta.dirname, '..');
const salida = path.join(raiz, 'assets/og');
const logos = path.join(raiz, 'assets/models/logos');
fs.mkdirSync(salida, { recursive: true });

// Logo de cada carpeta cuando no se llama igual que la app.
const LOGO = {
  ia: 'chatgpt', 'chatgpt-intel': 'chatgpt', navegadores: 'chrome', 'claude-desktop': 'claude', 'control-desde-movil': 'claude-code',
  'tapa-cerrada': 'claude-code', 'skills-claude-code': 'claude-code', adaptar: 'claude-code',
  'dropbox-google-drive': 'dropbox', 'python-homebrew': 'python', 'uv-python-graphify': 'python',
  programar: 'vscode', 'opera-vivaldi': 'opera', 'postman-insomnia': 'postman', 'echo-dot-alexa': 'alexa',
};
const logoDe = carpeta => {
  const n = carpeta.split('/').pop().replace(/-actual$/, '');
  for (const c of [LOGO[n], n]) {
    const f = c && path.join(logos, c + '.svg');
    if (f && fs.existsSync(f)) return 'data:image/svg+xml;base64,' + fs.readFileSync(f).toString('base64');
  }
  return '';
};
// Logos blancos o muy claros: van sobre un cuadro gris oscuro.
const CLAROS = /(^|\/)(github|chatgpt(-actual)?|chatgpt-intel|ia|obs|steam|electron)$/;
const quita = s => s.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const escapa = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const rutas = [...fs.readFileSync(path.join(web, 'sitemap.xml'), 'utf8').matchAll(/<loc>https?:\/\/[^/]+([^<]*)<\/loc>/g)]
  .map(m => m[1])
  .filter(u => /^\/.+\/(README\.en\.html)?$/.test(u) && u !== '/es/' && u.includes(filtro));

const navegador = await chromium.launch();
const pagina = await navegador.newPage({ viewport: { width: 1200, height: 630 } });
let peso = 0;
for (const u of rutas) {
  const en = u.endsWith('README.en.html');
  const carpeta = u.replace(/README\.en\.html$/, '').replace(/^\/|\/$/g, '');
  const html = fs.readFileSync(path.join(web, u.endsWith('/') ? u + 'index.html' : u), 'utf8');
  const titulo = quita(html.match(/<title>([^<]*)<\/title>/)[1]).replace(/\s*\([^)]*\)\s*$/, '');
  const logo = logoDe(carpeta);
  await pagina.setContent(`<!doctype html><meta charset="utf-8"><style>
    *{box-sizing:border-box;margin:0}
    body{width:1200px;height:630px;background:#1d1d1f;color:#f5f5f7;font-family:Inter,sans-serif;padding:72px 80px;display:flex;flex-direction:column}
    .m{display:flex;align-items:center;justify-content:space-between;height:112px}
    .b{font-weight:700;font-size:44px;letter-spacing:-.04em}.b i{font-style:normal;color:#34a56b}
    .l{width:112px;height:112px;border-radius:26px;background:${CLAROS.test(carpeta) ? '#48484a' : '#fff'};display:grid;place-items:center}
    .l img{width:72px;height:72px;object-fit:contain}
    h1{font-weight:700;font-size:${titulo.length > 62 ? 62 : 72}px;line-height:1.1;letter-spacing:-.035em;margin:auto 0;text-wrap:balance}
    p{font-size:28px;color:#a1a1a6}
  </style><div class="m"><span class="b">/legacy<i>_</i></span>${logo ? `<span class="l"><img src="${logo}"></span>` : ''}</div>
  <h1>${escapa(titulo)}</h1><p>legacy.bertoproject.com${/^(windows|educaandos)/.test(carpeta) ? '' : en ? ' · No macOS upgrade' : ' · Sin actualizar macOS'}</p>`);
  await pagina.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map(i => i.decode().catch(() => {}))]));
  const f = path.join(salida, `${carpeta.replace(/\//g, '-')}.${en ? 'en' : 'es'}.png`);
  await sharp(await pagina.screenshot()).png({ palette: true, colours: 64, effort: 7 }).toFile(f);
  peso += fs.statSync(f).size;
}
await navegador.close();
console.log(`${rutas.length} imágenes, ${Math.round(peso / 1024)} KB`);
