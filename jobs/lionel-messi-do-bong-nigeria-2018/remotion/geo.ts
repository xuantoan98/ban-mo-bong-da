import geo from './geo.json';
import type { P2 } from './kit';
/** Tọa độ sân, đơn vị mét, đo bằng research/geo.py. X dọc vạch cầu môn (dương về phía máy quay chính), Y từ cầu môn ra sân, Z lên trời. n = số khung trong clip/, góc rộng 0-192. */
export type P3 = [number, number, number];
type Tr = Record<string, number[]>;
export type Name = 'messi' | 'omeruo' | 'gk' | 'idowu' | 'banega';
const G = geo as unknown as { C: P3; cam: Tr; ball: Tr; path: P3[]; dt: number; t: { kick: number; thigh: number; foot: number; shot: number }; who: Record<Name, Tr> };
const look = (t: Tr, n: number): number[] => { const k = Object.keys(t).map(Number).sort((a, b) => a - b); if (k.length < 2) return t[String(k[0])]; const m = Math.max(k[0], Math.min(k[k.length - 1], n)), i = Math.max(1, k.findIndex((q) => q >= m)), a = t[String(k[i - 1])], b = t[String(k[i])], u = (m - k[i - 1]) / (k[i] - k[i - 1]); return a.map((v, j) => v + (b[j] - v) * u); };
export const who = (w: Name, n: number) => look(G.who[w], n) as P2;
/** Các mốc, tính bằng giây thật từ khung 0. */
export const TM = G.t;
/** Bóng ở giây thật t. */
export const ballT = (t: number): P3 => { const p = G.path, x = Math.max(0, Math.min(p.length - 1.001, t / G.dt)), i = Math.floor(x), u = x - i; return [0, 1, 2].map((j) => p[i][j] + (p[i + 1][j] - p[i][j]) * u) as P3; };
/** Giây thật của khung n (nguồn 50 hình/giây lấy mẫu 2-2-1) và ngược lại. */
export const tOf = (n: number) => { const f = (m: number) => (5 * Math.floor(m / 3) + [0, 1, 3][m % 3]) / 50, i = Math.floor(n); return f(i) + (f(i + 1) - f(i)) * (n - i); };
export const nOf = (t: number) => { let n = 0; while (tOf(n + 1) < t) n++; return n + (t - tOf(n)) / (tOf(n + 1) - tOf(n)); };
export const SHOT = ballT(G.t.shot), FOOT = ballT(G.t.foot), THIGH = ballT(G.t.thigh), PASS = ballT(G.t.kick);
/** Chiếu một điểm trên sân vào khung hình góc rộng n. */
export const proj = (n: number, p: number[]): P2 => {
  const [a, t, r, z] = look(G.cam, n), f = [Math.cos(t) * Math.cos(a), Math.cos(t) * Math.sin(a), Math.sin(t)], h = Math.hypot(f[0], f[1]), R = [f[1] / h, -f[0] / h, 0], U = [R[1] * f[2] - R[2] * f[1], R[2] * f[0] - R[0] * f[2], R[0] * f[1] - R[1] * f[0]], c = Math.cos(r), s = Math.sin(r), D = [p[0], p[1], p[2] ?? 0].map((v, i) => v - G.C[i]), dot = (q: number[]) => q[0] * D[0] + q[1] * D[1] + q[2] * D[2], d = dot(f), x = c * dot(R) + s * dot(U), y = -s * dot(R) + c * dot(U);
  return [960 + (z * 1000 * x) / d, 540 - (z * 1000 * y) / d];
};
