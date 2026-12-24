import { registerRoot } from 'remotion';
import { thumbnail, type P2 } from '../../../src/Thumbnail';
import { AIM, FLY, ballT, heading, proj } from '../remotion/geo';

const N = 140; // khung nền; hai đường bóng tính bằng mét rồi chiếu về khung này
const aim = proj(N, [...AIM, 0.1]), steps = Array.from({ length: 41 }, (_, i) => i / 40);
registerRoot(thumbnail({
  slug: 'ricardo-quaresma-trivela-iran-2018',
  line1: 'SÚT RA NGOÀI MÀ',
  line2: 'VẪN VÀO???',
  size1: 118,
  scene: {
    frame: N, zoom: 0.93, at: aim, to: [140, 720],
    path: steps.map((t): P2 => proj(N, ballT(t * FLY))),
    path2: steps.map((k): P2 => proj(N, [...heading(k), 0.1])),
    marks: [{ p: aim, r: 62, color: '#FF5A36', label: 'RA NGOÀI', labelTo: [92, 88] }],
  },
  hero: { file: 'hero.png', left: -375, top: -237, width: 2944 },
  second: { frame: 466, zoom: 1, at: [1128, 640], to: [1720, 300], from: 1560 },
  inset: { frame: 538, zoom: 0.58, at: [1120, 545] },
}));
