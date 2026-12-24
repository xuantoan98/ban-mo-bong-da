import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Arrow, Ball, T } from '../../cu-sut-phat-roberto-carlos-1997/remotion/field';
import { popAt } from '../../cu-sut-phat-roberto-carlos-1997/remotion/ui';
import { prog as prog0 } from '../../cu-sut-phat-roberto-carlos-1997/remotion/theme';
import { C, Foot, Footage, Screen, Sfx, Studio, Voice, line, mid, toScreen, type Cam, type P2 } from './kit';
import { HOT, Lock, NEO, Neon, Shot, bodyPath, safe } from './tech';
import type { Cue } from './timeline';
import { ball3, ballPx, proj, who, type Name } from './geo';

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

/** Vai của màu: James xanh neon, bóng vàng, áo xanh Uruguay trắng ngà, Muslera cam nhạt, lực và cảnh báo đỏ cam. */
export { NEO, HOT };
export const BALL = C.left, URU = C.chalk, GK = '#FF9E5E', WARN = C.force;
export const EST = 'Đo từ hình truyền hình theo vạch sân, có thể lệch vài chục phân';
export const MODEL = 'Mô hình đường bay của chúng tôi: có trọng lực và sức cản không khí, chỉ gần đúng';
export const frac = (x: number, a: number, b: number) => Math.max(0, Math.min(1, (x - a) / (b - a)));
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
export const vn = (x: number, d = 1) => x.toFixed(d).replace('.', ',');
export const range = (a: number, b: number, n = 30) => Array.from({ length: n }, (_, i) => a + ((b - a) * i) / (n - 1));
export const lin = (x: number) => x;

/* ---------- Hình thật ---------- */
const foot = (note?: string) => (note ? <Foot>{note}</Foot> : null);
export const live = (n: number, z: number, p: number[], dx = 0, dy = 0): Cam => { const q = proj(n, [p[0], p[1], p[2] ?? 0.9]); return safe({ x: q[0] + dx / z, y: q[1] + dy / z, z }); };
export type Q = (p: number[]) => P2;
/** Góc rộng khung 0-200: chiếu được tọa độ mét lên màn hình. b(n): bóng đo trên ảnh, đã đưa ra màn hình. */
export const Wide: React.FC<{ n: number; cam: Cam; dim?: number; over?: (q: Q, b: (m: number) => P2) => React.ReactNode; note?: string }> = ({ n, cam, dim = 0, over, note }) => { const c = safe(cam), q: Q = (p) => toScreen(c, proj(n, p)); return <><Footage n={n} cam={c} dim={dim} /><Screen>{over?.(q, (m) => { const at = ballPx(m), a = proj(m, [0, 20, 0]), b = proj(n, [0, 20, 0]); return toScreen(c, [at[0] - a[0] + b[0], at[1] - a[1] + b[1]]); })}</Screen>{foot(note)}</>; };
/** Khung hình bất kỳ; q đổi tọa độ ảnh sang màn hình. */
export const Slow: React.FC<{ n: number; cam: Cam; dim?: number; keep?: P2[][]; over?: (q: (p: P2) => P2, z: number) => React.ReactNode; note?: string; blend?: boolean }> = ({ n, cam, dim = 0, keep, over, note, blend }) => { const c = safe(cam); return <><Footage n={n} cam={c} dim={dim} keep={keep} blend={blend} /><Screen>{over?.((p) => toScreen(c, p), c.z)}</Screen>{foot(note)}</>; };
/** James có viền neon: khung 1198-1231 và ba khung đứng 716, 746, 1482. s: số khung kể từ lúc viền bật. */
export const Hero: React.FC<{ n: number; cam: Cam; s: number; f: number; dim?: number; scan?: number; back?: React.ReactNode; g?: React.ReactNode; over?: (q: (p: P2) => P2, z: number) => React.ReactNode; note?: string; color?: string; part?: P2[]; draw?: number }> = ({ n: raw, cam, s, f, dim = 0.85, scan, back, g, over, note, draw }) => { const n = Math.round(raw), c = safe(cam); return <><Shot n={n} cam={c} dim={dim * prog(s, 0, 8)} ball back={back}>{g}<Neon n={n} s={s} f={f} z={c.z} scan={scan} draw={draw} /></Shot><Screen>{over?.((p) => toScreen(c, p), c.z)}</Screen>{foot(note)}</>; };
export { Lock, bodyPath, safe };
export const Trail: React.FC<{ pts: P2[]; color?: string; w?: number; ball?: number; dash?: boolean }> = ({ pts, color = BALL, w = 7, ball = 0, dash }) => { if (pts.length < 2) return null; const e = pts[pts.length - 1]; return <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={line(pts)} stroke={color} strokeWidth={w * 3} opacity={0.22} /><path d={line(pts)} stroke={color} strokeWidth={w} strokeDasharray={dash ? '4 20' : undefined} />{ball > 0 && <circle cx={e[0]} cy={e[1]} r={ball} stroke={color} strokeWidth={6} />}</g>; };
/** Vòng dưới chân kiểu radar. */
export const Ring: React.FC<{ p: P2; r?: number; s: number; color?: string; name?: string; f?: number; dy?: number }> = ({ p, r = 60, s, color = NEO, name, f = 0, dy = 0 }) => s <= 0 ? null : <g opacity={prog(s, 0, 7)}><ellipse cx={p[0]} cy={p[1]} rx={r * (1 + 1.4 * (1 - prog(s, 0, 10)))} ry={r * 0.36} fill={color} fillOpacity={0.14} stroke={color} strokeWidth={7} /><ellipse cx={p[0]} cy={p[1]} rx={r * 1.35} ry={r * 0.49} fill="none" stroke={color} strokeWidth={4} strokeDasharray="14 12" strokeDashoffset={-f * 1.4} opacity={0.8} />{name && <T x={p[0]} y={p[1] + r * 0.4 + 50 + dy} size={42} weight={900} anchor="middle" color={color} halo>{name}</T>}</g>;
export const Dist: React.FC<{ a: P2; b: P2; k: number; text: string; color?: string; dy?: number; dx?: number; size?: number; dash?: boolean }> = ({ a, b, k, text, color = WARN, dy = 70, dx = 0, size = 60, dash }) => k <= 0 ? null : <g><line x1={a[0]} y1={a[1]} x2={a[0] + (b[0] - a[0]) * k} y2={a[1] + (b[1] - a[1]) * k} stroke={color} strokeWidth={9} strokeLinecap="round" strokeDasharray={dash ? '4 20' : undefined} /><circle cx={a[0]} cy={a[1]} r={11} fill={color} />{k >= 1 && <circle cx={b[0]} cy={b[1]} r={11} fill={color} />}<T x={(a[0] + b[0]) / 2 + dx} y={(a[1] + b[1]) / 2 + dy} size={size} weight={900} anchor="middle" color={color} halo opacity={k}>{text}</T></g>;
export const Clock: React.FC<{ x: number; y: number; t: number; s: number; label?: string; color?: string; size?: number; d?: number }> = ({ x, y, t, s, label, color = BALL, size = 120, d = 1 }) => { const h = Math.max(size * 1.75, (label ?? '').length * size * 0.085); return s <= 0 ? null : <g opacity={prog(s, 0, 8)}><path d={`M${x - h + 22} ${y - size}H${x + h}V${y + size * (label ? 0.78 : 0.32) - 22}L${x + h - 22} ${y + size * (label ? 0.78 : 0.32)}H${x - h}V${y - size + 22}Z`} fill="#03141B" opacity={0.92} stroke={color} strokeWidth={4} /><T x={x} y={y} size={size} weight={900} anchor="middle" color={color}>{`${vn(t, d)} s`}</T>{label && <T x={x} y={y + size * 0.54} size={size * 0.28} weight={600} anchor="middle" color={C.chalkDim}>{label}</T>}</g>; };
export const Big: React.FC<{ x?: number; y: number; s: number; children: React.ReactNode; color?: string; size?: number; anchor?: 'start' | 'middle' | 'end' }> = ({ x = 960, y, s, children, color = BALL, size = 110, anchor = 'middle' }) => s <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${popAt(s)})`}><T x={0} y={0} size={size} weight={900} anchor={anchor} color={color} halo>{children}</T></g>;

/* ---------- Mô phỏng ---------- */
export const Sim: React.FC<{ children: React.ReactNode; note?: string }> = ({ children, note = EST }) => <><Studio>{children}</Studio><Foot>{note}</Foot></>;
export const Meter: React.FC<{ x: number; y: number; w: number; k: number; color: string; name: string; val: string; h?: number }> = ({ x, y, w, k, color, name, val, h = 78 }) => k <= 0 ? null : <g><T x={x} y={y - 22} size={42} weight={800} opacity={frac(k, 0, 0.12)}>{name}</T><rect x={x} y={y} width={w * k} height={h} rx={10} fill={color} /><T x={x + w * k + 28} y={y + h * 0.72} size={62} weight={900} color={color} opacity={frac(k, 0.6, 1)}>{val}</T></g>;
/** Sân nhìn từ trên, cùng chiều với góc rộng: khung thành bên phải, phía xa máy quay ở trên. */
export type V = { S: number; GX: number; CY: number };
export const NEAR: V = { S: 46, GX: 1750, CY: 560 }, TIGHT: V = { S: 100, GX: 3180, CY: 420 };
export const M = (v: V, p: number[]): P2 => [v.GX - p[1] * v.S, v.CY - p[0] * v.S];
export const Pitch: React.FC<{ v?: V; children?: React.ReactNode; note?: string }> = ({ v = NEAR, children, note }) => { const box = (x: number, y: number) => `M${M(v, [-x, 0]).join(' ')}L${M(v, [-x, y]).join(' ')}L${M(v, [x, y]).join(' ')}L${M(v, [x, 0]).join(' ')}`, r = 9.15, a = Math.acos(5.5 / r), arc = range(-a, a, 24).map((t) => M(v, [r * Math.sin(t), 11 + r * Math.cos(t)]));
  return <Sim note={note}><rect width={1920} height={1080} fill="#1E5A34" opacity={0.72} />{range(0, 9, 10).map((i) => <rect key={i} x={v.GX - (2 * i + 1) * 5.5 * v.S} y={0} width={5.5 * v.S} height={1080} fill="#fff" opacity={0.03} />)}
    <g fill="none" stroke={C.chalk} strokeWidth={4} opacity={0.8}><path d={`M${v.GX} 0V1080${box(20.16, 16.5)}${box(9.16, 5.5)}${line(arc)}`} /></g><circle cx={M(v, [0, 11])[0]} cy={v.CY} r={6} fill={C.chalk} /><rect x={v.GX} y={v.CY - 3.66 * v.S} width={v.S * 1.8} height={7.32 * v.S} fill="#fff" fillOpacity={0.1} stroke="#fff" strokeWidth={7} />{children}</Sim>; };
export const Man: React.FC<{ v?: V; p: number[]; name?: string; color?: string; dx?: number; dy?: number; o?: number; size?: number; f?: number }> = ({ v = NEAR, p, name, color = NEO, dx = 30, dy = 12, o = 1, size = 38, f }) => { const q = M(v, p), r = 20; return <g opacity={o}>{f !== undefined && <circle cx={q[0]} cy={q[1]} r={r + 14 + 5 * Math.sin(f / 5)} fill={color} opacity={0.25} />}<circle cx={q[0]} cy={q[1]} r={r} fill={color} stroke={C.ink} strokeWidth={4} />{name && <T x={q[0] + dx} y={q[1] + dy} size={size} weight={800} color={color} anchor={dx < 0 ? 'end' : dx === 0 ? 'middle' : 'start'} halo>{name}</T>}</g>; };
export const flat = (v: V, a: number, b: number): P2[] => range(a, Math.max(a + 0.01, b)).map((n) => M(v, ball3(n)));
export const run = (v: V, w: Name, a: number, b: number): P2[] => range(a, Math.max(a + 0.01, b)).map((n) => M(v, who(w, n)));

/** Mặt cắt đứng theo đường bóng, hai chiều cùng tỉ lệ; khung thành ở bên phải. */
export const GY = 880, PX = 68, X0 = 150, RUN = 22.75;
export const sv = (x: number, z: number): P2 => [X0 + x * PX, GY - z * PX];
/** Bóng rời chân với tốc độ đo được, đổi góc; hiệu chỉnh để góc 18,3 độ chạm mép dưới xà (cao 2,36 m). Trả về [quãng ngang, độ cao]. */
export const BASE = 18.3;
const sim = (deg: number, lift: number, g: number): P2[] => { const a = (deg * Math.PI) / 180, K = 0.0522, out: P2[] = [[0, 0.5]]; let x = 0, z = 0.5, u = 27.2 * Math.cos(a), w = 27.2 * Math.sin(a); while (x < 30 && z > 0.11 && out.length < 500) { const h = 0.005, q = Math.hypot(u, w); if (g > 0) { u += K * q * (-0.22 * u - lift * w) * h; w += (K * q * (-0.22 * w + lift * u) - g) * h; } x += u * h; z += w * h; out.push([x, z]); } return out; };
export const zAt = (p: P2[], x: number) => { const i = p.findIndex((q) => q[0] >= x); if (i < 1) return p[p.length - 1][1]; const [a, b] = [p[i - 1], p[i]]; return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]); };
const LIFT = (() => { let a = -0.4, b = 0.4; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (zAt(sim(BASE, m, 9.81), RUN) > 2.36) b = m; else a = m; } return a; })();
export const loft = (deg = BASE, g = 9.81) => sim(deg, LIFT, g);
export const upto = (p: P2[], k: number, end = RUN): P2[] => p.filter((q) => q[0] <= end * k).map((q) => sv(q[0], q[1]));
export const Ground: React.FC<{ y?: number }> = ({ y = GY }) => <g><rect x={0} y={y} width={1920} height={1080 - y} fill="#1E5A34" opacity={0.7} /><line x1={0} x2={1920} y1={y} y2={y} stroke={C.chalkDim} strokeWidth={5} /></g>;
export const Stick: React.FC<{ x: number; y?: number; h: number; color: string; name?: string; arms?: 'down' | 'up' | 'out' | 'front'; o?: number; blind?: boolean; step?: number; dir?: number }> = ({ x, y = GY, h, color, name, arms = 'down', o = 1, blind, step = 0, dir = 1 }) => { const l = 0.13 + 0.09 * Math.sin(step), A = { up: `M${x - h * 0.12} ${y - h * 1.34}L${x} ${y - h * 0.78}L${x + h * 0.12} ${y - h * 1.34}`, down: `M${x - h * 0.16} ${y - h * 0.5}L${x} ${y - h * 0.76}L${x + h * 0.16} ${y - h * 0.5}`, out: `M${x - h * 0.36} ${y - h * 0.72}L${x} ${y - h * 0.76}L${x + h * 0.36} ${y - h * 0.72}`, front: `M${x} ${y - h * 0.76}L${x + dir * h * 0.36} ${y - h * 0.72}` }[arms]; return <g opacity={o}><g stroke={color} strokeWidth={h * 0.07} strokeLinecap="round" strokeLinejoin="round" fill="none"><circle cx={x} cy={y - h * 0.91} r={h * 0.075} fill={color} /><path d={`M${x} ${y - h * 0.8}V${y - h * 0.45}L${x - h * l} ${y}M${x} ${y - h * 0.45}L${x + h * l} ${y}`} /><path d={A} /></g>{blind && <path d={`M${x - h * 0.115} ${y - h * 0.925}H${x + h * 0.115}`} stroke={C.ink} strokeWidth={h * 0.06} />}{name && <T x={x} y={y + 56} size={38} weight={800} anchor="middle" color={color}>{name}</T>}</g>; };
/** Khung thành nhìn ngang: vạch vôi, xà ở 2,44 m. */
export const GoalSide: React.FC<{ x?: number; px?: number }> = ({ x = sv(RUN, 0)[0], px = PX }) => <g><path d={`M${x} ${GY}V${GY - 2.44 * px}H${x + 0.8 * px}L${x + 1.7 * px} ${GY}`} fill="#fff" fillOpacity={0.06} stroke="#fff" strokeWidth={8} strokeLinejoin="round" /></g>;
/** Khung thành nhìn thẳng, từ phía James: px mỗi mét, tâm cx, vạch vôi ở y. Bên trái màn hình là phía gần máy quay chính. */
export const GoalFront: React.FC<{ cx?: number; y?: number; px?: number; o?: number }> = ({ cx = 960, y = 850, px = 180, o = 1 }) => { const w = 3.66 * px, h = 2.44 * px; return <g opacity={o}><g stroke="#fff" strokeWidth={2} opacity={0.18}>{range(-w, w, 25).map((d) => <line key={d} x1={cx + d} x2={cx + d} y1={y - h} y2={y} />)}{range(0, h, 9).map((d) => <line key={d} x1={cx - w} x2={cx + w} y1={y - d} y2={y - d} />)}</g><path d={`M${cx - w} ${y}V${y - h}H${cx + w}V${y}`} fill="none" stroke="#fff" strokeWidth={0.12 * px} strokeLinejoin="miter" /></g>; };
/** Dải thời gian: liếc, ngực, chân, xà. */
export const TL: [number, string][] = [[0, 'Liếc'], [0.7, 'Ngực'], [1.4, 'Chân'], [2.4, 'Xà ngang']];
export const Line4: React.FC<{ y: number; k: number; hot?: number; x?: number; w?: number }> = ({ y, k, hot = -1, x = 230, w = 1460 }) => <g><line x1={x} x2={x + w} y1={y} y2={y} stroke={C.chalkDim} strokeWidth={8} opacity={0.4} strokeLinecap="round" /><line x1={x} x2={x + w * k} y1={y} y2={y} stroke={NEO} strokeWidth={14} strokeLinecap="round" />{TL.map(([t, n], i) => { const q = x + (w * t) / 2.4, on = k >= t / 2.4 - 0.002; return <g key={n} opacity={on ? 1 : 0.35}><circle cx={q} cy={y} r={hot === i ? 26 : 18} fill={hot === i ? BALL : on ? NEO : C.chalkDim} stroke={C.ink} strokeWidth={5} /><T x={q} y={y - 48} size={46} weight={900} anchor="middle" color={hot === i ? BALL : C.chalk} halo>{n}</T><T x={q} y={y + 74} size={38} weight={700} anchor="middle" color={C.chalkDim} halo>{`${vn(t)} s`}</T></g>; })}</g>;
export { Arrow, Ball, T };
