import React from 'react';
import { Arrow, Ball, T } from '../../cu-sut-phat-roberto-carlos-1997/remotion/field';
import { popAt } from '../../cu-sut-phat-roberto-carlos-1997/remotion/ui';
import { prog } from '../../cu-sut-phat-roberto-carlos-1997/remotion/theme';
import { C, Studio, fit, line, type Cam, type P2 } from './kit';
import { HIT, ball3, proj, who, type Name, type P3 } from './geo';

/* Thành phần dùng chung cho các lớp đo đạc. */
export const EST = 'Đo từ hình truyền hình theo kích thước vạch sân, có thể lệch vài chục phân';
export const lin = (x: number) => x;
/** Tiến độ theo một tỉ lệ 0..1 (prog chỉ dùng cho số khung hình). */
export const frac = (x: number, a: number, b: number) => Math.max(0, Math.min(1, (x - a) / (b - a)));
export const vn = (x: number, d = 1) => x.toFixed(d).replace('.', ',');
export const Src: React.FC<{ children: React.ReactNode }> = ({ children }) => <T x={56} y={1046} size={24} weight={600} color={C.chalkDim} halo>{children}</T>;
export const range = (a: number, b: number, n = 25) => Array.from({ length: n }, (_, i) => a + ((b - a) * i) / (n - 1));
/** Vạch đo có nhãn giữa hai điểm màn hình. */
export const Dist: React.FC<{ a: P2; b: P2; k: number; text: string; color?: string; dy?: number; size?: number }> = ({ a, b, k, text, color = C.force, dy = 70, size = 60 }) => k <= 0 ? null : <g><line x1={a[0]} y1={a[1]} x2={a[0] + (b[0] - a[0]) * k} y2={a[1] + (b[1] - a[1]) * k} stroke={color} strokeWidth={9} strokeLinecap="round" /><circle cx={a[0]} cy={a[1]} r={11} fill={color} />{k >= 1 && <circle cx={b[0]} cy={b[1]} r={11} fill={color} />}<T x={(a[0] + b[0]) / 2} y={(a[1] + b[1]) / 2 + dy} size={size} weight={900} anchor="middle" color={color} halo opacity={k}>{text}</T></g>;
/** Vòng dưới chân, đặt theo tọa độ màn hình. */
export const Ring: React.FC<{ p: P2; r: number; s: number; color?: string; name?: string; f?: number }> = ({ p, r, s, color = C.right, name, f = 0 }) => s <= 0 ? null : <g opacity={prog(s, 0, 7)}><ellipse cx={p[0]} cy={p[1]} rx={r * (1 + 0.9 * (1 - prog(s, 0, 9)))} ry={r * 0.34} fill="none" stroke={color} strokeWidth={8} /><ellipse cx={p[0]} cy={p[1]} rx={r * (1.2 + 0.08 * Math.sin(f / 6))} ry={r * 0.42} fill="none" stroke={color} strokeWidth={3} opacity={0.5} />{name && <T x={p[0]} y={p[1] + r * 0.34 + 50} size={42} weight={900} anchor="middle" color={color} halo>{name}</T>}</g>;
/** Chuỗi phép tính; dòng cuối là kết quả. */
export const Cards: React.FC<{ f: number; x: number; y: number; w?: number; rows: [string, string, number][]; ops?: string[] }> = ({ f, x, y, w = 760, rows, ops = [':', '='] }) => <>{rows.map(([a, b, at0], i) => { const s = f - at0, last = i === rows.length - 1; return s > 0 ? <g key={a} opacity={prog(s, 0, 8)} transform={`translate(${40 * (1 - popAt(s))} 0)`}><rect x={x} y={y + i * 190} width={w} height={155} rx={14} fill={C.night} opacity={0.88} /><rect x={x} y={y + i * 190} width={12} height={155} fill={last ? C.left : C.right} /><T x={x + 44} y={y + 54 + i * 190} size={36} weight={700} color={C.chalkDim}>{a}</T><T x={x + 44} y={y + 130 + i * 190} size={72} weight={900} color={last ? C.left : C.chalk}>{b}</T>{i > 0 && <T x={x + w - 40} y={y + 106 + i * 190} size={68} weight={900} anchor="end" color={C.chalkDim}>{ops[i - 1]}</T>}</g> : null; })}</>;
/** Thanh so sánh ngang; mọi thanh trong một hình dùng cùng tỉ lệ. */
export const Bar: React.FC<{ x: number; y: number; w: number; k: number; color: string; name: string; val: string; h?: number }> = ({ x, y, w, k, color, name, val, h = 78 }) => k <= 0 ? null : <g><T x={x} y={y - 22} size={42} weight={800} opacity={frac(k, 0, 0.12)}>{name}</T><rect x={x} y={y} width={w * k} height={h} rx={10} fill={color} /><T x={x + w * k + 28} y={y + h * 0.72} size={62} weight={900} color={color} opacity={frac(k, 0.6, 1)}>{val}</T></g>;
/** Đồng hồ góc màn hình. */
export const Clock: React.FC<{ x: number; y: number; t: number; s: number; label?: string; color?: string; size?: number; d?: number }> = ({ x, y, t, s, label, color = C.left, size = 120, d = 1 }) => { const h = Math.max(size * 1.75, (label ?? '').length * size * 0.085); return s <= 0 ? null : <g opacity={prog(s, 0, 8)}><rect x={x - h} y={y - size} width={2 * h} height={size * (label ? 1.78 : 1.32)} rx={16} fill={C.night} opacity={0.86} /><T x={x} y={y} size={size} weight={900} anchor="middle" color={color}>{`${vn(t, d)} s`}</T>{label && <T x={x} y={y + size * 0.54} size={size * 0.28} weight={600} anchor="middle" color={C.chalkDim}>{label}</T>}</g>; };

/* ---------- Sân nhìn từ trên, cùng chiều với hình truyền hình: khung thành bên trái, cột xa ở trên ---------- */
export const S = 40, GX = 170, CY = 790;
export const M = (p: number[]): P2 => [GX + p[1] * S, CY + p[0] * S];
export const Pitch: React.FC<{ children?: React.ReactNode; note?: string }> = ({ children, note }) => { const box = (x: number, y: number) => `M${M([-x, 0]).join(' ')}L${M([-x, y]).join(' ')}L${M([x, y]).join(' ')}L${M([x, 0]).join(' ')}`; return <Studio><rect x={GX - 90} y={0} width={870} height={1080} fill="#1E5A34" opacity={0.75} />
  <g fill="none" stroke={C.chalk} strokeWidth={5} opacity={0.85}><path d={`M${GX} 0V1080${box(20.16, 16.5)}`} /><path d={box(9.16, 5.5)} /></g><circle cx={M([0, 11])[0]} cy={CY} r={8} fill={C.chalk} /><rect x={GX - 62} y={CY - 3.66 * S} width={62} height={7.32 * S} fill="#fff" fillOpacity={0.08} stroke="#fff" strokeWidth={9} />
  {children}<Src>{note ?? EST}</Src></Studio>; };
export const Man: React.FC<{ p: number[]; name: string; color: string; dx?: number; dy?: number; o?: number }> = ({ p, name, color, dx = 30, dy = 12, o = 1 }) => { const q = M(p); return <g opacity={o}><circle cx={q[0]} cy={q[1]} r={19} fill={color} stroke={C.ink} strokeWidth={4} /><T x={q[0] + dx} y={q[1] + dy} size={34} weight={800} color={color} anchor={dx < 0 ? 'end' : dx === 0 ? 'middle' : 'start'} halo>{name}</T></g>; };
export const flat = (a: number, b: number) => line(range(a, Math.max(a + 0.01, b)).map((n) => M(ball3(n))));
export const track = (w: Name, a: number, b: number) => line(range(a, Math.max(a + 0.01, b)).map((n) => M(who(w, n))));

/* ---------- Mặt cắt đứng theo đường bóng, hai chiều cùng tỉ lệ; khung thành luôn ở bên trái ---------- */
export const GY = 830;
const far = (a: P3, b: P3) => Math.hypot(a[0] - b[0], a[1] - b[1]);
export type Prof = { x0: number; px: number; from: P3 };
/** Quả tạt: bóng rời chân Carvajal ở bên phải. */
export const UP: Prof = { x0: 1700, px: 80, from: ball3(0) };
/** Cú sút: chân Ronaldo ở bên phải, vạch vôi ở bên trái. */
export const OUT: Prof = { x0: 1640, px: 110, from: HIT };
export const side = (p: Prof, n: number): P2 => { const b = ball3(n); return [p.x0 - far(p.from, b) * p.px, GY - b[2] * p.px]; };
export const Stick: React.FC<{ x: number; h: number; color: string; name: string }> = ({ x, h, color, name }) => <g><g stroke={color} strokeWidth={h * 0.07} strokeLinecap="round" strokeLinejoin="round" fill="none"><circle cx={x} cy={GY - h * 0.91} r={h * 0.075} /><path d={`M${x} ${GY - h * 0.8}V${GY - h * 0.45}L${x - h * 0.13} ${GY}M${x} ${GY - h * 0.45}L${x + h * 0.13} ${GY}M${x - h * 0.16} ${GY - h * 0.5}L${x} ${GY - h * 0.76}L${x + h * 0.16} ${GY - h * 0.5}`} /></g><T x={x} y={GY + 56} size={38} weight={800} anchor="middle" color={color}>{name}</T></g>;
export const Ground: React.FC = () => <line x1={90} x2={1830} y1={GY} y2={GY} stroke={C.chalkDim} strokeWidth={5} />;
/** Bóng xoáy trong gió. dir 1 = xoáy ngược (được nâng), -1 = xoáy tới (bị đè); bóng bay sang trái. */
export const Spin: React.FC<{ x: number; y: number; r: number; f: number; dir: 1 | -1; k: number; label?: string; color?: string }> = ({ x, y, r, f, dir, k, label, color = C.force }) => <g>
  {[-1.5, -1.15, 1.15, 1.5].map((o, i) => { const c = Math.sign(o) * dir * -1; return <path key={i} d={`M${x - r * 3} ${y + o * r}C${x - r} ${y + o * r * 1.05} ${x + r * 0.3} ${y + o * r * 1.05} ${x + r * 1.1} ${y + o * r * 0.95}S${x + r * 2.4} ${y + o * r + dir * r * 0.7} ${x + r * 3} ${y + o * r + dir * r * 0.95}`} fill="none" stroke={C.right} strokeWidth={c > 0 ? 7 : 5} strokeDasharray="70 40" strokeDashoffset={-f * 9} opacity={0.65} />; })}
  <g transform={`rotate(${dir * f * 9} ${x} ${y})`}><Ball x={x} y={y} r={r} turn={0.4} /></g>
  <g transform={`rotate(${dir * f * 3} ${x} ${y})`}>{[0, 180].map((a) => <path key={a} transform={`rotate(${a} ${x} ${y})${dir < 0 ? ` translate(${2 * x} 0) scale(-1 1)` : ''}`} d={`M${x - r * 1.2} ${y}A${r * 1.2} ${r * 1.2} 0 0 1 ${x + r * 0.5} ${y - r * 1.09}m-26 -30l30 28l-42 14`} fill="none" stroke={C.left} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />)}</g>
  <Arrow x1={x} y1={y - dir * r * 1.7} x2={x} y2={y - dir * r * 3} k={k} color={color} width={22} />
  {label && <T x={x + r * 0.55} y={y - dir * r * 2.4 + 16} size={50} weight={900} color={color} opacity={k} halo>{label}</T>}
</g>;
/** Máy quay bám một điểm trên sân ở khung n. */
export const live = (n: number, z: number, p: P3 | P2, dx = 0, dy = 0): Cam => { const q = proj(n, [p[0], p[1], p.length > 2 ? (p as P3)[2] : 0.9]); return fit({ x: q[0] + dx, y: q[1] + dy, z }); };
export const FULL: Cam = { x: 960, y: 540, z: 1 };
export const Bee: React.FC<{ x: number; y: number; r: number; f: number }> = ({ x, y, r, f }) => <g transform={`translate(${x} ${y + 12 * Math.sin(f / 7)}) scale(${r / 50}) rotate(${-8 + 4 * Math.sin(f / 9)})`}>{[-14, 14].map((dx, i) => <ellipse key={i} cx={dx} cy={-44} rx={20} ry={40} transform={`rotate(${(i ? 1 : -1) * (24 + 16 * Math.sin(f * 1.7))} ${dx} -20)`} fill="#DDF3FF" opacity={0.8} />)}<ellipse rx={56} ry={34} fill={C.left} stroke={C.ink} strokeWidth={5} /><path d="M-20 -31Q-10 0 -20 31M8 -33Q18 0 8 33M32 -27Q40 0 32 27" stroke={C.ink} strokeWidth={12} fill="none" /><circle cx={-38} cy={-6} r={6} fill={C.ink} /><path d="M-46 -24Q-60 -48 -72 -46M-36 -30Q-42 -54 -54 -60M56 0L78 0" stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" /></g>;
