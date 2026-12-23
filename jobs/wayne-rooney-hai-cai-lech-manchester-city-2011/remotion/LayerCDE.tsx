import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Arrow, Ball, T } from '../../cu-sut-phat-roberto-carlos-1997/remotion/field';
import { Plate, Tag, popAt } from '../../cu-sut-phat-roberto-carlos-1997/remotion/ui';
import { prog } from '../../cu-sut-phat-roberto-carlos-1997/remotion/theme';
import { Bracket, C, Chapter, Clock, Foot, Footage, Glow, Quote, Screen, Sfx, Shot, Studio, Trail, Voice, at, ballAt, carry, circle, fit, hipAt, kf, line, mid, smooth, toScreen, type P2 } from './kit';
import { HartMore, HartMoreAudio } from './LayerNew';
import { LC, LD, LE } from './timeline';

const [c1, c2, c3, c4, c5, cd, cr, c6, c7, c8] = LC.cues;
const body = (n: number, z: number, dx = 60, dy = -40) => { const h = hipAt(n); return fit({ x: h[0] + dx, y: h[1] + dy, z }); };
const STEP = [458, 459, 460, 461];
/** Người que đứng một chân, đá bằng đúng chân ấy rồi ngã. */
const Fall: React.FC<{ f: number }> = ({ f }) => {
  const k = prog(f, mid(c6, 0.36), mid(c6, 0.5)), g = prog(f, mid(c6, 0.5), mid(c6, 0.6), (x) => x * x), a = 84 * g, y = 250 * g, leg = 95 * k;
  return <Studio><line x1={420} x2={1500} y1={850} y2={850} stroke={C.chalkDim} strokeWidth={6} />
    <g transform={`translate(${960 - 60 * g} ${560 + y * 0.6})`} stroke={C.chalk} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" fill="none"><g transform={`rotate(${-a})`}><circle cx={0} cy={-230} r={48} /><path d="M0 -180V0M0 -140L-100 -70M0 -140L100 -90" /><path d="M0 0L-60 90L-130 70" stroke={C.left} /><g transform={`rotate(${-leg})`}><path d="M0 0V280L40 284" stroke={C.right} /></g></g></g>
    {g >= 1 && [0, 1, 2].map((i) => <path key={i} transform={`translate(${640 + i * 70} ${600 - 24 * Math.sin(f / 6 + i)})`} d="M0 -22L6 -6L22 0L6 6L0 22L-6 6L-22 0L-6 -6Z" fill={C.left} />)}
    <Plate x={960} y={200} s={f - mid(c6, 0.82)} text="Đừng thử!" size={84} color={C.force} /><T x={56} y={1046} size={24} weight={600} color={C.chalkDim}>Minh họa</T></Studio>;
};
/** Hai làn chạy: tốc độ trung bình bàn chân (42 km/h) và Bolt (100 m / 9,58 s = 37,6 km/h), vẽ đúng tỉ lệ. */
const Race: React.FC<{ f: number }> = ({ f }) => {
  const s = Math.max(0, f - cr.from), X = 330, k = Math.min(1, s / 80), W = 1300, k2 = f - mid(cr, 0.56), lane = (y: number, v: number, t: string, val: string, c: string, icon: React.ReactNode) => { const x = X + (W * k * v) / 42; return <g><rect x={X} y={y} width={W + 130} height={120} fill={C.night} opacity={0.6} /><rect x={X} y={y + 48} width={x - X} height={24} rx={12} fill={c} opacity={0.6} /><g transform={`translate(${x} ${y + 60})`}>{icon}</g><T x={X} y={y - 24} size={46} weight={900} color={c}>{t}</T><T x={X + W + 130} y={y - 24} size={46} weight={900} anchor="end" color={c} opacity={prog(s, 62, 76)}>{val}</T></g>; };
  return <Studio>{lane(250, 42, 'Bàn chân Gã Shrek', 'khoảng 40 km/h', C.right, <path d="M-52 -34C-34 -40 -20 -20 4 -10C30 0 58 2 62 18C64 32 54 36 40 36H-40C-56 36 -58 -20 -52 -34Z" fill={C.right} stroke={C.ink} strokeWidth={4} />)}{lane(480, 37.6, 'Usain Bolt, 9,58 giây', '37,6 km/h', C.left, <g stroke={C.left} strokeWidth={11} strokeLinecap="round" fill="none"><circle cx={12} cy={-44} r={13} fill={C.left} /><path d={`M8 -28L-4 8M-4 8L${24 * Math.sin(f * 0.8)} 42M-4 8L${-24 * Math.sin(f * 0.8)} 42M6 -20L${26 * Math.sin(f * 0.8)} -6`} /></g>)}
    {k2 > 0 && <g opacity={prog(k2, 0, 10)}><T x={X} y={740} size={42} weight={800}>Quãng đường đã đi</T><rect x={X} y={770} width={W * prog(k2, 0, 24)} height={56} rx={8} fill={C.left} /><T x={X + 24} y={811} size={40} weight={900} color={C.ink}>Bolt: 100 m</T><rect x={X} y={850} width={W * 0.014} height={56} rx={4} fill={C.right} /><T x={X + 48} y={893} size={44} weight={900} color={C.right} opacity={prog(f, mid(cr, 0.8), mid(cr, 0.88))}>Bàn chân: 1,4 m</T></g>}
    <T x={56} y={1046} size={24} weight={600} color={C.chalkDim}>So hai tốc độ trung bình. Bàn chân là ước tính từ khung hình, Bolt là 100 m chia 9,58 giây</T></Studio>;
};
export const LayerC: React.FC = () => {
  const f = useCurrentFrame();
  if (f < c4.from - 3) {
    const n = f < c2.from ? kf(f, [[0, 453], [mid(c1, 0.3), 456]]) : f < mid(c2, 0.4) ? 456 : 457, z = smooth(f, 0, c4.from, 1.5, 1.8), cam = body(n, z, 90, 20), o = at(n), R = toScreen(cam, o.R[2]), L = toScreen(cam, o.L[1]), A = 1 - prog(f, c2.from - 4, c2.from + 6), B = f - c2.from, Q = f - mid(c3, 0.5), q = Math.max(0, Q);
    return <><Footage n={n} cam={cam} dim={0.72 * prog(f, mid(c1, 0.15), mid(c1, 0.3))} keep={[o.body]}><Glow pts={o.right} s={f - mid(c1, 0.28)} z={z} color={C.right} out={Math.max(A, prog(f, c3.from, c3.from + 8))} /><Glow pts={o.left} s={B} z={z} /></Footage>
      <Screen>{f < c2.from && <><Tag x={R[0]} y={R[1]} dx={300} dy={-90} s={f - mid(c1, 0.36)} text="Chân phải: đang đứng" size={52} color={C.right} ring={40} /><Arrow x1={R[0] - 90} y1={R[1] - 330} x2={R[0] - 90} y2={R[1] - 20} k={prog(f, mid(c1, 0.6), mid(c1, 0.85))} width={20} /></>}
        <Tag x={L[0]} y={L[1]} dx={280} dy={-120} s={f - mid(c2, 0.2)} text="Chân trái: lấy đà" size={52} out={1 - prog(f, c3.from - 6, c3.from)} />
        {Q > 0 && <><Tag x={R[0]} y={R[1] - 60} dx={-260} dy={-60} s={q} text="PHẢI?" size={76} color={C.right} ring={50} /><Tag x={L[0]} y={L[1]} dx={280} dy={-60} s={q - 7} text="TRÁI?" size={76} ring={60} /></>}</Screen><Chapter f={f} n={4} text="Cái chân đang bận" /><Foot /></>;
  }
  if (f < c5.from - 4) { const n = kf(f, [[c4.from - 3, 457], [c4.to, 458], [c5.from - 4, 461]]), z = 1.7, o = at(n); return <><Footage n={n} cam={body(n, z, 100, -40)} dim={0.75} keep={[o.body]}><Glow pts={o.right} s={f - c4.from + 14} z={z} color={C.right} /></Footage><Screen><Plate x={1530} y={860} s={f - mid(c4, 0.25)} text="CHÂN PHẢI" sub="chính cái chân đang đứng" size={68} color={C.right} /></Screen><Foot /></>; }
  if (f >= cd.from - 5 && f < cr.from - 5) {
    const z = 1.45, cam = body(461, z, 330, -60), A = toScreen(cam, carry(at(458).R[2], 458, 461)), B = toScreen(cam, at(461).R[2]), k = prog(f, mid(cd, 0.2), mid(cd, 0.4)), L = 1180;
    return <><Footage n={461} cam={cam} dim={0.68} keep={[at(461).body, circle(ballAt(461), 46)]} /><Screen><line x1={A[0]} y1={A[1]} x2={A[0] + (B[0] - A[0]) * k} y2={A[1] + (B[1] - A[1]) * k} stroke={C.right} strokeWidth={14} strokeLinecap="round" /><circle cx={A[0]} cy={A[1]} r={20} fill={C.right} />{k >= 1 && <circle cx={B[0]} cy={B[1]} r={20} fill={C.right} />}
      {([['Quãng đường', '1,4 m', 0.38], ['Thời gian', '0,12 s', 0.6], ['Tốc độ', '≈ 40 km/h', 0.84]] as const).map(([a, b, q], i) => { const s = f - mid(cd, q); return s > 0 ? <g key={a} opacity={prog(s, 0, 8)} transform={`translate(${40 * (1 - popAt(s))} 0)`}><rect x={L} y={230 + i * 190} width={640} height={150} rx={14} fill={C.night} opacity={0.88} /><rect x={L} y={230 + i * 190} width={12} height={150} fill={i === 2 ? C.left : C.right} /><T x={L + 44} y={286 + i * 190} size={34} weight={700} color={C.chalkDim}>{a}</T><T x={L + 44} y={358 + i * 190} size={70} weight={900} color={i === 2 ? C.left : C.chalk}>{b}</T>{i > 0 && <T x={L + 590} y={330 + i * 190} size={70} weight={900} anchor="end" color={C.chalkDim}>{i === 1 ? ':' : '='}</T>}</g> : null; })}</Screen><Foot>Ước tính theo tỉ lệ cơ thể trong hình; lệch một khung thì tốc độ từ 32 tới 63 km/h</Foot></>;
  }
  if (f >= cr.from - 5 && f < c6.from - 5) return <Race f={f} />;
  if (f < cd.from - 5) {
    const t = Math.max(0, Math.min(3, ((f - mid(c5, 0.2)) / (mid(c5, 0.77) - mid(c5, 0.2))) * 3)), i = Math.floor(t), n = STEP[i], z = 1.45, cam = body(n, z, 130, -60), o = at(n), feet = STEP.slice(0, i + 1).map((m) => toScreen(cam, carry(at(m).R[2], m, n)));
    return <><Footage n={n} cam={cam} dim={0.62} keep={[o.body, circle(ballAt(n), 46)]}><Glow pts={o.right} s={40} z={z} color={C.right} light={false} /></Footage>
      <Screen>{feet.length > 1 && <path d={line(feet)} fill="none" stroke={C.right} strokeWidth={8} strokeDasharray="4 18" strokeLinecap="round" />}{feet.map((p, j) => <g key={j}><circle cx={p[0]} cy={p[1]} r={25} fill={j === i ? C.right : C.night} stroke={C.right} strokeWidth={5} /><T x={p[0]} y={p[1] + 11} size={30} weight={900} anchor="middle" color={j === i ? C.ink : C.chalk}>{String(j)}</T></g>)}
        <Clock x={1520} y={270} t={i * 0.04} s={f - c5.from} color={C.right} size={120} label={`${i} / 3 khung hình`} />{f > mid(c5, 0.77) && <Plate x={1500} y={850} s={f - mid(c5, 0.77)} text="0,12 GIÂY" sub="từ thảm cỏ tới quả bóng" size={84} color={C.right} />}</Screen><Foot>Đếm trên đoạn phát lại; từ lúc bóng đổi hướng tới lúc sút dài bằng đoạn trực tiếp</Foot></>;
  }
  if (f < c7.from - 5) return <Fall f={f} />;
  if (f < c8.from - 5) return <><Studio><rect width={0} height={0} /></Studio>{([[500, 456, 0.42, 'ĐẠP ĐẤT', 900, 840], [1420, 461, 0.74, 'SÚT BÓNG', 965, 660]] as const).map(([x, n, k, t, cx, cy], i) => { const s = f - mid(c7, k), o = at(n); return <React.Fragment key={n}><Shot n={n} x={x} y={450} w={760} h={640} cx={cx} cy={cy} z={1.5} k={Math.min(1, popAt(f - c7.from + 6 - i * 8))} rot={i ? 2 : -2}><Glow pts={o.right} s={s} z={1.5} color={C.right} /></Shot><Screen>{s > 0 && <T x={x} y={900} size={72} weight={900} anchor="middle" color={i ? C.left : C.right}>{`${i + 1}. ${t}`}</T>}</Screen></React.Fragment>; })}<Foot /></>;
  return <><Footage n={461} cam={fit({ x: 1000, y: 610, z: smooth(f, c8.from, LC.dur, 1.6, 2.5) })} dim={0.3} keep={[circle([1010, 575], 85)]} /><Screen><Plate x={1440} y={870} s={f - mid(c8, 0.45)} text="Đã đủ chưa?" size={60} color={C.force} /></Screen><Foot /></>;
};
export const LayerCAudio: React.FC = () => <><Voice cues={LC.cues} /><Sfx at={2} name="whoosh" volume={0.35} /><Sfx at={mid(c1, 0.28)} name="hit" volume={0.45} /><Sfx at={c2.from} name="tick" volume={0.45} /><Sfx at={mid(c3, 0.5)} name="riser" volume={0.4} dur={50} /><Sfx at={c4.from} name="hit" volume={0.9} />{[1, 2].map((i) => <Sfx key={i} at={mid(c5, 0.2 + 0.19 * i)} name="tick" volume={0.45} />)}<Sfx at={mid(c5, 0.77)} name="kick" volume={0.7} /><Sfx at={mid(cd, 0.38)} name="tick" volume={0.45} /><Sfx at={mid(cd, 0.6)} name="tick" volume={0.45} /><Sfx at={mid(cd, 0.84)} name="stamp" volume={0.6} /><Sfx at={cr.from} name="whoosh" volume={0.5} /><Sfx at={mid(cr, 0.56)} name="tick" volume={0.4} /><Sfx at={mid(cr, 0.8)} name="stamp" volume={0.5} /><Sfx at={mid(c6, 0.36)} name="whoosh" volume={0.45} /><Sfx at={mid(c6, 0.6)} name="stamp" volume={0.7} /><Sfx at={mid(c7, 0.42)} name="stamp" volume={0.5} /><Sfx at={mid(c7, 0.74)} name="kick" volume={0.6} /></>;

const [d1, d2, d3, d4, d5, d6, d7, d8, d9] = LD.cues;
/** Cánh cửa nhìn từ trên xuống: đẩy ở mép thì quay, đẩy sát bản lề thì gần như đứng im. */
const Door: React.FC<{ f: number }> = ({ f }) => {
  const s1 = mid(d6, 0.3), s2 = mid(d6, 0.62), k1 = prog(f, s1, s1 + 26), k2 = prog(f, s2, s2 + 26), D = (y: number, a: number, x: number, k: number, on: boolean, t: string, c: string) => <g opacity={on ? 1 : 0.25}><path d={`M300 ${y}H420`} stroke={C.chalkDim} strokeWidth={34} /><g transform={`translate(430 ${y}) rotate(${-a})`}><rect x={0} y={-17} width={620} height={34} rx={8} fill={C.chalk} /></g><circle cx={430} cy={y} r={27} fill={C.force} />
    <g transform={`translate(430 ${y}) rotate(${-a})`}><Arrow x1={x} y1={190} x2={x} y2={28} k={k > 0 ? 1 : 0} width={24} color={C.left} /></g><T x={1220} y={y + 18} size={62} weight={900} color={c} opacity={k}>{t}</T></g>;
  return <Studio><T x={430} y={555} size={40} weight={700} anchor="middle" color={C.force}>bản lề</T>{D(480, 32 * k1, 570, k1, true, 'QUAY ĐI', C.force)}{D(790, 3 * k2, 90, k2, f >= s2 - 8, 'ĐỨNG VỮNG', C.right)}<T x={56} y={1046} size={24} weight={600} color={C.chalkDim}>Cánh cửa nhìn từ trên xuống. Minh họa</T></Studio>;
};
/** Bàn chân nằm ngang, ống chân ở bên trái; bóng ép từ trên xuống. a: độ gập ở cổ chân. */
const FootSim: React.FC<{ f: number }> = ({ f }) => {
  const toe = mid(d7, 0.36), ank = mid(d7, 0.74), one = f < ank - 14, t = one ? toe : ank, s = f - t, hit = prog(s, -12, 0, (x) => x * x), back = prog(s, 6, 34), a = (one ? 34 : 4) * prog(s, 0, 12), bx = one ? 1330 : 930, by = 160 + (one ? 300 : 262) * hit - (one ? 170 : 330) * back, sq = 1 - 0.22 * Math.max(0, 1 - Math.abs(s - 3) / 7);
  return <Studio><path d="M150 520L790 500L800 640L150 650Z" fill="#B3122B" /><path d="M640 505L790 500L800 640L650 645Z" fill={C.ink} stroke={C.chalkDim} strokeWidth={3} />
    <g transform={`rotate(${a} 830 575)`}><path d="M770 492C880 470 960 505 1080 540C1230 570 1400 560 1470 610C1500 650 1470 684 1400 684H860C780 684 750 640 750 570Z" fill={C.right} stroke={C.ink} strokeWidth={5} /><path d="M960 512L930 566M1030 530L1000 584M1100 545L1070 598" stroke={C.ink} strokeWidth={11} strokeLinecap="round" /></g>
    <circle cx={830} cy={575} r={30} fill={C.force} /><T x={620} y={800} size={40} weight={800} anchor="middle" color={C.force}>cổ chân = bản lề</T>
    <g transform={`translate(${bx} ${by}) scale(${2 - sq} ${sq})`}><Ball x={0} y={0} r={76} turn={f / 14} color="#FFE45C" /></g>
    <Plate x={480} y={260} s={one ? f - toe - 4 : 0} text="Bàn chân bị bẻ" sub="cú đá hao mất một phần" size={54} color={C.force} /><Plate x={480} y={260} s={one ? 0 : f - ank - 4} text="Gần như không gập" size={54} color={C.right} />
    <T x={56} y={1046} size={24} weight={600} color={C.chalkDim}>Minh họa, độ gập vẽ phóng đại. Theo Shinkai và cộng sự, 2006: sáu cầu thủ, cú đá mu bàn chân</T></Studio>;
};
const Bars: React.FC<{ f: number }> = ({ f }) => {
  const g = (x: number, y: number, v: number, k: number, t: string, c: string) => <g><rect x={x} y={y - 420 * v * k} width={150} height={420 * v * k} rx={8} fill={c} /><T x={x + 75} y={y + 48} size={30} weight={700} anchor="middle">{t}</T></g>, s1 = mid(d8, 0.2), s2 = mid(d8, 0.62), k1 = prog(f, s1, s1 + 16), k2 = prog(f, s2, s2 + 16);
  return <Studio><T x={960} y={130} size={52} weight={900} anchor="middle">TỐC ĐỘ BÓNG SAU CÚ ĐÁ</T>{k1 > 0 && <g opacity={k1}><T x={500} y={225} size={36} weight={800} anchor="middle" color={C.chalkDim}>Ishii và cộng sự, 2012</T>{g(300, 750, 1, k1, 'giữa bàn chân', C.chalk)}{g(550, 750, 0.85, prog(f, s1 + 14, s1 + 30), 'sát cổ chân', C.left)}<T x={500} y={900} size={68} weight={900} anchor="middle" color={C.left} opacity={prog(f, mid(d8, 0.42), mid(d8, 0.5))}>chậm khoảng 15%</T></g>}
    {k2 > 0 && <g opacity={k2}><T x={1420} y={225} size={36} weight={800} anchor="middle" color={C.chalkDim}>Ravenscroft, Linthorne, 2015</T>{g(1220, 750, 1, k2, 'giữa bàn chân', C.chalk)}{g(1470, 750, 1, prog(f, s2 + 14, s2 + 30), 'sát cổ chân', C.right)}<T x={1420} y={900} size={68} weight={900} anchor="middle" color={C.right} opacity={prog(f, mid(d8, 0.8), mid(d8, 0.88))}>gần như không đổi</T></g>}
    <T x={56} y={1046} size={24} weight={600} color={C.chalkDim}>Đo trên cú đá bóng đặt sẵn. Nghiên cứu 2015 chỉ có một cầu thủ, 23 cú đá. Không nghiên cứu nào thử với ống chân</T></Studio>;
};
export const LayerD: React.FC = () => {
  const f = useCurrentFrame(), A: P2 = [998, 572];
  if (f < d3.from - 5) {
    const z = smooth(f, 0, d3.from, 1.5, 1.75), n = kf(f, [[0, 459], [d1.to, 461]]), k = prog(f, d2.from - 4, d2.from + 10);
    return <><Footage n={n} cam={fit({ x: 960, y: 640, z })} dim={0.65 * k} keep={[circle([1010, 575], 85)]} /><Screen><Quote x={90} y={250} w={690} s={f - mid(d2, 0.03)} lines={['Bóng trúng', 'ống chân!']} who="Joe Hart, theo lời Rooney kể" color={C.force} size={66} /><Quote x={1240} y={590} w={620} s={f - mid(d2, 0.48)} lines={['Ghi bàn bằng ống', 'chân còn khó hơn!']} who="Rooney đáp, Sky Sports (thuật ý)" size={54} /></Screen><Chapter f={f} n={6} text="Cái lệch thứ hai" /><Foot /></>;
  }
  if (f < d6.from - 6) {
    const z = kf(f, [[d3.from - 5, 1.9], [mid(d3, 0.75), 5.4], [d3.next, 5.4], [d4.from + 14, 3.7], [d6.from, 4]]), cam = fit({ x: A[0], y: A[1], z }), p = toScreen(cam, A), q = f - mid(d5, 0.62), o = 1 - prog(f, d5.from - 6, d5.from + 4);
    return <><Footage n={461} cam={cam} dim={f < d4.from ? 0 : 0.35} keep={[circle(A, 66)]} /><Screen><Plate x={1440} y={860} s={f < d4.from - 4 ? f - mid(d3, 0.82) : 0} text="MỜ" size={110} color={C.chalk} />
      {f > mid(d4, 0.3) && <circle cx={p[0]} cy={p[1]} r={66 * z + 60 * (1 - prog(f, mid(d4, 0.3), mid(d4, 0.42)))} fill="none" stroke={C.force} strokeWidth={9} opacity={prog(f, mid(d4, 0.3), mid(d4, 0.42))} />}
      <Tag x={p[0]} y={p[1]} dx={420} dy={-250} s={f - mid(d4, 0.42)} text="Quanh cổ chân" sub="giày hay ống chân: không rõ" size={52} color={C.force} ring={66 * z} out={o} /><Plate x={1480} y={860} s={q} text="ĐÁ HỎNG?" size={92} color={C.force} /></Screen><Foot /></>;
  }
  if (f < d7.from - 6) return <Door f={f} />;
  if (f < d8.from - 6) return <FootSim f={f} />;
  if (f < d9.from - 6) return <Bars f={f} />;
  const n = Math.round(kf(f, [[d9.from - 6, 460], [mid(d9, 0.4), 461], [mid(d9, 0.75), 462]])), z = 2, o = at(n), cam = fit({ x: 1010, y: 610, z }), t = toScreen(cam, o.R[2]);
  return <><Footage n={n} cam={cam} dim={0.65} keep={[o.body, circle(ballAt(n), 46)]}><Glow pts={o.right} s={f - d9.from} z={z} color={C.right} /></Footage><Screen><Tag x={t[0]} y={t[1]} dx={-430} dy={40} s={f - mid(d9, 0.6)} text="Phía khó bẻ nhất" size={62} color={C.right} ring={60} /></Screen><Foot /></>;
};
export const LayerDAudio: React.FC = () => <><Voice cues={LD.cues} /><Sfx at={2} name="whoosh" volume={0.35} /><Sfx at={mid(d2, 0.03)} name="stamp" volume={0.5} /><Sfx at={mid(d2, 0.48)} name="stamp" volume={0.5} /><Sfx at={d3.from} name="riser" volume={0.45} dur={48} /><Sfx at={mid(d3, 0.82)} name="hit" volume={0.55} /><Sfx at={mid(d4, 0.42)} name="tick" volume={0.45} /><Sfx at={mid(d5, 0.62)} name="stamp" volume={0.55} /><Sfx at={mid(d6, 0.3)} name="whoosh" volume={0.45} /><Sfx at={mid(d6, 0.62)} name="stamp" volume={0.5} /><Sfx at={mid(d7, 0.36)} name="kick" volume={0.6} /><Sfx at={mid(d7, 0.74)} name="kick" volume={0.8} /><Sfx at={mid(d8, 0.2)} name="tick" volume={0.4} /><Sfx at={mid(d8, 0.62)} name="tick" volume={0.4} /><Sfx at={mid(d9, 0.6)} name="hit" volume={0.5} /></>;

const [e1, e2, e3, e4, e5, e6] = LE.cues, e7 = LE.cues[LE.cues.length - 1], ex = LE.cues[6];
const hart = (n: number): P2 => [kf(n, [[458, 660], [462, 664], [464, 634], [466, 609], [468, 619]]), kf(n, [[458, 450], [462, 415], [464, 436], [466, 448], [468, 495]])];
/** Tờ tiền rơi qua hai ngón tay; k: phần chiều dài đã rơi qua. Tờ tiền vẽ chung chung, không theo mẫu thật. */
const Note: React.FC<{ f: number }> = ({ f }) => {
  const drop = mid(e4, 0.02), s = Math.max(0, f - drop) / 3, d0 = 430, k = f < drop ? 0 : 0.5 * 9.81 * (s / 30) ** 2 / 0.152, y = 200 + d0 * k, grab = prog(f, drop + 22, drop + 28), w = 180, gap = 70 * (1 - grab) + 6, FY = 200 + d0 + 14, L = mid(e4, 0.3), R = mid(e4, 0.72);
  const finger = (sgn: number) => <g transform={`translate(${700 + sgn * gap} ${FY}) scale(${sgn} 1)`}><rect x={0} y={-34} width={260} height={62} rx={31} fill="#E8B48C" /><rect x={6} y={-24} width={34} height={36} rx={15} fill="#F6D9C2" /></g>;
  return <Studio>{[-1, 1].map((q) => <g key={q} transform={`translate(${700 + q * (32 + 26 * prog(f, drop - 2, drop + 4))} 0)`}><rect x={-29} y={20} width={58} height={226} rx={29} fill="#E8B48C" stroke={C.ink} strokeWidth={3} /><rect x={-17} y={196} width={34} height={36} rx={15} fill="#F6D9C2" /></g>)}
    {y < 1100 && <g transform={`translate(${700 - w / 2} ${y})`}><rect width={w} height={d0} rx={8} fill="#3E8E7E" stroke={C.chalk} strokeWidth={4} /><rect x={18} y={18} width={w - 36} height={d0 - 36} rx={6} fill="none" stroke={C.chalk} strokeWidth={3} opacity={0.6} /><circle cx={w / 2} cy={d0 / 2} r={52} fill="none" stroke={C.chalk} strokeWidth={5} opacity={0.8} /></g>}{finger(-1)}{finger(1)}
    <Plate x={1380} y={260} s={f < drop ? f - mid(e3, 0.35) : 0} text="Thả, rồi bắt" size={64} /><Plate x={700} y={900} s={f - drop - 32} text="HỤT" size={90} color={C.force} out={1 - prog(f, L + 60, L + 70)} />
    {f > L && <g opacity={prog(f, L, L + 10)}><T x={1090} y={400} size={38} weight={700}>Tờ tiền rơi hết 15 cm</T><rect x={1090} y={425} width={700 * 0.176 / 0.25 * prog(f, L, L + 20)} height={56} rx={8} fill={C.left} /><T x={1110} y={466} size={38} weight={900} color={C.ink}>0,18 giây</T></g>}
    {f > R && <g opacity={prog(f, R, R + 10)}><T x={1090} y={590} size={38} weight={700}>Từ mắt tới ngón tay</T><rect x={1090} y={615} width={700 * prog(f, R, R + 24)} height={56} rx={8} fill={C.right} /><T x={1110} y={656} size={38} weight={900} color={C.ink}>khoảng 0,25 giây</T></g>}
    <T x={56} y={1046} size={24} weight={600} color={C.chalkDim}>Chuyển động rơi chiếu chậm 3 lần. Phản xạ 0,25 giây là mức thường gặp, mỗi người mỗi khác</T></Studio>;
};
export const LayerE: React.FC = () => {
  const f = useCurrentFrame();
  if (f < e3.from - 6) {
    const n = f < e2.from ? kf(f, [[0, 459], [mid(e1, 0.35), 461], [e1.to, 468]]) : kf(f, [[e2.from, 468], [mid(e2, 0.3), 462], [e3.from, 463]]), z = 1.35, h = hart(n), cam = fit({ x: h[0] + 130, y: h[1] + 80, z }), p = toScreen(cam, h);
    return <><Footage n={n} cam={cam} dim={0.2} /><Screen><Bracket x={p[0]} y={p[1] + 50} w={430} h={860} s={f - mid(e1, 0.22)} color={C.right} width={9} /><Plate x={1690} y={850} s={f - mid(e1, 0.3)} text="Joe Hart" sub="thủ môn Man City" size={64} color={C.right} out={1 - prog(f, e2.from - 6, e2.from)} /><Plate x={1650} y={850} s={f - mid(e2, 0.05)} text="Ngủ quên?" size={80} color={C.force} /></Screen><Chapter f={f} n={8} text="Nửa giây" /><Foot /></>;
  }
  if (f < e5.from - 6) return <Note f={f} />;
  if (f < e6.from - 6) {
    const n = kf(f, [[e5.from - 6, 75], [mid(e5, 0.35), 75], [mid(e5, 0.92), 87]]), z = 2.1, cam = fit({ x: 1070, y: 330, z }), b = toScreen(cam, ballAt(n));
    return <><Footage n={n} cam={cam} dim={0.35}><Trail a={75} n={n} z={z} /></Footage><Screen><circle cx={b[0]} cy={b[1]} r={36} fill="none" stroke={C.left} strokeWidth={7} /><Clock x={960} y={880} t={Math.floor(n - 75) / 25} s={f - e5.from} size={120} label="12 khung hình, tính tới khi bóng trong lưới" /></Screen><Foot /></>;
  }
  if (f >= ex.from - 6 && f < e7.from - 6) return <HartMore f={f} />;
  if (f < e7.from - 6) {
    const X = 260, Wd = 1400, r = prog(f, mid(e6, 0.08), mid(e6, 0.4), (x) => x), l = prog(f, mid(e6, 0.5), mid(e6, 0.72), (x) => x), a = Wd * 0.25 / 0.48;
    return <><Footage n={466} cam={fit({ x: 760, y: 560, z: 1.2 })} dim={0.85} /><Screen><T x={960} y={330} size={54} weight={900} anchor="middle">NỬA GIÂY CỦA JOE HART</T><rect x={X} y={450} width={Wd} height={130} rx={12} fill={C.night} stroke={C.chalkDim} strokeWidth={4} /><rect x={X} y={450} width={a * r} height={130} rx={12} fill={C.right} /><rect x={X + a} y={450} width={(Wd - a) * l} height={130} rx={12} fill={C.force} />
      <T x={X + a / 2} y={532} size={46} weight={900} anchor="middle" color={C.ink} opacity={r > 0.75 ? 1 : 0}>mắt báo cho chân</T>{l > 0.7 && <T x={X + a + (Wd - a) / 2} y={532} size={46} weight={900} anchor="middle" color={C.ink}>bay người</T>}
      <T x={X + a / 2} y={650} size={44} weight={800} anchor="middle" color={C.right} opacity={r}>khoảng 0,25 s</T><T x={X + a + (Wd - a) / 2} y={650} size={44} weight={800} anchor="middle" color={C.force} opacity={l}>còn khoảng 0,23 s</T><Plate x={960} y={840} s={f - mid(e6, 0.84)} text="KHÔNG KỊP" size={88} color={C.force} /></Screen><Foot>Thời gian bay đếm từ khung hình; phản xạ 0,25 giây là ước tính</Foot></>;
  }
  const u = prog(f, mid(e7, 0.05), mid(e7, 0.42)), v = prog(f, mid(e7, 0.66), mid(e7, 0.85)), sc = 850;
  return <Studio><T x={230} y={340} size={52} weight={900} color={C.left}>Quả bóng tặng Gã Shrek</T><rect x={230} y={375} width={1.6 * sc * u} height={130} rx={12} fill={C.left} /><T x={270} y={463} size={72} weight={900} color={C.ink} opacity={u > 0.4 ? 1 : 0}>1,6 giây</T><T x={230} y={650} size={52} weight={900} color={C.force} opacity={prog(f, mid(e7, 0.5), mid(e7, 0.58))}>Gã Shrek trả cho Hart</T><rect x={230} y={685} width={0.48 * sc * v} height={130} rx={12} fill={C.force} />{v > 0.8 && <T x={262} y={771} size={64} weight={900} color={C.ink}>0,5 giây</T>}<T x={56} y={1046} size={24} weight={600} color={C.chalkDim}>Hai thanh vẽ cùng tỉ lệ. Đếm từ khung hình</T></Studio>;
};
export const LayerEAudio: React.FC = () => <><Voice cues={LE.cues} /><HartMoreAudio /><Sfx at={2} name="whoosh" volume={0.35} /><Sfx at={mid(e1, 0.22)} name="hit" volume={0.5} /><Sfx at={mid(e2, 0.05)} name="stamp" volume={0.4} /><Sfx at={mid(e4, 0.02)} name="whoosh" volume={0.5} /><Sfx at={mid(e4, 0.02) + 32} name="stamp" volume={0.5} /><Sfx at={mid(e4, 0.3)} name="tick" volume={0.4} /><Sfx at={mid(e4, 0.72)} name="tick" volume={0.4} /><Sfx at={mid(e5, 0.35)} name="kick" volume={0.8} /><Sfx at={mid(e5, 0.92)} name="net" volume={0.6} /><Sfx at={mid(e6, 0.84)} name="hit" volume={0.7} /><Sfx at={mid(e7, 0.05)} name="whoosh" volume={0.35} /><Sfx at={mid(e7, 0.85)} name="stamp" volume={0.6} /></>;
