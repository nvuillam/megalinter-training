#!/usr/bin/env bash
# Copies the built Patchwork files to the server folder given as first argument.
set -euo pipefail
TARGET="${1:?Usage: deploy.sh <folder>}"
cd /opt/patchwork
cp -r build/* "$TARGET"
rm -rf "${TARGET:?}"/cache/*
echo "Deployed to $TARGET"
