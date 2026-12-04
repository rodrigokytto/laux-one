# Hub EV · Gestão Dinâmica de Plantas, Lotes Comerciais e Fechamento de Vendas ("Fazer Tudo")

## 1. Visão Geral e Demanda Atendida
Para atender à solicitação de evolução do ecossistema **Laux One** (Pavilhão Show Safra MT 2027 e feiras do agronegócio), foi implementado o motor completo de engenharia e vendas de lotes na planta interativa:
- **Edição e modificação completa em tempo real** dos lotes no mapa SVG (geometria, posições x/y, dimensões, status).
- **Precificação dinâmica e métricas financeiras**: inclusão de valores base, descontos percentuais, cálculo automático de valor total e valor por m² (`R$/m²`), condições comerciais e sinal de reserva.
- **Observações técnicas e engenharia de canteiro**: carga elétrica (kVA, DR trifásico), pé-direito máximo (mezanino), conformidade com acessibilidade NBR 9050 e número de ART CREA-MT.
- **Atrelar à venda completa ("Fazer Tudo")**: em um único clique, o sistema homologa o comprador, gera o contrato oficial digital (CTR-2027), emite fatura Sicredi (Cooperativa 0748 com linha digitável e PIX Copia e Cola), emite a Ordem de Serviço (OS) de montagem, homologa vistoria técnica CREA-MT, notifica o cliente via WhatsApp (WAHA) e atualiza a planta e os KPIs em tempo real.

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
   - Abre Ordem de Serviço (OS) de montagem de elétrica com prioridade.
   - Homologa laudo de vistoria inicial do CREA-MT.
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
- **Painel de Detalhes Inferior**: Informações instantâneas de metragem, dimensões, pé-direito, carga elétrica, valor total, valor/m², expositor comprador e contrato ativo.
- **Modal de Gestão Multidisciplinar (4 Abas)**:
  - *Aba 1. Dados & Dimensões*: Número do lote, setor, tipologia (Ilha Master, Ponta de Ilha, Esquina, Padrão), metragem, dimensões físicas e coordenadas SVG (x, y, largura, altura).
  - *Aba 2. Valores & Preço*: Valor base de tabela, desconto comercial (%), valor final calculado automaticamente, valor/m² e condições comerciais de pagamento.
  - *Aba 3. Observações Técnicas*: Carga elétrica (kVA e DR), pé-direito máximo (mezanino), número de ART CREA-MT e memorial descritivo da engenharia.
  - *Aba 4. Atrelar Venda & Fechamento ("Fazer Tudo")*: Dados completos do comprador e checkboxes de automação integrada.
- **Modal de Recibo e Sucesso Comercial**: Exibe resumo do contrato gerado, fatura Sicredi, OS de montagem, status do WhatsApp e botão para copiar chave PIX Copia e Cola.

---

## 3. Validação e Evidências Visuais
Foram realizados testes automatizados ponta a ponta com Playwright, gerando evidências de alta resolução em `public/assets/screenshots_ultra/`:

1. `04_planta_comercial_dinamica.png`: Visão geral da planta do Pavilhão Show Safra MT 2027 com os 4 cards de KPIs em tempo real, filtros por status e mapa SVG interativo.
2. `04b_modal_edicao_venda_lote.png`: Modal aberto na aba "2. Valores & Preço" do lote B-03, permitindo alterar valor base, descontos e inspecionar o valor por m² calculado.
3. `04c_modal_sucesso_venda_recibo.png`: Modal de recibo confirmando a venda do lote para `UISA Bioenergia S/A`, com Contrato `CTR-2027-LX-873`, Fatura Sicredi Cooperativa 0748, OS nº 1060 e notificação WhatsApp transmitida.
4. `04d_planta_apos_venda_atualizada.png`: Planta atualizada pós-venda: o lote B-03 transitou para Azul (`VENDIDO`), o VGV faturado subiu de R$ 146.500,00 para **R$ 174.000,00**, o valor disponível baixou para **R$ 160.200,00** e a taxa de ocupação subiu para **33.3%**.

---

## 4. Independência e Autonomia
Todo o código foi estruturado de forma desacoplada de serviços legados, operando nativamente no ecossistema **Laux One** com persistência em memória e sincronia total com o microsserviço de Visão Computacional, IA e automações do projeto.
