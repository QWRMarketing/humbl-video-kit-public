#!/bin/bash
# Render a project and apply the HUMBL finish: RGB fringe, crisp sharpen, halftone dot screen, -14 LUFS.
# usage: tools/finish.sh <slug>
# GAIN (default 1.05): the user wants reels ~5% louder than -14 LUFS; a limiter holds peaks under -1.2 dB.
set -e
cd "$(dirname "$0")/.."
P=public/projects/$1
GAIN=${GAIN:-1.05}
mkdir -p out
# own port: another Remotion project serving on :3000 hijacks asset requests (404s from its bundle)
[ -n "$SKIP_RENDER" ] || npx remotion render Reel "$P/raw.mp4" --props="$P/plan.json" --port=${PORT:-$((3400 + RANDOM % 500))} --log=error
ffmpeg -v error -y -i "$P/raw.mp4" -i tools/dots.png -filter_complex \
 "[0:v]eq=contrast=1.05:saturation=1.08,rgbashift=rh=-1:bh=1,unsharp=5:5:0.5,format=gbrp[v];[1:v]format=gbrp[d];[v][d]blend=all_mode=multiply,format=yuv420p[o]" \
 -map "[o]" -map 0:a -c:v libx264 -crf 17 -preset slow -c:a aac -b:a 256k -af "loudnorm=I=-14:TP=-1.5:LRA=7,volume=$GAIN,alimiter=limit=0.86:level=disabled" \
 -movflags +faststart "out/$1.mp4"
echo "out/$1.mp4"
