import { registerRoot } from 'remotion';
import { thumbnail, type P2 } from '../../../src/Thumbnail';
import { ballT, proj, TM, tOf, who } from '../remotion/geo';

const N = 67; // khung nền: bóng sắp tới đùi (chạm ở khung 72). Đường bóng tính bằng mét (research/geo.py) rồi chiếu về khung này.
const END = tOf(N), mid = proj(N, ballT(TM.kick + 0.62 * (END - TM.kick)));
const messi = proj(N, [...who('messi', N), 0]);
registerRoot(thumbnail({
  slug: 'lionel-messi-do-bong-nigeria-2018',
  line1: 'BÓNG 53 KM/H',
  line2: 'DÍNH KEO???',
  tint: ['#1C6FB0', '#0B2C4F', '#040B14'],
  scene: {
    frame: N, zoom: 0.98, at: messi, to: [300, 770],
    path: Array.from({ length: 41 }, (_, i): P2 => proj(N, ballT(TM.kick + (i / 40) * (END - TM.kick)))),
    marks: [{ p: messi, r: 62, color: '#23F0FF', label: 'ĐANG CHẠY', labelTo: [10, 88] }, { p: mid, r: 0, color: 'none', label: '35 M', labelTo: [-120, -78] }],
  },
  hero: { file: 'hero.png', left: -501, top: -326, width: 3072 },
  second: { frame: 478, zoom: 1.5, at: [380, 440], to: [1770, 380], from: 1590 },
  inset: { frame: 478, zoom: 0.5, at: [1180, 640] },
}));
