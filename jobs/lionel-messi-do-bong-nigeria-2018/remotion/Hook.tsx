import React from 'react';
import { AbsoluteFill } from 'remotion';
import { LenBanMo } from '../../../src/LenBanMo';
import { Plate } from '../../cu-sut-phat-roberto-carlos-1997/remotion/ui';
import { C, Foot, Footage, Screen, Sfx } from './kit';
import { FULL, Neon, Shot, Shout, pushIn } from './tech';
import { GOLD, GooBack, GooFront, HOLDN, IceBack, IceEdge, IceFront, MagBack, MagFront, RealBall, Ring as BallRing } from './Fx';
import { BALL, BAN, Big, Halo, Hero, Lock, NEO, NGA, Play, Ring, Slow, T, Track, WARN, Wide, live, mix, prog, roll, safe, tb, type Fx, type Scene } from './parts';
import { TM, tOf, who } from './geo';
import { Air, wide } from './LayersAB';
import { part } from './timeline';
import VO from './sample-timing.json';

const HK = part('Hook'), IN = part('Intro'), K = HK.cues;
/** Hiệu ứng câu mở đầu: 0 keo dính, 1 nam châm, 2 đóng băng. Người dùng đã chốt 0 (24/12/2026). */
export const MAU: number = 0;
export const Flash: React.FC<{ s: number; o?: number; k?: number }> = ({ s, o = 0.7, k = 3 }) => s < 0 || s > 20 ? null : <AbsoluteFill style={{ background: '#fff', opacity: o * Math.exp(-s / k) }} />;
/** Trọn bàn thắng, tốc độ thật: góc rộng tới lúc sút (s = 126), góc cao tới lúc bóng trong lưới, rồi ăn mừng. make-music.py dùng cùng hai mốc. */
export const KICKS = 126, GOALS = 147;
export const Goal: React.FC<{ s: number }> = ({ s }) => {
  const n = s < KICKS ? Math.max(0, s) : s < 168 ? 400 + s - KICKS : Math.min(336, 232 + s - 168), z = FULL + (s >= KICKS && s < 168 ? 0.07 * Math.exp(-(s - KICKS) / 6) : 0.1 * prog(s, 50, 110) * (s < KICKS ? 1 : 0));
  return <Footage n={Math.round(n)} cam={safe({ x: 958, y: 540, z })} />;
};
export const Beats: React.FC<{ at: number }> = ({ at: a }) => <><Sfx at={a + 10} name="kick" volume={0.4} /><Sfx at={a + 72} name="kick" volume={0.3} /><Sfx at={a + 85} name="kick" volume={0.45} /><Sfx at={a + KICKS} name="kick" volume={0.95} /><Sfx at={a + GOALS} name="net" volume={0.65} /><Sfx at={a + GOALS + 2} name="roar" volume={0.55} /><Sfx at={a + 180} name="roar" volume={0.4} /></>;

const FRZ = 24, V1 = K[0].from, V2 = V1 + Math.ceil(VO.ten * 30) + 8, V3 = V2 + Math.round(VO.cau * 30 * 0.52);
const svg: React.CSSProperties = { position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, overflow: 'visible' };
const h: Scene[] = [
  ({ f }) => { const n = Math.min(HOLDN, 466 + Math.floor(f / 2)), s = f - FRZ, on = s > 0, hit = s >= 0 ? Math.exp(-s / 6) : 0, cam = safe({ x: 830, y: 600 + 5 * hit, z: 1.3 + 0.07 * prog(f, 0, 190) + 0.05 * hit }), e = { s, f };
    const back = [<GooBack {...e} />, <MagBack {...e} />, <><IceBack {...e} /><IceEdge {...e} /></>][MAU], front = [<GooFront {...e} />, <MagFront {...e} />, <IceFront {...e} />][MAU];
    return <><Shot n={n} cam={cam} dim={prog(s, 0, 8)} under={on && <svg viewBox="0 0 1920 1080" style={svg}>{back}</svg>}><Neon n={n} s={s} f={f} z={cam.z * 1.1} scan={(s - 30) / 34} />{on && <>{front}<RealBall /><BallRing {...e} color={MAU === 2 ? '#fff' : GOLD} /></>}</Shot>
      <Screen><defs><linearGradient id="sd" x1={1} x2={0}><stop offset="0" stopColor="#020B10" stopOpacity="0" /><stop offset="0.55" stopColor="#020B10" stopOpacity="0.86" /></linearGradient></defs><rect width={1000} height={1080} fill="url(#sd)" opacity={prog(s, 2, 14)} /><Shout x={440} y={440} s={f - V1} size={150} color={NEO}>MESSI!</Shout><Shout x={440} y={610} s={f - V2} size={104}>QUẢ BÓNG ẤY</Shout><Shout x={440} y={755} s={f - V3} size={118} color={GOLD}>DÍNH KEO À?</Shout></Screen><Flash s={s} o={0.55} /><Foot /></>; },
  ({ s }) => <><Slow n={0} cam={{ x: 958, y: 540, z: FULL + 0.12 * (1 - prog(s, 0, 50)) }} /><Flash s={s - 3} o={0.3} /></>,
  ({ f }) => <><Goal s={f - K[2].from} /><Flash s={f - K[2].from - KICKS} o={0.3} /><Foot /></>,
  ({ s, on }) => { const n = Math.max(476, 640 - s * 4.2), done = n <= 476; return <><Slow n={Math.round(n)} cam={wide} />{!done && <Screen>{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} y={(i * 211 + s * 97) % 1080} width={1920} height={6} fill="#fff" opacity={0.28} />)}<T x={960} y={960} size={90} weight={900} anchor="middle" halo>◀◀</T></Screen>}<Flash s={on('Dừng')} o={0.3} /></>; },
  ({ f, s, on }) => <Hero n={476} cam={pushIn(safe(wide), [1010, 640], 1.45, s, 30)} s={s} f={f} scan={(s - 10) / 40} over={(q) => <><Lock p={q(tb(476))} r={112} s={on('ba mươi')} f={f} text="BAY 35 m" sub="tới nơi: hơn 50 km/h" dx={170} dy={230} /></>} />,
  ({ s, f, on }) => { const n = roll(on('nửa giây'), 476, 500, 0.24), z = 1.25; return n <= 486 ? <Hero n={n} cam={safe({ x: 1000, y: 620, z })} s={60} f={f} dim={0.5} over={(q) => <><Halo p={q(tb(n))} r={98} s={s + 20} /><Shout x={330} y={900} s={on('nó vẫn')} size={84} color={BALL}>VẪN Ở ĐÂY</Shout></>} /> : <Slow n={n} cam={safe({ x: 1000, y: 620, z })} over={(q) => <><Halo p={q(tb(n))} r={98} s={60} /><Shout x={330} y={900} s={on('nó vẫn')} size={84} color={BALL}>VẪN Ở ĐÂY</Shout><Shout x={1540} y={820} s={on('đang chạy')} size={92} color={NEO}>ĐANG CHẠY</Shout></>} />; },
  ({ f, u, on }) => <Hero n={478} cam={{ x: 850, y: 600, z: 1.3 + 0.08 * u }} s={60} f={f} over={(q) => <><Halo p={q(tb(478))} r={104} s={60} /><Shout x={420} y={560} s={on('ai đã')} size={112}>AI ĐÃ HÃM</Shout><Shout x={420} y={705} s={on('quả bóng')} size={94} color={BALL}>QUẢ BÓNG ẤY?</Shout></>} />,
  ({ s, on }) => { const n = roll(on('Thứ giữ'), 30, 72, 0.32), p = who('messi', n); return <Wide n={n} cam={{ ...live(n, mix(1.4, 1.9, prog(s, 0, 60)), [...p, 1]) }} over={(q) => <><Air q={q} a={TM.kick} b={tOf(n)} r={20} w={6} /><Ring p={q(p)} s={20 + s} r={60} f={s} /><Shout x={960} y={920} s={on('Không có')} size={120} color={BALL}>KHÔNG CÓ KEO</Shout></>} />; },
  ({ f, s, at: k, c }) => { const o = s - k(0), t = (q: number) => o + (c.to - c.from) * q; return <LenBanMo s={s} scan={[t(0.42), c.next - c.from + o - 4]} name={[t(0.14), t(0.3)]} color={NEO}><Hero n={478} cam={{ x: 1000, y: 600, z: FULL + 0.1 }} s={50} f={f} /></LenBanMo>; },
];
export const Hook: React.FC = () => <Play cues={K} list={h} dur={HK.dur} />;
const hf: Fx[] = [[3, -1, 'whoosh', 0.7], [3, 'Dừng', 'hit', 0.5], [4, 'ba mươi', 'lock', 0.5], [5, 'nó vẫn', 'stamp', 0.45], [5, 'đang chạy', 'stamp', 0.45], [6, 'ai đã', 'whoosh', 0.35], [6, 'quả bóng', 'hit', 0.55], [7, 'Không có', 'stamp', 0.5], [7, 'Thứ giữ', 'whoosh', 0.35], [8, 0.02, 'whoosh', 0.5], [8, 0.42, 'scan', 0.5]];
export const HookAudio: React.FC = () => <><Sfx at={FRZ} name="hit" volume={0.6} /><Sfx at={FRZ + 5} name={['whoosh', 'zap', 'boom'][MAU]} volume={[0.65, 0.5, 0.4][MAU]} /><Sfx at={V2} name="stamp" volume={0.4} /><Sfx at={V3} name="stamp" volume={0.5} /><Track cues={K} fx={hf} /><Sfx at={K[8].from - 5 + 34} name="lock" volume={0.5} /><Beats at={K[2].from} /></>;

const i: Scene[] = [
  ({ u, on }) => <Slow n={0} cam={{ x: 958, y: 540, z: FULL + 0.1 * u }} dim={0.45} over={() => <><Plate x={960} y={330} s={on('Saint')} text="Saint Petersburg, nước Nga" sub="26/06/2018" size={72} color={NEO} /><Plate x={960} y={600} s={on('Argentina')} text="ARGENTINA gặp NIGERIA" size={84} color={BALL} /><Plate x={960} y={790} s={on('lượt cuối')} text="World Cup, lượt cuối vòng bảng" size={56} color={C.chalk} /></>} />,
  ({ u, on }) => <Slow n={2} cam={{ x: 958, y: 540, z: FULL + 0.1 + 0.06 * u }} dim={0.55} over={() => <Shout x={960} y={600} s={on('Không thắng')} size={170} color={WARN}>PHẢI THẮNG</Shout>} />,
  ({ s, on }) => <Slow n={roll(s, 453, 463, 0.05)} cam={safe({ x: 900 + 60 * prog(s, 0, 200), y: 500, z: 1.35 })} dim={0.1} over={() => <><Plate x={400} y={760} s={on('sáu trận')} text="6 trận World Cup không bàn thắng" size={38} color={WARN} /><Plate x={400} y={880} s={on('Trận mở màn')} text="Hỏng phạt đền trước Iceland" size={38} color={C.chalk} /></>} />,
  ({ s, on }) => <Slow n={roll(s, 300, 330, 0.25)} cam={wide} over={() => <><Plate x={420} y={770} s={on('La Pulga')} text="LA PULGA" size={100} color={NEO} /><Plate x={420} y={920} s={on('Con bọ chét')} text="con bọ chét" size={62} color={BALL} /></>} />,
  ({ s, on }) => <Slow n={roll(s, 234, 262, 0.2)} cam={wide} over={() => <Shout x={480} y={900} s={on('nó đã nhảy')} size={96} color={BALL}>NHẢY MẤT RỒI</Shout>} />,
  ({ s, f, on }) => { const p = who('messi', 3), o = who('omeruo', 3); return <Wide n={3} cam={{ ...live(3, mix(FULL, 2, prog(on('Con bọ'), -6, 34)), [...p, 1]) }} dim={0.35} over={(q) => <><Plate x={400} y={300} s={s} text="Phút 14" sub="0 - 0" size={92} color={BALL} /><Ring p={q(p)} s={on('Con bọ')} r={66} f={f} name="Messi" /><Ring p={q(o)} s={on('Và cả')} r={66} f={f} color={NGA} /></>} />; },
];
export const Intro: React.FC = () => <Play cues={IN.cues} list={i} dur={IN.dur} />;
export const IntroAudio: React.FC = () => <Track cues={IN.cues} fx={[[0, 'Saint', 'whoosh', 0.35], [0, 'Argentina', 'stamp', 0.45], [0, 'lượt cuối', 'tick', 0.4], [1, 'Không thắng', 'hit', 0.5], [2, 'sáu trận', 'tick', 0.4], [2, 'Trận mở màn', 'tick', 0.4], [3, 'La Pulga', 'stamp', 0.45], [3, 'Con bọ chét', 'tick', 0.4], [4, 'nó đã nhảy', 'whoosh', 0.45], [5, -1, 'tick', 0.4], [5, 'Con bọ', 'lock', 0.4]]} />;
export { BAN, Big };
