#!/bin/sh
# Builds the web game into dist/.
set -e
cd "$(dirname "$0")"
npx esbuild src/synth-worker.js --bundle --minify --format=iife --target=es2020 --outfile=src/synth-worker.txt --log-level=warning
npx esbuild src/main.js --bundle --loader:.txt=text --minify --format=iife --target=es2020 --outfile=dist/game.js --log-level=warning
# a changed game has a new address, so no browser keeps playing the old one
code=$(sha1sum dist/game.js | cut -c1-10)
sed "s/src=\"game.js\"/src=\"game.js?$code\"/" index.html > dist/index.html
mkdir -p dist/fonts && cp fonts/*.woff2 dist/fonts/
