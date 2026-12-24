import React from 'react';
import { AbsoluteFill } from 'remotion';
import { LenBanMo } from '../../../src/LenBanMo';
import { Plate } from '../../cu-sut-phat-roberto-carlos-1997/remotion/ui';
import { C, Foot, Footage, Screen, Sfx } from './kit';
import { FULL, HOT, Neon, Shot, Shout, pushIn } from './tech';
import { BALL, Big, GK, Hero, Lock, NEO, Nota, Play, Rest, Ring, Score, Sim, Slow, T, Track, WARN, Wide, frac, lin, live, mix, prog, range, safe, wide, type Fx, type Scene } from './parts';
import { ballN, gkFace, rearGlove } from './geo';
import { part } from './timeline';
import VO from './sample-timing.json';

const HK = part('Hook'), IN = part('Intro'), K = HK.cues;
export const Flash: React.FC<{ s: number; o?: number; k?: number }> = ({ s, o = 0.7, k = 3 }) => s < 0 || s > 20 ? null : <AbsoluteFill style={{ background: '#fff', opacity: o * Math.exp(-s / k) }} />;
/** Trọn bàn thắng. s = 0 ở khung 76 góc rộng, tốc độ thật; chân chạm bóng s = 38 (khung 114), bóng vào lưới s = 68; rồi góc sau lưng quay chậm từ lúc sút tới khi bóng nằm trong lưới; rồi ăn mừng. */
export const KICKS = 38, GOALS = 68;
const REAR = 96, NET2 = REAR + 88, JOY = 200;
export const Goal: React.FC<{ s: number }> = ({ s }) => {
  if (s >= JOY) return <Footage n={Math.min(248, 177 + s - JOY)} cam={safe(wide)} />;
  if (s >= REAR) { const n = Math.min(575, 470 + Math.floor((s - REAR) * 1.03)); return <Footage n={n} cam={safe({ x: 958, y: 540, z: FULL + 0.06 * (s >= NET2 ? Math.exp(-(s - NET2) / 6) : 0) })} />; }
  const n = Math.max(0, Math.min(171, 76 + s)), k = prog(n, 40, 100), a = prog(n, 116, 140);
  return <Footage n={n} cam={safe({ x: mix(958, mix(760, 1200, a), k), y: mix(540, 560, k), z: FULL + 0.2 * k + (s >= KICKS ? 0.06 * Math.exp(-(s - KICKS) / 6) : 0) })} />;
};
const Beats: React.FC<{ at: number; roar?: number }> = ({ at: a, roar = 0.55 }) => <><Sfx at={a + KICKS} name="kick" volume={0.9} /><Sfx at={a + GOALS} name="net" volume={0.65} /><Sfx at={a + GOALS + 2} name="roar" volume={roar} /><Sfx at={a + REAR} name="kick" volume={0.55} /><Sfx at={a + NET2} name="net" volume={0.5} /><Sfx at={a + JOY - 2} name="roar" volume={roar * 0.8} /></>;

/* ---------- Mẫu 3 (người dùng chọn 24/12/2026): sóng nhạc tắt lịm rồi bùng nổ ---------- */
const FRZ = 24, HN = 456, NB = 58, MIDY = 600, rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const V1 = K[0].from, V2 = V1 + Math.ceil(VO.ten * 30) + 17, V3 = V2 + Math.ceil(VO.truong * 30) + 15, HUSH = V2 - 7;
/** Sóng nhạc sau lưng Modrić. quiet 0..1: tắt lịm; w: số khung kể từ lúc bùng nổ (âm là chưa). */
export const Wave: React.FC<{ f: number; on?: number; quiet?: number; w?: number }> = ({ f, on = 1, quiet = 0, w = -1 }) => {
  const amp = (i: number) => { const x = i / NB, beat = 0.45 + 0.55 * Math.abs(Math.sin(f * 0.21 + i * 0.05)), base = 60 + 250 * Math.abs(Math.sin(i * 0.9 + f * 0.23) * Math.sin(i * 0.37 - f * 0.14)) * beat, blast = w >= 0 ? Math.max(0, 1 - Math.abs(Math.abs(x - 0.42) - w * 0.035) * 3.2) * 420 * Math.exp(-w / 40) + 150 * (1 - Math.exp(-w / 8)) * (0.4 + 0.6 * Math.abs(Math.sin(i * 1.3 + f * 0.3))) : 0; return (w >= 0 ? base * 0.8 + blast : base * (1 - quiet)) * on + 3; };
  return <><defs><linearGradient id="eq" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={HOT} /><stop offset="0.3" stopColor={BALL} /><stop offset="0.5" stopColor="#FFF8DC" /><stop offset="0.7" stopColor={BALL} /><stop offset="1" stopColor={HOT} /></linearGradient></defs>
    {range(0, NB - 1, NB).map((i) => { const a = amp(i), x = 270 + (i * 1660) / NB; return <g key={i}><rect x={x - 5} y={MIDY - a - 5} width={28} height={2 * a + 10} rx={12} fill={BALL} opacity={0.16 * (1 - quiet)} /><rect x={x} y={MIDY - a} width={18} height={2 * a} rx={9} fill={quiet > 0.6 ? '#DCE6E7' : 'url(#eq)'} opacity={0.92} /></g>; })}</>;
};
/** Nền tối dần về bên phải để chữ dễ đọc. */
export const Side: React.FC<{ x?: number; o?: number }> = ({ x = 1140, o = 0.9 }) => <><defs><linearGradient id="sd" x1="0" x2="1"><stop offset="0" stopColor="#020B10" stopOpacity="0" /><stop offset="0.4" stopColor="#020B10" stopOpacity="0.9" /></linearGradient></defs><rect x={x} width={1920 - x} height={1080} fill="url(#sd)" opacity={o} /></>;
const Open: React.FC<{ f: number }> = ({ f }) => {
  const s = f - FRZ, w = f - V3, quiet = prog(f, HUSH, HUSH + 5) * (w >= 0 ? 0 : 1), hit = (s >= 0 ? Math.exp(-s / 6) : 0) + (w >= 0 ? 1.5 * Math.exp(-w / 6) : 0), sh = w >= 0 ? 24 * Math.exp(-w / 7) : 0, on = prog(s, 0, 8);
  const cam = safe({ x: 1110 + sh * Math.sin(f * 2.1), y: 500 + sh * Math.cos(f * 2.7), z: 1.185 + 0.03 * prog(f, HUSH, V3) + 0.02 * hit });
  return <><Shot n={Math.min(HN, HN - FRZ + f)} cam={cam} dim={on * (1 + 0.28 * quiet)} ball back={s > 0 && <><Wave f={f} on={on} quiet={quiet} w={w} />
    {w >= 0 && [0, 5, 11].map((d) => { const k = prog(f, V3 + d, V3 + d + 24); return k > 0 && k < 1 && <circle key={d} cx={950} cy={600} r={260 + 900 * k} fill="none" stroke={d === 5 ? NEO : BALL} strokeWidth={26 * (1 - k)} opacity={0.9} />; })}
    {w >= 0 && range(0, 33, 34).map((i) => { const a = rnd(i) * 6.283, k = prog(f, V3, V3 + 20 + 24 * rnd(i + 9)), r = 280 + (420 + 500 * rnd(i + 3)) * k; return k < 1 && <Nota key={i} p={[950 + r * Math.cos(a), 600 + r * 0.7 * Math.sin(a)]} r={8 + 12 * rnd(i + 5)} color={i % 3 ? BALL : '#fff'} o={1 - k} hook={i % 2 === 0} />; })}</>}><Neon n={HN} s={s} f={f} z={cam.z} scan={(s - 14) / 30} /></Shot>
    {quiet > 0 && <AbsoluteFill style={{ background: 'radial-gradient(circle at 42% 52%, transparent 34%, rgba(0,0,0,.8) 100%)', opacity: quiet }} />}
    <Screen><Side o={0.9 * prog(s, 2, 14)} /><Shout x={1570} y={330} s={f - V1} size={122} color={NEO}>MODRIĆ!</Shout><Shout x={1570} y={466} s={f - V2} size={74} color={BALL}>NHẠC TRƯỞNG</Shout><Shout x={1570} y={610} s={f - V3} size={92}>RA TAY RỒI!</Shout></Screen><Flash s={s} o={0.5} /><Flash s={w} o={0.9} k={4} /><Foot /></>;
};
const GN = 551, GV = rearGlove(GN);
const h: Scene[] = [
  ({ f }) => <Open f={f} />,
  ({ f }) => <><Goal s={f - K[2].from} /><Foot /></>,
  ({ f }) => { const s = f - K[2].from; return <><Goal s={s} /><Flash s={s - KICKS} o={0.35} /><Flash s={s - REAR} o={0.25} /><Foot /></>; },
  ({ s, at: k }) => { const go = k(0.66) > 0; return go ? <><Slow n={GN} cam={wide} /><Flash s={k(0.66)} o={0.4} /></> : <><Slow n={Math.max(478, Math.round(575 - s * 3.4))} cam={wide} /><Screen>{range(0, 5, 6).map((i) => <rect key={i} y={(i * 211 + s * 97) % 1080} width={1920} height={6} fill="#fff" opacity={0.28} />)}<T x={960} y={960} size={90} weight={900} anchor="middle" halo>◀◀</T></Screen></>; },
  ({ f, at: k }) => { const run = k(0.78) > 0; return run ? <Slow n={Math.round(mix(551, 563, prog(k(0.78), 0, 34, lin)))} cam={safe({ x: 840, y: 590, z: 1.75 })} over={(q) => { const n = Math.round(mix(551, 563, prog(k(0.78), 0, 34, lin))), g = q(rearGlove(n)); return <circle cx={g[0]} cy={g[1]} r={92} fill="none" stroke={GK} strokeWidth={8} strokeDasharray="60 18" strokeDashoffset={-f * 2} />; }} /> : <Hero n={GN} cam={pushIn(safe(wide), [700, 590], 1.75, k(0.02), 40)} s={k(0.05)} f={f} scan={k(0.2) / 34} over={(q) => <>{k(0.4) < 0 && <Lock p={q(GV)} r={130} s={k(0.12)} f={f} text="BÀN TAY NÀY" dx={-300} dy={-330} color={GK} />}<Big x={960} y={960} s={k(0.44)} size={92} color={GK}>TỚI TẬN QUẢ BÓNG</Big></>} />; },
  ({ f, u, at: k }) => <Hero n={GN} cam={safe({ x: 700, y: 590, z: 1.62 + 0.1 * u })} s={60} f={f} over={() => <><Side x={1080} o={0.85} /><Shout x={1600} y={230} s={k(0.05)} size={84} color={GK}>TAY ĐÃ TỚI</Shout><Shout x={1600} y={700} s={k(0.5)} size={92}>VÌ SAO</Shout><Shout x={1600} y={820} s={k(0.72)} size={92} color={BALL}>VẪN VÀO?</Shout></>} />,
  ({ f, u, at: k }) => { const n = Math.round(mix(52, 80, prog(u, 0.05, 0.95, lin))), g = k(0.6); return <Wide n={n} cam={live(n, mix(1.5, 2.6, prog(u, 0.1, 0.8)), [0.2, 24.6, 0.9])} dim={0.45 * prog(g, 0, 12)} over={(q) => <><Ring p={q(ballN(n))} s={k(0.55)} r={46} color={BALL} f={f} />{g > 0 && <Rest p={[960, 250]} k={2 * prog(g, 0, 10)} />}<Shout x={960} y={930} s={k(0.82)} size={120} color={BALL}>IM LẶNG</Shout></>} />; },
  ({ f, s, at: k, c }) => { const o = s - k(0), t = (q: number) => o + (c.to - c.from) * q; return <LenBanMo s={s} scan={[t(0.42), c.next - c.from + o - 4]} name={[t(0.14), t(0.3)]} color={NEO}><Hero n={HN} cam={{ x: 1000, y: 500, z: FULL }} s={60} f={f} back={<Wave f={f} w={60 + s} />} /></LenBanMo>; },
];
export const Hook: React.FC = () => <Play cues={K} list={h} dur={HK.dur} />;
const hf: Fx[] = [[3, -1, 'whoosh', 0.7], [3, 0.66, 'hit', 0.5], [4, 0.12, 'lock', 0.5], [4, 0.44, 'stamp', 0.45], [4, 0.78, 'whoosh', 0.4], [5, 0.05, 'stamp', 0.45], [5, 0.72, 'hit', 0.6], [6, 0.55, 'tick', 0.45], [6, 0.82, 'boom', 0.45], [7, 0.02, 'whoosh', 0.5], [7, 0.42, 'scan', 0.5]];
export const HookAudio: React.FC = () => <><Sfx at={FRZ} name="hit" volume={0.55} /><Sfx at={HUSH} name="stamp" volume={0.4} dur={8} /><Sfx at={V3} name="boom" volume={0.9} /><Sfx at={V3 + 2} name="whoosh" volume={0.7} /><Sfx at={V3 + 5} name="roar" volume={0.55} /><Track cues={K} fx={hf} /><Sfx at={K[7].from - 5 + 34} name="lock" volume={0.55} /><Beats at={K[2].from} /></>;

/** Nhạc trưởng vẽ nét: bục, tay cầm đũa vung theo nhịp. b: góc đũa. */
const Maestro: React.FC<{ b: number; o?: number }> = ({ b, o = 1 }) => { const x = 960, y = 760, hx = x + 150 + 40 * Math.sin(b), hy = y - 330 - 70 * Math.cos(b), tx = hx + 150 * Math.cos(-0.6 + 0.7 * Math.sin(b)), ty = hy + 150 * Math.sin(-0.9 + 0.7 * Math.sin(b)); return <g opacity={o} strokeLinecap="round" strokeLinejoin="round" fill="none"><rect x={x - 170} y={y} width={340} height={60} rx={8} fill="#0D3140" stroke={C.chalkDim} strokeWidth={5} /><g stroke={NEO} strokeWidth={26}><circle cx={x} cy={y - 460} r={44} fill={NEO} /><path d={`M${x} ${y - 390}V${y - 180}L${x - 60} ${y - 8}M${x} ${y - 180}L${x + 60} ${y - 8}M${x} ${y - 350}L${x - 120} ${y - 300}L${x - 170} ${y - 390 - 40 * Math.cos(b)}M${x} ${y - 350}L${x + 110} ${y - 290}L${hx} ${hy}`} /></g><path d={`M${hx} ${hy}L${tx} ${ty}`} stroke={BALL} strokeWidth={10} /><circle cx={tx} cy={ty} r={14} fill={BALL} /></g>; };
const Player: React.FC<{ x: number; y: number; on: number }> = ({ x, y, on }) => <g opacity={0.35 + 0.65 * on}><circle cx={x} cy={y} r={30} fill={on > 0.5 ? BALL : '#5A737C'} /><path d={`M${x - 42} ${y + 110}Q${x} ${y + 10} ${x + 42} ${y + 110}Z`} fill={on > 0.5 ? BALL : '#5A737C'} />{on > 0.5 && <Nota p={[x + 10, y - 60]} r={13} hook />}</g>;
const i: Scene[] = [
  ({ u, at: k }) => <Slow n={Math.round(mix(0, 26, u))} cam={{ x: 958, y: 540, z: FULL + 0.06 * u }} dim={0.45} over={() => <><Plate x={960} y={330} s={k(0.02)} text="World Cup 2018" sub="Nizhny Novgorod, 21/06/2018" size={76} color={NEO} /><Plate x={960} y={640} s={k(0.55)} text="ARGENTINA gặp CROATIA" size={84} color={BALL} /></>} />,
  ({ u, f, at: k }) => <Slow n={Math.round(mix(424, 431, u))} cam={pushIn(safe(wide), [1330, 480], 1.55, k(0.15), 30)} over={(q) => <><Lock p={q(gkFace(Math.round(mix(424, 431, u))))} r={115} s={k(0.2)} f={f} text="CABALLERO" sub="thủ môn Argentina" dx={230} dy={120} color={GK} />{k(0.8) > 0 && <Plate x={480} y={930} s={k(0.8)} text="Phút 53: 0 - 1" size={72} color={WARN} />}</>} />,
  ({ f, u, at: k }) => <Slow n={444} cam={safe({ x: mix(900, 860, u), y: 560, z: 1.6 + 0.14 * u })} dim={0.3} over={(q) => <>{([[768, 610], [1150, 590]] as [number, number][]).map((g, j) => { const p = q(g); return k(0.6) > 0 && <circle key={j} cx={p[0]} cy={p[1]} r={(130 + 90 * (1 - prog(k(0.6), 0, 10)))} fill="none" stroke={GK} strokeWidth={9} strokeDasharray="70 20" strokeDashoffset={-f * 2} />; })}<Big x={1560} y={930} s={k(0.35)} size={104} color={WARN}>MÓN NỢ</Big></>} />,
  ({ f, u, at: k }) => <Hero n={444} cam={safe({ x: 1120, y: 560, z: 1.25 + 0.06 * u })} s={k(0.05)} f={f} scan={k(0.2) / 32} over={() => <><Side x={1080} o={0.85} /><Plate x={1540} y={420} s={k(0.12)} text="Số 10, 32 tuổi" size={62} color={C.chalk} /><Shout x={1540} y={640} s={k(0.75)} size={104} color={NEO}>LUKA</Shout><Shout x={1540} y={760} s={k(0.85)} size={104} color={NEO}>MODRIĆ</Shout></>} />,
  ({ f, u, at: k }) => <Hero n={HN} cam={safe({ x: 1110, y: 500, z: FULL + 0.05 * u })} s={60} f={f} back={k(0.45) > 0 && <Wave f={f} on={prog(k(0.45), 0, 10)} />} over={() => <><Side o={0.9} /><Shout x={1560} y={470} s={k(0.45)} size={112} color={BALL}>MAESTRO</Shout><Shout x={1560} y={620} s={k(0.78)} size={76}>NHẠC TRƯỞNG</Shout></>} />,
  ({ f, at: k }) => { const mute = prog(k(0.84), 0, 8), go = prog(k(0.52), 0, 14); return <Sim note="Minh họa"><Maestro b={mute > 0.5 ? 0.2 : f * 0.16} />{range(0, 7, 8).map((j) => <Player key={j} x={150 + (j < 4 ? j * 150 : 0) + (j >= 4 ? 1170 + (j - 4) * 150 : 0)} y={j % 2 ? 560 : 660} on={frac(go * 8 - j, 0, 1) * (1 - mute)} />)}<Big x={960} y={170} s={k(0.55) > 0 && k(0.84) < 0 ? k(0.55) : 0} size={92}>VÀO NHỊP</Big><Big x={960} y={170} s={k(0.84)} size={110} color={C.chalk}>IM LẶNG</Big></Sim>; },
  ({ u, f, at: k }) => { const n = Math.round(mix(0, 44, u)); return <Wide n={n} cam={live(n, mix(1.3, 2, u), [ballN(n)[0], 24, 0.9], 160, 0)} over={(q) => <><Ring p={q(ballN(n))} s={k(0.4)} r={40} color={BALL} f={f} /><Plate x={1430} y={790} s={k(0.02)} text="Phút 80: vẫn 0 - 1" size={60} color={BALL} /><Plate x={1430} y={935} s={k(0.72)} text="Bóng từ BROZOVIĆ" size={48} color={C.chalk} /></>} />; },
  ({ f, at: k }) => <Sim note="Ba giây trước cú sút"><Score f={f} y={470} on={[k(0.3), 0, k(0.42), k(0.5)]} sub={false} />{k(0.58) > 0 && <g><circle cx={755} cy={470} r={130 + 8 * Math.sin(f / 5)} fill={BALL} opacity={0.14} /><T x={755} y={530} size={170} weight={900} color={BALL} anchor="middle">?</T></g>}<Big x={960} y={220} s={k(0.05)} size={84}>CÂU ĐỐ</Big><Big x={960} y={880} s={k(0.72)} size={92} color={C.chalk}>DẤU LẶNG Ở ĐÂU?</Big></Sim>,
];
export const Intro: React.FC = () => <Play cues={IN.cues} list={i} dur={IN.dur} />;
export const IntroAudio: React.FC = () => <Track cues={IN.cues} fx={[[0, 0.02, 'whoosh', 0.35], [0, 0.55, 'stamp', 0.45], [1, 0.2, 'lock', 0.45], [1, 0.8, 'hit', 0.45], [2, 0.35, 'stamp', 0.4], [2, 0.6, 'tick', 0.4], [3, 0.12, 'tick', 0.4], [3, 0.2, 'scan', 0.35], [3, 0.75, 'stamp', 0.5], [4, 0.45, 'hit', 0.5], [4, 0.78, 'stamp', 0.4], [5, 0.55, 'tick', 0.4], [5, 0.84, 'stamp', 0.45], [6, 0.02, 'stamp', 0.4], [6, 0.72, 'tick', 0.4], [7, 0.3, 'tick', 0.4], [7, 0.42, 'tick', 0.4], [7, 0.5, 'tick', 0.4], [7, 0.58, 'hit', 0.45]]} />;
