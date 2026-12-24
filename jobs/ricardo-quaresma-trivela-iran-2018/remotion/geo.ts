import geo from './geo.json';
import type { P2 } from './kit';
/** Tọa độ sân, đơn vị mét, đo bằng research/geo.py. X dọc vạch cầu môn (dương về phía máy quay chính), Y từ cầu môn ra sân, Z lên trời. n = số khung trong clip/, góc rộng 60-189. */
export type P3 = [number, number, number];
type Tr = Record<string, number[]>;
export type Name = 'quaresma' | 'u3' | 'u17' | 'u19' | 'u9' | 'u6' | 'gk';
const G = geo as unknown as { C: P3; cam: Tr; ball: Tr; path: P3[]; straight: P3[]; dt: number; who: Record<Name, Tr> };
const look = (t: Tr, n: number): number[] => { const k = Object.keys(t).map(Number).sort((a, b) => a - b); if (k.length < 2) return t[String(k[0])]; const m = Math.max(k[0], Math.min(k[k.length - 1], n)), i = Math.max(1, k.findIndex((q) => q >= m)), a = t[String(k[i - 1])], b = t[String(k[i])], u = (m - k[i - 1]) / (k[i] - k[i - 1]); return a.map((v, j) => v + (b[j] - v) * u); };
export const who = (w: Name, n: number) => look(G.who[w], n) as P2;
const along = (p: P3[], t: number): P3 => { const x = Math.max(0, Math.min(p.length - 1.001, t / G.dt)), i = Math.floor(x), u = x - i; return [0, 1, 2].map((j) => p[i][j] + (p[i + 1][j] - p[i][j]) * u) as P3; };
/** Bóng sau t giây kể từ lúc rời chân: đường đã khớp, và đường nếu không có xoáy ngang. */
export const FLY = 1.16;
export const ballT = (t: number) => along(G.path, t);
export const bareT = (t: number) => along(G.straight, t);
/** Đường thẳng theo hướng bóng lúc rời chân: k = 0 ở chân, 1 ở đường biên ngang. */
export const START = G.path[0], AIM: P2 = [6.86, 0], CROSS: P3 = [2.53, 0, 2.0];
export const heading = (k: number): P2 => [START[0] + (AIM[0] - START[0]) * k, START[1] * (1 - k)];
/** Thời gian thật (giây) của khung n so với lúc chạm bóng. */
export const tOf = (n: number) => (n - Math.floor((n + 5) / 6)) / 25 - 3.41 + 0.03;
/** Chiếu một điểm trên sân vào khung hình góc rộng n. */
export const proj = (n: number, p: number[]): P2 => {
  const [a, t, r, z] = look(G.cam, n), f = [Math.cos(t) * Math.cos(a), Math.cos(t) * Math.sin(a), Math.sin(t)], h = Math.hypot(f[0], f[1]), R = [f[1] / h, -f[0] / h, 0], U = [R[1] * f[2] - R[2] * f[1], R[2] * f[0] - R[0] * f[2], R[0] * f[1] - R[1] * f[0]], c = Math.cos(r), s = Math.sin(r), D = [p[0], p[1], p[2] ?? 0].map((v, i) => v - G.C[i]), dot = (q: number[]) => q[0] * D[0] + q[1] * D[1] + q[2] * D[2], d = dot(f), x = c * dot(R) + s * dot(U), y = -s * dot(R) + c * dot(U);
  return [960 + (z * 1000 * x) / d, 540 - (z * 1000 * y) / d];
};
