# Plano Estratégico de Execução · Ondas 1 a 4 (Laux One)

Roadmap completo de engenharia, negócios e infraestrutura para o Grupo Laux Brasil (LX BR, Estande Fácil e Hub EV).

---

## 🌊 Onda 1: Design System "Pure Light & Air" (Concluída)
- **Diagnóstico:** Eliminação da grade estática horizontal de 2 colunas que poluía o mobile e desktop.
- **Implementação:** Arquitetura limpa com sidebar retrátil/expansível (branca, arejada e categorizada).
- **Módulos Integrados:**
  - Faturas Sicredi com detalhamento analítico e simulador de baixa Pix em 3 segundos.
  - Stepper de 5 fases de montagem de estande 72m² LX BR com ART CREA-MT.
  - Planta baixa vetorial SVG interativa do Pavilhão de Eventos com lotes clicáveis.
  - Simulador de estandes modulares sustentáveis ESG (Estande Fácil).
  - Emissão de crachás dinâmicos com QR Code anti-fraude (Hub EV).
  - Chat inteligente integrado ao Claude Opus 5.5 da Anthropic via Google Vertex AI.

---

## 🌊 Onda 2: Infraestrutura GCP, Estabilidade & Segurança
1. **Supressão de Cold-Start:** Configuração de `--min-instances=1` para os serviços `plataforma` e `sites` nos horários comerciais (07h às 19h), garantindo resposta sub-segundo para o expositor.
2. **Ativação do Secret Manager para E-mails:** Criação do segredo `resend-api-key` para disparo de magic links sem dependência de logs do Cloud Run.
3. **Mapeamento de Domínios Próprios:**
   - `portal.lauxbrasil.com.br` -> Cloud Run `plataforma`
   - `lauxbrasil.com.br` -> Cloud Run `sites`
   - Certificados SSL gerenciados automaticamente pelo Google.
4. **Governança de Custos e Alertas:** Orçamento fixado em R$ 600,00/mês com alertas em 50%, 90% e 100% via Cloud Billing.

---

## 🌊 Onda 3: Ativação Comercial & Operações de Campo
1. **Catálogo de Feiras Ativas no Cloud SQL:** Cadastramento de Show Safra MT 2027, Agrishow 2027, Parecis SuperAgro e Exposul.
2. **Gateway Sicredi Cooperativa 0748:** Conexão direta com a API e-commerce do Sicredi para emissão de boletos com registro imediato e Pix Cobranca com webhook seguro.
3. **App Mobile de Vistorias LX BR:** Checklist touch no canteiro de obras do pavilhão, captura de fotos com carimbo de geolocalização e emissão do Termo de Aceite do Estande vinculado à ART.

---

## 🌊 Onda 4: Hub EV & Agência Laux IA (Inteligência Operacional)
1. **Controle de Acesso em Tempo Real (Catracas Hub EV):** Leitor de QR Code para montadores e expositores, com modo offline e sincronização automática.
2. **Esteira Automatizada de O.S.:** Despacho automático de chamados de elétrica trifásica, água, internet e marcenaria para os técnicos no pavilhão.
3. **Agência Laux IA com Claude Opus 5.5:** Atendimento autônomo via WhatsApp e Portal para geração de memoriais descritivos, sugestão de paleta de cores, cálculo de cargas elétricas e dúvidas do Manual do Expositor.
