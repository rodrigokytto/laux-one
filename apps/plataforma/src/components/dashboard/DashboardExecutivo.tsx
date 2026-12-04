'use client';

import React from 'react';

export function DashboardExecutivo() {
  const kpis = [
    {
      empresa: 'LX BR (Estandes Personalizados)',
      cor: 'border-emerald-500',
      badgeCor: 'bg-emerald-50 text-emerald-800',
      receita: 'R$ 1.840.000',
      projetos: 18,
      status: 'Marcenaria & Montagem 100% no cronograma'
    },
    {
      empresa: 'Estande Fácil (Modulares Ágeis)',
      cor: 'border-blue-500',
      badgeCor: 'bg-blue-50 text-blue-800',
      receita: 'R$ 620.000',
      projetos: 42,
      status: 'Módulos de alumínio e testes elétricos OK'
    },
    {
      empresa: 'Hub EV (Pavilhão, Feiras & Gestão)',
      cor: 'border-amber-500',
      badgeCor: 'bg-amber-50 text-amber-800',
      receita: 'R$ 2.450.000',
      projetos: 86,
      status: '88% dos lotes ocupados · Lote ILHA-01 faturado'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
            Visão Consolidada do Ecossistema
          </span>
          <h1 className="text-2xl font-black text-slate-900 mt-2">Dashboard Executivo · Safra 2027</h1>
          <p className="text-xs text-slate-500">Acompanhamento unificado das 3 empresas: LX BR, Estande Fácil e Hub EV.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 bg-slate-50 rounded-xl border border-slate-200 text-right">
            <span className="text-[10px] text-slate-400 block uppercase font-bold">Faturamento Total Integrado</span>
            <span className="text-lg font-black text-emerald-700 font-mono">R$ 4.910.000,00</span>
          </div>
        </div>
      </div>

      {/* Grid das 3 Empresas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {kpis.map((kpi, idx) => (
          <div key={idx} className={`bg-white rounded-2xl border-l-4 ${kpi.cor} border-y border-r border-slate-200/80 p-5 shadow-xs flex flex-col justify-between`}>
            <div>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${kpi.badgeCor}`}>
                {kpi.empresa}
              </span>
              <div className="mt-3">
                <span className="text-xs text-slate-400 font-medium">Volume Faturado</span>
                <p className="text-2xl font-black text-slate-900 font-mono">{kpi.receita}</p>
              </div>
              <p className="text-xs text-slate-600 mt-2">
                Estandes/Contratos: <strong className="text-slate-900">{kpi.projetos} contratos ativos</strong>
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
              <span>{kpi.status}</span>
              <span className="text-emerald-600 font-bold">✓ Homologado</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
