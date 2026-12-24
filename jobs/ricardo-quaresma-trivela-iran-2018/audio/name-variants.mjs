// Các cách đọc tên Quaresma để người dùng chọn. Chạy: node jobs/<slug>/audio/name-variants.mjs
import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
const U = 'http://127.0.0.1:8787', VOICE = 'Trúc Ly', dst = 'jobs/ricardo-quaresma-trivela-iran-2018/render/mau/ten';
const V = { A: 'Kwah rehzh mah', B: 'Kwa resh ma', C: 'Kwah res mah', D: 'Quaresma', E: 'Kwah rezh muh', F: 'Kuah rez mah' };
fs.mkdirSync(dst, { recursive: true });
const go = async (id, name) => {
  const form = new FormData(); for (const [k, v] of Object.entries({ text: `<en>${name}</en>! Siêu phẩm của số hai mươi.`, mode: 'standard', normalize: 'off', emotion: 'storytelling', voice_id: VOICE, api_base: 'http://localhost:23333/v1', model_name: 'pnnbao-ump/VieNeu-TTS-v2' })) form.set(k, v);
  const r = await (await fetch(`${U}/api/synthesize`, { method: 'POST', body: form })).json(); if (!r.ok) throw new Error(id + r.error);
  fs.writeFileSync(`${dst}/tmp-${id}.wav`, Buffer.from(await (await fetch(U + r.result.audio_url)).arrayBuffer()));
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', `${dst}/tmp-${id}.wav`, '-af', 'atempo=1.1,apad=pad_dur=0.5', '-ar', '48000', '-ac', '1', `${dst}/${id}.wav`]); fs.rmSync(`${dst}/tmp-${id}.wav`);
  console.log(id, name, JSON.stringify(r.result.english ?? {}).slice(0, 300));
};
for (const [id, n] of Object.entries(V)) await go(id, n);
