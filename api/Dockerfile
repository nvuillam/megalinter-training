FROM python:3.13-trixie
RUN apt-get update \
    && apt-get install -y --no-install-recommends curl=8.14.* \
    && rm -rf /var/lib/apt/lists/*
COPY . /app
WORKDIR /app
RUN pip install --no-cache-dir -r requirements.txt \
    && useradd --uid 10001 --create-home patchwork
USER 10001
# The image runs a one-shot command that exits: there is no server for a health check to probe
HEALTHCHECK NONE
CMD ["python", "-m", "patchwork.app"]
