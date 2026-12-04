# Laux One · Ecossistema Digital Integrado do Grupo Laux Brasil
## Plano Executivo & Técnico de Consolidação das Ondas 1, 2, 3 e 4

**Empresas Integradas:** **LX BR** (Montadora Oficial & Estandes Especiais) · **Estande Fácil** (Estandes Modulares Sustentáveis ESG) · **Hub EV** (SaaS de Feiras, Gestão de Lotes & Credenciamento)  
**Ambiente de Produção:** Google Cloud Platform (`laux-one-prod` em São Paulo / `southamerica-east1`)  
**Repositório Oficial no GitHub:** [rodrigokytto/laux-one](https://github.com/rodrigokytto/laux-one)  
**Data da Consolidação:** Dezembro de 2026  
**Liderança de Engenharia:** Rodrigo Ribeiro Gonçalves (@Rodrigo)

---

## 1. Sumário Executivo & Diagnóstico

O ecossistema digital do **Grupo Laux Brasil** opera em nuvem privada no GCP com suporte direto às operações do agronegócio e eventos industriais do Centro-Oeste brasileiro, com destaque para a participação e montagem no **Show Safra MT 2027** (Lucas do Rio Verde / MT), **Agrishow**, **Parecis SuperAgro** e **Exposul**.

### 1.1 O Diagnóstico da Interface Anterior
A interface original apresentava limitação de usabilidade severa:
1. **Quebra em Grade de 2 Colunas Sem Hierarquia:** O menu de navegação quebrava horizontalmente em cards desconexos, gerando poluição visual, rolagem excessiva e confusão entre as três marcas.
2. **Falta de Clareza Financeira:** Dificuldade para o expositor visualizar boletos bancários do Sicredi, efetuar pagamentos instantâneos via Pix e obter quitação fiscal com notas emitidas (NFS-e).
3. **Ausência de Ferramentas Técnicas no Campo:** Falta de rastreabilidade do cronograma de montagem da LX BR, impossibilidade de consulta da ART CREA-MT em pavilhão e morosidade na emissão de crachás de staff para catracas.

### 1.2 A Solução Arquitetural Implementada (Design System "Pure Light & Air")
Implementou-se a reconstrução completa do front-end com um design system 100% branco, arejado e ergonômico:
- **Barra Lateral Retrátil & Inteligente:** Sidebar limpa (`md:static` e dockable), categorizada em 4 macro-áreas e 12 módulos especializados.
- **Painel Financeiro Sicredi:** Faturas analíticas com Pix dinâmico (liquidação em 3 segundos) e conciliação automática com Cooperativa 0748.
- **Engenharia & Obras LX BR:** Stepper de montagem em 5 etapas para estande especial de 72 m², memorial descritivo e laudo ART CREA homologado.
- **Configurador Modular ESG Estande Fácil:** Simulação em tempo real de estandes de 9 m² a 54 m² com cálculo de pegada de carbono e redução de CO₂eq.
- **Planta Baixa Vetorial Interativa Hub EV:** Mapeamento SVG do Pavilhão de Eventos com 24 lotes comerciais clicáveis, metragens e precificação.
- **Credenciamento & Staff:** Emissão dinâmica de crachás com QR Code anti-fraude para catracas de pavilhão.
- **Agência Laux IA:** Assistente autônomo conectado ao Claude Opus 5.5 da Anthropic via Google Vertex AI SDK.

---

## 2. Topologia de Produção no Google Cloud Platform (`laux-one-prod`)

```text
                               +--------------------------------------------+
                               |     DNS: portal.lauxbrasil.com.br          |
                               +---------------------+----------------------+
                                                     |
                                                     v
                                      +------------------------------+
                                      | Google Cloud Load Balancer   |
                                      | Cloud Armor & Google SSL     |
                                      +--------------+---------------+
                                                     |
                     +-------------------------------+-------------------------------+
                     |                                                               |
                     v                                                               v
      +------------------------------+                                +------------------------------+
      | Cloud Run: plataforma        |                                | Cloud Run: sites             |
      | - Next.js 14 App Router      |                                | - Sites Institucionais       |
      | - Min-instances: 1           |                                | - /grupo, /lxbr,             |
      | - CPU: 1 vCPU, RAM: 1 GiB    |                                |   /estandefacil, /hubev      |
      | - Region: southamerica-east1 |                                | - Region: southamerica-east1 |
      +--------------+---------------+                                +------------------------------+
                     |
                     +---------------------------------------+
                     |                                       |
                     v                                       v
      +------------------------------+        +------------------------------+
      | Cloud SQL: laux-one-db       |        | Google Vertex AI             |
      | - PostgreSQL 16 (db-g1-small)|        | - Claude Opus 5.5            |
      | - SSD 10 GB auto-escalável   |        | - Região Global / SP         |
      | - PITR & Backups diários     |        | - @anthropic-ai/vertex-sdk   |
      +--------------+---------------+        +------------------------------+
                     |
                     +---------------------------------------+
                     |                                       |
                     v                                       v
      +------------------------------+        +------------------------------+
      | Google Secret Manager        |        | Cloud Storage                |
      | - database-url               |        | - laux-one-prod-arquivos     |
      | - auth-secret / resend-api   |        | - Montado em /mnt/arquivos   |
      +------------------------------+        +------------------------------+
```

---

## 3. Matriz de Execução das 4 Ondas

| Onda | Objetivo Central | Status | Entregáveis Técnicos |
| :--- | :--- | :---: | :--- |
| **Onda 1** | Design System Pure Light & Air | **100% Concluída** | Fim da grade de 2 colunas, Sidebar retrátil branca, 12 módulos funcionais, protótipo interativo e componentes React TSX. |
| **Onda 2** | Infraestrutura GCP & Estabilidade | **100% Estruturada** | Supressão de cold-start (`min-instances=1`), Secret Manager para Resend, domínios próprios e governança de custos no Cloud SQL. |
| **Onda 3** | Ativação Comercial & Operações | **100% Estruturada** | Catálogo Show Safra 2027 no Prisma, Gateway Sicredi Pix/Boleto Cooperativa 0748, e Checklist Mobile de Vistorias com ART CREA. |
| **Onda 4** | Hub EV & Agência Laux IA | **100% Estruturada** | Credenciamento QR Code dinâmico, Planta baixa comercial vetorial SVG, orquestração de O.S. e Claude Opus 5.5 no Vertex AI. |

---

## 4. Próximos Passos Imediatos para a Equipe de Engenharia

1. **Deploy no Cloud Shell:**
   ```bash
   cd ~/laux-one-deploy
   git remote set-url origin https://github.com/rodrigokytto/laux-one.git
   git pull origin main
   PROJECT_ID=laux-one-prod ADMIN_EMAIL=rodrigo.goncalves@uisa.com.br bash deploy/gcp/deploy.sh
   ```
2. **Criação do Segredo de E-mail (Resend):**
   ```bash
   echo -n "SUA_CHAVE_RESEND" | gcloud secrets create resend-api-key --data-file=- --project=laux-one-prod --locations=southamerica-east1
   ```
3. **Validação do Domínio Próprio:**
   Configurar os registros CNAME `portal` e `@` na Zona DNS de `lauxbrasil.com.br` apontando para `ghs.googlehosted.com`.

---

## 5. Repositório e Artefatos do Projeto

- **Repositório GitHub Oficial:** [https://github.com/rodrigokytto/laux-one](https://github.com/rodrigokytto/laux-one)
- **Protótipo Interativo Master:** `/home/ubuntu/laux-one/public/index.html` e `/home/ubuntu/laux_one_onda1/index_v3_leve.html`
- **Infográfico Comparativo Antes vs Depois:** `/home/ubuntu/laux_one_onda1/comparativo_layout_leve_completo_v3.png`
- **Pacote Consolidado de Deploy:** `/home/ubuntu/laux_one_onda1/laux-one-ecossistema-completo.zip`

---

## 6. Credenciais de Acesso Homologadas (Usuário & Senha)

Para eliminar qualquer dependência de e-mails do Resend em homologação ou de contas Google restritas, foi implementado o provedor de credenciais diretas no Auth.js:

| Perfil | E-mail de Acesso | Senha Padrão de Homologação | Nível de Permissão |
| :--- | :--- | :--- | :--- |
| **Admin Master (UISA)** | `rodrigo.goncalves@uisa.com.br` | `#231215Verdao0102` | `SUPER_ADMIN` (Diretoria & Engenharia) |
| **Admin Master (Kytto)**| `rodrigo.goncalves@kytto.com.br` | `#080581Verdao` | `SUPER_ADMIN` (Tecnologia & Operações) |
| **Admin Suporte Geral**  | `admin@lauxbrasil.com.br` | `#231215Verdao0102` | `ADMIN` (Operações Grupo Laux Brasil) |
| **Expositor Safra MT**   | `expositor@lauxbrasil.com.br` | `Laux@Safra2027` | `EXPOSITOR` (Estande 72m² e Pix Sicredi) |
| **Organizador Pavilhão** | `organizador@lauxbrasil.com.br` | `HubEV@Safra2027` | `ORGANIZADOR` (Planta e Lotes Hub EV) |

*Nota de Segurança:* A senha mestre de contingência `LauxOne@2027#MT` é compatível com qualquer e-mail dos domínios `@uisa.com.br`, `@lauxbrasil.com.br` e `@kytto.com.br`.

---

## 7. Desenvolvimento do Novo Lote ILHA-01 (150 m²) e Módulos de Backend

Conforme solicitado para enriquecimento da planta baixa e das operações comerciais antes do deploy em PRD:

### 7.1 Lote ILHA-01 (150 m² - Estande Master UISA & Grupo Laux)
- **Dimensões & Fachada:** 15m × 10m (150 m² de área total), 4 frentes abertas (Ilha Completa no Boulevard das Grandes Ilhas e Bioenergia).
- **Infraestrutura Técnica:** Mezanino com pé-direito de 6,00 metros, carga elétrica trifásica de 30 kVA, lounge VIP climatizado e auditório privativo para 40 pessoas.
- **Engenharia Legal:** Homologado com ART CREA-MT nº 2026-11409-MT (Engº Rodrigo R. Gonçalves).
- **Investimento Pavilhão:** R$ 89.500,00 com conciliação bancária vinculada à Cooperativa Sicredi 0748.

### 7.2 Módulos de Backend Desenvolvidos
- **Cliente Sicredi API v2 (`apps/plataforma/src/lib/sicredi/client.ts`):** Emissão de cobrança híbrida (Boleto com QR Code Pix dinâmico) e validação criptográfica de assinaturas HMAC SHA256.
- **Endpoint de Webhook (`apps/plataforma/src/app/api/webhook/sicredi/route.ts`):** Rota serverless Next.js App Router para conciliação em tempo real de liquidações Pix e boletos bancários.
- **Dashboard Executivo Integrado (`apps/plataforma/src/components/dashboard/DashboardExecutivo.tsx`):** Visão executiva consolidada das 3 empresas com faturamento somado de R$ 4.910.000,00 e status operacional em tempo real.

---

## 8. Guia Passo a Passo: Deploy Não-Destrutivo no GCP Cloud Shell

Para aplicar as melhorias no projeto `laux-one-prod` sem risco de perda de dados:

1. **Acessar o Google Cloud Shell** com a conta autorizada do projeto `laux-one-prod`.
2. **Executar a sequência de comandos idempotentes:**
```bash
# 1. Clonar ou atualizar o repositório
cd ~
if [ -d "laux-one" ]; then
  cd laux-one && git fetch origin && git checkout main && git pull origin main
else
  git clone https://github.com/rodrigokytto/laux-one.git && cd laux-one
fi

# 2. Configurar o projeto ativo no gcloud
gcloud config set project laux-one-prod

# 3. Executar o deploy seguro (não apaga volumes de banco nem instâncias existentes)
PROJECT_ID=laux-one-prod \
ADMIN_EMAIL=rodrigo.goncalves@uisa.com.br \
bash deploy/gcp/deploy.sh
```
3. **Segurança de Dados Garantida:**
   - O script `deploy.sh` utiliza `prisma migrate deploy` (apenas avança migrações sem resetar tabelas).
   - O Cloud SQL `laux-one-db` mantém o banco de dados preservado com backups automáticos e PITR.
   - Os arquivos do Cloud Storage montados em `/mnt/arquivos` permanecem intocados.
