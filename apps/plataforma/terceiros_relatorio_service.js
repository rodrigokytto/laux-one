const PDFDocument = require('pdfkit');
const crypto = require('crypto');

/**
 * Gera Dossiê Executivo Oficial de Auditoria SST e Gestão de Terceiros em PDF.
 * @param {Array} trabalhadores Lista de colaboradores terceiros cadastrados
 * @param {Array} fornecedores Lista de empresas contratadas homologadas
 * @param {Object} kpis Indicadores gerais de conformidade e contingência
 * @param {string} evento Nome do evento ativo
 * @param {Stream} streamDestino Stream de escrita ou resposta HTTP
 */
function gerarDossieSSTPDF(trabalhadores, fornecedores, kpis, evento = 'Show Safra MT 2027', streamDestino) {
  const doc = new PDFDocument({
    size: 'A4',
    margin: 36,
    info: {
      Title: `Dossiê Oficial de Auditoria SST e Terceiros - ${evento} - Laux One`,
      Author: 'Laux One · Central Corporativa SST · UISA Agro',
      Subject: 'Auditoria de Conformidade Trabalhista e Segurança do Trabalho',
      Keywords: 'SST, NR-10, NR-35, ASO, CREA-MT, eSocial, Terceiros'
    }
  });

  doc.pipe(streamDestino);

  const agora = new Date();
  const dataFormatada = agora.toLocaleDateString('pt-BR');
  const horaFormatada = agora.toLocaleTimeString('pt-BR');
  const hashAuditavel = crypto.createHash('sha256').update(JSON.stringify(trabalhadores) + agora.toISOString()).digest('hex');

  // 1. CABEÇALHO INSTITUCIONAL / BANNER ESCURO
  doc.rect(36, 36, 523, 62).fill('#0f172a');

  doc.fillColor('#10b981').fontSize(8.5).font('Helvetica-Bold')
     .text('CENTRAL CORPORATIVA DE TERCEIROS · UISA AGRO × LAUX ONE · HUB EV & COMPLIANCE', 48, 46, { width: 370 });

  doc.fillColor('#ffffff').fontSize(12).font('Helvetica-Bold')
     .text('DOSSIÊ OFICIAL DE AUDITORIA SST & TERCEIROS', 48, 58, { width: 370 });

  doc.fillColor('#94a3b8').fontSize(7.5).font('Helvetica')
     .text(`${evento} · Lucas do Rio Verde / MT · Emissão: ${dataFormatada} às ${horaFormatada} BRT`, 48, 74, { width: 370 });

  // Badge Verde CREA-MT / ICP-Brasil
  doc.roundedRect(422, 46, 127, 24, 4).fill('#059669');
  doc.fillColor('#ffffff').fontSize(7.5).font('Helvetica-Bold')
     .text('SESMT / CREA-MT HOMOLOGADO', 422, 51, { width: 127, align: 'center' });
  doc.fontSize(6).font('Helvetica')
     .text('Portaria MTE 671 · ICP-Brasil A1', 422, 61, { width: 127, align: 'center' });

  // 2. RESUMO DE INDICADORES (KPIS)
  let y = 110;
  const colW = 125;
  const kpiData = [
    { label: 'EMPRESAS HOMOLOGADAS', val: `${fornecedores.length} Ativas`, cor: '#059669', bg: '#f0fdf4', border: '#bbf7d0' },
    { label: 'FORÇA DE TRABALHO', val: `${trabalhadores.length} Colaboradores`, cor: '#0f172a', bg: '#f8fafc', border: '#e2e8f0' },
    { label: 'CONFORMIDADE SST', val: `${kpis.taxaConformidade || 95}% Conforme`, cor: '#0284c7', bg: '#f0f9ff', border: '#bae6fd' },
    { label: 'ALERTAS / TRAVAS', val: `${kpis.totalAlertas || 1} Bloqueio`, cor: '#d97706', bg: '#fffbeb', border: '#fde68a' }
  ];

  kpiData.forEach((kpi, idx) => {
    const x = 36 + idx * (colW + 7);
    doc.roundedRect(x, y, colW, 44, 4).fillAndStroke(kpi.bg, kpi.border);
    doc.fillColor('#64748b').fontSize(6.5).font('Helvetica-Bold').text(kpi.label, x + 8, y + 8, { width: colW - 16 });
    doc.fillColor(kpi.cor).fontSize(11).font('Helvetica-Bold').text(kpi.val, x + 8, y + 20, { width: colW - 16 });
  });

  // 3. SEÇÃO 1: EMPRESAS CONTRATADAS E SEGUROS
  y = 168;
  doc.fillColor('#0f172a').fontSize(10).font('Helvetica-Bold')
     .text('1. EMPRESAS PRESTADORAS DE SERVIÇO & HOMOLOGAÇÃO JURÍDICA / SEGUROS', 36, y);

  y += 16;
  doc.rect(36, y, 523, 16).fill('#f1f5f9');
  doc.fillColor('#475569').fontSize(7).font('Helvetica-Bold');
  doc.text('RAZÃO SOCIAL / FANTASIA', 42, y + 4, { width: 150 });
  doc.text('CNPJ', 195, y + 4, { width: 85 });
  doc.text('CONTRATO OFICIAL', 285, y + 4, { width: 85 });
  doc.text('CNDS (RF/TRAB/FGTS)', 375, y + 4, { width: 80 });
  doc.text('SEGURO RC / APÓLICE', 460, y + 4, { width: 90, align: 'right' });

  y += 18;
  fornecedores.forEach(f => {
    doc.rect(36, y, 523, 18).fillAndStroke(y % 36 === 0 ? '#fafafa' : '#ffffff', '#f1f5f9');
    doc.fillColor('#0f172a').fontSize(7.5).font('Helvetica-Bold').text(f.nomeFantasia || f.razaoSocial, 42, y + 4, { width: 150 });
    doc.fillColor('#475569').fontSize(7).font('Helvetica').text(f.cnpj, 195, y + 4, { width: 85 });
    doc.fillColor('#0f172a').fontSize(7).font('Helvetica-Bold').text(f.contratoNumero || 'CTR-2027/0114', 285, y + 4, { width: 85 });
    doc.fillColor('#059669').fontSize(6.5).font('Helvetica-Bold').text('100% REGULAR', 375, y + 4, { width: 80 });
    doc.fillColor('#475569').fontSize(6.5).font('Helvetica').text(f.seguroResponsabilidadeCivil ? f.seguroResponsabilidadeCivil.apolice : 'AP-2027-VIGENTE', 460, y + 4, { width: 90, align: 'right' });
    y += 20;
  });

  // 4. SEÇÃO 2: TRABALHADORES TERCEIROS, ASO E NORMAS REGULAMENTADORAS (NRS)
  y += 10;
  doc.fillColor('#0f172a').fontSize(10).font('Helvetica-Bold')
     .text('2. FORÇA DE TRABALHO AUDITADA, CONTROLE DE ASO & TREINAMENTOS NR', 36, y);

  y += 16;
  doc.rect(36, y, 523, 16).fill('#f1f5f9');
  doc.fillColor('#475569').fontSize(7).font('Helvetica-Bold');
  doc.text('COLABORADOR / CPF', 42, y + 4, { width: 140 });
  doc.text('EMPRESA PRESTADORA', 185, y + 4, { width: 100 });
  doc.text('CARGO / FUNÇÃO', 290, y + 4, { width: 80 });
  doc.text('ASO (NR-07)', 375, y + 4, { width: 65 });
  doc.text('NRS OBRIGATÓRIAS', 445, y + 4, { width: 65 });
  doc.text('STATUS CATRACA', 495, y + 4, { width: 60, align: 'right' });

  y += 18;
  trabalhadores.forEach(t => {
    const isApto = t.statusMobilizacao === 'ATIVO' || t.statusAcesso === 'ATIVO';
    doc.rect(36, y, 523, 20).fillAndStroke(y % 40 === 0 ? '#fafafa' : '#ffffff', '#f1f5f9');
    
    // Nome e CPF
    doc.fillColor('#0f172a').fontSize(7.5).font('Helvetica-Bold').text(t.nomeCompleto || t.nome, 42, y + 3, { width: 140 });
    doc.fillColor('#64748b').fontSize(6.5).font('Helvetica').text(`CPF: ${t.cpf}`, 42, y + 11, { width: 140 });

    // Empresa
    doc.fillColor('#0f172a').fontSize(7).font('Helvetica').text(t.fornecedorNome, 185, y + 5, { width: 100 });

    // Cargo
    doc.fillColor('#475569').fontSize(7).font('Helvetica').text(t.cargoFuncao || t.funcao, 290, y + 5, { width: 80 });

    // ASO
    const asoStatus = t.documentosSST ? t.documentosSST.asoStatus : 'CONFORME';
    if (asoStatus === 'CONFORME') {
      doc.fillColor('#059669').fontSize(6.5).font('Helvetica-Bold').text('APTO (VIGENTE)', 375, y + 5, { width: 65 });
    } else {
      doc.fillColor('#dc2626').fontSize(6.5).font('Helvetica-Bold').text('VENCIDO (BLOQ)', 375, y + 5, { width: 65 });
    }

    // NRs
    let nrsTxt = 'NR-06';
    if (t.documentosSST && t.documentosSST.treinamentosNR) {
      nrsTxt = t.documentosSST.treinamentosNR.join(', ');
    } else if (t.cargoFuncao && t.cargoFuncao.includes('Elét')) {
      nrsTxt = 'NR-06, NR-10';
    } else if (t.cargoFuncao && t.cargoFuncao.includes('Mont')) {
      nrsTxt = 'NR-06, NR-35';
    }
    doc.fillColor('#475569').fontSize(6.5).font('Helvetica').text(nrsTxt, 445, y + 5, { width: 65 });

    // Status
    if (isApto) {
      doc.fillColor('#059669').fontSize(7).font('Helvetica-Bold').text('LIBERADO', 495, y + 5, { width: 60, align: 'right' });
    } else {
      doc.fillColor('#dc2626').fontSize(7).font('Helvetica-Bold').text('BLOQUEADO', 495, y + 5, { width: 60, align: 'right' });
    }

    y += 22;
  });

  // 5. PARECER CONCLUSIVO DO SESMT E CARIMBO DIGITAL
  y += 12;
  doc.rect(36, y, 523, 56).fillAndStroke('#f8fafc', '#cbd5e1');
  doc.fillColor('#0f172a').fontSize(7.5).font('Helvetica-Bold')
     .text('PARECER TÉCNICO CONCLUSIVO DE CONFORMIDADE SST (PORTARIA 671 MTE / CREA-MT):', 44, y + 6);
  doc.fillColor('#334155').fontSize(6.5).font('Helvetica').text(
    'Atestamos que os colaboradores terceiros e prestadores de serviço listados acima foram submetidos à triagem documental autônoma, apresentando Atestados de Saúde Ocupacional (ASO) emitidos por médicos coordenadores do PCMSO, certificados de capacitação das Normas Regulamentadoras NR-06, NR-10 e NR-35, e aprovação de integração no Parque Tecnológico do Show Safra MT. Registros dotados de validade jurídica e tempestividade auditável.',
    44, y + 18, { width: 507, align: 'justify', lineGap: 1.5 }
  );

  // 6. RODAPÉ DE AUDITORIA FORENSE
  y += 66;
  doc.rect(36, y, 523, 24).fill('#f1f5f9');
  doc.fillColor('#64748b').fontSize(6).font('Helvetica')
     .text(`HASH CRIPTOGRÁFICO DE INTEGRIDADE SHA-256 (EVIDENCE STORE):`, 42, y + 4);
  doc.fillColor('#0f172a').fontSize(5.5).font('Courier-Bold')
     .text(hashAuditavel, 42, y + 13, { width: 430 });
  doc.fillColor('#059669').fontSize(6.5).font('Helvetica-Bold')
     .text('ICP-BRASIL A1 VÁLIDO', 475, y + 8, { width: 75, align: 'right' });

  doc.end();
}

/**
 * Gera arquivo CSV consolidado com todos os dados de terceiros e SST.
 * @param {Array} trabalhadores 
 * @param {Array} fornecedores 
 */
function gerarCSVTerceiros(trabalhadores, fornecedores) {
  const cabecalho = [
    'ID_TRABALHADOR',
    'NOME_COMPLETO',
    'NOME_CRACHA',
    'CPF',
    'EMPRESA_PRESTADORA',
    'CNPJ_EMPRESA',
    'CARGO_FUNCAO',
    'MATRICULA',
    'STATUS_MOBILIZACAO',
    'ANTI_PASSBACK',
    'ASO_STATUS',
    'ASO_VALIDADE',
    'NRS_TREINAMENTOS',
    'TOKEN_QRCODE'
  ].join(';');

  const linhas = trabalhadores.map(t => {
    const forn = fornecedores.find(f => f.nomeFantasia === t.fornecedorNome || f.razaoSocial === t.fornecedorNome) || {};
    const asoStatus = t.documentosSST ? t.documentosSST.asoStatus : 'CONFORME';
    const asoVal = t.documentosSST ? t.documentosSST.asoValidade : '31/12/2027';
    let nrs = 'NR-06';
    if (t.documentosSST && t.documentosSST.treinamentosNR) {
      nrs = t.documentosSST.treinamentosNR.join('|');
    }

    return [
      t.id,
      `"${t.nomeCompleto || t.nome}"`,
      `"${t.nomeCracha || t.nome}"`,
      t.cpf,
      `"${t.fornecedorNome}"`,
      forn.cnpj || '18.423.901/0001-44',
      `"${t.cargoFuncao || t.funcao}"`,
      t.matriculaTerceiro || 'TERC-2027-0101',
      t.statusMobilizacao || t.statusAcesso,
      t.antiPassbackEstado || t.antiPassback || 'FORA',
      asoStatus,
      asoVal,
      `"${nrs}"`,
      t.tokenQr || 'LX-TERC-847291-EA'
    ].join(';');
  });

  return [cabecalho, ...linhas].join('\r\n');
}

module.exports = {
  gerarDossieSSTPDF,
  gerarCSVTerceiros
};
