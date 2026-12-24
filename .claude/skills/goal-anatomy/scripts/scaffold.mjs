#!/usr/bin/env node
// Tạo job mới cho một video "Giải phẫu bàn thắng", lấy khung kỹ thuật từ job mẫu Ronaldo 2018.
// Chạy từ gốc dự án:  node .claude/skills/goal-anatomy/scripts/scaffold.mjs "<cầu thủ, bàn thắng, đối thủ, năm>"
import fs from 'node:fs';
const REF = 'ronaldo-xe-dap-chong-nguoc-juventus-2018', topic = process.argv.slice(2).join(' ').trim(), src = `jobs/${REF}`;
const slug = topic.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60).replace(/-$/, ''), dst = `jobs/${slug}`;
const die = (m) => { console.error(m); process.exit(1); };
if (!slug) die('Cách dùng: scaffold.mjs "<cầu thủ, bàn thắng, đối thủ, năm>"');
if (!fs.existsSync(src)) die(`Thiếu job mẫu ${src}, hoặc không chạy từ gốc dự án`);
if (fs.existsSync(dst)) die(`${dst} đã có, không ghi đè`);
const read = (f) => fs.readFileSync(`${src}/${f}`, 'utf8').replaceAll(REF, slug).replaceAll('/f2/', '/clip/');
const write = (f, s) => { fs.mkdirSync(`${dst}/${f}`.replace(/\/[^/]*$/, ''), { recursive: true }); fs.writeFileSync(`${dst}/${f}`, s); };
/** Thay đúng một chỗ; job mẫu đổi làm lệch chỗ thay thì báo lỗi thay vì sinh file sai. */
const sub = (s, rules) => rules.reduce((a, [x, y]) => { const n = x instanceof RegExp ? (a.match(new RegExp(x.source, 'g' + x.flags)) ?? []).length : a.split(x).length - 1; if (n !== 1) die(`Job mẫu đã thay đổi, tìm thấy ${n} chỗ: ${x}`); return a.replace(x, () => y); }, s);

const row = (t, beat, pause, vis = '', ev = '', src = '') => `(${JSON.stringify(t)}, "${beat}", ${pause}, ${JSON.stringify(vis)}, ${JSON.stringify(ev)}, "${src}"),`;
const S = `S = [
("1. Hook", "Câu hỏi trọng tâm", [
${row('Câu gọi tên cầu thủ, có cảm xúc.', 'Nhấn', '.35', 'Khoảnh khắc chạm bóng, dừng hình')}
${row('Hãy nhìn pha bóng này, và cảm nhận.', 'Nhẹ', '.15', 'Trở về đầu pha bóng')}
${row('...', 'Lặng', '8.2', 'Trọn bàn thắng tốc độ thật, bóng trong lưới, ăn mừng')}
${row('Khoan. Tua lại. Dừng ở đây.', 'Lặng', '.7', 'Tua ngược, dừng hình')}
${row('Chỉ vào điều vô lý, rồi đặt câu hỏi.', 'Nhấn', '.5', 'Bằng chứng của điều vô lý')}
${row('Hãy cùng Giải Phẫu Bàn Thắng, đưa siêu phẩm này lên bàn mổ nhé.', 'Nhẹ', '.5', 'Khung hình thành tấm ảnh trên bàn giải phẫu')}
]),
("2. Lời dẫn", "Câu hỏi đang mở", [
${row('Bối cảnh vừa đủ.', 'Nhẹ', '.35')}
]),
("3a. Lớp một", "Câu hỏi đang mở", [
${row('Lớp giải phẫu đầu tiên.', 'Nhẹ', '.35')}
]),
("3b. Lớp hai", "Câu hỏi đang mở", [
${row('Lớp giải phẫu thứ hai.', 'Nhẹ', '.35')}
]),
("3c. Lớp ba", "Câu hỏi đang mở", [
${row('Lớp giải phẫu thứ ba.', 'Nhẹ', '.35')}
]),
("4. Kết", "Trả lời câu hỏi ở hook", [
${row('Trả lời thẳng câu hỏi ở hook.', 'Nhấn', '1.2')}
]),
("5. Liên hệ", "Nguyên lý này còn ở đâu quanh ta?", [
${row('Hẹn gặp lại.', 'Nhẹ', '1.0', 'Màn kết kênh')}
]),
]
NEW = {}
RATE =`;
write('script/build-script.py', sub(read('script/build-script.py'), [
  [/S = \[\n[\s\S]*?\n\]\nNEW = .*\nRATE =/, S],
  [/0\.0, 7 {2}#.*/, '0.0, 0  # hook dùng mã HK, phần sau dùng SC: sửa hook không làm lệch các mã sau'],
  [/head = f"""[\s\S]*?- \*\*Thời lượng/, 'head = f"""# Kịch bản: [tên video]\n\n[Bàn thắng, trận, ngày]. Giọng Trúc Ly, tốc độ chung {BASE}.\n\n- **Thời lượng'],
  [/- \*\*Câu hỏi:\*\*.*\n- \*\*Trả lời:\*\*.*/, '- **Câu hỏi:** [điền]\n- **Trả lời:** [điền]'],
]));
write('audio/make-voice.mjs', sub(read('audio/make-voice.mjs'), [[/\/\/ Kịch bản đã bọc.*\nconst SAY = .*;/, "// Tên không phải tiếng Anh, đọc kiểu Anh bị sai: viết lại theo âm gần đúng, ví dụ { 'Buffon': 'Boo fawn' }.\nconst SAY = {};"]]));
write('remotion/timeline.ts', sub(read('remotion/timeline.ts'), [
  [/const LEADS: \[string, string, number\]\[\] = .*;/, "const LEADS: [string, string, number][] = [['Hook', '1.', 0.3], ['Intro', '2.', 0.5], ['LayerA', '3a.', 0.7], ['LayerB', '3b.', 0.7], ['LayerC', '3c.', 0.7], ['End', '4.', 0.8], ['Life', '5.', 0.8]];"],
  [/const by = .*\n.*\n/, 'export const part = (k: string) => PARTS.find((p) => p.key === k)!;\n'],
]));
write('remotion/kit.tsx', sub(read('remotion/kit.tsx'), [
  [/\/\*\* Dòng "BẢN NHÁP.*\nconst DRAFT = false;/, '/** Dòng "BẢN NHÁP NỘI BỘ": người dùng không muốn có trên video, chỉ bật khi được yêu cầu. */\nconst DRAFT = false;'],
  [/'Tư liệu trận đấu[^']*'/, "''"], // người dùng không muốn dòng ghi tư liệu trên hình
  ["import ds from './desciglio.json';\n", ''], ['export const DS = ds as unknown as P2[];\n', ''], [', dáng De Sciglio ở khung 357', ''],
  ['/** Mỗi màu một vai: vàng = chân trái, xanh = chân phải, đỏ cam = lực từ mặt đất. */', '/** Mỗi màu một vai suốt video; ghi vai của từng màu vào 01-brief.md. */'],
  [" : 'Tư liệu trận đấu: UEFA')}", " : '')}"], // không in dòng nguồn footage lên video
  ['/ 12`', '/ 3`'], // số lớp giải phẫu, sửa theo video
  ['type Out =', 'const KEYS = Object.keys(outline).map(Number), FIRST = Math.min(...KEYS), LAST = Math.max(...KEYS); // khoảng khung hình có đường bao\ntype Out ='],
]).replaceAll('330, 367', 'FIRST, LAST'));
write('remotion/make-music.py', sub(read('remotion/make-music.py'), [
  ['DUCK_DB, OPEN_DB =', 'KICK, GOAL = 32, 58  # khung hình tính từ đầu câu HK03: chân chạm bóng, bóng vào lưới. ĐO LẠI theo footage\nSILENT = []         # thêm mã câu cần tắt nhạc sau khi đọc; câu có nhãn "Lặng" tự tắt\nDUCK_DB, OPEN_DB ='],
  [/,\n +"Cast":[\s\S]*?\)\}\n/, '}\n'], ['"Height":', '"LayerA":'], ['"Paradox":', '"LayerB":'], ['"Leg":', '"LayerC":'], ['MIX[p][i]', 'MIX.get(p, MIX["LayerA"])[i]'],
  ['32 / FPS', 'KICK / FPS'], ['58 / FPS', 'GOAL / FPS'],
  [/\(C\["SC032"\]\[1\][\s\S]*?\]: g\[/, '*[(C[l["id"]][1], C[l["id"]][2]) for l in L if l["id"] in SILENT or (l["beat"] == "Lặng" and l["narration"] and l["id"][:2] != "HK")]]: g['],
]));
for (const f of ['make-sfx.mjs', 'trace-outline.py', 'track-ball.py', 'index.ts']) write(`remotion/${f}`, read(`remotion/${f}`));
write('remotion/check.sh', sub(read('remotion/check.sh'), [['grep ronaldo', `grep ${slug}`]]));
// Dữ liệu tạm một khung hình, để kiểm tra kiểu và xem nháp trước khi đo footage.
const box = [[900, 500], [1100, 500], [1100, 640], [900, 640]];
write('remotion/outline.json', JSON.stringify({ 0: { body: box, left: box, right: box, L: box, R: box, hip: [1000, 570] } }));
write('remotion/ball.json', JSON.stringify({ ball: { 0: [1000, 400] }, pan: { 0: [0, 0] } }));
write('remotion/Draft.tsx', `import React from 'react';
import { useCurrentFrame } from 'remotion';
import { T } from '../../cu-sut-phat-roberto-carlos-1997/remotion/field';
import lines from '../script/lines.json';
import { C, Studio } from './kit';
import type { Part } from './timeline';

const wrap = (s: string, n = 46) => s.split(' ').reduce<string[]>((a, w) => { const l = a[a.length - 1]; if ((l + ' ' + w).length > n) a.push(w); else a[a.length - 1] = (l + ' ' + w).trim(); return a; }, ['']);
/** Bảng nháp: chữ của câu đang đọc và hình dự kiến, đúng thời lượng thật. Thay dần bằng cảnh thật trong Root.tsx. */
export const Draft: React.FC<{ p: Part }> = ({ p }) => {
  const f = useCurrentFrame(), c = [...p.cues].reverse().find((q) => f >= q.from) ?? p.cues[0], l = lines.find((q) => q.id === c.id)!;
  return <Studio><T x={120} y={150} size={40} weight={800} color={C.left}>{\`\${c.id} · \${l.part} · \${l.beat}\`}</T>{wrap(l.narration || '(không lời)').map((t, i) => <T key={i} x={120} y={330 + i * 86} size={66} weight={800}>{t}</T>)}{wrap(\`\${l.visual}. \${l.evidence}\`, 90).map((t, i) => <T key={i} x={120} y={900 + i * 46} size={34} color={C.chalkDim}>{t}</T>)}</Studio>;
};
`);
write('remotion/Root.tsx', `import React from 'react';
import { AbsoluteFill, Audio, Composition, Sequence, staticFile } from 'remotion';
import { ensureChannelFonts } from '../../../src/fonts';
import { Draft } from './Draft';
import { C, Voice } from './kit';
import { FPS, PARTS, SLUG, TOTAL, type Part } from './timeline';

ensureChannelFonts();
/** Mỗi phần: [hình, tiếng]. Có cảnh thật thì khai ở đây, ví dụ Hook: [Hook, HookAudio]; chưa có thì dùng bảng nháp. */
const VIEW: Record<string, [React.FC, React.FC]> = {};
const V: React.FC<{ p: Part }> = ({ p }) => { const X = VIEW[p.key]?.[0]; return X ? <X /> : <Draft p={p} />; };
const A: React.FC<{ p: Part }> = ({ p }) => { const X = VIEW[p.key]?.[1]; return X ? <X /> : <Voice cues={p.cues} />; };
const seq = (X: React.FC<{ p: Part }>) => PARTS.map((p) => <Sequence key={p.key} from={p.at} durationInFrames={p.dur} name={p.key}><X p={p} /></Sequence>);
const Sound: React.FC = () => <><Audio src={staticFile(\`jobs/\${SLUG}/audio/music.wav\`)} />{seq(A)}</>;
const Full: React.FC = () => <AbsoluteFill style={{ background: C.night }}><Sound />{seq(V)}</AbsoluteFill>;
const size = { width: 1920, height: 1080, fps: FPS };
export const Root: React.FC = () => <><Composition id="Full" component={Full} {...size} durationInFrames={TOTAL} /><Composition id="Sound" component={Sound} {...size} durationInFrames={TOTAL} />{PARTS.map((p) => <Composition key={p.key} id={p.key} component={V as React.FC} defaultProps={{ p } as object} {...size} durationInFrames={p.dur} />)}</>;
`);
write('01-brief.md', `# Video Brief

- **Bàn thắng:** ${topic}
- **Thời lượng bắt buộc:** ít nhất 10 phút cho toàn tập, bám sát pha bóng, kiểm tra lại sau khi tạo giọng.
- **Câu hỏi trọng tâm:** Vì sao ... mà lại ...?
- **Trả lời ngắn:** [điền]
- **Điều lần đầu xem hay bỏ lỡ:** [điền]
- **Vai của màu:** vàng = ..., xanh nhạt = ..., đỏ cam = ...
- **Footage và quyền sử dụng:** [điền]
- **Bản đồ khung hình:** [cảnh, từ khung nào tới khung nào, khung chạm bóng]
`);
write('research/fact-check.md', '# Kiểm chứng\n\n| Dữ kiện | Kết luận | Nguồn |\n|---|---|---|\n');
write('research/source-ledger.csv', read('research/source-ledger.csv').split('\n')[0] + '\n');
fs.mkdirSync(`${dst}/assets`, { recursive: true });
console.log(`Đã tạo ${dst}. Đặt footage vào ${dst}/assets/ (đã được .gitignore loại khỏi git).`);
