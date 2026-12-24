import geo from './geo.json';
import type { P2 } from './kit';
/** Tọa độ sân, đơn vị mét, đo bằng research/geo.py, shot.py; xuất bằng research/export.py. X dọc vạch cầu môn (âm về phía máy quay chính, tức bên phải người sút), Y từ cầu môn ra sân, Z lên trời. n = số khung trong clip/, góc rộng 0-176. */
export type P3 = [number, number, number];
type Tr = Record<string, number[]>;
export type Alt = 'straight' | 'nospin' | 'slow';
const G = geo as unknown as { C: P3; cam: Tr; path: P3[]; alt: Record<Alt, P3[]>; dt: number; t0: number; cross: P3; ball: Tr; ota: Tr; mod: Tr; gk: Tr; glove: Tr; tag: P2; man: P2 };
const look = (t: Tr, n: number): number[] => { const k = Object.keys(t).map(Number).sort((a, b) => a - b), m = Math.max(k[0], Math.min(k[k.length - 1], n)), i = Math.max(1, k.findIndex((q) => q >= m)), a = t[String(k[i - 1])], b = t[String(k[i])], u = (m - k[i - 1]) / (k[i] - k[i - 1]); return a.map((v, j) => v + (b[j] - v) * u); };
const along = (p: P3[], t: number): P3 => { const x = Math.max(0, Math.min(p.length - 1.001, t / G.dt)), i = Math.floor(x), u = x - i; return [0, 1, 2].map((j) => p[i][j] + (p[i + 1][j] - p[i][j]) * u) as P3; };
/** Bóng sau t giây kể từ lúc chạm; FLY: tới vạch; HAND: tới ngang tay thủ môn. */
export const FLY = 0.918, HAND = 0.83;
export const ballT = (t: number) => along(G.path, t);
export const altT = (k: Alt, t: number) => along(G.alt[k], t);
export const START = G.path[0], CROSS = G.cross, TAG = G.tag, MAN = G.man;
/** Thời gian thật (giây) của khung n so với lúc chạm bóng: nguồn 50 hình/giây lấy mẫu về 30. */
export const tOf = (n: number) => { const f = (m: number) => 0.1 * Math.floor((m - 1) / 3) + 0.04 * ((((m - 1) % 3) + 3) % 3), a = Math.floor(n); return f(a) + (f(a + 1) - f(a)) * (n - a) - G.t0; };
/** Bóng lăn trước cú sút (khung 4-113), rồi bóng bay. */
export const ballN = (n: number): P3 => (n <= 113 ? look(G.ball, n) as P3 : ballT(tOf(n)));
export const otaN = (n: number) => look(G.ota, n) as P2, modN = (n: number) => look(G.mod, n) as P2, gkN = (n: number) => look(G.gk, n) as P2;
/** Găng tay trái của Caballero nhìn từ trên, t giây sau cú sút; trước 0,68 giây là nội suy từ chỗ đứng. */
const GL: [number, P2][] = [[0, [-0.8, 2.3]], [0.42, [-0.9, 2.0]], ...Object.entries(G.glove).map(([n, p]): [number, P2] => [tOf(Number(n)), [p[0], p[1]]])];
export const gloveT = (t: number): P2 => { const i = Math.max(1, GL.findIndex((q) => q[0] >= t) < 0 ? GL.length - 1 : GL.findIndex((q) => q[0] >= t)), [a, p] = GL[i - 1], [b, q] = GL[i], u = Math.max(0, Math.min(1, (t - a) / (b - a))); return [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u]; };
/** Hướng bay lúc t kéo dài tới vạch cầu môn: X của điểm cắt. */
export const aim = (t: number) => { const a = ballT(t), b = ballT(t + 0.02); return a[0] + ((b[0] - a[0]) * a[1]) / (a[1] - b[1]); };
/** Chiếu một điểm trên sân vào khung hình góc rộng n. */
export const proj = (n: number, p: number[]): P2 => {
  const [a, t, r, z] = look(G.cam, n), f = [Math.cos(t) * Math.cos(a), Math.cos(t) * Math.sin(a), Math.sin(t)], h = Math.hypot(f[0], f[1]), R = [f[1] / h, -f[0] / h, 0], U = [R[1] * f[2] - R[2] * f[1], R[2] * f[0] - R[0] * f[2], R[0] * f[1] - R[1] * f[0]], c = Math.cos(r), s = Math.sin(r), D = [p[0], p[1], p[2] ?? 0].map((v, i) => v - G.C[i]), dot = (q: number[]) => q[0] * D[0] + q[1] * D[1] + q[2] * D[2], d = dot(f), x = c * dot(R) + s * dot(U), y = -s * dot(R) + c * dot(U);
  return [960 + (z * 1000 * x) / d, 540 - (z * 1000 * y) / d];
};
/** Góc sau lưng, tọa độ footage 1920x1080, đo tay: bóng và găng tay trái của Caballero. */
const RB: Tr = { 456: [1474, 995], 466: [1290, 990], 470: [1263, 972], 472: [1260, 910], 474: [1252, 830], 476: [1258, 762], 478: [1251, 694], 480: [1242, 625], 484: [1236, 531], 488: [1255, 441], 492: [1286, 381], 496: [1291, 344], 500: [1266, 331], 516: [1051, 450], 520: [1015, 474], 524: [985, 491], 534: [922, 513], 545: [795, 555], 547: [802, 555], 549: [825, 545], 552: [810, 550], 554: [810, 555], 556: [825, 555], 558: [830, 565], 560: [825, 585], 561: [815, 595], 563: [810, 630] };
const RG: Tr = { 545: [725, 570], 547: [740, 570], 548: [760, 570], 549: [820, 565], 550: [825, 565], 551: [845, 548], 552: [875, 545], 554: [900, 545], 556: [930, 540], 558: [965, 550], 560: [1010, 575], 561: [1025, 590], 563: [1065, 635], 565: [1110, 685] };
/** Mặt Caballero ở góc sau lưng, khung 423-431, đo trên hình: trôi đều 22 px mỗi khung. */
export const gkFace = (n: number): P2 => [1437 - 21.9 * (n - 423), 225];
export const rearBall = (n: number) => look(RB, n) as P2, rearGlove = (n: number) => look(RG, n) as P2;
