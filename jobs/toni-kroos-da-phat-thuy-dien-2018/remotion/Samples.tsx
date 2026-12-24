import React from 'react';
import { AbsoluteFill, Audio, Composition, Sequence, registerRoot, staticFile, useCurrentFrame } from 'remotion';
import { ensureChannelFonts } from '../../../src/fonts';
import { Screen, Sfx, line, type P2 } from './kit';
import { T } from '../../cu-sut-phat-roberto-carlos-1997/remotion/field';
import { H, W, prog } from '../../cu-sut-phat-roberto-carlos-1997/remotion/theme';
import { SLUG } from './timeline';
import { FULL, HOT, Lock, NEO, Neon, Shot, Shout, pt, pushIn, safe } from './tech';
import { ballOn, path } from './flight';
import VO from './sample-timing.json';

ensureChannelFonts();
const GOLD = '#FFC83D', FRZ = 24, HOLDN = 260;
const snd = (x: string) => staticFile(`jobs/${SLUG}/audio/sample/${x}.wav`);
const Say: React.FC<{ id: keyof typeof VO; at: number }> = ({ id, at }) => <Sequence from={at} layout="none"><Audio src={snd(id)} /></Sequence>;
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
/** Mốc chữ khớp giọng: "Toni Kroos!" rồi "Góc nào, cho anh sút vậy?" */
const V1 = FRZ + 3, V2 = V1 + Math.ceil(VO.ten * 30) + 7, V3 = V2 + Math.round(VO.cau * 30 * 0.42);
const Note: React.FC<{ name: string }> = ({ name }) => <Screen>
  <T x={56} y={H - 34} size={24} weight={600} color="#C9D6D7" halo>Tư liệu trận đấu: FIFA</T><T x={W / 2} y={H - 34} size={24} weight={700} color="#C9D6D7" anchor="middle" halo>{name}</T><T x={W - 56} y={H - 34} size={24} weight={800} color="#FF6B4A" anchor="end" halo>BẢN NHÁP NỘI BỘ, chưa có giấy phép footage</T></Screen>;
const Voice: React.FC<{ music: string; q?: number }> = ({ music, q = V2 }) => <><Audio src={snd(music)} volume={(f) => (f < V1 - 2 ? 0.9 : f < V1 + VO.ten * 30 + 3 ? 0.36 : f < q - 2 ? 0.6 : f < q + VO.cau * 30 + 4 ? 0.36 : 0.75)} /><Say id="ten" at={V1} /><Say id="cau" at={q} /></>;
const Flash: React.FC<{ s: number; o?: number; k?: number }> = ({ s, o = 0.7, k = 3 }) => s < 0 || s > 20 ? null : <AbsoluteFill style={{ background: '#fff', opacity: o * Math.exp(-s / k) }} />;
const runIn = (f: number) => Math.min(HOLDN, 254 + Math.floor(f / 4));
const poly = (p: P2[]) => `${line(p)}Z`;
/** Bốn góc khung thành và quả bóng ở khung 260. */
const G: P2[] = [[566, 282], [970, 292], [977, 590], [570, 637]], B0: P2 = [1016, 818];

/* ---------- Mẫu 1: chùm sáng góc sút, từ quả bóng mở ra bốn góc khung thành ---------- */
const Mau1: React.FC = () => {
  const f = useCurrentFrame(), n = runIn(f), s = f - FRZ, open = prog(s, 6, 34), sw = 0.5 + 0.5 * Math.sin((s - 34) / 13), cam = safe({ x: 960, y: 620, z: FULL + 0.05 * prog(f, 0, 190) + 0.05 * (s >= 0 ? Math.exp(-s / 6) : 0) });
  const mid: P2 = [772, 450], q = G.map(([x, y]): P2 => [mid[0] + (x - mid[0]) * open, mid[1] + (y - mid[1]) * open]), top: P2 = [G[0][0] + (G[1][0] - G[0][0]) * sw, G[0][1] + (G[1][1] - G[0][1]) * sw], bot: P2 = [G[3][0] + (G[2][0] - G[3][0]) * sw, G[3][1] + (G[2][1] - G[3][1]) * sw];
  return <AbsoluteFill><Shot n={n} cam={cam} dim={prog(s, 0, 8)} ball back={s > 0 && <>
      <defs><linearGradient id="fan" gradientUnits="userSpaceOnUse" x1={B0[0]} y1={B0[1]} x2={mid[0]} y2={mid[1]}><stop offset="0" stopColor={GOLD} stopOpacity="0.75" /><stop offset="1" stopColor={GOLD} stopOpacity="0.12" /></linearGradient></defs>
      {([[0, 1], [1, 2], [2, 3], [3, 0]] as const).map(([a, b], i) => <path key={i} d={poly([B0, q[a], q[b]])} fill="url(#fan)" opacity={0.55 * prog(s, 4, 12)} />)}
      {open >= 1 && <path d={poly([B0, top, bot])} fill={GOLD} opacity={0.4} />}
      {[0, 1, 2].map((i) => { const k = ((s + i * 14) % 42) / 42; return s > 10 && <path key={i} d={poly(G.map(([x, y]): P2 => [B0[0] + (x - B0[0]) * k, B0[1] + (y - B0[1]) * k]))} fill="none" stroke={GOLD} strokeWidth={4} opacity={(1 - k) * open} />; })}
      <path d={poly(q)} fill="none" stroke={GOLD} strokeWidth={22} opacity={0.25 * open} /><path d={poly(q)} fill="none" stroke="#FFF1C2" strokeWidth={6} opacity={prog(s, 4, 12)} strokeLinejoin="round" />
      {q.map((p, i) => <path key={i} d={line([B0, p])} stroke={GOLD} strokeWidth={4} opacity={0.9 * prog(s, 4, 12)} />)}</>}>
    <Neon n={n} s={s} f={f} z={cam.z * 1.25} scan={(s - 18) / 34} />
    {s > 0 && <><circle cx={B0[0]} cy={B0[1]} r={37 + 3 * Math.sin(f / 3)} fill="none" stroke={GOLD} strokeWidth={7} /></>}</Shot>
    <Screen><rect x={1130} y={0} width={W - 1130} height={H} fill="url(#sd)" opacity={0.85 * prog(s, 2, 12)} /><defs><linearGradient id="sd" x1="0" x2="1"><stop offset="0" stopColor="#020B10" stopOpacity="0" /><stop offset="0.45" stopColor="#020B10" stopOpacity="0.9" /></linearGradient></defs>
      <Shout x={1500} y={340} s={f - V1} size={104} color={NEO}>TONI KROOS!</Shout><Shout x={1500} y={500} s={f - V2} size={140} color={GOLD}>GÓC NÀO</Shout><Shout x={1500} y={630} s={f - V3} size={92}>CHO ANH SÚT?</Shout></Screen>
    <Flash s={s} o={0.55} /><Note name="MẪU 1: Chùm sáng góc sút (minh họa)" /><Voice music="m1" />
    <Sfx at={FRZ} name="hit" volume={0.6} /><Sfx at={FRZ + 6} name="scan" volume={0.45} /><Sfx at={FRZ + 34} name="lock" volume={0.4} /><Sfx at={V2} name="stamp" volume={0.45} /><Sfx at={V3} name="stamp" volume={0.5} /></AbsoluteFill>;
};

/* ---------- Mẫu 2: ống ngắm khóa Kroos, rồi quăng tới góc xa khung thành ---------- */
const Mau2: React.FC = () => {
  const f = useCurrentFrame(), n = runIn(f), s = f - FRZ, a: P2 = [770, 610], b: P2 = [955, 318], go = prog(f, V2 - 4, V2 + 12), kick = f > V3 ? Math.exp(-(f - V3) / 5) : 0;
  const t: P2 = [a[0] + (b[0] - a[0]) * go, a[1] + (b[1] - a[1]) * go], z = FULL + (1.62 - FULL) * prog(s, 0, 14) + 0.4 * go + 0.12 * kick, cam = safe({ x: t[0] - 330 / z, y: t[1], z }), c = pt(cam, t);
  const sway: P2 = [6 * Math.sin(f / 9) * (1 - go), 5 * Math.cos(f / 11) * (1 - go)], x = c[0] + sway[0], y = c[1] + sway[1], r = 1300 - (1300 - 440) * prog(s, 0, 14) - 150 * go - 26 * kick, on = prog(s, 0, 8), red = f > V3 ? HOT : NEO;
  return <AbsoluteFill><Shot n={n} cam={cam} dim={0.55 * on} ball><Neon n={n} s={s} f={f} z={cam.z * 1.15} scan={(s - 14) / 26} /></Shot>
    {s > 0 && <Screen><path d={`M0 0H${W}V${H}H0Z M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`} fillRule="evenodd" fill="#01070A" opacity={0.93 * on} />
      <g fill="none" stroke={red}><circle cx={x} cy={y} r={r} strokeWidth={10} /><circle cx={x} cy={y} r={r + 20} strokeWidth={3} opacity={0.5} /><circle cx={x} cy={y} r={r - 26} strokeWidth={12} strokeDasharray="3 21" opacity={0.75} transform={`rotate(${f * 0.8} ${x} ${y})`} />
        <path d={`M${x - r} ${y}H${x - 60}M${x + 60} ${y}H${x + r}M${x} ${y - r}V${y - 60}M${x} ${y + 60}V${y + r}`} strokeWidth={4} opacity={0.85} />{Array.from({ length: 5 }, (_, i) => <path key={i} d={`M${x - 14} ${y + 90 + i * 36}h28M${x + 90 + i * 36} ${y - 14}v28M${x - 90 - i * 36} ${y - 14}v28`} strokeWidth={3} opacity={0.7} />)}
        {f > V3 && <><circle cx={x} cy={y} r={34 + 60 * kick} strokeWidth={8} /><circle cx={x} cy={y} r={34 + 260 * prog(f, V3, V3 + 18)} strokeWidth={5} opacity={1 - prog(f, V3, V3 + 18)} /></>}</g>{s > 6 && <circle cx={x} cy={y} r={f > V3 ? 10 : 6} fill={HOT} />}</Screen>}
    <Screen><Shout x={90} y={420} s={f - V1} size={100} color={NEO} anchor="start">TONI KROOS!</Shout><Shout x={90} y={575} s={f - V2} size={140} color={GOLD} anchor="start">GÓC NÀO</Shout><Shout x={90} y={700} s={f - V3} size={88} anchor="start">CHO ANH SÚT?</Shout></Screen>
    <Flash s={s} o={0.5} /><Note name="MẪU 2: Ống ngắm" /><Voice music="m2" />
    <Sfx at={FRZ} name="hit" volume={0.55} /><Sfx at={FRZ + 10} name="lock" volume={0.6} /><Sfx at={V2 - 5} name="whoosh" volume={0.6} /><Sfx at={V3} name="lock" volume={0.7} /><Sfx at={V3} name="hit" volume={0.45} /></AbsoluteFill>;
};

/* ---------- Mẫu 3: bóng hóa sao chổi, vệt lửa bám đúng đường bay thật ---------- */
const K0 = 62, NET = K0 + 54;
const Fire: React.FC<{ n: number; m: number; f: number }> = ({ n, m, f }) => {
  const p = path(262, m, n), N = p.length, e = p[N - 1];
  return <g>
    <defs><filter id="fb" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={11} /></filter><radialGradient id="fh" gradientUnits="userSpaceOnUse" cx={e[0]} cy={e[1]} r={150}><stop offset="0" stopColor="#FFF8DC" stopOpacity="0.9" /><stop offset="0.25" stopColor={GOLD} stopOpacity="0.55" /><stop offset="1" stopColor={HOT} stopOpacity="0" /></radialGradient></defs>
    <g filter="url(#fb)">{p.slice(1).map((q, i) => { const k = (i + 1) / N; return <path key={i} d={line([p[i], q])} stroke={HOT} strokeWidth={10 + 46 * k} strokeLinecap="round" opacity={0.3 + 0.5 * k} />; })}</g>
    {p.slice(1).map((q, i) => { const k = (i + 1) / N; return <path key={i} d={line([p[i], q])} stroke={GOLD} strokeWidth={4 + 20 * k} strokeLinecap="round" />; })}
    <path d={line(p)} fill="none" stroke="#FFF8DC" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
    {Array.from({ length: 60 }, (_, i) => { const life = ((f * 0.045 + rnd(i)) % 1), j = Math.floor(rnd(i + 40) * (N - 1)), [x, y] = p[j], a = 6.28 * rnd(i + 9); return <circle key={i} cx={x + 60 * life * Math.cos(a)} cy={y + 60 * life * Math.sin(a) + 30 * life * life} r={1.5 + 4 * rnd(i + 3) * (1 - life)} fill={i % 3 ? GOLD : HOT} opacity={1 - life} />; })}
    <circle cx={e[0]} cy={e[1]} r={150} fill="url(#fh)" /></g>;
};
const Mau3: React.FC = () => {
  const f = useCurrentFrame(), n = f < K0 ? runIn(f) : Math.min(292, 262 + Math.floor((f - K0) / 2)), s = f - FRZ, fly = f >= K0, m = Math.min(292, 262 + Math.max(0, f - K0) / 2), sh = fly ? 22 * Math.exp(-(f - K0) / 6) + (f > NET ? 14 * Math.exp(-(f - NET) / 6) : 0) : 0;
  const end = ballOn(292, 292), z = FULL + 0.12 * prog(s, 0, 14) - 0.08 * prog(f, K0, K0 + 12) + 0.35 * prog(f, NET + 4, NET + 40), cam = safe({ x: 900 + sh * Math.sin(f * 2.1) + (end[0] + 60 - 900) * prog(f, NET, NET + 40), y: 620 + sh * Math.cos(f * 2.7), z }), q = K0 + 4, q3 = q + (V3 - V2);
  return <AbsoluteFill><Shot n={n} cam={cam} dim={(fly ? 1 - 0.55 * prog(f, K0, K0 + 10) : prog(s, 0, 8)) * (s > 0 ? 1 : 0)} ball={!fly}>
      {s > 0 && !fly && <><circle cx={B0[0]} cy={B0[1]} r={34 + 5 * Math.sin(f / 2)} fill="none" stroke={GOLD} strokeWidth={8} />{[0, 1, 2].map((i) => { const k = 1 - ((s + i * 6) % 18) / 18; return <circle key={i} cx={B0[0]} cy={B0[1]} r={36 + 170 * k} fill="none" stroke={HOT} strokeWidth={5} opacity={(1 - k) * prog(s, 4, 10)} />; })}</>}
      {n <= 263 && <Neon n={n} s={s} f={f} z={cam.z * 1.25} scan={(s - 8) / 26} />}{fly && m > 262 && <Fire n={n} m={m} f={f} />}</Shot>
    <Screen>{f < q && <Shout x={W / 2} y={960} s={f - V1} size={150} color={NEO}>TONI KROOS!</Shout>}<Shout x={530} y={960} s={f - q} size={120} color={GOLD}>GÓC NÀO</Shout><Shout x={1310} y={960} s={f - q3} size={112}>CHO ANH SÚT?</Shout></Screen>
    <Flash s={s} o={0.45} /><Flash s={f - K0} o={0.9} k={3.5} /><Flash s={f - NET} o={0.5} /><Note name="MẪU 3: Sao chổi" /><Voice music="m3" q={q} />
    <Sfx at={FRZ} name="hit" volume={0.55} /><Sfx at={K0} name="kick" volume={0.9} /><Sfx at={K0} name="boom" volume={0.7} /><Sfx at={K0 + 6} name="whoosh" volume={0.6} /><Sfx at={NET} name="net" volume={0.7} /><Sfx at={NET + 4} name="roar" volume={0.55} /></AbsoluteFill>;
};

/* ---------- Phong cách mới: trọn bàn thắng với nhạc, viền bám chuyển động, chú thích khóa mục tiêu ---------- */
const STOP = 227, LIVE = 250, HOLD = 250 + 4 * 14, SW = HOLD + 72, END = SW + 110;
const Phong: React.FC = () => {
  const f = useCurrentFrame(), plain = (n: number, z = FULL, x = 960) => <Shot n={n} cam={safe({ x, y: 618, z })} />;
  let v: React.ReactNode;
  if (f < 128) v = plain(46 + f, FULL + 0.22 * prog(f, 0, 43) * (1 - prog(f, 50, 80)), 700 + 260 * prog(f, 50, 84));
  else if (f < 168) v = plain(378 + (f - 128));
  else if (f < STOP) v = plain(424 + (f - 168));
  else if (f < LIVE) v = <>{plain(Math.max(246, 290 - (f - STOP) * 2))}<Screen>{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} y={(i * 211 + f * 97) % H} width={W} height={6} fill="#fff" opacity={0.28} />)}<T x={W / 2} y={960} size={90} weight={900} anchor="middle" halo>◀◀</T></Screen></>;
  else {
    const n = Math.min(HOLDN, 246 + Math.floor((f - LIVE) / 4)), s = f - HOLD, foot: P2 = [952, 838], far: P2 = [962, 312], base = safe({ x: 800, y: 618, z: 1.3 }), A = pushIn(base, [840, 720], 1.55, s, 18), cam = f < HOLD ? base : f < SW ? A : pushIn(A, [880, 560], 1.32, f - SW, 20), dk = prog(f, SW + 22, SW + 48), arc = path(262, 262 + 24.5 * dk, HOLDN);
    v = <><Shot n={n} cam={cam} dim={prog(f, LIVE, LIVE + 12) * 0.85} ball><Neon n={n} s={f - LIVE} f={f} z={cam.z * 1.15} scan={(f - HOLD) / 36} />
        {dk > 0 && <g fill="none" stroke={GOLD} strokeLinecap="round"><path d={line([B0, ...arc])} strokeWidth={16} opacity={0.25} /><path d={line([B0, ...arc])} strokeWidth={5} strokeDasharray="14 12" /></g>}</Shot>
      <Screen><Lock p={pt(cam, foot)} r={78} s={s - 8} f={f} text="CHÂN TRỤ" sub="cắm ngay sát quả bóng" dx={-260} dy={70} color={NEO} out={1 - prog(f, SW - 6, SW)} /><Lock p={pt(cam, far)} r={90} s={f - SW - 10} f={f} text="GÓC XA" sub="nơi quả bóng sẽ tới" dx={300} dy={130} color={GOLD} /></Screen></>;
  }
  return <AbsoluteFill style={{ background: '#000' }}>{v}<Flash s={f - 43} o={0.35} /><Note name={f < STOP ? 'NHẠC MỚI: trọn bàn thắng' : 'PHONG CÁCH MỚI: viền và chú thích'} />
    <Audio src={snd('goal')} volume={(q) => (q < 40 ? 0.5 : 1)} /><Say id="nhin" at={1} /><Sfx at={43} name="kick" volume={0.9} /><Sfx at={71} name="net" volume={0.6} /><Sfx at={73} name="roar" volume={0.55} /><Sfx at={165} name="roar" volume={0.4} />
    <Sfx at={STOP} name="whoosh" volume={0.7} /><Say id="khoan" at={STOP + 4} /><Sfx at={LIVE} name="scan" volume={0.4} /><Sfx at={HOLD} name="hit" volume={0.6} /><Sfx at={HOLD + 8} name="lock" volume={0.55} /><Say id="tru" at={HOLD + 14} /><Sfx at={SW} name="whoosh" volume={0.45} /><Sfx at={SW + 10} name="lock" volume={0.55} /><Say id="xa" at={SW + 12} /></AbsoluteFill>;
};
const size = { width: W, height: H, fps: 30 };
registerRoot(() => <><Composition id="Mau1" component={Mau1} {...size} durationInFrames={180} /><Composition id="Mau2" component={Mau2} {...size} durationInFrames={180} /><Composition id="Mau3" component={Mau3} {...size} durationInFrames={200} /><Composition id="PhongCach" component={Phong} {...size} durationInFrames={END} /></>);

