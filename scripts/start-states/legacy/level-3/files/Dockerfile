FROM ubuntu
RUN apt-get update
RUN apt-get install -y python3 cron mailutils
ADD . /opt/reviewer-stats
RUN chmod 777 /opt/reviewer-stats
CMD cron -f
