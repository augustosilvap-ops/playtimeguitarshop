// Monta o tema Shopify em dist-tema/ a partir do build do Vite (vite.tema.config.js) e das seções em src/sections.
// Uso: npm run tema  (build + este script + zip em dist-tema.zip)
import { readFileSync, writeFileSync, mkdirSync, readdirSync, copyFileSync, rmSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const R = (p) => resolve(import.meta.dirname, '..', p);
const ler = (p) => readFileSync(R(p), 'utf8');
const OUT = R('dist-tema');
const escreve = (p, s) => { mkdirSync(resolve(OUT, p, '..'), { recursive: true }); writeFileSync(resolve(OUT, p), s); };

const HANDLES = ['ruach', 'we-carry-the-spirit', 'invisivel-move', 'what-do-you-carry'];
const CARD_IMG = { ruach: 'card-ruach', 'we-carry-the-spirit': 'card-spirit', 'invisivel-move': 'card-invisivel', 'what-do-you-carry': 'card-carry' };
const FUNDO = { ruach: '#e3ded3', 'we-carry-the-spirit': '#0e0e0e', 'invisivel-move': '#b9a88c', 'what-do-you-carry': '#141414' };

// ---------- seções: inclusões, svg, imagens e preços ----------
const svg = (nome, classe) => {
  const s = readFileSync(R(`public/${nome}.svg`), 'utf8').trim();
  return classe ? s.replace('<svg ', `<svg class="${classe}" aria-hidden="true" focusable="false" `).replace(/ role="img" aria-label="[^"]*"/, '') : s;
};
const p = (h) => `all_products['${h}']`;
const liquidifica = (html) => html
  .replace(/<!--\s*@secao\s+([\w-]+)\s*-->/g, (_, n) => liquidifica(ler(`src/sections/${n}.html`)))
  .replace(/<!--\s*@svg\s+([\w-]+)(?:\s+([\w-]+))?\s*-->/g, (_, n, c) => svg(n, c))
  .replace(/(\s(?:src|href|data-img)=")img\/([\w.-]+)"/g, (_, a, f) => `${a}{{ '${f}' | asset_url }}"`)
  .replace(/%%PRECO:([\w-]+)%%/g, (_, h) => `{{ ${p(h)}.price | money }}`)
  .replace(/%%COMP:([\w-]+)%%/g, (_, h) => `{% if ${p(h)}.compare_at_price > ${p(h)}.price %}<s>{{ ${p(h)}.compare_at_price | money }}</s>{% endif %}`)
  .replace(/%%DE:([\w-]+)%%/g, (_, h) => `{% if ${p(h)}.compare_at_price > ${p(h)}.price %}De <s>{{ ${p(h)}.compare_at_price | money }}</s> por <strong>{{ ${p(h)}.price | money }}</strong>{% endif %}`);
const semComentarioTopo = (s) => s.replace(/^<!--[\s\S]*?-->\s*/, '');

rmSync(resolve(OUT, 'layout'), { recursive: true, force: true });
for (const d of ['sections', 'snippets', 'templates', 'config', 'locales']) rmSync(resolve(OUT, d), { recursive: true, force: true });

// ---------- assets ----------
const A = resolve(OUT, 'assets');
for (const f of readdirSync(A)) {
  if (f.endsWith('.css')) {
    const css = readFileSync(resolve(A, f), 'utf8').replace(/url\((['"]?)\/img\/([\w.-]+)\1\)/g, "url('$2')");
    writeFileSync(resolve(A, f), css);
  }
}
for (const f of readdirSync(R('public/img_ruah'))) copyFileSync(R(`public/img_ruah/${f}`), resolve(A, f));
for (const f of ['grao.png', 'rajada-1.webp', 'rajada-2.webp']) copyFileSync(R(`public/img/${f}`), resolve(A, f));

// ---------- snippets compartilhados ----------
escreve('snippets/ruah-topo.liquid', liquidifica(ler('src/sections/topo.html')));
escreve('snippets/ruah-rodape.liquid', liquidifica(ler('src/sections/rodape.html')));
escreve('snippets/ruah-sacola.liquid', liquidifica(ler('src/sections/sacola.html')));
escreve('snippets/ruah-abertura.liquid', liquidifica(ler('src/sections/abertura.html')));

// o cartão de produto (coleção, "Combina com", busca): foto do tema para as 4 camisetas, senão a foto da Shopify
const seta = '<span class="botao__seta" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M6 14 14 6M7.5 6H14v6.5"/></svg></span>';
escreve('snippets/ruah-card.liquid', `{%- comment -%} Cartão de produto com compra rápida por tamanho. Parâmetro: p (produto). {%- endcomment -%}
{%- liquid
  case p.handle
${HANDLES.map((h) => `    when '${h}'\n      assign img = '${CARD_IMG[h]}.webp' | asset_url\n      assign fundo = '${FUNDO[h]}'`).join('\n')}
    else
      assign img = p.featured_image | image_url: width: 720
      assign fundo = '#e3ded3'
  endcase
  assign cor = p.variants.first.option1
-%}
<article class="card" data-produto="{{ p.handle }}" data-img="{{ img }}" data-fundo="{{ fundo }}">
  <div class="card__foto">
    <a class="card__link" href="{{ p.url }}" data-troca data-label="{{ p.title | escape }}" aria-label="{{ p.title | escape }}, {{ p.price | money }}"></a>
    <img class="card__img" src="{{ img }}" alt="{{ p.featured_image.alt | default: p.title | escape }}" width="720" height="900" loading="lazy" decoding="async">
    {%- unless p.available %}<span class="selo">Esgotado</span>{% endunless %}
    <div class="card__tam" role="group" aria-label="Adicionar {{ p.title | escape }} à sacola">
      <p class="card__dica">Adicionar · escolha o tamanho</p>
      <div class="card__tams">{%- for v in p.variants -%}{%- assign tam = v.options | last -%}<button type="button" data-tam="{{ tam | escape }}">{{ tam }}</button>{%- endfor -%}</div>
    </div>
  </div>
  <div class="card__info">
    <h3 class="card__nome">{{ p.title }}</h3><span class="card__preco">{% if p.compare_at_price > p.price %}<s>{{ p.compare_at_price | money }}</s>{% endif %}{{ p.price | money }}</span>
    <p class="card__tipo">Camiseta oversized{% if cor %} · {{ cor }}{% endif %}</p>
  </div>
</article>
`);

// ---------- layout ----------
const dadosShopify = `<script>
  window.RUAH = {
    base: {{ 'x.webp' | asset_url | split: 'x.webp' | first | json }},
    produtos: {
      {%- assign hs = '${HANDLES.join(',')}' | split: ',' -%}
      {%- for h in hs -%}{%- assign p = all_products[h] -%}{%- if p.id -%}
      {{ h | json }}: { titulo: {{ p.title | json }}, url: {{ p.url | json }}, preco: {{ p.price }}, comparar: {{ p.compare_at_price | default: 0 }}, tamanhos: { {%- for v in p.variants -%}{%- assign tam = v.options | last -%}{{ tam | json }}: { id: {{ v.id }}, disp: {{ v.available }} }{%- unless forloop.last -%},{%- endunless -%}{%- endfor -%} } },
      {%- endif -%}{%- endfor -%}
    }
  };
</script>`;

const cabeca = `<script>
    (function () {
      var d = document.documentElement, home = {% if template.name == 'index' %}true{% else %}false{% endif %};
      d.classList.add('js');
      try { if (sessionStorage.getItem('nix-passagem')) { d.classList.add('chegando', 'pronto'); sessionStorage.removeItem('nix-passagem'); } } catch (e) {}
      d.classList.add('pronto'); // sem tela de abertura
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) d.classList.add('reduzido');
      if (matchMedia('(hover: none)').matches) d.classList.add('toque');
      if (!d.classList.contains('pronto') && !d.classList.contains('reduzido')) d.classList.add('abrindo');
      setTimeout(function () { if (!window.__nixViva) d.classList.remove('js', 'abrindo'); }, 4000);
    })();
  </script>`;

escreve('layout/theme.liquid', `<!doctype html>
<html lang="{{ request.locale.iso_code | default: 'pt-BR' }}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>{{ page_title }}{% unless page_title contains shop.name %} · {{ shop.name }}{% endunless %}</title>
  {%- if page_description %}<meta name="description" content="{{ page_description | escape }}">{% endif %}
  <link rel="canonical" href="{{ canonical_url }}">
  <meta name="theme-color" content="#3a3632">
  ${cabeca}
  <style>
    html { background: {% if template.name == 'index' %}#3a3632{% else %}#f3efe8{% endif %}; color: #15120f; }
    html.chegando { background: #262524; }
    body { margin: 0; }
    html:not(.assentou) *, html:not(.assentou) *::before, html:not(.assentou) *::after { transition: none !important; }
  </style>
  <link rel="preload" href="{{ 'ruah-archivo-latin-wdth-normal.woff2' | asset_url }}" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="{{ 'ruah-geist-latin-wght-normal.woff2' | asset_url }}" as="font" type="font/woff2" crossorigin>
  {{ 'ruah-estilo.css' | asset_url | stylesheet_tag }}
  ${dadosShopify}
  {{ content_for_header }}
</head>
<body class="{% if template.name == 'product' %}pag-produto{% else %}pag-{{ template.name }}{% endif %}">
  <a class="pular" href="#conteudo">Pular para o conteúdo</a>
  {% render 'ruah-topo' %}
  {{ content_for_layout }}
  {% render 'ruah-rodape' %}
  {% render 'ruah-sacola' %}
  <div class="passagem" data-passagem aria-hidden="true">
    ${svg('logo', 'passagem__logo')}
    <p class="passagem__txt" data-passagem-txt>Checkout</p>
  </div>
  {%- if template.name == 'index' -%}
  <script type="module" src="{{ 'ruah-main.js' | asset_url }}"></script>
  {%- elsif template.name == 'product' -%}
  <script type="module" src="{{ 'ruah-produto.js' | asset_url }}"></script>
  {%- else -%}
  <script type="module" src="{{ 'ruah-base.js' | asset_url }}"></script>
  {%- endif %}
</body>
</html>
`);

// ---------- home ----------
const home = ['hero', 'colecao', 'numeros', 'sobe', 'solta'].map((n) => semComentarioTopo(liquidifica(ler(`src/sections/${n}.html`)))).join('\n');
escreve('sections/ruah-home.liquid', `<main id="conteudo">
${home}
</main>
{% schema %}
{ "name": "RUAH · home", "settings": [] }
{% endschema %}
`);

// ---------- produto ----------
escreve('sections/ruah-produto.liquid', `{%- liquid
  case product.handle
${HANDLES.map((h) => `    when '${h}'\n      assign fundo = '${FUNDO[h]}'`).join('\n')}
    else
      assign fundo = '#e3ded3'
  endcase
  assign cor = product.selected_or_first_available_variant.option1
-%}
<main class="produto" id="conteudo" style="--fundo-foto:{{ fundo }}">
  <div class="wrap produto__grade">
    <aside class="produto__ficha" data-entra-pdp>
      <nav class="migalha" aria-label="Você está em"><a href="/" data-troca data-label="RUAH">Início</a><span aria-hidden="true">/</span><a href="/collections/colecao-001-carry" data-troca data-label="Coleção 001">Coleção 001</a><span aria-hidden="true">/</span><span aria-current="page">{{ product.title }}</span></nav>
      <p class="rotulo produto__rotulo">Coleção 001 · Carry</p>
      <h1 class="produto__nome">{{ product.title }}</h1>
      <p class="produto__tipo">Camiseta oversized{% if cor %} · {{ cor }}{% endif %}</p>
      {%- if product.description != blank %}<div class="produto__desc">{{ product.description }}</div>{% endif %}
      <dl class="produto__ficha-lista">
        <div><dt>Modelagem</dt><dd>Oversized</dd></div>
        <div><dt>Tecido</dt><dd>100% algodão</dd></div>
        <div><dt>Gola</dt><dd>Canelada</dd></div>
        <div><dt>Estampa</dt><dd>DTF, grande nas costas</dd></div>
        <div><dt>Por dentro</dt><dd>Etiqueta estampada e um versículo</dd></div>
        <div><dt>Origem</dt><dd>Feita no Brasil</dd></div>
      </dl>
    </aside>
    <div class="produto__fotos" data-fotos>
      {%- for img in product.images -%}
      {%- assign rot = img.src | split: '/' | last | split: '?' | first | split: '.' | first | split: '_-_' | last | replace: '_', ' ' | capitalize -%}
      <figure class="foto" id="foto-{{ forloop.index }}" data-foto="{{ forloop.index0 }}">
        {%- if forloop.first -%}{{ img | image_url: width: 1400 | image_tag: alt: img.alt, sizes: '(min-width: 900px) 40vw, 100vw', widths: '600,900,1200,1400', fetchpriority: 'high' }}{%- else -%}{{ img | image_url: width: 1400 | image_tag: alt: img.alt, sizes: '(min-width: 900px) 40vw, 100vw', widths: '600,900,1200,1400', loading: 'lazy' }}{%- endif -%}
        <figcaption><span>{{ forloop.index | prepend: '0' | slice: -2, 2 }}</span>{{ rot }}</figcaption>
      </figure>
      {%- endfor -%}
    </div>
    <aside class="produto__compra" data-entra-pdp>
      <p class="produto__preco">{% if product.compare_at_price > product.price %}<s class="produto__comparar">{{ product.compare_at_price | money }}</s>{% endif %}<span data-preco>{{ product.price | money }}</span></p>
      <p class="produto__parc">Pix ou cartão em até 12x</p>
      {%- if cor -%}
      <div class="produto__grupo">
        <p class="produto__rot">Cor <span data-cor-nome>{{ cor }}</span></p>
      </div>
      {%- endif -%}
      <div class="produto__grupo">
        <p class="produto__rot" data-dica-tam>Tamanho</p>
        <div class="opcoes-tam" role="radiogroup" aria-label="Tamanho" data-tams>
          {%- for v in product.variants -%}{%- assign tam = v.options | last -%}
          <button class="op{% unless v.available %} is-esgotado{% endunless %}" type="button" role="radio" aria-checked="false" data-tam="{{ tam | escape }}"{% unless forloop.first %} tabindex="-1"{% endunless %}>{{ tam }}</button>
          {%- endfor -%}
        </div>
        <details class="medidas">
          <summary>Tabela de medidas</summary>
          <table class="medidas__tabela">
            <thead><tr><th scope="col">Tam.</th><th scope="col">Largura</th><th scope="col">Altura</th></tr></thead>
            <tbody><tr><th scope="row">P</th><td>54 cm</td><td>72 cm</td></tr><tr><th scope="row">M</th><td>56 cm</td><td>74 cm</td></tr><tr><th scope="row">G</th><td>58 cm</td><td>76 cm</td></tr><tr><th scope="row">GG</th><td>61 cm</td><td>78 cm</td></tr></tbody>
          </table>
          <p class="medidas__nota">Medidas aproximadas da peça aberta.</p>
        </details>
      </div>
      <button class="botao botao--escuro produto__add" type="button" data-adicionar><span class="botao__txt">Adicionar à sacola</span><span class="botao__preco" data-preco-botao>{{ product.price | money }}</span>${seta}</button>
      {%- if product.available %}<p class="produto__estoque"><span class="produto__luz" aria-hidden="true"></span>Disponível</p>{% else %}<p class="produto__estoque">Esgotado</p>{% endif %}
      <ul class="produto__garantias">
        <li>Frete e prazo calculados pelo CEP no checkout</li>
        <li>Primeira troca de tamanho por nossa conta, em até 7 dias</li>
        <li>Vai no saquinho zip com a logo: não é lixo, é bolsa</li>
        <li><a href="https://wa.me/5541988611035?text={{ 'Olá! Tenho uma dúvida sobre o tamanho da camiseta ' | append: product.title | url_encode }}" target="_blank" rel="noopener">Dúvida no tamanho? Fale com a gente no WhatsApp</a></li>
        {%- for pol in shop.policies -%}{%- if pol.url contains 'refund' -%}<li><a href="{{ pol.url }}">{{ pol.title }}</a></li>{%- endif -%}{%- endfor -%}
      </ul>
      <ol class="produto__indice" data-indice>
        {%- for img in product.images -%}
        {%- assign rot = img.src | split: '/' | last | split: '?' | first | split: '.' | first | split: '_-_' | last | replace: '_', ' ' | capitalize -%}
        <li><a href="#foto-{{ forloop.index }}" data-ir="{{ forloop.index0 }}"{% if forloop.first %} class="is-ativo"{% endif %}><span>{{ forloop.index | prepend: '0' | slice: -2, 2 }}</span>{{ rot }}</a></li>
        {%- endfor -%}
      </ol>
    </aside>
  </div>
  <div class="produto__fixo" data-fixo aria-hidden="true">
    <div class="produto__fixo-txt"><strong>{{ product.title }}</strong><span>{{ product.price | money }} · Pix ou 12x</span></div>
    <button class="botao botao--escuro" type="button" tabindex="-1" data-fixo-add><span class="botao__txt">Comprar</span>${seta}</button>
  </div>
  <section class="secao relacionados" aria-labelledby="rel-titulo">
    <div class="wrap">
      <h2 class="titulo" id="rel-titulo" data-revela>Combina com</h2>
      <ul class="relacionados__lista">
        {%- assign hs = '${HANDLES.join(',')}' | split: ',' -%}
        {%- for h in hs -%}{%- if h != product.handle and all_products[h].id -%}
        <li class="relacionados__item">{% render 'ruah-card', p: all_products[h] %}</li>
        {%- endif -%}{%- endfor -%}
      </ul>
    </div>
  </section>
  <script type="application/json" id="produto-dados">
    { "handle": {{ product.handle | json }}, "foto": {{ product.featured_image | image_url: width: 400 | json }},
      "tamanhos": { {%- for v in product.variants -%}{%- assign tam = v.options | last -%}{{ tam | json }}: { "id": {{ v.id }}, "disp": {{ v.available }} }{%- unless forloop.last -%},{%- endunless -%}{%- endfor -%} } }
  </script>
</main>
{% schema %}
{ "name": "RUAH · produto", "settings": [] }
{% endschema %}
`);

// ---------- páginas simples ----------
const secaoSimples = (nome, titulo, corpo) => escreve(`sections/${nome}.liquid`, `<main class="pagina" id="conteudo">
  <div class="wrap">
${corpo}
  </div>
</main>
{% schema %}
{ "name": "${titulo}", "settings": [] }
{% endschema %}
`);
secaoSimples('ruah-colecao', 'RUAH · coleção', `    <h1 class="pagina__titulo" data-revela>{{ collection.title }}</h1>
    {%- if collection.description != blank %}<div class="pagina__texto">{{ collection.description }}</div>{% endif %}
    {%- paginate collection.products by 24 -%}
    <ul class="grade grade--lista">
      {%- for p in collection.products -%}<li class="grade__item">{% render 'ruah-card', p: p %}</li>{%- else -%}<li class="pagina__texto">Nenhum produto por aqui ainda.</li>{%- endfor -%}
    </ul>
    {%- if paginate.pages > 1 %}<div class="pagina__texto">{{ paginate | default_pagination }}</div>{% endif %}
    {%- endpaginate -%}`);
secaoSimples('ruah-colecoes', 'RUAH · coleções', `    <h1 class="pagina__titulo">Coleções</h1>
    <ul class="pagina__texto">{%- for c in collections -%}<li><a href="{{ c.url }}">{{ c.title }}</a></li>{%- endfor -%}</ul>`);
secaoSimples('ruah-pagina', 'RUAH · página', `    <h1 class="pagina__titulo">{{ page.title }}</h1>
    <div class="pagina__texto">{{ page.content }}</div>`);
secaoSimples('ruah-404', 'RUAH · 404', `    <h1 class="pagina__titulo">Página não encontrada</h1>
    <p class="pagina__texto">O endereço mudou ou não existe. <a href="/collections/colecao-001-carry">Ver a Coleção 001</a>.</p>`);
secaoSimples('ruah-busca', 'RUAH · busca', `    <h1 class="pagina__titulo">Buscar</h1>
    <form class="campo-busca" action="{{ routes.search_url }}" method="get" role="search">
      <label class="sr" for="busca">Buscar na loja</label>
      <input id="busca" type="search" name="q" value="{{ search.terms | escape }}" placeholder="Nome da estampa">
      <input type="hidden" name="type" value="product">
      <button class="botao botao--escuro" type="submit"><span class="botao__txt">Buscar</span></button>
    </form>
    {%- if search.performed -%}
    <ul class="grade grade--lista">
      {%- for item in search.results -%}{%- if item.object_type == 'product' -%}<li class="grade__item">{% render 'ruah-card', p: item %}</li>{%- endif -%}{%- else -%}<li class="pagina__texto">Nada encontrado para “{{ search.terms | escape }}”.</li>{%- endfor -%}
    </ul>
    {%- endif -%}`);
secaoSimples('ruah-carrinho', 'RUAH · carrinho', `    <h1 class="pagina__titulo">Sua sacola</h1>
    {%- if cart.item_count > 0 -%}
    <form action="{{ routes.cart_url }}" method="post" class="pagina__texto">
      {%- for item in cart.items -%}
      <div class="carrinho__linha">
        <img src="{{ item.image | image_url: width: 200 }}" alt="" width="96" height="120" loading="lazy">
        <div><a href="{{ item.url }}"><strong>{{ item.product.title }}</strong></a><br>{{ item.variant.title }}<br>
          <label class="sr" for="qtd-{{ forloop.index }}">Quantidade</label>
          <input id="qtd-{{ forloop.index }}" type="number" name="updates[]" value="{{ item.quantity }}" min="0" style="width:64px;font-size:16px"></div>
        <div>{{ item.final_line_price | money }}</div>
      </div>
      {%- endfor -%}
      <div class="carrinho__total"><span>Subtotal</span><strong>{{ cart.total_price | money }}</strong></div>
      <p>Frete e prazo calculados pelo CEP no checkout. Pix ou cartão em até 12x.</p>
      <p style="display:flex;gap:12px;flex-wrap:wrap">
        <button class="botao" type="submit" name="update"><span class="botao__txt">Atualizar</span></button>
        <button class="botao botao--escuro" type="submit" name="checkout"><span class="botao__txt">Finalizar compra</span>${seta}</button>
      </p>
    </form>
    {%- else -%}
    <p class="pagina__texto">A sacola está vazia. <a href="/collections/colecao-001-carry">Ver a Coleção 001</a>.</p>
    {%- endif -%}`);

const template = (nome, secao) => escreve(`templates/${nome}.json`, JSON.stringify({ sections: { main: { type: secao, settings: {} } }, order: ['main'] }, null, 2));
template('index', 'ruah-home');
template('product', 'ruah-produto');
template('collection', 'ruah-colecao');
template('list-collections', 'ruah-colecoes');
template('page', 'ruah-pagina');
template('search', 'ruah-busca');
template('cart', 'ruah-carrinho');
template('404', 'ruah-404');
template('blog', 'ruah-404');
template('article', 'ruah-404');

escreve('config/settings_schema.json', JSON.stringify([{ name: 'theme_info', theme_name: 'RUAH Nix (teste)', theme_version: '0.1.0', theme_author: 'RUAH', theme_documentation_url: 'https://useruah.com', theme_support_url: 'https://useruah.com' }], null, 2));
escreve('config/settings_data.json', JSON.stringify({ current: {} }, null, 2));
escreve('locales/pt-BR.default.json', JSON.stringify({ geral: { loja: 'RUAH' } }, null, 2));
console.log('tema pronto em', OUT, existsSync(resolve(OUT, 'layout/theme.liquid')));
