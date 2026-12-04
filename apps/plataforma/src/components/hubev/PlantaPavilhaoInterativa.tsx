'use client';

import React, { useState } from 'react';

export interface LotePavilhao {
  id: string;
  codigo: string;
  metragem: number;
  valor: number;
  status: 'DISPONIVEL' | 'RESERVADO' | 'CONFIRMADO';
  categoria: 'ILHA_MASTER' | 'PADRAO' | 'ESQUINA';
  expositorNome?: string;
  artCrea?: string;
  cargaEletrica?: string;
  peDireito?: string;
  destaque?: boolean;
}

export const LOTES_PAVILHAO_MOCK: LotePavilhao[] = [
  {
    id: 'lote-ilha-01',
    codigo: 'ILHA-01',
    metragem: 150,
    valor: 89500,
    status: 'CONFIRMADO',
    categoria: 'ILHA_MASTER',
    expositorNome: 'UISA Bioenergia & Grupo Laux Master',
    artCrea: 'ART CREA-MT nº 2026-11409-MT',
    cargaEletrica: '30 kVA Trifásico',
    peDireito: '6.0m (Mezanino)',
    destaque: true
  },
  {
    id: 'lote-a-12',
    codigo: 'A-12',
    metragem: 72,
    valor: 45000,
    status: 'CONFIRMADO',
    categoria: 'PADRAO',
    expositorNome: 'Estande Especial LX BR',
    artCrea: 'ART CREA-MT nº 2026-09812-MT',
    cargaEletrica: '15 kVA',
    peDireito: '4.5m',
    destaque: false
  },
  {
    id: 'lote-a-03',
    codigo: 'A-03',
    metragem: 54,
    valor: 32000,
    status: 'RESERVADO',
    categoria: 'PADRAO',
    expositorNome: 'AgroQuímica Centro-Oeste',
    cargaEletrica: '10 kVA',
    peDireito: '4.0m'
  },
  {
    id: 'lote-c-01',
    codigo: 'C-01',
    metragem: 90,
    valor: 42000,
    status: 'DISPONIVEL',
    categoria: 'ESQUINA',
    cargaEletrica: '20 kVA',
    peDireito: '5.0m'
  }
];

export function PlantaPavilhaoInterativa() {
  const [loteSelecionado, setLoteSelecionado] = useState<LotePavilhao>(LOTES_PAVILHAO_MOCK[0]);

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
        <div>
          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
            HUB EV · GESTÃO COMERCIAL DO PAVILHÃO
          </span>
          <h2 className="text-xl font-black text-slate-900 mt-2">Planta Comercial do Pavilhão MT (Show Safra 2027)</h2>
          <p className="text-xs text-slate-500">Selecione os lotes no mapa SVG interativo para inspecionar metragens, cargas e contratos.</p>
        </div>
        <div className="flex items-center gap-4 text-xs font-semibold text-slate-600">
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-emerald-100 border border-emerald-500"></span> Disponível</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-amber-100 border border-amber-500"></span> Reservado</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-blue-100 border border-blue-500"></span> Confirmado</span>
        </div>
      </div>

      {/* SVG Interativo simplificado */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 overflow-x-auto">
        <svg viewBox="0 0 800 360" className="w-full max-w-4xl mx-auto block select-none">
          {/* Eixos e Vias */}
          <rect x="20" y="20" width="760" height="320" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="30" y="42" fill="#64748b" fontSize="10" fontWeight="bold">ENTRADA PRINCIPAL / PORTÃO 1</text>
          <text x="610" y="42" fill="#64748b" fontSize="10" fontWeight="bold">PORTÃO 2 (LOGÍSTICA)</text>

          {/* Lotes Fileira A */}
          <rect x="50" y="60" width="80" height="60" rx="6" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.5" className="cursor-pointer hover:opacity-80" />
          <text x="75" y="95" fill="#065f46" fontSize="12" fontWeight="bold">A-01</text>

          <rect x="140" y="60" width="80" height="60" rx="6" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.5" className="cursor-pointer hover:opacity-80" />
          <text x="165" y="95" fill="#065f46" fontSize="12" fontWeight="bold">A-02</text>

          <rect x="230" y="60" width="110" height="60" rx="6" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.5" className="cursor-pointer hover:opacity-80" />
          <text x="270" y="95" fill="#92400e" fontSize="12" fontWeight="bold">A-03</text>

          <rect x="350" y="60" width="150" height="60" rx="6" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" className="cursor-pointer hover:opacity-80" />
          <text x="385" y="88" fill="#1e40af" fontSize="11" fontWeight="bold">LOTE A-12 (72m²)</text>
          <text x="390" y="105" fill="#1e40af" fontSize="9">ESTANDE LX BR</text>

          {/* Alameda */}
          <rect x="50" y="130" width="700" height="15" fill="#f1f5f9" rx="3" />
          <text x="340" y="141" fill="#94a3b8" fontSize="8" fontWeight="bold" letterSpacing="1">ALAMEDA CENTRAL DE CIRCULAÇÃO</text>

          {/* Fileira B */}
          <rect x="50" y="155" width="80" height="60" rx="6" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.5" />
          <text x="75" y="190" fill="#065f46" fontSize="12" fontWeight="bold">B-01</text>

          <rect x="140" y="155" width="80" height="60" rx="6" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.5" />
          <text x="165" y="190" fill="#1e40af" fontSize="12" fontWeight="bold">B-02</text>

          {/* Boulevard Inferior */}
          <rect x="50" y="225" width="700" height="14" fill="#f1f5f9" rx="3" />
          <text x="300" y="235" fill="#94a3b8" fontSize="8" fontWeight="bold" letterSpacing="1">BOULEVARD DAS GRANDES ILHAS E BIOENERGIA</text>

          {/* NOVO LOTE ILHA-01 (150m²) */}
          <g onClick={() => setLoteSelecionado(LOTES_PAVILHAO_MOCK[0])} className="cursor-pointer group">
            <rect
              x="50"
              y="250"
              width="450"
              height="70"
              rx="8"
              fill={loteSelecionado.codigo === 'ILHA-01' ? '#fef3c7' : '#fffbeb'}
              stroke="#d97706"
              strokeWidth="2.5"
              strokeDasharray="6 3"
            />
            <text x="70" y="275" fill="#b45309" fontSize="12" fontWeight="900">
              ⭐ NOVO LOTE ILHA-01 · 150 m² (15 × 10m) · 4 FRENTES ABERTAS
            </text>
            <text x="70" y="295" fill="#78350f" fontSize="10" fontWeight="bold">
              ESTANDE MASTER CORPORATIVO UISA & LX BR · MEZANINO 6M · CARGA 30 kVA · ART nº 2026-11409-MT
            </text>
            <rect x="410" y="258" width="80" height="22" rx="4" fill="#d97706" />
            <text x="420" y="273" fill="#ffffff" fontSize="11" fontWeight="bold">R$ 89.500</text>
          </g>

          {/* Lote C-01 */}
          <g onClick={() => setLoteSelecionado(LOTES_PAVILHAO_MOCK[3])} className="cursor-pointer">
            <rect x="520" y="250" width="230" height="70" rx="8" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.5" />
            <text x="540" y="278" fill="#065f46" fontSize="11" fontWeight="bold">LOTE C-01 (90m²)</text>
            <text x="540" y="295" fill="#047857" fontSize="9">Maquinários & Drones · R$ 42.000,00</text>
          </g>
        </svg>
      </div>

      {/* Detalhe do Lote Selecionado */}
      {loteSelecionado && (
        <div className="mt-6 p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className={`w-14 h-14 rounded-xl ${loteSelecionado.destaque ? 'bg-amber-600' : 'bg-emerald-600'} text-white flex flex-col items-center justify-center font-black shadow-xs shrink-0`}>
              <span className="text-sm">{loteSelecionado.codigo}</span>
              <span className="text-[10px] font-normal">{loteSelecionado.metragem}m²</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-slate-900">Lote {loteSelecionado.codigo} · {loteSelecionado.metragem} m²</h3>
                {loteSelecionado.destaque && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-amber-100 text-amber-900 border border-amber-300">
                    ⭐ NOVO LOTE DESENVOLVIDO
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-600 mt-0.5">
                Expositor: <strong className="text-slate-900">{loteSelecionado.expositorNome || 'Disponível para Reserva'}</strong>
              </p>
              {loteSelecionado.artCrea && (
                <p className="text-[11px] text-amber-800 font-medium mt-0.5">
                  ⚡ {loteSelecionado.cargaEletrica} · Pé-direito {loteSelecionado.peDireito} · {loteSelecionado.artCrea} · Conciliação Sicredi
                </p>
              )}
            </div>
          </div>
          <div className="text-right">
            <span className="text-[10px] text-slate-400 block uppercase font-bold">Investimento Pavilhão</span>
            <span className="text-xl font-black text-slate-900 font-mono">
              R$ {loteSelecionado.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
