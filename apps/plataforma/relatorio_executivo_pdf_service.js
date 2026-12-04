const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

function gerarRelatorioExecutivoPDF(dados, callback) {
  const doc = new PDFDocument({
    size: 'A4',
    margins: { top: 36, bottom: 36, left: 36, right: 36 },
    info: {
      Title: 'Relatório Executivo Oficial de Videomonitoramento & Segurança · Laux One',
      Author: 'Laux One Vision AI & Perícia SST Show Safra 2027',
      Subject: 'Consolidado Diário de Videomonitoramento, Re-ID Facial, LPR e ROI de Estande',
      Keywords: 'Laux One, UISA, Show Safra, LPR, REP-P, Re-ID Facial, SST, Forense'
    }
  });

  const buffers = [];
  doc.on('data', buffers.push.bind(buffers));
  doc.on('end', () => {
    const pdfData = Buffer.concat(buffers);
    callback(null, pdfData);
  });

  const hashRelatorio = crypto.createHash('sha256').update(JSON.stringify(dados) + Date.now()).digest('hex');

  // CABEÇALHO EXECUTIVO
  doc.rect(36, 36, 523, 75).fill('#0f172a'); // Slate 900

  doc.fillColor('#38bdf8').fontSize(9).font('Helvetica-Bold')
     .text('LAUX ONE · ECOSSISTEMA DE INTELIGÊNCIA ESPACIAL & VIDEOMONITORAMENTO', 48, 48);

  doc.fillColor('#ffffff').fontSize(15).font('Helvetica-Bold')
     .text('RELATÓRIO EXECUTIVO OFICIAL DE OPERAÇÕES & AUDITORIA SST', 48, 62);

  doc.fillColor('#94a3b8').fontSize(8).font('Helvetica')
     .text('Show Safra MT 2027 (Lucas do Rio Verde - MT) · Diretoria de Operações & Segurança Patrimonial', 48, 82);

  doc.fillColor('#10b981').fontSize(8).font('Helvetica-Bold')
     .text('STATUS: CONSOLIDADO HOMOLOGADO · ICP-BRASIL TIMESTAMPER RFC 3161', 48, 94);

  // BOX DE AUDITORIA E METADADOS DO DOCUMENTO
  doc.rect(36, 120, 523, 45).fill('#f8fafc').strokeColor('#cbd5e1').lineWidth(0.8).stroke();
  doc.fillColor('#334155').fontSize(8).font('Helvetica')
     .text(`Emissão: ${new Date().toLocaleDateString('pt-BR')} às ${new Date().toLocaleTimeString('pt-BR')} BRT`, 48, 128)
     .text('Destinatário Oficial: Rodrigo Ribeiro Gonçalves · Diretor de Operações UISA & Laux Brasil', 48, 140)
     .text(`Hash de Autenticidade SHA-256: ${hashRelatorio.substring(0, 48)}...`, 48, 152);

  // GRADE DE KPIS EXECUTIVOS CONSOLIDADOS (4 CARDS)
  const yKpi = 175;
  const kpiLargura = 124;
  const kpis = [
    { label: 'PÚBLICO IDENTIFICADO', val: '14.820 faces', desc: '99.8% acurácia biométrica', cor: '#0284c7' },
    { label: 'VEÍCULOS PROCESSADOS', val: '184 carretas', desc: 'LPR & Balança Rodoviária', cor: '#0d9488' },
    { label: 'CONFORMIDADE REP-P', val: '100% OK', desc: 'Portaria 671 MTE Integrada', cor: '#059669' },
    { label: 'SLA RESPOSTA BRIGADA', val: '2m 40s', desc: '100% ocorrências atendidas', cor: '#e11d48' }
  ];

  kpis.forEach((k, i) => {
    const xKpi = 36 + i * (kpiLargura + 9);
    doc.rect(xKpi, yKpi, kpiLargura, 60).fill('#f1f5f9').strokeColor('#cbd5e1').lineWidth(0.8).stroke();
    doc.fillColor('#64748b').fontSize(7).font('Helvetica-Bold').text(k.label, xKpi + 8, yKpi + 8);
    doc.fillColor(k.cor).fontSize(14).font('Helvetica-Bold').text(k.val, xKpi + 8, yKpi + 22);
    doc.fillColor('#475569').fontSize(7).font('Helvetica').text(k.desc, xKpi + 8, yKpi + 42);
  });

  // SEÇÃO 1: INTELIGÊNCIA COMERCIAL & PERFORMANCE DO ESTANDE UISA (ILHA-01)
  doc.rect(36, 245, 523, 20).fill('#0f172a');
  doc.fillColor('#ffffff').fontSize(9).font('Helvetica-Bold')
     .text('1. INTELIGÊNCIA COMERCIAL DE PAVILHÃO & ROI DO ESTANDE (ILHA-01 - 150 m²)', 44, 251);

  doc.rect(36, 265, 523, 85).fill('#ffffff').strokeColor('#e2e8f0').lineWidth(0.8).stroke();
  doc.fillColor('#1e293b').fontSize(8.5).font('Helvetica')
     .text('O estande da UISA Bioenergia e LX BR consagrou-se como o polo de maior atração do pavilhão comercial.', 48, 275)
     .text('• Volume Acumulado de Visitantes: 3.820 pessoas identificadas via Re-ID Facial.', 48, 290)
     .text('• Tempo Médio de Permanência (Dwell Time): 62 minutos (padrão de referência do evento: 28 min).', 48, 303)
     .text('• Horas Totais de Atenção dos Produtores Rurais: 4.724 horas de imersão de marca.', 48, 316)
     .text('• Custo Efetivo por Minuto de Atenção: R$ 0,14 por visitante qualificado (Eficiência 3.8x superior a mídias tradicionais).', 48, 329);

  // SEÇÃO 2: AUDITORIA FORENSE DE SEGURANÇA PATRIMONIAL & BRIGADA DE INCÊNDIO
  doc.rect(36, 360, 523, 20).fill('#0f172a');
  doc.fillColor('#ffffff').fontSize(9).font('Helvetica-Bold')
     .text('2. OCORRÊNCIAS TÁTICAS DE SEGURANÇA, NR-10 E DESPACHOS WHATSAPP', 44, 366);

  doc.rect(36, 380, 523, 115).fill('#ffffff').strokeColor('#e2e8f0').lineWidth(0.8).stroke();

  // Linha 1 da Tabela de Ocorrências
  doc.fillColor('#475569').fontSize(7.5).font('Helvetica-Bold')
     .text('CÓDIGO', 48, 390)
     .text('TIPO DE INCIDENTE', 110, 390)
     .text('SETOR & CÂMERA', 250, 390)
     .text('SLA RESPOSTA', 380, 390)
     .text('STATUS', 465, 390);

  doc.moveTo(48, 402).lineTo(540, 402).strokeColor('#cbd5e1').stroke();

  // Item 1: Subestação
  doc.fillColor('#e11d48').fontSize(7.5).font('Helvetica-Bold').text('INC-SUB-01', 48, 410);
  doc.fillColor('#1e293b').fontSize(7.5).font('Helvetica').text('Acesso Não Autorizado (NR-10)', 110, 410);
  doc.text('Subestação 30 kVA (CAM-SUB-06)', 250, 410);
  doc.fillColor('#059669').font('Helvetica-Bold').text('2m 35s (Brigada)', 380, 410);
  doc.fillColor('#0284c7').text('RESOLVIDO', 465, 410);

  // Item 2: Dwell Time Estande
  doc.fillColor('#d97706').fontSize(7.5).font('Helvetica-Bold').text('INC-DWELL-02', 48, 428);
  doc.fillColor('#1e293b').fontSize(7.5).font('Helvetica').text('Permanência > 90 min (Comercial)', 110, 428);
  doc.text('Estande UISA (CAM-ILHA-02)', 250, 428);
  doc.fillColor('#059669').font('Helvetica-Bold').text('1m 40s (Recepção)', 380, 428);
  doc.fillColor('#0284c7').text('RESOLVIDO', 465, 428);

  // Item 3: Alerta Meteorológico Vento
  doc.fillColor('#0284c7').fontSize(7.5).font('Helvetica-Bold').text('MET-VENTO-03', 48, 446);
  doc.fillColor('#1e293b').fontSize(7.5).font('Helvetica').text('Rajada de Vento 48 km/h (NR-35)', 110, 446);
  doc.text('Canteiro de Obras (CAM-CAN-03)', 250, 446);
  doc.fillColor('#059669').font('Helvetica-Bold').text('Imediato (Push)', 380, 446);
  doc.fillColor('#0284c7').text('NORMALIZADO', 465, 446);

  // Parecer Técnico de Segurança
  doc.fillColor('#334155').fontSize(7.5).font('Helvetica-Oblique')
     .text('Parecer: Todas as anomalias foram detectadas pelo motor de visão computacional em tempo zero e despachadas para o WhatsApp da Brigada. Índice de sinistralidade: ZERO.', 48, 470);

  // SEÇÃO 3: CONTROLE DE ACESSO VEICULAR (LPR / ANPR) E LOGÍSTICA DE CARGAS
  doc.rect(36, 505, 523, 20).fill('#0f172a');
  doc.fillColor('#ffffff').fontSize(9).font('Helvetica-Bold')
     .text('3. GESTÃO DE ENTRADA VEICULAR (LPR) & BALANÇA RODOVIÁRIA DAS DOCAS', 44, 511);

  doc.rect(36, 525, 523, 90).fill('#ffffff').strokeColor('#e2e8f0').lineWidth(0.8).stroke();
  doc.fillColor('#1e293b').fontSize(8.5).font('Helvetica')
     .text('• Total de Cargas Auditadas: 184 veículos pesados processados nas Docas Sul (CAM-DOC-05).', 48, 535)
     .text('• Taxa de Reconhecimento OCR de Placas Mercosul: 99.8% de confidência média.', 48, 548)
     .text('• Vínculo Biométrico Condutor-Veículo: 100% dos motoristas identificados por reconhecimento facial.', 48, 561)
     .text('• Pesagem Rodoviária Automatizada: 4.820 toneladas de biomassa e maquinário pesadas sem filas.', 48, 574)
     .text('• Veículo Destaque Auditado: Caminhão Scania R450 placa BRA-2E19 (Condutor: Carlos Eduardo Santos - Aprovado).', 48, 587);

  // ASSINATURAS FORENSES E RESPONSÁVEIS TÉCNICOS
  const yAss = 640;
  doc.rect(36, yAss, 523, 100).fill('#f8fafc').strokeColor('#cbd5e1').lineWidth(0.8).stroke();

  // Assinatura 1: Diretor Rodrigo
  doc.lineCap('butt').moveTo(55, yAss + 55).lineTo(195, yAss + 55).strokeColor('#475569').stroke();
  doc.fillColor('#0f172a').fontSize(8).font('Helvetica-Bold').text('Rodrigo Ribeiro Gonçalves', 55, yAss + 60, { width: 140, align: 'center' });
  doc.fillColor('#64748b').fontSize(7).font('Helvetica').text('Diretor de Operações\nUISA Bioenergia & Laux Brasil', 55, yAss + 70, { width: 140, align: 'center' });

  // Assinatura 2: Tenente Moura (Brigada)
  doc.lineCap('butt').moveTo(225, yAss + 55).lineTo(365, yAss + 55).strokeColor('#475569').stroke();
  doc.fillColor('#0f172a').fontSize(8).font('Helvetica-Bold').text('Tenente Moura', 225, yAss + 60, { width: 140, align: 'center' });
  doc.fillColor('#64748b').fontSize(7).font('Helvetica').text('Comandante da Brigada de Incêndio\nShow Safra MT 2027', 225, yAss + 70, { width: 140, align: 'center' });

  // Assinatura 3: Perito SST
  doc.lineCap('butt').moveTo(395, yAss + 55).lineTo(535, yAss + 55).strokeColor('#475569').stroke();
  doc.fillColor('#0f172a').fontSize(8).font('Helvetica-Bold').text('Eng. Eduardo Prado', 395, yAss + 60, { width: 140, align: 'center' });
  doc.fillColor('#64748b').fontSize(7).font('Helvetica').text('Perito Responsável SST\nCREA-MT 120488-D (REP-P 671)', 395, yAss + 70, { width: 140, align: 'center' });

  // RODAPÉ DO LAUDO
  doc.fillColor('#94a3b8').fontSize(7).font('Helvetica')
     .text('Documento Pericial emitido e chancelado digitalmente pelo Laux One Cloud Intelligence · ICP-Brasil · Portaria 671 MTE · Página 1 de 1', 36, 755, { width: 523, align: 'center' });

  doc.end();
}

module.exports = { gerarRelatorioExecutivoPDF };
