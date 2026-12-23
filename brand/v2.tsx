import React from 'react';
import {registerRoot, Still} from 'remotion';
import {Ball} from './Brand';
import {PRIMARY_FONT_STACK, HANDWRITING_FONT_STACK} from '../src/fonts';
import {C} from '../jobs/cu-sut-phat-roberto-carlos-1997/remotion/theme';

const Mark = () => <g>
  <circle r="330" fill={C.night} stroke={C.air} strokeOpacity=".22" strokeWidth="2"/>
  <g transform="rotate(-24)" fill="none" stroke={C.spin} strokeWidth="13">
    <ellipse rx="364" ry="111" />
  </g>
  <circle r="284" fill={C.night}/>
  <Ball r={269} id="sphere"/>
  <g transform="rotate(-24)">
    <path d="M-364 0 A364 111 0 0 0 309 59" fill="none" stroke={C.night} strokeWidth="36"/>
    <path d="M-364 0 A364 111 0 0 0 309 59" fill="none" stroke={C.spin} strokeWidth="13"/>
    <circle cx="309" cy="59" r="27" fill={C.force} stroke={C.night} strokeWidth="8"/>
  </g>
</g>;
const Back = ({w,h}:{w:number,h:number}) => <>
  <defs>
    <radialGradient id="light" cx="36%" cy="46%" r="63%"><stop stopColor={C.pitchLight}/><stop offset="1" stopColor={C.night}/></radialGradient>
    <pattern id="grid" width="64" height="64" patternUnits="userSpaceOnUse"><path d="M64 0H0V64" fill="none" stroke={C.air} opacity=".14"/></pattern>
  </defs>
  <rect width={w} height={h} fill="url(#light)"/><rect width={w} height={h} fill="url(#grid)"/>
</>;
const Avatar = () => <svg width="1024" height="1024" viewBox="-400 -400 800 800"><g transform="translate(-400 -400)"><Back w={800} h={800}/></g><Mark/></svg>;
const Banner = () => <svg width="2560" height="1440" fontFamily={PRIMARY_FONT_STACK}>
  <Back w={2560} h={1440}/>
  <g fill="none" stroke={C.chalk} opacity=".15" strokeWidth="4">
    <path d="M0 240H340V1200H0M0 490H130V950H0M340 560Q520 720 340 880M2560 240H2220V1200H2560M2560 490H2430V950H2560M2220 560Q2040 720 2220 880"/>
    <circle cx="1280" cy="720" r="548"/><path d="M1280 0V455M1280 985V1440"/>
  </g>
  <g fill="none" stroke={C.spin} strokeLinecap="round">
    <path d="M-20 815Q180 920 720 720M720 720Q1800 1510 2400 653" strokeWidth="8" strokeDasharray="2 26" opacity=".82"/>
    <circle cx="2400" cy="653" r="42" strokeWidth="3"/><circle cx="2400" cy="653" r="13" fill={C.spin}/>
  </g>
  <g transform="translate(802 720) scale(.525)"><Mark/></g>
  <g fontSize="121" fontWeight="900" letterSpacing="-4">
    <text x="1040" y="677" fill={C.chalk}>GIẢI PHẪU</text>
    <text x="1040" y="815" fill={C.spin}>BÀN THẮNG</text>
  </g>
  <path d="M1046 875h77" stroke={C.force} strokeWidth="7"/>
  <text x="1148" y="889" fontFamily={HANDWRITING_FONT_STACK} fontSize="44" fill={C.chalk}>Mỗi bàn thắng, một bí ẩn.</text>
</svg>;
registerRoot(() => <><Still id="Avatar" component={Avatar} width={1024} height={1024}/><Still id="Banner" component={Banner} width={2560} height={1440}/></>);
