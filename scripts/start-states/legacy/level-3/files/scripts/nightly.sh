#!/bin/bash
# Nightly export of the pull requests, run by cron on the old stats server.
WORKDIR=/var/lib/reviewer-stats
DATE=`date +%Y%m%d`
cd $WORKDIR
for repo in `cat repos.txt`
do
  python stats/export.py $repo > exports/$repo-$DATE.json
done
python stats/compute.py exports/*-$DATE.json results/$DATE
if [ $? != 0 ]
then
   echo "compute failed" | mail -s "reviewer-stats failed" $ADMIN_EMAIL
fi
find exports -mtime +30 -exec rm {} \;
