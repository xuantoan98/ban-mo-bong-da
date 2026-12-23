import React from 'react';
import { useCurrentFrame } from 'remotion';
import { T } from '../../cu-sut-phat-roberto-carlos-1997/remotion/field';
import { Plate, Tag } from '../../cu-sut-phat-roberto-carlos-1997/remotion/ui';
import { prog } from '../../cu-sut-phat-roberto-carlos-1997/remotion/theme';
import { Bracket, C, Foot, Footage, Glow, Photo, Quote, Screen, Sfx, Trail, Voice, at, ballAt, circle, d, fit, kf, mid, smooth, toScreen, type P2 } from './kit';
import { Pair } from './Pair';
import { HOOK, INTRO } from './timeline';

const [h1, h2, h3, h4, h5, h6, h7, h8, h9] = HOOK.cues;
/** Trọn bàn thắng ở tốc độ thật: toàn cảnh, cận lưới, ăn mừng. s tính từ lúc bắt đầu. */
export const Goal: React.FC<{ s: number; start?: number; wide: number; net: number; children?: (n: number, z: number) => React.ReactNode }> = ({ s, start = 10, wide, net, children }) => {
  if (s < wide) { const n = start + (Math.max(0, s) * 25) / 30, z = 1.2 + 0.5 * prog(n, 30, 80); return <Footage n={n} cam={fit({ x: 1040, y: 380, z })}>{children?.(n, z)}</Footage>; }
  if (s < wide + net) return <Footage n={Math.min(502, 455 + ((s - wide) * 25) / 30)} cam={fit({ x: 960, y: 540, z: 1.04 })} />;
  return <Footage n={Math.min(277, 222 + ((s - wide - net) * 25) / 30)} cam={fit({ x: 1150, y: 760, z: 1.55 })} />;
};
const SPINE: P2[] = [[905, 985], [925, 840], [955, 740], [985, 640], [1008, 560]], HIT = 15; // trục cuộn từ mặt cỏ, qua thân và ống chân, tới bóng; HIT: khung luồng lửa chạm bóng
/** Hai luồng lửa cuộn từ cỏ lên tới bóng: nửa sau khuất sau lưng, nửa trước vắt qua người. Tới bóng thì nổ. out 0..1: rút hết vào bóng. */
const Vortex: React.FC<{ s: number; body: P2[]; ball: P2; out?: number }> = ({ s, body, ball, out = 0 }) => {
  if (s <= 0 || out >= 1) return null;
  const N = 110, head = prog(s, 0, HIT), hit = s - HIT;
  const pt = (u: number, i: number) => {
    const q = Math.min(u, 0.9999) * (SPINE.length - 1), j = Math.floor(q), e = q - j, a = u * 14.5 - s / 4 + i * Math.PI, w = (205 - 150 * u) * (1 + 0.13 * Math.sin(u * 17 + s * 0.35 + i * 2));
    return { x: SPINE[j][0] + (SPINE[j + 1][0] - SPINE[j][0]) * e + w * Math.cos(a), y: SPINE[j][1] + (SPINE[j + 1][1] - SPINE[j][1]) * e + w * 0.27 * Math.sin(a), front: Math.sin(a) > 0 };
  };
  /** Ba lớp vẽ riêng (quầng, thân, lõi), độ mờ đặt ở cả lớp để các đoạn chồng nhau không thành đốm. */
  const strand = (i: number, front: boolean) => ([[2.6, i ? C.left : '#E8242C', 0.2], [1, i ? C.left : '#FF4B33', front ? 1 : 0.6], ...(front ? [[0.3, '#FFF3D0', 0.9]] : [])] as [number, string, number][]).map(([mul, stroke, op], j) => <g key={`${i}${j}`} opacity={op}>{Array.from({ length: N }, (_, m) => {
    const u = m / N, p = pt(u, i), q = pt((m + 1.15) / N, i);
    if (p.front !== front || u > head || u < out) return null;
    const near = Math.max(0, 1 - (head - u) * 5) * (hit < 0 ? 1 : 0), lick = 0.5 + 0.5 * Math.sin(u * 23 - s * 0.7 + i * 2), wd = (front ? 19 : 11) * lick ** 1.6 + 1.5 + 6 * near, taper = Math.min(1, u * 9);
    return <line key={m} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke={stroke} strokeWidth={wd * mul * taper} strokeLinecap="round" />;
  })}</g>);
  return (
    <g>
      <clipPath id="sau-lung"><path d={`M-2000-2000H4000V3000H-2000Z${d(body)}`} clipRule="evenodd" /></clipPath>
      <g clipPath="url(#sau-lung)">{strand(0, false)}{strand(1, false)}</g>
      {strand(0, true)}{strand(1, true)}
      {Array.from({ length: 26 }, (_, i) => { const l = ((s + i * 5.3) % 24) / 24, u = ((i * 0.37) % 1) * 0.8; if (u > head || u < out) return null; const p = pt(u, i % 2), x = p.x + 34 * Math.sin(i * 2.4) * (0.4 + l) * 2, y = p.y - 130 * l; return <circle key={`t${i}`} cx={x} cy={y} r={4.5 * (1 - l)} fill={i % 3 ? C.left : '#FF7A4A'} opacity={(1 - l) * Math.min(1, s / 8)} />; })}
      {hit >= 0 && [0, 7].map((w) => { const h = hit - w, g = 1 - Math.exp(-h / 7); return h < 0 ? null : <circle key={w} cx={ball[0]} cy={ball[1]} r={44 + 300 * g} fill="none" stroke={w ? C.left : '#fff'} strokeWidth={9 * (1 - g) + 0.5} opacity={1 - g} />; })}
      {hit >= 0 && Array.from({ length: 16 }, (_, i) => { const a = (i * Math.PI) / 8 + 0.2, g = 1 - Math.exp(-hit / 6), far = 62 + (i % 2 ? 150 : 235) * g, near = 52 + (far - 52) * g * 0.8; return <line key={i} x1={ball[0] + near * Math.cos(a)} y1={ball[1] + near * Math.sin(a)} x2={ball[0] + far * Math.cos(a)} y2={ball[1] + far * Math.sin(a)} stroke={i % 2 ? '#FF4B33' : C.left} strokeWidth={6} strokeLinecap="round" opacity={1 - g * g} />; })}
    </g>
  );
};
export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  if (f < h2.from - 2) { const R = h1.from + 26 /* gọi tên xong thì khựng lại */, n = f < 9 ? 458 : f < 18 ? 459 : f < 27 ? 460 : f < R ? 461 : 462, o = at(n), z = smooth(f, 0, h2.from, 1.35, 1.6) + 0.2 * prog(f, R - 1, R + 4); return <><Footage n={n} cam={fit({ x: 1000, y: 640, z })} dim={0.8 * prog(f, R, R + 8)} keep={[o.body, circle(ballAt(n), 44)]}>{n === 462 && <><Glow pts={o.body} s={f - R} z={z} /><Glow pts={circle(ballAt(n), 42)} s={f - R - 6} z={z} color="#fff" light={false} /><Vortex s={f - R - 3} body={o.body} ball={ballAt(n)} out={prog(f, h2.from - 9, h2.from - 2)} /></>}</Footage>
    <Screen><T x={1505} y={610} size={76} weight={900} anchor="middle" halo opacity={prog(f, R + 5, R + 11)}>THẬT KHÔNG THỂ</T><T x={1505} y={748} size={128} weight={900} anchor="middle" halo color={C.left} opacity={prog(f, R + 3 + HIT, R + 6 + HIT)}>TIN NỔI!</T>{f >= R + 3 + HIT && f < R + 15 + HIT && <rect width={1920} height={1080} fill="#fff" opacity={0.35 * Math.exp(-(f - R - 3 - HIT) / 3)} />}</Screen><Foot /></>; }
  if (f < h3.from) return <><Footage n={kf(f, [[h2.from - 2, 462], [h2.to, 440]])} cam={fit({ x: 960, y: 580, z: smooth(f, h2.from, h3.from, 1.6, 1.1) })} /><Foot /></>;
  if (f < h4.from) return <><Goal s={f - h3.from} wide={150} net={58} /><Foot /></>;
  if (f < h6.from - 5) {
    const stop = h4.from + 46, n = f < stop ? kf(f, [[h4.from, 92], [h4.from + 14, 74], [stop, 35]]) : f < h5.from ? 35 : kf(f, [[h5.from, 33], [mid(h5, 0.3), 34], [mid(h5, 0.62), 37], [mid(h5, 0.63), 35]]);
    const k = prog(f, stop, stop + 14), z = smooth(f, h4.from + 12, stop + 16, 1.3, 3.1), cam = fit({ x: smooth(f, h4.from, stop, 1050, 1390), y: smooth(f, h4.from, stop, 400, 610), z }), r = toScreen(cam, ballAt(n)), hot = f >= stop;
    return <><Footage n={n} cam={cam} dim={0.42 * k}>{hot && <><Trail a={33} n={n} z={z} />{f >= mid(h5, 0.3) && <Bracket x={1372} y={595} w={74} h={138} s={f - mid(h5, 0.4)} width={3} />}</>}</Footage>
      <Screen>{f < stop && [0, 1, 2, 3, 4].map((i) => <rect key={i} x={0} y={(i * 263 + f * 97) % 1080} width={1920} height={5} fill="#fff" opacity={0.25} />)}{f < stop && <T x={960} y={960} size={90} weight={900} anchor="middle" halo>◀◀</T>}
        {hot && <circle cx={r[0]} cy={r[1]} r={62} fill="none" stroke={C.left} strokeWidth={8} opacity={k} />}
        <Tag x={r[0]} y={r[1]} dx={-330} dy={-180} s={f - mid(h5, 0.7)} text="LỆCH 1" sub="quả tạt đổi hướng" size={62} ring={66} /></Screen><Foot /></>;
  }
  if (f < h7.from - 5) {
    const z = smooth(f, h6.from, h6.next, 2.1, 2.7), n = f < mid(h6, 0.12) ? 459 : f < mid(h6, 0.2) ? 460 : 461, cam = fit({ x: 1000, y: 610, z }), b = toScreen(cam, [ballAt(461)[0] - 24, ballAt(461)[1] + 6]), k = prog(f, mid(h6, 0.45), mid(h6, 0.55));
    return <><Footage n={n} cam={cam} dim={0.5 * k} keep={[circle([1010, 575], 85)]} /><Screen>{k > 0 && <circle cx={b[0]} cy={b[1]} r={150 - 20 * k} fill="none" stroke={C.force} strokeWidth={8} opacity={k} />}<Tag x={b[0]} y={b[1]} dx={330} dy={-170} s={f - mid(h6, 0.62)} text="LỆCH 2?" sub="Joe Hart: trúng ống chân" size={62} color={C.force} ring={134} /></Screen><Foot /></>;
  }
  if (f < h8.from - 5) return <><Pair a={f - h7.from + 6} b={f - mid(h7, 0.2)} q={f - mid(h7, 0.66)} note={f - mid(h7, 0.8)} /><Foot /></>;
  if (f < h9.from - 4) return <><Footage n={kf(f, [[h8.from - 5, 456], [mid(h8, 0.5), 462], [h9.from, 466]])} cam={fit({ x: 1010, y: 600, z: smooth(f, h8.from, h9.from, 1.35, 1.6) })} /><Screen><Plate x={960} y={920} s={f - mid(h8, 0.55)} text="Vật lý đứng về phe những cái lệch" size={58} /></Screen><Foot /></>;
  const n = 462, k = prog(f, h9.from, mid(h9, 0.6)), o = at(n), y = 120 + 700 * prog(f, mid(h9, 0.5), h9.next - 2);
  return <><Photo k={k} label=""><Footage n={n} cam={fit({ x: 1000, y: 620, z: 1.5 })} dim={0.3 * k} keep={[o.body]}><Glow pts={o.body} s={40} z={1.5} light={false} /></Footage></Photo>
    <Screen>{k > 0.9 && <><rect x={330} y={y - 50} width={1260} height={50} fill={C.right} opacity={0.12} /><line x1={330} x2={1590} y1={y} y2={y} stroke={C.right} strokeWidth={5} /></>}<path d="M250 170V110H320M1600 110H1670V170M1670 830V890H1600M320 890H250V830" fill="none" stroke={C.right} strokeWidth={8} opacity={k} /><T x={960} y={1000} size={76} weight={900} anchor="middle" opacity={prog(f, mid(h9, 0.14), mid(h9, 0.3))}>GIẢI PHẪU BÀN THẮNG</T></Screen></>;
};
export const HookAudio: React.FC = () => <><Voice cues={HOOK.cues} /><Sfx at={h1.from + 26} name="hit" volume={0.5} /><Sfx at={h1.from + 29} name="whoosh" volume={0.4} /><Sfx at={h1.from + 29 + HIT} name="kick" volume={0.45} /><Sfx at={h2.from} name="whoosh" volume={0.4} /><Sfx at={h3.from + 78} name="kick" volume={0.9} /><Sfx at={h3.from + 92} name="net" volume={0.7} /><Sfx at={h3.from + 94} name="roar" volume={0.6} /><Sfx at={h4.from} name="whoosh" volume={0.6} /><Sfx at={h4.from + 24} name="whoosh" volume={0.5} /><Sfx at={h4.from + 46} name="hit" volume={0.8} /><Sfx at={mid(h5, 0.7)} name="stamp" volume={0.6} /><Sfx at={h6.from - 5} name="whoosh" volume={0.4} /><Sfx at={mid(h6, 0.62)} name="stamp" volume={0.6} /><Sfx at={h7.from - 5} name="tick" volume={0.5} /><Sfx at={mid(h7, 0.2)} name="tick" volume={0.5} /><Sfx at={mid(h7, 0.66)} name="hit" volume={0.5} /><Sfx at={mid(h9, 0.05)} name="whoosh" volume={0.4} /></>;

const [i1, ik, i2, i3, i4] = INTRO.cues;
export const Intro: React.FC = () => {
  const f = useCurrentFrame();
  if (f >= ik.from - 6 && f < i2.from - 6) return <><Footage n={kf(f, [[ik.from - 6, 446], [i2.from, 449]])} cam={fit({ x: 1010, y: 745, z: smooth(f, ik.from, i2.from, 2.3, 2.7) })} dim={0.3} /><Screen><Plate x={1370} y={330} s={f - mid(ik, 0.17)} text="GÃ SHREK" sub="biệt danh đồng đội đặt cho Rooney" size={92} color="#8BE36B" /><Plate x={1370} y={600} s={f - mid(ik, 0.8)} text="Cuối phim: người hùng" size={54} /></Screen><Foot /></>;
  if (f < ik.from - 6) return <><Footage n={kf(f, [[0, 0], [ik.from, 30]])} cam={fit({ x: 1000, y: 520, z: smooth(f, 0, ik.from, 1.02, 1.18) })} dim={0.25} /><Screen><Plate x={960} y={330} s={f - mid(i1, 0.03)} text="Old Trafford" sub="12/02/2011" size={76} /><Plate x={960} y={600} s={f - mid(i1, 0.58)} text="Man United 1 - 1 Man City" size={72} color={C.chalk} /><Plate x={960} y={780} s={f - mid(i1, 0.88)} text="Phút 78" size={56} color={C.force} /></Screen><Foot /></>;
  if (f < i3.from - 6) return <><Footage n={kf(f, [[i2.from - 6, 448], [i3.from, 453]])} cam={fit({ x: 1090, y: 700, z: smooth(f, i2.from, i3.from, 1.8, 2) })} dim={0.35} /><Screen><Quote x={1010} y={350} w={800} s={f - mid(i2, 0.58)} lines={['“Tôi chơi rất tệ', 'trong trận đó.”']} who="Rooney, theo Evening Standard, 2022 (dịch)" size={62} /></Screen><Foot /></>;
  const c = mid(i3, 0.36);
  if (f < c) return <><Footage n={kf(f, [[i3.from - 6, 398], [c, 419]])} cam={fit({ x: 1050, y: 600, z: 1.25 })} /><Screen><Plate x={1600} y={260} s={f - mid(i3, 0.1)} text="Nani" size={64} color={C.chalk} /></Screen><Foot /></>;
  const n = kf(f, [[c, 443], [i4.from, 449], [mid(i4, 0.5), 452], [INTRO.dur, 454]]), u = prog(f, i4.from - 8, mid(i4, 0.35)), z = 1.45 - 0.38 * u, cam = fit({ x: 760 + 420 * u, y: 580 - 90 * u, z });
  const rx = kf(n, [[443, 640], [446, 830], [448, 868], [450, 842], [452, 838], [454, 850]]), ry = kf(n, [[443, 760], [446, 765], [448, 770], [450, 800], [452, 800], [454, 780]]), p = toScreen(cam, [rx, ry]), b = toScreen(cam, ballAt(n)), out = 1 - prog(f, i4.from - 8, i4.from);
  return <><Footage n={n} cam={cam} dim={0.15} /><Screen><Tag x={p[0]} y={p[1]} dx={300} dy={-190} s={f - mid(i3, 0.72)} text="Chờ đánh đầu" size={54} color={C.right} ring={110} out={out} />{n >= 450 && <><circle cx={b[0]} cy={b[1]} r={52} fill="none" stroke={C.left} strokeWidth={8} opacity={prog(f, mid(i4, 0.3), mid(i4, 0.4))} /><Tag x={b[0]} y={b[1]} dx={-420} dy={170} s={f - mid(i4, 0.55)} text="Không phải quả bóng anh chờ" size={48} ring={56} /></>}</Screen><Foot /></>;
};
export const IntroAudio: React.FC = () => <><Voice cues={INTRO.cues} /><Sfx at={mid(i1, 0.03)} name="tick" volume={0.4} /><Sfx at={mid(ik, 0.17)} name="hit" volume={0.55} /><Sfx at={mid(ik, 0.8)} name="tick" volume={0.4} /><Sfx at={mid(i1, 0.58)} name="tick" volume={0.4} /><Sfx at={mid(i1, 0.88)} name="stamp" volume={0.4} /><Sfx at={mid(i2, 0.58)} name="stamp" volume={0.5} /><Sfx at={i3.from - 6} name="whoosh" volume={0.35} /><Sfx at={mid(i3, 0.36)} name="whoosh" volume={0.35} /><Sfx at={mid(i4, 0.55)} name="hit" volume={0.45} /></>;
