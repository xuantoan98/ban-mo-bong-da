import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Arrow, T } from '../../cu-sut-phat-roberto-carlos-1997/remotion/field';
import { Plate, popAt, Tag } from '../../cu-sut-phat-roberto-carlos-1997/remotion/ui';
import { prog } from '../../cu-sut-phat-roberto-carlos-1997/remotion/theme';
import { C, Foot, Footage, Glow, Photo, Screen, Scrim, Sfx, Voice, at, ballAt, circle, d, fit, hipAt, kf, mid, smooth, toScreen, type P2 } from './kit';
import { HOOK } from './timeline';

const [h1, h2, h3, h4, h5, h6, h7, h8, h9] = HOOK.cues;
const FREEZE = 345, LOW = h3.from + 42, NET = LOW + 64, JOY = NET + 54; // LOW: góc thấp khi bóng đang bay; NET: cận khung thành, bóng trong lưới; JOY: ăn mừng
/** Hai hình vẽ nhỏ: muốn dùng lực thì chân phải tì xuống đất. */
const Stick: React.FC<{ x: number; s: number; push?: boolean; label: string }> = ({ x, s, push, label }) => {
  if (s <= 0) return null;
  const k = prog(s, 8, 24), hit = prog(s, 14, 24);
  return (
    <g transform={`translate(${x} 600) scale(${popAt(s)})`} stroke={C.chalk} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" fill="none">
      <line x1={-150} y1={150} x2={210} y2={150} stroke={C.chalkDim} strokeWidth={6} />
      {push ? (
        <>
          <circle cx={-8} cy={-92} r={27} /><path d="M-24 -62L-62 38L-20 90L-70 146M-62 38L-112 92L-140 146M-26 -46L40 -20M-26 -46L42 -48" />
          <path d={`M${48 + 12 * hit} 104V20L${84 + 12 * hit} -46H${178 + 12 * hit}L${200 + 12 * hit} 20V104Z`} stroke={C.chalkDim} /><circle cx={84 + 12 * hit} cy={116} r={26} stroke={C.chalkDim} /><circle cx={168 + 12 * hit} cy={116} r={26} stroke={C.chalkDim} />
        </>
      ) : (
        <><circle cx={-6} cy={-112} r={29} /><path d={`M-10 -80L-26 34L22 86L36 146M-26 34L-72 88L-104 146M-12 -60L${40 + 34 * hit} ${-52}L${84 + 58 * hit} -62M-12 -60L-44 -14L4 -8`} /></>
      )}
      <g stroke="none"><Arrow x1={push ? -178 : -152} y1={232} x2={push ? -108 : -96} y2={164} k={k} width={13} /><T x={30} y={262} size={33} weight={700} anchor="middle">{label}</T></g>
    </g>
  );
};
/** Quỹ đạo hành tinh quanh người: nửa sau khuất sau lưng, nửa trước vắt qua. burst 0..1: vỡ ra và rơi. */
const Orbit: React.FC<{ s: number; body: P2[]; c: P2; burst?: number }> = ({ s, body, c, burst = 0 }) => {
  const k = prog(s, 0, 16), R = [[330, 96, -16, C.left], [270, 74, 20, C.right]] as const;
  if (k <= 0 || burst >= 1) return null;
  return (
    <g opacity={1 - burst}>
      <clipPath id="sau-lung"><path d={`M-2000-2000H4000V3000H-2000Z${d(body)}`} clipRule="evenodd" /></clipPath>
      {R.map(([rx, ry, tilt, col], i) => {
        const sp = 1 + 0.35 * burst, a = s / 13 + i * 2.6, x = rx * Math.cos(a), y = ry * Math.sin(a), front = Math.sin(a) > 0, dash = burst > 0 ? '26 40' : undefined;
        const half = (up: boolean) => <path d={`M${-rx} 0A${rx} ${ry} 0 0 ${up ? 1 : 0} ${rx} 0`} fill="none" stroke={col} strokeWidth={up ? 3 : 5} opacity={up ? 0.6 : 1} pathLength={burst > 0 ? undefined : 1000} strokeDasharray={dash ?? `${1000 * k} 1000`} />;
        const planet = <g><circle cx={x} cy={y} r={30} fill={col} opacity={0.25} /><circle cx={x} cy={y} r={16} fill={col} stroke="#fff" strokeWidth={2.5} /></g>;
        const tf = `translate(${c[0]} ${c[1] + 260 * burst * burst}) rotate(${tilt + 24 * burst}) scale(${sp})`;
        return <g key={i}><g clipPath="url(#sau-lung)"><g transform={tf}>{half(true)}{!front && k >= 1 && planet}</g></g><g transform={tf}>{half(false)}{front && k >= 1 && planet}</g></g>;
      })}
    </g>
  );
};
const flash = (f: number, t: number, a = 0.5) => (f >= t && f < t + 12 ? <rect width={1920} height={1080} fill="#fff" opacity={a * Math.exp(-(f - t) / 3)} /> : null);
const Rewind: React.FC<{ f: number }> = ({ f }) => <g>{Array.from({ length: 9 }, (_, i) => <rect key={i} x={0} y={(i * 131 + f * 47) % 1080} width={1920} height={3 + (i % 3) * 3} fill="#fff" opacity={0.1} />)}<Plate x={1864} y={110} s={20} text="◀◀ TUA LẠI" size={34} anchor="end" color={C.chalk} /></g>;

export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  if (f < h2.from - 3) { // mở ngay ở cú chạm, dừng hình trên tên gọi
    const n = kf(f, [[0, 351], [12, 357]]), o = at(n), h = hipAt(n), k = prog(f, 11, 20), z = 1.95 + f / 260, cam = fit({ x: h[0] - 30, y: h[1] - 50, z });
    return <><Footage n={n} cam={cam} dim={0.85 * k} keep={[o.body, circle(ballAt(n), 26)]}><Orbit s={f - 16} body={o.body} c={[h[0] - 10, h[1] - 20]} /><Glow pts={o.body} s={f - 11} color={C.chalk} z={z} len={14} /></Footage>
      <Screen><Scrim y={800} h={210} o={0.55 * prog(f, 22, 30)} /><T x={960} y={930} size={92} weight={900} anchor="middle" opacity={prog(f, mid(h1, 0.38), mid(h1, 0.5))}>TỪ HÀNH TINH NÀO VẬY?</T>{flash(f, 11)}</Screen><Foot /></>;
  }
  if (f < LOW) { const n = kf(f, [[h2.from - 3, 0], [h3.from, 6], [LOW, 41]]); return <><Footage n={n} cam={fit({ x: 960, y: 470, z: smooth(f, h2.from, LOW, 1.1, 1.34) })} /><Foot /></>; }
  if (f < NET) { const n = Math.min(248, 196 + ((f - LOW) * 25) / 30); return <><Footage n={n} cam={fit({ x: 1000, y: 540, z: smooth(f, LOW, NET, 1.05, 1) })} /><Foot /></>; }
  if (f < JOY) { const n = Math.min(442, 396 + ((f - NET) * 25) / 30); return <><Footage n={n} cam={fit({ x: 960, y: 540, z: smooth(f, NET, JOY, 1, 1.06) })} /><Foot /></>; }
  if (f < h4.from) { const n = Math.min(163, 92 + ((f - JOY) * 25) / 30); return <><Footage n={n} cam={fit({ x: 960, y: 520, z: smooth(f, JOY, h4.from, 1.02, 1.12) })} /><Foot /></>; }
  if (f >= h8.from - 6) return <Answer f={f} />;
  const n = kf(f, [[h4.from, 366], [mid(h4, 0.66), FREEZE], [h7.from, FREEZE], [mid(h7, 0.5), 351], [h8.from - 6, 357]]), rewind = f < mid(h4, 0.66), stop = mid(h4, 0.66);
  const h = hipAt(n), dark = prog(f, stop, stop + 10) * (1 - prog(f, h7.from - 8, h7.from + 6));
  const inGap = prog(f, h5.from, h5.from + 20), inTalk = prog(f, h6.from - 8, h6.from + 16), back = prog(f, h7.from - 14, h7.from + 6);
  const cam = fit({ x: h[0] + 40 - 300 * inTalk * (1 - back) - 40 * back, y: h[1] - 30 + 78 * inGap * (1 - back) - 20 * back, z: 1.75 + 0.6 * inGap - 0.72 * inTalk + 0.25 * back });
  const o = at(n), low = (x: number) => Math.max(...o.body.filter((p) => Math.abs(p[0] - x) < 14).map((p) => p[1]));
  const s5 = f - h5.from, gone = 1 - prog(f, h6.from - 10, h6.from), GY = 792, xs = [1140, 1195, 1250, 1305], tag = toScreen(cam, [1222, 725]);
  return (
    <>
      <Footage n={n} cam={cam} dim={dark} keep={[o.body]}>
        {s5 > 0 && gone > 0 && (
          <g opacity={gone}>
            <ellipse cx={1222} cy={GY} rx={150 * prog(s5, 4, 20)} ry={20} fill={C.force} opacity={0.18} />
            <ellipse cx={1222} cy={GY} rx={150 * prog(s5, 4, 20)} ry={20} fill="none" stroke={C.force} strokeWidth={3} />
            {xs.map((x, i) => { const y0 = low(x) + 8; return Number.isFinite(y0) ? <line key={x} x1={x} x2={x} y1={y0} y2={y0 + (GY - y0) * prog(s5, 8 + i * 3, 24 + i * 3)} stroke={C.force} strokeWidth={3} strokeDasharray="9 8" /> : null; })}
          </g>
        )}
        <Glow pts={o.body} s={f - stop} color={C.chalk} z={cam.z} out={dark} len={18} />
      </Footage>
      <Screen>
        {rewind && <Rewind f={f} />}
        <Tag x={tag[0]} y={tag[1]} dx={330} dy={40} s={f - mid(h5, 0.55)} text="KHÔNG CÓ GÌ" sub="để tì chân vào" color={C.force} out={gone} />
        {f < h7.from && <g opacity={1 - prog(f, h7.from - 14, h7.from - 4)}><Stick x={330} s={f - h6.from} label="Chân trụ xuống sàn" /><Stick x={810} s={f - mid(h6, 0.46)} push label="Chân đạp xuống đường" /></g>}
        <Plate x={960} y={920} s={f - mid(h7, 0.42)} text="Đạp vào đâu?" size={72} color={C.force} />
        {flash(f, Math.ceil(stop))}
      </Screen>
      <Foot />
    </>
  );
};

/** Câu trả lời lật ngược: không hành tinh nào cả; rồi khung hình thành tấm ảnh trên bàn giải phẫu. */
const Answer: React.FC<{ f: number }> = ({ f }) => {
  const n = 357, o = at(n), h = hipAt(n), burst = prog(f, mid(h8, 0.1), mid(h8, 0.32), (x) => x), earth = f - mid(h8, 0.42), k = prog(f, h9.from - 6, h9.from + 18), out = 1 - prog(f, h9.from - 10, h9.from);
  const cam = fit({ x: h[0] - 30, y: h[1] - 50, z: 1.95 }), p = toScreen(cam, h), scan = ((f - h9.from) / 46) % 1;
  return (
    <>
      <Photo k={k} label="">
        <Footage n={n} cam={cam} dim={0.85 * (1 - 0.75 * k)} keep={[o.body, circle(ballAt(n), 26)]}><Orbit s={60 + f - h8.from} body={o.body} c={[h[0] - 10, h[1] - 20]} burst={burst} /><Glow pts={o.body} s={40 + f - h8.from} color={C.chalk} z={1.95} /></Footage>
        {k > 0.9 && <AbsoluteFill><svg viewBox="0 0 1920 1080" width={1920} height={1080}><rect x={0} y={1080 * scan - 90} width={1920} height={90} fill={C.right} opacity={0.16} /><rect x={0} y={1080 * scan - 5} width={1920} height={10} fill={C.right} /></svg></AbsoluteFill>}
      </Photo>
      <Screen>
        <g opacity={out}>
          <Plate x={960} y={920} s={f - h8.from - 2} text="KHÔNG HÀNH TINH NÀO CẢ" size={70} color={C.force} out={1 - prog(f, mid(h8, 0.33), mid(h8, 0.38))} />
          {earth > 0 && <><Arrow x1={p[0] + 130} y1={p[1] + 50} x2={p[0] + 130} y2={p[1] + 225} k={prog(earth, 0, 14)} width={24} /><Plate x={960} y={930} s={earth} text="VẬT LÝ CỦA TRÁI ĐẤT" size={70} color={C.left} /><T x={p[0] + 175} y={p[1] + 175} size={42} weight={800} color={C.force} opacity={prog(earth, 8, 18)} halo>Trọng lực</T></>}
        </g>
        {k > 0 && <g opacity={k} stroke={C.right} strokeWidth={7} fill="none">{([[250, 110, 1, 1], [1670, 110, -1, 1], [250, 890, 1, -1], [1670, 890, -1, -1]] as const).map(([x, y, a, b], i) => <path key={i} d={`M${x} ${y + 70 * b}V${y}H${x + 70 * a}`} />)}</g>}
        <T x={960} y={1010} size={76} weight={900} anchor="middle" opacity={prog(f, mid(h9, 0.45), mid(h9, 0.65))}>GIẢI PHẪU BÀN THẮNG</T>
      </Screen>
      {k === 0 && <Foot />}
    </>
  );
};
export const HookAudio: React.FC = () => <><Voice cues={HOOK.cues} /><Sfx at={9} name="kick" volume={0.7} /><Sfx at={12} name="hit" volume={0.6} /><Sfx at={h2.from - 4} name="whoosh" volume={0.4} /><Sfx at={h3.from - 20} name="riser" volume={0.2} /><Sfx at={h3.from + 32} name="kick" volume={0.5} /><Sfx at={LOW + 16} name="net" volume={0.45} /><Sfx at={LOW + 18} name="roar" volume={0.4} dur={h4.from - LOW - 18} /><Sfx at={JOY - 6} name="roar" volume={0.3} dur={h4.from - JOY + 6} /><Sfx at={h4.from} name="whoosh" volume={0.5} /><Sfx at={mid(h4, 0.66)} name="hit" volume={0.75} /><Sfx at={mid(h5, 0.55)} name="stamp" volume={0.35} /><Sfx at={h6.from + 14} name="tick" volume={0.35} /><Sfx at={mid(h6, 0.46) + 14} name="tick" volume={0.35} /><Sfx at={h7.from - 4} name="riser" volume={0.22} /><Sfx at={h8.from - 6} name="kick" volume={0.6} /><Sfx at={mid(h8, 0.1)} name="post" volume={0.4} /><Sfx at={mid(h8, 0.42)} name="stamp" volume={0.5} /><Sfx at={h9.from - 6} name="whoosh" volume={0.5} /><Sfx at={mid(h9, 0.45)} name="hit" volume={0.55} /></>;
