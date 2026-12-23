import geo from './geo.json';
import type { P2 } from './kit';
/** Tọa độ sân, đơn vị mét, đo bằng research/geo.py. X dọc vạch cầu môn (âm về phía Carvajal, cột xa), Y từ cầu môn ra sân, Z lên trời. */
export type P3 = [number, number, number];
type Tr = Record<string, number[]>;
export type Name = 'ronaldo' | 'desciglio' | 'barzagli' | 'asamoah' | 'vazquez' | 'buffon';
const G = geo as unknown as { C: P3; hit: P3; cam: Tr; ball: Tr; ball2d: P2[] } & Record<Name, Tr>;
const look = (t: Tr, n: number): number[] => { const k = Object.keys(t).map(Number).sort((a, b) => a - b), m = Math.max(k[0], Math.min(k[k.length - 1], n)), i = Math.max(1, k.findIndex((q) => q >= m)), a = k[i - 1], b = k[i], u = (m - a) / (b - a); return t[a].map((v, j) => v + (t[b][j] - v) * u); };
export const who = (w: Name, n: number) => look(G[w], n) as P2;
/** Bóng: khung 0 rời chân Carvajal, 37,6 chạm chân Ronaldo, 53,5 qua vạch. */
export const ball3 = (n: number) => look(G.ball, n) as P3;
export const HIT = G.hit, IN = 53.5, HITN = 37.6;
/** Quả bóng trên khung hình (px), dò trực tiếp. */
export const ball2 = (n: number): P2 => { const m = Math.max(0, Math.min(G.ball2d.length - 1, n)), i = Math.floor(m), a = G.ball2d[i], b = G.ball2d[Math.min(i + 1, G.ball2d.length - 1)]; return [a[0] + (b[0] - a[0]) * (m - i), a[1] + (b[1] - a[1]) * (m - i)]; };
/** Chiếu một điểm trên sân vào khung hình trực tiếp n (0-58). */
export const proj = (n: number, p: P3): P2 => {
  const [a, t, r, z] = look(G.cam, n), f = [Math.cos(t) * Math.cos(a), Math.cos(t) * Math.sin(a), Math.sin(t)], h = Math.hypot(f[0], f[1]), R = [f[1] / h, -f[0] / h, 0], U = [R[1] * f[2] - R[2] * f[1], R[2] * f[0] - R[0] * f[2], R[0] * f[1] - R[1] * f[0]], c = Math.cos(r), s = Math.sin(r), D = p.map((v, i) => v - G.C[i]), dot = (q: number[]) => q[0] * D[0] + q[1] * D[1] + q[2] * D[2], d = dot(f), x = c * dot(R) + s * dot(U), y = -s * dot(R) + c * dot(U);
  return [960 + (z * 1000 * x) / d, 540 - (z * 1000 * y) / d];
};
