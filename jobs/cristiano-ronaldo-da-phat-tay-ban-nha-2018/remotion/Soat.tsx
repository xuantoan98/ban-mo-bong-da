import React from 'react';
import { AbsoluteFill, Composition, Freeze, registerRoot, useCurrentFrame } from 'remotion';
import { ensureChannelFonts } from '../../../src/fonts';
import { Hook, Intro } from './Hook';
import { LayerA, LayerB } from './LayersAB';
import { LayerC, LayerD } from './LayersCD';
import { LayerE, LayerF } from './LayersEF';
import { LayerG, LayerH } from './LayersGH';
import { End, Life } from './EndLife';
import { PARTS } from './timeline';

/** Bảng soát: mỗi khung của composition này là một câu, chụp ở tỉ lệ AT của câu. Chạy riêng, không nằm trong video. */
ensureChannelFonts();
const V: Record<string, React.FC> = { Hook, Intro, LayerA, LayerB, LayerC, LayerD, LayerE, LayerF, LayerG, LayerH, End, Life };
const ALL = PARTS.flatMap((p) => p.cues.map((c) => ({ p, c })));
const Soat: React.FC<{ at: number }> = ({ at }) => { const { p, c } = ALL[useCurrentFrame()], X = V[p.key]; return <AbsoluteFill><Freeze frame={Math.round(c.from + (c.next - 6 - c.from) * at)}><X /></Freeze><div style={{ position: 'absolute', left: 8, top: 8, font: '900 54px sans-serif', color: '#ff0', background: '#000', padding: '2px 14px' }}>{c.id}</div></AbsoluteFill>; };
registerRoot(() => <Composition id="Soat" component={Soat} defaultProps={{ at: 0.95 }} width={1920} height={1080} fps={30} durationInFrames={30000} />);
