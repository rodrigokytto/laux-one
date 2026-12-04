# Laux One · Ecossistema Digital Grupo Laux Brasil

> **LX BR** (Montadora Oficial & Estandes Especiais) · **Estande Fácil** (Estandes Modulares Sustentáveis) · **Hub EV** (SaaS de Feiras, Lotes & Credenciamento)

Plataforma unificada de arquitetura promocional, gestão de pavilhões, faturamento via Sicredi e inteligência operacional com Google Cloud Platform (`laux-one-prod` em São Paulo - `southamerica-east1`) e Claude Opus 5.5 no Vertex AI.

---

## 🏛️ Estrutura do Monorepo

```text
laux-one/
├── apps/
│   ├── plataforma/      # Portal do Expositor, Organizador e Admin (Next.js 14 App Router)
│   └── sites/           # Sites institucionais das 3 marcas (/grupo, /lxbr, /estandefacil, /hubev)
├── packages/
│   └── db/              # Prisma ORM, migrations oficiais PostgreSQL 16 e seeds
├── deploy/
│   └── gcp/             # Scripts de deploy idempotentes, manifests do Cloud Run e Jobs
├── docs/                # Runbook oficial de produção e manuais das Ondas 1 a 4
└── public/              # Protótipos visuais interativos e infográficos de arquitetura
```

---

## 🚀 Topologia de Produção no GCP (`laux-one-prod`)

- **Região:** `southamerica-east1` (São Paulo)
- **Portal (Cloud Run):** `plataforma` (Gen 2, 1 vCPU, 1 GiB, min-instances=1, timeout 900s)
- **Sites (Cloud Run):** `sites` (/grupo, /lxbr, /estandefacil, /hubev)
- **Banco de Dados:** Cloud SQL PostgreSQL 16 (`laux-one-db`), db-g1-small, SSD 10 GB auto-escalável, PITR, backups diários às 06:00 UTC
- **Storage:** Cloud Storage bucket `laux-one-prod-arquivos` montado em `/mnt/arquivos`
- **Imagens:** Artifact Registry Docker (`southamerica-east1-docker.pkg.dev/laux-one-prod/laux-one`)
- **Segredos (Secret Manager):** `database-url`, `auth-secret`, `auth-google-id`, `auth-google-secret`, `resend-api-key`
- **Inteligência Artificial:** Claude Opus 5.5 via Vertex AI SDK na conta `laux-run@laux-one-prod.iam.gserviceaccount.com`

---

## 📋 As 4 Ondas de Evolução

1. **Onda 1 (Design System Pure Light & Air):** Nova interface 100% branca e arejada, fim da grade de 2 colunas, navegação por sidebar expansível/recolhível, detalhamento de faturas Sicredi com baixa Pix em 3s, stepper 5 etapas LX BR com ART CREA, e planta interativa SVG Hub EV.
2. **Onda 2 (Infraestrutura GCP & Estabilidade):** Eliminação de cold start no Cloud Run (`--min-instances=1`), configuração de secret do Resend para envio real de magic links e e-mails, e apontamento de domínios customizados (`portal.lauxbrasil.com.br`).
3. **Onda 3 (Ativação Comercial Estande Fácil & LX BR):** Catálogo de eventos ativos (Show Safra MT 2027), integração da API Sicredi Cooperativa 0748 para Pix e boletos bancários, e app mobile de vistorias técnicas com fotos e geolocalização.
4. **Onda 4 (Hub EV & Agência Laux IA):** Credenciamento e controle de acesso com QR Code dinâmico anti-fraude, orquestração de Ordens de Serviço (O.S.) no pavilhão, e Agência Laux IA com Claude Opus 5.5 para geração autônoma de briefings e especificações de marcenaria.

---

## 🛠️ Deploy em Produção

Executar via Cloud Shell no projeto `laux-one-prod`:

```bash
cd ~/laux-one-deploy
PROJECT_ID=laux-one-prod ADMIN_EMAIL=rodrigo.goncalves@uisa.com.br bash deploy/gcp/deploy.sh
```
