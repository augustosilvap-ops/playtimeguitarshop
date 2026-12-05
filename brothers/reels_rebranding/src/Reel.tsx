import React from 'react';
import {
  AbsoluteFill, Audio, Easing, OffthreadVideo, Sequence, interpolate,
  staticFile, useCurrentFrame,
} from 'remotion';
import WORDS from './words.json';
import { ANTON, BEBAS } from './fonts';

// ---------- tokens (identidade Brothers Supply) ----------
const INK = '#0A0A0A';
const PAPER = '#F2EFE9';
const RED = '#D12B2B';
const STEEL = '#9A9A9A';
const DISP = 'Anton, Impact, sans-serif';
const LABEL = '"Bebas Neue", sans-serif';

export const FPS = 30;
export const INTRO = 2.0;          // abertura antes da fala
const REVEAL = 9.1;                // "virou BROTHERS SUPPLY" (cai no drop da trilha)
const END = 30.01;                 // cartela final (no tempo da batida)
export const TOTAL = 33.6;
const BGM_OFFSET = 5.7;            // drop da trilha (14.8 s) cai em REVEAL

const f = (s: number) => Math.round(s * FPS);
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const outExpo = Easing.bezier(0.16, 1, 0.3, 1);

// ---------- fontes ----------
const FONT_CSS = `@font-face{font-family:'Anton';font-display:block;src:url(${ANTON}) format('truetype')}@font-face{font-family:'Bebas Neue';font-display:block;src:url(${BEBAS}) format('truetype')}`;

// ---------- helpers ----------
const shake = (frame: number, at: number, amp: number, dur = 10) => {
  const d = frame - f(at);
  if (d < 0 || d > dur) return { x: 0, y: 0 };
  const k = amp * (1 - d / dur);
  // determinístico
  return { x: Math.sin(d * 12.9898) * k, y: Math.cos(d * 78.233) * k };
};
const slam = (frame: number, at: number, from = 1.5) => {
  const p = interpolate(frame, [f(at), f(at) + 7], [0, 1], { ...clamp, easing: outExpo });
  return { scale: from + (1 - from) * p, opacity: interpolate(frame, [f(at), f(at) + 2], [0, 1], clamp) };
};

// ---------- legenda ----------
type W = { t: string; s: number; e: number };
const fix: Record<string, string> = { Brother: 'BROTHERS', brother: 'BROTHERS', 'semi-novo': 'SEMINOVO' };
const groups: W[][] = [];
{
  let cur: W[] = [];
  const ws = WORDS as W[];
  ws.forEach((w, i) => {
    cur.push(w);
    const gap = i + 1 < ws.length ? ws[i + 1].s - w.e : 9;
    if (cur.length >= 3 || /[.,?!]$/.test(w.t) || gap > 0.25) { groups.push(cur); cur = []; }
  });
  if (cur.length) groups.push(cur);
}
const clean = (t: string) => { const r = t.replace(/[.,?!]/g, ''); return (fix[r] ?? r).toUpperCase(); };
// trechos em que a tipografia grande assume (legenda some)
const HIDE: [number, number][] = [[REVEAL - 0.05, 11.45], [12.9, 14.85], [19.6, 21.3], [25.7, 27.35], [27.9, 40]];

const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const v = frame / FPS;
  if (HIDE.some(([a, b]) => v >= a && v < b)) return null;
  const t = v - INTRO;
  const gi = groups.findIndex((g, i) => {
    const end = Math.min(i + 1 < groups.length ? groups[i + 1][0].s : g[g.length - 1].e + 0.4, g[g.length - 1].e + 0.6);
    return t >= g[0].s && t < end;
  });
  if (gi < 0) return null;
  const g = groups[gi];
  const inP = interpolate(t, [g[0].s, g[0].s + 0.12], [0, 1], { ...clamp, easing: outExpo });
  return (
    <AbsoluteFill style={{ justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 470 }}>
      <div style={{
        fontFamily: DISP, fontSize: 98, lineHeight: 1.02, color: PAPER, textAlign: 'center', padding: '0 80px',
        textShadow: '0 6px 0 rgba(10,10,10,.85), 0 0 30px rgba(0,0,0,.5)',
        transform: `translateY(${(1 - inP) * 24}px) scale(${0.92 + 0.08 * inP})`, opacity: inP,
      }}>
        {g.map((w, i) => {
          const active = t >= w.s - 0.03;
          const on = t >= w.s - 0.03 && t < w.e + 0.08;
          return (
            <span key={i} style={{
              color: active ? (on ? RED : PAPER) : 'rgba(242,239,233,.45)',
              display: 'inline-block', margin: '0 12px',
              transform: `scale(${on ? 1.06 : 1})`,
            }}>{clean(w.t)}</span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ---------- textura ----------
const Grain: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{
      pointerEvents: 'none', mixBlendMode: 'overlay', opacity: 0.18,
      backgroundImage: `url(${staticFile(`grain${frame % 7}.png`)})`, backgroundSize: '540px 540px',
    }} />
  );
};
const Vignette: React.FC<{ k?: number }> = ({ k = 0.75 }) => (
  <AbsoluteFill style={{ pointerEvents: 'none', background: `radial-gradient(ellipse 75% 60% at 50% 45%, transparent 45%, rgba(0,0,0,${k}) 100%)` }} />
);
const TopShade: React.FC<{ o: number }> = ({ o }) => (
  <AbsoluteFill style={{ pointerEvents: 'none', opacity: o, background: 'linear-gradient(0deg, rgba(10,10,10,.9) 0%, rgba(10,10,10,.7) 28%, transparent 55%)' }} />
);

// ---------- câmera sobre o vídeo ----------
const ZOOM: [number, number][] = [[0, 1.0], [3.05, 1.12], [5.1, 1.24], [8.2, 1.06], [13.6, 1.2], [19.2, 1.07], [22.6, 1.22], [25.9, 1.32]];
const zoomAt = (t: number) => {
  let i = 0;
  for (let k = 0; k < ZOOM.length; k++) if (t >= ZOOM[k][0]) i = k;
  const [s0, z] = ZOOM[i];
  const prev = i > 0 ? ZOOM[i - 1][1] : z;
  const p = interpolate(t, [s0, s0 + 0.22], [0, 1], { ...clamp, easing: outExpo });
  const next = i + 1 < ZOOM.length ? ZOOM[i + 1][0] : 28;
  const push = interpolate(t, [s0, next], [0, 0.025], clamp); // empurrão lento
  return prev + (z - prev) * p + push;
};

const Footage: React.FC = () => {
  const frame = useCurrentFrame();
  const v = frame / FPS;
  const t = v - INTRO;
  const sh1 = shake(frame, REVEAL, 16);
  const sh = { x: sh1.x, y: sh1.y };
  // tomada de tela no reveal: vídeo escurece e perde cor
  const dark = interpolate(v, [REVEAL - 0.02, REVEAL, 11.2, 11.5], [0, 1, 1, 0], clamp);
  const corre = interpolate(v, [27.9, 28.0, 29.3, 29.6], [0, 1, 1, 0], clamp);
  const d = Math.max(dark, corre * 0.6);
  return (
    <AbsoluteFill style={{ background: INK, transform: `translate(${sh.x}px,${sh.y}px)` }}>
      <AbsoluteFill style={{
        transform: `scale(${zoomAt(Math.max(t, 0))})`, transformOrigin: '50% 36%',
        filter: `contrast(${1.14 + 0.1 * d}) saturate(${0.82 - 0.82 * d}) brightness(${1.12 - 0.7 * d})`,
      }}>
        <Sequence from={f(INTRO)}>
          <OffthreadVideo src={staticFile('footage.mp4')} muted style={{ width: 1080, height: 1920 }} />
        </Sequence>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- abertura: GARIMPO DO ZOOM riscado → EVOLUIU ----------
const ColdOpen: React.FC = () => {
  const frame = useCurrentFrame();
  const v = frame / FPS;
  if (v >= INTRO + 0.12) return null;
  const words = ['O GARIMPO', 'DO ZOOM'];
  const ev = slam(frame, 1.4, 1.8);
  const sh = shake(frame, 1.4, 10, 8);
  const exit = interpolate(v, [1.92, INTRO + 0.1], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: INK, opacity: 1 - interpolate(v, [INTRO, INTRO + 0.12], [0, 1], clamp) }}>
      <AbsoluteFill style={{
        justifyContent: 'center', alignItems: 'center', transform: `translate(${sh.x - exit * 1400}px,${sh.y}px)`,
        filter: `blur(${exit * 24}px)`,
      }}>
        <div style={{ position: 'relative', textAlign: 'center' }}>
          {words.map((w, i) => {
            const a = 0.12 + i * 0.22;
            const p = interpolate(v, [a, a + 0.25], [0, 1], { ...clamp, easing: outExpo });
            const st = interpolate(v, [0.95 + i * 0.17, 1.15 + i * 0.17], [0, 1], { ...clamp, easing: Easing.bezier(0.5, 0, 0.2, 1) });
            return (
              <div key={i} style={{ position: 'relative' }}>
                <div style={{
                  fontFamily: DISP, fontSize: 170, lineHeight: 0.95, color: PAPER,
                  opacity: p * (1 - 0.55 * st), transform: `translateY(${(1 - p) * 60}px)`,
                }}>{w}</div>
                <div style={{
                  position: 'absolute', left: -24, right: -24, top: '54%', height: 24, marginTop: -12,
                  background: RED, transformOrigin: 'left center', transform: `scaleX(${st}) rotate(${i ? 2 : -3}deg)`,
                  borderRadius: 6, boxShadow: '0 4px 0 rgba(0,0,0,.4)',
                }} />
              </div>
            );
          })}
        </div>
        <div style={{
          marginTop: 40, fontFamily: DISP, fontSize: 200, color: RED, lineHeight: 1,
          transform: `scale(${ev.scale})`, opacity: v >= 1.4 ? ev.opacity : 0,
          textShadow: '0 8px 0 rgba(0,0,0,.6)',
        }}>EVOLUIU.</div>
      </AbsoluteFill>
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- reveal BROTHERS SUPPLY ----------
const Reveal: React.FC = () => {
  const frame = useCurrentFrame();
  const v = frame / FPS;
  if (v < REVEAL - 0.05 || v > 11.5) return null;
  const a = slam(frame, REVEAL, 1.9);
  const b = slam(frame, REVEAL + 0.1, 1.9);
  const out = interpolate(v, [11.15, 11.45], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const flash = interpolate(v, [REVEAL, REVEAL + 0.05, REVEAL + 0.3], [0, 0.9, 0], clamp);
  const line = interpolate(v, [REVEAL + 0.25, REVEAL + 0.6], [0, 1], { ...clamp, easing: outExpo });
  const sub = interpolate(v, [REVEAL + 0.5, REVEAL + 0.8], [0, 1], { ...clamp, easing: outExpo });
  return (
    <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', opacity: 1 - out, transform: `scale(${1 + out * 0.15})` }}>
      <div style={{ textAlign: 'center', marginTop: -80 }}>
        <div style={{ fontFamily: DISP, fontSize: 250, lineHeight: 0.9, color: PAPER, transform: `scale(${a.scale})`, opacity: a.opacity, textShadow: '0 10px 0 rgba(0,0,0,.55)' }}>BROTHERS</div>
        <div style={{ fontFamily: DISP, fontSize: 290, lineHeight: 0.9, color: RED, transform: `scale(${b.scale})`, opacity: v >= REVEAL + 0.1 ? b.opacity : 0, textShadow: '0 10px 0 rgba(0,0,0,.55)' }}>SUPPLY</div>
        <div style={{ height: 10, background: PAPER, margin: '34px auto 26px', width: 520 * line }} />
        <div style={{ fontFamily: LABEL, fontSize: 58, letterSpacing: '0.32em', color: PAPER, opacity: sub, transform: `translateY(${(1 - sub) * 20}px)` }}>NOVA FASE</div>
      </div>
      <AbsoluteFill style={{ background: '#fff', opacity: flash, mixBlendMode: 'screen' }} />
    </AbsoluteFill>
  );
};

// ---------- SNEAKER / CONFECÇÃO / ACESSÓRIO (no tempo da fala) ----------
const Triplet: React.FC = () => {
  const frame = useCurrentFrame();
  const v = frame / FPS;
  if (v < 12.85 || v > 14.9) return null;
  const items: [string, number][] = [['SNEAKER', 12.96], ['CONFECÇÃO', 13.4], ['ACESSÓRIO', 14.0]];
  const out = interpolate(v, [14.62, 14.85], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  return (
    <>
      <TopShade o={interpolate(v, [12.85, 13.0], [0, 1], clamp) * (1 - out)} />
      <AbsoluteFill style={{ justifyContent: 'flex-end', paddingBottom: 380, paddingLeft: 80, opacity: 1 - out }}>
        {items.map(([w, at], i) => {
          const p = interpolate(v, [at - 0.04, at + 0.2], [0, 1], { ...clamp, easing: outExpo });
          const on = v >= at && (i === 2 || v < items[i + 1][1]);
          return (
            <div key={w} style={{ display: 'flex', alignItems: 'baseline', gap: 26, height: 150, opacity: p, transform: `translateX(${(1 - p) * -160}px)` }}>
              <span style={{ fontFamily: LABEL, fontSize: 52, color: on ? RED : STEEL, letterSpacing: '0.1em' }}>0{i + 1}</span>
              <span style={{ fontFamily: DISP, fontSize: 150, lineHeight: 1, color: on ? PAPER : 'rgba(242,239,233,.55)', textShadow: '0 6px 0 rgba(0,0,0,.6)' }}>{w}</span>
            </div>
          );
        })}
      </AbsoluteFill>
    </>
  );
};

// ---------- UM NOVO TEMPO (único brilho do filme) ----------
const NovoTempo: React.FC = () => {
  const frame = useCurrentFrame();
  const v = frame / FPS;
  if (v < 19.55 || v > 21.35) return null;
  const p = interpolate(v, [19.64, 19.95], [0, 1], { ...clamp, easing: outExpo });
  const q = interpolate(v, [20.18, 20.5], [0, 1], { ...clamp, easing: outExpo });
  const sweep = interpolate(v, [20.45, 21.0], [-30, 130], clamp);
  const out = interpolate(v, [21.05, 21.3], [0, 1], clamp);
  return (
    <>
      <TopShade o={(1 - out) * p} />
      <AbsoluteFill style={{ justifyContent: 'flex-end', paddingBottom: 400, alignItems: 'center', opacity: 1 - out }}>
        <div style={{ fontFamily: LABEL, fontSize: 70, letterSpacing: '0.35em', color: PAPER, opacity: p, transform: `translateY(${(1 - p) * 30}px)` }}>UM NOVO</div>
        <div style={{
          fontFamily: DISP, fontSize: 270, lineHeight: 0.95, opacity: q, transform: `scale(${1.25 - 0.25 * q})`,
          backgroundImage: `linear-gradient(100deg, ${RED} ${sweep - 18}%, #FF8A7A ${sweep}%, ${RED} ${sweep + 18}%)`,
          WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
          filter: 'drop-shadow(0 8px 0 rgba(0,0,0,.55))',
        }}>TEMPO</div>
      </AbsoluteFill>
    </>
  );
};

// ---------- SITE OFICIAL ----------
const Site: React.FC = () => {
  const frame = useCurrentFrame();
  const v = frame / FPS;
  if (v < 23.1 || v > 24.9) return null;
  const p = interpolate(v, [23.24, 23.55], [0, 1], { ...clamp, easing: outExpo });
  const out = interpolate(v, [24.55, 24.85], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ justifyContent: 'flex-end', paddingBottom: 720, alignItems: 'center', opacity: 1 - out }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 22, background: PAPER, color: INK, padding: '22px 46px 16px',
        fontFamily: DISP, fontSize: 92, transform: `translateY(${(1 - p) * -140}px) rotate(${(1 - p) * -6 - 2}deg)`, opacity: p,
        boxShadow: `14px 14px 0 ${RED}`,
      }}>SITE OFICIAL <span style={{ color: RED }}>↗</span></div>
    </AbsoluteFill>
  );
};

// ---------- NOVO + SEMINOVO ----------
const Novos: React.FC = () => {
  const frame = useCurrentFrame();
  const v = frame / FPS;
  if (v < 25.65 || v > 27.4) return null;
  const a = slam(frame, 25.78, 1.6);
  const b = slam(frame, 26.04, 1.6);
  const out = interpolate(v, [27.1, 27.35], [0, 1], clamp);
  return (
    <>
      <TopShade o={1 - out} />
      <AbsoluteFill style={{ justifyContent: 'flex-end', paddingBottom: 400, alignItems: 'center', opacity: 1 - out }}>
        <div style={{ fontFamily: DISP, fontSize: 190, lineHeight: 0.95, color: PAPER, transform: `scale(${a.scale})`, opacity: a.opacity, textShadow: '0 8px 0 rgba(0,0,0,.6)' }}>NOVO</div>
        <div style={{ fontFamily: DISP, fontSize: 150, lineHeight: 0.95, color: RED, transform: `scale(${b.scale})`, opacity: v >= 26.04 ? b.opacity : 0, textShadow: '0 8px 0 rgba(0,0,0,.6)' }}>+ SEMINOVO</div>
      </AbsoluteFill>
    </>
  );
};

// ---------- CORRE. ----------
const Corre: React.FC = () => {
  const frame = useCurrentFrame();
  const v = frame / FPS;
  if (v < 27.9 || v > 29.65) return null;
  const a = slam(frame, 27.96, 2.2);
  const sh = shake(frame, 27.96, 9, 8);
  const out = interpolate(v, [29.3, 29.6], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', opacity: 1 - out }}>
      <div style={{
        fontFamily: DISP, fontSize: 330, color: PAPER, background: RED, padding: '10px 50px 0', lineHeight: 1.05,
        transform: `translate(${sh.x}px,${sh.y}px) scale(${a.scale}) rotate(-5deg)`, opacity: a.opacity,
        boxShadow: '0 18px 0 rgba(0,0,0,.5)',
      }}>CORRE.</div>
      <div style={{ marginTop: 60, fontFamily: LABEL, fontSize: 72, letterSpacing: '0.3em', color: PAPER, textShadow: '0 4px 12px rgba(0,0,0,.9)', opacity: interpolate(v, [28.3, 28.6], [0, 1], clamp) }}>VEM GARANTIR</div>
    </AbsoluteFill>
  );
};

// ---------- cartela final ----------
const EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const v = frame / FPS;
  if (v < END - 0.02) return null;
  const a = slam(frame, END, 1.7);
  const b = slam(frame, END + 0.12, 1.7);
  const sh = shake(frame, END, 14);
  const flash = interpolate(v, [END, END + 0.04, END + 0.28], [0, 0.85, 0], clamp);
  const line = interpolate(v, [END + 0.35, END + 0.75], [0, 1], { ...clamp, easing: outExpo });
  const s1 = interpolate(v, [END + 0.55, END + 0.9], [0, 1], { ...clamp, easing: outExpo });
  const s2 = interpolate(v, [END + 0.8, END + 1.15], [0, 1], { ...clamp, easing: outExpo });
  const fade = interpolate(v, [TOTAL - 0.45, TOTAL], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: INK }}>
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', transform: `translate(${sh.x}px,${sh.y}px)` }}>
        <div style={{ fontFamily: LABEL, fontSize: 58, letterSpacing: '0.24em', color: STEEL, opacity: s1, marginBottom: 30 }}>
          <span style={{ textDecoration: `line-through ${RED} 5px` }}>GARIMPO DO ZOOM</span>  AGORA É
        </div>
        <div style={{ fontFamily: DISP, fontSize: 230, lineHeight: 0.9, color: PAPER, transform: `scale(${a.scale})`, opacity: a.opacity }}>BROTHERS</div>
        <div style={{ fontFamily: DISP, fontSize: 268, lineHeight: 0.9, color: RED, transform: `scale(${b.scale})`, opacity: v >= END + 0.12 ? b.opacity : 0 }}>SUPPLY</div>
        <div style={{ height: 10, background: RED, width: 300 * line, margin: '40px 0 34px' }} />
        <div style={{ fontFamily: LABEL, fontSize: 60, letterSpacing: '0.28em', color: PAPER, opacity: s2, transform: `translateY(${(1 - s2) * 20}px)` }}>
          SITE OFICIAL <span style={{ color: RED }}>•</span> LINK NA BIO
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: '#fff', opacity: flash, mixBlendMode: 'screen' }} />
      <Grain />
      <AbsoluteFill style={{ background: '#000', opacity: fade }} />
    </AbsoluteFill>
  );
};

// ---------- som ----------
const SFX: [string, number, number][] = [
  // [arquivo, início (s, já compensando o pico), volume]
  ['typewriter-hit-soft', 0.0, 0.5],
  ['typewriter-hit-soft', 0.22, 0.4],
  ['marker-pen-line', 0.95, 0.8],
  ['hit-fast-exciting', 1.4 - 0.214, 0.75],
  ['swoosh-quick', INTRO - 0.296, 0.6],
  ['impact-cine-big', REVEAL - 2.172, 0.85],
  ['bass-hit-short', 12.96 - 0.087, 0.55],
  ['typewriter-hit-hard', 13.4 - 0.036, 0.5],
  ['bass-hit-short', 14.0 - 0.087, 0.42],
  ['light-aura', 20.45 - 1.488, 0.4],
  ['swoosh-quick', 23.24 - 0.296, 0.45],
  ['typewriter-hit-soft', 25.78 - 0.141, 0.55],
  ['typewriter-hit-hard', 26.04 - 0.036, 0.5],
  ['impact-zoom-quick', 27.96 - 0.414, 0.6],
  ['whoosh-big', END - 0.715, 0.55],
  ['hit-fast-exciting', END - 0.214, 0.8],
  ['bass-hit-short', END - 0.087, 0.7],
];

const Sound: React.FC<{ bgm: boolean }> = ({ bgm }) => (
  <>
    <Sequence from={f(INTRO)}><Audio src={staticFile('voice.m4a')} /></Sequence>
    {bgm && (
      <Audio
        src={staticFile('bgm.mp3')}
        startFrom={f(BGM_OFFSET)}
        volume={(fr) => {
          const v = fr / FPS;
          return interpolate(v,
            [0, INTRO - 0.1, INTRO + 0.2, REVEAL - 0.1, REVEAL, 11.3, 11.6, END - 0.3, END, TOTAL - 0.8, TOTAL],
            [0.5, 0.5, 0.11, 0.13, 0.24, 0.24, 0.12, 0.12, 0.55, 0.55, 0], clamp);
        }}
      />
    )}
    {SFX.map(([n, at, vol], i) => (
      <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`sfx/${n}.mp3`)} volume={vol} /></Sequence>
    ))}
  </>
);

export const Reel: React.FC<{ bgm: boolean }> = ({ bgm }) => (
  <AbsoluteFill style={{ background: INK }}>
    <style>{FONT_CSS}</style>
    <Footage />
    <Vignette />
    <Grain />
    <Captions />
    <Triplet />
    <NovoTempo />
    <Site />
    <Novos />
    <Corre />
    <Reveal />
    <ColdOpen />
    <EndCard />
    <Sound bgm={bgm} />
  </AbsoluteFill>
);
