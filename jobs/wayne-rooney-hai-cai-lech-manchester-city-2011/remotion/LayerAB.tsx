import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Arrow, Ball, T } from '../../cu-sut-phat-roberto-carlos-1997/remotion/field';
import { Plate, Tag, popAt } from '../../cu-sut-phat-roberto-carlos-1997/remotion/ui';
import { prog } from '../../cu-sut-phat-roberto-carlos-1997/remotion/theme';
import { Bracket, C, Chapter, Clock, Figure, Foot, Footage, Glow, Quote, Screen, Sfx, Studio, Trail, Voice, at, ballAt, camT, circle, fit, hipAt, kf, line, mid, smooth, toScreen, type P2 } from './kit';
import { LA, LB } from './timeline';

const [a1, an, a2, a3, a4, n1, n2, n3, a6, a7, a8, a9] = LA.cues;
const live = (n: number, z: number) => { const b = ballAt(n); return fit({ x: b[0] + 60, y: b[1] + 90, z }); };
/** Hai quả bóng tung: thời gian gấp đôi thì độ cao gấp bốn. Độ cao vẽ đúng tỉ lệ 1 : 4. */
const Toss: React.FC<{ f: number }> = ({ f }) => {
  const t0 = mid(a6, 0.2), T1 = 34, h = 165, G = 900, s = Math.max(0, f - t0), u = Math.min(1, (s % (2 * T1)) / T1), v = (s % (2 * T1)) / (2 * T1), y = (k: number, H: number) => G - 44 - 4 * H * k * (1 - k);
  const kA = prog(f, mid(a6, 0.5), mid(a6, 0.62)), kB = prog(f, mid(a6, 0.84), mid(a6, 0.95));
  return <Studio><line x1={200} x2={1720} y1={G} y2={G} stroke={C.chalkDim} strokeWidth={5} />
    {[[620, h], [1300, 4 * h]].map(([x, H], i) => <g key={i}><line x1={x - 120} x2={x + 120} y1={G - 44 - H} y2={G - 44 - H} stroke={C.left} strokeWidth={4} strokeDasharray="14 12" /><Ball x={x} y={y(i ? v : u, H)} r={44} turn={s / 9} color="#FFE45C" /></g>)}
    <T x={620} y={975} size={54} weight={900} anchor="middle">1 nhịp</T><T x={1300} y={975} size={54} weight={900} anchor="middle" color={C.left} opacity={kA}>2 nhịp</T>
    <Arrow x1={450} y1={G - 10} x2={450} y2={G - 44 - h} width={9} color={C.chalkDim} /><Arrow x1={1130} y1={G - 10} x2={1130} y2={G - 44 - 4 * h} k={kB} width={12} color={C.left} />
    <T x={420} y={G - 90} size={48} weight={800} anchor="end">cao 1</T><T x={1100} y={G - 330} size={76} weight={900} anchor="end" color={C.left} opacity={kB}>cao 4</T></Studio>;
};
const Rise: React.FC<{ f: number }> = ({ f }) => {
  const s = prog(f, mid(a7, 0.18), mid(a7, 0.95), (x) => x), P = (k: number): P2 => [1560 - 1160 * k, 700 - 4 * 420 * k * (1 - k)], pts = Array.from({ length: 41 }, (_, i) => P((s * i) / 40)), b = P(s), q = prog(f, mid(a7, 0.5), mid(a7, 0.64));
  const man = (x: number, c: string) => <g stroke={c} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" fill="none"><circle cx={x} cy={700} r={28} /><path d={`M${x} 730V830L${x - 34} 930M${x} 830L${x + 34} 930M${x - 44} 800L${x} 755L${x + 44} 800`} /></g>;
  return <Studio><line x1={160} x2={1760} y1={932} y2={932} stroke={C.chalkDim} strokeWidth={5} />{man(1600, C.right)}{man(340, '#FF6F6F')}
    <T x={1600} y={990} size={36} weight={700} anchor="middle" color={C.right}>Zabaleta</T><T x={340} y={990} size={36} weight={700} anchor="middle" color="#FF8F8F">Rooney</T>
    <line x1={400} x2={1560} y1={700} y2={700} stroke={C.chalkDim} strokeWidth={3} strokeDasharray="10 12" opacity={q} /><path d={line(pts)} fill="none" stroke={C.left} strokeWidth={9} strokeLinecap="round" /><Ball x={b[0]} y={b[1]} r={34} turn={f / 9} color="#FFE45C" />
    <Arrow x1={980} y1={695} x2={980} y2={290} k={q} width={12} color={C.left} /><T x={1015} y={655} size={70} weight={900} color={C.left} opacity={q}>khoảng 3 m</T><Clock x={960} y={190} t={1.6 * s} s={f - a7.from} size={104} />
    <T x={56} y={1046} size={24} weight={600} color={C.chalkDim}>Mô hình: rơi tự do, hai đầu ngang nhau, bỏ qua sức cản. Độ cao thêm = g × 1,6² / 8 ≈ 3,1 m</T></Studio>;
};
/** Rơi tự do 1,6 giây đúng thời gian thật: 12,6 m, cỡ nhà bốn tầng (3,1 m một tầng). 58 px là một mét. */
const Drop: React.FC<{ f: number }> = ({ f }) => {
  const s0 = mid(n1, 0.42), t = Math.max(0, Math.min(1.6, (f - s0) / 30)), M = 58, G = 930, top = G - 12.56 * M, y = top + 0.5 * 9.81 * t * t * M, done = t >= 1.6, k = prog(f, s0 + 48, s0 + 58);
  return <Studio><line x1={160} x2={1760} y1={G + 34} y2={G + 34} stroke={C.chalkDim} strokeWidth={6} />
    {[0, 1, 2, 3].map((i) => <g key={i} opacity={prog(f, n1.from + 6 + i * 7, n1.from + 14 + i * 7)}><rect x={300} y={G + 34 - (i + 1) * 190.6} width={470} height={190.6} fill={C.night} stroke={C.chalk} strokeWidth={6} />{[0, 1, 2].map((j) => <rect key={j} x={345 + j * 140} y={G + 34 - (i + 1) * 190.6 + 50} width={90} height={92} fill={C.right} opacity={0.35} />)}<T x={270} y={G + 34 - i * 190.6 - 80} size={40} weight={800} anchor="end" color={C.chalkDim}>{String(i + 1)}</T></g>)}
    <line x1={770} x2={960} y1={top + 34} y2={top + 34} stroke={C.chalkDim} strokeWidth={4} strokeDasharray="12 10" />{t > 0 && !done && [1, 2, 3].map((i) => { const q = Math.max(0, t - i * 0.07); return <circle key={i} cx={880} cy={top + 0.5 * 9.81 * q * q * M} r={32} fill={C.left} opacity={0.24 - i * 0.06} />; })}<Ball x={880} y={y} r={34} turn={t * 2} color="#FFE45C" />
    <Arrow x1={1010} y1={top + 34} x2={1010} y2={G + 28} k={k} width={12} color={C.left} /><T x={1045} y={620} size={84} weight={900} color={C.left} opacity={k}>12,6 mét</T>
    <Clock x={1450} y={330} t={t} s={f - s0} size={130} /><T x={1450} y={800} size={58} weight={800} anchor="middle" opacity={k}>{'½ × 9,81 × 1,6² = 12,6'}</T>
    <T x={56} y={1046} size={24} weight={600} color={C.chalkDim}>Mô hình rơi tự do, bỏ qua sức cản. Quả bóng rơi đúng thời gian thật, mỗi tầng khoảng 3,1 m</T></Studio>;
};
/** Bolt ở 1,6 giây: nội suy gia tốc đều sau 0,146 giây phản xạ, tới 10 m ở 1,89 giây. */
const Sprint: React.FC<{ f: number }> = ({ f }) => {
  const s0 = mid(n2, 0.52), t = Math.max(0, Math.min(1.6, (f - s0) / 30)), d = 10 * (Math.max(0, t - 0.146) / 1.744) ** 2, X = 260, W = 1340, x = X + (W * d) / 10, w = t > 0.146 && t < 1.6 ? Math.sin(f * 0.9) : 0.55, k = prog(f, s0 + 48, s0 + 58), Y = 700;
  return <Studio><rect x={X - 60} y={Y} width={W + 220} height={120} fill="#A4452F" /><line x1={X - 60} x2={X + W + 160} y1={Y} y2={Y} stroke={C.chalk} strokeWidth={5} /><line x1={X - 60} x2={X + W + 160} y1={Y + 120} y2={Y + 120} stroke={C.chalk} strokeWidth={5} />
    {Array.from({ length: 11 }, (_, i) => <g key={i}><line x1={X + (W * i) / 10} x2={X + (W * i) / 10} y1={Y} y2={Y + (i % 10 ? 26 : 120)} stroke={C.chalk} strokeWidth={i % 10 ? 4 : 10} />{i % 5 === 0 && <T x={X + (W * i) / 10} y={Y + 175} size={44} weight={800} anchor="middle">{i === 0 ? 'xuất phát' : `${i} m`}</T>}</g>)}
    <g transform={`translate(${x} ${Y - 6}) rotate(${14 - 6 * Math.min(1, d / 7)})`} stroke={C.left} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" fill="none"><circle cx={0} cy={-262} r={34} /><path d={`M0 -224L-8 -118M-8 -118L${46 * w} -62L${64 * w - 22} 0M-8 -118L${-46 * w} -58L${-84 * w - 22} -14M0 -206L${-48 * w} -160L${-14 * w} -128M0 -206L${48 * w} -166L${80 * w} -196`} /></g>
    <Clock x={960} y={230} t={t} s={f - n2.from} size={130} /><T x={x} y={Y - 330} size={48} weight={900} anchor="middle" color={C.left} opacity={k}>Bolt đang ở đây</T><Plate x={X + W - 60} y={330} s={f - s0 - 60} text="10 mét: 1,89 giây" size={48} color={C.chalk} />
    <T x={56} y={1046} size={24} weight={600} color={C.chalkDim}>Berlin 2009, mốc 10 m đo bằng laser của IAAF, tính cả phản xạ. Vị trí lúc 1,6 giây là nội suy</T></Studio>;
};
const spot = (n: number): P2 => [kf(n, [[45, 745], [52, 780], [60, 826], [75, 850]]), kf(n, [[45, 350], [52, 345], [60, 352], [75, 320]])];
/** Bốn việc Rooney phải làm, xếp trên thanh 1,6 giây. Thanh không chia mốc vì ranh giới từng việc không đo được. */
const Tasks: React.FC<{ f: number }> = ({ f }) => {
  const n = kf(f, [[n3.from - 6, 47], [mid(n3, 0.72), 75]]), p = spot(n), w = [['ĐỌC BÓNG', 0.27], ['ĐỔI Ý', 0.42], ['XOAY NGƯỜI', 0.5], ['BAY LÊN', 0.63]] as const, u = Math.max(0, Math.min(1, (n - 35) / 40));
  return <><Footage n={n} cam={fit({ x: p[0] + 20, y: p[1] + 50, z: 3 })} dim={0.25} /><Screen><rect x={260} y={960} width={1400} height={26} rx={13} fill={C.night} opacity={0.9} /><rect x={260} y={960} width={1400 * u} height={26} rx={13} fill={C.left} />{w.map(([t, k], i) => <Plate key={t} x={420 + i * 360} y={880} s={f - mid(n3, k)} text={t} size={44} color={i === 3 ? C.force : C.left} />)}<Plate x={1500} y={250} s={f - mid(n3, 0.8)} text="Ở đâu ra 1,6 giây?" size={60} /></Screen><Foot /></>;
};
export const LayerA: React.FC = () => {
  const f = useCurrentFrame(), ch = <Chapter f={f} n={1} text="Cái lệch thứ nhất" />;
  if (f >= an.from - 6 && f < a2.from - 6) return <><Footage n={kf(f, [[an.from - 6, 36], [a2.from, 52]])} cam={fit({ x: 1200, y: 720, z: 2.6 })} dim={0.3} /><Screen><Quote x={90} y={330} w={760} s={f - mid(an, 0.2)} lines={['Quả tạt ấy', 'không hoàn hảo.']} who="Ý của Nani, FourFourTwo (thuật lại)" size={62} /></Screen><Foot /></>;
  if (f < an.from - 6) {
    const n = kf(f, [[0, 33], [mid(a1, 0.22), 33], [mid(a1, 0.5), 37], [an.from, 50]]), z = smooth(f, 0, a2.from, 3, 2), cam = live(n, z), b = toScreen(cam, ballAt(n)), w = [['CHẬM LẠI', 0.52], ['BỔNG LÊN', 0.66], ['TRÔI RA SAU', 0.78]] as const;
    return <><Footage n={n} cam={cam} dim={0.2}><Trail a={33} n={n} z={z} />{n < 41 && <Bracket x={kf(n, [[33, 1382], [35, 1366], [40, 1330]])} y={kf(n, [[33, 600], [35, 595], [40, 616]])} w={72} h={134} s={f - mid(a1, 0.24)} width={3} />}</Footage><Screen><circle cx={b[0]} cy={b[1]} r={46} fill="none" stroke={C.left} strokeWidth={7} />{w.map(([t, k], i) => <Plate key={t} x={1560} y={300 + i * 130} s={f - mid(a1, k)} text={t} size={52} />)}</Screen>{ch}<Foot>{'Tư liệu: Premier League. Rooney kể: bóng chậm lại, rơi ra sau lưng anh'}</Foot></>;
  }
  if (f < a3.from - 5) { const n = kf(f, [[a2.from - 6, 52], [a3.from, 60]]), p: P2 = [kf(n, [[52, 780], [60, 826]]), kf(n, [[52, 345], [60, 352]])]; return <><Footage n={n} cam={fit({ x: p[0] + 60, y: p[1] - 10, z: 3 })} dim={0.25}><Bracket x={p[0]} y={p[1]} w={76} h={92} s={f - a2.from} width={3} color={C.force} /></Footage><Screen><Plate x={1330} y={790} s={f - mid(a2, 0.6)} text="HỎNG RỒI?" size={84} color={C.force} /></Screen><Foot /></>; }
  if (f >= n1.from - 6 && f < n2.from - 6) return <Drop f={f} />;
  if (f >= n2.from - 6 && f < n3.from - 6) return <Sprint f={f} />;
  if (f >= n3.from - 6 && f < a6.from - 6) return <Tasks f={f} />;
  if (f < n1.from - 6) {
    const e = a3.next - 4, n = kf(f, [[a3.from - 5, 35], [mid(a3, 0.12), 35], [e, 75]]), k = prog(f, a4.from - 6, a4.from + 12), z = 1.35 + 0.65 * k, cam = fit({ x: 1040 - 170 * k, y: 390 - 80 * k, z }), b = toScreen(cam, ballAt(n)), hit = f - a4.from;
    return <><Footage n={n} cam={cam} dim={0.35 + 0.2 * k}><Trail a={35} n={n} z={z} /></Footage><Screen><circle cx={b[0]} cy={b[1]} r={34} fill="none" stroke={C.left} strokeWidth={7} />
      {hit < 0 ? <Clock x={960} y={890} t={(n - 35) / 25} s={f - a3.from} size={120} /> : <><Plate x={1330} y={790} s={hit} text="1,6 GIÂY" sub="40 khung hình, 25 hình mỗi giây" size={96} /><Tag x={b[0]} y={b[1]} dx={-250} dy={-150} s={hit - 34} text="Rooney chạm bóng" size={42} color={C.chalk} ring={38} /></>}</Screen><Foot>Đếm từ khung hình truyền hình trực tiếp, có thể lệch một, hai khung</Foot></>;
  }
  if (f < a7.from - 6) return <Toss f={f} />;
  if (f < a8.from - 6) return <Rise f={f} />;
  if (f < a9.from - 5) return <><Footage n={kf(f, [[a8.from - 6, 450], [a9.from, 456]])} cam={fit({ x: 960, y: 640, z: smooth(f, a8.from, a9.from, 1.3, 1.5) })} dim={0.4} /><Screen><Quote x={1000} y={330} w={790} s={f - mid(a8, 0.4)} lines={['Cú chạm ấy', 'thật ra đã giúp tôi.']} who="Ý của Rooney, phỏng vấn Sky Sports (thuật lại)" size={62} /></Screen><Foot /></>;
  return <><Footage n={kf(f, [[a9.from - 5, 451], [LA.dur, 456]])} cam={fit({ x: 850, y: 700, z: smooth(f, a9.from, LA.dur, 1.7, 2) })} /><Screen><Plate x={1540} y={250} s={f - mid(a9, 0.4)} text="Đi đâu trong 1,6 giây?" size={60} /></Screen><Foot /></>;
};
export const LayerAAudio: React.FC = () => <><Voice cues={LA.cues} /><Sfx at={2} name="whoosh" volume={0.35} /><Sfx at={mid(a1, 0.3)} name="stamp" volume={0.5} />{[0.52, 0.66, 0.78].map((k) => <Sfx key={k} at={mid(a1, k)} name="tick" volume={0.4} />)}<Sfx at={mid(a2, 0.6)} name="stamp" volume={0.5} />{Array.from({ length: 8 }, (_, i) => <Sfx key={i} at={mid(a3, 0.12) + ((a3.next - 4 - mid(a3, 0.12)) * i) / 8} name="tick" volume={0.25} />)}<Sfx at={a4.from} name="hit" volume={0.8} /><Sfx at={mid(n1, 0.42)} name="tick" volume={0.4} /><Sfx at={mid(n1, 0.42) + 48} name="kick" volume={0.8} /><Sfx at={mid(n2, 0.52)} name="hit" volume={0.6} /><Sfx at={mid(n2, 0.52) + 60} name="stamp" volume={0.45} />{[0.27, 0.42, 0.5, 0.63].map((k) => <Sfx key={k} at={mid(n3, k)} name="tick" volume={0.45} />)}<Sfx at={mid(n3, 0.8)} name="stamp" volume={0.4} /><Sfx at={mid(a6, 0.84)} name="tick" volume={0.4} /><Sfx at={mid(a7, 0.5)} name="stamp" volume={0.4} /><Sfx at={mid(a8, 0.4)} name="stamp" volume={0.4} /></>;

const [b1, b2, b3, b4, b5, bt, bk, b6] = LB.cues;
const Choice: React.FC<{ f: number; on: number; dead: number }> = ({ f, on, dead }) => <Screen>{['1  Đánh đầu', '2  Khống chế', '3  ?'].map((t, i) => { const s = f - mid(b1, 0.55) - i * 6, x = 300 + i * 440, act = on === i, off = i < dead; return s > 0 ? <g key={i} transform={`translate(${x} ${250 + 30 * (1 - popAt(s))})`} opacity={off ? 0.5 : 1}><rect x={-200} y={-50} width={400} height={84} rx={12} fill={C.night} opacity={0.9} /><rect x={-200} y={-50} width={400} height={84} rx={12} fill="none" stroke={act ? C.left : C.chalkDim} strokeWidth={act ? 7 : 3} /><T x={0} y={9} size={44} weight={800} anchor="middle" color={act ? C.left : C.chalk}>{t}</T>{off && <line x1={-170} x2={170} y1={-6} y2={-6} stroke={C.force} strokeWidth={9} />}</g> : null; })}</Screen>;
export const LayerB: React.FC = () => {
  const f = useCurrentFrame(), ch = <Chapter f={f} n={3} text="Ba lựa chọn" />;
  if (f < b2.from - 5) return <><Footage n={kf(f, [[0, 449], [b2.from, 454]])} cam={fit({ x: 900, y: 600, z: smooth(f, 0, b2.from, 1.3, 1.55) })} />{ch}<Choice f={f} on={-1} dead={0} /><Foot /></>;
  if (f < b3.from - 5) {
    const n = kf(f, [[b2.from - 5, 455], [mid(b2, 0.4), 457]]), cam = fit({ x: 1130, y: 480, z: 1.45 }), o = at(n), h = toScreen(cam, o.head), b = toScreen(cam, ballAt(n)), k = prog(f, mid(b2, 0.4), mid(b2, 0.65));
    const H = (o as unknown as { head: P2 }).head;
    return <><Footage n={n} cam={cam} dim={0.55 * prog(f, b2.from, b2.from + 12)} keep={[o.body, circle(ballAt(n), 44)]}><Glow pts={circle(H, 34)} s={f - b2.from - 6} z={1.45} color="#fff" light={false} /></Footage>
      <Screen><circle cx={b[0]} cy={b[1]} r={66} fill="none" stroke={C.left} strokeWidth={8} opacity={prog(f, mid(b2, 0.25), mid(b2, 0.35))} />{k > 0 && <path d={`M${h[0] + 44} ${h[1] - 30}L${h[0] + 44 + (b[0] - h[0] - 110) * k} ${h[1] - 30 + (b[1] - h[1] + 60) * k}`} stroke={C.force} strokeWidth={10} strokeDasharray="22 16" strokeLinecap="round" />}<Plate x={1430} y={650} s={f - mid(b2, 0.76)} text="KHÔNG VỚI TỚI" size={58} color={C.force} /></Screen><Choice f={f} on={0} dead={f > mid(b2, 0.8) ? 1 : 0} /><Foot /></>;
  }
  if (f < b4.from - 5) {
    const cam = fit({ x: 960, y: 640, z: 1.12 }), n = 454, K = toScreen(cam, [1446, 880]), R = toScreen(cam, [304, 905]);
    return <><Footage n={n} cam={cam} dim={0.45} keep={[circle([1446, 880], 130), circle([304, 905], 130), at(n).body]} /><Screen><Bracket x={K[0]} y={K[1]} w={230} h={270} s={f - mid(b3, 0.5)} color={C.right} /><Bracket x={R[0]} y={R[1]} w={230} h={270} s={f - mid(b3, 0.24)} color={C.right} />
      <Plate x={K[0]} y={K[1] - 210} s={f - mid(b3, 0.52)} text="Kompany" size={50} color={C.right} /><Plate x={R[0] + 40} y={R[1] - 210} s={f - mid(b3, 0.26)} text="Richards" size={50} color={C.right} />
      <Arrow x1={K[0] - 150} y1={K[1] - 30} x2={K[0] - 330} y2={K[1] - 30} k={prog(f, mid(b3, 0.84), mid(b3, 0.98))} width={18} color={C.right} /><Arrow x1={R[0] + 150} y1={R[1] - 30} x2={R[0] + 330} y2={R[1] - 30} k={prog(f, mid(b3, 0.84), mid(b3, 0.98))} width={18} color={C.right} />
      <Plate x={960} y={250} s={f - mid(b3, 0.8)} text="KHÔNG KỊP" size={64} color={C.force} /></Screen><Foot /></>;
  }
  if (f < b5.from - 5) { const n = kf(f, [[b4.from - 5, 456], [mid(b4, 0.6), 459], [b5.from, 461]]), z = 1.5; return <><Footage n={n} cam={fit({ x: hipAt(n)[0] + 90, y: hipAt(n)[1] - 90, z })} dim={0.4} keep={[at(n).body]}><Glow pts={at(n).body} s={f - b4.from} z={z} light={false} /></Footage><Screen><Plate x={1500} y={420} s={f - mid(b4, 0.55)} text="3. CHO CÁI CHÂN LÊN THAY" size={50} /></Screen><Foot /></>; }
  if (f >= bt.from - 5 && f < bk.from - 5) {
    const t = kf(f, [[mid(bt, 0.2), 0], [mid(bt, 0.52), 1.2], [mid(bt, 0.6), 1.2], [mid(bt, 0.92), 1.6]]), n = Math.max(47, 35 + 25 * t), p = spot(n), hot = f > mid(bt, 0.6), X = 260, W = 1400, a = Math.min(t, 1.2), c = Math.max(0, t - 1.2);
    return <><Footage n={n} cam={fit({ x: p[0] + 20, y: p[1] + 50, z: 3.2 })} dim={0.2} /><Screen><rect x={X - 24} y={820} width={W + 48} height={180} rx={14} fill={C.night} opacity={0.84} /><rect x={X} y={900} width={W} height={70} rx={10} fill={C.pitch} opacity={0.5} /><rect x={X} y={900} width={(W * a) / 1.6} height={70} rx={10} fill={C.right} /><rect x={X + W * 0.75} y={900} width={(W * c) / 1.6} height={70} rx={10} fill={C.force} />
      <T x={X + W * 0.375} y={878} size={46} weight={900} anchor="middle" color={C.right} opacity={prog(f, mid(bt, 0.36), mid(bt, 0.44))}>dò bước: 1,2 giây</T><T x={X + W * 0.875} y={878} size={46} weight={900} anchor="middle" color={C.force} opacity={prog(f, mid(bt, 0.8), mid(bt, 0.88))}>0,4 giây</T><Plate x={1480} y={260} s={hot ? f - mid(bt, 0.6) : 0} text="BẬT DẬY!" size={72} color={C.force} /></Screen><Foot>Đếm từ khung hình: bật dậy khoảng khung 65, chạm bóng khung 75. Có thể lệch một, hai khung</Foot></>;
  }
  if (f >= bk.from - 5 && f < b6.from - 5) {
    const c0 = mid(bk, 0.1), q = prog(f, c0, c0 + 6) * (1 - prog(f, c0 + 12, c0 + 20)), n = f < c0 + 9 ? 65 : kf(f, [[c0 + 9, 77], [bk.to, 88]]), lid = (s: number) => `M-60 ${540 + s * 640}V${540 + s * (640 - 660 * q)}Q960 ${540 + s * (640 - 660 * q) - s * 170 * (1 - q)} 1980 ${540 + s * (640 - 660 * q)}V${540 + s * 640}Z`;
    return <><Footage n={n} cam={fit({ x: 980, y: 320, z: 2 })} dim={0.1} /><Screen>{q > 0.01 && <><path d={lid(-1)} fill="#0A0D12" /><path d={lid(1)} fill="#0A0D12" /></>}<Plate x={560} y={890} s={f - mid(bk, 0.32)} text="Một cái chớp mắt" sub="0,1 tới 0,4 giây" size={56} color={C.chalk} /><Plate x={1360} y={890} s={f - mid(bk, 0.8)} text="LỠ MẤT RỒI" size={72} color={C.force} /></Screen><Foot /></>;
  }
  if (f < bt.from - 5) {
    const u = prog(f, mid(b5, 0.42), mid(b5, 0.95)), n = [456, 458, 460, 461, 462][Math.min(4, Math.floor(u * 5))], z = 1.35, h = hipAt(n), cam = { x: h[0] + 0, y: h[1] - 40, z }, a = -58 * u + 26 * (1 - u), q = toScreen(cam, h);
    return <Studio><g transform={camT(cam)}><Figure n={n} z={z} /></g><g transform={`translate(${q[0]} ${q[1]})`}><g transform={`rotate(${a})`}><rect x={-430} y={-13} width={860} height={26} rx={13} fill={C.chalk} opacity={0.5} /></g><circle r={24} fill={C.force} /></g>
      <Plate x={440} y={330 + 330 * u} s={f - mid(b5, 0.4)} text="Đầu ngả xuống" size={50} color={C.chalk} /><Plate x={1480} y={660 - 420 * u} s={f - mid(b5, 0.7)} text="Chân bật lên" size={50} color={C.right} /><T x={56} y={1046} size={24} weight={600} color={C.chalkDim}>Minh họa, dáng người lấy từ video</T></Studio>;
  }
  const z = smooth(f, b6.from, LB.dur, 1.6, 1.95), o = at(456), cam = fit({ x: o.hip[0] + 110, y: o.hip[1] + 30, z }), g = toScreen(cam, o.R[2]);
  return <><Footage n={456} cam={cam} dim={0.75} keep={[o.body]}><Glow pts={o.right} s={f - mid(b6, 0.5)} z={z} color={C.right} /></Footage><Screen><Tag x={g[0]} y={g[1]} dx={430} dy={20} s={f - mid(b6, 0.8)} text="ĐANG BẬN" size={72} color={C.right} ring={40} /></Screen><Foot /></>;
};
export const LayerBAudio: React.FC = () => <><Voice cues={LB.cues} /><Sfx at={2} name="whoosh" volume={0.35} />{[0, 6, 12].map((i) => <Sfx key={i} at={mid(b1, 0.55) + i} name="tick" volume={0.35} />)}<Sfx at={mid(b2, 0.76)} name="stamp" volume={0.5} /><Sfx at={mid(b3, 0.38)} name="tick" volume={0.45} /><Sfx at={mid(b3, 0.52)} name="tick" volume={0.45} /><Sfx at={mid(b3, 0.8)} name="stamp" volume={0.5} /><Sfx at={mid(b4, 0.55)} name="hit" volume={0.5} /><Sfx at={mid(b5, 0.42)} name="whoosh" volume={0.45} /><Sfx at={mid(bt, 0.6)} name="hit" volume={0.6} /><Sfx at={mid(bk, 0.1)} name="whoosh" volume={0.5} /><Sfx at={mid(bk, 0.8)} name="stamp" volume={0.55} /><Sfx at={mid(b6, 0.5)} name="hit" volume={0.55} /></>;
