import React from 'react';
import { AbsoluteFill } from 'remotion';
import { T } from '../jobs/cu-sut-phat-roberto-carlos-1997/remotion/field';

const cl = (x: number, a: number, b: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
/** Câu cuối hook, "đưa siêu phẩm này lên bàn mổ nhé": cảnh thu thành tấm ảnh nghiêng, bốn góc ngắm chụm vào rồi chớp khóa (focus), vạch quét chạy từ trên xuống, tên kênh ở dưới.
 * Dùng chung cho mọi video, bắt buộc: assemble.sh dừng nếu Hook.tsx thiếu cảnh này. Các mốc tính bằng khung hình kể từ đầu cảnh; thêm tiếng 'lock' ở khung 34 và 'scan' ở scan[0]. */
export const LenBanMo: React.FC<{ s: number; scan: [number, number]; name: [number, number]; color: string; children: React.ReactNode }> = ({ s, scan, name, color, children }) => {
  const k = cl(s, 4, 34), lit = cl(k, 0.75, 1), j = 90 * (1 - lit), blink = s > 34 && s < 46 ? (Math.floor(s / 2) % 2 ? 0.25 : 1) : 1, u = (s - scan[0]) / (scan[1] - scan[0]), y = 190 + 640 * Math.max(0, Math.min(1, u)), on = s >= scan[0] && u <= 1.02;
  const ring = 34 + 12 * Math.exp(-Math.max(0, s - 34) / 6);
  return <AbsoluteFill style={{ background: '#071018' }}>
    <div style={{ position: 'absolute', width: 1920, height: 1080, transform: `translateY(${-24 * k}px) rotate(${-2.4 * k}deg) scale(${1 - 0.36 * k})`, boxShadow: `0 0 0 ${24 * k}px #F2EFE6, 0 ${60 * k}px ${120 * k}px rgba(0,0,0,.6)` }}>{children}</div>
    <AbsoluteFill><svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <defs><linearGradient id="quet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={color} stopOpacity="0" /><stop offset="1" stopColor={color} stopOpacity="0.45" /></linearGradient></defs>
      {on && <><rect x={330} y={Math.max(130, y - 150)} width={1260} height={y - Math.max(130, y - 150)} fill="url(#quet)" /><line x1={300} x2={1620} y1={y} y2={y} stroke={color} strokeWidth={18} opacity={0.35} /><line x1={300} x2={1620} y1={y} y2={y} stroke={color} strokeWidth={7} /><line x1={330} x2={1590} y1={y} y2={y} stroke="#fff" strokeWidth={2.5} /><path d={`M286 ${y - 13}l22 13l-22 13zM1634 ${y - 13}l-22 13l22 13z`} fill={color} /></>}
      <g fill="none" stroke={color} opacity={lit * blink}><path d={`M${250 - j} ${190 - j}V${110 - j}H${330 - j}M${1590 + j} ${110 - j}H${1670 + j}V${190 - j}M${1670 + j} ${810 + j}V${890 + j}H${1590 + j}M${330 - j} ${890 + j}H${250 - j}V${810 + j}`} strokeWidth={10} /><circle cx={250 - j} cy={110 - j} r={ring / 4} fill={color} /><circle cx={1670 + j} cy={890 + j} r={ring / 4} fill={color} /></g>
      <T x={960} y={1000} size={76} weight={900} anchor="middle" opacity={lit * cl(s, name[0], name[1])}>GIẢI PHẪU BÀN THẮNG</T>
    </svg></AbsoluteFill>
  </AbsoluteFill>;
};
