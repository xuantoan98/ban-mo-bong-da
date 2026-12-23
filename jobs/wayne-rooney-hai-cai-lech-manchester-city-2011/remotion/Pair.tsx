import React from 'react';
import { AbsoluteFill } from 'remotion';
import { T } from '../../cu-sut-phat-roberto-carlos-1997/remotion/field';
import { popAt } from '../../cu-sut-phat-roberto-carlos-1997/remotion/ui';
import { C, Screen, Shot, Studio, ballAt } from './kit';

/** Hai tấm ảnh bằng chứng của hai cái lệch, dùng ở hook và gọi lại ở phần kết. a, b, q: số khung từ lúc mỗi phần hiện. */
export const Pair: React.FC<{ a: number; b: number; q: number; note?: number; ans?: [string, string] }> = ({ a, b, q, note = 0 }) => {
  const p = ballAt(35), r = ballAt(461), at = (s: number) => Math.min(1, popAt(s));
  return <AbsoluteFill><Studio><rect width={0} height={0} /></Studio>
    <Shot n={35} x={480} y={430} w={720} h={500} cx={1370} cy={610} z={3} k={at(a)} rot={-2.5}><circle cx={p[0]} cy={p[1]} r={19} fill="none" stroke={C.left} strokeWidth={3} /></Shot>
    <Shot n={461} x={1440} y={430} w={720} h={500} cx={990} cy={620} z={2} k={at(b)} rot={2.5}><circle cx={r[0] - 24} cy={r[1] + 6} r={56} fill="none" stroke={C.force} strokeWidth={5} /></Shot>
    <Screen>
      {a > 0 && <T x={480} y={800} size={64} weight={900} anchor="middle" color={C.left} opacity={at(a)}>QUẢ TẠT LỆCH</T>}
      {b > 0 && <><T x={960} y={470} size={150} weight={900} anchor="middle" opacity={at(b)}>+</T><T x={1440} y={800} size={64} weight={900} anchor="middle" color={C.force} opacity={at(b)}>CÚ CHẠM LỆCH?</T></>}
      {q > 0 && <T x={960} y={930} size={78} weight={900} anchor="middle" opacity={at(q)}>= BÀN THẮNG ĐẸP NHẤT?</T>}
      {note > 0 && <T x={960} y={990} size={30} weight={600} anchor="middle" color={C.chalkDim} opacity={at(note)}>Người hâm mộ bầu, tháng 5/2012, theo Sky Sports</T>}
    </Screen></AbsoluteFill>;
};
