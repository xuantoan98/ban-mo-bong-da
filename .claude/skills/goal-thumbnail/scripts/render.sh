#!/usr/bin/env bash
# Xuất thumbnail 1280×720 và bản xem ở cỡ điện thoại. Chạy từ gốc dự án: render.sh <slug>
set -euo pipefail
S=${1:?Cách dùng: render.sh <slug>}; T=jobs/$S/thumbnail; [ -f "$T/thumbnail.tsx" ] || { echo "Thiếu $T/thumbnail.tsx, chạy new.mjs trước"; exit 1; }
# Không dùng /tmp: thư mục đó có hạn mức nhỏ trên máy này
mkdir -p "$HOME/.cache"; W=$(mktemp -d "$HOME/.cache/gpbt-thumb.XXXXXX"); trap 'rm -rf "$W"' EXIT; mkdir "$W/tmp"; export TMPDIR=$W/tmp
npx remotion bundle "$T/thumbnail.tsx" --out-dir="$W/b" --log=error >/dev/null
npx remotion still "$W/b" Thumbnail "$T/thumbnail.jpg" --image-format=jpeg --jpeg-quality=93 --scale=0.66667 --log=error
ffmpeg -v error -y -i "$T/thumbnail.jpg" -vf "scale=246:-2,pad=286:178:20:20:white" -frames:v 1 "$T/co-dien-thoai.png"
B=$(stat -c %s "$T/thumbnail.jpg"); [ "$B" -lt 2000000 ] || { echo "Ảnh nặng $B byte, vượt 2 MB của YouTube"; exit 1; }
echo "Xong: $T/thumbnail.jpg ($((B/1024)) KB), $T/co-dien-thoai.png"
