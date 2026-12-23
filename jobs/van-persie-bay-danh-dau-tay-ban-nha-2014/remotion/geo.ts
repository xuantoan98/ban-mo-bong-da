import geo from './geo.json';
import type { P2 } from './kit';
/** Tọa độ sân, đơn vị mét, đo bằng research/geo.py. X dọc vạch cầu môn (dương về phía Blind và máy quay), Y từ cầu môn ra sân, Z lên trời. n = số khung hình trong clip/. */
export type P3 = [number, number, number];
type Tr = Record<string, number[]>;
export type Name = 'persie' | 'ramos' | 'pique' | 'robben' | 'alba' | 'azpi' | 'blind' | 'casillas';
const G = geo as unknown as { C: P3; hit: P3; cam: Tr; ball: Tr; free: Tr } & Record<Name, Tr>;
const look = (t: Tr, n: number): number[] => { const k = Object.keys(t).map(Number).sort((a, b) => a - b); if (k.length === 1) return t[k[0]]; const m = Math.max(k[0], Math.min(k[k.length - 1], n)), i = Math.max(1, k.findIndex((q) => q >= m)), a = Object.keys(t).find((q) => Number(q) === k[i - 1])!, b = Object.keys(t).find((q) => Number(q) === k[i])!, u = (m - k[i - 1]) / (k[i] - k[i - 1]); return t[a].map((v, j) => v + (t[b][j] - v) * u); };
export const who = (w: Name, n: number) => look(G[w], n) as P2;
/** Blind chạm bóng ở 164,5; trán chạm bóng ở 240,3; bóng qua vạch ở 268,5. */
export const KICK = 164.5, HITN = 240.3, IN = 268.5, HIT = G.hit;
export const ball3 = (n: number) => look(G.ball, n) as P3;
/** Bóng rơi tiếp nếu không ai chạm. */
export const free3 = (n: number) => look(G.free, n) as P3;
/** Chiếu một điểm trên sân vào khung hình trực tiếp n (140-316). */
export const proj = (n: number, p: P3): P2 => {
  const [a, t, r, z] = look(G.cam, n), f = [Math.cos(t) * Math.cos(a), Math.cos(t) * Math.sin(a), Math.sin(t)], h = Math.hypot(f[0], f[1]), R = [f[1] / h, -f[0] / h, 0], U = [R[1] * f[2] - R[2] * f[1], R[2] * f[0] - R[0] * f[2], R[0] * f[1] - R[1] * f[0]], c = Math.cos(r), s = Math.sin(r), D = p.map((v, i) => v - G.C[i]), dot = (q: number[]) => q[0] * D[0] + q[1] * D[1] + q[2] * D[2], d = dot(f), x = c * dot(R) + s * dot(U), y = -s * dot(R) + c * dot(U);
  return [960 + (z * 1000 * x) / d, 540 - (z * 1000 * y) / d];
};
