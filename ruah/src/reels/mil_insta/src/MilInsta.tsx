import React from 'react';
import {
  AbsoluteFill, Audio, Easing, Img, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame,
} from 'remotion';

// RUAH · 1.000 seguidores — v4 (03/12).
// 1) o sopro (símbolo) em close macro no escuro → 2) o celular sobe e o sopro vira a foto de perfil →
// 3) seguidores e posts sobem enquanto o feed se monta → 4) mergulho num post: um quadro de adoração que
// vira o vídeo → 5) tela escura com o vídeo ao fundo e as mensagens → 6) agradecimento a quem segue.
export const DUR = 840; // 28 s a 30 fps

const BLACK = '#080808', BONE = '#EEEAE1', INK = '#121212', GRAY = '#737373';
const SW = 1290, SH = 2796, BZ = 46;

const io = Easing.bezier(0.45, 0, 0.2, 1);
const out = Easing.bezier(0.16, 1, 0.3, 1);
const kf = (f: number, pts: [number, number][], ease = io) =>
  interpolate(f, pts.map((p) => p[0]), pts.map((p) => p[1]), {
    easing: ease, extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
const sf = (p: string) => staticFile(p);

// ---------- marcos da linha do tempo ----------
const LAND = 160;          // o sopro pousa na foto de perfil
const C0 = 175, HIT = 300; // contador começa / cruza 1.000
const DIVE0 = 338, DIVE1 = 405; // mergulho no post
const T1 = 418, T2 = 482, T3 = 569, END = 690;

// ---------- feed (3 primeiros = posts fixados reais; o 5º é o quadro de adoração) ----------
const FEED = [
  'feed/real1.jpg', 'feed/real2.jpg', 'feed/real3.jpg',
  'feed/v_manifesto.jpg', 'feed/adoracao_tile.jpg', 'feed/v_cristao.jpg',
  'feed/v_reacoes.jpg', 'feed/v_anatomia.jpg', 'img/03_4_mockup_costas.jpg',
];
const REEL = [false, false, false, true, true, true, true, true, false];
const GRID_TOP = 1629, GAP = 3, TW = (SW - 2 * GAP) / 3, TH = TW * (4 / 3);
const tileXY = (i: number) => ({ x: (i % 3) * (TW + GAP), y: GRID_TOP + Math.floor(i / 3) * (TH + GAP) });
const DIVE_TILE = 4;
const DT = { x: tileXY(DIVE_TILE).x + TW / 2 - SW / 2, y: tileXY(DIVE_TILE).y + TH / 2 - SH / 2 };
const AV = { x: 172 - SW / 2, y: 546 - SH / 2, d: 252 };
const STATS = { x: 560 - SW / 2, y: 560 - SH / 2 };

const followersAt = (f: number) => Math.round(kf(f, [[C0, 0], [HIT, 1000], [HIT + 22, 1059]], Easing.bezier(0.3, 0.1, 0.3, 1)));
const fmt = (n: number) => n.toLocaleString('pt-BR');

// ---------- ícones ----------
const Ico: React.FC<{ d: string; s?: number; w?: number; c?: string }> = ({ d, s = 70, w = 1.7, c = INK }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
);
const I = {
  plus: 'M12 4v16M4 12h16', menu: 'M3.5 6h17M3.5 12h17M3.5 18h17',
  grid: 'M4 4h4.5v4.5H4zM9.75 4h4.5v4.5h-4.5zM15.5 4H20v4.5h-4.5zM4 9.75h4.5v4.5H4zM9.75 9.75h4.5v4.5h-4.5zM15.5 9.75H20v4.5h-4.5zM4 15.5h4.5V20H4zM9.75 15.5h4.5V20h-4.5zM15.5 15.5H20V20h-4.5z',
  reel: 'M6 3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3zM10 8.5v7l6-3.5z',
  tag: 'M8 4h8l1.5 2H20a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h2.5zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM7.5 19c1-2.2 2.6-3.3 4.5-3.3s3.5 1.1 4.5 3.3',
  home: 'M4 10.5L12 4l8 6.5V20h-5.5v-5.5h-5V20H4z',
  send: 'M21 3L10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5z', search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20.5 20.5l-4.5-4.5',
  link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
  arrow: 'M5 19L19 5M9 5h10v10',
};
const Verified: React.FC<{ s: number }> = ({ s }) => {
  const pts: string[] = [];
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2, r = i % 2 ? 10.2 : 12;
    pts.push(`${12 + r * Math.cos(a)},${12 + r * Math.sin(a)}`);
  }
  return (
    <svg width={s} height={s} viewBox="0 0 24 24">
      <polygon points={pts.join(' ')} fill="#3897F0" stroke="#3897F0" strokeWidth={1.2} strokeLinejoin="round" />
      <path d="M7.5 12.3l3 3 6-6.3" fill="none" stroke="#fff" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

// ---------- o sopro com espessura (camadas) ----------
const Sopro: React.FC<{ size: number }> = ({ size }) => (
  <div style={{ position: 'absolute', left: -size / 2, top: -size / 2, width: size, height: size, transformStyle: 'preserve-3d' }}>
    {Array.from({ length: 12 }).map((_, k) => (
      <Img key={k} src={sf('img/simbolo-bone.png')} style={{
        position: 'absolute', inset: 0, width: size, height: size, objectFit: 'contain',
        transform: `translateZ(${-k * 2.2}px)`, filter: k === 0 ? 'drop-shadow(0 18px 30px rgba(0,0,0,0.45))' : `brightness(${0.55 - k * 0.03})`,
      }} />
    ))}
  </div>
);

const Avatar: React.FC<{ d: number; filled: boolean }> = ({ d, filled }) => (
  <div style={{ width: d, height: d, borderRadius: '50%', background: '#0B0B0B', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    {filled && <Img src={sf('img/simbolo-bone.png')} style={{ width: d * 0.62, height: d * 0.62, objectFit: 'contain' }} />}
  </div>
);

// ---------- a tela: perfil real de @ruahwear_ ----------
const Profile: React.FC<{ f: number }> = ({ f }) => {
  const posts = Math.round(kf(f, [[C0, 0], [HIT - 10, 11]], Easing.linear));
  const fol = followersAt(f);
  const glow = kf(f, [[HIT - 2, 0], [HIT + 4, 1], [HIT + 45, 0]], out);
  const T = { position: 'absolute' as const };
  const navOp = kf(f, [[DIVE0, 1], [DIVE0 + 25, 0]]);
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#fff', fontFamily: 'Inter', color: INK, overflow: 'hidden' }}>
      <div style={{ ...T, top: 66, left: 150, fontSize: 52, fontWeight: 600 }}>15:11</div>
      <div style={{ ...T, top: 70, right: 96, display: 'flex', gap: 14, alignItems: 'flex-end' }}>
        {[16, 24, 32, 40].map((hh, i) => <div key={i} style={{ width: 11, height: hh, background: INK, borderRadius: 3 }} />)}
        <div style={{ marginLeft: 16, width: 84, height: 42, borderRadius: 13, background: '#D6D6D6', position: 'relative', overflow: 'hidden' }}>
          <div style={{ width: '64%', height: '100%', background: INK }} />
        </div>
      </div>
      {/* cabeçalho */}
      <div style={{ ...T, top: 222, left: 78 }}><Ico d={I.plus} s={74} w={1.6} /></div>
      <div style={{ ...T, top: 214, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 14 }}>
        <span style={{ fontSize: 66, fontWeight: 700, letterSpacing: -1 }}>ruahwear_</span>
        <Verified s={46} />
        <svg width={34} height={34} viewBox="0 0 24 24"><path d="M5 9l7 7 7-7" fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" /></svg>
        <div style={{ width: 20, height: 20, borderRadius: 10, background: '#FF3040', marginLeft: 2 }} />
      </div>
      <div style={{ ...T, top: 206, right: 190, fontFamily: 'CG', fontStyle: 'italic', fontWeight: 600, fontSize: 84, color: '#3B5BDB' }}>m</div>
      <div style={{ ...T, top: 220, right: 64 }}><Ico d={I.menu} s={76} w={1.7} /></div>
      {/* avatar */}
      <div style={{ ...T, left: AV.x + SW / 2 - 144, top: AV.y + SH / 2 - 144, width: 288, height: 288, borderRadius: '50%', border: '5px solid #DCDCDC', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Avatar d={AV.d} filled={f >= LAND} />
      </div>
      <div style={{ ...T, top: 415, left: 363, fontSize: 44, fontWeight: 600 }}>RUAH - Streetwear</div>
      {[{ x: 363, n: String(posts), l: 'posts' }, { x: 609, n: fmt(fol), l: 'seguidores', hi: true }, { x: 961, n: '20', l: 'seguindo' }].map((c) => (
        <div key={c.l} style={{ ...T, left: c.x, top: 492 }}>
          {c.hi && <div style={{ ...T, left: -28, top: -18, width: 300, height: 150, borderRadius: 30, background: `rgba(56,151,240,${0.16 * glow})` }} />}
          <div style={{ position: 'relative', fontSize: 47, fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>{c.n}</div>
          <div style={{ position: 'relative', fontSize: 42, marginTop: 2 }}>{c.l}</div>
        </div>
      ))}
      {/* bio real */}
      <div style={{ ...T, top: 702, left: 48, fontSize: 42, lineHeight: '53px', fontWeight: 300 }}>
        <div style={{ color: GRAY }}>Vestuário (marca)</div>
        <div>WE CARRY THE SPIRIT.</div>
        <div>Streetwear com propósito. Ez 37:9</div>
        <div>Não é sobre o que vestimos.</div>
        <div>↓ Compre no site</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: '#3D4FD6', fontWeight: 400, marginTop: 6 }}>
          <Ico d={I.link} s={50} c="#3D4FD6" w={2} /> www.useruah.com
        </div>
      </div>
      {/* chips */}
      <div style={{ ...T, top: 1074, left: 48, display: 'flex', gap: 24 }}>
        <div style={{ height: 70, padding: '0 26px', borderRadius: 35, border: '2px solid #DBDBDB', display: 'flex', alignItems: 'center', gap: 12, fontSize: 38, fontWeight: 600 }}>
          <svg width={40} height={40} viewBox="0 0 24 24"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" fill="none" stroke={INK} strokeWidth={1.8} /><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 .8c-1-.5-2.3-1.8-2.8-2.8l.8-1-1-2z" fill={INK} /></svg>
          WhatsApp
        </div>
        <div style={{ height: 70, padding: '0 26px', borderRadius: 35, border: '2px solid #DBDBDB', display: 'flex', alignItems: 'center', gap: 10, fontSize: 38, fontWeight: 500, color: '#444' }}>
          <span style={{ fontSize: 46, fontWeight: 300 }}>+</span> Adicionar
        </div>
      </div>
      {/* painel */}
      <div style={{ ...T, top: 1180, left: 48, right: 48, height: 160, borderRadius: 28, background: '#F1F2F4', padding: '30px 42px' }}>
        <div style={{ fontSize: 43, fontWeight: 600 }}>Seu painel</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 37, color: '#555', marginTop: 6 }}>
          <Ico d={I.arrow} s={36} c="#1E8E3E" w={2.2} /> 83,8 mil visualizações nos últimos 30 dias.
        </div>
      </div>
      {/* botões */}
      <div style={{ ...T, top: 1370, left: 48, right: 48, display: 'flex', gap: 17 }}>
        {[['Editar', 44], ['Compartilhar perfil', 35], ['Contato', 44]].map(([t, fs]) => (
          <div key={t as string} style={{ flex: 1, height: 92, borderRadius: 22, background: '#EFEFEF', fontSize: fs as number, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{t}</div>
        ))}
      </div>
      {/* abas */}
      <div style={{ ...T, top: 1500, left: 0, right: 0, height: 126, display: 'flex' }}>
        {[I.grid, I.reel, I.tag].map((d, i) => (
          <div key={i} style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: i === 0 ? `5px solid ${INK}` : '1px solid #EEE', margin: i === 0 ? '0 70px' : 0 }}>
            <Ico d={d} s={66} w={i === 0 ? 2.2 : 1.6} c={i === 0 ? INK : '#555'} />
          </div>
        ))}
      </div>
      {/* feed que se monta */}
      {FEED.map((src, i) => {
        const p = tileXY(i);
        const a = C0 + 10 + i * 12;
        const k = kf(f, [[a, 0], [a + 14, 1]], out);
        return (
          <div key={i} style={{ ...T, left: p.x, top: p.y, width: TW, height: TH, background: '#F2F2F2', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: 0, opacity: k, transform: `scale(${1.12 - 0.12 * k})` }}>
              <Img src={sf(src)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              {REEL[i] && (
                <svg viewBox="0 0 24 24" width={52} height={52} style={{ position: 'absolute', top: 22, right: 22, filter: 'drop-shadow(0 1px 3px rgba(0,0,0,.5))' }}>
                  <path d="M6 3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3zM10 8.5v7l6-3.5z" fill="#fff" fillRule="evenodd" />
                </svg>
              )}
            </div>
          </div>
        );
      })}
      {/* barra flutuante */}
      <div style={{ ...T, left: 64, right: 69, top: 2563, height: 176, borderRadius: 88, background: 'rgba(250,250,250,0.94)', boxShadow: '0 10px 40px rgba(0,0,0,.12)', display: 'flex', alignItems: 'center', justifyContent: 'space-around', opacity: navOp }}>
        {[I.home, I.reel, I.send, I.search].map((d, i) => <Ico key={i} d={d} s={76} w={1.7} />)}
        <div style={{ width: 150, height: 120, borderRadius: 60, background: '#ECECEC', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ border: `4px solid ${INK}`, borderRadius: '50%', padding: 3 }}><Avatar d={62} filled={f >= LAND} /></div>
        </div>
      </div>
    </div>
  );
};

const Phone: React.FC<{ f: number }> = ({ f }) => (
  <div style={{
    position: 'absolute', left: -SW / 2 - BZ, top: -SH / 2 - BZ, width: SW + 2 * BZ, height: SH + 2 * BZ, borderRadius: 222,
    background: 'linear-gradient(140deg,#6b6b70 0%,#2a2a2d 18%,#141416 50%,#2c2c30 82%,#5c5c61 100%)',
    boxShadow: 'inset 0 0 0 4px #8a8a90, inset 0 0 0 11px #0a0a0b, 0 0 120px rgba(238,234,225,0.05)',
  }}>
    {[[-9, 560, 150], [-9, 770, 240], [-9, 1050, 240], [SW + 2 * BZ - 5, 870, 360]].map(([x, y, h], i) => (
      <div key={i} style={{ position: 'absolute', left: x, top: y, width: 14, height: h, borderRadius: 8, background: 'linear-gradient(90deg,#3a3a3e,#77777c)' }} />
    ))}
    <div style={{ position: 'absolute', left: BZ, top: BZ, width: SW, height: SH, borderRadius: 178, overflow: 'hidden', background: '#fff' }}>
      <Profile f={f} />
      <div style={{ position: 'absolute', top: 38, left: SW / 2 - 190, width: 380, height: 112, borderRadius: 60, background: '#000' }} />
    </div>
  </div>
);

const Fonts = () => (
  <style>{`
    @font-face{font-family:Inter;src:url(${sf('fonts/Inter-Regular.otf')});font-weight:300 400}
    @font-face{font-family:Inter;src:url(${sf('fonts/Inter-Medium.otf')});font-weight:500}
    @font-face{font-family:Inter;src:url(${sf('fonts/Inter-SemiBold.otf')});font-weight:600}
    @font-face{font-family:Inter;src:url(${sf('fonts/Inter-Bold.otf')});font-weight:700}
    @font-face{font-family:Cinzel;src:url(${sf('fonts/cinzel700.ttf')});font-weight:700}
    @font-face{font-family:Cinzel;src:url(${sf('fonts/cinzel900.ttf')});font-weight:900}
    @font-face{font-family:CG;src:url(${sf('fonts/cg400i.ttf')});font-style:italic;font-weight:400}
    @font-face{font-family:CG;src:url(${sf('fonts/cgi600.ttf')});font-style:italic;font-weight:600}
  `}</style>
);

// ---------- fundo de estúdio atrás do celular ----------
const Backdrop: React.FC<{ f: number; spot: number }> = ({ f, spot }) => (
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, #121212 0%, #0B0B0B 55%, #050505 100%)', overflow: 'hidden' }}>
    {/* textura de concreto (granulado fino) */}
    <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0, opacity: 0.22, mixBlendMode: 'overlay' }}>
      <filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={7} /><feColorMatrix type="saturate" values="0" /></filter>
      <rect width="100%" height="100%" filter="url(#g)" />
    </svg>
    {/* marca d'água gigante RUAH, em leve deriva */}
    <Img src={sf('img/logo-bone.png')} style={{
      position: 'absolute', left: '50%', top: 560, width: 1500, objectFit: 'contain', opacity: 0.06 * spot,
      transform: `translateX(calc(-50% + ${kf(f, [[0, 60], [DIVE1, -60]], Easing.linear)}px))`,
    }} />
    {/* fachos de luz vindos do alto */}
    {[[-14, 0.10], [14, 0.07]].map(([r, o], i) => (
      <div key={i} style={{
        position: 'absolute', left: 540 - 260, top: -200, width: 520, height: 2000, transformOrigin: '50% 0%',
        transform: `rotate(${r + Math.sin(f / 60 + i) * 1.5}deg)`, opacity: (o as number) * spot,
        background: 'linear-gradient(180deg, rgba(238,234,225,0.9) 0%, rgba(238,234,225,0.25) 45%, rgba(238,234,225,0) 85%)',
        clipPath: 'polygon(42% 0, 58% 0, 100% 100%, 0 100%)', filter: 'blur(30px)',
      }} />
    ))}
    {/* halo central e brilho de chão */}
    <div style={{ position: 'absolute', inset: 0, opacity: spot, background: 'radial-gradient(55% 38% at 50% 46%, rgba(238,234,225,0.16) 0%, rgba(238,234,225,0.04) 50%, rgba(0,0,0,0) 78%)' }} />
    <div style={{ position: 'absolute', left: 90, width: 900, top: 1640, height: 260, opacity: spot, background: 'radial-gradient(50% 50% at 50% 50%, rgba(238,234,225,0.14) 0%, rgba(0,0,0,0) 70%)' }} />
    {/* vinheta */}
    <AbsoluteFill style={{ background: 'radial-gradient(85% 65% at 50% 48%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.75) 100%)' }} />
  </AbsoluteFill>
);

// ---------- tipografia cinética (sem narração) ----------
// cada palavra sobe de dentro de uma máscara, em cascata; o bloco sai com desfoque
const Kin: React.FC<{ f: number; a: number; b: number; lines: string[][]; st?: number; style?: React.CSSProperties; big?: string[] }> = ({ f, a, b, lines, st = 4, style, big = [] }) => {
  const outK = kf(f, [[b - 12, 0], [b, 1]], out);
  let n = 0;
  return (
    <div style={{ opacity: 1 - outK, filter: `blur(${outK * 12}px)`, transform: `scale(${1 + outK * 0.06})`, ...style }}>
      {lines.map((ws, li) => (
        <div key={li} style={{ display: 'flex', justifyContent: 'center', gap: '0.28em' }}>
          {ws.map((w) => {
            const t0 = a + n++ * st;
            const k = kf(f, [[t0, 0], [t0 + 14, 1]], out);
            const isBig = big.includes(w);
            const pop = isBig ? kf(f, [[t0 + 8, 1.22], [t0 + 22, 1]], out) : 1;
            return (
              <span key={w + li} style={{ display: 'inline-block', overflow: 'hidden', padding: '0.06em 0.02em', lineHeight: 1.05 }}>
                <span style={{
                  display: 'inline-block', transform: `translateY(${(1 - k) * 110}%) rotate(${(1 - k) * 6}deg) scale(${pop})`,
                  letterSpacing: isBig ? `${0.02 + 0.12 * (1 - kf(f, [[t0, 0], [t0 + 30, 1]], out))}em` : undefined,
                  fontSize: isBig ? '1.12em' : undefined, color: isBig ? '#FFFFFF' : undefined,
                  textShadow: isBig ? `0 0 ${40 * (1 - k * 0.6)}px rgba(255,255,255,0.35)` : undefined,
                }}>{w}</span>
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

// letras que se aproximam (tracking fecha) e acendem uma a uma
const Spell: React.FC<{ f: number; a: number; text: string; st?: number; style?: React.CSSProperties }> = ({ f, a, text, st = 2, style }) => (
  <div style={{ display: 'flex', justifyContent: 'center', ...style }}>
    {text.split('').map((c, i) => {
      const k = kf(f, [[a + i * st, 0], [a + i * st + 16, 1]], out);
      return <span key={i} style={{ display: 'inline-block', opacity: k, filter: `blur(${(1 - k) * 14}px)`, transform: `translateX(${(1 - k) * (i - text.length / 2) * 22}px) scale(${1.6 - 0.6 * k})`, whiteSpace: 'pre' }}>{c}</span>;
    })}
  </div>
);

const CLIPS: { src: string; from: number; to: number; skip?: number }[] = [
  { src: 'vid/adoracao1.mp4', from: DIVE1 - 8, to: 548 },
  { src: 'vid/adoracao2.mp4', from: 540, to: 640 },
  { src: 'vid/adoracao3.mp4', from: 632, to: DUR },
];

export const MilInsta: React.FC<{ bgm: boolean }> = ({ bgm }) => {
  const f = useCurrentFrame();

  // câmera: escala e ponto de foco (coordenadas locais do celular)
  const s = kf(f, [[0, 0.58], [150, 0.58], [200, 0.66], [290, 0.66], [312, 0.95], [DIVE0, 0.95], [DIVE1, 3.5]]);
  const cx = kf(f, [[0, 0], [150, 0], [200, 0], [290, 0], [312, STATS.x], [DIVE0, STATS.x], [DIVE1, DT.x]]);
  const cy = kf(f, [[0, 0], [150, 0], [200, -120], [290, -120], [312, STATS.y], [DIVE0, STATS.y], [DIVE1, DT.y]]);
  const rx = kf(f, [[0, 14], [150, 8], [200, 4], [290, 4], [312, 2], [DIVE0, 2], [DIVE1, 0]]);
  const ry = kf(f, [[0, -18], [150, -10], [200, -6], [290, -6], [312, -2], [DIVE0, -2], [DIVE1, 0]]);
  const phoneY = kf(f, [[0, 3600], [55, 3600], [140, 0]], out);

  // o sopro: close macro → flutua → voa até a foto de perfil
  const SZ = 520;
  const fly = kf(f, [[95, 0], [LAND, 1]], Easing.bezier(0.6, 0, 0.25, 1));
  const sx = interpolate(fly, [0, 1], [0, AV.x]);
  const sy = interpolate(fly, [0, 1], [kf(f, [[0, -40], [90, -260]]), AV.y]);
  const sz = interpolate(fly, [0, 1], [kf(f, [[0, 1500], [80, 900]]), 3]);
  const ss = interpolate(fly, [0, 1], [kf(f, [[0, 2.6], [80, 1.25]]), (AV.d * 0.62) / SZ]);
  const bob = (1 - fly) * kf(f, [[0, 0], [60, 1]]);
  const srx = interpolate(fly, [0, 1], [kf(f, [[0, 24], [80, -6]]), 0]) + Math.sin(f / 18) * 4 * bob;
  const sry = interpolate(fly, [0, 1], [kf(f, [[0, -52], [80, 16]]), 0]) + Math.cos(f / 22) * 6 * bob;
  const sop = kf(f, [[0, 0], [14, 1]]);

  const phoneOp = kf(f, [[DIVE1 + 2, 1], [DIVE1 + 12, 0]]);
  const vidIn = kf(f, [[DIVE1 - 10, 0], [DIVE1 + 2, 1]]);
  const dark = kf(f, [[DIVE1 + 6, 0], [DIVE1 + 40, 0.5], [END - 10, 0.5], [END + 20, 0.72]]);
  const spot = kf(f, [[0, 0.35], [140, 1]]);

  // contagem final 0 → 1.059 no golpe da trilha
  const cnt = Math.round(kf(f, [[T3 - 14, 0], [T3, 1059]], Easing.bezier(0.2, 0, 0.1, 1)));
  const flash = kf(f, [[T3, 0.55], [T3 + 10, 0]]) + kf(f, [[END, 0.35], [END + 10, 0]]);

  return (
    <AbsoluteFill style={{ background: BLACK }}>
      <Fonts />
      <AbsoluteFill style={{ opacity: phoneOp }}><Backdrop f={f} spot={spot} /></AbsoluteFill>

      {/* palco 3D */}
      <AbsoluteFill style={{ opacity: phoneOp }}>
        <div style={{ position: 'absolute', inset: 0, perspective: 3200, perspectiveOrigin: '50% 45%' }}>
          <div style={{
            position: 'absolute', left: 540, top: 960, transformStyle: 'preserve-3d',
            transform: `translate(${-cx * s}px, ${-cy * s}px) scale(${s}) rotateX(${rx}deg) rotateY(${ry}deg)`,
          }}>
            <div style={{ position: 'absolute', transformStyle: 'preserve-3d', transform: `translateY(${phoneY}px)` }}>
              <Phone f={f} />
            </div>
            {f < LAND && (
              <div style={{ position: 'absolute', transformStyle: 'preserve-3d', opacity: sop, transform: `translate3d(${sx}px, ${sy}px, ${sz}px) rotateX(${srx}deg) rotateY(${sry}deg) scale(${ss})` }}>
                <Sopro size={SZ} />
              </div>
            )}
          </div>
        </div>
      </AbsoluteFill>

      {/* o vídeo de adoração ao fundo */}
      <AbsoluteFill style={{ opacity: vidIn }}>
        {CLIPS.map((c, i) => {
          const k = kf(f, [[c.from, 0], [c.from + 10, 1], [c.to - 8, 1], [c.to, i === CLIPS.length - 1 ? 1 : 0]]);
          return (
            <Sequence key={i} from={c.from} durationInFrames={c.to - c.from}>
              <AbsoluteFill style={{ opacity: i === 0 ? 1 : k, transform: `scale(${kf(f, [[c.from, 1.0], [c.to, 1.08]], Easing.linear)})` }}>
                <OffthreadVideo src={sf(c.src)} startFrom={c.skip ?? 0} muted style={{ width: '100%', height: '100%', objectFit: 'cover'}} />
              </AbsoluteFill>
            </Sequence>
          );
        })}
        <AbsoluteFill style={{ background: `rgba(8,8,8,${dark})` }} />
        <AbsoluteFill style={{ background: 'radial-gradient(90% 70% at 50% 50%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.65) 100%)' }} />
      </AbsoluteFill>

      <AbsoluteFill style={{ background: '#FFFFFF', opacity: flash, mixBlendMode: 'overlay' }} />

      {/* mensagens: tipografia cinética */}
      <AbsoluteFill style={{ color: BONE, textAlign: 'center' }}>
        {f >= T1 && f < T2 && (
          <div style={{ position: 'absolute', top: 740, width: '100%' }}>
            <Kin f={f} a={T1} b={T2} lines={[['NÃO', 'É', 'SOBRE'], ['O', 'QUE'], ['VESTIMOS.']]} big={['VESTIMOS.']} st={5}
              style={{ fontFamily: 'Cinzel', fontWeight: 700, fontSize: 84 }} />
          </div>
        )}
        {f >= T2 && f < T3 && (
          <div style={{ position: 'absolute', top: 740, width: '100%' }}>
            <Kin f={f} a={T2} b={T3 - 6} lines={[['É', 'SOBRE'], ['O', 'QUE'], ['CARREGAMOS.']]} big={['CARREGAMOS.']} st={6}
              style={{ fontFamily: 'Cinzel', fontWeight: 700, fontSize: 84 }} />
          </div>
        )}
        {f >= T3 - 14 && f < END && (
          <div style={{ position: 'absolute', top: 620, width: '100%', opacity: kf(f, [[T3 - 14, 0], [T3 - 6, 1], [END - 12, 1], [END, 0]]), filter: `blur(${kf(f, [[END - 12, 0], [END, 12]])}px)` }}>
            <div style={{ fontFamily: 'Cinzel', fontWeight: 900, fontSize: 260, lineHeight: 1, transform: `scale(${kf(f, [[T3 - 14, 0.8], [T3, 1.25], [T3 + 18, 1]], out)})`, textShadow: `0 0 ${kf(f, [[T3, 90], [T3 + 30, 20]])}px rgba(255,255,255,0.4)` }}>
              {cnt.toLocaleString('pt-BR')}
            </div>
            <Spell f={f} a={T3 + 8} text="SEGUIDORES" st={2} style={{ fontFamily: 'Inter', fontWeight: 500, fontSize: 36, letterSpacing: 16, marginTop: 28, color: '#E3DED3' }} />
            <Kin f={f} a={T3 + 30} b={END + 20} lines={[['carregando', 'o', 'mesmo', 'sopro.']]} st={5}
              style={{ fontFamily: 'CG', fontStyle: 'italic', fontSize: 66, marginTop: 40 }} />
          </div>
        )}
        {f >= END && (
          <div style={{ position: 'absolute', top: 600, width: '100%' }}>
            <Spell f={f} a={END} text="OBRIGADO" st={3} style={{ fontFamily: 'Cinzel', fontWeight: 700, fontSize: 132, lineHeight: 1 }} />
            <Kin f={f} a={END + 26} b={DUR + 40} lines={[['a', 'cada', 'um', 'que', 'segue'], ['com', 'a', 'gente.']]} st={4}
              style={{ fontFamily: 'CG', fontStyle: 'italic', fontSize: 62, marginTop: 34 }} />
            <div style={{ marginTop: 110, opacity: kf(f, [[END + 62, 0], [END + 84, 1]]), transform: `translateY(${kf(f, [[END + 62, 30], [END + 84, 0]], out)}px)` }}>
              <Img src={sf('img/logo-bone.png')} style={{ height: 96, objectFit: 'contain' }} />
              <Spell f={f} a={END + 74} text="@RUAHWEAR_" st={2} style={{ fontFamily: 'Inter', fontWeight: 600, fontSize: 32, letterSpacing: 8, marginTop: 26 }} />
              <Spell f={f} a={END + 92} text="WE CARRY THE SPIRIT." st={1} style={{ fontFamily: 'Inter', fontWeight: 400, fontSize: 24, letterSpacing: 12, marginTop: 18, color: '#9A9893' }} />
            </div>
          </div>
        )}
      </AbsoluteFill>

      {/* som */}
      {bgm && <Audio src={sf('sfx/trilha_impacto.mp3')} volume={(t) => 0.95 * kf(t, [[0, 1], [740, 1], [752, 0]], Easing.linear)} />}
      {/* golpes das letras */}
      {[T1, T2].map((t) => <Sequence key={t} from={t}><Audio src={sf('sfx/whoosh.mp3')} volume={0.28} /></Sequence>)}
      <Sequence from={T1 + 22}><Audio src={sf('sfx/hit-weak.mp3')} volume={0.55} /></Sequence>
      <Sequence from={T2 + 28}><Audio src={sf('sfx/hit-weak.mp3')} volume={0.6} /></Sequence>
      <Sequence from={T3 - 14} durationInFrames={14}><Audio src={sf('sfx/clock-knob-spin.mp3')} volume={0.22} loop /></Sequence>
      <Sequence from={T3}><Audio src={sf('sfx/impacto.mp3')} volume={0.5} /></Sequence>
      <Sequence from={T3 + 8}><Audio src={sf('sfx/brilho.mp3')} volume={0.3} /></Sequence>
      <Sequence from={END + 74}><Audio src={sf('sfx/sparkle-touch.mp3')} volume={0.3} /></Sequence>
      <Sequence from={0}><Audio src={sf('sfx/sopro.mp3')} volume={0.5} /></Sequence>
      <Sequence from={95}><Audio src={sf('sfx/whoosh.mp3')} volume={0.4} /></Sequence>
      <Sequence from={LAND - 1}><Audio src={sf('sfx/hit-weak.mp3')} volume={0.35} /></Sequence>
      <Sequence from={LAND}><Audio src={sf('sfx/sparkle-touch.mp3')} volume={0.3} /></Sequence>
      <Sequence from={C0} durationInFrames={HIT - C0}><Audio src={sf('sfx/clock-knob-spin.mp3')} volume={0.16} loop /></Sequence>
      <Sequence from={HIT}><Audio src={sf('sfx/brilho.mp3')} volume={0.35} /></Sequence>
      <Sequence from={DIVE0}><Audio src={sf('sfx/zoom-air-fast.mp3')} volume={0.3} /></Sequence>
      <Sequence from={DIVE1}><Audio src={sf('sfx/impacto.mp3')} volume={0.4} /></Sequence>
      <Sequence from={END}><Audio src={sf('sfx/impacto.mp3')} volume={0.45} /></Sequence>
      <Sequence from={END}><Audio src={sf('sfx/vento.mp3')} volume={0.25} /></Sequence>
    </AbsoluteFill>
  );
};
