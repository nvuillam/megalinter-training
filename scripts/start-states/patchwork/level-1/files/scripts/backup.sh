#!/usr/bin/env bash
set -euo pipefail
# Saves the Patchwork database next to the given folder.
if [ -z "${1:-}" ];then
      echo "Usage: backup.sh <folder>"
      exit 1
fi
DESTINATION="$1"
cp "patchwork.db"   "${DESTINATION}/patchwork-$(date +%F).db"
