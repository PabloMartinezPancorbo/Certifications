#!/usr/bin/env bash
# Builds docs/servicenow-csa-quiz/plus.js and plus.css without npm.
# ESBUILD can point at any esbuild binary (default: /opt/npm-tools or npx).
set -euo pipefail
cd "$(dirname "$0")"
OUT=../../docs/servicenow-csa-quiz
ESBUILD=${ESBUILD:-/opt/npm-tools/node_modules/.bin/esbuild}
[ -x "$ESBUILD" ] || ESBUILD="npx --yes esbuild"
$ESBUILD main.js --bundle --format=iife --minify --target=es2019 --legal-comments=none --outfile="$OUT/plus.js"
{ echo '/* Built from shared/exam-kit/visuals.css + servicenow-csa-quiz-src/plus/plus.css */'; cat ../../shared/exam-kit/visuals.css plus.css; } > "$OUT/plus.css"
echo "built $OUT/plus.js ($(wc -c < "$OUT/plus.js") bytes), plus.css ($(wc -c < "$OUT/plus.css") bytes)"
