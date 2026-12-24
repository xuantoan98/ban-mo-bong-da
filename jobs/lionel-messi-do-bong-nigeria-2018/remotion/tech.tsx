import React from 'react';
import { Img, staticFile } from 'remotion';
import { T } from '../../cu-sut-phat-roberto-carlos-1997/remotion/field';
import { textW } from '../../cu-sut-phat-roberto-carlos-1997/remotion/ui';
import { H, W, prog } from '../../cu-sut-phat-roberto-carlos-1997/remotion/theme';
import { C, circle, d, smooth, toScreen, type Cam, type P2 } from './kit';
import { SLUG } from './timeline';
import outline from './outline.json';

/** Viền Messi: xanh neon, tách khỏi áo sọc xanh trắng. Bóng giữ màu vàng. */
export const NEO = '#1FF2FF', HOT = '#FF4B2E';
type Out = { body: P2[]; holes: P2[][]; rim: P2[]; rimHoles: P2[][]; left: P2[]; right: P2[]; L: P2[]; R: P2[]; hip: P2; head: P2; ball: P2 };
const OUT = outline as unknown as Record<string, Out>;
const KS = Object.keys(OUT).map(Number);
/** Khung có đường bao gần nhất. */
export const hero = (n: number): Out => OUT[String(KS.reduce((a, b) => (Math.abs(b - n) < Math.abs(a - n) ? b : a)))];
export const traced = (n: number) => String(Math.round(n)) in OUT;
/** Đường bao đã nới ra ngoài thân (loosen.py): dùng cho cả viền sáng lẫn vùng giữ màu, nên mặt và tay không bị cắt. */
export const bodyPath = (n: number) => { const o = hero(n); return d(o.rim) + o.rimHoles.map(d).join(''); };
/** Footage 1280x720 phóng lên 1920x1080, có dải đen phía trên (hình chỉ nằm ở y 162-1074): không cho máy quay lộ ra. */
export const FULL = 1.185;
export const safe = (c: Cam): Cam => { const z = Math.max(FULL, c.z), w = W / 2 / z, h = H / 2 / z; return { z, x: Math.max(w, Math.min(W - w, c.x)), y: Math.max(162 + h, Math.min(1074 - h, c.y)) }; };
export const clip = (n: number) => staticFile(`jobs/${SLUG}/clip/${String(Math.round(n)).padStart(4, '0')}.jpg`);
/** Đẩy máy vào điểm đang chú thích rồi giữ. */
export const pushIn = (a: Cam, p: P2, z: number, s: number, len = 16): Cam => safe({ x: smooth(s, 0, len, a.x, p[0]), y: smooth(s, 0, len, a.y, p[1]), z: smooth(s, 0, len, a.z, z) });

/** Viền neon quanh toàn thân, cách người một khe nhỏ: quầng sáng, rãnh tối tách khỏi nền, dây màu, lõi trắng, hai tia chạy. Vẽ trong tọa độ footage. */
export const Neon: React.FC<{ n: number; s: number; f: number; z?: number; color?: string; out?: number; draw?: number; scan?: number }> = ({ n, s, f, z = 1, color = NEO, out = 1, draw = 16, scan = -1 }) => {
  if (s <= 0 || out <= 0) return null;
  const p = bodyPath(n), main = d(hero(n).rim), w = 1 / z, k = prog(s, 0, draw), flash = s > draw ? Math.exp(-(s - draw) / 7) : 0, id = `neo${n}`, pulse = 0.5 + 0.5 * Math.sin(f / 5);
  const base = { d: k < 1 ? main : p, fill: 'none', strokeLinejoin: 'round', strokeLinecap: 'round', pathLength: k < 1 ? 1000 : undefined, strokeDasharray: k < 1 ? `${1000 * k} 1000` : undefined } as const;
  const run = (o: number, len: number) => <path d={main} pathLength={1000} fill="none" stroke="#fff" strokeWidth={9 * w} strokeLinecap="round" strokeDasharray={`${len} ${1000 - len}`} strokeDashoffset={1000 - ((f * 13 + o) % 1000)} />;
  const ys = hero(n).rim.map((q) => q[1]), y0 = Math.min(...ys), y1 = Math.max(...ys), sy = y0 + (y1 - y0) * scan;
  return <g opacity={out}>
    <defs><filter id={`${id}b`} x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation={17 * w} /></filter><filter id={`${id}s`} x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation={6 * w} /></filter><clipPath id={`${id}o`}><path d={`M-900-900H2900V2000H-900Z${p}`} clipRule="evenodd" /></clipPath><clipPath id={`${id}c`}><path d={p} clipRule="evenodd" /></clipPath>
      <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={color} stopOpacity="0" /><stop offset="1" stopColor={color} stopOpacity="0.75" /></linearGradient></defs>
    <path d={p} fill={color} fillRule="evenodd" opacity={0.5 * flash} />
    {/* Quầng sáng chỉ tỏa ra ngoài, để da, áo và giày giữ nguyên màu thật */}
    <g clipPath={`url(#${id}o)`}><path {...base} stroke={color} strokeWidth={56 * w} filter={`url(#${id}b)`} opacity={0.75 + 0.25 * pulse} /><path {...base} stroke={color} strokeWidth={24 * w} filter={`url(#${id}s)`} /></g>
    <path {...base} stroke={color} strokeWidth={9.5 * w} />
    <path {...base} stroke="#fff" strokeWidth={3.2 * w} opacity={0.95} />
    {k >= 1 && <>{run(0, 70)}{run(500, 40)}</>}
    {scan >= 0 && scan <= 1 && <g clipPath={`url(#${id}c)`}><rect x={0} y={sy - 130} width={W} height={130} fill={`url(#${id}g)`} /><rect x={0} y={sy - 3} width={W} height={6} fill="#fff" /></g>}
  </g>;
};
/** Khung hình tối dần, riêng nhân vật chính giữ nguyên màu. */
export const Shot: React.FC<{ n: number; cam: Cam; dim?: number; ball?: boolean; back?: React.ReactNode; under?: React.ReactNode; children?: React.ReactNode }> = ({ n, cam, dim = 0, ball, back, under, children }) => {
  const img: React.CSSProperties = { position: 'absolute', left: 0, top: 0, width: W, height: H }, o = hero(n), svg = { ...img };
  const cut = OUT[String(Math.round(n))] ? bodyPath(n) : '', bright = `contrast(${1 + 0.08 * dim}) saturate(${1 + 0.12 * dim})`;
  return <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: '#000' }}><div style={{ position: 'absolute', width: W, height: H, transformOrigin: '0 0', transform: `translate(${W / 2 - cam.x * cam.z}px, ${H / 2 - cam.y * cam.z}px) scale(${cam.z})` }}>
    <Img src={clip(n)} style={{ ...img, filter: dim > 0.01 ? `brightness(${1 - 0.64 * dim}) saturate(${1 - 0.75 * dim})` : undefined }} />
    {back && <svg viewBox={`0 0 ${W} ${H}`} style={svg}>{back}</svg>}
    {under}
    {cut && (dim > 0.01 || back) && <Img src={clip(n)} style={{ ...img, clipPath: `path(evenodd, '${cut}')`, filter: bright }} />}
    {(dim > 0.01 || back) && ball && o.ball[0] > 0 && <Img src={clip(n)} style={{ ...img, clipPath: `path('${d(circle(o.ball, n > 600 ? 62 : 78))}')`, filter: bright }} />}
    <svg viewBox={`0 0 ${W} ${H}`} style={{ ...svg, overflow: 'visible' }}>{children}</svg>
  </div></div>;
};

const GLYPH = 'ABCDEFGHKLMNPRSTUVXY0123456789';
const decode = (t: string, s: number) => t.split('').map((c, i) => (s > i * 0.6 + 5 || c === ' ' ? c : s > i * 0.6 ? GLYPH[(i * 7 + Math.floor(s) * 5) % GLYPH.length] : ' ')).join('');
/** Chú thích khóa mục tiêu: khung ngắm thu vào, chớp hai nhịp, vòng đo quay, dây dẫn chạy tới bảng tên. Vẽ trong tọa độ màn hình. */
export const Lock: React.FC<{ p: P2; r?: number; s: number; f: number; text: string; sub?: string; dx: number; dy: number; color?: string; size?: number; out?: number }> = ({ p, r = 90, s, f, text, sub, dx, dy, color = C.left, size = 58, out = 1 }) => {
  if (s <= 0 || out <= 0) return null;
  const k = prog(s, 0, 11), q = r * (1 + 2.6 * (1 - k)), a = 50 * (1 - k), blink = s > 10 && s < 18 ? (Math.floor(s / 2) % 2 ? 0.25 : 1) : 1, g = q * 0.42, [x, y] = p;
  const w = Math.max(textW(text, size), sub ? textW(sub, size * 0.52, 600) : 0) + size * 1.2, h = size * (sub ? 2.35 : 1.6), right = dx >= 0, down = Math.abs(dx) < 1, vy = Math.sign(dy);
  const bx = Math.max(40, Math.min(W - 40 - w, down ? x - w / 2 : right ? x + dx : x + dx - w)), by = Math.max(60, Math.min(H - 90 - h, y + dy - h / 2)), ax = right ? bx : bx + w, ay = by + h / 2, dir = right ? 1 : -1;
  const sx = x + dir * r * 1.12, ex = ax - dir * 46, l = prog(s, 12, 21), b = prog(s, 18, 27), cut = 22, wave = prog(s, 10, 30);
  const box = `M${bx + cut} ${by}H${bx + w}V${by + h - cut}L${bx + w - cut} ${by + h}H${bx}V${by + cut}Z`;
  return <g opacity={out}>
    <defs><radialGradient id="lk" gradientUnits="userSpaceOnUse" cx={x} cy={y} r={r * 6}><stop offset="0.22" stopColor="#020B10" stopOpacity="0" /><stop offset="1" stopColor="#020B10" stopOpacity="0.55" /></radialGradient><clipPath id="lkc"><rect x={right ? bx : bx + w * (1 - b)} y={by - 8} width={w * b} height={h + 16} /></clipPath></defs>
    <rect width={W} height={H} fill="url(#lk)" opacity={k} />
    <g stroke={color} strokeWidth={2} opacity={0.5 * k}><path d={`M0 ${y}H${x - q * 1.35}M${x + q * 1.35} ${y}H${W}M${x} 0V${y - q * 1.35}M${x} ${y + q * 1.35}V${H}`} strokeDasharray="2 12" /></g>
    <g transform={`rotate(${a} ${x} ${y})`} opacity={blink} fill="none" strokeLinecap="square">{([[-1, -1], [1, -1], [1, 1], [-1, 1]] as const).map(([i, j], m) => <g key={m}><path d={`M${x + i * q} ${y + j * (q - g)}V${y + j * q}H${x + i * (q - g)}`} stroke="#02131A" strokeWidth={16} opacity={0.6} /><path d={`M${x + i * q} ${y + j * (q - g)}V${y + j * q}H${x + i * (q - g)}`} stroke={color} strokeWidth={8} /></g>)}</g>
    <g opacity={prog(s, 9, 15)} fill="none" stroke={color}><circle cx={x} cy={y} r={r * 0.8} strokeWidth={3} strokeDasharray={`${r * 0.9} ${r * 0.36}`} transform={`rotate(${f * 2.2} ${x} ${y})`} /><circle cx={x} cy={y} r={r * 1.2} strokeWidth={9} strokeDasharray="2 13" opacity={0.7} transform={`rotate(${-f * 1.1} ${x} ${y})`} /></g>
    {wave < 1 && <circle cx={x} cy={y} r={r * (1 + 1.6 * wave)} fill="none" stroke="#fff" strokeWidth={6 * (1 - wave)} opacity={s > 10 ? 1 - wave : 0} />}
    {l > 0 && <><path d={down ? `M${x} ${y + vy * r * 1.12}V${vy > 0 ? by : by + h}` : `M${sx} ${y}L${ex} ${ay}H${ax}`} pathLength={100} strokeDasharray={`${100 * l} 100`} fill="none" stroke={color} strokeWidth={5} strokeLinejoin="round" /><circle cx={down ? x : sx} cy={down ? y + vy * r * 1.12 : y} r={8} fill="#fff" /></>}
    {b > 0 && <g clipPath="url(#lkc)"><path d={box} fill="#03141B" fillOpacity={0.93} stroke={color} strokeWidth={4} /><rect x={right ? bx : bx + w - 10} y={by + cut} width={10} height={h - 2 * cut} fill={color} />
      {Array.from({ length: 5 }, (_, i) => <rect key={i} x={bx + w - 34 - i * 15} y={by + 11} width={9} height={5} fill={color} opacity={(Math.floor(f / 4) + i) % 5 < 3 ? 1 : 0.25} />)}
      <T x={bx + w / 2} y={by + size * 1.18} size={size} weight={900} anchor="middle">{decode(text, s - 19)}</T>{sub && <T x={bx + w / 2} y={by + size * 1.98} size={size * 0.52} weight={700} anchor="middle" color={color}>{sub}</T>}</g>}
  </g>;
};
/** Chữ thốt lên ở hook: đập vào, tách màu trong vài khung rồi đứng yên. */
export const Shout: React.FC<{ x: number; y: number; s: number; children: string; size: number; color?: string; anchor?: 'start' | 'middle' }> = ({ x, y, s, children, size, color = '#fff', anchor = 'middle' }) => {
  if (s <= 0) return null;
  const k = prog(s, 0, 7), z = 1 + 0.9 * (1 - k), j = 16 * Math.exp(-s / 4);
  // Lúc phóng to vẫn nằm trọn trong khung
  const hw = Math.min(W / 2 - 20, (textW(children, size, 900) / 2 + 16) * z), cx = anchor === 'middle' ? Math.max(20 + hw, Math.min(W - 20 - hw, x)) : x;
  return <g transform={`translate(${cx + (s < 9 ? Math.sin(s * 9) * j * 0.4 : 0)} ${y}) scale(${z})`} opacity={prog(s, 0, 3)}>
    {j > 0.6 && <><T x={-j} y={0} size={size} weight={900} anchor={anchor} color={HOT} opacity={0.8}>{children}</T><T x={j} y={0} size={size} weight={900} anchor={anchor} color={NEO} opacity={0.8}>{children}</T></>}
    <T x={0} y={0} size={size} weight={900} anchor={anchor} color={color} halo>{children}</T></g>;
};
export const pt = (c: Cam, p: P2) => toScreen(c, p);
