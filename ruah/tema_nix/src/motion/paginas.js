// Caminhos no tema Shopify: as fotos do tema moram todas soltas na pasta assets/ (window.RUAH.base é o endereço
// dela). caminho('img/x.webp') vira base + 'x.webp'. Endereços completos (fotos da Shopify) passam direto.
// consertaLinks() aponta para a home os links de seção (#colecao…) que não existem na página atual.
export const raiz = () => '/';
export const caminho = (rel) => {
  if (!rel) return '';
  if (/^(https?:|\/\/|\/|data:|blob:)/.test(rel)) return rel;
  return (window.RUAH?.base || '') + rel.replace(/^img\//, '');
};

export function consertaLinks() {
  for (const a of document.querySelectorAll('a[href]')) {
    const h = a.getAttribute('href');
    if (h.startsWith('#') && h.length > 1 && !document.getElementById(h.slice(1))) {
      a.setAttribute('href', `/${h}`);
      a.dataset.troca = '';
      a.dataset.label ||= 'RUAH';
    }
  }
}
