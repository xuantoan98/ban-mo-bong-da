import { registerRoot } from 'remotion';
import { thumbnail, type P2 } from '../../../src/Thumbnail';
import { HITN, ball3, proj } from '../remotion/geo';
import { SLUG } from '../remotion/timeline';

const N = 250; // khung nền: người đang bay, bóng đã rời trán; đường bóng đã đo, chiếu lên chính khung này
const path = Array.from({ length: 30 }, (_, i) => proj(N, ball3(HITN + ((N - HITN) * i) / 29)) as P2), ball = path[path.length - 1], man: P2 = [1132, 592];
registerRoot(thumbnail({
  slug: SLUG,
  line1: 'BÓNG ĐI RỒI',
  line2: 'BAY LÀM GÌ???',
  size1: 136, size2: 158,
  tint: ['#E0590F', '#6E2406', '#140704'],
  scene: {
    frame: N, zoom: 1.2, at: man, to: [560, 800], path,
    marks: [{ p: ball, r: 1, color: '#FFC83D', label: '\u00a0BÓNG\u00a0', labelTo: [-150, -10] }, { p: man, r: 84, color: '#FF5A36', label: '\u00a0NGƯỜI\u00a0', labelTo: [-10, 92] }],
  },
  hero: { file: 'hero.png', left: 480, top: -28, width: 1612 },
  second: { frame: 745, zoom: 1.9, at: [960, 860], to: [1800, 560], from: 1640 },
  inset: { frame: 700, zoom: 0.45, at: [450, 440] },
}));
