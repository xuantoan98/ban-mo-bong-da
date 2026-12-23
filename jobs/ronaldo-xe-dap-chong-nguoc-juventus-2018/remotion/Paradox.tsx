import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Ball, T } from '../../cu-sut-phat-roberto-carlos-1997/remotion/field';
import { Plate, Tag } from '../../cu-sut-phat-roberto-carlos-1997/remotion/ui';
import { prog } from '../../cu-sut-phat-roberto-carlos-1997/remotion/theme';
import { ArcArrow, C, Chapter, Figure, Foot, Footage, Glow, Screen, Sfx, SpinBar, Studio, Voice, at, camT, d, fit, hipAt, mid, rotate, toScreen, type Cam, type P2 } from './kit';
import { PARADOX } from './timeline';

const [, b24, b25, b26, b27, b28, b29, b30, b31] = PARADOX.cues;
/** Người ngồi ghế xoay, nhìn từ trên. body, arms: góc quay (độ), dương là sang phải. */
const Chair: React.FC<{ body: number; arms: number }> = ({ body, arms }) => (
  <g transform="translate(960 590)">
    {[0, 72, 144, 216, 288].map((a) => <g key={a} transform={`rotate(${a})`}><rect x={-11} y={-215} width={22} height={215} rx={11} fill="#28434E" /><circle cy={-215} r={22} fill="#3B5B67" /></g>)}
    <g transform={`rotate(${body})`}>
      <rect x={-125} y={-110} width={250} height={230} rx={54} fill="#1D5063" stroke={C.chalkDim} strokeWidth={5} /><path d="M-120 128Q0 176 120 128" fill="none" stroke={C.chalkDim} strokeWidth={26} strokeLinecap="round" />
      {[-46, 46].map((x) => <g key={x}><rect x={x - 32} y={-190} width={64} height={190} rx={32} fill="#2C6E86" /><ellipse cx={x} cy={-208} rx={28} ry={42} fill={C.chalk} /></g>)}
      <ellipse rx={138} ry={62} fill={C.right} stroke={C.ink} strokeWidth={5} />
    </g>
    <g transform={`rotate(${arms})`} strokeLinecap="round" strokeLinejoin="round" fill="none"><path d="M-104 -10L-62 -150L-16 -262M104 -10L62 -150L16 -262" stroke={C.ink} strokeWidth={46} /><path d="M-104 -10L-62 -150L-16 -262M104 -10L62 -150L16 -262" stroke={C.left} strokeWidth={36} /><circle cx={0} cy={-272} r={30} fill={C.chalk} stroke="none" /></g>
    <circle r={52} fill="#EAD9C2" stroke={C.ink} strokeWidth={5} /><path d="M-52 4A52 52 0 0 0 52 4Q0 34 -52 4Z" fill={C.ink} transform={`rotate(${body * 0.5 + arms * 0.5})`} />
  </g>
);
export const Paradox: React.FC = () => {
  const f = useCurrentFrame();
  const ch = <Chapter f={f} n={2} text="Nghịch lý giữa trời" />;
  const note = <T x={56} y={1046} size={24} weight={600} color={C.chalkDim}>Mô phỏng minh họa</T>;
  if (f < b24.from - 8) {
    const y = 14 * Math.sin(f / 16), cam: Cam = { x: hipAt(347)[0], y: hipAt(347)[1] + y / 2, z: 1.75 + f / 900 };
    return <><Studio><g transform={camT(cam)}><Figure n={347} z={cam.z} /></g><ellipse cx={960} cy={985} rx={300 - y * 2} ry={24} fill="#000" opacity={0.4} />{note}</Studio>{ch}</>;
  }
  if (f < b28.from - 8) {
    const q = f >= b25.from - 6 && f < b26.from - 2, wind = prog(f, mid(b24, 0.62), mid(b24, 0.74)), go = prog(f, mid(b24, 0.8), mid(b24, 0.94));
    const turn = prog(f, b26.from - 2, b26.from + 16), re = f >= b27.from ? prog(f, b27.from, b27.from + 14) : 0, sw = prog(f, mid(b27, 0.42), mid(b27, 0.8));
    const arms = -22 * wind + 34 * go + 53 * turn - 87 * re + 74 * sw, body = 6 * wind - 9 * go - 30 * turn + 38 * re - 34 * sw;
    const tw = 1 - prog(f, b26.to + 6, b26.to + 14), A = prog(f, mid(b27, 0.42), mid(b27, 0.6)), B = prog(f, mid(b27, 0.66), mid(b27, 0.86));
    return (
      <Studio>
        <Chair body={body} arms={arms} />
        <Plate x={960} y={130} s={f - mid(b24, 0.3)} text="Ghế xoay, hai chân nhấc khỏi sàn" size={46} color={C.chalk} out={1 - prog(f, mid(b24, 0.7), mid(b24, 0.76))} />
        <ArcArrow x={960} y={590} r={345} a={-118} b={-52} k={go} color={C.left} opacity={1 - prog(f, b26.to, b26.to + 8)} />
        <Plate x={960} y={130} s={f - mid(b24, 0.8)} text="Vung tay sang PHẢI" size={46} color={C.left} out={(1 - prog(f, b25.from - 8, b25.from)) } />
        {q && <g opacity={prog(f, b25.from, b25.from + 8)}><rect width={1920} height={1080} fill={C.night} opacity={0.4} /><Plate x={960} y={130} s={f - b25.from} text="Ghế quay sang đâu?" size={62} color={C.chalk} /><T x={330} y={650} size={190} weight={900} anchor="middle" color={C.chalk}>←</T><T x={1590} y={650} size={190} weight={900} anchor="middle" color={C.chalk}>→</T><T x={330} y={760} size={44} weight={800} anchor="middle">Trái</T><T x={1590} y={760} size={44} weight={800} anchor="middle">Phải</T></g>}
        {f >= b26.from - 2 && <><ArcArrow x={960} y={590} r={280} a={62} b={128} k={turn} color={C.right} opacity={tw} /><Plate x={960} y={130} s={f - b26.from} text="Ghế quay sang TRÁI" size={62} color={C.right} out={tw} /></>}
        <ArcArrow x={960} y={590} r={345} a={-120} b={-50} k={A} color={C.left} /><ArcArrow x={960} y={590} r={345} a={60} b={130} k={B} color={C.right} />
        <Plate x={1500} y={330} s={f - mid(b27, 0.45)} text="Tay: sang phải" size={46} color={C.left} /><Plate x={420} y={890} s={f - mid(b27, 0.7)} text="Thân và ghế: sang trái" size={46} color={C.right} />
        {note}
      </Studio>
    );
  }
  if (f < b29.from - 8) {
    const s = f - mid(b28, 0.55), lock = prog(s, 0, 9), share = 0.5 + 0.26 * Math.sin((f - b28.from) / 17) * prog(f, mid(b28, 0.6), mid(b28, 0.7)), beg = prog(f, mid(b28, 0.82), mid(b28, 0.9)), bounce = prog(f, mid(b28, 0.9), mid(b28, 0.98));
    const cam: Cam = { x: hipAt(347)[0], y: hipAt(347)[1] - 60, z: 1.75 };
    return <Studio><g transform={camT(cam)}><Figure n={347} z={cam.z} /></g>
      <SpinBar fill={1} share={share} lock={lock} opacity={prog(f, mid(b28, 0.18), mid(b28, 0.26))} names={['Phần này', 'Phần kia']} />
      <Plate x={960} y={930} s={f - mid(b28, 0.06)} text="Bảo toàn mô-men động lượng" size={54} color={C.chalk} out={1 - prog(f, mid(b28, 0.5), mid(b28, 0.56))} />
      {lock > 0 && <Plate x={960} y={930} s={s} text="Chỉ chia lại, không xin thêm" size={54} color={C.left} />}
      {beg > 0 && <g transform={`translate(${200 + 160 * beg - 190 * bounce} ${141 + 70 * bounce}) rotate(${-50 * bounce})`} opacity={1 - Math.max(0, bounce - 0.6) / 0.4}><rect x={-46} y={-26} width={92} height={52} rx={9} fill={C.force} /><T x={0} y={19} size={52} weight={900} anchor="middle" color={C.ink}>+</T></g>}{note}</Studio>;
  }
  if (f < b31.from - 8) {
    const o = at(345), h = o.hip, k = prog(f, mid(b29, 0.32), mid(b29, 0.62)), c = prog(f, mid(b29, 0.55), mid(b29, 0.95)), miss = prog(f, b30.from, b30.from + 16);
    const e = at(357), mv = (p: P2): P2 => [p[0] - e.hip[0] + h[0], p[1] - e.hip[1] + h[1]], leg = -135 + 112 * k - 14 * c - 6 * miss, rest = -30 * c - 7 * miss, z = 1.75, cam: Cam = { x: h[0] - 10, y: h[1] - 40, z }, H0 = toScreen(cam, h), w = 1 / z;
    const L = d(rotate(o.left, h, rest)), Bd = d(rotate(o.body.filter((p) => !(p[1] > h[1] + 34 && p[0] < h[0] + 40)), h, rest)), rp = rotate(e.right.map(mv), h, leg), ball = toScreen(cam, rotate([mv(e.R[3])], h, 14)[0]);
    return <Studio>
      <g transform={camT(cam)} strokeLinejoin="round"><path d={Bd} fill="#0D3140" stroke={C.chalkDim} strokeWidth={3 * w} /><path d={L} fill={C.chalkDim} fillOpacity={0.18} stroke={C.chalkDim} strokeWidth={4 * w} /><path d={d(rp)} fill={C.right} fillOpacity={0.4} stroke={C.right} strokeWidth={5 * w} /></g>
      <ArcArrow x={H0[0]} y={H0[1]} r={430} a={128} b={205} k={k} color={C.right} opacity={1 - miss} /><ArcArrow x={H0[0]} y={H0[1]} r={400} a={-2} b={-52} k={c} color={C.force} />
      <Plate x={330} y={880} s={f - mid(b29, 0.34)} text="Chân phải: lên" size={46} color={C.right} out={1 - miss} /><Plate x={1500} y={840} s={f - mid(b29, 0.62)} text="Thân: bị kéo ngược" size={46} color={C.force} />
      {miss > 0 && <><Ball x={ball[0]} y={ball[1]} r={42} turn={f / 14} opacity={miss} /><Tag x={ball[0]} y={ball[1]} dx={-190} dy={90} s={f - mid(b30, 0.62)} text="HỤT" size={66} color={C.force} ring={62} /></>}
      <T x={56} y={1046} size={24} weight={600} color={C.chalkDim}>Tình huống giả định, minh họa định tính</T></Studio>;
  }
  const n = 345, o = at(n), h = hipAt(n), z = 1.9 + (f - b31.from) / 700, cam = fit({ x: h[0] - 40, y: h[1] - 10, z }), kn = toScreen(cam, o.R[1]);
  return <><Footage n={n} cam={cam} dim={0.85} keep={[o.body]}><Glow pts={o.right} s={f - b31.from - 4} color={C.right} z={z} /></Footage><Screen><Tag x={kn[0]} y={kn[1]} dx={-280} dy={170} s={f - mid(b31, 0.3)} text="Lượng xoay ở đâu ra?" size={54} color={C.right} ring={50} /><rect width={1920} height={1080} fill="#fff" opacity={0.35 * Math.exp(-Math.max(0, f - b31.from + 8) / 3)} /></Screen><Foot /></>;
};
export const ParadoxAudio: React.FC = () => <><Voice cues={PARADOX.cues} /><Sfx at={2} name="whoosh" volume={0.35} /><Sfx at={mid(b24, 0.8)} name="whoosh" volume={0.5} /><Sfx at={b26.from - 2} name="hit" volume={0.55} /><Sfx at={mid(b27, 0.42)} name="whoosh" volume={0.4} /><Sfx at={mid(b28, 0.55)} name="stamp" volume={0.55} /><Sfx at={mid(b28, 0.9)} name="post" volume={0.35} /><Sfx at={mid(b29, 0.32)} name="whoosh" volume={0.45} /><Sfx at={mid(b30, 0.62)} name="tick" volume={0.5} /><Sfx at={b31.from - 6} name="hit" volume={0.5} /></>;
