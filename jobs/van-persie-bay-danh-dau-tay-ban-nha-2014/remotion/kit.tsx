import React from 'react';
import { AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile } from 'remotion';
import { T } from '../../cu-sut-phat-roberto-carlos-1997/remotion/field';
import { C as Base, H, W, prog } from '../../cu-sut-phat-roberto-carlos-1997/remotion/theme';
import outline from './outline.json';
import track from './ball.json';
import { SLUG, VOICE, type Cue } from './timeline';
import { Arrow } from '../../cu-sut-phat-roberto-carlos-1997/remotion/field';

/** Mỗi màu một vai suốt video; ghi vai của từng màu vào 01-brief.md. */
export const C = { ...Base, left: Base.spin, right: Base.air };
export type P2 = [number, number];
const KEYS = Object.keys(outline).map(Number), FIRST = Math.min(...KEYS), LAST = Math.max(...KEYS); // khoảng khung hình có đường bao
type Out = { body: P2[]; left: P2[]; right: P2[]; L: P2[]; R: P2[]; hip: P2 };
const OUT = outline as unknown as Record<string, Out>;
const cl = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
export const at = (n: number): Out => OUT[String(cl(Math.round(n), FIRST, LAST))];
/** Vị trí hông nội suy mượt, dùng cho máy quay. */
export const hipAt = (n: number): P2 => {
  const m = cl(n, FIRST, LAST), a = at(Math.floor(m)).hip, b = at(Math.ceil(m)).hip, k = m - Math.floor(m);
  return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
};
export const kf = (f: number, pts: [number, number][]) => {
  const p = pts.filter((q, i) => i === 0 || q[0] > pts[i - 1][0]);
  return interpolate(f, p.map((q) => q[0]), p.map((q) => q[1]), { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
};
export const smooth = (f: number, a: number, b: number, x: number, y: number) => x + (y - x) * prog(f, a, b);
export const d = (pts: P2[]) => (pts.length ? `M${pts.map((p) => p.join(' ')).join('L')}Z` : '');

/** Máy quay trên khung hình: tâm (x, y) và độ phóng z. */
export type Cam = { x: number; y: number; z: number; ok?: boolean };
/** Footage người dùng cung cấp 23/12/2026 (1920x908 sau khi bỏ dải đen) nằm ở đâu trên hệ tọa độ 1920x1080 của mọi phép đo.
 *  Đo bằng so khớp với bản cũ: cùng số khung, phóng 1,002 lần, dịch lên 65,9 px, mất 153 px phía trên và 21 px phía dưới. */
export const PIC = { left: 1.9, top: 152.9, width: 1916.2, height: 905.7 };
const RIGHT = PIC.left + PIC.width, BOTTOM = PIC.top + PIC.height, FILL = H / (PIC.height - 1);
/** Máy quay luôn nằm trọn trong phần có hình: độ phóng 1 thành vừa kín khung, từ 1,6 trở lên giữ nguyên. */
export const fit = (c: Cam): Cam => {
  if (c.ok) return c;
  const z = Math.max(FILL, c.z < 1.6 ? FILL + ((c.z - 1) * (1.6 - FILL)) / 0.6 : c.z);
  return { ok: true, z, x: cl(c.x, PIC.left + 0.5 + W / 2 / z, RIGHT - 0.5 - W / 2 / z), y: cl(c.y, PIC.top + 0.5 + H / 2 / z, BOTTOM - 0.5 - H / 2 / z) };
};
export const toScreen = (raw: Cam, p: P2): P2 => { const c = fit(raw); return [(p[0] - c.x) * c.z + W / 2, (p[1] - c.y) * c.z + H / 2]; };
const src = (n: number) => staticFile(`jobs/${SLUG}/clip/${String(Math.round(n)).padStart(4, '0')}.jpg`);

/** Khung hình thật; dim 0..1 làm tối và rút màu nền, chỉ chừa phần trong keep. */
export const Footage: React.FC<{ n: number; cam: Cam; dim?: number; keep?: P2[][]; blend?: boolean; children?: React.ReactNode }> = ({ n: raw, cam: want, dim = 0, keep = [], blend, children }) => {
  const n = blend ? Math.floor(raw) : raw, mix = blend ? raw - n : 0, cam = fit(want);
  const img: React.CSSProperties = { position: 'absolute', maxWidth: 'none', ...PIC };
  return (
    <AbsoluteFill style={{ background: C.night, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', width: W, height: H, transformOrigin: '0 0', transform: `translate(${W / 2 - cam.x * cam.z}px, ${H / 2 - cam.y * cam.z}px) scale(${cam.z})` }}>
        <Img src={src(n)} style={{ ...img, filter: dim > 0.01 ? `brightness(${1 - 0.74 * dim}) saturate(${1 - 0.8 * dim})` : undefined }} />
        {mix > 0.02 && <Img src={src(n + 1)} style={{ ...img, opacity: mix, filter: dim > 0.01 ? `brightness(${1 - 0.74 * dim}) saturate(${1 - 0.8 * dim})` : undefined }} />}
        {dim > 0.01 && keep.map((k, i) => (k.length ? <div key={i} style={{ position: 'absolute', left: 0, top: 0, width: W, height: H, clipPath: `path('${d(k)}')` }}><Img src={src(n)} style={{ ...img, filter: `brightness(${1 + 0.04 * dim}) saturate(${1 + 0.05 * dim})` }} /></div> : null))}
        <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: 'absolute', left: 0, top: 0 }}>{children}</svg>
      </div>
    </AbsoluteFill>
  );
};

/** Viền sáng chạy dọc đường bao thật. s = số khung hình kể từ lúc được gọi. */
export const Glow: React.FC<{ pts: P2[]; s: number; color?: string; z?: number; out?: number; len?: number; light?: boolean }> = ({ pts, s, color = C.left, z = 1, out = 1, len = 22, light = true }) => {
  if (s <= 0 || out <= 0 || !pts.length) return null;
  const k = prog(s, 0, len), flash = s > len ? Math.exp(-(s - len) / 8) : 0, w = 1 / z, pulse = 0.5 + 0.5 * Math.sin(s / 8);
  const p = { d: d(pts), pathLength: 1000, fill: 'none', stroke: color, strokeLinejoin: 'round', strokeLinecap: 'round', strokeDasharray: k < 1 ? `${1000 * k} 1000` : undefined } as const;
  return (
    <g opacity={out}>
      <path d={p.d} fill={color} opacity={0.35 * flash} />
      <path {...p} strokeWidth={34 * w} opacity={0.1 + 0.05 * pulse + 0.2 * flash} />
      <path {...p} strokeWidth={17 * w} opacity={0.24 + 0.08 * pulse + 0.3 * flash} />
      <path {...p} strokeWidth={5.5 * w} />
      {light && k >= 1 && <path {...p} stroke="#fff" strokeWidth={5.5 * w} strokeDasharray="60 940" strokeDashoffset={1000 - ((s * 11) % 1000)} />}
    </g>
  );
};

/* ---------- Mô phỏng: cùng dáng người, lấy từ đường bao trong video ---------- */
export const Studio: React.FC<{ children: React.ReactNode; opacity?: number }> = ({ children, opacity = 1 }) => (
  <AbsoluteFill style={{ opacity }}>
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="st" cx="0.5" cy="0.5" r="0.72"><stop offset="0" stopColor="#164453" /><stop offset="0.55" stopColor="#0B2530" /><stop offset="1" stopColor={C.night} /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#st)" />
      {children}
    </svg>
  </AbsoluteFill>
);
export const camT = (c: Cam) => `translate(${W / 2 - c.x * c.z} ${H / 2 - c.y * c.z}) scale(${c.z})`;
export const Figure: React.FC<{ n: number; z: number; l?: number; r?: number; solid?: number }> = ({ n, z, l = 1, r = 1, solid = 1 }) => {
  const o = at(n), w = 1 / z;
  return (
    <g strokeLinejoin="round">
      <path d={d(o.body)} fill="#0D3140" fillOpacity={solid} stroke={C.chalkDim} strokeWidth={3 * w} />
      {([[o.right, C.right, r], [o.left, C.left, l]] as const).map(([p, c, k], i) => (
        <g key={i} opacity={k}>
          <path d={d(p)} fill="none" stroke={c} strokeWidth={22 * w} opacity={0.16} />
          <path d={d(p)} fill={c} fillOpacity={0.4 * solid} stroke={c} strokeWidth={5 * w} />
        </g>
      ))}
    </g>
  );
};
/** Thanh lượng xoay: tổng không đổi sau khi khóa, chỉ chia lại giữa hai chân. */
export const SpinBar: React.FC<{ fill: number; share: number; lock?: number; opacity?: number; names?: [string, string] }> = ({ fill, share, lock = 0, opacity = 1, names = ['Chân trái', 'Chân phải'] }) => {
  const x = 460, w = 1000, y = 118, h = 46, a = w * fill * (1 - share), b = w * fill * share;
  return (
    <g opacity={opacity}>
      <T x={W / 2} y={92} size={34} weight={800} anchor="middle">LƯỢNG XOAY <tspan fontWeight={500} fontSize={26} fill={C.chalkDim}>(minh họa, không theo tỉ lệ)</tspan></T>
      <rect x={x - 6} y={y - 6} width={w + 12} height={h + 12} rx={14} fill="none" stroke={lock > 0 ? C.chalk : C.chalkDim} strokeWidth={3 + 3 * lock} />
      <rect x={x} y={y} width={a} height={h} rx={9} fill={C.left} />
      <rect x={x + a} y={y} width={b} height={h} rx={9} fill={C.right} />
      {a > 230 && <T x={x + a / 2} y={y + 33} size={28} weight={800} anchor="middle" color={C.ink}>{names[0]}</T>}
      {b > 230 && <T x={x + a + b / 2} y={y + 33} size={28} weight={800} anchor="middle" color={C.ink}>{names[1]}</T>}
      {lock > 0 && <g transform={`translate(${x + w + 52} ${y + 24}) scale(${lock})`}><path d="M-13 -6V-16A13 13 0 0 1 13 -16V-6" fill="none" stroke={C.chalk} strokeWidth={6} /><rect x={-21} y={-7} width={42} height={33} rx={6} fill={C.chalk} /></g>}
    </g>
  );
};
/** Dòng nguồn trên mọi cảnh có footage. */
export const SRC = 'Tư liệu trận đấu: FIFA World Cup 2014';
/** Dòng "BẢN NHÁP NỘI BỘ": chỉ tắt khi người dùng yêu cầu. */
const DRAFT = false;
export const Foot: React.FC<{ sim?: boolean; children?: string }> = ({ sim, children }) => (
  <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
    <T x={56} y={H - 34} size={24} weight={600} color={C.chalkDim} halo>{children ?? (sim ? 'Mô phỏng minh họa, dáng người lấy từ video' : SRC)}</T>
    {DRAFT && <T x={W - 56} y={H - 34} size={24} weight={800} color={C.force} anchor="end" halo>BẢN NHÁP NỘI BỘ, chưa có giấy phép footage</T>}
  </svg></AbsoluteFill>
);
export const Screen: React.FC<{ children: React.ReactNode }> = ({ children }) => <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
export const Sfx: React.FC<{ at: number; name: string; volume?: number; dur?: number }> = ({ at: a, name, volume = 0.5, dur = 120 }) => <Sequence from={Math.round(a)} durationInFrames={Math.max(1, Math.round(dur))} layout="none"><Audio src={staticFile(`jobs/${SLUG}/audio/sfx/${name}.wav`)} volume={volume} /></Sequence>;
export const Voice: React.FC<{ cues: Cue[] }> = ({ cues }) => <>{cues.filter((c) => VOICE[c.id]).map((c) => <Sequence key={c.id} from={c.from} layout="none" name={c.id}><Audio src={staticFile(`jobs/${SLUG}/audio/voice/${c.id}.wav`)} /></Sequence>)}</>;

/* ---------- Dữ liệu đo từ video: bóng, độ trôi máy quay ---------- */
const BALL = track.ball as unknown as Record<string, P2>, PAN = track.pan as unknown as Record<string, P2>;
export const ballAt = (n: number): P2 => { const m = cl(n, FIRST, LAST), a = BALL[String(Math.floor(m))], b = BALL[String(Math.ceil(m))], k = m - Math.floor(m); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; };
/** Một điểm cố định ngoài sân, thấy ở khung a, nằm ở đâu trên khung b. */
export const carry = (p: P2, a: number, b: number): P2 => { const A = PAN[String(cl(Math.round(a), FIRST, LAST))], B = PAN[String(cl(Math.round(b), FIRST, LAST))]; return [p[0] - A[0] + B[0], p[1] - A[1] + B[1]]; };
export const circle = (c: P2, r: number): P2[] => Array.from({ length: 28 }, (_, i) => [c[0] + r * Math.cos((i * Math.PI) / 14), c[1] + r * Math.sin((i * Math.PI) / 14)]);
export const line = (p: P2[]) => `M${p.map((q) => q.join(' ')).join('L')}`;
export const rotate = (p: P2[], c: P2, deg: number): P2[] => { const a = (deg * Math.PI) / 180, k = Math.cos(a), s = Math.sin(a); return p.map(([x, y]) => [c[0] + (x - c[0]) * k - (y - c[1]) * s, c[1] + (x - c[0]) * s + (y - c[1]) * k]); };
/** Mũi tên cong; góc tính bằng độ, chiều dương là thuận chiều kim đồng hồ trên màn hình. */
export const ArcArrow: React.FC<{ x: number; y: number; r: number; a: number; b: number; k?: number; color?: string; width?: number; opacity?: number }> = ({ x, y, r, a, b, k = 1, color = C.force, width = 14, opacity = 1 }) => {
  if (k <= 0.04 || opacity <= 0) return null;
  const e = a + (b - a) * k, dir = Math.sign(b - a), rad = (t: number): P2 => [x + r * Math.cos((t * Math.PI) / 180), y + r * Math.sin((t * Math.PI) / 180)];
  const tail = e - dir * Math.min(Math.abs(e - a), ((width * 2.3) / r) * 57.3), pts = Array.from({ length: 30 }, (_, i) => rad(a + ((tail - a) * i) / 29)), p = rad(tail), q = rad(e);
  return <g opacity={opacity}><path d={line(pts)} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" /><Arrow x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} color={color} width={width} /></g>;
};
/** Tên phần, hiện vài giây ở góc trên rồi rút đi. */
export const Chapter: React.FC<{ f: number; n: number; text: string }> = ({ f, n, text }) => {
  const k = prog(f, 4, 16) * (1 - prog(f, 105, 118));
  return k <= 0 ? null : <Screen><g opacity={k} transform={`translate(${-50 * (1 - k)} 0)`}><rect x={56} y={48} width={10} height={76} fill={C.left} /><T x={86} y={76} size={26} weight={700} color={C.left} halo>{`PHẦN ${n} / 3`}</T><T x={86} y={120} size={42} weight={800} halo>{text}</T></g></Screen>;
};
export const Scrim: React.FC<{ y: number; h: number; o?: number }> = ({ y, h, o = 0.6 }) => <rect x={0} y={y} width={W} height={h} fill={C.night} opacity={o} />;
/** Khung hình thu thành tấm ảnh bằng chứng. k = 0 đầy màn, 1 = tấm ảnh. */
export const Photo: React.FC<{ k: number; children: React.ReactNode; label: string }> = ({ k, children, label }) => (
  <AbsoluteFill style={{ background: C.night }}>
    <div style={{ position: 'absolute', width: W, height: H, transform: `translateY(${-24 * k}px) rotate(${-2.4 * k}deg) scale(${1 - 0.36 * k})`, boxShadow: `0 0 0 ${24 * k}px #F2EFE6, 0 ${60 * k}px ${120 * k}px rgba(0,0,0,.6)` }}>{children}</div>
    <Screen><T x={W / 2} y={980} size={44} weight={800} anchor="middle" opacity={cl((k - 0.7) / 0.3, 0, 1)}>{label}</T></Screen>
  </AbsoluteFill>
);
export { mid } from './timeline';
export const Quote: React.FC<{ x: number; y: number; w: number; s: number; lines: string[]; who: string; color?: string; out?: number; size?: number }> = ({ x, y, w, s, lines, who, color = C.left, out = 1, size = 48 }) => {
  if (s <= 0 || out <= 0) return null;
  const k = prog(s, 0, 12), h = lines.length * size * 1.3 + 120;
  return <g opacity={k * out} transform={`translate(0 ${26 * (1 - k)})`}><rect x={x} y={y} width={w} height={h} rx={12} fill={C.night} opacity={0.88} /><rect x={x} y={y} width={12} height={h * k} fill={color} />{lines.map((t, i) => <T key={i} x={x + 48} y={y + 22 + size + i * size * 1.3} size={size} weight={800}>{t}</T>)}<T x={x + 48} y={y + h - 26} size={29} weight={600} color={color}>{who}</T></g>;
};
