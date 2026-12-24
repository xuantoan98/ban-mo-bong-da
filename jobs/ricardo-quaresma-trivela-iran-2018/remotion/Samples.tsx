import React from 'react';
import { AbsoluteFill, Audio, Composition, Img, Sequence, registerRoot, staticFile, useCurrentFrame } from 'remotion';
import { ensureChannelFonts } from '../../../src/fonts';
import { Screen, Sfx, line, type P2 } from './kit';
import { T } from '../../cu-sut-phat-roberto-carlos-1997/remotion/field';
import { H, W, prog } from '../../cu-sut-phat-roberto-carlos-1997/remotion/theme';
import { SLUG } from './timeline';
import { HOT, NEO, Neon, Shot, Shout, bodyPath, clip, hero, safe } from './tech';
import VO from './sample-timing.json';

ensureChannelFonts();
const GOLD = '#FFC83D', FRZ = 24, HOLDN = 538;
const snd = (x: string) => staticFile(`jobs/${SLUG}/audio/sample/${x}.wav`);
const Say: React.FC<{ id: keyof typeof VO; at: number }> = ({ id, at }) => <Sequence from={at} layout="none"><Audio src={snd(id)} /></Sequence>;
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
/** Mốc chữ khớp giọng: "Quaresma!" rồi "Siêu phẩm của số hai mươi." */
const V1 = FRZ + 3, V2 = V1 + Math.ceil(VO.ten * 30) + 7;
const v3 = (q: number) => q + Math.round(VO.cau * 30 * 0.42);
const Note: React.FC<{ name: string }> = ({ name }) => <Screen>
  <T x={56} y={H - 34} size={24} weight={600} color="#C9D6D7" halo>Tư liệu trận đấu: FIFA</T><T x={W / 2} y={H - 34} size={24} weight={700} color="#C9D6D7" anchor="middle" halo>{name}</T><T x={W - 56} y={H - 34} size={24} weight={800} color="#FF6B4A" anchor="end" halo>BẢN NHÁP NỘI BỘ, chưa có giấy phép footage</T></Screen>;
const Voice: React.FC<{ music: string; q?: number }> = ({ music, q = V2 }) => <><Audio src={snd(music)} volume={(f) => (f < V1 - 2 ? 0.9 : f < V1 + VO.ten * 30 + 3 ? 0.36 : f < q - 2 ? 0.6 : f < q + VO.cau * 30 + 4 ? 0.36 : 0.75)} /><Say id="ten" at={V1} /><Say id="cau" at={q} /></>;
const Flash: React.FC<{ s: number; o?: number; k?: number }> = ({ s, o = 0.7, k = 3 }) => s < 0 || s > 20 ? null : <AbsoluteFill style={{ background: '#fff', opacity: o * Math.exp(-s / k) }} />;
const runIn = (f: number) => Math.min(HOLDN, 532 + Math.floor(f / 4));
const Words: React.FC<{ x: number; f: number; q?: number; y?: number; k?: number }> = ({ x, f, q = V2, y = 470, k = 1 }) => <>
  <Shout x={x} y={y} s={f - V1} size={122 * k} color={NEO}>QUARESMA!</Shout>
  <Shout x={x} y={y + 160 * k} s={f - q} size={118 * k} color={GOLD}>SIÊU PHẨM</Shout>
  <Shout x={x} y={y + 295 * k} s={f - v3(q)} size={104 * k}>CỦA SỐ 20</Shout></>;
/** Nền tối dần về một phía để chữ dễ đọc. */
const Side: React.FC<{ right?: boolean; o: number }> = ({ right, o }) => <><defs><linearGradient id="sd" x1={right ? 0 : 1} x2={right ? 1 : 0}><stop offset="0" stopColor="#020B10" stopOpacity="0" /><stop offset="0.6" stopColor="#020B10" stopOpacity="0.88" /></linearGradient></defs><rect x={right ? 900 : 0} width={1020} height={H} fill="url(#sd)" opacity={o} /></>;

/* ---------- Mẫu 1: dải lụa xoáy, bóng rời má ngoài rồi uốn vòng qua đầu Quaresma về phía người xem ---------- */
const KNOT: P2[] = [[1248, 550], [1372, 470], [1405, 360], [1310, 274], [1090, 252], [800, 266], [430, 330]];
/** Điểm trên đường cong Catmull-Rom, u từ 0 tới 1. */
const on = (u: number): P2 => {
  const m = KNOT.length - 1, x = Math.min(m - 1e-6, Math.max(0, u * m)), i = Math.floor(x), t = x - i, g = (k: number) => KNOT[Math.max(0, Math.min(m, k))];
  const c = (j: 0 | 1) => { const [a, b, e, h] = [g(i - 1)[j], g(i)[j], g(i + 1)[j], g(i + 2)[j]]; return 0.5 * (2 * b + (e - a) * t + (2 * a - 5 * b + 4 * e - h) * t * t + (3 * b - a - 3 * e + h) * t ** 3); };
  return [c(0), c(1)];
};
const wide = (u: number) => 9 + 46 * u ** 1.5;
const Ribbon: React.FC<{ a: number; b: number; f: number }> = ({ a, b, f }) => {
  if (b <= a) return null;
  const N = 90, us = Array.from({ length: N + 1 }, (_, i) => a + ((b - a) * i) / N);
  const off = (u: number, k: number): P2 => { const p = on(u), q = on(Math.min(1, u + 0.004)), r = on(Math.max(0, u - 0.004)), dx = q[0] - r[0], dy = q[1] - r[1], l = Math.hypot(dx, dy) || 1; return [p[0] - (dy / l) * k, p[1] + (dx / l) * k]; };
  const edge = [...us.map((u) => off(u, wide(u))), ...us.slice().reverse().map((u) => off(u, -wide(u)))];
  return <g strokeLinecap="round" fill="none">
    <path d={`${line(edge)}Z`} fill={GOLD} opacity={0.2} />
    {[0, 1, 2, 3].map((j) => <g key={j}>{us.slice(1).map((u, i) => { const ph = u * 34 - f * 0.42 + (j * Math.PI) / 2, z = Math.cos(ph), v = us[i], p2 = v * 34 - f * 0.42 + (j * Math.PI) / 2; return <path key={i} d={line([off(v, wide(v) * Math.sin(p2)), off(u, wide(u) * Math.sin(ph))])} stroke={z > 0 ? (j % 2 ? '#FFF1C2' : GOLD) : HOT} strokeWidth={(z > 0 ? 3 : 1.6) + 5 * u} opacity={z > 0 ? 0.95 : 0.45} />; })}</g>)}
  </g>;
};
/** Quả bóng thật, cắt từ khung 541, phóng và xoay theo dải lụa. */
const Ball: React.FC<{ p: P2; r: number; a: number }> = ({ p, r, a }) => { const k = r / 45; return <div style={{ position: 'absolute', left: p[0] - r, top: p[1] - r, width: 2 * r, height: 2 * r, borderRadius: '50%', overflow: 'hidden', transform: `rotate(${a}deg)`, boxShadow: `0 0 ${r * 0.9}px ${GOLD}` }}><Img src={clip(541)} style={{ position: 'absolute', width: W, height: H, transformOrigin: '0 0', transform: `translate(${r - 1272 * k}px, ${r - 485 * k}px) scale(${k})` }} /></div>; };
const Mau1: React.FC = () => {
  const f = useCurrentFrame(), n = runIn(f), s = f - FRZ, u = prog(s, 8, 58), hit = s >= 0 ? Math.exp(-s / 6) : 0, cam = safe({ x: 800, y: 580 + 6 * hit, z: 1.36 + 0.06 * prog(f, 0, 190) + 0.05 * hit }), e = on(u);
  return <AbsoluteFill><Shot n={n} cam={cam} dim={prog(s, 0, 8)} ball={u <= 0} under={s > 0 && <><svg viewBox={`0 0 ${W} ${H}`} style={{ position: 'absolute', left: 0, top: 0, width: W, height: H }}><Ribbon a={0} b={u} f={f} /></svg>{u > 0 && <Ball p={e} r={45 + 62 * u ** 1.5} a={-f * 14} />}</>}>
    <Neon n={n} s={s} f={f} z={cam.z * 1.1} scan={(s - 18) / 34} />
    {s > 0 && u <= 0 && <circle cx={KNOT[0][0]} cy={KNOT[0][1]} r={50 + 4 * Math.sin(f / 2)} fill="none" stroke={GOLD} strokeWidth={7} />}</Shot>
    <Screen><Words x={490} y={530} f={f} /></Screen>
    <Flash s={s} o={0.55} /><Note name="MẪU 1: Dải lụa xoáy (minh họa)" /><Voice music="m1" />
    <Sfx at={FRZ} name="hit" volume={0.6} /><Sfx at={FRZ + 8} name="whoosh" volume={0.65} /><Sfx at={FRZ + 40} name="whoosh" volume={0.45} /><Sfx at={V2} name="stamp" volume={0.45} /><Sfx at={v3(V2)} name="stamp" volume={0.5} /></AbsoluteFill>;
};

/* ---------- Mẫu 2: phân thân, từng khung hình thật của cú vung chân tách ra thành một hàng ---------- */
const GHOST = [527, 529, 531, 533, 535];
const Mau2: React.FC = () => {
  const f = useCurrentFrame(), n = runIn(f), s = f - FRZ, hit = s >= 0 ? Math.exp(-s / 6) : 0, cam = safe({ x: 1200, y: 580, z: 1.34 + 0.05 * prog(f, 0, 190) + 0.05 * hit });
  const img: React.CSSProperties = { position: 'absolute', left: 0, top: 0, width: W, height: H }, toes = GHOST.map((g, i): P2 => { const p = hero(g).L[5]; return [p[0] - (GHOST.length - i) * 92, p[1]]; });
  const tip = hero(HOLDN).L[5], trail = [...toes, tip], tk = prog(s, 26, 44);
  return <AbsoluteFill><Shot n={n} cam={cam} dim={prog(s, 0, 8)} ball under={s > 0 && <>
      {GHOST.map((g, i) => { const j = GHOST.length - i, k = prog(s, 4 + 3 * (j - 1), 18 + 3 * (j - 1)), dx = -92 * j * k, o = k * (0.92 - 0.12 * j), p = bodyPath(g); return <div key={g} style={{ ...img, transform: `translateX(${dx}px)`, opacity: o }}>
        <Img src={clip(g)} style={{ ...img, clipPath: `path(evenodd, '${p}')`, filter: 'brightness(0.8) saturate(0.8)' }} /><svg viewBox={`0 0 ${W} ${H}`} style={{ ...img, overflow: 'visible' }}><path d={p} fill={NEO} fillOpacity={0.1} stroke={NEO} strokeWidth={3} fillRule="evenodd" /></svg></div>; })}
      <svg viewBox={`0 0 ${W} ${H}`} style={{ ...img, overflow: 'visible' }}><path d={line(trail)} pathLength={100} strokeDasharray={`${100 * tk} 100`} fill="none" stroke={HOT} strokeWidth={20} opacity={0.35} strokeLinejoin="round" strokeLinecap="round" /><path d={line(trail)} pathLength={100} strokeDasharray={`${100 * tk} 100`} fill="none" stroke={GOLD} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
        {toes.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={11} fill={GOLD} stroke="#fff" strokeWidth={3} opacity={prog(s, 26 + i * 3, 30 + i * 3)} />)}</svg></>}>
    <Neon n={n} s={s} f={f} z={cam.z * 1.1} scan={(s - 34) / 30} /></Shot>
    <Screen><Side right o={0.85 * prog(s, 2, 14)} /><Words x={1475} y={470} f={f} k={0.98} /></Screen>
    <Flash s={s} o={0.5} /><Note name="MẪU 2: Phân thân (đã tách ngang)" /><Voice music="m2" />
    <Sfx at={FRZ} name="hit" volume={0.55} />{GHOST.map((g, i) => <Sfx key={g} at={FRZ + 5 + 3 * i} name="tick" volume={0.5} />)}<Sfx at={FRZ + 26} name="whoosh" volume={0.6} /><Sfx at={V2} name="stamp" volume={0.45} /><Sfx at={v3(V2)} name="stamp" volume={0.5} /></AbsoluteFill>;
};

/* ---------- Mẫu 3: nhát dao má ngoài, chém đôi khung hình theo đường vung chân ---------- */
const CUT = 78, A0: P2 = [250, H + 60], A1: P2 = [1890, -60];
const Mau3: React.FC = () => {
  const f = useCurrentFrame(), n = runIn(f), s = f - FRZ, c = f - CUT, open = prog(c, 2, 12), shake = c >= 0 ? 20 * Math.exp(-c / 5) : 0, cam = safe({ x: 800, y: 580, z: 1.36 + 0.06 * prog(f, 0, 200) });
  const l = Math.hypot(A1[0] - A0[0], A1[1] - A0[1]), ux = (A1[0] - A0[0]) / l, uy = (A1[1] - A0[1]) / l, gap = 13 * open + 6 * prog(c, 12, 110), slide = 34 * open, k = prog(c, -5, 2), q = CUT + 4;
  const scene = <Shot n={n} cam={cam} dim={prog(s, 0, 8)} ball><Neon n={n} s={s} f={f} z={cam.z * 1.1} scan={(s - 12) / 28} /></Shot>;
  const half = (up: boolean) => { const g = up ? 1 : -1, tx = (uy * gap + ux * slide) * g, ty = (-ux * gap + uy * slide) * g; return <div style={{ position: 'absolute', inset: 0, clipPath: up ? `polygon(-200px -200px, ${A1[0]}px -200px, ${A1[0]}px ${A1[1]}px, ${A0[0]}px ${A0[1]}px, -200px ${A0[1]}px)` : `polygon(${A1[0]}px ${A1[1]}px, 2200px -200px, 2200px 1400px, ${A0[0]}px 1400px, ${A0[0]}px ${A0[1]}px)`, transform: `translate(${tx}px, ${ty}px)` }}>{scene}</div>; };
  const pos = (t: number, w: number): P2 => [A0[0] + (A1[0] - A0[0]) * t - uy * w, A0[1] + (A1[1] - A0[1]) * t + ux * w];
  return <AbsoluteFill style={{ background: '#1A0500' }}>
    <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(120deg, ${HOT}, ${GOLD} 50%, #FFF8DC)` }} />
    <div style={{ position: 'absolute', inset: 0, transform: `translate(${shake * Math.sin(f * 2.1)}px, ${shake * Math.cos(f * 2.7)}px) scale(${1 + 0.07 * open})` }}>{c < 0 ? scene : <>{half(true)}{half(false)}</>}</div>
    <Screen>
      {k > 0 && c < 26 && <g opacity={1 - prog(c, 8, 26)}><path d={`${line([A0, pos(k * 0.5, 34 * (1 - open)), pos(k, 0), pos(k * 0.5, -34 * (1 - open))])}Z`} fill="#fff" /><path d={line([A0, pos(k, 0)])} stroke={GOLD} strokeWidth={26} opacity={0.5} /></g>}
      {c > 0 && Array.from({ length: 70 }, (_, i) => { const life = c / (24 + 40 * rnd(i)); if (life > 1) return null; const p = pos(rnd(i + 90), 0), g = rnd(i + 7) > 0.5 ? 1 : -1, v = 90 + 420 * rnd(i + 33), x = p[0] - uy * g * v * life + ux * 160 * life, y = p[1] + ux * g * v * life + uy * 160 * life + 220 * life * life, r = 3 + 8 * rnd(i + 3); return <path key={i} d={`M${x} ${y - r}L${x + r} ${y}L${x} ${y + r}L${x - r} ${y}Z`} fill={i % 3 ? GOLD : HOT} opacity={1 - life} />; })}
      <Words x={450} y={330} f={f} q={q} k={0.9} /></Screen>
    <Flash s={s} o={0.45} /><Flash s={c} o={0.9} k={3.5} /><Note name="MẪU 3: Nhát dao má ngoài" /><Voice music="m3" q={q} />
    <Sfx at={FRZ} name="hit" volume={0.55} /><Sfx at={CUT - 6} name="whoosh" volume={0.8} /><Sfx at={CUT} name="boom" volume={0.75} /><Sfx at={CUT} name="zap" volume={0.5} /><Sfx at={v3(q)} name="stamp" volume={0.5} /></AbsoluteFill>;
};
const size = { width: W, height: H, fps: 30 };
registerRoot(() => <><Composition id="Mau1" component={Mau1} {...size} durationInFrames={185} /><Composition id="Mau2" component={Mau2} {...size} durationInFrames={185} /><Composition id="Mau3" component={Mau3} {...size} durationInFrames={200} /></>);
