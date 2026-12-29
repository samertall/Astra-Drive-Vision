#!/usr/bin/env bash
set -euo pipefail
mkdir -p dist/assets
cp index.html styles.css app.js robots.txt sitemap.xml dist/
cp assets/* dist/assets/
cat media/night.aa media/night.ab > dist/assets/night.mp4
echo '57e0a036b94c60379b387fc4e68e9592085d6fe93a412790b98be06527bc0e10  dist/assets/night.mp4' | sha256sum -c -
