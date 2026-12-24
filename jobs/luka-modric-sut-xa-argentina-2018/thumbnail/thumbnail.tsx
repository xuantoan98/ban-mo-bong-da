import { registerRoot } from 'remotion';
import { thumbnail, type P2 } from '../../../src/Thumbnail';
import { ballT, proj, START, tOf } from '../remotion/geo';

const N = 139; // khung nền: 0,84 giây sau cú sút, thủ môn duỗi hết tay. Đường bóng lấy từ mô hình trong remotion/geo.ts rồi chiếu về khung này.
const END = tOf(N), GK: P2 = [1412, 462];
registerRoot(thumbnail({
  slug: 'luka-modric-sut-xa-argentina-2018',
  line1: 'NHẠC TRƯỞNG', size1: 126,
  line2: 'RA TAY!!!',
  scene: {
    frame: N, zoom: 0.7, at: proj(N, START), to: [110, 770], fade: [1000, 1200], cropTop: 164,
    path: Array.from({ length: 41 }, (_, i): P2 => proj(N, ballT((i / 40) * END))),
    marks: [{ p: GK, r: 92, color: '#FF7AE0', label: 'TAY Ở ĐÂY', labelTo: [-10, -112] }, { p: proj(N, ballT(0.3)), r: 0, color: 'none', label: '110 KM/H', labelTo: [-30, 90] }],
  },
  hero: { file: 'hero.png', left: 112, top: -122, width: 2240 },
  second: { frame: 423, zoom: 1.8, at: [1437, 225], to: [1800, 150], from: 1640 },
  inset: { frame: 475, zoom: 0.44, at: [1020, 640], center: [900, 850] },
}));
