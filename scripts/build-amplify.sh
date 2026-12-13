#!/usr/bin/env bash
set -euo pipefail

tools=$(mktemp -d)
trap 'rm -r "$tools"' EXIT

# Static ARM64 executable from ghcr.io/getzola/zola:v0.23.6
layer=1c323537fbc12648cbabd6e009e532646bfb1ef1c3e5828489eb029014b87be2
token=$(curl -fsSL --retry 3 'https://ghcr.io/token?service=ghcr.io&scope=repository:getzola/zola:pull' |
  python3 -c 'import json,sys; print(json.load(sys.stdin)["token"])')
curl -fsSL --retry 3 --oauth2-bearer "$token" \
  "https://ghcr.io/v2/getzola/zola/blobs/sha256:$layer" -o "$tools/zola.tar.gz"
echo "$layer  $tools/zola.tar.gz" | sha256sum -c -
tar -xzf "$tools/zola.tar.gz" -C "$tools" zola

"$tools/zola" check --skip-external-links
"$tools/zola" build
cp dist/sitemap.xml dist/sitemap-0.xml
