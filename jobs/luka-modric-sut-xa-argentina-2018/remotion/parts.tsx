import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Arrow, Ball, T } from '../../cu-sut-phat-roberto-carlos-1997/remotion/field';
import { popAt } from '../../cu-sut-phat-roberto-carlos-1997/remotion/ui';
import { prog as prog0 } from '../../cu-sut-phat-roberto-carlos-1997/remotion/theme';
import { C, Foot, Footage, Screen, Sfx, Studio, Voice, line, mid, toScreen, type Cam, type P2 } from './kit';
import { HOT, Lock, NEO, Neon, Shot, bodyPath, safe } from './tech';
import type { Cue } from './timeline';
import { MAN, START, TAG, ballT, proj, type P3 } from './geo';

/** Tiến độ 0..1 từ a tới b; khác bản gốc ở chỗ nhận cả khoảng nhỏ hơn 1. */
export const prog = (x: number, a: number, b: number, e?: (n: number) => number) => prog0(((x - a) / (b - a)) * 1000, 0, 1000, e);

/* ---------- Mỗi câu một cảnh ---------- */
/** f: khung trong phần; s: kể từ đầu câu; u: tiến độ 0..1 cả câu và khoảng nghỉ; at(k): số khung kể từ khi đọc tới tỉ lệ k của câu. */
export type Ctx = { f: number; s: number; u: number; c: Cue; at: (k: number) => number };
export type Scene = (p: Ctx) => React.ReactNode;
export const EARLY = 5;
export const Play: React.FC<{ cues: Cue[]; list: Scene[]; dur: number }> = ({ cues, list, dur }) => {
  if (list.length !== cues.length) throw new Error(`${cues[0].id}: ${list.length} cảnh, ${cues.length} câu`);
  const f = useCurrentFrame(), i = Math.max(0, cues.reduce((a, c, j) => (f >= c.from - EARLY ? j : a), 0)), c = cues[i], end = i + 1 < cues.length ? cues[i + 1].from - EARLY : dur;
  return <>{list[i]({ f, c, s: f - c.from + EARLY, u: Math.max(0, Math.min(1, (f - c.from + EARLY) / (end - c.from + EARLY))), at: (k) => f - mid(c, k) })}</>;
};
/** Tiếng động: [câu thứ mấy (từ 0), tỉ lệ trong câu, tên, âm lượng]. */
export type Fx = [number, number, string, number];
export const Track: React.FC<{ cues: Cue[]; fx: Fx[] }> = ({ cues, fx }) => <><Voice cues={cues} />{fx.map(([i, k, name, v], j) => <Sfx key={j} at={k < 0 ? cues[i].from - EARLY : mid(cues[i], k)} name={name} volume={v} />)}</>;

/** Vai của màu: Modrić xanh neon, bóng và âm nhạc vàng, áo Argentina trắng ngà, Caballero hồng, đi sai phía và độ trễ đỏ cam. */
export { NEO, HOT };
export const BALL = C.left, ARG = C.chalk, GK = '#FF7BE0', WARN = C.force;
export const EST = 'Đo từ hình truyền hình theo vạch sân, có thể lệch vài chục phân';
export const MODEL = 'Mô hình đường bay của chúng tôi: trọng lực, cản khí và lực xoáy; chỉ gần đúng';
export const frac = (x: number, a: number, b: number) => Math.max(0, Math.min(1, (x - a) / (b - a)));
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
export const vn = (x: number, d = 1) => x.toFixed(d).replace('.', ',');
export const range = (a: number, b: number, n = 30) => Array.from({ length: n }, (_, i) => a + ((b - a) * i) / (n - 1));
export const lin = (x: number) => x;

/* ---------- Hình thật ---------- */
const foot = (note?: string) => <Foot>{note}</Foot>;
export const live = (n: number, z: number, p: number[], dx = 0, dy = 0): Cam => { const q = proj(n, [p[0], p[1], p[2] ?? 0.9]); return safe({ x: q[0] + dx / z, y: q[1] + dy / z, z }); };
export type Q = (p: number[]) => P2;
/** Góc rộng khung 0-176: chiếu được tọa độ mét lên màn hình. */
export const Wide: React.FC<{ n: number; cam: Cam; dim?: number; over?: (q: Q) => React.ReactNode; note?: string }> = ({ n: raw, cam, dim = 0, over, note }) => { const n = Math.round(raw), c = safe(cam), q: Q = (p) => toScreen(c, proj(n, p)); return <><Footage n={n} cam={c} dim={dim} /><Screen>{over?.(q)}</Screen>{foot(note)}</>; };
/** Khung hình bất kỳ; q đổi tọa độ ảnh sang màn hình. */
export const Slow: React.FC<{ n: number; cam: Cam; dim?: number; keep?: P2[][]; over?: (q: (p: P2) => P2, z: number) => React.ReactNode; note?: string; blend?: boolean }> = ({ n, cam, dim = 0, keep, over, note, blend }) => { const c = safe(cam); return <><Footage n={n} cam={c} dim={dim} keep={keep} blend={blend} /><Screen>{over?.((p) => toScreen(c, p), c.z)}</Screen>{foot(note)}</>; };
/** Có viền neon: Modrić ở 444, 456, 470; Caballero ở 551. s: số khung kể từ lúc viền bật. */
export const Hero: React.FC<{ n: number; cam: Cam; s: number; f: number; dim?: number; scan?: number; back?: React.ReactNode; under?: React.ReactNode; g?: React.ReactNode; over?: (q: (p: P2) => P2, z: number) => React.ReactNode; note?: string; color?: string; tight?: boolean; draw?: number }> = ({ n: raw, cam, s, f, dim = 0.85, scan, back, under, g, over, note, draw, tight }) => { const n = Math.round(raw), c = safe(cam); return <><Shot n={n} cam={c} dim={dim * prog(s, 0, 8)} ball={n !== 551} tight={tight} back={back} under={under}>{g}<Neon n={n} s={s} f={f} z={c.z} scan={scan} draw={draw} color={n === 551 ? GK : NEO} /></Shot><Screen>{over?.((p) => toScreen(c, p), c.z)}</Screen>{foot(note)}</>; };
export { Lock, bodyPath, safe };
export const Trail: React.FC<{ pts: P2[]; color?: string; w?: number; ball?: number; dash?: boolean }> = ({ pts, color = BALL, w = 7, ball = 0, dash }) => { if (pts.length < 2) return null; const e = pts[pts.length - 1]; return <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={line(pts)} stroke={color} strokeWidth={w * 3} opacity={0.22} /><path d={line(pts)} stroke={color} strokeWidth={w} strokeDasharray={dash ? '4 20' : undefined} />{ball > 0 && <circle cx={e[0]} cy={e[1]} r={ball} stroke={color} strokeWidth={6} />}</g>; };
/** Vòng dưới chân kiểu radar. */
export const Ring: React.FC<{ p: P2; r?: number; s: number; color?: string; name?: string; f?: number; dy?: number }> = ({ p, r = 60, s, color = NEO, name, f = 0, dy = 0 }) => s <= 0 ? null : <g opacity={prog(s, 0, 7)}><ellipse cx={p[0]} cy={p[1]} rx={r * (1 + 1.4 * (1 - prog(s, 0, 10)))} ry={r * 0.36} fill={color} fillOpacity={0.14} stroke={color} strokeWidth={7} /><ellipse cx={p[0]} cy={p[1]} rx={r * 1.35} ry={r * 0.49} fill="none" stroke={color} strokeWidth={4} strokeDasharray="14 12" strokeDashoffset={-f * 1.4} opacity={0.8} />{name && <T x={p[0]} y={p[1] + r * 0.4 + 50 + dy} size={42} weight={900} anchor="middle" color={color} halo>{name}</T>}</g>;
export const Dist: React.FC<{ a: P2; b: P2; k: number; text: string; color?: string; dy?: number; dx?: number; size?: number; dash?: boolean }> = ({ a, b, k, text, color = WARN, dy = 70, dx = 0, size = 60, dash }) => k <= 0 ? null : <g><line x1={a[0]} y1={a[1]} x2={a[0] + (b[0] - a[0]) * k} y2={a[1] + (b[1] - a[1]) * k} stroke={color} strokeWidth={9} strokeLinecap="round" strokeDasharray={dash ? '4 20' : undefined} /><circle cx={a[0]} cy={a[1]} r={11} fill={color} />{k >= 1 && <circle cx={b[0]} cy={b[1]} r={11} fill={color} />}<T x={(a[0] + b[0]) / 2 + dx} y={(a[1] + b[1]) / 2 + dy} size={size} weight={900} anchor="middle" color={color} halo opacity={k}>{text}</T></g>;
export const Clock: React.FC<{ x: number; y: number; t: number; s: number; label?: string; color?: string; size?: number; d?: number }> = ({ x, y, t, s, label, color = BALL, size = 120, d = 1 }) => { const h = Math.max(size * 1.75, (label ?? '').length * size * 0.085); return s <= 0 ? null : <g opacity={prog(s, 0, 8)}><path d={`M${x - h + 22} ${y - size}H${x + h}V${y + size * (label ? 0.78 : 0.32) - 22}L${x + h - 22} ${y + size * (label ? 0.78 : 0.32)}H${x - h}V${y - size + 22}Z`} fill="#03141B" opacity={0.92} stroke={color} strokeWidth={4} /><T x={x} y={y} size={size} weight={900} anchor="middle" color={color}>{`${vn(t, d)} s`}</T>{label && <T x={x} y={y + size * 0.54} size={size * 0.28} weight={600} anchor="middle" color={C.chalkDim}>{label}</T>}</g>; };
export const Big: React.FC<{ x?: number; y: number; s: number; children: React.ReactNode; color?: string; size?: number; anchor?: 'start' | 'middle' | 'end' }> = ({ x = 960, y, s, children, color = BALL, size = 110, anchor = 'middle' }) => s <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${popAt(s)})`}><T x={0} y={0} size={size} weight={900} anchor={anchor} color={color} halo>{children}</T></g>;

/* ---------- Mô phỏng ---------- */
export const Sim: React.FC<{ children: React.ReactNode; note?: string }> = ({ children, note = EST }) => <><Studio>{children}</Studio><Foot>{note}</Foot></>;
export const Meter: React.FC<{ x: number; y: number; w: number; k: number; color: string; name: string; val: string; h?: number; wait?: boolean }> = ({ x, y, w, k, color, name, val, h = 78, wait }) => k <= 0 && !wait ? null : <g><T x={x} y={y - 22} size={42} weight={800} opacity={wait ? 1 : frac(k, 0, 0.12)}>{name}</T>{wait && <rect x={x} y={y} width={w} height={h} rx={10} fill="#0D3140" stroke={color} strokeWidth={5} strokeDasharray="22 14" />}<rect x={x} y={y} width={w * k} height={h} rx={10} fill={color} /><T x={x + w * k + 28} y={y + h * 0.72} size={62} weight={900} color={color} opacity={frac(k, 0.6, 1)}>{val}</T></g>;
/** Sân nhìn từ trên, cùng chiều với góc rộng: khung thành bên phải, phía máy quay (cột gần) ở dưới. */
export type V = { S: number; GX: number; CY: number };
export const NEAR: V = { S: 62, GX: 1690, CY: 440 }, GOAL: V = { S: 150, GX: 1500, CY: 150 }, PLAY: V = { S: 200, GX: 5700, CY: 560 }, FLYV: V = { S: 66, GX: 1770, CY: 330 };
export const M = (v: V, p: number[]): P2 => [v.GX - p[1] * v.S, v.CY - p[0] * v.S];
export const Pitch: React.FC<{ v?: V; children?: React.ReactNode; note?: string }> = ({ v = NEAR, children, note }) => { const box = (x: number, y: number) => `M${M(v, [-x, 0]).join(' ')}L${M(v, [-x, y]).join(' ')}L${M(v, [x, y]).join(' ')}L${M(v, [x, 0]).join(' ')}`, r = 9.15, a = Math.acos(5.5 / r), arc = range(-a, a, 24).map((t) => M(v, [r * Math.sin(t), 11 + r * Math.cos(t)]));
  return <Sim note={note}><rect width={1920} height={1080} fill="#1E5A34" opacity={0.72} />{range(0, 9, 10).map((i) => <rect key={i} x={v.GX - (2 * i + 1) * 5.5 * v.S} y={0} width={5.5 * v.S} height={1080} fill="#fff" opacity={0.03} />)}
    <g fill="none" stroke={C.chalk} strokeWidth={4} opacity={0.8}><path d={`M${v.GX} 0V1080${box(20.16, 16.5)}${box(9.16, 5.5)}${line(arc)}`} /></g><circle cx={M(v, [0, 11])[0]} cy={v.CY} r={6} fill={C.chalk} /><rect x={v.GX} y={v.CY - 3.66 * v.S} width={v.S * 1.8} height={7.32 * v.S} fill="#fff" fillOpacity={0.1} stroke="#fff" strokeWidth={7} />{children}</Sim>; };
export const BallDot: React.FC<{ v?: V; p?: number[]; r?: number }> = ({ v = NEAR, p = START, r = 13 }) => { const q = M(v, p); return <circle cx={q[0]} cy={q[1]} r={r} fill={BALL} stroke={C.ink} strokeWidth={4} />; };
export const Sight: React.FC<{ v?: V; from: number[]; to: number[]; k?: number; color?: string }> = ({ v = NEAR, from, to, k = 1, color = GK }) => { const a = M(v, from), b = M(v, [mix(from[0], to[0], k), mix(from[1], to[1], k)]); return k <= 0 ? null : <g strokeLinecap="round"><line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={color} strokeWidth={18} opacity={0.2} /><line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={color} strokeWidth={6} strokeDasharray="22 14" /></g>; };
/** Đường của một phép thử nhìn từ trên. */
export const topAlt = (v: V, fn: (t: number) => P3, a: number, b: number): P2[] => range(a, Math.max(a + 0.01, b), 50).map((t) => M(v, fn(t)));
export const Man: React.FC<{ v?: V; p: number[]; name?: string; color?: string; dx?: number; dy?: number; o?: number; size?: number; f?: number }> = ({ v = NEAR, p, name, color = NEO, dx = 30, dy = 12, o = 1, size = 38, f }) => { const q = M(v, p), r = 20; return <g opacity={o}>{f !== undefined && <circle cx={q[0]} cy={q[1]} r={r + 14 + 5 * Math.sin(f / 5)} fill={color} opacity={0.25} />}<circle cx={q[0]} cy={q[1]} r={r} fill={color} stroke={C.ink} strokeWidth={4} />{name && <T x={q[0] + dx} y={q[1] + dy} size={size} weight={800} color={color} anchor={dx < 0 ? 'end' : dx === 0 ? 'middle' : 'start'} halo>{name}</T>}</g>; };
export const topBall = (v: V, a: number, b: number): P2[] => range(a, Math.max(a + 0.01, b), 50).map((t) => M(v, ballT(t)));

export const GY = 880;
export const Ground: React.FC<{ y?: number }> = ({ y = GY }) => <g><rect x={0} y={y} width={1920} height={1080 - y} fill="#1E5A34" opacity={0.7} /><line x1={0} x2={1920} y1={y} y2={y} stroke={C.chalkDim} strokeWidth={5} /></g>;
export const Stick: React.FC<{ x: number; y?: number; h: number; color: string; name?: string; arms?: 'down' | 'up' | 'out' | 'front'; o?: number; blind?: boolean; step?: number; dir?: number }> = ({ x, y = GY, h, color, name, arms = 'down', o = 1, blind, step = 0, dir = 1 }) => { const l = 0.13 + 0.09 * Math.sin(step), A = { up: `M${x - h * 0.12} ${y - h * 1.34}L${x} ${y - h * 0.78}L${x + h * 0.12} ${y - h * 1.34}`, down: `M${x - h * 0.16} ${y - h * 0.5}L${x} ${y - h * 0.76}L${x + h * 0.16} ${y - h * 0.5}`, out: `M${x - h * 0.36} ${y - h * 0.72}L${x} ${y - h * 0.76}L${x + h * 0.36} ${y - h * 0.72}`, front: `M${x} ${y - h * 0.76}L${x + dir * h * 0.36} ${y - h * 0.72}` }[arms]; return <g opacity={o}><g stroke={color} strokeWidth={h * 0.07} strokeLinecap="round" strokeLinejoin="round" fill="none"><circle cx={x} cy={y - h * 0.91} r={h * 0.075} fill={color} /><path d={`M${x} ${y - h * 0.8}V${y - h * 0.45}L${x - h * l} ${y}M${x} ${y - h * 0.45}L${x + h * l} ${y}`} /><path d={A} /></g>{blind && <path d={`M${x - h * 0.115} ${y - h * 0.925}H${x + h * 0.115}`} stroke={C.ink} strokeWidth={h * 0.06} />}{name && <T x={x} y={y + 56} size={38} weight={800} anchor="middle" color={color}>{name}</T>}</g>; };
/** Khung thành nhìn thẳng, từ phía người sút: px mỗi mét, tâm cx, vạch vôi ở y. Bên trái màn hình là cột xa (X dương), bên phải là cột gần. */
export const gx = (x: number, z: number, px = 180, y = 850): P2 => [960 - x * px, y - z * px];
export const Front: React.FC<{ children?: React.ReactNode; note?: string }> = ({ children, note = MODEL }) => <Sim note={note}><rect y={850} width={1920} height={230} fill="#1E5A34" opacity={0.7} /><GoalFront />{children}</Sim>;
export const GoalFront: React.FC<{ cx?: number; y?: number; px?: number; o?: number }> = ({ cx = 960, y = 850, px = 180, o = 1 }) => { const w = 3.66 * px, h = 2.44 * px; return <g opacity={o}><g stroke="#fff" strokeWidth={2} opacity={0.18}>{range(-w, w, 25).map((d) => <line key={d} x1={cx + d} x2={cx + d} y1={y - h} y2={y} />)}{range(0, h, 9).map((d) => <line key={d} x1={cx - w} x2={cx + w} y1={y - d} y2={y - d} />)}</g><path d={`M${cx - w} ${y}V${y - h}H${cx + w}V${y}`} fill="none" stroke="#fff" strokeWidth={0.12 * px} strokeLinejoin="miter" /></g>; };
export { Arrow, Ball, T };
/** Điểm trên ảnh gốc 1280x720 đổi sang tọa độ footage 1920x1080. */
export const im = (x: number, y: number): P2 => [x * 1.5, y * 1.5];
export const wide = { x: 958, y: 540, z: 1.185 };
export const SpinBall: React.FC<{ p: P2; r: number; a?: number }> = ({ p, r, a = 0 }) => <g transform={`translate(${p[0]} ${p[1]}) rotate(${a}) scale(${r / 100})`}><circle r={100} fill="#F7F5EE" stroke="#12303A" strokeWidth={6} /><path d="M0 -34L32 -10L20 28H-20L-32 -10Z" fill="#12303A" />{[0, 72, 144, 216, 288].map((t) => <path key={t} transform={`rotate(${t})`} d="M0 -34V-66M-22 -92L-12 -68H12L22 -92" fill="none" stroke="#12303A" strokeWidth={9} />)}<path d="M-14 -96A97 97 0 0 1 14 -96L9 -72H-9Z" fill={BALL} /></g>;
export const Turn: React.FC<{ p: P2; r: number; k: number; color?: string }> = ({ p, r, k, color = BALL }) => { if (k <= 0) return null; const a = -2.4 + 4 * k, e: P2 = [p[0] + r * Math.cos(a), p[1] + r * Math.sin(a)], s: P2 = [p[0] + r * Math.cos(-2.4), p[1] + r * Math.sin(-2.4)]; return <g><path d={`M${s.join(' ')}A${r} ${r} 0 ${4 * k > Math.PI ? 1 : 0} 1 ${e.join(' ')}`} fill="none" stroke={color} strokeWidth={12} strokeLinecap="round" /><path transform={`translate(${e.join(' ')}) rotate(${(a * 180) / Math.PI + 90})`} d="M-14 -22L22 0L-14 22Z" fill={color} /></g>; };

/** Những người trong pha bóng, nhìn từ trên. show: m Modrić, o Otamendi, t Tagliafico, z Mandžukić, g Caballero. */
export const Cast: React.FC<{ v?: V; mod?: number[]; ota?: number[]; gk?: number[]; tz?: boolean; names?: boolean; f?: number; size?: number; md?: number }> = ({ v = NEAR, md = 62, mod, ota, gk, tz, names = true, f, size = 36 }) => <>{tz && <><Man v={v} p={TAG} color={ARG} name={names ? 'Tagliafico' : undefined} dx={0} dy={-36} size={size} /><Man v={v} p={MAN} color="#7F8FA0" name={names ? 'Mandžukić' : undefined} dx={0} dy={-36} size={size} /></>}{gk && <Man v={v} p={gk} color={GK} name={names ? 'Caballero' : undefined} dx={-32} dy={-26} size={size} f={f} />}{ota && <Man v={v} p={ota} color={ARG} name={names ? 'Otamendi' : undefined} dx={0} dy={-40} size={size} />}{mod && <Man v={v} p={mod} name={names ? 'Modrić' : undefined} dx={0} dy={md} size={size} f={f} />}</>;
/** Dấu lặng đen trong nhạc, tâm p, cao chừng 130*k. */
export const Rest: React.FC<{ p: P2; k?: number; color?: string }> = ({ p, k = 1, color = BALL }) => <path transform={`translate(${p[0]} ${p[1]}) scale(${k})`} d="M-14 -66L20 -22C2 -4 4 10 26 38C4 26 -14 34 6 66C-30 46 -30 12 4 18L-22 -14C-2 -30 -2 -46 -14 -66Z" fill={color} />;
export const Nota: React.FC<{ p: P2; r?: number; color?: string; o?: number; hook?: boolean }> = ({ p: [x, y], r = 15, color = BALL, o = 1, hook }) => <g opacity={o}><ellipse cx={x} cy={y} rx={r * 1.25} ry={r} fill={color} transform={`rotate(-20 ${x} ${y})`} /><path d={`M${x + r * 1.15} ${y - 4}V${y - r * 4.6}${hook ? `q${r * 0.3} ${r * 1.3} ${r * 1.5} ${r * 1.9}` : ''}`} stroke={color} strokeWidth={r * 0.34} fill="none" strokeLinecap="round" /></g>;
/** Khuông nhạc của pha bóng: lăn, LẶNG, đẩy, sút. on[i]: số khung kể từ lúc hiện từng mục; hot: mục được tô sáng. */
export const ITEMS: [string, string][] = [['BÓNG LĂN', '3 m/s'], ['NẰM IM', '1,1 giây'], ['CÚ ĐẨY', '4 mét'], ['CÚ SÚT', '110 km/h']];
export const Score: React.FC<{ on: number[]; f: number; hot?: number; y?: number; sub?: boolean }> = ({ on, f, hot = -1, y = 520, sub = true }) => <g>{[-80, -40, 0, 40, 80].map((d) => <line key={d} x1={140} x2={1780} y1={y + d} y2={y + d} stroke={C.chalkDim} strokeWidth={4} opacity={0.75} />)}{[0, 1, 2, 3, 4].map((i) => <line key={i} x1={140 + i * 410} x2={140 + i * 410} y1={y - 80} y2={y + 80} stroke={C.chalkDim} strokeWidth={i === 0 || i === 4 ? 10 : 4} />)}
  {ITEMS.map(([a, b], i) => { const s = on[i] ?? 0; if (s <= 0) return null; const x = 345 + i * 410, k = popAt(s), h = i === hot, c = h || hot < 0 ? BALL : C.chalkDim; return <g key={a}>{h && <circle cx={x} cy={y} r={150 + 8 * Math.sin(f / 5)} fill={BALL} opacity={0.14} />}<g transform={`translate(${x} ${y}) scale(${k})`}>{i === 1 ? <Rest p={[0, 0]} k={h ? 1.6 : 1.25} color={c} /> : i === 0 ? <><Nota p={[-70, 40]} r={20} color={c} /><Nota p={[60, 20]} r={20} color={c} /></> : i === 2 ? <><Nota p={[-60, 20]} r={22} color={c} hook /><Nota p={[70, -20]} r={22} color={c} hook /></> : <Nota p={[0, -20]} r={34} color={c} hook />}</g><T x={x} y={y + 165} size={46} weight={900} anchor="middle" color={c} opacity={prog(s, 4, 12)}>{a}</T>{sub && <T x={x} y={y + 220} size={36} weight={600} anchor="middle" color={C.chalk} opacity={prog(s, 4, 12)}>{b}</T>}</g>; })}</g>;
/** Thanh thời gian: các đoạn [từ, tới, màu, chữ, số khung kể từ lúc hiện], đơn vị giây; w px mỗi giây. */
export const TimeBar: React.FC<{ seg: [number, number, string, string, number][]; x?: number; y?: number; w?: number; h?: number }> = ({ seg, x = 260, y = 520, w = 1400, h = 100 }) => <>{seg.map(([a, b, c, t, s], i) => { const k = prog(s, 0, 16); return s > 0 && <g key={i}><rect x={x + a * w} y={y} width={(b - a) * w * k} height={h} fill={c} rx={8} stroke={C.ink} strokeWidth={3} /><T x={x + ((a + b) / 2) * w} y={y + h + 54} size={38} weight={800} color={c} anchor="middle" opacity={prog(s, 10, 18)}>{t}</T></g>; })}</>;
