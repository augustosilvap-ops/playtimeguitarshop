import React from 'react';
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';

// RUAH · 1.000 seguidores — "o post sai do Instagram" (3D, fundo bone, peça preta).
// Linguagem da referência: objeto em close macro → celular sobe → objeto mergulha na tela →
// câmera empurra até o contador → recua com o objeto flutuando na frente → close macro final.
export const DUR = 540; // 18 s a 30 fps

const BONE = '#EEEAE1', BONE2 = '#E3DED3', INK = '#15120F', TAUPE = '#B9A88C';
const SW = 1290, SH = 2796, BZ = 44; // tela do iPhone em px nativos (3x) e moldura

const io = Easing.bezier(0.45, 0, 0.2, 1);
const out = Easing.bezier(0.16, 1, 0.3, 1);
const kf = (f: number, pts: [number, number][], ease = io) =>
  interpolate(f, pts.map((p) => p[0]), pts.map((p) => p[1]), {
    easing: ease, extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
const img = (n: string) => staticFile(`img/${n}`);

// ---------- grade do perfil (posts reais da marca, mais novo primeiro) ----------
const HERO = '03_4_mockup_costas.jpg';
const POSTS: { src: string; reel?: boolean; carr?: boolean }[] = [
  { src: HERO, carr: true },
  { src: '01_2_modelo_costas.jpg', reel: true }, { src: '02_2_modelo_costas.jpg', reel: true },
  { src: '04_2_modelo_costas.jpg', reel: true }, { src: '03_1_modelo_frente.jpg', reel: true },
  { src: '01_1_modelo_frente.jpg', carr: true }, { src: '02_1_modelo_frente.jpg', carr: true },
  { src: '04_1_modelo_frente.jpg', carr: true }, { src: '01_4_mockup_costas.jpg', carr: true },
  { src: '02_4_mockup_costas.jpg' }, { src: '04_4_mockup_costas.jpg' },
];
const GRID_TOP = 1262, GAP = 4, TW = (SW - 2 * GAP) / 3, TH = (TW * 4) / 3;
// centro do slot 0 em coordenadas locais do celular (origem no centro da tela)
const SLOT0 = { x: TW / 2 - SW / 2, y: GRID_TOP + TH / 2 - SH / 2 };
const FOC = { x: 590 - SW / 2, y: 560 - SH / 2 }; // enquadramento do close: avatar + números

// ---------- contador que rola ----------
const fmtDigits = (v: number) => {
  const units = v % 10;
  const col = (i: number) => {
    const p = Math.pow(10, i);
    const base = Math.floor(v / p) % 10;
    const rem = (v % p) - (p - 1);
    return i === 0 ? units : base + Math.max(0, Math.min(1, rem));
  };
  return [col(2), col(1), col(0)];
};
const Roll: React.FC<{ d: number; h: number }> = ({ d, h }) => (
  <span style={{ display: 'inline-block', height: h, overflow: 'hidden', verticalAlign: 'top' }}>
    <span style={{ display: 'block', transform: `translateY(${-d * h}px)` }}>
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((n, i) => (
        <span key={i} style={{ display: 'block', height: h, lineHeight: `${h}px` }}>{n}</span>
      ))}
    </span>
  </span>
);
const Counter: React.FC<{ f: number }> = ({ f }) => {
  const v = kf(f, [[200, 812], [285, 1000]], Easing.bezier(0.22, 0.6, 0.25, 1));
  const lead = kf(f, [[279, 0], [291, 1]], out); // "1." entra quando vira o milhar
  const h = 66;
  const digits = v >= 999.999 ? [0, 0, 0] : fmtDigits(v);
  return (
    <span style={{ display: 'inline-flex', fontWeight: 700, fontSize: 58, height: h, fontVariantNumeric: 'tabular-nums' }}>
      <span style={{ display: 'inline-block', overflow: 'hidden', width: lead * 52, opacity: lead }}>1.</span>
      {digits.map((d, i) => <Roll key={i} d={d} h={h} />)}
    </span>
  );
};

// ---------- ícones simples (traço) ----------
const Ico: React.FC<{ d: string; s?: number; w?: number }> = ({ d, s = 76, w = 5 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={INK} strokeWidth={w / 3} strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);
const I = {
  plus: 'M12 5v14M5 12h14',
  menu: 'M4 7h16M4 12h16M4 17h16',
  grid: 'M4 4h16v16H4zM4 9.3h16M4 14.6h16M9.3 4v16M14.6 4v16',
  reel: 'M4 4h16v16H4zM4 9h16M9 4l2 5M14 4l2 5M10 12.5v5l4.5-2.5z',
  tag: 'M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM5 20c1.5-3.5 4-5 7-5s5.5 1.5 7 5M4 4h16v16H4z',
  home: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4',
  send: 'M21 3L10 14M21 3l-7 18-4-7-7-4z',
  heart: 'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z',
  addp: 'M10 12a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM3.5 20c1-3.3 3.4-5 6.5-5s5.5 1.7 6.5 5M19 8v6M16 11h6',
};

const Avatar: React.FC<{ d: number }> = ({ d }) => (
  <div style={{ width: d, height: d, borderRadius: '50%', background: '#0E0E0E', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
    <Img src={img('simbolo-bone.png')} style={{ width: d * 0.46, height: d * 0.46, objectFit: 'contain' }} />
  </div>
);

// ---------- a tela: perfil @ruahwear_ ----------
const Profile: React.FC<{ f: number; heroVisible: boolean }> = ({ f, heroVisible }) => {
  const hit = kf(f, [[284, 0], [290, 1], [330, 0]], out);
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#FFFFFF', fontFamily: 'Inter', color: INK, overflow: 'hidden' }}>
      {/* status bar */}
      <div style={{ position: 'absolute', top: 58, left: 120, fontSize: 52, fontWeight: 600 }}>14:06</div>
      <div style={{ position: 'absolute', top: 64, right: 110, display: 'flex', gap: 18, alignItems: 'center' }}>
        {[14, 22, 30, 38].map((hh, i) => <div key={i} style={{ width: 10, height: hh, background: INK, borderRadius: 3, alignSelf: 'flex-end' }} />)}
        <div style={{ marginLeft: 14, width: 78, height: 38, border: `4px solid ${INK}`, borderRadius: 12, padding: 4 }}>
          <div style={{ width: '77%', height: '100%', background: INK, borderRadius: 5 }} />
        </div>
      </div>
      {/* cabeçalho */}
      <div style={{ position: 'absolute', top: 178, left: 48, right: 48, display: 'flex', alignItems: 'center' }}>
        <Ico d={I.plus} s={80} />
        <div style={{ flex: 1, textAlign: 'center', fontSize: 64, fontWeight: 700, letterSpacing: -0.5 }}>ruahwear_ <span style={{ fontSize: 40 }}>⌄</span></div>
        <Ico d={I.menu} s={80} />
      </div>
      {/* avatar + nome + números */}
      <div style={{ position: 'absolute', top: 330, left: 48 }}>
        <div style={{ padding: 9, borderRadius: '50%', border: '1px solid #DBDBDB' }}><Avatar d={262} /></div>
      </div>
      <div style={{ position: 'absolute', top: 344, left: 390, fontSize: 48, fontWeight: 600 }}>RUAH - Streetwear</div>
      <div style={{ position: 'absolute', top: 420, left: 390, right: 40, display: 'flex' }}>
        {[
          { n: <span style={{ fontWeight: 700, fontSize: 58 }}>11</span>, l: 'posts' },
          { n: <Counter f={f} />, l: 'seguidores', hi: true },
          { n: <span style={{ fontWeight: 700, fontSize: 58 }}>20</span>, l: 'seguindo' },
        ].map((c, i) => (
          <div key={i} style={{ flex: 1, position: 'relative' }}>
            {c.hi && (
              <div style={{
                position: 'absolute', left: -26, top: -18, width: 300, height: 170, borderRadius: 40,
                background: `rgba(185,168,140,${0.28 * hit})`, transform: `scale(${0.9 + 0.1 * hit})`,
              }} />
            )}
            <div style={{ position: 'relative', height: 66 }}>{c.n}</div>
            <div style={{ position: 'relative', fontSize: 44, marginTop: 10 }}>{c.l}</div>
          </div>
        ))}
      </div>
      {/* bio real */}
      <div style={{ position: 'absolute', top: 640, left: 48, right: 48, fontSize: 44, lineHeight: '60px' }}>
        <div style={{ fontWeight: 600 }}>WE CARRY THE SPIRIT.</div>
        <div>Streetwear com propósito. Ez 37:9</div>
        <div>Não é sobre o que vestimos.</div>
        <div>↓ Compre no site</div>
        <div style={{ color: '#00376B', fontWeight: 600 }}>🔗 useruah.com</div>
      </div>
      {/* botões */}
      <div style={{ position: 'absolute', top: 990, left: 48, right: 48, display: 'flex', gap: 18 }}>
        {['Seguindo  ⌄', 'Mensagem'].map((t) => (
          <div key={t} style={{ flex: 1, height: 104, borderRadius: 26, background: '#EFEFEF', fontSize: 44, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{t}</div>
        ))}
        <div style={{ width: 104, height: 104, borderRadius: 26, background: '#EFEFEF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Ico d={I.addp} s={60} /></div>
      </div>
      {/* abas */}
      <div style={{ position: 'absolute', top: GRID_TOP - 130, left: 0, right: 0, height: 128, display: 'flex' }}>
        {[I.grid, I.reel, I.tag].map((d, i) => (
          <div key={i} style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: i === 0 ? 1 : 0.45, borderBottom: i === 0 ? `4px solid ${INK}` : '1px solid #DBDBDB' }}>
            <Ico d={d} s={70} />
          </div>
        ))}
      </div>
      {/* grade */}
      {POSTS.map((p, i) => {
        const x = (i % 3) * (TW + GAP), y = GRID_TOP + Math.floor(i / 3) * (TH + GAP);
        const empty = i === 0 && !heroVisible;
        return (
          <div key={i} style={{ position: 'absolute', left: x, top: y, width: TW, height: TH, background: empty ? '#F2F0EC' : '#ddd', overflow: 'hidden' }}>
            {!empty && <Img src={img(p.src)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
            {!empty && (p.reel || p.carr) && (
              <div style={{ position: 'absolute', top: 22, right: 22, width: 46, height: 46 }}>
                <svg viewBox="0 0 24 24" width={46} height={46} fill="#fff" style={{ filter: 'drop-shadow(0 1px 3px rgba(0,0,0,.5))' }}>
                  {p.reel ? <path d="M4 4h16v16H4zM10 9v6l5-3z" fillRule="evenodd" /> : <path d="M7 3h14v14h-2V5H7zM3 7h13v14H3z" />}
                </svg>
              </div>
            )}
          </div>
        );
      })}
      {/* barra inferior */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 250, background: 'rgba(255,255,255,0.97)', borderTop: '1px solid #DBDBDB', display: 'flex', justifyContent: 'space-around', paddingTop: 36 }}>
        {[I.home, I.reel, I.send, I.search].map((d, i) => <Ico key={i} d={d} s={82} />)}
        <div style={{ padding: 4, border: `4px solid ${INK}`, borderRadius: '50%', height: 74 }}><Avatar d={66} /></div>
      </div>
    </div>
  );
};

// ---------- o celular ----------
const Phone: React.FC<{ f: number; heroVisible: boolean; sheen: number }> = ({ f, heroVisible, sheen }) => (
  <div style={{
    position: 'absolute', left: -SW / 2 - BZ, top: -SH / 2 - BZ, width: SW + 2 * BZ, height: SH + 2 * BZ,
    borderRadius: 220, background: 'linear-gradient(135deg,#3a3a3d 0%,#141416 40%,#2b2b2e 100%)',
    boxShadow: 'inset 0 0 0 5px #4a4a4e, inset 0 0 0 12px #0b0b0c',
  }}>
    {/* botões laterais */}
    {[[-10, 560, 150], [-10, 760, 240], [-10, 1040, 240], [SW + 2 * BZ - 4, 860, 360]].map(([x, y, h], i) => (
      <div key={i} style={{ position: 'absolute', left: x, top: y, width: 14, height: h, borderRadius: 8, background: '#2a2a2d' }} />
    ))}
    <div style={{ position: 'absolute', left: BZ, top: BZ, width: SW, height: SH, borderRadius: 176, overflow: 'hidden', background: '#fff' }}>
      <Profile f={f} heroVisible={heroVisible} />
      <div style={{ position: 'absolute', top: 38, left: SW / 2 - 190, width: 380, height: 112, borderRadius: 60, background: '#000' }} />
      {/* reflexo do vidro: um só, recortado no raio da tela */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `linear-gradient(115deg, rgba(255,255,255,0) ${20 + sheen * 40}%, rgba(255,255,255,0.22) ${28 + sheen * 40}%, rgba(255,255,255,0) ${40 + sheen * 40}%)`,
      }} />
    </div>
  </div>
);

// ---------- o post (objeto 3D) ----------
const PW = 760, PH = (PW * 4) / 3;
const Post: React.FC<{ shadow: number }> = ({ shadow }) => (
  <div style={{ position: 'absolute', left: -PW / 2, top: -PH / 2, width: PW, height: PH, transformStyle: 'preserve-3d' }}>
    <div style={{ position: 'absolute', inset: 0, borderRadius: 26, background: '#1c1b1a', transform: 'translateZ(-10px)' }} />
    <div style={{
      position: 'absolute', inset: 0, borderRadius: 26, overflow: 'hidden',
      boxShadow: `0 ${40 * shadow}px ${90 * shadow}px rgba(30,24,16,${0.32 * shadow}), 0 ${8 * shadow}px ${20 * shadow}px rgba(30,24,16,${0.25 * shadow})`,
    }}>
      <Img src={img(HERO)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      <div style={{ position: 'absolute', inset: 0, borderRadius: 26, boxShadow: 'inset 0 0 0 2px rgba(255,255,255,0.18)' }} />
    </div>
  </div>
);

const Fonts = () => (
  <style>{`
    @font-face{font-family:Inter;src:url(${staticFile('fonts/Inter-Regular.otf')});font-weight:400}
    @font-face{font-family:Inter;src:url(${staticFile('fonts/Inter-Medium.otf')});font-weight:500}
    @font-face{font-family:Inter;src:url(${staticFile('fonts/Inter-SemiBold.otf')});font-weight:600}
    @font-face{font-family:Inter;src:url(${staticFile('fonts/Inter-Bold.otf')});font-weight:700}
    @font-face{font-family:Cinzel;src:url(${staticFile('fonts/cinzel700.ttf')});font-weight:700}
    @font-face{font-family:CG;src:url(${staticFile('fonts/cg400i.ttf')});font-style:italic;font-weight:400}
    @font-face{font-family:CG;src:url(${staticFile('fonts/cgi600.ttf')});font-style:italic;font-weight:600}
  `}</style>
);

export const MilInsta: React.FC<{ bgm: boolean }> = ({ bgm }) => {
  const f = useCurrentFrame();

  // ----- câmera / grupo do celular -----
  const s = kf(f, [[0, 0.50], [215, 0.50], [275, 0.84], [335, 0.84], [385, 0.44], [455, 0.44], [520, 0.47]]);
  const tx = kf(f, [[0, 0], [215, 0], [275, -FOC.x * 0.84], [335, -FOC.x * 0.84], [385, 70], [520, 70]]);
  const ty = kf(f, [[0, 40], [215, 40], [275, -FOC.y * 0.84], [335, -FOC.y * 0.84], [385, 300], [520, 300]]);
  const rx = kf(f, [[0, 16], [150, 9], [215, 7], [275, 4], [335, 4], [385, 8], [520, 6]]);
  const ry = kf(f, [[0, -20], [150, -12], [215, -9], [275, -4], [335, -4], [385, 16], [520, 20]]);
  const rz = kf(f, [[0, 0], [215, 0], [275, 0], [385, -2], [520, -2]]);
  const phoneY = kf(f, [[0, 3600], [70, 3600], [150, 0]], out); // celular sobe

  // ----- o post: local ao grupo do celular -----
  const land = 186, lift = 345;
  const heroVisible = f >= land && f < lift;
  const pT = (a: number, b: number) => [[0, a], [land - 50, a], [land, b]] as [number, number][];
  // fase 1: flutua na frente, fase 2: mergulha no slot, fase 3: sai de novo e flutua
  let px: number, py: number, pz: number, ps: number, prx: number, pry: number, prz: number;
  if (f < land) {
    const settle = kf(f, [[0, 0], [80, 1]], Easing.bezier(0.2, 0.7, 0.2, 1));
    px = kf(f, pT(0, SLOT0.x)); py = kf(f, [[0, -120], [80, -160], [land - 50, -420], [land, SLOT0.y]]);
    pz = kf(f, [[0, 900], [80, 700], [land - 50, 760], [land, 2]]);
    ps = kf(f, [[0, 3.4], [80, 1.45], [land - 50, 1.35], [land, TW / PW]]);
    prx = kf(f, [[0, 18], [80, -8], [land - 50, -6], [land, 0]]) + Math.sin(f / 22) * 2 * settle;
    pry = kf(f, [[0, -38], [80, 14], [land - 50, 10], [land, 0]]) + Math.cos(f / 26) * 3 * settle;
    prz = kf(f, [[0, -9], [80, -3], [land - 50, -2], [land, 0]]);
  } else {
    const fl = Math.max(0, f - 400);
    px = kf(f, [[lift, SLOT0.x], [400, -130], [520, -150]]);
    py = kf(f, [[lift, SLOT0.y], [400, 260], [520, 240]]);
    pz = kf(f, [[lift, 2], [400, 1050], [520, 1100]]);
    ps = kf(f, [[lift, TW / PW], [400, 1.12], [455, 1.12], [520, 3.4]]);
    prx = kf(f, [[lift, 0], [400, 4], [520, 10]]) + Math.sin(fl / 20) * 1.5;
    pry = kf(f, [[lift, 0], [400, -26], [455, -24], [520, -34]]) + Math.cos(fl / 24) * 2;
    prz = kf(f, [[lift, 0], [400, 3], [520, 6]]);
  }
  const postShadow = f < land ? kf(f, [[land - 30, 1], [land, 0.15]]) : kf(f, [[lift, 0.15], [380, 1]]);
  const showPost = !heroVisible;

  // ----- foco (rack focus) e macro final -----
  const blur = kf(f, [[0, 14], [45, 0], [470, 0], [500, 10]]);
  const endCard = kf(f, [[478, 0], [496, 1]]);
  const head = kf(f, [[392, 0], [420, 1], [462, 1], [478, 0]], out);
  const sheen = kf(f, [[140, 0], [215, 1]]);

  return (
    <AbsoluteFill style={{ background: BONE }}>
      <Fonts />
      <AbsoluteFill style={{ background: `radial-gradient(120% 80% at 50% 42%, #F6F3EC 0%, ${BONE} 50%, ${BONE2} 100%)` }} />
      <AbsoluteFill style={{ filter: `blur(${blur}px)` }}>
        <div style={{ position: 'absolute', inset: 0, perspective: 3200, perspectiveOrigin: '50% 45%' }}>
          <div style={{
            position: 'absolute', left: 540, top: 960, transformStyle: 'preserve-3d',
            transform: `translate(${tx}px, ${ty}px) scale(${s}) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`,
          }}>
            <div style={{ position: 'absolute', transformStyle: 'preserve-3d', transform: `translateY(${phoneY}px)` }}>
              <div style={{ position: 'absolute', left: -SW / 2, top: -SH / 2, width: SW, height: SH, borderRadius: 220,
                background: 'rgba(45,35,25,0.55)', filter: 'blur(90px)', transform: 'translate3d(90px, 120px, -260px)' }} />
              <Phone f={f} heroVisible={heroVisible} sheen={sheen} />
            </div>
            {showPost && (
              <div style={{
                position: 'absolute', transformStyle: 'preserve-3d',
                transform: `translate3d(${px}px, ${py}px, ${pz}px) rotateX(${prx}deg) rotateY(${pry}deg) rotateZ(${prz}deg) scale(${ps})`,
              }}>
                <Post shadow={postShadow} />
              </div>
            )}
          </div>
        </div>
      </AbsoluteFill>

      {/* título no recuo */}
      <AbsoluteFill style={{ alignItems: 'center', paddingTop: 150, opacity: head }}>
        <Img src={img('logo-preto.png')} style={{ height: 124, objectFit: 'contain', transform: `translateY(${(1 - head) * 24}px)` }} />
        <div style={{ marginTop: 26, fontFamily: 'CG', fontStyle: 'italic', fontSize: 78, color: INK, transform: `translateY(${(1 - head) * 30}px)` }}>
          Mil pessoas. Um só sopro.
        </div>
      </AbsoluteFill>

      {/* cartão final */}
      <AbsoluteFill style={{ background: BONE, opacity: endCard, alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', transform: `scale(${1.04 - 0.04 * endCard})` }}>
          <div style={{ fontFamily: 'Cinzel', fontWeight: 700, fontSize: 210, color: INK, letterSpacing: 6, lineHeight: 1 }}>1.000</div>
          <div style={{ fontFamily: 'Inter', fontWeight: 500, fontSize: 30, letterSpacing: 14, color: '#6f6a62', marginTop: 18 }}>SEGUIDORES</div>
          <div style={{ width: 80, height: 2, background: TAUPE, margin: '54px auto' }} />
          <div style={{ fontFamily: 'CG', fontStyle: 'italic', fontSize: 58, color: INK }}>Obrigado por carregarem com a gente.</div>
          <Img src={img('logo-preto.png')} style={{ height: 70, marginTop: 80, objectFit: 'contain' }} />
          <div style={{ fontFamily: 'Inter', fontWeight: 600, fontSize: 32, letterSpacing: 6, color: INK, marginTop: 26 }}>@RUAHWEAR_</div>
        </div>
      </AbsoluteFill>

      {/* grão leve */}
      <AbsoluteFill style={{ opacity: 0.05, mixBlendMode: 'multiply', background: 'repeating-radial-gradient(circle at 30% 40%, #000 0 1px, transparent 1px 3px)' }} />

      {/* som */}
      {bgm && <Audio src={staticFile('sfx/trilha.mp3')} volume={(t) => kf(t, [[0, 0], [20, 0.55], [470, 0.55], [DUR - 5, 0]], Easing.linear)} />}
      <Sequence from={0}><Audio src={staticFile('sfx/sopro.mp3')} volume={0.35} /></Sequence>
      <Sequence from={84}><Audio src={staticFile('sfx/zoom-air-fast.mp3')} volume={0.22} /></Sequence>
      <Sequence from={140}><Audio src={staticFile('sfx/whoosh.mp3')} volume={0.4} /></Sequence>
      <Sequence from={land - 2}><Audio src={staticFile('sfx/paper-slide.mp3')} volume={0.35} /></Sequence>
      <Sequence from={land}><Audio src={staticFile('sfx/hit-weak.mp3')} volume={0.3} /></Sequence>
      <Sequence from={214}><Audio src={staticFile('sfx/ui-zoom-in.mp3')} volume={0.22} /></Sequence>
      <Sequence from={228} durationInFrames={58}><Audio src={staticFile('sfx/clock-knob-spin.mp3')} volume={0.18} /></Sequence>
      <Sequence from={284}><Audio src={staticFile('sfx/impacto.mp3')} volume={0.45} /></Sequence>
      <Sequence from={285}><Audio src={staticFile('sfx/brilho.mp3')} volume={0.35} /></Sequence>
      <Sequence from={lift}><Audio src={staticFile('sfx/whoosh.mp3')} volume={0.35} /></Sequence>
      <Sequence from={462}><Audio src={staticFile('sfx/zoom-air-fast.mp3')} volume={0.2} /></Sequence>
      <Sequence from={494}><Audio src={staticFile('sfx/sopro.mp3')} volume={0.3} /></Sequence>
    </AbsoluteFill>
  );
};
