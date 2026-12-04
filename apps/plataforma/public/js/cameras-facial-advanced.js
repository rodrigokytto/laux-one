/**
 * ==============================================================================
 * LAUX ONE · Módulo de Videomonitoramento, Câmeras Inteligentes & Detecção Facial
 * Espelho Ultra ⟷ Nossa Gente (REP-P Portaria 671 MTE) ⟷ WhatsApp Cloud API
 * ==============================================================================
 */

(function (window) {
  'use strict';

  // Estado interno do módulo
  const estado = {
    audioAtivo: true,
    layoutAtivo: 'mosaico', // 'mosaico', 'foco', 'alertas'
    setorAtivo: 'todos',
    mostrarBoundingBoxes: true,
    mostrarNomesScores: true,
    mostrarHeatmap: false,
    mostrarVisaoNoturna: false,
    intervaloRelogio: null,
    streamPausado: false,
    audioContext: null,
    kpis: {
      camerasOnline: 8,
      facesHoje: 14820,
      staffSync: 1412,
      despachosZap: 3
    }
  };

  // Base de Pessoas Monitoradas para a Ficha Biométrica
  const pessoasDB = {
    rodrigo: {
      nome: 'Rodrigo Ribeiro Gonçalves',
      iniciais: 'RG',
      cargo: 'Super Admin UISA & Kytto',
      empresa: 'UISA Bioenergia S/A · Laux Brasil',
      cpf: '***.482.911-**',
      matricula: 'UISA-0892106',
      nivelAcesso: 'ACESSO TOTAL VIP · TODAS AS ÁREAS',
      statusAcesso: 'LIBERADO (0 ms)',
      matchConfianca: '99.82%',
      cameraUltima: 'CÂM-01 · Portaria Principal & Catracas A/B',
      setorUltimo: 'Portal Norte - Catraca VIP A',
      horario: 'Hoje, 13:30:12',
      artCREA: 'ART nº 2026-11409-MT',
      fotoCrop: '/assets/evidence_store/rodrigo_captura_ao_vivo.webp',
      fotoOficial: '/assets/evidence_store/rodrigo_cadastrado_oficial.webp',
      pontoREPP: {
        tipo: 'REP-P Portaria 671 MTE (Nossa Gente)',
        nsr: 'NSR #892106-MT',
        horarioOficial: '2026-12-04T13:30:12.824-04:00 (Brasília)',
        hashSHA512: '7b9c4f1a8e2d3c5b9f0e1a2d3c4b5a6f7e8d9c0b1a2d3c4b5a6f7e8d9c0b1a2d3c4b5a6f7e8d9c0b1a2d3c4b5a6f7e8d9c0b1a2d3c4b5a6f7e8d9c0b1a2d3c4b',
        chavePublica: 'RSA-2048 (Homologação MTE Registro nº 001928-MT)'
      },
      gcsUri: 'gs://laux-one-prod-arquivos/biometria/audit_20261204_0991_rodrigo.webp',
      whatsapp: {
        destino: '+55 65 99988-1122',
        status: 'Entregue e Lido (✓✓)',
        template: 'ultra_vip_access_notification'
      }
    },
    montador: {
      nome: 'Carlos Eduardo Silva',
      iniciais: 'CS',
      cargo: 'Engenheiro Eletricista de Montagem (LX BR)',
      empresa: 'Grupo Laux Brasil & Terceirizados',
      cpf: '***.319.408-**',
      matricula: 'ENG-CREA-10842',
      nivelAcesso: 'STAFF TÉCNICO · CANTEIRO & SUBESTAÇÃO',
      statusAcesso: 'PONTO REGISTRADO (REP-P 671)',
      matchConfianca: '99.24%',
      cameraUltima: 'CÂM-05 · Catracas Staff & Ponto Nossa Gente',
      setorUltimo: 'Acesso Técnico Portaria Sul',
      horario: 'Hoje, 13:28:40',
      artCREA: 'ART CREA-MT nº 2027-08102-HOMOLOGADA',
      fotoCrop: '/assets/evidence_store/evidencia_ponto_rodrigo.jpg',
      fotoOficial: '/assets/evidence_store/jornada_rodrigo_04_subestacao.jpg',
      pontoREPP: {
        tipo: 'REP-P Portaria 671 MTE (Nossa Gente)',
        nsr: 'NSR #892107-MT',
        horarioOficial: '2026-12-04T13:28:40.112-04:00 (Brasília)',
        hashSHA512: '9f8e7d6c5b4a3f2e1d0c9b8a7f6e5d4c3b2a1f0e9d8c7b6a5f4e3d2c1b0a9f8e7d6c5b4a3f2e1d0c9b8a7f6e5d4c3b2a1f0e9d8c7b6a5f4e3d2c1b0a9f8e',
        chavePublica: 'RSA-2048 (Homologação MTE Registro nº 001928-MT)'
      },
      gcsUri: 'gs://laux-one-prod-arquivos/biometria/audit_20261204_0992_carlos.webp',
      whatsapp: {
        destino: '+55 65 99912-3344',
        status: 'Entregue (✓✓)',
        template: 'repp_ponto_receipt'
      }
    },
    camila: {
      nome: 'Dra. Camila Silveira',
      iniciais: 'CS',
      cargo: 'Diretora de Agronegócios & Compradora VIP',
      empresa: 'AgroTec MT & Investimentos',
      cpf: '***.725.101-**',
      matricula: 'VIP-AGRO-772',
      nivelAcesso: 'CONVIDADA DE HONRA · LOUNGE & PAVILHÃO',
      statusAcesso: 'LIBERADO (0 ms)',
      matchConfianca: '99.41%',
      cameraUltima: 'CÂM-03 · Estande LX BR (72 m²) & Lounge VIP',
      setorUltimo: 'Lounge Executivo Mezanino',
      horario: 'Hoje, 13:25:18',
      artCREA: 'Visitante Comercial Homologado',
      fotoCrop: '/assets/evidence_store/jornada_camila_vip_estande.jpg',
      fotoOficial: '/assets/evidence_store/jornada_camila_vip_estande.jpg',
      pontoREPP: null,
      gcsUri: 'gs://laux-one-prod-arquivos/biometria/audit_20261204_0989_camila.webp',
      whatsapp: {
        destino: '+55 65 99876-5432',
        status: 'Entregue (✓✓)',
        template: 'ultra_vip_welcome'
      }
    },
    alerta: {
      nome: 'Indivíduo Não Credenciado / Violação SST',
      iniciais: 'AL',
      cargo: 'Acesso Não Autorizado em Zona de Risco',
      empresa: 'Prestador Sem Homologação SST (NR-18/35)',
      cpf: 'Não Identificado na Base',
      matricula: 'N/A · ALERTA NOC',
      nivelAcesso: 'BLOQUEADO · RONDA PRESENCIAL ACIONADA',
      statusAcesso: 'RECUSADO (Risco Grave NR-10/NR-35)',
      matchConfianca: '41.30% (Sem Match Válido)',
      cameraUltima: 'CÂM-04 · Canteiro Montagem & Estruturas',
      setorUltimo: 'Canteiro Pesado · Altura > 2m sem cinto',
      horario: 'Agora mesmo (13:31:05)',
      artCREA: 'Violação ABNT & Ministério do Trabalho',
      fotoCrop: '/assets/evidence_store/evidencia_epi_canteiro.jpg',
      fotoOficial: '/assets/ultra/bucha/bucha-annotated.jpg',
      pontoREPP: null,
      gcsUri: 'gs://laux-one-prod-arquivos/alertas/alerta_sst_20261204_9901.webp',
      whatsapp: {
        destino: 'Grupo Ronda Armada & Segurança MT (+55 65 99900-9111)',
        status: 'Despachado em 1.6s (✓✓)',
        template: 'ultra_emergency_security_dispatch'
      }
    }
  };

  // Inicializador de Áudio via Web Audio API (Bips Profissionais de NOC)
  function emitirSomBeep(tipo) {
    if (!estado.audioAtivo) return;
    try {
      if (!estado.audioContext) {
        estado.audioContext = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (estado.audioContext.state === 'suspended') {
        estado.audioContext.resume();
      }

      const ctx = estado.audioContext;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (tipo === 'sucesso') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, ctx.currentTime); // A5
        osc.frequency.exponentialRampToValueAtTime(1320, ctx.currentTime + 0.12); // E6
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
        osc.start();
        osc.stop(ctx.currentTime + 0.15);
      } else if (tipo === 'ponto') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(659.25, ctx.currentTime); // E5
        osc.frequency.setValueAtTime(987.77, ctx.currentTime + 0.08); // B5
        gain.gain.setValueAtTime(0.18, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
        osc.start();
        osc.stop(ctx.currentTime + 0.2);
      } else if (tipo === 'alerta') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(440, ctx.currentTime);
        osc.frequency.setValueAtTime(880, ctx.currentTime + 0.1);
        osc.frequency.setValueAtTime(440, ctx.currentTime + 0.2);
        osc.frequency.setValueAtTime(880, ctx.currentTime + 0.3);
        gain.gain.setValueAtTime(0.25, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
        osc.start();
        osc.stop(ctx.currentTime + 0.4);
      } else {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.08);
        osc.start();
        osc.stop(ctx.currentTime + 0.08);
      }
    } catch (e) {
      console.warn('Web Audio sintetizador desabilitado:', e);
    }
  }

  // Notificação Flutuante Toast Elegante
  function exibirToastNOC(mensagem, tipo = 'info', subtitulo = '') {
    let container = document.getElementById('noc-toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'noc-toast-container';
      container.className = 'fixed top-5 right-5 z-[9999] flex flex-col gap-2 max-w-md w-full pointer-events-none';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `pointer-events-auto p-4 rounded-2xl shadow-2xl border backdrop-blur-md transform transition-all duration-300 translate-y-[-10px] opacity-0 flex items-start gap-3 text-xs ${
      tipo === 'sucesso'
        ? 'bg-slate-950/95 text-white border-emerald-500/60 shadow-[0_0_20px_rgba(16,185,129,0.3)]'
        : tipo === 'alerta'
        ? 'bg-slate-950/95 text-white border-rose-500/80 shadow-[0_0_25px_rgba(244,63,94,0.4)]'
        : tipo === 'ponto'
        ? 'bg-slate-950/95 text-white border-blue-500/60 shadow-[0_0_20px_rgba(59,130,246,0.3)]'
        : 'bg-slate-900/95 text-white border-slate-700'
    }`;

    const icon =
      tipo === 'sucesso'
        ? '<div class="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 text-base"><i class="fa-solid fa-circle-check"></i></div>'
        : tipo === 'alerta'
        ? '<div class="w-8 h-8 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center shrink-0 text-base animate-pulse"><i class="fa-solid fa-triangle-exclamation"></i></div>'
        : tipo === 'ponto'
        ? '<div class="w-8 h-8 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0 text-base"><i class="fa-solid fa-user-clock"></i></div>'
        : '<div class="w-8 h-8 rounded-xl bg-slate-800 text-slate-300 flex items-center justify-center shrink-0 text-base"><i class="fa-solid fa-bell"></i></div>';

    toast.innerHTML = `
      ${icon}
      <div class="flex-1 min-w-0">
        <p class="font-bold leading-tight">${mensagem}</p>
        ${subtitulo ? `<p class="text-[11px] text-slate-400 mt-0.5 leading-snug font-mono">${subtitulo}</p>` : ''}
      </div>
      <button onclick="this.parentElement.remove()" class="text-slate-400 hover:text-white transition p-1">
        <i class="fa-solid fa-xmark"></i>
      </button>
    `;

    container.appendChild(toast);
    requestAnimationFrame(() => {
      toast.classList.remove('translate-y-[-10px]', 'opacity-0');
      toast.classList.add('translate-y-0', 'opacity-100');
    });

    setTimeout(() => {
      toast.classList.add('opacity-0', 'translate-x-4');
      setTimeout(() => toast.remove(), 300);
    }, 4500);
  }

  // Atualizar Relógio Digital NOC
  function atualizarRelogioNOC() {
    const el = document.getElementById('noc-live-clock');
    if (!el) return;
    const agora = new Date();
    const horas = String(agora.getHours()).padStart(2, '0');
    const minutos = String(agora.getMinutes()).padStart(2, '0');
    const segundos = String(agora.getSeconds()).padStart(2, '0');
    el.innerText = `${horas}:${minutos}:${segundos} AMT (UTC-4)`;

    // Atualizar timestamps de todas as câmeras
    document.querySelectorAll('.cam-live-timestamp').forEach(ts => {
      ts.innerText = `2026-12-04 ${horas}:${minutos}:${segundos} BRT`;
    });
  }

  // ============================================================================
  // SIMULAÇÕES INTERATIVAS
  // ============================================================================

  function simularPassagemFacial(tipo) {
    if (tipo === 'rodrigo') {
      emitirSomBeep('sucesso');
      estado.kpis.facesHoje += 1;
      atualizarKPIs();

      // Destacar CÂM-01 visualmente
      const cam01 = document.getElementById('card-cam-01');
      if (cam01) {
        cam01.classList.add('ring-4', 'ring-emerald-400', 'shadow-[0_0_30px_rgba(16,185,129,0.5)]');
        setTimeout(() => {
          cam01.classList.remove('ring-4', 'ring-emerald-400', 'shadow-[0_0_30px_rgba(16,185,129,0.5)]');
        }, 2200);
      }

      // Adicionar novo card no topo do feed facial
      const feed = document.getElementById('feed-facial-lista');
      if (feed) {
        const novoItem = document.createElement('div');
        novoItem.className = 'p-3.5 rounded-xl bg-emerald-500/15 border-2 border-emerald-400 space-y-2.5 transition-all animate-bounce-short shadow-md cursor-pointer hover:bg-emerald-500/25';
        novoItem.onclick = () => abrirFichaBiometrica('rodrigo');
        const agora = new Date();
        const horaStr = `${String(agora.getHours()).padStart(2, '0')}:${String(agora.getMinutes()).padStart(2, '0')}:${String(agora.getSeconds()).padStart(2, '0')}`;

        novoItem.innerHTML = `
          <div class="flex items-start justify-between gap-2">
            <div class="flex items-center gap-2.5">
              <div class="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-sm shadow-xs">
                RG
              </div>
              <div>
                <h4 class="text-xs font-bold text-slate-900 leading-tight">Rodrigo Ribeiro Gonçalves</h4>
                <p class="text-[10px] text-emerald-700 font-semibold">Super Admin · UISA & Kytto</p>
                <p class="text-[9px] text-slate-500 font-mono">CÂM-01 · Catraca VIP A · ${horaStr}</p>
              </div>
            </div>
            <span class="px-2 py-0.5 rounded-full text-[9px] font-black bg-emerald-600 text-white shadow-2xs">
              99.8%
            </span>
          </div>
          <div class="flex items-center justify-between text-[10px] pt-1.5 border-t border-emerald-200">
            <span class="text-emerald-900 font-bold flex items-center gap-1">
              <i class="fa-solid fa-circle-check text-emerald-600"></i> Acesso Total VIP Liberado
            </span>
            <span class="text-slate-500 font-mono text-[9px]">GCS Criptografado</span>
          </div>
        `;
        feed.insertBefore(novoItem, feed.firstChild);
      }

      // Atualizar Payload JSON
      atualizarPayloadJSON('internal.event.biometric_match', 'cam-01-portaria-principal', {
        name: 'Rodrigo Ribeiro Gonçalves',
        email: 'rodrigo.goncalves@uisa.com.br',
        role: 'Super Admin UISA & Kytto',
        access_level: 'TOTAL_VIP_ALL_AREAS',
        match_confidence: 0.9982,
        action: 'CATRACA_A_LIBERADA'
      });

      // Atualizar preview WhatsApp
      const zapMsg = document.getElementById('msg-whatsapp-preview');
      if (zapMsg) {
        zapMsg.innerHTML = `🚨 <strong>ALERTA SHOW SAFRA MT:</strong> Face autorizada (Rodrigo R. Gonçalves) acessou a Portaria Principal Catraca A. Acesso VIP Total Liberado.`;
      }

      exibirToastNOC(
        'Biometria Facial Homologada: Rodrigo R. Gonçalves (UISA VIP)',
        'sucesso',
        'Catraca A Liberada (0 ms) · Sincronização Ultra WhatsApp Ativa'
      );
    } else if (tipo === 'montador') {
      emitirSomBeep('ponto');
      estado.kpis.facesHoje += 1;
      estado.kpis.staffSync += 1;
      atualizarKPIs();

      // Destacar CÂM-05 Catracas Staff
      const cam05 = document.getElementById('card-cam-05');
      if (cam05) {
        cam05.classList.add('ring-4', 'ring-blue-400', 'shadow-[0_0_30px_rgba(59,130,246,0.5)]');
        setTimeout(() => {
          cam05.classList.remove('ring-4', 'ring-blue-400', 'shadow-[0_0_30px_rgba(59,130,246,0.5)]');
        }, 2200);
      }

      // Adicionar novo card no feed
      const feed = document.getElementById('feed-facial-lista');
      if (feed) {
        const novoItem = document.createElement('div');
        novoItem.className = 'p-3.5 rounded-xl bg-blue-500/15 border-2 border-blue-400 space-y-2.5 transition-all shadow-md cursor-pointer hover:bg-blue-500/25';
        novoItem.onclick = () => abrirFichaBiometrica('montador');
        const agora = new Date();
        const horaStr = `${String(agora.getHours()).padStart(2, '0')}:${String(agora.getMinutes()).padStart(2, '0')}:${String(agora.getSeconds()).padStart(2, '0')}`;
        const nsr = '#89' + Math.floor(2100 + Math.random() * 800) + '-MT';

        novoItem.innerHTML = `
          <div class="flex items-start justify-between gap-2">
            <div class="flex items-center gap-2.5">
              <div class="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-sm shadow-xs">
                CS
              </div>
              <div>
                <h4 class="text-xs font-bold text-slate-900 leading-tight">Carlos Eduardo Silva</h4>
                <p class="text-[10px] text-blue-700 font-semibold">Eng. Montagem · LX BR (ART CREA-MT)</p>
                <p class="text-[9px] text-slate-500 font-mono">CÂM-05 · Catraca Staff · ${horaStr}</p>
              </div>
            </div>
            <span class="px-2 py-0.5 rounded-full text-[9px] font-black bg-blue-600 text-white shadow-2xs">
              99.2%
            </span>
          </div>
          <div class="flex items-center justify-between text-[10px] pt-1.5 border-t border-blue-200">
            <span class="text-blue-900 font-bold flex items-center gap-1">
              <i class="fa-solid fa-user-clock text-blue-600"></i> Ponto Registrado (Nossa Gente)
            </span>
            <span class="text-slate-500 font-mono text-[9px] font-bold">${nsr}</span>
          </div>
        `;
        feed.insertBefore(novoItem, feed.firstChild);
      }

      // Atualizar Payload JSON
      atualizarPayloadJSON('internal.event.repp_clockin', 'cam-05-catraca-staff', {
        name: 'Carlos Eduardo Silva',
        company: 'LX BR Estruturas',
        role: 'Engenheiro Montador',
        ponto_repp: {
          portaria_mte: '671/2021',
          nsr: '#892107-MT',
          sha512: '9f8e7d6c5b4a3f2e1d0c9b8a7f6e5d4c3b2a1f0e9d8c7b6a',
          status: 'HOMOLOGADO_REP_P'
        }
      });

      exibirToastNOC(
        'Ponto Eletrônico REP-P Homologado: Carlos Eduardo Silva',
        'ponto',
        'Portaria 671 MTE · NSR emitido e sincronizado no RH Nossa Gente'
      );
    } else if (tipo === 'alerta') {
      emitirSomBeep('alerta');
      estado.kpis.despachosZap += 1;
      atualizarKPIs();

      // Piscar CÂM-04 em vermelho intenso
      const cam04 = document.getElementById('card-cam-04');
      if (cam04) {
        cam04.classList.add('ring-4', 'ring-rose-500', 'shadow-[0_0_35px_rgba(244,63,94,0.7)]');
        setTimeout(() => {
          cam04.classList.remove('ring-4', 'ring-rose-500', 'shadow-[0_0_35px_rgba(244,63,94,0.7)]');
        }, 3000);
      }

      // Adicionar card de alerta no feed
      const feed = document.getElementById('feed-facial-lista');
      if (feed) {
        const novoItem = document.createElement('div');
        novoItem.className = 'p-3.5 rounded-xl bg-rose-500/15 border-2 border-rose-500 space-y-2.5 transition-all shadow-lg animate-pulse cursor-pointer hover:bg-rose-500/25';
        novoItem.onclick = () => abrirModalWhatsAppAlerta('alerta_sst');
        const agora = new Date();
        const horaStr = `${String(agora.getHours()).padStart(2, '0')}:${String(agora.getMinutes()).padStart(2, '0')}:${String(agora.getSeconds()).padStart(2, '0')}`;

        novoItem.innerHTML = `
          <div class="flex items-start justify-between gap-2">
            <div class="flex items-center gap-2.5">
              <div class="w-10 h-10 rounded-xl bg-rose-600 text-white flex items-center justify-center font-bold text-sm shadow-xs animate-bounce-short">
                <i class="fa-solid fa-triangle-exclamation"></i>
              </div>
              <div>
                <h4 class="text-xs font-bold text-rose-950 leading-tight">ALERTA SST: Óculos Ausente / Altura</h4>
                <p class="text-[10px] text-rose-700 font-semibold">Canteiro Montagem · NR-12 & NR-35</p>
                <p class="text-[9px] text-slate-500 font-mono">CÂM-04 · Despacho Instantâneo · ${horaStr}</p>
              </div>
            </div>
            <span class="px-2 py-0.5 rounded-full text-[9px] font-black bg-rose-600 text-white shadow-2xs">
              RISCO ALTO
            </span>
          </div>
          <div class="flex items-center justify-between text-[10px] pt-1.5 border-t border-rose-200">
            <span class="text-rose-900 font-bold flex items-center gap-1">
              <i class="fa-brands fa-whatsapp text-emerald-600"></i> Despachado WhatsApp (1.8s)
            </span>
            <button onclick="event.stopPropagation(); abrirModalWhatsAppAlerta('alerta_sst');" class="px-2 py-0.5 rounded bg-rose-600 hover:bg-rose-700 text-white font-bold text-[9px]">
              Ver Ronda
            </button>
          </div>
        `;
        feed.insertBefore(novoItem, feed.firstChild);
      }

      // Atualizar Payload JSON
      atualizarPayloadJSON('internal.event.epi_violation', 'cam-04-canteiro-montagem', {
        violation: 'EPI_MISSING_EYE_PROTECTION',
        norma: 'NR-12 e NR-35',
        local: 'Canteiro Show Safra MT · Área de Estruturas Metálicas',
        risk_level: 'HIGH_PRIORITY',
        dispatched_to: ['whatsapp-cloud-api-ronda', 'sesmt-uisa-painel'],
        response_time_ms: 1840
      });

      // Atualizar preview WhatsApp
      const zapMsg = document.getElementById('msg-whatsapp-preview');
      if (zapMsg) {
        zapMsg.innerHTML = `🚨 <strong>ALERTA SEGURANÇA MT:</strong> Infração SST detectada na CÂM-04 (Canteiro de Montagem). Óculos de proteção ausente. Equipe de ronda acionada.`;
      }

      exibirToastNOC(
        'ALERTA SST DETECTADO: Ronda de Segurança Despachada',
        'alerta',
        'CÂM-04 Canteiro de Montagem · Notificação enviada via WhatsApp Cloud API em 1.8s'
      );

      // Abrir modal do WhatsApp automaticamente após 600ms
      setTimeout(() => {
        abrirModalWhatsAppAlerta('alerta_sst');
      }, 700);
    }
  }

  // Atualizar Contadores de KPIs
  function atualizarKPIs() {
    const fHoje = document.getElementById('kpi-faces-hoje');
    if (fHoje) fHoje.innerText = estado.kpis.facesHoje.toLocaleString('pt-BR');

    const sSync = document.getElementById('kpi-staff-sync');
    if (sSync) sSync.innerText = estado.kpis.staffSync.toLocaleString('pt-BR');

    const dZap = document.getElementById('kpi-despachos-zap');
    if (dZap) dZap.innerText = estado.kpis.despachosZap.toString();
  }

  // Atualizar Bloco de Payload JSON
  function atualizarPayloadJSON(topico, origem, detalhes) {
    if (estado.streamPausado) return;
    const jsonEl = document.getElementById('json-evento-payload');
    if (!jsonEl) return;

    const agora = new Date().toISOString();
    const payload = {
      event_id: 'evt_bio_862346056504_' + Math.floor(1000 + Math.random() * 9000),
      topic: topico,
      source: origem,
      timestamp: agora,
      payload: detalhes,
      storage_audit_uri: `gs://laux-one-prod-arquivos/biometria/audit_${Math.floor(Date.now() / 1000)}.webp`,
      dispatched_to: ['ultra-whatsapp-cloud-api', 'nossa-gente-rh-core', 'gcs-vault']
    };

    jsonEl.innerText = JSON.stringify(payload, null, 2);
  }

  // ============================================================================
  // FILTROS E CONTROLE DE CAMADAS
  // ============================================================================

  function filtrarSetorCamera(setor, btnEl) {
    estado.setorAtivo = setor;

    // Atualizar botões
    document.querySelectorAll('.btn-filtro-setor').forEach(b => {
      b.classList.remove('bg-slate-900', 'text-white', 'shadow-xs');
      b.classList.add('bg-slate-100', 'text-slate-700', 'hover:bg-slate-200');
    });
    if (btnEl) {
      btnEl.classList.remove('bg-slate-100', 'text-slate-700', 'hover:bg-slate-200');
      btnEl.classList.add('bg-slate-900', 'text-white', 'shadow-xs');
    }

    // Filtrar cartões de câmera
    const cards = document.querySelectorAll('.cam-grid-card');
    cards.forEach(card => {
      const cardSetor = card.getAttribute('data-setor');
      const cardId = card.getAttribute('id');
      if (setor === 'todos') {
        card.classList.remove('hidden');
      } else if (setor === cardSetor || setor === cardId) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });

    emitirSomBeep('click');
  }

  function alternarBoundingBoxes() {
    const chk = document.getElementById('chk-bounding-boxes');
    const visivel = chk ? chk.checked : true;
    estado.mostrarBoundingBoxes = visivel;

    document.querySelectorAll('.cam-bbox-layer').forEach(el => {
      if (visivel) {
        el.classList.remove('hidden');
      } else {
        el.classList.add('hidden');
      }
    });
  }

  function alternarNomesScores() {
    const chk = document.getElementById('chk-nomes-scores');
    const visivel = chk ? chk.checked : true;
    estado.mostrarNomesScores = visivel;

    document.querySelectorAll('.cam-bbox-label').forEach(el => {
      if (visivel) {
        el.classList.remove('hidden');
      } else {
        el.classList.add('hidden');
      }
    });
  }

  function alternarHeatmapTermico() {
    const chk = document.getElementById('chk-heatmap-termico');
    const ativo = chk ? chk.checked : false;
    estado.mostrarHeatmap = ativo;

    document.querySelectorAll('.cam-heatmap-overlay').forEach(el => {
      if (ativo) {
        el.classList.remove('opacity-0');
        el.classList.add('opacity-80');
      } else {
        el.classList.remove('opacity-80');
        el.classList.add('opacity-0');
      }
    });

    exibirToastNOC(
      ativo ? 'Camada Térmica FLIR Ativada' : 'Camada Térmica Desativada',
      'info',
      ativo ? 'Visualização espectral por gradiente infravermelho ativa nas 8 câmeras' : 'Retornando à visualização óptica normal'
    );
  }

  function alternarVisaoNoturna() {
    const chk = document.getElementById('chk-visao-noturna');
    const ativo = chk ? chk.checked : false;
    estado.mostrarVisaoNoturna = ativo;

    document.querySelectorAll('.cam-video-viewport').forEach(el => {
      if (ativo) {
        el.classList.add('grayscale', 'contrast-125', 'brightness-90');
      } else {
        el.classList.remove('grayscale', 'contrast-125', 'brightness-90');
      }
    });
  }

  function alternarLayoutCCTV(modo) {
    estado.layoutAtivo = modo;
    const grid = document.getElementById('cctv-camera-grid');
    if (!grid) return;

    document.querySelectorAll('.btn-layout-toggle').forEach(b => {
      b.classList.remove('bg-slate-900', 'text-white');
      b.classList.add('bg-slate-100', 'text-slate-600');
    });

    const btnAtivo = document.getElementById(`btn-layout-${modo}`);
    if (btnAtivo) {
      btnAtivo.classList.remove('bg-slate-100', 'text-slate-600');
      btnAtivo.classList.add('bg-slate-900', 'text-white');
    }

    if (modo === 'mosaico') {
      grid.className = 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-4';
      document.querySelectorAll('.cam-grid-card').forEach(c => c.classList.remove('hidden', 'col-span-full'));
    } else if (modo === 'foco') {
      grid.className = 'grid grid-cols-1 md:grid-cols-3 gap-4';
      const cam01 = document.getElementById('card-cam-01');
      if (cam01) {
        cam01.classList.add('col-span-full', 'row-span-2');
      }
      document.querySelectorAll('.cam-grid-card').forEach(c => c.classList.remove('hidden'));
    } else if (modo === 'alertas') {
      grid.className = 'grid grid-cols-1 md:grid-cols-2 gap-4';
      document.querySelectorAll('.cam-grid-card').forEach(c => {
        if (c.getAttribute('data-alerta') === 'true') {
          c.classList.remove('hidden');
        } else {
          c.classList.add('hidden');
        }
      });
    }

    emitirSomBeep('click');
  }

  function alternarAudioNoc() {
    estado.audioAtivo = !estado.audioAtivo;
    const btn = document.getElementById('btn-toggle-audio-noc');
    if (btn) {
      if (estado.audioAtivo) {
        btn.innerHTML = '<i class="fa-solid fa-volume-high text-emerald-400"></i> Áudio NOC Ativo';
        btn.classList.remove('bg-slate-800', 'text-slate-400');
        btn.classList.add('bg-emerald-950', 'text-emerald-300', 'border-emerald-700/60');
        emitirSomBeep('sucesso');
      } else {
        btn.innerHTML = '<i class="fa-solid fa-volume-xmark text-slate-400"></i> Áudio Silenciado';
        btn.classList.remove('bg-emerald-950', 'text-emerald-300', 'border-emerald-700/60');
        btn.classList.add('bg-slate-800', 'text-slate-400');
      }
    }
  }

  // ============================================================================
  // MODAIS: FICHA BIOMÉTRICA & WHATSAPP
  // ============================================================================

  function abrirFichaBiometrica(chavePessoa) {
    const pessoa = pessoasDB[chavePessoa] || pessoasDB.rodrigo;
    const modal = document.getElementById('modal-ficha-biometrica');
    if (!modal) return;

    // Preencher dados
    document.getElementById('bio-modal-nome').innerText = pessoa.nome;
    document.getElementById('bio-modal-iniciais').innerText = pessoa.iniciais;
    document.getElementById('bio-modal-cargo').innerText = pessoa.cargo;
    document.getElementById('bio-modal-empresa').innerText = pessoa.empresa;
    document.getElementById('bio-modal-matricula').innerText = pessoa.matricula;
    document.getElementById('bio-modal-cpf').innerText = pessoa.cpf;
    document.getElementById('bio-modal-nivel-acesso').innerText = pessoa.nivelAcesso;
    document.getElementById('bio-modal-status-badge').innerText = pessoa.statusAcesso;
    document.getElementById('bio-modal-confianca').innerText = pessoa.matchConfianca;
    document.getElementById('bio-modal-camera').innerText = pessoa.cameraUltima;
    document.getElementById('bio-modal-setor').innerText = pessoa.setorUltimo;
    document.getElementById('bio-modal-horario').innerText = pessoa.horario;
    document.getElementById('bio-modal-gcs').innerText = pessoa.gcsUri;
    document.getElementById('bio-modal-art').innerText = pessoa.artCREA;

    // Fotos
    const imgCrop = document.getElementById('bio-modal-foto-crop');
    if (imgCrop) imgCrop.src = pessoa.fotoCrop;
    const imgOficial = document.getElementById('bio-modal-foto-oficial');
    if (imgOficial) imgOficial.src = pessoa.fotoOficial;

    // Seção Ponto REP-P
    const secPonto = document.getElementById('bio-modal-secao-ponto');
    if (secPonto) {
      if (pessoa.pontoREPP) {
        secPonto.classList.remove('hidden');
        document.getElementById('bio-modal-nsr').innerText = pessoa.pontoREPP.nsr;
        document.getElementById('bio-modal-ponto-tipo').innerText = pessoa.pontoREPP.tipo;
        document.getElementById('bio-modal-ponto-hora').innerText = pessoa.pontoREPP.horarioOficial;
        document.getElementById('bio-modal-ponto-hash').innerText = pessoa.pontoREPP.hashSHA512;
      } else {
        secPonto.classList.add('hidden');
      }
    }

    modal.classList.remove('hidden');
    emitirSomBeep('click');
  }

  function fecharFichaBiometrica() {
    const modal = document.getElementById('modal-ficha-biometrica');
    if (modal) modal.classList.add('hidden');
  }

  function abrirModalWhatsAppAlerta(tipo = 'alerta_sst') {
    const modal = document.getElementById('modal-whatsapp-alerta-interativo');
    if (!modal) return;

    modal.classList.remove('hidden');
    emitirSomBeep('alerta');
  }

  function fecharModalWhatsAppAlerta() {
    const modal = document.getElementById('modal-whatsapp-alerta-interativo');
    if (modal) modal.classList.add('hidden');
  }

  function responderWhatsAppInterativo(acao) {
    const chat = document.getElementById('whatsapp-chat-messages');
    if (!chat) return;

    emitirSomBeep('sucesso');
    const agora = new Date();
    const hora = `${String(agora.getHours()).padStart(2, '0')}:${String(agora.getMinutes()).padStart(2, '0')}`;

    let textoResposta = '';
    let statusTexto = '';
    if (acao === 'ronda') {
      textoResposta = '🚨 <strong>Ronda Presencial Acionada:</strong> Viatura Bravo-02 em deslocamento para a CÂM-04 (Canteiro). ETA: 45 segundos.';
      statusTexto = 'Viatura a caminho';
    } else if (acao === 'bloquear') {
      textoResposta = '⛔ <strong>Bloqueio de Catraca Ativado:</strong> Catraca CÂM-01 travada em vermelho. Solicitada verificação documental física.';
      statusTexto = 'Catraca bloqueada';
    } else if (acao === 'excecao') {
      textoResposta = '⚠️ <strong>Liberação Excepcional Homologada:</strong> Acesso autorizado pelo Supervisor de Operações para vistoria rápida com acompanhante.';
      statusTexto = 'Exceção registrada';
    }

    const balao = document.createElement('div');
    balao.className = 'flex justify-end';
    balao.innerHTML = `
      <div class="bg-[#d9fdd3] text-slate-800 rounded-2xl rounded-tr-xs p-3 max-w-[85%] shadow-xs space-y-1 text-xs">
        <p>${textoResposta}</p>
        <div class="flex items-center justify-end gap-1 text-[10px] text-slate-500">
          <span>${hora}</span>
          <span class="text-blue-500 font-bold">✓✓</span>
        </div>
      </div>
    `;

    chat.appendChild(balao);
    chat.scrollTop = chat.scrollHeight;

    exibirToastNOC(
      'Resposta WhatsApp Enviada com Sucesso',
      'sucesso',
      `${statusTexto} · Notificação sincronizada com a central de segurança`
    );
  }

  function capturarSnapshotCamera(nomeCam) {
    emitirSomBeep('click');
    const hash = 'sha256-' + Array.from({ length: 32 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
    exibirToastNOC(
      `Snapshot Auditável Capturado: ${nomeCam}`,
      'sucesso',
      `Hash Criptográfico: ${hash.slice(0, 24)}... · Salvo no Google Cloud Storage`
    );
  }

  function abrirPlayerCameraModal(idCam) {
    const cam = pessoasDB[idCam] || null;
    if (typeof window.abrirPlayerStreamAoVivo === 'function') {
      window.abrirPlayerStreamAoVivo(idCam);
    } else {
      abrirFichaBiometrica('rodrigo');
    }
  }

  function abrirModalLaudoSeguranca() {
    const modal = document.getElementById('modal-laudo-seguranca');
    if (modal) modal.classList.remove('hidden');
    emitirSomBeep('click');
  }

  function fecharModalLaudoSeguranca() {
    const modal = document.getElementById('modal-laudo-seguranca');
    if (modal) modal.classList.add('hidden');
  }

  function copiarPayloadJSON() {
    const jsonEl = document.getElementById('json-evento-payload');
    if (!jsonEl) return;
    navigator.clipboard.writeText(jsonEl.innerText).then(() => {
      exibirToastNOC('JSON do Evento Copiado', 'sucesso', 'Payload copiado para a área de transferência');
    }).catch(() => {
      exibirToastNOC('Falha ao copiar JSON', 'alerta');
    });
  }

  function limparLogPayload() {
    const jsonEl = document.getElementById('json-evento-payload');
    if (jsonEl) {
      jsonEl.innerText = '{\n  "status": "LOG_CLEARED",\n  "aguardando_novos_eventos": true\n}';
      exibirToastNOC('Log de Eventos Limpo', 'info');
    }
  }

  function alternarPausaStream() {
    estado.streamPausado = !estado.streamPausado;
    const btn = document.getElementById('btn-pausar-stream');
    if (btn) {
      if (estado.streamPausado) {
        btn.innerHTML = '<i class="fa-solid fa-play"></i> Continuar Stream';
        btn.classList.add('text-amber-400');
        exibirToastNOC('Stream de Eventos Pausado', 'info');
      } else {
        btn.innerHTML = '<i class="fa-solid fa-pause"></i> Pausar Stream';
        btn.classList.remove('text-amber-400');
        exibirToastNOC('Stream de Eventos Retomado', 'sucesso');
      }
    }
  }

  // Inicializador global
  function inicializarModuloCamerasFacial() {
    if (estado.intervaloRelogio) clearInterval(estado.intervaloRelogio);
    atualizarRelogioNOC();
    estado.intervaloRelogio = setInterval(atualizarRelogioNOC, 1000);
    atualizarKPIs();
  }

  // Exportar funções globais
  window.simularPassagemFacial = simularPassagemFacial;
  window.filtrarSetorCamera = filtrarSetorCamera;
  window.alternarBoundingBoxes = alternarBoundingBoxes;
  window.alternarNomesScores = alternarNomesScores;
  window.alternarHeatmapTermico = alternarHeatmapTermico;
  window.alternarVisaoNoturna = alternarVisaoNoturna;
  window.alternarLayoutCCTV = alternarLayoutCCTV;
  window.alternarAudioNoc = alternarAudioNoc;
  window.abrirFichaBiometrica = abrirFichaBiometrica;
  window.fecharFichaBiometrica = fecharFichaBiometrica;
  window.abrirModalWhatsAppAlerta = abrirModalWhatsAppAlerta;
  window.fecharModalWhatsAppAlerta = fecharModalWhatsAppAlerta;
  window.responderWhatsAppInterativo = responderWhatsAppInterativo;
  window.capturarSnapshotCamera = capturarSnapshotCamera;
  window.abrirPlayerCameraModal = abrirPlayerCameraModal;
  window.abrirModalLaudoSeguranca = abrirModalLaudoSeguranca;
  window.fecharModalLaudoSeguranca = fecharModalLaudoSeguranca;
  window.copiarPayloadJSON = copiarPayloadJSON;
  window.limparLogPayload = limparLogPayload;
  window.alternarPausaStream = alternarPausaStream;
  window.inicializarModuloCamerasFacial = inicializarModuloCamerasFacial;

  // Auto-inicializar quando a DOM estiver pronta
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inicializarModuloCamerasFacial);
  } else {
    inicializarModuloCamerasFacial();
  }

})(window);
