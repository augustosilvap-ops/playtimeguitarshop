import React from 'react';
import { AbsoluteFill, Audio, Easing, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { ANTON, BEBAS } from './fontsBS';

// Brothers Supply · TV da feira (1920×1080, loop de 18 s)
const INK = '#0A0A0A';
const PAPER = '#F2EFE9';
const RED = '#D12B2B';
const STEEL = '#9A9A9A';
const DISP = 'Anton, Impact, sans-serif';
const LABEL = '"Bebas Neue", sans-serif';
const FONT_CSS = `@font-face{font-family:'Anton';font-display:block;src:url(${ANTON}) format('truetype')}@font-face{font-family:'Bebas Neue';font-display:block;src:url(${BEBAS}) format('truetype')}`;

export const BS_FPS = 30;
export const BS_TOTAL = 18;
const f = (s: number) => Math.round(s * BS_FPS);
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const outExpo = Easing.bezier(0.16, 1, 0.3, 1);
const ease = (v: number, a: number, b: number) => interpolate(v, [a, b], [0, 1], { ...clamp, easing: outExpo });
const slam = (v: number, at: number, from = 1.6) => {
  const p = ease(v, at, at + 0.24);
  return { transform: `scale(${from + (1 - from) * p})`, opacity: interpolate(v, [at, at + 0.06], [0, 1], clamp) };
};
const shake = (v: number, at: number, amp: number) => {
  const d = (v - at) * BS_FPS;
  if (d < 0 || d > 9) return 'translate(0,0)';
  const k = amp * (1 - d / 9);
  return `translate(${Math.sin(d * 12.9898) * k}px,${Math.cos(d * 78.233) * k}px)`;
};

const Grain: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{
      pointerEvents: 'none', mixBlendMode: 'overlay', opacity: 0.2,
      backgroundImage: `url(${staticFile(`grain${frame % 7}.png`)})`, backgroundSize: '540px 540px',
    }} />
  );
};

// janela visível de uma cena com entrada/saída
const vis = (v: number, a: number, b: number) => v >= a && v < b;

const Lockup: React.FC<{ v: number; at: number; size?: number }> = ({ v, at, size = 1 }) => (
  <div style={{ textAlign: 'center', transform: shake(v, at, 12) }}>
    <div style={{ fontFamily: DISP, fontSize: 250 * size, lineHeight: 0.88, color: PAPER, ...slam(v, at) }}>BROTHERS</div>
    <div style={{ fontFamily: DISP, fontSize: 290 * size, lineHeight: 0.88, color: RED, ...slam(v, at + 0.14), opacity: v >= at + 0.14 ? 1 : 0 }}>SUPPLY</div>
  </div>
);

const SceneA: React.FC<{ v: number }> = ({ v }) => {
  if (!vis(v, 0, 3.0)) return null;
  const line = ease(v, 0.55, 1.0);
  const sub = ease(v, 0.85, 1.25);
  return (
    <AbsoluteFill style={{ background: INK, justifyContent: 'center', alignItems: 'center' }}>
      <Lockup v={v} at={0.15} />
      <div style={{ height: 10, background: RED, width: 420 * line, margin: '40px 0 30px' }} />
      <div style={{ fontFamily: LABEL, fontSize: 64, letterSpacing: '0.3em', color: PAPER, opacity: sub, transform: `translateY(${(1 - sub) * 20}px)` }}>
        SNEAKERS <span style={{ color: RED }}>•</span> CONFECÇÃO <span style={{ color: RED }}>•</span> ACESSÓRIOS
      </div>
    </AbsoluteFill>
  );
};

// cortina vermelha diagonal entre cenas
const Wipe: React.FC<{ v: number; at: number; color?: string }> = ({ v, at, color = RED }) => {
  const p = interpolate(v, [at, at + 0.45], [0, 1], { ...clamp, easing: Easing.bezier(0.7, 0, 0.3, 1) });
  if (p <= 0 || p >= 1) return null;
  const x = -2400 + p * 4800;
  return <AbsoluteFill style={{ background: color, transform: `translateX(${x}px) skewX(-14deg)`, width: 2400, left: 0 }} />;
};

const Count: React.FC<{ v: number; at: number; to: number }> = ({ v, at, to }) => {
  const p = interpolate(v, [at, at + 0.7], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return <>{Math.round(to * p)}</>;
};

const SceneB: React.FC<{ v: number }> = ({ v }) => {
  if (!vis(v, 2.82, 7.85)) return null;
  const at = 3.05;
  const big = slam(v, at, 1.35);
  const pill = ease(v, 3.85, 4.25);
  const off = ease(v, 3.6, 3.95);
  return (
    <AbsoluteFill style={{ background: RED, justifyContent: 'center', alignItems: 'center', transform: shake(v, at + 0.7, 10) }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 50 }}>
        <div style={{ fontFamily: DISP, fontSize: 560, lineHeight: 0.85, color: PAPER, ...big, textShadow: '0 16px 0 rgba(0,0,0,.25)' }}>
          <Count v={v} at={at} to={30} />%
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
          <div style={{ fontFamily: DISP, fontSize: 240, lineHeight: 0.85, color: INK, opacity: off, transform: `translateX(${(1 - off) * 80}px)` }}>OFF</div>
          <div style={{
            fontFamily: DISP, fontSize: 120, color: PAPER, background: INK, padding: '14px 40px 6px', lineHeight: 1,
            opacity: pill, transform: `translateY(${(1 - pill) * 40}px) rotate(-2deg)`,
          }}>NO PIX</div>
        </div>
      </div>
      <Grain />
    </AbsoluteFill>
  );
};

const SceneC: React.FC<{ v: number }> = ({ v }) => {
  if (!vis(v, 7.62, 12.65)) return null;
  const at = 7.85;
  const big = slam(v, at, 1.35);
  const off = ease(v, 8.4, 8.75);
  const card = ease(v, 8.65, 9.05);
  const x10 = slam(v, 9.4, 1.5);
  return (
    <AbsoluteFill style={{ background: INK, justifyContent: 'center', alignItems: 'center', transform: shake(v, 9.4, 8) }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 50 }}>
        <div style={{ fontFamily: DISP, fontSize: 560, lineHeight: 0.85, color: PAPER, ...big }}>
          <Count v={v} at={at} to={15} />%
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div style={{ fontFamily: DISP, fontSize: 240, lineHeight: 0.85, color: RED, opacity: off, transform: `translateX(${(1 - off) * 80}px)` }}>OFF</div>
          <div style={{ fontFamily: DISP, fontSize: 110, color: PAPER, lineHeight: 1, opacity: card, transform: `translateY(${(1 - card) * 30}px)` }}>NO CARTÃO</div>
          <div style={{
            alignSelf: 'flex-start', fontFamily: DISP, fontSize: 96, color: PAPER, background: RED, padding: '12px 34px 4px', lineHeight: 1,
            ...x10, opacity: v >= 9.4 ? x10.opacity : 0, transformOrigin: 'left center',
          }}>EM ATÉ 10X</div>
        </div>
      </div>
      <Grain />
    </AbsoluteFill>
  );
};

const SceneD: React.FC<{ v: number }> = ({ v }) => {
  if (!vis(v, 12.4, 16.7)) return null;
  const l = ease(v, 12.45, 12.95);
  const r = ease(v, 12.6, 13.1);
  const t = ease(v, 13.3, 13.7);
  return (
    <AbsoluteFill style={{ background: INK }}>
      <AbsoluteFill style={{ flexDirection: 'row' }}>
        <div style={{ flex: 1, background: RED, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', transform: `translateY(${(1 - l) * -1080}px)` }}>
          <div style={{ fontFamily: DISP, fontSize: 330, lineHeight: 0.85, color: PAPER }}>30%</div>
          <div style={{ fontFamily: DISP, fontSize: 110, color: INK, marginTop: 20 }}>OFF NO PIX</div>
        </div>
        <div style={{ flex: 1, background: INK, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', transform: `translateY(${(1 - r) * 1080}px)` }}>
          <div style={{ fontFamily: DISP, fontSize: 330, lineHeight: 0.85, color: PAPER }}>15%</div>
          <div style={{ fontFamily: DISP, fontSize: 110, color: RED, marginTop: 20 }}>OFF NO CARTÃO</div>
          <div style={{ fontFamily: LABEL, fontSize: 70, letterSpacing: '0.2em', color: PAPER, marginTop: 6 }}>EM ATÉ 10X</div>
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 60 }}>
        <div style={{ fontFamily: LABEL, fontSize: 56, letterSpacing: '0.34em', color: PAPER, background: INK, padding: '14px 36px 8px', opacity: t, transform: `translateY(${(1 - t) * 30}px)` }}>
          NOVOS <span style={{ color: RED }}>E</span> SEMINOVOS
        </div>
      </AbsoluteFill>
      <Grain />
    </AbsoluteFill>
  );
};

const SceneE: React.FC<{ v: number }> = ({ v }) => {
  if (!vis(v, 16.45, 99)) return null;
  const fade = interpolate(v, [BS_TOTAL - 0.4, BS_TOTAL], [0, 1], clamp);
  const sub = ease(v, 17.0, 17.3);
  return (
    <AbsoluteFill style={{ background: INK, justifyContent: 'center', alignItems: 'center' }}>
      <Lockup v={v} at={16.55} size={0.8} />
      <div style={{ fontFamily: LABEL, fontSize: 60, letterSpacing: '0.28em', color: PAPER, marginTop: 40, opacity: sub }}>
          30% NO PIX <span style={{ color: RED }}>•</span> 15% NO CARTÃO EM ATÉ 10X
      </div>
      <Grain />
      <AbsoluteFill style={{ background: '#000', opacity: fade }} />
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = [
  ['bass-hit-short', 0.15 - 0.087, 0.7],
  ['swoosh-quick', 2.8 - 0.296, 0.6],
  ['impact-cine-big', 3.05 - 2.172, 0.7],
  ['typewriter-hit-hard', 3.85, 0.5],
  ['swoosh-quick', 7.62 - 0.296, 0.6],
  ['bass-hit-short', 7.85 - 0.087, 0.6],
  ['bass-hit-short', 9.4 - 0.087, 0.5],
  ['whoosh-big', 12.45 - 0.715, 0.5],
  ['bass-hit-short', 16.55 - 0.087, 0.7],
];

export const Brothers: React.FC = () => {
  const frame = useCurrentFrame();
  const v = frame / BS_FPS;
  return (
    <AbsoluteFill style={{ background: INK }}>
      <style>{FONT_CSS}</style>
      <SceneA v={v} />
      <SceneB v={v} />
      <SceneC v={v} />
      <SceneD v={v} />
      <SceneE v={v} />
      <Wipe v={v} at={2.6} />
      <Wipe v={v} at={7.4} color={INK} />
      <Grain />
      <Audio src={staticFile('bs/bgm.mp3')} startFrom={f(12.9)}
        volume={(fr) => interpolate(fr / BS_FPS, [0, 0.4, BS_TOTAL - 0.8, BS_TOTAL], [0, 0.55, 0.55, 0], clamp)} />
      {SFX.map(([n, at, vol], i) => (
        <Sequence key={i} from={Math.max(0, f(at))}><Audio src={staticFile(`bs/${n}.mp3`)} volume={vol} /></Sequence>
      ))}
    </AbsoluteFill>
  );
};
