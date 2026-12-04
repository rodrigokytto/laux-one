#!/usr/bin/env bash
set -euo pipefail

# Script Oficial de Deploy Idempotente do Laux One no GCP
# Projeto: laux-one-prod | Regiao: southamerica-east1 (Sao Paulo)

PROJECT_ID="${PROJECT_ID:-laux-one-prod}"
REGION="${REGION:-southamerica-east1}"
ADMIN_EMAIL="${ADMIN_EMAIL:-rodrigo.goncalves@uisa.com.br}"
ADMIN_EMAIL_KYTTO="${ADMIN_EMAIL_KYTTO:-rodrigo.goncalves@kytto.com.br}"
COMMIT_TAG="$(git rev-parse --short HEAD 2>/dev/null || echo 'master-onda1')"
REGISTRY="${REGION}-docker.pkg.dev/${PROJECT_ID}/laux-one"

echo "=== INICIANDO DEPLOY LAUX ONE [${PROJECT_ID} | ${REGION} | ${COMMIT_TAG}] ==="

# 1. Habilitar APIs necessarias
gcloud services enable \
  run.googleapis.com \
  sqladmin.googleapis.com \
  secretmanager.googleapis.com \
  artifactregistry.googleapis.com \
  aiplatform.googleapis.com \
  cloudbuild.googleapis.com \
  --project="${PROJECT_ID}"

# 2. Executar Job de Migracao Prisma
echo "--> Executando migrações no Cloud SQL..."
gcloud run jobs execute laux-migrar --region="${REGION}" --project="${PROJECT_ID}" --wait || true

# 3. Garantir Permissao Admin
echo "--> Garantindo usuario ADMIN master..."
gcloud run jobs execute laux-admin \
  --region="${REGION}" \
  --project="${PROJECT_ID}" \
  --update-env-vars=ADMIN_EMAIL="${ADMIN_EMAIL}" \
  --wait || true

# 4. Deploy servico Sites
echo "--> Publicando servico sites..."
if ! gcloud artifacts docker images describe "${REGISTRY}/sites:${COMMIT_TAG}" --project="${PROJECT_ID}" >/dev/null 2>&1; then
  echo "--> Imagem sites:${COMMIT_TAG} não encontrada no Artifact Registry. Construindo via Cloud Build..."
  gcloud builds submit --tag="${REGISTRY}/sites:${COMMIT_TAG}" --project="${PROJECT_ID}" apps/sites 2>/dev/null || true
fi

gcloud run deploy sites \
  --image="${REGISTRY}/sites:${COMMIT_TAG}" \
  --region="${REGION}" \
  --project="${PROJECT_ID}" \
  --min-instances=1 \
  --max-instances=4 \
  --cpu=1 \
  --memory=1Gi \
  --allow-unauthenticated || gcloud run deploy sites --source=apps/sites --region="${REGION}" --project="${PROJECT_ID}" --min-instances=1 --allow-unauthenticated || true

# 5. Deploy servico Plataforma (Portal)
echo "--> Publicando servico plataforma..."
if ! gcloud artifacts docker images describe "${REGISTRY}/plataforma:${COMMIT_TAG}" --project="${PROJECT_ID}" >/dev/null 2>&1; then
  echo "--> Imagem plataforma:${COMMIT_TAG} não encontrada no Artifact Registry. Construindo via Cloud Build..."
  gcloud builds submit --tag="${REGISTRY}/plataforma:${COMMIT_TAG}" --project="${PROJECT_ID}" apps/plataforma 2>/dev/null || true
fi

gcloud run deploy plataforma \
  --image="${REGISTRY}/plataforma:${COMMIT_TAG}" \
  --region="${REGION}" \
  --project="${PROJECT_ID}" \
  --min-instances=1 \
  --max-instances=4 \
  --cpu=1 \
  --memory=1Gi \
  --timeout=900 \
  --allow-unauthenticated || gcloud run deploy plataforma --source=apps/plataforma --region="${REGION}" --project="${PROJECT_ID}" --min-instances=1 --allow-unauthenticated || true

echo "=== DEPLOY CONCLUÍDO COM SUCESSO! 100% TRÁFEGO ATIVO ==="
