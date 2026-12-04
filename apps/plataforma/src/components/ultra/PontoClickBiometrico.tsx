'use client';

import React, { useState } from 'react';

export function PontoClickBiometrico() {
  const [etapa, setEtapa] = useState<'pronto' | 'escaneando' | 'sucesso'>('pronto');
  const [tipoBatida, setTipoBatida] = useState<'ENTRADA' | 'SAIDA_ALMOCO' | 'RETORNO_ALMOCO' | 'SAIDA'>('ENTRADA');
  const [comprovante, setComprovante] = useState<any | null>(null);

  const iniciarReconhecimento = () => {
    setEtapa('escaneando');
    setTimeout(() => {
      const nsr = Math.floor(100000 + Math.random() * 900000);
      setComprovante({
        nsr,
        horario: new Date().toLocaleTimeString('pt-BR'),
        data: new Date().toLocaleDateString('pt-BR'),
        colaborador: 'Rodrigo Ribeiro Gonçalves',
        matricula: 'UISA-0892106',
        cargo: 'Super Admin & Engenheiro Coordenador',
        scoreFacial: '99.8%',
        liveness: 'Aprovado (Piscada + Textura 3D OK)',
        cercaGps: 'Dentro do Raio (2.4m da Ilha-01)',
        hashSha256: 'a4b8c9d0e1f234567890abcdef1234567890abcdef1234567890abcdef123456',
        tipo: tipoBatida,
      });
      setEtapa('sucesso');
    }, 1800);
  };

  const resetar = () => {
    setEtapa('pronto');
    setComprovante(null);
  };

  return (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-800 text-[11px] font-bold uppercase tracking-wider mb-1">
            <i className="fa-solid fa-fingerprint text-teal-600"></i>
            Tecnologia PontoClick Ultra · Portaria 671 MTE (REP-P)
          </div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Ponto Eletrônico Biométrico & Cerca Virtual GPS</h2>
          <p className="text-xs text-slate-500">Reconhecimento facial instantâneo (&lt; 300ms) com prova de vida anti-spoofing e validação de perímetro no Pavilhão.</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-200 text-center">
            <span className="text-[10px] text-slate-500 uppercase font-bold block">Cerca Eletrônica</span>
            <span className="text-xs font-bold text-emerald-700 flex items-center justify-center gap-1 mt-0.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> Ativa (Raio 150m)
            </span>
          </div>
        </div>
      </div>

      {/* Grid Principal: Quiosque Biométrico e Espelho Diário */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quiosque Biométrico com Câmera */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <span className="text-xs font-bold text-slate-700">Quiosque Facial Touch</span>
              <span className="text-xs font-mono font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded">
                REP-P ONLINE
              </span>
            </div>

            {/* Seletor de Tipo de Batida */}
            <div className="grid grid-cols-2 gap-2 mt-4 text-xs font-semibold">
              {[
                { id: 'ENTRADA', label: '1. Entrada' },
                { id: 'SAIDA_ALMOCO', label: '2. Saída Almoço' },
                { id: 'RETORNO_ALMOCO', label: '3. Retorno Almoço' },
                { id: 'SAIDA', label: '4. Saída' },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTipoBatida(t.id as any)}
                  className={`p-2 rounded-xl border text-center transition ${
                    tipoBatida === t.id
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-800 font-bold'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Simulador da Câmera Facial com Bounding Oval */}
            <div className="mt-5 relative aspect-square w-full max-w-[280px] mx-auto rounded-2xl overflow-hidden bg-slate-950 flex items-center justify-center border-2 border-slate-800 shadow-inner">
              <img
                src="/assets/ultra/plant/planta_uisa_tech.webp"
                alt="Feed da Câmera"
                className="absolute inset-0 w-full h-full object-cover opacity-40 blur-[1px]"
              />

              {/* Guia Oval Facial */}
              <div
                className={`relative z-10 w-48 h-64 rounded-[50%] border-2 transition-all flex flex-col items-center justify-center p-4 ${
                  etapa === 'escaneando'
                    ? 'border-emerald-400 bg-emerald-500/10 shadow-[0_0_20px_rgba(16,185,129,0.4)] animate-pulse'
                    : etapa === 'sucesso'
                    ? 'border-emerald-500 bg-emerald-500/20'
                    : 'border-slate-400/60 bg-black/40'
                }`}
              >
                {etapa === 'pronto' && (
                  <div className="text-center text-white space-y-1">
                    <i className="fa-solid fa-face-smile text-3xl text-emerald-400 mb-1"></i>
                    <p className="text-[11px] font-bold">Posicione seu rosto</p>
                    <span className="text-[9px] text-slate-300 block">Liveness automático</span>
                  </div>
                )}

                {etapa === 'escaneando' && (
                  <div className="text-center text-white space-y-2">
                    <i className="fa-solid fa-spinner fa-spin text-3xl text-emerald-400"></i>
                    <p className="text-[11px] font-bold">Verificando liveness...</p>
                    <span className="text-[9px] text-emerald-300 font-mono block">Extraindo embeddings 3D</span>
                  </div>
                )}

                {etapa === 'sucesso' && (
                  <div className="text-center text-white space-y-1">
                    <i className="fa-solid fa-circle-check text-4xl text-emerald-400"></i>
                    <p className="text-xs font-bold">Rosto Identificado!</p>
                    <span className="text-[9px] text-emerald-300 font-mono block">Score: 99.8%</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Botões de Ação */}
          <div className="mt-5">
            {etapa !== 'sucesso' ? (
              <button
                disabled={etapa === 'escaneando'}
                onClick={iniciarReconhecimento}
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs transition flex items-center justify-center gap-2"
              >
                <i className="fa-solid fa-camera"></i>
                {etapa === 'escaneando' ? 'Identificando...' : 'Bater Ponto Facial Agora'}
              </button>
            ) : (
              <button
                onClick={resetar}
                className="w-full py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition"
              >
                Novo Registro
              </button>
            )}
          </div>
        </div>

        {/* Coluna 2 & 3: Comprovante REP-P e Espelho Diário */}
        <div className="lg:col-span-2 space-y-4">
          {/* Cartão de Comprovante Emitido */}
          {comprovante ? (
            <div className="bg-emerald-50/80 border border-emerald-200 rounded-2xl p-5 text-xs text-emerald-950 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-emerald-200">
                <span className="font-bold flex items-center gap-1.5 text-emerald-800">
                  <i className="fa-solid fa-receipt"></i> Comprovante Oficial REP-P (Portaria 671 MTE)
                </span>
                <span className="font-mono text-[11px] text-emerald-700">NSR #{comprovante.nsr}</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                <div><strong>Colaborador:</strong> {comprovante.colaborador}</div>
                <div><strong>Matrícula:</strong> {comprovante.matricula}</div>
                <div><strong>Tipo:</strong> {comprovante.tipo}</div>
                <div><strong>Horário:</strong> {comprovante.horario} - {comprovante.data}</div>
                <div><strong>Biometria:</strong> {comprovante.scoreFacial}</div>
                <div><strong>Cerca GPS:</strong> {comprovante.cercaGps}</div>
              </div>

              <div className="pt-2 border-t border-emerald-200 text-[10px] font-mono text-emerald-800 truncate">
                Hash SHA-256: {comprovante.hashSha256}
              </div>
            </div>
          ) : null}

          {/* Espelho Diário da Equipe no Canteiro Show Safra */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-2xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Espelho de Ponto · Equipe no Canteiro</h3>
                <p className="text-xs text-slate-500">28 colaboradores registrados hoje no Pavilhão Show Safra MT</p>
              </div>
              <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                100% Presentes
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b border-slate-100 text-[10px] uppercase font-bold text-slate-400">
                    <th className="py-2">Colaborador</th>
                    <th className="py-2">Empresa</th>
                    <th className="py-2 text-center">Entrada</th>
                    <th className="py-2 text-center">Almoço</th>
                    <th className="py-2 text-center">Saída</th>
                    <th className="py-2 text-center">Score Face</th>
                    <th className="py-2 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {[
                    { nome: 'Rodrigo Ribeiro Gonçalves', mat: 'UISA-0892106', emp: 'UISA / Laux', ent: '07:45', alm: '12:05 - 13:02', sai: '—', score: '99.8%', status: 'Presente' },
                    { nome: 'Marcos Vinicius de Souza', mat: 'LXBR-8491', emp: 'LX BR Montadora', ent: '07:30', alm: '12:00 - 13:00', sai: '—', score: '99.2%', status: 'Presente' },
                    { nome: 'Carlos Eduardo Oliveira', mat: 'EF-2091', emp: 'Estande Fácil', ent: '08:00', alm: '12:15 - 13:10', sai: '—', score: '98.9%', status: 'Presente' },
                    { nome: 'Ana Paula Ferreira', mat: 'HEV-3104', emp: 'Hub EV Gestão', ent: '08:15', alm: 'Em Intervalo', sai: '—', score: '99.5%', status: 'Intervalo' },
                  ].map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50 transition">
                      <td className="py-2.5">
                        <strong className="text-slate-800 block">{row.nome}</strong>
                        <span className="text-[10px] text-slate-400 font-mono">{row.mat}</span>
                      </td>
                      <td className="py-2.5 text-slate-600">{row.emp}</td>
                      <td className="py-2.5 text-center font-mono font-bold text-slate-800">{row.ent}</td>
                      <td className="py-2.5 text-center font-mono text-slate-600">{row.alm}</td>
                      <td className="py-2.5 text-center font-mono text-slate-400">{row.sai}</td>
                      <td className="py-2.5 text-center font-mono text-emerald-700 font-bold">{row.score}</td>
                      <td className="py-2.5 text-right">
                        <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-bold text-[10px]">
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
