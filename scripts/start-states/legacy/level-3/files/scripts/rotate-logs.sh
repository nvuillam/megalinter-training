#!/bin/sh
LOGS=$1
for f in $(ls $LOGS/*.log)
do
    gzip $f
done
echo Rotated logs in $LOGS
