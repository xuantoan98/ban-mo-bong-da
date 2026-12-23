import React from 'react';
import { AbsoluteFill, Audio, Composition, Sequence, staticFile } from 'remotion';
import { ensureChannelFonts } from '../../../src/fonts';
import { Draft } from './Draft';
import { End, EndAudio, Life, LifeAudio } from './EndLife';
import { Hook, HookAudio, Intro, IntroAudio } from './Hook';
import { LayerA, LayerAAudio, LayerB, LayerBAudio } from './LayerAB';
import { LayerC, LayerCAudio, LayerD, LayerDAudio, LayerE, LayerEAudio } from './LayerCDE';
import { LayerF, LayerFAudio, LayerG, LayerGAudio, LayerH, LayerHAudio, LayerJ, LayerJAudio } from './LayerNew';
import { C, Voice } from './kit';
import { FPS, PARTS, SLUG, TOTAL, type Part } from './timeline';

ensureChannelFonts();
/** Mỗi phần: [hình, tiếng]. Có cảnh thật thì khai ở đây, ví dụ Hook: [Hook, HookAudio]; chưa có thì dùng bảng nháp. */
const VIEW: Record<string, [React.FC, React.FC]> = { Hook: [Hook, HookAudio], Intro: [Intro, IntroAudio], LayerA: [LayerA, LayerAAudio], LayerB: [LayerB, LayerBAudio], LayerC: [LayerC, LayerCAudio], LayerD: [LayerD, LayerDAudio], LayerE: [LayerE, LayerEAudio], LayerF: [LayerF, LayerFAudio], LayerG: [LayerG, LayerGAudio], LayerH: [LayerH, LayerHAudio], LayerJ: [LayerJ, LayerJAudio], End: [End, EndAudio], Life: [Life, LifeAudio] };
const V: React.FC<{ p: Part }> = ({ p }) => { const X = VIEW[p.key]?.[0]; return X ? <X /> : <Draft p={p} />; };
const A: React.FC<{ p: Part }> = ({ p }) => { const X = VIEW[p.key]?.[1]; return X ? <X /> : <Voice cues={p.cues} />; };
const seq = (X: React.FC<{ p: Part }>) => PARTS.map((p) => <Sequence key={p.key} from={p.at} durationInFrames={p.dur} name={p.key}><X p={p} /></Sequence>);
const Sound: React.FC = () => <><Audio src={staticFile(`jobs/${SLUG}/audio/music.wav`)} />{seq(A)}</>;
const Full: React.FC = () => <AbsoluteFill style={{ background: C.night }}><Sound />{seq(V)}</AbsoluteFill>;
const size = { width: 1920, height: 1080, fps: FPS };
export const Root: React.FC = () => <><Composition id="Full" component={Full} {...size} durationInFrames={TOTAL} /><Composition id="Sound" component={Sound} {...size} durationInFrames={TOTAL} />{PARTS.map((p) => <Composition key={p.key} id={p.key} component={V as React.FC} defaultProps={{ p } as object} {...size} durationInFrames={p.dur} />)}</>;
