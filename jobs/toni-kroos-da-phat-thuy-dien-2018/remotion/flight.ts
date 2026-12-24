import type { P2 } from './kit';

/** Vị trí đọc tay trên footage (1920x1080), góc sau lưng: [bóng, đỉnh cột gần, đỉnh cột xa] ở từng khung. Bóng rời chân ở 262, qua vạch vôi khoảng 286-287. */
const RAW: Record<number, [P2, P2, P2]> = {
  262: [[1012, 822], [557, 284], [964, 295]], 264: [[1048, 677], [548, 286], [960, 299]], 266: [[1068, 556], [543, 290], [955, 299]], 268: [[1076, 474], [535, 292], [949, 303]],
  270: [[1072, 383], [528, 295], [945, 303]], 272: [[1066, 342], [520, 295], [938, 310]], 274: [[1048, 312], [517, 295], [936, 310]], 276: [[1022, 290], [507, 301], [929, 312]],
  278: [[1003, 275], [494, 301], [925, 310]], 280: [[981, 271], [474, 292], [916, 306]], 282: [[947, 271], [442, 284], [912, 299]], 284: [[923, 273], [414, 277], [910, 295]],
  286: [[901, 284], [386, 266], [906, 284]], 288: [[858, 303], [349, 249], [906, 264]], 290: [[822, 325], [304, 230], [899, 249]], 292: [[781, 362], [260, 213], [901, 236]],
};
const lerp = (a: P2, b: P2, k: number): P2 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
const get = (n: number, i: 0 | 1 | 2): P2 => { const m = Math.max(262, Math.min(292, n)), a = Math.floor(m / 2) * 2, b = Math.min(292, a + 2); return lerp(RAW[a][i], RAW[b][i], (m - a) / 2); };
/** Khung 260 đứng trước dải trên nên khai riêng hai đỉnh cột. */
const goal = (n: number): [P2, P2] => (n <= 260 ? [[566, 282], [968, 292]] : n < 262 ? [lerp([566, 282], RAW[262][1], n - 261 + 0.5), lerp([968, 292], RAW[262][2], n - 261 + 0.5)] : [get(n, 1), get(n, 2)]);
/** Bóng ở khung m, vẽ lên khung n: quy theo hai đỉnh cột để khử việc máy quay lia và phóng. */
export const ballOn = (m: number, n: number): P2 => {
  const p = get(m, 0), [a, b] = goal(m), [c, d] = goal(n), ux = b[0] - a[0], uy = b[1] - a[1], L = ux * ux + uy * uy, x = p[0] - a[0], y = p[1] - a[1], re = (x * ux + y * uy) / L, im = (y * ux - x * uy) / L, vx = d[0] - c[0], vy = d[1] - c[1];
  return [c[0] + re * vx - im * vy, c[1] + re * vy + im * vx];
};
export const path = (m0: number, m1: number, n: number, step = 0.5): P2[] => { const o: P2[] = []; for (let m = m0; m <= m1 + 1e-6; m += step) o.push(ballOn(m, n)); for (let k = 0; k < 10; k++) for (let i = 1; i < o.length - 1; i++) o[i] = [(o[i - 1][0] + 2 * o[i][0] + o[i + 1][0]) / 4, (o[i - 1][1] + 2 * o[i][1] + o[i + 1][1]) / 4]; return o; };
