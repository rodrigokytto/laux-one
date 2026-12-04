# Runbook Oficial de Produção · Laux One GCP

**Projeto:** `laux-one-prod` (ID: 862346056504)  
**Organização:** `uisa.com.br` | **Conta de Faturamento:** `018FEB-2729D2-03B33B`  
**Região:** `southamerica-east1` (São Paulo)  
**Data da Revisão:** 04/12/2026  
**Responsável Técnico:** Rodrigo Ribeiro Gonçalves (@Rodrigo)

---

## 1. Topologia e Serviços Ativos

| Serviço | Nome GCP | Configuração / Capacidade | Endpoint / URL |
| :--- | :--- | :--- | :--- |
| **Portal do Expositor** | `plataforma` | Gen 2, 1 vCPU, 1 GiB, 1-4 instâncias, timeout 900s | `https://plataforma-862346056504.southamerica-east1.run.app` |
| **Sites Institucionais** | `sites` | Gen 2, 1 vCPU, 1 GiB, 1-4 instâncias (/lxbr, /estandefacil, /hubev) | `https://sites-862346056504.southamerica-east1.run.app` |
| **Banco de Dados** | `laux-one-db` | Cloud SQL PostgreSQL 16, db-g1-small, SSD 10GB auto, backups 06:00 UTC | Conexão socket Unix `/cloudsql/laux-one-prod:southamerica-east1:laux-one-db` |
| **Job de Migração** | `laux-migrar` | Executa `prisma migrate deploy` | Cloud Run Jobs |
| **Job de Administração**| `laux-admin` | Promove ou cria administradores (`ADMIN_EMAIL`) | Cloud Run Jobs |
| **Storage de Arquivos** | `laux-one-prod-arquivos` | Bucket Cloud Storage montado em `/mnt/arquivos` | gcsfuse integrado ao Cloud Run |
| **Artifact Registry** | `laux-one` | Repositório de imagens Docker Docker | `southamerica-east1-docker.pkg.dev/laux-one-prod/laux-one` |
| **Motor de IA** | Claude Opus 5.5 | Google Vertex AI (southamerica-east1 / global) | `@anthropic-ai/vertex-sdk` via Service Account `laux-run` |

---

## 2. Segredos no Secret Manager

- `database-url`: String de conexão com o PostgreSQL 16 via Cloud SQL Socket.
- `auth-secret`: Chave de criptografia de sessão JWT do Auth.js.
- `auth-google-id`: Client ID do OAuth 2.0 Google Console.
- `auth-google-secret`: Client Secret do OAuth 2.0 Google Console.
- `resend-api-key`: Chave da API Resend para disparo de magic links e e-mails transacionais.

---

## 3. Procedimento de Deploy e Rollback

### Deploy Automatizado via Cloud Shell:
```bash
cd ~/laux-one-deploy
git pull origin main
PROJECT_ID=laux-one-prod ADMIN_EMAIL=rodrigo.goncalves@uisa.com.br bash deploy/gcp/deploy.sh
```

### Rollback Imediato:
```bash
gcloud run revisions list --service=plataforma --region=southamerica-east1 --project=laux-one-prod
gcloud run services update-traffic plataforma --to-revisions=<REVISAO_ANTERIOR>=100 --region=southamerica-east1 --project=laux-one-prod
```
