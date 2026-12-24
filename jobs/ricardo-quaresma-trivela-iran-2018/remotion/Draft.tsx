import React from 'react';
import { useCurrentFrame } from 'remotion';
import { T } from '../../cu-sut-phat-roberto-carlos-1997/remotion/field';
import lines from '../script/lines.json';
import { C, Studio } from './kit';
import type { Part } from './timeline';

const wrap = (s: string, n = 46) => s.split(' ').reduce<string[]>((a, w) => { const l = a[a.length - 1]; if ((l + ' ' + w).length > n) a.push(w); else a[a.length - 1] = (l + ' ' + w).trim(); return a; }, ['']);
/** Bảng nháp: chữ của câu đang đọc và hình dự kiến, đúng thời lượng thật. Thay dần bằng cảnh thật trong Root.tsx. */
export const Draft: React.FC<{ p: Part }> = ({ p }) => {
  const f = useCurrentFrame(), c = [...p.cues].reverse().find((q) => f >= q.from) ?? p.cues[0], l = lines.find((q) => q.id === c.id)!;
  return <Studio><T x={120} y={150} size={40} weight={800} color={C.left}>{`${c.id} · ${l.part} · ${l.beat}`}</T>{wrap(l.narration || '(không lời)').map((t, i) => <T key={i} x={120} y={330 + i * 86} size={66} weight={800}>{t}</T>)}{wrap(`${l.visual}. ${l.evidence}`, 90).map((t, i) => <T key={i} x={120} y={900 + i * 46} size={34} color={C.chalkDim}>{t}</T>)}</Studio>;
};
