'use client';

import React from 'react';

export function SecurityAnalytics() {
  const kpis = [
    { label: 'Pessoas Identificadas Hoje', valor: '1.420', sub: '+18% vs ontem', cor: 'text-slate-900' },
    { label: 'Conformidade Geral de EPIs', valor: '98.6%', sub: 'Meta > 95% atingida', cor: 'text-emerald-700' },
    { label: 'Veículos Fiscalizados (LPR)', valor: '342', sub: '100% manifestos OK', cor: 'text-sky-700' },
    { label: 'Latência de Inferência IA', valor: '17.8 ms', sub: 'Pipeline YOLOv8 Edge', cor: 'text-emerald-700' },
  ];

  const fluxoSetores = [
    { setor: 'Pavilhão Comercial Show Safra', total: 680, pico: '14h - 16h', status: 'Fluxo Intenso' },
    { setor: 'Lote Corporativo ILHA-01 (150 m²)', total: 145, pico: '10h - 12h', status: 'Montagem Ativa' },
    { setor: 'Portaria & Docas Logísticas Sul', total: 290, pico: '07h - 09h', status: 'Descarga Contínua' },
    { setor: 'Subestação Elétrica 30 kVA', total: 18, pico: '08h - 09h', status: 'Acesso Restrito' },
    { setor: 'Alameda Estande Fácil Modular', total: 410, pico: '13h - 15h', status: 'Montagem Ágil' },
  ];

  const projecao7Dias = [
    { dia: '05/Dez', previstas: 4, observadas: 3, fluxo: '1.450' },
    { dia: '06/Dez', previstas: 5, observadas: 4, fluxo: '1.680' },
    { dia: '07/Dez', previstas: 6, observadas: 5, fluxo: '1.920' },
    { dia: '08/Dez', previstas: 3, observadas: 2, fluxo: '1.350' },
    { dia: '09/Dez', previstas: 7, observadas: '—', fluxo: '2.200 (Prev)' },
    { dia: '10/Dez', previstas: 8, observadas: '—', fluxo: '2.500 (Prev)' },
    { dia: '11/Dez', previstas: 4, observadas: '—', fluxo: '1.800 (Prev)' },
  ];

  return (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-bold uppercase tracking-wider mb-1">
            <i className="fa-solid fa-chart-line text-emerald-600"></i>
            Telemetria & Inteligência Preditiva Ultra
          </div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Analíticas de Segurança & Inteligência Operacional</h2>
          <p className="text-xs text-slate-500">Métricas consolidadas, heatmap de circulação, previsões para 7 dias e telemetria de hardware.</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-slate-50 text-slate-700 font-mono text-xs font-bold border border-slate-200">
            Worker RTSP: <strong className="text-emerald-700">ONLINE (240 FPS)</strong>
          </span>
        </div>
      </div>

      {/* Grid de KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, idx) => (
          <div key={idx} className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs">
            <span className="text-xs font-medium text-slate-500 block">{kpi.label}</span>
            <div className={`text-2xl font-black font-mono mt-1 ${kpi.cor}`}>{kpi.valor}</div>
            <span className="text-[11px] text-slate-400 mt-1 block">{kpi.sub}</span>
          </div>
        ))}
      </div>

      {/* Gráficos e Tabelas de Circulação */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Heatmap e Fluxo por Setor */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="text-sm font-bold text-slate-900">Densidade de Circulação por Setor</h3>
            <span className="text-xs font-semibold text-emerald-700">Show Safra MT 2027</span>
          </div>

          <div className="space-y-3">
            {fluxoSetores.map((s, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between text-xs">
                <div>
                  <h4 className="font-bold text-slate-800">{s.setor}</h4>
                  <span className="text-[11px] text-slate-500">Horário de Pico: {s.pico}</span>
                </div>
                <div className="text-right">
                  <div className="font-mono font-bold text-slate-900">{s.total} acessos</div>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                    {s.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Projeção Preditiva dos Próximos 7 Dias */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="text-sm font-bold text-slate-900">Projeção Preditiva de Violações & Fluxo (7 Dias)</h3>
            <span className="text-xs font-mono font-bold text-slate-500">Modelo ARIMA + LSTM</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-slate-100 text-[10px] uppercase font-bold text-slate-400">
                  <th className="py-2">Data</th>
                  <th className="py-2 text-center">Previstas</th>
                  <th className="py-2 text-center">Observadas</th>
                  <th className="py-2 text-right">Fluxo Previsto</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {projecao7Dias.map((p, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 transition">
                    <td className="py-2.5 font-bold text-slate-800">{p.dia}</td>
                    <td className="py-2.5 text-center font-mono text-amber-700 font-bold">{p.previstas}</td>
                    <td className="py-2.5 text-center font-mono font-bold text-slate-700">{p.observadas}</td>
                    <td className="py-2.5 text-right font-mono text-emerald-700">{p.fluxo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 text-xs text-amber-900 leading-relaxed">
            <strong>Recomendação Preditiva da IA:</strong> Reforçar equipe de fiscalização de EPIs no dia <strong>10/Dez</strong>, pico estimado de montagem de estandes especiais LX BR e Estande Fácil.
          </div>
        </div>
      </div>

      {/* Telemetria de Hardware & System Health */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-2xs">
        <h3 className="text-sm font-bold text-slate-900 pb-3 border-b border-slate-100 mb-4">
          Telemetria do Worker RTSP no Google Cloud Platform (`laux-one-prod`)
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Worker RTSP</span>
            <strong className="text-emerald-700 font-mono text-sm">ONLINE (Uptime 18d)</strong>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Processamento Agregado</span>
            <strong className="text-slate-900 font-mono text-sm">240.0 FPS</strong>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
            <span className="text-slate-400 block text-[10px] uppercase font-bold">GPU Tensor Core</span>
            <strong className="text-slate-900 font-mono text-sm">39.4% (NVIDIA L4)</strong>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
            <span className="text-slate-400 block text-[10px] uppercase font-bold">WhatsApp Cloud API</span>
            <strong className="text-emerald-700 font-mono text-sm">CONECTADO (WAHA)</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
