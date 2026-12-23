import React from 'react';
import { useCurrentFrame } from 'remotion';
import { T } from '../../cu-sut-phat-roberto-carlos-1997/remotion/field';
import { Plate, Tag } from '../../cu-sut-phat-roberto-carlos-1997/remotion/ui';
import { prog } from '../../cu-sut-phat-roberto-carlos-1997/remotion/theme';
import { ArcArrow, C, Chapter, Figure, Foot, Footage, Glow, Screen, Sfx, Studio, Voice, at, camT, carry, fit, hipAt, kf, line, mid, toScreen, type Cam, type P2 } from './kit';
import { WHIP } from './timeline';

const [c43, c44, c45, c46, c47, c48] = WHIP.cues;
const Rod: React.FC<{ x: number; len: number; w: number; s: number; label: string; color: string }> = ({ x, len, w, s, label, color }) => {
  const a = 52 * Math.sin(s * w), y = 860;
  return <g>
    {[1, 2, 3].map((i) => <line key={i} x1={x} y1={y} x2={x + len * Math.sin((52 * Math.sin((s - i * 2) * w) * Math.PI) / 180)} y2={y - len * Math.cos((52 * Math.sin((s - i * 2) * w) * Math.PI) / 180)} stroke={color} strokeWidth={20} opacity={0.12} strokeLinecap="round" />)}
    <g transform={`translate(${x} ${y}) rotate(${a})`}><rect x={-12} y={-len} width={24} height={len + 40} rx={12} fill={color} /><rect x={-38} y={-34} width={76} height={66} rx={28} fill="#EAD9C2" stroke={C.ink} strokeWidth={4} />{[-12, 6].map((q) => <line key={q} x1={-26} x2={26} y1={q} y2={q} stroke={C.ink} strokeWidth={4} />)}</g>
    <T x={x} y={970} size={44} weight={800} anchor="middle" color={color}>{label}</T></g>;
};
const LegModel: React.FC<{ x: number; bend: number; a: number; color: string; label: string }> = ({ x, bend, a, color, label }) => (
  <g><g transform={`translate(${x} 330) rotate(${a})`} strokeLinecap="round">
    <line y2={225} stroke={C.ink} strokeWidth={84} /><g transform={`translate(0 225) rotate(${-bend})`}><line y2={220} stroke={C.ink} strokeWidth={68} /><line y2={220} stroke={color} strokeWidth={52} /><path d="M0 236L62 244" stroke={C.chalk} strokeWidth={44} /></g>
    <line y2={225} stroke={color} strokeWidth={68} /><circle cy={225} r={17} fill={C.chalk} /></g>
    <circle cx={x} cy={330} r={24} fill={C.chalk} /><T x={x} y={940} size={42} weight={800} anchor="middle" color={color}>{label}</T></g>
);
export const Whip: React.FC = () => {
  const f = useCurrentFrame();
  if (f >= c44.from + 6 && f < c46.from - 8) {
    const s = f - c44.from, half = prog(f, mid(c44, 0.62), mid(c44, 0.72));
    return <Studio><Rod x={620} len={680} w={0.075} s={s} label="Dài: ì ạch" color={C.chalkDim} />{half > 0 && <g opacity={half}><Rod x={1360} len={340} w={0.21} s={s} label="Ngắn một nửa: nhẹ tênh" color={C.right} /></g>}<Plate x={960} y={130} s={f - c45.from} text="Càng gọn, càng dễ xoay" size={64} color={C.right} /><T x={56} y={1046} size={24} weight={600} color={C.chalkDim}>So sánh minh họa</T></Studio>;
  }
  if (f >= c46.from - 8 && f < c47.from - 6) {
    // Cùng một lực xoay: góc quay của chân gập gấp 1,6 lần chân duỗi trong cùng thời gian.
    const u = ((f - c46.from + 8) % 66) / 50, g = 48 * Math.min(1, u) ** 2, fade = u > 1.2 ? 0.4 : 1;
    return <Studio><g opacity={fade}><LegModel x={560} bend={0} a={g} color={C.chalkDim} label="Duỗi thẳng" /><LegModel x={1260} bend={-90} a={g * 1.6} color={C.right} label="Gập vuông góc" /></g>
      <ArcArrow x={560} y={330} r={130} a={84} b={90 + g + 24} color={C.force} width={11} /><ArcArrow x={1260} y={330} r={130} a={84} b={90 + g * 1.6 + 24} color={C.force} width={11} />
      <T x={910} y={90} size={34} weight={700} anchor="middle" color={C.force}>Cùng một lực xoay ở hông</T>
      <Plate x={1660} y={470} s={f - mid(c46, 0.62)} text="× 1,6" sub="dễ xoay hơn" size={92} color={C.right} /><T x={56} y={1046} size={24} weight={600} color={C.chalkDim}>Mô hình minh họa theo tỉ lệ cơ thể trung bình, không đo từ Ronaldo</T></Studio>;
  }
  if (f >= c48.from - 8) {
    const n = kf(f, [[c48.from - 8, 349], [c48.to, 357], [WHIP.dur, 361]]), o = at(n), z = 2.15, h = hipAt(n), cam: Cam = { x: h[0] - 60, y: h[1] - 50, z }, P = [o.R[0], o.R[1], o.R[3]].map((p) => toScreen(cam, p));
    const ks = [0, 0.3, 0.62].map((k) => f - mid(c48, k)), N = ['HÔNG', 'GỐI', 'BÀN CHÂN'], off: P2[] = [[70, 130], [170, -70], [-90, -70]];
    return <Studio><g transform={camT(cam)}><Figure n={n} z={z} l={0.35} /></g>
      {[0, 1].map((i) => { const k = prog(ks[i + 1], -8, 2); return k > 0 ? <line key={i} x1={P[i][0]} y1={P[i][1]} x2={P[i][0] + (P[i + 1][0] - P[i][0]) * k} y2={P[i][1] + (P[i + 1][1] - P[i][1]) * k} stroke="#fff" strokeWidth={9 + 4 * i} strokeLinecap="round" /> : null; })}
      {P.map((p, i) => <Tag key={i} x={p[0]} y={p[1]} dx={off[i][0] * 1.6} dy={off[i][1]} s={ks[i]} text={`${i + 1}. ${N[i]}`} sub={i === 2 ? 'nhanh nhất' : undefined} size={44 + 8 * i} color={i === 2 ? C.force : C.right} ring={26 + 6 * i} />)}
      <T x={56} y={1046} size={24} weight={600} color={C.chalkDim}>Mô phỏng minh họa, dáng người lấy từ video</T></Studio>;
  }
  const late = f >= c47.from - 6, cut = mid(c47, 0.78);
  const n = late ? (f < cut ? kf(f, [[c47.from - 6, 350], [cut, 361]]) : Math.min(367, 344 + ((f - cut) * 25) / 30)) : kf(f, [[0, 341], [mid(c43, 0.45), 350]]);
  const o = at(n), h = hipAt(n), dark = late ? 0.6 * (1 - prog(f, cut - 2, cut)) : prog(f, mid(c43, 0.42), mid(c43, 0.5)), z = late ? 2 : 1.7 + 0.5 * dark, cam = fit({ x: h[0] - 60, y: h[1] - (late ? 60 : 10), z });
  const [H, K, A] = [o.R[0], o.R[1], o.R[2]].map((p) => toScreen(cam, p)), ang = (p: P2) => (Math.atan2(p[1] - K[1], p[0] - K[0]) * 180) / Math.PI;
  let a0 = ang(H), a1 = ang(A); if (a1 - a0 > 180) a1 -= 360; if (a0 - a1 > 180) a1 += 360;
  const trail: P2[] = []; if (late && f < cut) for (let m = 352; m <= Math.round(n); m++) trail.push(carry(at(m).R[3], m, n));
  const soft = trail.map((p, i): P2 => (i && i < trail.length - 1 ? [(trail[i - 1][0] + 2 * p[0] + trail[i + 1][0]) / 4, (trail[i - 1][1] + 2 * p[1] + trail[i + 1][1]) / 4] : p));
  const arc = Array.from({ length: 16 }, (_, i) => { const t = ((a0 + ((a1 - a0) * i) / 15) * Math.PI) / 180; return [K[0] + 74 * Math.cos(t), K[1] + 74 * Math.sin(t)] as P2; }), bend = prog(f, mid(c43, 0.66), mid(c43, 0.76)) * (late ? 0 : 1);
  return <>
    <Footage n={n} cam={cam} dim={dark} keep={[o.body]}>{trail.length > 1 && <g fill="none" stroke={C.right} strokeLinecap="round" strokeLinejoin="round"><path d={line(soft)} strokeWidth={26 / z} opacity={0.25} /><path d={line(soft)} strokeWidth={8 / z} /></g>}<Glow pts={o.right} s={f - (late ? c47.from - 12 : mid(c43, 0.42))} color={C.right} z={z} out={late && f >= cut ? 0 : 1} light={!late} /></Footage>
    <Screen>{bend > 0 && <g opacity={bend}><path d={line([H, K, A])} fill="none" stroke={C.chalk} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /><path d={line(arc)} fill="none" stroke={C.force} strokeWidth={9} /><circle cx={K[0]} cy={K[1]} r={13} fill={C.chalk} /></g>}
      <Tag x={K[0]} y={K[1]} dx={-300} dy={200} s={late ? 0 : f - mid(c43, 0.76)} text="GỐI GẬP" size={58} color={C.right} ring={32} />
      <Plate x={1500} y={880} s={late && f < cut ? f - mid(c47, 0.38) : 0} text="Cẳng chân bung ra" size={50} color={C.right} /></Screen>
    <Foot />{!late && <Chapter f={f} n={4} text="Cú quất" />}
  </>;
};
export const WhipAudio: React.FC = () => <><Voice cues={WHIP.cues} /><Sfx at={2} name="whoosh" volume={0.35} /><Sfx at={mid(c43, 0.42)} name="hit" volume={0.5} /><Sfx at={mid(c43, 0.76)} name="stamp" volume={0.45} /><Sfx at={c45.from} name="tick" volume={0.4} /><Sfx at={mid(c46, 0.62)} name="stamp" volume={0.5} /><Sfx at={mid(c47, 0.3)} name="whoosh" volume={0.5} /><Sfx at={mid(c47, 0.78) + 16} name="kick" volume={0.7} />{[0, 0.3, 0.62].map((k) => <Sfx key={k} at={mid(c48, k)} name={k > 0.5 ? 'hit' : 'tick'} volume={0.5} />)}</>;
