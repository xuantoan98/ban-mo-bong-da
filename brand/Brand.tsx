// Avatar và banner kênh Giải Phẫu Bàn Thắng. Xuất ảnh:
//   npx remotion still brand/index.ts Avatar brand/avatar.png --image-format=png
//   npx remotion still brand/index.ts Banner brand/banner.png --image-format=png
import React from 'react';
import { AbsoluteFill, Still } from 'remotion';
import { ensureChannelFonts, PRIMARY_FONT_STACK } from '../src/fonts';
import { C } from '../jobs/cu-sut-phat-roberto-carlos-1997/remotion/theme';

ensureChannelFonts();
type V = [number, number, number];
const norm = (v: V): V => { const l = Math.hypot(...v); return [v[0] / l, v[1] / l, v[2] / l]; };
const mix = (a: V, b: V, k: number): V => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const rot = ([x, y, z]: V, a: number, b: number): V => { const y1 = y * Math.cos(a) - z * Math.sin(a), z1 = y * Math.sin(a) + z * Math.cos(a); return [x * Math.cos(b) + z1 * Math.sin(b), y1, -x * Math.sin(b) + z1 * Math.cos(b)]; };
const G = (1 + Math.sqrt(5)) / 2;
/** Hai mươi mặt cụt: quả bóng cổ điển, 12 ngũ giác đen và các đường khâu nối chúng. Xoay để một ngũ giác nằm chính diện. */
const ICO = ([[0, 1, G], [0, -1, G], [0, 1, -G], [0, -1, -G], [1, G, 0], [-1, G, 0], [1, -G, 0], [-1, -G, 0], [G, 0, 1], [G, 0, -1], [-G, 0, 1], [-G, 0, -1]] as V[]).map((v) => norm(rot(v, Math.atan(1 / G), 0)));
const near = (i: number) => ICO.map((_, j) => j).filter((j) => j !== i && Math.hypot(...mix(ICO[i], ICO[j], 1).map((q, k) => q - ICO[i][k]) as V) < 1.1);
const arc = (a: V, b: V, n = 10) => Array.from({ length: n + 1 }, (_, k) => norm(mix(a, b, k / n)));
const PENTS = ICO.map((v, i) => {
  const u = norm(Math.abs(v[1]) < 0.9 ? [v[2], 0, -v[0]] : [1, 0, 0]), w: V = [v[1] * u[2] - v[2] * u[1], v[2] * u[0] - v[0] * u[2], v[0] * u[1] - v[1] * u[0]];
  const dot = (a: V, b: V) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const p = near(i).map((j) => norm(mix(v, ICO[j], 1 / 3))).sort((a, b) => Math.atan2(dot(a, w), dot(a, u)) - Math.atan2(dot(b, w), dot(b, u)));
  return p.flatMap((q, k) => arc(q, p[(k + 1) % p.length]));
});
const SEAMS = ICO.flatMap((v, i) => near(i).filter((j) => j > i).map((j) => arc(norm(mix(v, ICO[j], 1 / 3)), norm(mix(v, ICO[j], 2 / 3)))));
/** Mặt khuất được ép ra mép, nên ngũ giác ở rìa vẫn khép kín đúng đường viền. */
const flat = ([x, y, z]: V): [number, number] => { if (z >= 0) return [x, -y]; const l = Math.hypot(x, y); return [x / l, -y / l]; };
const d = (p: V[], r: number) => p.map((q, k) => { const [x, y] = flat(q); return `${k ? 'L' : 'M'}${(x * r).toFixed(1)} ${(y * r).toFixed(1)}`; }).join('');

/** Nửa trái là quả bóng thật, nửa phải là bản vẽ của nó; vết rạch cam ở giữa. */
export const Ball: React.FC<{ r: number; id: string }> = ({ r, id }) => {
  const pents = PENTS.filter((p) => p.some((q) => q[2] > 0.12)), seams = SEAMS.map((p) => p.filter((q) => q[2] > 0.12)).filter((p) => p.length > 1), gap = r * 0.05, tilt = 14;
  const half = (s: number) => <clipPath id={`${id}${s}`}><rect x={s < 0 ? -2 * r : gap} y={-2 * r} width={2 * r - gap} height={4 * r} transform={`rotate(${tilt})`} /></clipPath>;
  const cut = 1.2 * r;
  return <g>
    <defs>{half(-1)}{half(1)}<clipPath id={`${id}c`}><circle r={r} /></clipPath><radialGradient id={`${id}g`} cx="0.36" cy="0.3" r="0.8"><stop offset="0" stopColor="#FFFFFF" /><stop offset="0.6" stopColor={C.chalk} /><stop offset="1" stopColor="#B9BBAF" /></radialGradient></defs>
    <g clipPath={`url(#${id}c)`}><g clipPath={`url(#${id}-1)`}><circle r={r} fill={`url(#${id}g)`} />{seams.map((p, k) => <path key={k} d={d(p, r)} fill="none" stroke={C.ink} strokeWidth={r * 0.022} />)}{pents.map((p, k) => <path key={k} d={`${d(p, r)}Z`} fill={C.ink} />)}</g></g>
    <g clipPath={`url(#${id}c)`}><g clipPath={`url(#${id}1)`} fill="none" stroke={C.spin} strokeLinecap="round" strokeLinejoin="round"><circle r={r} fill={C.pitch} stroke="none" /><circle r={r - r * 0.018} strokeWidth={r * 0.036} />{seams.map((p, k) => <path key={k} d={d(p, r)} strokeWidth={r * 0.02} />)}{pents.map((p, k) => <path key={k} d={`${d(p, r)}Z`} fill={C.spin} fillOpacity={0.16} strokeWidth={r * 0.032} />)}</g></g>
    <path transform={`rotate(${tilt})`} d={`M0 ${-cut}L${r * 0.03} 0L0 ${cut}L${-r * 0.03} 0Z`} fill={C.force} />
  </g>;
};

const Avatar: React.FC = () => <AbsoluteFill style={{ background: C.night }}><svg viewBox="0 0 800 800"><defs><radialGradient id="bg"><stop offset="0" stopColor={C.pitchLight} /><stop offset="1" stopColor={C.night} /></radialGradient></defs><rect width={800} height={800} fill="url(#bg)" /><g transform="translate(400 400)"><Ball r={272} id="a" /></g></svg></AbsoluteFill>;

/** Vùng an toàn trên mọi thiết bị: 1546 x 423 ở giữa ảnh 2560 x 1440. Chữ và quả bóng phải nằm trọn trong đó. */
const Banner: React.FC = () => {
  const line = { fill: 'none', stroke: C.chalk, strokeWidth: 5, opacity: 0.13 };
  return <AbsoluteFill style={{ background: C.night }}><svg viewBox="0 0 2560 1440" fontFamily={PRIMARY_FONT_STACK}>
    <defs><radialGradient id="bb" r="0.7"><stop offset="0" stopColor={C.pitchLight} /><stop offset="1" stopColor={C.night} /></radialGradient></defs>
    <rect width={2560} height={1440} fill="url(#bb)" />
    <g {...line}><path d="M1280 0V500M1280 940V1440" /><circle cx={1280} cy={720} r={520} /><path d="M0 270H330V1170H0M0 500H120V940H0M330 580A190 190 0 0 1 330 860" /><path d="M2560 270H2230V1170H2560M2560 500H2440V940H2560M2230 580A190 190 0 0 0 2230 860" /></g>
    <path d="M150 1130C700 1330 1900 1290 2440 560" fill="none" stroke={C.spin} strokeWidth={9} strokeDasharray="4 26" strokeLinecap="round" opacity={0.75} />
    <g transform="translate(263 0)"><g transform="translate(690 720)"><Ball r={148} id="b" /></g>
    <text x={905} y={690} fontSize={96} fontWeight={900} fill={C.chalk}>GIẢI PHẪU</text>
    <text x={905} y={806} fontSize={96} fontWeight={900} fill={C.spin}>BÀN THẮNG</text>
    <text x={909} y={884} fontSize={42} fontWeight={600} fill={C.chalk}>Mỗi bàn thắng, một bí ẩn.</text></g>
  </svg></AbsoluteFill>;
};

export const Root: React.FC = () => <><Still id="Avatar" component={Avatar} width={800} height={800} /><Still id="Banner" component={Banner} width={2560} height={1440} /></>;
