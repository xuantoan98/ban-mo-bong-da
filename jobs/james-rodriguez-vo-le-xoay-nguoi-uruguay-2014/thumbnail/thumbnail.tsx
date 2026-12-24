import { registerRoot } from 'remotion';
import { thumbnail, type P2 } from '../../../src/Thumbnail';

// Bóng, chấm phạt đền và chân cột trái đo tay trên từng khung (góc sau lưng James); quy hết về khung nền để bù máy quay lia:
// gần chỗ sút bù theo chấm phạt đền, gần khung thành bù theo cột.
const N = 602, SPOT: P2 = [1264, 324], POST: P2 = [1286, 167];
const D: [number, P2, P2, P2][] = [
  [586, [1060, 513], [1283, 279], [1301, 119]], [590, [1115, 420], [1279, 279], [1299, 119]], [592, [1147, 365], [1276, 282], [1297, 122]], [594, [1162, 341], [1275, 283], [1294, 124]],
  [596, [1187, 300], [1272, 290], [1292, 130]], [598, [1216, 258], [1267, 300], [1290, 141]], [600, [1226, 247], [1267, 306], [1290, 149]], [602, [1245, 233], SPOT, POST],
  [604, [1263, 227], [1262, 345], [1284, 189]], [606, [1272, 227], [1261, 359], [1285, 201]], [608, [1284, 230], [1258, 386], [1281, 229]], [610, [1290, 235], [1258, 418], [1272, 250]],
  [613, [1288, 245], [1258, 418], [1256, 277]], [615, [1282, 258], [1258, 418], [1234, 308]], [616, [1277, 267], [1258, 418], [1221, 323]], [618, [1270, 276], [1258, 418], [1209, 339]], [619, [1260, 284], [1258, 418], [1194, 353]],
];
const path = D.map(([n, b, s, g]): P2 => { const w = Math.min(1, Math.max(0, (n - 588) / 20)); return [0, 1].map((i) => b[i] + (1 - w) * (SPOT[i] - s[i]) + w * (POST[i] - g[i])) as P2; });
registerRoot(thumbnail({
  slug: 'james-rodriguez-vo-le-xoay-nguoi-uruguay-2014',
  line1: 'KHÔNG NHÌN MÀ',
  line2: 'VẪN TRÚNG???',
  size1: 116, size2: 160,
  tint: ['#1B4FA8', '#0B2353', '#050B1C'],
  scene: { frame: N, zoom: 1.06, at: [1036, 530], to: [205, 890], path, marks: [{ p: [1036, 562], r: 66, color: '#22E6FF', label: 'NHÌN BÓNG', labelTo: [250, 26] }, { p: [1200, 380], r: 0, color: '#FFC83D', label: '23 M', labelTo: [70, 20] }] },
  hero: { file: 'hero.png', left: 316, top: 45, width: 1920 },
  second: { frame: 1516, zoom: 1.35, at: [1375, 600], to: [1800, 660], from: 1500 },
  inset: { frame: 1227, zoom: 0.46, at: [1235, 665] },
}));
