import React from 'react';
import { AbsoluteFill, Audio, Composition, Sequence, staticFile } from 'remotion';
import { ensureChannelFonts } from '../../../src/fonts';
import { End, EndAudio, Life, LifeAudio } from './End';
import { Height, HeightAudio } from './Height';
import { Hook, HookAudio } from './Hook';
import { Intro, IntroAudio } from './Intro';
import { Cast, CastAudio, Cross, CrossAudio, Gap, GapAudio, Measure, MeasureAudio } from './LayerNew';
import { Fall, FallAudio, Keeper, KeeperAudio, Recap, RecapAudio, Shot, ShotAudio } from './LayerNew2';
import { Leg, LegAudio } from './Leg';
import { Paradox, ParadoxAudio } from './Paradox';
import { Timing, TimingAudio } from './Timing';
import { Whip, WhipAudio } from './Whip';
import { C } from './kit';
import { FPS, PARTS, SLUG, TOTAL } from './timeline';

ensureChannelFonts();
const VIEW: Record<string, [React.FC, React.FC]> = { Hook: [Hook, HookAudio], Intro: [Intro, IntroAudio], Height: [Height, HeightAudio], Paradox: [Paradox, ParadoxAudio], Leg: [Leg, LegAudio], Whip: [Whip, WhipAudio], Timing: [Timing, TimingAudio], Cast: [Cast, CastAudio], Cross: [Cross, CrossAudio], Measure: [Measure, MeasureAudio], Gap: [Gap, GapAudio], Shot: [Shot, ShotAudio], Keeper: [Keeper, KeeperAudio], Fall: [Fall, FallAudio], Recap: [Recap, RecapAudio], End: [End, EndAudio], Life: [Life, LifeAudio] };
const Sound: React.FC = () => <><Audio src={staticFile(`jobs/${SLUG}/audio/music.wav`)} />{PARTS.map((p) => { const A = VIEW[p.key][1]; return <Sequence key={p.key} from={p.at} durationInFrames={p.dur} name={p.key}><A /></Sequence>; })}</>;
const Full: React.FC = () => <AbsoluteFill style={{ background: C.night }}><Sound />{PARTS.map((p) => { const V = VIEW[p.key][0]; return <Sequence key={p.key} from={p.at} durationInFrames={p.dur} name={p.key}><V /></Sequence>; })}</AbsoluteFill>;
/** Full: bản đầy đủ để xem trong Studio. Từng phần và Sound: để render song song rồi ghép (build.sh). */
const size = { width: 1920, height: 1080, fps: FPS };
export const Root: React.FC = () => <><Composition id="Full" component={Full} {...size} durationInFrames={TOTAL} /><Composition id="Sound" component={Sound} {...size} durationInFrames={TOTAL} />{PARTS.map((p) => <Composition key={p.key} id={p.key} component={VIEW[p.key][0]} {...size} durationInFrames={p.dur} />)}</>;
