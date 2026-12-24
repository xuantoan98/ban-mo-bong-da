import React from 'react';
import { AbsoluteFill, Composition, Freeze, registerRoot, useCurrentFrame } from 'remotion';
import { ensureChannelFonts } from '../../../src/fonts';
import { PARTS } from './timeline';
import { VIEW } from './views';

/** Bảng soát: mỗi khung của composition này là một câu, chụp ở tỉ lệ AT của câu. Chạy riêng, không nằm trong video. */
ensureChannelFonts();
const ALL = PARTS.flatMap((p) => p.cues.map((c) => ({ p, c })));
const Soat: React.FC<{ at: number; picks?: [string, number][] }> = ({ at: a0, picks }) => { const i = useCurrentFrame(), at = picks ? picks[i][1] : a0, { p, c } = picks ? ALL.find((q) => q.c.id === picks[i][0])! : ALL[i], X = VIEW[p.key]?.[0]; return <AbsoluteFill><Freeze frame={Math.round(c.from + (c.next - 6 - c.from) * at)}>{X ? <X /> : null}</Freeze><div style={{ position: 'absolute', left: 8, top: 8, font: '900 54px sans-serif', color: '#ff0', background: '#000', padding: '2px 14px' }}>{c.id} {picks ? at : ''}</div></AbsoluteFill>; };
registerRoot(() => <Composition id="Soat" component={Soat} defaultProps={{ at: 0.95 }} width={1920} height={1080} fps={30} durationInFrames={30000} />);
