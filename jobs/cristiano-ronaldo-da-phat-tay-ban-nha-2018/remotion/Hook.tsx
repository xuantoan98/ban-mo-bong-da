import React from 'react';
import { AbsoluteFill } from 'remotion';
import { LenBanMo } from '../../../src/LenBanMo';
import { Plate } from '../../cu-sut-phat-roberto-carlos-1997/remotion/ui';
import { C, Foot, Footage, Screen, Sfx, d, type P2 } from './kit';
import { FULL, HOT, Neon, Shot, Shout, hero, pushIn } from './tech';
import { BALL, Big, Clock, GK, Hero, Lock, NEO, Play, Ring, Slow, T, Track, WARN, Wide, lin, live, mix, prog, range, safe, wide, type Fx, type Scene } from './parts';
import { START, gkN, rearBall } from './geo';
import { part } from './timeline';

const HK = part('Hook'), IN = part('Intro'), K = HK.cues;
export const Flash: React.FC<{ s: number; o?: number; k?: number }> = ({ s, o = 0.7, k = 3 }) => s < 0 || s > 20 ? null : <AbsoluteFill style={{ background: '#fff', opacity: o * Math.exp(-s / k) }} />;
/** Trọn bàn thắng. s = 0 ở khung 71 góc rộng, tốc độ thật; chân chạm bóng s = 28 (khung 99), bóng vào lưới s = 60; rồi góc trước (quay chậm) thấy bóng vào lưới, rồi ăn mừng. */
export const KICKS = 28, GOALS = 60;
const FRONT = 90, NET2 = FRONT + 47, JOY = 142;
export const Goal: React.FC<{ s: number }> = ({ s }) => {
  if (s >= JOY) return <Footage n={Math.min(265, 171 + s - JOY)} cam={safe({ x: 958, y: 540, z: FULL + 0.01 })} />;
  if (s >= FRONT) return <Footage n={500 + s - FRONT} cam={safe({ x: 958, y: 540, z: FULL + 0.05 * prog(s, FRONT, JOY) + 0.06 * (s >= NET2 ? Math.exp(-(s - NET2) / 6) : 0) })} />;
  const n = Math.max(24, 71 + s), k = prog(n, 60, 98), z = FULL + 0.14 * k + (s >= KICKS ? 0.06 * Math.exp(-(s - KICKS) / 6) : 0);
  return <Footage n={n} cam={safe({ x: mix(958, mix(860, 1040, prog(n, 99, 128)), k), y: 600, z })} />;
};
export const Beats: React.FC<{ at: number; roar?: number }> = ({ at: a, roar = 0.55 }) => <><Sfx at={a + KICKS} name="kick" volume={0.9} /><Sfx at={a + GOALS} name="net" volume={0.65} /><Sfx at={a + GOALS + 2} name="roar" volume={roar} /><Sfx at={a + NET2} name="net" volume={0.5} /><Sfx at={a + JOY - 2} name="roar" volume={roar * 0.8} /></>;

/* ---------- Mẫu 2 (người dùng chọn 24/12/2026): số 7 khổng lồ dựng lên sau lưng Ronaldo ---------- */
const FRZ = 24, rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const SEVEN: P2[] = [[392, 212], [912, 212], [912, 335], [672, 985], [505, 985], [742, 352], [392, 352]];
/** Số 7 sau lưng; s: khung kể từ lúc dừng hình. */
export const Seven: React.FC<{ s: number; f: number }> = ({ s, f }) => {
  const up = prog(s, 2, 16), dy = 900 * (1 - up) ** 2, seven = SEVEN.map(([x, y]): P2 => [x, y + dy]), sweep = -300 + ((s * 26) % 1500);
  return <><defs><linearGradient id="g7" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF3C4" /><stop offset="0.35" stopColor={BALL} /><stop offset="1" stopColor="#B4540A" /></linearGradient><radialGradient id="r7" gradientUnits="userSpaceOnUse" cx={650} cy={560} r={900}><stop offset="0" stopColor={BALL} stopOpacity="0.55" /><stop offset="1" stopColor={HOT} stopOpacity="0" /></radialGradient><radialGradient id="du"><stop offset="0" stopColor="#E8D6AE" stopOpacity="0.8" /><stop offset="1" stopColor="#E8D6AE" stopOpacity="0" /></radialGradient><clipPath id="c7"><path d={d(seven)} /></clipPath><clipPath id="gr"><rect x={-200} y={-200} width={2400} height={1190} /></clipPath></defs>
    <g opacity={up}>{range(0, 17, 18).map((i) => { const a = (i * Math.PI) / 9 + f * 0.006, w = 0.05 + 0.05 * rnd(i); return <path key={i} d={`M650 560L${650 + 1700 * Math.cos(a - w)} ${560 + 1700 * Math.sin(a - w)}L${650 + 1700 * Math.cos(a + w)} ${560 + 1700 * Math.sin(a + w)}Z`} fill="url(#r7)" opacity={0.6} />; })}</g>
    <g clipPath="url(#gr)">{range(0, 8, 9).map((i) => <path key={i} d={d(seven.map(([x, y]): P2 => [x + (9 - i) * 5, y + (9 - i) * 2.4]))} fill="#5A2303" stroke="#2C1000" strokeWidth={2} />)}
      <path d={d(seven)} fill="url(#g7)" /><g clipPath="url(#c7)"><path d={`M${392 + sweep} 200l120 0l-300 800l-120 0Z`} fill="#fff" opacity={0.55} /></g><path d={d(seven)} fill="none" stroke="#FFF8DC" strokeWidth={5} strokeLinejoin="round" /></g>
    {s > 14 && range(0, 25, 26).map((i) => { const k = prog(s, 14, 40 + 30 * rnd(i)); return k < 1 && <ellipse key={i} cx={590 + (rnd(i) - 0.5) * 900 * k} cy={985 - 90 * rnd(i + 5) * k} rx={20 + 50 * k} ry={10 + 22 * k} fill="url(#du)" opacity={0.5 * (1 - k) * Math.min(1, k * 4)} />; })}</>;
};
/** Nền tối dần về bên phải để chữ dễ đọc. */
export const Side: React.FC<{ x?: number; o?: number }> = ({ x = 1080, o = 0.9 }) => <><defs><linearGradient id="sd" x1="0" x2="1"><stop offset="0" stopColor="#020B10" stopOpacity="0" /><stop offset="0.45" stopColor="#020B10" stopOpacity="0.9" /></linearGradient></defs><rect x={x} width={1920 - x} height={1080} fill="url(#sd)" opacity={o} /></>;
/** Hai đôi găng tay của De Gea ở khung 543. */
export const GLOVE: P2[] = [[1006, 908], [1176, 992]];
export const HEAD: P2 = [1048, 655];
const V1 = K[0].from, VR = V1 + 18, V2 = V1 + 47, V3 = V2 + 15;
const h: Scene[] = [
  ({ f }) => {
    const s = f - FRZ, n = Math.min(466, 454 + Math.floor(f / 2)), hit = s >= 0 ? Math.exp(-s / 6) : 0, land = s >= 16 ? 16 * Math.exp(-(s - 16) / 5) : 0, z = 1.27 + 0.06 * prog(f, 0, 190) + 0.05 * hit, cam = safe({ x: 700 + land * Math.sin(f * 2.1), y: 612 + land * Math.cos(f * 2.7), z }), b = hero(466).ball, glow = 0.5 + 0.5 * Math.sin(f / 7), k = 0.88, q = 0.94;
    return <><Shot n={n} cam={cam} dim={prog(s, 0, 8) * 1.05} ball tight={s > 0} back={s > 0 && <Seven s={s} f={f} />}><Neon n={466} s={s - 12} f={f} z={z * 1.1} scan={(s - 34) / 32} />
      {s > 12 && <><circle cx={b[0]} cy={b[1]} r={52 + 4 * glow} fill="none" stroke="#fff" strokeWidth={7} opacity={prog(s, 12, 18)} /><circle cx={b[0]} cy={b[1]} r={52 + 170 * ((s % 34) / 34)} fill="none" stroke={BALL} strokeWidth={5} opacity={1 - (s % 34) / 34} /></>}</Shot>
      <Screen><Side o={0.92 * prog(s, 2, 14)} /><Shout x={1550} y={340} s={f - V1} size={74 * k}>CRISTIANO</Shout><Shout x={1550} y={340 + 124 * k} s={f - VR} size={136 * k} color={NEO}>RONALDO!</Shout><Shout x={1550} y={640} s={f - V2} size={118 * q} color={BALL}>SIÊU PHẨM</Shout><Shout x={1550} y={640 + 138 * q} s={f - V3} size={118 * q}>CỦA SỐ 7</Shout></Screen><Flash s={s} o={0.55} /><Foot /></>;
  },
  ({ f }) => <><Goal s={f - K[2].from} /><Foot /></>,
  ({ f }) => { const s = f - K[2].from; return <><Goal s={s} /><Flash s={s - KICKS} o={0.35} /><Flash s={s - NET2} o={0.25} /><Foot /></>; },
  ({ s, at: k }) => { const go = k(0.62) > 0; return go ? <><Slow n={543} cam={wide} /><Flash s={k(0.62)} o={0.4} /></> : <><Slow n={Math.max(24, Math.round(166 - s * 3.6))} cam={wide} /><Screen>{range(0, 5, 6).map((i) => <rect key={i} y={(i * 211 + s * 97) % 1080} width={1920} height={6} fill="#fff" opacity={0.28} />)}<T x={960} y={960} size={90} weight={900} anchor="middle" halo>◀◀</T></Screen></>; },
  ({ f, at: k }) => <Hero n={543} cam={pushIn(safe(wide), [1000, 800], 1.7, k(0.42), 26)} s={k(0.46)} f={f} scan={k(0.55) / 34} over={(q) => <Lock p={q([1100, 800])} r={190} s={k(0.6)} f={f} text="DAVID DE GEA" sub="thủ môn Tây Ban Nha" dx={-420} dy={-250} color={GK} />} />,
  ({ f, u, at: k }) => { const run = k(0.24) > 0 && k(0.64) < 0; return run ? <><Slow n={Math.round(mix(516, 543, prog(k(0.24), 0, mix(0, 1, 1) * (k(0.24) - k(0.64)), lin)))} cam={safe({ x: 958, y: 560, z: FULL + 0.02 })} over={() => <Clock x={360} y={330} t={Math.min(1, prog(k(0.3), 0, 45, lin))} s={k(0.3)} label="thời gian bay thật" color={BALL} />} /></> : <Hero n={543} cam={safe({ x: 900, y: 740, z: 1.5 + 0.06 * u })} s={60} f={f} over={(q) => <>{k(0.64) > 0 && GLOVE.map((g, i) => <circle key={i} cx={q(g)[0]} cy={q(g)[1]} r={64 + 5 * Math.sin(f / 4)} fill="none" stroke={BALL} strokeWidth={8} />)}<Big x={470} y={560} s={k(0.72)} size={104} color={GK}>KHÔNG</Big><Big x={470} y={690} s={k(0.8)} size={104} color={GK}>BAY NGƯỜI</Big></>} />; },
  ({ f, u, at: k }) => <Hero n={543} cam={safe({ x: 900, y: 730, z: 1.56 + 0.12 * u })} s={60} f={f} over={() => <><Shout x={450} y={520} s={k(0.05)} size={96}>VÌ SAO</Shout><Shout x={450} y={660} s={k(0.72)} size={104} color={BALL}>CHỈ ĐỨNG</Shout><Shout x={450} y={790} s={k(0.86)} size={104} color={BALL}>NHÌN?</Shout></>} />,
  ({ f, u, at: k }) => { const n = Math.round(mix(294, 330, prog(u, 0.02, 0.6, lin))); return <Slow n={n} cam={pushIn(safe(wide), [1180, 480], 1.45, k(0.6), 24)} over={(q) => k(0.62) > 0 && <><Lock p={q(rearBall(n))} r={76} s={k(0.62)} f={f} text="NGOÀI CỘT DỌC" dx={-330} dy={40} color={WARN} size={48} /><Shout x={960} y={930} s={k(0.8)} size={112} color={WARN}>MỘT CÚ SÚT HỎNG?</Shout></>} />; },
  ({ f, s, at: k, c }) => { const o = s - k(0), t = (q: number) => o + (c.to - c.from) * q; return <LenBanMo s={s} scan={[t(0.42), c.next - c.from + o - 4]} name={[t(0.14), t(0.3)]} color={NEO}><Hero n={466} cam={{ x: 760, y: 600, z: FULL + 0.05 }} s={50} f={f} tight back={<Seven s={80 + s} f={f} />} /></LenBanMo>; },
];
export const Hook: React.FC = () => <Play cues={K} list={h} dur={HK.dur} />;
const hf: Fx[] = [[3, -1, 'whoosh', 0.7], [3, 0.62, 'hit', 0.5], [4, 0.6, 'lock', 0.5], [5, 0.72, 'stamp', 0.45], [5, 0.8, 'stamp', 0.45], [6, 0.05, 'tick', 0.4], [6, 0.72, 'hit', 0.55], [7, 0.05, 'whoosh', 0.35], [7, 0.62, 'lock', 0.5], [7, 0.8, 'hit', 0.55], [8, 0.02, 'whoosh', 0.5], [8, 0.42, 'scan', 0.5]];
export const HookAudio: React.FC = () => <><Sfx at={FRZ} name="hit" volume={0.55} /><Sfx at={FRZ + 2} name="riser" volume={0.3} /><Sfx at={FRZ + 16} name="boom" volume={0.6} /><Sfx at={V2} name="stamp" volume={0.45} /><Sfx at={V3} name="stamp" volume={0.55} /><Track cues={K} fx={hf} /><Sfx at={K[8].from - 5 + 34} name="lock" volume={0.55} /><Beats at={K[2].from} /></>;

const face = (u: number, z = 0.06) => ({ x: 958 - 60 * u, y: 540, z: FULL + z * u });
const i: Scene[] = [
  ({ u, at: k }) => <Slow n={Math.round(mix(24, 42, u))} cam={{ x: 958, y: 540, z: FULL + 0.08 * u }} dim={0.4} over={() => <><Plate x={960} y={330} s={k(0.02)} text="Sochi, nước Nga" sub="15/06/2018" size={76} color={NEO} /><Plate x={960} y={600} s={k(0.35)} text="World Cup, trận mở màn bảng B" size={58} color={C.chalk} /><Plate x={960} y={800} s={k(0.68)} text="BỒ ĐÀO NHA gặp TÂY BAN NHA" size={78} color={BALL} /></>} />,
  ({ u, at: k }) => { const n = Math.round(mix(42, 58, u)); return <Wide n={n} cam={pushIn(safe({ x: 958, y: 540, z: FULL + 0.08 }), [520, 680], 1.75, k(0.62), 30)} dim={0.4 * (1 - prog(k(0.62), 0, 20))} over={(q) => <>{k(0.62) < 0 && <Plate x={960} y={440} s={k(0.02)} text="Phút 88" size={110} color={BALL} />}{k(0.62) < 0 && <Plate x={960} y={690} s={k(0.25)} text="Bồ Đào Nha 2 - 3 Tây Ban Nha" size={70} color={C.chalk} />}<Ring p={q(START)} s={k(0.7)} r={50} color={BALL} name="đá phạt" f={n * 3} /></>} />; },
  ({ u, at: k }) => <Slow n={Math.round(mix(0, 8, u))} cam={face(u)} over={() => <><Plate x={1500} y={760} s={k(0.35)} text="2 bàn cho đội mình" size={58} color={BALL} /><Plate x={1500} y={900} s={k(0.75)} text="33 tuổi" size={76} color={NEO} /></>} />,
  ({ u, at: k }) => <Slow n={Math.round(mix(8, 15, u))} cam={face(1 + u)} over={() => <><Shout x={1500} y={760} s={k(0.6)} size={120} color={NEO}>EL BICHO</Shout><T x={1500} y={860} size={62} weight={900} anchor="middle" halo opacity={prog(k(0.85), 0, 8)}>Con Bọ</T></>} />,
  ({ u, at: k }) => u < 0.62 ? <Slow n={Math.round(mix(15, 22, u / 0.62))} cam={face(2 + u)} over={() => <Plate x={1470} y={880} s={k(0.05)} text="Manolo Lama đặt" sub="bình luận viên Tây Ban Nha" size={56} color={C.chalk} />} /> : <Slow n={Math.round(mix(446, 466, (u - 0.62) / 0.38))} cam={safe({ x: 760, y: 600, z: 1.3 })} over={() => <Shout x={1450} y={840} s={k(0.8)} size={76} color={WARN}>ĐỐT CHÍNH HỌ</Shout>} />,
  ({ f, at: k }) => <Hero n={543} cam={safe({ x: 920, y: 740, z: 1.55 })} s={k(0.05)} f={f} over={() => <><Plate x={460} y={560} s={k(0.35)} text="18 trận sạch lưới" size={64} color={GK} /><Plate x={460} y={720} s={k(0.6)} text="Găng tay vàng" sub="Ngoại hạng Anh 2017-18" size={60} color={BALL} /></>} />,
  ({ u, at: k }) => { const n = Math.round(mix(60, 80, u)); return <Wide n={n} cam={live(n, 2.7, [1.5, 0.5, 0.9])} dim={0.3} over={() => <><Plate x={960} y={860} s={k(0.05)} text="Phút 44: bóng tuột khỏi tay, lăn vào lưới" size={56} color={WARN} /></>} />; },
  ({ f, at: k }) => <Wide n={97} cam={{ x: 930, y: 640, z: 1.32 }} dim={0.25} over={(q) => <><Lock p={q([...START])} r={46} s={k(0.55)} f={f} text="ĐI TRỐN" dx={-10} dy={210} size={48} /><Ring p={q(gkN(97))} s={k(0.76)} r={80} color={GK} f={f} /><Plate x={1640} y={690} s={k(0.8)} text="ĐI TÌM" size={56} color={GK} /><Big x={960} y={270} s={k(0.38)} size={130}>TRỐN TÌM</Big></>} />,
  ({ at: k }) => <Wide n={97} cam={{ x: 930, y: 640, z: 1.32 }} dim={0.75} over={() => <><Big x={960} y={270} s={k(0.02)} size={104}>TRỐN BA LẦN</Big>{[1, 2, 3].map((n, j) => { const s = k(0.2 + 0.18 * j); return s > 0 && <g key={n} opacity={prog(s, 0, 8)}><rect x={330 + j * 440} y={420} width={380} height={400} rx={18} fill="#03141B" opacity={0.9} stroke={WARN} strokeWidth={6} /><T x={520 + j * 440} y={600} size={150} weight={900} anchor="middle" color={BALL}>{String(n)}</T><T x={520 + j * 440} y={745} size={90} weight={900} anchor="middle" color={C.chalkDim}>?</T></g>; })}</>} />,
];

export const Intro: React.FC = () => <Play cues={IN.cues} list={i} dur={IN.dur} />;
export const IntroAudio: React.FC = () => <Track cues={IN.cues} fx={[[0, 0.02, 'whoosh', 0.35], [0, 0.68, 'stamp', 0.45], [1, 0.02, 'hit', 0.45], [1, 0.7, 'lock', 0.4], [2, 0.35, 'tick', 0.4], [2, 0.75, 'stamp', 0.4], [3, 0.6, 'hit', 0.5], [4, 0.05, 'tick', 0.4], [4, 0.8, 'stamp', 0.45], [5, 0.35, 'tick', 0.4], [5, 0.6, 'stamp', 0.4], [6, 0.05, 'stamp', 0.4], [7, 0.38, 'hit', 0.5], [7, 0.55, 'lock', 0.45], [7, 0.8, 'lock', 0.45], [8, 0.2, 'tick', 0.45], [8, 0.38, 'tick', 0.45], [8, 0.56, 'tick', 0.45]]} />;
