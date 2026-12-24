import React from 'react';
import { AbsoluteFill, Audio, Composition, Sequence, registerRoot, staticFile, useCurrentFrame } from 'remotion';
import { ensureChannelFonts } from '../../../src/fonts';
import { Screen, Sfx, circle, d, line, smooth, type P2 } from './kit';
import { T } from '../../cu-sut-phat-roberto-carlos-1997/remotion/field';
import { H, W, prog } from '../../cu-sut-phat-roberto-carlos-1997/remotion/theme';
import { SLUG } from './timeline';
import { FULL, HOT, NEO, Neon, Shot, Shout, clip, hero, pt, safe } from './tech';
import VO from './sample-timing.json';
import PATH from './paths.json';

ensureChannelFonts();
const GOLD = '#FFC83D', FRZ = 24;
const snd = (x: string) => staticFile(`jobs/${SLUG}/audio/sample/${x}.wav`);
const Say: React.FC<{ id: keyof typeof VO; at: number }> = ({ id, at }) => <Sequence from={at} layout="none"><Audio src={snd(id)} /></Sequence>;
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
/** Mốc chữ khớp giọng: "Cristiano Ronaldo!" rồi "Siêu phẩm của số bảy." */
const V1 = FRZ + 3, VR = V1 + Math.round(VO.ten * 30 * 0.45), V2 = V1 + Math.ceil(VO.ten * 30) + 6;
const v3 = (q: number) => q + Math.round(VO.cau * 30 * 0.46);
const Note: React.FC<{ name: string }> = ({ name }) => <Screen>
  <T x={56} y={H - 34} size={24} weight={600} color="#C9D6D7" halo>Tư liệu trận đấu: FIFA</T><T x={W / 2} y={H - 34} size={24} weight={700} color="#C9D6D7" anchor="middle" halo>{name}</T><T x={W - 56} y={H - 34} size={24} weight={800} color="#FF6B4A" anchor="end" halo>BẢN NHÁP NỘI BỘ, chưa có giấy phép footage</T></Screen>;
const Voice: React.FC<{ music: string; q: number }> = ({ music, q }) => <><Audio src={snd(music)} volume={(f) => (f < V1 - 2 ? 0.9 : f < V1 + VO.ten * 30 + 3 ? 0.36 : f < q - 2 ? 0.6 : f < q + VO.cau * 30 + 4 ? 0.36 : 0.78)} /><Say id="ten" at={V1} /><Say id="cau" at={q} /></>;
const Flash: React.FC<{ s: number; o?: number; k?: number }> = ({ s, o = 0.7, k = 3 }) => s < 0 || s > 20 ? null : <AbsoluteFill style={{ background: '#fff', opacity: o * Math.exp(-s / k) }} />;
const Name: React.FC<{ x: number; y: number; f: number; k?: number; o?: number }> = ({ x, y, f, k = 1, o = 1 }) => <g opacity={o}><Shout x={x} y={y} s={f - V1} size={74 * k}>CRISTIANO</Shout><Shout x={x} y={y + 124 * k} s={f - VR} size={136 * k} color={NEO}>RONALDO!</Shout></g>;
const Line7: React.FC<{ x: number; y: number; f: number; q: number; k?: number }> = ({ x, y, f, q, k = 1 }) => <><Shout x={x} y={y} s={f - q} size={118 * k} color={GOLD}>SIÊU PHẨM</Shout><Shout x={x} y={y + 138 * k} s={f - v3(q)} size={118 * k}>CỦA SỐ 7</Shout></>;
/** Nền tối dần về bên phải để chữ dễ đọc. */
const Side: React.FC<{ x: number; o: number }> = ({ x, o }) => <><defs><linearGradient id="sd" x1="0" x2="1"><stop offset="0" stopColor="#020B10" stopOpacity="0" /><stop offset="0.45" stopColor="#020B10" stopOpacity="0.9" /></linearGradient></defs><rect x={x} width={W - x} height={H} fill="url(#sd)" opacity={o} /></>;

/* ---------- Mẫu 1: hai đường bay. Dừng ở cú vung chân, thả cú sút, dừng khi bóng đang ở NGOÀI cột, rồi cho bóng thật bẻ vào lưới ---------- */
const GO = 74, OUTF = 334, STOP = GO + 14, IN = STOP + 38, LAST = 384, NET = IN + 18, Q1 = STOP - 2;
const i0 = (n: number) => Math.max(0, Math.min(PATH.corner.length - 1, Math.round(n) - PATH.first));
/** Đường bay trong tọa độ footage của khung n: neo vào góc trên khung thành nên bám đúng khi máy lia. */
const track = (key: 'real' | 'straight', n: number, a: number, b: number): P2[] => { const c = PATH.corner[i0(n)], z = PATH.zoom[i0(n)]; return PATH[key].slice(i0(a), i0(b) + 1).map(([x, y]): P2 => [c[0] + x * z, c[1] + y * z]); };
const Mau1: React.FC = () => {
  const f = useCurrentFrame(), s = f - FRZ, s2 = f - STOP, s3 = f - IN;
  const n = f < FRZ ? 278 + 14 * Math.min(1, f / (FRZ - 1)) : f < GO ? 292 : f < STOP ? 292 + (OUTF - 292) * ((f - GO) / 14) : f < IN ? OUTF : Math.min(LAST, OUTF + (s3 * (LAST - OUTF)) / 18), m = Math.round(n);
  const a = safe({ x: 900, y: 620, z: FULL + 0.05 * prog(f, 0, GO) + (s >= 0 ? 0.05 * Math.exp(-s / 6) : 0) }), sh = (s2 >= 0 ? 12 * Math.exp(-s2 / 5) : 0) + (f >= NET ? 24 * Math.exp(-(f - NET) / 6) : 0);
  const cam = f < GO ? a : safe({ x: smooth(f, GO, STOP, a.x, 1080) + sh * Math.sin(f * 2.1), y: 600 + sh * Math.cos(f * 2.7), z: FULL + 0.05 * prog(f, STOP, IN) + 0.1 * prog(f, NET, NET + 40) });
  const live = m >= 310, c = PATH.corner[i0(m)], b = PATH.ball[i0(m)] as P2, z = PATH.zoom[i0(m)], past = live ? track('real', m, 304, m) : [], red = live ? track('straight', m, 304, 304 + 70 * prog(f, STOP + 4, STOP + 24)) : [], lead = red[red.length - 1];
  const gone = prog(f, NET + 4, NET + 14), post: P2[] = [[c[0], c[1] + 760 * z], [c[0], c[1]], [c[0] + PATH.post[2][0] * z, c[1] + PATH.post[2][1] * z]];
  return <AbsoluteFill><Shot n={m} cam={cam} dim={f < GO ? prog(s, 0, 8) : f < STOP ? 1 - prog(f, GO, GO + 3) : 0.8 * prog(s2, 0, 6) * (1 - 0.6 * prog(s3, 0, 6))} ball={f < GO}>
    {f < GO && <Neon n={292} s={s} f={f} z={cam.z * 1.15} scan={(s - 16) / 30} />}
    {f < GO && s > 4 && <circle cx={1085} cy={873} r={50 + 4 * Math.sin(f / 2)} fill="none" stroke={GOLD} strokeWidth={7} opacity={prog(s, 4, 10)} />}
    {live && f >= STOP && <g strokeLinecap="round" strokeLinejoin="round" fill="none">
      <defs><clipPath id="bw"><path d={d(circle(b, 42))} /></clipPath></defs>
      <path d={line(post)} stroke={f >= NET ? GOLD : NEO} strokeWidth={9} opacity={0.75 * prog(s2, 0, 8)} />
      {red.length > 1 && <g opacity={1 - 0.75 * gone}><path d={line(red)} stroke={HOT} strokeWidth={26} opacity={0.28} /><path d={line(red)} stroke={HOT} strokeWidth={8} strokeDasharray="20 18" /></g>}
      {lead && red.length > 3 && s3 < 0 && <circle cx={lead[0]} cy={lead[1]} r={40} stroke={HOT} strokeWidth={6} strokeDasharray="12 10" />}
      <path d={line(past)} stroke={GOLD} strokeWidth={34} opacity={0.22} /><path d={line(past)} stroke={GOLD} strokeWidth={11} /><path d={line(past)} stroke="#FFF8DC" strokeWidth={4} />
      <image href={clip(m)} width={W} height={H} clipPath="url(#bw)" preserveAspectRatio="none" /><circle cx={b[0]} cy={b[1]} r={46 + (s2 < 30 ? 90 * (1 - prog(s2, 0, 12)) : 0)} stroke={GOLD} strokeWidth={8} /></g>}</Shot>
    <Screen>{f < GO && <><Side x={1080} o={0.9 * prog(s, 2, 12)} /><Name x={1520} y={430} f={f} /></>}
      {f >= STOP && <g opacity={1 - prog(f, IN, IN + 5)}><Shout x={pt(cam, [1600, 0])[0]} y={600} s={s2 - 12} size={64} color={HOT}>RA NGOÀI?</Shout></g>}
      {f >= Q1 && <><defs><linearGradient id="lo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#020B10" stopOpacity="0" /><stop offset="0.6" stopColor="#020B10" stopOpacity="0.9" /></linearGradient></defs><rect y={690} width={W} height={390} fill="url(#lo)" opacity={0.95} /><Shout x={610} y={960} s={f - Q1} size={128} color={GOLD}>SIÊU PHẨM</Shout><Shout x={1370} y={960} s={f - v3(Q1)} size={128}>CỦA SỐ 7</Shout></>}
      {f >= STOP + 8 && <T x={W - 56} y={770} size={30} weight={700} color={HOT} anchor="end" halo>Đường đỏ: nếu bóng không xoáy (mô hình)</T>}</Screen>
    <Flash s={s} o={0.55} /><Flash s={s2} o={0.5} /><Flash s={f - NET} o={0.7} /><Note name="MẪU 1: Hai đường bay" /><Voice music="m1" q={Q1} />
    <Sfx at={FRZ} name="hit" volume={0.55} /><Sfx at={FRZ + 14} name="scan" volume={0.4} /><Sfx at={GO + 2} name="kick" volume={0.9} /><Sfx at={GO + 3} name="whoosh" volume={0.6} /><Sfx at={STOP} name="lock" volume={0.55} /><Sfx at={v3(Q1)} name="stamp" volume={0.5} /><Sfx at={IN} name="whoosh" volume={0.7} /><Sfx at={NET} name="net" volume={0.8} /><Sfx at={NET + 2} name="roar" volume={0.6} /></AbsoluteFill>;
};

/* ---------- Mẫu 2: số 7 khổng lồ dựng lên sau lưng Ronaldo, quả bóng thật nằm ngay trên đỉnh đầu ---------- */
const run2 = (f: number) => Math.min(466, 454 + Math.floor(f / 2));
const SEVEN: P2[] = [[392, 212], [912, 212], [912, 335], [672, 985], [505, 985], [742, 352], [392, 352]];
const Mau2: React.FC = () => {
  const f = useCurrentFrame(), s = f - FRZ, up = prog(s, 2, 16), hit = s >= 0 ? Math.exp(-s / 6) : 0, land = s >= 16 ? 16 * Math.exp(-(s - 16) / 5) : 0, z = 1.27 + 0.06 * prog(f, 0, 190) + 0.05 * hit, cam = safe({ x: 700 + land * Math.sin(f * 2.1), y: 612 + land * Math.cos(f * 2.7), z }), dy = 900 * (1 - up) ** 2;
  const seven = SEVEN.map(([x, y]): P2 => [x, y + dy]), b = hero(466).ball, sweep = -300 + ((s * 26) % 1500), glow = 0.5 + 0.5 * Math.sin(f / 7);
  return <AbsoluteFill><Shot n={run2(f)} cam={cam} dim={prog(s, 0, 8) * 1.05} ball tight={s > 0} back={s > 0 && <>
      <defs><linearGradient id="g7" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF3C4" /><stop offset="0.35" stopColor={GOLD} /><stop offset="1" stopColor="#B4540A" /></linearGradient><radialGradient id="r7" gradientUnits="userSpaceOnUse" cx={650} cy={560} r={900}><stop offset="0" stopColor={GOLD} stopOpacity="0.55" /><stop offset="1" stopColor={HOT} stopOpacity="0" /></radialGradient><radialGradient id="du"><stop offset="0" stopColor="#E8D6AE" stopOpacity="0.8" /><stop offset="1" stopColor="#E8D6AE" stopOpacity="0" /></radialGradient><clipPath id="c7"><path d={d(seven)} /></clipPath><clipPath id="gr"><rect x={-200} y={-200} width={2400} height={1190} /></clipPath></defs>
      <g opacity={up}>{Array.from({ length: 18 }, (_, i) => { const a = (i * Math.PI) / 9 + f * 0.006, w = 0.05 + 0.05 * rnd(i); return <path key={i} d={`M650 560L${650 + 1700 * Math.cos(a - w)} ${560 + 1700 * Math.sin(a - w)}L${650 + 1700 * Math.cos(a + w)} ${560 + 1700 * Math.sin(a + w)}Z`} fill="url(#r7)" opacity={0.6} />; })}</g>
      <g clipPath="url(#gr)">{Array.from({ length: 9 }, (_, i) => <path key={i} d={d(seven.map(([x, y]): P2 => [x + (9 - i) * 5, y + (9 - i) * 2.4]))} fill="#5A2303" stroke="#2C1000" strokeWidth={2} />)}
        <path d={d(seven)} fill="url(#g7)" /><g clipPath="url(#c7)"><path d={`M${392 + sweep} 200l120 0l-300 800l-120 0Z`} fill="#fff" opacity={0.55} /></g><path d={d(seven)} fill="none" stroke="#FFF8DC" strokeWidth={5} strokeLinejoin="round" /></g>
      {s > 14 && Array.from({ length: 26 }, (_, i) => { const k = prog(s, 14, 40 + 30 * rnd(i)); return k < 1 && <ellipse key={i} cx={590 + (rnd(i) - 0.5) * 900 * k} cy={985 - 90 * rnd(i + 5) * k} rx={20 + 50 * k} ry={10 + 22 * k} fill="url(#du)" opacity={0.5 * (1 - k) * Math.min(1, k * 4)} />; })}</>}>
    <Neon n={466} s={s - 12} f={f} z={cam.z * 1.1} scan={(s - 34) / 32} />
    {s > 12 && <><circle cx={b[0]} cy={b[1]} r={52 + 4 * glow} fill="none" stroke="#fff" strokeWidth={7} opacity={prog(s, 12, 18)} /><circle cx={b[0]} cy={b[1]} r={52 + 170 * ((s % 34) / 34)} fill="none" stroke={GOLD} strokeWidth={5} opacity={1 - (s % 34) / 34} /></>}</Shot>
    <Screen><Side x={1080} o={0.92 * prog(s, 2, 14)} /><Name x={1550} y={340} f={f} k={0.88} /><Line7 x={1550} y={640} f={f} q={V2} k={0.94} /></Screen>
    <Flash s={s} o={0.55} /><Note name="MẪU 2: Số 7 khổng lồ" /><Voice music="m2" q={V2} />
    <Sfx at={FRZ} name="hit" volume={0.55} /><Sfx at={FRZ + 2} name="riser" volume={0.3} /><Sfx at={FRZ + 16} name="boom" volume={0.6} /><Sfx at={V2} name="stamp" volume={0.45} /><Sfx at={v3(V2)} name="stamp" volume={0.55} /></AbsoluteFill>;
};

/* ---------- Mẫu 3: hầm gió. Quả bóng thật xoay, những dải khói lướt qua và bị bẻ cong quanh nó ---------- */
const WIND = 72, BR = 62, GROW = 0.3;
/** Tâm quả bóng khi đã phóng: giữ mép dưới đứng yên nên không che mặt. */
const BC: P2 = [hero(466).ball[0], hero(466).ball[1] - 41 * GROW];
/** Dòng khí lý tưởng quanh vật tròn có xoáy: chỉ là hình minh họa, không phải kết quả đo. */
const STREAM: P2[][] = Array.from({ length: 23 }, (_, j) => { const b = BC, p: P2 = [-120, b[1] - 440 + j * 40], out: P2[] = [[p[0], p[1]]];
  for (let i = 0; i < 520; i++) { const x = p[0] - b[0], y = p[1] - b[1], r2 = Math.max(x * x + y * y, BR * BR), k = (BR * BR) / r2, g = 1.7 * BR / r2; p[0] += 4 * (1 - (k * (x * x - y * y)) / r2 - g * y); p[1] += 4 * ((-2 * k * x * y) / r2 + g * x); out.push([p[0], p[1]]); } return out; });
const Mau3: React.FC = () => {
  const f = useCurrentFrame(), s = f - FRZ, w = f - WIND, on = prog(w, 0, 16), hit = (s >= 0 ? Math.exp(-s / 6) : 0) + (w >= 0 ? Math.exp(-w / 6) : 0), b: P2 = w < 0 ? hero(466).ball : [hero(466).ball[0], hero(466).ball[1] - 41 * GROW * on], b0 = hero(466).ball, z = 1.24 + 0.03 * prog(f, 0, 190) + 0.03 * hit, sh = w >= 0 ? 14 * Math.exp(-w / 6) : 0, cam = safe({ x: 700 + sh * Math.sin(f * 2.1), y: 612 + sh * Math.cos(f * 2.7), z });
  const spin = w < 0 ? 0 : -(w * 9), q = WIND + 4;
  return <AbsoluteFill><Shot n={run2(f)} cam={cam} dim={prog(s, 0, 8) * (1 + 0.15 * on)} ball={w < 0} back={w >= 0 && <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {STREAM.map((p, j) => { const near = Math.exp(-(((j - 11) / 5) ** 2)); return <g key={j}><path d={line(p)} stroke="#BFF9FF" strokeWidth={9} opacity={(0.05 + 0.1 * near) * on} /><path d={line(p)} pathLength={1000} stroke={j < 11 ? NEO : GOLD} strokeWidth={2.5 + 3 * near} strokeDasharray={`${90 + 60 * rnd(j)} ${160 + 60 * rnd(j + 4)}`} strokeDashoffset={-f * 11 - 400 * rnd(j)} opacity={(0.35 + 0.65 * near) * on} /></g>; })}
      <circle cx={b[0]} cy={b[1]} r={BR + 40} fill="#FFF3C4" stroke="none" opacity={0.2 * on} />{[0, 120, 240].map((a) => <circle key={a} cx={b[0]} cy={b[1]} r={BR + 14} pathLength={360} strokeDasharray="70 290" stroke={GOLD} strokeWidth={8} opacity={on} transform={`rotate(${a + spin * 0.8} ${b[0]} ${b[1]})`} />)}</g>}>
    <Neon n={466} s={s} f={f} z={cam.z * 1.1} scan={(s - 16) / 30} />
    {w < 0 && s > 6 && <circle cx={b[0]} cy={b[1]} r={52 + 4 * Math.sin(f / 2)} fill="none" stroke={GOLD} strokeWidth={7} />}
    {w >= 0 && <g transform={`translate(${b[0]} ${b[1]}) rotate(${spin}) scale(${1 + GROW * on}) translate(${-b0[0]} ${-b0[1]})`}><defs><clipPath id="bs"><circle cx={b0[0]} cy={b0[1]} r={41} /></clipPath></defs><image href={clip(466)} width={W} height={H} preserveAspectRatio="none" clipPath="url(#bs)" /></g>}</Shot>
    <Screen><Side x={1080} o={0.92 * prog(s, 2, 14) * (1 - 0.25 * on)} /><Name x={1520} y={330} f={f} k={0.98} /><Line7 x={1520} y={640} f={f} q={q} k={1} /></Screen>
    <Flash s={s} o={0.5} /><Flash s={w} o={0.8} k={3.5} /><Note name="MẪU 3: Hầm gió (minh họa)" /><Voice music="m3" q={q} />
    <Sfx at={FRZ} name="hit" volume={0.55} /><Sfx at={FRZ + 14} name="scan" volume={0.4} /><Sfx at={WIND} name="boom" volume={0.7} /><Sfx at={WIND} name="whoosh" volume={0.8} /><Sfx at={WIND + 20} name="whoosh" volume={0.45} /><Sfx at={v3(q)} name="stamp" volume={0.5} /></AbsoluteFill>;
};
const size = { width: W, height: H, fps: 30 };
registerRoot(() => <><Composition id="Mau1" component={Mau1} {...size} durationInFrames={205} /><Composition id="Mau2" component={Mau2} {...size} durationInFrames={185} /><Composition id="Mau3" component={Mau3} {...size} durationInFrames={190} /></>);
