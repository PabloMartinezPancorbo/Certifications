#!/usr/bin/env bash
# Builds docs/aws-devops-quiz without npm install (for when GitHub Actions or
# the npm registry are unavailable). Needs esbuild, react, react-dom and
# tailwindcss (v4) in NODE_MODULES. Keeps every file from public/ (such as
# visual-academy.html) and the markup in index.html (such as the nav bar).
set -euo pipefail
cd "$(dirname "$0")/.."
NM="${NODE_MODULES:-/opt/npm-tools/node_modules}"
OUT=../docs/aws-devops-quiz
rm -rf "$OUT/assets"; mkdir -p "$OUT/assets"
NODE_PATH="$NM" "$NM/.bin/esbuild" src/main.jsx --bundle --minify --format=iife \
  --outfile="$OUT/assets/app.js" --loader:.js=jsx --jsx=automatic \
  --define:process.env.NODE_ENV='"production"' --log-level=warning
rm -f "$OUT/assets/app.css"
TAILWIND_DIR="$NM/tailwindcss" node scripts/tailwind-compile.mjs "$OUT/assets/tw.css" \
  index.html $(find src ../shared/exam-kit -name '*.js' -o -name '*.jsx')
cat "$OUT/assets/tw.css" ../shared/exam-kit/*.css > "$OUT/assets/app.css"; rm "$OUT/assets/tw.css"
cp -R public/. "$OUT/"
V=$(cat "$OUT/assets/app.js" "$OUT/assets/app.css" | sha1sum | cut -c1-8)
python3 - "$OUT/index.html" "$V" <<'PY'
import sys
out, v = sys.argv[1], sys.argv[2]
s = open('index.html').read()
s = s.replace('<script type="module" src="/src/main.jsx"></script>', f'<script src="assets/app.js?v={v}"></script>')
s = s.replace('</head>', f'  <link rel="stylesheet" href="assets/app.css?v={v}" />\n  </head>', 1)
open(out, 'w').write(s)
PY
echo "Built $OUT (v=$V): $(ls "$OUT" | tr '\n' ' ')"
