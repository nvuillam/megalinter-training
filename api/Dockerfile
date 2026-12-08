FROM python:3.14
COPY . /app
WORKDIR /app
RUN pip install --no-cache-dir -r requirements.txt
RUN useradd --system --uid 10001 app && chown app /app
USER 10001
ENTRYPOINT ["python", "-m", "patchwork.app"]
