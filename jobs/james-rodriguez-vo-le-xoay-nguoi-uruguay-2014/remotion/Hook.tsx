import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Plate } from '../../cu-sut-phat-roberto-carlos-1997/remotion/ui';
import { C, Foot, Footage, Photo, Screen, Sfx, type P2 } from './kit';
import { FULL, Neon, Shot, Shout, clip, james, pushIn } from './tech';
import { BALL, Big, Hero, Lock, NEO, Play, Ring, Slow, T, Track, Trail, WARN, Wide, live, mix, prog, range, safe, type Fx, type Scene } from './parts';
import { ball3, who } from './geo';
import { mid, part } from './timeline';

const HK = part('Hook'), IN = part('Intro'), K = HK.cues;
export const Flash: React.FC<{ s: number; o?: number; k?: number }> = ({ s, o = 0.7, k = 3 }) => s < 0 || s > 20 ? null : <AbsoluteFill style={{ background: '#fff', opacity: o * Math.exp(-s / k) }} />;
/** Trọn bàn thắng tốc độ thật. s = 0 ở khung 78; chân chạm bóng s = 43, bóng chạm xà s = 74. */
export const KICKS = 43, GOALS = 78;
export const Goal: React.FC<{ s: number }> = ({ s }) => {
  const n = 78 + s, plain = (m: number, z = FULL + 0.01) => <Footage n={Math.round(m)} cam={safe({ x: 958, y: 540, z })} />;
  if (n < 205) return plain(Math.max(0, n), FULL + 0.12 * prog(n, 65, 120) * (1 - prog(n, 123, 143)) + (s >= KICKS ? 0.06 * Math.exp(-(s - KICKS) / 6) : 0));
  if (n < 250) return plain(1240 + n - 205);
  return plain(Math.min(391, 275 + n - 250));
};
export const Beats: React.FC<{ at: number; roar?: number }> = ({ at: a, roar = 0.55 }) => <><Sfx at={a - 14} name="kick" volume={0.5} /><Sfx at={a + KICKS} name="kick" volume={0.9} /><Sfx at={a + 74} name="post" volume={0.7} /><Sfx at={a + GOALS} name="net" volume={0.6} /><Sfx at={a + GOALS + 2} name="roar" volume={roar} /><Sfx at={a + 172} name="roar" volume={roar * 0.7} /></>;

const FRZ = 23, TEN: P2 = [1205, 465], GOLD = BALL;
const h: Scene[] = [
  ({ f, c }) => {
    const n = Math.min(1204, 1198 + Math.floor(f / 4)), s = f - FRZ, W1 = c.from, W2 = mid(c, 0.47), cam = safe({ x: 958, y: 524, z: FULL + 0.07 * prog(f, 0, 170) + (s >= 0 ? 0.05 * Math.exp(-s / 6) : 0) }), a = f / 14;
    const ring = (i: number) => { const k = ((s + i * 15) % 45) / 45; return s > i * 2 + 8 && s > 45 * k ? <g key={i} fill="none" stroke={NEO} opacity={(1 - k) * 0.7}><ellipse cx={1190} cy={930} rx={120 + 1100 * k} ry={36 + 300 * k} strokeWidth={5} /><circle cx={TEN[0]} cy={TEN[1]} r={90 + 900 * k} strokeWidth={3} strokeDasharray="4 16" /></g> : null; };
    return <><Shot n={n} cam={cam} dim={prog(s, 0, 8)} ball back={s > 0 && <><g>{[0, 1, 2].map(ring)}</g><g opacity={0.45 * prog(s, 8, 16)}>{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M1190 930L${1190 + 900 * Math.cos(a - i * 0.045)} ${930 + 250 * Math.sin(a - i * 0.045)}L${1190 + 900 * Math.cos(a - i * 0.045 - 0.05)} ${930 + 250 * Math.sin(a - i * 0.045 - 0.05)}Z`} fill={NEO} opacity={0.4 * (1 - i / 14)} />)}</g></>}><Neon n={n} s={s} f={f} z={cam.z} scan={(s - 18) / 34} /></Shot>
      <Screen><Shout x={490} y={430} s={f - W1} size={140}>SIÊU PHẨM</Shout><Shout x={490} y={610} s={f - W2} size={158} color={GOLD}>CỦA SỐ 10</Shout></Screen><Flash s={s} o={0.55} /><Foot /></>;
  },
  ({ f }) => <><Goal s={f - K[2].from} /><Foot /></>,
  ({ f }) => <><Goal s={f - K[2].from} /><Flash s={f - K[2].from - KICKS} o={0.35} /><Foot /></>,
  ({ s, at: k }) => { const n = Math.max(1204, 1231 - s * 0.95), done = n <= 1204; return <><Slow n={Math.round(n)} cam={{ x: 958, y: 540, z: FULL }} />{!done && <Screen>{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} y={(i * 211 + s * 97) % 1080} width={1920} height={6} fill="#fff" opacity={0.28} />)}<T x={960} y={960} size={90} weight={900} anchor="middle" halo>◀◀</T></Screen>}<Flash s={k(0.7)} o={0.3} /></>; },
  ({ f, at: k }) => { const cam = pushIn(safe({ x: 958, y: 540, z: FULL }), [1120, 470], 1.6, k(0.05), 24); return <Hero n={1204} cam={cam} s={k(0.02)} f={f} scan={k(0.15) / 40} over={(q) => <Lock p={q([1202, 470])} r={120} s={k(0.12)} f={f} text="SỐ 10" sub="máy quay ở phía khung thành" dx={-330} dy={-60} />} />; },
  ({ f, at: k }) => <Hero n={1204} cam={{ x: 958, y: 560, z: FULL + 0.02 }} s={60} f={f} over={(q) => { const a = q([1200, 900]), b = q([1235, 610]), g = prog(k(0.45), 0, 14), m = prog(k(0.05), 0, 14); return <>{m > 0 && <g opacity={m}><path d={`M${b[0] + 300} ${b[1] - 60}l70 ${-150 * m}m-46 38l46-38l22 56`} fill="none" stroke={NEO} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" /><T x={b[0] + 400} y={b[1] - 250} size={50} weight={900} color={NEO} halo anchor="middle">hướng mặt</T></g>}{g > 0 && <g opacity={g}><path d={`M${a[0] - 260} ${a[1] - 130}L${a[0] - 350} ${a[1] - 130 + 190 * g}m-18-66l18 66l58-36`} fill="none" stroke={WARN} strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" /><T x={a[0] - 420} y={a[1] - 60} size={60} weight={900} color={WARN} halo anchor="end">KHUNG THÀNH</T><T x={a[0] - 420} y={a[1] - 6} size={36} weight={700} halo anchor="end">ở phía này</T></g>}</>; }} />,
  ({ f, u, at: k }) => <Hero n={mix(1204, 1209, u)} cam={{ x: 1000, y: 540, z: FULL + 0.1 + 0.1 * u }} s={60} f={f} over={() => <><Shout x={470} y={470} s={k(0.12)} size={96}>LÀM SAO BIẾT</Shout><Shout x={470} y={610} s={k(0.5)} size={116} color={GOLD}>SÚT VÀO ĐÂU?</Shout></>} />,
  ({ at: k }) => { const g = prog(k(0.36), 0, 50); return <Wide n={138} cam={live(138, 1.3, [0, 12, 1])} dim={0.55} note="Đường bóng: mô hình khớp với hình" over={(q) => <>{g > 0 && <Trail pts={range(121, mix(121.1, 151.5, g), 50).map((m) => q(ball3(m)))} w={10} ball={18} dash />}<Ring p={q(who('james', 122))} s={k(0.02)} r={50} name="số 10" /><Big x={960} y={215} s={k(0.5)} size={96}>ĐÃ VẼ XONG TỪ TRƯỚC</Big></>} />; },
  ({ f, s, c }) => {
    const k = prog(s, 4, 34), y = 190 + 640 * prog(f, mid(c, 0.45), c.next - 4), lit = prog(k, 0.75, 1), j = 60 * (1 - lit), on = s > 34 && s < 44 ? (Math.floor(s / 2) % 2 ? 0.3 : 1) : 1;
    return <><Photo k={k} label=""><Hero n={1207} cam={{ x: 960, y: 560, z: FULL }} s={50} f={f} /></Photo>
      <Screen>{k >= 1 && <><rect x={330} y={y - 60} width={1260} height={60} fill={NEO} opacity={0.14} /><line x1={330} x2={1590} y1={y} y2={y} stroke={NEO} strokeWidth={5} /></>}
        <path d={`M${250 - j} ${180 - j}V${110 - j}H${320 - j}M${1600 + j} ${110 - j}H${1670 + j}V${180 - j}M${1670 + j} ${820 + j}V${890 + j}H${1600 + j}M${320 - j} ${890 + j}H${250 - j}V${820 + j}`} fill="none" stroke={NEO} strokeWidth={9} opacity={lit * on} />
        <T x={960} y={1000} size={76} weight={900} anchor="middle" opacity={prog(f, mid(c, 0.14), mid(c, 0.3))}>GIẢI PHẪU BÀN THẮNG</T></Screen></>; },
];
export const Hook: React.FC = () => <Play cues={K} list={h} dur={HK.dur} />;
const hf: Fx[] = [[0, 0, 'scan', 0.35], [0, 0.47, 'stamp', 0.5], [3, -1, 'whoosh', 0.7], [3, 0.7, 'hit', 0.5], [4, 0.12, 'lock', 0.5], [5, 0.05, 'tick', 0.4], [5, 0.45, 'stamp', 0.45], [6, 0.12, 'whoosh', 0.35], [6, 0.5, 'hit', 0.55], [7, 0.36, 'scan', 0.45], [7, 0.5, 'stamp', 0.45], [8, 0.02, 'whoosh', 0.5], [8, 0.45, 'scan', 0.3], [8, 0.12, 'hit', 0.45]];
export const HookAudio: React.FC = () => <><Sfx at={FRZ} name="hit" volume={0.6} /><Track cues={K} fx={hf} /><Beats at={K[2].from} /></>;

const i: Scene[] = [
  ({ u, at: k }) => <Slow n={mix(0, 46, u)} cam={{ x: 958, y: 540, z: FULL + 0.08 * u }} dim={0.35} over={() => <><Plate x={960} y={330} s={k(0.02)} text="Maracanã, Rio de Janeiro" sub="28/06/2014" size={76} color={NEO} /><Plate x={960} y={590} s={k(0.55)} text="World Cup, vòng 16 đội" size={60} color={C.chalk} /><Plate x={960} y={790} s={k(0.75)} text="COLOMBIA gặp URUGUAY" size={84} color={BALL} /></>} />,
  ({ u, at: k }) => <Slow n={mix(1385, 1430, u)} cam={{ x: 958, y: 540, z: FULL + 0.05 * u }} dim={0.3} over={() => <Plate x={960} y={520} s={k(0.02)} text="Phút 28" sub="0 - 0" size={110} color={BALL} />} />,
  ({ u, at: k }) => <Slow n={mix(1305, 1345, u)} cam={{ x: 958, y: 540, z: FULL + 0.06 * u }} dim={0.4} over={() => <><Plate x={960} y={420} s={k(0.05)} text="Uruguay vắng Luis Suárez" size={84} color={C.chalk} /><Plate x={960} y={620} s={k(0.38)} text="Treo giò" size={72} color={WARN} /></>} />,
  ({ u, at: k }) => <Slow n={mix(1840, 1890, u)} cam={{ x: 958, y: 540, z: FULL + 0.06 * u }} dim={0.35} over={() => <Plate x={960} y={520} s={k(0.2)} text="Colombia: chưa từng vào tứ kết" size={80} color={BALL} />} />,
  ({ f, u, at: k }) => { const cam = pushIn(safe({ x: 958, y: 540, z: FULL }), [850, 600], 1.5 + 0.06 * u, k(0.28), 24); return <Slow n={Math.min(1690, 1652 + (u * 1.9) * 38)} cam={cam} dim={0.25 * prog(k(0.3), 0, 10)} over={(q) => <><Plate x={1480} y={250} s={k(0.04) * (k(0.3) < 0 ? 1 : 0)} text="22 tuổi" size={90} color={NEO} /><Lock p={q([742, 548])} r={95} s={k(0.33)} f={f} text="JAMES" sub="đọc theo tiếng Tây Ban Nha: Ha-mét" dx={260} dy={-190} size={64} /></>} />; },
  ({ u, f, at: k }) => <Slow n={mix(1346, 1372, u)} cam={{ x: 958, y: 540, z: FULL + 0.05 * u }} dim={0.45} over={() => <>{[['Cầu thủ', 0.36], ['Quả bóng', 0.48], ['Trọng tài', 0.6]].map(([t, q], j) => <Plate key={t} x={420 + j * 540} y={330} s={k(q as number)} text={`${t}: chạy`} size={58} color={C.chalk} />)}<g opacity={0.9 + 0.1 * Math.sin(f / 5)}><Shout x={960} y={620} s={k(0.8)} size={104} color={GOLD}>THỨ GÌ KHÔNG BAO GIỜ CHẠY?</Shout></g></>} />,
  ({ u, at: k }) => <Slow n={mix(1372, 1384, u)} cam={{ x: 958, y: 540, z: FULL + 0.06 + 0.06 * u }} dim={0.6} over={() => <><T x={960} y={440} size={70} weight={800} anchor="middle" color={C.chalkDim} halo>Thứ gì không bao giờ chạy?</T><Big x={960} y={620} s={k(0.05)} size={100}>NHỚ LẤY CÂU ĐỐ NÀY</Big></>} />,
];
export const Intro: React.FC = () => <Play cues={IN.cues} list={i} dur={IN.dur} />;
export const IntroAudio: React.FC = () => <Track cues={IN.cues} fx={[[0, 0.02, 'whoosh', 0.35], [0, 0.75, 'stamp', 0.45], [1, 0.02, 'hit', 0.45], [2, 0.38, 'stamp', 0.45], [3, 0.2, 'tick', 0.4], [4, 0.04, 'tick', 0.4], [4, 0.33, 'lock', 0.5], [5, 0.36, 'tick', 0.4], [5, 0.48, 'tick', 0.4], [5, 0.6, 'tick', 0.4], [5, 0.8, 'hit', 0.5], [6, 0.05, 'stamp', 0.4]]} />;
export { clip, james };
