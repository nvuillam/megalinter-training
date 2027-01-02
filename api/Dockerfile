FROM python:latest
RUN apt-get update && apt-get install -y curl
COPY . /app
WORKDIR /app
RUN pip install -r requirements.txt
CMD python -m patchwork.app
