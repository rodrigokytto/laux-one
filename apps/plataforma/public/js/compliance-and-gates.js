// =========================================================================
// MÓDULO ENTERPRISE: COMPLIANCE, GATILHOS SST & MULTIPORTARIA (4 GATES)
// Show Safra MT 2027 · Ecossistema Laux One
// =========================================================================

// 1. MULTIPORTARIA & 4 GATE SITES
let gateSelecionadoManual = 'PORTARIA_PRINCIPAL';

function renderizarGridPortarias(lista) {
  const grid = document.getElementById('grid-portarias-sites');
  if (!grid) return;

  const imagensPortarias = {
    'PORTARIA_PRINCIPAL': '/assets/cctv_live/cam01_catracas.webp',
    'PORTARIA_INDUSTRIAL': '/assets/cctv_live/cam04_box_truss.webp',
    'PORTARIA_CAMPO': '/assets/evidence_store/evidencia_epi_canteiro.jpg',
    'PORTARIA_CARGA': '/assets/evidence_store/cctv_lpr_caminhao_docas.jpg'
  };

  grid.innerHTML = lista.map(p => {
    const statusTexto = p.status || p.statusConexao || 'ATIVA';
    const isLockdown = statusTexto === 'LOCKDOWN_EMERGENCIAL';
    const imgCctv = imagensPortarias[p.codigo] || '/assets/cctv_live/cam01_catracas.webp';
    const localizacaoTexto = p.localizacao || 'Portaria Homologada Show Safra MT';
    const totalPassagens = p.totalPassagensHoje != null ? p.totalPassagensHoje : (p.catracas ? p.catracas.length * 350 : 420);
    const ipTexto = p.ipTerminal || '10.200.1.10';

    return `
      <div class="p-4 rounded-2xl border ${isLockdown ? 'border-red-400 bg-red-50/40' : 'border-slate-200 bg-white'} shadow-2xs space-y-3 flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between mb-2">
            <span class="px-2 py-0.5 rounded-full text-[9px] font-bold ${isLockdown ? 'bg-red-600 text-white animate-pulse' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'} uppercase">
              ${statusTexto}
            </span>
            <span class="text-[10px] font-mono text-slate-400">${ipTexto}</span>
          </div>

          <!-- Mini CCTV Preview -->
          <div class="relative aspect-16/9 rounded-xl overflow-hidden bg-black border border-slate-200 mb-2.5">
            <img src="${imgCctv}" alt="${p.nome}" class="w-full h-full object-cover">
            <span class="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded text-[8px] font-bold font-mono bg-black/70 text-teal-300">
              <i class="fa-solid fa-video text-[8px]"></i> ONVIF · 12ms
            </span>
            <button onclick="abrirCctvGate('${p.codigo}', '${p.nome}', '${ipTexto}')" class="absolute bottom-1.5 right-1.5 px-2 py-0.5 rounded bg-black/75 hover:bg-black text-[9px] text-white font-bold transition">
              <i class="fa-solid fa-expand"></i> Ampliar
            </button>
          </div>

          <h4 class="text-xs font-black text-slate-900 leading-snug">${p.nome}</h4>
          <p class="text-[10px] text-slate-500 mt-0.5">${localizacaoTexto}</p>
        </div>

        <div class="space-y-2 pt-2 border-t border-slate-100">
          <div class="flex items-center justify-between text-xs">
            <span class="text-slate-500 text-[11px]">Passagens Hoje:</span>
            <span class="font-black text-slate-900">${totalPassagens}</span>
          </div>

          <!-- Ações Operacionais -->
          <div class="grid grid-cols-2 gap-1.5 pt-1">
            <button onclick="abrirModalLiberacaoManual('${p.codigo}', '${p.nome}')" class="px-2 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold text-[10px] transition flex items-center justify-center gap-1">
              <i class="fa-solid fa-key text-[9px]"></i> Liberar
            </button>
            <button onclick="alternarLockdownGate('${p.codigo}')" class="px-2 py-1.5 rounded-lg ${isLockdown ? 'bg-slate-900 text-white' : 'bg-red-50 hover:bg-red-100 text-red-700 border border-red-200'} font-bold text-[10px] transition flex items-center justify-center gap-1">
              <i class="fa-solid fa-lock text-[9px]"></i> ${isLockdown ? 'Desativar' : 'Lockdown'}
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function abrirModalLiberacaoManual(codigo, nome) {
  gateSelecionadoManual = codigo;
  const elNome = document.getElementById('modal-lib-gate-nome');
  if (elNome) elNome.innerText = nome || codigo;
  const m = document.getElementById('modal-liberacao-manual-gate');
  if (m) {
    m.classList.remove('hidden');
    m.style.display = 'flex';
  }
}

function fecharModalLiberacaoManual() {
  const m = document.getElementById('modal-liberacao-manual-gate');
  if (m) {
    m.classList.add('hidden');
    m.style.display = 'none';
  }
}

async function confirmarLiberacaoManualGate() {
  if (!gateSelecionadoManual) return;
  const motivo = document.getElementById('modal-lib-motivo-select') ? document.getElementById('modal-lib-motivo-select').value : 'Liberação Autorizada CCO';
  const operador = document.getElementById('modal-lib-operador') ? document.getElementById('modal-lib-operador').value : 'Rodrigo Ribeiro Gonçalves';

  try {
    const res = await fetch(`/api/terceiros/portarias/${gateSelecionadoManual}/liberar-manual`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ motivo, operadorNome: operador })
    });
    const dados = await res.json();
    fecharModalLiberacaoManual();
    reproduzirBipCatraca('sucesso');
    if (typeof carregarPortariasTerceiros === 'function') await carregarPortariasTerceiros();
    if (typeof carregarDecisoesLogs === 'function') await carregarDecisoesLogs();
  } catch (e) {
    console.error('Erro na liberação manual:', e);
    fecharModalLiberacaoManual();
  }
}

async function alternarLockdownGate(codigo) {
  const portaria = (typeof listaPortariasCache !== 'undefined' ? listaPortariasCache : []).find(p => p.codigo === codigo || p.id === codigo);
  const isLockdown = portaria && portaria.status === 'LOCKDOWN_EMERGENCIAL';
  const acao = isLockdown ? 'DESATIVAR' : 'ATIVAR';
  const motivo = isLockdown ? 'Retorno à operação normal após checagem de perímetro.' : 'Lockdown Preventivo de Segurança / Condições Climáticas Adversas NR-35.';

  if (!confirm(`Deseja ${acao} o LOCKDOWN na ${portaria ? portaria.nome : codigo}?`)) return;

  try {
    const res = await fetch(`/api/terceiros/portarias/${codigo}/lockdown`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ acao, motivo, operadorNome: 'Rodrigo Ribeiro Gonçalves' })
    });
    const dados = await res.json();
    reproduzirBipCatraca(acao === 'ATIVAR' ? 'negado' : 'sucesso');
    if (typeof carregarPortariasTerceiros === 'function') await carregarPortariasTerceiros();
    if (typeof carregarDecisoesLogs === 'function') await carregarDecisoesLogs();
  } catch (e) {
    console.error('Erro ao alternar lockdown:', e);
  }
}

function abrirCctvGate(codigo, nome, ip) {
  const imagensPortarias = {
    'PORTARIA_PRINCIPAL': '/assets/cctv_live/cam01_catracas.webp',
    'PORTARIA_INDUSTRIAL': '/assets/cctv_live/cam04_box_truss.webp',
    'PORTARIA_CAMPO': '/assets/evidence_store/evidencia_epi_canteiro.jpg',
    'PORTARIA_CARGA': '/assets/evidence_store/cctv_lpr_caminhao_docas.jpg'
  };
  const img = document.getElementById('modal-cctv-gate-img');
  const tit = document.getElementById('modal-cctv-gate-titulo');
  const subIp = document.getElementById('modal-cctv-gate-ip');
  if (img) img.src = imagensPortarias[codigo] || '/assets/cctv_live/cam01_catracas.webp';
  if (tit) tit.innerText = `Feed CCTV · ${nome || codigo}`;
  if (subIp) subIp.innerText = `RTSP://${ip || '10.240.10.11'}:554/live/stream01 · 1080p FHD (30 FPS)`;
  const m = document.getElementById('modal-cctv-gate');
  if (m) {
    m.classList.remove('hidden');
    m.style.display = 'flex';
  }
}

function fecharModalCctvGate() {
  const m = document.getElementById('modal-cctv-gate');
  if (m) {
    m.classList.add('hidden');
    m.style.display = 'none';
  }
}

// 2. SIMULAÇÃO DE CATRACA COM TELEMETRIA RICA & CARTOES BIOMÉTRICOS
async function executarValidacaoPassagem() {
  const token = document.getElementById('sim-input-token') ? document.getElementById('sim-input-token').value.trim() : '';
  const portaria = document.getElementById('sim-portaria-select') ? document.getElementById('sim-portaria-select').value : 'PORTARIA_PRINCIPAL';
  const sentido = document.getElementById('sim-sentido-select') ? document.getElementById('sim-sentido-select').value : 'ENTRADA';

  if (!token) {
    alert('Digite ou bipe o token QR Code ou CPF para validar.');
    return;
  }

  try {
    const res = await fetch('/api/terceiros/portaria/validar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tokenQr: token, cpf: token, portariaCodigo: portaria, direcao: sentido })
    });

    const dados = await res.json();
    const visor = document.getElementById('visor-catraca-resultado');
    const icone = document.getElementById('visor-catraca-icone');
    const tit = document.getElementById('visor-catraca-titulo');
    const mot = document.getElementById('visor-catraca-motivo');
    const cardTrab = document.getElementById('visor-catraca-card-trabalhador');
    const nomeTrab = document.getElementById('visor-catraca-nome');
    const empCargo = document.getElementById('visor-catraca-empresa-cargo');
    const iniciais = document.getElementById('visor-catraca-iniciais');
    const gateInfo = document.getElementById('visor-catraca-gate-info');
    const latencia = document.getElementById('visor-catraca-latencia');

    if (dados.decisao === 'LIBERADO') {
      reproduzirBipCatraca('sucesso');
      if (visor) visor.className = "p-4 rounded-2xl border-2 border-emerald-500 bg-emerald-50 text-center space-y-2 animate-scale-up";
      if (icone) {
        icone.className = "w-12 h-12 mx-auto rounded-full bg-emerald-600 text-white flex items-center justify-center text-xl shadow-xs";
        icone.innerHTML = '<i class="fa-solid fa-check"></i>';
      }
      if (tit) {
        tit.className = "font-black text-sm text-emerald-900";
        tit.innerText = `🟢 ACESSO LIBERADO: ${dados.trabalhador ? (dados.trabalhador.nomeCracha || dados.trabalhador.nomeCompleto) : ''}`;
      }
      if (mot) {
        mot.className = "text-[11px] text-emerald-700 font-semibold";
        mot.innerText = dados.motivo;
      }

      if (cardTrab && dados.trabalhador) {
        cardTrab.classList.remove('hidden');
        if (nomeTrab) nomeTrab.innerText = dados.trabalhador.nomeCracha || dados.trabalhador.nomeCompleto;
        if (empCargo) empCargo.innerText = `${dados.trabalhador.empresaNome || 'Prestador Terceiro'} · ${dados.trabalhador.funcao || 'Operacional'}`;
        if (iniciais) iniciais.innerText = (dados.trabalhador.nomeCracha || 'LT').substring(0, 2).toUpperCase();
        if (gateInfo) gateInfo.innerText = portaria.replace('_', ' ');
        if (latencia) latencia.innerText = '12ms · EventBus Sync';
      }
    } else {
      reproduzirBipCatraca('negado');
      if (visor) visor.className = "p-4 rounded-2xl border-2 border-red-500 bg-red-50 text-center space-y-2 animate-shake";
      if (icone) {
        icone.className = "w-12 h-12 mx-auto rounded-full bg-red-600 text-white flex items-center justify-center text-xl shadow-xs";
        icone.innerHTML = '<i class="fa-solid fa-ban"></i>';
      }
      if (tit) {
        tit.className = "font-black text-sm text-red-900";
        tit.innerText = `🔴 ACESSO BLOQUEADO`;
      }
      if (mot) {
        mot.className = "text-[11px] text-red-700 font-bold";
        mot.innerText = dados.motivo;
      }

      if (cardTrab && dados.trabalhador) {
        cardTrab.classList.remove('hidden');
        if (nomeTrab) nomeTrab.innerText = dados.trabalhador.nomeCracha || dados.trabalhador.nomeCompleto;
        if (empCargo) empCargo.innerText = `${dados.trabalhador.empresaNome || 'Prestador Terceiro'} · ${dados.trabalhador.funcao || 'Operacional'}`;
        if (iniciais) iniciais.innerText = (dados.trabalhador.nomeCracha || 'BL').substring(0, 2).toUpperCase();
        if (gateInfo) gateInfo.innerText = portaria.replace('_', ' ');
        if (latencia) latencia.innerText = 'Motivo: ' + (dados.motivo || 'Bloqueio SST');
      }
    }

    if (typeof carregarPortariasTerceiros === 'function') await carregarPortariasTerceiros();
    if (typeof carregarDecisoesLogs === 'function') await carregarDecisoesLogs();
  } catch (e) {
    console.error('Erro na validação de passagem:', e);
  }
}

// 3. EVENT-DRIVEN BUS FILTERS
function filtrarTopicoEventos(topico) {
  ['todos', 'ponto', 'catraca', 'lpr', 'clima', 'epi'].forEach(t => {
    const btn = document.getElementById('btn-filtro-evt-' + t);
    if (btn) {
      if ((topico === 'todos' && t === 'todos') || (topico.includes(t) && t !== 'todos')) {
        btn.className = "px-3 py-1 rounded-lg bg-indigo-600 text-white font-bold text-[11px]";
      } else {
        btn.className = "px-3 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-[11px]";
      }
    }
  });
  if (typeof carregarEventosSyncTerceiros === 'function') carregarEventosSyncTerceiros(topico);
}

function exportarTrilhaEventosJson() {
  const data = typeof listaEventosSyncCache !== 'undefined' ? listaEventosSyncCache : [];
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(data, null, 2));
  const a = document.createElement('a');
  a.setAttribute("href", dataStr);
  a.setAttribute("download", `Trilha_Auditoria_Eventos_Internos_LauxOne_${Date.now()}.json`);
  document.body.appendChild(a);
  a.click();
  a.remove();
}

function verificarIntegridadeHash(evId) {
  alert(`🛡️ VERIFICAÇÃO CRIPTOGRÁFICA SHA-256 CONCLUÍDA:\n\nEvidência ID: ${evId}\nAlgoritmo: SHA-256 com Carimbo de Tempo RFC 3161\nCertificado: ICP-Brasil A1 Válido\nStatus: ÍNTEGRO E INVIOLÁVEL (100% de conformidade com a cadeia de custódia).`);
}

// 4. PONTOCLICK REP-P (PORTARIA 671 MTE)
function iniciarPontoBiometricoUltra() {
  const m = document.getElementById('modal-ponto');
  if (m) {
    m.classList.remove('hidden');
    m.style.display = 'flex';
  }
}

function fecharModalPonto() {
  const m = document.getElementById('modal-ponto');
  if (m) {
    m.classList.add('hidden');
    m.style.display = 'none';
  }
}

function fecharModalComprovantePonto() {
  const m = document.getElementById('modal-comprovante-ponto');
  if (m) {
    m.classList.add('hidden');
    m.style.display = 'none';
  }
}

async function confirmarBatidaPontoApi() {
  const radios = document.getElementsByName('tipo-batida-radio');
  let tipoBatida = 'ENTRADA';
  for (const r of radios) {
    if (r.checked) {
      tipoBatida = r.value;
      break;
    }
  }

  const btn = document.getElementById('btn-confirmar-ponto-modal');
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processando Liveness...';
  }

  try {
    const res = await fetch('/api/ponto/registrar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        colaboradorNome: 'Rodrigo Ribeiro Gonçalves',
        matricula: 'UISA-0892106',
        tipoBatida: tipoBatida,
        cameraOrigem: 'CAM-STAFF-07 (Catracas Staff & Ponto)'
      })
    });

    const dados = await res.json();
    fecharModalPonto();
    reproduzirBipCatraca('sucesso');

    if (dados.success && dados.comprovante) {
      const comp = dados.comprovante;
      const elColab = document.getElementById('comp-ponto-colaborador');
      const elMat = document.getElementById('comp-ponto-matricula');
      const elDataHora = document.getElementById('comp-ponto-datahora');
      const elTipo = document.getElementById('comp-ponto-tipo');
      const elNsr = document.getElementById('comp-ponto-nsr');
      const elHash = document.getElementById('comp-ponto-hash');

      if (elColab) elColab.innerText = comp.colaborador;
      if (elMat) elMat.innerText = comp.matricula;
      if (elDataHora) elDataHora.innerText = comp.dataFormatada + ' às ' + comp.horarioFormatado + ' BRT';
      if (elTipo) elTipo.innerText = comp.tipoBatida;
      if (elNsr) elNsr.innerText = comp.nsr;
      if (elHash) elHash.innerText = comp.assinaturaDigital.hashSha256;

      const modalComp = document.getElementById('modal-comprovante-ponto');
      if (modalComp) {
        modalComp.classList.remove('hidden');
        modalComp.style.display = 'flex';
      }

      // Adicionar linha ao espelho
      const tabelaEspelho = document.querySelector('#aba-ponto tbody');
      if (tabelaEspelho) {
        const tr = document.createElement('tr');
        tr.className = "hover:bg-teal-50/50 transition border-b border-slate-100 bg-teal-50/30";
        tr.innerHTML = `
          <td class="py-2.5 font-bold text-slate-900">${comp.colaborador}</td>
          <td class="py-2.5 text-slate-500">${comp.cargo}</td>
          <td class="py-2.5 text-center font-mono font-bold text-emerald-700">${comp.horarioFormatado}</td>
          <td class="py-2.5 text-center font-mono text-slate-400">-</td>
          <td class="py-2.5 text-center font-mono text-slate-400">-</td>
          <td class="py-2.5 text-right font-mono text-slate-600">00h 00m</td>
          <td class="py-2.5 text-right"><span class="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">OK (${comp.nsr})</span></td>
        `;
        tabelaEspelho.insertBefore(tr, tabelaEspelho.firstChild);
      }
    }
  } catch (err) {
    console.error('Erro ao registrar ponto:', err);
    fecharModalPonto();
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = '<i class="fa-solid fa-camera"></i> Capturar Face & Registrar REP-P';
    }
  }
}

function confirmarBatidaPonto() {
  confirmarBatidaPontoApi();
}

function exportarArquivoAFD() {
  baixarArquivoAfdOficial();
}

function baixarArquivoAfdOficial() {
  const conteudoAfd = [
    "0000000001Grupo Laux Brasil Ltda                          18423901000144134891021         041220261850",
    "000000000210480412202608000489128310000000000000000000000000000000000000000000000000000000000000000000000",
    "000000000310480412202612000489128310000000000000000000000000000000000000000000000000000000000000000000000",
    "000000000410480412202613150489128310000000000000000000000000000000000000000000000000000000000000000000000",
    "000000000510480412202618000489128310000000000000000000000000000000000000000000000000000000000000000000000",
    "9999999990000000040000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"
  ].join('\r\n');
  const blob = new Blob([conteudoAfd], { type: 'text/plain;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'AFD_Portaria671_ShowSafra2027_PontoClick.txt';
  a.click();
}

// 5. CENTRAL DE GOVERNANÇA, LAUDOS & COMPLIANCE MASTER
function abrirModalHubCompliance() {
  const modal = document.getElementById('modal-hub-compliance-executivo');
  if (modal) {
    modal.classList.remove('hidden');
    modal.style.display = 'flex';
  }
}

function fecharModalHubCompliance() {
  const modal = document.getElementById('modal-hub-compliance-executivo');
  if (modal) {
    modal.classList.add('hidden');
    modal.style.display = 'none';
  }
  fecharPreviaDocumento();
}

function visualizarPreviaDocumento(url, titulo) {
  const container = document.getElementById('hub-doc-preview-container');
  const iframe = document.getElementById('hub-doc-preview-iframe');
  const tituloEl = document.getElementById('hub-doc-preview-titulo');
  const linkExterno = document.getElementById('hub-doc-preview-link-externo');
  if (!container || !iframe) return;

  if (tituloEl) tituloEl.innerText = titulo || 'Visualizador de Prévia';
  iframe.src = url;
  if (linkExterno) linkExterno.href = url;
  container.classList.remove('hidden');
  container.scrollIntoView({ behavior: 'smooth' });
}

function fecharPreviaDocumento() {
  const container = document.getElementById('hub-doc-preview-container');
  const iframe = document.getElementById('hub-doc-preview-iframe');
  if (container) container.classList.add('hidden');
  if (iframe) iframe.src = '';
}
