#!/usr/bin/env bash
# Generate ONE image through your own ChatGPT account (Codex CLI, "Sign in with ChatGPT": no API key, uses your plan's limits).
# Setup once:  npm i -g @openai/codex ; codex login ; codex features list   (image_generation must be true)
# Usage:       scripts/gpt_image.sh <out.png> "<what to draw>" ["<shared look line>"] [--transparent] [--aspect 9:16]
# Rules (CLAUDE.md 4b, GUARDRAILS section 6): never a real, named person or a real event, document, product or logo shown as real;
# no text in the image; every result goes through the house treatment before it is used; log the prompt in the film's credits.
set -euo pipefail
OUT="$(realpath -m "$1")"; PROMPT="$2"; shift 2
LOOK="archival editorial print look, soft studio light, muted cool tones, fine film grain"
BG="a plain, even studio background"; ASPECT="1:1"
MODEL="${GPT_IMAGE_AGENT_MODEL:-gpt-6.2-sol}"   # the model that runs the request; list yours in ~/.codex/models_cache.json
while [ $# -gt 0 ]; do case "$1" in
  --transparent) BG="fully transparent (real alpha channel), subject cleanly isolated";;
  --aspect) ASPECT="$2"; shift;;
  *) LOOK="$1";; esac; shift; done
WORK="$(dirname "$OUT")/.gptwork-$$"; mkdir -p "$WORK"
WIN="$(cygpath -w "$WORK" 2>/dev/null || echo "$WORK")"
codex exec --skip-git-repo-check -s workspace-write -m "$MODEL" -C "$WIN" "Use your built-in image_gen tool to generate exactly ONE image from the spec below. Then copy the generated PNG to $WIN/result.png (overwrite if present) and print that path. Do not write any other files.

Asset type: one layer for a motion-design film (aspect $ASPECT); it is part of a composite, not a finished poster.
Primary request: $PROMPT
Shared look: $LOOK
Background: $BG
Constraints: no text, letters, numbers, logos, watermarks or signatures anywhere in the image. Do not depict any real, identifiable person." >/dev/null 2>"$WORK/log.txt" || { tail -3 "$WORK/log.txt"; exit 1; }
[ -f "$WORK/result.png" ] || { echo "no image came back; see $WORK/log.txt"; exit 1; }
mv "$WORK/result.png" "$OUT"; rm -rf "$WORK"
printf '%s\t%s\t%s\n' "$(date +%F)" "$(basename "$OUT")" "$PROMPT | $LOOK" >> "$(dirname "$OUT")/GENERATED.tsv"
echo "$OUT"
