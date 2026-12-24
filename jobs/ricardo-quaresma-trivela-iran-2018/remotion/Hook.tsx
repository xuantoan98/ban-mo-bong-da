import React from 'react';
import { AbsoluteFill } from 'remotion';
import { LenBanMo } from '../../../src/LenBanMo';
import { Plate } from '../../cu-sut-phat-roberto-carlos-1997/remotion/ui';
import { C, Foot, Footage, Screen, Sfx, type P2 } from "./kit";
import { FULL, Neon, Shot, Shout, hero, pushIn } from './tech';
import { KNOT, RealBall, Ribbon, on } from './Ribbon';
import { BALL, Big, Hero, Lock, NEO, Play, Slow, T, Track, Trail, WARN, Wide, lin, mix, prog, range, safe, type Fx, type Scene } from './parts';
import { ballT, heading } from './geo';
import { mid, part } from './timeline';

const HK = part('Hook'), IN = part('Intro'), K = HK.cues;
export const Flash: React.FC<{ s: number; o?: number; k?: number }> = ({ s, o = 0.7, k = 3 }) => s < 0 || s > 20 ? null : <AbsoluteFill style={{ background: '#fff', opacity: o * Math.exp(-s / k) }} />;
/** Trọn bàn thắng tốc độ thật. s = 0 ở khung 60; chân chạm bóng s = 43 (khung 103), bóng vào lưới s = 77. */
export const KICKS = 43, GOALS = 77;
export const Goal: React.FC<{ s: number }> = ({ s }) => {
  const n = Math.max(0, Math.min(327, 60 + s)), z = n < 190 ? FULL + 0.12 * prog(n, 50, 100) * (1 - prog(n, 104, 118)) + (s >= KICKS ? 0.06 * Math.exp(-(s - KICKS) / 6) : 0) : FULL + 0.01;
  return <Footage n={Math.round(n)} cam={safe({ x: mix(958, 1120, prog(n, 50, 100) * (1 - prog(n, 104, 118))), y: 540, z })} />;
};
export const Beats: React.FC<{ at: number; roar?: number }> = ({ at: a, roar = 0.55 }) => <><Sfx at={a - 38} name="kick" volume={0.4} /><Sfx at={a - 12} name="kick" volume={0.4} /><Sfx at={a + KICKS} name="kick" volume={0.9} /><Sfx at={a + GOALS} name="net" volume={0.65} /><Sfx at={a + GOALS + 2} name="roar" volume={roar} /><Sfx at={a + 172} name="roar" volume={roar * 0.7} /></>;

const FRZ = 24, wide = { x: 958, y: 540, z: FULL };
/** Vị trí bàn chân sút trên khung n (tọa độ footage). */
export const toe = (n: number): P2 => hero(n).L[5];
export const FOOTP: P2 = [1190, 540];
const px: React.CSSProperties = { position: 'absolute', left: 0, top: 0, width: 1920, height: 1080 };
const Silk: React.FC<{ u: number; f: number }> = ({ u, f }) => u <= 0 ? null : <><svg viewBox="0 0 1920 1080" style={px}><Ribbon a={0} b={u} f={f} /></svg><RealBall p={on(u)} r={45 + 62 * u ** 1.5} a={-f * 14} /></>;
const h: Scene[] = [
  ({ f, c }) => {
    const n = Math.min(538, 532 + Math.floor(f / 4)), s = f - FRZ, u = prog(s, 8, 58), hit = s >= 0 ? Math.exp(-s / 6) : 0, cam = safe({ x: 800, y: 580 + 6 * hit, z: 1.36 + 0.06 * prog(f, 0, 190) + 0.05 * hit }), q = mid(c, 0.36);
    return <><Shot n={n} cam={cam} dim={prog(s, 0, 8)} ball={u <= 0} under={s > 0 && <Silk u={u} f={f} />}><Neon n={n} s={s} f={f} z={cam.z * 1.1} scan={(s - 18) / 34} />{s > 0 && u <= 0 && <circle cx={KNOT[0][0]} cy={KNOT[0][1]} r={50 + 4 * Math.sin(f / 2)} fill="none" stroke={BALL} strokeWidth={7} />}</Shot>
      <Screen><Shout x={490} y={530} s={f - c.from} size={122} color={NEO}>QUARESMA!</Shout><Shout x={490} y={690} s={f - q} size={118} color={BALL}>SIÊU PHẨM</Shout><Shout x={490} y={825} s={f - mid(c, 0.64)} size={104}>CỦA SỐ 20</Shout></Screen><Flash s={s} o={0.55} /><Foot /></>;
  },
  ({ f }) => <><Goal s={f - K[2].from} /><Foot /></>,
  ({ f }) => <><Goal s={f - K[2].from} /><Flash s={f - K[2].from - KICKS} o={0.35} /><Foot /></>,
  ({ s, at: k }) => { const n = Math.max(538, 575 - s * 1.2), done = n <= 538; return <><Slow n={Math.round(n)} cam={wide} />{!done && <Screen>{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} y={(i * 211 + s * 97) % 1080} width={1920} height={6} fill="#fff" opacity={0.28} />)}<T x={960} y={960} size={90} weight={900} anchor="middle" halo>◀◀</T></Screen>}<Flash s={k(0.7)} o={0.3} /></>; },
  ({ f, at: k }) => <Hero n={538} cam={pushIn(safe(wide), FOOTP, 1.9, k(0.05), 26)} s={k(0.02)} f={f} scan={k(0.12) / 40} over={(q) => <Lock p={q([1195, 530])} r={105} s={k(0.38)} f={f} text="MÁ NGOÀI" sub="mép ngoài bàn chân phải" dx={-330} dy={190} />} />,
  ({ at: k }) => { const g = prog(k(0.42), 0, 26); return <Wide n={140} cam={{ x: 800, y: 540, z: FULL + 0.05 }} dim={0.5} note="Hướng ban đầu: mô hình khớp với hình, có thể lệch 1 tới 2 m" over={(q) => <>{g > 0 && <Trail pts={range(0, g, 30).map((t) => q([...heading(t), 0.1]))} color={WARN} w={10} dash />}{g >= 1 && <Lock p={q([6.86, 0, 0.1])} r={60} s={k(0.72)} f={k(0)} text="RA NGOÀI" sub="chừng 3 m, tính từ cột dọc" dx={230} dy={200} color={WARN} />}</>} />; },
  ({ f, u, at: k }) => <Hero n={538} cam={{ x: 800, y: 560, z: FULL + 0.12 + 0.08 * u }} s={60} f={f} over={() => <><Shout x={470} y={560} s={k(0.3)} size={110}>AI KÉO NÓ</Shout><Shout x={470} y={705} s={k(0.68)} size={130} color={BALL}>TRỞ LẠI?</Shout></>} />,
  ({ at: k }) => { const g = 1.16 * prog(k(0.3), 0, 46, lin); return <Wide n={140} cam={{ x: 800, y: 540, z: FULL + 0.05 }} dim={0.55} note="Đường bóng: mô hình khớp với hình" over={(q) => <><Trail pts={range(0, 1, 20).map((t) => q([...heading(t), 0.1]))} color={WARN} w={6} dash />{g > 0 && <Trail pts={range(0, g, 50).map((t) => q(ballT(t)))} w={10} ball={18} />}<Big x={1300} y={860} s={k(0.72)} size={92}>MỚI LÀM MỘT NỬA</Big></>} />; },
  ({ f, s, at: k, c }) => { const o = s - k(0), t = (q: number) => o + (c.to - c.from) * q; return <LenBanMo s={s} scan={[t(0.42), c.next - c.from + o - 4]} name={[t(0.14), t(0.3)]} color={NEO}><Hero n={538} cam={{ x: 900, y: 560, z: FULL + 0.05 }} s={50} f={f} under={<Silk u={1} f={f} />} /></LenBanMo>; },
];
export const Hook: React.FC = () => <Play cues={K} list={h} dur={HK.dur} />;
const hf: Fx[] = [[0, 0.36, 'stamp', 0.45], [0, 0.64, 'stamp', 0.5], [3, -1, 'whoosh', 0.7], [3, 0.7, 'hit', 0.5], [4, 0.38, 'lock', 0.5], [5, 0.42, 'scan', 0.4], [5, 0.72, 'stamp', 0.5], [6, 0.3, 'whoosh', 0.35], [6, 0.68, 'hit', 0.55], [7, 0.3, 'whoosh', 0.45], [7, 0.72, 'stamp', 0.45], [8, 0.02, 'whoosh', 0.5], [8, 0.27, 'lock', 0.5], [8, 0.42, 'scan', 0.5]];
export const HookAudio: React.FC = () => <><Sfx at={FRZ} name="hit" volume={0.6} /><Sfx at={FRZ + 8} name="whoosh" volume={0.65} /><Sfx at={FRZ + 40} name="whoosh" volume={0.45} /><Track cues={K} fx={hf} /><Beats at={K[2].from} /></>;

const i: Scene[] = [
  ({ u, at: k }) => <Slow n={mix(0, 22, u)} cam={{ x: 958, y: 540, z: FULL + 0.08 * u }} dim={0.4} over={() => <><Plate x={960} y={330} s={k(0.02)} text="Saransk, nước Nga" sub="25/06/2018" size={76} color={NEO} /><Plate x={960} y={590} s={k(0.45)} text="World Cup, lượt cuối vòng bảng" size={60} color={C.chalk} /><Plate x={960} y={790} s={k(0.72)} text="IRAN gặp BỒ ĐÀO NHA" size={84} color={BALL} /></>} />,
  ({ u, at: k }) => <Slow n={mix(22, 40, u)} cam={{ x: 958, y: 540, z: FULL + 0.08 }} dim={0.4} over={() => <Plate x={960} y={520} s={k(0.02)} text="Phút 45" sub="0 - 0" size={110} color={BALL} />} />,
  ({ u, at: k }) => <Slow n={mix(190, 225, u)} cam={{ x: 958, y: 540, z: FULL + 0.04 * u }} over={() => <><Plate x={420} y={820} s={k(0.24)} text="34 tuổi" size={90} color={NEO} /><Plate x={1450} y={900} s={k(0.72)} text="Lần đầu đá chính ở World Cup" size={54} color={BALL} /></>} />,
  ({ u, at: k }) => <Slow n={mix(225, 233, u)} cam={{ x: 958, y: 540, z: FULL + 0.04 }} over={() => <><Plate x={960} y={810} s={k(0.05)} text="RICARDO QUARESMA" size={84} color={NEO} /><Plate x={960} y={940} s={k(0.72)} text="“Harry Potter”" size={64} color={BALL} /></>} />,
  ({ u, at: k }) => <Slow n={mix(252, 280, u)} cam={{ x: 958, y: 540, z: FULL + 0.08 * u }} over={() => <Plate x={1330} y={860} s={k(0.3)} text="“Mustang”, chú ngựa hoang" size={62} color={C.chalk} />} />,
  ({ f, at: k }) => <Hero n={538} cam={pushIn(safe(wide), FOOTP, 1.75, k(0.12), 26)} s={k(0.02)} f={f} over={(q) => <><Lock p={q([1195, 530])} r={105} s={k(0.22)} f={f} text="CÂY ĐŨA PHÉP" sub="mép ngoài bàn chân phải" dx={-300} dy={-150} />{k(0.88) > 0 && <Shout x={480} y={880} s={k(0.88)} size={130} color={BALL}>TRIVELA</Shout>}</>} />,
  ({ f, at: k }) => <Hero n={538} cam={{ x: 800, y: 560, z: FULL + 0.12 }} s={60} f={f} over={() => <Shout x={480} y={640} s={k(0.72)} size={100} color={BALL}>NHÌN SAI CHỖ</Shout>} />,
  ({ u, at: k }) => <Wide n={mix(104, 116, u)} cam={{ x: 958, y: 540, z: FULL + 0.06 * u }} dim={0.45} over={() => <Big x={960} y={600} s={k(0.35)} size={110}>AI ĐANG NHÌN SAI CHỖ?</Big>} />,
];
export const Intro: React.FC = () => <Play cues={IN.cues} list={i} dur={IN.dur} />;
export const IntroAudio: React.FC = () => <Track cues={IN.cues} fx={[[0, 0.02, 'whoosh', 0.35], [0, 0.72, 'stamp', 0.45], [1, 0.02, 'hit', 0.45], [2, 0.24, 'stamp', 0.4], [2, 0.72, 'tick', 0.4], [3, 0.05, 'tick', 0.4], [3, 0.72, 'stamp', 0.45], [4, 0.3, 'tick', 0.4], [5, 0.22, 'lock', 0.5], [5, 0.88, 'hit', 0.5], [6, 0.72, 'stamp', 0.45], [7, 0.35, 'hit', 0.5]]} />;

