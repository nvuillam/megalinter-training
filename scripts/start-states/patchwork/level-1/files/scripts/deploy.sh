#!/usr/bin/env bash
# Copies the built Patchwork files to the server folder given as first argument.
TARGET=$1
cd /opt/patchwork
cp -r build/* $TARGET
rm -rf $TARGET/cache/*
echo "Deployed to $TARGET"
