import { registerRoot } from 'remotion';
import { thumbnail, type P2 } from '../../../src/Thumbnail';
import { ballAt, carry } from '../remotion/kit';
import { SLUG } from '../remotion/timeline';

const N = 75; // khung nền; đường bóng 35–75 đã quy về khung này
registerRoot(thumbnail({
  slug: SLUG,
  line1: '2 CÚ LỆCH MÀ',
  line2: 'SIÊU PHẨM???',
  scene: {
    frame: N, zoom: 0.92, at: [0, 0], to: [-640, 285],
    path: Array.from({ length: 41 }, (_, i): P2 => carry(ballAt(35 + i), 35 + i, N)),
    marks: [{ p: [1400, 712], r: 62, color: '#7FD6FF', label: 'LỆCH 1', labelTo: [-172, 6] }, { p: [835, 368], r: 70, color: '#FF5A36', label: 'LỆCH 2', labelTo: [36, 74] }],
  },
  hero: { file: 'rooney.png', left: 862, top: -28, width: 1112 },
  second: { frame: 461, zoom: 1.6, at: [653, 262], to: [1752, 300], from: 1583 },
  inset: { frame: 462, zoom: 0.64, at: [905, 745] },
}));
