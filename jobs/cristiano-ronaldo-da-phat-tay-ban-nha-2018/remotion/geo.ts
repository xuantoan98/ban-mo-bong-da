import geo from './geo.json';
import paths from './paths.json';
import type { P2 } from './kit';
/** Tọa độ sân, đơn vị mét, đo bằng research/geo.py và model.py. X dọc vạch cầu môn (âm về phía máy quay chính, tức cột gần, bên phải người sút), Y từ cầu môn ra sân, Z lên trời. n = số khung trong clip/, góc rộng 24-169. */
export type P3 = [number, number, number];
type Tr = Record<string, number[]>;
type Alt = 'bare' | 'direct' | 'direct0' | 'half' | 'far';
const G = geo as unknown as { C: P3; cam: Tr; path: P3[]; alt: Record<Alt, P3[]>; dt: number; t0: number; wall: Record<string, P2>; gk: Tr; run: P2[]; pt: Record<string, P2> };
const look = (t: Tr, n: number): number[] => { const k = Object.keys(t).map(Number).sort((a, b) => a - b), m = Math.max(k[0], Math.min(k[k.length - 1], n)), i = Math.max(1, k.findIndex((q) => q >= m)), a = t[String(k[i - 1])], b = t[String(k[i])], u = (m - k[i - 1]) / (k[i] - k[i - 1]); return a.map((v, j) => v + (b[j] - v) * u); };
const along = (p: P3[], t: number): P3 => { const x = Math.max(0, Math.min(p.length - 1.001, t / G.dt)), i = Math.floor(x), u = x - i; return [0, 1, 2].map((j) => p[i][j] + (p[i + 1][j] - p[i][j]) * u) as P3; };
/** Bóng sau t giây kể từ lúc chạm; FLY: tới vạch. */
export const FLY = 0.99;
export const ballT = (t: number) => along(G.path, t);
export const altT = (k: Alt, t: number) => along(G.alt[k], t);
export const START = G.path[0], CROSS: P3 = [-2.95, 0, 2.11];
/** Hướng bay ở thời điểm t kéo dài tới vạch cầu môn: X của điểm cắt. */
export const aim = (t: number) => { const a = ballT(t), b = ballT(t + 0.02); return a[0] + ((b[0] - a[0]) * a[1]) / (a[1] - b[1]); };
/** Thời gian thật (giây) của khung n so với lúc chạm bóng: nguồn 50 hình/giây lấy mẫu về 30. */
export const tOf = (n: number) => { const f = (m: number) => 0.1 * Math.floor((m - 103) / 3) + 0.04 * ((((m - 103) % 3) + 3) % 3); const a = Math.floor(n); return f(a) + (f(a + 1) - f(a)) * (n - a) - G.t0; };
export const gkN = (n: number) => look(G.gk, n) as P2;
const KT = Object.keys(G.gk).map(Number).sort((a, b) => a - b).map((n) => [tOf(n), G.gk[String(n)]] as const);
/** De Gea lúc t giây sau cú chạm, trung điểm hai bàn chân. */
export const gkT = (t: number): P2 => { const m = Math.max(KT[0][0], Math.min(KT[KT.length - 1][0], t)), i = Math.max(1, KT.findIndex((q) => q[0] >= m)), [a, p] = KT[i - 1], [b, q] = KT[i], u = (m - a) / (b - a); return [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u]; };
export const WALL = G.wall, RUN5 = G.run, PT = G.pt;
/** Chiếu một điểm trên sân vào khung hình góc rộng n. */
export const proj = (n: number, p: number[]): P2 => {
  const [a, t, r, z] = look(G.cam, n), f = [Math.cos(t) * Math.cos(a), Math.cos(t) * Math.sin(a), Math.sin(t)], h = Math.hypot(f[0], f[1]), R = [f[1] / h, -f[0] / h, 0], U = [R[1] * f[2] - R[2] * f[1], R[2] * f[0] - R[0] * f[2], R[0] * f[1] - R[1] * f[0]], c = Math.cos(r), s = Math.sin(r), D = [p[0], p[1], p[2] ?? 0].map((v, i) => v - G.C[i]), dot = (q: number[]) => q[0] * D[0] + q[1] * D[1] + q[2] * D[2], d = dot(f), x = c * dot(R) + s * dot(U), y = -s * dot(R) + c * dot(U);
  return [960 + (z * 1000 * x) / d, 540 - (z * 1000 * y) / d];
};
/** Bóng trong góc sau lưng (khung 310-390), tọa độ footage. */
export const rearBall = (n: number) => paths.ball[Math.max(0, Math.min(paths.ball.length - 1, Math.round(n) - paths.first))] as P2;
/** Góc trên bên phải khung thành trong góc sau lưng. */
export const rearPost = (n: number) => paths.corner[Math.max(0, Math.min(paths.corner.length - 1, Math.round(n) - paths.first))] as P2;
