import React from 'react';
import { useCurrentFrame } from 'remotion';
import { T } from '../../cu-sut-phat-roberto-carlos-1997/remotion/field';
import { Plate, Tag, popAt } from '../../cu-sut-phat-roberto-carlos-1997/remotion/ui';
import { prog } from '../../cu-sut-phat-roberto-carlos-1997/remotion/theme';
import { C, Chapter, DS, Figure, Foot, Footage, Glow, Screen, Sfx, Studio, Voice, at, ballAt, circle, fit, hipAt, kf, mid, smooth, toScreen } from './kit';
import { HEIGHT } from './timeline';

const [a16, a17, a18, a19, a20, a21, a22] = HEIGHT.cues;
const S = 292, GY = 930, Y = (m: number) => GY - m * S; // 292 px mỗi mét
const Goal: React.FC<{ f: number }> = ({ f }) => {
  const RX = 330, bar = prog(f, a20.from, a20.from + 12), nums: [number, string, number, number][] = [[2.23, '2,23 m', 6, 0.62], [2.38, '2,38 m', -4, 0.76], [2.4, '2,40 m', -52, 0.9]];
  const fig = prog(f, a21.from, a21.from + 18), z = 1.36, o = at(357), toe = o.R[3], cx = 1210 - toe[0] * z, cy = Y(2.32) - toe[1] * z;
  return (
    <Studio>
      <rect x={0} y={GY} width={1920} height={200} fill={C.pitch} /><line x1={0} x2={1920} y1={GY} y2={GY} stroke={C.chalk} strokeWidth={5} opacity={0.7} />
      {Array.from({ length: 13 }, (_, i) => <line key={i} x1={860 + i * 90} x2={860 + i * 90} y1={Y(2.44)} y2={GY} stroke={C.chalk} opacity={0.1} strokeWidth={2} />)}
      {Array.from({ length: 8 }, (_, i) => <line key={i} x1={820} x2={1920} y1={Y(2.44) + i * 89} y2={Y(2.44) + i * 89} stroke={C.chalk} opacity={0.1} strokeWidth={2} />)}
      <rect x={808} y={Y(2.44)} width={20} height={2.44 * S} fill={C.chalk} />
      <rect x={808} y={Y(2.44) - 20} width={1112} height={20} fill={C.chalk} /><rect x={808} y={Y(2.44) - 20} width={1112} height={20} fill={C.right} opacity={bar} /><rect x={800} y={Y(2.44) - 34} width={1130} height={48} fill={C.right} opacity={0.22 * bar} />
      <line x1={RX} x2={RX} y1={Y(2.6)} y2={GY} stroke={C.chalk} strokeWidth={5} />
      {Array.from({ length: 27 }, (_, i) => <line key={i} x1={RX - (i % 5 ? 14 : 30)} x2={RX} y1={Y(i / 10)} y2={Y(i / 10)} stroke={C.chalk} strokeWidth={i % 5 ? 2 : 4} />)}
      {[1, 2].map((m) => <T key={m} x={RX - 46} y={Y(m) + 12} size={34} weight={700} anchor="end">{`${m} m`}</T>)}
      <g opacity={prog(f, a19.from, a19.from + 12)}>
        <g fill={C.chalkDim} opacity={0.75}><circle cx={560} cy={Y(1.69)} r={36} /><path d={`M508 ${Y(1.5)}Q560 ${Y(1.56)} 612 ${Y(1.5)}L622 ${Y(0.85)}H598L594 ${Y(1.25)}L598 ${Y(0)}H568L560 ${Y(0.75)}L552 ${Y(0)}H522L526 ${Y(1.25)}L522 ${Y(0.85)}H498Z`} /></g>
        <line x1={RX} x2={650} y1={Y(1.82)} y2={Y(1.82)} stroke={C.chalkDim} strokeWidth={4} strokeDasharray="12 9" /><T x={560} y={GY + 50} size={30} weight={700} anchor="middle">De Sciglio, 1,82 m</T>
      </g>
      {f > mid(a19, 0.5) && <><rect x={RX} y={Y(2.4)} width={kf(f, [[mid(a19, 0.5), 0], [mid(a19, 0.75), 478], [a21.from, 478], [a21.from + 14, 1590]])} height={0.17 * S} fill={C.force} opacity={0.38} />
        {nums.map(([m, t, dy, k], i) => { const s = f - mid(a19, k); return s > 0 ? <g key={i} opacity={prog(s, 0, 6)}><path d={`M${RX - 6} ${Y(m)}L${RX - 70} ${Y(m) + dy}`} stroke={C.force} strokeWidth={4} fill="none" /><T x={RX - 82} y={Y(m) + dy + 13} size={40} weight={800} color={C.force} anchor="end">{t}</T></g> : null; })}
        <Plate x={1330} y={520} s={f - mid(a19, 0.12)} text="Không ai chắc" sub="ba ước tính của báo chí, ESPN dẫn lại" size={56} color={C.force} out={1 - prog(f, a20.from - 8, a20.from)} /></>}
      <Tag x={1000} y={Y(2.44) - 10} dx={210} dy={250} s={f - mid(a20, 0.45)} text="Xà ngang: 2,44 m" size={52} color={C.right} out={1 - prog(f, a21.from - 8, a21.from)} />
      {fig > 0 && <g opacity={fig} transform={`translate(${cx} ${cy + 60 * (1 - fig)}) scale(${z})`}><Figure n={357} z={z} l={0.45} /></g>}
      {f > mid(a21, 0.6) && <Plate x={1520} y={Y(0.7)} s={f - mid(a21, 0.6)} text="Gần bằng xà ngang" sub="nếu ước tính ấy đúng" size={52} color={C.force} />}
      <T x={56} y={1046} size={24} weight={600} color={C.chalkDim}>Mô phỏng minh họa, người và khung thành không ở đúng vị trí thật</T>
    </Studio>
  );
};
export const Height: React.FC = () => {
  const f = useCurrentFrame();
  const ch = <Chapter f={f} n={1} text="Sao phải lên cao đến thế?" />;
  if (f >= a19.from - 8 && f < a22.from - 8) return <Goal f={f} />;
  if (f >= a22.from - 8) {
    const n = kf(f, [[a22.from - 8, 178], [mid(a22, 0.5), 190]]), hold = prog(f, mid(a22, 0.5), mid(a22, 0.5) + 12), cam = fit({ x: 1130, y: 560, z: smooth(f, a22.from, a22.to, 1.7, 2.1) });
    const ball = toScreen(cam, [1088, 455]), head = toScreen(cam, [1202, 512]);
    return <><Footage blend n={n} cam={cam} dim={0.45 * hold} keep={hold > 0 ? [circle([1088, 455], 26), circle([1202, 512], 26)] : []} /><Screen>
      <Tag x={ball[0]} y={ball[1]} dx={-240} dy={-90} s={f - mid(a22, 0.72)} text="Bàn chân" size={50} color={C.right} ring={56} /><Tag x={head[0]} y={head[1]} dx={240} dy={-20} s={f - mid(a22, 0.86)} text="Đầu" size={50} color={C.chalk} ring={50} /></Screen><Foot /></>;
  }
  const n = f < a17.from - 4 ? kf(f, [[0, 331], [a17.from - 4, 352]]) : kf(f, [[a17.from - 4, 352], [a17.from + 14, 357]]);
  const h = hipAt(n), b = ballAt(n), o = at(n), dark = prog(f, a17.from + 12, a17.from + 24), z = smooth(f, 0, a17.from, 1.5, 1.85) + 0.35 * dark;
  const cam = fit({ x: h[0] - 60 - 90 * dark, y: h[1] - 120 + 20 * dark, z }), q = toScreen(cam, b), head = toScreen(cam, [1010, 465]), foot = toScreen(cam, [1090, 428]);
  const k = prog(f, mid(a18, 0.55), mid(a18, 0.8)), s16 = f - mid(a16, 0.42);
  return (
    <>
      <Footage n={n} cam={cam} dim={0.85 * dark} keep={[DS, ...(f > a18.from ? [o.body, circle(b, 26)] : [])]}><Glow pts={DS} s={f - a17.from - 12} color={C.chalk} z={z} out={dark * (1 - 0.5 * prog(f, a18.from, a18.from + 10))} />{f > a18.from && <Glow pts={o.right} s={f - a18.from} color={C.right} z={z} />}</Footage>
      <Screen>
        {f < a17.from && <><circle cx={q[0]} cy={q[1]} r={56} fill="none" stroke={C.left} strokeWidth={6} strokeDasharray="14 10" opacity={prog(f, 14, 24)} />
          <g opacity={1 - prog(f, a17.from - 12, a17.from - 2)}><Plate x={330} y={820} s={s16} text="Đánh đầu?" size={50} color={C.chalk} anchor="start" /><Plate x={1590} y={820} s={f - mid(a16, 0.72)} text="Chờ bóng rơi?" size={50} color={C.chalk} anchor="end" /></g></>}
        <Tag x={head[0]} y={head[1] + 60} dx={-330} dy={60} s={f - mid(a17, 0.45)} text="De Sciglio" sub="cao 1,82 m" size={52} color={C.chalk} out={1 - prog(f, a18.from - 8, a18.from)} ring={64} />
        {k > 0 && <><line x1={head[0] - 420 * k} x2={head[0] + 560 * k} y1={head[1]} y2={head[1]} stroke={C.chalk} strokeWidth={5} strokeDasharray="16 10" /><line x1={foot[0] - 580 * k} x2={foot[0] + 400 * k} y1={foot[1]} y2={foot[1]} stroke={C.right} strokeWidth={6} />
          <g opacity={popAt(f - mid(a18, 0.75))}><T x={foot[0] + 430} y={foot[1] - 4} size={40} weight={800} color={C.right} halo>Bàn chân</T><T x={head[0] - 440} y={head[1] + 34} size={40} weight={800} anchor="end" halo>Đỉnh đầu</T></g></>}
      </Screen>
      <Foot>{dark > 0 ? 'Tư liệu: UEFA. Vạch so trên khung hình, không phải phép đo' : undefined}</Foot>{ch}
    </>
  );
};
export const HeightAudio: React.FC = () => <><Voice cues={HEIGHT.cues} /><Sfx at={2} name="whoosh" volume={0.35} /><Sfx at={mid(a16, 0.42)} name="tick" volume={0.3} /><Sfx at={mid(a16, 0.72)} name="tick" volume={0.3} /><Sfx at={a17.from + 10} name="hit" volume={0.5} /><Sfx at={mid(a18, 0.75)} name="stamp" volume={0.45} />{[0.62, 0.76, 0.9].map((k) => <Sfx key={k} at={mid(a19, k)} name="tick" volume={0.4} />)}<Sfx at={mid(a20, 0.45)} name="post" volume={0.4} /><Sfx at={mid(a21, 0.6)} name="stamp" volume={0.45} /><Sfx at={mid(a22, 0.48)} name="kick" volume={0.6} /></>;
