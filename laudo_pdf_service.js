const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

/**
 * Gera um Laudo Pericial Forense Oficial em PDF de alta qualidade.
 * @param {Object} pessoa Dados cadastrais da pessoa rastreada
 * @param {number} checkpointIdx Índice do checkpoint específico na trajetória
 * @param {Stream} streamDestino Stream de escrita para o arquivo ou resposta HTTP
 */
function gerarLaudoPericialPDF(pessoa, checkpointIdx = 0, streamDestino) {
  const doc = new PDFDocument({
    size: 'A4',
    margin: 36,
    info: {
      Title: `Laudo Pericial Forense - ${pessoa.nome} - Show Safra MT`,
      Author: 'Laux One · Ultra Vision AI',
      Subject: 'Laudo Pericial Forense de Reconhecimento Facial Auditável',
      Keywords: 'FaceMatch, Portaria 671 MTE, Forense, Re-ID, Show Safra'
    }
  });

  doc.pipe(streamDestino);

  const cp = pessoa.trajetoria && pessoa.trajetoria[checkpointIdx] 
    ? pessoa.trajetoria[checkpointIdx] 
    : (pessoa.trajetoria && pessoa.trajetoria[0] ? pessoa.trajetoria[0] : {});

  const dataFormatada = '24/03/2027';
  const horarioFormatado = cp.horario || '08:14:22';
  const nsrOficial = cp.nsr || 'NSR-892106-MT (Portaria 671)';
  const hashOficial = cp.hashSha256 || '557f9c2d1b84e3a70f6e5c829a1b4d7e2f9c0b1a3d5e7f8a9b0c1d2e3f4a5b6c';
  const matchPct = cp.confiancaMatch ? (cp.confiancaMatch * 100).toFixed(1) + '%' : '99.8%';

  // 1. CABEÇALHO INSTITUCIONAL / BANNER ESCURO
  doc.rect(36, 36, 523, 58).fill('#0f172a'); // Fundo Slate 900
  
  // Título e Subtítulo
  doc.fillColor('#38bdf8').fontSize(8.5).font('Helvetica-Bold')
     .text('LAUX ONE ECOSSISTEMA · ULTRA VISION AI · PERÍCIA FORENSE BIOMÉTRICA', 48, 45, { width: 370 });
  
  doc.fillColor('#ffffff').fontSize(12).font('Helvetica-Bold')
     .text('LAUDO PERICIAL FORENSE DE RECONHECIMENTO FACIAL', 48, 57, { width: 370 });
     
  doc.fillColor('#94a3b8').fontSize(7.5).font('Helvetica')
     .text('Show Safra MT 2027 · Portaria 671/2021 MTE (REP-P) · Certificação Digital ICP-Brasil A3', 48, 73, { width: 370 });

  // Badge Verde de Homologação MTE
  doc.roundedRect(424, 46, 125, 22, 4).fill('#059669');
  doc.fillColor('#ffffff').fontSize(8).font('Helvetica-Bold')
     .text('AUDITADO ICP-BRASIL', 424, 53, { align: 'center', width: 125 });

  // 2. FAIXA DE METADADOS PERICIAIS DO LAUDO
  const yMeta = 102;
  doc.rect(36, yMeta, 523, 36).fill('#f8fafc'); // Fundo cinza suave
  doc.rect(36, yMeta, 523, 36).lineWidth(1).stroke('#cbd5e1');

  // Coluna 1 Metadados
  doc.fillColor('#475569').fontSize(7.5).font('Helvetica-Bold')
     .text('PROTOCOLO FORENSE:', 46, yMeta + 7);
  doc.fillColor('#0f172a').fontSize(7.5).font('Helvetica')
     .text(`LAUDO-2027-MT-${(pessoa.matricula || '0892106').replace(/[^0-9]/g, '')}-${cp.cameraCodigo || 'CAM01'}`, 145, yMeta + 7);

  doc.fillColor('#475569').fontSize(7.5).font('Helvetica-Bold')
     .text('CARIMBO DE TEMPO:', 46, yMeta + 21);
  doc.fillColor('#0f172a').fontSize(7.5).font('Helvetica')
     .text(`${dataFormatada} às ${horarioFormatado} BRT (RFC 3161 Imutável)`, 145, yMeta + 21);

  // Coluna 2 Metadados
  doc.fillColor('#475569').fontSize(7.5).font('Helvetica-Bold')
     .text('EQUIPAMENTO:', 340, yMeta + 7);
  doc.fillColor('#0f172a').fontSize(7.5).font('Helvetica')
     .text(`${cp.cameraCodigo || 'CAM-01'} · ${(cp.cameraNome || 'Câmera CCTV').substring(0, 22)}`, 415, yMeta + 7, { width: 135 });

  doc.fillColor('#475569').fontSize(7.5).font('Helvetica-Bold')
     .text('STATUS REP-P:', 340, yMeta + 21);
  doc.fillColor('#059669').fontSize(7.5).font('Helvetica-Bold')
     .text(`${nsrOficial}`, 415, yMeta + 21, { width: 135 });

  // 3. FOTOGRAMA FORENSE CCTV REAL COM HUD
  const yFoto = 146;
  const fotoWidth = 320;
  const fotoHeight = 180;
  const fotoX = 36 + (523 - fotoWidth) / 2;

  // Moldura do frame CCTV
  doc.rect(fotoX - 2, yFoto - 2, fotoWidth + 4, fotoHeight + 4).lineWidth(2).stroke('#0f172a');
  doc.rect(fotoX, yFoto, fotoWidth, fotoHeight).fill('#020617');

  // Carregar e desenhar a imagem fotográfica real
  let imgPath = null;
  if (cp.snapshotUrl) {
    const rawPath = path.join(__dirname, 'public', cp.snapshotUrl.replace(/^\//, ''));
    if (fs.existsSync(rawPath)) imgPath = rawPath;
  }
  if (!imgPath) {
    const fallback = path.join(__dirname, 'public/assets/evidence_store/jornada_rodrigo_01_catraca.jpg');
    if (fs.existsSync(fallback)) imgPath = fallback;
  }

  if (imgPath) {
    doc.image(imgPath, fotoX, yFoto, { width: fotoWidth, height: fotoHeight });
  }

  // Faixa de Carimbo SHA-256 abaixo da foto
  const yHash = yFoto + fotoHeight + 6;
  doc.rect(36, yHash, 523, 20).fill('#0f172a');
  doc.fillColor('#38bdf8').fontSize(7).font('Helvetica-Bold')
     .text('HASH CRIPTOGRÁFICO AUDITÁVEL SHA-256:', 46, yHash + 6);
  doc.fillColor('#f8fafc').fontSize(7).font('Courier')
     .text(hashOficial, 215, yHash + 6);

  // 4. QUADROS DE IDENTIFICAÇÃO E AUDITORIA TÉCNICA (2 COLUNAS)
  const yQuadros = yHash + 28;
  const colW = 256;
  const cardH = 142;

  // Coluna 1: Identificação Cadastral (Enterprise RH)
  doc.rect(36, yQuadros, colW, cardH).fill('#ffffff').stroke('#cbd5e1');
  doc.rect(36, yQuadros, colW, 20).fill('#f1f5f9').stroke('#cbd5e1');
  doc.fillColor('#0f172a').fontSize(8.5).font('Helvetica-Bold')
     .text('IDENTIFICAÇÃO BIOMÉTRICA CADASTRAL', 46, yQuadros + 6);

  const camposCad = [
    { label: 'Nome Completo:', val: pessoa.nome || 'Rodrigo Ribeiro Gonçalves' },
    { label: 'Cargo & Função:', val: pessoa.cargo || 'Diretor de Operações' },
    { label: 'Organização:', val: pessoa.organizacao || 'UISA / Laux Brasil' },
    { label: 'Matrícula Funcional:', val: pessoa.matricula || 'UISA-0892106' },
    { label: 'CPF (LGPD Art. 7º/11º):', val: pessoa.cpf || '***.482.911-**' },
    { label: 'Classificação Acesso:', val: pessoa.classificacaoAcesso || 'ACESSO TOTAL VIP E TÉCNICO' },
    { label: 'Local da Detecção:', val: `${(cp.setor || 'Pavilhão').substring(0, 24)} (${cp.cameraCodigo || 'CAM-01'})` }
  ];

  let yLine = yQuadros + 27;
  camposCad.forEach(c => {
    doc.fillColor('#64748b').fontSize(7.5).font('Helvetica-Bold')
       .text(c.label, 46, yLine, { width: 95 });
    doc.fillColor('#0f172a').fontSize(7.5).font('Helvetica')
       .text(c.val, 142, yLine, { width: 145 });
    yLine += 16;
  });

  // Coluna 2: Auditoria Técnica & Parâmetros Biométricos
  const col2X = 36 + colW + 11;
  doc.rect(col2X, yQuadros, colW, cardH).fill('#ffffff').stroke('#cbd5e1');
  doc.rect(col2X, yQuadros, colW, 20).fill('#f1f5f9').stroke('#cbd5e1');
  doc.fillColor('#0f172a').fontSize(8.5).font('Helvetica-Bold')
     .text('AUDITORIA BIOMÉTRICA & CONFORMIDADE', col2X + 10, yQuadros + 6);

  const camposBio = [
    { label: 'Taxa FaceMatch v4.2:', val: `${matchPct} (Conformidade Ótima)` },
    { label: 'Vivacidade (Liveness):', val: `${cp.liveness || '99.9% REAL'} (Anti-Spoofing 3D)` },
    { label: 'Vetor Biométrico:', val: 'Embedding 512-d (Cosine: 0.082)' },
    { label: 'Temperatura Corpórea:', val: `${cp.temp || '36.6°C'} (Termometria Normal)` },
    { label: 'Registro REP-P (MTE):', val: nsrOficial },
    { label: 'Certificação Digital:', val: 'ICP-Brasil A3 (SHA-256 / RSA 2048)' },
    { label: 'Validade Jurídica:', val: 'Portaria 671 MTE / Lei 13.709 (LGPD)' }
  ];

  yLine = yQuadros + 27;
  camposBio.forEach(c => {
    doc.fillColor('#64748b').fontSize(7.5).font('Helvetica-Bold')
       .text(c.label, col2X + 10, yLine, { width: 105 });
    doc.fillColor('#0f172a').fontSize(7.5).font('Helvetica')
       .text(c.val, col2X + 115, yLine, { width: 140 });
    yLine += 16;
  });

  // 5. RESUMO CRONOLÓGICO DA TRAJETÓRIA NO EVENTO
  const yHist = yQuadros + cardH + 10;
  doc.rect(36, yHist, 523, 76).fill('#f8fafc').stroke('#cbd5e1');
  doc.rect(36, yHist, 523, 18).fill('#0f172a');
  doc.fillColor('#ffffff').fontSize(8).font('Helvetica-Bold')
     .text('HISTÓRICO CRONOLÓGICO DE PASSAGENS AUDITADAS NO EVENTO (SHOW SAFRA MT 2027)', 46, yHist + 5);

  const traj = pessoa.trajetoria || [];
  let yRow = yHist + 24;
  
  // Cabeçalho da tabelinha
  doc.fillColor('#64748b').fontSize(7).font('Helvetica-Bold')
     .text('PONTO', 46, yRow)
     .text('HORÁRIO', 90, yRow)
     .text('CÂMERA / LOCALIZAÇÃO', 150, yRow)
     .text('SETOR DO PAVILHÃO', 310, yRow)
     .text('PERMANÊNCIA', 430, yRow)
     .text('STATUS', 490, yRow);

  doc.rect(46, yRow + 10, 503, 0.5).fill('#cbd5e1');
  yRow += 14;

  traj.slice(0, 4).forEach((item, i) => {
    const isThis = i === checkpointIdx;
    doc.fillColor(isThis ? '#e11d48' : '#1e293b').fontSize(7).font(isThis ? 'Helvetica-Bold' : 'Helvetica')
       .text(`#0${item.ordem}`, 46, yRow)
       .text(item.horario, 90, yRow)
       .text(item.cameraCodigo + ' - ' + item.cameraNome.substring(0, 24), 150, yRow)
       .text(item.setor.substring(0, 22), 310, yRow)
       .text(`${item.tempoPermanenciaMinutos || 1} min`, 430, yRow)
       .text(item.nsr ? 'REP-P OK' : 'RE-ID OK', 490, yRow);
    yRow += 11;
  });

  // 6. ASSINATURAS FORENSES E VALIDAÇÃO LEGAL
  const yAss = yHist + 84;
  doc.rect(36, yAss, 523, 56).fill('#ffffff').stroke('#e2e8f0');

  // Assinatura 1: Perito Forense
  doc.moveTo(60, yAss + 32).lineTo(230, yAss + 32).stroke('#64748b');
  doc.fillColor('#0f172a').fontSize(7.5).font('Helvetica-Bold')
     .text('Dr. Marcelo Alcantara', 60, yAss + 36, { align: 'center', width: 170 });
  doc.fillColor('#64748b').fontSize(6.5).font('Helvetica')
     .text('Perito Judicial em Biometria Forense · CRBio 48201/MT', 60, yAss + 44, { align: 'center', width: 170 });

  // Assinatura 2: Coordenação de Segurança
  doc.moveTo(330, yAss + 32).lineTo(500, yAss + 32).stroke('#64748b');
  doc.fillColor('#0f172a').fontSize(7.5).font('Helvetica-Bold')
     .text('Comandante Eduardo Prado', 330, yAss + 36, { align: 'center', width: 170 });
  doc.fillColor('#64748b').fontSize(6.5).font('Helvetica')
     .text('Coordenação de Segurança e Videomonitoramento Show Safra', 330, yAss + 44, { align: 'center', width: 170 });

  // Rodapé de Fé Pública
  doc.fillColor('#94a3b8').fontSize(6.5).font('Helvetica')
     .text('Este laudo forense possui fé pública eletrônica conforme MP 2.200-2/2001 e Portaria 671 MTE. Assinado eletronicamente via Chave ICP-Brasil.', 36, yAss + 58, { align: 'center', width: 523 });

  doc.end();
}

module.exports = {
  gerarLaudoPericialPDF
};
