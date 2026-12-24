import React from 'react';
import { line, type P2 } from './kit';
import { prog } from '../../cu-sut-phat-roberto-carlos-1997/remotion/theme';
import { clip, hero } from './tech';

/** Hiệu ứng cuốn quanh Messi ở khung dừng 478. Tọa độ footage 1920x1080. back = lớp khuất sau người, front = lớp vắt qua trước. */
export const HOLDN = 478, GOLD = '#FFC83D';
export const BALL: P2 = [1221, 734];
export const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
type Fx = { s: number; f: number };

/* Mẫu 1: keo dính. Sợi keo dẻo kéo từ bóng ra thân, thắt ở giữa, võng xuống; hai vòng keo quấn quanh người. */
const strand = (a: P2, b: P2, sag: number, w0: number, w1: number, neck: number, k: number) => {
  const N = 26, L: P2[] = [], R: P2[] = [], M: P2[] = [];
  for (let i = 0; i <= N; i++) { const t = (i / N) * k, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t + sag * 4 * t * (1 - t), dx = b[0] - a[0], dy = b[1] - a[1] + sag * 4 * (1 - 2 * t), l = Math.hypot(dx, dy) || 1, w = (w0 + (w1 - w0) * t) * (neck + (1 - neck) * Math.abs(2 * t - 1) ** 2.2) * (k < 1 && i === N ? 0.6 : 1); M.push([x, y]); L.push([x - (dy / l) * w, y + (dx / l) * w]); R.push([x + (dy / l) * w, y - (dx / l) * w]); }
  return { body: `${line([...L, ...R.reverse()])}Z`, mid: line(M), end: M[N] };
};
const GOO: [P2, number, number, number][] = [[[930, 700], 70, 20, 0], [[1000, 880], 60, 24, 3], [[1075, 560], 34, 17, 6], [[1432, 668], 46, 17, 4], [[1310, 930], 24, 20, 8], [[1150, 985], 40, 18, 10]];
/** Quả bóng thật đặt lại lên trên hiệu ứng, để không bị che. */
export const RealBall: React.FC = () => <g><defs><clipPath id="rb"><circle cx={BALL[0]} cy={BALL[1]} r={74} /></clipPath></defs><image href={clip(HOLDN)} width={1920} height={1080} preserveAspectRatio="none" clipPath="url(#rb)" /></g>;
const Defs: React.FC = () => <defs><linearGradient id="goo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE79A" /><stop offset="0.5" stopColor={GOLD} /><stop offset="1" stopColor="#D9820B" /></linearGradient><filter id="gb" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={14} /></filter></defs>;
const loop = (cx: number, cy: number, rx: number, ry: number, tilt: number, u: number, front: boolean, f: number): P2[] => { const N = 44, out: P2[] = []; for (let i = 0; i <= N; i++) { const q = (i / N) * Math.PI * u, a = front ? q : Math.PI + q, x = rx * Math.cos(a), y = ry * Math.sin(a) + 5 * Math.sin(a * 4 + f / 7); out.push([cx + x * Math.cos(tilt) - y * Math.sin(tilt), cy + x * Math.sin(tilt) + y * Math.cos(tilt)]); } return out; };
const LOOPS: [number, number, number, number, number, number][] = [[1118, 812, 225, 54, 0.1, 12]];
const Rope: React.FC<{ p: P2[]; w: number }> = ({ p, w }) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={line(p)} stroke="#7A4300" strokeWidth={w + 8} opacity={0.6} /><path d={line(p)} stroke={GOLD} strokeWidth={w} /><path d={line(p.map((q): P2 => [q[0], q[1] - w * 0.22]))} stroke="#FFF6D2" strokeWidth={w * 0.2} opacity={0.9} /></g>;
export const GooBack: React.FC<Fx> = ({ s, f }) => <g><Defs />{LOOPS.map((l, i) => { const u = prog(s, l[5], l[5] + 12); return u > 0 && <Rope key={i} p={loop(l[0], l[1], l[2], l[3], l[4], u, false, f)} w={17} />; })}</g>;
export const GooFront: React.FC<Fx> = ({ s, f }) => <g><Defs />
  {LOOPS.map((l, i) => { const u = prog(s, l[5] + 11, l[5] + 23); return u > 0 && <Rope key={i} p={loop(l[0], l[1], l[2], l[3], l[4], u, true, f)} w={18} />; })}
  {GOO.map(([p, sag, w, d], i) => { const k = prog(s, 2 + d, 12 + d); if (k <= 0) return null; const t = strand(BALL, p, sag + 12 * Math.sin(s / 3.2 + i) * Math.exp(-Math.max(0, s - 12 - d) / 14) + 3 * Math.sin(f / 9 + i), w * 1.25, w, 0.26, k); return <g key={i}><path d={t.body} fill="#7A4300" opacity={0.5} transform="translate(0 7)" /><path d={t.body} fill="url(#goo)" /><path d={t.mid} fill="none" stroke="#FFF6D2" strokeWidth={4} opacity={0.75} strokeLinecap="round" /><circle cx={t.end[0]} cy={t.end[1]} r={w * 0.9 * k} fill={GOLD} /><circle cx={t.end[0] - w * 0.3} cy={t.end[1] - w * 0.35} r={w * 0.22 * k} fill="#fff" /></g>; })}
  {s > 14 && Array.from({ length: 9 }, (_, i) => { const p = 34 + 20 * rnd(i), u = ((s + 40 * rnd(i + 5)) % p) / p, a = GOO[i % GOO.length][0], x = BALL[0] + (a[0] - BALL[0]) * (0.35 + 0.4 * rnd(i + 9)), y = BALL[1] + (a[1] - BALL[1]) * 0.5 + 30 + 260 * u * u, r = 6 + 7 * rnd(i + 2); return <path key={i} d={`M${x} ${y - r * 2.4}Q${x + r} ${y - r * 0.4} ${x + r} ${y}A${r} ${r} 0 1 1 ${x - r} ${y}Q${x - r} ${y - r * 0.4} ${x} ${y - r * 2.4}Z`} fill={GOLD} opacity={1 - u ** 3} />; })}</g>;
export const Ring: React.FC<Fx & { color?: string }> = ({ s, f, color = GOLD }) => <circle cx={BALL[0]} cy={BALL[1]} r={78 + 3 * Math.sin(f / 3)} fill="none" stroke={color} strokeWidth={9} opacity={prog(s, 0, 6)} />;

/* Mẫu 2: nam châm. Đường sức lưỡng cực r = L sin²θ quanh quả bóng, hạt chạy dọc đường sức rồi chui vào bóng. */
const AX = -0.42, field = (L: number, side: number, u0: number, u1: number): P2[] => Array.from({ length: 49 }, (_, i) => { const th = Math.PI * (u0 + ((u1 - u0) * i) / 48), r = L * Math.sin(th) ** 2, x = side * r * Math.sin(th), y = -r * Math.cos(th); return [BALL[0] + x * Math.cos(AX) - y * Math.sin(AX), BALL[1] + x * Math.sin(AX) + y * Math.cos(AX)]; });
const LS = [190, 300, 430, 590, 790, 1040];
export const MagBack: React.FC<Fx> = ({ s, f }) => <g fill="none" strokeLinecap="round">{LS.flatMap((L, i) => [-1, 1].map((g) => { const k = prog(s, 1 + 3 * i, 16 + 3 * i); if (k <= 0) return null; const c = g < 0 ? '#3DA5FF' : '#FF4B2E', p = line(field(L, g, 0.02, 0.02 + 0.96 * k)); return <g key={`${i}${g}`}><path d={p} stroke={c} strokeWidth={26} opacity={0.2} /><path d={p} stroke={c} strokeWidth={7} opacity={0.95} /><path d={p} stroke="#fff" strokeWidth={5} pathLength={100} strokeDasharray="3 17" strokeDashoffset={-f * 1.3 * g} /></g>; }))}</g>;
export const MagFront: React.FC<Fx> = ({ s, f }) => <g fill="none" strokeLinecap="round">
  {[245, 365].flatMap((L, i) => [-1, 1].map((g) => { const k = prog(s, 12 + 4 * i, 26 + 4 * i); if (k <= 0) return null; const c = g < 0 ? '#3DA5FF' : '#FF4B2E', p = line(field(L, g, 0.02, 0.02 + 0.96 * k)); return <g key={`${i}${g}`}><path d={p} stroke="#020B10" strokeWidth={15} opacity={0.45} /><path d={p} stroke={c} strokeWidth={8} /><path d={p} stroke="#fff" strokeWidth={5} pathLength={100} strokeDasharray="4 16" strokeDashoffset={-f * 1.5 * g} /></g>; }))}
  {[0, 1, 2].map((i) => { const u = ((s + i * 14) % 42) / 42; return s > 6 && <circle key={i} cx={BALL[0]} cy={BALL[1]} r={85 + 210 * (1 - u)} stroke="#fff" strokeWidth={2 + 7 * u} opacity={0.75 * u * prog(s, 6, 14)} />; })}
  {Array.from({ length: 46 }, (_, i) => { const u = ((s * (0.7 + 0.6 * rnd(i)) + 60 * rnd(i + 40)) % 60) / 60, g = rnd(i + 3) > 0.5 ? 1 : -1, L = 260 + 640 * rnd(i + 11), a = field(L, g, 0, 1), q = a[Math.min(48, Math.floor(24 + 24 * u ** 1.6))]; return s > 8 && <path key={i} d={`M${q[0] - 9} ${q[1]}L${q[0] + 9} ${q[1]}`} transform={`rotate(${360 * rnd(i) + u * 200} ${q[0]} ${q[1]})`} stroke={i % 3 ? '#E9F3F5' : GOLD} strokeWidth={5} opacity={Math.min(1, 4 * (1 - u)) * prog(s, 8, 16)} />; })}</g>;

/* Mẫu 3: đóng băng. Vết nứt băng lan từ bóng ra cả khung hình, tinh thể mọc dọc đường bao thật của người. */
const crack = (i: number, n: number): P2[] => { const a0 = (i / n) * 2 * Math.PI + 0.16 * (rnd(i) - 0.5), p: P2[] = [[BALL[0] + 74 * Math.cos(a0), BALL[1] + 74 * Math.sin(a0)]]; let a = a0; for (let j = 0; j < 9; j++) { a = a0 + 0.55 * (rnd(i * 13 + j) - 0.5); const r = 70 + 90 * rnd(i * 7 + j + 3), q = p[p.length - 1]; p.push([q[0] + r * Math.cos(a), q[1] + r * Math.sin(a)]); } return p; };
const CR = Array.from({ length: 15 }, (_, i) => crack(i, 15));
export const IceBack: React.FC<Fx> = ({ s }) => { const R = 1500 * prog(s, 0, 24); return <g><defs><clipPath id="icr"><circle cx={BALL[0]} cy={BALL[1]} r={Math.max(1, R)} /></clipPath></defs><g clipPath="url(#icr)">
  <rect width={1920} height={1080} fill="#0B6FA8" opacity={0.3} />
  {CR.flatMap((p, i) => { const q = CR[(i + 1) % CR.length]; return p.slice(1).map((_, j) => <path key={`${i}-${j}`} d={`${line([p[j], p[j + 1], q[j + 1], q[j]])}Z`} fill={rnd(i * 31 + j) > 0.5 ? '#CFF4FF' : '#0A4B78'} opacity={0.06 + 0.3 * rnd(i * 17 + j)} stroke="#E8FBFF" strokeWidth={2} strokeOpacity={0.7} />); })}
  {CR.map((p, i) => <path key={i} d={line(p)} fill="none" stroke="#fff" strokeWidth={5} strokeLinejoin="bevel" opacity={0.9} />)}</g>
  {s < 26 && <circle cx={BALL[0]} cy={BALL[1]} r={Math.max(1, R)} fill="none" stroke="#fff" strokeWidth={16} opacity={1 - s / 26} />}</g>; };
/** Tinh thể mọc ra ngoài đường bao, nên không che mặt và thân. */
export const IceEdge: React.FC<Fx> = ({ s }) => { const r = hero(HOLDN).rim, N = r.length, out: React.ReactNode[] = []; for (let i = 0; i < N; i += 7) { const p = r[i], a = r[(i + N - 5) % N], b = r[(i + 5) % N], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, d = Math.hypot(p[0] - BALL[0], p[1] - BALL[1]); if (p[1] > 1070) continue; const k = prog(s, 6 + d / 28, 16 + d / 28), h = (26 + 74 * rnd(i) ** 2) * k, t = 0.5 * (rnd(i + 2) - 0.5), nx = dy / l, ny = -dx / l, ex = p[0] + h * (nx + t * ny), ey = p[1] + h * (ny - t * nx), w = 9 + 7 * rnd(i + 4); if (k > 0) out.push(<g key={i}><path d={`M${p[0] - (dx / l) * w} ${p[1] - (dy / l) * w}L${ex} ${ey}L${p[0]} ${p[1]}Z`} fill="#EFFCFF" opacity={0.95} /><path d={`M${p[0] + (dx / l) * w} ${p[1] + (dy / l) * w}L${ex} ${ey}L${p[0]} ${p[1]}Z`} fill="#6CCBF0" opacity={0.95} /></g>); } return <g>{out}</g>; };
export const IceFront: React.FC<Fx> = ({ s, f }) => <g>
  {Array.from({ length: 12 }, (_, i) => { const k = prog(s, 1 + i * 0.4, 9 + i * 0.4), a = (i / 12) * 2 * Math.PI + 0.2, h = (104 + 62 * rnd(i + 8)) * k; if (k <= 0) return null; const c = Math.cos(a), n = Math.sin(a), q: P2 = [BALL[0] + 76 * c, BALL[1] + 76 * n]; return <g key={i}><path d={`M${q[0] - n * 14} ${q[1] + c * 14}L${BALL[0] + (70 + h) * c} ${BALL[1] + (70 + h) * n}L${q[0]} ${q[1]}Z`} fill="#fff" /><path d={`M${q[0] + n * 14} ${q[1] - c * 14}L${BALL[0] + (70 + h) * c} ${BALL[1] + (70 + h) * n}L${q[0]} ${q[1]}Z`} fill="#7FD6F6" /></g>; })}
  {Array.from({ length: 60 }, (_, i) => { const x = (1920 * rnd(i) + f * (0.6 + rnd(i + 5)) + 1920) % 1920, y = (1080 * rnd(i + 20) + f * (1 + 2 * rnd(i + 7))) % 1080; return <circle key={i} cx={x} cy={y} r={2 + 5 * rnd(i + 1)} fill="#fff" opacity={0.65 * prog(s, 8, 22)} />; })}</g>;
