'use client';

import React, { useState } from 'react';

export function VisionAIDetection() {
  const [filtroTipo, setFiltroTipo] = useState<string>('todos');
  const [modalLaudo, setModalLaudo] = useState<any | null>(null);

  const ocorrencias = [
    {
      id: 'oc-101',
      codigo: 'OC-2027-0841',
      camera: 'CAM-CAN-02 · Canteiro de Montagem Estrutural',
      setor: 'Canteiro Show Safra',
      tipo: 'VIOLACAO_EPI',
      severidade: 'ALERTA',
      descricao: 'Operador identificado sem óculos de proteção durante corte de perfis octanorm (NR-12/NR-10)',
      confianca: '98.4%',
      colaborador: 'Marcos Vinicius de Souza (LXBR-8491)',
      empresa: 'LX BR Montadora',
      fotoUrl: '/assets/ultra/bucha/bucha-annotated.jpg',
      tempo: 'Há 4 min',
      epi: { capacete: true, colete: true, oculos: false, botina: true },
    },
    {
      id: 'oc-102',
      codigo: 'OC-2027-0840',
      camera: 'CAM-PAV-01 · Pavilhão Central Lote ILHA-01',
      setor: 'Pavilhão Comercial',
      tipo: 'PESSOA_DETECTADA',
      severidade: 'INFO',
      descricao: 'Engenheiro Responsável UISA / LX BR identificado com crachá e ART válida no lote corporativo',
      confianca: '99.8%',
      colaborador: 'Rodrigo Ribeiro Gonçalves (UISA-0892106)',
      empresa: 'UISA / Grupo Laux Brasil',
      fotoUrl: '/assets/ultra/bucha/step1-normal.jpg',
      tempo: 'Há 15 min',
      epi: { capacete: true, colete: true, oculos: true, botina: true },
    },
    {
      id: 'oc-103',
      codigo: 'OC-2027-0839',
      camera: 'CAM-DOC-03 · Portaria Principal & Docas Sul',
      setor: 'Portaria & Docas',
      tipo: 'PLACA_VEICULAR',
      severidade: 'INFO',
      descricao: 'Reconhecimento LPR: Carreta Scania R450 placa RZA-4D92 liberada para descarga de tablados',
      confianca: '99.5%',
      colaborador: 'TransLaux Logística MT (Manifesto SAFRA-091)',
      empresa: 'TransLaux Transportes',
      fotoUrl: '/assets/ultra/plant/planta_uisa_tech.webp',
      tempo: 'Há 32 min',
    },
    {
      id: 'oc-104',
      codigo: 'OC-2027-0838',
      camera: 'CAM-MOD-05 · Alameda Estande Fácil',
      setor: 'Estande Fácil Modular',
      tipo: 'OBSTRUCAO_OPERACIONAL',
      severidade: 'CRITICA',
      descricao: 'Palete de perfis de alumínio posicionado bloqueando rota de fuga de emergência do Corredor B',
      confianca: '97.1%',
      colaborador: 'Equipe de Logística Interna',
      empresa: 'Almoxarifado Geral',
      fotoUrl: '/assets/ultra/bucha/step3-choke.jpg',
      tempo: 'Há 48 min',
    },
  ];

  const ocorrenciasFiltradas = ocorrencias.filter((o) => {
    if (filtroTipo === 'todos') return true;
    return o.tipo === filtroTipo;
  });

  return (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-bold uppercase tracking-wider mb-1">
            <i className="fa-solid fa-brain text-emerald-600"></i>
            Motor de Visão Computacional YOLOv8 + InsightFace
          </div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Detecção Avançada de IA & Auditoria de EPIs</h2>
          <p className="text-xs text-slate-500">Auditoria automatizada de conformidade NR-10/NR-12/NR-35, reconhecimento facial e leitura LPR.</p>
        </div>

        {/* Filtros rápidos */}
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'todos', label: 'Todos os Alertas' },
            { id: 'VIOLACAO_EPI', label: 'EPIs (NR-10/12/35)' },
            { id: 'PESSOA_DETECTADA', label: 'Reconhecimento Facial' },
            { id: 'PLACA_VEICULAR', label: 'Placas LPR' },
            { id: 'OBSTRUCAO_OPERACIONAL', label: 'Anomalias & Obstruções' },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setFiltroTipo(f.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                filtroTipo === f.id
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid de Auditoria e Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Coluna 1 & 2: Lista de Ocorrências com Imagem Anotada */}
        <div className="lg:col-span-2 space-y-4">
          {ocorrenciasFiltradas.map((oc) => (
            <div
              key={oc.id}
              className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs hover:border-slate-300 transition"
            >
              <div className="flex flex-col sm:flex-row gap-4">
                {/* Foto / Evidência */}
                <div className="sm:w-44 shrink-0 aspect-4/3 rounded-xl overflow-hidden bg-slate-950 relative border border-slate-200">
                  <img src={oc.fotoUrl} alt={oc.codigo} className="w-full h-full object-cover" />
                  <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/70 text-white font-mono text-[9px]">
                    IA {oc.confianca}
                  </span>
                </div>

                {/* Conteúdo */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          oc.severidade === 'CRITICA'
                            ? 'bg-rose-100 text-rose-800'
                            : oc.severidade === 'ALERTA'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {oc.severidade} · {oc.tipo.replace('_', ' ')}
                      </span>
                      <span className="text-[11px] text-slate-400 font-mono">{oc.tempo}</span>
                    </div>

                    <h3 className="text-sm font-bold text-slate-900 mt-2">{oc.descricao}</h3>

                    <div className="mt-2 text-xs text-slate-600 space-y-1">
                      <div className="flex items-center gap-1.5">
                        <i className="fa-solid fa-video text-slate-400 text-[11px]"></i>
                        <span className="font-semibold text-slate-700">{oc.camera}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <i className="fa-solid fa-id-card text-slate-400 text-[11px]"></i>
                        <span>{oc.colaborador}</span>
                      </div>
                    </div>
                  </div>

                  {/* Ações */}
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] font-mono text-slate-400">{oc.codigo}</span>
                    <button
                      onClick={() => setModalLaudo(oc)}
                      className="px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-xs transition flex items-center gap-1.5"
                    >
                      <i className="fa-solid fa-file-shield text-xs"></i> Ver Laudo Pericial
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Coluna 3: Scanner de EPIs e Métricas de Conformidade */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Scanner de EPIs ao Vivo</span>
              <span className="text-xs font-bold text-emerald-700 font-mono bg-emerald-50 px-2 py-0.5 rounded">98.4% OK</span>
            </div>

            <div className="mt-4 space-y-3 text-xs">
              {[
                { nome: 'Capacete de Segurança (NR-10/35)', conformidade: 99.2, status: 'Excelente' },
                { nome: 'Colete Refletivo Alta Visibilidade', conformidade: 98.7, status: 'Excelente' },
                { nome: 'Botinas de Biqueira de Aço', conformidade: 99.5, status: 'Excelente' },
                { nome: 'Óculos de Proteção Contra Impacto', conformidade: 96.1, status: 'Atenção Canteiro' },
                { nome: 'Protetor Auricular de Inserção', conformidade: 98.9, status: 'Excelente' },
              ].map((epi, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between font-medium">
                    <span className="text-slate-700">{epi.nome}</span>
                    <span className="font-bold font-mono text-emerald-700">{epi.conformidade}%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-emerald-600 h-full rounded-full" style={{ width: `${epi.conformidade}%` }}></div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 leading-relaxed">
              <i className="fa-solid fa-shield-halved text-emerald-600 mr-1.5"></i>
              Disparo automático de notificações via <strong>WhatsApp Cloud API</strong> ao detectar 2 violações consecutivas do mesmo operador.
            </div>
          </div>
        </div>
      </div>

      {/* Modal de Laudo Pericial se selecionado */}
      {modalLaudo && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-2xl w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-emerald-600"></span>
                <h3 className="text-base font-bold text-slate-900">Laudo Pericial de Segurança por IA · {modalLaudo.codigo}</h3>
              </div>
              <button
                onClick={() => setModalLaudo(null)}
                className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center font-bold"
              >
                ✕
              </button>
            </div>

            <div className="aspect-video w-full rounded-xl overflow-hidden bg-black">
              <img src={modalLaudo.fotoUrl} alt={modalLaudo.codigo} className="w-full h-full object-cover" />
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-3.5 rounded-xl border border-slate-200">
              <div><strong>Câmera:</strong> {modalLaudo.camera}</div>
              <div><strong>Setor:</strong> {modalLaudo.setor}</div>
              <div><strong>Colaborador:</strong> {modalLaudo.colaborador}</div>
              <div><strong>Score de Confiança:</strong> {modalLaudo.confianca}</div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => {
                  alert('Laudo PDF gerado com carimbo digital ICP-Brasil e salvo com sucesso!');
                  setModalLaudo(null);
                }}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition"
              >
                Baixar Laudo PDF
              </button>
              <button
                onClick={() => {
                  alert('Alerta e evidência fotográfica despachados via WhatsApp para a equipe de segurança!');
                  setModalLaudo(null);
                }}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition flex items-center gap-1.5"
              >
                <i className="fa-brands fa-whatsapp"></i> Despachar WhatsApp
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
