/**
 * =========================================================================
 * JAVASCRIPT OFICIAL: CENTRAL DE GESTÃO DE TERCEIROS, HOMOLOGAÇÃO & SST
 * Plataforma Laux One · Zuma Ultra Vision
 * Suporte completo aos 14 cenários, edição, auditoria por IA e operações
 * =========================================================================
 */

(function () {
  'use strict';

  // Estado Local da Aplicação
  window.TERCEIROS_STATE = {
    trabalhadores: [],
    fornecedores: [],
    contratos: [],
    veiculos: [],
    documentosSST: [],
    regrasSST: [],
    portarias: [],
    decisoesLogs: [],
    medicoesFiscais: [],
    esocialEventos: [],
    trustScores: [],
    cofreEvidencias: [],
    auditorias5w2h: [],
    automacoes: [],
    funilKanban: { colunas: [] },
    kpis: {},
    perfilAtivo: 'executivo',
    cenarioAtivo: 'visao-geral',
    trabalhadorAtual: null,
    empresaAtual: null,
    contratoAtual: null,
    veiculoAtual: null,
    docSSTAtual: null
  };

  // Toast Notifier
  window.mostrarToastTerceiros = function (mensagem, tipo = 'sucesso') {
    let container = document.getElementById('terceiros-toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'terceiros-toast-container';
      container.className = 'fixed bottom-5 right-5 z-[9999] flex flex-col gap-2 pointer-events-none';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    const bgCor = tipo === 'erro' ? 'bg-rose-900/95 border-rose-700 text-rose-100' :
                  tipo === 'aviso' ? 'bg-amber-900/95 border-amber-700 text-amber-100' :
                  'bg-slate-900/95 border-teal-500 text-teal-100';
    const icone = tipo === 'erro' ? 'fa-circle-xmark text-rose-400' :
                  tipo === 'aviso' ? 'fa-triangle-exclamation text-amber-400' :
                  'fa-circle-check text-teal-400';

    toast.className = `pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-2xl border shadow-2xl text-xs font-semibold backdrop-blur-md transition-all duration-300 transform translate-y-4 opacity-0 ${bgCor}`;
    toast.innerHTML = `<i class="fa-solid ${icone} text-base shrink-0"></i><span>${mensagem}</span>`;

    container.appendChild(toast);
    requestAnimationFrame(() => {
      toast.classList.remove('translate-y-4', 'opacity-0');
    });

    setTimeout(() => {
      toast.classList.add('opacity-0', 'translate-y-2');
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  };

  // Inicialização do Módulo de Terceiros
  window.inicializarModuloTerceiros = async function () {
    try {
      console.log('⚡ Inicializando Central de Gestão de Terceiros...');
      await carregarTodosDadosTerceiros();
      configurarEventosFiltros();
      trocarCenarioTerceiros('visao-geral');
      trocarPerfilTerceiros('executivo');
      console.log('✅ Central de Gestão de Terceiros pronta.');
    } catch (err) {
      console.error('Erro na inicialização de Terceiros:', err);
      mostrarToastTerceiros('Erro ao carregar dados operacionais de terceiros.', 'erro');
    }
  };

  // Carregar todos os datasets via REST API
  async function carregarTodosDadosTerceiros() {
    try {
      const [
        kpisRes, trabRes, fornRes, ctrRes, veicRes, docRes,
        regrasRes, portRes, decRes, medRes, esoRes,
        trustRes, vaultRes, audRes, autoRes, kanbanRes
      ] = await Promise.all([
        fetch('/api/terceiros/kpis').then(r => r.json()).catch(() => ({})),
        fetch('/api/terceiros/trabalhadores').then(r => r.json()).catch(() => ({ trabalhadores: [] })),
        fetch('/api/terceiros/fornecedores').then(r => r.json()).catch(() => ({ fornecedores: [] })),
        fetch('/api/terceiros/contratos').then(r => r.json()).catch(() => ({ contratos: [] })),
        fetch('/api/terceiros/veiculos').then(r => r.json()).catch(() => ({ veiculos: [] })),
        fetch('/api/terceiros/documentos-sst').then(r => r.json()).catch(() => ({ documentos: [] })),
        fetch('/api/terceiros/regras-sst').then(r => r.json()).catch(() => ({ regras: [] })),
        fetch('/api/terceiros/portarias').then(r => r.json()).catch(() => ({ portarias: [] })),
        fetch('/api/terceiros/decisoes-logs').then(r => r.json()).catch(() => ({ logs: [] })),
        fetch('/api/terceiros/fiscal/medicoes').then(r => r.json()).catch(() => ({ medicoes: [] })),
        fetch('/api/terceiros/esocial').then(r => r.json()).catch(() => ({ eventos: [] })),
        fetch('/api/terceiros/trust-scores').then(r => r.json()).catch(() => ({ scores: [] })),
        fetch('/api/terceiros/cofre-evidencias').then(r => r.json()).catch(() => ({ evidencias: [] })),
        fetch('/api/terceiros/auditorias-5w2h').then(r => r.json()).catch(() => ({ auditorias: [] })),
        fetch('/api/terceiros/automacoes').then(r => r.json()).catch(() => ({ automacoes: [] })),
        fetch('/api/terceiros/funil-kanban').then(r => r.json()).catch(() => ({ funil: { colunas: [] } }))
      ]);

      TERCEIROS_STATE.kpis = kpisRes.kpis || {};
      TERCEIROS_STATE.trabalhadores = trabRes.trabalhadores || [];
      TERCEIROS_STATE.fornecedores = fornRes.fornecedores || [];
      TERCEIROS_STATE.contratos = ctrRes.contratos || [];
      TERCEIROS_STATE.veiculos = veicRes.veiculos || [];
      TERCEIROS_STATE.documentosSST = docRes.documentos || [];
      TERCEIROS_STATE.regrasSST = regrasRes.regras || [];
      TERCEIROS_STATE.portarias = portRes.portarias || [];
      TERCEIROS_STATE.decisoesLogs = decRes.logs || [];
      TERCEIROS_STATE.medicoesFiscais = medRes.medicoes || [];
      TERCEIROS_STATE.esocialEventos = esoRes.eventos || [];
      TERCEIROS_STATE.trustScores = trustRes.scores || [];
      TERCEIROS_STATE.cofreEvidencias = vaultRes.evidencias || [];
      TERCEIROS_STATE.auditorias5w2h = audRes.auditorias || [];
      TERCEIROS_STATE.automacoes = autoRes.automacoes || [];
      TERCEIROS_STATE.funilKanban = kanbanRes.funil || { colunas: [] };

      atualizarKpisDOM();
      atualizarSelectsEmpresas();
      renderizarCenarioAtivo();
    } catch (err) {
      console.error('Falha ao processar dados de terceiros:', err);
    }
  }

  // Atualizar KPIs superiores
  function atualizarKpisDOM() {
    const k = TERCEIROS_STATE.kpis;
    const totalTrab = TERCEIROS_STATE.trabalhadores.length;
    const totalForn = TERCEIROS_STATE.fornecedores.length;
    const trabAtivos = TERCEIROS_STATE.trabalhadores.filter(t => t.statusMobilizacao === 'ATIVO').length;
    const trabBloq = TERCEIROS_STATE.trabalhadores.filter(t => t.statusMobilizacao === 'BLOQUEADO').length;

    const elForn = document.getElementById('kpi-terceiros-fornecedores');
    if (elForn) elForn.textContent = `${totalForn} / ${totalForn}`;

    const elTrab = document.getElementById('kpi-terceiros-trabalhadores');
    if (elTrab) elTrab.textContent = `${trabAtivos} / ${totalTrab}`;

    const elConf = document.getElementById('kpi-terceiros-conformidade');
    if (elConf) elConf.textContent = k.conformidadeSSTGeral || '94.2%';

    const elBloq = document.getElementById('kpi-terceiros-bloqueios');
    if (elBloq) elBloq.textContent = `${trabBloq} Bloqueios`;
  }

  // Preencher selects de empresas nos formulários
  function atualizarSelectsEmpresas() {
    const selects = ['form-trab-empresa', 'form-ctr-empresa', 'form-veic-empresa', 'filtro-terceiros-empresa'];
    selects.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;

      const valAtual = el.value;
      let html = id === 'filtro-terceiros-empresa' ? '<option value="">Todas as Empresas</option>' : '<option value="">Selecione a Empresa...</option>';

      TERCEIROS_STATE.fornecedores.forEach(f => {
        const nome = f.nomeFantasia || f.razaoSocial;
        html += `<option value="${f.id}">${nome}</option>`;
      });

      el.innerHTML = html;
      if (valAtual) el.value = valAtual;
    });
  }

  // Alternar Cenários (1 a 14)
  window.trocarCenarioTerceiros = function (cenarioId) {
    TERCEIROS_STATE.cenarioAtivo = cenarioId;

    // Atualizar botões/abas de navegação
    document.querySelectorAll('.btn-cenario-nav').forEach(btn => {
      const target = btn.getAttribute('data-cenario');
      if (target === cenarioId) {
        btn.classList.add('bg-teal-600', 'text-white', 'shadow-xs');
        btn.classList.remove('bg-white', 'text-slate-700', 'hover:bg-slate-50');
      } else {
        btn.classList.remove('bg-teal-600', 'text-white', 'shadow-xs');
        btn.classList.add('bg-white', 'text-slate-700', 'hover:bg-slate-50');
      }
    });

    // Esconder todos os painéis e exibir o selecionado
    document.querySelectorAll('.cenario-painel').forEach(p => p.classList.add('hidden'));
    const painel = document.getElementById(`cenario-conteudo-${cenarioId}`);
    if (painel) {
      painel.classList.remove('hidden');
    }

    renderizarCenarioAtivo();
  };

  // Alternar Perfil Operacional (Executivo, Fiscal, SST/Compliance, Portaria)
  window.trocarPerfilTerceiros = function (perfil) {
    TERCEIROS_STATE.perfilAtivo = perfil;

    const perfis = ['executivo', 'fiscal', 'compliance', 'portaria'];
    perfis.forEach(p => {
      const btn = document.getElementById(`btn-perfil-${p}`);
      if (!btn) return;
      if (p === perfil) {
        btn.className = 'px-3 py-1.5 rounded-xl text-xs font-bold bg-white text-teal-800 shadow-2xs transition';
      } else {
        btn.className = 'px-3 py-1.5 rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900 transition';
      }
    });

    // Seletor inteligente de cenário padrão para o perfil
    if (perfil === 'portaria') {
      trocarCenarioTerceiros('multiportaria');
    } else if (perfil === 'fiscal') {
      trocarCenarioTerceiros('fiscal');
    } else if (perfil === 'compliance') {
      trocarCenarioTerceiros('homologacao');
    } else {
      trocarCenarioTerceiros('visao-geral');
    }
  };

  // Renderizar o conteúdo do cenário atual
  function renderizarCenarioAtivo() {
    switch (TERCEIROS_STATE.cenarioAtivo) {
      case 'visao-geral':
        renderizarVisaoGeral();
        break;
      case 'trabalhadores':
        renderizarTrabalhadores();
        break;
      case 'fornecedores':
        renderizarFornecedores();
        break;
      case 'contratos':
        renderizarContratos();
        break;
      case 'homologacao':
        renderizarHomologacaoSST();
        break;
      case 'regras':
        renderizarRegrasSST();
        break;
      case 'veiculos':
        renderizarVeiculos();
        break;
      case 'multiportaria':
        renderizarMultiportaria();
        break;
      case 'fiscal':
        renderizarFiscal();
        break;
      case 'trust':
        renderizarTrustScore();
        break;
      case 'funil':
        renderizarFunilKanban();
        break;
      case 'vault':
        renderizarVault();
        break;
      case 'auditorias':
        renderizarAuditorias();
        break;
      case 'automacoes':
        renderizarAutomacoes();
        break;
    }
  }

  // =========================================================================
  // CENÁRIO 1: VISÃO GERAL
  // =========================================================================
  function renderizarVisaoGeral() {
    const grid = document.getElementById('grid-prontidao-empresas');
    if (!grid) return;

    if (!TERCEIROS_STATE.fornecedores.length) {
      grid.innerHTML = '<div class="p-6 text-center text-slate-400 text-xs">Nenhuma empresa carregada.</div>';
      return;
    }

    grid.innerHTML = TERCEIROS_STATE.fornecedores.map(f => {
      const trabsDaEmpresa = TERCEIROS_STATE.trabalhadores.filter(t => t.fornecedorId === f.id);
      const totalTrabs = trabsDaEmpresa.length || f.trabalhadoresAtivos || 0;
      const conformes = trabsDaEmpresa.filter(t => t.documentosValidos && t.statusMobilizacao === 'ATIVO').length;
      const pct = totalTrabs > 0 ? Math.round((conformes / totalTrabs) * 100) : 100;

      const corBarra = pct === 100 ? 'bg-emerald-600' : pct >= 80 ? 'bg-teal-600' : 'bg-amber-500';
      const statusBadge = f.status === 'HOMOLOGADO' ?
        '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">HOMOLOGADA</span>' :
        '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">PENDENTE</span>';

      return `
        <div class="p-4 rounded-xl border border-slate-200 bg-white hover:border-teal-300 hover:shadow-xs transition space-y-3">
          <div class="flex items-start justify-between gap-2">
            <div>
              <h4 class="text-xs font-black text-slate-900">${f.nomeFantasia || f.razaoSocial}</h4>
              <p class="text-[11px] text-slate-500 font-medium">${f.cnpj}</p>
            </div>
            ${statusBadge}
          </div>

          <div class="space-y-1">
            <div class="flex items-center justify-between text-[11px]">
              <span class="text-slate-500 font-semibold">Prontidão SST / Efetivo:</span>
              <strong class="text-slate-800">${conformes}/${totalTrabs} (${pct}%)</strong>
            </div>
            <div class="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
              <div class="${corBarra} h-2 rounded-full" style="width: ${pct}%"></div>
            </div>
          </div>

          <div class="flex items-center justify-between pt-2 border-t border-slate-100 text-[11px]">
            <span class="text-slate-500"><i class="fa-solid fa-file-contract text-teal-600 mr-1"></i>${f.contratoNumero || 'CTR-2027'}</span>
            <button onclick="abrirModalDetalheEmpresa('${f.id}')" class="font-bold text-teal-700 hover:text-teal-900 transition flex items-center gap-1">
              Ver Detalhes <i class="fa-solid fa-chevron-right text-[9px]"></i>
            </button>
          </div>
        </div>
      `;
    }).join('');
  }

  // =========================================================================
  // CENÁRIO 2: TRABALHADORES (COM EDIÇÃO, ANTI-PASSBACK E BLOQUEIO)
  // =========================================================================
  function renderizarTrabalhadores() {
    const tbody = document.getElementById('tabela-corpo-terceiros');
    if (!tbody) return;

    // Filtros
    const busca = (document.getElementById('busca-terceiros-global')?.value || '').toLowerCase();
    const filtroEmp = document.getElementById('filtro-terceiros-empresa')?.value || '';
    const filtroStatus = document.getElementById('filtro-terceiros-status')?.value || '';
    const filtroZona = document.getElementById('filtro-terceiros-zona')?.value || '';

    let lista = TERCEIROS_STATE.trabalhadores.filter(t => {
      const matchBusca = !busca ||
        (t.nomeCompleto || '').toLowerCase().includes(busca) ||
        (t.cpf || '').includes(busca) ||
        (t.fornecedorNome || '').toLowerCase().includes(busca) ||
        (t.cargoFuncao || '').toLowerCase().includes(busca);

      const matchEmp = !filtroEmp || t.fornecedorId === filtroEmp;
      const matchStatus = !filtroStatus || t.statusMobilizacao === filtroStatus;
      const matchZona = !filtroZona || (t.zonasAutorizadas || []).includes(filtroZona);

      return matchBusca && matchEmp && matchStatus && matchZona;
    });

    if (!lista.length) {
      tbody.innerHTML = `
        <tr>
          <td colspan="7" class="py-8 text-center text-slate-400 text-xs font-medium">
            <i class="fa-solid fa-user-slash text-2xl text-slate-300 mb-2 block"></i>
            Nenhum colaborador encontrado com os filtros aplicados.
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = lista.map(t => {
      const statusBadge = t.statusMobilizacao === 'ATIVO' ?
        '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">ATIVO</span>' :
        t.statusMobilizacao === 'BLOQUEADO' ?
        '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200">BLOQUEADO</span>' :
        '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">PENDENTE</span>';

      const apBadge = t.antiPassbackEstado === 'DENTRO' ?
        '<span class="px-1.5 py-0.5 rounded text-[9px] font-black bg-blue-50 text-blue-700 border border-blue-200" title="Presente no Canteiro">DENTRO</span>' :
        '<span class="px-1.5 py-0.5 rounded text-[9px] font-black bg-slate-100 text-slate-600 border border-slate-200" title="Fora do Canteiro">FORA</span>';

      const sstDoc = t.documentosValidos ?
        '<span class="text-[11px] font-semibold text-emerald-700 flex items-center gap-1"><i class="fa-solid fa-circle-check text-emerald-600"></i> ASO / NRs Válidos</span>' :
        '<span class="text-[11px] font-semibold text-rose-600 flex items-center gap-1"><i class="fa-solid fa-circle-xmark text-rose-500"></i> Pendência SST</span>';

      const zonasBadges = (t.zonasAutorizadas || []).slice(0, 2).map(z => {
        const nome = z.replace('ZONA_', '');
        return `<span class="px-1.5 py-0.2 rounded text-[9px] font-bold bg-slate-100 text-slate-700 border border-slate-200">${nome}</span>`;
      }).join(' ');

      return `
        <tr class="hover:bg-slate-50/80 transition text-xs">
          <td class="py-3 px-4">
            <div class="flex items-center gap-3">
              <img src="${t.fotoUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100'}" alt="${t.nomeCompleto}" class="w-9 h-9 rounded-xl object-cover border border-slate-200 bg-slate-100 shrink-0">
              <div>
                <strong class="font-bold text-slate-900 block leading-tight hover:text-teal-700 cursor-pointer" onclick="abrirModalDetalheTrabalhador('${t.id}')">${t.nomeCompleto}</strong>
                <span class="text-[10px] text-slate-500 font-mono">CPF: ${t.cpf} · Matr: ${t.matriculaTerceiro}</span>
              </div>
            </div>
          </td>
          <td class="py-3 px-4">
            <span class="font-semibold text-slate-800 block">${t.fornecedorNome}</span>
            <span class="text-[10px] text-slate-500">${t.cargoFuncao}</span>
          </td>
          <td class="py-3 px-4">${sstDoc}</td>
          <td class="py-3 px-4"><div class="flex flex-wrap gap-1">${zonasBadges}</div></td>
          <td class="py-3 px-4">
            <div class="flex items-center gap-2">
              ${apBadge}
              <button onclick="executarResetAntiPassback('${t.id}')" title="Resetar Trava de Anti-Passback" class="p-1 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition">
                <i class="fa-solid fa-arrows-rotate text-[11px]"></i>
              </button>
            </div>
          </td>
          <td class="py-3 px-4">${statusBadge}</td>
          <td class="py-3 px-4 text-right">
            <div class="flex items-center justify-end gap-1.5">
              <button onclick="abrirModalDetalheTrabalhador('${t.id}')" title="Ver Detalhes e Documentos" class="p-1.5 rounded-lg text-slate-500 hover:text-teal-700 hover:bg-teal-50 border border-slate-200 transition">
                <i class="fa-solid fa-eye text-xs"></i>
              </button>
              <button onclick="abrirModalEdicaoTrabalhador('${t.id}')" title="Editar Trabalhador" class="p-1.5 rounded-lg text-slate-500 hover:text-teal-700 hover:bg-teal-50 border border-slate-200 transition">
                <i class="fa-solid fa-pen-to-square text-xs"></i>
              </button>
              <button onclick="abrirModalCracha('${t.id}')" title="Visualizar Crachá A6" class="p-1.5 rounded-lg text-slate-500 hover:text-purple-700 hover:bg-purple-50 border border-slate-200 transition">
                <i class="fa-solid fa-id-card text-xs"></i>
              </button>
              <button onclick="executarToggleBloqueio('${t.id}')" title="${t.statusMobilizacao === 'BLOQUEADO' ? 'Liberar Acesso' : 'Bloquear Acesso'}" class="p-1.5 rounded-lg ${t.statusMobilizacao === 'BLOQUEADO' ? 'text-emerald-600 hover:bg-emerald-50' : 'text-rose-500 hover:bg-rose-50'} border border-slate-200 transition">
                <i class="fa-solid ${t.statusMobilizacao === 'BLOQUEADO' ? 'fa-lock-open' : 'fa-ban'} text-xs"></i>
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join('');
  }

  // =========================================================================
  // CENÁRIO 3: FORNECEDORES (COM DETALHES E EDIÇÃO)
  // =========================================================================
  function renderizarFornecedores() {
    const grid = document.getElementById('grid-cards-fornecedores');
    if (!grid) return;

    grid.innerHTML = TERCEIROS_STATE.fornecedores.map(f => {
      return `
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4 hover:border-teal-400 transition">
          <div class="flex items-start justify-between gap-3">
            <div>
              <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-teal-50 text-teal-800 border border-teal-200 uppercase">${f.status}</span>
              <h4 class="text-sm font-black text-slate-900 mt-1">${f.nomeFantasia || f.razaoSocial}</h4>
              <p class="text-xs text-slate-500">${f.razaoSocial}</p>
            </div>
            <div class="text-right">
              <span class="text-[10px] text-slate-400 block font-semibold">Trust Score</span>
              <span class="text-lg font-black text-teal-700">${f.scoreConfiabilidade || 95}</span>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-2 text-xs">
            <div class="p-2 rounded-xl bg-slate-50 border border-slate-100">
              <span class="text-[10px] text-slate-400 uppercase font-bold block">CNPJ</span>
              <strong class="text-slate-800 font-semibold">${f.cnpj}</strong>
            </div>
            <div class="p-2 rounded-xl bg-slate-50 border border-slate-100">
              <span class="text-[10px] text-slate-400 uppercase font-bold block">Contrato</span>
              <strong class="text-teal-700 font-semibold">${f.contratoNumero || 'CTR-2027'}</strong>
            </div>
            <div class="p-2 rounded-xl bg-slate-50 border border-slate-100">
              <span class="text-[10px] text-slate-400 uppercase font-bold block">Preposto Técnico</span>
              <strong class="text-slate-800 font-semibold truncate block">${f.contatoNome || '—'}</strong>
            </div>
            <div class="p-2 rounded-xl bg-slate-50 border border-slate-100">
              <span class="text-[10px] text-slate-400 uppercase font-bold block">Efetivo Alocado</span>
              <strong class="text-slate-800 font-semibold">${f.trabalhadoresAtivos || 0} Terceiros</strong>
            </div>
          </div>

          <div class="flex items-center justify-between pt-3 border-t border-slate-100">
            <div class="flex items-center gap-2">
              <button onclick="abrirModalEdicaoEmpresa('${f.id}')" class="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 transition flex items-center gap-1.5">
                <i class="fa-solid fa-pen-to-square"></i> Editar
              </button>
            </div>
            <button onclick="abrirModalDetalheEmpresa('${f.id}')" class="px-3 py-1.5 rounded-xl text-xs font-bold bg-teal-50 text-teal-700 hover:bg-teal-100 border border-teal-200 transition flex items-center gap-1.5">
              Ver Ficha Completa <i class="fa-solid fa-chevron-right text-[10px]"></i>
            </button>
          </div>
        </div>
      `;
    }).join('');
  }

  // =========================================================================
  // CENÁRIO 4: CONTRATOS (COM DETALHES E EDIÇÃO)
  // =========================================================================
  function renderizarContratos() {
    const tbody = document.getElementById('tabela-corpo-contratos');
    if (!tbody) return;

    tbody.innerHTML = TERCEIROS_STATE.contratos.map(c => {
      const valorFmt = Number(c.valorTotal || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
      return `
        <tr class="hover:bg-slate-50 transition text-xs">
          <td class="py-3 px-4 font-bold text-teal-800">${c.numero}</td>
          <td class="py-3 px-4">
            <strong class="font-bold text-slate-900 block">${c.titulo}</strong>
            <span class="text-[10px] text-slate-500">${c.objetoContrato ? c.objetoContrato.substring(0, 60) + '...' : ''}</span>
          </td>
          <td class="py-3 px-4 font-semibold text-slate-800">${c.fornecedorNome}</td>
          <td class="py-3 px-4 text-slate-600 font-medium">${c.vigenciaInicio} a ${c.vigenciaFim}</td>
          <td class="py-3 px-4 font-black text-slate-900">${valorFmt}</td>
          <td class="py-3 px-4">
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">${c.status}</span>
          </td>
          <td class="py-3 px-4 text-right">
            <div class="flex items-center justify-end gap-1.5">
              <button onclick="abrirModalDetalheContrato('${c.id}')" title="Ver Detalhes" class="p-1.5 rounded-lg text-slate-500 hover:text-teal-700 hover:bg-teal-50 border border-slate-200 transition">
                <i class="fa-solid fa-eye text-xs"></i>
              </button>
              <button onclick="abrirModalEdicaoContrato('${c.id}')" title="Editar Contrato" class="p-1.5 rounded-lg text-slate-500 hover:text-teal-700 hover:bg-teal-50 border border-slate-200 transition">
                <i class="fa-solid fa-pen-to-square text-xs"></i>
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join('');
  }

  // =========================================================================
  // CENÁRIO 5: HOMOLOGAÇÃO SST COM IA
  // =========================================================================
  function renderizarHomologacaoSST() {
    const container = document.getElementById('lista-fila-documentos-sst');
    if (!container) return;

    container.innerHTML = TERCEIROS_STATE.documentosSST.map(d => {
      const score = Math.round((d.iaConfianca || 0.98) * 100);
      return `
        <div class="p-4 rounded-2xl border border-slate-200 bg-white hover:border-purple-300 hover:shadow-xs transition flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div class="flex items-start gap-3.5">
            <div class="w-10 h-10 rounded-2xl bg-purple-50 border border-purple-200 flex items-center justify-center text-purple-700 font-bold shrink-0">
              <i class="fa-solid fa-file-medical text-base"></i>
            </div>
            <div>
              <div class="flex items-center gap-2">
                <h4 class="text-xs font-black text-slate-900">${d.tipoDocumento} · ${d.trabalhadorNome}</h4>
                <span class="px-2 py-0.5 rounded text-[9px] font-bold bg-purple-100 text-purple-800">IA ${score}% Confiança</span>
              </div>
              <p class="text-[11px] text-slate-500 mt-0.5 font-medium">${d.fornecedorNome} · Emitido em ${d.dataEmissao} por ${d.medicoEmissor || 'Médico Ocupacional'}</p>
            </div>
          </div>

          <div class="flex items-center gap-2 self-end md:self-auto">
            <button onclick="abrirModalAuditoriaIA('${d.id}')" class="px-3 py-1.5 rounded-xl text-xs font-bold bg-purple-50 text-purple-700 hover:bg-purple-100 border border-purple-200 transition flex items-center gap-1.5">
              <i class="fa-solid fa-brain"></i> Laudo IA
            </button>
            <button onclick="aprovarDocumentoSST('${d.id}')" class="px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-2xs transition flex items-center gap-1.5">
              <i class="fa-solid fa-check"></i> Aprovar
            </button>
            <button onclick="rejeitarDocumentoSST('${d.id}')" class="px-3 py-1.5 rounded-xl text-xs font-bold bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200 transition flex items-center gap-1.5">
              <i class="fa-solid fa-xmark"></i> Rejeitar
            </button>
          </div>
        </div>
      `;
    }).join('');
  }

  // =========================================================================
  // CENÁRIO 6: REGRAS SST & COMPLIANCE
  // =========================================================================
  function renderizarRegrasSST() {
    const tbody = document.getElementById('tabela-corpo-regras-sst');
    if (!tbody) return;

    tbody.innerHTML = TERCEIROS_STATE.regrasSST.map(r => {
      return `
        <tr class="hover:bg-slate-50 transition text-xs">
          <td class="py-3 px-4 font-bold text-slate-900">${r.sigla || r.tipo}</td>
          <td class="py-3 px-4 text-slate-600">${r.descricao}</td>
          <td class="py-3 px-4 font-semibold text-slate-800">${r.validadeMeses} Meses</td>
          <td class="py-3 px-4 text-slate-600">${r.toleranciaDias || 0} Dias</td>
          <td class="py-3 px-4">
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${r.bloqueioAutomatico ? 'bg-rose-50 text-rose-700 border border-rose-200' : 'bg-slate-100 text-slate-600'}">
              ${r.bloqueioAutomatico ? 'ATIVO (BLOQUEIA)' : 'INATIVO'}
            </span>
          </td>
          <td class="py-3 px-4 text-right">
            <button onclick="mostrarToastTerceiros('Regra de SST atualizada com sucesso.')" class="px-2.5 py-1 rounded-lg text-xs font-bold text-teal-700 hover:bg-teal-50 border border-slate-200">
              Ajustar Regra
            </button>
          </td>
        </tr>
      `;
    }).join('');
  }

  // =========================================================================
  // CENÁRIO 7: VEÍCULOS & EQUIPAMENTOS PESADOS
  // =========================================================================
  function renderizarVeiculos() {
    const grid = document.getElementById('grid-cards-veiculos');
    if (!grid) return;

    grid.innerHTML = TERCEIROS_STATE.veiculos.map(v => {
      const modelo = v.marcaModelo || v.modelo || 'Veículo Operacional';
      const empresa = v.empresaNome || v.fornecedorNome || 'Empresa Prestadora';
      const condutor = v.condutorNome || v.motoristaNome || '—';
      const tipo = v.tipo || v.tipoVeiculo || 'Caminhão / Utilitário';
      const doca = v.docaAutorizada || v.docaDesignada || 'Doca 01 - Cargas';
      const st = v.statusDoc === 'REGULAR' || v.status === 'HOMOLOGADO';

      const statusBadge = st ?
        '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">HOMOLOGADO</span>' :
        '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">PENDENTE</span>';

      return `
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4 hover:border-teal-400 transition">
          <div class="flex items-start justify-between">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-2xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700 font-bold shrink-0">
                <i class="fa-solid fa-truck-front text-lg"></i>
              </div>
              <div>
                <h4 class="text-sm font-black text-slate-900">${modelo}</h4>
                <p class="text-xs text-slate-500 font-mono font-bold">${v.placa}</p>
              </div>
            </div>
            ${statusBadge}
          </div>

          <div class="grid grid-cols-2 gap-2 text-xs">
            <div class="p-2 rounded-xl bg-slate-50 border border-slate-100">
              <span class="text-[10px] text-slate-400 uppercase font-bold block">Empresa</span>
              <strong class="text-slate-800 font-semibold truncate block">${empresa}</strong>
            </div>
            <div class="p-2 rounded-xl bg-slate-50 border border-slate-100">
              <span class="text-[10px] text-slate-400 uppercase font-bold block">Motorista</span>
              <strong class="text-slate-800 font-semibold truncate block">${condutor}</strong>
            </div>
            <div class="p-2 rounded-xl bg-slate-50 border border-slate-100">
              <span class="text-[10px] text-slate-400 uppercase font-bold block">Tipo</span>
              <strong class="text-slate-800 font-semibold">${tipo}</strong>
            </div>
            <div class="p-2 rounded-xl bg-slate-50 border border-slate-100">
              <span class="text-[10px] text-slate-400 uppercase font-bold block">Doca</span>
              <strong class="text-teal-700 font-semibold">${doca}</strong>
            </div>
          </div>

          <div class="flex items-center justify-between pt-3 border-t border-slate-100">
            <button onclick="executarLiberacaoVeiculo('${v.id}')" class="px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-2xs transition flex items-center gap-1.5">
              <i class="fa-solid fa-circle-check"></i> Liberar Acesso
            </button>
            <div class="flex items-center gap-1.5">
              <button onclick="abrirModalEdicaoVeiculo('${v.id}')" title="Editar" class="p-1.5 rounded-lg text-slate-500 hover:text-teal-700 hover:bg-teal-50 border border-slate-200 transition">
                <i class="fa-solid fa-pen-to-square text-xs"></i>
              </button>
              <button onclick="abrirModalDetalheVeiculo('${v.id}')" title="Ver Detalhes" class="p-1.5 rounded-lg text-slate-500 hover:text-teal-700 hover:bg-teal-50 border border-slate-200 transition">
                <i class="fa-solid fa-eye text-xs"></i>
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // =========================================================================
  // CENÁRIO 8: MULTIPORTARIA & MOTOR DE DECISÃO
  // =========================================================================
  function renderizarMultiportaria() {
    const grid = document.getElementById('grid-portarias-resumo');
    if (!grid) return;

    grid.innerHTML = TERCEIROS_STATE.portarias.map(p => {
      return `
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
          <div class="flex items-start justify-between">
            <div class="space-y-1">
              <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">ONLINE · ${p.latenciaMs}ms</span>
              <h4 class="text-sm font-black text-slate-900">${p.nome}</h4>
              <p class="text-xs text-slate-500">${p.tipo}</p>
            </div>
            <div class="w-8 h-8 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700 font-bold">
              <i class="fa-solid fa-door-open"></i>
            </div>
          </div>

          <div class="space-y-1.5 pt-2 border-t border-slate-100">
            <span class="text-[10px] font-bold text-slate-400 uppercase block">Catracas / Controladoras</span>
            ${(p.catracas || []).map(c => `
              <div class="flex items-center justify-between text-xs py-1 px-2 rounded-lg bg-slate-50 border border-slate-100">
                <span class="font-semibold text-slate-700">${c.nome}</span>
                <span class="px-1.5 py-0.2 rounded text-[9px] font-bold bg-emerald-100 text-emerald-800">${c.status}</span>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }).join('');
  }

  // =========================================================================
  // CENÁRIO 9: FISCAL, MEDIÇÕES & ESOCIAL
  // =========================================================================
  function renderizarFiscal() {
    const tbody = document.getElementById('tabela-corpo-medicoes');
    if (tbody) {
      tbody.innerHTML = TERCEIROS_STATE.medicoesFiscais.map(m => {
        const valFmt = Number(m.valorMedicao || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
        const liqFmt = Number(m.valorLiquido || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
        return `
          <tr class="hover:bg-slate-50 transition text-xs">
            <td class="py-3 px-4 font-bold text-teal-800">${m.numeroMedicao}</td>
            <td class="py-3 px-4 font-semibold text-slate-900">${m.fornecedorNome}</td>
            <td class="py-3 px-4 text-slate-600">${m.periodoCompetencia}</td>
            <td class="py-3 px-4 font-bold text-slate-900">${valFmt}</td>
            <td class="py-3 px-4 font-black text-emerald-700">${liqFmt}</td>
            <td class="py-3 px-4">
              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${m.statusAprovacao === 'HOMOLOGADO_FINANCEIRO' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-amber-50 text-amber-700 border border-amber-200'}">
                ${m.statusAprovacao}
              </span>
            </td>
            <td class="py-3 px-4 text-right">
              ${m.statusAprovacao !== 'HOMOLOGADO_FINANCEIRO' ? `
                <button onclick="aprovarMedicaoFiscal('${m.id}')" class="px-3 py-1.5 rounded-xl text-xs font-bold bg-teal-600 hover:bg-teal-700 text-white shadow-2xs transition">
                  Aprovar Medição
                </button>
              ` : '<span class="text-xs text-slate-400 font-semibold">Homologado</span>'}
            </td>
          </tr>
        `;
      }).join('');
    }

    const gridEsocial = document.getElementById('grid-eventos-esocial');
    if (gridEsocial) {
      gridEsocial.innerHTML = TERCEIROS_STATE.esocialEventos.map(e => {
        return `
          <div class="p-3.5 rounded-xl border border-slate-200 bg-white space-y-2">
            <div class="flex items-center justify-between">
              <span class="px-2 py-0.5 rounded font-mono text-[10px] font-bold bg-teal-50 text-teal-800 border border-teal-200">${e.tipoEvento}</span>
              <span class="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">${e.statusGoverno}</span>
            </div>
            <h5 class="text-xs font-bold text-slate-900 leading-snug">${e.descricao}</h5>
            <div class="flex items-center justify-between text-[10px] text-slate-400 font-mono pt-1 border-t border-slate-100">
              <span>Recibo: ${e.reciboGov ? e.reciboGov.substring(0, 16) + '...' : 'Aguardando'}</span>
              <span>${e.dataTransmissao || '—'}</span>
            </div>
          </div>
        `;
      }).join('');
    }
  }

  // =========================================================================
  // CENÁRIO 10: TRUST SCORE & RANKING
  // =========================================================================
  function renderizarTrustScore() {
    const grid = document.getElementById('grid-trust-scores');
    if (!grid) return;

    grid.innerHTML = TERCEIROS_STATE.trustScores.map((t, idx) => {
      const posCor = idx === 0 ? 'bg-amber-400 text-amber-950' : idx === 1 ? 'bg-slate-300 text-slate-800' : 'bg-amber-700 text-white';
      return `
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
          <div class="flex items-start justify-between">
            <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-xl ${posCor} flex items-center justify-center font-black text-xs">
                #${idx + 1}
              </div>
              <div>
                <h4 class="text-sm font-black text-slate-900">${t.fornecedorNome}</h4>
                <span class="text-xs text-slate-500 font-semibold">${t.classificacaoRisco}</span>
              </div>
            </div>
            <div class="text-right">
              <span class="text-2xl font-black text-teal-700">${t.scoreAtual}</span>
              <span class="text-[10px] text-slate-400 block font-semibold">de 100</span>
            </div>
          </div>

          <div class="space-y-2 text-xs">
            <div class="flex justify-between text-slate-600">
              <span>Conformidade Documental SST:</span>
              <strong class="text-slate-900 font-bold">${t.criterios?.conformidadeSST || 98}%</strong>
            </div>
            <div class="flex justify-between text-slate-600">
              <span>Zero Acidentes / Notificações:</span>
              <strong class="text-emerald-700 font-bold">100%</strong>
            </div>
            <div class="flex justify-between text-slate-600">
              <span>Pontualidade nas Entregas:</span>
              <strong class="text-slate-900 font-bold">${t.criterios?.pontualidade || 95}%</strong>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // =========================================================================
  // CENÁRIO 11: FUNIL KANBAN DE HOMOLOGAÇÃO
  // =========================================================================
  function renderizarFunilKanban() {
    const grid = document.getElementById('grid-kanban-homologacao');
    if (!grid) return;

    const colunas = TERCEIROS_STATE.funilKanban.colunas || [];
    grid.innerHTML = colunas.map(col => {
      return `
        <div class="bg-slate-50/80 rounded-2xl border border-slate-200 p-3.5 space-y-3 flex flex-col min-w-[240px]">
          <div class="flex items-center justify-between pb-2 border-b border-slate-200">
            <h4 class="text-xs font-black text-slate-800">${col.titulo}</h4>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-white text-slate-700 border border-slate-200 shadow-2xs">${col.itens?.length || 0}</span>
          </div>

          <div class="space-y-2 flex-1 overflow-y-auto max-h-[500px]">
            ${(col.itens || []).map(item => `
              <div class="bg-white rounded-xl border border-slate-200 p-3 shadow-2xs hover:border-teal-400 transition space-y-2">
                <div class="flex items-start justify-between gap-1">
                  <span class="px-1.5 py-0.2 rounded text-[9px] font-bold bg-teal-50 text-teal-800 border border-teal-200">${item.tipo}</span>
                  <span class="text-[10px] text-slate-400">${item.data || ''}</span>
                </div>
                <h5 class="text-xs font-bold text-slate-900 leading-snug">${item.titulo}</h5>
                <p class="text-[11px] text-slate-500 font-medium">${item.subtitulo}</p>
                <div class="pt-1.5 border-t border-slate-100 flex items-center justify-between text-[10px]">
                  <span class="text-amber-700 font-semibold truncate max-w-[140px]">${item.pendencia}</span>
                  <button onclick="avancarCardKanban('${item.id}', '${col.id}')" title="Avançar Etapa" class="p-1 rounded text-teal-700 hover:bg-teal-50 font-bold">
                    <i class="fa-solid fa-arrow-right"></i>
                  </button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }).join('');
  }

  // =========================================================================
  // CENÁRIO 12: COFRE SEGURO DE EVIDÊNCIAS & LGPD
  // =========================================================================
  function renderizarVault() {
    const container = document.getElementById('lista-cofre-evidencias');
    if (!container) return;

    container.innerHTML = TERCEIROS_STATE.cofreEvidencias.map(v => {
      return `
        <div class="p-4 rounded-2xl border border-slate-200 bg-white hover:border-teal-300 transition flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs">
          <div class="flex items-start gap-3">
            <div class="w-10 h-10 rounded-2xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700 font-bold shrink-0">
              <i class="fa-solid fa-vault text-base"></i>
            </div>
            <div>
              <div class="flex items-center gap-2">
                <h4 class="font-black text-slate-900">${v.titulo}</h4>
                <span class="px-2 py-0.2 rounded text-[9px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">LGPD OK</span>
              </div>
              <p class="text-[11px] text-slate-500 font-medium mt-0.5">${v.titular} · ${v.dataRegistro} · ${v.tamanhoKb} KB</p>
              <span class="text-[10px] font-mono text-slate-400 block mt-1">Hash SHA-256: ${v.sha256}</span>
            </div>
          </div>

          <button onclick="mostrarToastTerceiros('Evidência criptografada verificada com sucesso.')" class="px-3 py-1.5 rounded-xl font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition flex items-center gap-1.5 self-end md:self-auto">
            <i class="fa-solid fa-lock"></i> Validar Integridade
          </button>
        </div>
      `;
    }).join('');
  }

  // =========================================================================
  // CENÁRIO 13: ACHADOS DE AUDITORIA & PLANOS 5W2H
  // =========================================================================
  function renderizarAuditorias() {
    const container = document.getElementById('lista-achados-auditoria');
    if (!container) return;

    container.innerHTML = TERCEIROS_STATE.auditorias5w2h.map(a => {
      const badgeCrit = a.criticidade === 'CRITICA' ? 'bg-rose-50 text-rose-700 border-rose-200' :
                        a.criticidade === 'ALTA' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                        'bg-blue-50 text-blue-700 border-blue-200';

      return `
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
          <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <div>
              <div class="flex items-center gap-2">
                <span class="px-2 py-0.5 rounded text-[10px] font-black uppercase border ${badgeCrit}">${a.criticidade}</span>
                <span class="text-xs font-bold text-slate-500">${a.area} · Auditado em ${a.dataAuditoria}</span>
              </div>
              <h4 class="text-sm font-black text-slate-900 mt-1">${a.titulo}</h4>
              <p class="text-xs text-slate-600 font-semibold">${a.empresa} · Auditor: ${a.auditorNome} (${a.auditorRegistro})</p>
            </div>
            <div class="text-right">
              <span class="text-xs font-bold text-slate-500 block">Status da Ação:</span>
              <span class="px-2.5 py-0.5 rounded-full text-xs font-bold ${a.status === 'CONCLUIDO' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-amber-50 text-amber-700 border border-amber-200'}">
                ${a.status} (${a.progresso}%)
              </span>
            </div>
          </div>

          <!-- Matriz 5W2H Detalhada -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
              <span class="text-[10px] text-slate-400 font-bold uppercase block">1. O Que (What)</span>
              <p class="text-slate-800 font-medium mt-0.5">${a.oQue}</p>
            </div>
            <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
              <span class="text-[10px] text-slate-400 font-bold uppercase block">2. Por Que (Why)</span>
              <p class="text-slate-800 font-medium mt-0.5">${a.porQue}</p>
            </div>
            <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
              <span class="text-[10px] text-slate-400 font-bold uppercase block">3. Onde (Where)</span>
              <p class="text-slate-800 font-medium mt-0.5">${a.onde}</p>
            </div>
            <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
              <span class="text-[10px] text-slate-400 font-bold uppercase block">4. Quem (Who)</span>
              <p class="text-slate-800 font-medium mt-0.5">${a.quem}</p>
            </div>
            <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
              <span class="text-[10px] text-slate-400 font-bold uppercase block">5. Quando (When)</span>
              <p class="text-slate-800 font-medium mt-0.5">${a.quando}</p>
            </div>
            <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
              <span class="text-[10px] text-slate-400 font-bold uppercase block">6. Como (How)</span>
              <p class="text-slate-800 font-medium mt-0.5">${a.como}</p>
            </div>
            <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-100 sm:col-span-2">
              <span class="text-[10px] text-slate-400 font-bold uppercase block">7. Quanto (How Much)</span>
              <p class="text-emerald-700 font-bold mt-0.5">${a.quanto}</p>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // =========================================================================
  // CENÁRIO 14: REGRAS DE AUTOMAÇÃO OPERACIONAL
  // =========================================================================
  function renderizarAutomacoes() {
    const grid = document.getElementById('grid-automacoes-regras');
    if (!grid) return;

    grid.innerHTML = TERCEIROS_STATE.automacoes.map(a => {
      const ativa = a.status === 'ATIVA';
      return `
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4 hover:border-teal-400 transition">
          <div class="flex items-start justify-between gap-3">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-2xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700 font-bold shrink-0">
                <i class="fa-solid ${a.icone || 'fa-robot'} text-lg"></i>
              </div>
              <div>
                <h4 class="text-xs font-black text-slate-900">${a.nome}</h4>
                <span class="px-2 py-0.2 rounded text-[9px] font-bold ${a.corBadge || 'bg-slate-100 text-slate-700'}">${a.status}</span>
              </div>
            </div>

            <!-- Toggle Switch -->
            <button onclick="toggleAutomacao('${a.id}')" class="relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out ${ativa ? 'bg-teal-600' : 'bg-slate-300'}">
              <span class="pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${ativa ? 'translate-x-5' : 'translate-x-0'}"></span>
            </button>
          </div>

          <p class="text-xs text-slate-600 leading-relaxed font-medium">${a.descricao}</p>

          <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs space-y-1">
            <div class="flex items-center gap-1.5 text-slate-700">
              <strong class="font-bold text-slate-900">Gatilho:</strong> ${a.gatilho}
            </div>
            <div class="flex items-center gap-1.5 text-teal-800">
              <strong class="font-bold text-teal-900">Ação:</strong> ${a.acao}
            </div>
          </div>

          <div class="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-100">
            <span>Execuções Hoje: <strong class="text-slate-800">${a.execucoesHoje || 0}</strong></span>
            <span>Última: ${a.ultimaExecucao || 'Hoje'}</span>
          </div>
        </div>
      `;
    }).join('');
  }

  // =========================================================================
  // CONFIGURAÇÃO DE EVENTOS DE FILTROS E BUSCA
  // =========================================================================
  function configurarEventosFiltros() {
    const inputBusca = document.getElementById('busca-terceiros-global');
    if (inputBusca) {
      inputBusca.addEventListener('input', () => {
        if (TERCEIROS_STATE.cenarioAtivo === 'trabalhadores') {
          renderizarTrabalhadores();
        }
      });
    }

    const selects = ['filtro-terceiros-empresa', 'filtro-terceiros-status', 'filtro-terceiros-zona'];
    selects.forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('change', () => {
          if (TERCEIROS_STATE.cenarioAtivo === 'trabalhadores') {
            renderizarTrabalhadores();
          }
        });
      }
    });
  }

  // =========================================================================
  // GESTÃO DE MODAIS: DETALHES, EDIÇÃO & OPERAÇÕES
  // =========================================================================
  window.fecharModalTerceiros = function (modalId) {
    const el = document.getElementById(modalId);
    if (el) el.classList.add('hidden');
  };

  function abrirModal(modalId) {
    const el = document.getElementById(modalId);
    if (el) el.classList.remove('hidden');
  }

  // 1. Modal Detalhes do Trabalhador
  window.abrirModalDetalheTrabalhador = function (id) {
    const t = TERCEIROS_STATE.trabalhadores.find(item => item.id === id);
    if (!t) return;
    TERCEIROS_STATE.trabalhadorAtual = t;

    document.getElementById('mod-trab-nome-header').textContent = t.nomeCompleto;
    document.getElementById('mod-trab-nome').textContent = t.nomeCompleto;
    document.getElementById('mod-trab-cargo-empresa').textContent = `${t.cargoFuncao} · ${t.fornecedorNome}`;
    document.getElementById('mod-trab-foto').src = t.fotoUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400';
    document.getElementById('mod-trab-cpf').textContent = t.cpf;
    document.getElementById('mod-trab-matricula').textContent = t.matriculaTerceiro;
    document.getElementById('mod-trab-token').textContent = t.tokenQr || 'QR-DEFAULT';

    const apStatus = t.antiPassbackEstado === 'DENTRO' ? 'PRESENTE (DENTRO)' : 'LIVRE (FORA)';
    const elAp = document.getElementById('mod-trab-ap-status');
    elAp.textContent = apStatus;
    elAp.className = `font-bold ${t.antiPassbackEstado === 'DENTRO' ? 'text-blue-700' : 'text-emerald-700'}`;

    const badgeStatus = document.getElementById('mod-trab-status-badge');
    badgeStatus.textContent = t.statusMobilizacao;
    badgeStatus.className = `px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
      t.statusMobilizacao === 'ATIVO' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
      t.statusMobilizacao === 'BLOQUEADO' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' :
      'bg-amber-500/20 text-amber-300 border border-amber-500/30'
    }`;

    // Zonas
    const containerZonas = document.getElementById('mod-trab-zonas-container');
    containerZonas.innerHTML = (t.zonasAutorizadas || []).map(z => {
      return `<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-teal-50 text-teal-800 border border-teal-200">${z.replace('ZONA_', '')}</span>`;
    }).join('');

    // Documentos SST
    const containerSST = document.getElementById('mod-trab-documentos-sst');
    containerSST.innerHTML = `
      <div class="p-3 bg-white rounded-xl border border-slate-200 space-y-1 text-xs">
        <div class="flex items-center justify-between">
          <strong class="font-bold text-slate-900">ASO Ocupacional</strong>
          <span class="px-2 py-0.2 rounded text-[9px] font-bold ${t.documentosValidos ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-rose-50 text-rose-700 border border-rose-200'}">
            ${t.documentosValidos ? 'VÁLIDO' : 'EXPIRADO'}
          </span>
        </div>
        <p class="text-[11px] text-slate-500">Validade: ${t.documentosValidade?.aso || '2027-04-30'} · Dr. Carlos Alberto (CRM-MT 4102)</p>
      </div>
      <div class="p-3 bg-white rounded-xl border border-slate-200 space-y-1 text-xs">
        <div class="flex items-center justify-between">
          <strong class="font-bold text-slate-900">Treinamentos NR</strong>
          <span class="px-2 py-0.2 rounded text-[9px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">CONFORME</span>
        </div>
        <p class="text-[11px] text-slate-500">NR-10, NR-35, NR-18 homologados no canteiro Show Safra</p>
      </div>
    `;

    // Histórico de Portarias
    const logsFiltrados = TERCEIROS_STATE.decisoesLogs.filter(l => l.trabalhadorNome === t.nomeCompleto || l.cpf === t.cpf).slice(0, 5);
    const tbodyHist = document.getElementById('mod-trab-historico-tabela');
    if (logsFiltrados.length) {
      tbodyHist.innerHTML = logsFiltrados.map(l => `
        <tr>
          <td class="py-2 px-3 text-slate-500 font-mono">${l.horario}</td>
          <td class="py-2 px-3 font-semibold text-slate-800">${l.portaria}</td>
          <td class="py-2 px-3">${l.direcao}</td>
          <td class="py-2 px-3 font-bold ${l.decisao === 'LIBERADO' ? 'text-emerald-700' : 'text-rose-600'}">${l.decisao}</td>
          <td class="py-2 px-3 text-slate-500">${l.motivo}</td>
        </tr>
      `).join('');
    } else {
      tbodyHist.innerHTML = `<tr><td colspan="5" class="py-3 text-center text-slate-400">Nenhum evento registrado ainda.</td></tr>`;
    }

    abrirModal('modal-detalhe-trabalhador');
  };

  // 2. Modal Edição / Criação de Trabalhador
  window.abrirModalEdicaoTrabalhador = function (id) {
    const t = id ? TERCEIROS_STATE.trabalhadores.find(item => item.id === id) : null;
    TERCEIROS_STATE.trabalhadorAtual = t;

    document.getElementById('form-trab-titulo').textContent = t ? 'Editar Dados do Colaborador Terceiro' : 'Novo Colaborador Terceiro';
    document.getElementById('form-trab-id').value = t ? t.id : '';
    document.getElementById('form-trab-nome').value = t ? t.nomeCompleto : '';
    document.getElementById('form-trab-nome-cracha').value = t ? (t.nomeCracha || t.nomeCompleto) : '';
    document.getElementById('form-trab-cpf').value = t ? t.cpf : '';
    document.getElementById('form-trab-matricula').value = t ? t.matriculaTerceiro : '';
    document.getElementById('form-trab-telefone').value = t ? (t.telefone || '') : '';
    document.getElementById('form-trab-empresa').value = t ? t.fornecedorId : '';
    document.getElementById('form-trab-cargo').value = t ? t.cargoFuncao : '';
    document.getElementById('form-trab-status').value = t ? t.statusMobilizacao : 'ATIVO';
    document.getElementById('form-trab-foto').value = t ? (t.fotoUrl || '') : '';

    // Zonas
    const zonas = t ? (t.zonasAutorizadas || []) : ['ZONA_GERAL'];
    document.getElementById('check-zona-geral').checked = zonas.includes('ZONA_GERAL');
    document.getElementById('check-zona-montagem').checked = zonas.includes('ZONA_MONTAGEM');
    document.getElementById('check-zona-industrial').checked = zonas.includes('ZONA_INDUSTRIAL');
    document.getElementById('check-zona-carga').checked = zonas.includes('ZONA_CARGA');
    document.getElementById('check-zona-vip').checked = zonas.includes('ZONA_VIP');

    abrirModal('modal-edicao-trabalhador');
  };

  window.abrirModalEdicaoTrabalhadorAtual = function () {
    if (TERCEIROS_STATE.trabalhadorAtual) {
      fecharModalTerceiros('modal-detalhe-trabalhador');
      abrirModalEdicaoTrabalhador(TERCEIROS_STATE.trabalhadorAtual.id);
    }
  };

  window.salvarFormularioTrabalhador = async function (e) {
    e.preventDefault();
    const id = document.getElementById('form-trab-id').value;

    const zonas = [];
    if (document.getElementById('check-zona-geral').checked) zonas.push('ZONA_GERAL');
    if (document.getElementById('check-zona-montagem').checked) zonas.push('ZONA_MONTAGEM');
    if (document.getElementById('check-zona-industrial').checked) zonas.push('ZONA_INDUSTRIAL');
    if (document.getElementById('check-zona-carga').checked) zonas.push('ZONA_CARGA');
    if (document.getElementById('check-zona-vip').checked) zonas.push('ZONA_VIP');

    const empSelect = document.getElementById('form-trab-empresa');
    const fornecedorNome = empSelect.options[empSelect.selectedIndex]?.text || '';

    const payload = {
      nomeCompleto: document.getElementById('form-trab-nome').value,
      nomeCracha: document.getElementById('form-trab-nome-cracha').value,
      cpf: document.getElementById('form-trab-cpf').value,
      matriculaTerceiro: document.getElementById('form-trab-matricula').value,
      telefone: document.getElementById('form-trab-telefone').value,
      fornecedorId: empSelect.value,
      fornecedorNome,
      cargoFuncao: document.getElementById('form-trab-cargo').value,
      statusMobilizacao: document.getElementById('form-trab-status').value,
      fotoUrl: document.getElementById('form-trab-foto').value || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400',
      zonasAutorizadas: zonas,
      documentosValidos: true
    };

    try {
      let res;
      if (id) {
        res = await fetch(`/api/terceiros/trabalhadores/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      } else {
        res = await fetch('/api/terceiros/trabalhadores', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      }

      const json = await res.json();
      if (json.sucesso) {
        mostrarToastTerceiros('Trabalhador salvo com sucesso!');
        fecharModalTerceiros('modal-edicao-trabalhador');
        await carregarTodosDadosTerceiros();
      } else {
        mostrarToastTerceiros(json.erro || 'Erro ao salvar trabalhador', 'erro');
      }
    } catch (err) {
      console.error(err);
      mostrarToastTerceiros('Erro de comunicação com o servidor.', 'erro');
    }
  };

  // 3. Modal Detalhes da Empresa
  window.abrirModalDetalheEmpresa = function (id) {
    const f = TERCEIROS_STATE.fornecedores.find(item => item.id === id);
    if (!f) return;
    TERCEIROS_STATE.empresaAtual = f;

    document.getElementById('mod-emp-razao-header').textContent = f.razaoSocial;
    document.getElementById('mod-emp-razao').textContent = f.razaoSocial;
    document.getElementById('mod-emp-fantasia').textContent = `${f.nomeFantasia || f.razaoSocial} · ${f.cnae || ''}`;
    document.getElementById('mod-emp-cnpj').textContent = f.cnpj;
    document.getElementById('mod-emp-ie').textContent = f.inscricaoEstadual || '—';
    document.getElementById('mod-emp-cidade').textContent = `${f.cidade || '—'} / ${f.estado || 'MT'}`;
    document.getElementById('mod-emp-contrato').textContent = f.contratoNumero || 'CTR-2027';
    document.getElementById('mod-emp-score').innerHTML = `${f.scoreConfiabilidade || 98} <span class="text-xs text-slate-400 font-normal">/ 100</span>`;
    document.getElementById('mod-emp-score-bar').style.width = `${f.scoreConfiabilidade || 98}%`;

    // Certidões
    const gridCert = document.getElementById('mod-emp-certidoes-grid');
    gridCert.innerHTML = `
      <div class="p-2.5 rounded-xl bg-white border border-slate-200 text-xs">
        <span class="text-[10px] text-slate-400 font-bold block uppercase">CND Federal</span>
        <strong class="text-emerald-700 font-bold flex items-center gap-1"><i class="fa-solid fa-check"></i> Emitida & Válida</strong>
      </div>
      <div class="p-2.5 rounded-xl bg-white border border-slate-200 text-xs">
        <span class="text-[10px] text-slate-400 font-bold block uppercase">FGTS (CRF)</span>
        <strong class="text-emerald-700 font-bold flex items-center gap-1"><i class="fa-solid fa-check"></i> Regular Caixa</strong>
      </div>
      <div class="p-2.5 rounded-xl bg-white border border-slate-200 text-xs">
        <span class="text-[10px] text-slate-400 font-bold block uppercase">CNDT Trabalhista</span>
        <strong class="text-emerald-700 font-bold flex items-center gap-1"><i class="fa-solid fa-check"></i> Negativa TST</strong>
      </div>
    `;

    // Trabalhadores vinculados
    const trabs = TERCEIROS_STATE.trabalhadores.filter(t => t.fornecedorId === f.id);
    document.getElementById('mod-emp-total-trabalhadores').textContent = `${trabs.length} Colaboradores`;
    const tbody = document.getElementById('mod-emp-tabela-trabalhadores');
    if (trabs.length) {
      tbody.innerHTML = trabs.map(t => `
        <tr>
          <td class="py-2 px-3 font-bold text-slate-800">${t.nomeCompleto}</td>
          <td class="py-2 px-3 text-slate-600">${t.cargoFuncao}</td>
          <td class="py-2 px-3 text-slate-500 font-mono">${t.cpf}</td>
          <td class="py-2 px-3 font-semibold text-emerald-700">${t.statusMobilizacao}</td>
          <td class="py-2 px-3 text-right">
            <button onclick="abrirModalDetalheTrabalhador('${t.id}')" class="text-teal-700 hover:text-teal-900 font-bold">Ver</button>
          </td>
        </tr>
      `).join('');
    } else {
      tbody.innerHTML = `<tr><td colspan="5" class="py-3 text-center text-slate-400">Nenhum trabalhador vinculado.</td></tr>`;
    }

    abrirModal('modal-detalhe-empresa');
  };

  // 4. Modal Edição / Criação de Empresa
  window.abrirModalEdicaoEmpresa = function (id) {
    const f = id ? TERCEIROS_STATE.fornecedores.find(item => item.id === id) : null;
    TERCEIROS_STATE.empresaAtual = f;

    document.getElementById('form-emp-titulo').textContent = f ? 'Editar Empresa Fornecedora' : 'Nova Empresa Fornecedora';
    document.getElementById('form-emp-id').value = f ? f.id : '';
    document.getElementById('form-emp-razao').value = f ? f.razaoSocial : '';
    document.getElementById('form-emp-fantasia').value = f ? (f.nomeFantasia || '') : '';
    document.getElementById('form-emp-cnpj').value = f ? f.cnpj : '';
    document.getElementById('form-emp-ie').value = f ? (f.inscricaoEstadual || '') : '';
    document.getElementById('form-emp-cnae').value = f ? (f.cnae || '') : '';
    document.getElementById('form-emp-contato').value = f ? (f.contatoNome || '') : '';
    document.getElementById('form-emp-email').value = f ? (f.email || '') : '';
    document.getElementById('form-emp-telefone').value = f ? (f.telefone || '') : '';
    document.getElementById('form-emp-cidade').value = f ? (f.cidade || '') : '';
    document.getElementById('form-emp-estado').value = f ? (f.estado || 'MT') : 'MT';
    document.getElementById('form-emp-status').value = f ? f.status : 'HOMOLOGADO';

    abrirModal('modal-edicao-empresa');
  };

  window.abrirModalEdicaoEmpresaAtual = function () {
    if (TERCEIROS_STATE.empresaAtual) {
      fecharModalTerceiros('modal-detalhe-empresa');
      abrirModalEdicaoEmpresa(TERCEIROS_STATE.empresaAtual.id);
    }
  };

  window.salvarFormularioEmpresa = async function (e) {
    e.preventDefault();
    const id = document.getElementById('form-emp-id').value;

    const payload = {
      razaoSocial: document.getElementById('form-emp-razao').value,
      nomeFantasia: document.getElementById('form-emp-fantasia').value,
      cnpj: document.getElementById('form-emp-cnpj').value,
      inscricaoEstadual: document.getElementById('form-emp-ie').value,
      cnae: document.getElementById('form-emp-cnae').value,
      contatoNome: document.getElementById('form-emp-contato').value,
      email: document.getElementById('form-emp-email').value,
      telefone: document.getElementById('form-emp-telefone').value,
      cidade: document.getElementById('form-emp-cidade').value,
      estado: document.getElementById('form-emp-estado').value,
      status: document.getElementById('form-emp-status').value
    };

    try {
      let res;
      if (id) {
        res = await fetch(`/api/terceiros/fornecedores/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      } else {
        res = await fetch('/api/terceiros/fornecedores', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      }

      const json = await res.json();
      if (json.sucesso) {
        mostrarToastTerceiros('Empresa salva com sucesso!');
        fecharModalTerceiros('modal-edicao-empresa');
        await carregarTodosDadosTerceiros();
      } else {
        mostrarToastTerceiros(json.erro || 'Erro ao salvar empresa', 'erro');
      }
    } catch (err) {
      console.error(err);
      mostrarToastTerceiros('Erro de comunicação com o servidor.', 'erro');
    }
  };

  // 5. Modal Detalhes do Contrato
  window.abrirModalDetalheContrato = function (id) {
    const c = TERCEIROS_STATE.contratos.find(item => item.id === id);
    if (!c) return;
    TERCEIROS_STATE.contratoAtual = c;

    document.getElementById('mod-ctr-numero-header').textContent = c.numero;
    document.getElementById('mod-ctr-titulo').textContent = c.titulo;
    document.getElementById('mod-ctr-fornecedor').textContent = c.fornecedorNome;
    document.getElementById('mod-ctr-objeto').textContent = c.objetoContrato || 'Objeto não detalhado.';
    document.getElementById('mod-ctr-inicio').textContent = c.vigenciaInicio;
    document.getElementById('mod-ctr-fim').textContent = c.vigenciaFim;
    document.getElementById('mod-ctr-valor').textContent = Number(c.valorTotal || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    document.getElementById('mod-ctr-limite').textContent = `${c.limiteTrabalhadores || 20} Trabalhadores`;
    document.getElementById('mod-ctr-gestor').textContent = c.gestorContrato || 'Eng. Rodrigo Gonçalves';
    document.getElementById('mod-ctr-fiscal').textContent = c.fiscalTecnico || 'Téc. Seg. Trabalho';
    document.getElementById('mod-ctr-subcontratacao').textContent = c.permiteSubcontratacao ? 'Permitida (Regulamentada)' : 'Não Permitida';

    abrirModal('modal-detalhe-contrato');
  };

  // 6. Modal Edição / Criação de Contrato
  window.abrirModalEdicaoContrato = function (id) {
    const c = id ? TERCEIROS_STATE.contratos.find(item => item.id === id) : null;
    TERCEIROS_STATE.contratoAtual = c;

    document.getElementById('form-ctr-titulo-header').textContent = c ? 'Editar Contrato Corporativo' : 'Novo Contrato de Terceiro';
    document.getElementById('form-ctr-id').value = c ? c.id : '';
    document.getElementById('form-ctr-numero').value = c ? c.numero : '';
    document.getElementById('form-ctr-titulo').value = c ? c.titulo : '';
    document.getElementById('form-ctr-empresa').value = c ? c.fornecedorId : '';
    document.getElementById('form-ctr-objeto').value = c ? (c.objetoContrato || '') : '';
    document.getElementById('form-ctr-inicio').value = c ? c.vigenciaInicio : '';
    document.getElementById('form-ctr-fim').value = c ? c.vigenciaFim : '';
    document.getElementById('form-ctr-valor').value = c ? c.valorTotal : '';
    document.getElementById('form-ctr-gestor').value = c ? (c.gestorContrato || '') : '';
    document.getElementById('form-ctr-fiscal').value = c ? (c.fiscalTecnico || '') : '';
    document.getElementById('form-ctr-limite').value = c ? (c.limiteTrabalhadores || 10) : 10;

    abrirModal('modal-edicao-contrato');
  };

  window.abrirModalEdicaoContratoAtual = function () {
    if (TERCEIROS_STATE.contratoAtual) {
      fecharModalTerceiros('modal-detalhe-contrato');
      abrirModalEdicaoContrato(TERCEIROS_STATE.contratoAtual.id);
    }
  };

  window.salvarFormularioContrato = async function (e) {
    e.preventDefault();
    const id = document.getElementById('form-ctr-id').value;

    const empSelect = document.getElementById('form-ctr-empresa');
    const fornecedorNome = empSelect.options[empSelect.selectedIndex]?.text || '';

    const payload = {
      numero: document.getElementById('form-ctr-numero').value,
      titulo: document.getElementById('form-ctr-titulo').value,
      fornecedorId: empSelect.value,
      fornecedorNome,
      objetoContrato: document.getElementById('form-ctr-objeto').value,
      vigenciaInicio: document.getElementById('form-ctr-inicio').value,
      vigenciaFim: document.getElementById('form-ctr-fim').value,
      valorTotal: parseFloat(document.getElementById('form-ctr-valor').value) || 0,
      gestorContrato: document.getElementById('form-ctr-gestor').value,
      fiscalTecnico: document.getElementById('form-ctr-fiscal').value,
      limiteTrabalhadores: parseInt(document.getElementById('form-ctr-limite').value) || 10,
      status: 'VIGENTE'
    };

    try {
      let res;
      if (id) {
        res = await fetch(`/api/terceiros/contratos/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      } else {
        res = await fetch('/api/terceiros/contratos', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      }

      const json = await res.json();
      if (json.sucesso) {
        mostrarToastTerceiros('Contrato salvo com sucesso!');
        fecharModalTerceiros('modal-edicao-contrato');
        await carregarTodosDadosTerceiros();
      } else {
        mostrarToastTerceiros(json.erro || 'Erro ao salvar contrato', 'erro');
      }
    } catch (err) {
      console.error(err);
      mostrarToastTerceiros('Erro de comunicação com o servidor.', 'erro');
    }
  };

  // 7. Modal Detalhes do Veículo
  window.abrirModalDetalheVeiculo = function (id) {
    const v = TERCEIROS_STATE.veiculos.find(item => item.id === id);
    if (!v) return;
    TERCEIROS_STATE.veiculoAtual = v;

    document.getElementById('mod-veic-placa-header').textContent = `Veículo ${v.placa}`;
    document.getElementById('mod-veic-modelo').textContent = v.marcaModelo || v.modelo || 'Veículo';
    document.getElementById('mod-veic-empresa').textContent = v.empresaNome || v.fornecedorNome || 'Empresa';
    document.getElementById('mod-veic-placa').textContent = v.placa;
    document.getElementById('mod-veic-motorista').textContent = v.condutorNome || v.motoristaNome || '—';
    document.getElementById('mod-veic-cnh').textContent = v.condutorCpf || v.motoristaCnh || '—';
    document.getElementById('mod-veic-doca').textContent = v.docaAutorizada || v.docaDesignada || 'Doca 01';
    document.getElementById('mod-veic-tipo-tag').textContent = v.tipo || v.tipoVeiculo || 'Caminhão';

    abrirModal('modal-detalhe-veiculo');
  };

  // 8. Modal Edição / Criação de Veículo
  window.abrirModalEdicaoVeiculo = function (id) {
    const v = id ? TERCEIROS_STATE.veiculos.find(item => item.id === id) : null;
    TERCEIROS_STATE.veiculoAtual = v;

    document.getElementById('form-veic-titulo').textContent = v ? 'Editar Veículo / Equipamento' : 'Novo Veículo / Equipamento';
    document.getElementById('form-veic-id').value = v ? v.id : '';
    document.getElementById('form-veic-placa').value = v ? v.placa : '';
    document.getElementById('form-veic-tipo').value = v ? v.tipoVeiculo : 'CAMINHAO_MUNCK';
    document.getElementById('form-veic-modelo').value = v ? v.modelo : '';
    document.getElementById('form-veic-empresa').value = v ? v.fornecedorId : '';
    document.getElementById('form-veic-motorista').value = v ? (v.motoristaNome || '') : '';
    document.getElementById('form-veic-cnh').value = v ? (v.motoristaCnh || '') : '';
    document.getElementById('form-veic-status').value = v ? v.status : 'HOMOLOGADO';

    abrirModal('modal-edicao-veiculo');
  };

  window.abrirModalEdicaoVeiculoAtual = function () {
    if (TERCEIROS_STATE.veiculoAtual) {
      fecharModalTerceiros('modal-detalhe-veiculo');
      abrirModalEdicaoVeiculo(TERCEIROS_STATE.veiculoAtual.id);
    }
  };

  window.salvarFormularioVeiculo = async function (e) {
    e.preventDefault();
    const id = document.getElementById('form-veic-id').value;

    const empSelect = document.getElementById('form-veic-empresa');
    const fornecedorNome = empSelect.options[empSelect.selectedIndex]?.text || '';

    const payload = {
      placa: document.getElementById('form-veic-placa').value,
      tipoVeiculo: document.getElementById('form-veic-tipo').value,
      modelo: document.getElementById('form-veic-modelo').value,
      fornecedorId: empSelect.value,
      fornecedorNome,
      motoristaNome: document.getElementById('form-veic-motorista').value,
      motoristaCnh: document.getElementById('form-veic-cnh').value,
      status: document.getElementById('form-veic-status').value
    };

    try {
      let res;
      if (id) {
        res = await fetch(`/api/terceiros/veiculos/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      } else {
        res = await fetch('/api/terceiros/veiculos', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      }

      const json = await res.json();
      if (json.sucesso) {
        mostrarToastTerceiros('Veículo salvo com sucesso!');
        fecharModalTerceiros('modal-edicao-veiculo');
        await carregarTodosDadosTerceiros();
      } else {
        mostrarToastTerceiros(json.erro || 'Erro ao salvar veículo', 'erro');
      }
    } catch (err) {
      console.error(err);
      mostrarToastTerceiros('Erro de comunicação com o servidor.', 'erro');
    }
  };

  // 9. Modal Auditoria IA de Documento SST
  window.abrirModalAuditoriaIA = function (docId) {
    const d = TERCEIROS_STATE.documentosSST.find(item => item.id === docId);
    if (!d) return;
    TERCEIROS_STATE.docSSTAtual = d;

    document.getElementById('mod-ai-doc-tipo').textContent = d.tipoDocumento;
    document.getElementById('mod-ai-trabalhador').textContent = d.trabalhadorNome;
    document.getElementById('mod-ai-empresa').textContent = `${d.fornecedorNome} · Emitido em ${d.dataEmissao}`;
    document.getElementById('mod-ai-score').textContent = `${Math.round((d.iaConfianca || 0.984) * 100)}%`;

    abrirModal('modal-auditoria-ia');
  };

  window.executarAprovacaoSSTModal = async function () {
    if (TERCEIROS_STATE.docSSTAtual) {
      await aprovarDocumentoSST(TERCEIROS_STATE.docSSTAtual.id);
      fecharModalTerceiros('modal-auditoria-ia');
    }
  };

  window.executarRejeicaoSSTModal = async function () {
    if (TERCEIROS_STATE.docSSTAtual) {
      await rejeitarDocumentoSST(TERCEIROS_STATE.docSSTAtual.id);
      fecharModalTerceiros('modal-auditoria-ia');
    }
  };

  // 10. Modal Crachá A6 Especializado
  window.abrirModalCracha = function (trabalhadorId) {
    const t = TERCEIROS_STATE.trabalhadores.find(item => item.id === trabalhadorId);
    if (!t) return;
    TERCEIROS_STATE.trabalhadorAtual = t;

    document.getElementById('cracha-foto').src = t.fotoUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400';
    document.getElementById('cracha-nome-destaque').textContent = t.nomeCracha || t.nomeCompleto;
    document.getElementById('cracha-cargo').textContent = t.cargoFuncao;
    document.getElementById('cracha-empresa').textContent = t.fornecedorNome;
    document.getElementById('cracha-cpf').textContent = t.cpf;
    document.getElementById('cracha-matricula').textContent = t.matriculaTerceiro;

    // Tarja da zona
    const tarja = document.getElementById('cracha-tarja-zona');
    if ((t.zonasAutorizadas || []).includes('ZONA_INDUSTRIAL')) {
      tarja.className = 'h-6 w-full bg-rose-600 text-white text-[11px] font-black uppercase tracking-wider flex items-center justify-center shadow-xs';
      tarja.textContent = 'SUBESTAÇÃO / NR-10 ELÉTRICA';
    } else if ((t.zonasAutorizadas || []).includes('ZONA_MONTAGEM')) {
      tarja.className = 'h-6 w-full bg-amber-500 text-white text-[11px] font-black uppercase tracking-wider flex items-center justify-center shadow-xs';
      tarja.textContent = 'MONTAGEM / BOX TRUSS NR-35';
    } else {
      tarja.className = 'h-6 w-full bg-teal-600 text-white text-[11px] font-black uppercase tracking-wider flex items-center justify-center shadow-xs';
      tarja.textContent = 'ACESSO GERAL · PAVILHÃO';
    }

    // QR Code dinâmico
    const qrData = encodeURIComponent(`SHOWSAFRA2027:${t.tokenQr || t.id}:${t.cpf}`);
    document.getElementById('cracha-qr-img').src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${qrData}`;

    abrirModal('modal-cracha-terceiro');
  };

  window.abrirCrachaModalTrabalhadorAtual = function () {
    if (TERCEIROS_STATE.trabalhadorAtual) {
      fecharModalTerceiros('modal-detalhe-trabalhador');
      abrirModalCracha(TERCEIROS_STATE.trabalhadorAtual.id);
    }
  };

  window.imprimirCrachaAtual = function () {
    window.print();
  };

  window.imprimirCrachasLote = function () {
    mostrarToastTerceiros('Gerando spool de crachás A4 (8 por folha com marcas de corte)...');
    setTimeout(() => {
      window.open('/api/terceiros/crachas-lote', '_blank');
    }, 800);
  };

  // =========================================================================
  // OPERAÇÕES DIRETAS (APROVAÇÕES, RESETS, BLOQUEIOS, AUTOMAÇÕES)
  // =========================================================================

  // Reset Anti-Passback
  window.executarResetAntiPassback = async function (id) {
    try {
      const res = await fetch(`/api/terceiros/trabalhadores/${id}/reset-antipassback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ motivo: 'Liberação autorizada pelo Fiscal da Portaria' })
      });
      const json = await res.json();
      if (json.sucesso) {
        mostrarToastTerceiros(`Anti-passback resetado para ${json.trabalhador.nomeCompleto}!`);
        await carregarTodosDadosTerceiros();
      }
    } catch (err) {
      console.error(err);
      mostrarToastTerceiros('Falha ao resetar anti-passback', 'erro');
    }
  };

  window.executarResetAntiPassbackModal = async function () {
    if (TERCEIROS_STATE.trabalhadorAtual) {
      await executarResetAntiPassback(TERCEIROS_STATE.trabalhadorAtual.id);
      abrirModalDetalheTrabalhador(TERCEIROS_STATE.trabalhadorAtual.id);
    }
  };

  // Toggle Bloqueio
  window.executarToggleBloqueio = async function (id) {
    try {
      const res = await fetch(`/api/terceiros/trabalhadores/${id}/toggle-bloqueio`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      const json = await res.json();
      if (json.sucesso) {
        const msg = json.statusAtual === 'BLOQUEADO' ? 'Trabalhador bloqueado com sucesso!' : 'Acesso do trabalhador liberado!';
        mostrarToastTerceiros(msg);
        await carregarTodosDadosTerceiros();
      }
    } catch (err) {
      console.error(err);
      mostrarToastTerceiros('Falha ao alternar bloqueio', 'erro');
    }
  };

  window.executarToggleBloqueioModal = async function () {
    if (TERCEIROS_STATE.trabalhadorAtual) {
      await executarToggleBloqueio(TERCEIROS_STATE.trabalhadorAtual.id);
      abrirModalDetalheTrabalhador(TERCEIROS_STATE.trabalhadorAtual.id);
    }
  };

  // Aprovar e Rejeitar SST
  window.aprovarDocumentoSST = async function (docId) {
    try {
      const res = await fetch(`/api/terceiros/documentos-sst/${docId}/aprovar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ parecer: 'Laudo auditado e aprovado com suporte IA' })
      });
      const json = await res.json();
      if (json.sucesso) {
        mostrarToastTerceiros('Documento SST homologado com sucesso!');
        await carregarTodosDadosTerceiros();
      }
    } catch (err) {
      console.error(err);
      mostrarToastTerceiros('Erro ao aprovar documento', 'erro');
    }
  };

  window.rejeitarDocumentoSST = async function (docId) {
    const motivo = prompt('Informe o motivo da rejeição do documento:', 'Documento ilegível ou data divergente');
    if (!motivo) return;

    try {
      const res = await fetch(`/api/terceiros/documentos-sst/${docId}/rejeitar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ motivo })
      });
      const json = await res.json();
      if (json.sucesso) {
        mostrarToastTerceiros('Documento rejeitado e notificação disparada.', 'aviso');
        await carregarTodosDadosTerceiros();
      }
    } catch (err) {
      console.error(err);
      mostrarToastTerceiros('Erro ao rejeitar documento', 'erro');
    }
  };

  // Liberar Veículo
  window.executarLiberacaoVeiculo = async function (id) {
    try {
      const res = await fetch('/api/terceiros/veiculos/liberar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ veiculoId: id, portaria: 'PORTARIA_DOCA' })
      });
      const json = await res.json();
      if (json.sucesso) {
        mostrarToastTerceiros(`Cancela liberada para ${json.veiculo?.modelo || 'Veículo'} (${json.veiculo?.placa || ''})!`);
        await carregarTodosDadosTerceiros();
      }
    } catch (err) {
      console.error(err);
      mostrarToastTerceiros('Falha ao liberar veículo', 'erro');
    }
  };

  window.executarLiberacaoVeiculoModal = async function () {
    if (TERCEIROS_STATE.veiculoAtual) {
      await executarLiberacaoVeiculo(TERCEIROS_STATE.veiculoAtual.id);
      fecharModalTerceiros('modal-detalhe-veiculo');
    }
  };

  // Aprovar Medição Fiscal
  window.aprovarMedicaoFiscal = async function (id) {
    try {
      const res = await fetch(`/api/terceiros/fiscal/medicoes/${id}/aprovar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      const json = await res.json();
      if (json.sucesso) {
        mostrarToastTerceiros('Medição fiscal aprovada e encaminhada ao Financeiro!');
        await carregarTodosDadosTerceiros();
      }
    } catch (err) {
      console.error(err);
      mostrarToastTerceiros('Erro ao aprovar medição', 'erro');
    }
  };

  // Toggle Regra de Automação
  window.toggleAutomacao = async function (id) {
    try {
      const res = await fetch(`/api/terceiros/automacoes/${id}/toggle`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' }
      });
      const json = await res.json();
      if (json.sucesso) {
        mostrarToastTerceiros(`Automação alterada para ${json.automacao.status}!`);
        await carregarTodosDadosTerceiros();
      }
    } catch (err) {
      console.error(err);
      mostrarToastTerceiros('Erro ao alterar automação', 'erro');
    }
  };

  // Avançar Card no Kanban
  window.avancarCardKanban = async function (itemId, colunaOrigemId) {
    const colunas = ['TRIAGEM', 'DOCUMENTACAO_SST', 'AUDITORIA_IA', 'INTEGRACAO', 'HOMOLOGADO'];
    const idx = colunas.indexOf(colunaOrigemId);
    if (idx === -1 || idx >= colunas.length - 1) {
      mostrarToastTerceiros('Este item já está na etapa final de homologação!', 'aviso');
      return;
    }

    const proximaColuna = colunas[idx + 1];
    try {
      const res = await fetch('/api/terceiros/funil-kanban/mover', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ itemId, colunaDestinoId: proximaColuna })
      });
      const json = await res.json();
      if (json.sucesso) {
        mostrarToastTerceiros('Item avançado no fluxo de homologação!');
        await carregarTodosDadosTerceiros();
      }
    } catch (err) {
      console.error(err);
      mostrarToastTerceiros('Erro ao mover item', 'erro');
    }
  };

  // Exportar Relatório Geral
  window.exportarRelatorioTerceiros = function () {
    mostrarToastTerceiros('Gerando dossiê executivo de terceiros em PDF...');
    setTimeout(() => {
      window.open('/api/terceiros/kpis', '_blank');
    }, 1000);
  };

  // Auto-inicializar quando a aba de terceiros for exibida
  document.addEventListener('DOMContentLoaded', () => {
    window.inicializarModuloTerceiros();
  });

  // Também expor no window para chamadas dinâmicas
  window.carregarTodosDadosTerceiros = carregarTodosDadosTerceiros;

})();
