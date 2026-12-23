import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Arrow, T } from '../../cu-sut-phat-roberto-carlos-1997/remotion/field';
import { GlowBox, Plate, Tag, popAt } from '../../cu-sut-phat-roberto-carlos-1997/remotion/ui';
import { prog } from '../../cu-sut-phat-roberto-carlos-1997/remotion/theme';
import { ArcArrow, C, Figure, Foot, Footage, Glow, Photo, Screen, Scrim, Sfx, Studio, Voice, at, camT, fit, hipAt, kf, line, mid, smooth, toScreen, type Cam } from './kit';
import { END, LIFE } from './timeline';

const [g59, g60, g61, g62, g63, g64, g65] = END.cues;
const STEPS: [string, number, number, string][] = [['Mặt đất cho lượng xoay', 0, 336, C.force], ['Chân trái giữ hộ, rồi nhường lại', 0.27, 345, C.left], ['Gối gập cho nhanh', 0.59, 351, C.right], ['Cẳng chân bung cho mạnh', 0.77, 357, C.right]];
const REPLAY = 112; // số khung hình quay chậm trước khi chuyển sang góc thấp
export const End: React.FC = () => {
  const f = useCurrentFrame();
  if (f < g61.from - 6) {
    const n = 357, o = at(n), h = hipAt(n), open = prog(f, g59.from, g59.from + 26), k = prog(f, g60.from - 8, g60.from + 6), z = 1.75 + 0.2 * prog(f, g60.from, g60.next), cam = fit({ x: h[0] - 30, y: h[1] - 60, z });
    const P = [o.L[3], o.L[1], o.hip, o.R[1], o.R[3]].map((p) => toScreen(cam, p)), run = prog(f, g60.from + 12, g60.from + 36);
    return <><Photo k={1 - open} label="Khung hình đã hẹn"><Footage n={n} cam={cam} dim={0.35 * open + 0.55 * k} keep={[o.body]}><Glow pts={o.left} s={f - g60.from + 4} z={z} out={k} /><Glow pts={o.right} s={f - g60.from - 6} color={C.right} z={z} out={k} /></Footage></Photo>
      <Screen><Plate x={960} y={900} s={k > 0 ? 0 : f - mid(g59, 0.55)} text="Anh đạp vào đâu?" size={64} color={C.chalk} />
        {run > 0 && <path d={line(P)} pathLength={1000} fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${1000 * run} 1000`} />}
        <Plate x={960} y={920} s={f - mid(g60, 0.45)} text="VÀO CHÍNH MÌNH" size={88} color={C.left} /></Screen>{open === 1 && <Foot />}</>;
  }
  if (f < g62.from - 8) {
    const n = kf(f, [[g61.from - 6, 333], ...STEPS.map((s, i): [number, number] => [mid(g61, i < 3 ? STEPS[i + 1][1] : 1), s[2]]), [g62.from - 8, 362]]), o = at(n), h = hipAt(n), z = 1.75, cam = fit({ x: h[0] + 190, y: h[1] - 30, z }), cur = STEPS.reduce((a, s, i) => (f >= mid(g61, s[1]) ? i : a), 0), ft = toScreen(cam, o.R[3]);
    return <><Footage n={n} cam={cam} dim={0.6} keep={[o.body]}><Glow pts={o.left} s={cur <= 1 ? 40 : 0} z={z} light={false} /><Glow pts={o.right} s={cur >= 2 ? 40 : 0} color={C.right} z={z} light={false} /></Footage>
      <Screen>{cur === 0 && <Arrow x1={ft[0] + 20} y1={ft[1] + 170} x2={ft[0] + 4} y2={ft[1] + 24} k={prog(f, g61.from, g61.from + 12)} width={22} />}
        {STEPS.map(([t, k, , c], i) => { const s = f - mid(g61, k); return s > 0 ? <g key={i} transform={`translate(${1230 + 40 * (1 - popAt(s))} ${250 + i * 128})`} opacity={i === cur ? 1 : 0.6}><rect x={-30} y={-58} width={680} height={96} rx={12} fill={C.night} opacity={0.82} /><rect x={-30} y={-58} width={12} height={96} fill={c} /><T x={8} y={8} size={50} weight={900} color={c}>{String(i + 1)}</T><T x={62} y={4} size={35} weight={700}>{t}</T></g> : null; })}</Screen><Foot /></>;
  }
  if (f < g63.from - 8) {
    const cards: [string, string[], string, number][] = [['CÓ NGUỒN', ['Diễn biến bàn thắng: FIFA, theScore', 'Cơ chế hai chân: Shan, 2008'], C.right, 0], ['ƯỚC TÍNH', ['Độ cao chạm bóng 2,23 - 2,40 m', 'Báo chí nêu, không rõ cách đo'], C.left, 0.36], ['MÔ HÌNH CỦA CHÚNG TÔI', ['Gối gập: 1,6 lần. Bàn chân: 15 m/s', 'Trọng tâm: dưới 5 cm trong 1/5 giây'], C.force, 0.52]];
    return <><Footage n={300} cam={fit({ x: 960, y: 560, z: smooth(f, g62.from, g62.to, 1.05, 1.16) })} dim={0.85} /><Screen>{cards.map(([t, ls, c, k], i) => { const s = f - mid(g62, k), x = 90 + i * 590; return s > 0 ? <g key={i} opacity={prog(s, 0, 8)} transform={`translate(0 ${30 * (1 - prog(s, 0, 12))})`}><GlowBox x={x} y={340} w={560} h={270} s={s} color={c} /><T x={x + 280} y={410} size={38} weight={900} color={c} anchor="middle">{t}</T>{ls.map((l, j) => <T key={j} x={x + 280} y={488 + j * 58} size={27} weight={600} anchor="middle">{l}</T>)}</g> : null; })}
      <Plate x={960} y={800} s={f - mid(g62, 0.72)} text="Nguyên lý thì không ai thoát được" size={56} color={C.chalk} /></Screen><Foot /></>;
  }
  if (f < g65.from - 6) {
    const t0 = g64.from, cut = t0 + REPLAY, out = 1 - prog(f, t0 + 36, t0 + 62);
    if (f >= cut) { const n = Math.min(246, 188 + ((f - cut) * 25) / 30); return <><Footage n={n} cam={fit({ x: 1040, y: 560, z: smooth(f, cut, g65.from, 1.06, 1) })} /><Foot /></>; }
    const n = kf(f, [[t0 - 2, 336], [cut, 367]]), o = at(n), h = hipAt(n), z = smooth(f, g63.from, t0 + 60, 1.95, 1.5), cam = fit({ x: h[0] - 20, y: h[1] - 60, z }), dim = 0.8 * (1 - prog(f, t0 - 6, t0 + 14)), kn = toScreen(cam, o.L[1]);
    return <><Footage blend={out <= 0} n={n} cam={cam} dim={dim} keep={[o.body]}><Glow pts={o.left} s={f - g63.from - 6} z={z} out={out} light={f < t0} /></Footage><Screen><Tag x={kn[0]} y={kn[1]} dx={-280} dy={-210} s={f - mid(g63, 0.55)} text="Nhìn chân trái" size={56} color={C.left} out={1 - prog(f, t0 - 8, t0)} ring={42} /></Screen><Foot /></>;
  }
  const c = mid(g65, 0.36), n = f < c ? kf(f, [[g65.from - 6, 405], [c, 428]]) : kf(f, [[c, 96], [END.dur, 152]]);
  return <><Footage blend n={n} cam={fit(f < c ? { x: 640, y: 560, z: smooth(f, g65.from, c, 1.25, 1.5) } : { x: 960, y: 470, z: smooth(f, c, END.dur, 1.25, 1.05) })} dim={0.1} /><Screen>{f < c ? <Plate x={1400} y={850} s={f - g65.from - 4} text="Buffon đứng chôn chân" size={50} color={C.chalk} /> : <Plate x={960} y={900} s={f - mid(g65, 0.82)} text="Khán đài đối thủ vỗ tay" size={56} color={C.left} />}</Screen><Foot /></>;
};
export const EndAudio: React.FC = () => { const cut = g64.from + REPLAY; return <><Voice cues={END.cues} /><Sfx at={g59.from} name="whoosh" volume={0.4} /><Sfx at={g60.from - 6} name="hit" volume={0.8} /><Sfx at={mid(g60, 0.45)} name="stamp" volume={0.5} />{STEPS.map((s) => <Sfx key={s[1]} at={mid(g61, s[1])} name="tick" volume={0.45} />)}<Sfx at={g63.from} name="hit" volume={0.5} /><Sfx at={g64.from + 74} name="kick" volume={0.85} /><Sfx at={cut + 30} name="net" volume={0.65} /><Sfx at={cut + 32} name="roar" volume={0.55} /></>; };

/* ---------- Liên hệ đời thường và màn kết ---------- */
const [l66, l67, l68, l69, l70, l71] = LIFE.cues;
/** Mèo rơi nhìn ngang: mỗi nửa thân có góc lăn riêng quanh trục dọc (180 = ngửa, 0 = sấp). */
const Cat: React.FC<{ front: number; rear: number }> = ({ front, rear }) => {
  const c = (a: number) => Math.cos((a * Math.PI) / 180), F = c(front), R = c(rear), leg = (x: number, k: number, lean: number) => <path d={`M${x} ${26 * k}L${x + lean} ${108 * k}L${x + lean + 20} ${166 * k}`} fill="none" stroke="#E9A25B" strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" />;
  return <g strokeLinejoin="round">
    <path d={`M-236 ${-10 * R}C-330 ${-60 * R} -350 ${-170 * R} -292 ${-214 * R}`} fill="none" stroke="#D98E45" strokeWidth={30} strokeLinecap="round" />
    <g opacity={0.72}>{leg(-196, R, -30)}{leg(150, F, 26)}</g>
    <path d="M-250 0C-250 -92 -120 -96 0 -72L0 72C-120 96 -250 92 -250 0Z" fill="#E9A25B" /><path d="M0 -72C100 -92 222 -84 222 0C222 84 100 92 0 72Z" fill="#F0B271" />
    {[-180, -120, -60].map((x) => <path key={x} d={`M${x} ${-78 * R}q12 ${40 * R} 0 ${66 * R}`} stroke="#B96F2C" strokeWidth={13} fill="none" strokeLinecap="round" />)}{[50, 110].map((x) => <path key={x} d={`M${x} ${-78 * F}q12 ${40 * F} 0 ${66 * F}`} stroke="#B96F2C" strokeWidth={13} fill="none" strokeLinecap="round" />)}
    {leg(-150, R, -10)}{leg(104, F, 14)}
    <g transform={`translate(262 ${-34 * F}) scale(1 ${Math.abs(F) < 0.25 ? 0.25 * (F < 0 ? -1 : 1) + 0 : F})`}><path d="M-52 -46L-46 -108L-6 -70L30 -72L66 -110L70 -44Z" fill="#E9A25B" /><ellipse rx={76} ry={68} fill="#F0B271" /><ellipse cx={34} cy={20} rx={40} ry={28} fill="#FBE4C7" /><circle cx={6} cy={-12} r={10} fill={C.ink} /><circle cx={52} cy={-12} r={10} fill={C.ink} /><path d="M26 8h14l-7 9z" fill="#B4513B" /><path d="M60 20l48 -8M60 28l48 8" stroke={C.chalk} strokeWidth={3} /></g>
  </g>;
};
export const Life: React.FC = () => {
  const f = useCurrentFrame();
  if (f < l68.from - 8) {
    const a = prog(f, mid(l67, 0.24), mid(l67, 0.46)), b = prog(f, mid(l67, 0.46), mid(l67, 0.7)), land = prog(f, mid(l67, 0.78), mid(l67, 0.94)), fall = f * 9;
    const front = 180 - 180 * a, rear = 180 + 26 * a - 206 * b, y = 470 + 12 * Math.sin(f / 9) * (1 - land) + 150 * land, sq = land >= 1 ? 1 - 0.05 * Math.exp(-(f - mid(l67, 0.94)) / 5) : 1;
    return <Studio>
      <g opacity={1 - land}>{Array.from({ length: 16 }, (_, i) => { const yy = 1180 - ((fall + i * 173) % 1300); return <line key={i} x1={90 + ((i * 397) % 1740)} x2={90 + ((i * 397) % 1740)} y1={yy} y2={yy + 90} stroke={C.chalk} strokeWidth={4} opacity={0.13} strokeLinecap="round" />; })}</g>
      <g transform={`translate(0 ${260 * (1 - land)})`} opacity={land}><rect y={862} width={1920} height={260} fill={C.pitch} /><line x2={1920} y1={862} y2={862} stroke={C.chalk} strokeWidth={5} /></g>
      <g transform={`translate(950 ${y}) scale(1.42 ${1.42 * sq})`}><Cat front={front} rear={rear} /></g>
      {[[1090, a, C.left, 1], [770, a, C.right, -1], [1090, b, C.left, -1], [770, b, C.right, 1]].map(([x, k, c, s], i) => { const kk = k as number, o = Math.sin(Math.PI * Math.min(1, kk)); return kk > 0.02 && kk < 1 ? <g key={i} transform={`translate(${x} ${y}) scale(0.42 1)`} opacity={Math.min(1, o * 1.6)}><ArcArrow x={0} y={0} r={215} a={s === 1 ? -120 : 120} b={s === 1 ? 95 : -95} k={Math.max(0.2, kk)} color={c as string} width={i % 3 === 0 ? 24 : 17} /></g> : null; })}
      <Plate x={1400} y={190} s={f - mid(l67, 0.28)} text="Nửa trước: một chiều" size={44} color={C.left} out={1 - land} /><Plate x={520} y={190} s={f - mid(l67, 0.4)} text="Nửa sau: chiều kia" size={44} color={C.right} out={1 - land} />
      <Plate x={960} y={190} s={f - mid(l66, 0.62)} text="Không có gì để bám" size={50} color={C.chalk} out={1 - prog(f, l67.from, l67.from + 8)} />
      <T x={56} y={1046} size={24} weight={600} color={C.chalkDim}>Mô phỏng minh họa</T></Studio>;
  }
  if (f < l70.from - 8) {
    const n = kf(f, [[l69.from - 6, 345], [mid(l69, 0.45), 349], [l70.from - 8, 363]]), o = at(n), h = hipAt(n), cam = fit({ x: h[0] - 20, y: h[1] - 40, z: smooth(f, l68.from, l70.from, 1.55, 1.9) }), k = prog(f, mid(l69, 0.45), mid(l69, 0.6)) * (1 - prog(f, l70.from - 24, l70.from - 10));
    return <><Footage n={n} cam={cam} dim={0.35 * k} keep={[o.body]}><Glow pts={o.left} s={f - mid(l69, 0.45)} z={cam.z} out={k} light={false} /></Footage><Foot /></>;
  }
  if (f < l71.from - 8) {
    const n = kf(f, [[l70.from - 8, 14], [l71.from - 8, 84]]);
    return <><Footage blend n={n} cam={fit({ x: 960, y: 560, z: smooth(f, l70.from, l71.from, 1.25, 1.05) })} dim={0.3} /><Screen><Scrim y={770} h={190} o={0.55} /><T x={960} y={858} size={58} weight={800} anchor="middle" opacity={prog(f, mid(l70, 0.25), mid(l70, 0.35))}>Lần đầu xem, bạn có để ý chân trái không?</T><T x={960} y={924} size={36} weight={600} anchor="middle" color={C.left} opacity={prog(f, mid(l70, 0.7), mid(l70, 0.8))}>Kể ở phần bình luận nhé</T></Screen><Foot /></>;
  }
  const s = f - l71.from + 8, cam: Cam = { x: hipAt(357)[0] + 430, y: hipAt(357)[1] - 40, z: 1.45 + s / 2600 }, by = LIFE.dur;
  return <Studio opacity={1 - prog(f, by - 14, by - 1)}><g transform={camT(cam)} opacity={prog(s, 0, 14)}><Figure n={357} z={cam.z} /></g>
    <rect x={900} y={352} width={10} height={330 * prog(s, 4, 22)} fill={C.left} /><g opacity={prog(s, 8, 22)}><T x={950} y={410} size={40} weight={700} color={C.left}>LOẠT VIDEO</T><T x={946} y={510} size={68} weight={900}>GIẢI PHẪU BÀN THẮNG</T></g>
    <T x={950} y={594} size={42} weight={600} opacity={prog(f, mid(l71, 0.2), mid(l71, 0.35))}>Bạn muốn giải mã bàn thắng nào?</T><T x={950} y={662} size={42} weight={800} color={C.right} opacity={prog(f, mid(l71, 0.78), mid(l71, 0.9))}>Hẹn gặp lại</T></Studio>;
};
export const LifeAudio: React.FC = () => <><Voice cues={LIFE.cues} /><Sfx at={2} name="whoosh" volume={0.35} /><Sfx at={mid(l67, 0.24)} name="whoosh" volume={0.4} /><Sfx at={mid(l67, 0.46)} name="whoosh" volume={0.4} /><Sfx at={mid(l67, 0.94)} name="stamp" volume={0.4} /><Sfx at={mid(l69, 0.45)} name="tick" volume={0.35} /><Sfx at={l71.from - 4} name="hit" volume={0.4} /></>;
