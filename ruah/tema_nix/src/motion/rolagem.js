// Rolagem: a nativa do navegador (RUAH). Sem rolagem suave por cima (o Lenis deixava o site pesado e "mole"); o
// ScrollTrigger lê a posição nativa. irPara() usa o scroll suave do próprio navegador.
import { ScrollTrigger, REDUZIDO } from './ease.js';

let lenis = null;

export function criarRolagem() {
  ScrollTrigger.config({ ignoreMobileResize: true });
  return null;
}

export const rolagem = () => lenis;

/** leva a página até uma posição (px) com a curva da casa; sem Lenis, salta */
export function irPara(y, { imediato = false, dur = 1.3 } = {}) {
  const alvo = Math.max(0, Math.round(y));
  if (matchMedia('(hover: none)').matches) { scrollTo({ top: alvo, behavior: REDUZIDO || imediato ? 'instant' : 'smooth' }); return; }
  if (lenis && !imediato) lenis.scrollTo(alvo, { duration: dur, easing: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2) });
  else if (lenis) lenis.scrollTo(alvo, { immediate: true, force: true });
  else scrollTo({ top: alvo, behavior: REDUZIDO || imediato ? 'instant' : 'smooth' });
}

let travas = 0;
export function trava() { if (travas++ === 0) { document.documentElement.classList.add('travado'); lenis?.stop(); } }
export function solta() { if (travas > 0 && --travas === 0) { document.documentElement.classList.remove('travado'); lenis?.start(); } }
