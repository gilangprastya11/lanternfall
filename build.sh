#!/bin/sh
# Builds the web game into dist/ and, if possible, copies it into the iOS project.
set -e
cd "$(dirname "$0")"
npx esbuild src/synth-worker.js --bundle --minify --format=iife --target=es2020 --outfile=src/synth-worker.txt --log-level=warning
npx esbuild src/main.js --bundle --loader:.txt=text --minify --format=iife --target=es2020 --outfile=dist/game.js --log-level=warning
cp index.html dist/index.html
mkdir -p dist/fonts && cp fonts/*.woff2 dist/fonts/
if [ -d ios ]; then
  # Capacitor 9's CLI needs Node 24+; fall back to a temporary Node 24 if this one is older
  if node -e 'process.exit(+process.versions.node.split(".")[0] >= 24 ? 0 : 1)'; then npx cap sync ios
  else npx -y -p node@24 node node_modules/@capacitor/cli/bin/capacitor sync ios; fi
fi
