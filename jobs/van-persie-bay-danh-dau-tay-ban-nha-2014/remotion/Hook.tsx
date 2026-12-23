import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import cutouts from './cutouts.json';
import { Plate } from '../../cu-sut-phat-roberto-carlos-1997/remotion/ui';
import { C, Foot, Footage, Glow, Photo, SRC, Screen, Sfx, PIC, at, fit, kf, mid, toScreen, type Cam } from './kit';
import { BALL, Big, Dist, Play, Ring, Slow, T, Track, VP, Wide, live, mix, prog, type Fx, type Scene } from './parts';
import { HIT, ball3, proj } from './geo';
import { HOOK, INTRO, SLUG } from './timeline';

/** Trọn bàn thắng ở tốc độ thật rồi ăn mừng. s = 0 ở khung 150; trán chạm bóng ở s = 90, bóng qua vạch ở s = 118. */
export const Goal: React.FC<{ s: number; wide?: number }> = ({ s, wide = 146 }) => {
  const n = 150 + Math.max(0, s), k = prog(n, 205, 244);
  if (s < wide) return <Footage n={n} cam={fit({ x: 960 - 60 * k, y: 540 - 5 * k, z: 1 + 0.55 * k })} />;
  return <Footage n={Math.min(455, 336 + (s - wide))} cam={fit({ x: 960, y: 540, z: 1.02 })} />;
};
/** Vệt bay: bốn hình người thật cắt từ các khung 684-696 (make-cutouts.py) tách khỏi thân, trôi về đúng chỗ của chúng trên sân, càng cũ càng mờ. out = 1: thu hết về thân. */
const Cut: React.FC<{ n?: number; k?: number; filter: string; opacity?: number }> = ({ n = 700, k = 1, filter, opacity = 1 }) => { const [x, y] = (cutouts as Record<string, number[]>)[n]; return <Img src={staticFile(`jobs/${SLUG}/cut/${n}.png`)} style={{ position: 'absolute', maxWidth: 'none', ...PIC, left: PIC.left + x * k, top: PIC.top + y * k, filter, opacity }} />; };
const Trail: React.FC<{ s: number; cam: Cam; out?: number }> = ({ s, cam: raw, out = 0 }) => {
  if (s < 0 || out >= 1) return null;
  const c = fit(raw), o = 1 - out;
  return <AbsoluteFill style={{ overflow: 'hidden' }}><div style={{ position: 'absolute', width: 1920, height: 1080, transformOrigin: '0 0', transform: `translate(${960 - c.x * c.z}px, ${540 - c.y * c.z}px) scale(${c.z})` }}>
    {[684, 688, 692, 696].map((n, i) => <Cut key={n} n={n} k={(1 - (1 - prog(s, 8 - 2 * i, 25 - 3 * i, (x) => x)) ** 3) * o} opacity={(0.3 + 0.13 * i) * Math.min(1, s / 4) * o} filter={`grayscale(1) sepia(1) saturate(${6 - i * 0.6}) hue-rotate(-28deg) brightness(${1.75 - i * 0.12}) drop-shadow(0 0 10px ${VP})`} />)}
    <Cut opacity={o} filter={`brightness(1.08) drop-shadow(0 0 3px #fff) drop-shadow(0 0 16px ${VP})`} />
  </div></AbsoluteFill>;
};
const BODY = at(700).body;
const list: Scene[] = [
  ({ f, c }) => { const R = c.from + 24, n = f < R ? kf(f, [[0, 677], [R, 700]]) : 700, s = f - R, out = prog(f, c.next - 12, c.next - 5), z = 1 + 0.05 * prog(f, R, c.next);
    return <><Footage n={n} cam={fit({ x: 800, y: 540, z })} dim={0.8 * prog(f, R, R + 7) * (1 - out)} /><Trail s={s} cam={{ x: 800, y: 540, z }} out={out} />
      <Screen><T x={1330} y={690} size={88} weight={900} anchor="middle" halo opacity={prog(f, R + 6, R + 12)}>BIẾT BAY</T><T x={1330} y={835} size={128} weight={900} anchor="middle" halo color={C.left} opacity={prog(f, R + 13, R + 17)}>THẬT SAO?</T>{s >= 0 && s < 14 && <rect width={1920} height={1080} fill="#fff" opacity={0.4 * Math.exp(-s / 3)} />}</Screen><Foot /></>; },
  ({ u }) => <><Footage n={mix(700, 676, u)} cam={{ x: 800, y: 540, z: 1 }} /><Foot /></>,
  ({ s }) => <><Goal s={s} /><Foot /></>,
  ({ f, c, s }) => { const e = c.from + 40, n = f < e ? kf(f, [[c.from - 5, 300], [e, 252]]) : 252, k = prog(f, c.from + 6, e + 4), a = proj(n, [0, 11, 0.6]);
    return <><Footage n={n} cam={fit({ x: mix(900, a[0], k), y: mix(535, a[1], k), z: 1.5 + 1.8 * k })} />{f < e && <Screen>{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={0} y={(i * 263 + s * 97) % 1080} width={1920} height={5} fill="#fff" opacity={0.25} />)}<T x={960} y={960} size={90} weight={900} anchor="middle" halo>◀◀</T></Screen>}<Foot /></>; },
  ({ u, at: k }) => <Slow n={700} cam={{ x: 800, y: 540, z: 1 + 0.06 * u }} dim={0.45 * prog(k(0.5), 0, 12)} keep={[BODY]} g={<Glow pts={BODY} s={k(0.1)} color={VP} light={false} />} over={() => <Big x={1330} y={740} s={k(0.62)} size={92}>Quả bóng đâu?</Big>} />,
  ({ u, at: k }) => { const n = 252, z = mix(2.5, 2.35, u); return <Wide n={n} cam={live(n, z, [-1.8, 11, 1.4])} dim={0.45} over={(q) => { const a = q(HIT), b = q(ball3(n)); return <><Dist a={a} b={b} k={prog(k(0.45), 0, 16)} text="" color={BALL} /><circle cx={a[0]} cy={a[1]} r={20} fill="none" stroke={VP} strokeWidth={6} /><T x={a[0] + 36} y={a[1] - 14} size={36} weight={800} color={VP} halo opacity={prog(k(0.4), 0, 8)}>chỗ trán chạm bóng</T><circle cx={b[0]} cy={b[1]} r={34} fill="none" stroke={BALL} strokeWidth={8} opacity={prog(k(0.02), 0, 8)} /><Plate x={b[0] - 60} y={b[1] - 150} s={k(0.72)} text="gần 7 m" size={76} /></>; }} />; },
  ({ u, at: k }) => <Slow n={700} cam={{ x: 800, y: 540, z: 1.06 + 0.08 * u }} dim={0.6} keep={[BODY]} g={<Glow pts={BODY} s={60} color={VP} light={false} />} over={() => <><T x={1330} y={650} size={74} weight={900} anchor="middle" halo opacity={prog(k(0.1), 0, 10)}>CÚ BAY NÀY</T><Big x={1330} y={790} s={k(0.6)} size={112}>ĐỂ LÀM GÌ?</Big></>} />,
  ({ u }) => <><Footage blend n={mix(660, 686, u)} cam={fit({ x: 700, y: 560, z: 1.12 + 0.1 * u })} /><Foot /></>,
  ({ f, c }) => { const k = prog(f, c.from, mid(c, 0.6)), y = 120 + 700 * prog(f, mid(c, 0.5), c.next - 2);
    return <><Photo k={k} label=""><Footage n={700} cam={fit({ x: 800, y: 540, z: 1.1 })} dim={0.3 * k} keep={[BODY]}><Glow pts={BODY} s={40} color={VP} light={false} /></Footage></Photo>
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
  ({ u, at: k }) => <><Footage n={mix(44, 88, u)} cam={fit({ x: 960, y: 540, z: 1.02 + 0.08 * u })} dim={0.3} /><Screen><Ship x={1440} y={760} s={k(0.4)} f={k(0)} /><Plate x={1545} y={330} s={k(0.24)} text="NGƯỜI HÀ LAN BAY" size={56} color={VP} /><T x={1440} y={960} size={40} weight={700} anchor="middle" halo opacity={prog(k(0.72), 0, 10)}>con tàu không bao giờ cập bến</T></Screen><Foot>{`${SRC}. Cảnh cận mặt: trận Brazil - Hà Lan`}</Foot></>,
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
