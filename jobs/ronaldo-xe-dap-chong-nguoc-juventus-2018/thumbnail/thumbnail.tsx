import { registerRoot } from 'remotion';
import { thumbnail, type P2 } from '../../../src/Thumbnail';
import { ball3, proj } from '../remotion/geo';

const N = 37; // khung nền; cả quả tạt lẫn cú sút đo được đều chiếu về khung này
const path = [...Array.from({ length: 38 }, (_, i) => i), ...Array.from({ length: 15 }, (_, i) => 39 + i)].map((n): P2 => proj(N, ball3(n)));
registerRoot(thumbnail({
  slug: 'ronaldo-xe-dap-chong-nguoc-juventus-2018',
  clip: 'f2',
  line1: 'KHÔNG ĐIỂM TỰA',
  line2: 'SIÊU NHÂN CR7',
  size1: 104, size2: 142,
  tint: ['#0F7C86', '#0A3340', '#040D12'],
  scene: { frame: N, zoom: 0.7, at: [0, 0], to: [-20, 310], path, marks: [{ p: [945, 640], r: 78, color: '#7FD6FF', label: 'LƠ LỬNG', labelTo: [-60, 82] }] },
  hero: { file: 'ronaldo.png', left: 655, top: -8, width: 1477 },
  second: { frame: 430, zoom: 1.5, at: [470, 660], to: [1770, 420], from: 1590 },
  inset: { frame: 358, zoom: 0.6, at: [1130, 520] },
}));
