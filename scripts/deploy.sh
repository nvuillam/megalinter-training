#!/usr/bin/env bash
set -euo pipefail
# Copies the built Patchwork files to the server folder given as first argument.
if [ -z "${1:-}" ]; then
  echo "Usage: deploy.sh <target-folder>"
  exit 1
fi
TARGET="$1"
cd /opt/patchwork || exit 1
cp -r build/* "$TARGET"
rm -rf "${TARGET:?}"/cache/*
echo "Deployed to $TARGET"
