// Giọng cho các mẫu hook (chưa phải lời chính thức). Chạy: node jobs/<slug>/audio/sample-voice.mjs
import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
const SLUG = 'james-rodriguez-vo-le-xoay-nguoi-uruguay-2014', VOICE = 'Trúc Ly', U = 'http://127.0.0.1:8787', dst = `public/jobs/${SLUG}/audio/sample`;
// "James" của người Colombia đọc gần như "Ha-mét"
const L = { sieu: ['Siêu phẩm, của số mười!', 0.95], ten: ['<en>Hah mess</en> ơi!', 0.92], cau: ['Sau gáy anh, có mắt à?', 0.95], nhin: ['Hãy nhìn pha bóng này, và cảm nhận.', 1.0], khoan: ['Khoan. Tua lại.', 0.92], bong: ['Nhìn quả bóng.', 0.95], chan: ['Rồi nhìn chân trái của anh.', 1.0] };
fs.mkdirSync(dst, { recursive: true }); const only = process.argv.slice(2), tf = `jobs/${SLUG}/remotion/sample-timing.json`, T = only.length ? JSON.parse(fs.readFileSync(tf)) : {}; // kèm mã câu thì chỉ tạo lại câu đó
for (const [id, [text, tempo]] of Object.entries(L).filter(([k]) => !only.length || only.includes(k))) {
  const form = new FormData(); for (const [k, v] of Object.entries({ text, mode: 'standard', normalize: 'off', emotion: 'storytelling', voice_id: VOICE, api_base: 'http://localhost:23333/v1', model_name: 'pnnbao-ump/VieNeu-TTS-v2' })) form.set(k, v);
  const r = await (await fetch(`${U}/api/synthesize`, { method: 'POST', body: form })).json(); if (!r.ok || r.result.used_voice !== VOICE) throw new Error(`${id}: ${r.error ?? 'sai giọng'}`);
  fs.writeFileSync(`${dst}/tmp.wav`, Buffer.from(await (await fetch(U + r.result.audio_url)).arrayBuffer()));
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', `${dst}/tmp.wav`, '-af', `silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,atempo=${tempo},speechnorm=p=0.8,alimiter=limit=0.85:level=false`, '-ar', '48000', `${dst}/${id}.wav`]);
  T[id] = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', `${dst}/${id}.wav`], { encoding: 'utf8' }));
}
fs.rmSync(`${dst}/tmp.wav`); fs.writeFileSync(`jobs/${SLUG}/remotion/sample-timing.json`, JSON.stringify(T, null, 1) + '\n'); console.log(T);
