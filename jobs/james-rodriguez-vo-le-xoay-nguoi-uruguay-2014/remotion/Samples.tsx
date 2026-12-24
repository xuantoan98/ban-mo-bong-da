import React from 'react';
import { AbsoluteFill, Audio, Composition, Img, Sequence, registerRoot, staticFile, useCurrentFrame } from 'remotion';
import { ensureChannelFonts } from '../../../src/fonts';
import { Screen, Sfx, circle, d, line, type P2 } from './kit';
import { T } from '../../cu-sut-phat-roberto-carlos-1997/remotion/field';
import { H, W, prog } from '../../cu-sut-phat-roberto-carlos-1997/remotion/theme';
import { SLUG } from './timeline';
import { FULL, HOT, Lock, NEO, Neon, Shot, Shout, bodyPath, clip, james, pt, pushIn, safe } from './tech';
import VO from './sample-timing.json';

ensureChannelFonts();
const GOLD = '#FFC83D', FRZ = 24;
const snd = (x: string) => staticFile(`jobs/${SLUG}/audio/sample/${x}.wav`);
const Say: React.FC<{ id: keyof typeof VO; at: number }> = ({ id, at }) => <Sequence from={at} layout="none"><Audio src={snd(id)} /></Sequence>;
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
/** Mốc chữ khớp giọng: "James ơi!" rồi "Sau gáy anh, có mắt à?" */
const V1 = FRZ + 3, V2 = V1 + Math.ceil(VO.ten * 30) + 7, V3 = V2 + Math.round(VO.cau * 30 * 0.5);
const Note: React.FC<{ name: string }> = ({ name }) => <Screen>
  <T x={56} y={H - 34} size={24} weight={600} color="#A9BDBE" halo>Tư liệu trận đấu: FIFA</T><T x={W / 2} y={H - 34} size={24} weight={700} color="#A9BDBE" anchor="middle" halo>{name}</T><T x={W - 56} y={H - 34} size={24} weight={800} color="#FF6B4A" anchor="end" halo>BẢN NHÁP NỘI BỘ, chưa có giấy phép footage</T></Screen>;
const Voice: React.FC<{ music: string }> = ({ music }) => <><Audio src={snd(music)} volume={(f) => (f < V1 - 2 ? 0.9 : f < V3 + 24 ? 0.34 : 0.7)} /><Say id="ten" at={V1} /><Say id="cau" at={V2} /></>;
const Words: React.FC<{ f: number; x: number; y: [number, number, number]; size: [number, number, number]; anchor?: 'start' | 'middle'; swap?: boolean }> = ({ f, x, y, size, anchor, swap }) => <Screen>
  {(!swap || f < V2) && <Shout x={x} y={y[0]} s={f - V1} size={size[0]} color={NEO} anchor={anchor}>JAMES ƠI!</Shout>}<Shout x={x} y={y[1]} s={f - V2} size={size[1]} anchor={anchor}>SAU GÁY ANH</Shout><Shout x={x} y={y[2]} s={f - V3} size={size[2]} color={GOLD} anchor={anchor}>CÓ MẮT À?</Shout></Screen>;
const Flash: React.FC<{ s: number; o?: number; k?: number }> = ({ s, o = 0.7, k = 3 }) => s < 0 || s > 20 ? null : <AbsoluteFill style={{ background: '#fff', opacity: o * Math.exp(-s / k) }} />;

/* ---------- Hook đã chọn (mẫu 1): số 10 quay lưng, bóng treo trên đầu, sóng quét lan khắp sân ---------- */
const W1 = FRZ + 4, W2 = W1 + Math.round(VO.sieu * 30 * 0.46);
const Mau1: React.FC = () => {
  const f = useCurrentFrame(), n = Math.min(1204, 1198 + Math.floor(f / 4)), s = f - FRZ, cam = safe({ x: 958, y: 524, z: FULL + 0.07 * prog(f, 0, 170) + 0.05 * Math.exp(-Math.max(0, s) / 6) * (s >= 0 ? 1 : 0) }), ten: P2 = [1205, 465];
  const ring = (i: number) => { const k = ((s + i * 15) % 45) / 45; return s > i * 2 + 8 && s > 45 * k ? <g key={i} fill="none" stroke={NEO} opacity={(1 - k) * 0.7}><ellipse cx={1190} cy={930} rx={120 + 1100 * k} ry={36 + 300 * k} strokeWidth={5} /><circle cx={ten[0]} cy={ten[1]} r={90 + 900 * k} strokeWidth={3} strokeDasharray="4 16" /></g> : null; };
  const a = f / 14;
  return <AbsoluteFill><Shot n={n} cam={cam} dim={prog(s, 0, 8)} ball back={s > 0 && <><g>{[0, 1, 2].map(ring)}</g><g opacity={0.45 * prog(s, 8, 16)}>{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M1190 930L${1190 + 900 * Math.cos(a - i * 0.045)} ${930 + 250 * Math.sin(a - i * 0.045)}L${1190 + 900 * Math.cos(a - i * 0.045 - 0.05)} ${930 + 250 * Math.sin(a - i * 0.045 - 0.05)}Z`} fill={NEO} opacity={0.4 * (1 - i / 14)} />)}</g></>}>
    <Neon n={n} s={s} f={f} z={cam.z} scan={(s - 18) / 34} /></Shot>
    <Screen><Shout x={490} y={430} s={f - W1} size={140}>SIÊU PHẨM</Shout><Shout x={490} y={610} s={f - W2} size={158} color={GOLD}>CỦA SỐ 10</Shout></Screen><Flash s={s} o={0.55} /><Note name="HOOK" />
    <Audio src={snd('m1')} volume={(q) => (q < W1 - 2 ? 0.9 : q < W1 + VO.sieu * 30 + 4 ? 0.34 : 0.7)} /><Say id="sieu" at={W1} /><Sfx at={FRZ} name="hit" volume={0.6} /><Sfx at={FRZ + 16} name="scan" volume={0.4} /><Sfx at={W2} name="stamp" volume={0.5} /></AbsoluteFill>;
};

/* ---------- Mẫu 2: dải thời gian, một James tách thành năm khoảnh khắc ---------- */
const curve = (p: P2[]) => p.slice(1).reduce((a, q, i) => { const p0 = p[Math.max(0, i - 1)], p1 = p[i], p3 = p[Math.min(p.length - 1, i + 2)]; return `${a}C${p1[0] + (q[0] - p0[0]) / 6} ${p1[1] + (q[1] - p0[1]) / 6} ${q[0] - (p3[0] - p1[0]) / 6} ${q[1] - (p3[1] - p1[1]) / 6} ${q[0]} ${q[1]}`; }, `M${p[0].join(' ')}`);
const GHOST = [[1201, 0.46, 290, 770], [1207, 0.56, 465, 815], [1213, 0.66, 670, 865], [1219, 0.77, 865, 920]] as const;
const Mau2: React.FC = () => {
  const f = useCurrentFrame(), n = Math.min(1222, 1216 + Math.floor(f / 4)), s = f - FRZ, cam = safe({ x: 958, y: 565, z: FULL + 0.05 * prog(f, FRZ, 170) }), img: React.CSSProperties = { position: 'absolute', left: 0, top: 0, width: W, height: H };
  const spot = (i: number) => { const [m, z, x, y] = GHOST[i], o = james(m), k = prog(s, 3 + i * 6, 17 + i * 6), base = Math.max(...o.body.map((q) => q[1])), hx = 1271 + (x - 1271) * k, zz = 1 + (z - 1) * k, by = 962 + (y - 962) * k; return { m, k, zz, tx: hx - o.hip[0] * zz, ty: by - base * zz, ball: [hx + (o.ball[0] - o.hip[0]) * zz, by + (o.ball[1] - base) * zz] as P2 }; };
  const all = s > 0 ? GHOST.map((_, i) => spot(i)) : [], arc = [...all.map((g) => g.ball), james(1222).ball], ak = prog(s, 34, 58);
  return <AbsoluteFill><Shot n={n} cam={cam} dim={prog(s, 0, 8) * 1.08} ball><></></Shot>
    <div style={{ position: 'absolute', width: W, height: H, transformOrigin: '0 0', transform: `translate(${W / 2 - cam.x * cam.z}px, ${H / 2 - cam.y * cam.z}px) scale(${cam.z})` }}>
      {all.map((g, i) => g.k <= 0 ? null : <div key={i} style={{ ...img, transformOrigin: '0 0', transform: `translate(${g.tx}px, ${g.ty}px) scale(${g.zz})`, opacity: Math.min(1, g.k * 2) }}>
        <Img src={clip(g.m)} style={{ ...img, clipPath: `path(evenodd, '${bodyPath(g.m)}${i ? d(circle(james(g.m).ball, 49)) : ''}')`, filter: `brightness(${0.62 + 0.1 * i}) saturate(.85)` }} />
        <svg viewBox={`0 0 ${W} ${H}`} style={{ ...img, overflow: 'visible' }}><path d={d(james(g.m).body)} fill="none" stroke="#021016" strokeWidth={13 / g.zz} opacity={0.7} strokeLinejoin="round" /><path d={d(james(g.m).body)} fill="none" stroke={NEO} strokeWidth={(3.5 + i) / g.zz} strokeLinejoin="round" opacity={0.6 + 0.1 * i} /></svg></div>)}
      <Img src={clip(n)} style={{ ...img, clipPath: `path(evenodd, '${bodyPath(n)}${d(circle(james(n).ball, 50))}')`, opacity: s > 0 ? 1 : 0 }} />
      <svg viewBox={`0 0 ${W} ${H}`} style={{ ...img, overflow: 'visible' }}>{ak > 0 && <g fill="none" stroke={GOLD} strokeLinecap="round" strokeLinejoin="round"><path d={curve(arc.slice(1))} pathLength={100} strokeDasharray={`${100 * ak} 100`} strokeWidth={16} opacity={0.25} /><path d={curve(arc.slice(1))} pathLength={100} strokeDasharray={`${100 * ak} 100`} strokeWidth={5} /></g>}<Neon n={n} s={s} f={f} z={cam.z} /></svg></div>
    <Words f={f} x={84} y={[170, 118, 236]} size={[120, 92, 112]} anchor="start" swap /><Flash s={s} o={0.45} /><Note name="MẪU 2: Dải thời gian" />
    <Voice music="m2" /><Sfx at={FRZ} name="hit" volume={0.6} />{GHOST.map((_, i) => <Sfx key={i} at={FRZ + 3 + i * 6} name="whoosh" volume={0.4} />)}<Sfx at={FRZ + 34} name="scan" volume={0.35} /><Sfx at={V3} name="stamp" volume={0.5} /></AbsoluteFill>;
};

/* ---------- Mẫu 3: khoảnh khắc chạm bóng nổ tung, điện chạy quanh người, màn hình nứt ---------- */
const bolt = (a: P2, b: P2, seed: number, amp: number) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L; return line(Array.from({ length: 9 }, (_, i): P2 => { const k = i / 8, j = i && i < 8 ? (rnd(seed + i) - 0.5) * amp : 0; return [a[0] + (b[0] - a[0]) * k + nx * j, a[1] + (b[1] - a[1]) * k + ny * j]; })); };
const Mau3: React.FC = () => {
  const f = useCurrentFrame(), n = Math.min(1227, 1221 + Math.floor(f / 4)), s = f - FRZ, hit = s >= 0, sh = hit ? 26 * Math.exp(-s / 7) : 0, z = FULL + 0.05 + (hit ? 0.22 * Math.exp(-s / 6) : 0);
  const cam = safe({ x: 985 + sh * Math.sin(s * 2.1), y: 618 + sh * Math.cos(s * 2.7), z }), b = james(1227).ball, body = james(1227).body, tick = Math.floor(f / 2), wave = prog(s, 0, 26), wave2 = prog(s, 5, 36), live = hit ? 0.35 + 0.65 * Math.exp(-s / 30) : 0;
  return <AbsoluteFill><Shot n={n} cam={cam} dim={hit ? prog(s, 0, 5) : 0} ball back={hit && <>
      <defs><radialGradient id="bo" gradientUnits="userSpaceOnUse" cx={b[0]} cy={b[1]} r={560}><stop offset="0" stopColor="#FFF3C4" stopOpacity="0.95" /><stop offset="0.18" stopColor={GOLD} stopOpacity="0.7" /><stop offset="0.5" stopColor={HOT} stopOpacity="0.28" /><stop offset="1" stopColor={HOT} stopOpacity="0" /></radialGradient></defs>
      <circle cx={b[0]} cy={b[1]} r={560} fill="url(#bo)" opacity={0.5 + 0.5 * Math.exp(-s / 12) + 0.08 * Math.sin(f / 2)} />
      {Array.from({ length: 26 }, (_, i) => { const a = i * 0.2417 + rnd(i) * 0.2, r0 = 70 + 160 * prog(s, 0, 14), r1 = r0 + (90 + 420 * rnd(i + 9)) * Math.exp(-s / 45) * prog(s, 0, 9); return <line key={i} x1={b[0] + r0 * Math.cos(a)} y1={b[1] + r0 * Math.sin(a)} x2={b[0] + r1 * Math.cos(a)} y2={b[1] + r1 * Math.sin(a)} stroke={i % 3 ? GOLD : '#fff'} strokeWidth={3 + 5 * rnd(i + 3)} strokeLinecap="round" opacity={0.75} />; })}
      {[[wave, 900, 26], [wave2, 700, 12]].map(([k, r, w], i) => k > 0 && k < 1 && <circle key={i} cx={b[0]} cy={b[1]} r={60 + r * k} fill="none" stroke={i ? GOLD : '#fff'} strokeWidth={w * (1 - k)} opacity={1 - k} />)}</>}>
      <Neon n={n} s={hit ? s + 6 : 0} f={f} z={z} draw={6} />
      {hit && Array.from({ length: 9 }, (_, i) => { const a = body[Math.floor(rnd(i + tick * 3.1) * body.length)], c = body[(Math.floor(rnd(i + tick * 3.1) * body.length) + 40 + Math.floor(60 * rnd(i + 5))) % body.length], p = bolt(a, c, i * 17 + tick, 95); return <g key={i} fill="none" strokeLinejoin="round" opacity={live}><path d={p} stroke={NEO} strokeWidth={13} opacity={0.35} /><path d={p} stroke="#EFFFFF" strokeWidth={3.5} /></g>; })}
      {hit && <circle cx={b[0]} cy={b[1]} r={56 + 5 * Math.sin(f / 3)} fill="none" stroke={GOLD} strokeWidth={9} />}
      {hit && Array.from({ length: 46 }, (_, i) => { const v = 14 + 34 * rnd(i + 70), a = -Math.PI * rnd(i + 31) * 1.05, t = s, r = v * t * Math.exp(-t / 60), x = b[0] + r * Math.cos(a), y = b[1] + r * Math.sin(a) + 0.16 * t * t; return <circle key={i} cx={x} cy={y} r={2 + 6 * rnd(i + 11)} fill={i % 3 ? GOLD : HOT} opacity={Math.max(0, 1 - t / (30 + 50 * rnd(i)))} />; })}</Shot>
    {hit && <Screen><g fill="none" stroke="#fff" opacity={0.7 * Math.exp(-Math.max(0, s - 12) / 26)}>{Array.from({ length: 13 }, (_, i) => { const c = pt(cam, b), a = i * 0.483 + 0.2 * rnd(i), L = (380 + 900 * rnd(i + 2)) * prog(s, 0, 5); return <path key={i} d={bolt([c[0] + 90 * Math.cos(a), c[1] + 90 * Math.sin(a)], [c[0] + L * Math.cos(a), c[1] + L * Math.sin(a)], i * 5, 70)} strokeWidth={i % 2 ? 2.5 : 5} />; })}</g></Screen>}
    <Words f={f} x={460} y={[300, 450, 630]} size={[100, 112, 150]} /><Flash s={s} o={0.95} k={3.5} /><Note name="MẪU 3: Cú chạm nổ tung" />
    <Voice music="m3" /><Sfx at={FRZ} name="boom" volume={0.9} /><Sfx at={FRZ + 1} name="zap" volume={0.6} /><Sfx at={FRZ + 26} name="zap" volume={0.25} /><Sfx at={V3} name="stamp" volume={0.5} /></AbsoluteFill>;
};

/* ---------- Phong cách mới: trọn bàn thắng với nhạc, viền bám chuyển động, chú thích khóa mục tiêu ---------- */
const STOP = 292, LIVE = 314, HOLD = 414, SW = 490;
const Phong: React.FC = () => {
  const f = useCurrentFrame(), plain = (n: number, z = FULL) => <Shot n={n} cam={safe({ x: 958, y: 540, z })} />;
  let v: React.ReactNode;
  if (f < 160) v = plain(45 + f, FULL + 0.12 * prog(f, 20, 77) * (1 - prog(f, 80, 100)) + (f >= 77 ? 0.06 * Math.exp(-(f - 77) / 6) : 0));
  else if (f < 205) v = plain(1240 + (f - 160));
  else if (f < STOP) v = plain(303 + (f - 205));
  else if (f < LIVE) v = <>{plain(Math.max(1198, 1232 - (f - STOP) * 1.55))}<Screen>{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} y={(i * 211 + f * 97) % H} width={W} height={6} fill="#fff" opacity={0.28} />)}<T x={W / 2} y={960} size={90} weight={900} anchor="middle" halo>◀◀</T></Screen></>;
  else {
    const n = Math.min(1222, 1198 + Math.floor((f - LIVE) / 4)), s = f - HOLD, o = james(1222), foot: P2 = [962, 772], base = safe({ x: 958, y: 560, z: FULL }), A = pushIn(base, o.ball, 1.55, s, 18), cam = f < HOLD ? base : f < SW ? A : pushIn(A, foot, 1.62, f - SW, 20);
    v = <><Shot n={n} cam={cam} dim={prog(f, LIVE, LIVE + 12) * 0.85} ball><Neon n={n} s={f - LIVE} f={f} z={cam.z} scan={(f - HOLD) / 36} /></Shot>
      <Screen><Lock p={pt(cam, o.ball)} r={50 * cam.z * 1.3} s={s - 8} f={f} text="QUẢ BÓNG" sub="đang rơi xuống" dx={0} dy={300} color={GOLD} out={1 - prog(f, SW - 6, SW)} /><Lock p={pt(cam, foot)} r={135} s={f - SW - 10} f={f} text="CHÂN TRÁI" sub="đã vung ra sau" dx={-330} dy={-260} color={NEO} /></Screen></>;
  }
  return <AbsoluteFill style={{ background: '#000' }}>{v}<Flash s={f - 77} o={0.35} /><Note name={f < STOP ? 'NHẠC MỚI: trọn bàn thắng' : 'PHONG CÁCH MỚI: viền và chú thích'} />
    <Audio src={snd('goal')} volume={(q) => (q < 48 ? 0.5 : 1)} /><Say id="nhin" at={6} /><Sfx at={77} name="kick" volume={0.9} /><Sfx at={112} name="net" volume={0.6} /><Sfx at={114} name="roar" volume={0.55} /><Sfx at={200} name="roar" volume={0.4} />
    <Sfx at={STOP} name="whoosh" volume={0.7} /><Say id="khoan" at={STOP + 4} /><Sfx at={LIVE} name="scan" volume={0.4} /><Sfx at={HOLD} name="hit" volume={0.6} /><Sfx at={HOLD + 8} name="lock" volume={0.55} /><Say id="bong" at={HOLD + 14} /><Sfx at={SW} name="whoosh" volume={0.45} /><Sfx at={SW + 10} name="lock" volume={0.55} /><Say id="chan" at={SW + 12} /></AbsoluteFill>;
};
const size = { width: W, height: H, fps: 30 };
registerRoot(() => <><Composition id="Mau1" component={Mau1} {...size} durationInFrames={170} /><Composition id="Mau2" component={Mau2} {...size} durationInFrames={170} /><Composition id="Mau3" component={Mau3} {...size} durationInFrames={170} /><Composition id="PhongCach" component={Phong} {...size} durationInFrames={576} /></>);
