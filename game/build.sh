#!/bin/sh
# Concatenates the game modules into ../web/index.html (the file the PWA and the Android app ship).
set -e
cd "$(dirname "$0")"
cat src/00-head.html src/00a-pre.js $(ls src/[0-9][0-9]*.js | grep -v 00a-pre) src/99-tail.html > ../web/index.html
echo "Built web/index.html ($(wc -c < ../web/index.html) bytes)"
