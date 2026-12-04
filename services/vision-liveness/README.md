# Ultra Independent Liveness Service

Serviço privado de **presentation attack detection (PAD)** para sequências de frames RGB. O serviço não reconhece identidades, não acessa banco de dados, não conhece CPF ou matrícula e não possui qualquer capacidade de registrar ponto.

## Contrato

`POST /v1/liveness/session` recebe de três a cinco JPEGs em `frames`, um `sessionId`, um `cameraRef` opaco e timestamps em milissegundos separados por vírgula. A resposta contém `live`, `spoof` ou `inconclusive`, sinais técnicos, qualidade, caixas faciais e versão do modelo. Nenhum frame é retido.

O serviço também expõe `GET /health`, `GET /ready` e `GET /version`. Documentação OpenAPI pública é desativada na imagem de produção.

## Segurança

Em produção, o Cloud Run deve usar autenticação IAM e negar acesso não autenticado. Somente a conta de serviço do worker RTSP recebe `roles/run.invoker`. A conta do liveness não recebe Cloud SQL, Secret Manager, GCS, Enterprise RH ou permissões de ponto.

## Modelo

O ensemble usa MiniFASNetV1SE e MiniFASNetV2, derivados do projeto Silent Face Anti-Spoofing sob Apache-2.0. Os hashes estão em `THIRD_PARTY_LICENSES.md`. A decisão final combina PAD, qualidade, consistência geométrica, unicidade de frames e movimento temporal.

> O resultado não é uma certificação. RGB passivo varia por câmera e ambiente; por isso o rollout começa em observação e exige calibração por fonte.

## Desenvolvimento local

```bash
python -m venv .venv
. .venv/bin/activate
pip install -r requirements.txt -r requirements-dev.txt
pytest -q
uvicorn app.main:app --host 127.0.0.1 --port 8080
```
