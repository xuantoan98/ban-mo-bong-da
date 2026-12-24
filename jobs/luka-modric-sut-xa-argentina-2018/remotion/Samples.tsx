import React from 'react';
import { AbsoluteFill, Audio, Composition, Img, Sequence, registerRoot, staticFile, useCurrentFrame } from 'remotion';
import { ensureChannelFonts } from '../../../src/fonts';
import { Screen, Sfx, line, smooth, type P2 } from './kit';
import { T } from '../../cu-sut-phat-roberto-carlos-1997/remotion/field';
import { H, W, prog } from '../../cu-sut-phat-roberto-carlos-1997/remotion/theme';
import { SLUG } from './timeline';
import { HOT, NEO, Neon, Shot, Shout, clip, hero, safe } from './tech';
import VO from './sample-timing.json';

ensureChannelFonts();
const GOLD = '#FFC83D', FRZ = 24, HN = 456;
const snd = (x: string) => staticFile(`jobs/${SLUG}/audio/sample/${x}.wav`);
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
/** Mốc chữ khớp giọng: "Modrić!" / "Nhạc trưởng," / "ra tay rồi!" */
const V1 = FRZ + 3, V2 = V1 + Math.ceil(VO.ten * 30) + 17, V3 = V2 + Math.ceil(VO.truong * 30) + 15, END = V3 + Math.ceil(VO.ra * 30) + 60;
const Note: React.FC<{ name: string }> = ({ name }) => <Screen><T x={56} y={H - 34} size={24} weight={700} color="#C9D6D7" halo>{name}</T></Screen>;
const Voice: React.FC<{ music: string }> = ({ music }) => { const say = (f: number, a: number, s: number) => f >= a - 2 && f < a + s * 30 + 3; return <><Audio src={snd(music)} volume={(f) => (say(f, V1, VO.ten) || say(f, V2, VO.truong) || say(f, V3, VO.ra) ? 0.38 : f < V3 ? 0.7 : 0.85)} />{([['ten', V1], ['truong', V2], ['ra', V3]] as const).map(([id, at]) => <Sequence key={id} from={at} layout="none"><Audio src={snd(id)} /></Sequence>)}</>; };
const Flash: React.FC<{ s: number; o?: number; k?: number }> = ({ s, o = 0.7, k = 3 }) => s < 0 || s > 20 ? null : <AbsoluteFill style={{ background: '#fff', opacity: o * Math.exp(-s / k) }} />;
const Side: React.FC<{ x: number; o: number }> = ({ x, o }) => <><defs><linearGradient id="sd" x1="0" x2="1"><stop offset="0" stopColor="#020B10" stopOpacity="0" /><stop offset="0.4" stopColor="#020B10" stopOpacity="0.9" /></linearGradient></defs><rect x={x} width={W - x} height={H} fill="url(#sd)" opacity={o} /></>;
/** Ba dòng chữ ở cột phải, mỗi dòng đập vào đúng lúc đọc. */
const Words: React.FC<{ f: number; y?: number }> = ({ f, y = 330 }) => <><Shout x={1570} y={y} s={f - V1} size={122} color={NEO}>MODRIĆ!</Shout><Shout x={1570} y={y + 136} s={f - V2} size={74} color={GOLD}>NHẠC TRƯỞNG</Shout><Shout x={1570} y={y + 280} s={f - V3} size={92}>RA TAY RỒI!</Shout></>;
const run = (f: number) => Math.min(HN, HN - FRZ + f);
/** Nốt nhạc: thân bầu, cuống, móc. */
const Nota: React.FC<{ p: P2; r?: number; color?: string; o?: number; hook?: boolean }> = ({ p: [x, y], r = 15, color = GOLD, o = 1, hook }) => <g opacity={o}><ellipse cx={x} cy={y} rx={r * 1.25} ry={r} fill={color} transform={`rotate(-20 ${x} ${y})`} /><path d={`M${x + r * 1.15} ${y - 4}V${y - r * 4.6}${hook ? `q${r * 0.3} ${r * 1.3} ${r * 1.5} ${r * 1.9}` : ''}`} stroke={color} strokeWidth={r * 0.34} fill="none" strokeLinecap="round" /></g>;

/* ---------- Mẫu 1: khuông nhạc quấn quanh người. Tới "ra tay rồi" thì thả hình: khuông nhạc bung ra thành đường bay của quả bóng ---------- */
const GO = V3 - 6, KICK = GO + 15;
/** Bóng và chân cột phải trong góc sau lưng (1280x720), đo tay; trước khung 476 vị trí cột là ngoại suy theo nhịp lia máy. */
const TRK: [number, number, number, number, number][] = [[470, 842, 648, 1155, 659], [472, 840, 607, 1120, 659], [474, 835, 553, 1084, 659], [476, 838.4, 508, 1049, 659], [480, 828, 416.7, 980.6, 660], [484, 824, 354, 933.4, 660], [488, 837, 294, 905, 664], [492, 857.7, 254, 895.5, 670.4], [496, 860.7, 229.6, 878.3, 678.7], [500, 844, 221, 845.7, 696.6]];
const lerp = (m: number, c: number) => { const i = Math.max(0, Math.min(TRK.length - 2, TRK.findIndex((q) => q[0] > m) - 1 < 0 ? (m <= TRK[0][0] ? 0 : TRK.length - 2) : TRK.findIndex((q) => q[0] > m) - 1)), a = TRK[i], b = TRK[i + 1], k = (m - a[0]) / (b[0] - a[0]); return a[c] + (b[c] - a[c]) * k; };
const trail = (m: number): P2[] => Array.from({ length: Math.max(0, Math.round((m - 470) * 2) + 1) }, (_, i): P2 => { const j = 470 + i / 2; return [(lerp(m, 3) + lerp(j, 1) - lerp(j, 3)) * 1.5, (lerp(m, 4) + lerp(j, 2) - lerp(j, 4)) * 1.5]; });
const ring = (a: number, off: number, grow: number): P2 => { const x = 700 * grow * Math.cos(a), y = 150 * grow * Math.sin(a), t = -0.13; return [930 + x * Math.cos(t) - y * Math.sin(t), 600 + x * Math.sin(t) + y * Math.cos(t) + off * (1 + 0.25 * Math.sin(a)) + 14 * Math.sin(a * 3)]; };
const Staff: React.FC<{ from: number; to: number; k: number; f: number; front?: boolean }> = ({ from, to, k, f, front }) => {
  const pts = (off: number) => Array.from({ length: 61 }, (_, i) => ring(from + ((to - from) * i) / 60, off, 0.7 + 0.3 * k));
  return <g opacity={k} fill="none" strokeLinecap="round">{[-56, -28, 0, 28, 56].map((o) => <g key={o}><path d={line(pts(o))} stroke={GOLD} strokeWidth={16} opacity={front ? 0.22 : 0.14} /><path d={line(pts(o))} stroke={front ? '#FFE9A8' : GOLD} strokeWidth={front ? 5 : 3.5} opacity={front ? 1 : 0.75} /></g>)}
    {Array.from({ length: 12 }, (_, i) => { const a = ((i * Math.PI) / 6 + f * 0.035) % (2 * Math.PI), o = [-42, 14, -14, 42, 0, 28][i % 6]; return (a < Math.PI) === !!front && <Nota key={i} p={ring(a, o, 0.7 + 0.3 * k)} r={front ? 19 : 13} color={front ? '#fff' : GOLD} hook={i % 2 === 0} />; })}</g>;
};
const Mau1: React.FC = () => {
  const f = useCurrentFrame(), s = f - FRZ, g = f - GO, n = f < GO ? run(f) : Math.min(500, HN + g), frz = s >= 0 && g < 0, k = prog(s, 2, 18), hit = s >= 0 ? Math.exp(-s / 6) : 0, kick = f >= KICK ? 22 * Math.exp(-(f - KICK) / 6) : 0;
  const cam = safe({ x: 1110 + kick * Math.sin(f * 2.1), y: smooth(f, GO + 10, GO + 34, 500, 480) + kick * Math.cos(f * 2.7), z: 1.185 + 0.03 * prog(f, FRZ, GO) + 0.04 * hit }), tr = n > 470 ? trail(n) : [], last = tr[tr.length - 1];
  return <AbsoluteFill><Shot n={n} cam={cam} dim={frz ? prog(s, 0, 8) : 0} ball back={frz && <Staff from={Math.PI} to={2 * Math.PI} k={k} f={f} />}>
    {frz && <><Neon n={HN} s={s} f={f} z={cam.z} scan={(s - 14) / 30} /><Staff from={0} to={Math.PI} k={k} f={f} front /></>}
    {tr.length > 2 && <g fill="none" strokeLinecap="round" strokeLinejoin="round">{[-2, -1, 0, 1, 2].map((o) => { const p = tr.map(([x, y], i): P2 => [x + o * (30 - 21 * (i / Math.max(1, (500 - 470) * 2))), y]); return <g key={o}><path d={line(p)} stroke={GOLD} strokeWidth={15} opacity={0.22} /><path d={line(p)} stroke="#FFE9A8" strokeWidth={4.5} /></g>; })}
      {tr.filter((_, i) => i % 9 === 4 && i < tr.length - 6).map((p, i) => <Nota key={i} p={[p[0] + (i % 2 ? 20 : -20), p[1]]} r={18 - 1.6 * i} color="#fff" hook={i % 2 === 0} />)}
      <circle cx={last[0]} cy={last[1]} r={76 - 40 * prog(n, 472, 500)} stroke={GOLD} strokeWidth={7} /></g>}</Shot>
    <Screen><Side x={1140} o={0.92 * prog(s, 2, 14)} /><Words f={f} /></Screen>
    <Flash s={s} o={0.55} /><Flash s={f - KICK} o={0.6} /><Note name="MẪU 1: Khuông nhạc" /><Voice music="m1" />
    <Sfx at={FRZ} name="hit" volume={0.55} /><Sfx at={FRZ + 3} name="whoosh" volume={0.5} /><Sfx at={FRZ + 14} name="scan" volume={0.35} /><Sfx at={KICK} name="kick" volume={0.95} /><Sfx at={KICK + 1} name="whoosh" volume={0.7} /><Sfx at={KICK + 8} name="roar" volume={0.5} /></AbsoluteFill>;
};

/* ---------- Mẫu 2: sân cỏ hóa sân khấu. Đũa chỉ huy vẽ bằng ánh sáng, mỗi phách một ngọn đèn bật lên một người ---------- */
const BEAT = [V1 + 6, V2, V2 + 13, V3];
const LIT: [number, number, number, number, string][] = [[470, 560, 230, 560, 'OTAMENDI'], [690, 560, 190, 480, 'CABALLERO'], [1345, 620, 230, 520, 'TAGLIAFICO']];
const baton = (t: number): P2 => [1262 + 96 * Math.sin(2 * t + 0.4), 305 - 112 * Math.cos(t)];
const Mau2: React.FC = () => {
  const f = useCurrentFrame(), s = f - FRZ, up = prog(f, V3, V3 + 8), hit = [FRZ, ...BEAT].reduce((a, b) => a + (f >= b ? Math.exp(-(f - b) / 5) : 0), 0), sh = f >= V3 ? 18 * Math.exp(-(f - V3) / 6) : 0;
  const cam = safe({ x: 1110 + sh * Math.sin(f * 2.1), y: 500 + sh * Math.cos(f * 2.7), z: 1.185 + 0.025 * prog(f, 0, END) + 0.02 * hit }), t = Math.max(0, s - 2) * 0.17, tail = Array.from({ length: 46 }, (_, i) => baton(Math.max(0, t - i * 0.05))), tip = tail[0], b = hero(HN).ball;
  return <AbsoluteFill><Shot n={run(f)} cam={cam} dim={prog(s, 0, 8) * 1.18} ball under={s > 0 && LIT.map(([x, y, rx, ry], i) => { const k = prog(f, BEAT[i], BEAT[i] + 5); return k > 0 && <Img key={i} src={clip(HN)} style={{ position: 'absolute', left: 0, top: 0, width: W, height: H, opacity: k * (0.75 + 0.25 * Math.exp(-(f - BEAT[i]) / 8)), maskImage: `radial-gradient(ellipse ${rx}px ${ry}px at ${x}px ${y}px, #000 45%, transparent 100%)`, WebkitMaskImage: `radial-gradient(ellipse ${rx}px ${ry}px at ${x}px ${y}px, #000 45%, transparent 100%)`, filter: 'brightness(0.95) sepia(0.35) saturate(1.2)' }} />; })}
    back={s > 0 && <><defs><linearGradient id="bm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF3C4" stopOpacity="0.75" /><stop offset="1" stopColor={GOLD} stopOpacity="0" /></linearGradient><filter id="bf" x="-30%" y="-10%" width="160%" height="120%"><feGaussianBlur stdDeviation="26" /></filter></defs><g filter="url(#bf)">
      {LIT.map(([x], i) => { const k = prog(f, BEAT[i], BEAT[i] + 5); return <path key={i} d={`M${x + (960 - x) * 0.5 - 14} 60H${x + (960 - x) * 0.5 + 14}L${x + 210} 1040H${x - 210}Z`} fill="url(#bm)" opacity={0.42 * k} />; })}
      <path d="M940 40H980L1420 1060H520Z" fill="url(#bm)" opacity={0.35 * prog(s, 0, 10) + 0.55 * up} /></g></>}>
    <Neon n={HN} s={s} f={f} z={cam.z} scan={(s - 14) / 30} color={NEO} />
    {s > 4 && <g fill="none" strokeLinecap="round" opacity={prog(s, 4, 12)}>{tail.slice(1).map((p, i) => { const q = 1 - i / 45; return <g key={i}><path d={line([tail[i], p])} stroke={GOLD} strokeWidth={34 * q} opacity={0.22 * q} /><path d={line([tail[i], p])} stroke="#FFF3C4" strokeWidth={11 * q} opacity={q} /></g>; })}
      <path d={line([[1322, 520], tip])} stroke="#02131A" strokeWidth={13} opacity={0.6} /><path d={line([[1322, 520], tip])} stroke="#fff" strokeWidth={7} /><circle cx={tip[0]} cy={tip[1]} r={26 + 22 * hit} fill="#FFF3C4" opacity={0.55} /><circle cx={tip[0]} cy={tip[1]} r={11} fill="#fff" /></g>}
    {f >= V3 && [0, 7, 14].map((d) => { const k = prog(f, V3 + d, V3 + d + 26); return k > 0 && k < 1 && <circle key={d} cx={b[0]} cy={b[1]} r={70 + 420 * k} fill="none" stroke={GOLD} strokeWidth={12 * (1 - k)} />; })}
    {f >= V3 && <circle cx={b[0]} cy={b[1]} r={74 + 4 * Math.sin(f / 2)} fill="none" stroke={GOLD} strokeWidth={8} />}</Shot>
    <Screen><Side x={1140} o={0.86 * prog(s, 2, 14)} /><Words f={f} /></Screen>
    <Flash s={s} o={0.5} /><Flash s={f - V3} o={0.7} /><Note name="MẪU 2: Sân khấu và cây đũa chỉ huy" /><Voice music="m2" />
    <Sfx at={FRZ} name="hit" volume={0.55} />{BEAT.slice(0, 3).map((b) => <Sfx key={b} at={b} name="stamp" volume={0.5} />)}<Sfx at={V3} name="boom" volume={0.75} /><Sfx at={V3 + 4} name="roar" volume={0.5} /></AbsoluteFill>;
};

/* ---------- Mẫu 3: dấu lặng. Sóng âm khổng lồ sau lưng tắt phụt thành một đường thẳng, im hẳn, rồi nổ tung ---------- */
const NB = 58, HUSH = V2 - 7;
const Mau3: React.FC = () => {
  const f = useCurrentFrame(), s = f - FRZ, w = f - V3, quiet = prog(f, HUSH, HUSH + 5) * (w >= 0 ? 0 : 1), hit = (s >= 0 ? Math.exp(-s / 6) : 0) + (w >= 0 ? 1.5 * Math.exp(-w / 6) : 0), sh = w >= 0 ? 24 * Math.exp(-w / 7) : 0;
  const cam = safe({ x: 1110 + sh * Math.sin(f * 2.1), y: 500 + sh * Math.cos(f * 2.7), z: 1.185 + 0.03 * prog(f, HUSH, V3) + 0.02 * hit }), on = prog(s, 0, 8), mid = 600;
  const amp = (i: number) => { const x = i / NB, beat = 0.45 + 0.55 * Math.abs(Math.sin(f * 0.21 + i * 0.05)), base = 60 + 250 * Math.abs(Math.sin(i * 0.9 + f * 0.23) * Math.sin(i * 0.37 - f * 0.14)) * beat, blast = w >= 0 ? Math.max(0, 1 - Math.abs(Math.abs(x - 0.42) - w * 0.035) * 3.2) * 420 * Math.exp(-w / 40) + 150 * (1 - Math.exp(-w / 8)) * (0.4 + 0.6 * Math.abs(Math.sin(i * 1.3 + f * 0.3))) : 0; return (w >= 0 ? base * 0.8 + blast : base * (1 - quiet)) * on + 3; };
  return <AbsoluteFill><Shot n={run(f)} cam={cam} dim={on * (1 + 0.28 * quiet)} ball back={s > 0 && <><defs><linearGradient id="eq" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={HOT} /><stop offset="0.3" stopColor={GOLD} /><stop offset="0.5" stopColor="#FFF8DC" /><stop offset="0.7" stopColor={GOLD} /><stop offset="1" stopColor={HOT} /></linearGradient></defs>
      {Array.from({ length: NB }, (_, i) => { const a = amp(i), x = 270 + (i * 1660) / NB; return <g key={i}><rect x={x - 5} y={mid - a - 5} width={28} height={2 * a + 10} rx={12} fill={GOLD} opacity={0.16 * (1 - quiet)} /><rect x={x} y={mid - a} width={18} height={2 * a} rx={9} fill={quiet > 0.6 ? '#DCE6E7' : 'url(#eq)'} opacity={0.92} /></g>; })}
    {w >= 0 && [0, 5, 11].map((d) => { const k = prog(f, V3 + d, V3 + d + 24); return k > 0 && k < 1 && <circle key={d} cx={950} cy={600} r={260 + 900 * k} fill="none" stroke={d === 5 ? NEO : GOLD} strokeWidth={26 * (1 - k)} opacity={0.9} />; })}
    {w >= 0 && Array.from({ length: 34 }, (_, i) => { const a = rnd(i) * 6.283, k = prog(f, V3, V3 + 20 + 24 * rnd(i + 9)), r = 280 + (420 + 500 * rnd(i + 3)) * k; return k < 1 && <Nota key={i} p={[950 + r * Math.cos(a), 600 + r * 0.7 * Math.sin(a)]} r={8 + 12 * rnd(i + 5)} color={i % 3 ? GOLD : '#fff'} o={1 - k} hook={i % 2 === 0} />; })}</>}>
    <Neon n={HN} s={s} f={f} z={cam.z} scan={(s - 14) / 30} /></Shot>
    {quiet > 0 && <AbsoluteFill style={{ background: 'radial-gradient(circle at 42% 52%, transparent 34%, rgba(0,0,0,.8) 100%)', opacity: quiet }} />}
    <Screen><Side x={1140} o={0.9 * prog(s, 2, 14)} /><Words f={f} /></Screen>
    <Flash s={s} o={0.5} /><Flash s={w} o={0.9} k={4} /><Note name="MẪU 3: Dấu lặng" /><Voice music="m3" />
    <Sfx at={FRZ} name="hit" volume={0.55} /><Sfx at={HUSH} name="stamp" volume={0.4} dur={8} /><Sfx at={V3} name="boom" volume={0.9} /><Sfx at={V3 + 2} name="whoosh" volume={0.7} /><Sfx at={V3 + 5} name="roar" volume={0.55} /></AbsoluteFill>;
};
const size = { width: W, height: H, fps: 30 };
registerRoot(() => <><Composition id="Mau1" component={Mau1} {...size} durationInFrames={END + 6} /><Composition id="Mau2" component={Mau2} {...size} durationInFrames={END} /><Composition id="Mau3" component={Mau3} {...size} durationInFrames={END} /></>);
