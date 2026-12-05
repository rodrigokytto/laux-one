/**
 * LAUX ONE · GESTÃO TÉCNICA E COMERCIAL DE PLANTAS, LOTES, PREÇOS E FECHAMENTO DE VENDAS
 * 100% Autônomo · Motor Gráfico Arquitetônico Ultra-Realista
 * Camadas Técnicas: Eixos, Pilares 45t, QGBT 75kVA, Hidrantes CBM-MT, Câmeras F.O.V. IA, Docas e Cotas
 * Ferramentas de Precisão: Régua Métrica Interativa, Alternador Modo Feira (Dia) / Modo CCO (Noturno), Zoom & Pan
 * Exportador CAD DXF Nativo (AutoCAD/Revit) & Dossiês Oficiais em PDF
 * Show Safra MT 2027 / Hub EV
 */

let lotesMemoria = [];
let loteSelecionadoId = 'lote-ilha-01';
let filtroStatusAtual = 'TODOS';
let ultimoPixCopiaECola = '00020126580014BR.GOV.BCB.PIX0136e0748-laux-one-safra2027520400005303986540889500.005802BR5917GRUPO LAUX BRASIL6009LUCAS DO RIO VERDE62070503***6304E8A1';
let modoCriacaoNovoLote = false;

// Estado das Camadas Técnicas (Layer Manager)
let camadasVisiveis = {
  eixos: true,
  pilares: true,
  eletrica: true,
  seguranca: true,
  cameras: true,
  cotas: true,
  docas: true,
  lotes: true
};

// Estado dos Modos de Visualização & Ferramentas
let modoNoturnoCCO = false;
let nivelZoomPlanta = 1.0;
let modoReguaAtivo = false;
let pontosRegua = [];

// Fallback de Lotes com Especificações Técnicas Completas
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
    cargaEletrica: '30 kVA Trifásico com DR',
    peDireito: '6.0m (Mezanino)',
    artCrea: 'ART CREA-MT nº 2026-11409-MT',
    observacoes: '⚡ 30 kVA Trifásico com DR · Pé-direito 6.0m (Mezanino) · ART CREA-MT nº 2026-11409-MT · Lounge VIP Bioenergia',
    revestimentoPiso: 'Tablado Naval Amadeirado (15mm + Rampa NBR 9050)',
    sobrecargaPisoKg: 1000,
    permiteMezanino: true,
    estruturaTesteira: 'Box Truss Metálico Q30 com Rigging',
    fibraOptica: 'Ponto Fibra Óptica 1 Gbps Dedicado (IP Fixo)',
    climatizacaoBtu: '96.000 BTUs',
    seloEsg: true,
    ledEficiencia: true,
    reciclagemResiduos: true,
    docaDesignada: 'Doca Norte 01 (Carretas / Rodotrens / Trucks)',
    janelaMontagem: '15/03 a 17/03 · Turno Diurno (07h às 19h)',
    posicaoPlanta: { x: 40, y: 300, width: 475, height: 85 }
  },
  {
    id: 'lote-b-03',
    numero: 'B-03',
    setor: 'Pavilhão Comercial B',
    tipo: 'Padrão (1 Frente)',
    metragem: 54,
    dimensoes: '9.0m x 6.0m',
    valorBase: 27500,
    descontoPct: 0.0,
    valorFinal: 27500,
    status: 'DISPONIVEL',
    cargaEletrica: '10 kVA Bifásico',
    peDireito: '4.0m',
    artCrea: 'ART CREA-MT nº 2027-PADRAO',
    observacoes: 'Pronto para montagem modular Estande Fácil com entrega em 48h.',
    revestimentoPiso: 'Carpete Forração Grafite Ignífugo (NBR 9442)',
    sobrecargaPisoKg: 500,
    permiteMezanino: false,
    estruturaTesteira: 'Pórtico Modular Fácil',
    fibraOptica: 'Wi-Fi 6 Corporativo Alta Densidade (Mesh)',
    climatizacaoBtu: '36.000 BTUs',
    seloEsg: true,
    ledEficiencia: true,
    reciclagemResiduos: true,
    docaDesignada: 'Doca Leste 02 (Descarga Rápida / VUCs e Vans)',
    janelaMontagem: '18/03 a 20/03 · Turno Integral (24 Horas)',
    posicaoPlanta: { x: 230, y: 180, width: 110, height: 80 }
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

// =========================================================================
// 1. CARREGAR LOTES E ATUALIZAR KPIS
// =========================================================================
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

    renderizarCamadasTecnicas();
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
    renderizarCamadasTecnicas();
    renderizarPlantaLotes();
    selecionarLote(loteSelecionadoId || 'lote-ilha-01');
  }
}

// =========================================================================
// 2. MOTOR DE GERENCIAMENTO DE CAMADAS TÉCNICAS (LAYER MANAGER)
// =========================================================================
function toggleCamada(camada) {
  if (camadasVisiveis[camada] !== undefined) {
    camadasVisiveis[camada] = !camadasVisiveis[camada];
  }
  
  const btn = document.getElementById(`btn-layer-${camada}`);
  if (btn) {
    const ativa = camadasVisiveis[camada];
    const coresAtivas = {
      eixos: 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300',
      eletrica: 'bg-amber-500/20 border-amber-500/40 text-amber-300',
      seguranca: 'bg-rose-500/20 border-rose-500/40 text-rose-300',
      cameras: 'bg-cyan-500/20 border-cyan-500/40 text-cyan-300',
      cotas: 'bg-indigo-500/20 border-indigo-500/40 text-indigo-300',
      docas: 'bg-purple-500/20 border-purple-500/40 text-purple-300'
    };
    
    if (ativa) {
      btn.className = `px-2.5 py-1 rounded-lg border font-semibold hover:opacity-90 transition flex items-center gap-1.5 ${coresAtivas[camada] || 'bg-slate-700 text-white'}`;
    } else {
      btn.className = 'px-2.5 py-1 rounded-lg border border-slate-700 bg-slate-800/80 text-slate-500 font-semibold hover:bg-slate-800 transition flex items-center gap-1.5 opacity-60';
    }
  }

  const mapIds = {
    eixos: 'camada-grid-eixos',
    eletrica: 'camada-infra-eletrica',
    seguranca: 'camada-seguranca-incendio',
    cameras: 'camada-cameras-cftv',
    cotas: 'camada-cotas-arquitetonicas',
    docas: 'camada-logistica-docas'
  };

  const gId = mapIds[camada];
  if (gId) {
    const el = document.getElementById(gId);
    if (el) el.style.display = camadasVisiveis[camada] ? 'inline' : 'none';
  }
}

// =========================================================================
// 3. ALTERNADOR MODO FEIRA (DIA) / MODO CCO (NOTURNO OPERACIONAL)
// =========================================================================
function alternarModoVisualizacaoPlanta() {
  modoNoturnoCCO = !modoNoturnoCCO;
  
  const btn = document.getElementById('btn-modo-visualizacao');
  const icon = document.getElementById('icon-modo-visualizacao');
  const label = document.getElementById('label-modo-visualizacao');
  const container = document.getElementById('container-svg-canvas');
  const fundo = document.getElementById('rect-fundo-pavilhao');

  if (modoNoturnoCCO) {
    if (btn) btn.className = 'px-3 py-1.5 rounded-xl bg-cyan-950 border border-cyan-500/50 text-cyan-300 text-xs font-bold transition flex items-center gap-1.5 shadow-xs';
    if (icon) icon.className = 'fa-solid fa-sun text-cyan-400';
    if (label) label.textContent = 'Modo Feira (Dia)';
    if (container) {
      container.classList.remove('bg-slate-900/5', 'border-slate-200');
      container.classList.add('bg-[#070d18]', 'border-slate-800');
    }
    if (fundo) {
      fundo.setAttribute('fill', 'url(#pat-piso-noturno)');
      fundo.setAttribute('stroke', '#1e293b');
    }
  } else {
    if (btn) btn.className = 'px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition flex items-center gap-1.5 shadow-xs';
    if (icon) icon.className = 'fa-solid fa-moon text-amber-400';
    if (label) label.textContent = 'Modo CCO Noturno';
    if (container) {
      container.classList.remove('bg-[#070d18]', 'border-slate-800');
      container.classList.add('bg-slate-900/5', 'border-slate-200');
    }
    if (fundo) {
      fundo.setAttribute('fill', 'url(#pat-piso-concreto)');
      fundo.setAttribute('stroke', '#cbd5e1');
    }
  }

  renderizarCamadasTecnicas();
  renderizarPlantaLotes();
}

// =========================================================================
// 4. FERRAMENTA DE RÉGUA MÉTRICA INTERATIVA (MEASURE TOOL)
// =========================================================================
function ativarModoReguaMedicao() {
  modoReguaAtivo = !modoReguaAtivo;
  const painel = document.getElementById('painel-info-regua');
  const btn = document.getElementById('btn-ferramenta-regua');
  const svg = document.getElementById('svg-planta-interativa');

  if (modoReguaAtivo) {
    if (painel) painel.classList.remove('hidden');
    if (btn) btn.className = 'px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold transition flex items-center gap-1.5 shadow-xs';
    if (svg) svg.style.cursor = 'crosshair';
    limparReguaMedicao();
    atualizarStatusRegua('Régua ativa: Clique no ponto de origem (1º ponto) no pavilhão.');
  } else {
    desativarModoReguaMedicao();
  }
}

function desativarModoReguaMedicao() {
  modoReguaAtivo = false;
  const painel = document.getElementById('painel-info-regua');
  const btn = document.getElementById('btn-ferramenta-regua');
  const svg = document.getElementById('svg-planta-interativa');
  if (painel) painel.classList.add('hidden');
  if (btn) btn.className = 'px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition flex items-center gap-1.5 shadow-xs';
  if (svg) svg.style.cursor = 'default';
  limparReguaMedicao();
}

function limparReguaMedicao() {
  pontosRegua = [];
  const g = document.getElementById('camada-ferramenta-medicao');
  if (g) g.innerHTML = '';
  const distEl = document.getElementById('valor-distancia-regua');
  if (distEl) distEl.textContent = 'Distância: 0.00 m';
  const deltasEl = document.getElementById('valor-deltas-regua');
  if (deltasEl) deltasEl.textContent = 'ΔX: 0.00m | ΔY: 0.00m';
  atualizarStatusRegua('Régua limpa: Clique no 1º ponto para iniciar a medição.');
}

function atualizarStatusRegua(txt) {
  const el = document.getElementById('texto-status-regua');
  if (el) el.textContent = txt;
}

// Configurar Cliques e Eventos da Régua no SVG
function inicializarEventosRegua() {
  const svg = document.getElementById('svg-planta-interativa');
  if (!svg || svg.dataset.reguaInit) return;
  svg.dataset.reguaInit = 'true';

  svg.addEventListener('click', (e) => {
    if (!modoReguaAtivo) return;
    
    // Obter ponto no espaço SVG (0..800 x 0..440)
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
    const x = Math.round(svgP.x);
    const y = Math.round(svgP.y);

    if (pontosRegua.length === 0) {
      pontosRegua.push({ x, y });
      desenharMarcadorOrigemRegua(x, y);
      atualizarStatusRegua(`Ponto A definido (${x}, ${y}). Agora clique no ponto de destino.`);
    } else if (pontosRegua.length === 1) {
      pontosRegua.push({ x, y });
      finalizarMedicaoRegua();
    } else {
      // Nova medição a partir do ponto clicado
      limparReguaMedicao();
      pontosRegua.push({ x, y });
      desenharMarcadorOrigemRegua(x, y);
      atualizarStatusRegua(`Novo Ponto A definido (${x}, ${y}). Clique no ponto de destino.`);
    }
  });

  svg.addEventListener('mousemove', (e) => {
    if (!modoReguaAtivo || pontosRegua.length !== 1) return;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
    desenharLinhaGuiaRegua(pontosRegua[0].x, pontosRegua[0].y, svgP.x, svgP.y);
  });
}

function desenharMarcadorOrigemRegua(x, y) {
  const g = document.getElementById('camada-ferramenta-medicao');
  if (!g) return;
  g.innerHTML = `
    <circle cx="${x}" cy="${y}" r="6" fill="#10b981" stroke="#ffffff" stroke-width="2"/>
    <circle cx="${x}" cy="${y}" r="12" fill="none" stroke="#10b981" stroke-width="1.5" stroke-dasharray="2,2"/>
    <text x="${x + 8}" y="${y - 8}" font-family="JetBrains Mono, monospace" font-size="9" font-weight="bold" fill="#10b981">A</text>
  `;
}

function desenharLinhaGuiaRegua(x1, y1, x2, y2) {
  const g = document.getElementById('camada-ferramenta-medicao');
  if (!g) return;
  
  // Escala: 800px = 100m -> 1px = 0.125m
  const dxM = Math.abs(x2 - x1) * 0.125;
  const dyM = Math.abs(y2 - y1) * 0.125;
  const distM = Math.sqrt(dxM * dxM + dyM * dyM);

  const markerId = modoNoturnoCCO ? 'seta-cota-night' : 'seta-cota';
  const strokeColor = modoNoturnoCCO ? '#38bdf8' : '#059669';

  g.innerHTML = `
    <circle cx="${x1}" cy="${y1}" r="5" fill="#10b981" stroke="#ffffff" stroke-width="2"/>
    <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${strokeColor}" stroke-width="2" stroke-dasharray="4,4" marker-end="url(#${markerId})"/>
    <circle cx="${x2}" cy="${y2}" r="4" fill="${strokeColor}"/>
    <g transform="translate(${(x1 + x2) / 2}, ${(y1 + y2) / 2 - 12})">
      <rect x="-35" y="-10" width="70" height="18" rx="4" fill="#0f172a" fill-opacity="0.85"/>
      <text x="0" y="3" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="bold" fill="#34d399">${distM.toFixed(2)} m</text>
    </g>
  `;

  const distEl = document.getElementById('valor-distancia-regua');
  if (distEl) distEl.textContent = `Distância: ${distM.toFixed(2)} m`;
  const deltasEl = document.getElementById('valor-deltas-regua');
  if (deltasEl) deltasEl.textContent = `ΔX: ${dxM.toFixed(2)}m | ΔY: ${dyM.toFixed(2)}m`;
}

function finalizarMedicaoRegua() {
  const p1 = pontosRegua[0];
  const p2 = pontosRegua[1];
  const g = document.getElementById('camada-ferramenta-medicao');
  if (!g) return;

  const dxM = Math.abs(p2.x - p1.x) * 0.125;
  const dyM = Math.abs(p2.y - p1.y) * 0.125;
  const distM = Math.sqrt(dxM * dxM + dyM * dyM);

  const strokeColor = modoNoturnoCCO ? '#38bdf8' : '#047857';
  const markerId = modoNoturnoCCO ? 'seta-cota-night' : 'seta-cota';

  g.innerHTML = `
    <!-- Linhas de Chamada -->
    <line x1="${p1.x}" y1="${p1.y - 8}" x2="${p1.x}" y2="${p1.y + 8}" stroke="${strokeColor}" stroke-width="1.5"/>
    <line x1="${p2.x}" y1="${p2.y - 8}" x2="${p2.x}" y2="${p2.y + 8}" stroke="${strokeColor}" stroke-width="1.5"/>
    
    <!-- Linha de Cota -->
    <line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="${strokeColor}" stroke-width="2.5" marker-start="url(#${markerId})" marker-end="url(#${markerId})"/>
    
    <!-- Ponto A e B -->
    <circle cx="${p1.x}" cy="${p1.y}" r="4" fill="#10b981"/>
    <circle cx="${p2.x}" cy="${p2.y}" r="4" fill="#3b82f6"/>

    <!-- Etiqueta com Dimensão Real -->
    <g transform="translate(${(p1.x + p2.x) / 2}, ${(p1.y + p2.y) / 2 - 14})">
      <rect x="-42" y="-11" width="84" height="22" rx="6" fill="#0f172a" stroke="${strokeColor}" stroke-width="1"/>
      <text x="0" y="4" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" font-weight="black" fill="#38bdf8">${distM.toFixed(2)} m</text>
    </g>
  `;

  atualizarStatusRegua(`Medição fixada: ${distM.toFixed(2)} metros (ΔX: ${dxM.toFixed(2)}m, ΔY: ${dyM.toFixed(2)}m). Clique em Nova Medição ou feche.`);
}

// =========================================================================
// 5. CONTROLES DE ZOOM E PAN DA PLANTA
// =========================================================================
function zoomPlanta(fator) {
  nivelZoomPlanta = Math.max(0.65, Math.min(2.5, nivelZoomPlanta * fator));
  aplicarZoomWrapper();
}

function resetZoomPlanta() {
  nivelZoomPlanta = 1.0;
  aplicarZoomWrapper();
}

function aplicarZoomWrapper() {
  const wrapper = document.getElementById('svg-zoom-wrapper');
  if (wrapper) {
    wrapper.style.transform = `scale(${nivelZoomPlanta})`;
    wrapper.style.transformOrigin = 'center 35%';
  }
  const label = document.getElementById('label-zoom-planta');
  if (label) {
    label.textContent = Math.round(nivelZoomPlanta * 100) + '%';
  }
}

// =========================================================================
// 6. RENDERIZADOR DAS CAMADAS TÉCNICAS ESTRUTURAIS & SISTEMAS DO PAVILHÃO
// =========================================================================
function renderizarCamadasTecnicas() {
  // A. CAMADA GRID DE EIXOS TÉCNICOS
  const gEixos = document.getElementById('camada-grid-eixos');
  if (gEixos && camadasVisiveis.eixos) {
    gEixos.innerHTML = '';
    const strokeEixo = modoNoturnoCCO ? '#0369a1' : '#94a3b8';
    const fillCirc = modoNoturnoCCO ? '#0c4a6e' : '#f1f5f9';
    const textCor = modoNoturnoCCO ? '#38bdf8' : '#475569';

    // Eixos Verticais 1 a 6
    const eixosV = [
      { id: '1', x: 40, label: '1 (0.0m)' },
      { id: '2', x: 180, label: '2 (17.5m)' },
      { id: '3', x: 320, label: '3 (35.0m)' },
      { id: '4', x: 460, label: '4 (52.5m)' },
      { id: '5', x: 600, label: '5 (70.0m)' },
      { id: '6', x: 740, label: '6 (87.5m)' }
    ];

    eixosV.forEach(ev => {
      // Linha de Eixo
      const l = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      l.setAttribute('x1', ev.x);
      l.setAttribute('y1', 12);
      l.setAttribute('x2', ev.x);
      l.setAttribute('y2', 428);
      l.setAttribute('stroke', strokeEixo);
      l.setAttribute('stroke-width', '0.75');
      l.setAttribute('stroke-dasharray', '6,3,1.5,3');
      gEixos.appendChild(l);

      // Círculo com Identificador no Topo
      const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      c.setAttribute('cx', ev.x);
      c.setAttribute('cy', 14);
      c.setAttribute('r', '7');
      c.setAttribute('fill', fillCirc);
      c.setAttribute('stroke', strokeEixo);
      c.setAttribute('stroke-width', '1');
      gEixos.appendChild(c);

      const t = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      t.setAttribute('x', ev.x);
      t.setAttribute('y', 17);
      t.setAttribute('text-anchor', 'middle');
      t.setAttribute('font-family', 'JetBrains Mono, monospace');
      t.setAttribute('font-size', '8');
      t.setAttribute('font-weight', 'bold');
      t.setAttribute('fill', textCor);
      t.textContent = ev.id;
      gEixos.appendChild(t);
    });

    // Eixos Horizontais A, B, C, D
    const eixosH = [
      { id: 'A', y: 60 },
      { id: 'B', y: 180 },
      { id: 'C', y: 300 },
      { id: 'D', y: 390 }
    ];

    eixosH.forEach(eh => {
      const l = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      l.setAttribute('x1', 12);
      l.setAttribute('y1', eh.y);
      l.setAttribute('x2', 788);
      l.setAttribute('y2', eh.y);
      l.setAttribute('stroke', strokeEixo);
      l.setAttribute('stroke-width', '0.75');
      l.setAttribute('stroke-dasharray', '6,3,1.5,3');
      gEixos.appendChild(l);

      const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      c.setAttribute('cx', 16);
      c.setAttribute('cy', eh.y);
      c.setAttribute('r', '7');
      c.setAttribute('fill', fillCirc);
      c.setAttribute('stroke', strokeEixo);
      c.setAttribute('stroke-width', '1');
      gEixos.appendChild(c);

      const t = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      t.setAttribute('x', 16);
      t.setAttribute('y', eh.y + 3);
      t.setAttribute('text-anchor', 'middle');
      t.setAttribute('font-family', 'JetBrains Mono, monospace');
      t.setAttribute('font-size', '8');
      t.setAttribute('font-weight', 'bold');
      t.setAttribute('fill', textCor);
      t.textContent = eh.id;
      gEixos.appendChild(t);
    });
  }

  // B. CAMADA PILARES ESTRUTURAIS & TRELIÇAS (45t)
  const gPilares = document.getElementById('camada-pilares-trelicas');
  if (gPilares && camadasVisiveis.pilares) {
    gPilares.innerHTML = '';
    const pilaresCoords = [
      { id: 'P01', x: 40, y: 50 }, { id: 'P02', x: 260, y: 50 }, { id: 'P03', x: 520, y: 50 }, { id: 'P04', x: 750, y: 50 },
      { id: 'P05', x: 40, y: 190 }, { id: 'P06', x: 260, y: 190 }, { id: 'P07', x: 520, y: 190 }, { id: 'P08', x: 750, y: 190 },
      { id: 'P09', x: 40, y: 390 }, { id: 'P10', x: 260, y: 390 }, { id: 'P11', x: 520, y: 390 }, { id: 'P12', x: 750, y: 390 }
    ];

    // Treliças metálicas conectando os pilares
    const corTrelica = modoNoturnoCCO ? 'rgba(56, 189, 248, 0.15)' : 'rgba(148, 163, 184, 0.35)';
    for (let r = 0; r < 3; r++) {
      const p1 = pilaresCoords[r * 4];
      const p4 = pilaresCoords[r * 4 + 3];
      const l = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      l.setAttribute('x1', p1.x);
      l.setAttribute('y1', p1.y);
      l.setAttribute('x2', p4.x);
      l.setAttribute('y2', p4.y);
      l.setAttribute('stroke', corTrelica);
      l.setAttribute('stroke-width', '3');
      gPilares.appendChild(l);
    }

    // Desenhar cada pilar de concreto armado
    pilaresCoords.forEach(p => {
      // Base externa
      const c1 = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      c1.setAttribute('cx', p.x);
      c1.setAttribute('cy', p.y);
      c1.setAttribute('r', '7');
      c1.setAttribute('fill', modoNoturnoCCO ? '#0f172a' : '#cbd5e1');
      c1.setAttribute('stroke', modoNoturnoCCO ? '#38bdf8' : '#475569');
      c1.setAttribute('stroke-width', '1.5');
      gPilares.appendChild(c1);

      // Núcleo de concreto
      const c2 = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      c2.setAttribute('cx', p.x);
      c2.setAttribute('cy', p.y);
      c2.setAttribute('r', '3.5');
      c2.setAttribute('fill', modoNoturnoCCO ? '#38bdf8' : '#64748b');
      gPilares.appendChild(c2);

      // Texto de carga máxima
      const t = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      t.setAttribute('x', p.x + 9);
      t.setAttribute('y', p.y + 3);
      t.setAttribute('font-family', 'JetBrains Mono, monospace');
      t.setAttribute('font-size', '6.5');
      t.setAttribute('font-weight', 'bold');
      t.setAttribute('fill', modoNoturnoCCO ? '#7dd3fc' : '#64748b');
      t.textContent = `${p.id}·45t`;
      gPilares.appendChild(t);
    });
  }

  // C. CAMADA INFRAESTRUTURA ELÉTRICA & QGBT (75 kVA)
  const gElec = document.getElementById('camada-infra-eletrica');
  if (gElec && camadasVisiveis.eletrica) {
    gElec.innerHTML = '';
    
    // Subestação Central Primária SE-01 (75 kVA)
    const se1 = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    se1.innerHTML = `
      <rect x="605" y="18" width="160" height="26" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
      <rect x="605" y="18" width="12" height="26" rx="3" fill="url(#pat-faixa-seguranca)"/>
      <text x="625" y="30" font-family="Inter, sans-serif" font-size="7.5" font-weight="900" fill="#92400e">⚡ SUBESTAÇÃO SE-01 75 kVA TRIFÁSICA</text>
      <text x="625" y="39" font-family="Inter, sans-serif" font-size="6.5" font-weight="bold" fill="#b45309">QGBT PRINCIPAL · 380V/220V · ART CREA-MT 2027</text>
    `;
    gElec.appendChild(se1);

    // Subestação Secundária SE-02 (45 kVA)
    const se2 = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    se2.innerHTML = `
      <rect x="525" y="405" width="140" height="22" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
      <text x="535" y="416" font-family="Inter, sans-serif" font-size="7" font-weight="800" fill="#92400e">⚡ SUBESTAÇÃO SE-02 (45 kVA)</text>
      <text x="535" y="423" font-family="Inter, sans-serif" font-size="6" font-weight="semibold" fill="#b45309">ALIMENTAÇÃO BOULEVARD SUL</text>
    `;
    gElec.appendChild(se2);

    // Canaleta Subterrânea de Piso (Linha tracejada âmbar interligando lotes)
    const corCanaleta = modoNoturnoCCO ? '#f59e0b' : '#d97706';
    const canaletas = [
      { x1: 680, y1: 44, x2: 680, y2: 155 },
      { x1: 45, y1: 164, x2: 755, y2: 164 },
      { x1: 595, y1: 405, x2: 595, y2: 280 },
      { x1: 45, y1: 280, x2: 755, y2: 280 }
    ];

    canaletas.forEach(can => {
      const l = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      l.setAttribute('x1', can.x1);
      l.setAttribute('y1', can.y1);
      l.setAttribute('x2', can.x2);
      l.setAttribute('y2', can.y2);
      l.setAttribute('stroke', corCanaleta);
      l.setAttribute('stroke-width', '1.5');
      l.setAttribute('stroke-dasharray', '4,3');
      gElec.appendChild(l);
    });

    // Caixas de Passagem Octogonais nas Alamedas
    [100, 200, 320, 450, 580, 700].forEach(cx => {
      const p1 = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      p1.setAttribute('x', cx - 4);
      p1.setAttribute('y', 160);
      p1.setAttribute('width', '8');
      p1.setAttribute('height', '8');
      p1.setAttribute('rx', '2');
      p1.setAttribute('fill', modoNoturnoCCO ? '#fbbf24' : '#f59e0b');
      gElec.appendChild(p1);

      const p2 = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      p2.setAttribute('x', cx - 4);
      p2.setAttribute('y', 276);
      p2.setAttribute('width', '8');
      p2.setAttribute('height', '8');
      p2.setAttribute('rx', '2');
      p2.setAttribute('fill', modoNoturnoCCO ? '#fbbf24' : '#f59e0b');
      gElec.appendChild(p2);
    });
  }

  // D. CAMADA SEGURANÇA CONTRA INCÊNDIO & ROTAS DE FUGA (CBM-MT)
  const gSeg = document.getElementById('camada-seguranca-incendio');
  if (gSeg && camadasVisiveis.seguranca) {
    gSeg.innerHTML = '';
    const corFuga = modoNoturnoCCO ? '#22c55e' : '#16a34a';
    const markerFuga = modoNoturnoCCO ? 'seta-fuga-night' : 'seta-fuga';

    // 4 Portas de Saída de Emergência com Barra Antipânico
    const saidas = [
      { x: 370, y: 8, w: 60, h: 6, rotulo: 'SAÍDA NORTE' },
      { x: 370, y: 426, w: 60, h: 6, rotulo: 'SAÍDA SUL' },
      { x: 8, y: 205, w: 6, h: 50, rotulo: 'SAÍDA OESTE' },
      { x: 786, y: 205, w: 6, h: 50, rotulo: 'SAÍDA LESTE' }
    ];

    saidas.forEach(s => {
      const r = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      r.setAttribute('x', s.x);
      r.setAttribute('y', s.y);
      r.setAttribute('width', s.w);
      r.setAttribute('height', s.h);
      r.setAttribute('rx', '2');
      r.setAttribute('fill', corFuga);
      gSeg.appendChild(r);
    });

    // Setas de Rota de Fuga no piso das Alamedas
    const rotas = [
      { x1: 300, y1: 164, x2: 390, y2: 164 },
      { x1: 500, y1: 164, x2: 410, y2: 164 },
      { x1: 400, y1: 155, x2: 400, y2: 25 },
      { x1: 400, y1: 295, x2: 400, y2: 415 }
    ];

    rotas.forEach(r => {
      const l = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      l.setAttribute('x1', r.x1);
      l.setAttribute('y1', r.y1);
      l.setAttribute('x2', r.x2);
      l.setAttribute('y2', r.y2);
      l.setAttribute('stroke', corFuga);
      l.setAttribute('stroke-width', '2');
      l.setAttribute('stroke-dasharray', '5,3');
      l.setAttribute('marker-end', `url(#${markerFuga})`);
      gSeg.appendChild(l);
    });

    // 4 Hidrantes Pressurizados com Raio de 30m
    const hidrantes = [
      { id: 'H-01', x: 26, y: 32 },
      { id: 'H-02', x: 774, y: 32 },
      { id: 'H-03', x: 26, y: 408 },
      { id: 'H-04', x: 774, y: 408 }
    ];

    hidrantes.forEach(h => {
      // Círculo de cobertura do hidrante (30m = 240px escala)
      const circ = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circ.setAttribute('cx', h.x);
      circ.setAttribute('cy', h.y);
      circ.setAttribute('r', '75');
      circ.setAttribute('fill', 'none');
      circ.setAttribute('stroke', 'rgba(239, 68, 68, 0.2)');
      circ.setAttribute('stroke-width', '1');
      circ.setAttribute('stroke-dasharray', '3,3');
      gSeg.appendChild(circ);

      // Ícone do Hidrante
      const hG = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      hG.innerHTML = `
        <circle cx="${h.x}" cy="${h.y}" r="6" fill="#ef4444" stroke="#ffffff" stroke-width="1.5"/>
        <text x="${h.x}" y="${h.y + 2.5}" text-anchor="middle" font-family="Inter, sans-serif" font-size="6" font-weight="bold" fill="#ffffff">H</text>
        <text x="${h.x}" y="${h.y + 11}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6" font-weight="bold" fill="#dc2626">${h.id}</text>
      `;
      gSeg.appendChild(hG);
    });
  }

  // E. CAMADA CÂMERAS CFTV 4K & CONES DE VISÃO F.O.V. (IA FACIAL & EPIS)
  const gCam = document.getElementById('camada-cameras-cftv');
  if (gCam && camadasVisiveis.cameras) {
    gCam.innerHTML = '';
    const gradFov = modoNoturnoCCO ? 'url(#grad-fov-camera-night)' : 'url(#grad-fov-camera)';
    const corCam = modoNoturnoCCO ? '#38bdf8' : '#0284c7';

    // Câmeras Estratégicas com Cones de Visão Angulares
    const cameras = [
      { id: 'CAM-01', nome: 'Entrada Norte / Ilha Master', x: 35, y: 28, startA: 15, endA: 85, r: 120 },
      { id: 'CAM-02', nome: 'Portal Leste / Tablado', x: 765, y: 28, startA: 95, endA: 165, r: 120 },
      { id: 'CAM-03', nome: 'Alameda Central Oeste', x: 35, y: 165, startA: -30, endA: 30, r: 150 },
      { id: 'CAM-04', nome: 'Alameda Central Leste', x: 765, y: 165, startA: 150, endA: 210, r: 150 },
      { id: 'CAM-05', nome: 'Boulevard Sul / Bioenergia', x: 35, y: 415, startA: -85, endA: -15, r: 120 },
      { id: 'CAM-06', nome: 'Subestação & Maquinários', x: 765, y: 415, startA: -165, endA: -95, r: 120 }
    ];

    cameras.forEach(c => {
      // Cálculo do setor circular (Cone F.O.V.)
      const rad1 = (c.startA * Math.PI) / 180;
      const rad2 = (c.endA * Math.PI) / 180;
      const x1 = c.x + c.r * Math.cos(rad1);
      const y1 = c.y + c.r * Math.sin(rad1);
      const x2 = c.x + c.r * Math.cos(rad2);
      const y2 = c.y + c.r * Math.sin(rad2);

      const pathData = `M ${c.x} ${c.y} L ${x1} ${y1} A ${c.r} ${c.r} 0 0 1 ${x2} ${y2} Z`;

      const fovPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      fovPath.setAttribute('d', pathData);
      fovPath.setAttribute('fill', gradFov);
      fovPath.setAttribute('stroke', modoNoturnoCCO ? 'rgba(56, 189, 248, 0.4)' : 'rgba(6, 182, 212, 0.3)');
      fovPath.setAttribute('stroke-width', '0.75');
      gCam.appendChild(fovPath);

      // Ícone da Câmera
      const camG = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      camG.innerHTML = `
        <circle cx="${c.x}" cy="${c.y}" r="5" fill="${corCam}" stroke="#ffffff" stroke-width="1.2"/>
        <circle cx="${c.x}" cy="${c.y}" r="2" fill="#ffffff"/>
        <text x="${c.x}" y="${c.y - 7}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6" font-weight="bold" fill="${corCam}">${c.id}</text>
      `;
      gCam.appendChild(camG);
    });
  }

  // F. CAMADA DOCAS DE CARGA & LOGÍSTICA DE MONTAGEM
  const gDocas = document.getElementById('camada-logistica-docas');
  if (gDocas && camadasVisiveis.docas) {
    gDocas.innerHTML = '';
    
    // Doca Norte 01 (Carretas Pesadas)
    const docaNorte = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    docaNorte.innerHTML = `
      <rect x="18" y="12" width="60" height="8" rx="2" fill="url(#pat-faixa-seguranca)"/>
      <text x="48" y="10" text-anchor="middle" font-family="Inter, sans-serif" font-size="6" font-weight="bold" fill="#64748b">DOCA NORTE 01 (CARRETAS)</text>
    `;
    gDocas.appendChild(docaNorte);

    // Doca Oeste 03 (Guindastes / Pranchas)
    const docaOeste = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    docaOeste.innerHTML = `
      <rect x="12" y="295" width="8" height="90" rx="2" fill="url(#pat-faixa-seguranca)"/>
      <text x="16" y="290" font-family="Inter, sans-serif" font-size="6" font-weight="bold" fill="#64748b">DOCA 03</text>
    `;
    gDocas.appendChild(docaOeste);

    // Doca Leste 02 (Descarga Rápida)
    const docaLeste = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    docaLeste.innerHTML = `
      <rect x="780" y="175" width="8" height="90" rx="2" fill="url(#pat-faixa-seguranca)"/>
      <text x="760" y="170" font-family="Inter, sans-serif" font-size="6" font-weight="bold" fill="#64748b">DOCA 02</text>
    `;
    gDocas.appendChild(docaLeste);
  }

  // G. CAMADA COTAS ARQUITETÔNICAS E DIMENSIONAIS
  const gCotas = document.getElementById('camada-cotas-arquitetonicas');
  if (gCotas && camadasVisiveis.cotas) {
    gCotas.innerHTML = '';
    const strokeCota = modoNoturnoCCO ? '#38bdf8' : '#64748b';
    const textCota = modoNoturnoCCO ? '#7dd3fc' : '#475569';
    const markerCota = modoNoturnoCCO ? 'seta-cota-night' : 'seta-cota';

    // Cota Total Pavilhão (Comprimento 100.00m)
    gCotas.innerHTML += `
      <line x1="20" y1="432" x2="780" y2="432" stroke="${strokeCota}" stroke-width="1" marker-start="url(#${markerCota})" marker-end="url(#${markerCota})"/>
      <text x="400" y="430" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" font-weight="bold" fill="${textCota}">COMPRIMENTO TOTAL: 100.00 METROS REAIS</text>
    `;

    // Cota Alameda Central (6.00m)
    gCotas.innerHTML += `
      <line x1="755" y1="155" x2="755" y2="173" stroke="${strokeCota}" stroke-width="1" marker-start="url(#${markerCota})" marker-end="url(#${markerCota})"/>
      <text x="758" y="166" font-family="JetBrains Mono, monospace" font-size="6.5" font-weight="bold" fill="${textCota}">6.00m</text>
    `;
  }
}

// =========================================================================
// 7. RENDERIZADOR DOS LOTES E ESTANDES ULTRA-REALISTAS
// =========================================================================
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

    // Estilos Visuais Realistas por Status e Tipo
    let fill = '#ffffff';
    let stroke = '#10b981';
    let badgeBg = '#dcfce7';
    let badgeText = '#15803d';
    let statusLabel = 'DISPONÍVEL';

    if (status === 'VENDIDO') {
      stroke = '#2563eb';
      badgeBg = '#dbeafe';
      badgeText = '#1d4ed8';
      statusLabel = 'VENDIDO';
    } else if (status === 'RESERVADO') {
      stroke = '#d97706';
      badgeBg = '#fef3c7';
      badgeText = '#b45309';
      statusLabel = 'RESERVADO';
    } else if (status === 'BLOQUEADO') {
      stroke = '#94a3b8';
      badgeBg = '#f1f5f9';
      badgeText = '#64748b';
      statusLabel = 'BLOQUEADO';
    }

    // Seleção de textura realista com base no tipo de estande
    const isIlhaMaster = (lote.tipo && lote.tipo.includes('Ilha')) || lote.metragem >= 120 || lote.id === 'lote-ilha-01';
    const isEsquina = (lote.tipo && lote.tipo.includes('Esquina'));
    const isAreaExterna = (lote.setor && lote.setor.includes('Externa')) || lote.id === 'lote-c-01';

    let pisoTexture = 'url(#pat-carpete-tecnico)';
    if (isIlhaMaster) {
      pisoTexture = 'url(#pat-tablado-madeira)';
    } else if (isAreaExterna) {
      pisoTexture = '#e2e8f0';
    }

    if (modoNoturnoCCO) {
      if (status === 'VENDIDO') fill = '#1e3a8a';
      else if (status === 'RESERVADO') fill = '#78350f';
      else fill = '#064e3b';
    }

    const strokeWidth = isSelected ? 3.5 : 1.5;
    const strokeColor = isSelected ? (modoNoturnoCCO ? '#38bdf8' : '#0f172a') : stroke;
    const filterGlow = isSelected ? (modoNoturnoCCO ? 'filter: drop-shadow(0 0 12px rgba(56, 189, 248, 0.8));' : 'filter: drop-shadow(0 6px 14px rgba(15,23,42,0.35));') : '';

    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('class', 'cursor-pointer group transition-transform');
    g.setAttribute('id', `svg-lote-${lote.id}`);
    g.setAttribute('style', `${filterGlow} transition: all 0.2s ease;`);
    g.onclick = () => selecionarLote(lote.id);
    g.ondblclick = () => abrirModalEditarLoteAtual();

    // 1. Piso com Textura Realista
    const rectPiso = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    rectPiso.setAttribute('x', pos.x);
    rectPiso.setAttribute('y', pos.y);
    rectPiso.setAttribute('width', pos.width);
    rectPiso.setAttribute('height', pos.height);
    rectPiso.setAttribute('rx', '8');
    rectPiso.setAttribute('fill', modoNoturnoCCO ? fill : pisoTexture);
    rectPiso.setAttribute('stroke', strokeColor);
    rectPiso.setAttribute('stroke-width', strokeWidth);
    g.appendChild(rectPiso);

    // 2. Mobiliário Esquemático Interno (Detalhe Realista de Arquitetura)
    if (isIlhaMaster && pos.width > 150) {
      // Lounge VIP com Mesa de Reunião Oval, Sofá e Balcão Café
      const mobG = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      mobG.setAttribute('opacity', modoNoturnoCCO ? '0.4' : '0.65');
      mobG.innerHTML = `
        <!-- Mesa de Reunião Oval VIP -->
        <ellipse cx="${pos.x + pos.width * 0.25}" cy="${pos.y + pos.height * 0.5}" rx="22" ry="14" fill="#ffffff" stroke="#94a3b8" stroke-width="1"/>
        <circle cx="${pos.x + pos.width * 0.25 - 16}" cy="${pos.y + pos.height * 0.5}" r="3" fill="#cbd5e1"/>
        <circle cx="${pos.x + pos.width * 0.25 + 16}" cy="${pos.y + pos.height * 0.5}" r="3" fill="#cbd5e1"/>
        <circle cx="${pos.x + pos.width * 0.25}" cy="${pos.y + pos.height * 0.5 - 10}" r="3" fill="#cbd5e1"/>
        <circle cx="${pos.x + pos.width * 0.25}" cy="${pos.y + pos.height * 0.5 + 10}" r="3" fill="#cbd5e1"/>

        <!-- Lounge com Sofá em L -->
        <path d="M ${pos.x + pos.width * 0.65} ${pos.y + pos.height * 0.3} h 40 v 25 h -12 v -13 h -28 z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.75"/>
        <rect x="${pos.x + pos.width * 0.72}" y="${pos.y + pos.height * 0.42}" width="16" height="10" rx="2" fill="#ffffff" stroke="#94a3b8" stroke-width="0.5"/>

        <!-- Balcão Gourmet / Atendimento -->
        <rect x="${pos.x + pos.width * 0.45}" y="${pos.y + pos.height * 0.72}" width="45" height="12" rx="3" fill="#ffffff" stroke="#94a3b8" stroke-width="0.75"/>
        <text x="${pos.x + pos.width * 0.45 + 22.5}" y="${pos.y + pos.height * 0.72 + 8.5}" text-anchor="middle" font-family="Inter, sans-serif" font-size="6" font-weight="bold" fill="#64748b">CAFÉ / LOUNGE</text>
      `;
      g.appendChild(mobG);
    } else if (isAreaExterna) {
      // Silhueta esquemática de Colheitadeira / Maquinário Agrícola
      const maqG = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      maqG.setAttribute('opacity', '0.5');
      maqG.innerHTML = `
        <rect x="${pos.x + 30}" y="${pos.y + 20}" width="70" height="40" rx="6" fill="#cbd5e1" stroke="#64748b" stroke-width="1"/>
        <circle cx="${pos.x + 45}" cy="${pos.y + 60}" r="10" fill="#475569"/>
        <circle cx="${pos.x + 85}" cy="${pos.y + 60}" r="8" fill="#475569"/>
        <line x1="${pos.x + 20}" y1="${pos.y + 35}" x2="${pos.x + 30}" y2="${pos.y + 35}" stroke="#dc2626" stroke-width="3"/>
        <text x="${pos.x + 65}" y="${pos.y + 44}" text-anchor="middle" font-family="Inter, sans-serif" font-size="7" font-weight="bold" fill="#334155">MAQUINÁRIO</text>
      `;
      g.appendChild(maqG);
    }

    // 3. Testeira Superior / Identificador do Lote
    const textNum = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    textNum.setAttribute('x', pos.x + pos.width / 2);
    textNum.setAttribute('y', pos.y + 20);
    textNum.setAttribute('text-anchor', 'middle');
    textNum.setAttribute('font-family', 'Inter, sans-serif');
    textNum.setAttribute('font-weight', '900');
    textNum.setAttribute('font-size', pos.width < 90 ? '11' : '13');
    textNum.setAttribute('fill', modoNoturnoCCO ? '#f8fafc' : '#0f172a');
    textNum.textContent = lote.numero;
    g.appendChild(textNum);

    // 4. Metragem (m²)
    const textM2 = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    textM2.setAttribute('x', pos.x + pos.width / 2);
    textM2.setAttribute('y', pos.y + 34);
    textM2.setAttribute('text-anchor', 'middle');
    textM2.setAttribute('font-family', 'Inter, sans-serif');
    textM2.setAttribute('font-weight', '700');
    textM2.setAttribute('font-size', '10');
    textM2.setAttribute('fill', modoNoturnoCCO ? '#94a3b8' : '#64748b');
    textM2.textContent = `${lote.metragem} m²`;
    g.appendChild(textM2);

    // 5. Preço Formatado
    const textValor = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    textValor.setAttribute('x', pos.x + pos.width / 2);
    textValor.setAttribute('y', pos.y + 48);
    textValor.setAttribute('text-anchor', 'middle');
    textValor.setAttribute('font-family', 'JetBrains Mono, monospace');
    textValor.setAttribute('font-weight', '700');
    textValor.setAttribute('font-size', pos.width < 90 ? '9' : '10.5');
    textValor.setAttribute('fill', modoNoturnoCCO ? '#38bdf8' : stroke);
    const vFinal = lote.valorFinal || lote.valorBase || 0;
    textValor.textContent = 'R$ ' + (vFinal >= 1000 ? Math.round(vFinal / 1000) + 'k' : vFinal);
    g.appendChild(textValor);

    // 6. Nome da Empresa Compradora nos Lotes Vendidos
    if (status === 'VENDIDO' && lote.comprador && pos.height >= 75) {
      const compText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      compText.setAttribute('x', pos.x + pos.width / 2);
      compText.setAttribute('y', pos.y + 61);
      compText.setAttribute('text-anchor', 'middle');
      compText.setAttribute('font-family', 'Inter, sans-serif');
      compText.setAttribute('font-weight', '800');
      compText.setAttribute('font-size', '8.5');
      compText.setAttribute('fill', modoNoturnoCCO ? '#93c5fd' : '#1e40af');
      const nomeCurto = (lote.comprador.razaoSocial || '').split(' ')[0] + ' ' + ((lote.comprador.razaoSocial || '').split(' ')[1] || '');
      compText.textContent = nomeCurto.toUpperCase();
      g.appendChild(compText);
    }

    // 7. Badges Técnicos: Mezanino e Selo ESG
    if (lote.permiteMezanino && pos.width > 90) {
      const mezG = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      mezG.innerHTML = `
        <rect x="${pos.x + 8}" y="${pos.y + pos.height - 20}" width="34" height="12" rx="3" fill="#8b5cf6" fill-opacity="0.9"/>
        <text x="${pos.x + 25}" y="${pos.y + pos.height - 11.5}" text-anchor="middle" font-family="Inter, sans-serif" font-size="6.5" font-weight="bold" fill="#ffffff">MEZANINO</text>
      `;
      g.appendChild(mezG);
    }

    // 8. Badge de Status Inferior (Pill)
    if (pos.height >= 65) {
      const badgeW = Math.min(85, pos.width - 16);
      const badgeH = 16;
      const badgeX = pos.x + (pos.width - badgeW) / 2;
      const badgeY = pos.y + pos.height - 20;

      const badgeRect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      badgeRect.setAttribute('x', badgeX);
      badgeRect.setAttribute('y', badgeY);
      badgeRect.setAttribute('width', badgeW);
      badgeRect.setAttribute('height', badgeH);
      badgeRect.setAttribute('rx', '8');
      badgeRect.setAttribute('fill', modoNoturnoCCO ? '#0f172a' : badgeBg);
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
      badgeT.setAttribute('fill', modoNoturnoCCO ? '#38bdf8' : badgeText);
      badgeT.textContent = statusLabel;
      g.appendChild(badgeT);
    }

    container.appendChild(g);
  });
}

// =========================================================================
// 8. SELECIONAR LOTE E ATUALIZAR PAINEL DETALHADO
// =========================================================================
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
      compEl.innerHTML = `<span class="text-amber-700 font-semibold"><i class="fa-solid fa-clock mr-1"></i> Em negociação prioritária com reserva ativa (48h)</span>`;
    } else {
      compEl.innerHTML = `<span class="text-emerald-700 font-semibold"><i class="fa-solid fa-circle-check mr-1"></i> Lote 100% Livre para Venda Imediata</span>`;
    }
  }

  const obsEl = document.getElementById('detalhe-lote-obs');
  if (obsEl) {
    const piso = lote.revestimentoPiso ? ` · Piso: ${lote.revestimentoPiso.split('(')[0]}` : '';
    const carga = lote.sobrecargaPisoKg ? ` (${lote.sobrecargaPisoKg} kgf/m²)` : '';
    const ti = lote.fibraOptica ? ` · TI: ${lote.fibraOptica.split('(')[0]}` : '';
    const esg = lote.seloEsg ? ' · Selo ESG Carbono Neutro' : '';
    obsEl.textContent = `⚡ ${lote.cargaEletrica || '10 kVA'} · Pé-direito ${lote.peDireito || '4.0m'}${piso}${carga}${ti}${esg} · ${lote.artCrea || 'CREA-MT'}`;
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

// =========================================================================
// 9. CONTROLE DE MODAIS (GESTÃO, EDIÇÃO, VENDA & ABAS)
// =========================================================================
function abrirModalEditarLoteAtual() {
  const lote = lotesMemoria.find(l => l.id === loteSelecionadoId);
  if (!lote) return;
  modoCriacaoNovoLote = false;
  preencherFormularioModal(lote);
  trocarAbaModal('dados');
  const modal = document.getElementById('modal-gestao-lote');
  if (modal) modal.classList.remove('hidden');
}

function abrirModalVendaLoteAtual() {
  const lote = lotesMemoria.find(l => l.id === loteSelecionadoId);
  if (!lote) return;
  modoCriacaoNovoLote = false;
  preencherFormularioModal(lote);
  trocarAbaModal('venda');
  const modal = document.getElementById('modal-gestao-lote');
  if (modal) modal.classList.remove('hidden');
}

function abrirModalCriarLote() {
  modoCriacaoNovoLote = true;
  const novoLote = {
    id: 'lote-novo-' + Date.now(),
    numero: 'NOVO-' + (lotesMemoria.length + 1),
    setor: 'Pavilhão Central Nobre',
    tipo: 'Padrão (1 Frente)',
    metragem: 36,
    dimensoes: '6.0m x 6.0m',
    valorBase: 19500,
    descontoPct: 0,
    valorFinal: 19500,
    status: 'DISPONIVEL',
    cargaEletrica: '10 kVA Trifásico',
    peDireito: '4.50m (Padrão Pavilhão)',
    artCrea: 'ART CREA-MT Padrão',
    observacoes: 'Novo espaço comercial parametrizado.',
    revestimentoPiso: 'Carpete Forração Grafite Ignífugo (NBR 9442)',
    sobrecargaPisoKg: 500,
    permiteMezanino: false,
    estruturaTesteira: 'Box Truss Metálico Q30 com Rigging',
    fibraOptica: 'Wi-Fi 6 Corporativo Alta Densidade (Mesh)',
    climatizacaoBtu: '24.000 BTUs',
    seloEsg: true,
    ledEficiencia: true,
    reciclagemResiduos: true,
    docaDesignada: 'Doca Norte 01 (Carretas / Rodotrens / Trucks)',
    janelaMontagem: '18/03 a 20/03 · Turno Integral (24 Horas)',
    posicaoPlanta: { x: 100, y: 180, width: 90, height: 75 }
  };
  preencherFormularioModal(novoLote);
  trocarAbaModal('dados');
  const modal = document.getElementById('modal-gestao-lote');
  if (modal) modal.classList.remove('hidden');
}

function fecharModalGestaoLote() {
  const modal = document.getElementById('modal-gestao-lote');
  if (modal) modal.classList.add('hidden');
}

function trocarAbaModal(aba) {
  const abas = ['dados', 'valores', 'observacoes', 'venda', 'avancado'];
  abas.forEach(a => {
    const tabBtn = document.getElementById(`tab-modal-${a}`);
    const secao = document.getElementById(`secao-modal-${a}`);
    if (a === aba) {
      if (tabBtn) {
        if (a === 'venda') {
          tabBtn.className = 'pb-2.5 px-3 font-bold border-b-2 border-blue-600 text-blue-700 flex items-center gap-1.5';
        } else if (a === 'avancado') {
          tabBtn.className = 'pb-2.5 px-3 font-bold border-b-2 border-purple-600 text-purple-700 flex items-center gap-1.5';
        } else {
          tabBtn.className = 'pb-2.5 px-3 font-bold border-b-2 border-emerald-600 text-emerald-700 flex items-center gap-1.5';
        }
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

function preencherFormularioModal(lote) {
  const badgeModal = document.getElementById('modal-badge-lote');
  if (badgeModal) badgeModal.textContent = lote.numero;

  const titModal = document.getElementById('modal-titulo-lote');
  if (titModal) titModal.textContent = `Gestão Técnica e Comercial · ${lote.numero}`;
  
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
  document.getElementById('input-modal-carga').value = lote.cargaEletrica || '15 kVA Trifásico';
  document.getElementById('input-modal-pedireito').value = lote.peDireito || '4.50m (Padrão Pavilhão)';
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

  // Aba 5: Engenharia Avançada, Acabamentos & ESG
  const pisoEl = document.getElementById('input-modal-piso');
  if (pisoEl) pisoEl.value = lote.revestimentoPiso || 'Tablado Naval Amadeirado (15mm + Rampa NBR 9050)';

  const cargaPisoEl = document.getElementById('input-modal-carga-piso');
  if (cargaPisoEl) cargaPisoEl.value = lote.sobrecargaPisoKg || 750;

  const peAdvEl = document.getElementById('input-modal-pedireito-adv');
  if (peAdvEl) peAdvEl.value = lote.peDireito || '4.50m (Padrão Pavilhão)';

  const estTesteiraEl = document.getElementById('input-modal-estrutura-testeira');
  if (estTesteiraEl) estTesteiraEl.value = lote.estruturaTesteira || 'Box Truss Metálico Q30 com Rigging';

  const chkMezanino = document.getElementById('chk-permite-mezanino');
  if (chkMezanino) chkMezanino.checked = !!lote.permiteMezanino;

  const fibraEl = document.getElementById('input-modal-fibra-ti');
  if (fibraEl) fibraEl.value = lote.fibraOptica || 'Ponto Fibra Óptica 1 Gbps Dedicado (IP Fixo)';

  const climEl = document.getElementById('input-modal-climatizacao');
  if (climEl) climEl.value = lote.climatizacaoBtu || `${Math.round((lote.metragem || 36) * 650 / 1000) * 1000} BTUs`;

  const chkEsg = document.getElementById('chk-selo-esg');
  if (chkEsg) chkEsg.checked = lote.seloEsg !== false;

  const chkLed = document.getElementById('chk-led-eficiencia');
  if (chkLed) chkLed.checked = lote.ledEficiencia !== false;

  const chkRecic = document.getElementById('chk-reciclagem');
  if (chkRecic) chkRecic.checked = lote.reciclagemResiduos !== false;

  const docaEl = document.getElementById('input-modal-doca');
  if (docaEl) docaEl.value = lote.docaDesignada || 'Doca Norte 01 (Carretas / Rodotrens / Trucks)';

  const janelaEl = document.getElementById('input-modal-janela-montagem');
  if (janelaEl) janelaEl.value = lote.janelaMontagem || '15/03 a 17/03 · Turno Diurno (07h às 19h)';
}

function calcularClimatizacaoSugerida() {
  const m2 = parseFloat(document.getElementById('input-modal-metragem').value) || 36;
  const btuSugerido = Math.round((m2 * 650) / 1000) * 1000;
  const climEl = document.getElementById('input-modal-climatizacao');
  if (climEl) climEl.value = `${btuSugerido.toLocaleString('pt-BR')} BTUs`;
}

// =========================================================================
// 10. CONTROLES GEOMÉTRICOS EM TEMPO REAL (NUDGE & PREVIEW)
// =========================================================================
function ajustarPosicaoLote(eixo, delta) {
  const el = document.getElementById(`input-modal-pos-${eixo}`);
  if (!el) return;
  let val = parseFloat(el.value) || 0;
  val += delta;
  el.value = Math.max(0, val);
  atualizarGeometriaTempoReal();
}

function atualizarGeometriaTempoReal() {
  const x = parseFloat(document.getElementById('input-modal-pos-x').value) || 0;
  const y = parseFloat(document.getElementById('input-modal-pos-y').value) || 0;
  const w = parseFloat(document.getElementById('input-modal-pos-w').value) || 50;
  const h = parseFloat(document.getElementById('input-modal-pos-h').value) || 50;

  const g = document.getElementById(`svg-lote-${loteSelecionadoId}`);
  if (g) {
    const rect = g.querySelector('rect');
    if (rect) {
      rect.setAttribute('x', x);
      rect.setAttribute('y', y);
      rect.setAttribute('width', w);
      rect.setAttribute('height', h);
    }
  }

  // Atualizar no objeto em memória
  const lote = lotesMemoria.find(l => l.id === loteSelecionadoId);
  if (lote) {
    lote.posicaoPlanta = { x, y, width: w, height: h };
  }
}

// =========================================================================
// 11. CÁLCULO DINÂMICO DE PREÇOS NO MODAL
// =========================================================================
function recalcularPrecosModal() {
  const metragem = parseFloat(document.getElementById('input-modal-metragem').value) || 0;
  let valorBase = parseFloat(document.getElementById('input-modal-valorbase').value) || 0;
  const descontoPct = parseFloat(document.getElementById('input-modal-desconto').value) || 0;

  if (valorBase === 0 && metragem > 0) {
    valorBase = metragem * 600;
    document.getElementById('input-modal-valorbase').value = valorBase;
  }

  const valorFinal = valorBase * (1 - descontoPct / 100);
  document.getElementById('input-modal-valorfinal').value = valorFinal.toFixed(2);

  const vM2 = metragem > 0 ? valorFinal / metragem : 0;
  const m2Badge = document.getElementById('modal-valorm2-badge');
  if (m2Badge) m2Badge.textContent = 'R$ ' + vM2.toLocaleString('pt-BR', { minimumFractionDigits: 2 }) + ' / m²';
}

// =========================================================================
// 12. SIMULADOR DE PARCELAMENTO SICREDI AGRO
// =========================================================================
function simularParcelamentoSicredi(tipo) {
  const valorFinal = parseFloat(document.getElementById('input-modal-valorfinal').value) || 0;
  const resEl = document.getElementById('resultado-simulacao-sicredi');
  if (!resEl) return;

  if (tipo === 'safra') {
    const entrada = valorFinal * 0.30;
    const safra = valorFinal * 0.70;
    resEl.innerHTML = `
      <div class="space-y-1">
        <div class="flex justify-between font-bold text-emerald-800">
          <span>Entrada (30% Imediato PIX):</span>
          <span>R$ ${entrada.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
        </div>
        <div class="flex justify-between font-bold text-slate-800">
          <span>Saldo Safra (70% em 30/06/2027):</span>
          <span>R$ ${safra.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
        </div>
        <p class="text-[10px] text-slate-500 italic">Linha Sicredi Agro Pavilhões · Taxa Pré-Fixada Especial Cooperativa 0748</p>
      </div>
    `;
  } else if (tipo === 'vista') {
    const descontoVista = valorFinal * 0.05;
    const aVista = valorFinal - descontoVista;
    resEl.innerHTML = `
      <div class="space-y-1">
        <div class="flex justify-between font-bold text-emerald-800">
          <span>Pagamento À Vista PIX (5% desc):</span>
          <span>R$ ${aVista.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
        </div>
        <p class="text-[10px] text-emerald-600 font-semibold">Economia garantida de R$ ${descontoVista.toLocaleString('pt-BR', { minimumFractionDigits: 2 })} com quitação em D+0.</p>
      </div>
    `;
  } else if (tipo === '3x') {
    const parc = valorFinal / 3;
    resEl.innerHTML = `
      <div class="space-y-1">
        <div class="flex justify-between font-bold text-slate-800">
          <span>3x Parcelas Mensais Iguais:</span>
          <span>3x de R$ ${parc.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
        </div>
        <p class="text-[10px] text-slate-500">Sem juros adicionais · Boletos emitidos via Sicredi Internet Banking</p>
      </div>
    `;
  } else if (tipo === '6x') {
    const parc = (valorFinal * 1.045) / 6;
    resEl.innerHTML = `
      <div class="space-y-1">
        <div class="flex justify-between font-bold text-slate-800">
          <span>6x Parcelas Fixas (Taxa 0.75% a.m.):</span>
          <span>6x de R$ ${parc.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
        </div>
        <p class="text-[10px] text-slate-500">Financiamento direto Cooperativa de Crédito Sicredi Ouro Verde MT</p>
      </div>
    `;
  }
}

// =========================================================================
// 13. GERADOR DE MEMORIAL DESCRITIVO COM IA TÉCNICA
// =========================================================================
function gerarMemorialDescritivoIA() {
  const numero = document.getElementById('input-modal-numero').value || 'LOTE';
  const setor = document.getElementById('input-modal-setor').value;
  const tipo = document.getElementById('input-modal-tipo').value;
  const metragem = document.getElementById('input-modal-metragem').value;
  const carga = document.getElementById('input-modal-carga').value;
  const peDireito = document.getElementById('input-modal-pedireito').value;
  const piso = document.getElementById('input-modal-piso')?.value || 'Tablado Naval Amadeirado';
  const ti = document.getElementById('input-modal-fibra-ti')?.value || 'Fibra Óptica 1 Gbps';

  const memorial = `[MEMORIAL DESCRITIVO OFICIAL DE ENGENHARIA · SHOW SAFRA MT 2027]
Estande ${numero} homologado no setor ${setor}, tipologia arquitetônica "${tipo}" com área útil privativa de ${metragem} m².
- Infraestrutura Elétrica: ${carga} com barramento blindado e quadro de proteção DR individual NBR 5410.
- Estrutura Vertical: Gabarito de testeira com pé-direito livre de ${peDireito}.
- Acabamento de Piso: ${piso} com capacidade de sobrecarga técnica estrutural.
- Conectividade de Missão Crítica: ${ti} de baixa latência e alta densidade.
- Segurança Contra Incêndio: Cobertura total por rede pressurizada de hidrantes (NBR 13714) e rotas de fuga fotoluminescentes CBM-MT.
- Sustentabilidade ESG: Emissão Zero com compensação de carbono bioenergia UISA e iluminação 100% LED.
Responsável Técnico: Equipe de Engenharia e Operações Grupo Laux & Show Safra MT.`;

  const obsTextarea = document.getElementById('input-modal-observacoes');
  if (obsTextarea) {
    obsTextarea.value = memorial;
  }
}

// =========================================================================
// 14. SALVAR ALTERAÇÕES (PUT / POST)
// =========================================================================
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

  // Novos campos avançados
  const revestimentoPiso = document.getElementById('input-modal-piso')?.value;
  const sobrecargaPisoKg = parseFloat(document.getElementById('input-modal-carga-piso')?.value) || 750;
  const estruturaTesteira = document.getElementById('input-modal-estrutura-testeira')?.value;
  const permiteMezanino = document.getElementById('chk-permite-mezanino')?.checked;
  const fibraOptica = document.getElementById('input-modal-fibra-ti')?.value;
  const climatizacaoBtu = document.getElementById('input-modal-climatizacao')?.value;
  const seloEsg = document.getElementById('chk-selo-esg')?.checked;
  const ledEficiencia = document.getElementById('chk-led-eficiencia')?.checked;
  const reciclagemResiduos = document.getElementById('chk-reciclagem')?.checked;
  const docaDesignada = document.getElementById('input-modal-doca')?.value;
  const janelaMontagem = document.getElementById('input-modal-janela-montagem')?.value;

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
    revestimentoPiso,
    sobrecargaPisoKg,
    estruturaTesteira,
    permiteMezanino,
    fibraOptica,
    climatizacaoBtu,
    seloEsg,
    ledEficiencia,
    reciclagemResiduos,
    docaDesignada,
    janelaMontagem,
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

// Novas ferramentas arquitetônicas exportadas no window
window.toggleCamada = toggleCamada;
window.alternarModoVisualizacaoPlanta = alternarModoVisualizacaoPlanta;
window.ativarModoReguaMedicao = ativarModoReguaMedicao;
window.desativarModoReguaMedicao = desativarModoReguaMedicao;
window.limparReguaMedicao = limparReguaMedicao;
window.zoomPlanta = zoomPlanta;
window.resetZoomPlanta = resetZoomPlanta;
window.renderizarCamadasTecnicas = renderizarCamadasTecnicas;
window.calcularClimatizacaoSugerida = calcularClimatizacaoSugerida;

// Inicialização automática dos listeners de régua e carregamento das camadas
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    inicializarEventosRegua();
  });
} else {
  inicializarEventosRegua();
}
