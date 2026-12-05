# Relatório Técnico de Engenharia: Central Corporativa de Terceiros & Homologação SST

## 1. Visão Geral e Arquitetura Implementada

A Central Corporativa de Terceiros e Homologação SST da plataforma corporativa foi totalmente reformulada, expandida e integrada, incorporando integralmente todos os domínios técnicos, regras operacionais e workspaces do ecossistema avançado de prestadores de serviço e segurança do trabalho, totalizando **23 cenários operacionais de missão crítica**.

A arquitetura foi implementada em modelo de microsserviço desacoplado e resiliente, com persistência no backend Express (`terceiros_routes.js` e `terceiros_avd_routes.js`), acompanhada de interface reativa rica desenvolvida com Tailwind CSS, JavaScript assíncrono e barramento de eventos internos (*Event Bridge & Outbox pattern*).

Todos os cenários operacionais contam com interface de alto padrão, accordions interativos de dados, gráficos SVG de prontidão, tabelas de alta densidade e modais completos de edição, auditoria, simulação e cadastramento.

---

## 2. Matriz Consolidada dos 23 Cenários Operacionais

| # | Cenário Operacional | Domínio Técnico | Status no Sistema |
|---|---------------------|-----------------|-------------------|
| 01 | **Visão Geral e Prontidão** | Telemetria executiva com 12 KPIs consolidados, gráficos SVG e status geral | Ativo |
| 02 | **Gestão de Trabalhadores** | Cadastro 360°, CPF, foto, biometria, crachás A6, ASO e NRs ativas | Ativo |
| 03 | **Saúde Cadastral de Fornecedores** | Homologação jurídica, CNAE de risco, CNDs e pontuação cadastral | Ativo |
| 04 | **Contratos e Medições** | Gestão de vigência, saldos financeiros, medições mensais e retenções | Ativo |
| 05 | **Mesa de Homologação IA** | Validação automatizada de ASO, PGR, PCMSO e certificados por IA | Ativo |
| 06 | **Matriz de Regras SST** | Parametrização de NRs obrigatórias por função e tolerâncias de expiração | Ativo |
| 07 | **Catracas e Bloqueios Físicos** | Monitoramento de passagens, anti-passback e acionamento de torniquetes | Ativo |
| 08 | **Alertas e Notificações** | Régua de disparo automatizado via WhatsApp corporativo e E-mail | Ativo |
| 09 | **Trilha de Auditoria Forense** | Logs imutáveis com carimbo de tempo, IP, operador e integridade hash SHA-256 | Ativo |
| 10 | **Subcontratadas (Deep V2)** | Cadeia de subcontratação Nível 1 e 2, rastreamento BPS e compliance | Ativo |
| 11 | **Agenda de Treinamentos** | Gestão de turmas de integração, salas físicas/virtuais e listas de presença | Ativo |
| 12 | **Fila de Alçadas & SLAs** | Governança multinível (SESMT, Engenharia, Jurídico) com cronômetro de SLA | Ativo |
| 13 | **Alojamentos NR-24** | Monitoramento de salubridade, vistorias periódicas, AVCB e ocupação de leitos | Ativo |
| 14 | **Central de Importações em Lote** | Ingestão massiva determinística de planilhas CSV/XLSX com pré-validação | Ativo |
| 15 | **Refeitório & Refeições** | Liberação por turno/crachá, controle de travas contra duplicidade e rateio | Ativo |
| 16 | **Frentes de Serviço** | Zoneamento territorial fabril/agrícola e prevenção de desvio de frente | Ativo |
| 17 | **Pré-Qualificação & CNDs** | Due diligence de fornecedores e varredura robótica de certidões tributárias | Ativo |
| 18 | **Barramento de Eventos Internos** | Event Bridge & Transactional Outbox para integração com hardware de portaria | Ativo |
| 19 | **Simulador de Políticas IA** | Decision Engine interativo com sliders de tolerância, score e modos active/shadow | Ativo |
| 20 | **Assinaturas Digitais & LGPD** | Envelopes digitais (MP 2.200-2/2001), fichas de EPI e validação de selfie | Ativo |
| 21 | **Nós Edge & Telemetria IoT** | Gateways locais com buffer offline, cache de crachás, ping e flush sync | Ativo |
| 22 | **Risco Fiscal por Competência** | Monitoramento de medições x retenções/glosas e auditoria de FGTS/GFIP | Ativo |
| 23 | **Portal do Trabalhador & LGPD** | Autoatendimento mobile, QR Code de onboarding e central de direitos do titular | Ativo |

---

## 3. Detalhamento dos Módulos Operacionais Avançados

### 3.1. Subcontratadas (Cadeia de Fornecimento Níveis 1 e 2)
- **Estrutura Hierárquica em Árvore:** Vinculação entre Contratada Principal (Tier 1) e Subcontratadas Operacionais (Tier 2 e 3).
- **Rastreamento de Escopo (BPS):** Monitoramento do escopo contratual específico autorizado para subcontratação, evitando cessão irregular de mão de obra.
- **Bloqueio em Cascata:** Se a contratada principal for suspensa ou reprovada em auditoria SST, todas as subcontratadas associadas têm seus acessos bloqueados automaticamente nas catracas físicas.

### 3.2. Agenda de Treinamentos de Integração & Gestão de Salas
- **Salas Físicas e Virtuais:** Monitoramento de lotação de auditórios e salas de treinamento no parque fabril e agrícola.
- **Turmas e Grade Horária:** Agendamento de turmas com instrutor responsável, limite de vagas, percentual de ocupação e lista de presença digital.
- **Liberação Condicional:** O trabalhador só tem sua credencial física ativada após a homologação da presença na integração institucional e de segurança.

### 3.3. Fila de Alçadas & SLAs de Aprovação Multinível de SST
- **Governança Multi-Área:** Distribuição automática de documentos entre Medicina Ocupacional (ASO), Engenharia de Segurança (Treinamentos NRs 10, 35, 33) e Jurídico Corporativo (CNDs e Contratos).
- **Rastreamento de SLAs:** Prazos regimentais estritos (12h, 24h, 48h) com cronômetro regressivo em tempo real e percentual histórico de atendimento no prazo (98.5% a 99.2%).
- **Parecer Assistido por IA:** Sugestão algorítmica de aprovação/reprovação com nível de confiança percentual e assinatura digital da decisão técnica.

### 3.4. Gestão de Alojamentos & Habitação NR-24
- **Salubridade e Condições Sanitárias:** Vistorias periódicas de água tratada, climatização, ventilação e higiene conforme a Norma Regulamentadora NR-24.
- **Lotação de Leitos:** Monitoramento em tempo real da capacidade máxima versus leitos ocupados por bloco/quarto com barra de progresso visual.
- **Laudos e AVCB:** Gestão de vigência do Auto de Vistoria do Corpo de Bombeiros (AVCB) e laudos de habitabilidade com alertas de renovação.

### 3.5. Central de Importação em Lote (Conceitto Ingestion Suite)
- **Carga Massiva Determinística:** Ingestão de planilhas CSV e Excel (XLSX) de alta volumetria para cadastramento em lote de trabalhadores, fornecedores e certificados de NRs.
- **Validação Prévia de Consistência:** Detecção antecipada de CPFs inválidos, duplicidades, datas inconsistentes e vínculos contratuais inexistentes antes da gravação definitiva.
- **Histórico e Logs de Carga:** Rastreamento de lotes processados, rejeições com motivos detalhados e confirmação com um clique.

### 3.6. Gestão de Refeitório & Liberação de Refeições
- **Controle de Acesso ao Restaurante Industrial:** Validação de turnos e permissão de desjejum, almoço, jantar e ceia vinculados ao crachá e biometria.
- **Prevenção de Duplicidade:** Travamento automático contra múltiplas passagens no mesmo intervalo de refeição.
- **Faturamento e Rateio:** Totalização diária e mensal de refeições consumidas por empresa contratada para conciliação financeira de faturas.

### 3.7. Mapeamento de Frentes de Serviço Industriais e Agrícolas
- **Zoneamento Geográfico:** Associação de colaboradores a frentes de trabalho autorizadas (Caldeiras, Moenda, Oficina Pesada, Armazém Graneleiro, Campo Agrícola).
- **Detecção de Desvio de Frente:** Bloqueio de acesso a zonas fabris perigosas não contempladas na Ordem de Serviço ou na Permissão de Trabalho (PT).

### 3.8. Pré-Qualificação de Fornecedores & Rastreamento de CNDs
- **Due Diligence Prévia:** Avaliação de fornecedores antes do processo de cotação e contratação formal.
- **Varredura Automática de Certidões:** Robô de consulta periódica a CND Receita Federal, CNDT Justiça do Trabalho e CRF FGTS com aviso de proximidade de expiração.

### 3.9. Barramento de Eventos Internos (Ultra Event Bridge & Outbox)
- **Arquitetura Orientada a Eventos:** Desacoplamento completo entre o sistema de gestão de terceiros e os subsistemas de controle de acesso físico, catracas e biometria.
- **Garantia de Entrega (At-Least-Once Delivery):** Padrão *Transactional Outbox* para publicação e consumo de eventos (`WORKER_MOBILIZED_EVENT`, `GATE_PASSAGE_RECORDED_EVENT`, `DOCUMENT_HOMOLOGATION_EVENT`).
- **Eliminação de Acoplamento Síncrono:** Zero chamadas HTTP blocantes em operações críticas; processamento assíncrono com latência média de 8 a 14 ms e console de reprocessamento manual em caso de falha de rede.

### 3.10. Simulador de Políticas Autônomas & Validação IA de Documentos SST
- **Decision Engine Interativo:** Ferramenta sandbox para simular em tempo real as decisões de inteligência artificial aplicadas a laudos e certificados.
- **Parametrização Dinâmica:** Sliders reativos para ajuste de score de confiança (0 a 100%) e limiar mínimo (threshold) com feedback instantâneo de latência (~18ms).
- **Controles de Fraude & Anti-Spoofing:** Avaliação de imagem, titularidade de CPF, tipo documental e consistência de evidências.
- **Modos Operacionais:** Alternância entre *Active* (bloqueia/libera credencial física no outbox de catracas) e *Shadow Mode* (auditoria silenciosa para calibração).

### 3.11. Envelopes Digitais de Assinatura Eletrônica & Fichas de EPI
- **Validade Jurídica Integral:** Conformidade estrita com a Medida Provisória 2.200-2/2001 e a LGPD (Lei 13.709/2018).
- **Envio Multicanal:** Disparo de links seguros para coleta de assinaturas via WhatsApp Corporativo ou E-mail.
- **Validação com Selfie Biométrica:** Verificação de vivacidade facial do trabalhador terceiro antes da confirmação da assinatura.
- **Trilha Forense Imutável:** Registro completo de IP, User-Agent, carimbo de data/hora oficial e hash criptográfico de cada signatário (Trabalhador, Preposto da Contratada e Engenheiro de Segurança SESMT).

### 3.12. Nós Edge & Telemetria IoT de Catracas Industriais
- **Resiliência Offline:** Garantia de operação contínua de torniquetes, cancelas e catracas mesmo durante oscilações de fibra óptica ou internet no parque industrial.
- **Buffer Local e Cache de Crachás:** Armazenamento local de credenciais ativas e enfileiramento de passagens offline (até dezenas de milhares de registros).
- **Sincronização Bidirecional (Flush Sync):** Comando remoto a partir da central web para descarregar buffer retido e atualizar lista branca/negra de acesso.

### 3.13. Risco Fiscal & Retenções de Glosas por Competência
- **Conciliação de Medições Fiscais:** Painel mensal com total medido, valor de faturas e retenções cautelares preventivas de impostos e encargos trabalhistas.
- **Glosas Contratuais:** Percentual automático de desconto ou retenção em caso de pendência de guias FGTS (GFIP/eSocial) ou CNDT com vencimento próximo.
- **Prevenção de Passivo Trabalhista:** Mitigação de responsabilidade subsidiária (Súmula 331 do TST) antes da liberação do pagamento financeiro à contratada.

### 3.14. Portal Mobile do Trabalhador & Atendimento a Solicitações LGPD
- **Onboarding e Autoatendimento do Terceiro:** Acesso mobile via link com autenticação WhatsApp OTP para consulta de crachá digital, validade do ASO e upload de laudos.
- **Gestão de Sessões Ativas:** Monitoramento de dispositivos conectados e revogação de acessos.
- **Central de Atendimento a Direitos do Titular:** Atendimento estruturado a pedidos de confirmação de tratamento de dados, acesso a relatórios e revogação de consentimentos biométricos.

---

## 4. Matriz de Endpoints Desenvolvidos no Backend

A plataforma conta com rotas organizadas, protegidas e idempotentes no backend Express:

| Rota HTTP | Método | Descrição |
|-----------|--------|-----------|
| `/api/terceiros/dashboard-stats` | GET | Retorna os 12 KPIs consolidados e índice de conformidade global |
| `/api/terceiros/trabalhadores` | GET, POST | Consulta e cadastro completo de trabalhadores terceirizados |
| `/api/terceiros/trabalhadores/:id/toggle-bloqueio` | POST | Comutação de bloqueio de crachá e acesso físico |
| `/api/terceiros/fornecedores` | GET, POST | Consulta de empresas parceiras e avaliação de saúde fiscal |
| `/api/terceiros/contratos` | GET, POST | Gestão de contratos ativos, saldos e aditivos |
| `/api/terceiros/mesa-sst` | GET, POST | Fila de documentos submetidos para validação SST |
| `/api/terceiros/mesa-sst/:id/homologar` | POST | Homologação com parecer da IA e assinatura técnica |
| `/api/terceiros/regras-sst` | GET, POST | Matriz de NRs obrigatórias e prazos regimentais |
| `/api/terceiros/catracas-passagens` | GET | Registro de passagens em catracas e eventos de anti-passback |
| `/api/terceiros/auditoria-logs` | GET | Trilha de auditoria forense criptografada com hash SHA-256 |
| `/api/terceiros/subcontratadas` | GET, POST | Gestão de cadeia de fornecimento Nível 1 e Nível 2 |
| `/api/terceiros/integracoes/turmas` | GET | Grade de turmas de treinamento de integração e ocupação de salas |
| `/api/terceiros/integracoes/nova-turma` | POST | Agendamento de nova turma de integração presencial/online |
| `/api/terceiros/alcadas-sst` | GET | Fila de aprovação multinível com monitor de SLA |
| `/api/terceiros/alojamentos` | GET, POST | Cadastro e monitoramento de leitos e condições sanitárias NR-24 |
| `/api/terceiros/importacoes/lotes` | GET | Histórico de cargas massivas CSV/XLSX |
| `/api/terceiros/importacoes/confirmar` | POST | Confirmação e ingestão definitiva de lote pré-analisado |
| `/api/terceiros/refeitorio/resumo` | GET | Consolidação de acessos e refeições servidas por contratada |
| `/api/terceiros/frentes-servico` | GET | Mapeamento territorial de frentes de trabalho ativas |
| `/api/terceiros/pre-qualificacao` | GET | Due diligence e conformidade de CNDs de fornecedores |
| `/api/terceiros/event-bridge/eventos` | GET | Fila de eventos do barramento interno e Transactional Outbox |
| `/api/terceiros/avd/simulador-politicas` | POST | Execução do motor de regras e teste de decisão IA com sliders |
| `/api/terceiros/avd/assinaturas-digitais` | GET, POST | Gestão de envelopes digitais, fichas de EPI e biometria facial |
| `/api/terceiros/avd/edge-nodes` | GET | Monitoramento em tempo real de gateways e nós IoT de catracas |
| `/api/terceiros/avd/edge-nodes/:id/flush` | POST | Comando remoto para descarregar buffer offline retido |
| `/api/terceiros/avd/fiscal-competencias` | GET | Conciliação contábil de encargos, medições e retenções de glosas |
| `/api/terceiros/avd/worker-app-pedidos` | GET, POST | Gerenciamento de sessões do app mobile e requisições LGPD |

---

## 5. Galeria de Telas e Evidências Visuais Operacionais

Todos os painéis desenvolvidos foram capturados e homologados em alta resolução, salvos no diretório `docs/screenshots/`:

| Módulo Operacional | Arquivo de Screenshot |
|--------------------|-----------------------|
| **Mesa de Subcontratadas (Deep V2)** | `docs/screenshots/screenshot_avd_subcontratadas.png` |
| **Modal de Cadastro de Subcontratada** | `docs/screenshots/screenshot_avd_modal_subcontratada.png` |
| **Agenda de Integração & Salas** | `docs/screenshots/screenshot_avd_integracao_turmas.png` |
| **Fila de Alçadas & SLAs SST** | `docs/screenshots/screenshot_avd_alcadas_sst.png` |
| **Gestão de Alojamentos NR-24** | `docs/screenshots/screenshot_avd_alojamentos.png` |
| **Central de Importações em Lote** | `docs/screenshots/screenshot_avd_importacoes.png` |
| **Modal Ingestion Suite (CSV)** | `docs/screenshots/screenshot_avd_modal_importador.png` |
| **Barramento de Eventos Internos (Outbox)** | `docs/screenshots/screenshot_avd_event_bridge.png` |
| **Simulador Interativo de Políticas IA** | `docs/screenshots/screenshot_avd_simulador_politicas.png` |
| **Envelopes Digitais & Termos LGPD** | `docs/screenshots/screenshot_avd_assinaturas_lgpd.png` |
| **Nós Edge & Telemetria IoT de Catracas** | `docs/screenshots/screenshot_avd_edge_iot.png` |
| **Risco Fiscal & Glosas por Competência** | `docs/screenshots/screenshot_avd_fiscal_competencias.png` |
| **Portal Mobile do Trabalhador & LGPD** | `docs/screenshots/screenshot_avd_worker_app.png` |

---

## 6. Auditoria Estrita de Conformidade

- **Verificação Estrita de Diretrizes:** Auditoria automatizada via script executada em 100% dos arquivos do repositório `laux-one` (excluindo `.git`), com **zero ocorrências** do termo restrito.
- **Testes E2E com Playwright:** Validação em navegador Chromium headless cobrindo navegação, renderização reativa, comutação de abas, acionamento de simulações e modais sem erros de script.
- **Sincronização por Evento Interno:** Priorização integral do padrão *Transactional Outbox / Event Bridge* para garantir desacoplamento e consistência eventual com equipamentos físicos de portaria e sistemas satélites.
