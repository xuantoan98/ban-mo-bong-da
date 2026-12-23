import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Arrow, Ball, T } from '../../cu-sut-phat-roberto-carlos-1997/remotion/field';
import { Plate, Tag, popAt } from '../../cu-sut-phat-roberto-carlos-1997/remotion/ui';
import { prog } from '../../cu-sut-phat-roberto-carlos-1997/remotion/theme';
import { C, Chapter, Figure, Foot, Footage, Glow, Screen, Sfx, Studio, Voice, at, ballAt, camT, carry, circle, fit, hipAt, kf, line, mid, smooth, toScreen, type Cam, type P2 } from './kit';
import { TIMING } from './timeline';

const [e49, e50, e51, e52, e53, e54, e55, e56, e57, e58] = TIMING.cues;
const PX = 22; // 22 px mỗi xăng-ti-mét
const Boot: React.FC<{ x: number; y: number; ghost?: boolean }> = ({ x, y, ghost }) => (
  <g transform={`translate(${x} ${y})`} opacity={ghost ? 0.5 : 1}><path d="M-430 -20C-330 -34 -250 -40 -190 -60C-120 -64 -40 -40 10 -10C34 6 34 34 6 42C-60 56 -170 60 -250 56C-320 60 -390 74 -430 78Z" fill={ghost ? 'none' : C.right} stroke={ghost ? C.chalkDim : C.ink} strokeWidth={5} strokeDasharray={ghost ? '14 10' : undefined} />{!ghost && <><path d="M-250 56C-170 60 -60 56 6 42" stroke={C.chalk} strokeWidth={11} fill="none" /><path d="M-190 -58L-160 -6M-150 -56L-122 -4M-110 -48L-86 0" stroke={C.chalk} strokeWidth={7} /></>}</g>
);
const Miss: React.FC<{ f: number }> = ({ f }) => {
  const BX = 1080, BY = 620, R = 11 * PX, late = prog(f, mid(e50, 0.72), e50.to + 8), q = prog(f, mid(e51, 0.2), mid(e51, 0.4)), q2 = prog(f, mid(e51, 0.62), mid(e51, 0.85)), FX = BX - R - 34;
  const fly = prog(f, e50.from + 6, mid(e50, 0.45)), y = 1060 - (1060 - BY) * fly - 15 * PX * late;
  return <Studio>
    <Ball x={BX} y={BY} r={R} turn={0.3} />
    {late > 0 && <Boot x={FX} y={BY} ghost />}
    {f < e50.to && <g opacity={1 - late}>{[0, 1, 2].map((i) => <Arrow key={i} x1={FX - 120 - i * 110} y1={y + 230} x2={FX - 120 - i * 110} y2={y + 110} width={11} color={C.right} opacity={0.7} />)}</g>}
    <Boot x={FX} y={y} />
    <Plate x={330} y={170} s={f - mid(e50, 0.22)} text="15 m/s" sub="con số giả định" size={62} color={C.chalk} out={1 - prog(f, e51.from, e51.from + 8)} />
    <Plate x={1560} y={170} s={f - mid(e50, 0.7)} text="Lệch 0,01 giây" size={58} color={C.force} />
    {q > 0 && <g><path d={`M${FX + 12} ${BY}H${FX + 66}M${FX + 12} ${BY - 15 * PX}H${FX + 66}`} stroke={C.force} strokeWidth={6} /><Arrow x1={FX + 40} y1={BY} x2={FX + 40} y2={BY - 15 * PX} k={q} width={12} /><T x={FX + 78} y={BY - 15 * PX + 26} size={62} weight={900} color={C.force} opacity={q} halo>15 cm</T></g>}
    {q2 > 0 && <g><circle cx={BX} cy={BY} r={12} fill={C.left} /><line x1={BX} y1={BY} x2={BX + R * q2} y2={BY} stroke={C.left} strokeWidth={12} strokeLinecap="round" /><T x={BX + R + 34} y={BY + 22} size={62} weight={900} color={C.left} opacity={q2}>11 cm</T><T x={BX + R + 34} y={BY + 68} size={32} weight={600} color={C.chalkDim} opacity={q2}>từ tâm bóng ra tới vỏ</T></g>}
    <T x={56} y={1046} size={24} weight={600} color={C.chalkDim}>Mô hình: 15 m/s × 0,01 s = 15 cm. Tốc độ bàn chân là giả định, không đo từ Ronaldo</T>
  </Studio>;
};
const Blink: React.FC<{ f: number }> = ({ f }) => {
  const t = prog(f, e52.from + 34, e52.to), lid = Math.min(1, Math.abs(((f - e52.from) % 40) - 20) / 9), w = 1240 * t;
  return <Studio>
    <g transform="translate(960 360)"><path d={`M-250 0Q0 ${-210 * lid} 250 0Q0 ${190 * lid} -250 0Z`} fill={C.chalk} stroke={C.ink} strokeWidth={6} />{lid > 0.25 && <><circle r={74 * Math.min(1, lid * 1.1)} fill="#2C6E86" /><circle r={34} fill={C.ink} /><circle cx={-20} cy={-22} r={11} fill="#fff" /></>}<path d={`M-270 0Q0 ${-226 * lid - 4} 270 0`} fill="none" stroke={C.chalkDim} strokeWidth={14} strokeLinecap="round" /></g>
    <rect x={340} y={690} width={62} height={56} rx={8} fill={C.force} transform={`translate(340 0) scale(${popAt(f - e52.from)} 1) translate(-340 0)`} /><T x={430} y={734} size={46} weight={800} color={C.force}>0,01 giây</T>
    <rect x={340} y={820} width={Math.max(1, w)} height={56} rx={8} fill={C.right} /><T x={340} y={930} size={46} weight={800} color={C.right} opacity={t}>Một cái chớp mắt</T>
    <T x={56} y={1046} size={24} weight={600} color={C.chalkDim}>So sánh minh họa, không theo tỉ lệ chính xác</T></Studio>;
};
const Apex: React.FC<{ f: number }> = ({ f }) => {
  const K = 960, SX = 2300, X = (t: number) => 960 + t * SX, Y = (t: number) => 330 + 0.5 * 9.81 * t * t * K, pts = Array.from({ length: 61 }, (_, i) => [X(-0.31 + i * 0.01033), Y(-0.31 + i * 0.01033)] as P2);
  const band = prog(f, e54.from, e54.from + 16), t = f < e54.from ? -0.3 + 0.3 * prog(f, e53.from + 20, e53.to + 6) + 0 : kf(f, [[e54.from, 0], [mid(e54, 0.15), -0.1], [mid(e54, 0.8), 0.1], [e54.to + 10, 0.1]]);
  const tt = f < e54.from ? kf(f, [[0, -0.3], [mid(e53, 0.42), -0.3], [e53.to + 8, 0]]) : t, w = 0.1 * SX;
  return <Studio>
    {band > 0 && <g opacity={band}><rect x={X(-0.1)} y={200} width={2 * w} height={620} fill={C.left} opacity={0.13} /><rect x={X(-0.1)} y={Y(0)} width={2 * w} height={Y(0.1) - Y(0)} fill={C.left} opacity={0.5} />
      <path d={`M${X(-0.1)} 850H${X(0.1)}M${X(-0.1)} 832V868M${X(0.1)} 832V868`} stroke={C.left} strokeWidth={6} /><T x={960} y={916} size={50} weight={900} color={C.left} anchor="middle">1/5 giây</T>
      <g opacity={prog(f, mid(e54, 0.62), mid(e54, 0.75))}><path d={`M${X(0.1) + 30} ${Y(0)}V${Y(0.1)}M${X(0.1) + 14} ${Y(0)}H${X(0.1) + 46}M${X(0.1) + 14} ${Y(0.1)}H${X(0.1) + 46}`} stroke={C.force} strokeWidth={6} /><T x={X(0.1) + 70} y={Y(0.05) + 30} size={56} weight={900} color={C.force} halo>dưới 5 cm</T></g></g>}
    <path d={line(pts)} fill="none" stroke={C.chalkDim} strokeWidth={6} strokeDasharray="4 16" strokeLinecap="round" />
    {f < e54.from && Array.from({ length: 9 }, (_, i) => { const g = -0.3 + i * 0.0375; return g < tt ? <circle key={i} cx={X(g)} cy={Y(g)} r={10} fill={C.right} opacity={0.5} /> : null; })}
    <circle cx={X(tt)} cy={Y(tt)} r={42} fill={C.right} opacity={0.2} /><circle cx={X(tt)} cy={Y(tt)} r={22} fill={C.right} stroke={C.chalk} strokeWidth={5} />
    {f < e54.from && <T x={X(-0.3) - 10} y={Y(-0.3) + 90} size={36} weight={700} color={C.right} anchor="middle" opacity={prog(f, e53.from, e53.from + 10)}>Trọng tâm cơ thể</T>}
    <Plate x={960} y={170} s={f < e54.from ? f - mid(e53, 0.8) : 0} text="Gần như đứng lại" size={54} color={C.right} />
    <T x={56} y={1046} size={24} weight={600} color={C.chalkDim}>Mô hình rơi tự do, đúng với mọi cú nhảy. Độ cao trên hình chỉ để minh họa</T></Studio>;
};
export const Timing: React.FC = () => {
  const f = useCurrentFrame();
  if (f >= e50.from - 8 && f < e52.from - 6) return <Miss f={f} />;
  if (f >= e52.from - 6 && f < e53.from - 6) return <Blink f={f} />;
  if (f >= e53.from - 6 && f < e55.from - 6) return <Apex f={f} />;
  if (f >= e58.from - 8) {
    const slide = prog(f, mid(e58, 0.6), mid(e58, 0.9)), z = 1.55, cam: Cam = { x: hipAt(357)[0], y: hipAt(357)[1] - 40, z }, off = 430 * (1 - slide), on = prog(f, e58.from - 8, e58.from + 4), on2 = prog(f, mid(e58, 0.45), mid(e58, 0.55));
    return <Studio><g transform={`translate(${off} 0)`} opacity={on2}><g transform={camT(cam)}><Figure n={357} z={z} /></g></g>
      <g transform={`translate(${-off} 0)`} opacity={on}><g transform={`${camT(cam)} rotate(-2.5 ${hipAt(357).join(' ')})`}><path d={`${line(at(357).body)}Z`} fill="none" stroke={C.chalk} strokeWidth={5} strokeDasharray="14 9" /></g></g>
      <T x={960 - off} y={870} size={40} weight={800} anchor="middle" opacity={on * Math.max(0, 1 - 2.5 * slide)}>Buổi tập hôm trước</T><T x={960 + off} y={870} size={40} weight={800} anchor="middle" color={C.left} opacity={on2 * Math.max(0, 1 - 2.5 * slide)}>Trận đấu</T>
      <Plate x={960} y={900} s={f - mid(e58, 0.86)} text="Gần như y hệt" size={58} color={C.left} /><T x={56} y={1046} size={24} weight={600} color={C.chalkDim}>Hình vẽ minh họa, không phải ảnh buổi tập</T></Studio>;
  }
  if (f >= e57.from - 8) {
    const n = kf(f, [[e57.from - 8, 268], [e58.from - 8, 298]]), cam = fit({ x: 1170, y: 560, z: smooth(f, e57.from, e57.to, 1.6, 1.9) });
    return <><Footage blend n={n} cam={cam} dim={0.3} /><Screen><g>{Array.from({ length: 9 }, (_, i) => { const s = f - mid(e57, 0.5 + i * 0.05), g = popAt(s), x = 600 + i * 90; return s > 0 ? <g key={i} transform={`translate(${x} 880) scale(${g})`}><circle r={34} fill={C.night} opacity={0.8} />{i < 8 ? <path d="M-15 -15L15 15M15 -15L-15 15" stroke={C.force} strokeWidth={9} strokeLinecap="round" /> : <path d="M-17 2L-4 15L18 -14" stroke={C.left} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" fill="none" />}</g> : null; })}</g><T x={960} y={970} size={36} weight={700} anchor="middle" opacity={prog(f, mid(e57, 0.5), mid(e57, 0.6))} halo>Thử nhiều lần, hỏng cũng nhiều</T></Screen><Foot>Tư liệu: UEFA. Dấu X chỉ minh họa, không phải số lần thật</Foot></>;
  }
  if (f >= e56.from - 8) {
    const n = kf(f, [[e56.from - 8, 334], [mid(e56, 0.48), 340], [mid(e56, 0.7), 345], [e56.to + 6, 357]]), o = at(n), h = hipAt(n), z = 1.7, meet = carry(ballAt(357), 357, n), b = ballAt(n), cam = fit({ x: h[0] - 40, y: h[1] - 90, z }), q = toScreen(cam, meet), p = toScreen(cam, b), ft = toScreen(cam, o.R[3]), g = prog(f, mid(e56, 0.74), mid(e56, 0.8));
    const dim = 0.6 * prog(f, e56.from, e56.from + 12);
    return <><Footage n={n} cam={cam} dim={dim} keep={[o.body, circle(b, 26)]} /><Screen>
      <Tag x={ft[0]} y={ft[1]} dx={240} dy={-10} s={f - mid(e56, 0.08)} text="Đang bật" size={46} color={C.right} out={1 - prog(f, mid(e56, 0.3), mid(e56, 0.36))} />
      <circle cx={p[0]} cy={p[1]} r={54} fill="none" stroke={C.chalk} strokeWidth={5} opacity={prog(f, mid(e56, 0.2), mid(e56, 0.26))} />
      <Tag x={p[0]} y={p[1]} dx={150} dy={-110} s={f - mid(e56, 0.5)} text="Bóng đang thấy" size={42} color={C.chalk} ring={56} out={1 - g} />
      {g > 0 && <g opacity={g}><circle cx={q[0]} cy={q[1]} r={50} fill={C.left} opacity={0.3} /><Tag x={q[0]} y={q[1]} dx={-230} dy={-60} s={f - mid(e56, 0.74)} text="ĐIỂM HẸN" size={56} color={C.left} ring={52} /></g>}</Screen><Foot>Tư liệu: UEFA. Vị trí tính trên khung hình, đã bù chuyển động máy quay</Foot></>;
  }
  if (f >= e55.from - 6) {
    const n = kf(f, [[e55.from - 6, 341], [e56.from - 8, 353]]), o = at(n), h = hipAt(n), z = 1.8, cam = fit({ x: h[0] - 30, y: h[1] - 50, z });
    return <><Footage n={n} cam={cam} dim={0.45} keep={[o.body]}><Glow pts={o.body} s={f - e55.from + 26} color={C.chalk} z={z} light={false} /></Footage><Screen><Plate x={960} y={890} s={f - mid(e55, 0.42)} text="Thật ra vẫn đang rơi" size={56} color={C.left} /></Screen><Foot /></>;
  }
  const n = kf(f, [[0, 347], [e49.to - 8, 356]]), b = ballAt(n), o = at(n), k = prog(f, e49.from, e49.to), z = 1.8 + 1.1 * k, m: P2 = [(b[0] + o.R[3][0]) / 2, (b[1] + o.R[3][1]) / 2], h = hipAt(n), cam = fit({ x: h[0] - 40 + (m[0] - h[0] + 40) * k, y: h[1] - 50 + (m[1] - h[1] + 50) * k, z }), q = toScreen(cam, b);
  return <><Footage n={n} cam={cam} dim={0.5 * k} keep={[o.body, circle(b, 26)]} /><Screen><circle cx={q[0]} cy={q[1]} r={62 + 34 * k} fill="none" stroke={C.left} strokeWidth={6} strokeDasharray="16 11" opacity={k} /><Plate x={1560} y={250} s={f - e49.to + 10} text="TRÚNG" size={84} color={C.left} /></Screen><Foot /><Chapter f={f} n={8} text="Thời điểm" /></>;
};
export const TimingAudio: React.FC = () => <><Voice cues={TIMING.cues} /><Sfx at={2} name="whoosh" volume={0.35} /><Sfx at={e49.to - 10} name="hit" volume={0.5} /><Sfx at={mid(e50, 0.22)} name="tick" volume={0.4} /><Sfx at={mid(e50, 0.72)} name="whoosh" volume={0.5} /><Sfx at={mid(e51, 0.2)} name="stamp" volume={0.5} /><Sfx at={mid(e51, 0.62)} name="tick" volume={0.45} /><Sfx at={mid(e54, 0.62)} name="tick" volume={0.4} /><Sfx at={mid(e56, 0.74)} name="stamp" volume={0.55} /><Sfx at={e56.to + 4} name="kick" volume={0.7} /><Sfx at={mid(e57, 0.9)} name="tick" volume={0.4} /><Sfx at={mid(e58, 0.86)} name="stamp" volume={0.5} /></>;
