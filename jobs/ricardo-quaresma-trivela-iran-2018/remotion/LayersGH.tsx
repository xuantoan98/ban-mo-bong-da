import React from 'react';
import { Plate } from '../../cu-sut-phat-roberto-carlos-1997/remotion/ui';
import { C, type P2 } from './kit';
import { FULL, Shout, pushIn } from './tech';
import { Arrow, BALL, Big, Dist, GOAL, GY, GoalFront, GoalSide, Ground, Hero, Lock, M, MODEL, Man, NEAR, NEO, Pitch, Play, RUN, Sim, Slow, T, Track, Trail, WARN, lin, mix, prog, range, safe, side, sv, topBall, type Fx, type Scene } from './parts';
import { CROSS, START, bareT, who } from './geo';
import { part } from './timeline';
import { FOOTP } from './Hook';
import { alt, im, wide } from './LayersAB';
import { B446, SpinBall, Turn } from './LayersCD';

const G = part('LayerG'), H = part('LayerH');
const top = sv(0, 2.44)[1];
/** Mặt cắt đứng: khung thành bên phải, vạch nét đứt ở độ cao xà. */
const Side: React.FC<{ children?: React.ReactNode; bar?: boolean }> = ({ children, bar }) => <Sim note={MODEL}><Ground /><GoalSide />{bar && <line x1={X(0)} x2={X(RUN)} y1={top} y2={top} stroke={C.chalkDim} strokeWidth={4} strokeDasharray="4 16" />}{children}</Sim>;
const X = (m: number) => sv(m, 0)[0];
const cutSide = (k: 'fast' | 'slow', g = 1): P2[] => alt(k, g).map((p) => sv(Math.hypot(p[0] - START[0], p[1] - START[1]), p[2]));
const above = side(1.02).filter((p) => p[1] <= top);

const g: Scene[] = [
  ({ f, at: k }) => <Slow n={446} cam={safe({ x: 1000, y: 540, z: FULL + 0.12 })} dim={0.25} over={(q) => <Lock p={q(B446)} r={80} s={k(0.5)} f={f} text="CAO HƠN XÀ MÀ?" dx={240} dy={-140} color={WARN} />} />,
  ({ at: k }) => { const t = 0.74 * prog(k(0.02), 0, 40, lin), p = side(0.74)[59]; return <Side bar><Trail pts={side(t + 0.01)} w={10} ball={15} />{t >= 0.73 && <Dist a={[p[0], GY]} b={p} k={prog(k(0.35), 0, 12)} text="2,8 m" dx={130} dy={0} size={80} color={BALL} />}<Plate x={1500} y={560} s={k(0.7)} text="Xà: 2,44 m" size={62} color={C.chalk} /></Side>; },
  ({ at: k }) => <Side bar><Trail pts={side(1.16)} w={6} dash /><Trail pts={above.slice(0, Math.max(2, Math.round(above.length * prog(k(0.1), 0, 26))))} color={WARN} w={14} /><Big x={1100} y={420} s={k(0.6)} size={110} color={WARN}>hơn 0,5 giây</Big></Side>,
  ({ at: k }) => { const e = prog(k(0.05), 0, 40, lin); return <Side><Trail pts={side(1.16)} w={6} dash /><Trail pts={[sv(0, 0.12), sv(RUN * e, 0.12 + 7.5 * e)]} color={C.chalkDim} w={8} ball={14} /><Plate x={620} y={330} s={k(0.25)} text="Không có trọng lực" size={56} color={C.chalk} /><Arrow x1={1250} y1={440} x2={1250} y2={640} k={prog(k(0.6), 0, 14)} width={26} /><Plate x={1000} y={200} s={k(0.6)} text="Trái đất kéo xuống" size={62} color={WARN} /></Side>; },
  ({ at: k }) => { const p = side(0.74)[59], t = 0.74 + 0.42 * prog(k(0.72), 0, 26, lin); return <Side bar><Trail pts={side(t)} w={10} ball={15} /><circle cx={p[0]} cy={p[1]} r={26} fill="none" stroke={NEO} strokeWidth={7} /><T x={p[0] - 40} y={p[1] - 40} size={52} weight={900} anchor="end" color={NEO}>đỉnh</T><Dist a={[p[0], 540]} b={[X(RUN), 540]} k={prog(k(0.45), 0, 16)} text="chừng 7 m" dy={-34} size={64} color={NEO} /></Side>; },
  ({ at: k }) => { const p = side(1.16)[59]; return <Side bar><Trail pts={side(1.16)} w={10} ball={15} /><Dist a={[p[0] - 60, GY]} b={[p[0] - 60, p[1]]} k={prog(k(0.2), 0, 12)} text="2 m" dx={-90} dy={10} size={80} color={BALL} /><Plate x={1330} y={480} s={k(0.6)} text="Dưới xà hai gang tay" size={58} color={NEO} /></Side>; },
  ({ f, at: k }) => { const i = k(0.72) > 0 ? 2 : k(0.44) > 0 ? 1 : 0, n = [432, 446, 462][i], p = [im(590, 145), B446, im(752, 427)][i]; return <Slow n={n} cam={safe({ x: p[0], y: p[1] + 60, z: 1.7 })} over={(q) => <><circle cx={q(p)[0]} cy={q(p)[1]} r={80 + 4 * Math.sin(f / 4)} fill="none" stroke={i === 2 ? NEO : WARN} strokeWidth={9} />{k(0.24) > 0 && <Shout x={960} y={930} s={k([0.24, 0.44, 0.72][i])} size={120} color={i === 2 ? NEO : WARN}>{['TRÊN XÀ', 'VẪN TRÊN XÀ', 'CHUI XUỐNG'][i]}</Shout>}</>} />; },
  ({ u }) => <Slow n={Math.round(mix(444, 457, u))} cam={safe({ x: 700, y: 330, z: 1.8 })} />,
  ({ u, f, at: k }) => { const n = Math.round(mix(460, 474, prog(u, 0, 0.8, lin))); return <Slow n={n} cam={safe({ x: 1090, y: 640, z: 1.6 })} over={() => <><Big x={960} y={900} s={k(0.35)} size={92}>SỬA HAI LỖI CÙNG LÚC</Big><g opacity={0}>{f}</g></>} />; },
  ({ s, at: k }) => <Sim note="Minh họa"><SpinBall p={[560, 430]} r={150} a={s * 7} /><Turn p={[560, 430]} r={205} k={prog(k(0.15), 0, 14)} /><Plate x={560} y={800} s={k(0.05)} text="Cột dọc: nhờ xoáy" size={62} color={BALL} /><circle cx={1360} cy={430} r={90} fill="#F7F5EE" stroke="#12303A" strokeWidth={6} /><Arrow x1={1360} y1={530} x2={1360} y2={710} k={prog(k(0.6), 0, 12)} width={28} /><Plate x={1360} y={800} s={k(0.55)} text="Xà ngang: nhờ trái đất" size={62} color={WARN} /></Sim>,
  ({ at: k }) => { const p: P2 = [960 - CROSS[0] * 180, 850 - CROSS[2] * 180]; return <Sim note={MODEL}><rect y={850} width={1920} height={230} fill="#1E5A34" opacity={0.7} /><GoalFront /><circle cx={p[0]} cy={p[1]} r={22} fill={BALL} stroke="#fff" strokeWidth={5} /><Dist a={p} b={[960 - 3.66 * 180, p[1]]} k={prog(k(0.2), 0, 12)} text="hơn 1 m" dy={84} dx={40} size={60} color={NEO} /><Dist a={p} b={[p[0], 850 - 2.44 * 180]} k={prog(k(0.5), 0, 12)} text="0,4 m" dx={130} dy={18} size={60} color={BALL} /><Big x={1180} y={680} s={k(0.75)} size={90} color={C.chalk}>GÓC KHÓ NHẤT</Big></Sim>; },
];
export const LayerG: React.FC = () => <Play cues={G.cues} list={g} dur={G.dur} />;
const fg: Fx[] = [[0, 0.5, 'lock', 0.5], [1, 0.02, 'whoosh', 0.35], [1, 0.35, 'stamp', 0.45], [2, 0.6, 'stamp', 0.45], [3, 0.05, 'whoosh', 0.35], [3, 0.6, 'hit', 0.45], [4, 0.45, 'tick', 0.4], [4, 0.72, 'whoosh', 0.35], [5, 0.2, 'stamp', 0.4], [6, 0.24, 'tick', 0.5], [6, 0.44, 'tick', 0.5], [6, 0.72, 'hit', 0.6], [8, 0.35, 'stamp', 0.4], [9, 0.05, 'tick', 0.4], [9, 0.55, 'tick', 0.4], [10, 0.2, 'tick', 0.4], [10, 0.5, 'tick', 0.4], [10, 0.75, 'stamp', 0.4]];
export const LayerGAudio: React.FC = () => <Track cues={G.cues} fx={fg} />;

/** Một phép thử nhìn từ trên: đường thật nét đứt, đường thử nét liền, dấu X hoặc V ở vạch. */
const Try: React.FC<{ no: string; f: number; pts: P2[]; k: number; s: number; text: string; bad?: boolean; title: string }> = ({ no, f, pts, k, s, text, bad = true, title }) => <Pitch note={MODEL}><Trail pts={topBall(NEAR, 0, 1.16)} w={5} dash /><Man p={who('quaresma', 102)} f={f} /><Trail pts={pts.slice(0, Math.max(2, Math.ceil(pts.length * k)))} color={bad ? WARN : BALL} w={10} ball={15} /><T x={1380} y={430} size={54} weight={800} anchor="middle" color={C.chalkDim}>{no}</T><Plate x={1380} y={560} s={20} text={title} size={62} color={C.chalk} /><Big x={1380} y={760} s={s} size={120} color={bad ? WARN : BALL}>{text}</Big></Pitch>;
const near = (p: number[]) => M(NEAR, p);
const HUG = [252, 325];
const h: Scene[] = [
  ({ f, at: k }) => <Hero n={529} cam={{ x: 900, y: 580, z: FULL + 0.12 }} s={60} f={f} over={() => <Big x={450} y={860} s={k(0.72)} size={130} color={WARN}>THỬ PHÁ</Big>} />,
  ({ f, at: k }) => <Pitch note={MODEL}><Man p={who('quaresma', 102)} f={f} />{(['fan-4', 'fan-2', 'half', 'wide3'] as const).map((n, i) => k(0.15 + i * 0.12) > 0 && <Trail key={n} pts={alt(n, prog(k(0.15 + i * 0.12), 0, 24, lin)).map(near)} color={i > 1 ? WARN : BALL} w={5} ball={10} />)}<Big x={1380} y={620} s={k(0.72)} size={90} color={C.chalk}>CHỈ ĐỔI MỘT THỨ</Big></Pitch>,
  ({ f, at: k }) => <Try no="Lần 1" title="Không xoáy ngang" f={f} pts={range(0, 1.33, 50).map((t) => near(bareT(t)))} k={prog(k(0.45), 0, 30, lin)} s={k(0.75)} text="RA NGOÀI" />,
  ({ f, at: k }) => <Try no="Lần 2" title="Xoáy một nửa" f={f} pts={alt('half').map(near)} k={prog(k(0.35), 0, 30, lin)} s={k(0.65)} text="RA NGOÀI" />,
  ({ f, at: k }) => <Try no="Lần 3" title="Lệch hướng 3 độ" f={f} pts={alt('wide3').map(near)} k={prog(k(0.4), 0, 30, lin)} s={k(0.85)} text="RA NGOÀI" />,
  ({ at: k }) => { const e = prog(k(0.45), 0, 30, lin); return <Side bar><Trail pts={side(1.16)} w={5} dash /><Trail pts={cutSide('fast', e)} color={WARN} w={10} ball={15} /><T x={480} y={230} size={54} weight={800} anchor="middle" color={C.chalkDim}>Lần 4</T><Plate x={480} y={340} s={20} text="Mạnh hơn 5%" size={62} color={C.chalk} /><Big x={1180} y={420} s={k(0.82)} size={140} color={WARN}>ĐẬP XÀ</Big></Side>; },
  ({ at: k }) => { const e = prog(k(0.15), 0, 34, lin); return <Side bar><Trail pts={side(1.16)} w={5} dash /><Trail pts={cutSide('slow', e)} w={10} ball={15} /><Plate x={480} y={340} s={k(0.02)} text="Nhẹ hơn 5%" size={62} color={C.chalk} /><Plate x={1180} y={380} s={k(0.3)} text="Vẫn vào" size={76} color={BALL} /><Plate x={1180} y={530} s={k(0.5)} text="nhưng thấp hơn, chậm hơn" size={54} color={C.chalk} /></Side>; },
  ({ f, at: k }) => <Pitch v={GOAL} note={MODEL}><Man v={GOAL} p={who('gk', 110)} color="#FF9E5E" f={f} />{([['fan2', BALL, 0.55, '+2 độ: vào'], ['fan3', WARN, 0.8, '+3 độ: ra']] as const).map(([n, c, q, t], i) => <g key={n}><Trail pts={alt(n, prog(k(q - 0.12), 0, 20, lin)).map((p) => M(GOAL, p))} color={c} w={9} ball={14} /><Plate x={1330} y={680 + i * 140} s={k(q)} text={t} size={66} color={c} /></g>)}<Trail pts={topBall(GOAL, 0, 1.16)} w={6} dash /></Pitch>,
  ({ u, f, at: k }) => <Hero n={mix(527, 538, prog(u, 0, 0.9, lin))} cam={{ x: 820, y: 570, z: FULL + 0.14 }} s={60} f={f} over={() => <>{(['Xoáy', 'Hướng', 'Lực'] as const).map((t, i) => <Plate key={t} x={430} y={560 + i * 150} s={k(0.2 + i * 0.09)} text={t} size={70} color={[BALL, NEO, WARN][i]} />)}</>} />,
  ({ f, at: k }) => <Hero n={538} cam={{ x: 820, y: 570, z: FULL + 0.14 }} s={60} f={f} over={() => <Big x={460} y={760} s={k(0.4)} size={82} color={C.chalk}>CÓ ĐÁNG KHÔNG?</Big>} />,
  ({ u, at: k }) => <Slow n={Math.round(mix(190, 214, u))} cam={{ x: 958, y: 540, z: FULL + 0.03 }} dim={0.2} over={() => <Plate x={960} y={860} s={k(0.55)} text="“Giấu chân trái yếu”?" size={76} color={WARN} />} />,
  ({ u, at: k }) => <Slow n={Math.round(mix(214, 232, u))} cam={{ x: 958, y: 540, z: FULL + 0.03 }} over={() => <Plate x={960} y={860} s={k(0.5)} text="“Hậu vệ khó đối phó hơn nhiều”" size={70} color={BALL} />} />,
  ({ f, at: k }) => <Hero n={534} cam={{ x: 820, y: 570, z: FULL + 0.14 }} s={60} f={f} over={() => <Big x={460} y={760} s={k(0.6)} size={120}>CẢ HAI?</Big>} />,
  ({ u }) => <Slow n={Math.round(mix(HUG[0], HUG[1], prog(u, 0, 1, lin)))} cam={wide} />,
  ({ f, at: k }) => <Hero n={538} cam={pushIn(safe({ x: 820, y: 560, z: FULL + 0.1 }), FOOTP, 1.75, k(0), 14)} s={k(0) + 4} f={f} scan={k(0.2) / 30} over={() => <Shout x={560} y={930} s={k(0.02)} size={130} color={BALL}>TUYỆT CHIÊU</Shout>} />,
];
export const LayerH: React.FC = () => <Play cues={H.cues} list={h} dur={H.dur} />;
const fh: Fx[] = [[0, 0.72, 'stamp', 0.45], [1, 0.15, 'whoosh', 0.35], [1, 0.72, 'tick', 0.4], [2, 0.45, 'kick', 0.6], [2, 0.75, 'hit', 0.45], [3, 0.35, 'kick', 0.6], [3, 0.65, 'hit', 0.45], [4, 0.4, 'kick', 0.6], [4, 0.85, 'hit', 0.45], [5, 0.45, 'kick', 0.7], [5, 0.82, 'post', 0.8], [6, 0.15, 'kick', 0.5], [6, 0.3, 'net', 0.4], [7, 0.55, 'tick', 0.45], [7, 0.8, 'stamp', 0.45], [8, 0.2, 'tick', 0.45], [8, 0.29, 'tick', 0.45], [8, 0.38, 'tick', 0.45], [9, 0.4, 'tick', 0.4], [10, 0.55, 'stamp', 0.4], [11, 0.5, 'stamp', 0.4], [12, 0.6, 'tick', 0.4], [14, 0.02, 'boom', 0.5]];
export const LayerHAudio: React.FC = () => <Track cues={H.cues} fx={fh} />;
