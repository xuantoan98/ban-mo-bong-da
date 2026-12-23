import { registerRoot } from 'remotion';
import { thumbnail, type P2 } from '../../../src/Thumbnail';
import { HITN, ball3, proj } from '../remotion/geo';
import { SLUG } from '../remotion/timeline';

/** Tọa độ đo (hệ 1920x1080 của bản cũ) sang pixel của khung hình mới 1920x908, xem PIC trong remotion/kit.tsx. */
const px = ([x, y]: P2): P2 => [((x - 1.9) * 1920) / 1916.2, ((y - 152.9) * 908) / 905.7];
const N = 250; // khung nền: người đang bay, bóng đã rời trán; đường bóng đã đo, chiếu lên chính khung này
const path = Array.from({ length: 30 }, (_, i) => px(proj(N, ball3(HITN + ((N - HITN) * i) / 29)) as P2)), ball = path[path.length - 1], man = px([1132, 592]);
registerRoot(thumbnail({
  slug: SLUG,
  line1: 'VAN PERSIE',
  line2: 'NGƯỜI HÀ LAN BAY',
  size1: 150, size2: 117,
  tint: ['#E0590F', '#6E2406', '#140704'],
  scene: {
    frame: N, zoom: 1.35, at: man, to: [515, 800], path,
    marks: [{ p: ball, r: 1, color: '#FFC83D', label: '\u00a0BÓNG\u00a0', labelTo: [-150, -10] }, { p: man, r: 84, color: '#FF5A36', label: '\u00a0NGƯỜI\u00a0', labelTo: [-50, 92] }],
  },
  hero: { file: 'hero.png', left: -80, top: 26, width: 2880 },
  second: { frame: 745, zoom: 1.9, at: [960, 709], to: [1800, 560], from: 1640 },
  inset: { frame: 700, zoom: 0.5, at: [470, 392], center: [838, 838] },
}));
