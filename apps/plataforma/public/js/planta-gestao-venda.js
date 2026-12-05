/**
 * LAUX ONE · GESTÃO DINÂMICA DE PLANTAS, LOTES, PREÇOS E FECHAMENTO DE VENDAS
 * 100% Autônomo · Integrado a Sicredi PIX, Contratos Digitais, OS e CREA-MT
 * Módulo de Engenharia e Comercial para Show Safra MT 2027 / Hub EV
 */

let lotesMemoria = [];
let loteSelecionadoId = 'lote-ilha-01';
let filtroStatusAtual = 'TODOS';
let ultimoPixCopiaECola = '00020126580014BR.GOV.BCB.PIX0136e0748-laux-one-safra2027520400005303986540889500.005802BR5917GRUPO LAUX BRASIL6009LUCAS DO RIO VERDE62070503***6304E8A1';
let modoCriacaoNovoLote = false;

const lotesIniciaisFallback = [
  {
    id: 'lote-ilha-01',
    numero: 'ILHA-01',
    setor: 'Pavilhão Central Nobre',
    tipo: 'Ilha Master (4 Frentes)',
    metragem: 150,
    dimensoes: '15.0m x 10.0m',
    valorBase: 95000,
    descontoPct: 5.79,
    valorFinal: 89500,
    status: 'VENDIDO',
    comprador: {
      razaoSocial: 'UISA Bioenergia S/A',
      cnpj: '04.891.283/0001-00',
      contato: 'Rodrigo Ribeiro Gonçalves',
      email: 'rodrigokytto@gmail.com',
      telefone: '(65) 99881-2200'
    },
    venda: {
      contratoNumero: 'CTR-2027-LX-105',
      faturaNumero: 'FAT-2027-419',
      osNumero: 1045
    },
    cargaEletrica: '30 kVA Trifásico',
    peDireito: '6.0m (Mezanino)',
    artCrea: 'ART CREA-MT nº 2026-11409-MT',
    observacoes: '⚡ 30 kVA Trifásico com DR · Pé-direito 6.0m (Mezanino) · ART CREA-MT nº 2026-11409-MT · Lounge VIP Bioenergia',
    posicaoPlanta: { x: 320, y: 300, width: 160, height: 110 }
  },
  {
    id: 'lote-b-03',
    numero: 'LOTE-B-03',
    setor: 'Alameda Tecnológica & Drones',
    tipo: 'Estande Esquina (2 Frentes)',
    metragem: 72,
    dimensoes: '12.0m x 6.0m',
    valorBase: 48000,
    descontoPct: 6.25,
    valorFinal: 45000,
    status: 'DISPONIVEL',
    cargaEletrica: '15 kVA Trifásico',
    peDireito: '4.5m',
    artCrea: 'ART CREA-MT nº 2027-PADRAO',
    observacoes: 'Ponto trifásico com proteção DR individual. Testeira permitida até 4,50m.',
    posicaoPlanta: { x: 190, y: 55, width: 110, height: 80 }
  }
];

lotesMemoria = [...lotesIniciaisFallback];
window.lotesMemoria = lotesMemoria;

// Estado do último fechamento de venda ("Fazer Tudo")
let ultimoFechamentoArtefatos = {
  lote: null,
  comprador: null,
  contrato: null,
  fatura: null,
  ordemServico: null,
  vistoria: null
};

// 1. CARREGAR LOTES E ATUALIZAR KPIS
async function carregarLotesPlanta() {
  try {
    const res = await fetch('/api/plantas/lotes');
    if (!res.ok) throw new Error('Falha ao obter lotes da API');
    const data = await res.json();
    lotesMemoria = data.lotes || [];
    window.lotesMemoria = lotesMemoria;
    
    // Atualizar KPIs Financeiros e Ocupação
    if (data.resumo) {
      const r = data.resumo;
      const qtdVendidos = r.lotesVendidos ?? r.qtdVendidos ?? 0;
      const qtdLivres = r.lotesLivres ?? r.qtdDisponiveis ?? 0;
      const qtdReservados = r.lotesReservados ?? r.qtdReservados ?? 0;
      const taxaOcupacao = r.taxaOcupacaoPct ?? r.taxaOcupacao ?? 0;

      const vgvEl = document.getElementById('kpi-planta-vgv');
      if (vgvEl) vgvEl.textContent = 'R$ ' + (r.vgvTotal || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 });

      const vendidoEl = document.getElementById('kpi-planta-vendido');
      if (vendidoEl) vendidoEl.textContent = 'R$ ' + (r.totalVendido || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 });

      const vendidoPctEl = document.getElementById('kpi-planta-vendido-pct');
      if (vendidoPctEl) vendidoPctEl.textContent = `${qtdVendidos} lotes (${taxaOcupacao}%)`;

      const dispEl = document.getElementById('kpi-planta-disponivel');
      if (dispEl) dispEl.textContent = 'R$ ' + (r.totalDisponivel || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 });

      const dispQtdEl = document.getElementById('kpi-planta-livres-qtd');
      if (dispQtdEl) dispQtdEl.textContent = `${qtdLivres} lotes livres`;

      const ocupEl = document.getElementById('kpi-planta-ocupacao');
      if (ocupEl) ocupEl.textContent = `${taxaOcupacao}%`;

      const resQtdEl = document.getElementById('kpi-planta-reservados-qtd');
      if (resQtdEl) resQtdEl.textContent = `(${qtdReservados} em negociação)`;

      const barraOcup = document.getElementById('barra-planta-ocupacao');
      if (barraOcup) barraOcup.style.width = Math.min(100, Math.max(5, taxaOcupacao)) + '%';
    }

    renderizarPlantaLotes();

    // Selecionar lote atual ou o primeiro
    const loteExiste = lotesMemoria.find(l => l.id === loteSelecionadoId);
    if (loteExiste) {
      selecionarLote(loteExiste.id);
    } else if (lotesMemoria.length > 0) {
      selecionarLote(lotesMemoria[0].id);
    }
  } catch (err) {
    console.warn('Usando dados de fallback na planta interativa:', err.message);
    if (!lotesMemoria || lotesMemoria.length === 0) {
      lotesMemoria = [...lotesIniciaisFallback];
      window.lotesMemoria = lotesMemoria;
    }
    renderizarPlantaLotes();
    selecionarLote(loteSelecionadoId || 'lote-ilha-01');
  }
}

// 2. RENDERIZAR MAPA SVG DINÂMICO
function renderizarPlantaLotes() {
  const container = document.getElementById('grupo-lotes-dinamicos');
  if (!container) return;

  container.innerHTML = '';

  const lotesFiltrados = lotesMemoria.filter(l => {
    if (filtroStatusAtual === 'TODOS') return true;
    return (l.status || '').toUpperCase() === filtroStatusAtual.toUpperCase();
  });

  lotesFiltrados.forEach(lote => {
    const isSelected = lote.id === loteSelecionadoId;
    const pos = lote.posicaoPlanta || { x: 50, y: 50, width: 100, height: 70 };
    const status = (lote.status || 'DISPONIVEL').toUpperCase();

    // Cores do Design System Pure Light & Air
    let fill = '#ecfdf5'; // Verde Esmeralda claro
    let stroke = '#10b981';
    let badgeBg = '#dcfce7';
    let badgeText = '#15803d';
    let statusLabel = 'DISPONÍVEL';

    if (status === 'VENDIDO') {
      fill = '#eff6ff'; // Azul Royal
      stroke = '#2563eb';
      badgeBg = '#dbeafe';
      badgeText = '#1d4ed8';
      statusLabel = 'VENDIDO';
    } else if (status === 'RESERVADO') {
      fill = '#fffbeb'; // Âmbar Dourado
      stroke = '#d97706';
      badgeBg = '#fef3c7';
      badgeText = '#b45309';
      statusLabel = 'RESERVADO';
    } else if (status === 'BLOQUEADO') {
      fill = '#f8fafc';
      stroke = '#94a3b8';
      badgeBg = '#f1f5f9';
      badgeText = '#64748b';
      statusLabel = 'BLOQUEADO';
    }

    const strokeWidth = isSelected ? 3.5 : 1.5;
    const strokeColor = isSelected ? '#0f172a' : stroke;
    const filterGlow = isSelected ? 'filter: drop-shadow(0 4px 10px rgba(15,23,42,0.35));' : '';

    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('class', 'cursor-pointer group transition-transform');
    g.setAttribute('id', `svg-lote-${lote.id}`);
    g.setAttribute('style', `${filterGlow} transition: all 0.2s ease;`);
    g.onclick = () => selecionarLote(lote.id);
    g.ondblclick = () => abrirModalEditarLoteAtual();

    // Retângulo Principal do Lote
    const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    rect.setAttribute('x', pos.x);
    rect.setAttribute('y', pos.y);
    rect.setAttribute('width', pos.width);
    rect.setAttribute('height', pos.height);
    rect.setAttribute('rx', '8');
    rect.setAttribute('fill', fill);
    rect.setAttribute('stroke', strokeColor);
    rect.setAttribute('stroke-width', strokeWidth);
    g.appendChild(rect);

    // Texto: Código / Número do Lote
    const textNum = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    textNum.setAttribute('x', pos.x + pos.width / 2);
    textNum.setAttribute('y', pos.y + 22);
    textNum.setAttribute('text-anchor', 'middle');
    textNum.setAttribute('font-family', 'Inter, sans-serif');
    textNum.setAttribute('font-weight', '800');
    textNum.setAttribute('font-size', pos.width < 90 ? '11' : '13');
    textNum.setAttribute('fill', '#0f172a');
    textNum.textContent = lote.numero;
    g.appendChild(textNum);

    // Texto: Metragem (m²)
    const textM2 = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    textM2.setAttribute('x', pos.x + pos.width / 2);
    textM2.setAttribute('y', pos.y + 37);
    textM2.setAttribute('text-anchor', 'middle');
    textM2.setAttribute('font-family', 'Inter, sans-serif');
    textM2.setAttribute('font-weight', '600');
    textM2.setAttribute('font-size', '10');
    textM2.setAttribute('fill', '#64748b');
    textM2.textContent = `${lote.metragem} m²`;
    g.appendChild(textM2);

    // Texto: Preço Total Formatado
    const textValor = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    textValor.setAttribute('x', pos.x + pos.width / 2);
    textValor.setAttribute('y', pos.y + 53);
    textValor.setAttribute('text-anchor', 'middle');
    textValor.setAttribute('font-family', 'JetBrains Mono, monospace');
    textValor.setAttribute('font-weight', '700');
    textValor.setAttribute('font-size', pos.width < 90 ? '9' : '10.5');
    textValor.setAttribute('fill', stroke);
    const vFinal = lote.valorFinal || lote.valorBase || 0;
    textValor.textContent = 'R$ ' + (vFinal >= 1000 ? Math.round(vFinal / 1000) + 'k' : vFinal);
    g.appendChild(textValor);

    // Badge de Status (Pill inferior)
    if (pos.height >= 70) {
      const badgeW = Math.min(85, pos.width - 12);
      const badgeH = 16;
      const badgeX = pos.x + (pos.width - badgeW) / 2;
      const badgeY = pos.y + pos.height - 21;

      const badgeRect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      badgeRect.setAttribute('x', badgeX);
      badgeRect.setAttribute('y', badgeY);
      badgeRect.setAttribute('width', badgeW);
      badgeRect.setAttribute('height', badgeH);
      badgeRect.setAttribute('rx', '8');
      badgeRect.setAttribute('fill', badgeBg);
      badgeRect.setAttribute('stroke', stroke);
      badgeRect.setAttribute('stroke-width', '0.75');
      g.appendChild(badgeRect);

      const badgeT = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      badgeT.setAttribute('x', pos.x + pos.width / 2);
      badgeT.setAttribute('y', badgeY + 11.5);
      badgeT.setAttribute('text-anchor', 'middle');
      badgeT.setAttribute('font-family', 'Inter, sans-serif');
      badgeT.setAttribute('font-weight', '700');
      badgeT.setAttribute('font-size', '8');
      badgeT.setAttribute('fill', badgeText);
      badgeT.textContent = statusLabel;
      g.appendChild(badgeT);
    }

    container.appendChild(g);
  });
}

// 3. SELECIONAR LOTE E ATUALIZAR PAINEL DETALHADO
function selecionarLote(id) {
  loteSelecionadoId = id;
  const lote = lotesMemoria.find(l => l.id === id);
  if (!lote) return;

  const numEl = document.getElementById('detalhe-lote-num');
  if (numEl) numEl.textContent = lote.numero;

  const m2El = document.getElementById('detalhe-lote-m2');
  if (m2El) m2El.textContent = `${lote.metragem}m²`;

  const badgeEl = document.getElementById('detalhe-lote-badge');
  if (badgeEl) {
    if (lote.status === 'VENDIDO') {
      badgeEl.className = 'w-14 h-14 rounded-2xl bg-blue-600 text-white flex flex-col items-center justify-center font-black shadow-xs shrink-0';
    } else if (lote.status === 'RESERVADO') {
      badgeEl.className = 'w-14 h-14 rounded-2xl bg-amber-500 text-white flex flex-col items-center justify-center font-black shadow-xs shrink-0';
    } else {
      badgeEl.className = 'w-14 h-14 rounded-2xl bg-emerald-600 text-white flex flex-col items-center justify-center font-black shadow-xs shrink-0';
    }
  }

  const tituloEl = document.getElementById('detalhe-lote-titulo');
  if (tituloEl) tituloEl.textContent = `Lote ${lote.numero} · ${lote.tipo}`;

  const statusBadgeEl = document.getElementById('detalhe-lote-status-badge');
  if (statusBadgeEl) {
    if (lote.status === 'VENDIDO') {
      statusBadgeEl.className = 'px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-800 border border-blue-200';
      statusBadgeEl.innerHTML = '<i class="fa-solid fa-check-circle mr-1"></i> Vendido / Contratado';
    } else if (lote.status === 'RESERVADO') {
      statusBadgeEl.className = 'px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-200';
      statusBadgeEl.innerHTML = '<i class="fa-solid fa-clock mr-1"></i> Reservado (48h)';
    } else {
      statusBadgeEl.className = 'px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200';
      statusBadgeEl.innerHTML = '<i class="fa-solid fa-sparkles mr-1"></i> Disponível para Venda';
    }
  }

  const setorEl = document.getElementById('detalhe-lote-setor');
  if (setorEl) setorEl.textContent = lote.setor;

  const compEl = document.getElementById('detalhe-lote-comprador');
  if (compEl) {
    if (lote.status === 'VENDIDO' && lote.comprador) {
      compEl.innerHTML = `Comprador: <strong class="text-slate-900">${lote.comprador.razaoSocial} (CNPJ: ${lote.comprador.cnpj})</strong> · Contrato: <strong class="text-blue-700">${lote.venda?.contratoNumero || 'CTR-2027'}</strong>`;
    } else if (lote.status === 'RESERVADO') {
      compEl.innerHTML = `<span class="text-amber-700 font-semibold"><i class="fa-solid fa-clock mr-1"></i> Em negociação prioritária com reserva ativa</span>`;
    } else {
      compEl.innerHTML = `<span class="text-emerald-700 font-semibold"><i class="fa-solid fa-circle-check mr-1"></i> Lote 100% Livre para Venda Imediata</span>`;
    }
  }

  const obsEl = document.getElementById('detalhe-lote-obs');
  if (obsEl) {
    obsEl.textContent = `⚡ ${lote.cargaEletrica || '10 kVA'} · Pé-direito ${lote.peDireito || '4.0m'} · ${lote.artCrea || 'CREA-MT'} · ${lote.observacoes || ''}`;
  }

  const vFinal = lote.valorFinal || lote.valorBase || 0;
  const valorEl = document.getElementById('detalhe-lote-valor');
  if (valorEl) valorEl.textContent = 'R$ ' + vFinal.toLocaleString('pt-BR', { minimumFractionDigits: 2 });

  const valorM2El = document.getElementById('detalhe-lote-valorm2');
  if (valorM2El) {
    const vM2 = lote.metragem ? vFinal / lote.metragem : 0;
    valorM2El.textContent = 'R$ ' + vM2.toLocaleString('pt-BR', { minimumFractionDigits: 2 }) + ' / m²';
  }

  const btnVender = document.getElementById('btn-acao-vender');
  if (btnVender) {
    btnVender.innerHTML = lote.status === 'VENDIDO' ? '<i class="fa-solid fa-file-invoice text-white mr-1.5"></i> Vender / Editar Venda' : '<i class="fa-solid fa-handshake mr-1.5"></i> Vender / Contrato';
  }

  renderizarPlantaLotes();
}

// 4. ABRIR E FECHAR MODAL DE GESTÃO / EDIÇÃO
function abrirModalEditarLoteAtual() {
  const lote = lotesMemoria.find(l => l.id === loteSelecionadoId);
  if (!lote) return;
  modoCriacaoNovoLote = false;

  preencherFormularioModal(lote);
  trocarAbaModal('dados');
  document.getElementById('modal-gestao-lote').classList.remove('hidden');
}

function abrirModalVendaLoteAtual() {
  const lote = lotesMemoria.find(l => l.id === loteSelecionadoId);
  if (!lote) return;
  modoCriacaoNovoLote = false;

  preencherFormularioModal(lote);
  trocarAbaModal('venda');
  document.getElementById('modal-gestao-lote').classList.remove('hidden');
}

function abrirModalCriarLote() {
  modoCriacaoNovoLote = true;
  const novoLotePadrao = {
    id: 'lote-novo-' + Date.now(),
    numero: `LOTE-${lotesMemoria.length + 1}`,
    setor: 'Pavilhão Central Nobre',
    tipo: 'Padrão (1 Frente)',
    metragem: 36,
    dimensoes: '6.0m x 6.0m',
    valorBase: 22000,
    descontoPct: 0,
    valorFinal: 22000,
    status: 'DISPONIVEL',
    cargaEletrica: '10 kVA Bifásico',
    peDireito: '4.5m',
    artCrea: 'Exige ART CREA-MT nº 2027-PADRAO',
    observacoes: 'Novo lote adicionado ao Show Safra 2027.',
    posicaoPlanta: { x: 300, y: 300, width: 90, height: 70 }
  };
  preencherFormularioModal(novoLotePadrao);
  trocarAbaModal('dados');
  document.getElementById('modal-gestao-lote').classList.remove('hidden');
}

function fecharModalGestaoLote() {
  document.getElementById('modal-gestao-lote').classList.add('hidden');
}

// 5. PREENCHER FORMULÁRIO DO MODAL
function preencherFormularioModal(lote) {
  document.getElementById('modal-badge-lote').textContent = lote.numero;
  document.getElementById('modal-titulo-lote').textContent = `Gestão Técnica e Comercial · ${lote.numero}`;
  
  const statusBadge = document.getElementById('modal-status-badge');
  if (statusBadge) {
    statusBadge.textContent = lote.status || 'DISPONÍVEL';
    statusBadge.className = lote.status === 'VENDIDO' ? 'px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-100 text-blue-800' : (lote.status === 'RESERVADO' ? 'px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800' : 'px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800');
  }

  // Aba 1: Dados & Geometria
  document.getElementById('input-modal-numero').value = lote.numero || '';
  document.getElementById('input-modal-setor').value = lote.setor || 'Pavilhão Central Nobre';
  document.getElementById('input-modal-tipo').value = lote.tipo || 'Padrão (1 Frente)';
  document.getElementById('input-modal-metragem').value = lote.metragem || 36;
  document.getElementById('input-modal-dimensoes').value = lote.dimensoes || '';
  document.getElementById('input-modal-status').value = lote.status || 'DISPONIVEL';

  const pos = lote.posicaoPlanta || { x: 50, y: 50, width: 100, height: 70 };
  document.getElementById('input-modal-pos-x').value = pos.x;
  document.getElementById('input-modal-pos-y').value = pos.y;
  document.getElementById('input-modal-pos-w').value = pos.width;
  document.getElementById('input-modal-pos-h').value = pos.height;

  // Aba 2: Valores & Preço
  document.getElementById('input-modal-valorbase').value = lote.valorBase || 0;
  document.getElementById('input-modal-desconto').value = lote.descontoPct || 0;
  document.getElementById('input-modal-valorfinal').value = lote.valorFinal || lote.valorBase || 0;
  document.getElementById('input-modal-condicao').value = lote.condicaoPagamento || 'Entrada 30% + 3x Sicredi Safra';
  recalcularPrecosModal();
  simularParcelamentoSicredi('safra');

  // Aba 3: Engenharia & Observações
  document.getElementById('input-modal-carga').value = lote.cargaEletrica || '10 kVA Bifásico';
  document.getElementById('input-modal-pedireito').value = lote.peDireito || '4.0m';
  document.getElementById('input-modal-artcrea').value = lote.artCrea || 'ART CREA-MT Obrigatória';
  document.getElementById('input-modal-observacoes').value = lote.observacoes || '';

  // Aba 4: Atrelar Venda
  if (lote.comprador) {
    document.getElementById('input-modal-razaosocial').value = lote.comprador.razaoSocial || '';
    document.getElementById('input-modal-cnpj').value = lote.comprador.cnpj || '';
    document.getElementById('input-modal-contato').value = lote.comprador.contato || '';
    document.getElementById('input-modal-email').value = lote.comprador.email || '';
    document.getElementById('input-modal-telefone').value = lote.comprador.telefone || '';
  } else {
    document.getElementById('input-modal-razaosocial').value = 'UISA Bioenergia S/A';
    document.getElementById('input-modal-cnpj').value = '04.891.283/0001-00';
    document.getElementById('input-modal-contato').value = 'Rodrigo Ribeiro Gonçalves';
    document.getElementById('input-modal-email').value = 'rodrigokytto@gmail.com';
    document.getElementById('input-modal-telefone').value = '(65) 99881-2200';
  }
}

// 6. ALTERNÂNCIA DE ABAS NO MODAL
function trocarAbaModal(aba) {
  const abas = ['dados', 'valores', 'observacoes', 'venda'];
  abas.forEach(a => {
    const tabBtn = document.getElementById(`tab-modal-${a}`);
    const secao = document.getElementById(`secao-modal-${a}`);
    if (a === aba) {
      if (tabBtn) {
        tabBtn.className = a === 'venda' 
          ? 'pb-2.5 px-3 font-bold border-b-2 border-blue-600 text-blue-700 flex items-center gap-1.5'
          : 'pb-2.5 px-3 font-bold border-b-2 border-emerald-600 text-emerald-700 flex items-center gap-1.5';
      }
      if (secao) secao.classList.remove('hidden');
    } else {
      if (tabBtn) {
        tabBtn.className = 'pb-2.5 px-3 font-semibold border-b-2 border-transparent text-slate-500 hover:text-slate-800 flex items-center gap-1.5';
      }
      if (secao) secao.classList.add('hidden');
    }
  });
}

// 7. CONTROLES GEOMÉTRICOS EM TEMPO REAL (NUDGE & SVG PREVIEW)
function ajustarPosicaoLote(dx, dy, dw, dh) {
  const xInput = document.getElementById('input-modal-pos-x');
  const yInput = document.getElementById('input-modal-pos-y');
  const wInput = document.getElementById('input-modal-pos-w');
  const hInput = document.getElementById('input-modal-pos-h');

  let x = (parseFloat(xInput.value) || 0) + dx;
  let y = (parseFloat(yInput.value) || 0) + dy;
  let w = Math.max(30, (parseFloat(wInput.value) || 0) + dw);
  let h = Math.max(30, (parseFloat(hInput.value) || 0) + dh);

  xInput.value = Math.max(0, x);
  yInput.value = Math.max(0, y);
  wInput.value = w;
  hInput.value = h;

  atualizarGeometriaTempoReal();
}

function atualizarGeometriaTempoReal() {
  const x = parseFloat(document.getElementById('input-modal-pos-x').value) || 50;
  const y = parseFloat(document.getElementById('input-modal-pos-y').value) || 50;
  const w = parseFloat(document.getElementById('input-modal-pos-w').value) || 100;
  const h = parseFloat(document.getElementById('input-modal-pos-h').value) || 70;

  // Atualizar lote atual em memória
  const lote = lotesMemoria.find(l => l.id === loteSelecionadoId);
  if (lote) {
    lote.posicaoPlanta = { x, y, width: w, height: h };
    renderizarPlantaLotes();
  }
}

// 8. CÁLCULO DINÂMICO DE PREÇOS NO MODAL
function recalcularPrecosModal() {
  const vBase = parseFloat(document.getElementById('input-modal-valorbase').value) || 0;
  const desc = parseFloat(document.getElementById('input-modal-desconto').value) || 0;
  const metragem = parseFloat(document.getElementById('input-modal-metragem').value) || 1;

  const vFinal = vBase * (1 - desc / 100);
  document.getElementById('input-modal-valorfinal').value = vFinal.toFixed(2);

  const vM2 = vFinal / metragem;
  const labelM2 = document.getElementById('modal-valor-m2-calc');
  if (labelM2) {
    labelM2.textContent = 'R$ ' + vM2.toLocaleString('pt-BR', { minimumFractionDigits: 2 }) + ' / m²';
  }

  simularParcelamentoSicredi();
}

// 9. SIMULADOR DE PARCELAMENTO SICREDI AGRO
function simularParcelamentoSicredi(tipo = 'safra') {
  const valorFinal = parseFloat(document.getElementById('input-modal-valorfinal')?.value) || 0;
  const tbody = document.getElementById('tabela-parcelas-sicredi');
  if (!tbody) return;

  tbody.innerHTML = '';
  let parcelas = [];

  if (tipo === 'avista') {
    const valorComDesconto = valorFinal * 0.95;
    parcelas.push({
      n: '1/1',
      descricao: 'À Vista Sicredi PIX Instantâneo (5% Off)',
      vencimento: 'Imediato (15 min)',
      valor: valorComDesconto
    });
    const condInput = document.getElementById('input-modal-condicao');
    if (condInput) condInput.value = 'À Vista Sicredi PIX (5% Desconto Automático)';
    const condVenda = document.getElementById('input-modal-condicao-venda');
    if (condVenda) condVenda.value = 'À Vista Sicredi PIX';
  } else if (tipo === '3x') {
    const valorParcela = valorFinal / 3;
    parcelas.push({ n: '1/3', descricao: 'Entrada / Sinal de Reserva', vencimento: 'Hoje', valor: valorParcela });
    parcelas.push({ n: '2/3', descricao: '2ª Parcela Boleto Sicredi', vencimento: '15/01/2027', valor: valorParcela });
    parcelas.push({ n: '3/3', descricao: '3ª Parcela Boleto Sicredi', vencimento: '15/02/2027', valor: valorParcela });
    const condInput = document.getElementById('input-modal-condicao');
    if (condInput) condInput.value = '3x Sem Juros Boleto Sicredi (Cooperativa 0748)';
    const condVenda = document.getElementById('input-modal-condicao-venda');
    if (condVenda) condVenda.value = '3x Sem Juros Sicredi';
  } else if (tipo === 'safra') {
    const entrada = valorFinal * 0.30;
    const saldo = valorFinal * 0.70;
    parcelas.push({ n: 'Entrada (30%)', descricao: 'Sinal de Homologação CREA-MT', vencimento: 'Hoje (PIX Sicredi)', valor: entrada });
    parcelas.push({ n: 'Saldo Safra (70%)', descricao: 'Quitação Pós-Colheita Show Safra', vencimento: '20/03/2027 (Safra)', valor: saldo });
    const condInput = document.getElementById('input-modal-condicao');
    if (condInput) condInput.value = 'Plano Safra Sicredi (30% Entrada + 70% na Safra 2027)';
    const condVenda = document.getElementById('input-modal-condicao-venda');
    if (condVenda) condVenda.value = 'Plano Safra Sicredi 30/70';
  } else if (tipo === '6x') {
    const taxa = 0.0099; // 0.99% a.m.
    const pmt = (valorFinal * taxa) / (1 - Math.pow(1 + taxa, -6));
    for (let i = 1; i <= 6; i++) {
      parcelas.push({
        n: `${i}/6`,
        descricao: `Parcela ${i} Sicredi Financiamento Agro`,
        vencimento: `Dia 10 Mês +${i}`,
        valor: pmt
      });
    }
    const condInput = document.getElementById('input-modal-condicao');
    if (condInput) condInput.value = '6x Financiamento Sicredi Agro (0.99% a.m.)';
    const condVenda = document.getElementById('input-modal-condicao-venda');
    if (condVenda) condVenda.value = '6x Sicredi Financiamento Agro';
  }

  parcelas.forEach(p => {
    const tr = document.createElement('tr');
    tr.className = 'border-b border-slate-100 text-[11px] hover:bg-slate-50/70';
    tr.innerHTML = `
      <td class="py-2 px-2.5 font-bold text-slate-800">${p.n}</td>
      <td class="py-2 px-2.5 text-slate-600">${p.descricao}</td>
      <td class="py-2 px-2.5 text-slate-500 font-mono">${p.vencimento}</td>
      <td class="py-2 px-2.5 text-right font-mono font-bold text-emerald-700">R$ ${p.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
    `;
    tbody.appendChild(tr);
  });
}

// 10. GERADOR DE MEMORIAL DESCRITIVO COM IA TÉCNICA
function gerarMemorialDescritivoIA() {
  const lote = lotesMemoria.find(l => l.id === loteSelecionadoId);
  const num = document.getElementById('input-modal-numero')?.value || (lote?.numero || 'LOTE-01');
  const metragem = document.getElementById('input-modal-metragem')?.value || (lote?.metragem || 72);
  const carga = document.getElementById('input-modal-carga')?.value || (lote?.cargaEletrica || '15 kVA');
  const pedireito = document.getElementById('input-modal-pedireito')?.value || (lote?.peDireito || '4.5m');
  const setor = document.getElementById('input-modal-setor')?.value || (lote?.setor || 'Pavilhão Central');

  const memorialGerado = 
`MEMORIAL DESCRITIVO DE ENGENHARIA E NORMAS DE MONTAGEM
EVENTO: Show Safra MT 2027 · HUB EV · Lucas do Rio Verde / MT
ESTANDE: ${num} (${metragem} m²) · SETOR: ${setor}

1. INFRAESTRUTURA ELÉTRICA & ENERGIA:
- Alimentação disponibilizada: ${carga} com quadro elétrico provido de disjuntor diferencial residual (DR 30mA).
- Aterramento individual obrigatório interligado à malha de terra geral do pavilhão (NBR 5410).
- Proibida fiação aparente ou emendas sem conectores com isolação antichama classe V-0.

2. GEOMETRIA, PISO & PÉ-DIREITO:
- Pé-direito máximo permitido: ${pedireito}. Proibida fixação estrutural suspensa nas tesouras do pavilhão sem projeto com ART.
- Nivelamento sobre tablado modular antichama. Proibida perfuração mecânica direta no piso de concreto usinado do pavilhão.
- Acessibilidade: Obrigatória rampa com inclinação máxima de 8,33% conforme ABNT NBR 9050.

3. NORMAS DE SEGURANÇA E CREA-MT:
- Exigência de ART de Execução/Montagem de Estruturas e Instalações Elétricas registrada no CREA-MT.
- Previsão obrigatória de 1 extintor PQS de 4kg em local visível e desobstruído a cada 50m².
- Vistoria e homologação final pela equipe técnica Laux One / Hub EV 24h antes da abertura dos portões.`;

  const obsTextarea = document.getElementById('input-modal-observacoes');
  if (obsTextarea) {
    obsTextarea.value = memorialGerado;
  }
}

// 11. SALVAR ALTERAÇÕES (PUT / POST)
async function salvarAlteracoesLote() {
  const numero = document.getElementById('input-modal-numero').value;
  const setor = document.getElementById('input-modal-setor').value;
  const tipo = document.getElementById('input-modal-tipo').value;
  const metragem = parseFloat(document.getElementById('input-modal-metragem').value) || 0;
  const dimensoes = document.getElementById('input-modal-dimensoes').value;
  const status = document.getElementById('input-modal-status').value;

  const valorBase = parseFloat(document.getElementById('input-modal-valorbase').value) || 0;
  const descontoPct = parseFloat(document.getElementById('input-modal-desconto').value) || 0;
  const valorFinal = parseFloat(document.getElementById('input-modal-valorfinal').value) || valorBase;
  const condicaoPagamento = document.getElementById('input-modal-condicao').value;

  const cargaEletrica = document.getElementById('input-modal-carga').value;
  const peDireito = document.getElementById('input-modal-pedireito').value;
  const artCrea = document.getElementById('input-modal-artcrea').value;
  const observacoes = document.getElementById('input-modal-observacoes').value;

  const posicaoPlanta = {
    x: parseFloat(document.getElementById('input-modal-pos-x').value) || 50,
    y: parseFloat(document.getElementById('input-modal-pos-y').value) || 50,
    width: parseFloat(document.getElementById('input-modal-pos-w').value) || 100,
    height: parseFloat(document.getElementById('input-modal-pos-h').value) || 70
  };

  const payload = {
    numero,
    setor,
    tipo,
    metragem,
    dimensoes,
    status,
    valorBase,
    descontoPct,
    valorFinal,
    condicaoPagamento,
    cargaEletrica,
    peDireito,
    artCrea,
    observacoes,
    posicaoPlanta
  };

  try {
    let url = `/api/plantas/lotes/${loteSelecionadoId}`;
    let method = 'PUT';

    if (modoCriacaoNovoLote) {
      url = '/api/plantas/lotes';
      method = 'POST';
    }

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Erro ao salvar alterações');

    fecharModalGestaoLote();
    await carregarLotesPlanta();
    if (data.lote && data.lote.id) {
      selecionarLote(data.lote.id);
    }
  } catch (err) {
    alert('Erro ao salvar alterações no lote: ' + err.message);
  }
}

// 12. CONCLUIR VENDA COMPLETA ("FAZER TUDO")
async function concluirVendaAtrelarTudo() {
  const razaoSocial = document.getElementById('input-modal-razaosocial').value;
  const cnpj = document.getElementById('input-modal-cnpj').value;
  const contato = document.getElementById('input-modal-contato').value;
  const email = document.getElementById('input-modal-email').value;
  const telefone = document.getElementById('input-modal-telefone').value;
  const vendedor = document.getElementById('input-modal-vendedor').value;
  const condicaoPagamento = document.getElementById('input-modal-condicao-venda').value;

  if (!razaoSocial || !cnpj) {
    alert('Por favor, informe a Razão Social e o CNPJ do comprador para gerar o contrato e a fatura Sicredi.');
    trocarAbaModal('venda');
    return;
  }

  const payload = {
    razaoSocial,
    cnpj,
    contato: contato || 'Diretoria de Compras',
    email: email || 'comercial@empresa.com.br',
    telefone: telefone || '(65) 99881-2200',
    vendedor: vendedor || 'Rodrigo Gonçalves (UISA / LX BR)',
    condicaoPagamento: condicaoPagamento || 'Sicredi Híbrido (3x Cooperativa 0748)',
    acoes: {
      contrato: document.getElementById('chk-gerar-contrato')?.checked ?? true,
      fatura: document.getElementById('chk-gerar-fatura')?.checked ?? true,
      os: document.getElementById('chk-gerar-os')?.checked ?? true,
      vistoria: document.getElementById('chk-gerar-vistoria')?.checked ?? true,
      waha: document.getElementById('chk-notificar-waha')?.checked ?? true
    }
  };

  try {
    const res = await fetch(`/api/plantas/lotes/${loteSelecionadoId}/vender`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Erro ao efetivar venda');

    fecharModalGestaoLote();

    // Salvar artefatos no estado da sessão
    const art = data.artefatos || {};
    const fat = data.fatura || {};
    const ven = data.venda || (data.lote && data.lote.venda) || {};

    ultimoFechamentoArtefatos = {
      lote: data.lote,
      comprador: { razaoSocial, cnpj, contato, email, telefone },
      contrato: data.contrato || art.contrato,
      fatura: fat,
      ordemServico: data.ordemServico || art.os,
      vistoria: data.vistoria || art.vistoria
    };

    const recSub = document.getElementById('recibo-venda-subtitulo');
    if (recSub) recSub.textContent = `Lote ${data.lote?.numero} vendido com sucesso para ${razaoSocial}. Todos os artefatos oficiais foram gerados.`;

    const recLote = document.getElementById('recibo-venda-lote');
    if (recLote) recLote.textContent = `${data.lote?.numero} (${data.lote?.metragem} m² · ${data.lote?.setor})`;

    const recComp = document.getElementById('recibo-venda-comprador');
    if (recComp) recComp.textContent = `${razaoSocial} (CNPJ: ${cnpj})`;

    const valorVendaFinal = fat.valor || ven.valorVenda || data.lote?.valorFinal || data.lote?.valorBase || 0;
    const recVal = document.getElementById('recibo-venda-valor');
    if (recVal) recVal.textContent = 'R$ ' + valorVendaFinal.toLocaleString('pt-BR', { minimumFractionDigits: 2 });

    const recCtr = document.getElementById('recibo-venda-contrato');
    if (recCtr) recCtr.textContent = data.contrato?.numero || ven.contratoNumero || art.contrato?.numero || 'CTR-2027-LX-105';

    const recFat = document.getElementById('recibo-venda-fatura');
    if (recFat) recFat.textContent = `${fat.numero || ven.faturaNumero || 'FAT-2027-419'} · Sicredi (Cooperativa 0748)`;

    const recOs = document.getElementById('recibo-venda-os');
    if (recOs) recOs.textContent = `OS nº ${data.ordemServico?.numero || ven.osNumero || 1045} · Carga: ${data.lote?.cargaEletrica || '30 kVA'}`;

    ultimoPixCopiaECola = fat.pixCopiaECola || ven.pixCopiaECola || ultimoPixCopiaECola;

    document.getElementById('modal-sucesso-venda').classList.remove('hidden');

    await carregarLotesPlanta();
    selecionarLote(loteSelecionadoId);

    // Atualizar a lista de OS em tempo real caso a aba de infraestrutura esteja visível
    carregarListaOrdensServico();
  } catch (err) {
    alert('Erro ao concluir venda: ' + err.message);
  }
}

// 13. VISUALIZAÇÃO DE ARTEFATOS OFICIAIS ("FAZER TUDO")

// A. Modal Contrato Oficial CTR-2027
function visualizarContratoOficialModal() {
  const art = ultimoFechamentoArtefatos;
  const lote = art.lote || lotesMemoria.find(l => l.id === loteSelecionadoId) || {};
  const comp = art.comprador || lote.comprador || { razaoSocial: 'UISA Bioenergia S/A', cnpj: '04.891.283/0001-00', contato: 'Rodrigo Ribeiro Gonçalves' };
  const ctrNum = art.contrato?.numero || lote.venda?.contratoNumero || 'CTR-2027-LX-105';
  const valor = art.fatura?.valor || lote.valorFinal || 89500;

  const elNum = document.getElementById('doc-ctr-numero');
  if (elNum) elNum.textContent = ctrNum;

  const elLocataria = document.getElementById('doc-ctr-locataria');
  if (elLocataria) elLocataria.textContent = `${comp.razaoSocial}, inscrita no CNPJ sob o nº ${comp.cnpj}, representada por ${comp.contato || 'seu diretor'}`;

  const elLote = document.getElementById('doc-ctr-lote');
  if (elLote) elLote.textContent = `Lote ${lote.numero || 'ILHA-01'}, medindo ${lote.metragem || 150}m² (${lote.dimensoes || '15.0m x 10.0m'}), situado no ${lote.setor || 'Pavilhão Central'} do Parque Show Safra 2027`;

  const elValor = document.getElementById('doc-ctr-valor');
  if (elValor) elValor.textContent = `R$ ${valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;

  const elHash = document.getElementById('doc-ctr-hash');
  if (elHash) elHash.textContent = art.contrato?.hashSha256 || 'sha256_e4b892a01f78c2e912bc0018d943ef02';

  document.getElementById('modal-visualizar-contrato').classList.remove('hidden');
}

function fecharModalContrato() {
  document.getElementById('modal-visualizar-contrato').classList.add('hidden');
}

// B. Modal Fatura / Boleto Sicredi PIX
function visualizarFaturaBoletoSicrediModal() {
  const art = ultimoFechamentoArtefatos;
  const lote = art.lote || lotesMemoria.find(l => l.id === loteSelecionadoId) || {};
  const comp = art.comprador || lote.comprador || { razaoSocial: 'UISA Bioenergia S/A', cnpj: '04.891.283/0001-00' };
  const fat = art.fatura || {};
  const valor = fat.valor || lote.valorFinal || 89500;

  const elNum = document.getElementById('doc-fat-numero');
  if (elNum) elNum.textContent = fat.numero || lote.venda?.faturaNumero || 'FAT-2027-419';

  const elValor = document.getElementById('doc-fat-valor');
  if (elValor) elValor.textContent = 'R$ ' + valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 });

  const elSacado = document.getElementById('doc-fat-sacado');
  if (elSacado) elSacado.textContent = `${comp.razaoSocial} · CNPJ: ${comp.cnpj}`;

  const elLinha = document.getElementById('doc-fat-linha');
  if (elLinha) elLinha.textContent = fat.linhaDigitavel || '74891.12345 01000.123456 04891.283012 3 95800008950000';

  const elPix = document.getElementById('doc-fat-pix-texto');
  if (elPix) elPix.textContent = ultimoPixCopiaECola;

  document.getElementById('modal-visualizar-fatura-sicredi').classList.remove('hidden');
}

function fecharModalFaturaSicredi() {
  document.getElementById('modal-visualizar-fatura-sicredi').classList.add('hidden');
}

// C. Modal Ordem de Serviço (OS)
function visualizarOrdemServicoModal() {
  const art = ultimoFechamentoArtefatos;
  const lote = art.lote || lotesMemoria.find(l => l.id === loteSelecionadoId) || {};
  const comp = art.comprador || lote.comprador || { razaoSocial: 'UISA Bioenergia S/A' };
  const osNum = art.ordemServico?.numero || lote.venda?.osNumero || 1045;

  const elNum = document.getElementById('doc-os-numero');
  if (elNum) elNum.textContent = `OS #${osNum}`;

  const elLote = document.getElementById('doc-os-lote');
  if (elLote) elLote.textContent = `Estande ${lote.numero || 'ILHA-01'} · ${lote.setor || 'Pavilhão Central'}`;

  const elCliente = document.getElementById('doc-os-cliente');
  if (elCliente) elCliente.textContent = comp.razaoSocial;

  const elCarga = document.getElementById('doc-os-carga');
  if (elCarga) elCarga.textContent = `${lote.cargaEletrica || '30 kVA Trifásico'} (Disjuntor DR 30mA)`;

  document.getElementById('modal-visualizar-os').classList.remove('hidden');
}

function fecharModalOS() {
  document.getElementById('modal-visualizar-os').classList.add('hidden');
}

// D. Modal Vistoria Inicial CREA-MT
function visualizarVistoriaCreaModal() {
  const art = ultimoFechamentoArtefatos;
  const lote = art.lote || lotesMemoria.find(l => l.id === loteSelecionadoId) || {};
  const comp = art.comprador || lote.comprador || { razaoSocial: 'UISA Bioenergia S/A' };

  const elLote = document.getElementById('doc-vis-lote');
  if (elLote) elLote.textContent = `Lote ${lote.numero || 'ILHA-01'} (${lote.metragem || 150}m²)`;

  const elResp = document.getElementById('doc-vis-resp');
  if (elResp) elResp.textContent = comp.razaoSocial;

  const elArt = document.getElementById('doc-vis-art');
  if (elArt) elArt.textContent = lote.artCrea || 'ART CREA-MT nº 2027-08102-HOMOLOGADA';

  document.getElementById('modal-visualizar-vistoria-crea').classList.remove('hidden');
}

function fecharModalVistoriaCrea() {
  document.getElementById('modal-visualizar-vistoria-crea').classList.add('hidden');
}

// 14. SINCRONIZAÇÃO DINÂMICA DA LISTA DE ORDENS DE SERVIÇO (#lista-os)
async function carregarListaOrdensServico() {
  const container = document.getElementById('lista-os');
  if (!container) return;

  try {
    const res = await fetch('/api/os');
    if (!res.ok) return;
    const ordens = await res.json();

    if (!Array.isArray(ordens) || ordens.length === 0) return;

    container.innerHTML = '';
    ordens.forEach(os => {
      const item = document.createElement('div');
      const isNovo = os.status === 'EM_ABERTO' || os.prioridade === 'MAXIMA';
      item.className = `p-4 rounded-xl border ${isNovo ? 'border-emerald-300 bg-emerald-50/20' : 'border-slate-200 bg-white'} hover:border-slate-300 transition flex flex-col sm:flex-row sm:items-center justify-between gap-4`;

      let icon = 'fa-bolt';
      let iconColor = 'text-amber-700 bg-amber-50 border-amber-200';
      if ((os.tipo || '').toLowerCase().includes('limpeza')) {
        icon = 'fa-broom';
        iconColor = 'text-blue-700 bg-blue-50 border-blue-200';
      } else if ((os.tipo || '').toLowerCase().includes('montagem')) {
        icon = 'fa-helmet-safety';
        iconColor = 'text-emerald-700 bg-emerald-50 border-emerald-200';
      }

      let statusBadge = `<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800">Em Aberto</span>`;
      if (os.status === 'CONCLUIDA' || os.status === 'HOMOLOGADO') {
        statusBadge = `<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">Concluída</span>`;
      } else if (os.status === 'EM_ANDAMENTO') {
        statusBadge = `<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-800">Em Execução</span>`;
      }

      item.innerHTML = `
        <div class="flex items-start gap-3.5">
          <div class="w-9 h-9 rounded-xl ${iconColor} border flex items-center justify-center shrink-0">
            <i class="fa-solid ${icon}"></i>
          </div>
          <div>
            <div class="flex items-center gap-2">
              <span class="font-mono font-bold text-slate-900 text-xs">O.S. #${os.id}</span>
              ${statusBadge}
              <span class="text-[10px] text-slate-500 font-semibold">${os.lote ? 'Lote ' + os.lote : 'Geral'}</span>
              ${isNovo ? '<span class="px-1.5 py-0.2 rounded text-[9px] font-black bg-emerald-600 text-white animate-pulse">NOVA</span>' : ''}
            </div>
            <h3 class="text-xs font-bold text-slate-800 mt-1">${os.descricao || os.tipo}</h3>
            <p class="text-[11px] text-slate-500 mt-0.5">Técnico: <strong class="text-slate-700">${os.tecnico || 'Equipe Hub EV'}</strong> · Abertura: ${os.abertoEm || '04/12/2026'}</p>
          </div>
        </div>
        <div class="flex items-center gap-2">
          <span class="text-[11px] text-slate-400 font-mono">${os.slaPrevisto || 'SLA 4h'}</span>
          <button onclick="visualizarOrdemServicoModal()" class="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition">
            Ver Detalhes
          </button>
        </div>
      `;
      container.appendChild(item);
    });
  } catch (err) {
    console.warn('Erro ao carregar lista de OS:', err.message);
  }
}

// 15. RECURSOS AUXILIARES
function copiarPixRecibo() {
  navigator.clipboard.writeText(ultimoPixCopiaECola).then(() => {
    alert('Código PIX Sicredi Copia e Cola copiado com sucesso para a área de transferência!');
  }).catch(() => {
    alert('PIX Sicredi: ' + ultimoPixCopiaECola);
  });
}

function fecharModalSucessoVenda() {
  document.getElementById('modal-sucesso-venda').classList.add('hidden');
}

async function reservarLoteAtual() {
  try {
    const res = await fetch(`/api/plantas/lotes/${loteSelecionadoId}/reservar`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reservadoPor: 'Rodrigo Gonçalves (UISA / LX BR)', contato: '(65) 99881-2200' })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Erro ao reservar lote');
    await carregarLotesPlanta();
    selecionarLote(loteSelecionadoId);
  } catch (err) {
    alert('Erro ao reservar lote: ' + err.message);
  }
}

async function liberarLoteAtual() {
  try {
    const res = await fetch(`/api/plantas/lotes/${loteSelecionadoId}/liberar`, {
      method: 'POST'
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Erro ao liberar lote');
    await carregarLotesPlanta();
    selecionarLote(loteSelecionadoId);
  } catch (err) {
    alert('Erro ao liberar lote: ' + err.message);
  }
}

async function excluirLoteAtual() {
  if (!confirm('Deseja realmente remover este lote da planta do evento?')) return;
  try {
    const res = await fetch(`/api/plantas/lotes/${loteSelecionadoId}`, {
      method: 'DELETE'
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Erro ao excluir lote');
    fecharModalGestaoLote();
    await carregarLotesPlanta();
  } catch (err) {
    alert('Erro ao excluir lote: ' + err.message);
  }
}

function filtrarStatusLotes(status) {
  filtroStatusAtual = status;
  renderizarPlantaLotes();
}

// ==============================================================================
// 12. EXPORTAÇÕES OFICIAIS (DOSSIÊ PDF & PLANILHA CSV)
// ==============================================================================

function exportarDossiePlantaPDF() {
  const url = '/api/plantas/dossie-pdf';
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.download = 'Dossie_Oficial_Pavilhao_Show_Safra_MT_2027.pdf';
  document.body.appendChild(link);
  link.click();
  link.remove();
}

function exportarPlanilhaLotesCSV() {
  const url = '/api/plantas/exportar-csv';
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.download = 'Relatorio_Lotes_VGV_Show_Safra_2027.csv';
  document.body.appendChild(link);
  link.click();
  link.remove();
}

function baixarDossieVendaAtualPDF() {
  if (!loteSelecionadoId) {
    alert('Nenhum lote selecionado para download do dossiê.');
    return;
  }
  const url = `/api/plantas/lotes/${loteSelecionadoId}/dossie-venda-pdf`;
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.download = `Dossie_Venda_${loteSelecionadoId}_Show_Safra_2027.pdf`;
  document.body.appendChild(link);
  link.click();
  link.remove();
}

// ==============================================================================
// 13. BUSCA GLOBAL (SPOTLIGHT / COMMAND PALETTE - CTRL+K)
// ==============================================================================

let timeoutBuscaGlobal = null;

function abrirModalBuscaGlobal() {
  const modal = document.getElementById('modal-busca-global');
  if (!modal) return;
  modal.classList.remove('hidden');
  const input = document.getElementById('input-busca-global-modal');
  if (input) {
    input.value = '';
    setTimeout(() => input.focus(), 50);
  }
  executarBuscaGlobal('');
}

function fecharModalBuscaGlobal() {
  const modal = document.getElementById('modal-busca-global');
  if (modal) modal.classList.add('hidden');
}

async function executarBuscaGlobal(query) {
  const container = document.getElementById('resultados-busca-global');
  if (!container) return;

  const q = (query || '').trim();
  if (!q) {
    container.innerHTML = `
      <div class="p-8 text-center text-slate-400">
        <i class="fa-solid fa-magnifying-glass text-2xl mb-2 text-slate-300"></i>
        <p class="text-xs font-medium">Digite para buscar lotes, O.S., contratos, compradores ou câmeras...</p>
        <div class="mt-4 flex flex-wrap justify-center gap-2">
          <button onclick="document.getElementById('input-busca-global-modal').value='ILHA-01'; executarBuscaGlobal('ILHA-01');" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-[11px] font-bold">ILHA-01</button>
          <button onclick="document.getElementById('input-busca-global-modal').value='Sicredi'; executarBuscaGlobal('Sicredi');" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-[11px] font-bold">Sicredi</button>
          <button onclick="document.getElementById('input-busca-global-modal').value='UISA'; executarBuscaGlobal('UISA');" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-[11px] font-bold">UISA</button>
          <button onclick="document.getElementById('input-busca-global-modal').value='1070'; executarBuscaGlobal('1070');" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-[11px] font-bold">OS #1070</button>
        </div>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="p-6 text-center text-slate-400">
      <i class="fa-solid fa-circle-notch fa-spin text-emerald-600 text-xl mb-2"></i>
      <p class="text-xs">Buscando em todo o ecossistema...</p>
    </div>
  `;

  try {
    const res = await fetch(`/api/busca-global?q=${encodeURIComponent(q)}`);
    if (!res.ok) throw new Error('Erro na busca');
    const data = await res.json();

    if (data.totalResultados === 0) {
      container.innerHTML = `
        <div class="p-8 text-center text-slate-400">
          <i class="fa-solid fa-triangle-exclamation text-2xl mb-2 text-amber-500"></i>
          <p class="text-xs font-bold text-slate-700">Nenhum resultado encontrado para "${q}"</p>
          <p class="text-[11px] text-slate-400 mt-1">Verifique o termo digitado ou tente buscar por código do lote, nome do expositor ou número de O.S.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = '';

    // Renderizar Seção Lotes
    if (data.lotes && data.lotes.length > 0) {
      const header = document.createElement('div');
      header.className = 'px-4 py-1.5 bg-slate-100 text-[10px] font-black uppercase text-slate-600 tracking-wider flex items-center gap-1.5';
      header.innerHTML = `<i class="fa-solid fa-vector-square text-emerald-600"></i> Lotes da Planta Comercial (${data.lotes.length})`;
      container.appendChild(header);

      data.lotes.forEach(item => {
        const row = document.createElement('div');
        row.className = 'px-4 py-2.5 hover:bg-slate-50 cursor-pointer border-b border-slate-100 transition flex items-center justify-between gap-3';
        row.innerHTML = `
          <div class="flex items-center gap-2.5">
            <div class="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center text-xs shrink-0 font-bold">
              <i class="fa-solid fa-map-location-dot"></i>
            </div>
            <div>
              <p class="text-xs font-bold text-slate-900">${item.titulo}</p>
              <p class="text-[11px] text-slate-500">${item.subtitulo}</p>
            </div>
          </div>
          <span class="px-2 py-0.5 rounded text-[10px] font-bold ${item.status === 'VENDIDO' ? 'bg-blue-100 text-blue-800' : (item.status === 'RESERVADO' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800')}">${item.status}</span>
        `;
        row.onclick = () => {
          fecharModalBuscaGlobal();
          if (typeof window.navegar === 'function') window.navegar('planta');
          selecionarLote(item.id);
        };
        container.appendChild(row);
      });
    }

    // Renderizar Seção Ordens de Serviço
    if (data.os && data.os.length > 0) {
      const header = document.createElement('div');
      header.className = 'px-4 py-1.5 bg-slate-100 text-[10px] font-black uppercase text-slate-600 tracking-wider flex items-center gap-1.5 mt-2';
      header.innerHTML = `<i class="fa-solid fa-bolt text-amber-600"></i> Ordens de Serviço (${data.os.length})`;
      container.appendChild(header);

      data.os.forEach(item => {
        const row = document.createElement('div');
        row.className = 'px-4 py-2.5 hover:bg-slate-50 cursor-pointer border-b border-slate-100 transition flex items-center justify-between gap-3';
        row.innerHTML = `
          <div class="flex items-center gap-2.5">
            <div class="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center text-xs shrink-0 font-bold">
              <i class="fa-solid fa-wrench"></i>
            </div>
            <div>
              <p class="text-xs font-bold text-slate-900">${item.titulo}</p>
              <p class="text-[11px] text-slate-500">${item.subtitulo}</p>
            </div>
          </div>
          <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-800">${item.status}</span>
        `;
        row.onclick = () => {
          fecharModalBuscaGlobal();
          if (typeof window.navegar === 'function') window.navegar('os');
        };
        container.appendChild(row);
      });
    }

    // Renderizar Seção Contratos
    if (data.contratos && data.contratos.length > 0) {
      const header = document.createElement('div');
      header.className = 'px-4 py-1.5 bg-slate-100 text-[10px] font-black uppercase text-slate-600 tracking-wider flex items-center gap-1.5 mt-2';
      header.innerHTML = `<i class="fa-solid fa-file-signature text-blue-600"></i> Contratos & Faturas (${data.contratos.length})`;
      container.appendChild(header);

      data.contratos.forEach(item => {
        const row = document.createElement('div');
        row.className = 'px-4 py-2.5 hover:bg-slate-50 cursor-pointer border-b border-slate-100 transition flex items-center justify-between gap-3';
        row.innerHTML = `
          <div class="flex items-center gap-2.5">
            <div class="w-7 h-7 rounded-lg bg-blue-100 text-blue-800 flex items-center justify-center text-xs shrink-0 font-bold">
              <i class="fa-solid fa-file-invoice-dollar"></i>
            </div>
            <div>
              <p class="text-xs font-bold text-slate-900">${item.titulo}</p>
              <p class="text-[11px] text-slate-500">${item.subtitulo}</p>
            </div>
          </div>
          <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-800">${item.status}</span>
        `;
        row.onclick = () => {
          fecharModalBuscaGlobal();
          if (typeof window.navegar === 'function') window.navegar('contratos');
        };
        container.appendChild(row);
      });
    }

    // Renderizar Seção Câmeras
    if (data.cameras && data.cameras.length > 0) {
      const header = document.createElement('div');
      header.className = 'px-4 py-1.5 bg-slate-100 text-[10px] font-black uppercase text-slate-600 tracking-wider flex items-center gap-1.5 mt-2';
      header.innerHTML = `<i class="fa-solid fa-video text-teal-600"></i> Câmeras & NOC (${data.cameras.length})`;
      container.appendChild(header);

      data.cameras.forEach(item => {
        const row = document.createElement('div');
        row.className = 'px-4 py-2.5 hover:bg-slate-50 cursor-pointer border-b border-slate-100 transition flex items-center justify-between gap-3';
        row.innerHTML = `
          <div class="flex items-center gap-2.5">
            <div class="w-7 h-7 rounded-lg bg-teal-100 text-teal-800 flex items-center justify-center text-xs shrink-0 font-bold">
              <i class="fa-solid fa-video"></i>
            </div>
            <div>
              <p class="text-xs font-bold text-slate-900">${item.titulo}</p>
              <p class="text-[11px] text-slate-500">${item.subtitulo}</p>
            </div>
          </div>
          <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-teal-100 text-teal-800">${item.status}</span>
        `;
        row.onclick = () => {
          fecharModalBuscaGlobal();
          if (typeof window.navegar === 'function') window.navegar('cameras_facial');
        };
        container.appendChild(row);
      });
    }

  } catch (err) {
    container.innerHTML = `
      <div class="p-6 text-center text-rose-500">
        <i class="fa-solid fa-circle-exclamation text-xl mb-1"></i>
        <p class="text-xs font-bold">Falha ao buscar dados: ${err.message}</p>
      </div>
    `;
  }
}

// ==============================================================================
// 14. GERENCIADOR GLOBAL DE TECLAS E FECHAMENTO DE MODAIS (ESCAPE & BACKDROP)
// ==============================================================================

window.addEventListener('keydown', (e) => {
  // Atalho Ctrl+K ou Cmd+K para Busca Global
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    abrirModalBuscaGlobal();
    return;
  }

  // Tecla Escape para fechar qualquer modal aberto
  if (e.key === 'Escape') {
    fecharModalGestaoLote();
    fecharModalSucessoVenda();
    fecharModalBuscaGlobal();
    const modalWhatsapp = document.getElementById('modal-whatsapp-alerta-interativo');
    if (modalWhatsapp) modalWhatsapp.classList.add('hidden');
    const modalForense = document.getElementById('modal-inspecao-forense-facial');
    if (modalForense) modalForense.classList.add('hidden');
    const modalFicha = document.getElementById('modal-ficha-biometrica');
    if (modalFicha) modalFicha.classList.add('hidden');
    const modalLaudo = document.getElementById('modal-laudo-seguranca');
    if (modalLaudo) modalLaudo.classList.add('hidden');
    const modalVisualizarContrato = document.getElementById('modal-visualizar-contrato');
    if (modalVisualizarContrato) modalVisualizarContrato.classList.add('hidden');
    const modalVisualizarFatura = document.getElementById('modal-visualizar-fatura-sicredi');
    if (modalVisualizarFatura) modalVisualizarFatura.classList.add('hidden');
    const modalVisualizarOS = document.getElementById('modal-visualizar-os');
    if (modalVisualizarOS) modalVisualizarOS.classList.add('hidden');
    const modalVisualizarVistoria = document.getElementById('modal-visualizar-vistoria-crea');
    if (modalVisualizarVistoria) modalVisualizarVistoria.classList.add('hidden');
  }
});

// Iniciar ao carregar a página
window.addEventListener('DOMContentLoaded', () => {
  carregarLotesPlanta();
  carregarListaOrdensServico();
});

// Exportações Globais no window
window.carregarLotesPlanta = carregarLotesPlanta;
window.selecionarLote = selecionarLote;
window.abrirModalEditarLoteAtual = abrirModalEditarLoteAtual;
window.abrirModalVendaLoteAtual = abrirModalVendaLoteAtual;
window.abrirModalCriarLote = abrirModalCriarLote;
window.fecharModalGestaoLote = fecharModalGestaoLote;
window.ajustarPosicaoLote = ajustarPosicaoLote;
window.atualizarGeometriaTempoReal = atualizarGeometriaTempoReal;
window.trocarAbaModal = trocarAbaModal;
window.recalcularPrecosModal = recalcularPrecosModal;
window.simularParcelamentoSicredi = simularParcelamentoSicredi;
window.salvarAlteracoesLote = salvarAlteracoesLote;
window.salvarEdicaoLote = salvarAlteracoesLote;
window.salvarEdicaoLoteModal = salvarAlteracoesLote;
window.concluirVendaAtrelarTudo = concluirVendaAtrelarTudo;
window.confirmarVendaLote = concluirVendaAtrelarTudo;
window.executarFechamentoVendaCompleto = concluirVendaAtrelarTudo;
window.visualizarContratoOficialModal = visualizarContratoOficialModal;
window.fecharModalContrato = fecharModalContrato;
window.visualizarFaturaBoletoSicrediModal = visualizarFaturaBoletoSicrediModal;
window.fecharModalFaturaSicredi = fecharModalFaturaSicredi;
window.visualizarOrdemServicoModal = visualizarOrdemServicoModal;
window.fecharModalOS = fecharModalOS;
window.visualizarVistoriaCreaModal = visualizarVistoriaCreaModal;
window.fecharModalVistoriaCrea = fecharModalVistoriaCrea;
window.copiarPixRecibo = copiarPixRecibo;
window.reservarLoteAtual = reservarLoteAtual;
window.liberarLoteAtual = liberarLoteAtual;
window.excluirLoteAtual = excluirLoteAtual;
window.fecharModalSucessoVenda = fecharModalSucessoVenda;
window.abrirModalBuscaGlobal = abrirModalBuscaGlobal;
window.fecharModalBuscaGlobal = fecharModalBuscaGlobal;
window.executarBuscaGlobal = executarBuscaGlobal;
window.carregarListaOrdensServico = carregarListaOrdensServico;
window.filtrarStatusLotes = filtrarStatusLotes;
window.filtrarLotesPorStatus = filtrarStatusLotes;
window.gerarMemorialDescritivoIA = gerarMemorialDescritivoIA;
window.gerarMemorialIA = gerarMemorialDescritivoIA;
window.exportarDossiePlantaPDF = exportarDossiePlantaPDF;
window.exportarPlanilhaLotesCSV = exportarPlanilhaLotesCSV;
window.baixarDossieVendaAtualPDF = baixarDossieVendaAtualPDF;
