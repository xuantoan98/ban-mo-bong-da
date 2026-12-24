import React from 'react';
import { LenBanMo } from '../../../src/LenBanMo';
import { C, Foot, Screen, Sfx, type P2 } from './kit';
import { FIT, FULL, Arrow, BallDot, Beats, Big, Dist, Flash, GOLD, Goal, Hero, KICKS, Lock, NEO, Plate, Play, Ring, SWE, Shout, Slow, T, Track, Trail, WARN, Wide, live, mix, poly, prog, range, safe, type Fx, type Scene } from './parts';
import { TOUCH, ball3, who } from './geo';
import { mid, part } from './timeline';

const HK = part('Hook'), IN = part('Intro'), K = HK.cues;
/** Bốn góc khung thành và quả bóng ở khung 260; chùm sáng góc sút (mẫu 1 người dùng chọn). */
const G: P2[] = [[566, 282], [970, 292], [977, 590], [570, 637]], B0: P2 = [1016, 818], MID: P2 = [772, 450];
export const FRZ = 23;
export const Fan: React.FC<{ s: number; f: number }> = ({ s, f }) => {
  const open = prog(s, 6, 34), sw = 0.5 + 0.5 * Math.sin((s - 34) / 13), q = G.map(([x, y]): P2 => [MID[0] + (x - MID[0]) * open, MID[1] + (y - MID[1]) * open]), top: P2 = [mix(G[0][0], G[1][0], sw), mix(G[0][1], G[1][1], sw)], bot: P2 = [mix(G[3][0], G[2][0], sw), mix(G[3][1], G[2][1], sw)];
  return s <= 0 ? null : <g><defs><linearGradient id="fan" gradientUnits="userSpaceOnUse" x1={B0[0]} y1={B0[1]} x2={MID[0]} y2={MID[1]}><stop offset="0" stopColor={GOLD} stopOpacity="0.75" /><stop offset="1" stopColor={GOLD} stopOpacity="0.12" /></linearGradient></defs>
    {([[0, 1], [1, 2], [2, 3], [3, 0]] as const).map(([a, b], i) => <path key={i} d={poly([B0, q[a], q[b]])} fill="url(#fan)" opacity={0.55 * prog(s, 4, 12)} />)}
    {s > 34 && <path d={poly([B0, top, bot])} fill={GOLD} opacity={0.5} />}
    <path d={poly(q)} fill={GOLD} fillOpacity={0.1} stroke={GOLD} strokeWidth={9} strokeLinejoin="round" opacity={prog(s, 4, 10)} />
    {q.map((p, i) => <path key={i} d={`M${B0[0]} ${B0[1]}L${p[0]} ${p[1]}`} stroke={GOLD} strokeWidth={4} strokeDasharray="26 12" strokeDashoffset={-f * 3} opacity={0.85 * prog(s, 4, 10)} />)}</g>;
};
const slab = (s: number) => prog(s, 0, 12);
const h: Scene[] = [
  ({ f, c }) => { const n = Math.min(260, 254 + Math.floor(f / 4)), s = f - FRZ, cam = safe({ x: 960, y: 620, z: FULL + 0.06 * prog(f, 0, 150) + (s >= 0 ? 0.05 * Math.exp(-s / 6) : 0) });
    return <><Hero n={n} cam={cam} s={s} f={f} scan={(s - 18) / 34} back={s > 0 ? <Fan s={s} f={f} /> : undefined} g={s > 0 ? <circle cx={B0[0]} cy={B0[1]} r={42 + 60 * Math.max(0, 1 - s / 10)} fill="none" stroke={GOLD} strokeWidth={8} /> : null} /><Screen><Shout x={1500} y={430} s={f - c.from} size={122}>SIÊU PHẨM</Shout><Shout x={1500} y={600} s={f - mid(c, 0.47)} size={146} color={GOLD}>CỦA SỐ 8</Shout></Screen><Flash s={s} o={0.55} /></>; },
  ({ f }) => <><Goal s={f - K[2].from} /><Foot /></>,
  ({ f }) => <><Goal s={f - K[2].from} /><Flash s={f - K[2].from - KICKS} o={0.35} /><Foot /></>,
  ({ s, at }) => { const n = Math.max(48, 118 - s * 1.7), done = n <= 48; return <><Slow n={n} cam={{ x: 760, y: 600, z: 1.35 }} />{!done && <Screen>{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} y={(i * 211 + s * 97) % 1080} width={1920} height={6} fill="#fff" opacity={0.28} />)}<T x={960} y={960} size={90} weight={900} anchor="middle" halo>◀◀</T></Screen>}<Flash s={at(0.7)} o={0.3} /></>; },
  ({ f, at }) => <Wide n={48} cam={live(48, 1.35 + 1.05 * prog(at(0.02), 0, 26), [20.4, 9])} dim={0.55 * prog(at(0.1), 0, 10)} over={(q) => <><Lock p={q([21.42, 8.86, 0.11])} r={70} s={at(0.2)} f={f} text="BÓNG NẰM YÊN" sub="một quả đá phạt" dx={260} dy={210} color={GOLD} /><Big x={1240} y={300} s={at(0.76)} size={96}>CỨ VIỆC SÚT?</Big></>} />,
  ({ u, at }) => { const n = mix(53, 71, prog(u, 0.05, 0.75, (x) => x)); return <Wide n={n} cam={live(48, 2.4, [20.4, 9])} dim={0.25} over={(q) => <><Trail pts={range(48, Math.max(48.1, n)).map((m) => q(ball3(m)))} ball={34} /><Shout x={1250} y={850} s={at(0.42)} size={104} color={GOLD}>CHẠM NHẸ</Shout><Plate x={1250} y={960} s={at(0.76)} text="chưa tới 2 mét" size={56} color={C.chalk} /></>} />; },
  ({ u, at, f }) => <Wide n={72} cam={live(72, 1.9 + 0.2 * u, [19, 9])} dim={0.6} over={(q) => <><Ring p={q(who('reus', 72))} s={at(0.05)} f={f} r={70} color={NEO} /><Shout x={1340} y={850} s={at(0.05)} size={76}>ĐANG ĐƯỢC SÚT</Shout><Shout x={1340} y={965} s={at(0.45)} size={88} color={GOLD}>SAO LẠI CHO ĐI?</Shout></>} />,
  ({ u, at }) => <Slow n={mix(2, 36, u)} cam={{ x: 900, y: 620, z: FULL + 0.1 * u }} dim={0.35} over={() => <><Shout x={1430} y={330} s={at(0.02)} size={70}>SIÊU PHẨM CỦA SỐ 8?</Shout><Big x={1430} y={600} s={at(0.62)} size={72} color={WARN}>BẮT ĐẦU TỪ ĐÚNG THỨ</Big><Big x={1430} y={710} s={at(0.78)} size={96}>ANH HAY BỊ CHÊ</Big></>} />,
  ({ f, s, at, c }) => { const o = s - at(0), t = (k: number) => o + (c.to - c.from) * k; return <LenBanMo s={s} scan={[t(0.42), c.next - c.from + o - 4]} name={[t(0.14), t(0.3)]} color={NEO}><Hero n={260} s={50} f={f} back={<Fan s={60 + s} f={f} />} /></LenBanMo>; },
];
export const Hook: React.FC = () => <Play cues={K} list={h} dur={HK.dur} />;
const hf: Fx[] = [[0, 0, 'scan', 0.35], [0, 0.47, 'stamp', 0.5], [3, -1, 'whoosh', 0.7], [3, 0.7, 'hit', 0.5], [4, 0.2, 'lock', 0.5], [4, 0.76, 'stamp', 0.45], [5, 0.2, 'tick', 0.45], [5, 0.42, 'stamp', 0.45], [6, 0.05, 'whoosh', 0.35], [6, 0.45, 'hit', 0.5], [7, 0.62, 'tick', 0.45], [7, 0.78, 'hit', 0.55], [8, 0.02, 'whoosh', 0.5], [8, 0.27, 'lock', 0.5], [8, 0.42, 'scan', 0.5]];
export const HookAudio: React.FC = () => <><Sfx at={FRZ} name="hit" volume={0.6} /><Track cues={K} fx={hf} /><Beats at={K[2].from} /></>;

const SIDE: React.FC<{ s: number; f: number }> = ({ s, f }) => <g>{range(0, 5, 6).map((i) => { const k = Math.floor(f / 22 + i) % 2 ? 1 : -1, q = ((f + i * 22) % 44) / 44; return <g key={i} opacity={0.9 * slab(s)}><Arrow x1={960 - k * 230} y1={420 + i * 62} x2={960 - k * 230 + k * 460 * Math.min(1, q * 1.5)} y2={420 + i * 62} color={i % 2 ? GOLD : SWE} width={10} /></g>; })}</g>;
const i: Scene[] = [
  ({ u, at }) => <Slow n={mix(120, 172, u)} cam={{ x: 958, y: 620, z: FULL + 0.06 * u }} dim={0.45} over={() => <><Plate x={960} y={330} s={at(0.02)} text="World Cup 2018, Sochi" sub="23/06/2018" size={76} color={NEO} /><Plate x={960} y={600} s={at(0.42)} text="ĐỨC gặp THỤY ĐIỂN" size={84} color={GOLD} /><Plate x={960} y={790} s={at(0.72)} text="Đức vừa thua trận mở màn" size={54} color={WARN} /></>} />,
  ({ u, at }) => <Slow n={mix(45, 54, u)} cam={{ x: 958, y: 620, z: FULL + 0.12 * u }} dim={0.4} over={() => <><Plate x={960} y={300} s={at(0.05)} text="90+5'" size={120} color={GOLD} /><Plate x={960} y={540} s={at(0.38)} text="1 - 1" size={110} color={C.chalk} /><Plate x={960} y={770} s={at(0.62)} text="Đức còn 10 người" size={70} color={WARN} /></>} />,
  ({ u, at }) => <Slow n={mix(6, 20, u)} cam={{ x: 900, y: 620, z: FULL + 0.05 }} dim={0.4} over={() => <><Plate x={1330} y={390} s={at(0.05)} text="Nếu hòa" size={64} color={C.chalk} /><Plate x={1330} y={570} s={at(0.42)} text="2 trận, 1 điểm" size={92} color={WARN} /></>} />,
  ({ u, f, at }) => <Slow n={mix(18, 36, u)} cam={{ x: 880, y: 560, z: 1.3 + 0.12 * u }} dim={0.2} over={(q) => <><Lock p={q([800, 330])} r={150} s={at(0.35)} f={f} text="TONI KROOS" sub="Đức, số 8" dx={330} dy={120} color={NEO} size={72} /><Big x={1380} y={800} s={at(0.82)} size={92} color={WARN}>ĐANG MẮC NỢ</Big></>} />,
  ({ u, at }) => <Slow n={mix(2, 20, u)} cam={{ x: 900, y: 600, z: 1.4 }} dim={0.55} over={() => <><Plate x={1300} y={360} s={at(0.02)} text="Hiệp một: 0 - 1" size={72} color={C.chalk} /><Plate x={1300} y={540} s={at(0.4)} text="từ một đường chuyền hỏng" size={54} color={WARN} /><Big x={1300} y={760} s={at(0.8)} size={92} color={WARN}>CỦA CHÍNH ANH</Big></>} />,
  ({ u, at }) => <Slow n={mix(16, 36, u)} cam={{ x: 900, y: 600, z: 1.3 }} dim={0.65} over={() => <>{range(0, 399, 400).map((j) => { const x = 960 + (j % 25) * 34, y = 300 + Math.floor(j / 25) * 34, bad = j === 187 || j === 305; return at(0.36) > j / 9 ? <circle key={j} cx={x} cy={y} r={bad && at(0.7) > 0 ? 17 : 9} fill={bad && at(0.7) > 0 ? WARN : NEO} opacity={bad ? 1 : 0.75} /> : null; })}<T x={1368} y={250} size={56} weight={900} anchor="middle" halo opacity={prog(at(0.36), 0, 8)}>400 đường chuyền</T><T x={1368} y={920} size={50} weight={900} anchor="middle" color={WARN} halo opacity={prog(at(0.7), 0, 8)}>một, hai đường hỏng</T></>} note="Ý lời Kroos sau trận, không phải nguyên văn" />,
  ({ u, at }) => <Slow n={mix(2, 24, u)} cam={{ x: 880, y: 600, z: 1.25 }} dim={0.4} over={() => <><Big x={1330} y={400} s={at(0.02)} size={150} color={NEO}>400</Big><Plate x={1130} y={620} s={at(0.4)} text="Khen" size={70} color={NEO} /><Plate x={1530} y={620} s={at(0.75)} text="Chê" size={70} color={WARN} /></>} />,
  ({ u, at }) => <Slow n={mix(18, 36, u)} cam={{ x: 880, y: 600, z: 1.25 }} dim={0.35} over={() => <><Shout x={1420} y={430} s={at(0.42)} size={80} color={NEO}>QUERPASS-TONI</Shout><Big x={1420} y={600} s={at(0.76)} size={74}>TONI CHUYỀN NGANG</Big></>} />,
  ({ s, f, at }) => <><Slow n={36} cam={{ x: 880, y: 600, z: 1.25 }} dim={0.9} over={() => <><SIDE s={s} f={f} /><T x={960} y={300} size={70} weight={900} anchor="middle" halo opacity={slab(s)}>Sang trái, sang phải</T><Big x={960} y={880} s={at(0.72)} size={84} color={WARN}>CHẲNG ĐI TỚI ĐÂU?</Big></>} note="Minh họa biệt danh" /></>,
  ({ u, at }) => <Wide n={48} cam={live(48, 1.3 + 0.7 * u, [20.6, 8.8])} dim={0.45} over={() => <Plate x={1330} y={330} s={at(0.02)} text="Nhớ biệt danh này" sub="nó sẽ quay lại" size={76} color={NEO} />} />,
];
export const Intro: React.FC = () => <Play cues={IN.cues} list={i} dur={IN.dur} />;
export const IntroAudio: React.FC = () => <Track cues={IN.cues} fx={[[0, 0.02, 'whoosh', 0.35], [0, 0.42, 'stamp', 0.45], [0, 0.72, 'tick', 0.4], [1, 0.05, 'hit', 0.45], [1, 0.62, 'stamp', 0.45], [2, 0.42, 'stamp', 0.4], [3, 0.35, 'lock', 0.5], [3, 0.82, 'hit', 0.45], [4, 0.4, 'tick', 0.4], [4, 0.8, 'hit', 0.45], [5, 0.36, 'scan', 0.3], [5, 0.7, 'tick', 0.45], [6, 0.4, 'tick', 0.4], [6, 0.75, 'stamp', 0.4], [7, 0.42, 'hit', 0.5], [7, 0.76, 'stamp', 0.5], [8, 0.72, 'stamp', 0.35], [9, 0.02, 'tick', 0.4]]} />;
export { BallDot, Dist, FIT, TOUCH };
