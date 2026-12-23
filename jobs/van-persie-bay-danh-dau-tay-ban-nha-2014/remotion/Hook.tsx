import React from 'react';
import { Plate } from '../../cu-sut-phat-roberto-carlos-1997/remotion/ui';
import { C, Foot, Footage, Glow, Photo, Screen, Sfx, at, d, fit, kf, mid, toScreen, type P2 } from './kit';
import { BALL, Big, Dist, Play, Ring, Slow, T, Track, VP, Wide, live, mix, prog, type Fx, type Scene } from './parts';
import { HIT, ball3, proj } from './geo';
import { HOOK, INTRO } from './timeline';

/** Trọn bàn thắng ở tốc độ thật rồi ăn mừng. s = 0 ở khung 150; trán chạm bóng ở s = 90, bóng qua vạch ở s = 118. */
export const Goal: React.FC<{ s: number; wide?: number }> = ({ s, wide = 146 }) => {
  const n = 150 + Math.max(0, s), k = prog(n, 205, 244);
  if (s < wide) return <Footage n={n} cam={fit({ x: 960 - 60 * k, y: 540 - 5 * k, z: 1 + 0.55 * k })} />;
  return <Footage n={Math.min(455, 336 + (s - wide))} cam={fit({ x: 960, y: 540, z: 1.02 })} />;
};
/** Đôi cánh ánh sáng bung ra từ sau lưng, phần gốc khuất sau thân người. */
const Wings: React.FC<{ s: number; body: P2[]; root: P2; out?: number }> = ({ s, body, root, out = 0 }) => {
  if (s <= 0 || out >= 1) return null;
  const open = prog(s, 0, 16), flap = Math.sin(s / 7) * 5 * open, N = 13;
  const wing = (far: boolean) => Array.from({ length: N }, (_, i) => {
    const u = i / (N - 1), g = prog(s, i * 0.7, 13 + i * 0.7) * (1 - out), len = (far ? 330 : 430) * (0.55 + 0.45 * Math.sin(Math.PI * (0.25 + 0.7 * u))) * g;
    const a = ((far ? -78 : -104) - (far ? 62 : 74) * u * open + flap * (0.5 + u) * (far ? 0.7 : 1)) * (Math.PI / 180), x = root[0] + (far ? 34 : 0), y = root[1];
    const tip: P2 = [x + len * Math.cos(a), y + len * Math.sin(a)], bend: P2 = [x + len * 0.55 * Math.cos(a + 0.28), y + len * 0.55 * Math.sin(a + 0.28)], b2: P2 = [x + len * 0.6 * Math.cos(a - 0.05), y + len * 0.6 * Math.sin(a - 0.05)];
    const p = `M${x} ${y}Q${bend.join(' ')} ${tip.join(' ')}Q${b2.join(' ')} ${x} ${y}Z`, col = i % 3 === 0 ? '#FFF3D0' : i % 3 === 1 ? C.left : VP;
    return <g key={i} opacity={far ? 0.55 : 1}><path d={p} fill={col} stroke={col} strokeWidth={20} opacity={0.12} strokeLinejoin="round" /><path d={p} fill={col} fillOpacity={0.5} stroke={col} strokeWidth={3} /></g>;
  });
  return <g>
    <clipPath id="sau-lung"><path d={`M-2000-2000H4000V3000H-2000Z${d(body)}`} clipRule="evenodd" /></clipPath>
    <g clipPath="url(#sau-lung)">{wing(true)}{wing(false)}</g>
    {Array.from({ length: 9 }, (_, i) => { const l = ((s * 1.6 + i * 9) % 42) / 42, y = 400 + ((i * 53) % 190), x = 820 - 900 * l; return <line key={i} x1={x} x2={x + 150} y1={y} y2={y} stroke={i % 2 ? '#fff' : C.left} strokeWidth={4} strokeLinecap="round" opacity={0.55 * Math.sin(Math.PI * l) * open * (1 - out)} clipPath="url(#sau-lung)" />; })}
    {Array.from({ length: 24 }, (_, i) => { const l = ((s + i * 4.7) % 30) / 30, a = -2.9 + ((i * 0.37) % 1) * 1.9, r = 150 + 300 * l; return <circle key={i} cx={root[0] + r * Math.cos(a)} cy={root[1] + r * Math.sin(a)} r={5 * (1 - l)} fill={i % 2 ? C.left : '#FFF3D0'} opacity={(1 - l) * open * (1 - out)} />; })}
  </g>;
};
const BODY = at(700).body;
const list: Scene[] = [
  ({ f, c }) => { const R = c.from + 24, n = f < R ? kf(f, [[0, 677], [R, 700]]) : 700, s = f - R, out = prog(f, c.next - 12, c.next - 5), z = 1 + 0.05 * prog(f, R, c.next);
    return <><Footage n={n} cam={fit({ x: 960, y: 540, z })} dim={0.72 * prog(f, R, R + 7) * (1 - out)} keep={[BODY]}>{s >= 0 && <><Wings s={s} body={BODY} root={[655, 390]} out={out} /><Glow pts={BODY} s={s} z={z} color={VP} /></>}</Footage>
      <Screen><T x={1330} y={690} size={88} weight={900} anchor="middle" halo opacity={prog(f, R + 6, R + 12)}>BIẾT BAY</T><T x={1330} y={835} size={128} weight={900} anchor="middle" halo color={C.left} opacity={prog(f, R + 13, R + 17)}>THẬT SAO?</T>{s >= 0 && s < 14 && <rect width={1920} height={1080} fill="#fff" opacity={0.4 * Math.exp(-s / 3)} />}</Screen><Foot /></>; },
  ({ u }) => <><Footage n={mix(700, 676, u)} cam={{ x: 960, y: 540, z: 1 }} /><Foot /></>,
  ({ s }) => <><Goal s={s} /><Foot /></>,
  ({ f, c, s }) => { const e = c.from + 40, n = f < e ? kf(f, [[c.from - 5, 300], [e, 252]]) : 252, k = prog(f, c.from + 6, e + 4), a = proj(n, [0, 11, 0.6]);
    return <><Footage n={n} cam={fit({ x: mix(900, a[0], k), y: mix(535, a[1], k), z: 1.5 + 1.8 * k })} />{f < e && <Screen>{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={0} y={(i * 263 + s * 97) % 1080} width={1920} height={5} fill="#fff" opacity={0.25} />)}<T x={960} y={960} size={90} weight={900} anchor="middle" halo>◀◀</T></Screen>}<Foot /></>; },
  ({ u, at: k }) => <Slow n={700} cam={{ x: 960, y: 540, z: 1 + 0.06 * u }} dim={0.45 * prog(k(0.5), 0, 12)} keep={[BODY]} g={<Glow pts={BODY} s={k(0.1)} color={VP} light={false} />} over={() => <Big x={1330} y={740} s={k(0.62)} size={92}>Quả bóng đâu?</Big>} />,
  ({ u, at: k }) => { const n = 252, z = mix(2.5, 2.35, u); return <Wide n={n} cam={live(n, z, [-1.8, 11, 1.4])} dim={0.45} over={(q) => { const a = q(HIT), b = q(ball3(n)); return <><Dist a={a} b={b} k={prog(k(0.45), 0, 16)} text="" color={BALL} /><circle cx={a[0]} cy={a[1]} r={20} fill="none" stroke={VP} strokeWidth={6} /><T x={a[0] + 36} y={a[1] - 14} size={36} weight={800} color={VP} halo opacity={prog(k(0.4), 0, 8)}>chỗ trán chạm bóng</T><circle cx={b[0]} cy={b[1]} r={34} fill="none" stroke={BALL} strokeWidth={8} opacity={prog(k(0.02), 0, 8)} /><Plate x={b[0] - 60} y={b[1] - 150} s={k(0.72)} text="gần 7 m" size={76} /></>; }} />; },
  ({ u, at: k }) => <Slow n={700} cam={{ x: 960, y: 540, z: 1.06 + 0.08 * u }} dim={0.6} keep={[BODY]} g={<Glow pts={BODY} s={60} color={VP} light={false} />} over={() => <><T x={1330} y={650} size={74} weight={900} anchor="middle" halo opacity={prog(k(0.1), 0, 10)}>CÚ BAY NÀY</T><Big x={1330} y={790} s={k(0.6)} size={112}>ĐỂ LÀM GÌ?</Big></>} />,
  ({ u }) => <><Footage blend n={mix(660, 686, u)} cam={fit({ x: 700, y: 560, z: 1.12 + 0.1 * u })} /><Foot /></>,
  ({ f, c }) => { const k = prog(f, c.from, mid(c, 0.6)), y = 120 + 700 * prog(f, mid(c, 0.5), c.next - 2);
    return <><Photo k={k} label=""><Footage n={700} cam={fit({ x: 960, y: 540, z: 1.1 })} dim={0.3 * k} keep={[BODY]}><Glow pts={BODY} s={40} color={VP} light={false} /></Footage></Photo>
      <Screen>{k > 0.9 && <><rect x={330} y={y - 50} width={1260} height={50} fill={C.right} opacity={0.12} /><line x1={330} x2={1590} y1={y} y2={y} stroke={C.right} strokeWidth={5} /></>}<path d="M250 170V110H320M1600 110H1670V170M1670 830V890H1600M320 890H250V830" fill="none" stroke={C.right} strokeWidth={8} opacity={k} /><T x={960} y={1000} size={76} weight={900} anchor="middle" opacity={prog(f, mid(c, 0.14), mid(c, 0.3))}>GIẢI PHẪU BÀN THẮNG</T></Screen></>; },
];
export const Hook: React.FC = () => <Play cues={HOOK.cues} list={list} dur={HOOK.dur} />;
const K = HOOK.cues[2];
const fx: Fx[] = [[0, 0.3, 'hit', 0.5], [0, 0.32, 'whoosh', 0.5], [0, 0.62, 'riser', 0.25], [1, -1, 'whoosh', 0.4], [3, -1, 'whoosh', 0.6], [3, 0.95, 'hit', 0.7], [4, 0.62, 'stamp', 0.45], [5, 0.02, 'tick', 0.5], [5, 0.45, 'whoosh', 0.35], [5, 0.72, 'stamp', 0.6], [6, 0.6, 'hit', 0.55], [8, 0.05, 'whoosh', 0.4]];
export const HookAudio: React.FC = () => <><Track cues={HOOK.cues} fx={fx} /><Beats at={K.from - 5} /></>;

/** Tiếng chuyền, đánh đầu, lưới và khán đài, khớp với Goal. */
export const Beats: React.FC<{ at: number; roar?: number }> = ({ at: a, roar = 0.6 }) => <><Sfx at={a + 14} name="kick" volume={0.7} /><Sfx at={a + 90} name="kick" volume={0.9} /><Sfx at={a + 122} name="net" volume={0.65} /><Sfx at={a + 124} name="roar" volume={roar} /></>;

const intro: Scene[] = [
  ({ u, at: k }) => <><Footage n={mix(92, 150, u)} cam={{ x: 960, y: 540, z: 1 + 0.06 * u }} dim={0.3} /><Screen><Plate x={960} y={380} s={k(0.02)} text="Salvador, Brazil" sub="13/06/2014" size={76} /><Plate x={960} y={620} s={k(0.45)} text="Tây Ban Nha 1 - 0 Hà Lan" size={72} color={C.chalk} /><Plate x={960} y={800} s={k(0.74)} text="Phút 44" size={58} color={C.force} /></Screen><Foot /></>,
  ({ u, at: k }) => <><Footage n={mix(350, 378, u)} cam={fit({ x: 960, y: 540, z: 1.02 + 0.06 * u })} dim={0.25} /><Screen><Plate x={1450} y={430} s={k(0.3)} text="Chung kết 2010" sub="Tây Ban Nha 1 - 0 Hà Lan" size={64} color={C.chalk} /><Plate x={1450} y={690} s={k(0.82)} text="Món nợ cũ" size={72} color={VP} /></Screen><Foot /></>,
  ({ u, at: k }) => <><Footage n={mix(498, 530, u)} cam={{ x: 960, y: 540, z: 1.03 + 0.08 * u }} dim={0.35} /><Screen><Plate x={960} y={420} s={k(0.12)} text="Suýt nữa là 2 - 0" sub="David Silva bỏ lỡ một cơ hội trước đó" size={74} color={C.chalk} /></Screen><Foot /></>,
  ({ u, at: k }) => <><Footage n={mix(44, 88, u)} cam={fit({ x: 960, y: 540, z: 1.02 + 0.08 * u })} dim={0.3} /><Screen><Ship x={1440} y={760} s={k(0.4)} f={k(0)} /><Plate x={1545} y={330} s={k(0.24)} text="NGƯỜI HÀ LAN BAY" size={56} color={VP} /><T x={1440} y={960} size={40} weight={700} anchor="middle" halo opacity={prog(k(0.72), 0, 10)}>con tàu không bao giờ cập bến</T></Screen><Foot>Tư liệu: FIFA TV. Cảnh cận mặt: trận Brazil - Hà Lan, World Cup 2014</Foot></>,
  ({ u, at: k }) => <Wide n={mix(150, 163, u)} cam={live(163, 1 + 0.35 * u, [10, 40])} over={() => <Ring p={toScreen(live(163, 1 + 0.35 * u, [10, 40]), [kf(mix(150, 163, u), [[146, 607], [152, 660], [158, 680], [162, 690], [166, 692]]), 436])} s={k(0.3)} r={40} name="Van Persie" f={k(0)} />} />,
];
/** Con tàu ma: nét vẽ mờ, bập bềnh. */
export const Ship: React.FC<{ x: number; y: number; s: number; f: number; z?: number }> = ({ x, y, s, f, z = 1 }) => s <= 0 ? null : <g opacity={0.92 * prog(s, 0, 20)} transform={`translate(${x} ${y + 9 * Math.sin(f / 14)}) rotate(${2.5 * Math.sin(f / 18)}) scale(${z})`} strokeLinecap="round" strokeLinejoin="round">
  <path d="M-230 40Q-190 120-120 122H130Q200 118 240 20L170 46H-150Z" fill="#0D3140" stroke={C.left} strokeWidth={6} />
  <path d="M-90 44V-250M30 44V-300M135 40V-190M240 20L330-40" stroke={C.chalk} strokeWidth={7} fill="none" />
  {[[-90, -235, 150, 95], [-90, -125, 175, 115], [30, -285, 160, 110], [30, -160, 190, 140], [135, -175, 120, 90], [135, -75, 135, 85]].map(([a, b, w, h], i) => <path key={i} d={`M${a - w / 2} ${b}H${a + w / 2}Q${a + w / 2 + 30} ${b + h / 2} ${a + w / 2} ${b + h}H${a - w / 2}Q${a - w / 2 + 34} ${b + h / 2} ${a - w / 2} ${b}Z`} fill={VP} fillOpacity={0.35 + 0.1 * Math.sin(f / 9 + i)} stroke={VP} strokeWidth={4} />)}
  {[0, 1].map((i) => <path key={i} d={`M-330 ${128 + i * 26}${Array.from({ length: 7 }, () => 'q50 -26 100 0').join('')}`} transform={`translate(${-((f * (2 + i)) % 100)} 0)`} fill="none" stroke={C.right} strokeWidth={6} opacity={0.6 - 0.25 * i} />)}
</g>;
export const Intro: React.FC = () => <Play cues={INTRO.cues} list={intro} dur={INTRO.dur} />;
export const IntroAudio: React.FC = () => <Track cues={INTRO.cues} fx={[[0, 0.02, 'tick', 0.4], [0, 0.45, 'tick', 0.4], [0, 0.74, 'stamp', 0.4], [1, 0.3, 'tick', 0.4], [1, 0.82, 'stamp', 0.5], [2, 0.12, 'tick', 0.4], [3, 0.24, 'hit', 0.55], [4, -1, 'whoosh', 0.35], [4, 0.7, 'riser', 0.2]]} />;
