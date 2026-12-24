import React from 'react';
import { AbsoluteFill, Audio, Composition, Sequence, registerRoot, staticFile, useCurrentFrame } from 'remotion';
import { ensureChannelFonts } from '../../../src/fonts';
import { Screen, Sfx } from './kit';
import { T } from '../../cu-sut-phat-roberto-carlos-1997/remotion/field';
import { H, W, prog } from '../../cu-sut-phat-roberto-carlos-1997/remotion/theme';
import { SLUG } from './timeline';
import { NEO, Neon, Shot, Shout, safe } from './tech';
import { GOLD, GooBack, GooFront, HOLDN, IceBack, IceEdge, IceFront, MagBack, MagFront, RealBall, Ring } from './Fx';
import VO from './sample-timing.json';

ensureChannelFonts();
const FRZ = 24, snd = (x: string) => staticFile(`jobs/${SLUG}/audio/sample/${x}.wav`);
/** Mốc chữ khớp giọng: "Messi!" rồi "Quả bóng ấy, dính keo à?" */
const V1 = FRZ + 3, V2 = V1 + Math.ceil(VO.ten * 30) + 8, V3 = V2 + Math.round(VO.cau * 30 * 0.52);
const runIn = (f: number) => Math.min(HOLDN, 466 + Math.floor(f / 2));
const Mau: React.FC<{ id: string; name: string; kind: 0 | 1 | 2 }> = ({ id, name, kind }) => {
  const f = useCurrentFrame(), n = runIn(f), s = f - FRZ, on = s > 0, hit = s >= 0 ? Math.exp(-s / 6) : 0, cam = safe({ x: 830, y: 600 + 5 * hit, z: 1.3 + 0.07 * prog(f, 0, 190) + 0.05 * hit }), e = { s, f };
  const svg: React.CSSProperties = { position: 'absolute', left: 0, top: 0, width: W, height: H, overflow: 'visible' };
  const back = [<GooBack {...e} />, <MagBack {...e} />, <><IceBack {...e} /><IceEdge {...e} /></>][kind], front = [<GooFront {...e} />, <MagFront {...e} />, <IceFront {...e} />][kind];
  return <AbsoluteFill><Shot n={n} cam={cam} dim={prog(s, 0, 8)} under={on && <svg viewBox={`0 0 ${W} ${H}`} style={svg}>{back}</svg>}>
    <Neon n={n} s={s} f={f} z={cam.z * 1.1} scan={(s - 30) / 34} />{on && <>{front}<RealBall /><Ring {...e} color={kind === 2 ? '#fff' : GOLD} /></>}</Shot>
    <Screen><defs><linearGradient id="sd" x1={1} x2={0}><stop offset="0" stopColor="#020B10" stopOpacity="0" /><stop offset="0.55" stopColor="#020B10" stopOpacity="0.86" /></linearGradient></defs><rect width={1000} height={H} fill="url(#sd)" opacity={prog(s, 2, 14)} />
      <Shout x={440} y={440} s={f - V1} size={150} color={NEO}>MESSI!</Shout><Shout x={440} y={610} s={f - V2} size={104}>QUẢ BÓNG ẤY</Shout><Shout x={440} y={755} s={f - V3} size={118} color={GOLD}>DÍNH KEO À?</Shout>
      <T x={56} y={H - 34} size={24} weight={600} color="#C9D6D7" halo>Tư liệu trận đấu: FIFA</T><T x={W / 2} y={H - 34} size={24} weight={700} color="#C9D6D7" anchor="middle" halo>{name}</T><T x={W - 56} y={H - 34} size={24} weight={800} color="#FF6B4A" anchor="end" halo>BẢN NHÁP NỘI BỘ, chưa có giấy phép footage</T></Screen>
    {s >= 0 && s < 20 && <AbsoluteFill style={{ background: '#fff', opacity: 0.55 * Math.exp(-s / 3) }} />}
    <Audio src={snd(id)} volume={(q) => (q < V1 - 2 ? 0.9 : q < V1 + VO.ten * 30 + 3 ? 0.36 : q < V2 - 2 ? 0.6 : q < V2 + VO.cau * 30 + 4 ? 0.36 : 0.75)} />
    <Sequence from={V1} layout="none"><Audio src={snd('ten')} /></Sequence><Sequence from={V2} layout="none"><Audio src={snd('cau')} /></Sequence>
    <Sfx at={FRZ} name="hit" volume={0.6} /><Sfx at={FRZ + 5} name={['whoosh', 'zap', 'boom'][kind]} volume={[0.65, 0.5, 0.4][kind]} /><Sfx at={V2} name="stamp" volume={0.4} /><Sfx at={V3} name="stamp" volume={0.5} /></AbsoluteFill>;
};
const size = { width: W, height: H, fps: 30, durationInFrames: 185 };
registerRoot(() => <><Composition id="Mau1" component={() => <Mau id="m1" name="MẪU 1: Keo dính (minh họa)" kind={0} />} {...size} /><Composition id="Mau2" component={() => <Mau id="m2" name="MẪU 2: Nam châm (minh họa)" kind={1} />} {...size} /><Composition id="Mau3" component={() => <Mau id="m3" name="MẪU 3: Đóng băng (minh họa)" kind={2} />} {...size} /></>);
