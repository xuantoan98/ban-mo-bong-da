import React from 'react';
import { Img } from 'remotion';
import { H, W } from '../../cu-sut-phat-roberto-carlos-1997/remotion/theme';
import { line, type P2 } from './kit';
import { HOT, clip } from './tech';
const GOLD = '#FFC83D';
/** Hiệu ứng hook đã chọn (mẫu 1, 24/12/2026): dải lụa xoáy, bóng rời má ngoài rồi uốn vòng qua đầu Quaresma về phía người xem. */
export const KNOT: P2[] = [[1248, 550], [1372, 470], [1405, 360], [1310, 274], [1090, 252], [800, 266], [430, 330]];
/** Điểm trên đường cong Catmull-Rom, u từ 0 tới 1. */
export const on = (u: number): P2 => {
  const m = KNOT.length - 1, x = Math.min(m - 1e-6, Math.max(0, u * m)), i = Math.floor(x), t = x - i, g = (k: number) => KNOT[Math.max(0, Math.min(m, k))];
  const c = (j: 0 | 1) => { const [a, b, e, h] = [g(i - 1)[j], g(i)[j], g(i + 1)[j], g(i + 2)[j]]; return 0.5 * (2 * b + (e - a) * t + (2 * a - 5 * b + 4 * e - h) * t * t + (3 * b - a - 3 * e + h) * t ** 3); };
  return [c(0), c(1)];
};
const wide = (u: number) => 9 + 46 * u ** 1.5;
export const Ribbon: React.FC<{ a: number; b: number; f: number }> = ({ a, b, f }) => {
  if (b <= a) return null;
  const N = 90, us = Array.from({ length: N + 1 }, (_, i) => a + ((b - a) * i) / N);
  const off = (u: number, k: number): P2 => { const p = on(u), q = on(Math.min(1, u + 0.004)), r = on(Math.max(0, u - 0.004)), dx = q[0] - r[0], dy = q[1] - r[1], l = Math.hypot(dx, dy) || 1; return [p[0] - (dy / l) * k, p[1] + (dx / l) * k]; };
  const edge = [...us.map((u) => off(u, wide(u))), ...us.slice().reverse().map((u) => off(u, -wide(u)))];
  return <g strokeLinecap="round" fill="none">
    <path d={`${line(edge)}Z`} fill={GOLD} opacity={0.2} />
    {[0, 1, 2, 3].map((j) => <g key={j}>{us.slice(1).map((u, i) => { const ph = u * 34 - f * 0.42 + (j * Math.PI) / 2, z = Math.cos(ph), v = us[i], p2 = v * 34 - f * 0.42 + (j * Math.PI) / 2; return <path key={i} d={line([off(v, wide(v) * Math.sin(p2)), off(u, wide(u) * Math.sin(ph))])} stroke={z > 0 ? (j % 2 ? '#FFF1C2' : GOLD) : HOT} strokeWidth={(z > 0 ? 3 : 1.6) + 5 * u} opacity={z > 0 ? 0.95 : 0.45} />; })}</g>)}
  </g>;
};
/** Quả bóng thật, cắt từ khung 541, phóng và xoay theo dải lụa. */
export const RealBall: React.FC<{ p: P2; r: number; a: number }> = ({ p, r, a }) => { const k = r / 45; return <div style={{ position: 'absolute', left: p[0] - r, top: p[1] - r, width: 2 * r, height: 2 * r, borderRadius: '50%', overflow: 'hidden', transform: `rotate(${a}deg)`, boxShadow: `0 0 ${r * 0.9}px ${GOLD}` }}><Img src={clip(541)} style={{ position: 'absolute', width: W, height: H, transformOrigin: '0 0', transform: `translate(${r - 1272 * k}px, ${r - 485 * k}px) scale(${k})` }} /></div>; };
