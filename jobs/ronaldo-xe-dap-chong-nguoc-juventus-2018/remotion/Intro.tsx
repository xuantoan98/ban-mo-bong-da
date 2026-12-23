import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Arrow, Ball, T } from '../../cu-sut-phat-roberto-carlos-1997/remotion/field';
import { Plate, Tag } from '../../cu-sut-phat-roberto-carlos-1997/remotion/ui';
import { prog } from '../../cu-sut-phat-roberto-carlos-1997/remotion/theme';
import { C, Foot, Footage, Glow, Photo, Screen, Scrim, Sfx, Voice, at, fit, hipAt, kf, line, mid, smooth, toScreen, type P2 } from './kit';
import { INTRO } from './timeline';

const [s8, s9, s10, s11, s12, s13, s14, s15] = INTRO.cues;
/* Sơ đồ nhìn từ trên: khung thành bên trái, 23 px mỗi mét. */
const M = 23, GX = 360, CY = 562, at2 = (x: number, y: number): P2 => [GX + x * M, CY + y * M];
const curve = (a: P2, c: P2, b: P2, k: number): P2[] => Array.from({ length: 30 }, (_, i) => { const t = (i / 29) * k; return [0, 1].map((j) => (1 - t) ** 2 * a[j] + 2 * t * (1 - t) * c[j] + t * t * b[j]) as P2; });
const Man: React.FC<{ p: P2; name: string; color: string; hot?: number; dy?: number }> = ({ p, name, color, hot = 0, dy = 62 }) => (
  <g><circle cx={p[0]} cy={p[1]} r={24 + 26 * hot} fill={color} opacity={0.28 * hot} /><circle cx={p[0]} cy={p[1]} r={22} fill={color} stroke={C.chalk} strokeWidth={4} /><T x={p[0]} y={p[1] + dy} size={30} weight={800} anchor="middle" halo>{name}</T></g>
);
const Board: React.FC<{ f: number }> = ({ f }) => {
  const run = prog(f, s9.from + 40, mid(s9, 0.62)), pass = prog(f, mid(s9, 0.72), s9.to), shot = prog(f, s10.from + 4, s10.from + 22), par = prog(f, mid(s10, 0.62), s11.from + 10), lob = prog(f, mid(s11, 0.5), s11.to + 8);
  const R0 = at2(15, -11), R1 = at2(1.6, -8.5), V = at2(13.5, 2), G = at2(0.8, 0), K = at2(16, -21), R2 = at2(5.5, 1), PK = at2(8.5, -1);
  const back = prog(f, s10.from, s11.to), R: P2 = run < 1 ? [R0[0] + (R1[0] - R0[0]) * run, R0[1] + (R1[1] - R0[1]) * run] : [R1[0] + (R2[0] - R1[0]) * back, R1[1] + (R2[1] - R1[1]) * back];
  const b = lob > 0 ? curve(K, [PK[0] + 170, K[1] + 40], PK, lob) : par > 0 ? curve(G, at2(5, -14), K, par) : shot > 0 ? curve(V, at2(6, 0.6), G, shot) : pass > 0 ? curve(R1, at2(7, -5), V, pass) : [[R[0] - 26, R[1] + 22] as P2];
  const ball = b[b.length - 1], up = lob > 0 ? Math.sin(Math.PI * lob) : 0;
  const zoom = smooth(f, s9.from, s11.to, 1, 1.03);
  return (
    <AbsoluteFill><svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <rect width={1920} height={1080} fill={C.pitch} />
      {Array.from({ length: 7 }, (_, i) => <rect key={i} x={GX + i * 280} y={0} width={140} height={1080} fill="#fff" opacity={0.025} />)}
      <g transform={`translate(960 540) scale(${zoom}) translate(-960 -540)`}>
        <g fill="none" stroke={C.chalk} strokeWidth={5} opacity={0.72}>
          <path d={`M${GX} -80V1160`} /><path d={`M${GX} ${CY - 20.16 * M}H${GX + 16.5 * M}V${CY + 20.16 * M}H${GX}`} /><path d={`M${GX} ${CY - 9.16 * M}H${GX + 5.5 * M}V${CY + 9.16 * M}H${GX}`} />
          <rect x={GX - 2 * M} y={CY - 3.66 * M} width={2 * M} height={7.32 * M} /><path d={`M${GX + 16.5 * M} ${CY - 7.3 * M}A${9.15 * M} ${9.15 * M} 0 0 1 ${GX + 16.5 * M} ${CY + 7.3 * M}`} />
        </g>
        <circle cx={GX + 11 * M} cy={CY} r={6} fill={C.chalk} />
        <path d={line(b)} fill="none" stroke={C.left} strokeWidth={9} strokeLinecap="round" strokeDasharray={lob > 0 ? '4 18' : undefined} opacity={0.9} />
        {run > 0 && run < 1 && <Arrow x1={R0[0]} y1={R0[1]} x2={R[0]} y2={R[1]} color={C.right} width={9} opacity={0.6} />}
        <Man p={G} name="Buffon" color="#D9DEE2" dy={66} hot={shot * (1 - par)} />
        <Man p={V} name="Vázquez" color="#1F6FA3" hot={pass * (1 - shot)} />
        <Man p={K} name="Carvajal" color="#1F6FA3" dy={64} hot={par * (1 - lob * 0.6)} />
        <Man p={R} name="Ronaldo" color={C.right} hot={0.5 + 0.5 * Math.sin(f / 7)} dy={-40} />
        <Ball x={ball[0]} y={ball[1] - 34 * up} r={15 + 9 * up} turn={f / 5} />
      </g>
      <Plate x={1470} y={820} s={f - s9.from - 2} text="PHÚT 64" size={64} color={C.left} />
      <T x={1470} y={930} size={28} weight={600} anchor="middle" color={C.chalkDim}>Sơ đồ minh họa, vị trí ước lượng</T>
    </svg></AbsoluteFill>
  );
};
export const Intro: React.FC = () => {
  const f = useCurrentFrame();
  if (f < s9.from - 6) {
    const o = 1 - prog(f, s9.from - 14, s9.from - 6) * 0;
    return <><Footage n={255} dim={0.55} cam={fit({ x: 960, y: 520, z: smooth(f, 0, s9.from, 1.22, 1.04) })} /><Screen><g opacity={o}>
      <Scrim y={360} h={330} o={0.5} />
      <T x={960} y={440} size={42} weight={700} color={C.left} anchor="middle" opacity={prog(f, s8.from, s8.from + 10)}>TURIN, 3 THÁNG 4 NĂM 2018</T>
      <T x={960} y={565} size={112} weight={900} anchor="middle" opacity={prog(f, mid(s8, 0.62), mid(s8, 0.7))}>JUVENTUS - REAL MADRID</T>
      <T x={960} y={650} size={42} weight={600} anchor="middle" color={C.chalkDim} opacity={prog(f, mid(s8, 0.48), mid(s8, 0.56))}>Tứ kết Champions League</T></g></Screen><Foot /></>;
  }
  if (f < s12.from - 6) return <Board f={f} />;
  if (f < s13.from - 6) {
    const n = kf(f, [[s12.from - 6, 1], [s13.from - 6, 17]]), p: P2 = [496 + 10.4 * n, 566 + (n > 10 ? 2 : 1) * 0.5], z = 2.1, cam = fit({ x: p[0] + 120, y: p[1] - 10, z }), q = toScreen(cam, p), k = prog(f, mid(s12, 0.35), mid(s12, 0.75));
    return <><Footage blend n={n} cam={cam} dim={0.25} /><Screen>
      <ellipse cx={q[0]} cy={q[1] + 78} rx={86} ry={24} fill="none" stroke={C.right} strokeWidth={6} />
      <Arrow x1={q[0] + 90} y1={q[1] + 80} x2={q[0] + 420} y2={q[1] + 80} k={k} color={C.right} width={18} />
      <Plate x={q[0] + 300} y={q[1] + 170} s={f - mid(s12, 0.5)} text="Chạy lùi ra xa khung thành" size={42} color={C.right} /></Screen><Foot /></>;
  }
  const n = f < s14.from - 8 ? kf(f, [[s13.from - 6, 336], [mid(s13, 0.82), 362]]) : 357;
  const o = at(n), h = hipAt(n), z = 1.75, cam = fit({ x: h[0] - 30, y: h[1] - 60, z });
  const s13b = f < s14.from - 8, right = prog(f, mid(s13, 0.35), mid(s13, 0.5)) * (s13b ? 1 : 1 - prog(f, s14.from - 2, s14.from + 12));
  const secret = s13b ? 0 : prog(f, mid(s14, 0.32), mid(s14, 0.45)) * (1 - prog(f, s14.to, s15.from)), foot = toScreen(cam, o.R[3]), kn = toScreen(cam, o.L[1]);
  const shrink = prog(f, s15.from + 4, s15.from + 26);
  return (
    <>
      <Photo k={shrink} label="Ghi nhớ khung hình này">
        <Footage n={n} cam={cam} dim={Math.max(0.6 * right, 0.7 * secret)} keep={[o.body]}>
          <Glow pts={o.right} s={f - mid(s13, 0.35)} color={C.right} z={z} out={right} />
          {secret > 0 && <><path d={`${line(o.left)}Z`} fill={C.night} opacity={0.96 * secret} /><path d={`${line(o.left)}Z`} fill="none" stroke={C.chalkDim} strokeWidth={3} strokeDasharray="10 8" opacity={secret} /></>}
        </Footage>
      </Photo>
      <Screen>
        <Tag x={foot[0]} y={foot[1]} dx={-260} dy={-60} s={f - mid(s13, 0.55)} text="CHÂN GHI BÀN" size={48} color={C.right} out={right} />
        {secret > 0 && <T x={kn[0]} y={kn[1] + 38} size={110} weight={900} anchor="middle" opacity={secret} halo>?</T>}
      </Screen>
      {shrink === 0 && <Foot />}
    </>
  );
};
export const IntroAudio: React.FC = () => <><Voice cues={INTRO.cues} /><Sfx at={0} name="whoosh" volume={0.35} /><Sfx at={mid(s8, 0.62)} name="hit" volume={0.45} /><Sfx at={mid(s9, 0.72)} name="kick" volume={0.4} /><Sfx at={s10.from + 4} name="kick" volume={0.65} /><Sfx at={mid(s10, 0.62)} name="tick" volume={0.4} /><Sfx at={mid(s11, 0.5)} name="kick" volume={0.4} /><Sfx at={s14.from - 4} name="tick" volume={0.4} /><Sfx at={mid(s14, 0.32)} name="stamp" volume={0.45} /><Sfx at={s15.from + 4} name="whoosh" volume={0.4} /></>;
