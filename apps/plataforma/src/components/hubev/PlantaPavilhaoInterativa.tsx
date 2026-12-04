'use client';

import React, { useState } from 'react';

export interface LotePavilhao {
  id: string;
  codigo: string;
  setor: string;
  metragem: number;
  dimensoes: string;
  valor: number;
  descontoPct?: number;
  valorFinal?: number;
  status: 'DISPONIVEL' | 'RESERVADO' | 'CONFIRMADO';
  categoria: 'ILHA_MASTER' | 'PADRAO' | 'ESQUINA';
  expositorNome?: string;
  compradorCnpj?: string;
  compradorContato?: string;
  compradorEmail?: string;
  compradorTelefone?: string;
  contratoNumero?: string;
  faturaNumero?: string;
  osNumero?: number;
  artCrea?: string;
  cargaEletrica?: string;
  peDireito?: string;
  observacoes?: string;
  destaque?: boolean;
}

export const LOTES_PAVILHAO_INICIAIS: LotePavilhao[] = [
  {
    id: 'lote-ilha-01',
    codigo: 'ILHA-01',
    setor: 'Pavilhão Central Nobre',
    metragem: 150,
    dimensoes: '15.0m x 10.0m',
    valor: 89500,
    descontoPct: 0,
    valorFinal: 89500,
    status: 'CONFIRMADO',
    categoria: 'ILHA_MASTER',
    expositorNome: 'UISA Bioenergia S/A',
    compradorCnpj: '04.891.283/0001-00',
    compradorContato: 'Rodrigo Ribeiro Gonçalves',
    compradorEmail: 'rodrigo.goncalves@uisa.com.br',
    compradorTelefone: '(65) 99881-2200',
    contratoNumero: 'CTR-2026-LX-089',
    faturaNumero: 'FAT-2026-089',
    osNumero: 1042,
    artCrea: 'ART CREA-MT nº 2026-11409-MT',
    cargaEletrica: '30 kVA Trifásico com DR',
    peDireito: '6.0m (Mezanino)',
    observacoes: 'Estande Master Corporativo UISA & Grupo Laux. Mezanino estrutural 6m, Lounge VIP de Bioenergia climatizado, auditório e acabamento alto padrão LX BR.',
    destaque: true
  },
  {
    id: 'lote-a-12',
    codigo: 'A-12',
    setor: 'Pavilhão Comercial A',
    metragem: 72,
    dimensoes: '12.0m x 6.0m',
    valor: 38500,
    descontoPct: 0,
    valorFinal: 38500,
    status: 'CONFIRMADO',
    categoria: 'ESQUINA',
    expositorNome: 'Agro Safra MT S/A',
    compradorCnpj: '14.882.910/0001-44',
    compradorContato: 'Carlos Eduardo Silva',
    compradorEmail: 'expositor@lauxbrasil.com.br',
    compradorTelefone: '(65) 99654-1100',
    contratoNumero: 'CTR-2026-LX-088',
    faturaNumero: 'FAT-2026-088',
    osNumero: 1043,
    artCrea: 'ART CREA-MT nº 2026-09842-MT',
    cargaEletrica: '15 kVA Trifásico',
    peDireito: '4.5m',
    observacoes: 'Estande Especial LX BR. Tablado elevado com rampa NBR 9050, iluminação cênica LED e marcenaria customizada.',
    destaque: false
  },
  {
    id: 'lote-a-03',
    codigo: 'A-03',
    setor: 'Pavilhão Comercial A',
    metragem: 54,
    dimensoes: '9.0m x 6.0m',
    valor: 28500,
    descontoPct: 0,
    valorFinal: 28500,
    status: 'RESERVADO',
    categoria: 'PADRAO',
    expositorNome: 'Defensivos Araguaia Ltda',
    compradorCnpj: '22.334.556/0001-77',
    compradorContato: 'Fernando Mendes',
    compradorEmail: 'fernando@defensivosaraguaia.com.br',
    compradorTelefone: '(66) 99812-4433',
    contratoNumero: 'RES-2026-014',
    cargaEletrica: '10 kVA Bifásico',
    peDireito: '4.0m',
    observacoes: 'Pré-reserva de 48h para distribuidora de defensivos agrícolas do Vale do Araguaia.'
  },
  {
    id: 'lote-c-01',
    codigo: 'C-01',
    setor: 'Área Externa Maquinários',
    metragem: 90,
    dimensoes: '15.0m x 6.0m',
    valor: 42000,
    descontoPct: 0,
    valorFinal: 42000,
    status: 'DISPONIVEL',
    categoria: 'ESQUINA',
    artCrea: 'ART de Carga Pesada CREA-MT',
    cargaEletrica: '20 kVA Trifásico',
    peDireito: 'Livre (Área Externa)',
    observacoes: 'Área externa destinada a colheitadeiras, tratores, pulverizadores autopropelidos e drones agrícolas.'
  }
];

export function PlantaPavilhaoInterativa() {
  const [lotes, setLotes] = useState<LotePavilhao[]>(LOTES_PAVILHAO_INICIAIS);
  const [loteSelecionado, setLoteSelecionado] = useState<LotePavilhao>(LOTES_PAVILHAO_INICIAIS[0]);
  const [modalAberto, setModalAberto] = useState<boolean>(false);
  const [abaModal, setAbaModal] = useState<'dados' | 'valores' | 'observacoes' | 'venda'>('dados');
  const [modalSucessoAberto, setModalSucessoAberto] = useState<boolean>(false);
  const [ultimoRecibo, setUltimoRecibo] = useState<any>(null);
  const [formLote, setFormLote] = useState<LotePavilhao>({ ...LOTES_PAVILHAO_INICIAIS[0] });

  const vgvTotal = lotes.reduce((acc, l) => acc + (l.valorFinal || l.valor), 0);
  const totalVendido = lotes.filter(l => l.status === 'CONFIRMADO').reduce((acc, l) => acc + (l.valorFinal || l.valor), 0);
  const totalDisponivel = lotes.filter(l => l.status === 'DISPONIVEL').reduce((acc, l) => acc + (l.valorFinal || l.valor), 0);
  const taxaOcupacao = lotes.length > 0 ? ((lotes.filter(l => l.status === 'CONFIRMADO').length / lotes.length) * 100).toFixed(1) : '0';

  const abrirEdicao = (lote: LotePavilhao, abaInicial: 'dados' | 'valores' | 'observacoes' | 'venda' = 'dados') => {
    setFormLote({ ...lote });
    setAbaModal(abaInicial);
    setModalAberto(true);
  };

  const salvarEdicao = () => {
    const atualizados = lotes.map(l => (l.id === formLote.id ? { ...formLote } : l));
    setLotes(atualizados);
    setLoteSelecionado(formLote);
    setModalAberto(false);
  };

  const concluirVendaAtrelarTudo = () => {
    const contratoNumero = `CTR-2027-LX-${Math.floor(100 + Math.random() * 900)}`;
    const faturaNumero = `FAT-2027-${Math.floor(100 + Math.random() * 900)}`;
    const osNumero = 1040 + Math.floor(Math.random() * 50);

    const loteVendido: LotePavilhao = {
      ...formLote,
      status: 'CONFIRMADO',
      contratoNumero,
      faturaNumero,
      osNumero
    };

    const atualizados = lotes.map(l => (l.id === formLote.id ? loteVendido : l));
    setLotes(atualizados);
    setLoteSelecionado(loteVendido);
    setModalAberto(false);

    setUltimoRecibo({
      lote: loteVendido.codigo,
      comprador: loteVendido.expositorNome,
      valor: loteVendido.valorFinal || loteVendido.valor,
      contrato: contratoNumero,
      fatura: faturaNumero,
      os: osNumero
    });
    setModalSucessoAberto(true);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
              HUB EV · GESTÃO COMERCIAL DO PAVILHÃO
            </span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
              Edição & Venda em Tempo Real
            </span>
          </div>
          <h2 className="text-xl font-black text-slate-900 mt-2">Planta Comercial do Pavilhão MT (Show Safra 2027)</h2>
          <p className="text-xs text-slate-500">
            Edição interativa de lotes, valores, cargas elétricas e fechamento de vendas com geração de contratos e faturas Sicredi.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => abrirEdicao(loteSelecionado, 'dados')}
            className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs border border-slate-200 transition"
          >
            ✏️ Editar Lote
          </button>
          <button
            onClick={() => abrirEdicao(loteSelecionado, 'venda')}
            className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition"
          >
            🤝 Atrelar Venda
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
        <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50">
          <span className="text-[10px] text-slate-400 block uppercase font-bold">VGV Total da Planta</span>
          <span className="text-base font-black text-slate-900 font-mono">
            R$ {vgvTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </span>
        </div>
        <div className="p-3.5 rounded-xl border border-emerald-200 bg-emerald-50/50">
          <span className="text-[10px] text-emerald-700 block uppercase font-bold">Total Vendido / Faturado</span>
          <span className="text-base font-black text-emerald-700 font-mono">
            R$ {totalVendido.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </span>
        </div>
        <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50">
          <span className="text-[10px] text-slate-400 block uppercase font-bold">Disponível para Venda</span>
          <span className="text-base font-black text-slate-900 font-mono">
            R$ {totalDisponivel.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </span>
        </div>
        <div className="p-3.5 rounded-xl border border-amber-200 bg-amber-50/50">
          <span className="text-[10px] text-amber-800 block uppercase font-bold">Taxa de Ocupação</span>
          <span className="text-base font-black text-amber-900 font-mono">{taxaOcupacao}%</span>
        </div>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 overflow-x-auto">
        <svg viewBox="0 0 800 360" className="w-full max-w-4xl mx-auto block select-none">
          <rect x="20" y="20" width="760" height="320" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="30" y="42" fill="#64748b" fontSize="10" fontWeight="bold">ENTRADA PRINCIPAL / PORTÃO 1</text>
          <text x="610" y="42" fill="#64748b" fontSize="10" fontWeight="bold">PORTÃO 2 (LOGÍSTICA)</text>

          <g onClick={() => setLoteSelecionado(lotes[1])} className="cursor-pointer">
            <rect
              x="140"
              y="60"
              width="220"
              height="60"
              rx="6"
              fill={lotes[1].status === 'CONFIRMADO' ? '#dbeafe' : '#ecfdf5'}
              stroke={loteSelecionado.id === lotes[1].id ? '#047857' : (lotes[1].status === 'CONFIRMADO' ? '#2563eb' : '#10b981')}
              strokeWidth={loteSelecionado.id === lotes[1].id ? 3 : 1.5}
            />
            <text x="160" y="88" fill="#1e40af" fontSize="11" fontWeight="bold">LOTE A-12 (72m²)</text>
            <text x="160" y="105" fill="#1e40af" fontSize="9">{lotes[1].expositorNome || 'DISPONÍVEL'}</text>
          </g>

          <g onClick={() => setLoteSelecionado(lotes[2])} className="cursor-pointer">
            <rect
              x="380"
              y="60"
              width="145"
              height="60"
              rx="6"
              fill={lotes[2].status === 'RESERVADO' ? '#fffbeb' : '#ecfdf5'}
              stroke={loteSelecionado.id === lotes[2].id ? '#047857' : (lotes[2].status === 'RESERVADO' ? '#d97706' : '#10b981')}
              strokeWidth={loteSelecionado.id === lotes[2].id ? 3 : 1.5}
            />
            <text x="400" y="88" fill="#b45309" fontSize="11" fontWeight="bold">LOTE A-03 (54m²)</text>
            <text x="400" y="105" fill="#78350f" fontSize="9">{lotes[2].expositorNome || 'RESERVADO 48H'}</text>
          </g>

          <rect x="50" y="135" width="700" height="15" fill="#f1f5f9" rx="3" />
          <text x="340" y="146" fill="#94a3b8" fontSize="8" fontWeight="bold" letterSpacing="1">ALAMEDA CENTRAL DE CIRCULAÇÃO</text>

          <rect x="50" y="225" width="700" height="14" fill="#f1f5f9" rx="3" />
          <text x="300" y="235" fill="#94a3b8" fontSize="8" fontWeight="bold" letterSpacing="1">BOULEVARD DAS GRANDES ILHAS E BIOENERGIA</text>

          <g onClick={() => setLoteSelecionado(lotes[0])} className="cursor-pointer group">
            <rect
              x="50"
              y="250"
              width="450"
              height="70"
              rx="8"
              fill={loteSelecionado.codigo === 'ILHA-01' ? '#fef3c7' : '#fffbeb'}
              stroke="#d97706"
              strokeWidth={loteSelecionado.id === lotes[0].id ? 3.5 : 2}
              strokeDasharray="6 3"
            />
            <text x="70" y="275" fill="#b45309" fontSize="12" fontWeight="900">
              ⭐ NOVO LOTE ILHA-01 · 150 m² (15 × 10m) · 4 FRENTES ABERTAS
            </text>
            <text x="70" y="295" fill="#78350f" fontSize="10" fontWeight="bold">
              ESTANDE MASTER CORPORATIVO {lotes[0].expositorNome} · CARGA {lotes[0].cargaEletrica}
            </text>
            <rect x="410" y="258" width="80" height="22" rx="4" fill="#d97706" />
            <text x="420" y="273" fill="#ffffff" fontSize="11" fontWeight="bold">R$ {Math.round(lotes[0].valor / 1000)}k</text>
          </g>

          <g onClick={() => setLoteSelecionado(lotes[3])} className="cursor-pointer">
            <rect
              x="520"
              y="250"
              width="230"
              height="70"
              rx="8"
              fill="#ecfdf5"
              stroke={loteSelecionado.id === lotes[3].id ? '#047857' : '#10b981'}
              strokeWidth={loteSelecionado.id === lotes[3].id ? 3 : 1.5}
            />
            <text x="540" y="278" fill="#065f46" fontSize="11" fontWeight="bold">LOTE C-01 (90m²)</text>
            <text x="540" y="295" fill="#047857" fontSize="9">Maquinários & Drones · R$ 42.000,00</text>
          </g>
        </svg>
      </div>

      {loteSelecionado && (
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className={`w-14 h-14 rounded-xl ${loteSelecionado.status === 'CONFIRMADO' ? 'bg-blue-600' : (loteSelecionado.status === 'RESERVADO' ? 'bg-amber-600' : 'bg-emerald-600')} text-white flex flex-col items-center justify-center font-black shadow-xs shrink-0`}>
              <span className="text-sm">{loteSelecionado.codigo}</span>
              <span className="text-[10px] font-normal">{loteSelecionado.metragem}m²</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-slate-900">Lote {loteSelecionado.codigo} · {loteSelecionado.metragem} m²</h3>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${loteSelecionado.status === 'CONFIRMADO' ? 'bg-blue-100 text-blue-800' : (loteSelecionado.status === 'RESERVADO' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800')}`}>
                  {loteSelecionado.status === 'CONFIRMADO' ? 'Vendido / Contratado' : (loteSelecionado.status === 'RESERVADO' ? 'Reservado' : 'Disponível')}
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-0.5">
                Expositor: <strong className="text-slate-900">{loteSelecionado.expositorNome || 'Livre para Comercialização'}</strong>
                {loteSelecionado.contratoNumero && <span className="ml-2 text-blue-700 font-bold">({loteSelecionado.contratoNumero})</span>}
              </p>
              <p className="text-[11px] text-slate-500 font-medium mt-0.5">
                ⚡ {loteSelecionado.cargaEletrica || '10 kVA'} · Pé-direito {loteSelecionado.peDireito || '4.0m'} · {loteSelecionado.artCrea || 'ART CREA'}
              </p>
            </div>
          </div>
          <div className="text-right">
            <span className="text-[10px] text-slate-400 block uppercase font-bold">Investimento Pavilhão</span>
            <span className="text-xl font-black text-slate-900 font-mono">
              R$ {(loteSelecionado.valorFinal || loteSelecionado.valor).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </span>
          </div>
        </div>
      )}

      {modalAberto && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl rounded-3xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <h3 className="font-bold text-slate-900">Editar Lote {formLote.codigo}</h3>
              <button onClick={() => setModalAberto(false)} className="text-slate-400 hover:text-slate-700">✕</button>
            </div>

            <div className="flex border-b border-slate-100 text-xs px-6 pt-2 gap-2 bg-slate-50/50">
              <button
                onClick={() => setAbaModal('dados')}
                className={`pb-2 px-3 font-bold border-b-2 ${abaModal === 'dados' ? 'border-emerald-600 text-emerald-700' : 'border-transparent text-slate-500'}`}
              >
                1. Dimensões
              </button>
              <button
                onClick={() => setAbaModal('valores')}
                className={`pb-2 px-3 font-bold border-b-2 ${abaModal === 'valores' ? 'border-emerald-600 text-emerald-700' : 'border-transparent text-slate-500'}`}
              >
                2. Valores
              </button>
              <button
                onClick={() => setAbaModal('observacoes')}
                className={`pb-2 px-3 font-bold border-b-2 ${abaModal === 'observacoes' ? 'border-emerald-600 text-emerald-700' : 'border-transparent text-slate-500'}`}
              >
                3. Observações
              </button>
              <button
                onClick={() => setAbaModal('venda')}
                className={`pb-2 px-3 font-bold border-b-2 ${abaModal === 'venda' ? 'border-blue-600 text-blue-700' : 'border-transparent text-slate-500'}`}
              >
                4. Atrelar Venda
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs">
              {abaModal === 'dados' && (
                <div className="space-y-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Código do Lote:</label>
                    <input
                      type="text"
                      value={formLote.codigo}
                      onChange={e => setFormLote({ ...formLote, codigo: e.target.value })}
                      className="w-full p-2 border rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Metragem (m²):</label>
                    <input
                      type="number"
                      value={formLote.metragem}
                      onChange={e => setFormLote({ ...formLote, metragem: parseFloat(e.target.value) || 0 })}
                      className="w-full p-2 border rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Status:</label>
                    <select
                      value={formLote.status}
                      onChange={e => setFormLote({ ...formLote, status: e.target.value as any })}
                      className="w-full p-2 border rounded-xl"
                    >
                      <option value="DISPONIVEL">Disponível</option>
                      <option value="RESERVADO">Reservado</option>
                      <option value="CONFIRMADO">Vendido / Confirmado</option>
                    </select>
                  </div>
                </div>
              )}

              {abaModal === 'valores' && (
                <div className="space-y-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Valor Total (R$):</label>
                    <input
                      type="number"
                      value={formLote.valor}
                      onChange={e => setFormLote({ ...formLote, valor: parseFloat(e.target.value) || 0, valorFinal: parseFloat(e.target.value) || 0 })}
                      className="w-full p-2 border rounded-xl font-mono text-emerald-700 font-bold"
                    />
                  </div>
                  <div className="p-3 bg-emerald-50 rounded-xl">
                    <span className="text-slate-600 block">Preço médio por m²:</span>
                    <strong className="text-emerald-800 text-sm font-mono">
                      R$ {formLote.metragem > 0 ? (formLote.valor / formLote.metragem).toFixed(2) : 0} / m²
                    </strong>
                  </div>
                </div>
              )}

              {abaModal === 'observacoes' && (
                <div className="space-y-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Carga Elétrica:</label>
                    <input
                      type="text"
                      value={formLote.cargaEletrica || ''}
                      onChange={e => setFormLote({ ...formLote, cargaEletrica: e.target.value })}
                      className="w-full p-2 border rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Observações Técnicas e Restrições:</label>
                    <textarea
                      rows={4}
                      value={formLote.observacoes || ''}
                      onChange={e => setFormLote({ ...formLote, observacoes: e.target.value })}
                      className="w-full p-2 border rounded-xl"
                    />
                  </div>
                </div>
              )}

              {abaModal === 'venda' && (
                <div className="space-y-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Expositor / Razão Social:</label>
                    <input
                      type="text"
                      value={formLote.expositorNome || ''}
                      onChange={e => setFormLote({ ...formLote, expositorNome: e.target.value })}
                      className="w-full p-2 border rounded-xl font-bold"
                      placeholder="Ex: UISA Bioenergia S/A"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">CNPJ do Comprador:</label>
                    <input
                      type="text"
                      value={formLote.compradorCnpj || ''}
                      onChange={e => setFormLote({ ...formLote, compradorCnpj: e.target.value })}
                      className="w-full p-2 border rounded-xl"
                      placeholder="00.000.000/0001-00"
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between bg-slate-50">
              <button onClick={() => setModalAberto(false)} className="px-3 py-2 text-slate-600">Cancelar</button>
              <div className="flex gap-2">
                <button onClick={salvarEdicao} className="px-4 py-2 bg-slate-800 text-white font-bold rounded-xl">Salvar</button>
                {abaModal === 'venda' && (
                  <button onClick={concluirVendaAtrelarTudo} className="px-4 py-2 bg-blue-600 text-white font-bold rounded-xl">
                    🚀 Concluir Venda & Atrelar Tudo
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {modalSucessoAberto && ultimoRecibo && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl p-6 text-center space-y-4">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full mx-auto flex items-center justify-center text-xl">✓</div>
            <h3 className="font-bold text-slate-900 text-base">Venda Concretizada com Sucesso!</h3>
            <p className="text-xs text-slate-500">Lote {ultimoRecibo.lote} vendido para {ultimoRecibo.comprador}.</p>
            <div className="bg-slate-50 p-3 rounded-xl text-left text-xs space-y-1">
              <div>Contrato: <strong className="text-blue-700">{ultimoRecibo.contrato}</strong></div>
              <div>Fatura Sicredi: <strong>{ultimoRecibo.fatura}</strong></div>
              <div>OS Montagem: <strong>OS nº {ultimoRecibo.os}</strong></div>
            </div>
            <button onClick={() => setModalSucessoAberto(false)} className="w-full py-2 bg-emerald-600 text-white rounded-xl font-bold text-xs">
              OK · Voltar à Planta
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
