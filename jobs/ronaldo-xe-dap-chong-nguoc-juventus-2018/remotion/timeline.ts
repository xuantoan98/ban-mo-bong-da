import lines from '../script/lines.json';
import timing from './voice-timing.json';

export const FPS = 30;
export const SLUG = 'ronaldo-xe-dap-chong-nguoc-juventus-2018';
export const VOICE = timing as Record<string, number>;
export type Cue = { id: string; from: number; to: number; next: number };
export type Part = { key: string; lead: number; at: number; dur: number; cues: Cue[] };
/** Khoảng đệm đầu mỗi phần, tính bằng giây; make-music.py đọc lại từ timeline.json. */
const LEADS: [string, string, number][] = [['Hook', '1.', 0.3], ['Intro', '2.', 0.5], ['Cast', '2b.', 0.6], ['Cross', '3a.', 0.8], ['Height', '3b.', 0.8], ['Measure', '3c.', 0.8], ['Gap', '3c2.', 0.8], ['Paradox', '3d1.', 0.8], ['Leg', '3d2.', 0.7], ['Whip', '3e.', 0.8], ['Timing', '3f.', 0.8], ['Shot', '3g.', 0.8], ['Keeper', '3h.', 0.8], ['Fall', '3i.', 0.8], ['Recap', '3k.', 0.8], ['End', '4.', 0.9], ['Life', '5.', 0.8]];
/** Mốc từng câu lấy từ độ dài WAV đo được, nên hình không trôi khỏi lời. */
let start = 0;
export const PARTS: Part[] = LEADS.map(([key, part, lead]) => {
  let f = Math.round(lead * FPS);
  const cues = lines.filter((l) => l.part.startsWith(part)).map((l): Cue => {
    const from = f, to = from + Math.ceil((VOICE[l.id] ?? 0) * FPS);
    f = to + Math.round(l.pauseAfter * FPS);
    return { id: l.id, from, to, next: f };
  });
  if (key === 'Life') f += 60; // màn kết kênh
  const p = { key, lead, at: start, dur: f, cues };
  start += f;
  return p;
});
export const TOTAL = start;
const by = (k: string) => PARTS.find((p) => p.key === k)!;
export const HOOK = by('Hook'), INTRO = by('Intro'), CAST = by('Cast'), CROSS = by('Cross'), MEASURE = by('Measure'), GAP = by('Gap'), SHOT = by('Shot'), KEEPER = by('Keeper'), FALL = by('Fall'), RECAP = by('Recap'), HEIGHT = by('Height'), PARADOX = by('Paradox'), LEG = by('Leg'), WHIP = by('Whip'), TIMING = by('Timing'), END = by('End'), LIFE = by('Life');
export const mid = (c: { from: number; to: number }, k: number) => c.from + (c.to - c.from) * k;
