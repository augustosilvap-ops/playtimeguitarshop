// "We carry / the spirit" (RUAH, sem prender a rolagem): quando a seção chega, a foto abre de uma faixa estreita até o
// quadro inteiro e as duas frases deslizam das bordas para o lugar, por tempo, uma vez. Rolagem livre.
import { gsap, ScrollTrigger } from './ease.js';

export function sobe() {
  const s = document.querySelector('.sobe');
  if (!s || document.documentElement.classList.contains('reduzido')) return;
  const janela = s.querySelector('.sobe__janela');
  const img = s.querySelector('.sobe__img');
  const a = [...s.querySelectorAll('.sobe__frase--a .l')];
  const b = [...s.querySelectorAll('.sobe__frase--b .l')];
  gsap.set(janela, { clipPath: 'inset(0 42% 0 42% round 24px)' });
  gsap.set(img, { scale: 1.15 });
  gsap.set(a, { x: -80, opacity: 0 });
  gsap.set(b, { x: 80, opacity: 0 });
  ScrollTrigger.create({
    trigger: s, start: 'top 70%', once: true,
    onEnter: () => {
      gsap.to(janela, { clipPath: 'inset(0 0% 0 0% round 24px)', duration: 1.4, ease: 'n-io' });
      gsap.to(img, { scale: 1, duration: 1.8, ease: 'n-out' });
      gsap.to(a, { x: 0, opacity: 1, duration: 1, ease: 'n-out', stagger: 0.035, delay: 0.5 });
      gsap.to(b, { x: 0, opacity: 1, duration: 1, ease: 'n-out', stagger: -0.035, delay: 0.5 });
    },
  });
}
