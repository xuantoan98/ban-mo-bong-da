// Giọng đọc Trúc Ly cho từng câu qua dịch vụ VieNeu đang chạy, rồi áp tốc độ và cân âm lượng.
// Chạy: node jobs/<slug>/audio/make-voice.mjs [mã phần, ví dụ 1. 3c.]   (bỏ trống = tất cả)
import fs from 'node:fs';
import crypto from 'node:crypto';
import { execFileSync, spawnSync } from 'node:child_process';
const SLUG = 'toni-kroos-da-phat-thuy-dien-2018', VOICE = 'Trúc Ly', LUFS = -15;
const URL0 = 'http://127.0.0.1:8787', raw = `jobs/${SLUG}/audio/scenes`, dst = `public/jobs/${SLUG}/audio/voice`;
// Tên không phải tiếng Anh, đọc kiểu Anh bị sai: viết lại theo âm gần đúng, ví dụ { 'Buffon': 'Boo fawn' }.
const SAY = { 'Toni Kroos': 'Tony Krohs', 'Kroos': 'Krohs', 'Marco Reus': 'Marco Royce', 'Reus': 'Royce', 'Larsson': 'Lar son', 'Durmaz': 'Door mahz', 'Olsen': 'Ol sen', 'Boateng': 'Boh ah teng', 'Sochi': 'So chee', 'Querpass Toni': 'Kvair pahss Tony' };
// Câu cần diễn: đọc rời từng mảnh rồi ghép. tempo, gain (dB), gap (giây nghỉ sau mảnh) của riêng mảnh; câu này không nhân thêm nhịp chung.
// Bản đọc đã chọn nằm ở audio/scenes/<mã>-<số>.wav; xóa file đó để đọc lại mảnh ấy.
const PIECES = { HK01: [{ t: 'Siêu phẩm!', tempo: 0.86, gain: 3.5, gap: 0.22 }, { t: 'Của số tám!', tempo: 0.86, gain: 3, gap: 0 }] };
const say = (t) => Object.entries(SAY).reduce((a, [x, y]) => a.replaceAll(`<en>${x}</en>`, `<en>${y}</en>`), t);
const parts = process.argv.slice(2);
const lines = JSON.parse(fs.readFileSync(`jobs/${SLUG}/script/lines.json`, 'utf8')).filter((l) => l.narration && (!parts.length || parts.some((p) => l.part.startsWith(p))));
fs.mkdirSync(raw, { recursive: true }); fs.mkdirSync(dst, { recursive: true });
const dur = (f) => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], { encoding: 'utf8' }));
const TRIM = 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse';
const speak = async (id, t, wav) => {
  const form = new FormData();
  for (const [k, v] of Object.entries({ text: say(t), mode: 'standard', normalize: 'off', emotion: 'storytelling', voice_id: VOICE, api_base: 'http://localhost:23333/v1', model_name: 'pnnbao-ump/VieNeu-TTS-v2' })) form.set(k, v);
  const r = await (await fetch(`${URL0}/api/synthesize`, { method: 'POST', body: form })).json();
  if (!r.ok) throw new Error(`${id}: ${r.error}`);
  if (r.result.used_voice !== VOICE) throw new Error(`${id}: sai giọng ${r.result.used_voice}`);
  const tags = (say(t).match(/<en>/g) ?? []).length, en = r.result.english;
  if (en.problems.length || en.phrases.length < tags) throw new Error(`${id}: thẻ <en> chưa được nhận: ${JSON.stringify(en)}`);
  fs.writeFileSync(wav, Buffer.from(await (await fetch(URL0 + r.result.audio_url)).arrayBuffer()));
};
// Thêm bớt câu làm đổi mã: tìm lại bản đọc cũ theo nội dung câu.
const bank = new Map(fs.readdirSync(raw).filter((f) => f.endsWith('.json')).flatMap((f) => { const w = `${raw}/${f.replace('.json', '.wav')}`, m = fs.readFileSync(`${raw}/${f}`, 'utf8'); return fs.existsSync(w) ? [[JSON.parse(m).key, { m, wav: fs.readFileSync(w) }]] : []; }));
for (const l of lines) {
  const ps = PIECES[l.id];
  if (ps) {
    const files = ps.map((_, i) => `${raw}/${l.id}-${i + 1}.wav`);
    for (const [i, p] of ps.entries()) if (!fs.existsSync(files[i])) await speak(l.id, p.t, files[i]);
    execFileSync('ffmpeg', ['-v', 'error', '-y', ...files.flatMap((f) => ['-i', f]), '-filter_complex', ps.map((p, i) => `[${i}]${TRIM},atempo=${p.tempo},volume=${p.gain}dB,apad=pad_dur=${p.gap}[p${i}]`).join(';') + ';' + ps.map((_, i) => `[p${i}]`).join('') + `concat=n=${ps.length}:v=0:a=1`, `${raw}/${l.id}.wav`]);
    l.tempo = 1; continue;
  }
  const key = crypto.createHash('sha1').update(say(l.speech) + VOICE).digest('hex').slice(0, 10), wav = `${raw}/${l.id}.wav`, meta = `${raw}/${l.id}.json`;
  if (fs.existsSync(wav) && fs.existsSync(meta) && JSON.parse(fs.readFileSync(meta)).key === key) continue;
  if (bank.has(key)) { fs.writeFileSync(wav, bank.get(key).wav); fs.writeFileSync(meta, bank.get(key).m); continue; }
  await speak(l.id, l.speech, `${raw}/tmp.wav`);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', `${raw}/tmp.wav`, '-af', TRIM, wav]);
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
fs.writeFileSync(tf, JSON.stringify(timing, null, 1) + '\n');
console.log(`${lines.length} câu, ${lines.reduce((a, l) => a + timing[l.id], 0).toFixed(1)} giây giọng, gain ${gain.toFixed(1)} dB`);
