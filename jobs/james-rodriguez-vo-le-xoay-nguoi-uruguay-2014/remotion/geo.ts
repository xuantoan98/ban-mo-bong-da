import geo from './geo.json';
import px from '../research/ball2d.json';
import type { P2 } from './kit';
/** Tọa độ sân, đơn vị mét, đo bằng research/geo.py. X dọc vạch cầu môn (dương về phía xa máy quay), Y từ cầu môn ra sân, Z lên trời. n = số khung hình trong clip/, góc rộng 0-200. */
export type P3 = [number, number, number];
type Tr = Record<string, number[]>;
export type Name = 'james' | 'aguilar' | 'u7' | 'u17' | 'u20' | 'u3' | 'u6' | 'muslera';
const G = geo as unknown as { C: P3; shot: number[]; cam: Tr; ball: Tr } & Record<Name, Tr>;
const look = (t: Tr, n: number): number[] => { const k = Object.keys(t).map(Number).sort((a, b) => a - b), m = Math.max(k[0], Math.min(k[k.length - 1], n)), i = Math.max(1, k.findIndex((q) => q >= m)), a = t[String(k[i - 1])], b = t[String(k[i])], u = (m - k[i - 1]) / (k[i] - k[i - 1]); return a.map((v, j) => v + (b[j] - v) * u); };
export const who = (w: Name, n: number) => look(G[w], n) as P2;
/** Đầu Aguilar 63,5; ngực James 99,3; chân James 120,4; xà ngang 151,5. */
export const HEAD = 63.5, CHEST = 99.3, FOOT = 120.4, BAR = 151.5;
export const ball3 = (n: number) => look(G.ball, n) as P3;
/** Bóng đo trên ảnh (px), dùng khi vẽ lên footage góc rộng. */
export const ballPx = (n: number) => look(px as unknown as Tr, n) as P2;
/** Chiếu một điểm trên sân vào khung hình góc rộng n. */
export const proj = (n: number, p: number[]): P2 => {
  const [a, t, r, z] = look(G.cam, n), f = [Math.cos(t) * Math.cos(a), Math.cos(t) * Math.sin(a), Math.sin(t)], h = Math.hypot(f[0], f[1]), R = [f[1] / h, -f[0] / h, 0], U = [R[1] * f[2] - R[2] * f[1], R[2] * f[0] - R[0] * f[2], R[0] * f[1] - R[1] * f[0]], c = Math.cos(r), s = Math.sin(r), D = [p[0], p[1], p[2] ?? 0].map((v, i) => v - G.C[i]), dot = (q: number[]) => q[0] * D[0] + q[1] * D[1] + q[2] * D[2], d = dot(f), x = c * dot(R) + s * dot(U), y = -s * dot(R) + c * dot(U);
  return [960 + (z * 1000 * x) / d, 540 - (z * 1000 * y) / d];
};
