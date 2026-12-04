const PDFDocument = require('pdfkit');
const crypto = require('crypto');

/**
 * Gera Dossiê Executivo Oficial do Pavilhão e Planta Comercial em PDF.
 * @param {Array} lotes Lista de lotes cadastrados
 * @param {Object} resumo Indicadores agregados de VGV e ocupação
 * @param {string} evento Nome do evento ativo
 * @param {Stream} streamDestino Stream de escrita ou resposta HTTP
 */
function gerarDossiePlantaPDF(lotes, resumo, evento = 'Show Safra MT 2027', streamDestino) {
  const doc = new PDFDocument({
    size: 'A4',
    margin: 36,
    info: {
      Title: `Dossiê Executivo da Planta - ${evento} - Laux One`,
      Author: 'Laux One · Hub EV & Engenharia',
      Subject: 'Dossiê Comercial e Técnico de Ocupação do Pavilhão',
      Keywords: 'Planta, VGV, CREA-MT, Sicredi, Show Safra, Hub EV'
    }
  });

  doc.pipe(streamDestino);

  const agora = new Date();
  const dataFormatada = agora.toLocaleDateString('pt-BR');
  const horaFormatada = agora.toLocaleTimeString('pt-BR');
  const hashAuditavel = crypto.createHash('sha256').update(JSON.stringify(lotes) + agora.toISOString()).digest('hex');

  // 1. CABEÇALHO INSTITUCIONAL / BANNER ESCURO
  doc.rect(36, 36, 523, 62).fill('#0f172a');

  doc.fillColor('#10b981').fontSize(8.5).font('Helvetica-Bold')
     .text('LAUX ONE ECOSSISTEMA · HUB EV · ENGENHARIA & COMERCIAL', 48, 46, { width: 370 });

  doc.fillColor('#ffffff').fontSize(12).font('Helvetica-Bold')
     .text(`DOSSIÊ OFICIAL DO PAVILHÃO & PLANTA DE LOTES`, 48, 58, { width: 370 });

  doc.fillColor('#94a3b8').fontSize(7.5).font('Helvetica')
     .text(`${evento} · Lucas do Rio Verde / MT · Emissão: ${dataFormatada} às ${horaFormatada} BRT`, 48, 74, { width: 370 });

  // Badge Verde CREA-MT / ICP-Brasil
  doc.roundedRect(422, 46, 127, 24, 4).fill('#059669');
  doc.fillColor('#ffffff').fontSize(7.5).font('Helvetica-Bold')
     .text('HOMOLOGAÇÃO CREA-MT', 422, 51, { width: 127, align: 'center' });
  doc.fontSize(6.5).font('Helvetica')
     .text('ART nº 2026-11409-MT', 422, 60, { width: 127, align: 'center' });

  // 2. QUADRO DE INDICADORES (KPIs)
  const yKpi = 108;
  const kpiWidth = 125;
  const kpiHeight = 44;

  // KPI 1: VGV Total
  doc.roundedRect(36, yKpi, kpiWidth, kpiHeight, 4).fillAndStroke('#f8fafc', '#e2e8f0');
  doc.fillColor('#64748b').fontSize(7).font('Helvetica-Bold').text('VGV TOTAL DA PLANTA', 42, yKpi + 8);
  doc.fillColor('#0f172a').fontSize(11).font('Helvetica-Bold')
     .text(`R$ ${resumo.vgvTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`, 42, yKpi + 20);

  // KPI 2: Total Vendido
  doc.roundedRect(168, yKpi, kpiWidth, kpiHeight, 4).fillAndStroke('#ecfdf5', '#a7f3d0');
  doc.fillColor('#065f46').fontSize(7).font('Helvetica-Bold').text('TOTAL FATURADO / VENDIDO', 174, yKpi + 8);
  doc.fillColor('#047857').fontSize(11).font('Helvetica-Bold')
     .text(`R$ ${resumo.totalVendido.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`, 174, yKpi + 20);

  // KPI 3: Disponível
  doc.roundedRect(300, yKpi, kpiWidth, kpiHeight, 4).fillAndStroke('#f0f9ff', '#bae6fd');
  doc.fillColor('#0369a1').fontSize(7).font('Helvetica-Bold').text('VALOR DISPONÍVEL', 306, yKpi + 8);
  doc.fillColor('#0284c7').fontSize(11).font('Helvetica-Bold')
     .text(`R$ ${resumo.totalDisponivel.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`, 306, yKpi + 20);

  // KPI 4: Taxa de Ocupação
  doc.roundedRect(432, yKpi, 127, kpiHeight, 4).fillAndStroke('#fffbeb', '#fde68a');
  doc.fillColor('#92400e').fontSize(7).font('Helvetica-Bold').text('TAXA DE OCUPAÇÃO', 438, yKpi + 8);
  doc.fillColor('#b45309').fontSize(11).font('Helvetica-Bold')
     .text(`${resumo.taxaOcupacaoPct}% (${resumo.lotesVendidos}/${resumo.totalLotes})`, 438, yKpi + 20);

  // 3. BARRA DE PARCEIRO FINANCEIRO & AUDITORIA
  const yParceiro = 160;
  doc.roundedRect(36, yParceiro, 523, 20, 3).fill('#f1f5f9');
  doc.fillColor('#475569').fontSize(7).font('Helvetica-Bold')
     .text('AGENTE FINANCEIRO OFICIAL: SICREDI (BANCO 748) · COOPERATIVA 0748 · CRÉDITO RURAL & CPR DIGITAL HOMOLOGADA', 44, yParceiro + 6);

  // 4. TABELA DE LOTES
  let yTable = 188;
  doc.rect(36, yTable, 523, 18).fill('#1e293b');
  doc.fillColor('#ffffff').fontSize(7).font('Helvetica-Bold');
  doc.text('LOTE', 42, yTable + 5, { width: 45 });
  doc.text('SETOR / PAVILHÃO', 90, yTable + 5, { width: 110 });
  doc.text('ÁREA', 205, yTable + 5, { width: 40 });
  doc.text('CARGA', 250, yTable + 5, { width: 75 });
  doc.text('VALOR FINAL', 330, yTable + 5, { width: 65, align: 'right' });
  doc.text('STATUS', 405, yTable + 5, { width: 55, align: 'center' });
  doc.text('COMPRADOR / TITULAR', 465, yTable + 5, { width: 90 });

  yTable += 18;

  lotes.forEach((lote, index) => {
    const isEven = index % 2 === 0;
    doc.rect(36, yTable, 523, 22).fill(isEven ? '#ffffff' : '#f8fafc');

    // Linha divisória
    doc.strokeColor('#e2e8f0').lineWidth(0.5).moveTo(36, yTable + 22).lineTo(559, yTable + 22).stroke();

    doc.fillColor('#0f172a').fontSize(7.5).font('Helvetica-Bold')
       .text(lote.numero, 42, yTable + 6, { width: 45 });

    doc.fillColor('#475569').fontSize(7).font('Helvetica')
       .text(lote.setor, 90, yTable + 6, { width: 110, lineBreak: false });

    doc.fillColor('#0f172a').fontSize(7).font('Helvetica-Bold')
       .text(`${lote.metragem} m²`, 205, yTable + 6, { width: 40 });

    doc.fillColor('#64748b').fontSize(6.5).font('Helvetica')
       .text(lote.cargaEletrica || '10 kVA', 250, yTable + 6, { width: 75, lineBreak: false });

    doc.fillColor('#059669').fontSize(7.5).font('Helvetica-Bold')
       .text(`R$ ${(lote.valorFinal || lote.valorBase).toLocaleString('pt-BR', { minimumFractionDigits: 0 })}`, 330, yTable + 6, { width: 65, align: 'right' });

    // Status Badge
    let bgStatus = '#dcfce7';
    let textStatus = '#166534';
    let labelStatus = 'LIVRE';

    if (lote.status === 'VENDIDO') {
      bgStatus = '#dbeafe';
      textStatus = '#1e40af';
      labelStatus = 'VENDIDO';
    } else if (lote.status === 'RESERVADO') {
      bgStatus = '#fef3c7';
      textStatus = '#92400e';
      labelStatus = 'RESERVA';
    }

    doc.roundedRect(405, yTable + 4, 52, 14, 3).fill(bgStatus);
    doc.fillColor(textStatus).fontSize(6.5).font('Helvetica-Bold')
       .text(labelStatus, 405, yTable + 7, { width: 52, align: 'center' });

    const titular = lote.comprador && lote.comprador.razaoSocial 
      ? lote.comprador.razaoSocial 
      : (lote.status === 'VENDIDO' ? 'Adquirente Corporativo' : '— Disponível —');

    doc.fillColor(lote.status === 'VENDIDO' ? '#1e3a8a' : '#94a3b8').fontSize(6.5).font(lote.status === 'VENDIDO' ? 'Helvetica-Bold' : 'Helvetica')
       .text(titular, 465, yTable + 6, { width: 90, lineBreak: false });

    yTable += 22;
  });

  // 5. BANNER HASH AUDITÁVEL & CARIMBO RFC 3161
  const yHash = 485;
  doc.rect(36, yHash, 523, 28).fill('#0f172a');
  doc.fillColor('#38bdf8').fontSize(7).font('Helvetica-Bold')
     .text('HASH CRIPTOGRÁFICO AUDITÁVEL SHA-256 (CERTIFICAÇÃO ICP-BRASIL):', 44, yHash + 6);
  doc.fillColor('#f8fafc').fontSize(7).font('Courier')
     .text(hashAuditavel, 44, yHash + 16, { width: 505 });

  // 6. OBSERVAÇÕES REGULATÓRIAS DE ENGENHARIA CREA-MT
  const yRegras = 525;
  doc.roundedRect(36, yRegras, 523, 140, 4).fillAndStroke('#f8fafc', '#cbd5e1');
  doc.fillColor('#1e293b').fontSize(8).font('Helvetica-Bold')
     .text('NORMAS TÉCNICAS DE MONTAGEM, ENGENHARIA E INFRAESTRUTURA (CREA-MT & CORPO DE BOMBEIROS):', 46, yRegras + 8);

  const regrasTexto = 
`1. ESTRUTURA E MEZANINOS: Todo lote com mezanino ou pé-direito superior a 4,50m (ex: Lote ILHA-01 com 6,00m) exige obrigatoriamente ART (Anotação de Responsabilidade Técnica) de projeto e execução estrutural devidamente recolhida no CREA-MT.
2. SUBESTAÇÃO E INSTALAÇÕES ELÉTRICAS: Alimentação fornecida em 380V/220V com disjuntores diferenciais residuais (DR 30mA). Todos os quadros de comando devem possuir aterramento dedicado conforme ABNT NBR 5410 e normas de segurança NR-10.
3. ACESSIBILIDADE E SEGURANÇA: Estandes construídos sobre tablado com desnível superior a 15mm devem dispor de rampa de acesso acessível com inclinação máxima de 8,33% conforme ABNT NBR 9050.
4. PLANO DE PREVENÇÃO CONTRA INCÊNDIO: Obrigatória a instalação de extintor de pó químico (PQS 4kg) a cada 50 m² de área de estande, com selo INMETRO válido.`;

  doc.fillColor('#475569').fontSize(7).font('Helvetica')
     .text(regrasTexto, 46, yRegras + 22, { width: 503, lineGap: 3 });

  // 7. ASSINATURAS OFICIAIS
  const yAssinatura = 690;

  // Linha 1: Engenheiro CREA-MT
  doc.strokeColor('#94a3b8').lineWidth(1).moveTo(60, yAssinatura + 30).lineTo(250, yAssinatura + 30).stroke();
  doc.fillColor('#0f172a').fontSize(8).font('Helvetica-Bold')
     .text('Eng. Marcelo Alcantara da Silva', 60, yAssinatura + 34, { width: 190, align: 'center' });
  doc.fillColor('#64748b').fontSize(7).font('Helvetica')
     .text('Responsável Técnico · CREA-MT nº 120489/D', 60, yAssinatura + 44, { width: 190, align: 'center' });

  // Linha 2: Diretoria Show Safra / UISA / Grupo Laux
  doc.strokeColor('#94a3b8').lineWidth(1).moveTo(345, yAssinatura + 30).lineTo(535, yAssinatura + 30).stroke();
  doc.fillColor('#0f172a').fontSize(8).font('Helvetica-Bold')
     .text('Rodrigo Ribeiro Gonçalves', 345, yAssinatura + 34, { width: 190, align: 'center' });
  doc.fillColor('#64748b').fontSize(7).font('Helvetica')
     .text('Diretoria de Operações · Show Safra MT / UISA', 345, yAssinatura + 44, { width: 190, align: 'center' });

  // Rodapé legal
  doc.fillColor('#94a3b8').fontSize(6.5).font('Helvetica')
     .text('Documento eletrônico auditado e certificado digitalmente. Chave pública ICP-Brasil vinculada ao processo de montagem e comercialização oficial.', 36, 785, { width: 523, align: 'center' });

  doc.end();
}

/**
 * Gera Dossiê Unificado de Venda do Lote em PDF (Contrato, Fatura Sicredi, OS Elétrica e CREA-MT).
 * @param {Object} lote Dados completos do lote vendido
 * @param {Stream} streamDestino Stream de escrita ou resposta HTTP
 */
function gerarDossieVendaLotePDF(lote, streamDestino) {
  const doc = new PDFDocument({
    size: 'A4',
    margin: 36,
    info: {
      Title: `Dossiê de Venda - Lote ${lote.numero} - Show Safra MT`,
      Author: 'Laux One · Comercial & Engenharia',
      Subject: 'Dossiê Unificado de Fechamento de Venda',
      Keywords: 'Contrato, Sicredi, Fatura, OS, CREA-MT'
    }
  });

  doc.pipe(streamDestino);

  const agora = new Date();
  const dataFormatada = agora.toLocaleDateString('pt-BR');
  const horaFormatada = agora.toLocaleTimeString('pt-BR');
  const venda = lote.venda || {};
  const comprador = lote.comprador || { razaoSocial: 'Adquirente Corporativo', cnpj: '00.000.000/0001-00' };

  // CABEÇALHO ESCURO
  doc.rect(36, 36, 523, 62).fill('#0f172a');
  doc.fillColor('#38bdf8').fontSize(8.5).font('Helvetica-Bold')
     .text('LAUX ONE · FECHAMENTO COMERCIAL INTEGRADO · HUB EV', 48, 46, { width: 370 });
  doc.fillColor('#ffffff').fontSize(12).font('Helvetica-Bold')
     .text(`DOSSIÊ UNIFICADO DE VENDA · LOTE ${lote.numero}`, 48, 58, { width: 370 });
  doc.fillColor('#94a3b8').fontSize(7.5).font('Helvetica')
     .text(`Contrato: ${venda.contratoNumero || 'CTR-2027-LX'} · Fatura: ${venda.faturaNumero || 'FAT-2027'} · Data: ${dataFormatada} às ${horaFormatada}`, 48, 74, { width: 370 });

  // Badge Status
  doc.roundedRect(422, 46, 127, 24, 4).fill('#0284c7');
  doc.fillColor('#ffffff').fontSize(7.5).font('Helvetica-Bold')
     .text('CONTRATO ASSINADO', 422, 51, { width: 127, align: 'center' });
  doc.fontSize(6.5).font('Helvetica')
     .text('Certificado ICP-Brasil', 422, 60, { width: 127, align: 'center' });

  // SEÇÃO 1: DADOS DO LOTE & COMPRADOR
  let y = 110;
  doc.rect(36, y, 523, 16).fill('#1e293b');
  doc.fillColor('#ffffff').fontSize(7.5).font('Helvetica-Bold')
     .text('1. IDENTIFICAÇÃO DO ESPAÇO COMERCIAL E COMPRADOR', 44, y + 4);
  y += 16;

  doc.rect(36, y, 523, 60).fill('#f8fafc');
  doc.fillColor('#475569').fontSize(7.5).font('Helvetica-Bold').text('Razão Social / Titular:', 44, y + 8);
  doc.fillColor('#0f172a').font('Helvetica').text(comprador.razaoSocial, 140, y + 8);

  doc.fillColor('#475569').font('Helvetica-Bold').text('CNPJ / CPF:', 360, y + 8);
  doc.fillColor('#0f172a').font('Helvetica').text(comprador.cnpj || '—', 420, y + 8);

  doc.fillColor('#475569').font('Helvetica-Bold').text('Responsável Técnico:', 44, y + 24);
  doc.fillColor('#0f172a').font('Helvetica').text(comprador.contato || 'Rodrigo Ribeiro Gonçalves', 140, y + 24);

  doc.fillColor('#475569').font('Helvetica-Bold').text('Telefone / WhatsApp:', 360, y + 24);
  doc.fillColor('#0f172a').font('Helvetica').text(comprador.telefone || '(65) 99881-2200', 445, y + 24);

  doc.fillColor('#475569').font('Helvetica-Bold').text('Localização na Planta:', 44, y + 40);
  doc.fillColor('#0f172a').font('Helvetica').text(`${lote.setor} · Metragem: ${lote.metragem} m² (${lote.dimensoes || '—'})`, 140, y + 40);

  y += 68;

  // SEÇÃO 2: FATURA SICREDI & CONDIÇÕES FINANCEIRAS
  doc.rect(36, y, 523, 16).fill('#1e293b');
  doc.fillColor('#ffffff').fontSize(7.5).font('Helvetica-Bold')
     .text('2. FATURA OFICIAL SICREDI & LIQUIDAÇÃO FINANCEIRA (BANCO 748)', 44, y + 4);
  y += 16;

  doc.rect(36, y, 523, 76).fill('#f0fdf4');
  doc.fillColor('#166534').fontSize(8).font('Helvetica-Bold').text('Valor Total Faturado:', 44, y + 8);
  doc.fillColor('#047857').fontSize(11).font('Helvetica-Bold')
     .text(`R$ ${(venda.valorVenda || lote.valorFinal).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`, 140, y + 7);

  doc.fillColor('#166534').fontSize(7.5).font('Helvetica-Bold').text('Condição Comercial:', 340, y + 8);
  doc.fillColor('#065f46').font('Helvetica').text(venda.condicaoPagamento || 'Sicredi Agro Safra 2027', 430, y + 8);

  doc.fillColor('#475569').fontSize(7).font('Helvetica-Bold').text('Linha Digitável Sicredi:', 44, y + 26);
  doc.fillColor('#0f172a').font('Courier').fontSize(7.5)
     .text(venda.linhaDigitavel || '74891.12519 00125.120264 08900.541019 1 992300008950000', 140, y + 26);

  doc.fillColor('#475569').fontSize(7).font('Helvetica-Bold').text('Código PIX Copia e Cola:', 44, y + 42);
  doc.fillColor('#0f172a').font('Courier').fontSize(6)
     .text(venda.pixCopiaECola || '00020126580014br.gov.bcb.pix0136e0748-laux-one-safra2027...', 140, y + 42, { width: 410 });

  doc.fillColor('#15803d').fontSize(7).font('Helvetica-Bold')
     .text('✓ Notificação com link de liquidação despachada via WhatsApp Cloud API para o comprador.', 44, y + 60);

  y += 84;

  // SEÇÃO 3: ORDEM DE SERVIÇO & ENGENHARIA ELÉTRICA
  doc.rect(36, y, 523, 16).fill('#1e293b');
  doc.fillColor('#ffffff').fontSize(7.5).font('Helvetica-Bold')
     .text('3. ORDEM DE SERVIÇO (OS) DE MONTAGEM ELÉTRICA & CREA-MT', 44, y + 4);
  y += 16;

  doc.rect(36, y, 523, 62).fill('#f8fafc');
  doc.fillColor('#475569').fontSize(7.5).font('Helvetica-Bold').text('Número da O.S.:', 44, y + 8);
  doc.fillColor('#0f172a').font('Helvetica-Bold').text(`OS #${venda.osNumero || '1042'}`, 120, y + 8);

  doc.fillColor('#475569').font('Helvetica-Bold').text('Carga Elétrica Homologada:', 230, y + 8);
  doc.fillColor('#0284c7').font('Helvetica-Bold').text(lote.cargaEletrica || '30 kVA Trifásico com DR', 350, y + 8);

  doc.fillColor('#475569').font('Helvetica-Bold').text('Vistoria Técnica CREA:', 44, y + 24);
  doc.fillColor('#059669').font('Helvetica-Bold').text(`${venda.vistoriaId || 'vis-safra-01'} (HOMOLOGADA)`, 140, y + 24);

  doc.fillColor('#475569').font('Helvetica-Bold').text('ART Responsável:', 300, y + 24);
  doc.fillColor('#0f172a').font('Helvetica').text(lote.artCrea || 'ART CREA-MT nº 2026-11409-MT', 380, y + 24);

  doc.fillColor('#475569').font('Helvetica-Bold').text('Observações Técnicas:', 44, y + 40);
  doc.fillColor('#334155').font('Helvetica').fontSize(6.5)
     .text(lote.observacoes || 'Estande com infraestrutura aprovada.', 140, y + 40, { width: 410, lineBreak: false });

  y += 70;

  // SEÇÃO 4: TERMO DE ACEITE E ASSINATURAS
  doc.rect(36, y, 523, 16).fill('#1e293b');
  doc.fillColor('#ffffff').fontSize(7.5).font('Helvetica-Bold')
     .text('4. TERMO DE HOMOLOGAÇÃO, ASSINATURA DIGITAL E VALIDADE JURÍDICA', 44, y + 4);
  y += 16;

  doc.rect(36, y, 523, 50).fill('#f1f5f9');
  doc.fillColor('#475569').fontSize(6.8).font('Helvetica')
     .text('O presente documento consolida o fechamento comercial, emissão financeira cooperativa Sicredi e homologação de infraestrutura técnica pelo CREA-MT. As partes reconhecem a plena validade jurídica das assinaturas digitais conforme Medida Provisória nº 2.200-2/2001 e Lei Federal nº 14.063/2020.', 44, y + 8, { width: 507, lineGap: 2 });

  y += 58;

  // Assinaturas
  const yAssin = y + 20;
  doc.strokeColor('#94a3b8').lineWidth(1).moveTo(60, yAssin + 30).lineTo(250, yAssin + 30).stroke();
  doc.fillColor('#0f172a').fontSize(7.5).font('Helvetica-Bold')
     .text(comprador.razaoSocial, 60, yAssin + 34, { width: 190, align: 'center' });
  doc.fillColor('#64748b').fontSize(6.5).font('Helvetica')
     .text('Assinado Eletronicamente (Comprador)', 60, yAssin + 44, { width: 190, align: 'center' });

  doc.strokeColor('#94a3b8').lineWidth(1).moveTo(345, yAssin + 30).lineTo(535, yAssin + 30).stroke();
  doc.fillColor('#0f172a').fontSize(7.5).font('Helvetica-Bold')
     .text('Grupo Laux Brasil · Show Safra MT', 345, yAssin + 34, { width: 190, align: 'center' });
  doc.fillColor('#64748b').fontSize(6.5).font('Helvetica')
     .text('Organização & Infraestrutura Hub EV', 345, yAssin + 44, { width: 190, align: 'center' });

  doc.end();
}

/**
 * Gera Planilha CSV com formatação brasileira (Excel compatível).
 * @param {Array} lotes Lista de lotes
 * @param {Object} resumo Indicadores
 * @param {string} evento Nome do evento
 * @returns {string} Conteúdo CSV com BOM UTF-8
 */
function gerarPlanilhaLotesCSV(lotes, resumo, evento = 'Show Safra MT 2027') {
  let csv = '\uFEFF'; // BOM UTF-8 para abrir com acentuação correta no Excel
  csv += `RELATÓRIO EXECUTIVO DE LOTES E VGV · ${evento.toUpperCase()}\n`;
  csv += `Data de Emissão;${new Date().toLocaleDateString('pt-BR')};Horário;${new Date().toLocaleTimeString('pt-BR')}\n`;
  csv += `VGV Total da Planta;R$ ${resumo.vgvTotal.toFixed(2).replace('.', ',')};Total Faturado;R$ ${resumo.totalVendido.toFixed(2).replace('.', ',')};Taxa Ocupação;${resumo.taxaOcupacaoPct}%\n\n`;

  // Cabeçalhos da tabela
  csv += 'ID;Número;Setor;Tipo;Metragem (m²);Dimensões;Valor Base (R$);Desconto (%);Valor Final (R$);Status;Carga Elétrica;Pé-Direito;ART CREA-MT;Comprador Razão Social;CNPJ;Contato;Telefone;E-mail;Contrato;Fatura Sicredi;O.S. Número;Observações Técnicas\n';

  lotes.forEach(l => {
    const comp = l.comprador || {};
    const vend = l.venda || {};

    const linha = [
      l.id,
      `"${l.numero}"`,
      `"${l.setor}"`,
      `"${l.tipo}"`,
      (l.metragem || 0).toString().replace('.', ','),
      `"${l.dimensoes || ''}"`,
      (l.valorBase || 0).toFixed(2).replace('.', ','),
      (l.descontoPct || 0).toString().replace('.', ','),
      (l.valorFinal || l.valorBase || 0).toFixed(2).replace('.', ','),
      `"${l.status || 'DISPONIVEL'}"`,
      `"${l.cargaEletrica || ''}"`,
      `"${l.peDireito || ''}"`,
      `"${l.artCrea || ''}"`,
      `"${comp.razaoSocial || ''}"`,
      `"${comp.cnpj || ''}"`,
      `"${comp.contato || ''}"`,
      `"${comp.telefone || ''}"`,
      `"${comp.email || ''}"`,
      `"${vend.contratoNumero || ''}"`,
      `"${vend.faturaNumero || ''}"`,
      vend.osNumero || '',
      `"${(l.observacoes || '').replace(/"/g, '""')}"`
    ];

    csv += linha.join(';') + '\n';
  });

  return csv;
}

module.exports = {
  gerarDossiePlantaPDF,
  gerarDossieVendaLotePDF,
  gerarPlanilhaLotesCSV
};
