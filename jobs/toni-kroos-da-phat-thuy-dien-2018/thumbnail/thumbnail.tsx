import { registerRoot } from 'remotion';
import { thumbnail, type P2 } from '../../../src/Thumbnail';
import { ball3, proj } from '../remotion/geo';

const N = 72; // khung nền: Reus vừa hãm bóng. Đường bóng (khung 57-118) đo ở research/shot.py, chiếu về khung này.
const at = (m: number): P2 => proj(N, ball3(m)), BALL = at(74);
registerRoot(thumbnail({
  slug: 'toni-kroos-da-phat-thuy-dien-2018',
  line1: 'ĐƯỢC SÚT MÀ',
  line2: 'LẠI CHUYỀN???',
  size1: 122, size2: 140,
  tint: ['#B0141F', '#420A0E', '#0B0506'],
  scene: { frame: N, zoom: 1.05, at: BALL, to: [275, 880], path: [...Array.from({ length: 16 }, (_, i) => at(57 + i)), ...Array.from({ length: 29 }, (_, i) => at(90 + i))], marks: [{ p: BALL, r: 58, color: '#22E6FF', label: 'CHUYỀN 1,9 M', labelTo: [16, 84] }] },
  hero: { file: 'hero.png', left: -180, top: -365, width: 2650 },
  second: { frame: 388, zoom: 1.1, at: [690, 640], to: [1712, 480], from: 1590 },
  inset: { frame: 260, zoom: 0.56, at: [850, 640], center: [885, 712] },
}));
