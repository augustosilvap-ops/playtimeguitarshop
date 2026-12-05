import React from 'react';
import { AbsoluteFill, Audio, Easing, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { CINZEL7, CINZEL9, CG4I, CG3I } from './fontsRuah';

// RUAH · TV da feira — Natal na Contramão (1920×1080, loop de 24 s)
// Regras: estampas inteiras e sem nada por cima; peça preta em fundo bone, clara em fundo preto; tom premium.
const BLACK = '#080808';
const BONE = '#EEEAE1';
const GRAY = '#9A9893';
const TAUPE = '#B9A88C';
const DARKTXT = '#15120F';
const TITLE = 'Cinzel, serif';
const ITALIC = '"Cormorant Garamond", serif';
const FONT_CSS = `
@font-face{font-family:'Cinzel';font-weight:700;font-display:block;src:url(${CINZEL7}) format('truetype')}
@font-face{font-family:'Cinzel';font-weight:900;font-display:block;src:url(${CINZEL9}) format('truetype')}
@font-face{font-family:'Cormorant Garamond';font-style:italic;font-weight:400;font-display:block;src:url(${CG4I}) format('truetype')}
@font-face{font-family:'Cormorant Garamond';font-style:italic;font-weight:300;font-display:block;src:url(${CG3I}) format('truetype')}`;

export const RU_FPS = 30;
export const RU_TOTAL = 24;
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const soft = Easing.bezier(0.25, 0.1, 0.25, 1);
const rise = (v: number, a: number, d = 0.9) => {
  const p = interpolate(v, [a, a + d], [0, 1], { ...clamp, easing: soft });
  return { opacity: p, transform: `translateY(${(1 - p) * 26}px)`, filter: `blur(${(1 - p) * 8}px)` };
};
const win = (v: number, a: number, b: number, fi = 0.6, fo = 0.6) =>
  interpolate(v, [a, a + fi, b - fo, b], [0, 1, 1, 0], clamp);

const Grain: React.FC<{ o?: number }> = ({ o = 0.12 }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{
      pointerEvents: 'none', mixBlendMode: 'overlay', opacity: o,
      backgroundImage: `url(${staticFile(`grain${frame % 7}.png`)})`, backgroundSize: '540px 540px',
    }} />
  );
};

// 1 · Na contramão, aqui não tem Black Friday.
const S1: React.FC<{ v: number }> = ({ v }) => {
  const o = win(v, 0, 4.4, 0.01, 0.7);
  if (o <= 0) return null;
  const strike = interpolate(v, [2.5, 3.2], [0, 1], { ...clamp, easing: Easing.bezier(0.6, 0, 0.2, 1) });
  return (
    <AbsoluteFill style={{ background: BLACK, justifyContent: 'center', alignItems: 'center', opacity: o, transform: `scale(${1 + v * 0.006})` }}>
      <div style={{ fontFamily: ITALIC, fontStyle: 'italic', fontWeight: 400, fontSize: 84, color: TAUPE, ...rise(v, 0.3) }}>Na contramão,</div>
      <div style={{ fontFamily: TITLE, fontWeight: 900, fontSize: 112, letterSpacing: '0.06em', color: BONE, marginTop: 18, ...rise(v, 1.0) }}>AQUI NÃO TEM</div>
      <div style={{ position: 'relative', marginTop: 6, ...rise(v, 1.6) }}>
        <div style={{ fontFamily: TITLE, fontWeight: 900, fontSize: 150, letterSpacing: '0.04em', color: interpolate(strike, [0, 1], [1, 0.35]) > 0.6 ? BONE : GRAY, opacity: 1 - 0.55 * strike }}>BLACK FRIDAY.</div>
        <div style={{ position: 'absolute', left: -20, right: -20, top: '52%', height: 4, background: BONE, transformOrigin: 'left center', transform: `scaleX(${strike})` }} />
      </div>
      <Grain />
    </AbsoluteFill>
  );
};

// 2 · Mas, para comemorar o nascimento do Salvador...
const S2: React.FC<{ v: number }> = ({ v }) => {
  const o = win(v, 3.8, 9.0, 0.7, 0.7);
  if (o <= 0) return null;
  const glow = 0.55 + 0.25 * Math.sin((v - 4) * 1.6);
  return (
    <AbsoluteFill style={{ background: BLACK, justifyContent: 'center', alignItems: 'center', opacity: o, transform: `scale(${1 + (v - 3.8) * 0.006})` }}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 40% 45% at 50% 30%, rgba(238,234,225,${0.07 * glow}) 0%, transparent 70%)` }} />
      <Img src={staticFile('ruah/RUAH_simbolo_bone.png')} style={{ height: 150, marginBottom: 40, ...rise(v, 4.2, 1.2), opacity: rise(v, 4.2, 1.2).opacity * (0.75 + 0.25 * glow) }} />
      <div style={{ fontFamily: ITALIC, fontStyle: 'italic', fontWeight: 400, fontSize: 84, color: TAUPE, ...rise(v, 4.6) }}>Mas, para comemorar</div>
      <div style={{ fontFamily: TITLE, fontWeight: 900, fontSize: 128, letterSpacing: '0.05em', color: BONE, marginTop: 18, lineHeight: 1.05, textAlign: 'center', ...rise(v, 5.4, 1.1) }}>
        O NASCIMENTO<br />DO SALVADOR
      </div>
      <Grain />
    </AbsoluteFill>
  );
};

// 3 · As 4 peças
const PIECES: { img: string; name: string; dark: boolean }[] = [
  { img: '01_2', name: 'RUACH', dark: true },
  { img: '02_2', name: 'WE CARRY THE SPIRIT', dark: false },
  { img: '03_2', name: 'INVISÍVEL MOVE', dark: true },
  { img: '04_2', name: 'WHAT DO YOU CARRY?', dark: false },
];
const P0 = 8.6;
const PD = 2.1;

const Piece: React.FC<{ v: number; i: number }> = ({ v, i }) => {
  const a = P0 + i * PD;
  const b = a + PD + 0.35;
  const o = win(v, a - 0.05, b, 0.4, 0.4);
  if (o <= 0) return null;
  const p = PIECES[i];
  const bg = p.dark ? BONE : BLACK;          // peça preta no bone, clara no preto
  const fg = p.dark ? DARKTXT : BONE;
  const t = (v - a) / (PD + 0.35);
  const drift = interpolate(t, [0, 1], [80, -80]);
  return (
    <AbsoluteFill style={{ background: bg, opacity: o }}>
      {/* palavra gigante ao fundo, passando por trás do modelo */}
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', transform: `translateX(${drift}px)` }}>
        <div style={{ fontFamily: TITLE, fontWeight: 900, fontSize: 330, letterSpacing: '0.04em', whiteSpace: 'nowrap', color: fg, opacity: 0.07 }}>NATAL</div>
      </AbsoluteFill>
      {/* modelo (estampa inteira, nada por cima) */}
      <AbsoluteFill style={{ justifyContent: 'flex-end', alignItems: 'flex-start', paddingLeft: 210 }}>
        <Img src={staticFile(`ruah/${p.img}.png`)} style={{ height: 1180, transform: `scale(${1 + t * 0.03}) translateY(40px)`, transformOrigin: '50% 100%' }} />
      </AbsoluteFill>
      {/* texto à direita, fora da peça */}
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'flex-start', paddingLeft: 1130 }}>
        <div style={{ fontFamily: TITLE, fontWeight: 700, fontSize: 30, letterSpacing: '0.42em', color: p.dark ? '#6E675C' : GRAY, ...rise(v, a + 0.2, 0.7) }}>COLEÇÃO 001 · {String(i + 1).padStart(2, '0')}</div>
        <div style={{ fontFamily: TITLE, fontWeight: 900, fontSize: 76, lineHeight: 1.05, color: fg, marginTop: 18, maxWidth: 720, ...rise(v, a + 0.35, 0.8) }}>{p.name}</div>
        <div style={{ margin: '34px 0 28px', ...rise(v, a + 0.5, 0.7) }}><div style={{ width: 90, height: 2, background: fg, opacity: 0.5 }} /></div>
        <div style={{ fontFamily: ITALIC, fontStyle: 'italic', fontSize: 48, color: p.dark ? '#6E675C' : GRAY, textDecoration: 'line-through', ...rise(v, a + 0.6, 0.7) }}>de R$ 149,90</div>
        <div style={{ fontFamily: TITLE, fontWeight: 900, fontSize: 104, color: fg, ...rise(v, a + 0.7, 0.8) }}>R$ 119,90</div>
      </AbsoluteFill>
      <Grain o={0.08} />
    </AbsoluteFill>
  );
};

// 4 · Promoção de Natal R$ 119,90 + marca
const S4: React.FC<{ v: number }> = ({ v }) => {
  const a = P0 + 4 * PD - 0.05; // ≈ 16.95
  const o = win(v, a, RU_TOTAL, 0.6, 0.9);
  if (o <= 0) return null;
  const strike = interpolate(v, [a + 1.4, a + 1.9], [0, 1], { ...clamp, easing: soft });
  const brand = a + 3.4;
  return (
    <AbsoluteFill style={{ background: BLACK, justifyContent: 'center', alignItems: 'center', opacity: o }}>
      <div style={{ fontFamily: TITLE, fontWeight: 700, fontSize: 40, letterSpacing: '0.5em', color: TAUPE, ...rise(v, a + 0.3) }}>PROMOÇÃO DE NATAL</div>
      <div style={{ position: 'relative', marginTop: 26, ...rise(v, a + 0.7) }}>
        <span style={{ fontFamily: ITALIC, fontStyle: 'italic', fontSize: 54, color: GRAY }}>de R$ 149,90</span>
        <div style={{ position: 'absolute', left: -8, right: -8, top: '55%', height: 2, background: GRAY, transformOrigin: 'left', transform: `scaleX(${strike})` }} />
      </div>
      <div style={{ fontFamily: TITLE, fontWeight: 900, fontSize: 230, lineHeight: 1, color: BONE, marginTop: 6, ...rise(v, a + 1.0, 1.1) }}>R$ 119,90</div>
      <div style={{ fontFamily: ITALIC, fontStyle: 'italic', fontSize: 50, color: '#D9D4CA', marginTop: 10, ...rise(v, a + 1.7) }}>em todas as peças da Coleção 001</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 46, marginTop: 64, ...rise(v, brand, 1.0) }}>
        <Img src={staticFile('ruah/RUAH_logo_bone.png')} style={{ height: 76 }} />
        <div style={{ width: 1, height: 70, background: '#3A3835' }} />
        <div style={{ fontFamily: TITLE, fontWeight: 700, fontSize: 36, letterSpacing: '0.22em', color: BONE, lineHeight: 1.5 }}>
          USERUAH.COM<br /><span style={{ color: GRAY }}>@RUAHWEAR_</span>
        </div>
      </div>
      <div style={{ fontFamily: ITALIC, fontStyle: 'italic', fontWeight: 300, fontSize: 40, color: TAUPE, marginTop: 34, ...rise(v, brand + 0.5) }}>We carry the spirit.</div>
      <Grain />
    </AbsoluteFill>
  );
};

export const Ruah: React.FC = () => {
  const frame = useCurrentFrame();
  const v = frame / RU_FPS;
  return (
    <AbsoluteFill style={{ background: BLACK }}>
      <style>{FONT_CSS}</style>
      <S1 v={v} />
      <S2 v={v} />
      {PIECES.map((_, i) => <Piece key={i} v={v} i={i} />)}
      <S4 v={v} />
      <Audio src={staticFile('ruah/trilha.mp3')}
        volume={(fr) => interpolate(fr / RU_FPS, [0, 1.2, RU_TOTAL - 1.5, RU_TOTAL], [0, 0.7, 0.7, 0], clamp)} />
    </AbsoluteFill>
  );
};
