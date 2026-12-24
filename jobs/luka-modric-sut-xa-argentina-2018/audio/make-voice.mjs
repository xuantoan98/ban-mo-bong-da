// Giọng đọc Trúc Ly cho từng câu qua dịch vụ VieNeu đang chạy, rồi áp tốc độ và cân âm lượng.
// Chạy: node jobs/<slug>/audio/make-voice.mjs [mã phần, ví dụ 1. 3c.]   (bỏ trống = tất cả)
import fs from 'node:fs';
import crypto from 'node:crypto';
import { execFileSync, spawnSync } from 'node:child_process';
const SLUG = 'luka-modric-sut-xa-argentina-2018', VOICE = 'Trúc Ly', LUFS = -15;
const URL0 = 'http://127.0.0.1:8787', raw = `jobs/${SLUG}/audio/scenes`, dst = `public/jobs/${SLUG}/audio/voice`;
// Tên không phải tiếng Anh, đọc kiểu Anh bị sai: viết lại theo âm gần đúng, ví dụ { 'Buffon': 'Boo fawn' }.
const SAY = { 'Modric': 'Modritch', 'Luka Modric': 'Looka Modritch', 'Marcelo Brozovic': 'Marcelo Brozovitch', 'Mario Mandzukic': 'Mario Manjookitch', 'Mandzukic': 'Manjookitch', 'Caballero': 'Kabayero', 'Willy Caballero': 'Willy Kabayero', 'Tagliafico': 'Talyafeeko', 'Maestro': 'My stroh' };
const say = (t) => Object.entries(SAY).reduce((a, [x, y]) => a.replaceAll(`<en>${x}</en>`, `<en>${y}</en>`), t);
const parts = process.argv.slice(2);
const lines = JSON.parse(fs.readFileSync(`jobs/${SLUG}/script/lines.json`, 'utf8')).filter((l) => l.narration && (!parts.length || parts.some((p) => l.part.startsWith(p))));
fs.mkdirSync(raw, { recursive: true }); fs.mkdirSync(dst, { recursive: true });
const dur = (f) => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], { encoding: 'utf8' }));
for (const l of lines) {
  const key = crypto.createHash('sha1').update(say(l.speech) + VOICE).digest('hex').slice(0, 10), wav = `${raw}/${l.id}.wav`, meta = `${raw}/${l.id}.json`;
  if (fs.existsSync(wav) && fs.existsSync(meta) && JSON.parse(fs.readFileSync(meta)).key === key) continue;
  const form = new FormData();
  for (const [k, v] of Object.entries({ text: say(l.speech), mode: 'standard', normalize: 'off', emotion: 'storytelling', voice_id: VOICE, api_base: 'http://localhost:23333/v1', model_name: 'pnnbao-ump/VieNeu-TTS-v2' })) form.set(k, v);
  const r = await (await fetch(`${URL0}/api/synthesize`, { method: 'POST', body: form })).json();
  if (!r.ok) throw new Error(`${l.id}: ${r.error}`);
  if (r.result.used_voice !== VOICE) throw new Error(`${l.id}: sai giọng ${r.result.used_voice}`);
  const tags = (say(l.speech).match(/<en>/g) ?? []).length, en = r.result.english;
  if (en.problems.length || en.phrases.length < tags) throw new Error(`${l.id}: thẻ <en> chưa được nhận: ${JSON.stringify(en)}`);
  fs.writeFileSync(`${raw}/tmp.wav`, Buffer.from(await (await fetch(URL0 + r.result.audio_url)).arrayBuffer()));
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', `${raw}/tmp.wav`, '-af', 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse', wav]);
  fs.writeFileSync(meta, JSON.stringify({ key, sec: dur(wav), sylPerSec: +(l.syllables / dur(wav)).toFixed(2) }));
  console.log(l.id, fs.readFileSync(meta, 'utf8'));
}
fs.rmSync(`${raw}/tmp.wav`, { force: true });
fs.writeFileSync(`${raw}/list.txt`, lines.map((l) => `file '${l.id}.wav'`).join('\n'));
const p = spawnSync('ffmpeg', ['-hide_banner', '-nostdin', '-f', 'concat', '-safe', '0', '-i', `${raw}/list.txt`, '-af', 'ebur128', '-f', 'null', '-'], { encoding: 'utf8' });
fs.rmSync(`${raw}/list.txt`);
const gain = LUFS - Number([...p.stderr.matchAll(/I:\s+(-?[\d.]+) LUFS/g)].at(-1)[1]);
const tf = `jobs/${SLUG}/remotion/voice-timing.json`, timing = fs.existsSync(tf) ? JSON.parse(fs.readFileSync(tf)) : {};
for (const l of lines) {
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', `${raw}/${l.id}.wav`, '-af', `atempo=${l.tempo},volume=${gain.toFixed(2)}dB,alimiter=limit=0.85:level=false`, '-ar', '48000', `${dst}/${l.id}.wav`]);
  timing[l.id] = +dur(`${dst}/${l.id}.wav`).toFixed(3);
}
// Câu mở đầu HK01: ghép ba mảnh của mẫu 3 đã được chọn (sample-voice.mjs), giữ đúng khoảng nghỉ của mẫu. Tính bằng khung hình 30/giây.
if (lines.some((l) => l.id === 'HK01')) {
  const S = `public/jobs/${SLUG}/audio/sample`, T = JSON.parse(fs.readFileSync(`jobs/${SLUG}/remotion/sample-timing.json`)), f2 = Math.ceil(T.ten * 30) + 17, f3 = f2 + Math.ceil(T.truong * 30) + 15, ms = (f) => Math.round((f * 1000) / 30);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', `${S}/ten.wav`, '-i', `${S}/truong.wav`, '-i', `${S}/ra.wav`, '-filter_complex', `[1]adelay=${ms(f2)}:all=1[b];[2]adelay=${ms(f3)}:all=1[c];[0][b][c]amix=inputs=3:normalize=0:duration=longest[o]`, '-map', '[o]', '-ar', '48000', `${dst}/HK01.wav`]);
  timing.HK01 = +dur(`${dst}/HK01.wav`).toFixed(3);
}
fs.writeFileSync(tf, JSON.stringify(timing, null, 1) + '\n');
console.log(`${lines.length} câu, ${lines.reduce((a, l) => a + timing[l.id], 0).toFixed(1)} giây giọng, gain ${gain.toFixed(1)} dB`);
