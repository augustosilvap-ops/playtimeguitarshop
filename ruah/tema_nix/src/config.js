// A loja como dado. Preços, variantes e estoque NÃO moram aqui: chegam da Shopify em window.RUAH (o layout
// theme.liquid escreve esse objeto a partir dos produtos reais). Aqui fica só o visual de cada camiseta no hero.

export const MARCA = {
  nome: 'RUAH',
  colecao: 'colecao-001-carry',
};

export const TAMANHOS = ['P', 'M', 'G', 'GG'];

// As quatro camisetas da Coleção 001 no hero, sem modelo, sobre fundos escuros (pedido do Augusto em 15/12: sem o
// bege no topo). As pretas ganham mais luz atrás para a silhueta aparecer.
export const CORES = [
  {
    id: 'ruach',
    handle: 'ruach',
    titulo: 'Ruach',
    cor: 'Preta',
    fundo: '#3a3632',
    tinta: '#eeeae1',
    neve: 0.35,
    img: 'img/hero-ruach.webp',
    mini: 'img/mini-ruach.webp',
    linha: ['Oversized · 100% algodão · feita no Brasil', 'Estampa grande nas costas · versículo por dentro'],
  },
  {
    id: 'spirit',
    handle: 'we-carry-the-spirit',
    titulo: 'We carry the spirit',
    cor: 'Off-white',
    fundo: '#0d0d0d',
    tinta: '#eeeae1',
    neve: 0.7,
    img: 'img/hero-spirit.webp',
    mini: 'img/mini-spirit.webp',
    linha: ['Oversized · 100% algodão · feita no Brasil', 'Gola canelada · etiqueta estampada que não coça'],
  },
  {
    id: 'invisivel',
    handle: 'invisivel-move',
    titulo: 'Invisível move',
    cor: 'Preta',
    fundo: '#2c2e30',
    tinta: '#eeeae1',
    neve: 0.45,
    img: 'img/hero-invisivel.webp',
    mini: 'img/mini-invisivel.webp',
    linha: ['Oversized · 100% algodão · feita no Brasil', 'Estampa em DTF · versículo por dentro'],
  },
  {
    id: 'carry',
    handle: 'what-do-you-carry',
    titulo: 'What do you carry?',
    cor: 'Branca',
    fundo: '#161412',
    tinta: '#eeeae1',
    neve: 0.7,
    img: 'img/hero-carry.webp',
    mini: 'img/mini-carry.webp',
    linha: ['Oversized · 100% algodão · feita no Brasil', 'Etiqueta da marca na barra · versículo por dentro'],
  },
];

// O fundo de cada camiseta nos cartões da sacola
export const FUNDO = Object.fromEntries(CORES.map((c) => [c.handle, c.fundo]));

// Os dados da Shopify (window.RUAH.produtos[handle]): preço em centavos, variantes por tamanho
export const shop = () => window.RUAH || { produtos: {}, base: '' };
export const produto = (handle) => shop().produtos[handle] || null;
export const variante = (handle, tam) => produto(handle)?.tamanhos?.[tam] || null;

export const real = (v) => 'R$ ' + v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const realCentavos = real;
export const centavos = (c) => real((c || 0) / 100);
export const precoDe = (handle) => { const p = produto(handle); return p ? centavos(p.preco) : ''; };
