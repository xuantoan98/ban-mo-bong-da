// Bốn kiểu thumbnail thử, để người dùng chọn. Xuất: npx remotion still <file này> <A|B|C|D> <ảnh ra> --scale=0.6667
import React from 'react';
import { AbsoluteFill, Still, registerRoot } from 'remotion';
import { ensureChannelFonts, PRIMARY_FONT_STACK } from '../../../src/fonts';
import { Arrow } from '../../cu-sut-phat-roberto-carlos-1997/remotion/field';
import { C, Figure, Footage, Glow, Screen, Studio, at, ballAt, camT, circle, fit, toScreen } from '../remotion/kit';

ensureChannelFonts();
const Big: React.FC<{ x: number; y: number; size: number; color?: string; anchor?: 'start' | 'middle' | 'end'; children: string }> = ({ x, y, size, color = '#fff', anchor = 'start', children }) => <text x={x} y={y} fontFamily={PRIMARY_FONT_STACK} fontWeight={900} fontSize={size} fill={color} textAnchor={anchor} stroke={C.ink} strokeWidth={size * 0.13} paintOrder="stroke" strokeLinejoin="round" letterSpacing={-size * 0.02}>{children}</text>;
const Shade: React.FC = () => <defs><linearGradient id="sh"><stop offset="0" stopColor={C.night} stopOpacity={0.92} /><stop offset="0.55" stopColor={C.night} stopOpacity={0} /></linearGradient></defs>;

const A: React.FC = () => { const n = 462, cam = fit({ x: 690, y: 735, z: 1.62 }), b = ballAt(n); return <><Footage n={n} cam={cam} dim={0.75} keep={[at(n).body, circle(b, 46)]}><Glow pts={at(n).body} s={60} z={cam.z} light={false} /></Footage><Screen><Shade /><rect width={1920} height={1080} fill="url(#sh)" /><Big x={70} y={560} size={400} color={C.left}>0,03</Big><Big x={80} y={840} size={250}>GIÂY</Big></Screen></>; };

const B: React.FC = () => { const n = 462, cam = fit({ x: 850, y: 735, z: 1.62 }); return <><Footage n={n} cam={cam} dim={0.6} keep={[at(n).body, circle(ballAt(n), 46)]} /><AbsoluteFill style={{ clipPath: 'polygon(1420px 0, 1920px 0, 1920px 1080px, 1000px 1080px)' }}><Studio><g transform={camT(cam)}><Figure n={n} z={cam.z} /></g></Studio></AbsoluteFill><Screen><path d="M1432 -10L1416 -10L988 1090L1004 1090Z" fill={C.force} stroke={C.force} strokeWidth={12} /><Big x={60} y={260} size={250}>LỆCH</Big><Big x={1870} y={1000} size={250} color={C.left} anchor="end">= ĐẸP?</Big></Screen></>; };

const Cc: React.FC = () => { const n = 461, cam = fit({ x: 860, y: 590, z: 2.9 }), q = toScreen(cam, [1008, 582]); return <><Footage n={n} cam={cam} dim={0.55} keep={[circle([1008, 582], 78)]} /><Screen><Shade /><rect width={1920} height={1080} fill="url(#sh)" /><circle cx={q[0]} cy={q[1]} r={232} fill="none" stroke={C.force} strokeWidth={22} /><Arrow x1={820} y1={800} x2={q[0] - 215} y2={q[1] + 130} color={C.force} width={26} /><Big x={60} y={330} size={280}>TRÚNG</Big><Big x={60} y={620} size={280} color={C.left}>ĐÂU?</Big></Screen></>; };

const Dd: React.FC = () => { const n = 463, cam = fit({ x: 610, y: 560, z: 1.55 }), h = toScreen(cam, [634, 500]); return <><Footage n={n} cam={cam} dim={0.22} /><Screen><Shade /><rect width={1920} height={1080} fill="url(#sh)" /><g fill="none" stroke={C.right} strokeWidth={16}>{([[-1, -1], [1, -1], [-1, 1], [1, 1]] as const).map(([a, b]) => <path key={`${a}${b}`} d={`M${h[0] + a * 225} ${h[1] + b * 455}h${-a * 90}M${h[0] + a * 225} ${h[1] + b * 455}v${-b * 90}`} />)}</g><Big x={60} y={430} size={240}>ĐỨNG</Big><Big x={60} y={700} size={240} color={C.right}>IM?</Big></Screen></>; };

registerRoot(() => <>{([['A', A], ['B', B], ['C', Cc], ['D', Dd]] as const).map(([id, X]) => <Still key={id} id={id} component={X} width={1920} height={1080} />)}</>);
