#!/usr/bin/env node
// Tạo file thumbnail nháp cho một job. Chạy từ gốc dự án: node .claude/skills/goal-thumbnail/scripts/new.mjs <slug>
import fs from 'node:fs';
const slug = process.argv[2], die = (m) => { console.error(m); process.exit(1); };
if (!slug || !fs.existsSync(`jobs/${slug}`)) die('Cách dùng: new.mjs <slug>, slug là tên thư mục có sẵn trong jobs/');
const out = `jobs/${slug}/thumbnail/thumbnail.tsx`, pub = `public/jobs/${slug}`;
if (fs.existsSync(out)) die(`${out} đã có, không ghi đè`);
const jpgs = (d) => fs.readdirSync(`${pub}/${d}`).filter((f) => /^\d{4}\.jpg$/.test(f)).sort();
const clip = (fs.existsSync(pub) ? fs.readdirSync(pub) : []).find((d) => fs.statSync(`${pub}/${d}`).isDirectory() && jpgs(d).length);
if (!clip) die(`Chưa có khung hình 0000.jpg trong ${pub}/`);
fs.mkdirSync(`jobs/${slug}/thumbnail`, { recursive: true }); fs.mkdirSync(`${pub}/thumb`, { recursive: true });
fs.writeFileSync(out, `import { registerRoot } from 'remotion';
import { thumbnail } from '../../../src/Thumbnail';

// Nghĩa của từng mục: src/Thumbnail.tsx. Mẫu đã duyệt: jobs/wayne-rooney-hai-cai-lech-manchester-city-2011/thumbnail/thumbnail.tsx
registerRoot(thumbnail({
  slug: '${slug}',
  clip: '${clip}',
  line1: 'ĐIỀU VÔ LÝ MÀ',
  line2: 'KẾT QUẢ???',
  scene: { frame: ${parseInt(jpgs(clip)[0])}, zoom: 0.92, at: [960, 540], to: [480, 700], path: [], marks: [] },
  // hero: { file: 'hero.png', left: 862, top: -28, width: 1112 },
  // second: { frame: 0, zoom: 1.6, at: [960, 540], to: [1752, 300], from: 1580 },
  // inset: { frame: 0, zoom: 0.64, at: [960, 540] },
}));
`);
console.log(`Đã tạo ${out}, khung hình ở ${pub}/${clip}/. Ảnh chân dung đặt vào ${pub}/thumb/`);
