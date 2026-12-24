import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Arrow, Ball, T } from '../../cu-sut-phat-roberto-carlos-1997/remotion/field';
import { popAt } from '../../cu-sut-phat-roberto-carlos-1997/remotion/ui';
import { prog as prog0 } from '../../cu-sut-phat-roberto-carlos-1997/remotion/theme';
import { C, Foot, Footage, Screen, Sfx, Studio, Voice, line, mid, toScreen, type Cam, type P2 } from './kit';
import { HOT, Lock, NEO, Neon, Shot, bodyPath, safe } from './tech';
import type { Cue } from './timeline';
import lines from '../script/lines.json';
import track from './track.json';
import { PASS, TM, ballT, proj } from './geo';

/** Tiến độ 0..1 từ a tới b; khác bản gốc ở chỗ nhận cả khoảng nhỏ hơn 1. */
export const prog = (x: number, a: number, b: number, e?: (n: number) => number) => prog0(((x - a) / (b - a)) * 1000, 0, 1000, e);

/* ---------- Mỗi câu một cảnh ---------- */
/** f: khung trong phần; s: kể từ đầu câu; u: tiến độ 0..1 cả câu và khoảng nghỉ; at(k): số khung kể từ khi đọc tới tỉ lệ k của câu. */
export type Ctx = { f: number; s: number; u: number; c: Cue; at: (k: number) => number; on: (word: string) => number };
/** Tỉ lệ trong câu nơi bắt đầu đọc cụm từ này. */
const SAID: Record<string, string> = Object.fromEntries(lines.map((l) => [l.id, l.narration]));
export const where = (id: string, w: string) => { const t = SAID[id], i = t.indexOf(w); if (i < 0) throw new Error(`Không thấy "${w}" trong ${id}`); return i / t.length; };
export type Scene = (p: Ctx) => React.ReactNode;
export const EARLY = 5;
export const Play: React.FC<{ cues: Cue[]; list: Scene[]; dur: number }> = ({ cues, list, dur }) => {
  if (list.length !== cues.length) throw new Error(`${cues[0].id}: ${list.length} cảnh, ${cues.length} câu`);
  const f = useCurrentFrame(), i = Math.max(0, cues.reduce((a, c, j) => (f >= c.from - EARLY ? j : a), 0)), c = cues[i], end = i + 1 < cues.length ? cues[i + 1].from - EARLY : dur;
  return <>{list[i]({ f, c, s: f - c.from + EARLY, u: Math.max(0, Math.min(1, (f - c.from + EARLY) / (end - c.from + EARLY))), at: (k) => f - mid(c, k), on: (w) => f - mid(c, where(c.id, w)) })}</>;
};
/** Tiếng động: [câu thứ mấy (từ 0), tỉ lệ trong câu, tên, âm lượng]. */
export type Fx = [number, number | string, string, number];
export const Track: React.FC<{ cues: Cue[]; fx: Fx[] }> = ({ cues, fx }) => <><Voice cues={cues} />{fx.map(([i, q, name, v], j) => { const k = typeof q === 'string' ? where(cues[i].id, q) : q; return <Sfx key={j} at={k < 0 ? cues[i].from - EARLY : mid(cues[i], k)} name={name} volume={v} />; })}</>;

/** Vai của màu: Messi xanh neon, bóng vàng, Omeruo lục nhạt, Uzoho tím, Banega trắng ngà, lực và cảnh báo đỏ cam. */
export { NEO, HOT };
export const BALL = C.left, NGA = '#7CFF6B', GK = '#B79CFF', BAN = C.chalk, WARN = C.force;
export const EST = 'Đo từ hình theo vạch sân, có thể lệch vài chục phân';
export const MODEL = 'Mô hình khớp với vị trí bóng đo trên hình, số đã làm tròn';
export const frac = (x: number, a: number, b: number) => Math.max(0, Math.min(1, (x - a) / (b - a)));
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
export const vn = (x: number, d = 1) => x.toFixed(d).replace('.', ',');
export const range = (a: number, b: number, n = 30) => Array.from({ length: n }, (_, i) => a + ((b - a) * i) / (n - 1));
export const lin = (x: number) => x;

/* ---------- Hình thật ---------- */
const foot = (note?: string) => <Foot>{note}</Foot>;
export const live = (n: number, z: number, p: number[], dx = 0, dy = 0): Cam => { const q = proj(n, [p[0], p[1], p[2] ?? 0.9]); return safe({ x: q[0] + dx / z, y: q[1] + dy / z, z }); };
export type Q = (p: number[]) => P2;
/** Góc rộng khung 0-192: chiếu được tọa độ mét lên màn hình. */
export const Wide: React.FC<{ n: number; cam: Cam; dim?: number; over?: (q: Q) => React.ReactNode; note?: string }> = ({ n: raw, cam, dim = 0, over, note }) => { const n = Math.round(raw), c = safe(cam), q: Q = (p) => toScreen(c, proj(n, p)); return <><Footage n={n} cam={c} dim={dim} /><Screen>{over?.(q)}</Screen>{foot(note)}</>; };
/** Khung hình bất kỳ; q đổi tọa độ ảnh sang màn hình. */
export const Slow: React.FC<{ n: number; cam: Cam; dim?: number; keep?: P2[][]; over?: (q: (p: P2) => P2, z: number) => React.ReactNode; note?: string; blend?: boolean }> = ({ n, cam, dim = 0, keep, over, note, blend }) => { const c = safe(cam); return <><Footage n={n} cam={c} dim={dim} keep={keep} blend={blend} /><Screen>{over?.((p) => toScreen(c, p), c.z)}</Screen>{foot(note)}</>; };
/** Messi có viền neon: khung 464-486, 621-627, 630-639. s: số khung kể từ lúc viền bật. */
export const Hero: React.FC<{ n: number; cam: Cam; s: number; f: number; dim?: number; scan?: number; back?: React.ReactNode; under?: React.ReactNode; g?: React.ReactNode; over?: (q: (p: P2) => P2, z: number) => React.ReactNode; note?: string; color?: string; part?: P2[]; draw?: number }> = ({ n: raw, cam, s, f, dim = 0.85, scan, back, under, g, over, note, draw }) => { const n = Math.round(raw), c = safe(cam); return <><Shot n={n} cam={c} dim={dim * prog(s, 0, 8)} ball={n <= 474 || n > 636} back={back} under={under}>{g}<Neon n={n} s={s} f={f} z={c.z} scan={scan} draw={draw} /></Shot><Screen>{over?.((p) => toScreen(c, p), c.z)}</Screen>{foot(note)}</>; };
export { Lock, bodyPath, safe };
export const Trail: React.FC<{ pts: P2[]; color?: string; w?: number; ball?: number; dash?: boolean }> = ({ pts, color = BALL, w = 7, ball = 0, dash }) => { if (pts.length < 2) return null; const e = pts[pts.length - 1]; return <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={line(pts)} stroke={color} strokeWidth={w * 3} opacity={0.22} /><path d={line(pts)} stroke={color} strokeWidth={w} strokeDasharray={dash ? '4 20' : undefined} />{ball > 0 && <circle cx={e[0]} cy={e[1]} r={ball} stroke={color} strokeWidth={6} />}</g>; };
/** Vòng dưới chân kiểu radar. */
export const Ring: React.FC<{ p: P2; r?: number; s: number; color?: string; name?: string; f?: number; dy?: number }> = ({ p, r = 60, s, color = NEO, name, f = 0, dy = 0 }) => s <= 0 ? null : <g opacity={prog(s, 0, 7)}><ellipse cx={p[0]} cy={p[1]} rx={r * (1 + 1.4 * (1 - prog(s, 0, 10)))} ry={r * 0.36} fill={color} fillOpacity={0.14} stroke={color} strokeWidth={7} /><ellipse cx={p[0]} cy={p[1]} rx={r * 1.35} ry={r * 0.49} fill="none" stroke={color} strokeWidth={4} strokeDasharray="14 12" strokeDashoffset={-f * 1.4} opacity={0.8} />{name && <T x={p[0]} y={p[1] + r * 0.4 + 50 + dy} size={42} weight={900} anchor="middle" color={color} halo>{name}</T>}</g>;
export const Dist: React.FC<{ a: P2; b: P2; k: number; text: string; color?: string; dy?: number; dx?: number; size?: number; dash?: boolean }> = ({ a, b, k, text, color = WARN, dy = 70, dx = 0, size = 60, dash }) => k <= 0 ? null : <g><line x1={a[0]} y1={a[1]} x2={a[0] + (b[0] - a[0]) * k} y2={a[1] + (b[1] - a[1]) * k} stroke={color} strokeWidth={9} strokeLinecap="round" strokeDasharray={dash ? '4 20' : undefined} /><circle cx={a[0]} cy={a[1]} r={11} fill={color} />{k >= 1 && <circle cx={b[0]} cy={b[1]} r={11} fill={color} />}<T x={(a[0] + b[0]) / 2 + dx} y={(a[1] + b[1]) / 2 + dy} size={size} weight={900} anchor="middle" color={color} halo opacity={k}>{text}</T></g>;
export const Clock: React.FC<{ x: number; y: number; t: number; s: number; label?: string; color?: string; size?: number; d?: number }> = ({ x, y, t, s, label, color = BALL, size = 120, d = 1 }) => { const h = Math.max(size * 1.75, (label ?? '').length * size * 0.085); return s <= 0 ? null : <g opacity={prog(s, 0, 8)}><path d={`M${x - h + 22} ${y - size}H${x + h}V${y + size * (label ? 0.78 : 0.32) - 22}L${x + h - 22} ${y + size * (label ? 0.78 : 0.32)}H${x - h}V${y - size + 22}Z`} fill="#03141B" opacity={0.92} stroke={color} strokeWidth={4} /><T x={x} y={y} size={size} weight={900} anchor="middle" color={color}>{`${vn(t, d)} s`}</T>{label && <T x={x} y={y + size * 0.54} size={size * 0.28} weight={600} anchor="middle" color={C.chalkDim}>{label}</T>}</g>; };
export const Big: React.FC<{ x?: number; y: number; s: number; children: React.ReactNode; color?: string; size?: number; anchor?: 'start' | 'middle' | 'end' }> = ({ x = 960, y, s, children, color = BALL, size = 110, anchor = 'middle' }) => s <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${popAt(s)})`}><T x={0} y={0} size={size} weight={900} anchor={anchor} color={color} halo>{children}</T></g>;

/** Phát khung a tới b rồi dừng; r = số khung nguồn mỗi khung video. */
export const roll = (s: number, a: number, b: number, r = 0.5) => Math.round(a < b ? Math.min(b, a + Math.max(0, s) * r) : Math.max(b, a - Math.max(0, s) * r));
/** Tâm quả bóng trên các góc quay chậm (track-ball.py). */
const TB = track as unknown as Record<string, P2>;
export const tb = (n: number): P2 => TB[String(Math.round(n))] ?? TB[String(Object.keys(TB).map(Number).reduce((a, b) => (Math.abs(b - n) < Math.abs(a - n) ? b : a)))];
/** Vòng khoanh quanh quả bóng, có nhịp thở. */
export const Halo: React.FC<{ p: P2; r: number; s: number; color?: string }> = ({ p, r, s, color = BALL }) => s <= 0 ? null : <g opacity={prog(s, 0, 6)} fill="none" stroke={color}><circle cx={p[0]} cy={p[1]} r={r * (1 + 1.2 * (1 - prog(s, 0, 9)))} strokeWidth={8} /><circle cx={p[0]} cy={p[1]} r={r * 1.22 + 4 * Math.sin(s / 5)} strokeWidth={4} strokeDasharray="16 13" strokeDashoffset={-s * 1.3} opacity={0.8} /></g>;
/** Mũi tên vận tốc từ a tới b, mọc theo k. */
export const Vec: React.FC<{ a: P2; b: P2; k: number; color?: string; w?: number; text?: string; dx?: number; dy?: number; size?: number; o?: number; anchor?: 'start' | 'middle' | 'end' }> = ({ a, b, k, color = BALL, w = 20, text, dx = 0, dy = -30, size = 50, o = 1, anchor = 'middle' }) => k <= 0.03 ? null : <g opacity={o}><Arrow x1={a[0]} y1={a[1]} x2={mix(a[0], b[0], k)} y2={mix(a[1], b[1], k)} width={w} color={color} />{text && <T x={(a[0] + b[0]) / 2 + dx} y={(a[1] + b[1]) / 2 + dy} size={size} weight={900} anchor={anchor} color={color} halo opacity={frac(k, 0.5, 1)}>{text}</T>}</g>;

/* ---------- Mô phỏng ---------- */
export const Sim: React.FC<{ children: React.ReactNode; note?: string }> = ({ children, note = EST }) => <><Studio>{children}</Studio><Foot>{note}</Foot></>;
export const Meter: React.FC<{ x: number; y: number; w: number; k: number; color: string; name: string; val: string; h?: number }> = ({ x, y, w, k, color, name, val, h = 78 }) => k <= 0 ? null : <g><T x={x} y={y - 22} size={42} weight={800} opacity={frac(k, 0, 0.12)}>{name}</T><rect x={x} y={y} width={w * k} height={h} rx={10} fill={color} /><T x={x + w * k + 28} y={y + h * 0.72} size={62} weight={900} color={color} opacity={frac(k, 0.6, 1)}>{val}</T></g>;
/** Sân nhìn từ trên, cùng chiều với góc rộng: khung thành bên trái, phía xa máy quay ở trên. */
export type V = { S: number; GX: number; CY: number };
export const NEAR: V = { S: 42, GX: 230, CY: 640 }, GOAL: V = { S: 92, GX: 260, CY: 380 }, RUNV: V = { S: 30, GX: 130, CY: 620 }, CHASE: V = { S: 62, GX: 130, CY: 860 };
export const M = (v: V, p: number[]): P2 => [v.GX + p[1] * v.S, v.CY + p[0] * v.S];
export const Pitch: React.FC<{ v?: V; children?: React.ReactNode; note?: string }> = ({ v = NEAR, children, note }) => { const box = (x: number, y: number) => `M${M(v, [-x, 0]).join(' ')}L${M(v, [-x, y]).join(' ')}L${M(v, [x, y]).join(' ')}L${M(v, [x, 0]).join(' ')}`, r = 9.15, a = Math.acos(5.5 / r), arc = range(-a, a, 24).map((t) => M(v, [r * Math.sin(t), 11 + r * Math.cos(t)]));
  return <Sim note={note}><rect width={1920} height={1080} fill="#1E5A34" opacity={0.72} />{range(0, 9, 10).map((i) => <rect key={i} x={v.GX + 2 * i * 5.5 * v.S} y={0} width={5.5 * v.S} height={1080} fill="#fff" opacity={0.03} />)}
    <g fill="none" stroke={C.chalk} strokeWidth={4} opacity={0.8}><path d={`M${v.GX} 0V1080${box(20.16, 16.5)}${box(9.16, 5.5)}${line(arc)}`} /></g><circle cx={M(v, [0, 11])[0]} cy={v.CY} r={6} fill={C.chalk} /><rect x={v.GX - v.S * 1.8} y={v.CY - 3.66 * v.S} width={v.S * 1.8} height={7.32 * v.S} fill="#fff" fillOpacity={0.1} stroke="#fff" strokeWidth={7} />{children}</Sim>; };
export const Man: React.FC<{ v?: V; p: number[]; name?: string; color?: string; dx?: number; dy?: number; o?: number; size?: number; f?: number }> = ({ v = NEAR, p, name, color = NEO, dx = 30, dy = 12, o = 1, size = 38, f }) => { const q = M(v, p), r = 20; return <g opacity={o}>{f !== undefined && <circle cx={q[0]} cy={q[1]} r={r + 14 + 5 * Math.sin(f / 5)} fill={color} opacity={0.25} />}<circle cx={q[0]} cy={q[1]} r={r} fill={color} stroke={C.ink} strokeWidth={4} />{name && <T x={q[0] + dx} y={q[1] + dy} size={size} weight={800} color={color} anchor={dx < 0 ? 'end' : dx === 0 ? 'middle' : 'start'} halo>{name}</T>}</g>; };
export const topBall = (v: V, a: number, b: number): P2[] => range(a, Math.max(a + 0.01, b), 50).map((t) => M(v, ballT(t)));

/** Mặt cắt đứng theo đường bóng, hai chiều cùng tỉ lệ; khung thành ở bên phải. */
export const GY = 880, PX = 46, X0 = 150, RUN = 35;
export const sv = (x: number, z: number): P2 => [X0 + x * PX, GY - z * PX];
/** Đường bóng nhìn ngang từ 0 tới t giây; up: nhân thêm vào tốc độ đứng (dùng cho các phép thử). */
export const side = (t: number): P2[] => range(TM.kick, Math.max(TM.kick + 0.01, t), 60).map((q) => { const p = ballT(q); return sv(Math.hypot(p[0] - PASS[0], p[1] - PASS[1]), p[2]); });
export const Ground: React.FC<{ y?: number }> = ({ y = GY }) => <g><rect x={0} y={y} width={1920} height={1080 - y} fill="#1E5A34" opacity={0.7} /><line x1={0} x2={1920} y1={y} y2={y} stroke={C.chalkDim} strokeWidth={5} /></g>;
export const Stick: React.FC<{ x: number; y?: number; h: number; color: string; name?: string; arms?: 'down' | 'up' | 'out' | 'front'; o?: number; blind?: boolean; step?: number; dir?: number }> = ({ x, y = GY, h, color, name, arms = 'down', o = 1, blind, step = 0, dir = 1 }) => { const l = 0.13 + 0.09 * Math.sin(step), A = { up: `M${x - h * 0.12} ${y - h * 1.34}L${x} ${y - h * 0.78}L${x + h * 0.12} ${y - h * 1.34}`, down: `M${x - h * 0.16} ${y - h * 0.5}L${x} ${y - h * 0.76}L${x + h * 0.16} ${y - h * 0.5}`, out: `M${x - h * 0.36} ${y - h * 0.72}L${x} ${y - h * 0.76}L${x + h * 0.36} ${y - h * 0.72}`, front: `M${x} ${y - h * 0.76}L${x + dir * h * 0.36} ${y - h * 0.72}` }[arms]; return <g opacity={o}><g stroke={color} strokeWidth={h * 0.07} strokeLinecap="round" strokeLinejoin="round" fill="none"><circle cx={x} cy={y - h * 0.91} r={h * 0.075} fill={color} /><path d={`M${x} ${y - h * 0.8}V${y - h * 0.45}L${x - h * l} ${y}M${x} ${y - h * 0.45}L${x + h * l} ${y}`} /><path d={A} /></g>{blind && <path d={`M${x - h * 0.115} ${y - h * 0.925}H${x + h * 0.115}`} stroke={C.ink} strokeWidth={h * 0.06} />}{name && <T x={x} y={y + 56} size={38} weight={800} anchor="middle" color={color}>{name}</T>}</g>; };
/** Khung thành nhìn ngang: vạch vôi, xà ở 2,44 m. */
export const GoalSide: React.FC<{ x?: number; px?: number }> = ({ x = sv(RUN, 0)[0], px = PX }) => <g><path d={`M${x} ${GY}V${GY - 2.44 * px}H${x + 0.8 * px}L${x + 1.7 * px} ${GY}`} fill="#fff" fillOpacity={0.06} stroke="#fff" strokeWidth={8} strokeLinejoin="round" /></g>;
/** Khung thành nhìn thẳng, từ phía người sút: px mỗi mét, tâm cx, vạch vôi ở y. Bên trái màn hình là cột xa của Messi (X dương). */
export const GoalFront: React.FC<{ cx?: number; y?: number; px?: number; o?: number }> = ({ cx = 960, y = 850, px = 180, o = 1 }) => { const w = 3.66 * px, h = 2.44 * px; return <g opacity={o}><g stroke="#fff" strokeWidth={2} opacity={0.18}>{range(-w, w, 25).map((d) => <line key={d} x1={cx + d} x2={cx + d} y1={y - h} y2={y} />)}{range(0, h, 9).map((d) => <line key={d} x1={cx - w} x2={cx + w} y1={y - d} y2={y - d} />)}</g><path d={`M${cx - w} ${y}V${y - h}H${cx + w}V${y}`} fill="none" stroke="#fff" strokeWidth={0.12 * px} strokeLinejoin="miter" /></g>; };
export { Arrow, Ball, T };
