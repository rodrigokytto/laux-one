/**
 * SERVIÇO DE EXPORTAÇÃO CAD DXF (AUTOCAD / REVIT COMPATÍVEL)
 * Laux One · Show Safra MT 2027 · Pavilhão Comercial e Engenharia
 */

function gerarPlantaPavilhaoDXF(lotes, evento = 'Show Safra MT 2027') {
  let dxf = '';

  // HEADER & TABLES SECTION
  dxf += `0\nSECTION\n2\nHEADER\n9\n$ACADVER\n1\nAC1009\n0\nENDSEC\n`;
  
  // TABLES (LAYERS)
  dxf += `0\nSECTION\n2\nTABLES\n0\nTABLE\n2\nLAYER\n70\n6\n`;
  
  // Layer: ARCH_PERIMETRO (Branco/Preto 7)
  dxf += `0\nLAYER\n2\nARCH_PERIMETRO\n70\n0\n62\n7\n6\nCONTINUOUS\n`;
  // Layer: ARCH_LOTES_LIVRES (Verde 3)
  dxf += `0\nLAYER\n2\nARCH_LOTES_LIVRES\n70\n0\n62\n3\n6\nCONTINUOUS\n`;
  // Layer: ARCH_LOTES_VENDIDOS (Azul 5)
  dxf += `0\nLAYER\n2\nARCH_LOTES_VENDIDOS\n70\n0\n62\n5\n6\nCONTINUOUS\n`;
  // Layer: ARCH_LOTES_RESERVADOS (Amarelo 2)
  dxf += `0\nLAYER\n2\nARCH_LOTES_RESERVADOS\n70\n0\n62\n2\n6\nCONTINUOUS\n`;
  // Layer: ELEC_CANALETAS (Ciano 4)
  dxf += `0\nLAYER\n2\nELEC_CANALETAS\n70\n0\n62\n4\n6\nDASHED\n`;
  // Layer: SEG_ROTAS_FUGA (Vermelho 1)
  dxf += `0\nLAYER\n2\nSEG_ROTAS_FUGA\n70\n0\n62\n1\n6\nCONTINUOUS\n`;
  // Layer: PILARES_ESTRUTURAIS (Magenta 6)
  dxf += `0\nLAYER\n2\nPILARES_ESTRUTURAIS\n70\n0\n62\n6\n6\nCONTINUOUS\n`;
  
  dxf += `0\nENDTAB\n0\nENDSEC\n`;

  // ENTITIES SECTION
  dxf += `0\nSECTION\n2\nENTITIES\n`;

  // Helper para adicionar linha DXF
  const addLine = (layer, x1, y1, x2, y2) => {
    dxf += `0\nLINE\n8\n${layer}\n10\n${x1.toFixed(2)}\n20\n${y1.toFixed(2)}\n30\n0.0\n11\n${x2.toFixed(2)}\n21\n${y2.toFixed(2)}\n31\n0.0\n`;
  };

  // Helper para adicionar retângulo (4 linhas)
  const addRect = (layer, x, y, w, h) => {
    addLine(layer, x, y, x + w, y);
    addLine(layer, x + w, y, x + w, y + h);
    addLine(layer, x + w, y + h, x, y + h);
    addLine(layer, x, y + h, x, y);
  };

  // Helper para adicionar texto
  const addText = (layer, x, y, h, str) => {
    dxf += `0\nTEXT\n8\n${layer}\n10\n${x.toFixed(2)}\n20\n${y.toFixed(2)}\n30\n0.0\n40\n${h.toFixed(2)}\n1\n${str}\n`;
  };

  // Helper para adicionar círculo
  const addCircle = (layer, x, y, r) => {
    dxf += `0\nCIRCLE\n8\n${layer}\n10\n${x.toFixed(2)}\n20\n${y.toFixed(2)}\n30\n0.0\n40\n${r.toFixed(2)}\n`;
  };

  // 1. Perímetro do Pavilhão (800m x 440m na escala gráfica)
  addRect('ARCH_PERIMETRO', 10, 10, 780, 420);
  addText('ARCH_PERIMETRO', 30, 410, 8, `PAVILHAO CENTRAL - ${evento.toUpperCase()} - PLANTA BAIXA OFICIAL DE ENGENHARIA`);

  // Alamedas Principais
  addRect('ARCH_PERIMETRO', 20, 20, 760, 24);
  addText('ARCH_PERIMETRO', 40, 26, 6, 'PORTAL NORTE - ENTRADA PRINCIPAL / CREDENCIAMENTO BIOMETRICO');

  addRect('ELEC_CANALETAS', 40, 155, 720, 18);
  addText('ELEC_CANALETAS', 280, 160, 5, 'ALAMEDA CENTRAL DE CIRCULACAO - CANALETA ELETRICA TRIFASICA SUBTERRANEA');

  addRect('SEG_ROTAS_FUGA', 40, 270, 720, 20);
  addText('SEG_ROTAS_FUGA', 280, 276, 5, 'BOULEVARD DAS GRANDES ILHAS - ROTA DE FUGA FOTOLUMINESCENTE (CBM-MT)');

  // 2. Pilares Estruturais (P-01 a P-12)
  const pilares = [
    { x: 30, y: 50 }, { x: 260, y: 50 }, { x: 520, y: 50 }, { x: 750, y: 50 },
    { x: 30, y: 190 }, { x: 260, y: 190 }, { x: 520, y: 190 }, { x: 750, y: 190 },
    { x: 30, y: 390 }, { x: 260, y: 390 }, { x: 520, y: 390 }, { x: 750, y: 390 }
  ];

  pilares.forEach((p, idx) => {
    addCircle('PILARES_ESTRUTURAIS', p.x, p.y, 4.5);
    addText('PILARES_ESTRUTURAIS', p.x - 4, p.y - 1.5, 3.5, `P${idx + 1}`);
  });

  // 3. Subestação Elétrica 75 kVA
  addRect('ELEC_CANALETAS', 610, 25, 140, 15);
  addText('ELEC_CANALETAS', 615, 29, 4, 'SUBESTACAO SE-01 75 kVA TRIFASICA (CREA-MT)');

  // 4. Lotes e Estandes Paramétricos
  lotes.forEach(lote => {
    const pos = lote.posicaoPlanta || { x: 50, y: 50, width: 90, height: 70 };
    const st = (lote.status || 'DISPONIVEL').toUpperCase();
    
    let layer = 'ARCH_LOTES_LIVRES';
    if (st === 'VENDIDO') layer = 'ARCH_LOTES_VENDIDOS';
    else if (st === 'RESERVADO') layer = 'ARCH_LOTES_RESERVADOS';

    // Contorno do lote
    addRect(layer, pos.x, pos.y, pos.width, pos.height);

    // Identificação do Lote
    addText(layer, pos.x + 8, pos.y + pos.height - 18, 6, `${lote.numero}`);
    addText(layer, pos.x + 8, pos.y + pos.height - 28, 4.5, `${lote.metragem} m2 - ${st}`);
    
    if (lote.valorFinal) {
      addText(layer, pos.x + 8, pos.y + pos.height - 38, 4, `R$ ${lote.valorFinal.toFixed(2)}`);
    }

    if (lote.cargaEletrica) {
      addText('ELEC_CANALETAS', pos.x + 8, pos.y + 8, 3.5, `Ponto: ${lote.cargaEletrica}`);
    }
  });

  dxf += `0\nENDSEC\n0\nEOF\n`;
  return dxf;
}

module.exports = {
  gerarPlantaPavilhaoDXF
};
