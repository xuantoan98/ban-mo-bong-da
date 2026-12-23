import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Arrow, T } from '../../cu-sut-phat-roberto-carlos-1997/remotion/field';
import { Plate, Tag } from '../../cu-sut-phat-roberto-carlos-1997/remotion/ui';
import { prog } from '../../cu-sut-phat-roberto-carlos-1997/remotion/theme';
import { C, Figure, Foot, Footage, Glow, Screen, Sfx, SpinBar, Studio, Voice, at, camT, fit, hipAt, kf, smooth, mid, circle, line, Chapter, toScreen, type Cam, type P2 } from './kit';
import { LEG } from './timeline';

const [r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11] = LEG.cues;
const add = (a: P2, b: P2): P2 => [a[0] + b[0], a[1] + b[1]];
/** Vệt bàn chân, gắn vào hông để không bị máy quay kéo lệch. */
const footTrail = (from: number, to: number, side: 'L' | 'R'): P2[] => {
  const h = at(to).hip, out: P2[] = [];
  for (let n = from; n <= Math.round(to); n++) { const o = at(n), p = o[side][3]; out.push(add(h, [p[0] - o.hip[0], p[1] - o.hip[1]])); }
  return out.map((p, i) => (i && i < out.length - 1 ? [(out[i - 1][0] + 2 * p[0] + out[i + 1][0]) / 4, (out[i - 1][1] + 2 * p[1] + out[i + 1][1]) / 4] : p));
};
const Trail: React.FC<{ p: P2[]; color: string; z: number }> = ({ p, color, z }) => (p.length < 2 ? null : <g fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round"><path d={line(p)} strokeWidth={26 / z} opacity={0.22} /><path d={line(p)} strokeWidth={8 / z} /></g>);
const Bow: React.FC<{ a: P2; b: P2; bend: number; k: number; color: string }> = ({ a, b, bend, k, color }) => {
  if (k <= 0.03) return null;
  const m: P2 = [(a[0] + b[0]) / 2 + bend, (a[1] + b[1]) / 2], q = (t: number): P2 => [0, 1].map((i) => (1 - t) ** 2 * a[i] + 2 * t * (1 - t) * m[i] + t * t * b[i]) as P2;
  const pts = Array.from({ length: 20 }, (_, i) => q((i / 19) * k * 0.92)), e = q(k * 0.9), g = q(k);
  return <g><path d={line(pts)} fill="none" stroke={color} strokeWidth={15} strokeLinecap="round" /><Arrow x1={e[0]} y1={e[1]} x2={g[0] + (g[0] - e[0]) * 0.6} y2={g[1] + (g[1] - e[1]) * 0.6} color={color} width={15} /></g>;
};

const Real: React.FC<{ f: number }> = ({ f }) => {
  const late = f >= r11.from - 6;
  const n = late ? kf(f, [[r11.from - 6, 352], [mid(r11, 0.3), 357], [r11.to, 357], [LEG.dur, 367]])
    : f < r3.from - 6 ? kf(f, [[0, 362], [r1.from - 4, 362], [r1.to, 336]])
      : f < r4.from ? kf(f, [[r3.from - 6, 330], [mid(r3, 0.3), 333], [r3.to, 341]])
        : kf(f, [[r6.from - 8, 341], [mid(r6, 0.55), 347], [r6.to + 6, 356]]);
  const o = at(n), h = hipAt(n), rewind = f > r1.from - 4 && f < r1.to;
  const focus = late ? prog(f, r11.from, r11.from + 14) * (1 - prog(f, r11.to - 5, r11.to + 2)) : prog(f, r2.from - 4, r2.from + 8);
  const strong = f < r3.from ? 1 : 0.72, dim = focus * (late ? 0.85 : strong);
  const z = late ? 1.7 : f < r3.from ? smooth(f, r2.from - 6, r2.from + 20, 1.6, 2.35) : f < r4.from ? smooth(f, r3.from - 6, r3.to, 2.35, 1.95) : 2.05;
  const cam = fit({ x: h[0] - (late ? 20 : 50 * focus), y: h[1] - (late ? 70 : 0) + 20 * focus, z });
  const knee = toScreen(cam, o.L[1]), foot = toScreen(cam, o.R[3]), ball: P2 = [1133, 417], b = toScreen(cam, ball);
  const down = f >= r6.from - 8 && !late;
  const plant = f - mid(r3, 0.22);
  const y0 = toScreen(cam, add(o.L[3], [-46, -46])), y1 = toScreen(cam, add(o.L[3], [-46, 60]));
  return (
    <>
      <Footage n={n} cam={cam} dim={dim} keep={late ? [o.body, circle(f > mid(r11, 0.3) ? ball : [-99, -99], 29)] : f >= r3.from ? [o.body] : [o.left]}>
        {f >= r3.from - 6 && f < r4.from && <Trail p={footTrail(330, n, 'L')} color={C.left} z={z} />}
        {down && n > 347 && <Trail p={footTrail(347, n, 'L')} color={C.left} z={z} />}
        <Glow pts={o.left} s={f - (late ? r11.from : r2.from)} z={z} out={focus} len={late ? 12 : 20} light={f < r3.from || late} />
        {late && <><circle cx={ball[0]} cy={ball[1]} r={32} fill="none" stroke={C.chalk} strokeWidth={4} strokeDasharray="6 7" opacity={focus * prog(f, mid(r11, 0.4), mid(r11, 0.5))} /></>}
      </Footage>
      <Screen>
        {rewind && <g opacity={0.5}>{Array.from({ length: 9 }, (_, i) => <rect key={i} x={0} y={(i * 131 + f * 47) % 1080} width={1920} height={3 + (i % 3) * 3} fill="#fff" opacity={0.18} />)}</g>}
        {rewind && <Plate x={1864} y={110} s={f - r1.from} text="◀◀ TUA NGƯỢC" size={34} anchor="end" color={C.chalk} />}
        <Tag x={knee[0]} y={knee[1]} dx={-300} dy={-250} s={f - (r2.from + 14)} text="CHÂN TRÁI" size={62} color={C.left} out={1 - prog(f, r3.from - 8, r3.from)} ring={40} />
        {f >= r3.from && f < r4.from && <Tag x={foot[0]} y={foot[1] - 16} dx={250} dy={-20} s={plant} text="Chân phải còn đạp cỏ" size={40} color={C.right} out={1 - prog(f, mid(r3, 0.62), mid(r3, 0.72))} />}
        {down && f > mid(r6, 0.7) && <Arrow x1={y0[0]} y1={y0[1]} x2={y1[0]} y2={y1[1]} k={prog(f, mid(r6, 0.66), r6.to)} color={C.left} width={18} />}
        {late && <><Tag x={toScreen(cam, o.L[2])[0]} y={toScreen(cam, o.L[2])[1]} dx={-160} dy={130} s={f - mid(r11, 0.12)} text="Không chạm bóng" size={42} color={C.left} out={focus} /><Tag x={b[0]} y={b[1]} dx={230} dy={-10} s={f - mid(r11, 0.48)} text="Góp phần vào lực sút" size={42} color={C.chalk} out={focus} ring={66} /></>}
        {f >= r2.from - 5 && f < r2.from + 8 && <rect width={1920} height={1080} fill="#fff" opacity={0.4 * Math.exp(-(f - r2.from + 5) / 3)} />}
      </Screen>
      <Foot />
    </>
  );
};

const Blade: React.FC<{ a: P2; tip: P2; color: string; k: number }> = ({ a, tip, color, k }) => {
  const ang = (Math.atan2(tip[1] - a[1], tip[0] - a[0]) * 180) / Math.PI, len = Math.hypot(tip[0] - a[0], tip[1] - a[1]);
  return <g transform={`translate(${a[0]} ${a[1]}) rotate(${ang})`} opacity={k}><path d={`M-70 -13L0 -17L${len} 0L0 15L-70 13Z`} fill={color} fillOpacity={0.85} stroke={C.chalk} strokeWidth={3} /><ellipse cx={-112} cy={0} rx={46} ry={28} fill="none" stroke={color} strokeWidth={13} /></g>;
};

const Sim: React.FC<{ f: number }> = ({ f }) => {
  const share = prog(f, r7.from, r7.to + 8), pre = f < r7.from - 4, sc = prog(f, r8.from - 4, r8.from + 10) * (1 - prog(f, r9.from - 10, r9.from));
  const dots = prog(f, r9.from, r9.from + 12) * (1 - prog(f, r10.from - 6, r10.from + 6)), wide = f >= r10.from - 6;
  const n = f < r5.from ? kf(f, [[r4.from, 334], [r4.to, 338]]) : pre ? kf(f, [[r5.from, 338], [r5.to + 14, 345]])
    : f < r8.from - 4 ? kf(f, [[r7.from - 4, 348], [r7.to + 10, 362]])
      : f < r9.from ? kf(f, [[r8.from, 362], [mid(r8, 0.42), 353], [mid(r8, 0.8), 363]])
        : wide ? kf(f, [[r10.from, 330], [mid(r10, 0.75), 339]]) : kf(f, [[r9.from, 362], [mid(r9, 0.5), 340], [r9.to, 362]]);
  const o = at(n), h = hipAt(n), z = wide ? 2.3 : pre ? 2.15 : 2.05;
  const cam: Cam = { x: h[0] + (wide ? 90 : 0), y: h[1] - (pre ? 20 : 60), z };
  const p = (q: P2) => toScreen(cam, q), H0 = p(o.hip), LT = p(o.L[3]), RT = p(o.R[3]);
  const gone = prog(f, r5.from + 4, r5.to + 6), GY = p([0, 800])[1] + 330 * gone;
  const fill = prog(f, mid(r4, 0.12), mid(r4, 0.85));
  const force = prog(f, mid(r4, 0.28), mid(r4, 0.6)) * (1 - prog(f, r5.from, r5.from + 14));
  const dotPts = [...o.body.filter((_, i, a) => i % Math.ceil(a.length / 34) === 0).slice(0, 34), ...o.L, ...o.R].slice(0, 42);
  const th = (s: 'L' | 'R') => Math.atan2(o[s][1][1] - o.hip[1], o[s][1][0] - o.hip[0]), a1 = th('R'), a2 = th('L');
  const R0 = 250, arc = (r: number) => `M${H0[0] + r * Math.cos(a1)} ${H0[1] + r * Math.sin(a1)}A${r} ${r} 0 0 1 ${H0[0] + r * Math.cos(a2)} ${H0[1] + r * Math.sin(a2)}`;
  const spread = kf(f, [[r10.from, 0.25], [mid(r10, 0.75), 1]]);
  return (
    <Studio>
      {pre && <g opacity={1 - gone}><rect x={0} y={GY} width={1920} height={600} fill={C.pitch} /><line x1={0} x2={1920} y1={GY} y2={GY} stroke={C.chalk} strokeWidth={5} opacity={0.7} /></g>}
      <g transform={camT(cam)} opacity={1 - 0.45 * sc}><Figure n={n} z={z} solid={1 - 0.75 * dots} /></g>
      {pre && force > 0 && <g><Arrow x1={RT[0] + 34} y1={RT[1] + 190} x2={RT[0] + 6} y2={RT[1] + 28} k={force} width={24} /><Plate x={RT[0] + 330} y={RT[1] + 120} s={f - mid(r4, 0.4)} text="Mặt đất đẩy lên" size={42} color={C.force} out={force} /></g>}
      {!pre && f < r8.from && <><Bow a={[H0[0] - 430, H0[1] - 60]} b={[LT[0] - 40, LT[1] + 60]} bend={-90} k={prog(f, r7.from, r7.from + 22)} color={C.left} /><Bow a={[H0[0] - 330, H0[1] + 40]} b={[RT[0] - 60, RT[1] + 20]} bend={-190} k={prog(f, mid(r7, 0.5), r7.to + 8)} color={C.right} /></>}
      {sc > 0 && <g><Blade a={H0} tip={LT} color={C.left} k={sc} /><Blade a={H0} tip={RT} color={C.right} k={sc} /><circle cx={H0[0]} cy={H0[1]} r={15} fill={C.chalk} opacity={sc} /></g>}
      {dots > 0 && dotPts.map((q, i) => { const s = p(q), k = prog(f, mid(r9, 0.3) + i * 0.9, mid(r9, 0.3) + i * 0.9 + 6) * dots; return <g key={i} opacity={k}><circle cx={s[0]} cy={s[1]} r={17} fill="#fff" opacity={0.18} /><circle cx={s[0]} cy={s[1]} r={7} fill="#fff" /></g>; })}
      {dots > 0 && <Plate x={W2} y={150} s={f - mid(r9, 0.3)} text="42 điểm phản quang" sub="Shan, 2008: 5 cầu thủ đại học, không phải Ronaldo" size={46} color={C.chalk} out={dots} />}
      {wide && <g><path d={`${arc(R0)}L${H0[0]} ${H0[1]}Z`} fill={C.force} opacity={0.2} /><path d={arc(R0)} fill="none" stroke={C.force} strokeWidth={12} strokeLinecap="round" /><Plate x={H0[0] - 420} y={H0[1] + 215} s={f - mid(r10, 0.3)} text="Hai đùi mở rộng" size={44} color={C.force} />
        <g transform="translate(1500 300)"><T x={90} y={-30} size={36} weight={800} anchor="middle">CÚ SÚT</T><rect x={30} y={0} width={120} height={480} rx={16} fill="none" stroke={C.chalkDim} strokeWidth={4} /><rect x={40} y={10 + 460 * (1 - spread)} width={100} height={460 * spread} rx={10} fill={C.force} /><T x={190} y={50} size={32} weight={700}>mạnh</T><T x={190} y={466} size={32} weight={700} color={C.chalkDim}>nhẹ</T><T x={90} y={530} size={26} weight={500} color={C.chalkDim} anchor="middle">Minh họa xu hướng</T></g></g>}
      {f < r8.from && <SpinBar fill={pre ? fill : 1} share={share * 0.72} lock={prog(f, r5.from, r5.from + 9)} opacity={prog(f, r4.from, r4.from + 10) * (1 - prog(f, r8.from - 10, r8.from))} />}
      <T x={56} y={1046} size={24} weight={600} color={C.chalkDim}>Mô phỏng minh họa, dáng người lấy từ video</T>
    </Studio>
  );
};
const W2 = 960;

export const Leg: React.FC = () => {
  const f = useCurrentFrame();
  const sim = (f >= r4.from - 6 && f < r6.from - 8) || (f >= r7.from - 4 && f < r11.from - 6);
  return (
    <AbsoluteFill>
      {sim ? <Sim f={f} /> : <Real f={f} />}
      <Chapter f={f} n={3} text="Chân trái" />
    </AbsoluteFill>
  );
};
export const LegAudio: React.FC = () => <><Voice cues={LEG.cues} /><Sfx at={r1.from - 4} name="whoosh" volume={0.5} /><Sfx at={r2.from - 4} name="hit" volume={0.85} /><Sfx at={mid(r3, 0.22)} name="tick" volume={0.35} /><Sfx at={mid(r4, 0.28)} name="stamp" volume={0.5} /><Sfx at={r5.from + 2} name="tick" volume={0.4} /><Sfx at={mid(r6, 0.55)} name="whoosh" volume={0.5} /><Sfx at={mid(r7, 0.5)} name="whoosh" volume={0.45} /><Sfx at={mid(r8, 0.8)} name="tick" volume={0.4} /><Sfx at={mid(r9, 0.3)} name="tick" volume={0.35} /><Sfx at={mid(r11, 0.3)} name="kick" volume={0.7} /></>;
