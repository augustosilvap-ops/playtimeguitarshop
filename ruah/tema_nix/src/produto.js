// Página de produto (tema Shopify): tamanho, "Adicionar à sacola" com o cartão voando da foto até a sacola (carrinho
// real da Shopify), o índice das fotos acompanhando a rolagem, os cartões de "Combina com" (o mesmo hover de compra da
// home), a passagem entre páginas e o rodapé. Os dados vêm do JSON que a seção ruah-produto.liquid escreve.
import { gsap } from './motion/ease.js';
import { criarRolagem, irPara } from './motion/rolagem.js';
import { sacola as criaSacola } from './motion/sacola.js';
import { revelacoes } from './motion/revela.js';
import { colecao } from './motion/colecao.js';
import { rodape } from './motion/rodape.js';
import { listas } from './motion/lista.js';
import { passagem } from './motion/passagem.js';
import { consertaLinks } from './motion/paginas.js';
import { FUNDO } from './config.js';
import './motion/rolando.js';

const html = document.documentElement;
window.__nixViva = true;
requestAnimationFrame(() => requestAnimationFrame(() => html.classList.add('assentou')));
history.scrollRestoration = 'manual';

consertaLinks();
const lenis = criarRolagem();
const sacola = criaSacola();
revelacoes();
colecao({ sacola });
rodape();
listas();
passagem();

const $ = (s) => document.querySelector(s);
const dados = JSON.parse($('#produto-dados').textContent);
const fotos = () => [...document.querySelectorAll('[data-foto]')];
const botaoAdd = $('[data-adicionar]');
const dicaTam = $('[data-dica-tam]');
const tams = [...document.querySelectorAll('[data-tams] [data-tam]')];

setTimeout(() => html.classList.add('pdp-pronta'), html.classList.contains('chegando') ? 650 : 60);

// TAMANHO
let tamanho = null;
const marca = (b) => {
  tamanho = b.dataset.tam;
  tams.forEach((t) => { t.setAttribute('aria-checked', String(t === b)); t.tabIndex = t === b ? 0 : -1; });
  dicaTam.classList.remove('is-dica');
  const v = dados.tamanhos[tamanho];
  dicaTam.textContent = v && !v.disp ? `Tamanho ${tamanho} · esgotado` : `Tamanho ${tamanho}`;
};
tams.forEach((b, i) => {
  b.addEventListener('click', () => marca(b));
  b.addEventListener('keydown', (e) => {
    const p = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!p) return;
    e.preventDefault();
    const k = tams[(i + p + tams.length) % tams.length];
    k.focus();
    marca(k);
  });
});

// ADICIONAR
botaoAdd.addEventListener('click', () => {
  const v = tamanho ? dados.tamanhos[tamanho] : null;
  if (!v || !v.disp) {
    dicaTam.textContent = tamanho ? `Tamanho ${tamanho} esgotado · escolha outro` : 'Escolha o tamanho';
    dicaTam.classList.add('is-dica');
    gsap.fromTo(tams, { x: -5 }, { x: 0, duration: 0.7, ease: 'elastic.out(1, 0.32)', stagger: 0.035, clearProps: 'transform' });
    tams[0]?.focus({ preventScroll: true });
    return;
  }
  const primeira = fotos()[0];
  const r = primeira.getBoundingClientRect();
  const visivel = r.bottom > 80 && r.top < innerHeight;
  const de = visivel ? { x: r.left + r.width / 2, y: Math.max(120, Math.min(innerHeight - 80, r.top + r.height * 0.45)) } : (() => { const b = botaoAdd.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; })();
  sacola.adiciona({ variante: v.id, img: dados.foto, fundo: FUNDO[dados.handle] || '#e3ded3' }, { de });
});

// ÍNDICE DAS FOTOS: a foto mais à vista acende no índice; clicar leva até ela
const indice = [...document.querySelectorAll('[data-ir]')];
const vis = new Map();
const io = new IntersectionObserver((es) => {
  for (const e of es) vis.set(e.target, e.intersectionRatio);
  let melhor = null, mr = 0;
  for (const [f, r] of vis) if (r > mr) { mr = r; melhor = f; }
  if (melhor) indice.forEach((a) => a.classList.toggle('is-ativo', Number(a.dataset.ir) === Number(melhor.dataset.foto)));
}, { threshold: [0, 0.25, 0.5, 0.75, 1] });
fotos().forEach((f) => io.observe(f));
indice.forEach((a) => a.addEventListener('click', (e) => {
  e.preventDefault();
  const f = fotos()[Number(a.dataset.ir)];
  if (f) irPara(f.getBoundingClientRect().top + scrollY - 96, { dur: 1 });
}));

// BARRA FIXA (celular): aparece quando o botão principal sai da tela. Sem tamanho escolhido, volta até os tamanhos.
const fixo = $('[data-fixo]');
if (fixo) {
  const grupoTam = $('[data-tams]');
  let fixoVisivel = null, pedido = false;
  const confere = () => {
    pedido = false;
    const mostra = botaoAdd.getBoundingClientRect().bottom < 0;
    if (mostra === fixoVisivel) return;
    fixoVisivel = mostra;
    fixo.classList.toggle('is-visivel', mostra);
    fixo.setAttribute('aria-hidden', String(!mostra));
    fixo.querySelector('button').tabIndex = mostra ? 0 : -1;
  };
  addEventListener('scroll', () => { if (!pedido) { pedido = true; requestAnimationFrame(confere); } }, { passive: true });
  confere();
  $('[data-fixo-add]').addEventListener('click', () => {
    if (tamanho && dados.tamanhos[tamanho]?.disp) { botaoAdd.click(); return; }
    irPara(grupoTam.getBoundingClientRect().top + scrollY - 140, { dur: 0.8 });
    setTimeout(() => botaoAdd.click(), 450);
  });
}

// GALERIA (celular): os pontos acompanham a foto à vista
const galeria = $('[data-fotos]');
const pontos = [...document.querySelectorAll('.produto__pontos span')];
if (galeria && pontos.length) {
  let pf = false;
  galeria.addEventListener('scroll', () => {
    if (pf) return; pf = true;
    requestAnimationFrame(() => { pf = false; const i = Math.round(galeria.scrollLeft / galeria.clientWidth); pontos.forEach((p, k) => p.classList.toggle('is-ativo', k === i)); });
  }, { passive: true });
}
// "Tabela de medidas" ao lado do tamanho abre a aba das medidas
document.querySelector('[data-abre-medidas]')?.addEventListener('click', (e) => {
  const d = $('#medidas'); if (!d) return;
  e.preventDefault(); d.open = true;
  irPara(d.getBoundingClientRect().top + scrollY - 90, { dur: 0.8 });
});
