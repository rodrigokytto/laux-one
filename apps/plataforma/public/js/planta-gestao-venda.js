/**
 * LAUX ONE · GESTÃO DINÂMICA DE PLANTAS, LOTES, PREÇOS E FECHAMENTO DE VENDAS
 * 100% Autônomo · Integrado a Sicredi PIX, Contratos Digitais, OS e CREA-MT
 */

let lotesMemoria = [];
let loteSelecionadoId = 'lote-ilha-01';
let filtroStatusAtual = 'TODOS';
let ultimoPixCopiaECola = '00020126580014BR.GOV.BCB.PIX0136e0748-laux-one-safra2027520400005303986540889500.005802BR5917GRUPO LAUX BRASIL6009LUCAS DO RIO VERDE62070503***6304E8A1';
let modoCriacaoNovoLote = false;

// 1. CARREGAR LOTES E ATUALIZAR KPIS
async function carregarLotesPlanta() {
  try {
    const res = await fetch('/api/plantas/lotes');
    if (!res.ok) throw new Error('Falha ao obter lotes da API');
    const data = await res.json();
    lotesMemoria = data.lotes || [];
    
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
    document.getElementById('input-modal-razaosocial').value = '';
    document.getElementById('input-modal-cnpj').value = '';
    document.getElementById('input-modal-contato').value = '';
    document.getElementById('input-modal-email').value = '';
    document.getElementById('input-modal-telefone').value = '';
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

// 7. CÁLCULO DINÂMICO DE PREÇOS NO MODAL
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
}

// 8. SALVAR ALTERAÇÕES (PUT / POST)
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

// 9. CONCLUIR VENDA COMPLETA ("FAZER TUDO")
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
    telefone: telefone || '(65) 99999-0000',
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

    // Preencher Modal de Recibo / Sucesso com os artefatos emitidos
    const art = data.artefatos || {};
    const fat = data.fatura || {};
    const ven = data.venda || (data.lote && data.lote.venda) || {};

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
  } catch (err) {
    alert('Erro ao concluir venda: ' + err.message);
  }
}

// 10. RECURSOS AUXILIARES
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

// Iniciar ao carregar a página
window.addEventListener('DOMContentLoaded', () => {
  carregarLotesPlanta();
});
