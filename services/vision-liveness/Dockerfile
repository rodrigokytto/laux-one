FROM python:3.11-slim-bookworm

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PIP_NO_CACHE_DIR=1 \
    PORT=8080

RUN groupadd --system app && useradd --system --gid app --create-home app

WORKDIR /srv/liveness

COPY requirements.txt ./requirements.txt
RUN pip install --no-cache-dir --requirement requirements.txt

COPY app ./app
COPY models ./models
COPY NOTICE ./NOTICE
COPY THIRD_PARTY_LICENSES.md ./THIRD_PARTY_LICENSES.md
COPY LICENSE-APACHE-2.0 ./LICENSE-APACHE-2.0

RUN chown -R app:app /srv/liveness
USER app

EXPOSE 8080

CMD ["sh", "-c", "exec uvicorn app.main:app --host 0.0.0.0 --port ${PORT} --workers 1 --no-access-log"]
