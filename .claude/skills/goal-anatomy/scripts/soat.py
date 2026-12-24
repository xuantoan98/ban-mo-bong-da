#!/usr/bin/env python3
"""Soát máy trước khi giao. Chạy từ gốc dự án: .venv/bin/python soat.py <slug> <thư mục tạm D> <video.mp4>
Thoát mã 1 nếu còn lỗi. Chỉ bắt được lỗi máy đo được; vẫn phải tự xem hình theo references/production.md."""
import glob, os, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np
if len(sys.argv) != 4: sys.exit(__doc__)
slug, D, video = sys.argv[1], os.path.expanduser(sys.argv[2]), sys.argv[3]; J = f'jobs/{slug}'; loi, xem = [], []
out = lambda *c: subprocess.run(c, capture_output=True, text=True).stdout

# 1. Chữ nháp
if re.search(r'^const DRAFT = true', open(f'{J}/remotion/kit.tsx').read(), re.M): loi.append('kit.tsx còn DRAFT = true: video in dòng "BẢN NHÁP NỘI BỘ"')
if re.search(r'^(?!\s*(//|/?\*)).*Tư liệu trận đấu', ''.join(open(f).read() for f in glob.glob(f'{J}/remotion/*.tsx') if not f.endswith('Samples.tsx')), re.M): loi.append('Còn in dòng nguồn footage "Tư liệu trận đấu"')
moi = max(map(os.path.getmtime, glob.glob(f'{J}/remotion/*.ts*') + glob.glob(f'{J}/remotion/*.json')))
if moi > os.path.getmtime(video): loi.append('Mã cảnh mới hơn video: chưa render lại phần vừa sửa')

# 2. Thời lượng
d = [float(x) for x in out('ffprobe', '-v', 'error', '-show_entries', 'stream=duration', '-of', 'csv=p=0', video).split()]
if min(d) < 600: loi.append(f'Video chỉ dài {min(d):.1f} giây, cần ít nhất 600')
if max(d) - min(d) > .1: loi.append(f'Hình và tiếng lệch nhau: {d}')

# 3. Nhịp: không quá ba câu liền cùng nhãn (docs/dinh-huong.md mục 4)
r = [[c.strip() for c in l.split('|')] for l in open(f'{J}/script/voiceover.md') if re.match(r'\| (HK|SC)\d+', l)]; i = 0
while i < len(r):
    j = i
    while j < len(r) and r[j][3] == r[i][3]: j += 1
    if j - i > 3: loi.append(f'{j - i} câu liền cùng nhịp {r[i][3]}: {r[i][1]} tới {r[j - 1][1]}')
    i = j

# 4. Cảnh trống hoặc quá thưa: 0,006 là gần như chỉ có nền, 0,012 là chỉ có một hai nét
def thua(p):
    a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-threads', '1', '-i', p, '-an', '-vf', 'fps=10,scale=320:180', '-f', 'rawvideo', '-pix_fmt', 'gray', '-'], capture_output=True).stdout, np.uint8).reshape(-1, 180, 320).astype(np.int16)[:, :162]
    v = (np.abs(np.diff(a, axis=2))[:, 1:] + np.abs(np.diff(a, axis=1))[:, :, 1:] > 24).mean((1, 2)); kq = []
    for muc in (.006, .012):
        i = 0
        while i < len(v):
            j = i
            while j < len(v) and v[j] < muc: j += 1
            if j - i >= 5: kq.append((muc, f'{os.path.basename(p)} giây {i / 10:.1f}-{j / 10:.1f}'))
            i = max(j, i + 1)
    return kq
with ThreadPoolExecutor(3) as e:
    kq = [x for k in e.map(thua, sorted(glob.glob(f'{D}/part-*.mp4'))) for x in k]
trong = [t for m, t in kq if m == .006]; loi += [f'Cảnh trống: {t}' for t in trong]; xem += [f'Cảnh thưa, mở ra xem: {t}' for m, t in kq if m == .012 and t not in trong]

# 5. Footage trong git
g = [f for f in out('git', 'ls-files', '--cached', '--others', '--exclude-standard', J, f'public/jobs/{slug}').split('\n') if re.search(r'\.(mp4|mkv|mov|webm|jpe?g|png)$', f, re.I) and '/thumbnail/' not in f]
if g: loi.append(f'Footage hoặc hình trận đấu sẽ lọt vào git: {g[:5]}')

print('\n'.join(['LỖI: ' + x for x in loi] + ['XEM: ' + x for x in xem]) or 'Không có lỗi máy đo được'); sys.exit(bool(loi))
