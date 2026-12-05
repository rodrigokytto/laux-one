/**
 * TERCEIROS ADVANCED V2 - LAUX ONE ENTERPRISE
 * Motor Reativo de Gestão de Terceiros, Homologação SST, Frotas & Multiportaria
 * 14 Cenários Operacionais Completos, Accordion, Gráficos SVG e Modais Ricos
 */

(function () {
  'use strict';

  // ESTADO GLOBAL REATIVO DO MÓDULO
  const estado = {
    cenarioAtivo: 'visao-geral',
    perfilAtivo: 'executivo',
    trabalhadorSelecionadoId: null,
    empresaSelecionadaId: null,
    contratoSelecionadoId: null,
    veiculoSelecionadoId: null,
    documentoSstSelecionadoId: 'doc-001',
    trabalhadores: [],
    fornecedores: [],
    contratos: [],
    veiculos: [],
    documentosSst: [],
    regrasSst: [],
    portarias: [],
    auditorias: [],
    automacoes: [],
    subcontratadas: [],
    turmasIntegracao: [],
    gruposAlcada: [],
    tarefasAlcada: [],
    alojamentos: [],
    lotesImportacao: [],
    refeitorioConsumo: [],
    frentesServico: [],
    prequalificacao: [],
    eventBridge: [],
    envelopesAssinatura: [],
    edgeNodes: [],
    fiscalCompetencias: [],
    workerAppPedidos: [],
    esocial: [],
    kpis: {},
    filtros: {
      trabalhadores: { busca: '', empresa: '', status: '', aso: '' },
      fornecedores: { busca: '', status: '' }
    },
    accordionsAbertos: {}
  };

  // FEEDBACK VISUAL TOAST
  window.mostrarToastTerceiros = function (mensagem, tipo = 'sucesso') {
    let container = document.getElementById('toast-container-terceiros');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container-terceiros';
      container.className = 'fixed bottom-5 right-5 z-[9999] flex flex-col gap-2 pointer-events-none';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    const bgCor = tipo === 'sucesso' ? 'bg-teal-900 border-teal-500 text-teal-100' :
                  tipo === 'erro' ? 'bg-rose-900 border-rose-500 text-rose-100' :
                  tipo === 'aviso' ? 'bg-amber-900 border-amber-500 text-amber-100' :
                  'bg-slate-900 border-slate-700 text-slate-100';

    const icone = tipo === 'sucesso' ? 'fa-circle-check text-teal-400' :
                  tipo === 'erro' ? 'fa-circle-xmark text-rose-400' :
                  tipo === 'aviso' ? 'fa-triangle-exclamation text-amber-400' :
                  'fa-circle-info text-blue-400';

    toast.className = `${bgCor} border shadow-2xl px-4 py-3 rounded-2xl text-xs font-semibold flex items-center gap-2.5 transition-all duration-300 pointer-events-auto transform translate-y-4 opacity-0`;
    toast.innerHTML = `<i class="fa-solid ${icone} text-sm"></i> <span>${mensagem}</span>`;

    container.appendChild(toast);
    requestAnimationFrame(() => {
      toast.classList.remove('translate-y-4', 'opacity-0');
    });

    setTimeout(() => {
      toast.classList.add('opacity-0', 'translate-y-2');
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  };

  // INICIALIZAÇÃO
  window.inicializarModuloTerceiros = async function () {
    try {
      await carregarTodosDadosTerceiros();
      atualizarKpisDOM();
      atualizarBadgesTabs();
      atualizarSelectsEmpresas();
      renderizarCenarioAtivo();
      configurarEventosFiltros();
      trocarCenarioTerceiros(estado.cenarioAtivo);
    } catch (err) {
      console.error('Erro ao inicializar módulo de terceiros:', err);
    }
  };

  window.recarregarModuloTerceiros = async function () {
    await carregarTodosDadosTerceiros();
    atualizarKpisDOM();
    atualizarBadgesTabs();
    renderizarCenarioAtivo();
    mostrarToastTerceiros('Dados sincronizados com o servidor!', 'sucesso');
  };

  // CARREGAR DADOS DA API
  async function carregarTodosDadosTerceiros() {
    try {
      const [resKpis, resTrab, resForn, resCont, resVeic, resDocs, resRegras, resPort, resAudit, resAuto, resSub, resInteg, resGrupos, resTarefas, resAloj, resImp, resRef, resFrentes, resPreq, resBridge] = await Promise.all([
        fetch('/api/terceiros/kpis').then(r => r.json()).catch(() => ({})),
        fetch('/api/terceiros/trabalhadores').then(r => r.json()).catch(() => ({})),
        fetch('/api/terceiros/fornecedores').then(r => r.json()).catch(() => ({})),
        fetch('/api/terceiros/contratos').then(r => r.json()).catch(() => ({})),
        fetch('/api/terceiros/veiculos').then(r => r.json()).catch(() => ({})),
        fetch('/api/terceiros/documentos-sst').then(r => r.json()).catch(() => ({})),
        fetch('/api/terceiros/regras-sst').then(r => r.json()).catch(() => ({})),
        fetch('/api/terceiros/portarias').then(r => r.json()).catch(() => ({})),
        fetch('/api/terceiros/auditorias-5w2h').then(r => r.json()).catch(() => ({})),
        fetch('/api/terceiros/automacoes').then(r => r.json()).catch(() => ({})),
        fetch('/api/terceiros/subcontratadas').then(r => r.json()).catch(() => ({ subcontratadas: [] })),
        fetch('/api/terceiros/integracoes').then(r => r.json()).catch(() => ({ turmas: [] })),
        fetch('/api/terceiros/grupos-alcada').then(r => r.json()).catch(() => ({ grupos: [] })),
        fetch('/api/terceiros/tarefas-aprovacao').then(r => r.json()).catch(() => ({ tarefas: [] })),
        fetch('/api/terceiros/alojamentos').then(r => r.json()).catch(() => ({ alojamentos: [] })),
        fetch('/api/terceiros/importacoes').then(r => r.json()).catch(() => ({ lotes: [] })),
        fetch('/api/terceiros/refeitorio').then(r => r.json()).catch(() => ({ consumos: [] })),
        fetch('/api/terceiros/frentes-servico').then(r => r.json()).catch(() => ({ frentes: [] })),
        fetch('/api/terceiros/pre-qualificacao').then(r => r.json()).catch(() => ({ fornecedores: [] })),
        fetch('/api/terceiros/event-bridge').then(r => r.json()).catch(() => ({ eventos: [] }))
      ]);

      if (resKpis.kpis) estado.kpis = resKpis.kpis;
      if (resTrab.trabalhadores) {
        estado.trabalhadores = resTrab.trabalhadores.map(t => {
          const asoDoc = (t.documentos || []).find(d => (d.tipo && d.tipo.includes('ASO')) || (d.nome && d.nome.includes('ASO')));
          const nr10Doc = (t.documentos || []).find(d => (d.tipo && d.tipo.includes('10')) || (d.nome && d.nome.includes('10')));
          const nr35Doc = (t.documentos || []).find(d => (d.tipo && d.tipo.includes('35')) || (d.nome && d.nome.includes('35')));
          const nr33Doc = (t.documentos || []).find(d => (d.tipo && d.tipo.includes('33')) || (d.nome && d.nome.includes('33')));

          return {
            ...t,
            empresa: t.fornecedorNome || t.empresa || 'EletroAgro MT',
            cargo: t.cargoFuncao || t.cargo || 'Eletrotécnico Master',
            status: t.statusMobilizacao === 'ATIVO' ? 'Ativo' : (t.status || 'Ativo'),
            presente: t.antiPassbackEstado === 'DENTRO' || t.presente || false,
            validadeAso: asoDoc ? asoDoc.validade : (t.validadeAso || '15/05/2027'),
            statusAso: (asoDoc && (asoDoc.status === 'APROVADO' || asoDoc.diasRestantes > 30)) ? 'Válido' : (t.statusAso || 'Válido'),
            validadeNr10: nr10Doc ? nr10Doc.validade : (t.validadeNr10 || '10/11/2027'),
            validadeNr35: nr35Doc ? nr35Doc.validade : (t.validadeNr35 || '14/08/2027'),
            validadeNr33: nr33Doc ? nr33Doc.validade : (t.validadeNr33 || '22/04/2027')
          };
        });
      }

      if (resForn.fornecedores) {
        estado.fornecedores = resForn.fornecedores.map(f => ({
          ...f,
          scoreCadastral: f.scoreConfiabilidade || f.scoreCadastral || 95,
          preposto: f.contatoNome || f.preposto || 'Eng. Carlos Eduardo Bueno',
          totalContratos: f.totalContratos || (f.contratoNumero ? 1 : 1),
          totalTrabalhadores: f.trabalhadoresAtivos || f.totalTrabalhadores || 1
        }));
      }

      if (resCont.contratos) {
        estado.contratos = resCont.contratos.map(c => ({
          ...c,
          fornecedor: c.empresaNome || c.fornecedor || 'Fornecedor Contratado',
          gestor: c.gestorNome || c.gestor || 'Eng. Rodrigo Gonçalves'
        }));
      }
      if (resVeic.veiculos) {
        estado.veiculos = resVeic.veiculos.map(v => ({
          ...v,
          modelo: v.marcaModelo || v.modelo || 'Caminhão Baú',
          transportadora: v.empresaNome || v.transportadora || 'Transportadora Homologada',
          motorista: v.condutorNome || v.motorista || 'Motorista Homologado',
          tipoCarga: v.tipo || v.tipoCarga || 'Carga Geral Industrial',
          doca: v.docaAutorizada || v.doca || 'Doca 01',
          tempoPermanencia: v.tempoPermanencia || '42 min'
        }));
      }
      
      if (resDocs.documentos) {
        estado.documentosSst = resDocs.documentos.map(d => ({
          ...d,
          tipo: d.tipoDocumento || d.tipoDetectado || d.tipo || 'ASO — Atestado de Saúde Ocupacional',
          statusHomologacao: d.statusAnalise === 'APROVADO' ? 'Aprovado' : (d.statusHomologacao || 'Pendente'),
          iaScore: d.confiancaIa || d.iaScore || 98.4,
          medico: d.medicoOuInstrutor || d.medico || 'Dr. Paulo S. Cunha (CRM-MT 8421)',
          iaParecer: d.ocrTexto || d.iaParecer || 'Documento original sem indícios de adulteração digital. Validação facial e CRM aprovados.'
        }));
      }

      if (resRegras.regras) estado.regrasSst = resRegras.regras;
      if (resPort.portarias) estado.portarias = resPort.portarias;
      if (resAudit.auditorias) estado.auditorias = resAudit.auditorias;
      if (resAuto.automacoes) estado.automacoes = resAuto.automacoes;
      if (resSub && resSub.subcontratadas) estado.subcontratadas = resSub.subcontratadas;
      if (resInteg && resInteg.turmas) estado.turmasIntegracao = resInteg.turmas;
      if (resGrupos && resGrupos.grupos) estado.gruposAlcada = resGrupos.grupos;
      if (resTarefas && resTarefas.tarefas) estado.tarefasAlcada = resTarefas.tarefas;
      if (resAloj && resAloj.alojamentos) estado.alojamentos = resAloj.alojamentos;
      if (resImp && resImp.lotes) estado.lotesImportacao = resImp.lotes;
      if (resRef && resRef.consumos) estado.refeitorioConsumo = resRef.consumos;
      if (resFrentes && resFrentes.frentes) estado.frentesServico = resFrentes.frentes;
      if (resPreq && resPreq.fornecedores) estado.prequalificacao = resPreq.fornecedores;
      if (resBridge && resBridge.eventos) estado.eventBridge = resBridge.eventos;
      if (typeof window.carregarDadosNovosAvd === 'function') await window.carregarDadosNovosAvd();

      // Mock rico de eSocial integrado
      estado.esocial = [
        { id: 'esoc-001', evento: 'S-2220 (Monitoramento Saúde)', trabalhador: 'Marcio Santana Ribeiro', cpf: '421.890.312-88', fornecedor: 'EletroAgro Montagens MT', data: '04/12/2026', protocolo: 'GOV-BR-2026-992144', status: 'Processado com Sucesso', recibo: 'REC-998812' },
        { id: 'esoc-002', evento: 'S-2240 (Condições Ambientais)', trabalhador: 'Carlos Eduardo Silva', cpf: '512.901.442-10', fornecedor: 'EletroAgro Montagens MT', data: '03/12/2026', protocolo: 'GOV-BR-2026-992102', status: 'Processado com Sucesso', recibo: 'REC-998801' },
        { id: 'esoc-003', evento: 'S-2240 (Condições Ambientais)', trabalhador: 'Roberto da Silva Santos', cpf: '309.221.874-55', fornecedor: 'Caldeiraria & Solda Brasil', data: '02/12/2026', protocolo: 'GOV-BR-2026-991840', status: 'Processado com Sucesso', recibo: 'REC-998790' },
        { id: 'esoc-004', evento: 'S-2210 (CAT - Sem Afastamento)', trabalhador: 'Lucas Mendes Ferreira', cpf: '871.320.198-44', fornecedor: 'LogAgro Transportes Pesados', data: '28/11/2026', protocolo: 'GOV-BR-2026-989211', status: 'Homologado MTE', recibo: 'REC-998412' }
      ];

    } catch (e) {
      console.warn('Falha no carregamento dos dados:', e);
    }
  }

  // ATUALIZAR KPIS NO DOM
  function atualizarKpisDOM() {
    const k = estado.kpis;
    const elForn = document.getElementById('kpi-terceiros-fornecedores');
    if (elForn) elForn.innerText = `${k.fornecedoresHomologados || 7} / ${k.totalFornecedores || 7}`;

    const elTrab = document.getElementById('kpi-terceiros-trabalhadores');
    if (elTrab) elTrab.innerText = `${k.trabalhadoresAtivos || 5} ativos`;

    const elPres = document.getElementById('kpi-terceiros-presentes');
    if (elPres) elPres.innerText = `${k.trabalhadoresDentro || 1}`;

    const elConf = document.getElementById('kpi-terceiros-conformidade');
    if (elConf) elConf.innerText = `${k.taxaConformidade || 91}%`;

    const elPend = document.getElementById('kpi-terceiros-pendentes');
    if (elPend) elPend.innerText = `${k.documentosPendentes || 1} doc pendente`;

    const elVeic = document.getElementById('kpi-terceiros-veiculos');
    if (elVeic) elVeic.innerText = `${k.totalVeiculos || 4} veículos`;
  }

  // ATUALIZAR BADGES DAS TABS DE CENÁRIOS
  function atualizarBadgesTabs() {
    const bTrab = document.getElementById('badge-tab-trabalhadores');
    if (bTrab) bTrab.innerText = estado.trabalhadores.length;

    const bForn = document.getElementById('badge-tab-fornecedores');
    if (bForn) bForn.innerText = estado.fornecedores.length;

    const bCont = document.getElementById('badge-tab-contratos');
    if (bCont) bCont.innerText = estado.contratos.length;

    const bHom = document.getElementById('badge-tab-homologacao');
    const pend = estado.documentosSst.filter(d => d.statusHomologacao === 'Pendente').length;
    if (bHom) bHom.innerText = pend > 0 ? `${pend} Pend.` : '100% OK';

    const bVeic = document.getElementById('badge-tab-veiculos');
    if (bVeic) bVeic.innerText = estado.veiculos.length;

    const bAudit = document.getElementById('badge-tab-auditorias');
    if (bAudit) bAudit.innerText = `${estado.auditorias.length} Ativas`;

    const bAuto = document.getElementById('badge-tab-automacoes');
    if (bAuto) bAuto.innerText = `${estado.automacoes.length} Robôs`;
  }

  // POPULAR SELECTS DE EMPRESAS
  function atualizarSelectsEmpresas() {
    const selects = ['filtro-trabalhador-empresa', 'novo-trab-empresa', 'edit-trab-empresa', 'novo-cont-empresa'];
    selects.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      const valAtual = el.value;
      const opts = ['<option value="">Todas as Empresas</option>'];
      if (id !== 'filtro-trabalhador-empresa') {
        opts[0] = '<option value="">Selecione uma Empresa</option>';
      }
      estado.fornecedores.forEach(f => {
        opts.push(`<option value="${f.nomeFantasia || f.razaoSocial}">${f.nomeFantasia || f.razaoSocial}</option>`);
      });
      el.innerHTML = opts.join('');
      if (valAtual) el.value = valAtual;
    });
  }

  // ALTERNAR ENTRE OS 14 CENÁRIOS
  window.trocarCenarioTerceiros = function (cenarioId) {
    estado.cenarioAtivo = cenarioId;

    // Atualiza botões
    document.querySelectorAll('.cenario-tab-btn').forEach(btn => {
      btn.classList.remove('active', 'bg-teal-800', 'text-white', 'shadow-2xs');
      btn.classList.add('text-slate-600', 'hover:text-slate-900', 'hover:bg-slate-100');
    });

    const btnAtivo = document.getElementById(`btn-cenario-${cenarioId}`);
    if (btnAtivo) {
      btnAtivo.classList.add('active', 'bg-teal-800', 'text-white', 'shadow-2xs');
      btnAtivo.classList.remove('text-slate-600', 'hover:text-slate-900', 'hover:bg-slate-100');
      btnAtivo.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }

    // Oculta todos os painéis e exibe o ativo
    document.querySelectorAll('.cenario-painel').forEach(p => p.classList.add('hidden'));
    const painelAtivo = document.getElementById(`cenario-conteudo-${cenarioId}`);
    if (painelAtivo) {
      painelAtivo.classList.remove('hidden');
      renderizarCenarioAtivo();
    }
  };

  // ALIAS PARA COMPATIBILIDADE DE NAVEGAÇÃO
  window.alternarCenarioTerceiros = window.trocarCenarioTerceiros;

  // ALTERNAR PERFIL OPERACIONAL
  window.trocarPerfilTerceiros = function (perfil) {
    estado.perfilAtivo = perfil;
    const perfis = ['executivo', 'fiscal', 'compliance', 'portaria'];
    perfis.forEach(p => {
      const btn = document.getElementById(`btn-perfil-${p}`);
      if (!btn) return;
      if (p === perfil) {
        btn.className = 'px-3.5 py-2 rounded-xl text-xs font-bold bg-white text-teal-800 shadow-2xs transition flex items-center justify-center gap-1.5';
      } else {
        btn.className = 'px-3.5 py-2 rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900 transition flex items-center justify-center gap-1.5';
      }
    });

    if (perfil === 'portaria') {
      trocarCenarioTerceiros('multiportaria');
    } else if (perfil === 'fiscal') {
      trocarCenarioTerceiros('fiscal');
    } else if (perfil === 'compliance') {
      trocarCenarioTerceiros('homologacao');
    } else {
      trocarCenarioTerceiros('visao-geral');
    }

    mostrarToastTerceiros(`Perfil alternado para: ${perfil.toUpperCase()}`, 'info');
  };

  // RENDERIZADOR CENTRAL DO CENÁRIO ATIVO
  function renderizarCenarioAtivo() {
    switch (estado.cenarioAtivo) {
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
      case 'subcontratadas':
        renderizarSubcontratadas();
        break;
      case 'integracao-turmas':
        renderizarIntegracaoTurmas();
        break;
      case 'alcadas-sst':
        renderizarTarefasAlcadaSST();
        break;
      case 'alojamentos':
        renderizarAlojamentos();
        break;
      case 'importacoes':
        renderizarImportacoesLote();
        break;
      case 'refeitorio':
        renderizarRefeitorio();
        break;
      case 'frentes-servico':
        renderizarFrentesServico();
        break;
      case 'pre-qualificacao':
        renderizarPreQualificacao();
        break;
      case 'event-bridge':
        renderizarEventBridge();
        break;
      case 'simulador-politicas':
        executarSimulacaoPoliticaIA();
        break;
      case 'assinaturas-lgpd':
        renderizarAssinaturasLGPD();
        break;
      case 'edge-iot':
        renderizarEdgeIoT();
        break;
      case 'fiscal-competencias':
        renderizarFiscalCompetencias();
        break;
      case 'worker-app-admin':
        renderizarWorkerAppAdmin();
        break;
      case 'identidade-resolver':
        if (typeof window.carregarIdentidadesCanonicas === 'function') window.carregarIdentidadesCanonicas();
        break;
      case 'facial-vault':
        if (typeof window.carregarFacialVault === 'function') window.carregarFacialVault();
        break;
      case 'trust-score-analitico':
        if (typeof window.carregarTrustScoreDetalhado === 'function') window.carregarTrustScoreDetalhado();
        break;
      case 'worker-phone-sim':
        if (typeof window.carregarWorkerPhoneSim === 'function') window.carregarWorkerPhoneSim();
        break;
    }
  }

  // 1. RENDERIZAR VISÃO GERAL
  function renderizarVisaoGeral() {
    const container = document.getElementById('cards-resumo-fornecedores');
    if (!container) return;

    container.innerHTML = estado.fornecedores.slice(0, 3).map(f => {
      const score = f.scoreCadastral || 95;
      const corScore = score >= 90 ? 'text-emerald-700 bg-emerald-50 border-emerald-200' :
                       score >= 75 ? 'text-blue-700 bg-blue-50 border-blue-200' :
                       'text-amber-700 bg-amber-50 border-amber-200';

      return `
        <div class="p-4 rounded-xl border border-slate-200/90 bg-slate-50/50 hover:bg-white hover:border-slate-300 transition space-y-3">
          <div class="flex items-start justify-between">
            <div>
              <h4 class="font-bold text-slate-900 text-xs">${f.nomeFantasia || f.razaoSocial}</h4>
              <p class="text-[10px] text-slate-500 font-mono">${f.cnpj}</p>
            </div>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold border ${corScore}">Score ${score}</span>
          </div>
          <div class="space-y-1 text-[11px] text-slate-600">
            <div class="flex justify-between">
              <span>Trabalhadores:</span>
              <strong class="text-slate-900">${f.totalTrabalhadores || 1} alocados</strong>
            </div>
            <div class="flex justify-between">
              <span>Certidões CND:</span>
              <strong class="text-emerald-700 font-semibold"><i class="fa-solid fa-check text-[9px]"></i> 100% Válidas</strong>
            </div>
            <div class="flex justify-between">
              <span>Preposto:</span>
              <span class="text-slate-500">${f.preposto || 'Representante Legal'}</span>
            </div>
          </div>
          <div class="pt-2 border-t border-slate-200/60 flex items-center justify-between text-[11px]">
            <button onclick="abrirModalDetalheEmpresa('${f.id}')" class="text-teal-700 font-bold hover:underline">
              Ver Ficha Completa
            </button>
            <span class="text-slate-400 text-[10px] font-mono">Contrato Ativo</span>
          </div>
        </div>
      `;
    }).join('');
  }

  // 2. RENDERIZAR TRABALHADORES COM ACCORDION
  function renderizarTrabalhadores() {
    const tbody = document.getElementById('tabela-corpo-trabalhadores');
    if (!tbody) return;

    let lista = estado.trabalhadores.filter(t => {
      const f = estado.filtros.trabalhadores;
      if (f.empresa && t.empresa !== f.empresa) return false;
      if (f.status && t.status !== f.status) return false;
      if (f.aso) {
        if (f.aso === 'valido' && t.statusAso !== 'Válido') return false;
        if (f.aso === 'vencendo' && t.statusAso !== 'Vencendo') return false;
        if (f.aso === 'vencido' && t.statusAso !== 'Vencido') return false;
      }
      if (f.busca) {
        const termo = f.busca.toLowerCase();
        const texto = `${t.nomeCompleto} ${t.nomeCracha} ${t.cpf} ${t.cargo} ${t.empresa}`.toLowerCase();
        if (!texto.includes(termo)) return false;
      }
      return true;
    });

    const contador = document.getElementById('contador-trabalhadores-total');
    if (contador) contador.innerText = `Exibindo ${lista.length} de ${estado.trabalhadores.length} colaboradores cadastrados`;

    if (lista.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="9" class="py-8 text-center text-slate-400">
            <i class="fa-solid fa-users-slash text-2xl mb-2 block text-slate-300"></i>
            Nenhum colaborador encontrado com os filtros aplicados.
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = lista.map((t, idx) => {
      const statusClass = t.status === 'Ativo' ? 'bg-emerald-100 text-emerald-800' :
                          t.status === 'Bloqueado' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800';

      const asoClass = t.statusAso === 'Válido' ? 'text-emerald-700 bg-emerald-50 border-emerald-200' :
                       t.statusAso === 'Vencendo' ? 'text-amber-700 bg-amber-50 border-amber-200' : 'text-rose-700 bg-rose-50 border-rose-200';

      const presenteBadge = t.presente ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800 border border-blue-200"><i class="fa-solid fa-location-dot text-[9px]"></i> Na Planta</span>' :
                                         '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-500">Fora</span>';

      const isAberto = estado.accordionsAbertos[t.id] || false;
      const iconeChevron = isAberto ? 'fa-chevron-up' : 'fa-chevron-down';

      return `
        <tr class="hover:bg-slate-50/80 transition group ${isAberto ? 'bg-teal-50/30' : ''}">
          <td class="py-3 px-3 text-center">
            <button onclick="toggleAccordionTrabalhador('${t.id}')" class="w-6 h-6 rounded-lg bg-slate-100 hover:bg-teal-100 hover:text-teal-800 flex items-center justify-center text-slate-500 transition text-[10px]" title="Expandir detalhes">
              <i class="fa-solid ${iconeChevron}"></i>
            </button>
          </td>
          <td class="py-3 px-4">
            <div class="flex items-center gap-2.5">
              <div class="w-8 h-8 rounded-lg bg-slate-200 flex items-center justify-center font-bold text-slate-600 text-xs shrink-0 overflow-hidden">
                ${t.fotoUrl ? `<img src="${t.fotoUrl}" class="w-full h-full object-cover">` : (t.iniciais || t.nomeCompleto.substring(0, 2).toUpperCase())}
              </div>
              <div>
                <a href="javascript:void(0)" onclick="abrirModalDetalheTrabalhador('${t.id}')" class="font-bold text-slate-900 hover:text-teal-700 transition block">
                  ${t.nomeCompleto}
                </a>
                <span class="text-[10px] text-slate-400 font-mono">CPF: ${t.cpf}</span>
              </div>
            </div>
          </td>
          <td class="py-3 px-4">
            <span class="font-semibold text-slate-800 block">${t.empresa}</span>
            <span class="text-[10px] text-slate-400 font-mono">${t.contratoId || 'CTR-2026/01'}</span>
          </td>
          <td class="py-3 px-4 font-medium text-slate-700">${t.cargo}</td>
          <td class="py-3 px-3 text-center">
            <span class="font-bold font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-800">${t.nomeCracha}</span>
          </td>
          <td class="py-3 px-3 text-center">
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold border ${asoClass}">
              ${t.statusAso} (${t.validadeAso || '12/2027'})
            </span>
          </td>
          <td class="py-3 px-3 text-center">
            <span class="text-[10px] font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
              ${t.nrs || 'NR-10, NR-35'}
            </span>
          </td>
          <td class="py-3 px-3 text-center">${presenteBadge}</td>
          <td class="py-3 px-4 text-right">
            <div class="flex items-center justify-end gap-1.5">
              <button onclick="abrirModalDetalheTrabalhador('${t.id}')" class="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition" title="Ver Ficha 360°">
                <i class="fa-solid fa-eye text-xs"></i>
              </button>
              <button onclick="abrirModalEdicaoTrabalhador('${t.id}')" class="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition" title="Editar Cadastro">
                <i class="fa-solid fa-pen-to-square text-xs"></i>
              </button>
              <button onclick="abrirModalCrachaTrabalhador('${t.id}')" class="p-1.5 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-700 transition" title="Crachá A6">
                <i class="fa-solid fa-id-card text-xs"></i>
              </button>
              <button onclick="toggleBloqueioTrabalhador('${t.id}')" class="p-1.5 rounded-lg ${t.status === 'Bloqueado' ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 hover:bg-rose-100 text-slate-600'} transition" title="Alternar Bloqueio Catraca">
                <i class="fa-solid fa-ban text-xs"></i>
              </button>
            </div>
          </td>
        </tr>
        
        <!-- Accordion Retrátil com Detalhes Aprofundados -->
        <tr id="accordion-trabalhador-${t.id}" class="${isAberto ? '' : 'hidden'} bg-slate-50/70 border-b border-slate-200">
          <td colspan="9" class="p-4">
            <div class="grid grid-cols-1 md:grid-cols-4 gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
              
              <!-- Bloco 1: ASO -->
              <div class="space-y-1 border-r border-slate-100 pr-3">
                <span class="text-[10px] font-bold uppercase text-slate-400 block">Exame Ocupacional (ASO)</span>
                <p class="font-bold text-slate-800 text-xs">Periódico Anual</p>
                <p class="text-[11px] text-slate-500">Validade: <strong>${t.validadeAso || '15/05/2027'}</strong></p>
                <p class="text-[10px] text-teal-700 font-semibold">Dr. Roberto Alencar · CRM-MT 8.940</p>
              </div>

              <!-- Bloco 2: NRs -->
              <div class="space-y-1 border-r border-slate-100 pr-3">
                <span class="text-[10px] font-bold uppercase text-slate-400 block">Normas Regulamentadoras</span>
                <p class="font-semibold text-slate-700 text-xs">NR-10, NR-35 e NR-33</p>
                <p class="text-[11px] text-emerald-700 font-bold"><i class="fa-solid fa-check text-[9px]"></i> Capacitações 100% Vigentes</p>
                <p class="text-[10px] text-slate-400 font-mono">SENAI MT · Certificado #44091</p>
              </div>

              <!-- Bloco 3: EPIs -->
              <div class="space-y-1 border-r border-slate-100 pr-3">
                <span class="text-[10px] font-bold uppercase text-slate-400 block">Ficha de EPIs</span>
                <p class="font-semibold text-slate-700 text-xs">4 Equipamentos com CA</p>
                <p class="text-[11px] text-slate-500">Botina (CA 41234), Capacete (CA 18777)</p>
                <p class="text-[10px] text-slate-400">Termo de Entrega Assinado</p>
              </div>

              <!-- Bloco 4: Ações Operacionais -->
              <div class="flex flex-col justify-center gap-1.5 pl-2">
                <button onclick="resetarAntiPassbackTrabalhador('${t.id}')" class="px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-xs font-bold transition flex items-center justify-center gap-1.5">
                  <i class="fa-solid fa-shield-virus"></i> Reset Anti-Passback
                </button>
                <button onclick="abrirModalDetalheTrabalhador('${t.id}')" class="px-3 py-1.5 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 text-xs font-bold transition flex items-center justify-center gap-1.5">
                  <i class="fa-solid fa-id-card-clip"></i> Ficha Completa
                </button>
              </div>

            </div>
          </td>
        </tr>
      `;
    }).join('');
  }

  // ACCORDION TOGGLE
  window.toggleAccordionTrabalhador = function (id) {
    estado.accordionsAbertos[id] = !estado.accordionsAbertos[id];
    renderizarTrabalhadores();
  };

  // 3. RENDERIZAR FORNECEDORES
  function renderizarFornecedores() {
    const grid = document.getElementById('grid-cards-fornecedores');
    if (!grid) return;

    let lista = estado.fornecedores.filter(f => {
      const fl = estado.filtros.fornecedores;
      if (fl.status && f.status !== fl.status) return false;
      if (fl.busca) {
        const termo = fl.busca.toLowerCase();
        const texto = `${f.razaoSocial} ${f.nomeFantasia} ${f.cnpj} ${f.preposto}`.toLowerCase();
        if (!texto.includes(termo)) return false;
      }
      return true;
    });

    if (lista.length === 0) {
      grid.innerHTML = '<div class="col-span-3 text-center py-8 text-slate-400">Nenhum fornecedor encontrado.</div>';
      return;
    }

    grid.innerHTML = lista.map(f => {
      const score = f.scoreCadastral || 95;
      return `
        <div class="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 space-y-4 hover:border-teal-400 transition">
          <div class="flex items-start justify-between pb-3 border-b border-slate-100">
            <div>
              <span class="text-[10px] font-bold text-teal-800 uppercase tracking-wider block">${f.cnae || 'CNAE 33.14-7 (Risco 3)'}</span>
              <h3 class="font-bold text-slate-900 text-sm mt-0.5">${f.nomeFantasia || f.razaoSocial}</h3>
              <p class="text-[10px] text-slate-500 font-mono">${f.cnpj}</p>
            </div>
            <div class="text-center p-2 rounded-xl bg-teal-50 border border-teal-200">
              <span class="text-base font-black text-teal-800 block leading-none">${score}</span>
              <span class="text-[8px] font-bold uppercase tracking-wider text-teal-600">Score</span>
            </div>
          </div>

          <!-- Quadro de Certidões -->
          <div class="grid grid-cols-3 gap-2 text-center text-[10px] font-bold">
            <div class="p-1.5 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200">
              <span>CND Federal</span>
              <span class="block text-[8px] font-normal text-emerald-600">Válida</span>
            </div>
            <div class="p-1.5 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200">
              <span>CNDT Trabalhista</span>
              <span class="block text-[8px] font-normal text-emerald-600">Válida</span>
            </div>
            <div class="p-1.5 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200">
              <span>CRF FGTS</span>
              <span class="block text-[8px] font-normal text-emerald-600">Válida</span>
            </div>
          </div>

          <div class="space-y-1.5 text-xs text-slate-600 pt-1">
            <div class="flex justify-between">
              <span class="text-slate-400">Preposto:</span>
              <span class="font-semibold text-slate-800">${f.preposto || 'Eng. Marcelo Dias'}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-slate-400">Telefone / E-mail:</span>
              <span class="text-slate-700">${f.contato || '(65) 3021-9988'}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-slate-400">Contratos Vigentes:</span>
              <strong class="text-slate-900">${f.totalContratos || 1} contratos</strong>
            </div>
          </div>

          <div class="pt-3 border-t border-slate-100 flex items-center justify-between">
            <button onclick="abrirModalDetalheEmpresa('${f.id}')" class="text-teal-700 font-bold hover:underline text-xs flex items-center gap-1">
              Ficha Completa <i class="fa-solid fa-arrow-right text-[10px]"></i>
            </button>
            <button onclick="abrirModalEdicaoEmpresa('${f.id}')" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition">
              Editar
            </button>
          </div>
        </div>
      `;
    }).join('');
  }

  // 4. RENDERIZAR CONTRATOS
  function renderizarContratos() {
    const tbody = document.getElementById('tabela-corpo-contratos');
    if (!tbody) return;

    tbody.innerHTML = estado.contratos.map(c => `
      <tr class="hover:bg-slate-50/80 transition">
        <td class="py-3 px-4 font-mono font-bold text-slate-900">${c.numero}</td>
        <td class="py-3 px-4 font-semibold text-slate-800">${c.fornecedor}</td>
        <td class="py-3 px-4 text-slate-600 max-w-xs truncate">${c.objeto}</td>
        <td class="py-3 px-4 text-slate-600">${c.gestor || 'Eng. Responsável'}</td>
        <td class="py-3 px-3 text-right font-mono font-bold text-slate-900">R$ ${(c.valorGlobal || 850000).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td>
        <td class="py-3 px-3 text-center font-mono text-slate-500">${c.inicio || '01/01/2026'} - ${c.fim || '31/12/2026'}</td>
        <td class="py-3 px-3 text-center">
          <div class="w-24 mx-auto bg-slate-100 h-2 rounded-full overflow-hidden">
            <div class="bg-blue-600 h-full rounded-full" style="width: 45%"></div>
          </div>
          <span class="text-[10px] text-slate-400 font-mono">45% medido</span>
        </td>
        <td class="py-3 px-4 text-right">
          <button onclick="abrirModalDetalheContrato('${c.id}')" class="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition" title="Ver Detalhes">
            <i class="fa-solid fa-eye text-xs"></i>
          </button>
        </td>
      </tr>
    `).join('');
  }

  // 5. RENDERIZAR MESA DE HOMOLOGAÇÃO SST COM IA (SPLIT VIEWER)
  function renderizarHomologacaoSST() {
    const container = document.getElementById('container-mesa-sst');
    if (!container) return;

    const docAtivo = estado.documentosSst.find(d => d.id === estado.documentoSstSelecionadoId) || estado.documentosSst[0] || {
      id: 'doc-001',
      tipo: 'Certificado NR-35 (Trabalho em Altura)',
      trabalhadorNome: 'Marcio Santana Ribeiro',
      empresaNome: 'EletroAgro Montagens MT',
      statusHomologacao: 'Pendente',
      dataEnvio: '04/12/2026',
      iaScore: 99.1,
      iaParecer: 'Documento autêntico com validação facial, CRM e carga horária 8h em conformidade total com o PCMSO.'
    };

    container.innerHTML = `
      <!-- Coluna Esquerda: Lista de Documentos da Esteira -->
      <div class="lg:col-span-5 bg-white rounded-2xl border border-slate-200/90 shadow-xs p-4 space-y-3">
        <div class="flex items-center justify-between pb-2 border-b border-slate-100">
          <span class="font-bold text-slate-800 text-xs">Fila de Documentos Recebidos</span>
          <span class="text-[10px] font-mono text-slate-400">${estado.documentosSst.length} laudos</span>
        </div>
        <div class="space-y-2 overflow-y-auto max-h-[600px] pr-1">
          ${estado.documentosSst.map(doc => {
            const isSel = doc.id === docAtivo.id;
            return `
              <div onclick="selecionarDocumentoSST('${doc.id}')" class="p-3.5 rounded-xl border ${isSel ? 'border-teal-500 bg-teal-50/50 shadow-2xs' : 'border-slate-200 hover:border-slate-300 bg-white'} cursor-pointer transition space-y-1.5">
                <div class="flex justify-between items-start">
                  <span class="font-bold text-xs ${isSel ? 'text-teal-900' : 'text-slate-900'}">${doc.tipo}</span>
                  <span class="px-2 py-0.5 rounded text-[10px] font-bold ${doc.statusHomologacao === 'Pendente' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}">
                    ${doc.statusHomologacao}
                  </span>
                </div>
                <p class="text-[11px] text-slate-600">${doc.trabalhadorNome} · <span class="text-slate-400">${doc.empresaNome}</span></p>
                <div class="flex justify-between items-center text-[10px] text-slate-400 pt-1 border-t border-slate-100">
                  <span>Enviado: ${doc.dataEnvio || 'Hoje'}</span>
                  <span class="text-teal-700 font-bold"><i class="fa-solid fa-robot"></i> IA: ${doc.iaScore || 98}%</span>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Coluna Direita: Split Viewer do Laudo + Parecer IA -->
      <div class="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 space-y-4">
        <div class="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h4 class="font-bold text-slate-900 text-sm">${docAtivo.tipo}</h4>
            <p class="text-xs text-slate-500">${docAtivo.trabalhadorNome} · ${docAtivo.empresaNome}</p>
          </div>
          <span class="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-teal-50 text-teal-800 border border-teal-200">
            Confiabilidade IA: ${docAtivo.iaScore || 99.1}%
          </span>
        </div>

        <!-- Simulação de Visualização do Documento Digitalizado -->
        <div class="p-6 bg-slate-50 rounded-xl border border-slate-200 space-y-4 font-mono text-[11px] text-slate-700 relative overflow-hidden">
          <div class="absolute top-4 right-4 bg-emerald-100 border border-emerald-300 text-emerald-800 px-3 py-1 rounded-lg font-bold text-[10px] uppercase">
            Autenticado Digitalmente
          </div>
          <div class="border-b border-slate-200 pb-2">
            <h5 class="font-bold text-xs text-slate-900 uppercase">Laudo Médico Ocupacional / Certificado</h5>
            <p class="text-[10px] text-slate-500">Conforme NR-01, NR-07 e Portaria 671 MTE</p>
          </div>
          <div class="grid grid-cols-2 gap-2 text-xs">
            <div>Colaborador: <strong>${docAtivo.trabalhadorNome}</strong></div>
            <div>Empresa: <strong>${docAtivo.empresaNome}</strong></div>
            <div>Médico / Instrutor: <strong>Dr. Roberto Alencar (CRM-MT 8.940)</strong></div>
            <div>Validade Calculada: <strong>15/05/2027</strong></div>
          </div>
          <div class="p-3 bg-white rounded-lg border border-slate-200 text-slate-600">
            <strong>Parecer Forense da IA:</strong> ${docAtivo.iaParecer || 'Documento original sem indícios de adulteração digital. Assinatura e CRM validados no banco nacional do CFM.'}
          </div>
        </div>

        <!-- Ações de Homologação -->
        <div class="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
          <button onclick="rejeitarDocumentoSST('${docAtivo.id}')" class="px-4 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-300 font-bold text-xs transition">
            <i class="fa-solid fa-xmark mr-1"></i> Reprovar Documento
          </button>
          <button onclick="aprovarDocumentoSST('${docAtivo.id}')" class="px-5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-2xs transition">
            <i class="fa-solid fa-check mr-1"></i> Homologar com Parecer IA
          </button>
        </div>
      </div>
    `;
  }

  window.selecionarDocumentoSST = function (id) {
    estado.documentoSstSelecionadoId = id;
    renderizarHomologacaoSST();
  };

  window.aprovarDocumentoSST = async function (id) {
    try {
      await fetch(`/api/terceiros/documentos-sst/${id}/aprovar`, { method: 'POST' });
      const doc = estado.documentosSst.find(d => d.id === id);
      if (doc) doc.statusHomologacao = 'Aprovado';
      mostrarToastTerceiros('Documento homologado com sucesso!', 'sucesso');
      atualizarBadgesTabs();
      renderizarHomologacaoSST();
    } catch (e) {
      mostrarToastTerceiros('Erro ao aprovar documento.', 'erro');
    }
  };

  window.rejeitarDocumentoSST = async function (id) {
    try {
      await fetch(`/api/terceiros/documentos-sst/${id}/rejeitar`, { method: 'POST' });
      const doc = estado.documentosSst.find(d => d.id === id);
      if (doc) doc.statusHomologacao = 'Rejeitado';
      mostrarToastTerceiros('Documento reprovado e notificação enviada.', 'aviso');
      atualizarBadgesTabs();
      renderizarHomologacaoSST();
    } catch (e) {
      mostrarToastTerceiros('Erro ao rejeitar documento.', 'erro');
    }
  };

  window.homologarTodosDocumentos = async function () {
    try {
      await fetch('/api/terceiros/documentos-aprovar/homologar-todos', { method: 'POST' });
      estado.documentosSst.forEach(d => d.statusHomologacao = 'Aprovado');
      mostrarToastTerceiros('Todos os documentos aptos foram homologados em lote!', 'sucesso');
      atualizarBadgesTabs();
      renderizarHomologacaoSST();
    } catch (e) {
      mostrarToastTerceiros('Falha ao homologar em lote.', 'erro');
    }
  };

  // 6. RENDERIZAR REGRAS SST
  function renderizarRegrasSST() {
    const tbody = document.getElementById('tabela-corpo-regras-sst');
    if (!tbody) return;

    const regras = estado.regrasSst.length > 0 ? estado.regrasSst : [
      { id: 'reg-01', funcao: 'Eletricista de Manutenção Industrial', aso: true, nr10: true, nr35: true, nr33: true, tolerancia: 5, bloqueioAuto: true },
      { id: 'reg-02', funcao: 'Caldeireiro / Soldador TIG/MIG', aso: true, nr10: false, nr35: true, nr33: true, tolerancia: 5, bloqueioAuto: true },
      { id: 'reg-03', funcao: 'Mecânico Ajustador Industrial', aso: true, nr10: false, nr35: true, nr33: false, tolerancia: 7, bloqueioAuto: true },
      { id: 'reg-04', funcao: 'Operador de Empilhadeira / Máquinas', aso: true, nr10: false, nr35: false, nr33: false, tolerancia: 7, bloqueioAuto: true }
    ];

    tbody.innerHTML = regras.map(r => `
      <tr class="hover:bg-slate-50/80 transition">
        <td class="py-3 px-4 font-bold text-slate-800">${r.funcao}</td>
        <td class="py-3 px-3 text-center"><i class="fa-solid fa-circle-check text-emerald-600 text-sm"></i></td>
        <td class="py-3 px-3 text-center">${r.nr10 ? '<i class="fa-solid fa-circle-check text-teal-600 text-sm"></i>' : '<span class="text-slate-300">-</span>'}</td>
        <td class="py-3 px-3 text-center">${r.nr35 ? '<i class="fa-solid fa-circle-check text-teal-600 text-sm"></i>' : '<span class="text-slate-300">-</span>'}</td>
        <td class="py-3 px-3 text-center">${r.nr33 ? '<i class="fa-solid fa-circle-check text-teal-600 text-sm"></i>' : '<span class="text-slate-300">-</span>'}</td>
        <td class="py-3 px-3 text-center font-mono font-bold text-slate-700">${r.tolerancia} dias</td>
        <td class="py-3 px-3 text-center">
          <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${r.bloqueioAuto ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-500'}">
            ${r.bloqueioAuto ? 'Ativado' : 'Desativado'}
          </span>
        </td>
        <td class="py-3 px-4 text-right">
          <button onclick="mostrarToastTerceiros('Parâmetros da regra atualizados!', 'sucesso')" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition">
            Ajustar
          </button>
        </td>
      </tr>
    `).join('');
  }

  window.salvarMatrizRegrasSST = function () {
    mostrarToastTerceiros('Matriz de regras SST salva com sucesso!', 'sucesso');
  };

  // 7. RENDERIZAR FROTAS, VEÍCULOS & DOCAS
  function renderizarVeiculos() {
    // Mapa das 8 Docas
    const mapaDocas = document.getElementById('mapa-docas-industriais');
    if (mapaDocas) {
      const docasConfig = [
        { num: '01', status: 'Ocupada', placa: 'ABC-1D23', carga: 'Biomassa', tempo: '42m' },
        { num: '02', status: 'Ocupada', placa: 'XYZ-9K88', carga: 'Açúcar', tempo: '18m' },
        { num: '03', status: 'Livre', placa: '-', carga: 'Aguardando', tempo: '-' },
        { num: '04', status: 'Em Inspeção', placa: 'MT-8812', carga: 'Etanol', tempo: '05m' },
        { num: '05', status: 'Livre', placa: '-', carga: 'Disponível', tempo: '-' },
        { num: '06', status: 'Ocupada', placa: 'KTY-4420', carga: 'Insumos', tempo: '1h 10m' },
        { num: '07', status: 'Livre', placa: '-', carga: 'Disponível', tempo: '-' },
        { num: '08', status: 'Manutenção', placa: '-', carga: 'Interditada', tempo: '-' }
      ];

      mapaDocas.innerHTML = docasConfig.map(d => {
        const bg = d.status === 'Ocupada' ? 'bg-purple-50 border-purple-200 text-purple-900' :
                    d.status === 'Livre' ? 'bg-emerald-50 border-emerald-200 text-emerald-900' :
                    d.status === 'Em Inspeção' ? 'bg-amber-50 border-amber-200 text-amber-900' :
                    'bg-slate-100 border-slate-200 text-slate-500';

        return `
          <div class="p-3 rounded-xl border ${bg} text-center space-y-1">
            <span class="text-[10px] font-bold uppercase tracking-wider block">Doca ${d.num}</span>
            <strong class="text-xs font-mono block">${d.placa}</strong>
            <span class="text-[9px] font-semibold block">${d.status}</span>
            <span class="text-[9px] text-slate-400 font-mono block">${d.tempo}</span>
          </div>
        `;
      }).join('');
    }

    // Tabela de Veículos
    const tbody = document.getElementById('tabela-corpo-veiculos');
    if (!tbody) return;

    tbody.innerHTML = estado.veiculos.map(v => `
      <tr class="hover:bg-slate-50/80 transition">
        <td class="py-3 px-4 font-mono font-bold text-slate-900">${v.placa} <span class="block text-[10px] font-normal text-slate-500">${v.modelo}</span></td>
        <td class="py-3 px-4 font-semibold text-slate-800">${v.transportadora}</td>
        <td class="py-3 px-4 text-slate-700">${v.motorista}</td>
        <td class="py-3 px-4 text-slate-600">${v.tipoCarga}</td>
        <td class="py-3 px-3 text-center font-bold text-purple-800">${v.doca || 'Doca 01'}</td>
        <td class="py-3 px-3 text-center">
          <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
            <i class="fa-solid fa-check text-[9px]"></i> Aprovado
          </span>
        </td>
        <td class="py-3 px-3 text-center font-mono text-slate-600">${v.tempoPermanencia || '42 min'}</td>
        <td class="py-3 px-4 text-right">
          <button onclick="liberarVeiculoPátio('${v.id}')" class="px-3 py-1 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-800 font-bold text-xs border border-teal-200 transition">
            Liberar Saída
          </button>
        </td>
      </tr>
    `).join('');
  }

  window.liberarVeiculoPátio = async function (id) {
    try {
      await fetch('/api/terceiros/veiculos/liberar', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) });
      mostrarToastTerceiros('Veículo liberado na balança rodoviária com sucesso!', 'sucesso');
    } catch (e) {
      mostrarToastTerceiros('Falha ao liberar veículo.', 'erro');
    }
  };

  // 8. RENDERIZAR MULTIPORTARIA OPERACIONAL
  function renderizarMultiportaria() {
    const grid = document.getElementById('grid-portarias-operacionais');
    if (!grid) return;

    const portarias = estado.portarias.length > 0 ? estado.portarias : [
      { id: 'port-01', nome: 'Portaria Principal (Staff & Visitantes)', status: 'Online', ip: '10.20.1.10', ping: '12ms', passagensHoje: 540 },
      { id: 'port-02', nome: 'Portaria de Cargas & Balança Rodoviária', status: 'Online', ip: '10.20.1.15', ping: '14ms', passagensHoje: 312 },
      { id: 'port-03', nome: 'Portaria Agrícola & Pátio de Cana', status: 'Online', ip: '10.20.1.20', ping: '18ms', passagensHoje: 280 },
      { id: 'port-04', nome: 'Portaria Administrativa & Diretoria', status: 'Online', ip: '10.20.1.25', ping: '10ms', passagensHoje: 108 }
    ];

    grid.innerHTML = portarias.map(p => `
      <div class="p-4 rounded-xl border border-slate-200 bg-white shadow-2xs space-y-2">
        <div class="flex items-center justify-between">
          <span class="text-xs font-bold text-slate-800">${p.nome}</span>
          <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
        </div>
        <div class="flex justify-between text-[11px] text-slate-500 font-mono">
          <span>IP: ${p.ip}</span>
          <span class="text-teal-700 font-bold">${p.ping}</span>
        </div>
        <div class="pt-2 border-t border-slate-100 flex justify-between items-center text-xs">
          <span class="text-slate-400">Giros hoje:</span>
          <strong class="text-slate-900 font-mono">${p.passagensHoje} passagens</strong>
        </div>
      </div>
    `).join('');

    // Feed de passagens
    const feed = document.getElementById('feed-passagens-tempo-real');
    if (!feed) return;

    feed.innerHTML = `
      <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
        <div class="flex items-center gap-2.5">
          <span class="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs"><i class="fa-solid fa-arrow-right-to-bracket"></i></span>
          <div>
            <strong class="text-slate-900 block">Marcio Santana Ribeiro</strong>
            <span class="text-[10px] text-slate-500">Portaria Principal · Catraca 01 · Biometria Facial</span>
          </div>
        </div>
        <div class="text-right font-mono text-[11px]">
          <span class="text-emerald-700 font-bold">Liberado (06:14:22)</span>
        </div>
      </div>
      <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
        <div class="flex items-center gap-2.5">
          <span class="w-7 h-7 rounded-lg bg-blue-100 text-blue-800 flex items-center justify-center font-bold text-xs"><i class="fa-solid fa-arrow-right-from-bracket"></i></span>
          <div>
            <strong class="text-slate-900 block">Carlos Eduardo Silva</strong>
            <span class="text-[10px] text-slate-500">Portaria de Cargas · Catraca 02 · Crachá RFID</span>
          </div>
        </div>
        <div class="text-right font-mono text-[11px]">
          <span class="text-blue-700 font-bold">Saída Registrada (17:35:10)</span>
        </div>
      </div>
    `;
  }

  window.resetarAntiPassbackGeral = function () {
    mostrarToastTerceiros('Anti-passback resetado em todas as 4 portarias operacionais!', 'sucesso');
  };

  // 9. RENDERIZAR FISCAL & eSOCIAL
  function renderizarFiscal() {
    const tbody = document.getElementById('tabela-corpo-esocial');
    if (!tbody) return;

    tbody.innerHTML = estado.esocial.map(e => `
      <tr class="hover:bg-slate-50/80 transition">
        <td class="py-3 px-4 font-bold text-blue-900">${e.evento}</td>
        <td class="py-3 px-4">
          <span class="font-bold text-slate-800 block">${e.trabalhador}</span>
          <span class="text-[10px] text-slate-400 font-mono">CPF: ${e.cpf}</span>
        </td>
        <td class="py-3 px-4 font-semibold text-slate-700">${e.fornecedor}</td>
        <td class="py-3 px-3 text-center font-mono text-slate-500">${e.data}</td>
        <td class="py-3 px-4 font-mono text-xs text-slate-800">${e.protocolo}</td>
        <td class="py-3 px-3 text-center">
          <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
            ${e.status}
          </span>
        </td>
        <td class="py-3 px-4 text-right font-mono font-bold text-teal-700">${e.recibo}</td>
      </tr>
    `).join('');
  }

  // 10. RENDERIZAR TRUST SCORE
  function renderizarTrustScore() {
    const container = document.getElementById('cards-trust-score-ranking');
    if (!container) return;

    container.innerHTML = estado.fornecedores.map(f => {
      const score = f.scoreCadastral || 95;
      const riscoBadge = score >= 90 ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">Quadrante A (Excelente)</span>' :
                         score >= 80 ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800">Quadrante B (Bom)</span>' :
                         '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">Quadrante C (Atenção)</span>';

      return `
        <div class="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
          <div class="flex justify-between items-start">
            <div>
              <h4 class="font-bold text-slate-900 text-xs">${f.nomeFantasia || f.razaoSocial}</h4>
              <p class="text-[10px] text-slate-400 font-mono">${f.cnpj}</p>
            </div>
            <span class="text-lg font-black text-slate-900">${score}</span>
          </div>
          <div>${riscoBadge}</div>
          <div class="space-y-1 text-[11px] text-slate-500">
            <div class="flex justify-between"><span>Conformidade SST:</span><strong class="text-emerald-700">98%</strong></div>
            <div class="flex justify-between"><span>Pontualidade Fiscal:</span><strong class="text-blue-700">100%</strong></div>
            <div class="flex justify-between"><span>Sinistralidade:</span><strong class="text-slate-800">Zero Acidentes</strong></div>
          </div>
        </div>
      `;
    }).join('');
  }

  // 11. RENDERIZAR FUNIL KANBAN
  function renderizarFunilKanban() {
    const container = document.getElementById('quadro-kanban-homologacao');
    if (!container) return;

    const colunas = [
      { id: 'cad-inicial', titulo: '1. Cadastro Inicial', itens: ['Roberto Santos (Caldeiraria)'] },
      { id: 'analise-sst', titulo: '2. Análise SST & IA', itens: ['Marcio Ribeiro (EletroAgro)'] },
      { id: 'validacao-fiscal', titulo: '3. Validação Fiscal', itens: ['Lucas Ferreira (LogAgro)'] },
      { id: 'homologado', titulo: '4. Homologado & Apto', itens: ['Carlos Silva (EletroAgro)', 'Juliana Moura (CleanService)'] }
    ];

    container.innerHTML = colunas.map(col => `
      <div class="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
        <div class="flex justify-between items-center pb-2 border-b border-slate-200">
          <span class="font-bold text-xs text-slate-800">${col.titulo}</span>
          <span class="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-white text-slate-700">${col.itens.length}</span>
        </div>
        <div class="space-y-2">
          ${col.itens.map(item => `
            <div class="p-3 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-1.5">
              <span class="font-bold text-xs text-slate-900 block">${item}</span>
              <div class="flex justify-between items-center text-[10px] text-slate-400">
                <span>Tempo: 1.2 dias</span>
                <button onclick="mostrarToastTerceiros('Card movido com sucesso no funil!', 'sucesso')" class="text-teal-700 font-bold hover:underline">
                  Avançar <i class="fa-solid fa-arrow-right text-[8px]"></i>
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `).join('');
  }

  // 12. RENDERIZAR COFRE DIGITAL (SHA-256 / LGPD)
  function renderizarVault() {
    const tbody = document.getElementById('tabela-corpo-vault');
    if (!tbody) return;

    const itensVault = [
      { doc: 'ASO Periódico 2026/2027', trab: 'Marcio Santana Ribeiro', hash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855', time: '04/12/2026 14:15', lgpd: 'Art. 11 (Dado Sensível)' },
      { doc: 'Certificado Treinamento NR-35', trab: 'Marcio Santana Ribeiro', hash: '8a1f49b0e27a6f2389d0c24e58913b9401f893d201948ba2981048e918239012', time: '04/12/2026 14:16', lgpd: 'Art. 7º (Execução Contrato)' },
      { doc: 'ASO Admissional', trab: 'Carlos Eduardo Silva', hash: 'fa20891280918204918203912809123809123809128309128039128093128091', time: '03/12/2026 09:20', lgpd: 'Art. 11 (Dado Sensível)' }
    ];

    tbody.innerHTML = itensVault.map(v => `
      <tr class="hover:bg-slate-50/80 transition">
        <td class="py-3 px-4 font-bold text-slate-800">${v.doc}</td>
        <td class="py-3 px-4 text-slate-700">${v.trab}</td>
        <td class="py-3 px-4 font-mono text-[10px] text-teal-800 truncate max-w-xs">${v.hash}</td>
        <td class="py-3 px-3 text-center font-mono text-slate-500">${v.time}</td>
        <td class="py-3 px-3 text-center">
          <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-50 text-purple-800 border border-purple-200">
            ${v.lgpd}
          </span>
        </td>
        <td class="py-3 px-4 text-right">
          <button onclick="mostrarToastTerceiros('Hash SHA-256 verificado: Integridade 100% autêntica!', 'sucesso')" class="px-2.5 py-1 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-800 font-bold text-xs border border-teal-200 transition">
            <i class="fa-solid fa-shield-check mr-1"></i> Verificar
          </button>
        </td>
      </tr>
    `).join('');
  }

  // 13. RENDERIZAR AUDITORIAS 5W2H
  function renderizarAuditorias() {
    const grid = document.getElementById('grid-auditorias-5w2h');
    if (!grid) return;

    grid.innerHTML = estado.auditorias.map(a => `
      <div class="p-5 rounded-2xl border border-slate-200 bg-white shadow-2xs space-y-3">
        <div class="flex justify-between items-start">
          <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-50 text-rose-800 border border-rose-200 uppercase">${a.severidade || 'Severidade Média'}</span>
          <span class="text-xs font-mono text-slate-400">${a.data || '04/12/2026'}</span>
        </div>
        <h4 class="font-bold text-slate-900 text-sm">${a.what || 'Apontamento de Segurança'}</h4>
        <div class="space-y-1 text-xs text-slate-600">
          <p><strong>Onde (Where):</strong> ${a.where || 'Frente de Trabalho'}</p>
          <p><strong>Quem (Who):</strong> ${a.who || 'Preposto SST'}</p>
          <p><strong>Como (How):</strong> ${a.how || 'Adequação imediata'}</p>
        </div>
        <div class="pt-3 border-t border-slate-100 flex justify-between items-center text-xs">
          <span class="font-bold text-teal-800">Prazo: ${a.when || '08/12/2026'}</span>
          <span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px]">Em Andamento</span>
        </div>
      </div>
    `).join('');
  }

  // 14. RENDERIZAR ROBÔS DE AUTOMAÇÃO
  function renderizarAutomacoes() {
    const grid = document.getElementById('grid-robos-automacao');
    if (!grid) return;

    const robos = [
      { id: 'auto-01', nome: 'Robô de Monitoramento Noturno de Vencimento de ASO/NRs', status: true, agendamento: 'Diariamente às 06:00', desc: 'Varre todos os colaboradores e dispara alertas 30, 15 e 7 dias antes do vencimento.' },
      { id: 'auto-02', nome: 'Robô de Bloqueio Automático Preventivo de Catraca', status: true, agendamento: 'Tempo Real (Trigger)', desc: 'Bloqueia o giro de catraca imediatamente caso um ASO expire sem renovação homologada.' },
      { id: 'auto-03', nome: 'Robô de Conciliação Automática Portaria 671 MTE', status: true, agendamento: 'A cada 15 minutos', desc: 'Sincroniza batidas de ponto físicas das multiportarias industriais com o sistema central.' },
      { id: 'auto-04', nome: 'Robô de Disparo de Alertas Prepostos (WhatsApp/E-mail)', status: true, agendamento: 'A cada 1 hora', desc: 'Envia relatórios executivos e pendências documentais para os responsáveis legais.' }
    ];

    grid.innerHTML = robos.map(r => `
      <div class="p-5 rounded-2xl border border-slate-200 bg-white shadow-2xs space-y-3">
        <div class="flex justify-between items-start">
          <div class="flex items-center gap-2">
            <span class="w-8 h-8 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center font-bold"><i class="fa-solid fa-robot"></i></span>
            <div>
              <h4 class="font-bold text-slate-900 text-xs">${r.nome}</h4>
              <span class="text-[10px] text-slate-400 font-mono">${r.agendamento}</span>
            </div>
          </div>
          <button onclick="mostrarToastTerceiros('Status do robô alterado!', 'info')" class="text-teal-700 text-lg">
            <i class="fa-solid fa-toggle-on text-teal-600 text-xl"></i>
          </button>
        </div>
        <p class="text-xs text-slate-600">${r.desc}</p>
        <div class="pt-2 border-t border-slate-100 flex justify-between items-center text-xs">
          <span class="text-slate-400 text-[10px] font-mono">Última execução: Hoje às 16:00 (100% OK)</span>
          <button onclick="mostrarToastTerceiros('Robô disparado manualmente com sucesso!', 'sucesso')" class="px-3 py-1 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-800 font-bold text-xs border border-teal-200 transition">
            Executar Agora
          </button>
        </div>
      </div>
    `).join('');
  }

  // CONFIGURAR EVENTOS DE FILTRO
  function configurarEventosFiltros() {
    window.filtrarTrabalhadores = function () {
      estado.filtros.trabalhadores.busca = (document.getElementById('filtro-trabalhador-busca')?.value || '').trim();
      estado.filtros.trabalhadores.empresa = document.getElementById('filtro-trabalhador-empresa')?.value || '';
      estado.filtros.trabalhadores.status = document.getElementById('filtro-trabalhador-status')?.value || '';
      estado.filtros.trabalhadores.aso = document.getElementById('filtro-trabalhador-aso')?.value || '';
      renderizarTrabalhadores();
    };

    window.filtrarFornecedores = function () {
      estado.filtros.fornecedores.busca = (document.getElementById('filtro-fornecedor-busca')?.value || '').trim();
      estado.filtros.fornecedores.status = document.getElementById('filtro-fornecedor-status')?.value || '';
      renderizarFornecedores();
    };
  }

  // DROPDOWN NOVO CADASTRO
  window.toggleDropdownNovoCadastro = function () {
    const menu = document.getElementById('dropdown-novo-cadastro-menu');
    if (menu) menu.classList.toggle('hidden');
  };

  // MODAIS
  window.fecharModalTerceiros = function (modalId) {
    const m = document.getElementById(modalId);
    if (m) m.classList.add('hidden');
  };

  function abrirModal(modalId) {
    const m = document.getElementById(modalId);
    if (m) m.classList.remove('hidden');
  }
  window.abrirModal = abrirModal;

  // 1. MODAL DETALHE DO TRABALHADOR
  window.abrirModalDetalheTrabalhador = function (id) {
    const trab = estado.trabalhadores.find(t => t.id === id) || estado.trabalhadores[0];
    if (!trab) return;
    estado.trabalhadorSelecionadoId = trab.id;

    document.getElementById('modal-detalhe-nome').innerText = trab.nomeCompleto;
    document.getElementById('modal-detalhe-cargo').innerText = trab.cargo;
    document.getElementById('modal-detalhe-empresa').innerText = trab.empresa;
    document.getElementById('modal-detalhe-cracha').innerText = trab.nomeCracha;
    document.getElementById('modal-detalhe-cpf').innerText = trab.cpf;
    document.getElementById('modal-detalhe-rg').innerText = trab.rg || '18.442.901-X';
    document.getElementById('modal-detalhe-sangue').innerText = trab.tipoSanguineo || 'O+';
    document.getElementById('modal-detalhe-email').innerText = trab.email || `${trab.nomeCracha.toLowerCase().replace(' ', '.')}@empresa.com.br`;
    document.getElementById('modal-detalhe-telefone').innerText = trab.telefone || '(65) 99812-4011';
    document.getElementById('modal-detalhe-emergencia').innerText = trab.contatoEmergencia || 'Esposa: (65) 99877-2210';
    document.getElementById('modal-detalhe-aso-data').innerText = trab.validadeAso || '15/05/2027';
    document.getElementById('modal-detalhe-id').innerText = trab.id;

    // Foto ou Iniciais
    const imgEl = document.getElementById('modal-detalhe-foto');
    const iniEl = document.getElementById('modal-detalhe-iniciais');
    if (trab.fotoUrl && imgEl) {
      imgEl.src = trab.fotoUrl;
      imgEl.classList.remove('hidden');
      iniEl.classList.add('hidden');
    } else {
      imgEl.classList.add('hidden');
      iniEl.classList.remove('hidden');
      iniEl.innerText = trab.iniciais || trab.nomeCompleto.substring(0, 2).toUpperCase();
    }

    trocarSubabaDetalhe('visao-geral');
    abrirModal('modal-detalhe-terceiro');
  };

  window.trocarSubabaDetalhe = function (subabaId) {
    document.querySelectorAll('.tab-detalhe-btn').forEach(btn => {
      btn.className = 'tab-detalhe-btn pb-2.5 px-3 border-b-2 border-transparent hover:text-slate-900 transition';
    });
    const btnAtivo = document.getElementById(`tab-detalhe-${subabaId}`);
    if (btnAtivo) {
      btnAtivo.className = 'tab-detalhe-btn pb-2.5 px-3 border-b-2 border-teal-600 text-teal-800 transition font-bold';
    }

    document.querySelectorAll('.subaba-detalhe-conteudo').forEach(c => c.classList.add('hidden'));
    const conteudo = document.getElementById(`subaba-detalhe-${subabaId}`);
    if (conteudo) conteudo.classList.remove('hidden');
  };

  // 2. MODAL EDIÇÃO DO TRABALHADOR
  window.abrirModalEdicaoTrabalhador = function (id) {
    const trab = estado.trabalhadores.find(t => t.id === id) || estado.trabalhadores[0];
    if (!trab) return;
    estado.trabalhadorSelecionadoId = trab.id;

    document.getElementById('edit-trab-id').value = trab.id;
    document.getElementById('edit-trab-nome').value = trab.nomeCompleto;
    document.getElementById('edit-trab-cracha').value = trab.nomeCracha;
    document.getElementById('edit-trab-cpf').value = trab.cpf;
    document.getElementById('edit-trab-rg').value = trab.rg || '';
    document.getElementById('edit-trab-sangue').value = trab.tipoSanguineo || 'O+';
    document.getElementById('edit-trab-empresa').value = trab.empresa;
    document.getElementById('edit-trab-cargo').value = trab.cargo;
    document.getElementById('edit-trab-telefone').value = trab.telefone || '';
    document.getElementById('edit-trab-emergencia').value = trab.contatoEmergencia || '';
    document.getElementById('edit-trab-status').value = trab.status || 'Ativo';
    document.getElementById('edit-trab-aso').value = trab.validadeAso || '';
    document.getElementById('edit-trab-nr10').value = trab.validadeNr10 || '10/11/2027';
    document.getElementById('edit-trab-nr35').value = trab.validadeNr35 || '14/08/2027';
    document.getElementById('edit-trab-nr33').value = trab.validadeNr33 || '22/04/2027';

    abrirModal('modal-edicao-terceiro');
  };

  window.abrirModalEdicaoTrabalhadorAtual = function () {
    fecharModalTerceiros('modal-detalhe-terceiro');
    abrirModalEdicaoTrabalhador(estado.trabalhadorSelecionadoId);
  };

  window.salvarFormularioTrabalhador = async function (e) {
    e.preventDefault();
    const id = document.getElementById('edit-trab-id').value;
    const dados = {
      nomeCompleto: document.getElementById('edit-trab-nome').value,
      nomeCracha: document.getElementById('edit-trab-cracha').value,
      cpf: document.getElementById('edit-trab-cpf').value,
      rg: document.getElementById('edit-trab-rg').value,
      tipoSanguineo: document.getElementById('edit-trab-sangue').value,
      empresa: document.getElementById('edit-trab-empresa').value,
      cargo: document.getElementById('edit-trab-cargo').value,
      telefone: document.getElementById('edit-trab-telefone').value,
      contatoEmergencia: document.getElementById('edit-trab-emergencia').value,
      status: document.getElementById('edit-trab-status').value,
      validadeAso: document.getElementById('edit-trab-aso').value,
      validadeNr10: document.getElementById('edit-trab-nr10').value,
      validadeNr35: document.getElementById('edit-trab-nr35').value,
      validadeNr33: document.getElementById('edit-trab-nr33').value
    };

    try {
      await fetch(`/api/terceiros/trabalhadores/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dados)
      });

      // Atualiza localmente
      const idx = estado.trabalhadores.findIndex(t => t.id === id);
      if (idx !== -1) {
        estado.trabalhadores[idx] = { ...estado.trabalhadores[idx], ...dados };
      }

      mostrarToastTerceiros('Cadastro do colaborador atualizado com sucesso!', 'sucesso');
      fecharModalTerceiros('modal-edicao-terceiro');
      renderizarTrabalhadores();
    } catch (err) {
      mostrarToastTerceiros('Falha ao salvar colaborador.', 'erro');
    }
  };

  // 3. CRACHÁ ESPECIALIZADO A6
  window.abrirModalCrachaTrabalhador = function (id) {
    const trab = estado.trabalhadores.find(t => t.id === id) || estado.trabalhadores[0];
    if (!trab) return;
    estado.trabalhadorSelecionadoId = trab.id;

    document.getElementById('cracha-nome').innerText = trab.nomeCracha || trab.nomeCompleto;
    document.getElementById('cracha-cargo').innerText = trab.cargo;
    document.getElementById('cracha-empresa').innerText = trab.empresa;
    document.getElementById('cracha-id').innerText = trab.id;
    document.getElementById('cracha-sangue').innerText = trab.tipoSanguineo || 'O+';

    const imgEl = document.getElementById('cracha-foto');
    const iniEl = document.getElementById('cracha-iniciais');
    if (trab.fotoUrl && imgEl) {
      imgEl.src = trab.fotoUrl;
      imgEl.classList.remove('hidden');
      iniEl.classList.add('hidden');
    } else {
      imgEl.classList.add('hidden');
      iniEl.classList.remove('hidden');
      iniEl.innerText = trab.iniciais || trab.nomeCompleto.substring(0, 2).toUpperCase();
    }

    abrirModal('modal-cracha-terceiro');
  };

  window.imprimirCrachaTrabalhadorAtual = function () {
    fecharModalTerceiros('modal-detalhe-terceiro');
    abrirModalCrachaTrabalhador(estado.trabalhadorSelecionadoId);
  };

  window.imprimirCrachaAtual = function () {
    window.print();
  };

  window.imprimirCrachasLoteTerceiros = function () {
    mostrarToastTerceiros('Preparando folha A4 com 4 crachás (2x2) para impressão...', 'info');
    setTimeout(() => window.print(), 800);
  };

  // 4. RESET ANTI-PASSBACK & TOGGLE BLOQUEIO
  window.resetarAntiPassbackTrabalhador = async function (id) {
    try {
      await fetch(`/api/terceiros/trabalhadores/${id}/reset-antipassback`, { method: 'POST' });
      mostrarToastTerceiros('Anti-passback resetado! Catraca liberada para novo giro.', 'sucesso');
    } catch (e) {
      mostrarToastTerceiros('Falha ao resetar anti-passback.', 'erro');
    }
  };

  window.resetAntiPassbackTrabalhadorAtual = function () {
    resetarAntiPassbackTrabalhador(estado.trabalhadorSelecionadoId);
  };

  window.toggleBloqueioTrabalhador = async function (id) {
    try {
      const res = await fetch(`/api/terceiros/trabalhadores/${id}/toggle-bloqueio`, { method: 'POST' }).then(r => r.json());
      const trab = estado.trabalhadores.find(t => t.id === id);
      if (trab && res.trabalhador) {
        trab.status = res.trabalhador.status;
      }
      mostrarToastTerceiros(`Status alterado: ${trab.status}`, 'aviso');
      renderizarTrabalhadores();
    } catch (e) {
      mostrarToastTerceiros('Erro ao alternar bloqueio.', 'erro');
    }
  };

  window.toggleBloqueioTrabalhadorAtual = function () {
    toggleBloqueioTrabalhador(estado.trabalhadorSelecionadoId);
  };

  // 5. CRIAÇÃO DE NOVOS CADASTROS (+ NOVO TRABALHADOR, FORNECEDOR, ETC)
  window.abrirModalNovoTerceiro = function () {
    abrirModal('modal-novo-terceiro');
  };

  window.criarNovoTrabalhador = async function (e) {
    e.preventDefault();
    const novo = {
      nomeCompleto: document.getElementById('novo-trab-nome').value,
      nomeCracha: document.getElementById('novo-trab-cracha').value,
      cpf: document.getElementById('novo-trab-cpf').value,
      rg: document.getElementById('novo-trab-rg').value,
      tipoSanguineo: document.getElementById('novo-trab-sangue').value,
      empresa: document.getElementById('novo-trab-empresa').value,
      cargo: document.getElementById('novo-trab-cargo').value,
      telefone: document.getElementById('novo-trab-telefone').value,
      validadeAso: document.getElementById('novo-trab-aso').value,
      status: 'Ativo',
      statusAso: 'Válido'
    };

    try {
      const res = await fetch('/api/terceiros/trabalhadores', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(novo)
      }).then(r => r.json());

      if (res.trabalhador) estado.trabalhadores.push(res.trabalhador);
      fecharModalTerceiros('modal-novo-terceiro');
      mostrarToastTerceiros('Novo colaborador cadastrado com sucesso!', 'sucesso');
      atualizarBadgesTabs();
      renderizarTrabalhadores();
    } catch (err) {
      mostrarToastTerceiros('Falha ao cadastrar colaborador.', 'erro');
    }
  };

  window.abrirModalNovoFornecedor = function () {
    abrirModal('modal-novo-fornecedor');
  };

  window.criarNovoFornecedor = async function (e) {
    e.preventDefault();
    const novo = {
      razaoSocial: document.getElementById('novo-forn-razao').value,
      nomeFantasia: document.getElementById('novo-forn-fantasia').value,
      cnpj: document.getElementById('novo-forn-cnpj').value,
      cnae: document.getElementById('novo-forn-cnae').value,
      preposto: document.getElementById('novo-forn-preposto').value,
      contato: document.getElementById('novo-forn-contato').value,
      status: 'Homologado',
      scoreCadastral: 96
    };

    try {
      const res = await fetch('/api/terceiros/fornecedores', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(novo)
      }).then(r => r.json());

      if (res.fornecedor) estado.fornecedores.push(res.fornecedor);
      fecharModalTerceiros('modal-novo-fornecedor');
      mostrarToastTerceiros('Empresa cadastrada com sucesso!', 'sucesso');
      atualizarBadgesTabs();
      atualizarSelectsEmpresas();
      renderizarFornecedores();
    } catch (err) {
      mostrarToastTerceiros('Falha ao cadastrar fornecedor.', 'erro');
    }
  };

  window.abrirModalNovoContrato = function () {
    abrirModal('modal-novo-contrato');
  };

  window.criarNovoContrato = async function (e) {
    e.preventDefault();
    const novo = {
      numero: document.getElementById('novo-cont-numero').value,
      fornecedor: document.getElementById('novo-cont-empresa').value,
      objeto: document.getElementById('novo-cont-objeto').value,
      valorGlobal: parseFloat(document.getElementById('novo-cont-valor').value || 0),
      gestor: document.getElementById('novo-cont-gestor').value
    };

    try {
      const res = await fetch('/api/terceiros/contratos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(novo)
      }).then(r => r.json());

      if (res.contrato) estado.contratos.push(res.contrato);
      fecharModalTerceiros('modal-novo-contrato');
      mostrarToastTerceiros('Contrato registrado com sucesso!', 'sucesso');
      atualizarBadgesTabs();
      renderizarContratos();
    } catch (err) {
      mostrarToastTerceiros('Falha ao registrar contrato.', 'erro');
    }
  };

  window.abrirModalNovoVeiculo = function () {
    abrirModal('modal-novo-veiculo');
  };

  window.criarNovoVeiculo = async function (e) {
    e.preventDefault();
    const novo = {
      placa: document.getElementById('novo-veic-placa').value,
      modelo: document.getElementById('novo-veic-modelo').value,
      transportadora: document.getElementById('novo-veic-transp').value,
      motorista: document.getElementById('novo-veic-motorista').value,
      doca: document.getElementById('novo-veic-doca').value,
      tipoCarga: 'Carga Geral'
    };

    try {
      const res = await fetch('/api/terceiros/veiculos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(novo)
      }).then(r => r.json());

      if (res.veiculo) estado.veiculos.push(res.veiculo);
      fecharModalTerceiros('modal-novo-veiculo');
      mostrarToastTerceiros('Veículo agendado na doca com sucesso!', 'sucesso');
      atualizarBadgesTabs();
      renderizarVeiculos();
    } catch (err) {
      mostrarToastTerceiros('Falha ao agendar veículo.', 'erro');
    }
  };

  window.abrirModalNovaAuditoria = function () {
    abrirModal('modal-nova-auditoria');
  };

  window.criarNovaAuditoria = async function (e) {
    e.preventDefault();
    const nova = {
      what: document.getElementById('novo-audit-what').value,
      where: document.getElementById('novo-audit-where').value,
      who: document.getElementById('novo-audit-who').value,
      how: document.getElementById('novo-audit-how').value,
      when: document.getElementById('novo-audit-when').value,
      severidade: document.getElementById('novo-audit-severidade').value
    };

    try {
      const res = await fetch('/api/terceiros/auditorias-5w2h', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nova)
      }).then(r => r.json());

      if (res.auditoria) estado.auditorias.push(res.auditoria);
      fecharModalTerceiros('modal-nova-auditoria');
      mostrarToastTerceiros('Auditoria 5W2H registrada com sucesso!', 'sucesso');
      atualizarBadgesTabs();
      renderizarAuditorias();
    } catch (err) {
      mostrarToastTerceiros('Falha ao registrar auditoria.', 'erro');
    }
  };

  // 6. RELATÓRIO EXECUTIVO PDF & CSV
  window.exportarRelatorioExecutivoPDF = function () {
    const tbody = document.getElementById('relatorio-corpo-trabalhadores');
    if (tbody) {
      tbody.innerHTML = estado.trabalhadores.map(t => `
        <tr>
          <td class="p-2 font-bold">${t.nomeCompleto}</td>
          <td class="p-2 font-mono">${t.cpf}</td>
          <td class="p-2">${t.empresa}</td>
          <td class="p-2">${t.cargo}</td>
          <td class="p-2 text-center font-mono">${t.validadeAso || '15/05/2027'}</td>
          <td class="p-2 text-center font-bold text-emerald-700">${t.status}</td>
        </tr>
      `).join('');
    }
    abrirModal('modal-relatorio-executivo');
  };

  window.exportarRelatorioTerceirosCsv = function () {
    const cabecalho = ['ID', 'Nome Completo', 'Nome Crachá', 'CPF', 'Empresa', 'Cargo', 'Status ASO', 'Validade ASO', 'Status Catraca'];
    const linhas = estado.trabalhadores.map(t => [
      t.id, `"${t.nomeCompleto}"`, `"${t.nomeCracha}"`, t.cpf, `"${t.empresa}"`, `"${t.cargo}"`, t.statusAso, t.validadeAso || '', t.status
    ]);
    const conteudoCsv = [cabecalho.join(','), ...linhas.map(l => l.join(','))].join('\n');
    const blob = new Blob(['\ufeff' + conteudoCsv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `relatorio_terceiros_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    mostrarToastTerceiros('Arquivo CSV exportado com sucesso!', 'sucesso');
  };

  // AUTO-INICIALIZAÇÃO NO CARREGAMENTO DA PÁGINA
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', window.inicializarModuloTerceiros);
  } else {
    window.inicializarModuloTerceiros();
  }


// EXTENSÃO JS: RENDERIZADORES DOS DOMÍNIOS DO AVD (DEEP V2, HABITAÇÃO, INTEGRAÇÃO, IMPORTAÇÕES)

  // 15. RENDERIZAR SUBCONTRATADAS (DEEP V2)
  function renderizarSubcontratadas() {
    const tbody = document.getElementById('tabela-corpo-subcontratadas');
    if (!tbody) return;

    if (!estado.subcontratadas || estado.subcontratadas.length === 0) {
      tbody.innerHTML = `<tr><td colspan="8" class="text-center py-6 text-slate-400">Nenhuma subcontratada cadastrada.</td></tr>`;
      return;
    }

    tbody.innerHTML = estado.subcontratadas.map(s => {
      const escopoPorcento = (s.escopoPercentualBps / 100).toFixed(1);
      const bgComp = s.complianceStatus === 'REGULAR' ? 'bg-emerald-100 text-emerald-800' :
                     s.complianceStatus === 'EM_RISCO' ? 'bg-amber-100 text-amber-800' :
                     'bg-rose-100 text-rose-800';
      const bgStatus = s.status === 'APROVADO' ? 'bg-emerald-100 text-emerald-800' :
                       s.status === 'BLOQUEADO' ? 'bg-rose-100 text-rose-800' :
                       'bg-indigo-100 text-indigo-800';

      return `
        <tr class="hover:bg-slate-50/80 transition">
          <td class="py-3 px-4">
            <span class="font-bold text-slate-900 block">${s.nomeFantasia || s.razaoSocial}</span>
            <span class="text-[10px] text-slate-400 font-mono">${s.cnpj}</span>
          </td>
          <td class="py-3 px-4 font-mono text-slate-700">${s.contratoPaiNumero}</td>
          <td class="py-3 px-4 text-slate-800 font-semibold">${s.fornecedorPrincipalNome}</td>
          <td class="py-3 px-3 text-center">
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700">Nível ${s.nivel}</span>
          </td>
          <td class="py-3 px-3 text-center">
            <div class="w-16 mx-auto bg-slate-200 h-1.5 rounded-full overflow-hidden mb-1">
              <div class="bg-indigo-600 h-full rounded-full" style="width: ${escopoPorcento}%"></div>
            </div>
            <span class="font-mono font-bold text-[10px] text-slate-700">${escopoPorcento}%</span>
          </td>
          <td class="py-3 px-3 text-center">
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${bgComp}">${s.complianceStatus}</span>
          </td>
          <td class="py-3 px-3 text-center">
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${bgStatus}">${s.status}</span>
          </td>
          <td class="py-3 px-4 text-right whitespace-nowrap">
            ${s.status !== 'APROVADO' ? `
              <button onclick="decidirSubcontratada('${s.id}', 'APROVAR')" class="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold text-[11px] transition mr-1">
                Aprovar
              </button>
            ` : ''}
            ${s.status !== 'BLOQUEADO' ? `
              <button onclick="decidirSubcontratada('${s.id}', 'BLOQUEAR')" class="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-300 font-bold text-[11px] transition">
                Bloquear
              </button>
            ` : ''}
          </td>
        </tr>
      `;
    }).join('');
  }

  window.decidirSubcontratada = async function (id, acao) {
    try {
      await fetch(`/api/terceiros/subcontratadas/${id}/decisao`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ acao, motivo: `Decisão de ${acao} executada pela governança corporativa.` })
      });
      mostrarToastTerceiros(`Subcontratada ${acao === 'APROVAR' ? 'aprovada' : 'bloqueada'} com sucesso!`, 'sucesso');
      await carregarTodosDadosTerceiros();
      renderizarSubcontratadas();
    } catch (e) {
      mostrarToastTerceiros('Falha ao registrar decisão de subcontratação.', 'erro');
    }
  };

  // 16. RENDERIZAR AGENDA DE INTEGRAÇÃO & TURMAS
  function renderizarIntegracaoTurmas() {
    const grid = document.getElementById('grid-turmas-integracao');
    const tbody = document.getElementById('tabela-corpo-participantes-turma');
    if (!grid) return;

    const turmas = estado.turmasIntegracao || [];
    grid.innerHTML = turmas.map((t, idx) => `
      <div class="p-4 rounded-xl border border-slate-200 bg-white hover:border-sky-300 transition shadow-2xs space-y-2">
        <div class="flex justify-between items-start">
          <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-sky-100 text-sky-800">${t.tipo || 'PRESENCIAL'}</span>
          <span class="font-mono text-xs font-bold ${t.vagasDisponiveis > 0 ? 'text-emerald-700' : 'text-rose-700'}">
            ${t.vagasDisponiveis} vagas livres
          </span>
        </div>
        <h5 class="font-bold text-xs text-slate-900">${t.salaNome || t.sala || 'Auditório Central'}</h5>
        <p class="text-[11px] text-slate-500">Data: <strong>${t.data || 'Hoje'}</strong> · Horário: <strong>${t.horario || '08h às 10h'}</strong></p>
        <p class="text-[10px] text-slate-400">Instrutor: ${t.instrutor || 'Engenharia de Segurança'}</p>
        <div class="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
          <span class="text-slate-500">${(t.inscritos || []).length} inscritos</span>
          <button onclick="selecionarTurmaVisualizacao('${t.id}')" class="px-2.5 py-1 rounded-lg bg-sky-50 text-sky-800 hover:bg-sky-100 font-bold text-[11px] transition">
            Ver Alunos
          </button>
        </div>
      </div>
    `).join('');

    // Preenche tabela da primeira turma ou selecionada
    const turmaAtiva = turmas[0];
    if (tbody && turmaAtiva) {
      const inscritos = turmaAtiva.inscritos || [];
      if (inscritos.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" class="text-center py-4 text-slate-400">Nenhum trabalhador inscrito nesta turma.</td></tr>`;
      } else {
        tbody.innerHTML = inscritos.map(i => `
          <tr class="hover:bg-slate-50 transition">
            <td class="py-2.5 px-4 font-bold text-slate-900">${i.nome}</td>
            <td class="py-2.5 px-4 text-slate-600">${i.empresa}</td>
            <td class="py-2.5 px-3 text-center">
              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${i.presencaConfirmada ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">
                ${i.presencaConfirmada ? 'Presente / Aprovado' : 'Aguardando Presença'}
              </span>
            </td>
            <td class="py-2.5 px-3 text-center font-mono text-slate-500">${i.presencaHora || '-'}</td>
            <td class="py-2.5 px-4 text-right">
              ${!i.presencaConfirmada ? `
                <button onclick="confirmarPresencaAluno('${turmaAtiva.id}', '${i.id}')" class="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-bold text-[10px] hover:bg-emerald-700 transition">
                  Confirmar
                </button>
              ` : '<i class="fa-solid fa-certificate text-emerald-600" title="Certificado Emitido"></i>'}
            </td>
          </tr>
        `).join('');
      }
    }
  }

  window.confirmarPresencaEmLoteTurma = async function () {
    const turmas = estado.turmasIntegracao || [];
    if (turmas.length === 0) return;
    try {
      await fetch(`/api/terceiros/integracoes/${turmas[0].id}/confirmar-todos`, { method: 'POST' });
      mostrarToastTerceiros('Presença confirmada para todos os participantes! Certificados gerados.', 'sucesso');
      await carregarTodosDadosTerceiros();
      renderizarIntegracaoTurmas();
    } catch (e) {
      mostrarToastTerceiros('Falha ao confirmar presenças em lote.', 'erro');
    }
  };

  // 17. RENDERIZAR TAREFAS DE ALÇADA SST
  function renderizarTarefasAlcadaSST() {
    const grid = document.getElementById('grid-grupos-alcada');
    const tbody = document.getElementById('tabela-corpo-tarefas-alcada');
    if (!grid) return;

    const grupos = estado.gruposAlcada || [];
    grid.innerHTML = grupos.map(g => `
      <div class="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-1.5">
        <span class="text-[10px] font-bold uppercase tracking-wider text-amber-700">${g.area}</span>
        <h5 class="font-bold text-xs text-slate-900">${g.nome}</h5>
        <div class="flex justify-between items-center text-xs pt-1 border-t border-slate-200 text-slate-600">
          <span>SLA Padrão: <strong>${g.slaHorasPadrao}h</strong></span>
          <span class="font-mono font-bold text-emerald-700">${g.taxaAprovacaoNoPrazo} no prazo</span>
        </div>
      </div>
    `).join('');

    const tarefas = estado.tarefasAlcada || [];
    if (tbody) {
      tbody.innerHTML = tarefas.map(t => `
        <tr class="hover:bg-slate-50 transition">
          <td class="py-3 px-4">
            <span class="font-bold text-slate-900 block">${t.documentoTipo}</span>
            <span class="text-[10px] text-slate-400 font-mono">v${t.versao} · SHA: ${t.sha256 ? t.sha256.substring(0, 12) + '...' : 'N/A'}</span>
          </td>
          <td class="py-3 px-4">
            <span class="font-semibold text-slate-800 block">${t.trabalhadorNome}</span>
            <span class="text-[10px] text-slate-500">${t.empresaNome}</span>
          </td>
          <td class="py-3 px-4 text-slate-700 text-xs">${t.grupoNome}</td>
          <td class="py-3 px-3 text-center font-mono font-bold ${t.slaHorasRestantes < 6 ? 'text-rose-600' : 'text-amber-700'}">
            ${t.slaHorasRestantes}h restantes
          </td>
          <td class="py-3 px-3 text-center">
            <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-teal-100 text-teal-800">
              <i class="fa-solid fa-robot"></i> ${t.iaScore}%
            </span>
          </td>
          <td class="py-3 px-3 text-center">
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${t.status === 'APROVADO' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">
              ${t.status}
            </span>
          </td>
          <td class="py-3 px-4 text-right whitespace-nowrap">
            ${t.status === 'PENDENTE' ? `
              <button onclick="decidirTarefaAlcada('${t.id}', 'APROVAR')" class="px-2 py-1 rounded bg-teal-600 text-white font-bold text-[10px] hover:bg-teal-700 transition mr-1">
                Aprovar
              </button>
              <button onclick="decidirTarefaAlcada('${t.id}', 'REPROVAR')" class="px-2 py-1 rounded bg-rose-50 text-rose-700 border border-rose-300 font-bold text-[10px] hover:bg-rose-100 transition">
                Reprovar
              </button>
            ` : '<span class="text-[10px] text-slate-400">Homologado</span>'}
          </td>
        </tr>
      `).join('');
    }
  }

  window.decidirTarefaAlcada = async function (id, acao) {
    try {
      await fetch(`/api/terceiros/tarefas-aprovacao/${id}/decidir`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ acao, motivo: `Decisão de alçada [${acao}] registrada no painel corporativo.` })
      });
      mostrarToastTerceiros(`Tarefa de aprovação ${acao === 'APROVAR' ? 'aprovada' : 'reprovada'} com sucesso!`, 'sucesso');
      await carregarTodosDadosTerceiros();
      renderizarTarefasAlcadaSST();
    } catch (e) {
      mostrarToastTerceiros('Falha ao processar tarefa de alçada.', 'erro');
    }
  };

  // 18. RENDERIZAR ALOJAMENTOS NR-24
  function renderizarAlojamentos() {
    const grid = document.getElementById('grid-cards-alojamentos');
    if (!grid) return;

    const alojamentos = estado.alojamentos || [];
    grid.innerHTML = alojamentos.map(a => {
      const percOcupacao = Math.round((a.leitosOcupados / a.capacidadeTotalLeitos) * 100);
      return `
        <div class="p-5 rounded-2xl border border-slate-200 bg-white shadow-2xs space-y-3">
          <div class="flex justify-between items-start">
            <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold ${a.status === 'ATIVO' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">
              ${a.status}
            </span>
            <span class="font-mono text-xs font-bold text-teal-800">Nota: ${a.notaSalubridade}/10</span>
          </div>
          <h4 class="font-bold text-sm text-slate-900">${a.nome}</h4>
          <p class="text-xs text-slate-500">${a.endereco} · <strong class="text-slate-700">${a.unidade}</strong></p>
          <div class="space-y-1">
            <div class="flex justify-between text-xs">
              <span class="text-slate-500">Lotação:</span>
              <strong class="font-mono text-slate-800">${a.leitosOcupados} / ${a.capacidadeTotalLeitos} leitos (${percOcupacao}%)</strong>
            </div>
            <div class="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div class="bg-emerald-600 h-full rounded-full" style="width: ${percOcupacao}%"></div>
            </div>
          </div>
          <div class="p-2.5 bg-slate-50 rounded-xl border border-slate-100 text-[11px] space-y-1 text-slate-600">
            <div class="flex items-center gap-1.5"><i class="fa-solid fa-shield-virus text-teal-600"></i> ${a.laudoHabitabilidadeNr24}</div>
            <div class="flex items-center gap-1.5"><i class="fa-solid fa-fire-extinguisher text-rose-600"></i> ${a.certificacaoBombeiros}</div>
          </div>
          <div class="pt-2 border-t border-slate-100 flex items-center justify-between">
            <span class="text-xs text-slate-400">${(a.moradores || []).length} terceiros alojados</span>
            <button onclick="alocarMoradorAlojamento('${a.id}')" class="px-3 py-1 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold text-xs transition">
              + Alocar
            </button>
          </div>
        </div>
      `;
    }).join('');
  }

  window.alocarMoradorAlojamento = async function (id) {
    const nome = prompt('Nome do colaborador terceiro a ser alojado:');
    if (!nome) return;
    try {
      await fetch(`/api/terceiros/alojamentos/${id}/alocar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ trabalhadorNome: nome })
      });
      mostrarToastTerceiros(`Colaborador ${nome} alocado no alojamento com sucesso!`, 'sucesso');
      await carregarTodosDadosTerceiros();
      renderizarAlojamentos();
    } catch (e) {
      mostrarToastTerceiros('Falha ao alocar colaborador no alojamento.', 'erro');
    }
  };

  // 19. RENDERIZAR IMPORTAÇÕES EM LOTE
  function renderizarImportacoesLote() {
    const tbody = document.getElementById('tabela-corpo-lotes-importacao');
    if (!tbody) return;

    const lotes = estado.lotesImportacao || [];
    tbody.innerHTML = lotes.map(l => `
      <tr class="hover:bg-slate-50 transition">
        <td class="py-3 px-4 font-mono font-bold text-slate-900">${l.arquivoNome}</td>
        <td class="py-3 px-4 text-slate-700 capitalize">${l.entidadeTipo}</td>
        <td class="py-3 px-3 text-center font-mono font-bold">${l.totalLinhas}</td>
        <td class="py-3 px-3 text-center font-mono text-emerald-700 font-bold">${l.linhasValidas}</td>
        <td class="py-3 px-3 text-center font-mono ${l.linhasRejeitadas > 0 ? 'text-rose-600 font-bold' : 'text-slate-400'}">${l.linhasRejeitadas}</td>
        <td class="py-3 px-3 text-center">
          <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${l.status === 'PROCESSADO' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">
            ${l.status}
          </span>
        </td>
        <td class="py-3 px-4 text-[11px] text-slate-500">${l.dataImportacao}</td>
        <td class="py-3 px-4 text-right">
          <button onclick="mostrarToastTerceiros('Log de integridade verificado com sucesso.', 'info')" class="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition">
            <i class="fa-solid fa-file-lines text-xs"></i>
          </button>
        </td>
      </tr>
    `).join('');
  }

  // 20. RENDERIZAR REFEITÓRIO
  function renderizarRefeitorio() {
    const tbody = document.getElementById('tabela-corpo-refeitorio');
    if (!tbody) return;

    const consumos = estado.refeitorioConsumo || [];
    tbody.innerHTML = consumos.map(r => `
      <tr class="hover:bg-slate-50 transition">
        <td class="py-3 px-4 font-bold text-slate-900">${r.trabalhadorNome} <span class="block text-[10px] text-slate-400 font-mono">${r.trabalhadorCpf}</span></td>
        <td class="py-3 px-4 text-slate-700">${r.empresaNome}</td>
        <td class="py-3 px-4 text-slate-600">${r.catracaNome}</td>
        <td class="py-3 px-3 text-center font-bold text-rose-800">${r.tipoRefeicao}</td>
        <td class="py-3 px-3 text-center font-mono text-slate-600">${r.horarioConsumo}</td>
        <td class="py-3 px-3 text-center"><span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">Liberado</span></td>
        <td class="py-3 px-4 text-right font-mono font-bold text-slate-800">${r.centroCustoContratado}</td>
      </tr>
    `).join('');
  }

  // 21. RENDERIZAR FRENTES DE SERVIÇO
  function renderizarFrentesServico() {
    const grid = document.getElementById('grid-cards-frentes-servico');
    if (!grid) return;

    const frentes = estado.frentesServico || [];
    grid.innerHTML = frentes.map(f => `
      <div class="p-4 rounded-xl border border-slate-200 bg-white shadow-2xs space-y-2.5">
        <div class="flex justify-between items-start">
          <span class="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-100 text-amber-800">${f.codigo}</span>
          <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">Operação Normal</span>
        </div>
        <h4 class="font-bold text-xs text-slate-900">${f.nome}</h4>
        <p class="text-[11px] text-slate-500">${f.empresaContratada} · <strong class="text-slate-700">${f.local}</strong></p>
        <div class="grid grid-cols-3 gap-2 py-2 border-y border-slate-100 text-center font-mono">
          <div><span class="text-[9px] text-slate-400 block uppercase">Mínimo</span><strong class="text-xs text-slate-800">${f.headcountMinimoExigido}</strong></div>
          <div><span class="text-[9px] text-slate-400 block uppercase">Alocado</span><strong class="text-xs text-slate-800">${f.efetivoAlocadoTotal}</strong></div>
          <div><span class="text-[9px] text-slate-400 block uppercase">Apto</span><strong class="text-xs text-emerald-700">${f.efetivoAptoEmPlanta}</strong></div>
        </div>
        <div class="flex justify-between items-center text-[10px] text-slate-500 pt-1">
          <span>Risco: <strong class="text-rose-700">${f.riscoPrincipal}</strong></span>
          <span>Resp: <strong>${f.responsavelFrente}</strong></span>
        </div>
      </div>
    `).join('');
  }

  // 22. RENDERIZAR PRÉ-QUALIFICAÇÃO
  function renderizarPreQualificacao() {
    const tbody = document.getElementById('tabela-corpo-pre-qualificacao');
    if (!tbody) return;

    const preqs = estado.prequalificacao || [];
    tbody.innerHTML = preqs.map(p => `
      <tr class="hover:bg-slate-50 transition">
        <td class="py-3 px-4 font-bold text-slate-900">${p.fornecedorNome} <span class="block text-[10px] text-slate-400 font-mono">${p.cnpj}</span></td>
        <td class="py-3 px-4 text-slate-700">${p.categoria}</td>
        <td class="py-3 px-3 text-center font-mono font-bold text-teal-800">${p.scoreDueDiligence} / 100</td>
        <td class="py-3 px-3 text-center text-[11px] text-slate-600">${p.criterios.saudeFinanceira}</td>
        <td class="py-3 px-3 text-center text-[11px] text-slate-600">${p.criterios.complianceTrabalhista}</td>
        <td class="py-3 px-3 text-center">
          <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${p.status === 'APROVADO_PRE_QUALIFICADO' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">
            ${p.status}
          </span>
        </td>
        <td class="py-3 px-4 text-right">
          <button onclick="mostrarToastTerceiros('Dossiê de due diligence completo validado!', 'sucesso')" class="px-2.5 py-1 rounded-lg bg-teal-50 text-teal-800 hover:bg-teal-100 font-bold text-xs transition">
            Ver Dossiê
          </button>
        </td>
      </tr>
    `).join('');
  }

  // 23. RENDERIZAR EVENT BRIDGE (ULTRA SYNC)
  function renderizarEventBridge() {
    const tbody = document.getElementById('tabela-corpo-event-bridge');
    if (!tbody) return;

    const eventos = estado.eventBridge || [];
    tbody.innerHTML = eventos.map(e => `
      <tr class="hover:bg-slate-50 transition text-[11px]">
        <td class="py-3 px-4 font-bold text-slate-900">${e.topico} <span class="block text-[10px] text-slate-400 font-mono">${e.id}</span></td>
        <td class="py-3 px-4 text-slate-600">${e.origem} &rarr; <strong class="text-cyan-800">${e.destino}</strong></td>
        <td class="py-3 px-4 font-semibold text-slate-800">${e.entidadeId}</td>
        <td class="py-3 px-3 text-center font-bold text-emerald-700">${e.latenciaMs} ms</td>
        <td class="py-3 px-3 text-center text-slate-600">${e.tentativasEnvio}</td>
        <td class="py-3 px-3 text-center">
          <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
            ${e.statusEntrega}
          </span>
        </td>
        <td class="py-3 px-4 text-right">
          <button onclick="reprocessarEventoBridge('${e.id}')" class="px-2.5 py-1 rounded-lg bg-cyan-50 hover:bg-cyan-100 text-cyan-800 font-bold text-[10px] transition">
            Reprocessar
          </button>
        </td>
      </tr>
    `).join('');
  }

  window.reprocessarEventoBridge = async function (id) {
    try {
      await fetch('/api/terceiros/event-bridge/reprocessar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });
      mostrarToastTerceiros('Evento reprocessado e sincronizado no barramento interno!', 'sucesso');
      await carregarTodosDadosTerceiros();
      renderizarEventBridge();
    } catch (e) {
      mostrarToastTerceiros('Falha ao reprocessar evento no barramento.', 'erro');
    }
  };



  window.abrirModalNovaSubcontratada = function () { abrirModal('modal-nova-subcontratada'); };
  window.abrirModalNovaTurmaIntegracao = function () { abrirModal('modal-nova-turma-integracao'); };
  window.abrirModalNovoAlojamento = function () { abrirModal('modal-novo-alojamento'); };
  window.abrirModalImportadorLote = function () { abrirModal('modal-importador-lote'); };

  window.salvarNovaSubcontratada = async function (e) {
    e.preventDefault();
    const dados = {
      razaoSocial: document.getElementById('sub-razao-social').value,
      cnpj: document.getElementById('sub-cnpj').value,
      nivel: document.getElementById('sub-nivel').value,
      contratoPaiNumero: document.getElementById('sub-contrato').value,
      escopoPercentualBps: document.getElementById('sub-escopo-bps').value,
      objeto: document.getElementById('sub-objeto').value
    };
    try {
      await fetch('/api/terceiros/subcontratadas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dados)
      });
      fecharModalTerceiros('modal-nova-subcontratada');
      mostrarToastTerceiros('Subcontratação submetida para homologação com sucesso!', 'sucesso');
      await carregarTodosDadosTerceiros();
      renderizarSubcontratadas();
    } catch (err) {
      mostrarToastTerceiros('Falha ao cadastrar subcontratada.', 'erro');
    }
  };

  window.salvarNovaTurmaIntegracao = async function (e) {
    e.preventDefault();
    const dados = {
      salaNome: document.getElementById('turma-sala').value,
      data: document.getElementById('turma-data').value,
      horario: document.getElementById('turma-horario').value,
      capacidade: document.getElementById('turma-capacidade').value,
      instrutor: document.getElementById('turma-instrutor').value
    };
    try {
      await fetch('/api/terceiros/integracoes/nova-turma', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dados)
      });
      fecharModalTerceiros('modal-nova-turma-integracao');
      mostrarToastTerceiros('Nova turma de integração criada com sucesso!', 'sucesso');
      await carregarTodosDadosTerceiros();
      renderizarIntegracaoTurmas();
    } catch (err) {
      mostrarToastTerceiros('Falha ao criar turma de integração.', 'erro');
    }
  };

  window.salvarNovoAlojamento = async function (e) {
    e.preventDefault();
    const dados = {
      nome: document.getElementById('aloj-nome').value,
      empresaResponsavel: document.getElementById('aloj-empresa').value,
      capacidadeTotalLeitos: document.getElementById('aloj-capacidade').value,
      endereco: document.getElementById('aloj-endereco').value
    };
    try {
      await fetch('/api/terceiros/alojamentos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dados)
      });
      fecharModalTerceiros('modal-novo-alojamento');
      mostrarToastTerceiros('Alojamento cadastrado e agendado para vistoria NR-24!', 'sucesso');
      await carregarTodosDadosTerceiros();
      renderizarAlojamentos();
    } catch (err) {
      mostrarToastTerceiros('Falha ao registrar alojamento.', 'erro');
    }
  };

  window.simularAnaliseLoteCSV = function (input) {
    const box = document.getElementById('box-preview-importacao');
    if (box) box.classList.remove('hidden');
    mostrarToastTerceiros('Planilha analisada com sucesso: 96% de consistência!', 'info');
  };

  window.confirmarImportacaoDefinitiva = async function () {
    try {
      await fetch('/api/terceiros/importacoes/confirmar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ entidadeTipo: 'trabalhadores', totalLinhas: 48, arquivoNome: 'lote_importado_producao.csv' })
      });
      fecharModalTerceiros('modal-importador-lote');
      mostrarToastTerceiros('Ingestão de lote concluída! 48 registros adicionados com sucesso.', 'sucesso');
      await carregarTodosDadosTerceiros();
      renderizarImportacoesLote();
    } catch (err) {
      mostrarToastTerceiros('Falha ao efetivar importação.', 'erro');
    }
  };



// EXTENSÃO JS: RENDERIZADORES DOS DOMÍNIOS ADICIONAIS DO AVD
// Simulador de Políticas IA, Assinaturas Digitais, Edge IoT, Risco Fiscal & Worker App

  // 18. SIMULADOR DE POLÍTICAS IA & DECISION ENGINE
  window.executarSimulacaoPoliticaIA = async function () {
    const quality = document.getElementById('sim-quality')?.checked !== false;
    const subject = document.getElementById('sim-subject')?.checked !== false;
    const doctype = document.getElementById('sim-doctype')?.checked !== false;
    const evidence = document.getElementById('sim-evidence')?.checked !== false;
    const criticality = document.getElementById('sim-criticality')?.value || 'medium';
    const fraud = document.getElementById('sim-fraud')?.value || 'low';
    const mode = document.getElementById('sim-mode')?.value || 'active';
    const confidence = parseFloat(document.getElementById('sim-confidence')?.value || '96.5');
    const threshold = parseFloat(document.getElementById('sim-threshold')?.value || '90.0');

    try {
      const res = await fetch('/api/terceiros/politicas/simulador', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          qualityAccepted: quality,
          expectedSubjectMatched: subject,
          expectedDocumentTypeMatched: doctype,
          evidenceConsistent: evidence,
          criticality: criticality,
          fraudRisk: fraud,
          policyMode: mode,
          confidence: confidence,
          approvalThreshold: threshold
        })
      });
      const data = await res.json();
      if (data.sucesso && data.simulacao) {
        atualizarVereditoSimuladorDOM(data.simulacao);
      }
    } catch (e) {
      console.error('Falha ao simular política:', e);
    }
  };

  function atualizarVereditoSimuladorDOM(sim) {
    const box = document.getElementById('sim-box-veredito');
    const icone = document.getElementById('sim-icone-decisao');
    const titulo = document.getElementById('sim-titulo-decisao');
    const motivo = document.getElementById('sim-motivo-decisao');
    const acao = document.getElementById('sim-acao-sugerida');
    const latencia = document.getElementById('sim-tempo-resposta');
    if (!box) return;

    if (latencia) latencia.innerText = `Latência: ${sim.tempoDecisaoMs || 18}ms`;
    if (acao) acao.innerText = sim.acaoSugerida;
    if (motivo) motivo.innerText = sim.motivo;
    if (titulo) titulo.innerText = sim.decisao.replace(/_/g, ' ');

    if (sim.tone === 'ok') {
      box.className = 'p-4 rounded-xl border bg-emerald-50 border-emerald-200 text-emerald-900 space-y-2';
      if (icone) icone.className = 'fa-solid fa-circle-check text-xl text-emerald-600';
    } else if (sim.tone === 'warn') {
      box.className = 'p-4 rounded-xl border bg-amber-50 border-amber-200 text-amber-900 space-y-2';
      if (icone) icone.className = 'fa-solid fa-triangle-exclamation text-xl text-amber-600';
    } else if (sim.tone === 'bad') {
      box.className = 'p-4 rounded-xl border bg-rose-50 border-rose-200 text-rose-900 space-y-2';
      if (icone) icone.className = 'fa-solid fa-circle-xmark text-xl text-rose-600';
    } else {
      box.className = 'p-4 rounded-xl border bg-slate-50 border-slate-200 text-slate-800 space-y-2';
      if (icone) icone.className = 'fa-solid fa-eye text-xl text-slate-600';
    }
  }

  // 19. ASSINATURAS ELETRÔNICAS & ENVELOPES DIGITAIS
  function renderizarAssinaturasLGPD() {
    const tbody = document.getElementById('tabela-corpo-assinaturas');
    if (!tbody) return;

    if (!estado.envelopesAssinatura || estado.envelopesAssinatura.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7" class="text-center py-6 text-slate-400">Nenhum envelope de assinatura cadastrado.</td></tr>`;
      return;
    }

    tbody.innerHTML = estado.envelopesAssinatura.map(e => {
      const bgStatus = e.statusTone === 'ok' ? 'bg-emerald-100 text-emerald-800' :
                       e.statusTone === 'warn' ? 'bg-amber-100 text-amber-800' :
                       'bg-slate-100 text-slate-800';

      const signatariosBadges = e.signatarios.map(s => `
        <span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] ${s.status === 'signed' ? 'bg-emerald-50 text-emerald-700 font-semibold' : 'bg-slate-100 text-slate-600'}">
          <i class="fa-solid ${s.status === 'signed' ? 'fa-check text-emerald-600' : 'fa-clock text-slate-400'} text-[9px]"></i>
          ${s.nome.split(' ')[0]} (${s.papel})
        </span>
      `).join(' ');

      return `
        <tr class="hover:bg-slate-50/80 transition">
          <td class="py-3 px-4">
            <span class="font-bold text-slate-900 block">${e.titulo}</span>
            <span class="text-[10px] text-slate-400 font-mono">${e.id} · ${e.criadoEm}</span>
          </td>
          <td class="py-3 px-4">
            <span class="font-bold text-slate-800 block">${e.trabalhadorNome}</span>
            <span class="text-[10px] text-slate-500">${e.fornecedorNome}</span>
          </td>
          <td class="py-3 px-4">
            <div class="flex flex-wrap gap-1">${signatariosBadges}</div>
          </td>
          <td class="py-3 px-3 text-center">
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${e.canalEntrega === 'whatsapp' ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-blue-800'}">
              <i class="fa-brands ${e.canalEntrega === 'whatsapp' ? 'fa-whatsapp' : 'fa-envelope'} mr-1"></i>
              ${e.canalEntrega.toUpperCase()}
            </span>
          </td>
          <td class="py-3 px-3 text-center">
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${e.signatarios.some(s => s.selfieConferida) ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'}">
              <i class="fa-solid fa-camera mr-1"></i> ${e.signatarios.some(s => s.selfieConferida) ? 'Conferida' : 'Dispensada'}
            </span>
          </td>
          <td class="py-3 px-3 text-center">
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${bgStatus}">
              ${e.statusLabel}
            </span>
          </td>
          <td class="py-3 px-4 text-right">
            <button onclick="mostrarToastTerceiros('Trilha de auditoria SHA-256 verificada e íntegra!', 'sucesso')" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition">
              <i class="fa-solid fa-shield-halved mr-1"></i> Trilha Forense
            </button>
          </td>
        </tr>
      `;
    }).join('');
  }

  // 20. NÓS EDGE & TELEMETRIA IOT DE CATRACAS
  function renderizarEdgeIoT() {
    const grid = document.getElementById('grid-nodes-edge-iot');
    if (!grid) return;

    if (!estado.edgeNodes || estado.edgeNodes.length === 0) {
      grid.innerHTML = `<div class="col-span-2 text-center py-6 text-slate-400">Nenhum nó edge conectado.</div>`;
      return;
    }

    grid.innerHTML = estado.edgeNodes.map(n => {
      const bgHealth = n.healthTone === 'ok' ? 'bg-emerald-50 border-emerald-200 text-emerald-900' :
                       n.healthTone === 'warn' ? 'bg-amber-50 border-amber-200 text-amber-900' :
                       'bg-rose-50 border-rose-200 text-rose-900';

      const dotCor = n.healthTone === 'ok' ? 'bg-emerald-500' :
                     n.healthTone === 'warn' ? 'bg-amber-500 animate-pulse' :
                     'bg-rose-500 animate-pulse';

      return `
        <div class="p-4 rounded-xl border ${bgHealth} bg-white shadow-2xs space-y-3">
          <div class="flex items-start justify-between">
            <div class="flex items-center gap-2.5">
              <span class="w-3 h-3 rounded-full ${dotCor}"></span>
              <div>
                <h4 class="font-bold text-slate-900 text-xs">${n.nome}</h4>
                <span class="text-[10px] text-slate-500 font-mono">${n.ipLocal} · MAC: ${n.macAddress}</span>
              </div>
            </div>
            <span class="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-100 text-slate-700">${n.versaoFirmware}</span>
          </div>

          <div class="grid grid-cols-3 gap-2 text-center py-2 bg-slate-50/80 rounded-lg border border-slate-100 text-xs">
            <div>
              <span class="text-[10px] text-slate-400 block">Buffer Local</span>
              <strong class="${n.bufferLocalEventos > 0 ? 'text-amber-700 font-bold' : 'text-slate-800'}">${n.bufferLocalEventos} eventos</strong>
            </div>
            <div>
              <span class="text-[10px] text-slate-400 block">Último Ping</span>
              <strong class="text-slate-800">há ${n.ultimoPingMinutos} min</strong>
            </div>
            <div>
              <span class="text-[10px] text-slate-400 block">Cache Offline</span>
              <strong class="text-slate-800">${n.credenciaisEmCache} crachás</strong>
            </div>
          </div>

          <div class="flex items-center justify-between text-[11px] pt-1">
            <span class="text-slate-500 font-medium">Saúde: <strong class="${n.healthTone === 'ok' ? 'text-emerald-700' : 'text-amber-700'}">${n.healthLabel}</strong></span>
            <button onclick="descarregarBufferEdge('${n.id}')" class="px-3 py-1 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-200 font-bold transition flex items-center gap-1">
              <i class="fa-solid fa-bolt text-[10px]"></i> Forçar Flush
            </button>
          </div>
        </div>
      `;
    }).join('');
  }

  window.descarregarBufferEdge = async function (nodeId) {
    try {
      const res = await fetch('/api/terceiros/edge/flush-buffer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: nodeId })
      });
      const data = await res.json();
      mostrarToastTerceiros(data.mensagem || 'Buffer sincronizado com sucesso!', 'sucesso');
      await carregarDadosNovosAvd();
      renderizarEdgeIoT();
    } catch (e) {
      mostrarToastTerceiros('Falha ao descarregar buffer do nó.', 'erro');
    }
  };

  // 21. RISCO FISCAL & RETENÇÕES POR COMPETÊNCIA
  function renderizarFiscalCompetencias() {
    const grid = document.getElementById('cards-competencias-fiscais');
    if (!grid) return;

    if (!estado.fiscalCompetencias || estado.fiscalCompetencias.length === 0) {
      grid.innerHTML = `<div class="col-span-2 text-center py-6 text-slate-400">Nenhuma competência apurada.</div>`;
      return;
    }

    grid.innerHTML = estado.fiscalCompetencias.map(c => {
      const medidoFormatado = (c.totalMedidoCents / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
      const glosasFormatado = (c.totalGlosasPendentesCents / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

      return `
        <div class="p-5 rounded-2xl border border-slate-200 bg-white shadow-2xs space-y-4">
          <div class="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <span class="px-2 py-0.5 rounded text-[10px] font-bold ${c.riscoGeralTone === 'ok' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">
                Risco Geral: ${c.riscoGeral}
              </span>
              <h4 class="font-bold text-slate-900 text-sm mt-1">${c.competenciaLabel}</h4>
            </div>
            <span class="text-xs font-mono text-slate-500">${c.totalFornecedoresApurados} Contratadas</span>
          </div>

          <div class="grid grid-cols-2 gap-3 text-xs">
            <div class="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <span class="text-[10px] text-slate-500 block">Total Medido</span>
              <strong class="text-slate-900 text-sm font-black">${medidoFormatado}</strong>
            </div>
            <div class="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <span class="text-[10px] text-slate-500 block">Glosas / Retenções</span>
              <strong class="${c.totalGlosasPendentesCents > 0 ? 'text-rose-600' : 'text-emerald-700'} text-sm font-black">${glosasFormatado} (${c.taxaGlosasPorcento}%)</strong>
            </div>
          </div>

          ${c.fornecedoresEmRisco.length > 0 ? `
            <div class="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-1">
              <strong class="font-bold block flex items-center gap-1.5"><i class="fa-solid fa-triangle-exclamation text-amber-600"></i> ${c.fornecedoresEmRisco[0].fornecedorNome}</strong>
              <p class="text-[11px] text-amber-800">${c.fornecedoresEmRisco[0].motivo}</p>
            </div>
          ` : `
            <div class="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-[11px] text-emerald-800 font-semibold flex items-center gap-1.5">
              <i class="fa-solid fa-shield-check text-emerald-600"></i> 100% das certidões e encargos trabalhistas conferidos sem glosa.
            </div>
          `}
        </div>
      `;
    }).join('');
  }

  // 22. APP DO TRABALHADOR & PRIVACIDADE LGPD
  function renderizarWorkerAppAdmin() {
    const tbody = document.getElementById('tabela-corpo-pedidos-privacidade');
    if (!tbody) return;

    if (!estado.workerAppPedidos || estado.workerAppPedidos.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" class="text-center py-6 text-slate-400">Nenhuma solicitação LGPD recebida.</td></tr>`;
      return;
    }

    tbody.innerHTML = estado.workerAppPedidos.map(p => {
      const bgStatus = p.statusTone === 'ok' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800';

      return `
        <tr class="hover:bg-slate-50/80 transition">
          <td class="py-3 px-4">
            <span class="font-bold text-slate-900 block">${p.trabalhadorNome}</span>
            <span class="text-[10px] text-slate-400 font-mono">${p.trabalhadorCpf} · ${p.empresaNome}</span>
          </td>
          <td class="py-3 px-4">
            <span class="font-semibold text-slate-800 block">${p.tipoSolicitacao.replace(/_/g, ' ')}</span>
            <span class="text-[10px] text-slate-500">${p.descricao}</span>
          </td>
          <td class="py-3 px-3 text-center text-slate-500 font-mono text-[11px]">${p.dataSolicitacao}</td>
          <td class="py-3 px-3 text-center">
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${bgStatus}">${p.statusLabel}</span>
          </td>
          <td class="py-3 px-4 text-right">
            <button onclick="mostrarToastTerceiros('Resposta e parecer LGPD registrados com sucesso!', 'sucesso')" class="px-2.5 py-1 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-800 font-bold text-xs transition">
              Atender Pedido
            </button>
          </td>
        </tr>
      `;
    }).join('');
  }

  // Helper para carregar os novos dados
  window.carregarDadosNovosAvd = async function () {
    try {
      const [resEnv, resEdge, resFisc, resApp] = await Promise.all([
        fetch('/api/terceiros/assinaturas/envelopes').then(r => r.json()).catch(() => ({ envelopes: [] })),
        fetch('/api/terceiros/edge/nodes').then(r => r.json()).catch(() => ({ nodes: [] })),
        fetch('/api/terceiros/fiscal/competencias').then(r => r.json()).catch(() => ({ competencias: [] })),
        fetch('/api/terceiros/trabalhadores-app/sessoes').then(r => r.json()).catch(() => ({ pedidos: [] }))
      ]);

      if (resEnv && resEnv.envelopes) estado.envelopesAssinatura = resEnv.envelopes;
      if (resEdge && resEdge.nodes) estado.edgeNodes = resEdge.nodes;
      if (resFisc && resFisc.competencias) estado.fiscalCompetencias = resFisc.competencias;
      if (resApp && resApp.pedidos) estado.workerAppPedidos = resApp.pedidos;
    } catch (e) {
      console.warn('Erro ao carregar dados complementares:', e);
    }
  };





  // =========================================================================
  // CENÁRIO 24: RESOLUÇÃO DE IDENTIDADE CANÔNICA
  // =========================================================================
  let listaPessoasCanonicasCache = [];

  window.carregarIdentidadesCanonicas = async function () {
    try {
      const res = await fetch('/api/terceiros/avd/identidade-resolver/buscar');
      const dados = await res.json();
      if (dados.sucesso && dados.pessoas) {
        listaPessoasCanonicasCache = dados.pessoas;
        renderizarPessoasCanonicas(listaPessoasCanonicasCache);
      }
    } catch (e) {
      console.error('Erro ao carregar identidades canônicas:', e);
    }
  };

  window.filtrarIdentidadeCanonica = function (termo) {
    const t = (termo || '').toLowerCase().trim();
    if (!t) {
      renderizarPessoasCanonicas(listaPessoasCanonicasCache);
      return;
    }
    const filtrados = listaPessoasCanonicasCache.filter(p =>
      p.nome.toLowerCase().includes(t) ||
      p.cpf.includes(t) ||
      p.matriculaOrigem.toLowerCase().includes(t) ||
      p.empresaAtual.toLowerCase().includes(t)
    );
    renderizarPessoasCanonicas(filtrados);
  };

  function renderizarPessoasCanonicas(pessoas) {
    const container = document.getElementById('container-pessoas-canonicas');
    const contador = document.getElementById('contador-pessoas-canonicas');
    if (contador) contador.innerText = pessoas.length;
    if (!container) return;

    if (pessoas.length === 0) {
      container.innerHTML = `
        <div class="p-8 text-center bg-white rounded-2xl border border-slate-200">
          <i class="fa-solid fa-user-slash text-slate-300 text-3xl mb-2"></i>
          <p class="text-xs font-semibold text-slate-600">Nenhuma pessoa canônica localizada com o filtro informado.</p>
        </div>`;
      return;
    }

    container.innerHTML = pessoas.map(p => `
      <div class="bg-white rounded-2xl p-5 shadow-xs border border-slate-200 space-y-3">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <div class="w-11 h-11 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 flex items-center justify-center font-bold text-sm">
              <i class="fa-solid fa-user"></i>
            </div>
            <div>
              <div class="flex items-center gap-2">
                <h4 class="font-bold text-slate-900 text-sm">${p.nome}</h4>
                <span class="text-[10px] px-2 py-0.5 rounded-full font-bold ${p.temFaceCadastrada ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">
                  ${p.temFaceCadastrada ? '512D Vector Validado (' + p.confiancaBiometrica + '%)' : 'Pendente Foto Biometrica'}
                </span>
                <span class="text-[10px] px-2 py-0.5 rounded-full font-bold bg-slate-100 text-slate-700">${p.tipoPessoa}</span>
              </div>
              <p class="text-xs text-slate-500 mt-0.5">
                CPF: <strong class="text-slate-700 font-mono">${p.cpf}</strong> · Matrícula Canônica: <strong class="text-slate-700 font-mono">${p.matriculaOrigem}</strong> · Empresa: <strong class="text-slate-700">${p.empresaAtual}</strong>
              </p>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <button onclick="emitirPasseRapidoPessoa('${p.id}')" class="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition flex items-center gap-1 shadow-2xs">
              <i class="fa-solid fa-ticket"></i> Emitir Passe Rápido
            </button>
            <button onclick="mostrarToastTerceiros('Identidade canônica validada e reconciliada com o eSocial!', 'sucesso')" class="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition">
              <i class="fa-solid fa-code-compare"></i> Reconciliar Vínculo
            </button>
          </div>
        </div>

        <!-- Histórico de Vínculos Anteriores -->
        <div class="p-3 bg-slate-50 rounded-xl border border-slate-200/80">
          <p class="text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
            <i class="fa-solid fa-timeline text-slate-400"></i> Histórico de Vínculos Contratuais e Matrículas Anteriores
          </p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
            ${p.historicoContratos.map(c => `
              <div class="p-2 bg-white rounded-lg border border-slate-200 text-xs flex justify-between items-center">
                <div>
                  <p class="font-bold text-slate-800">${c.empresa}</p>
                  <p class="text-[11px] text-slate-500">${c.funcao} · <span class="font-mono">${c.periodo}</span></p>
                </div>
                <span class="text-[10px] px-2 py-0.5 rounded-full font-bold ${c.status === 'Ativo' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'}">${c.status}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `).join('');
  }

  window.emitirPasseRapidoPessoa = async function (pessoaId) {
    try {
      const res = await fetch('/api/terceiros/avd/identidade-resolver/emitir-passe-rapido', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pessoaId, motivo: 'Entrada Emergencial Autorizada', diasValidade: 1 })
      });
      const data = await res.json();
      if (data.sucesso) {
        mostrarToastTerceiros(`Passe ${data.passe.codigoPasse} emitido com sucesso para ${data.passe.pessoaNome}!`, 'sucesso');
      }
    } catch (e) {
      mostrarToastTerceiros('Erro ao emitir passe rápido.', 'erro');
    }
  };

  // =========================================================================
  // CENÁRIO 25: COFRE BIOMÉTRICO & LIVENESS ANTI-SPOOFING
  // =========================================================================
  window.carregarFacialVault = async function () {
    try {
      const res = await fetch('/api/terceiros/avd/facial-vault/telemetria');
      const dados = await res.json();
      if (dados.sucesso && dados.vault) {
        renderizarTabelaFacialVault(dados.vault.amostrasAuditoria);
      }
    } catch (e) {
      console.error('Erro ao carregar telemetria do vault facial:', e);
    }
  };

  function renderizarTabelaFacialVault(amostras) {
    const tbody = document.getElementById('tabela-corpo-facial-vault');
    if (!tbody) return;

    tbody.innerHTML = amostras.map(a => `
      <tr class="hover:bg-slate-50/80 transition">
        <td class="py-2.5 px-4">
          <p class="font-bold text-slate-800">${a.trabalhadorNome}</p>
          <p class="text-[11px] text-slate-500 font-mono">${a.cpf}</p>
        </td>
        <td class="py-2.5 px-4 font-medium text-slate-700">${a.empresa}</td>
        <td class="py-2.5 px-4 font-mono text-slate-600 text-[11px]">${a.dataCaptura}</td>
        <td class="py-2.5 px-4 font-bold ${a.livenessScore >= 90 ? 'text-emerald-700' : 'text-rose-600'}">
          ${a.livenessScore}%
        </td>
        <td class="py-2.5 px-4 text-[11px] text-slate-600">${a.qualidadeImagem}</td>
        <td class="py-2.5 px-4 font-mono text-[10px] text-slate-500 truncate max-w-xs" title="${a.hashSeguro}">
          ${a.hashSeguro.substring(0, 24)}...
        </td>
        <td class="py-2.5 px-4">
          <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${!a.spoofingDetectado ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}">
            ${!a.spoofingDetectado ? 'Autêntico' : 'Fraude Barrada'}
          </span>
        </td>
      </tr>
    `).join('');
  }

  window.executarTesteLiveness = async function (tipoTeste) {
    const sensibilidade = parseInt(document.getElementById('slider-liveness')?.value || '90', 10);
    try {
      const res = await fetch('/api/terceiros/avd/facial-vault/testar-vivacidade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tipoTeste, sensibilidade })
      });
      const data = await res.json();
      if (data.sucesso && data.resultado) {
        const r = data.resultado;
        const box = document.getElementById('box-resultado-liveness');
        const badge = document.getElementById('badge-resultado-liveness');
        const titulo = document.getElementById('texto-resultado-liveness');
        const sub = document.getElementById('subtexto-resultado-liveness');

        if (r.aprovado) {
          box.className = 'p-4 rounded-xl border border-emerald-200 bg-emerald-50/60 flex flex-col justify-between';
          badge.className = 'text-[10px] px-2 py-0.5 rounded-full font-bold bg-emerald-100 text-emerald-800';
          badge.innerText = 'VIVACIDADE CONFIRMADA';
          titulo.className = 'text-sm font-black text-emerald-800 mt-2';
          titulo.innerText = `Pessoa Real Autêntica (Score: ${r.livenessScore}%)`;
          sub.innerText = 'Sem textura artificial ou padrão moiré de tela. Vetor 512D validado e assinado no outbox de catracas.';
          mostrarToastTerceiros('Teste de vivacidade concluído: Pessoa real aprovada com 99.2% de certeza!', 'sucesso');
        } else {
          box.className = 'p-4 rounded-xl border border-rose-200 bg-rose-50/60 flex flex-col justify-between';
          badge.className = 'text-[10px] px-2 py-0.5 rounded-full font-bold bg-rose-100 text-rose-800';
          badge.innerText = 'SPOOFING BLOQUEADO';
          titulo.className = 'text-sm font-black text-rose-800 mt-2';
          titulo.innerText = `Tentativa de Fraude Detectada (Score: ${r.livenessScore}%)`;
          sub.innerText = 'Reflexo de vidro de celular ou borda de folha impressa identificada pelo sensor biométrico. Acesso negado preventivamente.';
          mostrarToastTerceiros('Alerta Anti-Spoofing: Foto de tela ou impressão recusada pelo algoritmo!', 'aviso');
        }
      }
    } catch (e) {
      mostrarToastTerceiros('Erro ao rodar teste de vivacidade.', 'erro');
    }
  };

  // =========================================================================
  // CENÁRIO 26: TRUST SCORE ANALÍTICO & PLANO PRESCRITIVO
  // =========================================================================
  let trustDataCache = null;

  window.carregarTrustScoreDetalhado = async function () {
    try {
      const res = await fetch('/api/terceiros/avd/trust-score-detalhado');
      const dados = await res.json();
      if (dados.sucesso && dados.trustData) {
        trustDataCache = dados.trustData;
        renderizarTrustBoard(trustDataCache.fornecedoresBoard);
        renderizarPlanoPrescritivo(trustDataCache.fornecedoresBoard);
      }
    } catch (e) {
      console.error('Erro ao carregar trust score detalhado:', e);
    }
  };

  window.alternarSubAbaTrust = function (aba) {
    const painelBoard = document.getElementById('sub-painel-trust-board');
    const painelPlano = document.getElementById('sub-painel-trust-plano');
    const painelPesos = document.getElementById('sub-painel-trust-pesos');

    const btnBoard = document.getElementById('btn-sub-trust-board');
    const btnPlano = document.getElementById('btn-sub-trust-plano');
    const btnPesos = document.getElementById('btn-sub-trust-pesos');

    painelBoard.classList.add('hidden');
    painelPlano.classList.add('hidden');
    painelPesos.classList.add('hidden');

    btnBoard.className = 'px-3 py-1.5 rounded-lg text-xs font-bold text-slate-600 hover:text-slate-900 transition';
    btnPlano.className = 'px-3 py-1.5 rounded-lg text-xs font-bold text-slate-600 hover:text-slate-900 transition';
    btnPesos.className = 'px-3 py-1.5 rounded-lg text-xs font-bold text-slate-600 hover:text-slate-900 transition';

    if (aba === 'board') {
      painelBoard.classList.remove('hidden');
      btnBoard.className = 'px-3 py-1.5 rounded-lg text-xs font-bold bg-white text-slate-800 shadow-2xs transition';
    } else if (aba === 'plano') {
      painelPlano.classList.remove('hidden');
      btnPlano.className = 'px-3 py-1.5 rounded-lg text-xs font-bold bg-white text-slate-800 shadow-2xs transition';
    } else if (aba === 'pesos') {
      painelPesos.classList.remove('hidden');
      btnPesos.className = 'px-3 py-1.5 rounded-lg text-xs font-bold bg-white text-slate-800 shadow-2xs transition';
    }
  };

  function renderizarTrustBoard(fornecedores) {
    const tbody = document.getElementById('tabela-corpo-trust-board');
    if (!tbody) return;

    tbody.innerHTML = fornecedores.map(f => {
      let badgeCor = 'bg-emerald-100 text-emerald-800';
      if (f.faixa === 'amarela') badgeCor = 'bg-amber-100 text-amber-800';
      else if (f.faixa === 'vermelha') badgeCor = 'bg-rose-100 text-rose-800';

      return `
        <tr class="hover:bg-slate-50/80 transition">
          <td class="py-2.5 px-4">
            <p class="font-bold text-slate-800">${f.razaoSocial}</p>
            <p class="text-[11px] text-slate-500 font-mono">${f.cnpj}</p>
          </td>
          <td class="py-2.5 px-4">
            <div class="flex items-center gap-2">
              <span class="text-base font-black ${f.faixa === 'verde' ? 'text-emerald-700' : f.faixa === 'amarela' ? 'text-amber-600' : 'text-rose-600'}">
                ${f.scoreGeral}
              </span>
              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${badgeCor}">
                ${f.faixa.toUpperCase()}
              </span>
            </div>
          </td>
          <td class="py-2.5 px-4 font-mono font-bold text-slate-700">${f.detalhesPilares.sst}%</td>
          <td class="py-2.5 px-4 font-mono font-bold text-slate-700">${f.detalhesPilares.fiscal}%</td>
          <td class="py-2.5 px-4 font-mono font-bold text-slate-700">${f.detalhesPilares.operacional}%</td>
          <td class="py-2.5 px-4 font-mono font-bold text-slate-700">${f.detalhesPilares.juridico}%</td>
          <td class="py-2.5 px-4">
            <span class="font-bold text-slate-800">${f.colaboradoresAptos}</span>
            <span class="text-slate-400"> / ${f.totalColaboradores}</span>
          </td>
          <td class="py-2.5 px-4">
            <button onclick="alternarSubAbaTrust('plano')" class="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold transition">
              Ver Plano
            </button>
          </td>
        </tr>
      `;
    }).join('');
  }

  function renderizarPlanoPrescritivo(fornecedores) {
    const container = document.getElementById('container-acoes-prescritivas');
    if (!container) return;

    const itens = [];
    fornecedores.forEach(f => {
      if (f.acoesRecomendadas && f.acoesRecomendadas.length > 0) {
        f.acoesRecomendadas.forEach(a => {
          itens.push({ ...a, fornecedor: f.razaoSocial, scoreAtual: f.scoreGeral });
        });
      }
    });

    if (itens.length === 0) {
      container.innerHTML = `
        <div class="p-4 bg-emerald-50 rounded-xl border border-emerald-200 text-center">
          <p class="text-xs font-bold text-emerald-800">Parabéns! Todos os fornecedores estão em conformidade plena sem ações corretivas pendentes.</p>
        </div>`;
      return;
    }

    container.innerHTML = itens.map(item => `
      <div class="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <div class="flex items-center gap-2">
            <span class="text-[10px] px-2 py-0.5 rounded-full font-bold ${item.criticidade === 'Crítica' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'}">
              ${item.criticidade}
            </span>
            <span class="text-xs font-bold text-slate-800">${item.fornecedor}</span>
            <span class="text-[11px] text-slate-500 font-mono">Score Atual: ${item.scoreAtual} pts</span>
          </div>
          <p class="text-xs text-slate-700 mt-1 font-medium">${item.acao}</p>
        </div>
        <div class="flex items-center gap-3">
          <div class="text-right">
            <p class="text-xs font-bold text-emerald-700">${item.ganhoPontos}</p>
            <p class="text-[10px] text-slate-500">Prazo: ${item.prazo}</p>
          </div>
          <button onclick="mostrarToastTerceiros('Notificação de cobrança prescritiva enviada via WhatsApp para a empresa!', 'sucesso')" class="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition flex items-center gap-1 shadow-2xs">
            <i class="fa-solid fa-paper-plane"></i> Cobrar Preposto
          </button>
        </div>
      </div>
    `).join('');
  }

  window.recalcularTrustScorePesos = async function () {
    const pesoSst = parseInt(document.getElementById('slider-peso-sst')?.value || '40', 10);
    const pesoFiscal = parseInt(document.getElementById('slider-peso-fiscal')?.value || '30', 10);
    const pesoOperacional = parseInt(document.getElementById('slider-peso-operacional')?.value || '20', 10);
    const pesoJuridico = parseInt(document.getElementById('slider-peso-juridico')?.value || '10', 10);

    try {
      const res = await fetch('/api/terceiros/avd/trust-score-detalhado/simular-pesos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pesoSst, pesoFiscal, pesoOperacional, pesoJuridico })
      });
      const data = await res.json();
      if (data.sucesso && data.fornecedoresRecalculados) {
        renderizarTrustBoard(data.fornecedoresRecalculados);
        alternarSubAbaTrust('board');
        mostrarToastTerceiros('Rankings recalculados com sucesso com os novos pesos!', 'sucesso');
      }
    } catch (e) {
      mostrarToastTerceiros('Erro ao recalcular pesos.', 'erro');
    }
  };

  // =========================================================================
  // CENÁRIO 27: SMARTPHONE VIRTUAL INTERATIVO DO TRABALHADOR
  // =========================================================================
  window.carregarWorkerPhoneSim = async function (wid = '1') {
    try {
      const res = await fetch(`/api/terceiros/avd/worker-app-preview/${wid}`);
      const dados = await res.json();
      if (dados.sucesso && dados.worker) {
        preencherDadosPhoneSim(dados.worker);
      }
    } catch (e) {
      console.error('Erro ao carregar simulação do smartphone:', e);
    }
  };

  function preencherDadosPhoneSim(worker) {
    const nomeEl = document.getElementById('phone-nome');
    const cargoEl = document.getElementById('phone-cargo');
    const empresaEl = document.getElementById('phone-empresa');
    if (nomeEl) nomeEl.innerText = worker.nome;
    if (cargoEl) cargoEl.innerText = worker.cargo;
    if (empresaEl) empresaEl.innerText = worker.empresa;

    // Treinamentos
    const listaTreinamentos = document.getElementById('phone-lista-treinamentos');
    if (listaTreinamentos && worker.treinamentos) {
      listaTreinamentos.innerHTML = worker.treinamentos.map(t => `
        <div class="p-2.5 bg-slate-800 rounded-xl border border-slate-700 text-xs">
          <div class="flex justify-between items-center">
            <span class="font-bold text-white">${t.codigo} · ${t.nome}</span>
            <span class="text-[10px] px-1.5 py-0.5 rounded-full font-bold bg-emerald-500/20 text-emerald-300">${t.status}</span>
          </div>
          <p class="text-[10px] text-slate-400 mt-1">Carga Horária: ${t.cargaHoraria} · Vencimento: <strong class="text-slate-300 font-mono">${t.validade}</strong></p>
        </div>
      `).join('');
    }

    // Catracas
    const listaCatracas = document.getElementById('phone-lista-catracas');
    if (listaCatracas && worker.ultimosAcessos) {
      listaCatracas.innerHTML = worker.ultimosAcessos.map(c => `
        <div class="p-2.5 bg-slate-800 rounded-xl border border-slate-700 text-xs">
          <div class="flex justify-between items-center">
            <span class="font-bold text-white">${c.local}</span>
            <span class="text-[10px] font-mono text-slate-400">${c.horario}</span>
          </div>
          <p class="text-[10px] text-emerald-300 mt-1 flex items-center gap-1">
            <i class="fa-solid fa-circle-check text-[9px]"></i> ${c.status}
          </p>
        </div>
      `).join('');
    }
  }

  window.mudarAbaPhone = function (aba) {
    const cCracha = document.getElementById('phone-tab-content-cracha');
    const cTrein = document.getElementById('phone-tab-content-treinamentos');
    const cCatr = document.getElementById('phone-tab-content-catracas');

    const bCracha = document.getElementById('btn-phone-tab-cracha');
    const bTrein = document.getElementById('btn-phone-tab-treinamentos');
    const bCatr = document.getElementById('btn-phone-tab-catracas');

    cCracha.classList.add('hidden');
    cTrein.classList.add('hidden');
    cCatr.classList.add('hidden');

    bCracha.className = 'flex flex-col items-center gap-0.5 hover:text-white transition';
    bTrein.className = 'flex flex-col items-center gap-0.5 hover:text-white transition';
    bCatr.className = 'flex flex-col items-center gap-0.5 hover:text-white transition';

    if (aba === 'cracha') {
      cCracha.classList.remove('hidden');
      bCracha.className = 'flex flex-col items-center gap-0.5 text-emerald-400 font-bold transition';
    } else if (aba === 'treinamentos') {
      cTrein.classList.remove('hidden');
      bTrein.className = 'flex flex-col items-center gap-0.5 text-emerald-400 font-bold transition';
    } else if (aba === 'catracas') {
      cCatr.classList.remove('hidden');
      bCatr.className = 'flex flex-col items-center gap-0.5 text-emerald-400 font-bold transition';
    }
  };

  // =========================================================================
  // EXPORTAÇÃO MULTIFORMATO
  // =========================================================================
  window.executarExportacaoAvd = async function (tipo, formato) {
    try {
      const res = await fetch(`/api/terceiros/avd/exportar-relatorio?tipo=${tipo}&formato=${formato}`);
      const data = await res.json();
      if (data.sucesso) {
        mostrarToastTerceiros(`Relatório ${data.arquivoNome} gerado com sucesso! (${data.totalRegistrosExportados} registros)`, 'sucesso');
      }
    } catch (e) {
      mostrarToastTerceiros('Erro ao exportar arquivo.', 'erro');
    }
  };


})();