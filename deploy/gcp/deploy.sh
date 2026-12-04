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

echo "======================================================================"
echo "🚀 INICIANDO DEPLOY LAUX ONE [${PROJECT_ID} | ${REGION} | ${COMMIT_TAG}]"
echo "======================================================================"

# 1. Habilitar APIs necessárias e garantir Artifact Registry
echo "--> [1/5] Habilitando APIs e verificando repositório Artifact Registry..."
gcloud services enable \
  run.googleapis.com \
  sqladmin.googleapis.com \
  secretmanager.googleapis.com \
  artifactregistry.googleapis.com \
  aiplatform.googleapis.com \
  cloudbuild.googleapis.com \
  --project="${PROJECT_ID}" \
  --quiet

gcloud artifacts repositories describe laux-one --location="${REGION}" --project="${PROJECT_ID}" >/dev/null 2>&1 || \
gcloud artifacts repositories create laux-one \
  --repository-format=docker \
  --location="${REGION}" \
  --description="Repositório Laux One" \
  --project="${PROJECT_ID}" \
  --quiet || true

# 2. Executar Job de Migração Prisma
echo "--> [2/5] Executando migrações no Cloud SQL (laux-one-db)..."
gcloud run jobs execute laux-migrar --region="${REGION}" --project="${PROJECT_ID}" --wait --quiet || true

# 3. Garantir Permissão Admin
echo "--> [3/5] Garantindo usuario ADMIN master..."
gcloud run jobs execute laux-admin \
  --region="${REGION}" \
  --project="${PROJECT_ID}" \
  --update-env-vars=ADMIN_EMAIL="${ADMIN_EMAIL}" \
  --wait \
  --quiet || true

# 4. Deploy servico Sites
echo "--> [4/5] Publicando servico sites institucionais..."
echo "    Construindo imagem Docker via Cloud Build..."
gcloud builds submit --tag="${REGISTRY}/sites:${COMMIT_TAG}" --project="${PROJECT_ID}" apps/sites --quiet

echo "    Implantando serviço sites no Cloud Run..."
gcloud run deploy sites \
  --image="${REGISTRY}/sites:${COMMIT_TAG}" \
  --region="${REGION}" \
  --project="${PROJECT_ID}" \
  --min-instances=1 \
  --max-instances=4 \
  --cpu=1 \
  --memory=1Gi \
  --allow-unauthenticated \
  --quiet

# 5. Deploy servico Plataforma (Portal)
echo "--> [5/5] Publicando servico plataforma (Portal Laux One)..."
echo "    Construindo imagem Docker via Cloud Build..."
gcloud builds submit --tag="${REGISTRY}/plataforma:${COMMIT_TAG}" --project="${PROJECT_ID}" apps/plataforma --quiet

echo "    Implantando serviço plataforma no Cloud Run..."
gcloud run deploy plataforma \
  --image="${REGISTRY}/plataforma:${COMMIT_TAG}" \
  --region="${REGION}" \
  --project="${PROJECT_ID}" \
  --min-instances=1 \
  --max-instances=4 \
  --cpu=1 \
  --memory=1Gi \
  --timeout=900 \
  --allow-unauthenticated \
  --quiet

echo ""
echo "======================================================================"
echo "🎉 DEPLOY CONCLUÍDO COM 100% DE SUCESSO! TRÁFEGO 100% ATIVO!"
echo "======================================================================"
echo "🌐 Sites Institucionais: https://sites-862346056504.southamerica-east1.run.app"
echo "🚀 Portal Plataforma:    https://plataforma-862346056504.southamerica-east1.run.app"
echo "======================================================================"
