import { registerRoot } from 'remotion';
import { thumbnail, type P2 } from '../../../src/Thumbnail';
import { FLY, ballT, gkN, proj } from '../remotion/geo';

const N = 122; // khung nền: De Gea đứng chính giữa, bóng còn chừng 5 m. Đường bóng tính bằng mét (research/model.py) rồi chiếu về khung này.
const gk = proj(N, [...gkN(N), 0]);
registerRoot(thumbnail({
  slug: 'cristiano-ronaldo-da-phat-tay-ban-nha-2018',
  line1: 'VÌ SAO DE GEA',
  line2: 'KHÔNG BAY???',
  size1: 128, size2: 136,
  scene: {
    frame: N, zoom: 0.95, at: gk, to: [505, 745],
    path: Array.from({ length: 41 }, (_, i): P2 => proj(N, ballT((i / 40) * FLY))),
    marks: [{ p: gk, r: 74, color: '#FF7BE0', label: 'CHỈ 2 BƯỚC', labelTo: [44, 86] }],
  },
  hero: { file: 'hero.png', left: 260, top: -177, width: 2432 },
  second: { frame: 543, zoom: 1.45, at: [1044, 654], to: [1806, 470], from: 1650 },
  inset: { frame: 466, zoom: 0.62, at: [615, 655], center: [985, 830] },
}));
