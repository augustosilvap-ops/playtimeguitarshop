// Prévia local do tema: renderiza o Liquid de dist-tema/ com os produtos reais (products.json público da loja) e serve
// em http://localhost:4173. O carrinho responde com um /cart.js falso, só para a gaveta abrir na prévia.
import { Liquid, Tag } from 'liquidjs';
import { readFileSync, existsSync } from 'node:fs';
import { createServer } from 'node:http';
import { resolve, extname } from 'node:path';

const T = resolve(import.meta.dirname, '../dist-tema');
const json = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const cents = (s) => Math.round(Number(s || 0) * 100);
const produtos = {};
for (const p of json.products) {
  const vs = p.variants.map((v) => ({ id: v.id, title: v.title, available: v.available, price: cents(v.price), options: [v.option1, v.option2].filter(Boolean), option1: v.option1 }));
  const imgs = p.images.map((i) => ({ src: i.src, alt: p.title, toString: () => i.src }));
  produtos[p.handle] = {
    id: p.id, handle: p.handle, title: p.title, url: `/products/${p.handle}`, price: Math.min(...vs.map((v) => v.price)),
    compare_at_price: cents(p.variants[0].compare_at_price), available: vs.some((v) => v.available), variants: vs,
    images: imgs, featured_image: imgs[0], description: p.body_html, selected_or_first_available_variant: vs[0],
  };
}
const lista = Object.values(produtos);
const eng = new Liquid({ root: [resolve(T, 'snippets'), resolve(T, 'sections')], extname: '.liquid', jsTruthy: false });
eng.registerFilter('asset_url', (f) => `/assets/${f}`);
eng.registerFilter('money', (c) => 'R$ ' + (Number(c || 0) / 100).toLocaleString('pt-BR', { minimumFractionDigits: 2 }));
eng.registerFilter('image_url', (img) => (typeof img === 'string' ? img : img?.src || ''));
eng.registerFilter('image_tag', (src, ...a) => `<img src="${src}" alt="" loading="lazy">`);
eng.registerFilter('stylesheet_tag', (u) => `<link rel="stylesheet" href="${u}">`);
eng.registerFilter('json', (v) => JSON.stringify(v ?? null));
eng.registerFilter('default_pagination', () => '');
class Form extends Tag {
  constructor(t, rem, liquid) { super(t, rem, liquid); this.tpls = []; const s = liquid.parser.parseStream(rem).on('tag:endform', () => s.stop()).on('template', (x) => this.tpls.push(x)).on('end', () => { throw new Error('endform'); }); s.start(); }
  *render(ctx, em) { em.write('<form class="lista lista--clara" data-lista novalidate>'); yield this.liquid.renderer.renderTemplates(this.tpls, ctx, em); em.write('</form>'); }
}
eng.registerTag('form', Form);
class Schema extends Tag { constructor(t, rem, l) { super(t, rem, l); const s = l.parser.parseStream(rem).on('tag:endschema', () => s.stop()).on('end', () => {}); s.start(); } render() {} }
eng.registerTag('schema', Schema);
class Pag extends Form { *render(ctx, em) { yield this.liquid.renderer.renderTemplates(this.tpls, ctx, em); } }
class PagTag extends Tag { constructor(t, rem, l) { super(t, rem, l); this.tpls = []; const s = l.parser.parseStream(rem).on('tag:endpaginate', () => s.stop()).on('template', (x) => this.tpls.push(x)); s.start(); } *render(ctx, em) { yield this.liquid.renderer.renderTemplates(this.tpls, ctx, em); } }
eng.registerTag('paginate', PagTag);

const shop = { name: 'RUAH', email: 'contato@exemplo', policies: [{ title: 'Política de reembolso', url: '/policies/refund-policy' }, { title: 'Política de privacidade', url: '/policies/privacy-policy' }] };
async function pagina(url) {
  let tpl = 'index', extra = {};
  const m = url.match(/^\/products\/([\w-]+)/);
  if (m && produtos[m[1]]) { tpl = 'product'; extra.product = produtos[m[1]]; }
  else if (url.startsWith('/collections/')) { tpl = 'collection'; extra.collection = { title: 'Coleção 001 · Carry', products: lista }; }
  const secao = JSON.parse(readFileSync(resolve(T, `templates/${tpl}.json`), 'utf8')).sections.main.type;
  const ctx = { template: { name: tpl }, all_products: produtos, collections: { 'colecao-001-carry': { products: lista } }, shop, cart: { item_count: 0, total_price: 0, items: [] }, routes: { cart_url: '/cart', search_url: '/search', root_url: '/' }, page_title: 'RUAH', canonical_url: url, content_for_header: '', request: { locale: { iso_code: 'pt-BR' } }, ...extra };
  ctx.content_for_layout = await eng.parseAndRender(readFileSync(resolve(T, `sections/${secao}.liquid`), 'utf8'), ctx);
  return eng.parseAndRender(readFileSync(resolve(T, 'layout/theme.liquid'), 'utf8'), ctx);
}
const tipos = { '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2' };
createServer(async (req, res) => {
  const u = req.url.split('?')[0];
  try {
    if (u.startsWith('/assets/')) { const f = resolve(T, 'assets', u.slice(8)); if (!existsSync(f)) { res.writeHead(404).end(); return; } res.writeHead(200, { 'Content-Type': tipos[extname(f)] || 'application/octet-stream' }).end(readFileSync(f)); return; }
    if (u.startsWith('/cart')) { res.writeHead(200, { 'Content-Type': 'application/json' }).end(JSON.stringify({ items: [], item_count: 0, total_price: 0 })); return; }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }).end(await pagina(u));
  } catch (e) { console.error(e); res.writeHead(500).end(String(e.stack)); }
}).listen(4173, () => console.log('prévia em http://localhost:4173'));
