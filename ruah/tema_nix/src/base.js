// Páginas simples do tema (coleção, carrinho, páginas, busca, 404): rolagem da casa, sacola, cartões com compra
// rápida, rodapé e a passagem entre páginas.
import { criarRolagem } from './motion/rolagem.js';
import { scrollbar } from './motion/scrollbar.js';
import { sacola as criaSacola } from './motion/sacola.js';
import { revelacoes } from './motion/revela.js';
import { colecao } from './motion/colecao.js';
import { rodape } from './motion/rodape.js';
import { listas } from './motion/lista.js';
import { passagem } from './motion/passagem.js';
import { consertaLinks } from './motion/paginas.js';
import './motion/rolando.js';

const html = document.documentElement;
window.__nixViva = true;
requestAnimationFrame(() => requestAnimationFrame(() => html.classList.add('assentou')));
consertaLinks();
const lenis = criarRolagem();
scrollbar({ lenis });
const sacola = criaSacola();
revelacoes();
colecao({ sacola });
rodape();
listas();
passagem();
