import geo from './geo.json';
import type { P2 } from './kit';
/** Tọa độ sân, đơn vị mét, đo bằng research/geo.py và shot.py. X dọc vạch cầu môn (dương về phía cánh của Kroos), Y từ cầu môn ra sân, Z lên trời. n = số khung hình góc rộng 45-176. */
export type P3 = [number, number, number];
type Tr = Record<string, number[]>;
export type Name = 'kroos' | 'reus' | 'durmaz' | 'larsson' | 'olsen' | 'lustig';
const G = geo as unknown as { C: P3; C2: P3; shot: number[]; cam: Tr; cam2: Tr; ball: Tr } & Record<Name, Tr>;
const look = (t: Tr, n: number): number[] => { const k = Object.keys(t).map(Number).sort((a, b) => a - b), m = Math.max(k[0], Math.min(k[k.length - 1], n)), i = Math.max(1, k.findIndex((q) => q >= m)), a = t[String(k[i - 1])], b = t[String(k[i])], u = (m - k[i - 1]) / (k[i] - k[i - 1]); return a.map((v, j) => v + (b[j] - v) * u); };
export const who = (w: Name, n: number) => look(G[w], n) as P2;
/** Kroos chạm 56,5; Reus hãm 71; Kroos sút 90,2; qua vạch 118. Góc sau lưng = góc rộng + 172,1. */
export const TOUCH = 56.5, TRAP = 71, KICK = 90.2, LINE = 118, OFF = 172.1;
export const ball3 = (n: number) => look(G.ball, n > 48 && n < TOUCH ? 48 : n) as P3;
const project = (C: P3, v: number[], p: number[]): P2 => {
  const [a, t, r, z] = v, f = [Math.cos(t) * Math.cos(a), Math.cos(t) * Math.sin(a), Math.sin(t)], h = Math.hypot(f[0], f[1]), R = [f[1] / h, -f[0] / h, 0], U = [R[1] * f[2] - R[2] * f[1], R[2] * f[0] - R[0] * f[2], R[0] * f[1] - R[1] * f[0]], c = Math.cos(r), s = Math.sin(r), D = [p[0], p[1], p[2] ?? 0].map((q, i) => q - C[i]), dot = (q: number[]) => q[0] * D[0] + q[1] * D[1] + q[2] * D[2], d = dot(f), x = c * dot(R) + s * dot(U), y = -s * dot(R) + c * dot(U);
  return [960 + (z * 1000 * x) / d, 540 - (z * 1000 * y) / d];
};
/** Chiếu một điểm trên sân vào góc rộng (45-176) và góc sau lưng (260-290). */
export const proj = (n: number, p: number[]) => project(G.C, look(G.cam, n), p);
export const proj2 = (n: number, p: number[]) => project(G.C2, look(G.cam2, n), p);

/** Cú sút: cùng mô hình với research/shot.py (trọng lực, cản 0,2, lực nâng và lực ngang khớp từ hình). spin nhân lực ngang; az, el đổi hướng (độ). */
const [VX, VY, VZ, CL, CS] = G.shot, KD = 0.05219;
export const shoot = ({ spin = 1, az = 0, el = 0, to = 0, max = 2 }: { spin?: number; az?: number; el?: number; to?: number; max?: number } = {}): P3[] => {
  const v0 = Math.hypot(VX, VY, VZ), a = Math.atan2(VY, VX) + (az * Math.PI) / 180, e = Math.asin(VZ / v0) + (el * Math.PI) / 180, h = 0.005, out: P3[] = [[19.74, 9.73, 0.11]];
  let [x, y, z] = out[0], u = v0 * Math.cos(e) * Math.cos(a), v = v0 * Math.cos(e) * Math.sin(a), w = v0 * Math.sin(e);
  for (let t = 0; t < max && y > to; t += h) { const s = Math.hypot(u, v, w), g = Math.hypot(u, v), sx = v / g, sy = -u / g, ux = (sy * w) / s, uy = (-sx * w) / s, uz = (sx * v - sy * u) / s, k = KD * s * s; u += k * ((-0.2 * u) / s + CL * ux + CS * spin * sx) * h; v += k * ((-0.2 * v) / s + CL * uy + CS * spin * sy) * h; w += (k * ((-0.2 * w) / s + CL * uz) - 9.81) * h; x += u * h; y += v * h; z = Math.max(0.11, z + w * h); out.push([x, y, z]); }
  return out;
};
/** Phần khung thành (X từ -3,66 tới 3,66) bị hàng rào che với đường thẳng thấp hơn đầu người, nhìn từ b. Bề ngang người 0,54 m. */
export const shade = (b: number[], p: number[], y = 0): [number, number] => { const L = Math.hypot(p[0] - b[0], p[1] - b[1]), u = [-(p[1] - b[1]) / L, (p[0] - b[0]) / L], at = (s: number) => { const q = [p[0] + u[0] * s, p[1] + u[1] * s]; return b[0] + ((q[0] - b[0]) * (y - b[1])) / (q[1] - b[1]); }; const a = [at(-0.27), at(0.27)]; return [Math.min(...a), Math.max(...a)]; };
export const covered = (b: number[], ps: number[][]) => { let c = 0; const N = 600; for (let i = 0; i < N; i++) { const x = -3.66 + (7.32 * (i + 0.5)) / N; if (ps.some((p) => { const [l, r] = shade(b, p); return x >= l && x <= r; })) c++; } return c / N; };
export const angle = (b: number[]) => { const a = Math.atan2(-b[1], 3.66 - b[0]), c = Math.atan2(-b[1], -3.66 - b[0]); return (Math.abs(a - c) * 180) / Math.PI; };
