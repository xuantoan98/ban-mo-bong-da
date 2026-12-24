import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Arrow, T } from '../../cu-sut-phat-roberto-carlos-1997/remotion/field';
import { Plate, popAt } from '../../cu-sut-phat-roberto-carlos-1997/remotion/ui';
import { prog as prog0 } from '../../cu-sut-phat-roberto-carlos-1997/remotion/theme';
import { C, Foot, Footage, Screen, Sfx, Studio, Voice, d, line, mid, toScreen, type Cam, type P2 } from './kit';
import { FULL, HOT, Lock, NEO, Neon, Shot, Shout, clip, kroos, pushIn, safe } from './tech';
import type { Cue } from './timeline';
import { KICK, ball3, covered, proj, proj2, shade, who, type Name } from './geo';

export const prog = (x: number, a: number, b: number, e?: (n: number) => number) => prog0(((x - a) / (b - a)) * 1000, 0, 1000, e);
/** f: khung trong phần; s: kể từ đầu câu; u: tiến độ 0..1 cả câu và khoảng nghỉ; at(k): số khung kể từ khi đọc tới tỉ lệ k của câu. */
export type Ctx = { f: number; s: number; u: number; c: Cue; at: (k: number) => number };
export type Scene = (p: Ctx) => React.ReactNode;
export const EARLY = 5;
export const Play: React.FC<{ cues: Cue[]; list: Scene[]; dur: number }> = ({ cues, list, dur }) => {
  if (list.length !== cues.length) throw new Error(`${cues[0].id}: ${list.length} cảnh, ${cues.length} câu`);
  const f = useCurrentFrame(), i = Math.max(0, cues.reduce((a, c, j) => (f >= c.from - EARLY ? j : a), 0)), c = cues[i], end = i + 1 < cues.length ? cues[i + 1].from - EARLY : dur;
  return <>{list[i]({ f, c, s: f - c.from + EARLY, u: Math.max(0, Math.min(1, (f - c.from + EARLY) / (end - c.from + EARLY))), at: (k) => f - mid(c, k) })}</>;
};
/** Tiếng động: [câu thứ mấy (từ 0), tỉ lệ trong câu (-1 = lúc vào cảnh), tên, âm lượng]. */
export type Fx = [number, number, string, number];
export const Track: React.FC<{ cues: Cue[]; fx: Fx[] }> = ({ cues, fx }) => <><Voice cues={cues} />{fx.map(([i, k, name, v], j) => <Sfx key={j} at={k < 0 ? cues[i].from - EARLY : mid(cues[i], k)} name={name} volume={v} />)}</>;

/** Vai của màu: Kroos xanh neon, bóng và góc sút vàng, Thụy Điển trắng ngà, Olsen cam nhạt, che chắn và cảnh báo đỏ cam. */
export { NEO, HOT, FULL, Lock, Neon, Shout, T, Arrow, Plate, clip, kroos, pushIn, safe };
export const GOLD = '#FFC83D', SWE = C.chalk, GK = '#FF9E5E', WARN = HOT, DIM = C.chalkDim;
export const EST = 'Đo từ hình truyền hình theo vạch sân, có thể lệch vài chục phân', MODEL = 'Mô hình đường bay của chúng tôi, khớp với hai góc máy; chỉ gần đúng', DRAWN = 'Minh họa';
export const frac = (x: number, a: number, b: number) => Math.max(0, Math.min(1, (x - a) / (b - a)));
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
export const vn = (x: number, n = 1) => x.toFixed(n).replace('.', ',');
export const range = (a: number, b: number, n = 30) => Array.from({ length: n }, (_, i) => a + ((b - a) * i) / (n - 1));
export const lin = (x: number) => x;
export const poly = (p: P2[]) => `${line(p)}Z`;

/* ---------- Hình thật ---------- */
const foot = (note?: string) => <Foot>{note ? `Tư liệu trận đấu: FIFA. ${note}` : 'Tư liệu trận đấu: FIFA'}</Foot>;
export const FIT: Cam = { x: 958, y: 620, z: FULL };
export type Q = (p: number[]) => P2;
/** Góc rộng 45-176; q chiếu tọa độ mét lên màn hình. live: máy quay bám một điểm trên sân. */
export const live = (n: number, z: number, p: number[], dx = 0, dy = 0): Cam => { const q = proj(n, [p[0], p[1], p[2] ?? 0.9]); return safe({ x: q[0] + dx / z, y: q[1] + dy / z, z }); };
export const Wide: React.FC<{ n: number; cam: Cam; dim?: number; under?: (q: Q) => React.ReactNode; over?: (q: Q, z: number) => React.ReactNode; note?: string }> = ({ n: r, cam, dim = 0, over, note }) => { const n = Math.round(r), c = safe(cam); return <><Footage n={n} cam={c} dim={dim} /><Screen>{over?.((p) => toScreen(c, proj(n, p)), c.z)}</Screen>{foot(note)}</>; };
/** Góc sau lưng 260-290, chiếu được tọa độ mét. */
export const Back: React.FC<{ n: number; cam: Cam; dim?: number; over?: (q: Q, z: number) => React.ReactNode; note?: string }> = ({ n: r, cam, dim = 0, over, note }) => { const n = Math.round(r), c = safe(cam); return <><Footage n={n} cam={c} dim={dim} /><Screen>{over?.((p) => toScreen(c, proj2(n, p)), c.z)}</Screen>{foot(note)}</>; };
export const Slow: React.FC<{ n: number; cam?: Cam; dim?: number; over?: (q: (p: P2) => P2, z: number) => React.ReactNode; note?: string }> = ({ n, cam = FIT, dim = 0, over, note }) => { const c = safe(cam); return <><Footage n={Math.round(n)} cam={c} dim={dim} /><Screen>{over?.((p) => toScreen(c, p), c.z)}</Screen>{foot(note)}</>; };
/** Kroos có viền neon, khung 246-263. s: số khung kể từ lúc viền bật. g vẽ trong tọa độ ảnh, back vẽ sau lưng Kroos. */
export const Hero: React.FC<{ n: number; cam?: Cam; s: number; f: number; dim?: number; scan?: number; back?: React.ReactNode; g?: React.ReactNode; over?: (q: (p: P2) => P2, q3: Q, z: number) => React.ReactNode; note?: string }> = ({ n: r, cam = FIT, s, f, dim = 1, scan, back, g, over, note }) => { const n = Math.round(r), c = safe(cam); return <><Shot n={n} cam={c} dim={dim * prog(s, 0, 8)} ball back={back}>{g}<Neon n={n} s={s} f={f} z={c.z} scan={scan} /></Shot><Screen>{over?.((p) => toScreen(c, p), (p) => toScreen(c, proj2(n, p)), c.z)}</Screen>{foot(note)}</>; };
export const Flash: React.FC<{ s: number; o?: number; k?: number }> = ({ s, o = 0.7, k = 3 }) => s < 0 || s > 20 ? null : <AbsoluteFill style={{ background: '#fff', opacity: o * Math.exp(-s / k) }} />;

export const Trail: React.FC<{ pts: P2[]; color?: string; w?: number; ball?: number; dash?: boolean }> = ({ pts, color = GOLD, w = 7, ball = 0, dash }) => { if (pts.length < 2) return null; const e = pts[pts.length - 1]; return <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={line(pts)} stroke={color} strokeWidth={w * 3} opacity={0.22} /><path d={line(pts)} stroke={color} strokeWidth={w} strokeDasharray={dash ? '4 20' : undefined} />{ball > 0 && <circle cx={e[0]} cy={e[1]} r={ball} stroke={color} strokeWidth={6} />}</g>; };
export const Ring: React.FC<{ p: P2; r?: number; s: number; color?: string; name?: string; f?: number; dy?: number }> = ({ p, r = 60, s, color = NEO, name, f = 0, dy = 0 }) => s <= 0 ? null : <g opacity={prog(s, 0, 7)}><ellipse cx={p[0]} cy={p[1]} rx={r * (1 + 1.4 * (1 - prog(s, 0, 10)))} ry={r * 0.36} fill={color} fillOpacity={0.14} stroke={color} strokeWidth={7} /><ellipse cx={p[0]} cy={p[1]} rx={r * 1.35} ry={r * 0.49} fill="none" stroke={color} strokeWidth={4} strokeDasharray="14 12" strokeDashoffset={-f * 1.4} opacity={0.8} />{name && <T x={p[0]} y={p[1] + r * 0.4 + 50 + dy} size={42} weight={900} anchor="middle" color={color} halo>{name}</T>}</g>;
export const Dist: React.FC<{ a: P2; b: P2; k: number; text: string; color?: string; dy?: number; dx?: number; size?: number; dash?: boolean }> = ({ a, b, k, text, color = GOLD, dy = 70, dx = 0, size = 60, dash }) => k <= 0 ? null : <g><line x1={a[0]} y1={a[1]} x2={a[0] + (b[0] - a[0]) * k} y2={a[1] + (b[1] - a[1]) * k} stroke={color} strokeWidth={9} strokeLinecap="round" strokeDasharray={dash ? '4 20' : undefined} /><circle cx={a[0]} cy={a[1]} r={11} fill={color} />{k >= 1 && <circle cx={b[0]} cy={b[1]} r={11} fill={color} />}<T x={(a[0] + b[0]) / 2 + dx} y={(a[1] + b[1]) / 2 + dy} size={size} weight={900} anchor="middle" color={color} halo opacity={k}>{text}</T></g>;
export const Clock: React.FC<{ x: number; y: number; t: number; s: number; label?: string; color?: string; size?: number; d?: number }> = ({ x, y, t, s, label, color = GOLD, size = 120, d: n = 1 }) => { const h = Math.max(size * 1.75, (label ?? '').length * size * 0.085); return s <= 0 ? null : <g opacity={prog(s, 0, 8)}><path d={`M${x - h + 22} ${y - size}H${x + h}V${y + size * (label ? 0.78 : 0.32) - 22}L${x + h - 22} ${y + size * (label ? 0.78 : 0.32)}H${x - h}V${y - size + 22}Z`} fill="#03141B" opacity={0.92} stroke={color} strokeWidth={4} /><T x={x} y={y} size={size} weight={900} anchor="middle" color={color}>{`${vn(t, n)} s`}</T>{label && <T x={x} y={y + size * 0.54} size={size * 0.28} weight={600} anchor="middle" color={DIM}>{label}</T>}</g>; };
export const Big: React.FC<{ x?: number; y: number; s: number; children: React.ReactNode; color?: string; size?: number; anchor?: 'start' | 'middle' | 'end' }> = ({ x = 960, y, s, children, color = GOLD, size = 110, anchor = 'middle' }) => s <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${popAt(s)})`}><T x={0} y={0} size={size} weight={900} anchor={anchor} color={color} halo>{children}</T></g>;

/* ---------- Mô phỏng ---------- */
export const Sim: React.FC<{ children: React.ReactNode; note?: string }> = ({ children, note = EST }) => <><Studio>{children}</Studio><Foot>{note}</Foot></>;
/** Sân nhìn từ trên, khung thành ở trên cùng, cánh của Kroos bên trái: cùng phía với góc quay sau lưng. */
export type V = { S: number; CX: number; TY: number };
export const NEAR: V = { S: 58, CX: 1500, TY: 225 }, FAR: V = { S: 43, CX: 1100, TY: 330 }, GOAL: V = { S: 100, CX: 1150, TY: 300 };
export const M = (v: V, p: number[]): P2 => [v.CX - p[0] * v.S, v.TY + p[1] * v.S];
export const Pitch: React.FC<{ v?: V; children?: React.ReactNode; note?: string; dark?: number }> = ({ v = NEAR, children, note, dark = 0 }) => { const box = (x: number, y: number) => `M${M(v, [-x, 0]).join(' ')}L${M(v, [-x, y]).join(' ')}L${M(v, [x, y]).join(' ')}L${M(v, [x, 0]).join(' ')}`, L = 3.66 * v.S;
  return <Sim note={note}><rect width={1920} height={1080} fill="#1E5A34" opacity={0.72} />{range(0, 9, 10).map((i) => <rect key={i} x={0} y={v.TY + (2 * i) * 5.5 * v.S} width={1920} height={5.5 * v.S} fill="#fff" opacity={0.03} />)}{dark > 0 && <rect width={1920} height={1080} fill="#020B10" opacity={dark} />}
    <g fill="none" stroke={C.chalk} strokeWidth={4} opacity={0.75}><path d={`M0 ${v.TY}H1920${box(20.16, 16.5)}${box(9.16, 5.5)}`} /></g><rect x={v.CX - L} y={v.TY - 1.6 * v.S} width={2 * L} height={1.6 * v.S} fill="#fff" fillOpacity={0.08} stroke="#fff" strokeWidth={7} />{children}</Sim>; };
export const Man: React.FC<{ v?: V; p: number[]; name?: string; color?: string; dx?: number; dy?: number; o?: number; size?: number; f?: number; r?: number }> = ({ v = NEAR, p, name, color = NEO, dx = 34, dy = 12, o = 1, size = 38, f, r = 20 }) => { const q = M(v, p); return <g opacity={o}>{f !== undefined && <circle cx={q[0]} cy={q[1]} r={r + 14 + 5 * Math.sin(f / 5)} fill={color} opacity={0.25} />}<circle cx={q[0]} cy={q[1]} r={r} fill={color} stroke={C.ink} strokeWidth={4} />{name && <T x={q[0] + dx} y={q[1] + dy} size={size} weight={800} color={color} anchor={dx < 0 ? 'end' : dx === 0 ? 'middle' : 'start'} halo>{name}</T>}</g>; };
export const BallDot: React.FC<{ p: P2; r?: number; f?: number }> = ({ p, r = 13, f = 0 }) => <g><circle cx={p[0]} cy={p[1]} r={r * (2 + 0.25 * Math.sin(f / 5))} fill={GOLD} opacity={0.28} /><circle cx={p[0]} cy={p[1]} r={r} fill="#fff" stroke={GOLD} strokeWidth={5} /></g>;
/** Quả bóng là ngọn đèn: quạt sáng tới khung thành, mỗi người trong rào đổ một vệt bóng. k: độ mở quạt; kd, kl: vệt của Durmaz, Larsson. */
export const Lamp: React.FC<{ v?: V; b: number[]; men: number[][]; ks?: number[]; k?: number; bar?: boolean }> = ({ v = NEAR, b, men, ks = [1, 1], k = 1, bar = true }) => { const B = M(v, b), y = 0, half = 3.66 * k, y1 = -1.6;
  return <g><defs><radialGradient id="lamp" gradientUnits="userSpaceOnUse" cx={B[0]} cy={B[1]} r={26 * v.S}><stop offset="0" stopColor={GOLD} stopOpacity="0.85" /><stop offset="1" stopColor={GOLD} stopOpacity="0.28" /></radialGradient></defs>
    <path d={poly([B, M(v, [half, y]), M(v, [-half, y])])} fill="url(#lamp)" />
    {men.map((p, i) => { const g = ks[i] ?? 1; if (g <= 0) return null; const [l, r] = shade(b, p, y1), L = Math.hypot(p[0] - b[0], p[1] - b[1]), n = [-(p[1] - b[1]) / L, (p[0] - b[0]) / L], a = [p[0] + n[0] * 0.27, p[1] + n[1] * 0.27], c = [p[0] - n[0] * 0.27, p[1] - n[1] * 0.27], end = [mix(p[0], (l + r) / 2, g), mix(p[1], y1, g)], w = ((r - l) / 2) * g + 0.27 * (1 - g), first = a[0] > c[0] ? a : c, last = a[0] > c[0] ? c : a; return <path key={i} d={poly([M(v, first), M(v, [end[0] + w, end[1]]), M(v, [end[0] - w, end[1]]), M(v, last)])} fill="#160505" opacity={0.72} stroke={WARN} strokeWidth={3} strokeOpacity={0.7} />; })}
    {bar && k >= 1 && <><path d={line([M(v, [3.66, y]), M(v, [-3.66, y])])} stroke={GOLD} strokeWidth={18} />{men.map((p, i) => { const [l, r] = shade(b, p), a = Math.max(-3.66, l), c = Math.min(3.66, r); return c > a && (ks[i] ?? 1) > 0.95 ? <path key={i} d={line([M(v, [a, y]), M(v, [c, y])])} stroke={WARN} strokeWidth={18} /> : null; })}</>}
  </g>; };
/** Đồng hồ phần trăm bị che. */
export const Cover: React.FC<{ x: number; y: number; k: number; s: number; color?: string; label?: string }> = ({ x, y, k, s, color = WARN, label = 'khung thành bị che' }) => s <= 0 ? null : <g opacity={prog(s, 0, 8)}><T x={x} y={y} size={130} weight={900} color={color} anchor="middle" halo>{`${Math.round(k * 100)}%`}</T><T x={x} y={y + 52} size={38} weight={700} anchor="middle" halo>{label}</T><rect x={x - 200} y={y + 78} width={400} height={22} rx={11} fill={GOLD} /><rect x={x - 200} y={y + 78} width={400 * k} height={22} rx={11} fill={color} /></g>;
export const wall = (n: number): number[][] => [who('durmaz', n), who('larsson', n)];
export const cover = (nb: number, nw = nb) => covered(ball3(nb), wall(nw));
export const flat = (v: V, a: number, b: number): P2[] => range(a, Math.max(a + 0.01, b)).map((n) => M(v, ball3(n)));
export const run = (v: V, w: Name, a: number, b: number): P2[] => range(a, Math.max(a + 0.01, b)).map((n) => M(v, who(w, n)));
/** Bốn người, đủ tên. */
export const Four: React.FC<{ v?: V; n: number; f: number; names?: boolean; keeper?: boolean; mates?: boolean }> = ({ v = NEAR, n, f, names = true, keeper = true, mates = true }) => <>{mates && <><Man v={v} p={who('kroos', n)} color={NEO} name={names ? 'Kroos' : undefined} dx={-30} dy={-10} f={f} /><Man v={v} p={who('reus', n)} color="#BFE9FF" name={names ? 'Reus' : undefined} dx={0} dy={66} /></>}<Man v={v} p={who('durmaz', n)} color={SWE} name={names ? 'Durmaz' : undefined} dx={0} dy={-34} /><Man v={v} p={who('larsson', n)} color={SWE} name={names ? 'Larsson' : undefined} dx={32} dy={34} />{keeper && <Man v={v} p={who('olsen', n)} color={GK} name={names ? 'Olsen' : undefined} dx={-30} dy={40} />}</>;
export const Stick: React.FC<{ x: number; y: number; h: number; color: string; name?: string; arms?: 'down' | 'up' | 'out' | 'front'; o?: number; step?: number; dir?: number }> = ({ x, y, h, color, name, arms = 'down', o = 1, step = 0, dir = 1 }) => { const l = 0.13 + 0.09 * Math.sin(step), A = { up: `M${x - h * 0.12} ${y - h * 1.34}L${x} ${y - h * 0.78}L${x + h * 0.12} ${y - h * 1.34}`, down: `M${x - h * 0.16} ${y - h * 0.5}L${x} ${y - h * 0.76}L${x + h * 0.16} ${y - h * 0.5}`, out: `M${x - h * 0.36} ${y - h * 0.72}L${x} ${y - h * 0.76}L${x + h * 0.36} ${y - h * 0.72}`, front: `M${x} ${y - h * 0.76}L${x + dir * h * 0.36} ${y - h * 0.72}` }[arms]; return <g opacity={o}><g stroke={color} strokeWidth={h * 0.07} strokeLinecap="round" strokeLinejoin="round" fill="none"><circle cx={x} cy={y - h * 0.91} r={h * 0.075} fill={color} /><path d={`M${x} ${y - h * 0.8}V${y - h * 0.45}L${x - h * l} ${y}M${x} ${y - h * 0.45}L${x + h * l} ${y}`} /><path d={A} /></g>{name && <T x={x} y={y + 56} size={38} weight={800} anchor="middle" color={color}>{name}</T>}</g>; };
/** Khung thành nhìn thẳng từ phía người sút: cột gần bên trái, cột xa bên phải. g(x, z) đổi mét sang màn hình. */
export const GP = { cx: 960, y: 830, px: 190 };
export const g2 = (x: number, z: number): P2 => [GP.cx - x * GP.px, GP.y - z * GP.px];
export const GoalFront: React.FC = () => { const [w, h] = [3.72 * GP.px, 2.5 * GP.px]; return <g><rect x={0} y={GP.y} width={1920} height={1080 - GP.y} fill="#1E5A34" opacity={0.7} /><g stroke="#fff" strokeWidth={2} opacity={0.18}>{range(-w, w, 25).map((q) => <line key={q} x1={GP.cx + q} x2={GP.cx + q} y1={GP.y - h} y2={GP.y} />)}{range(0, h, 9).map((q) => <line key={q} x1={GP.cx - w} x2={GP.cx + w} y1={GP.y - q} y2={GP.y - q} />)}</g><path d={`M${GP.cx - w} ${GP.y}V${GP.y - h}H${GP.cx + w}V${GP.y}`} fill="none" stroke="#fff" strokeWidth={0.12 * GP.px} /><T x={GP.cx - w} y={GP.y + 50} size={34} weight={700} anchor="middle" color={DIM}>cột gần</T><T x={GP.cx + w} y={GP.y + 50} size={34} weight={700} anchor="middle" color={DIM}>cột xa</T></g>; };
/** Tua lại trọn bàn thắng ở tốc độ thật: khung 50 tương ứng s = 0. */
export const KICKS = Math.round(KICK) - 50, NETS = 71;
export const Goal: React.FC<{ s: number }> = ({ s }) => {
  const n = 50 + s, p = (m: number, z = FULL + 0.01, x = 958, y = 620) => <Footage n={Math.round(m)} cam={safe({ x, y, z })} />;
  if (n < 140) return p(Math.max(0, n), FULL + 0.22 * prog(n, 45, 84) + (s >= KICKS ? 0.07 * Math.exp(-(s - KICKS) / 6) : 0), mix(958, 760, prog(n, 45, 84)), 600);
  if (n < 175) return p(384 + n - 140);
  if (n < 230) return p(182 + n - 175);
  return p(Math.min(538, 424 + n - 230));
};
export const Beats: React.FC<{ at: number; roar?: number }> = ({ at: a, roar = 0.55 }) => <><Sfx at={a + 6} name="kick" volume={0.45} /><Sfx at={a + KICKS} name="kick" volume={0.9} /><Sfx at={a + NETS} name="net" volume={0.6} /><Sfx at={a + NETS + 2} name="roar" volume={roar} /><Sfx at={a + 180} name="roar" volume={roar * 0.7} /></>;
export { d, line };
