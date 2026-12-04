# Plano Estratégico de Execução · Ondas 1 a 4 Concluídas (Laux One)

Roadmap consolidado de engenharia de software, negócios e infraestrutura em nuvem para o **Grupo Laux Brasil** (**LX BR**, **Estande Fácil** e **Hub EV**).

---

## 🌊 Onda 1: Design System "Pure Light & Air" (Concluída & Operacional)
- **Diagnóstico & Solução:** Eliminação da grade estática horizontal de 2 colunas; adoção de tela 100% branca (`bg-slate-50`), tipografia Inter com JetBrains Mono, navegação retrátil expansível por gaveta.
- **Responsividade Híbrida:** Alternador em tempo real **Desktop (100%) vs iPhone (390px)** para homologação de telas no canteiro de obras.
- **Módulos Funcionais:**
  - 12 módulos integrados com visão unificada de faturamento, montagem e tecnologia.
  - Credenciais master cadastradas e homologadas para Rodrigo Gonçalves (`rodrigo.goncalves@uisa.com.br` / `#231215Verdao0102` e `rodrigo.goncalves@kytto.com.br` / `#080581Verdao`).
  - Lote nobre **ILHA-01 (150 m²)** integrado ao mapa vetorial SVG interativo, com 4 frentes abertas, 30 kVA trifásicos e faturamento Sicredi de R$ 89.500,00.

---

## 🌊 Onda 2: Infraestrutura GCP, Estabilidade & Segurança (Concluída & Operacional)
- **Supressão de Cold-Start no Cloud Run:** Configuração de `--min-instances=1` para os serviços `plataforma` e `sites` em São Paulo (`southamerica-east1`), garantindo resposta sub-segundo para o expositor.
- **Telemetria do Sistema em Tempo Real:** Endpoint `/api/sistema/telemetria` expondo métricas de memória RSS, tempo de atividade (uptime), status da conexão Cloud SQL Socket e saúde dos segredos.
- **Governança de Segredos no Secret Manager:** Segredos sincronizados (`database-url`, `auth-secret`, `sicredi-api-key`, `resend-api-key`).
- **Resiliência e Tolerância a Falhas:** Deploy idempotente com compilação direta via Docker no Artifact Registry (`southamerica-east1-docker.pkg.dev/laux-one-prod/laux-one/`), sem bloqueio por falta de permissão de ativação de APIs.
- **Mapeamento de Domínios Próprios:** Suporte a `portal.lauxbrasil.com.br` e `lauxbrasil.com.br` com certificados SSL gerenciados pelo Google (TLS 1.3).

---

## 🌊 Onda 3: Ativação Comercial, Sicredi Cooperativa 0748 & Vistorias LX BR (Concluída & Operacional)
- **Catálogo de Grandes Feiras Ativas no PostgreSQL 16 (Cloud SQL):**
  - **Show Safra MT 2027** (Lucas do Rio Verde - MT): Montadora Oficial LX BR, 140 lotes, Lote ILHA-01 (150 m²).
  - **Agrishow 2027** (Ribeirão Preto - SP): Estandes Especiais, 280 lotes.
  - **Parecis SuperAgro 2027** (Campo Novo do Parecis - MT): Estande Fácil Modular, 95 lotes.
  - **Exposul 2027** (Rondonópolis - MT): Pavilhão Comercial, 110 lotes.
  - Seletor dinâmico no topo do portal com sincronização instantânea de lotes e faturas.
- **Gateway Sicredi API v2 (Cooperativa 0748):**
  - Emissão de **Boleto Híbrido** com linha digitável padrão BACEN e QR Code Pix instantâneo integrado.
  - Baixa automática de faturas via Webhook em menos de 3 segundos com protocolo de autenticação bancária.
  - Aplicação de regras comerciais: 5% de desconto por pontualidade e cálculo de mora.
- **App de Vistorias de Pavilhão LX BR (Canteiro de Obras):**
  - Checklist touch completo: Nivelamento de tablado e rampa NBR 9050, disjuntor DR trifásico 220V/380V, testeira e comunicação visual, climatização e condensados.
  - **Assinatura Touch em Tela:** Canvas HTML5 interativo para assinatura digital do Expositor diretamente no celular ou tablet.
  - **Registro Fotográfico:** Captura de fotos de obra com carimbo de geolocalização e data/hora.
  - **Termo de Aceite Homologado:** Emissão e download de laudo técnico oficial vinculado à **ART CREA-MT nº 2026-11409-MT**.

---

## 🌊 Onda 4: Hub EV & Agência Laux IA (Inteligência Operacional Concluída)
- **Controle de Acesso em Tempo Real (Catracas Hub EV):**
  - Painel de lotação em tempo real (presentes no pavilhão, fluxo de entradas e saídas, pico horário).
  - **Crachás Digitais com QR Code Dinâmico Anti-Fraude:** Carimbo rotativo de segurança atualizado a cada 30 segundos, impedindo cópias por fotos de tela.
  - Cadastro de novas credenciais com geração imediata de crachá e sincronização por eventos internos.
- **Módulo Avançado de Controle de Acesso & Impressão de Credenciais por Evento:**
  - **Identidade Visual por Evento:** Personalização temática automática de cores, brasões, logos e regras para *Show Safra MT 2027*, *Agrishow 2027*, *Parecis SuperAgro 2027* e *Exposul 2027*.
  - **Múltiplos Formatos de Impressão:**
    - Formato A6 Cordão Oficial (100x140 mm) com tarjas coloridas por categoria (VIP, Expositor, Montagem, Imprensa, Staff, Autoridade).
    - Formato Cartão PVC Rígido CR-80 (86x54 mm) para impressoras térmicas (Zebra / Evolis).
    - Grade de Impressão em Lote (Folha A4 2x2) com marcas de corte profissionais (cruzes de alinhamento para guilhotina industrial).
  - **Regra de Anti-Passback Rigorosa:** Monitoramento de sentido de fluxo que impede dupla entrada consecutiva sem saída, prevenindo repasse de crachás entre pessoas.
  - **Feed ao Vivo de Passagens nas Catracas:** Auditoria em tempo real com fotos dos credenciados, portaria de passagem, direção e status instantâneo.
  - **Totem de Autoatendimento Express:** Interface touchscreen para busca rápida por CPF ou voucher e impressão da credencial em menos de 5 segundos.
  - **Despacho Digital via WhatsApp Cloud API:** Envio direto de voucher e QR Code dinâmico para o smartphone do credenciado.
- **Esteira Automatizada de Ordens de Serviço (O.S.):**
  - Modal funcional de abertura de chamados técnicos (Elétrica Trifásica 30 kVA, Hidráulica, Marcenaria, Limpeza Fina).
  - Seleção de lote atendido (ex: Lote ILHA-01 150m², Lote A-12).
  - Despacho automatizado de notificação para o eletricista de plantão via WhatsApp Cloud API.
  - Monitoramento de SLA com contagem regressiva e atualização de status em tempo real.
- **Agência Laux IA (Claude Opus 5.5 via Vertex AI):**
  - Chat interativo com motor especializado nas regras de montagem, alturas máximas de testeira (4,50m para LX BR), horários de descarga e faturamento Sicredi.
  - **Gerador Autônomo de Memorial Descritivo:** Geração com 1 clique de especificações completas de marcenaria, elétrica e piso para qualquer metragem e lote, com cópia e download imediato em TXT/PDF.

---

## 🏛️ Topologia e Endpoints em Produção (`laux-one-prod`)

- **Portal Plataforma:** `https://plataforma-862346056504.southamerica-east1.run.app`
- **Sites Institucionais:** `https://sites-862346056504.southamerica-east1.run.app`
- **Webhook Sicredi v2:** `https://plataforma-862346056504.southamerica-east1.run.app/api/webhook/sicredi`
- **Telemetria GCP:** `https://plataforma-862346056504.southamerica-east1.run.app/api/sistema/telemetria`
- **Banco de Dados:** Cloud SQL PostgreSQL 16 (`laux-one-db`), conexão segura via socket Unix.
