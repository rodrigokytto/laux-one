# Hub EV · Gestão Dinâmica de Plantas, Lotes Comerciais e Fechamento de Vendas ("Fazer Tudo")

## 1. Visão Geral e Demanda Atendida
Para atender integralmente à solicitação do ecossistema **Laux One** (Pavilhão Show Safra MT 2027 e feiras do agronegócio), foi implementado o motor completo de engenharia e vendas de lotes na planta interativa:
- **Edição e modificação completa em tempo real**: ajuste geométrico fino com controles visuais de Nudge (eixos X/Y, largura e altura) com preview imediato no mapa SVG.
- **Precificação dinâmica e métricas financeiras**: inclusão de valores base, descontos percentuais, cálculo automático de valor total e valor por m² (`R$/m²`).
- **Simulador de Parcelamento Sicredi Agro**: cálculo em tempo real para modalidades À Vista com 5% de desconto, 3x sem juros, Plano Safra 30/70 (30% entrada + 70% na colheita) e 6x Cooperado com taxa de 0.99% a.m.
- **Assistente de IA de Engenharia**: gerador automático de Memorial Descritivo técnico com carga elétrica (kVA, DR trifásico), pé-direito máximo (mezanino), conformidade com acessibilidade NBR 9050 e ART CREA-MT.
- **Atrelar à venda completa ("Fazer Tudo")**: em um único clique, o sistema homologa o comprador, gera o contrato oficial digital (CTR-2027), emite fatura Sicredi (Cooperativa 0748 com linha digitável e PIX Copia e Cola), emite a Ordem de Serviço (OS) de montagem, homologa vistoria técnica CREA-MT, notifica o cliente via WhatsApp (WAHA) e atualiza a planta e os KPIs em tempo real.
- **Modais de Inspeção de Documentos Oficiais**: visualizadores ricos de alta fidelidade para o Contrato CTR-2027 com certificação ICP-Brasil e SHA-256, Boleto Híbrido Sicredi com QR Code PIX, Ordem de Serviço com diagrama unifilar e Certidão CREA-MT.
- **Sincronização em Tempo Real da Lista de Chamados / OS**: a aba de Ordens de Serviço reflete instantaneamente as novas OS abertas a partir da venda dos lotes.

---

## 2. Arquitetura Implementada

### 2.1 Backend REST (`apps/plataforma/server.js`)
Endpoints especializados sob `/api/plantas/lotes`:
1. `GET /api/plantas/lotes`: Retorna os lotes cadastrados e o resumo financeiro consolidado:
   - `vgvTotal`: Valor Geral de Vendas total do pavilhão
   - `totalVendido`: Montante já faturado/contratado
   - `totalDisponivel`: Valor livre para venda imediata
   - `taxaOcupacaoPct`: Percentual de ocupação em tempo real
   - `lotesVendidos`, `lotesReservados`, `lotesLivres`, `totalLotes`
2. `GET /api/plantas/lotes/:id`: Consulta os detalhes técnicos e comerciais de um lote específico.
3. `POST /api/plantas/lotes`: Adiciona um novo lote ou setor na planta.
4. `PUT /api/plantas/lotes/:id`: Atualiza dados, dimensões, preços, observações de engenharia e posicionamento SVG.
5. `POST /api/plantas/lotes/:id/vender`: Executa o fechamento completo da venda ("Fazer Tudo"):
   - Vincula os dados do expositor (Razão Social, CNPJ, Contato, E-mail, Telefone).
   - Altera o status do lote para `VENDIDO`.
   - Gera o Contrato Oficial com numeração sequencial e hash SHA-256.
   - Emite Fatura Sicredi (Banco 748, Cooperativa 0748) com Linha Digitável e payload oficial PIX Copia e Cola.
   - Abre Ordem de Serviço (OS) de montagem de elétrica com prioridade em `ORDENS_SERVICO`.
   - Homologa laudo de vistoria inicial do CREA-MT em `VISTORIAS_DB`.
   - Dispara evento no `eventBus` interno da plataforma.
   - Registra despacho do aviso pericial via WhatsApp Cloud API / WAHA.
6. `POST /api/plantas/lotes/:id/reservar`: Bloqueia o lote por 48 horas em negociação ativa.
7. `POST /api/plantas/lotes/:id/liberar`: Retorna o lote para o status `DISPONIVEL`.
8. `DELETE /api/plantas/lotes/:id`: Remove o lote da planta.

### 2.2 Frontend Dinâmico (`public/js/planta-gestao-venda.js` & React `PlantaPavilhaoInterativa.tsx`)
- **Motor SVG Dinâmico**: Renderização vetorial reativa com paleta do Design System Pure Light & Air:
  - **Verde Esmeralda (`#10b981` / `#ecfdf5`)**: Lotes Disponíveis para venda.
  - **Âmbar Dourado (`#d97706` / `#fffbeb`)**: Lotes Reservados com sinal em negociação.
  - **Azul Royal (`#2563eb` / `#eff6ff`)**: Lotes Vendidos e Contratados.
  - **Ardósia com Sombra (`#0f172a`)**: Lote atualmente selecionado com glow de destaque.
- **Controles Geométricos em Tempo Real (Live Nudge)**:
  - Botões para mover X (`-10 / +10`), mover Y (`-10 / +10`), redimensionar largura W e altura H.
  - Listener em tempo real nos inputs numéricos que reflete instantaneamente as coordenadas e dimensões no elemento `<g>` correspondente do SVG.
- **Simulador de Parcelamento Sicredi Agro**:
  - Modalidades integradas com cálculo instantâneo de parcelas, datas de vencimento e valores:
    * À Vista (-5% de desconto automático no PIX);
    * 3x Sem Juros no Boleto Sicredi (Cooperativa 0748);
    * Plano Safra 30/70 (30% de entrada no ato + 70% na colheita em março/2027);
    * 6x Financiamento Cooperado Sicredi Agro com taxa de 0.99% a.m.
- **Gerador de Memorial Descritivo de Engenharia com IA**:
  - Monta automaticamente relatório técnico com especificações elétricas (kVA, DR residual 30mA, aterramento TT conforme NBR 5410), normas de pé-direito e mezanino, rampa de acessibilidade NBR 9050, exigência de extintores PQS 4kg e número de ART CREA-MT vinculada.
- **Quatro Modais Oficiais de Inspeção de Documentos**:
  1. `modal-visualizar-contrato`: Instrumento Particular de Locação Comercial com qualificações formais, cláusulas contratuais de vigência, infraestrutura, foro de Lucas do Rio Verde/MT, assinaturas eletrônicas Gov.br / ICP-Brasil e hash SHA-256.
  2. `modal-visualizar-fatura-sicredi`: Boleto Híbrido Sicredi (Banco 748, Cooperativa 0748) com linha digitável, QR Code PIX renderizado e dados do pagador.
  3. `modal-visualizar-os`: Ordem de Serviço de montagem de canteiro e ligação elétrica com diagrama unifilar de alimentação e checklist técnico de liberação.
  4. `modal-visualizar-vistoria-crea`: Laudo Técnico e Certidão de Vistoria Inicial CREA-MT com carimbo de homologado e conformidade com normas ABNT.

---

## 3. Validação e Evidências Visuais (Testes Automatizados Ponta a Ponta)
Foram executados testes automatizados com Playwright em Chromium headless, cobrindo todos os cenários com geração de evidências em `public/assets/screenshots_ultra/`:

1. `04_planta_comercial_dinamica.png`: Visão geral da planta do Pavilhão Show Safra MT 2027 com os 4 cards de KPIs em tempo real, filtros por status e mapa SVG interativo.
2. `04b_modal_edicao_venda_lote.png`: Modal aberto exibindo o Memorial Descritivo de Engenharia gerado pela IA técnica, controles de Nudge geométrico e Simulador Sicredi Agro.
3. `04c_modal_sucesso_venda_recibo.png`: Modal de recibo confirmando a venda do lote B-03 para `UISA Bioenergia S/A`, com Contrato `CTR-2027-LX-463`, Fatura Sicredi Cooperativa 0748, OS nº 1055, notificação WhatsApp e os 4 botões de artefatos oficiais.
4. `04d_planta_apos_venda_atualizada.png`: Planta atualizada pós-venda: o lote B-03 transitou para Azul (`VENDIDO`), o VGV faturado subiu de R$ 146.500,00 para **R$ 174.000,00**, o valor disponível baixou para **R$ 160.200,00** e a taxa de ocupação subiu para **33.3%**.
5. `04e_modal_contrato_oficial_ctr2027.png`: Visualização completa do Contrato Oficial CTR-2027 digital formatado para impressão e exportação com hash de autenticidade.
6. `04f_modal_boleto_sicredi_pix.png`: Visualização do Boleto Híbrido Sicredi com QR Code PIX dinâmico e linha digitável padronizada Febraban.
7. `04g_modal_os_montagem_tecnica.png`: Visualização da Ordem de Serviço de Montagem Técnica com diagrama unifilar elétrico e equipe designada.
8. `04h_modal_laudo_vistoria_crea.png`: Visualização da Certidão e Laudo de Vistoria Técnica CREA-MT com parecer conclusivo de engenharia homologado.
9. `04i_lista_os_sincronizada.png`: Aba de Ordens de Serviço refletindo em tempo real a nova OS nº 1055 aberta com badge verde `NOVA`.

---

## 4. Independência e Autonomia
Todo o código opera nativamente no ecossistema **Laux One** com persistência em memória, sincronia total com o microsserviço de Visão Computacional, IA, câmeras RTSP e automações do projeto.
