#!/usr/bin/env bash
# Render các phần, dựng tiếng, ghép và kiểm tra. Chạy từ gốc repo.
#   assemble.sh <slug> <thư mục tạm> <tên file> [all | none | Hook Intro ...]
# Chỉ kê những phần vừa đổi hình; các phần khác dùng lại part-*.mp4 trong thư mục tạm. "none": chỉ thay tiếng.
set -euo pipefail
SLUG=$1; D=$2; NAME=$3; shift 3; J=jobs/$SLUG/remotion; O=jobs/$SLUG/render/$NAME.mp4; mkdir -p "$D" "$(dirname "$O")"
abs() { if command -v cygpath >/dev/null; then cygpath -am "$1"; else realpath "$1"; fi; }  # ffmpeg trên Windows không hiểu /c/...
ALL=$(grep -oE "\['[A-Za-z]+', '[0-9]" "$J/timeline.ts" | cut -d"'" -f2)
RENDER=${RENDER:---crf=18 --concurrency=3}  # máy chậm: RENDER="--crf=17 --x264-preset=veryfast --concurrency=4"; mọi phần phải cùng một thiết lập
P=${*:-all}; [ "$P" = all ] && P=$ALL; [ "$P" = none ] && P=
bash "$J/check.sh" && { echo "Lỗi kiểu, dừng."; exit 1; }
npx remotion bundle "$J/index.ts" --out-dir="$D/bundle" --log=error >/dev/null
npx remotion render "$D/bundle" Sound "$D/sound.wav" --concurrency=2 --log=error & S=$!
[ -z "$P" ] || printf '%s\n' $P | xargs -P 2 -I{} npx remotion render "$D/bundle" {} "$D/part-{}.mp4" --muted $RENDER --log=error
wait $S
for p in $ALL; do [ -f "$D/part-$p.mp4" ] || { echo "Thiếu $D/part-$p.mp4: thêm $p vào lệnh"; exit 1; }; echo "file '$(abs "$D/part-$p.mp4")'"; done > "$D/list.txt"
I=$(ffmpeg -hide_banner -nostats -i "$D/sound.wav" -af ebur128 -f null - 2>&1 | grep -E '^ +I:' | grep -oE '\-[0-9.]+')
# Bù một mức cố định rồi chặn đỉnh. Không dùng loudnorm: nó làm phẳng đoạn nhạc bùng nổ.
G=$(python3 -c "print(round(-15-($I),2))")
ffmpeg -v error -y -f concat -safe 0 -i "$D/list.txt" -i "$D/sound.wav" -map 0:v -map 1:a -c:v copy -af "volume=${G}dB,aresample=192000,alimiter=limit=0.8:level=false,aresample=48000" -c:a aac -b:a 256k -movflags +faststart "$O"
echo "== $O (hai thời lượng phải bằng nhau; mức khoảng -15 LUFS, đỉnh dưới -1 dBFS; không có black_start ngoài ý muốn)"
ffprobe -v error -show_entries stream=codec_type,duration -of csv=p=0 "$O"
ffmpeg -hide_banner -nostats -i "$O" -vn -af ebur128=peak=true -f null - 2>&1 | grep -E '^ +(I|Peak):' &
{ ffmpeg -hide_banner -nostats -i "$O" -an -vf scale=480:-1,blackdetect=d=0.3 -f null - 2>&1 | grep -o 'black_start.*' || true; } &
ffmpeg -v error -y -i "$O" -vf "fps=1/6,scale=384:-1,drawtext=fontfile=public/fonts/NotoSans-Variable.ttf:text='%{pts\:hms}':x=6:y=6:fontsize=20:fontcolor=red:box=1:boxcolor=white,tile=6x9" -frames:v 1 "$D/contact.png" & wait
echo "Bảng hình để soát: $D/contact.png"
