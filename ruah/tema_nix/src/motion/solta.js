// A camiseta solta (RUAH, sem prender a rolagem): quando a seção chega, a peça sobe girando de leve e pousa, as
// palavras acendem uma a uma e os rótulos pregam, tudo por tempo, uma vez. Depois a peça flutua devagar.
import { gsap, ScrollTrigger } from './ease.js';

export function solta() {
  const s = document.querySelector('.solta');
  if (!s) return;
  const peca = s.querySelector('.solta__peca');
  const palavras = [...s.querySelectorAll('.solta__frase .w')];
  const pinos = [...s.querySelectorAll('.pino')];
  const tudo = () => { palavras.forEach((p) => p.classList.add('is-aceso')); pinos.forEach((p) => p.classList.add('is-on')); };
  if (document.documentElement.classList.contains('reduzido')) { tudo(); return; }
  gsap.set(peca, { y: 120, rotation: -8, scale: 0.9, opacity: 0 });
  ScrollTrigger.create({
    trigger: s, start: 'top 65%', once: true,
    onEnter: () => {
      gsap.to(peca, { y: 0, rotation: 0, scale: 1, opacity: 1, duration: 1.3, ease: 'n-out',
        onComplete: () => gsap.to(peca, { y: -12, duration: 3, ease: 'sine.inOut', yoyo: true, repeat: -1 }) });
      palavras.forEach((p, i) => gsap.delayedCall(0.2 + i * 0.12, () => p.classList.add('is-aceso')));
      pinos.forEach((p, i) => gsap.delayedCall(1.1 + i * 0.2, () => p.classList.add('is-on')));
    },
  });
}
