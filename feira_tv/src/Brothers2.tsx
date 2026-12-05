import React from 'react';
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { ANTON, BEBAS } from './fontsBS';

// Brothers Supply · TV da feira v2 (1920×1080, loop de 40 s) — logo, lupa, tênis, etiqueta, letreiro, artes
const INK = '#0A0A0A';
const PAPER = '#F2EFE9';
const RED = '#D12B2B';
const RED2 = '#FF2A2A';
const DISP = 'Anton, Impact, sans-serif';
const LABEL = '"Bebas Neue", sans-serif';
const FONT_CSS = `@font-face{font-family:'Anton';font-display:block;src:url(${ANTON}) format('truetype')}@font-face{font-family:'Bebas Neue';font-display:block;src:url(${BEBAS}) format('truetype')}`;

export const B2_FPS = 30;
export const B2_TOTAL = 40;
const f = (s: number) => Math.round(s * B2_FPS);
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const outExpo = Easing.bezier(0.16, 1, 0.3, 1);
const inOut = Easing.bezier(0.65, 0, 0.35, 1);
const ease = (v: number, a: number, b: number, e = outExpo) => interpolate(v, [a, b], [0, 1], { ...clamp, easing: e });
const slam = (v: number, at: number, from = 1.6) => {
  const p = ease(v, at, at + 0.24);
  return { transform: `scale(${from + (1 - from) * p})`, opacity: interpolate(v, [at, at + 0.06], [0, 1], clamp) };
};
const shakeT = (v: number, at: number, amp: number) => {
  const d = (v - at) * B2_FPS;
  if (d < 0 || d > 9) return '';
  const k = amp * (1 - d / 9);
  return `translate(${Math.sin(d * 12.9898) * k}px,${Math.cos(d * 78.233) * k}px)`;
};
const win = (v: number, a: number, b: number) => v >= a && v < b;
const italic = 'skewX(-9deg)';

// ---------- peças visuais ----------
const Grain: React.FC<{ o?: number }> = ({ o = 0.2 }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ pointerEvents: 'none', mixBlendMode: 'overlay', opacity: o, backgroundImage: `url(${staticFile(`grain${frame % 7}.png`)})`, backgroundSize: '540px 540px' }} />;
};

const Sparkle: React.FC<{ v: number; at: number; x: number; y: number; s?: number; color?: string }> = ({ v, at, x, y, s = 60, color = RED2 }) => {
  const p = ease(v, at, at + 0.35, Easing.bezier(0.34, 1.56, 0.64, 1));
  if (p <= 0) return null;
  const tw = 0.85 + 0.15 * Math.sin((v - at) * 5 + x);
  return (
    <svg style={{ position: 'absolute', left: x - s, top: y - s, width: s * 2, height: s * 2, overflow: 'visible', filter: `drop-shadow(0 0 ${s * 0.25}px ${color})` }} viewBox="-1 -1 2 2">
      <path d="M0,-1 C0.1,-0.1 0.1,-0.1 1,0 C0.1,0.1 0.1,0.1 0,1 C-0.1,0.1 -0.1,0.1 -1,0 C-0.1,-0.1 -0.1,-0.1 0,-1Z"
        fill={color} transform={`scale(${p * tw}) rotate(${(1 - p) * 90 + (v - at) * 8})`} />
    </svg>
  );
};

const Orbit: React.FC<{ v: number; at: number; cx: number; cy: number; rx: number; ry: number; rot?: number; w?: number; dur?: number }> = ({ v, at, cx, cy, rx, ry, rot = -12, w = 7, dur = 0.9 }) => {
  const p = ease(v, at, at + dur, inOut);
  const len = Math.PI * (3 * (rx + ry) - Math.sqrt((3 * rx + ry) * (rx + 3 * ry)));
  return (
    <svg style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, overflow: 'visible', filter: `drop-shadow(0 0 10px ${RED})` }}>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={RED2} strokeWidth={w} strokeLinecap="round"
        strokeDasharray={len} strokeDashoffset={len * (1 - p)} transform={`rotate(${rot} ${cx} ${cy})`} />
    </svg>
  );
};

const Logo: React.FC<{ h: number; style?: React.CSSProperties }> = ({ h, style }) => (
  <Img src={staticFile('bs2/logo_key.png')} style={{ height: h, ...style }} />
);

// ---------- S1 · logo com órbita e brilhos ----------
const S1: React.FC<{ v: number }> = ({ v }) => {
  if (!win(v, 0, 4.6)) return null;
  const p = ease(v, 0.35, 0.9);
  const flash = interpolate(v, [0.35, 0.4, 0.75], [0, 0.6, 0], clamp);
  const out = ease(v, 4.2, 4.6, Easing.in(Easing.cubic));
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 60% 55% at 50% 50%, #1d0d0d 0%, ${INK} 70%)`, opacity: 1 - out }}>
      <Orbit v={v} at={0.1} cx={960} cy={540} rx={760} ry={250} rot={-10} w={8} dur={1.0} />
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', transform: `scale(${(0.86 + 0.14 * p) * (1 + (v - 0.9) * 0.01)}) ${shakeT(v, 0.4, 10)}`, opacity: p }}>
        <Logo h={470} />
      </AbsoluteFill>
      <Sparkle v={v} at={0.9} x={300} y={330} s={70} />
      <Sparkle v={v} at={1.1} x={1640} y={760} s={80} />
      <Sparkle v={v} at={1.3} x={1530} y={280} s={45} />
      <Sparkle v={v} at={1.5} x={420} y={800} s={50} />
      <AbsoluteFill style={{ background: '#fff', opacity: flash, mixBlendMode: 'screen' }} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- S2 · a lupa garimpa a oferta ----------
const LENS_PATH: [number, number, number][] = [ // [tempo, x, y]
  [4.6, -260, 760], [5.6, 470, 420], [6.6, 1380, 700], [7.5, 1460, 380], [8.4, 760, 560],
];
const lensAt = (v: number) => {
  for (let i = 0; i < LENS_PATH.length - 1; i++) {
    const [t0, x0, y0] = LENS_PATH[i];
    const [t1, x1, y1] = LENS_PATH[i + 1];
    if (v <= t1) {
      const p = interpolate(v, [t0, t1], [0, 1], { ...clamp, easing: inOut });
      return { x: x0 + (x1 - x0) * p, y: y0 + (y1 - y0) * p };
    }
  }
  const l = LENS_PATH[LENS_PATH.length - 1];
  return { x: l[1], y: l[2] };
};

const OfferText: React.FC<{ outline?: boolean }> = ({ outline }) => (
  <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
    <div style={{ transform: italic, textAlign: 'center' }}>
      <div style={{ fontFamily: DISP, fontSize: 380, lineHeight: 0.86, color: outline ? 'transparent' : PAPER, WebkitTextStroke: outline ? '3px rgba(242,239,233,.28)' : undefined }}>30% OFF</div>
      <div style={{ fontFamily: DISP, fontSize: 300, lineHeight: 0.9, color: outline ? 'transparent' : RED2, WebkitTextStroke: outline ? '3px rgba(255,42,42,.35)' : undefined }}>NO PIX</div>
    </div>
  </AbsoluteFill>
);

const LensSvg: React.FC<{ r: number }> = ({ r }) => (
  <svg width={r * 4} height={r * 4} viewBox={`${-r * 2} ${-r * 2} ${r * 4} ${r * 4}`} style={{ position: 'absolute', left: -r * 2, top: -r * 2, overflow: 'visible', filter: 'drop-shadow(0 18px 30px rgba(0,0,0,.6))' }}>
    <g transform="rotate(45)">
      <rect x={r * 0.98} y={-r * 0.13} width={r * 0.95} height={r * 0.26} rx={r * 0.1} fill="#1b1b1b" stroke={PAPER} strokeWidth={6} />
      <rect x={r * 0.98} y={-r * 0.06} width={r * 0.95} height={r * 0.06} fill={RED} />
    </g>
    <circle r={r} fill="none" stroke={PAPER} strokeWidth={r * 0.11} />
    <circle r={r * 0.93} fill="none" stroke={RED2} strokeWidth={5} />
    <path d={`M ${-r * 0.62} ${-r * 0.42} A ${r * 0.75} ${r * 0.75} 0 0 1 ${-r * 0.1} ${-r * 0.74}`} stroke="rgba(255,255,255,.55)" strokeWidth={10} fill="none" strokeLinecap="round" />
  </svg>
);

const S2: React.FC<{ v: number }> = ({ v }) => {
  if (!win(v, 4.4, 11.2)) return null;
  const { x, y } = lensAt(v);
  const r = interpolate(v, [9.3, 10.1], [190, 1500], { ...clamp, easing: Easing.in(Easing.cubic) });
  const lensFade = interpolate(v, [9.6, 9.95], [1, 0], clamp);
  const lab = ease(v, 4.9, 5.4);
  const inP = interpolate(v, [4.4, 4.7], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: INK, opacity: inP }}>
      {/* fundo: arte desfocada e escura */}
      <AbsoluteFill style={{ backgroundImage: `url(${staticFile('bs2/banner_pix.jpg')})`, backgroundSize: 'cover', filter: 'blur(22px) brightness(.28) saturate(.6)', transform: 'scale(1.1)' }} />
      <OfferText outline />
      {/* dentro da lente: nítido e ampliado */}
      <AbsoluteFill style={{ clipPath: `circle(${r * 0.93}px at ${x}px ${y}px)` }}>
        <AbsoluteFill style={{ background: '#140808' }} />
        <AbsoluteFill style={{ transform: `scale(${interpolate(r, [190, 1500], [1.22, 1])})`, transformOrigin: `${x}px ${y}px` }}>
          <OfferText />
        </AbsoluteFill>
      </AbsoluteFill>
      <div style={{ position: 'absolute', left: x, top: y, opacity: lensFade }}><LensSvg r={190} /></div>
      <AbsoluteFill style={{ alignItems: 'center', paddingTop: 70, opacity: lab * lensFade }}>
        <div style={{ fontFamily: DISP, fontSize: 64, color: PAPER, background: RED, padding: '10px 36px 2px', transform: italic }}>OFERTA ESPECIAL DE FEIRA</div>
      </AbsoluteFill>
      <Sparkle v={v} at={10.1} x={360} y={250} s={70} />
      <Sparkle v={v} at={10.25} x={1580} y={850} s={80} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- S3 · tênis herói 30% ----------
const S3: React.FC<{ v: number }> = ({ v }) => {
  if (!win(v, 11.0, 17.3)) return null;
  const at = 11.1;
  const shoe = ease(v, at, at + 0.7);
  const float = Math.sin((v - at) * 2.2) * 14;
  const t1 = slam(v, at + 0.45, 1.5);
  const t2 = ease(v, at + 0.8, at + 1.2);
  const out = ease(v, 16.9, 17.3, Easing.in(Easing.cubic));
  const lines = (v - at) * 900;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 70% 80% at 70% 50%, ${RED2} 0%, ${RED} 45%, #7a0f0f 100%)`, transform: `${shakeT(v, at + 0.45, 12)} translateX(${-out * 1920}px)` }}>
      {/* linhas de velocidade */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} style={{ position: 'absolute', top: 140 + i * 150, left: ((lines * (1 + i * 0.2) + i * 400) % 2600) - 600, width: 380 + i * 40, height: 6, background: 'rgba(255,255,255,.18)', transform: 'skewX(-30deg)' }} />
      ))}
      <AbsoluteFill style={{ justifyContent: 'center', paddingLeft: 110 }}>
        <div style={{ transform: italic }}>
          <div style={{ fontFamily: DISP, fontSize: 330, lineHeight: 0.85, color: PAPER, textShadow: '0 14px 0 rgba(0,0,0,.25)', ...t1 }}>30%</div>
          <div style={{ fontFamily: DISP, fontSize: 150, lineHeight: 0.9, color: INK, opacity: t2, transform: `translateX(${(1 - t2) * -80}px)` }}>OFF NO PIX</div>
          <div style={{ marginTop: 26, display: 'inline-block', fontFamily: LABEL, fontSize: 54, letterSpacing: '0.24em', color: PAPER, background: INK, padding: '10px 28px 4px', opacity: ease(v, at + 1.3, at + 1.7) }}>GOOD FINDS. BETTER STORIES.</div>
        </div>
      </AbsoluteFill>
      <div style={{
        position: 'absolute', right: 40, top: 180 + float,
        transform: `translateX(${(1 - shoe) * 900}px) rotate(${-24 + 18 * shoe + Math.sin((v - at) * 1.3) * 2}deg) scale(${0.8 + 0.2 * shoe})`,
        filter: 'drop-shadow(0 40px 40px rgba(0,0,0,.45))',
      }}>
        <Img src={staticFile('bs2/tenis_pix.png')} style={{ width: 900 }} />
      </div>
      <Sparkle v={v} at={at + 0.7} x={1150} y={190} s={60} color={PAPER} />
      <Sparkle v={v} at={at + 0.9} x={1820} y={880} s={70} color={PAPER} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- S4 · etiqueta balançando 15% ----------
const S4: React.FC<{ v: number }> = ({ v }) => {
  if (!win(v, 16.9, 23.3)) return null;
  const at = 17.1;
  const d = Math.max(0, v - at);
  const swing = 26 * Math.exp(-d * 1.3) * Math.cos(d * 5.2) * (v >= at ? 1 : 0);
  const drop = ease(v, at - 0.15, at + 0.35, Easing.bezier(0.34, 1.4, 0.64, 1));
  const x10 = slam(v, at + 1.2, 1.8);
  const shoe = ease(v, at + 0.5, at + 1.2);
  const spin = (v - at) * 40;
  const inP = interpolate(v, [16.9, 17.3], [0, 1], { ...clamp, easing: outExpo });
  const out = ease(v, 22.9, 23.3, Easing.in(Easing.cubic));
  return (
    <AbsoluteFill style={{ background: INK, transform: `translateX(${(1 - inP) * 1920 - out * 0}px) scale(${1 - out * 0.1})`, opacity: 1 - out, ...{} }}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 50% 60% at 72% 60%, #2a1010 0%, transparent 70%)` }} />
      {/* etiqueta */}
      <div style={{ position: 'absolute', left: 230, top: -20, transformOrigin: '170px 0px', transform: `translateY(${(drop - 1) * 700}px) rotate(${swing}deg)` }}>
        <div style={{ width: 4, height: 150, background: PAPER, marginLeft: 168 }} />
        <div style={{
          width: 720, padding: '60px 40px 46px', background: RED, marginLeft: -190, borderRadius: 18, position: 'relative',
          clipPath: 'polygon(28% 0, 72% 0, 100% 14%, 100% 100%, 0 100%, 0 14%)', boxShadow: '0 30px 60px rgba(0,0,0,.5)',
        }}>
          <div style={{ position: 'absolute', left: '50%', top: 34, width: 34, height: 34, marginLeft: -17, borderRadius: 17, background: INK }} />
          <div style={{ fontFamily: DISP, fontSize: 250, lineHeight: 0.9, color: PAPER, textAlign: 'center', marginTop: 40, transform: italic }}>15%</div>
          <div style={{ fontFamily: DISP, fontSize: 96, lineHeight: 1, color: INK, textAlign: 'center', whiteSpace: 'nowrap', transform: italic }}>OFF NO CARTÃO</div>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 150, top: 840, ...x10, opacity: v >= at + 1.2 ? x10.opacity : 0 }}>
        <div style={{ fontFamily: DISP, fontSize: 130, color: PAPER, background: RED2, padding: '6px 40px 0', transform: `${italic} rotate(-3deg)`, boxShadow: '0 14px 0 rgba(0,0,0,.4)' }}>EM ATÉ 10X</div>
      </div>
      {/* tênis no pedestal com órbita girando */}
      <div style={{ position: 'absolute', left: 1000, top: 200, width: 860, height: 760 }}>
        <svg width={860} height={760} style={{ position: 'absolute', overflow: 'visible', filter: `drop-shadow(0 0 10px ${RED})` }}>
          <ellipse cx={430} cy={470} rx={420} ry={120} fill="none" stroke={RED2} strokeWidth={6} strokeDasharray="1400 1200" strokeDashoffset={-spin * 20} transform="rotate(-8 430 470)" opacity={shoe} />
        </svg>
        <Img src={staticFile('bs2/tenis_cartao.png')} style={{
          position: 'absolute', left: 60, top: 60, width: 760,
          transform: `translateY(${(1 - shoe) * 500 + Math.sin((v - at) * 2) * 12}px) rotate(${(1 - shoe) * 20}deg)`, opacity: shoe,
          filter: 'drop-shadow(0 40px 36px rgba(0,0,0,.7))',
        }} />
      </div>
      <Sparkle v={v} at={at + 1.0} x={1800} y={230} s={60} />
      <Sparkle v={v} at={at + 1.4} x={1050} y={900} s={50} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- S5 · letreiro em faixas cruzadas + tênis virando ----------
const Band: React.FC<{ v: number; y: number; rot: number; bg: string; fg: string; text: string; speed: number }> = ({ v, y, rot, bg, fg, text, speed }) => {
  const row = Array(8).fill(text).join('   •   ');
  const x = -((v * speed) % 1600);
  return (
    <div style={{ position: 'absolute', left: -400, top: y, width: 2800, height: 170, background: bg, transform: `rotate(${rot}deg)`, overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,.45)' }}>
      <div style={{ whiteSpace: 'nowrap', fontFamily: DISP, fontSize: 120, lineHeight: '178px', color: fg, transform: `translateX(${x}px) ${italic}` }}>{row}</div>
    </div>
  );
};

const S5: React.FC<{ v: number }> = ({ v }) => {
  if (!win(v, 23.0, 29.4)) return null;
  const inP = ease(v, 23.0, 23.5);
  const out = ease(v, 29.0, 29.4, Easing.in(Easing.cubic));
  const flipT = v - 24.0;
  const ry = interpolate(flipT, [0, 0.6, 2.4, 3.0], [90, 0, 0, -90], clamp);
  const which = v < 27.0 ? 'tenis_pix' : 'tenis_cartao';
  const ry2 = v < 27.0 ? ry : interpolate(v - 27.0, [0, 0.6], [90, 0], clamp);
  return (
    <AbsoluteFill style={{ background: INK, clipPath: `inset(${(1 - inP) * 50}% 0 ${(1 - inP) * 50}% 0)`, opacity: 1 - out }}>
      <Band v={v} y={190} rot={-7} bg={RED} fg={PAPER} text="SNEAKERS • CONFECÇÃO • ACESSÓRIOS" speed={420} />
      <Band v={-v} y={700} rot={6} bg={PAPER} fg={INK} text="NOVOS E SEMINOVOS • 30% NO PIX • 15% NO CARTÃO" speed={360} />
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', perspective: 1400 }}>
        <div style={{ transform: `rotateY(${ry2}deg) translateY(${Math.sin(v * 2.4) * 16}px)`, filter: 'drop-shadow(0 40px 40px rgba(0,0,0,.8))' }}>
          <Img src={staticFile(`bs2/${which}.png`)} style={{ width: 760 }} />
        </div>
      </AbsoluteFill>
      <Sparkle v={v} at={24.4} x={640} y={330} s={60} />
      <Sparkle v={v} at={27.4} x={1300} y={760} s={60} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- S6 · as artes oficiais em movimento ----------
const S6: React.FC<{ v: number }> = ({ v }) => {
  if (!win(v, 29.0, 36.4)) return null;
  const a = interpolate(v, [29.0, 29.4], [0, 1], clamp);
  const second = interpolate(v, [32.6, 33.0], [0, 1], clamp);
  const kb1 = interpolate(v, [29, 33], [1.0, 1.08], clamp);
  const kb2 = interpolate(v, [32.6, 36.4], [1.08, 1.0], clamp);
  const sweep = (t0: number) => interpolate(v, [t0, t0 + 0.9], [-40, 140], clamp);
  const out = ease(v, 36.0, 36.4);
  const flash = Math.max(interpolate(v, [29.0, 29.05, 29.35], [0, 0.7, 0], clamp), interpolate(v, [32.6, 32.65, 32.95], [0, 0.7, 0], clamp));
  const Banner = ({ src, k, s }: { src: string; k: number; s: number }) => (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <Img src={staticFile(`bs2/${src}`)} style={{ width: 1920, height: 1080, objectFit: 'cover', transform: `scale(${k})` }} />
      <AbsoluteFill style={{ background: `linear-gradient(105deg, transparent ${s - 12}%, rgba(255,255,255,.22) ${s}%, transparent ${s + 12}%)`, mixBlendMode: 'screen' }} />
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill style={{ background: INK, opacity: a * (1 - out) }}>
      <Banner src="banner_pix.jpg" k={kb1} s={sweep(29.6)} />
      <AbsoluteFill style={{ opacity: second }}><Banner src="banner_cartao.jpg" k={kb2} s={sweep(33.2)} /></AbsoluteFill>
      <Sparkle v={v} at={29.5} x={120} y={410} s={55} />
      <Sparkle v={v} at={33.1} x={1820} y={980} s={55} />
      <AbsoluteFill style={{ background: '#fff', opacity: flash, mixBlendMode: 'screen' }} />
      <Grain o={0.12} />
    </AbsoluteFill>
  );
};

// ---------- S7 · fechamento ----------
const S7: React.FC<{ v: number }> = ({ v }) => {
  if (!win(v, 36.0, 99)) return null;
  const at = 36.2;
  const l = ease(v, at, at + 0.45);
  const r = ease(v, at + 0.12, at + 0.57);
  const lg = ease(v, at + 0.6, at + 1.0);
  const fade = interpolate(v, [B2_TOTAL - 0.45, B2_TOTAL], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: INK }}>
      <AbsoluteFill style={{ flexDirection: 'row', top: 330 }}>
        <div style={{ flex: 1, background: RED, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', transform: `translateX(${(1 - l) * -960}px)` }}>
          <div style={{ fontFamily: DISP, fontSize: 260, lineHeight: 0.85, color: PAPER, transform: italic }}>30% OFF</div>
          <div style={{ fontFamily: DISP, fontSize: 110, color: INK, transform: italic }}>NO PIX</div>
        </div>
        <div style={{ flex: 1, background: '#151515', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', transform: `translateX(${(1 - r) * 960}px)` }}>
          <div style={{ fontFamily: DISP, fontSize: 260, lineHeight: 0.85, color: PAPER, transform: italic }}>15% OFF</div>
          <div style={{ fontFamily: DISP, fontSize: 110, color: RED2, transform: italic }}>NO CARTÃO EM ATÉ 10X</div>
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ height: 330, justifyContent: 'center', alignItems: 'center', opacity: lg, transform: `scale(${0.9 + 0.1 * lg})` }}>
        <Logo h={300} />
      </AbsoluteFill>
      <Sparkle v={v} at={at + 1.0} x={420} y={110} s={45} />
      <Sparkle v={v} at={at + 1.2} x={1500} y={250} s={45} />
      <Grain />
      <AbsoluteFill style={{ background: '#000', opacity: fade }} />
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = [
  ['impact-cine-big', 0.4 - 2.172 < 0 ? 0 : 0.4 - 2.172, 0.0],
  ['bass-hit-short', 0.4 - 0.087, 0.75],
  ['swoosh-quick', 4.5 - 0.296, 0.55],
  ['whoosh-big', 9.9 - 0.715, 0.55],
  ['bass-hit-short', 11.55 - 0.087, 0.7],
  ['swoosh-quick', 17.0 - 0.296, 0.5],
  ['typewriter-hit-hard', 17.4, 0.5],
  ['bass-hit-short', 18.3 - 0.087, 0.6],
  ['swoosh-quick', 23.1 - 0.296, 0.5],
  ['whoosh-big', 24.0 - 0.715, 0.4],
  ['whoosh-big', 27.0 - 0.715, 0.4],
  ['bass-hit-short', 29.0 - 0.087, 0.6],
  ['bass-hit-short', 32.6 - 0.087, 0.55],
  ['swoosh-quick', 36.2 - 0.296, 0.5],
  ['bass-hit-short', 36.8 - 0.087, 0.65],
];

export const Brothers2: React.FC = () => {
  const frame = useCurrentFrame();
  const v = frame / B2_FPS;
  return (
    <AbsoluteFill style={{ background: INK }}>
      <style>{FONT_CSS}</style>
      <S1 v={v} />
      <S2 v={v} />
      <S3 v={v} />
      <S4 v={v} />
      <S5 v={v} />
      <S6 v={v} />
      <S7 v={v} />
      <Audio src={staticFile('bs/bgm.mp3')} startFrom={f(12.9)}
        volume={(fr) => interpolate(fr / B2_FPS, [0, 0.4, B2_TOTAL - 0.8, B2_TOTAL], [0, 0.55, 0.55, 0], clamp)} />
      {SFX.filter((x) => x[2] > 0).map(([n, at, vol], i) => (
        <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bs/${n}.mp3`)} volume={vol} /></Sequence>
      ))}
    </AbsoluteFill>
  );
};
