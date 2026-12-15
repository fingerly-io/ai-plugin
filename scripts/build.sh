#!/bin/sh
# Refreshes the skill from the website, checks the limits of the ChatGPT and
# Codex directory, and writes dist/fingerly-plugin.zip.
set -eu
cd "$(dirname "$0")/.."
node scripts/build.mjs
rm -rf dist && mkdir dist
zip -qr dist/fingerly-plugin.zip plugin.json mcp.json README.md LICENSE assets skills
unzip -l dist/fingerly-plugin.zip
