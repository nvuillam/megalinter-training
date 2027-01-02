FROM python:3.14
COPY . /app
WORKDIR /app
RUN pip install --no-cache-dir -r requirements.txt && useradd --system --uid 10001 patchwork
USER 10001
ENTRYPOINT ["python", "-m", "patchwork.app"]
