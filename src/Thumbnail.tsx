// Khung thumbnail của kênh (bố cục người dùng duyệt 23/12/2026). Mỗi video chỉ khai nội dung, xem skill goal-thumbnail.
import React from 'react';
import { AbsoluteFill, Img, Still, staticFile } from 'remotion';
import logo from '../brand/avatar.png';
import { ensureChannelFonts, PRIMARY_FONT_STACK } from './fonts';

export type P2 = [number, number];
/** Phóng khung hình `frame` lên `zoom` lần rồi đặt điểm `at` (pixel trong khung hình) vào điểm `to` (pixel trên thumbnail). */
type Shot = { frame: number; zoom: number; at: P2; to: P2 };
export type ThumbnailProps = {
  slug: string;
  /** Thư mục khung hình trong public/jobs/<slug>/ */
  clip?: string;
  line1: string; line2: string;
  /** Cỡ chữ. Giảm khi chữ chạm mặt nhân vật. */
  size1?: number; size2?: number;
  /** Màu nền sau nhân vật: [giữa, giữa chừng, rìa]. */
  tint?: [string, string, string];
  /** Cảnh thật có vẽ chiến thuật. `path` và `marks` tính bằng pixel của khung hình này. */
  scene: Shot & { path?: P2[]; /** Đường phụ màu đỏ cam, ví dụ hướng ban đầu của bóng. */ path2?: P2[]; marks?: { p: P2; r?: number; color: string; label?: string; labelTo?: P2 }[]; /** Khoảng nền mờ dần sang phải (pixel trên thumbnail), mặc định 720–990. Nới ra khi khung thành nằm xa bên phải. */ fade?: P2; /** Số pixel dải đen ở mép trên footage cần cắt bỏ, mặc định 0. */ cropTop?: number };
  /** Ảnh PNG đã tách nền trong public/jobs/<slug>/thumb/, đặt theo pixel trên thumbnail. */
  hero?: { file: string; left: number; top: number; width: number };
  /** Nhân vật phụ mờ ở mép phải; `from` là chỗ ảnh bắt đầu hiện (pixel trên thumbnail). */
  second?: Shot & { from: number };
  /** Ảnh tròn; `at` là điểm nằm giữa vòng. */
  inset?: { frame: number; zoom: number; at: P2; center?: P2 };
};

const GOLD = '#FFC83D', EDGE = 34, BAND = 'GIẢI PHẪU BÀN THẮNG', R = 195;
const Head: React.FC<{ x: number; y: number; size: number; fill: string; glow?: string; children: string }> = ({ x, y, size, fill, glow = '', children }) => <text transform={`translate(${x} ${y}) skewX(-9)`} fontWeight={900} fontSize={size} letterSpacing={-size * 0.035} fill={fill} stroke="#0A0A0A" strokeWidth={size * 0.17} paintOrder="stroke" strokeLinejoin="round" style={{ filter: `drop-shadow(0 8px 0 rgba(0,0,0,.55)) ${glow}` }}>{children}</text>;
const Layer: React.FC<{ children: React.ReactNode }> = ({ children }) => <AbsoluteFill><svg viewBox="0 0 1920 1080" width={1920} height={1080} fontFamily={PRIMARY_FONT_STACK}>{children}</svg></AbsoluteFill>;

export const Thumbnail: React.FC<ThumbnailProps> = ({ slug, clip = 'clip', line1, line2, size1 = 128, size2 = 176, tint = ['#8E1A1A', '#3A0B0D', '#0D0506'], scene, hero, second, inset }) => {
  const frame = (n: number) => staticFile(`jobs/${slug}/${clip}/${String(n).padStart(4, '0')}.jpg`);
  const place = (s: Shot): React.CSSProperties => ({ position: 'absolute', width: 1920 * s.zoom, left: s.to[0] - s.at[0] * s.zoom, top: s.to[1] - s.at[1] * s.zoom });
  const on = (p: P2): P2 => [(p[0] - scene.at[0]) * scene.zoom + scene.to[0], (p[1] - scene.at[1]) * scene.zoom + scene.to[1]];
  const path = (scene.path ?? []).map(on), d = path.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(''), end = path[path.length - 1], d2 = (scene.path2 ?? []).map(on).map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join('');
  const c = inset?.center ?? [911, 799], fadeIn = second ? (second.from - (second.to[0] - second.at[0] * second.zoom)) : 0;
  return <AbsoluteFill style={{ background: tint[2] }}>
    <AbsoluteFill style={{ background: `radial-gradient(circle at 74% 45%, ${tint[0]} 0, ${tint[1]} 45%, ${tint[2]} 100%)` }} />
    {second && <Img src={frame(second.frame)} style={{ ...place(second), filter: 'brightness(.8) saturate(.85) contrast(1.12)', maskImage: `linear-gradient(90deg, transparent ${fadeIn}px, #000 ${fadeIn + 123}px)` }} />}
    <AbsoluteFill style={{ maskImage: `linear-gradient(90deg, #000 ${scene.fade?.[0] ?? 720}px, transparent ${scene.fade?.[1] ?? 990}px)` }}><Img src={frame(scene.frame)} style={{ ...place(scene), clipPath: scene.cropTop ? `inset(${scene.cropTop * scene.zoom}px 0 0 0)` : undefined, filter: 'brightness(.66) saturate(.95) contrast(1.12)' }} /></AbsoluteFill>
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(5,8,6,.94) 0, rgba(5,8,6,.82) 27%, rgba(5,8,6,0) 52%)', maskImage: 'linear-gradient(90deg, #000 45%, transparent 72%)' }} />
    <Layer>
      {scene.marks?.map((m, i) => { const [x, y] = on(m.p), r = m.r ?? 66; return <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.42} fill={m.color} fillOpacity={0.28} stroke={m.color} strokeWidth={9} />; })}
      {d2 && <><path d={d2} fill="none" stroke="#000" strokeWidth={18} opacity={0.5} strokeLinecap="round" strokeDasharray="4 22" /><path d={d2} fill="none" stroke="#FF5A36" strokeWidth={10} strokeLinecap="round" strokeDasharray="4 22" /></>}
      {end && <><path d={d} fill="none" stroke="#000" strokeWidth={20} opacity={0.45} strokeLinecap="round" /><path d={d} fill="none" stroke={GOLD} strokeWidth={11} strokeLinecap="round" strokeDasharray="30 19" /><circle cx={end[0]} cy={end[1]} r={20} fill="#fff" stroke={GOLD} strokeWidth={8} /></>}
      {scene.marks?.map((m, i) => { if (!m.label) return null; const [x, y] = on(m.p), [dx, dy] = m.labelTo ?? [0, 74], w = m.label.length * 31 + 28; return <g key={i} transform={`translate(${x + dx} ${y + dy}) skewX(-9)`}><rect x={-w / 2} y={-34} width={w} height={68} rx={12} fill="#FF4A2B" stroke="#fff" strokeWidth={6} /><text y={17} textAnchor="middle" fontWeight={900} fontSize={48} fill="#fff">{m.label}</text></g>; })}
    </Layer>
    {hero && <Img src={staticFile(`jobs/${slug}/thumb/${hero.file}`)} style={{ position: 'absolute', left: hero.left, top: hero.top, width: hero.width, filter: 'drop-shadow(0 0 5px rgba(255,236,190,.95)) drop-shadow(0 0 26px rgba(255,120,40,.6)) drop-shadow(-16px 10px 30px rgba(0,0,0,.6))' }} />}
    {inset && <div style={{ position: 'absolute', left: c[0] - R, top: c[1] - R, width: R * 2, height: R * 2, borderRadius: 999, overflow: 'hidden', boxShadow: '0 0 0 5px #0A0A0A, 0 0 44px rgba(255,194,26,.85)' }}><Img src={frame(inset.frame)} style={{ ...place({ ...inset, to: [R, R] }), filter: 'contrast(1.15) saturate(1.2) brightness(1.08)' }} /><div style={{ position: 'absolute', inset: 0, borderRadius: 999, border: '13px solid #fff' }} /></div>}
    <Layer>
      <defs><linearGradient id="hl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF27A" /><stop offset="0.55" stopColor="#FFC21A" /><stop offset="1" stopColor="#FF8A00" /></linearGradient></defs>
      <Head x={222} y={196} size={size1} fill="#fff">{line1}</Head><Head x={74} y={388} size={size2} fill="url(#hl)" glow="drop-shadow(0 0 34px rgba(255,150,0,.55))">{line2}</Head>
      <path d={`M0 0H1920V1080H0ZM68 34Q34 34 34 68V1012Q34 1046 68 1046H1852Q1886 1046 1886 1012V68Q1886 34 1852 34Z`} fillRule="evenodd" fill={GOLD} />
      <g fontWeight={900} fontSize={21} fill="#3B2A00" textAnchor="middle" letterSpacing={2}>{[270, 730, 1190, 1650].map((x) => <React.Fragment key={x}><text x={x} y={25}>{BAND}</text><text x={x} y={1071}>{BAND}</text></React.Fragment>)}{[300, 780].map((y) => <React.Fragment key={y}><text transform={`translate(25 ${y}) rotate(-90)`}>{BAND}</text><text transform={`translate(1895 ${y}) rotate(90)`}>{BAND}</text></React.Fragment>)}</g>
    </Layer>
    <div style={{ position: 'absolute', left: EDGE + 20, top: EDGE + 20, width: 144, height: 144, borderRadius: 18, border: `6px solid ${GOLD}`, overflow: 'hidden' }}><Img src={logo} style={{ position: 'absolute', width: '124%', left: '-12%', top: '-12%' }} /></div>
  </AbsoluteFill>;
};

/** Dùng trong file của job: registerRoot(thumbnail({ ... })). Remotion bắt buộc file đó tự gọi registerRoot. */
export const thumbnail = (props: ThumbnailProps): React.FC => { ensureChannelFonts(); const View: React.FC = () => <Thumbnail {...props} />; return () => <Still id="Thumbnail" component={View} width={1920} height={1080} />; };
