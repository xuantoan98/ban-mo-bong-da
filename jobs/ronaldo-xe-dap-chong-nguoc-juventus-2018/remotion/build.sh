#!/usr/bin/env bash
# Render từng phần rồi ghép. Dùng: build.sh <thư mục tạm> <tỉ lệ> <phần...>   (bỏ trống phần = tất cả)
set -e; O=$1; S=$2; shift 2; P=${*:-Hook Intro Height Paradox Leg Whip Timing End Life}
printf '%s\n' $P | xargs -P 3 -I{} npx remotion render "$O/bundle" {} "$O/part-{}.mp4" --muted --scale=$S --crf=18 --concurrency=2 --log=error
