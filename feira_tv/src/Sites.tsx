import React from 'react';
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { ANTON, BEBAS } from './fontsBS';
import { CINZEL7, CINZEL9, CG4I } from './fontsRuah';

// TV da feira · "A feira continua no site" — Brothers Supply + RUAH (1920×1080, loop de 30 s)
// Capturas reais de brotherssupply.com.br e useruah.com (seções com produto de exemplo foram cortadas).
export const ST_FPS = 30;
export const ST_TOTAL = 30;
const f = (s: number) => Math.round(s * ST_FPS);
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const outExpo = Easing.bezier(0.16, 1, 0.3, 1);
const inOut = Easing.bezier(0.65, 0, 0.35, 1);
const soft = Easing.bezier(0.25, 0.1, 0.25, 1);
const ease = (v: number, a: number, b: number, e = outExpo) => interpolate(v, [a, b], [0, 1], { ...clamp, easing: e });

const INK = '#0A0A0A';
const PAPER = '#F2EFE9';
const RED = '#D12B2B';
const BLACK = '#080808';
const BONE = '#EEEAE1';
const TAUPE = '#B9A88C';
const GRAY = '#9A9893';
const DISP = 'Anton, Impact, sans-serif';
const LABEL = '"Bebas Neue", sans-serif';
const TITLE = 'Cinzel, serif';
const ITALIC = '"Cormorant Garamond", serif';
const FONT_CSS = `@font-face{font-family:'Anton';font-display:block;src:url(${ANTON}) format('truetype')}
@font-face{font-family:'Bebas Neue';font-display:block;src:url(${BEBAS}) format('truetype')}
@font-face{font-family:'Cinzel';font-weight:700;font-display:block;src:url(${CINZEL7}) format('truetype')}
@font-face{font-family:'Cinzel';font-weight:900;font-display:block;src:url(${CINZEL9}) format('truetype')}
@font-face{font-family:'Cormorant Garamond';font-style:italic;font-weight:400;font-display:block;src:url(${CG4I}) format('truetype')}`;

const Grain: React.FC<{ o?: number }> = ({ o = 0.14 }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ pointerEvents: 'none', mixBlendMode: 'overlay', opacity: o, backgroundImage: `url(${staticFile(`grain${frame % 7}.png`)})`, backgroundSize: '540px 540px' }} />;
};

// rolagem com pausas: keyframes [tempo, topo em px css]
const scrollAt = (v: number, keys: [number, number][]) => {
  if (v <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    const [t0, y0] = keys[i];
    const [t1, y1] = keys[i + 1];
    if (v <= t1) return interpolate(v, [t0, t1], [y0, y1], { ...clamp, easing: inOut });
  }
  return keys[keys.length - 1][1];
};

// ---------- moldura de navegador ----------
const BW = 1180; // largura do conteúdo
const BH = 720;  // altura do conteúdo
const DESK_K = BW / 1440; // px css → px de tela
const Browser: React.FC<{ img: string; url: string; typed: number; top: number; dark: boolean }> = ({ img, url, typed, top, dark }) => {
  const shown = url.slice(0, Math.round(url.length * typed));
  const caret = typed < 1 || Math.floor(useCurrentFrame() / 15) % 2 === 0;
  return (
    <div style={{ width: BW, borderRadius: 18, overflow: 'hidden', background: dark ? '#1A1918' : '#E4E1DA', boxShadow: '0 50px 120px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.06)' }}>
      <div style={{ height: 56, display: 'flex', alignItems: 'center', padding: '0 22px', gap: 10 }}>
        {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => <div key={c} style={{ width: 14, height: 14, borderRadius: 7, background: c }} />)}
        <div style={{ marginLeft: 26, flex: 1, height: 34, borderRadius: 17, background: dark ? '#0E0D0C' : '#FFFFFF', display: 'flex', alignItems: 'center', padding: '0 18px', fontFamily: 'Helvetica, Arial, sans-serif', fontSize: 19, color: dark ? '#E9E5DC' : '#222' }}>
          <svg width="14" height="16" viewBox="0 0 14 16" style={{ marginRight: 12, opacity: 0.6 }}><rect x="1" y="7" width="12" height="9" rx="2" fill="currentColor" /><path d="M4 7V5a3 3 0 0 1 6 0v2" stroke="currentColor" strokeWidth="2" fill="none" /></svg>
          <span>{shown}</span>
          <span style={{ width: 2, height: 22, marginLeft: 2, background: caret ? (dark ? '#E9E5DC' : '#222') : 'transparent' }} />
        </div>
      </div>
      <div style={{ height: BH, overflow: 'hidden', position: 'relative', background: dark ? BLACK : '#fff' }}>
        <Img src={staticFile(img)} style={{ position: 'absolute', left: 0, top: -top * DESK_K, width: BW }} />
      </div>
    </div>
  );
};

// ---------- moldura de celular ----------
const PW = 330;
const PH = 700;
const MOB_K = PW / 390;
const Phone: React.FC<{ img: string; top: number }> = ({ img, top }) => (
  <div style={{ padding: 13, borderRadius: 58, background: '#111', boxShadow: '0 50px 110px rgba(0,0,0,0.6), inset 0 0 0 2px #333' }}>
    <div style={{ width: PW, height: PH, borderRadius: 46, overflow: 'hidden', position: 'relative', background: '#000' }}>
      <Img src={staticFile(img)} style={{ position: 'absolute', left: 0, top: -top * MOB_K, width: PW }} />
      <div style={{ position: 'absolute', top: 10, left: '50%', marginLeft: -55, width: 110, height: 32, borderRadius: 16, background: '#000' }} />
    </div>
  </div>
);

// ---------- 0 · Abertura ----------
const Intro: React.FC<{ v: number }> = ({ v }) => {
  if (v >= 3.2) return null;
  const o = interpolate(v, [0, 0.25, 2.75, 3.2], [0, 1, 1, 0], clamp);
  const a = ease(v, 0.2, 0.9);
  const b = ease(v, 0.7, 1.4);
  const line = ease(v, 1.1, 1.9, inOut);
  return (
    <AbsoluteFill style={{ background: INK, justifyContent: 'center', alignItems: 'center', opacity: o }}>
      <div style={{ fontFamily: LABEL, fontSize: 46, letterSpacing: '0.42em', color: '#8A8680', opacity: a, transform: `translateY(${(1 - a) * 30}px)` }}>A FEIRA CONTINUA</div>
      <div style={{ fontFamily: DISP, fontSize: 250, lineHeight: 1, color: PAPER, marginTop: 10, opacity: b, transform: `scale(${1.25 - 0.25 * b})` }}>NO SITE.</div>
      <div style={{ width: 620 * line, height: 6, background: RED, marginTop: 30 }} />
      <div style={{ display: 'flex', gap: 60, marginTop: 44, alignItems: 'center', opacity: ease(v, 1.6, 2.3) }}>
        <Img src={staticFile('bs2/logo_key.png')} style={{ height: 70 }} />
        <div style={{ width: 1, height: 60, background: '#444' }} />
        <Img src={staticFile('ruah/RUAH_logo_bone.png')} style={{ height: 56 }} />
      </div>
      <Grain o={0.2} />
    </AbsoluteFill>
  );
};

// ---------- 1 · Brothers Supply ----------
const BS_A = 2.9;
const BS_B = 15.2;
const BSScene: React.FC<{ v: number }> = ({ v }) => {
  if (v < BS_A || v >= BS_B) return null;
  const t = v - BS_A;
  const enter = ease(t, 0, 1.0);
  const exit = ease(v, BS_B - 0.6, BS_B, inOut);
  const typed = interpolate(t, [0.8, 2.0], [0, 1], clamp);
  // seções reais (topo css no recorte): hero 0 · good finds 968 · nova fase 2274 · escolha seu corre 3065 · garimpado 3864 · história 4819 · crédito 5347
  const deskTop = scrollAt(t, [[2.2, 0], [3.4, 968], [5.0, 2274], [6.6, 3065], [8.2, 3864], [9.8, 4819], [11.0, 5347]]);
  const mobTop = interpolate(t, [2.6, 11.6], [0, 4857], { ...clamp, easing: soft });
  const chip = ease(t, 3.0, 3.6);
  const chip2 = ease(t, 7.0, 7.6);
  return (
    <AbsoluteFill style={{ background: PAPER, overflow: 'hidden', transform: `translateX(${-exit * 1920}px)` }}>
      {/* palavra gigante ao fundo */}
      <div style={{ position: 'absolute', left: 0, top: 300, whiteSpace: 'nowrap', fontFamily: DISP, fontSize: 520, lineHeight: 1, color: INK, opacity: 0.05, transform: `translateX(${120 - t * 60}px)` }}>GOOD FINDS · BETTER STORIES ·</div>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 150, background: RED }} />
      {/* topo: logo + oferta */}
      <div style={{ position: 'absolute', left: 110, top: 38, display: 'flex', alignItems: 'center', gap: 22, opacity: enter }}>
        <Img src={staticFile('bs2/logo_crop.png')} style={{ height: 70, mixBlendMode: 'multiply' }} />
      </div>
      <div style={{ position: 'absolute', right: 110, top: 44, display: 'flex', gap: 16 }}>
        <div style={{ fontFamily: DISP, fontSize: 40, color: '#fff', background: RED, padding: '6px 22px', transform: `skewX(-9deg) translateY(${(1 - chip) * -40}px)`, opacity: chip }}>30% OFF NO PIX</div>
        <div style={{ fontFamily: DISP, fontSize: 40, color: '#fff', background: INK, padding: '6px 22px', transform: `skewX(-9deg) translateY(${(1 - chip2) * -40}px)`, opacity: chip2 }}>15% NO CARTÃO · ATÉ 10X</div>
      </div>
      {/* navegador */}
      <div style={{ position: 'absolute', left: 110, top: 142, transform: `perspective(2400px) rotateY(${(1 - enter) * 18 + 3}deg) translateY(${(1 - enter) * 160}px)`, transformOrigin: 'left center', opacity: enter }}>
        <Browser img="sites/bs_desk.jpg" url="brotherssupply.com.br" typed={typed} top={deskTop} dark={false} />
      </div>
      {/* celular */}
      <div style={{ position: 'absolute', left: 1430, top: 128, transform: `perspective(2400px) rotateY(${-6 - (1 - ease(t, 0.4, 1.5)) * 20}deg) translateY(${(1 - ease(t, 0.4, 1.5)) * 260 + Math.sin(t * 1.1) * 8}px)`, opacity: ease(t, 0.4, 1.2) }}>
        <Phone img="sites/bs_mob.jpg" top={mobTop} />
      </div>
      {/* rodapé: URL */}
      <div style={{ position: 'absolute', left: 110, bottom: 22, fontFamily: DISP, fontSize: 92, lineHeight: 1, color: '#fff', transform: `skewX(-9deg)`, opacity: ease(t, 1.6, 2.2), letterSpacing: '0.01em' }}>
        BROTHERSSUPPLY.COM.BR
      </div>
      <div style={{ position: 'absolute', right: 110, bottom: 52, fontFamily: LABEL, fontSize: 40, letterSpacing: '0.2em', color: '#fff', opacity: ease(t, 2.0, 2.6) }}>NOVOS · SEMINOVOS · GARIMPO</div>
      <Grain o={0.14} />
    </AbsoluteFill>
  );
};

// ---------- 2 · RUAH ----------
const RU_A = 14.6;
const RU_B = 26.8;
const RUScene: React.FC<{ v: number }> = ({ v }) => {
  if (v < RU_A || v >= RU_B) return null;
  const t = v - RU_A;
  const o = interpolate(v, [RU_A, RU_A + 0.6, RU_B - 0.8, RU_B], [0, 1, 1, 0], clamp);
  const enter = ease(t, 0.3, 1.8, soft);
  const typed = interpolate(t, [1.2, 2.4], [0, 1], clamp);
  // hero 0 · a coleção 1118 · quatro peças 4224 · lookbook 5255 · manifesto 6290 · final 10417
  const deskTop = scrollAt(t, [[2.6, 0], [4.2, 1118], [6.4, 4224], [8.2, 5255], [9.8, 6290], [11.4, 10417 - 300]]);
  const mobTop = interpolate(t, [3.0, 11.8], [0, 5600], { ...clamp, easing: soft });
  const promo = ease(t, 4.0, 5.2, soft);
  return (
    <AbsoluteFill style={{ background: BLACK, opacity: o, overflow: 'hidden' }}>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse 55% 50% at 40% 45%, rgba(238,234,225,0.07) 0%, transparent 70%)' }} />
      <div style={{ position: 'absolute', left: 0, top: 330, whiteSpace: 'nowrap', fontFamily: TITLE, fontWeight: 900, fontSize: 360, color: BONE, opacity: 0.04, transform: `translateX(${-t * 30}px)` }}>WE CARRY THE SPIRIT</div>
      {/* topo */}
      <div style={{ position: 'absolute', left: 110, top: 46, opacity: enter }}>
        <Img src={staticFile('ruah/RUAH_logo_bone.png')} style={{ height: 54 }} />
      </div>
      <div style={{ position: 'absolute', right: 110, top: 44, textAlign: 'right', opacity: promo, transform: `translateY(${(1 - promo) * -20}px)` }}>
        <div style={{ fontFamily: TITLE, fontWeight: 700, fontSize: 22, letterSpacing: '0.45em', color: TAUPE }}>PROMOÇÃO DE NATAL</div>
        <div style={{ fontFamily: TITLE, fontWeight: 900, fontSize: 46, color: BONE, marginTop: 4 }}>
          <span style={{ fontFamily: ITALIC, fontStyle: 'italic', fontWeight: 400, fontSize: 30, color: GRAY, textDecoration: 'line-through', marginRight: 16 }}>R$ 149,90</span>R$ 119,90
        </div>
      </div>
      {/* navegador */}
      <div style={{ position: 'absolute', left: 110, top: 142, opacity: enter, transform: `perspective(2400px) rotateY(${3 + (1 - enter) * 6}deg) translateY(${(1 - enter) * 50}px) scale(${0.98 + 0.02 * enter})`, transformOrigin: 'left center', filter: `blur(${(1 - enter) * 10}px)` }}>
        <Browser img="sites/ruah_desk.jpg" url="useruah.com" typed={typed} top={deskTop} dark />
      </div>
      {/* celular */}
      <div style={{ position: 'absolute', left: 1430, top: 128, opacity: ease(t, 0.9, 2.4, soft), transform: `perspective(2400px) rotateY(-6deg) translateY(${(1 - ease(t, 0.9, 2.4, soft)) * 60 + Math.sin(t * 0.8) * 6}px)` }}>
        <Phone img="sites/ruah_mob.jpg" top={mobTop} />
      </div>
      {/* rodapé */}
      <div style={{ position: 'absolute', left: 110, right: 110, bottom: 36, display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', opacity: ease(t, 2.0, 3.2, soft) }}>
        <div style={{ fontFamily: TITLE, fontWeight: 900, fontSize: 64, letterSpacing: '0.14em', color: BONE }}>USERUAH.COM</div>
        <div style={{ fontFamily: ITALIC, fontStyle: 'italic', fontSize: 40, color: TAUPE }}>We carry the spirit.</div>
      </div>
      <Grain o={0.1} />
    </AbsoluteFill>
  );
};

// ---------- 3 · Fechamento ----------
const OUT_A = 26.3;
const Outro: React.FC<{ v: number }> = ({ v }) => {
  if (v < OUT_A) return null;
  const t = v - OUT_A;
  const o = interpolate(v, [OUT_A, OUT_A + 0.5, ST_TOTAL - 0.6, ST_TOTAL], [0, 1, 1, 0], clamp);
  const l = ease(t, 0.1, 0.9);
  const r = ease(t, 0.4, 1.3, soft);
  return (
    <AbsoluteFill style={{ background: INK, opacity: o, flexDirection: 'row' }}>
      <div style={{ flex: 1, background: RED, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', transform: `translateY(${(1 - l) * -1080}px)` }}>
        <Img src={staticFile('bs2/logo_key.png')} style={{ height: 150 }} />
        <div style={{ fontFamily: DISP, fontSize: 76, color: '#fff', marginTop: 44, transform: 'skewX(-9deg)' }}>BROTHERSSUPPLY.COM.BR</div>
        <div style={{ fontFamily: LABEL, fontSize: 40, letterSpacing: '0.2em', color: '#fff', opacity: 0.9, marginTop: 12 }}>30% OFF NO PIX · 15% NO CARTÃO EM ATÉ 10X</div>
      </div>
      <div style={{ flex: 1, background: BLACK, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', opacity: r }}>
        <Img src={staticFile('ruah/RUAH_logo_bone.png')} style={{ height: 120, filter: `blur(${(1 - r) * 8}px)` }} />
        <div style={{ fontFamily: TITLE, fontWeight: 900, fontSize: 64, letterSpacing: '0.14em', color: BONE, marginTop: 48 }}>USERUAH.COM</div>
        <div style={{ fontFamily: TITLE, fontWeight: 700, fontSize: 26, letterSpacing: '0.4em', color: TAUPE, marginTop: 18 }}>PROMOÇÃO DE NATAL · R$ 119,90</div>
      </div>
      <Grain o={0.14} />
    </AbsoluteFill>
  );
};

export const Sites: React.FC = () => {
  const frame = useCurrentFrame();
  const v = frame / ST_FPS;
  return (
    <AbsoluteFill style={{ background: INK }}>
      <style>{FONT_CSS}</style>
      <Intro v={v} />
      <RUScene v={v} />
      <BSScene v={v} />
      <Outro v={v} />
      <Audio src={staticFile('bs/bgm.mp3')} volume={(fr) => interpolate(fr / ST_FPS, [0, 0.4, 14.2, 15.6], [0, 0.75, 0.75, 0], clamp)} />
      <Sequence from={f(14.4)}>
        <Audio src={staticFile('ruah/trilha.mp3')} volume={(fr) => interpolate(fr / ST_FPS + 14.4, [14.4, 15.6, 28.8, ST_TOTAL], [0, 0.75, 0.75, 0], clamp)} />
      </Sequence>
      <Sequence from={f(BS_A + 0.8)} durationInFrames={f(1.3)}><Audio src={staticFile('bs/typewriter-hit-hard.mp3')} volume={0.35} /></Sequence>
      <Sequence from={f(1.0)} durationInFrames={f(1.5)}><Audio src={staticFile('bs/impact-cine-big.mp3')} volume={0.6} /></Sequence>
      <Sequence from={f(BS_B - 0.6)} durationInFrames={f(1.5)}><Audio src={staticFile('bs/whoosh-big.mp3')} volume={0.5} /></Sequence>
      <Sequence from={f(OUT_A)} durationInFrames={f(1.5)}><Audio src={staticFile('bs/swoosh-quick.mp3')} volume={0.5} /></Sequence>
    </AbsoluteFill>
  );
};
