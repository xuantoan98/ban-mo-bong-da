import type React from 'react';
import { Hook, HookAudio, Intro, IntroAudio } from './Hook';
import { LayerA, LayerAAudio, LayerB, LayerBAudio } from './LayersAB';
import { LayerC, LayerCAudio, LayerD, LayerDAudio } from './LayersCD';
import { LayerE, LayerEAudio, LayerF, LayerFAudio } from './LayersEF';
import { LayerG, LayerGAudio, LayerH, LayerHAudio } from './LayersGH';
import { End, EndAudio, Life, LifeAudio } from './EndLife';
/** Mỗi phần: [hình, tiếng]. */
export const VIEW: Record<string, [React.FC, React.FC]> = { Hook: [Hook, HookAudio], Intro: [Intro, IntroAudio], LayerA: [LayerA, LayerAAudio], LayerB: [LayerB, LayerBAudio], LayerC: [LayerC, LayerCAudio], LayerD: [LayerD, LayerDAudio], LayerE: [LayerE, LayerEAudio], LayerF: [LayerF, LayerFAudio], LayerG: [LayerG, LayerGAudio], LayerH: [LayerH, LayerHAudio], End: [End, EndAudio], Life: [Life, LifeAudio] };
