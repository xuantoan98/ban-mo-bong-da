import React from 'react';
import { Plate } from '../../cu-sut-phat-roberto-carlos-1997/remotion/ui';
import { C, Figure, Foot, Footage, Glow, Screen, Studio, at, camT, circle, fit, kf } from './kit';
import { BALL, Ball, Big, Play, Sim, Slow, T, Track, VP, Wide, live, mix, prog, type Fx, type Scene } from './parts';
import { Beats, Goal, Ship } from './Hook';
import { END, LIFE } from './timeline';

const FLY = at(700).body, O = at(676).body;
const NUM: [string, string, number, string][] = [['2,5 giây', 'để chạy', 0.02, BALL], ['0,1 giây', 'để sai', 0.27, BALL], ['3 độ', 'để trúng', 0.52, BALL], ['0,6 giây', 'để trả giá', 0.76, VP]];
const e: Scene[] = [
  ({ u, at: k }) => <Slow n={700} cam={{ x: 960, y: 540, z: 1.02 + 0.06 * u }} dim={0.6} keep={[FLY]} g={<Glow pts={FLY} s={60} color={VP} light={false} />} over={() => <Big x={1330} y={760} s={k(0.45)} size={112}>ĐỂ LÀM GÌ?</Big>} />,
  ({ u, at: k }) => <Slow n={mix(676, 700, prog(k(0.3), 0, 60, (x) => x))} cam={{ x: 900, y: 540, z: 1.06 + 0.05 * u }} dim={0.15} over={() => <><Big x={1330} y={690} s={k(0.05)} size={84} color={C.chalk}>Không để làm gì cả</Big><Plate x={1330} y={850} s={k(0.42)} text="PHẦN CÒN LẠI" size={92} color={VP} /></>} />,
  ({ u, at: k }) => { const n = mix(200, 256, u); return <Wide n={n} cam={live(n, 1.9, [-1, mix(20, 9, u)])} dim={0.4} over={() => <>{NUM.map(([a, b, q, c], i) => k(q) > 0 ? <g key={a} opacity={prog(k(q), 0, 7)}><rect x={70 + i * 455} y={780} width={425} height={190} rx={16} fill={C.night} opacity={0.88} /><rect x={70 + i * 455} y={780} width={425} height={10} fill={c} /><T x={282 + i * 455} y={878} size={72} weight={900} anchor="middle" color={c}>{a}</T><T x={282 + i * 455} y={940} size={40} weight={700} anchor="middle">{b}</T></g> : null)}</>} />; },
  ({ u }) => { const n = kf(u, [[0, 656], [0.22, 668], [0.5, 676], [0.66, 677], [1, 706]]); return <Slow n={Math.round(n)} cam={{ x: 760, y: 540, z: 1.1 }} />; },
  ({ u, at: k }) => <><Footage n={300} cam={fit({ x: 960, y: 560, z: 1.03 + 0.06 * u })} dim={0.86} /><Screen>{([['ĐO TỪ HÌNH', ['Khoảng cách, tốc độ', 'Lệch vài chục phân, vài km/h'], BALL, 0.12], ['TỪ MÔ HÌNH', ['Góc của trán, cửa sổ ba độ', 'Đường bay, lực lên trán'], VP, 0.6], ['CÓ NGUỒN', ['ESPN, theScore, AP, FIFA', 'Phản xạ, Bolt, bóng chày'], C.right, 0.85]] as [string, string[], string, number][]).map(([t, ls, c, q], i) => k(q) > 0 ? <g key={t} opacity={prog(k(q), 0, 8)}><rect x={60 + i * 610} y={390} width={580} height={270} rx={16} fill={C.night} opacity={0.9} stroke={c} strokeWidth={5} /><T x={350 + i * 610} y={462} size={42} weight={900} color={c} anchor="middle">{t}</T>{ls.map((l, j) => <T key={l} x={350 + i * 610} y={540 + j * 58} size={32} weight={600} anchor="middle">{l}</T>)}</g> : null)}</Screen><Foot /></>,
  ({ u, at: k, f }) => <Slow n={mix(662, 667, u)} cam={{ x: 640, y: 560, z: 1.2 }} over={(q) => k(0.72) > 0 ? <ellipse cx={q([385, 905])[0]} cy={q([385, 905])[1]} rx={130 + 5 * Math.sin(f / 5)} ry={60} fill="none" stroke={BALL} strokeWidth={9} opacity={prog(k(0.72), 0, 8)} /> : null} />,
  ({ s }) => s < 128 ? <><Goal s={s + 20} wide={999} /><Foot /></> : <><Footage n={Math.min(716, kf(s, [[128, 660], [190, 675], [225, 678], [285, 712]]))} blend={false} cam={{ x: 900, y: 540, z: 1.06 }} /><Foot /></>,
  ({ u }) => <><Footage n={mix(376, 455, u)} cam={{ x: 960, y: 540, z: 1.02 }} /><Foot /></>,
  ({ u, at: k }) => <><Footage n={mix(456, 484, u)} cam={{ x: 960, y: 540, z: 1.03 }} dim={0.35} /><Screen><Plate x={960} y={380} s={k(0.12)} text="Hiệp một: 1 - 1" size={64} color={C.chalk} /><Plate x={960} y={620} s={k(0.62)} text="Tây Ban Nha 1 - 5 Hà Lan" size={92} color={VP} /></Screen><Foot /></>,
  ({ at: k, f }) => <Sim note="Trào lưu bắt chước dáng bay: Sports Mole, 2014"><rect x={0} y={760} width={1920} height={320} fill="#1E5A34" opacity={0.7} />{[0, 1, 2, 3, 4].map((i) => { const s = k(0.12 + i * 0.09), old = i === 4; return s <= 0 ? null : <Plank key={i} x={230 + i * 365} y={820 - 26 * Math.sin(prog(s, 0, 12) * Math.PI)} color={old ? BALL : C.chalk} f={f + i * 9} name={old ? '93 tuổi' : ''} />; })}<Plate x={960} y={330} s={k(0.3)} text="Ai cũng nằm sấp xuống" size={64} color={C.chalk} /></Sim>,
  ({ u, at: k }) => { const n = mix(206, 239, u); return <Wide n={n} cam={live(n, 2.4, [-0.5, mix(19, 14.5, u)])} over={() => <Plate x={960} y={920} s={k(0.8)} text="cái hẹn với quả bóng" size={64} />} />; },
  ({ u, at: k, f }) => { const n = mix(252, 280, u); return <Wide n={n} cam={live(n, 2.9, [-0.2, 11, 0.6])} dim={0.2 * prog(k(0.05), 0, 10)} over={() => <><Ship x={330} y={650} s={k(0.04)} f={f} z={0.8} /><Plate x={1450} y={880} s={k(0.8)} text="CẬP BẾN" size={92} color={VP} /></>} />; },
];
const Plank: React.FC<{ x: number; y: number; color: string; f: number; name: string }> = ({ x, y, color, f, name }) => <g transform={`translate(${x} ${y})`} stroke={color} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" fill="none"><circle cx={-118} cy={-58 + 2 * Math.sin(f / 7)} r={24} fill={color} /><path d={`M-88-34Q-20 6 50 0L120-50M50 0L128-24M-72-26L-150 6M-72-26L-128 24`} /><g stroke="none"><T x={0} y={90} size={44} weight={900} color={color} anchor="middle">{name}</T></g></g>;
export const End: React.FC = () => <Play cues={END.cues} list={e} dur={END.dur} />;
const fe: Fx[] = [[0, 0.45, 'hit', 0.45], [1, 0.05, 'stamp', 0.5], [1, 0.42, 'hit', 0.6], ...NUM.map((x, i): Fx => [2, x[2], i === 3 ? 'stamp' : 'tick', 0.45]), [3, 0.55, 'kick', 0.4], [5, 0.72, 'tick', 0.45], [8, 0.62, 'hit', 0.5], [9, 0.12, 'tick', 0.35], [9, 0.3, 'stamp', 0.35], [10, 0.8, 'tick', 0.4], [11, 0.8, 'hit', 0.6]];
export const EndAudio: React.FC = () => <><Track cues={END.cues} fx={fe} /><Beats at={END.cues[6].from - 25} roar={0.45} /></>;

/** Người đu bay: buông xà ở t = 0,35, gặp đôi tay bên kia ở t = 0,75. late: lỡ nhịp. */
const Fly: React.FC<{ t: number; late?: boolean }> = ({ t, late }) => {
  const swing = (px: number, ang: number): [number, number] => [px + 470 * Math.sin(ang), 130 + 470 * Math.cos(ang)];
  const A = swing(620, -0.62 + 1.24 * Math.min(1, t / 0.35)), rel = swing(620, 0.62), c0 = swing(1330, -0.62), meet: [number, number] = [c0[0] - 10, c0[1] + 96], g = Math.max(0, Math.min(1, (t - 0.35) / 0.4)), after = t > 0.75;
  const ca = late ? 0.45 : 0.62 - 1.24 * Math.min(1, t / 0.75), K = after && !late ? -0.62 + 1.1 * ((t - 0.75) / 0.25) : ca, CB = swing(1330, K), hands: [number, number] = [CB[0] - 10, CB[1] + 96];
  const p: [number, number] = t < 0.35 ? A : after && !late ? hands : [mix(rel[0], meet[0], g) + (after ? (t - 0.75) * 500 : 0), mix(rel[1], meet[1], g) - 330 * g * (1 - g) + (after ? (t - 0.75) * 1500 : 0)];
  const lean = t < 0.35 ? -30 * Math.cos((t / 0.35) * Math.PI) : after && !late ? 20 : mix(30, 75, g), bar = t < 0.35 ? A : swing(620, 0.62 * Math.cos((t - 0.35) * 5));
  return <g strokeLinecap="round" strokeLinejoin="round" fill="none"><g stroke={C.chalkDim} strokeWidth={6}><path d={`M120 130H1800M620 130L${bar[0]} ${bar[1]}M1330 130L${CB[0]} ${CB[1]}`} /></g><path d={`M${bar[0] - 46} ${bar[1]}H${bar[0] + 46}M${CB[0] - 46} ${CB[1]}H${CB[0] + 46}`} stroke={C.chalk} strokeWidth={12} />
    <g transform={`translate(${CB[0]} ${CB[1]})`} stroke={C.right} strokeWidth={18}><path d="M-26 0Q-34 36 0 40Q34 36 26 0M0 40V-6M0 34L-12 94M0 34L12 94" /><circle cx={0} cy={62} r={17} fill={C.right} /></g>
    <g transform={`translate(${p[0]} ${p[1]}) rotate(${lean})`} stroke={VP} strokeWidth={18}><path d="M-12 0L-26 58L0 104M12 0L26 58L0 104M0 104V190L-14 256L-6 318M0 190L16 256L22 316" /><circle cx={0} cy={66} r={18} fill={VP} /></g></g>;
};
const l: Scene[] = [
  ({ s }) => <Sim note="Minh họa"><Fly t={0.35 * (0.5 - 0.5 * Math.cos(s / 13))} /></Sim>,
  ({ at: k }) => { const a = k(0.12); return <Sim note="Minh họa"><Fly t={Math.min(1, 0.95 * prog(a, 0, 105, (x) => x))} /><Plate x={480} y={900} s={k(0.45)} text="Buông trước" size={66} color={VP} /><Plate x={1690} y={820} s={k(0.9)} text="Gặp sau" size={66} color={C.right} /></Sim>; },
  ({ u, at: k }) => <Sim note="Minh họa"><Fly t={0.38 + 0.3 * u} /><Plate x={960} y={900} s={k(0.5)} text="Tính xong từ lúc còn bám" size={64} /></Sim>,
  ({ s, at: k }) => <Sim note="Minh họa"><Fly t={Math.min(1, 0.42 + s / 95)} late /><Plate x={480} y={860} s={k(0.7)} text="Lướt qua nhau" size={66} color={C.chalkDim} /></Sim>,
  ({ u }) => { const n = mix(196, 238, u); return <Wide n={n} cam={live(n, 2.1, [-0.6, mix(22, 14, u)])} />; },
  ({ u }) => <Slow n={mix(658, 682, u)} cam={{ x: 760, y: 540, z: 1.06 + 0.1 * u }} />,
  ({ at: k, u }) => <Slow n={676} cam={{ x: 760, y: 540, z: 1.1 + 0.05 * u }} dim={0.6} keep={[O, circle([607, 190], 52)]} over={() => <>{['Chờ bóng rơi', 'Khống chế', 'Lao đầu vào'].map((t, i) => <Plate key={t} x={1380} y={300 + i * 170} s={k(0.28 + i * 0.12)} text={t} size={64} color={i === 2 ? VP : C.chalk} />)}<T x={1380} y={870} size={42} weight={800} anchor="middle" halo opacity={prog(k(0.72), 0, 10)}>Bạn chọn gì? Kể ở phần bình luận nhé</T></>} />,
  ({ f, s, at: k }) => { const by = LIFE.dur, cam = { x: 850, y: 500, z: 1.08 + s / 3000 }; return <Studio opacity={1 - prog(f, by - 14, by - 1)}><g transform={camT(cam)} opacity={prog(s, 0, 14)}><Figure n={700} z={cam.z} l={0} r={0} /><path d={`M${FLY.map((p) => p.join(' ')).join('L')}Z`} fill={VP} fillOpacity={0.3} stroke={VP} strokeWidth={5} /></g><rect x={1000} y={552} width={10} height={330 * prog(s, 4, 22)} fill={C.left} /><g opacity={prog(s, 8, 22)}><T x={1050} y={610} size={40} weight={700} color={C.left}>Mỗi bàn thắng, một bí ẩn</T><T x={1046} y={710} size={64} weight={900}>GIẢI PHẪU BÀN THẮNG</T></g><T x={1050} y={794} size={42} weight={600} opacity={prog(k(0.2), 0, 12)}>Bạn muốn giải mã bàn thắng nào?</T><T x={1050} y={862} size={42} weight={800} color={C.right} opacity={prog(k(0.78), 0, 10)}>Hẹn gặp lại</T></Studio>; },
];
export const Life: React.FC = () => <Play cues={LIFE.cues} list={l} dur={LIFE.dur} />;
export const LifeAudio: React.FC = () => <Track cues={LIFE.cues} fx={[[0, -1, 'whoosh', 0.35], [1, 0.45, 'whoosh', 0.45], [1, 0.9, 'stamp', 0.4], [2, 0.5, 'tick', 0.4], [3, 0.7, 'whoosh', 0.4], [6, 0.28, 'tick', 0.4], [6, 0.4, 'tick', 0.4], [6, 0.52, 'stamp', 0.45], [7, -1, 'hit', 0.4]]} />;
export { Ball };
