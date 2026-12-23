import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Arrow, Ball, T } from '../../cu-sut-phat-roberto-carlos-1997/remotion/field';
import { popAt } from '../../cu-sut-phat-roberto-carlos-1997/remotion/ui';
import { prog } from '../../cu-sut-phat-roberto-carlos-1997/remotion/theme';
import { C, Foot, Footage, Screen, Sfx, Studio, Voice, fit, line, mid, toScreen, type Cam, type P2 } from './kit';
import type { Cue } from './timeline';
import { HIT, HITN, IN, KICK, ball3, proj, who, type Name, type P3 } from './geo';

/* ---------- Mỗi câu một cảnh ---------- */
/** f: khung hình trong phần; s: kể từ đầu câu; u: tiến độ 0..1 cả câu và khoảng nghỉ; at(k): khung hình kể từ khi đọc tới tỉ lệ k của câu. */
export type Ctx = { f: number; s: number; u: number; c: Cue; at: (k: number) => number };
export type Scene = (p: Ctx) => React.ReactNode;
const EARLY = 5;
export const Play: React.FC<{ cues: Cue[]; list: Scene[]; dur: number }> = ({ cues, list, dur }) => {
  if (list.length !== cues.length) throw new Error(`${cues[0].id}: ${list.length} cảnh, ${cues.length} câu`);
  const f = useCurrentFrame(), i = Math.max(0, cues.reduce((a, c, j) => (f >= c.from - EARLY ? j : a), 0)), c = cues[i], end = i + 1 < cues.length ? cues[i + 1].from - EARLY : dur;
  return <>{list[i]({ f, c, s: f - c.from + EARLY, u: Math.max(0, Math.min(1, (f - c.from + EARLY) / (end - c.from + EARLY))), at: (k) => f - mid(c, k) })}</>;
};
/** Tiếng động: [câu thứ mấy (từ 0), tỉ lệ trong câu, tên, âm lượng]. */
export type Fx = [number, number, string, number];
export const Track: React.FC<{ cues: Cue[]; fx: Fx[] }> = ({ cues, fx }) => <><Voice cues={cues} />{fx.map(([i, k, name, v], j) => <Sfx key={j} at={k < 0 ? cues[i].from - EARLY : mid(cues[i], k)} name={name} volume={v} />)}</>;

export const VP = C.force, BALL = C.left, GK = C.right, ESP = C.chalk;
export const EST = 'Đo từ hình truyền hình theo vạch sân, có thể lệch vài chục phân';
export const MODEL = 'Mô hình đường bay của chúng tôi: có trọng lực và sức cản không khí, chỉ gần đúng';
export const frac = (x: number, a: number, b: number) => Math.max(0, Math.min(1, (x - a) / (b - a)));
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
export const vn = (x: number, d = 1) => x.toFixed(d).replace('.', ',');
export const range = (a: number, b: number, n = 30) => Array.from({ length: n }, (_, i) => a + ((b - a) * i) / (n - 1));

/* ---------- Hình thật ---------- */
export const live = (n: number, z: number, p: number[], dx = 0, dy = 0): Cam => { const q = proj(n, [p[0], p[1], p[2] ?? 0.9]); return fit({ x: q[0] + dx / z, y: q[1] + dy / z, z }); };
type Q = (p: number[]) => P2;
/** Khung hình toàn cảnh 140-316: cảnh nào cũng chiếu được tọa độ mét lên màn hình. */
export const Wide: React.FC<{ n: number; cam: Cam; dim?: number; over?: (q: Q) => React.ReactNode; note?: string }> = ({ n, cam, dim = 0, over, note }) => <><Footage n={n} cam={cam} dim={dim} /><Screen>{over?.((p) => toScreen(cam, proj(n, [p[0], p[1], p[2] ?? 0])))}</Screen><Foot>{note ? `Tư liệu trận đấu: FIFA TV. ${note}` : undefined}</Foot></>;
export const Slow: React.FC<{ n: number; cam: Cam; dim?: number; keep?: P2[][]; g?: React.ReactNode; over?: (q: (p: P2) => P2) => React.ReactNode; note?: string }> = ({ n, cam, dim = 0, keep, g, over, note }) => { const c = fit(cam); return <><Footage n={n} cam={c} dim={dim} keep={keep}>{g}</Footage><Screen>{over?.((p) => toScreen(c, p))}</Screen><Foot>{note ? `Tư liệu trận đấu: FIFA TV. ${note}` : undefined}</Foot></>; };
export const Trail: React.FC<{ q: Q; a: number; b: number; color?: string; w?: number; ball?: number }> = ({ q, a, b, color = BALL, w = 7, ball = 0 }) => { if (b <= a) return null; const p = range(a, b, 50).map((n) => q(ball3(n))), e = p[p.length - 1]; return <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={line(p)} stroke={color} strokeWidth={w * 3} opacity={0.2} /><path d={line(p)} stroke={color} strokeWidth={w} />{ball > 0 && <circle cx={e[0]} cy={e[1]} r={ball} stroke={color} strokeWidth={6} />}</g>; };
export const Ring: React.FC<{ p: P2; r?: number; s: number; color?: string; name?: string; f?: number; dy?: number }> = ({ p, r = 60, s, color = VP, name, f = 0, dy = 0 }) => s <= 0 ? null : <g opacity={prog(s, 0, 7)}><ellipse cx={p[0]} cy={p[1]} rx={r * (1 + 0.9 * (1 - prog(s, 0, 9)))} ry={r * 0.34} fill="none" stroke={color} strokeWidth={8} /><ellipse cx={p[0]} cy={p[1]} rx={r * (1.2 + 0.08 * Math.sin(f / 6))} ry={r * 0.42} fill="none" stroke={color} strokeWidth={3} opacity={0.5} />{name && <T x={p[0]} y={p[1] + r * 0.34 + 50 + dy} size={42} weight={900} anchor="middle" color={color} halo>{name}</T>}</g>;
export const Dist: React.FC<{ a: P2; b: P2; k: number; text: string; color?: string; dy?: number; dx?: number; size?: number; dash?: boolean }> = ({ a, b, k, text, color = VP, dy = 70, dx = 0, size = 60, dash }) => k <= 0 ? null : <g><line x1={a[0]} y1={a[1]} x2={a[0] + (b[0] - a[0]) * k} y2={a[1] + (b[1] - a[1]) * k} stroke={color} strokeWidth={9} strokeLinecap="round" strokeDasharray={dash ? '4 20' : undefined} /><circle cx={a[0]} cy={a[1]} r={11} fill={color} />{k >= 1 && <circle cx={b[0]} cy={b[1]} r={11} fill={color} />}<T x={(a[0] + b[0]) / 2 + dx} y={(a[1] + b[1]) / 2 + dy} size={size} weight={900} anchor="middle" color={color} halo opacity={k}>{text}</T></g>;
export const Clock: React.FC<{ x: number; y: number; t: number; s: number; label?: string; color?: string; size?: number; d?: number }> = ({ x, y, t, s, label, color = BALL, size = 120, d = 1 }) => { const h = Math.max(size * 1.75, (label ?? '').length * size * 0.085); return s <= 0 ? null : <g opacity={prog(s, 0, 8)}><rect x={x - h} y={y - size} width={2 * h} height={size * (label ? 1.78 : 1.32)} rx={16} fill={C.night} opacity={0.86} /><T x={x} y={y} size={size} weight={900} anchor="middle" color={color}>{`${vn(t, d)} s`}</T>{label && <T x={x} y={y + size * 0.54} size={size * 0.28} weight={600} anchor="middle" color={C.chalkDim}>{label}</T>}</g>; };
export const Big: React.FC<{ x?: number; y: number; s: number; children: React.ReactNode; color?: string; size?: number; anchor?: 'start' | 'middle' | 'end' }> = ({ x = 960, y, s, children, color = BALL, size = 110, anchor = 'middle' }) => s <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${popAt(s)})`}><T x={0} y={0} size={size} weight={900} anchor={anchor} color={color} halo>{children}</T></g>;

/* ---------- Mô phỏng ---------- */
export const Sim: React.FC<{ children: React.ReactNode; note?: string }> = ({ children, note = EST }) => <><Studio>{children}</Studio><Foot>{note}</Foot></>;
export const Bar: React.FC<{ x: number; y: number; w: number; k: number; color: string; name: string; val: string; h?: number }> = ({ x, y, w, k, color, name, val, h = 78 }) => k <= 0 ? null : <g><T x={x} y={y - 22} size={42} weight={800} opacity={frac(k, 0, 0.12)}>{name}</T><rect x={x} y={y} width={w * k} height={h} rx={10} fill={color} /><T x={x + w * k + 28} y={y + h * 0.72} size={62} weight={900} color={color} opacity={frac(k, 0.6, 1)}>{val}</T></g>;
/** Sân nhìn từ trên, cùng chiều với hình truyền hình: khung thành bên trái, phía Blind ở dưới. */
export type V = { S: number; GX: number; CY: number };
export const FAR: V = { S: 21, GX: 150, CY: 330 }, NEAR: V = { S: 44, GX: 190, CY: 540 };
export const M = (v: V, p: number[]): P2 => [v.GX + p[1] * v.S, v.CY + p[0] * v.S];
export const Pitch: React.FC<{ v: V; children?: React.ReactNode; note?: string }> = ({ v, children, note }) => { const box = (x: number, y: number) => `M${M(v, [-x, 0]).join(' ')}L${M(v, [-x, y]).join(' ')}L${M(v, [x, y]).join(' ')}L${M(v, [x, 0]).join(' ')}`, r = 9.15, a = Math.acos(5.5 / r), arc = range(-a, a, 20).map((t) => M(v, [r * Math.sin(t), 11 + r * Math.cos(t)]));
  return <Sim note={note}><rect x={v.GX - 100} y={0} width={Math.min(1920, 100 + 53 * v.S)} height={1080} fill="#1E5A34" opacity={0.75} />
    <g fill="none" stroke={C.chalk} strokeWidth={4} opacity={0.8}><path d={`M${v.GX} 0V${Math.min(1080, M(v, [34, 0])[1])}${box(20.16, 16.5)}${box(9.16, 5.5)}${line(arc)}`} />{v === FAR && <path d={`M${M(v, [34, 0]).join(' ')}L${M(v, [34, 52.5]).join(' ')}V0`} />}</g><circle cx={M(v, [0, 11])[0]} cy={v.CY} r={6} fill={C.chalk} /><rect x={v.GX - v.S * 1.6} y={v.CY - 3.66 * v.S} width={v.S * 1.6} height={7.32 * v.S} fill="#fff" fillOpacity={0.08} stroke="#fff" strokeWidth={7} />{children}</Sim>; };
export const Man: React.FC<{ v: V; p: number[]; name?: string; color?: string; dx?: number; dy?: number; o?: number; size?: number }> = ({ v, p, name, color = VP, dx = 28, dy = 12, o = 1, size = 34 }) => { const q = M(v, p), r = v === FAR ? 13 : 19; return <g opacity={o}><circle cx={q[0]} cy={q[1]} r={r} fill={color} stroke={C.ink} strokeWidth={4} />{name && <T x={q[0] + dx} y={q[1] + dy} size={size} weight={800} color={color} anchor={dx < 0 ? 'end' : dx === 0 ? 'middle' : 'start'} halo>{name}</T>}</g>; };
export const flat = (v: V, a: number, b: number) => line(range(a, Math.max(a + 0.01, b)).map((n) => M(v, ball3(n))));
export const run = (v: V, w: Name, a: number, b: number) => line(range(a, Math.max(a + 0.01, b)).map((n) => M(v, who(w, n))));
export const Path: React.FC<{ d: string; color: string; dash?: boolean; w?: number; o?: number }> = ({ d, color, dash, w = 9, o = 1 }) => <g fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round" opacity={o}><path d={d} strokeWidth={w * 2.4} opacity={0.18} /><path d={d} strokeWidth={w} strokeDasharray={dash ? '4 20' : undefined} /></g>;

/** Mặt cắt đứng theo đường bóng, hai chiều cùng tỉ lệ; khung thành ở bên trái. */
export const GY = 850;
const far = (a: number[], b: number[]) => Math.hypot(a[0] - b[0], a[1] - b[1]);
export type Prof = { x0: number; px: number; from: P3 };
export const UP: Prof = { x0: 1760, px: 34, from: ball3(KICK) }, OUT: Prof = { x0: 1690, px: 105, from: HIT }, END: Prof = { x0: 700, px: 150, from: HIT };
export const side = (p: Prof, b: number[], dir = 1): P2 => [p.x0 - dir * far(p.from, b) * p.px, GY - b[2] * p.px];
export const Ground: React.FC<{ y?: number }> = ({ y = GY }) => <g><rect x={0} y={y} width={1920} height={1080 - y} fill="#1E5A34" opacity={0.7} /><line x1={0} x2={1920} y1={y} y2={y} stroke={C.chalkDim} strokeWidth={5} /></g>;
export const Stick: React.FC<{ x: number; y?: number; h: number; color: string; name?: string; arms?: 'down' | 'up'; o?: number }> = ({ x, y = GY, h, color, name, arms = 'down', o = 1 }) => <g opacity={o}><g stroke={color} strokeWidth={h * 0.07} strokeLinecap="round" strokeLinejoin="round" fill="none"><circle cx={x} cy={y - h * 0.91} r={h * 0.075} fill={color} /><path d={`M${x} ${y - h * 0.8}V${y - h * 0.45}L${x - h * 0.13} ${y}M${x} ${y - h * 0.45}L${x + h * 0.13} ${y}`} /><path d={arms === 'up' ? `M${x - h * 0.12} ${y - h * 1.38}L${x} ${y - h * 0.78}L${x + h * 0.12} ${y - h * 1.38}` : `M${x - h * 0.16} ${y - h * 0.5}L${x} ${y - h * 0.76}L${x + h * 0.16} ${y - h * 0.5}`} /></g>{name && <T x={x} y={y + 56} size={38} weight={800} anchor="middle" color={color}>{name}</T>}</g>;
/** Khung thành nhìn ngang: vạch vôi, xà ở 2,44 m. */
export const GoalSide: React.FC<{ x: number; px: number }> = ({ x, px }) => <g><path d={`M${x} ${GY}V${GY - 2.44 * px}H${x - 0.8 * px}L${x - 1.7 * px} ${GY}`} fill="#fff" fillOpacity={0.06} stroke="#fff" strokeWidth={8} strokeLinejoin="round" /><T x={x + 16} y={GY - 2.44 * px - 18} size={30} weight={700} color={C.chalkDim} halo>xà 2,44 m</T></g>;
export const LINE_X = side(OUT, ball3(IN))[0];
export const GK_D = 10; // Casillas cách chỗ chạm bóng dọc đường bay (m)
/** Cú đánh đầu bay với tốc độ đo được, đổi góc phát; trả về các điểm [quãng ngang, độ cao] tới vạch hoặc tới cỏ. */
export const loft = (deg: number, g = 9.81, end = 14.95): P2[] => { const a = (deg * Math.PI) / 180; let x = 0, z = HIT[2], u = 18.3 * Math.cos(a), w = 18.3 * Math.sin(a); const K = 0.0522, out: P2[] = [[x, z]]; for (let i = 0; i < 400 && x < end && z > 0.11; i++) { const h = 0.005, q = Math.hypot(u, w), k = g > 0 ? 1 : 0; u += k * K * q * (-0.23 * u + 0.1 * w) * h; w += (k * K * q * (-0.23 * w - 0.1 * u) - g) * h; x += u * h; z += w * h; out.push([x, z]); } return out; };
export const lofted = (p: Prof, q: P2[], dir = 1) => line(q.map(([x, z]) => [p.x0 - dir * x * p.px, GY - z * p.px]));
export { Arrow, Ball, HITN, T, prog };
