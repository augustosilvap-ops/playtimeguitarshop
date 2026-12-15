// Sacola: a gaveta lê e grava o carrinho de verdade da Shopify (/cart.js, /cart/add.js, /cart/change.js). A gaveta
// entra pela direita com o véu; Esc, o véu e o X fecham; o foco fica preso nela enquanto aberta e volta para quem
// abriu. "Combina com" mostra as camisetas da coleção que ainda não estão na sacola (leva à página de cada uma).
// O "Finalizar compra" vai para o checkout da própria Shopify.
import { gsap } from './ease.js';
import { CORES, FUNDO, produto, centavos } from '../config.js';
import { trava, solta } from './rolagem.js';
import { caminho } from './paginas.js';

const raizUrl = () => (window.Shopify?.routes?.root || '/');
const pede = (url, corpo) => fetch(raizUrl() + url, corpo ? { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(corpo) } : { headers: { Accept: 'application/json' } })
  .then((r) => r.json().then((j) => { if (!r.ok) throw j; return j; }));
const imgShopify = (u, w = 240) => (u ? u.replace(/(\.[a-z]+)(\?|$)/i, `$1?width=${w}&`).replace(/&$/, '') : '');

export function sacola() {
  const raiz = document.querySelector('[data-sacola]');
  const painel = raiz.querySelector('[data-painel]');
  const veu = raiz.querySelector('.sacola__veu');
  const lista = raiz.querySelector('[data-itens]');
  const vazia = raiz.querySelector('[data-vazia]');
  const combina = raiz.querySelector('[data-combina]');
  const sugestoes = raiz.querySelector('[data-sugestoes]');
  const n = raiz.querySelector('[data-sacola-n]');
  const subtotal = raiz.querySelector('[data-subtotal]');
  const finalizar = raiz.querySelector('[data-finalizar]');
  const aviso = raiz.querySelector('[data-aviso]');
  const botaoSacola = document.querySelector('[data-abre-sacola]');
  const conta = document.querySelector('[data-conta]');

  let cart = { items: [], item_count: 0, total_price: 0 };
  let aberta = false;
  let quemAbriu = null;
  let fila = Promise.resolve();
  const emFila = (f) => (fila = fila.then(f, f));

  const avisa = (txt) => { if (!aviso) return; aviso.textContent = txt || ''; aviso.hidden = !txt; };

  function desenha(novo) {
    lista.innerHTML = cart.items.map((i) => {
      const fundo = FUNDO[i.handle] || '#e3ded3';
      const det = (i.options_with_values || []).map((o) => o.value).join(' · ');
      return `
      <li class="item${i.variant_id === novo ? ' is-novo' : ''}" data-chave="${i.key}" data-qtd="${i.quantity}">
        <img class="item__img" src="${imgShopify(i.image)}" alt="" style="--fundo-item:${fundo}">
        <div>
          <p class="item__nome">${i.product_title}</p>
          <p class="item__det">${det}</p>
          <div class="item__qtd">
            <button type="button" data-menos aria-label="Tirar um ${i.product_title}">−</button>
            <output aria-live="polite">${i.quantity}</output>
            <button type="button" data-mais aria-label="Pôr mais um ${i.product_title}">+</button>
          </div>
        </div>
        <div class="item__dir">
          <span class="item__preco">${centavos(i.final_line_price)}</span>
          <button class="item__remover" type="button" data-remover>Remover</button>
        </div>
      </li>`;
    }).join('');
    vazia.hidden = cart.items.length > 0;
    const naSacola = new Set(cart.items.map((i) => i.handle));
    const sug = CORES.filter((c) => !naSacola.has(c.handle) && produto(c.handle)).slice(0, 2);
    combina.hidden = !cart.items.length || !sug.length;
    sugestoes.innerHTML = sug.map((c) => {
      const p = produto(c.handle);
      return `
      <li class="sugestao">
        <img class="sugestao__img" src="${caminho(c.mini)}" alt="" style="background:${c.fundo}">
        <div><p class="sugestao__nome">${p.titulo}</p><p class="sugestao__preco">${centavos(p.preco)}</p></div>
        <a class="sugestao__add" href="${p.url}" data-troca data-label="${p.titulo}">Ver</a>
      </li>`;
    }).join('');

    const q = cart.item_count;
    n.textContent = `(${q})`;
    subtotal.textContent = centavos(cart.total_price);
    finalizar.classList.toggle('is-off', !q);
    finalizar.setAttribute('aria-disabled', String(!q));
    conta.textContent = q;
    conta.classList.toggle('is-on', q > 0);
    botaoSacola.setAttribute('aria-label', q ? `Sacola, ${q} ${q === 1 ? 'item' : 'itens'}` : 'Sacola, vazia');
  }

  const recarrega = () => pede('cart.js').then((c) => { cart = c; desenha(); }).catch(() => {});

  // item: { variante (id), img (para o voo), fundo }
  function adiciona(item, { de = null, abrir = true } = {}) {
    if (!item.variante) { avisa('Esse tamanho não está disponível.'); if (abrir) abre(); return; }
    const voo = de && !matchMedia('(prefers-reduced-motion: reduce)').matches ? voa(de, item) : Promise.resolve();
    const req = emFila(() => pede('cart/add.js', { items: [{ id: item.variante, quantity: 1 }] })
      .then(() => pede('cart.js')).then((c) => { cart = c; avisa(''); return true; })
      .catch((e) => { avisa(e?.description || e?.message || 'Não deu para adicionar agora. Tente de novo.'); return false; }));
    Promise.all([voo, req]).then(() => { desenha(item.variante); pulo(); if (abrir && !aberta) abre(); });
  }

  function muda(chave, qtd) {
    return emFila(() => pede('cart/change.js', { id: chave, quantity: qtd })
      .then((c) => { cart = c; avisa(''); desenha(); })
      .catch((e) => { avisa(e?.description || 'Não deu para mudar a quantidade.'); recarrega(); }));
  }

  // o cartão que voa: nasce em "de" com um pulo e segue uma curva (Bézier quadrática) até o ícone da sacola,
  // encolhendo e girando um pouco
  function voa(de, item) {
    const alvo = botaoSacola.getBoundingClientRect();
    const card = document.createElement('div');
    card.className = 'voo';
    card.innerHTML = `<img src="${caminho(item.img)}" alt="" style="background:${item.fundo}">`;
    document.body.append(card);
    const p0 = { x: de.x - 32, y: de.y - 40 };
    const p1 = { x: alvo.left + alvo.width / 2 - 32, y: alvo.top + alvo.height / 2 - 40 };
    const c = { x: p0.x + (p1.x - p0.x) * 0.62, y: Math.min(p0.y, p1.y) - 150 };
    const st = { p: 0 };
    gsap.set(card, { x: p0.x, y: p0.y, scale: 0.35, opacity: 0, rotation: 0 });
    return new Promise((ok) => {
      gsap.timeline({ onComplete: () => { card.remove(); ok(); } })
        .to(card, { scale: 1.08, opacity: 1, duration: 0.26, ease: 'back.out(2.2)' })
        .to(st, {
          p: 1, duration: 0.74, ease: 'n-io',
          onUpdate: () => {
            const t = st.p, u = 1 - t;
            gsap.set(card, {
              x: u * u * p0.x + 2 * u * t * c.x + t * t * p1.x,
              y: u * u * p0.y + 2 * u * t * c.y + t * t * p1.y,
              scale: 1.08 - 0.84 * t, rotation: 16 * t,
            });
          },
        }, '+=0.06')
        .to(card, { opacity: 0, duration: 0.12, ease: 'n-in' }, '-=0.1');
    });
  }
  const pulo = () => gsap.fromTo(botaoSacola, { scale: 1.3 }, { scale: 1, duration: 0.7, ease: 'elastic.out(1, 0.42)', clearProps: 'scale' });

  function abre() {
    if (aberta) return;
    aberta = true;
    quemAbriu = document.activeElement;
    raiz.hidden = false;
    trava();
    gsap.killTweensOf([painel, veu]);
    gsap.set(painel, { x: 0 });
    gsap.fromTo(veu, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: 'n-out' });
    gsap.fromTo(painel, { xPercent: 100 }, { xPercent: 0, duration: 0.66, ease: 'n-out' });
    gsap.fromTo(painel.querySelectorAll('.sacola__topo, .sacola__frete, .item, .sacola__combina, .sacola__pe'), { opacity: 0, x: 24 },
      { opacity: 1, x: 0, duration: 0.6, ease: 'n-out', stagger: 0.045, delay: 0.12, clearProps: 'opacity,transform' });
    painel.focus({ preventScroll: true });
    document.addEventListener('keydown', teclado);
  }
  function fecha() {
    if (!aberta) return;
    aberta = false;
    document.removeEventListener('keydown', teclado);
    gsap.killTweensOf([painel, veu]);
    gsap.to(painel, { xPercent: 100, duration: 0.46, ease: 'n-in' });
    gsap.to(veu, {
      opacity: 0, duration: 0.42, ease: 'n-in',
      onComplete: () => { raiz.hidden = true; solta(); quemAbriu?.focus?.({ preventScroll: true }); },
    });
  }
  function teclado(e) {
    if (e.key === 'Escape') { e.preventDefault(); fecha(); return; }
    if (e.key !== 'Tab') return;
    const foco = [...painel.querySelectorAll('button, a[href], [tabindex="0"]')].filter((x) => !x.closest('[hidden]') && x.offsetParent !== null);
    if (!foco.length) return;
    const primeiro = foco[0], ultimo = foco[foco.length - 1];
    if (e.shiftKey && (document.activeElement === primeiro || document.activeElement === painel)) { e.preventDefault(); ultimo.focus(); }
    else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primeiro.focus(); }
  }

  raiz.addEventListener('click', (e) => {
    const alvo = e.target.closest('button, [data-fecha-sacola]');
    if (!alvo) return;
    if (alvo.hasAttribute('data-fecha-sacola')) { fecha(); return; }
    const li = alvo.closest('.item');
    if (!li) return;
    const chave = li.dataset.chave;
    const qtd = Number(li.dataset.qtd);
    if (alvo.hasAttribute('data-mais')) { muda(chave, qtd + 1); return; }
    const novaQtd = alvo.hasAttribute('data-remover') ? 0 : qtd - 1;
    if (novaQtd <= 0) {
      gsap.to(li, { height: 0, opacity: 0, paddingTop: 0, paddingBottom: 0, duration: 0.38, ease: 'n-in', onComplete: () => muda(chave, 0) });
      return;
    }
    muda(chave, novaQtd);
  });
  botaoSacola.addEventListener('click', abre);
  finalizar.addEventListener('click', (e) => { if (!cart.item_count) e.preventDefault(); });
  finalizar.dataset.label = 'Checkout';
  // voltou pelo botão "voltar" do navegador: o carrinho pode ter mudado
  addEventListener('pageshow', (e) => { if (e.persisted) recarrega(); });

  desenha();
  recarrega();
  return { adiciona, abre, fecha, recarrega };
}
