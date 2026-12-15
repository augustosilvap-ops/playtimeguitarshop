// Formulários de lista (drop e rodapé, em todas as páginas que têm rodapé): e-mail inválido treme, borda laranja e
// mensagem; enviado: "Na lista ✓" e o campo trava.
import { gsap } from './ease.js';

export function listas() {
  const ok = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
  for (const f of document.querySelectorAll('[data-lista]')) {
    const campo = f.querySelector('input');
    const msg = f.querySelector('[data-msg]');
    const txt = f.querySelector('.botao__txt');
    campo.addEventListener('input', () => { if (f.classList.contains('is-erro') && ok(campo.value.trim())) { f.classList.remove('is-erro'); msg.textContent = ''; } });
    f.addEventListener('submit', (e) => {
      if (f.classList.contains('is-ok')) { e.preventDefault(); return; }
      if (!ok(campo.value.trim())) {
        e.preventDefault();
        f.classList.add('is-erro');
        msg.textContent = 'Confira o e-mail: falta alguma coisa.';
        gsap.fromTo(f, { x: -6 }, { x: 0, duration: 0.6, ease: 'elastic.out(1, 0.3)', clearProps: 'transform' });
        campo.focus();
        return;
      }
      // válido: o formulário segue para a Shopify (lista de clientes com a tag newsletter)
      f.classList.remove('is-erro');
    });
  }
}
