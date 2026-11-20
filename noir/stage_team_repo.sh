#!/usr/bin/env bash
# Stage EVERYTHING the team needs to reproduce the HUMBL house look into C:/Users/Asus/humbl-video-kit.
# Included: our skills (full copies), the render engine and templates, the Edo reel machine's text/skills, the Film 4 pipeline,
# the Kino project source, style studies, fonts we may redistribute, and the CC0 texture/icon kit.
# Never included: footage, renders, audio (incl. all SFX/music), previews, node_modules, secrets, machine-specific files.
# The hand-written docs (README.md, CLAUDE.md, TEAM_SETUP.md, docs/, .gitignore, .mcp.json.example) are NOT touched here.
set -euo pipefail
OUT="C:/Users/Asus/humbl-video-kit"
SRC="C:/Users/Asus/docu-reel"
KINO="C:/Users/Asus/.kino/Projects.nosync/zClfncEGA3"
SK="C:/Users/Asus/.claude/skills"
EDO="C:/Users/Asus/Downloads/edo growth"
rm -rf "$OUT/noir" "$OUT/film4" "$OUT/kino" "$OUT/skills" "$OUT/engine" "$OUT/styles" "$OUT/study" "$OUT/edo" "$OUT/assets/fonts"
mkdir -p "$OUT"/{noir,kino/film4/plan,skills,engine,styles,study,edo,assets/fonts}

copy_tree() { # copy_tree <src> <dst> [tar --exclude args...]
  local s="$1" d="$2"; shift 2; mkdir -p "$d"
  tar -C "$s" --exclude=node_modules --exclude=.git --exclude=__pycache__ --exclude=.cache "$@" -cf - . | tar -C "$d" -xf -
}

# 1. skills: full copies (third-party ones keep their own LICENSE files); motionmaxxing is the working tree WITH our house pack
for s in motionmaxxing docu-reel humbl-voice-videos anticipation-script-humbl-voice stock-picker music-production earshot real-sound; do
  copy_tree "$SK/$s" "$OUT/skills/$s"
done

copy_tree "C:/Users/Asus/tools/rea-video/skills/rea-video" "$OUT/skills/rea-video"   # video reverse-engineering skill (Apache-2.0)
cp "C:/Users/Asus/tools/rea-video/LICENSE" "C:/Users/Asus/tools/rea-video/NOTICE" "$OUT/skills/rea-video/"
rm -rf "$OUT/skills/motionmaxxing/docs/media"

# 1b. taste layer (all MIT): text only, no demo media, no vendored node_modules
RS="$SRC/research"
copy_text() { # copy_text <src> <dst>: code and docs only
  local s="$1" d="$2"; mkdir -p "$d"
  ( cd "$s" && find . -type f \( -name "*.md" -o -name "*.json" -o -name "*.js" -o -name "*.mjs" -o -name "*.ts" -o -name "*.tsx" -o -name "*.py" -o -name "*.sh" -o -name "*.css" -o -name "*.html" -o -name "*.txt" -o -name "*.yml" -o -name "*.yaml" -o -name "*.glsl" -o -name "LICENSE*" \)       -not -path "*/node_modules/*" -not -path "*/.git/*" -not -path "*/vendor/*" -size -400k -print0 | xargs -0 cp --parents -t "$d" )
}
copy_text "$RS/taste-skill/skills/taste-skill" "$OUT/skills/design-taste-frontend"; cp "$RS/taste-skill/LICENSE" "$OUT/skills/design-taste-frontend/"
copy_text "$RS/video-director/skills/video-director" "$OUT/skills/video-director"; cp "$RS/video-director/LICENSE" "$OUT/skills/video-director/"
copy_tree "$SK/voice-and-captions" "$OUT/skills/voice-and-captions"
copy_tree "C:/Users/Asus/tools/skills-src/image-prompt-builder" "$OUT/skills/image-prompt-builder"   # the owner's prompt formula skill
rm -rf "$OUT/skills-optional"; mkdir -p "$OUT/skills-optional"
copy_text "$RS/design-taste/skills" "$OUT/skills-optional/design-taste"; cp "$RS/design-taste/LICENSE" "$OUT/skills-optional/design-taste/"
mkdir -p "$OUT/docs/research" && cp "$RS/DIGEST.md" "$RS/DIGEST2.md" "$OUT/docs/research/"
# the house motion skill: our SKILL.md and taste guide, bundled with the guardrails, digests and owner references it reads
HM="$OUT/skills/humbl-motion"; copy_tree "C:/Users/Asus/tools/skills-src/humbl-motion" "$HM"
cp "$SK/motionmaxxing/house/humbl/GUARDRAILS.md" "$HM/references/guardrails.md"
cp "$RS/DIGEST.md" "$HM/references/digest-video.md"; cp "$RS/DIGEST2.md" "$HM/references/digest-ui.md"
cat "$OUT"/docs/references/owner_refs_*.md > "$HM/references/owner-refs.md" 2>/dev/null || true   # upstream's demo videos (other brands' footage): not needed to run the skill

# 2. render engine (Remotion project, templates, tools, CC0 kit). No footage, renders, previews or SFX audio.
copy_tree "$SRC/engine" "$OUT/engine" --exclude=./public --exclude=./out --exclude=./kprev --exclude=./kit/sfx --exclude=./kino-render/out
mkdir -p "$OUT/engine/kit/sfx"
printf '%s\n' "SFX audio is not stored here (Artlist licence: use inside your own videos, do not redistribute)." \
  "Download the files listed in ../CREDITS.md from your own Artlist plan into this folder." > "$OUT/engine/kit/sfx/README.md"

# 3. fonts we may redistribute (TeX Gyre Heros: GUST Font License; Instrument Serif: SIL OFL). Akira Expanded is NOT included.
cp "$SRC/engine/public/fonts/"texgyreheros-*.otf "$OUT/assets/fonts/"
cp "C:/Users/Asus/tools/fonts/InstrumentSerif-Italic.ttf" "$OUT/assets/fonts/"

# 4. the Edo reel machine: its project skills, house docs and tooling (text only, no reels)
cd "$EDO"
find . -type f \( -name "*.md" -o -name "*.py" -o -name "*.mjs" -o -name "*.json" -o -name "*.ts" -o -name "*.tsx" -o -name "*.txt" -o -name "*.sh" -o -name "*.yml" \) \
  -not -path "./reels/*" -not -path "*/node_modules/*" -not -path "./edo-growth-reels/*" -size -300k -print0 | xargs -0 cp --parents -t "$OUT/edo" 2>/dev/null || true

# 5. film 4 pipeline (scripts, scene pages, notes, small data). No runtime copies, no event dumps, no candidate boards.
cd "$SRC/noir"
find film4 FRAMEWORK.md tools -type f \( -name "*.md" -o -name "*.txt" -o -name "*.py" -o -name "*.mjs" -o -name "*.html" \) \
  -not -path "*/runtime/*" -not -path "*/node_modules/*" -not -path "*/frames*/*" -not -path "*/stills*/*" -not -path "*/work/*" \
  -not -path "*/cut/*" -not -path "*/fcands/*" -not -path "*/cands/*" -not -name "rms.txt" -size -300k -print0 | xargs -0 cp --parents -t "$OUT/noir"
cp --parents film4/audio/captions_v4.json film4/audio/words_v3.json film4/audio/retime_anchors.json film4/audio/score/cues.json "$OUT/noir" 2>/dev/null || true
cp "$SRC/noir/stage_team_repo.sh" "$OUT/noir/"

# 6. the Kino project itself (composition, kit, plan notes; backups and media excluded)
cp "$KINO/App.tsx" "$KINO/founded.tsx" "$KINO/style.ts" "$OUT/kino/film4/"
for f in STYLE_KIT.md SOURCING_NOTES.md PICTURE_DONE.md MOTION_BRIEF_metered.md HOOK_BRIEF_short.md MUSIC_NOTES_odysseus.md FOOTAGE_PLAN.md; do
  [ -f "$KINO/plan/$f" ] && cp "$KINO/plan/$f" "$OUT/kino/film4/plan/"
done

# 7. style references and studies (text only)
cp "$SRC/founded-reels/STYLE.md" "$OUT/styles/FOUNDED_STYLE.md"
cd "$SRC/study" && find . -type f -name "*.md" -size -300k -print0 | xargs -0 cp --parents -t "$OUT/study"

echo staged; cd "$OUT" && find . -type f -not -path "./.git/*" | wc -l && du -sh --exclude=.git .
