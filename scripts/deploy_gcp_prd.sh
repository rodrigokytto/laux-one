#!/usr/bin/env bash
# ==============================================================================
# LAUX ONE · SCRIPT OFICIAL DE DEPLOY EM PRODUÇÃO NO GCP CLOUD RUN
# Projeto: laux-one-prod | Região: southamerica-east1 (São Paulo)
# ==============================================================================
set -euo pipefail

ACCOUNT_TARGET="rodrigo.goncalves@uisa.com.br"
PROJECT_ID="laux-one-prod"
REGION="southamerica-east1"
SERVICE_NAME="plataforma"

echo "======================================================================"
echo "🚀 LAUX ONE: DEPLOY EM PRODUÇÃO NO GCP CLOUD RUN"
echo "======================================================================"

# 1. Configurar Conta e Projeto no gcloud
echo "👉 1. Validando autenticação e configurando gcloud..."
gcloud config set account "${ACCOUNT_TARGET}"
gcloud config set project "${PROJECT_ID}"

echo "✅ Conta ativa: $(gcloud config get-value account)"
echo "✅ Projeto ativo: $(gcloud config get-value project)"

# 2. Entrar no diretório da aplicação
REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
APP_DIR="${REPO_DIR}/apps/plataforma"

echo "👉 2. Atualizando repositório a partir do GitHub origin/main..."
cd "${REPO_DIR}"
git fetch origin main
git checkout main
git pull origin main

echo "👉 3. Diretório de deploy: ${APP_DIR}"
cd "${APP_DIR}"

# 3. Executar o deploy no Cloud Run
echo "👉 4. Executando gcloud run deploy ${SERVICE_NAME}..."
gcloud run deploy "${SERVICE_NAME}" \
  --source=. \
  --region="${REGION}" \
  --project="${PROJECT_ID}" \
  --min-instances=1 \
  --max-instances=4 \
  --cpu=1 \
  --memory=1Gi \
  --timeout=900 \
  --allow-unauthenticated

# 4. Roteamento de 100% do tráfego para a última revisão
echo "👉 5. Garantindo 100% do tráfego na última revisão..."
LATEST_REV=$(gcloud run services describe "${SERVICE_NAME}" --region="${REGION}" --project="${PROJECT_ID}" --format='value(status.latestReadyRevisionName)')
echo "✅ Última revisão ativa: ${LATEST_REV}"

gcloud run services update-traffic "${SERVICE_NAME}" \
  --region="${REGION}" \
  --project="${PROJECT_ID}" \
  --to-revisions="${LATEST_REV}=100"

# 5. Validação de Saúde e Endpoints Críticos
SERVICE_URL=$(gcloud run services describe "${SERVICE_NAME}" --region="${REGION}" --project="${PROJECT_ID}" --format='value(status.url)')
echo "======================================================================"
echo "🌐 URL DE PRODUÇÃO: ${SERVICE_URL}"
echo "======================================================================"

echo "👉 6. Testando endpoints de homologação..."
curl -s -f -o /dev/null -w "Status Root: %{http_code}\n" "${SERVICE_URL}/"
curl -s -f -o /dev/null -w "Status Lotes: %{http_code}\n" "${SERVICE_URL}/api/plantas/lotes"
curl -s -f -o /dev/null -w "Status Portarias: %{http_code}\n" "${SERVICE_URL}/api/terceiros/portarias"
curl -s -f -o /dev/null -w "Status Dossiê Master PDF: %{http_code}\n" "${SERVICE_URL}/api/relatorios/dossie-executivo-master-pdf"
curl -s -f -o /dev/null -w "Status Exportar DXF: %{http_code}\n" "${SERVICE_URL}/api/plantas/exportar-dxf"

echo "======================================================================"
echo "🎉 DEPLOY CONCLUÍDO COM 100% DE SUCESSO EM PRODUÇÃO!"
echo "Acesse: ${SERVICE_URL}"
echo "======================================================================"
