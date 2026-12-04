'use client';

import React, { useState } from 'react';

export interface CameraStream {
  id: string;
  codigo: string;
  nome: string;
  setor: string;
  rtspUrl: string;
  status: 'ANALISANDO' | 'ONLINE' | 'ALERTA' | 'OFFLINE';
  fps: number;
  latencia: number;
  resolucao: string;
  previewUrl: string;
  alerta?: string;
  pessoas: number;
}

const CAMERAS_INICIAIS: CameraStream[] = [
  {
    id: 'cam-01',
    codigo: 'CAM-01',
    nome: 'Pavilhão Central · Lote ILHA-01 (150 m²)',
    setor: 'Pavilhão Comercial',
    rtspUrl: 'rtsp://stream.lauxone.com/pav-01',
    status: 'ANALISANDO',
    fps: 30,
    latencia: 16,
    resolucao: '1080p FHD',
    previewUrl: '/assets/ultra/plant/planta_uisa_tech.webp',
    alerta: '6 montadores identificados · EPIs 100% OK',
    pessoas: 6,
  },
  {
    id: 'cam-02',
    codigo: 'CAM-02',
    nome: 'Canteiro de Montagem Estrutural & Tablado',
    setor: 'Canteiro Show Safra',
    rtspUrl: 'rtsp://stream.lauxone.com/can-02',
    status: 'ALERTA',
    fps: 30,
    latencia: 19,
    resolucao: '1080p FHD',
    previewUrl: '/assets/ultra/plant/planta_uisa_cad_clean.webp',
    alerta: 'Operador sem óculos de proteção (NR-12)',
    pessoas: 4,
  },
  {
    id: 'cam-03',
    codigo: 'CAM-03',
    nome: 'Portaria Principal & Doca Logística Sul',
    setor: 'Portaria & Docas',
    rtspUrl: 'rtsp://stream.lauxone.com/doc-03',
    status: 'ANALISANDO',
    fps: 30,
    latencia: 22,
    resolucao: '4K UHD',
    previewUrl: '/assets/ultra/plant/planta_uisa_satelite.webp',
    alerta: 'Placa LPR: Scania RZA-4D92 liberada',
    pessoas: 2,
  },
  {
    id: 'cam-04',
    codigo: 'CAM-04',
    nome: 'Subestação Elétrica 30 kVA & Gerador',
    setor: 'Infraestrutura Técnica',
    rtspUrl: 'rtsp://stream.lauxone.com/sub-04',
    status: 'ANALISANDO',
    fps: 30,
    latencia: 14,
    resolucao: '1080p FHD',
    previewUrl: '/assets/ultra/plant/planta_uisa_hybrid.webp',
    alerta: 'Manutenção disjuntor 30 kVA ART Homologada',
    pessoas: 1,
  },
  {
    id: 'cam-05',
    codigo: 'CAM-05',
    nome: 'Alameda Estande Fácil · Lotes 9 a 54 m²',
    setor: 'Estande Fácil Modular',
    rtspUrl: 'rtsp://stream.lauxone.com/mod-05',
    status: 'ANALISANDO',
    fps: 30,
    latencia: 18,
    resolucao: '1080p FHD',
    previewUrl: '/assets/ultra/plant/planta_uisa_tech.webp',
    pessoas: 9,
  },
  {
    id: 'cam-06',
    codigo: 'CAM-06',
    nome: 'Almoxarifado & Insumos de Montagem',
    setor: 'Logística & Estoque',
    rtspUrl: 'rtsp://stream.lauxone.com/alm-06',
    status: 'ANALISANDO',
    fps: 30,
    latencia: 17,
    resolucao: '1080p FHD',
    previewUrl: '/assets/ultra/plant/planta_uisa_cad_clean.webp',
    pessoas: 3,
  },
  {
    id: 'cam-07',
    codigo: 'CAM-07',
    nome: 'Doca Norte · Descarga Marcenaria LX BR',
    setor: 'Portaria & Docas',
    rtspUrl: 'rtsp://stream.lauxone.com/doc-07',
    status: 'ANALISANDO',
    fps: 30,
    latencia: 20,
    resolucao: '1080p FHD',
    previewUrl: '/assets/ultra/plant/planta_uisa_dark.webp',
    pessoas: 5,
  },
  {
    id: 'cam-08',
    codigo: 'CAM-08',
    nome: 'Praça de Convivência & Alimentação',
    setor: 'Convivência Pavilhão',
    rtspUrl: 'rtsp://stream.lauxone.com/des-08',
    status: 'ANALISANDO',
    fps: 30,
    latencia: 15,
    resolucao: '1080p FHD',
    previewUrl: '/assets/ultra/plant/planta_uisa_satelite.webp',
    pessoas: 14,
  },
];

export function MultiCameraLiveView() {
  const [layout, setLayout] = useState<1 | 4 | 9 | 16>(4);
  const [presetAtivo, setPresetAtivo] = useState<string>('todos');
  const [exibirBoxes, setExibirBoxes] = useState<boolean>(true);
  const [cameraFoco, setCameraFoco] = useState<string | null>(null);
  const [cameras, setCameras] = useState<CameraStream[]>(CAMERAS_INICIAIS);

  const camerasVisiveis = cameras.slice(0, layout);

  const gridClass =
    layout === 1
      ? 'grid-cols-1'
      : layout === 4
      ? 'grid-cols-1 md:grid-cols-2'
      : layout === 9
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
      : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4';

  const dispararAnalise = (id: string) => {
    alert(`Análise instantânea de IA disparada para a câmera ${id}. Modelo YOLOv8 + FaceNet executados com sucesso.`);
  };

  const capturarSnapshot = (nome: string) => {
    alert(`Snapshot de alta resolução capturado com sucesso da câmera [${nome}]. Evidência arquivada no Cloud Storage com carimbo digital.`);
  };

  return (
    <div className="space-y-6">
      {/* Barra de Ferramentas Superior */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-bold uppercase tracking-wider mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Pipeline RTSP Ultra Ativo · 240 FPS
          </div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Multi-Camera Live View · Pavilhão & Montagem</h2>
          <p className="text-xs text-slate-500">Monitoramento contínuo em tempo real com inferência de IA na borda (Edge-first).</p>
        </div>

        {/* Controles de Layout e Bounding Boxes */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Seletor de Bounding Boxes */}
          <button
            onClick={() => setExibirBoxes(!exibirBoxes)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition flex items-center gap-1.5 ${
              exibirBoxes
                ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <i className={`fa-solid ${exibirBoxes ? 'fa-eye' : 'fa-eye-slash'}`}></i>
            Overlay IA: {exibirBoxes ? 'Ativo' : 'Oculto'}
          </button>

          {/* Seletor de Grid */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              onClick={() => setLayout(1)}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                layout === 1 ? 'bg-white text-emerald-800 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              1x1
            </button>
            <button
              onClick={() => setLayout(4)}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                layout === 4 ? 'bg-white text-emerald-800 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              2x2 Quad
            </button>
            <button
              onClick={() => setLayout(9)}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                layout === 9 ? 'bg-white text-emerald-800 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              3x3
            </button>
            <button
              onClick={() => setLayout(16)}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                layout === 16 ? 'bg-white text-emerald-800 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              4x4 Wall
            </button>
          </div>
        </div>
      </div>

      {/* Grade de Câmeras */}
      <div className={`grid ${gridClass} gap-4`}>
        {camerasVisiveis.map((cam) => (
          <div
            key={cam.id}
            className="group relative bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 shadow-md flex flex-col justify-between"
          >
            {/* Visualização de Vídeo / Frame */}
            <div className="relative aspect-video w-full bg-slate-900 overflow-hidden">
              <img
                src={cam.previewUrl}
                alt={cam.nome}
                className="w-full h-full object-cover opacity-90 group-hover:scale-102 transition duration-500"
              />

              {/* Bounding Box Simulado de IA se ativo */}
              {exibirBoxes && (
                <>
                  {cam.id === 'cam-01' && (
                    <div className="absolute top-[20%] left-[30%] w-[25%] h-[55%] border-2 border-emerald-400 bg-emerald-500/10 rounded-sm pointer-events-none">
                      <span className="absolute -top-5 left-0 px-1 py-0.2 bg-emerald-600 text-white font-mono text-[9px] rounded font-bold">
                        Rodrigo G. · 99.8% · EPI OK
                      </span>
                    </div>
                  )}
                  {cam.id === 'cam-02' && (
                    <div className="absolute top-[25%] left-[35%] w-[30%] h-[50%] border-2 border-rose-500 bg-rose-500/10 rounded-sm pointer-events-none">
                      <span className="absolute -top-5 left-0 px-1 py-0.2 bg-rose-600 text-white font-mono text-[9px] rounded font-bold">
                        SEM ÓCULOS (NR-12)
                      </span>
                    </div>
                  )}
                  {cam.id === 'cam-03' && (
                    <div className="absolute bottom-[20%] left-[25%] w-[50%] h-[30%] border-2 border-sky-400 bg-sky-500/10 rounded-sm pointer-events-none">
                      <span className="absolute -top-5 left-0 px-1 py-0.2 bg-sky-600 text-white font-mono text-[9px] rounded font-bold">
                        LPR: RZA-4D92 · AUTORIZADO
                      </span>
                    </div>
                  )}
                </>
              )}

              {/* Badges Superiores no Vídeo */}
              <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 flex-wrap pointer-events-none">
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 ${
                    cam.status === 'ALERTA'
                      ? 'bg-rose-600 text-white'
                      : 'bg-emerald-600 text-white'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                  {cam.status} ({cam.fps} FPS)
                </span>
                <span className="px-1.5 py-0.5 rounded bg-black/60 text-slate-300 font-mono text-[10px] backdrop-blur-xs">
                  {cam.resolucao} · {cam.latencia}ms
                </span>
              </div>

              {/* Botões Flutuantes de Ação Rápida */}
              <div className="absolute top-2.5 right-2.5 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition">
                <button
                  onClick={() => capturarSnapshot(cam.nome)}
                  title="Capturar Foto de Auditoria"
                  className="w-8 h-8 rounded-lg bg-black/70 hover:bg-emerald-600 text-white flex items-center justify-center transition"
                >
                  <i className="fa-solid fa-camera text-xs"></i>
                </button>
                <button
                  onClick={() => dispararAnalise(cam.codigo)}
                  title="Executar Inferência IA"
                  className="w-8 h-8 rounded-lg bg-black/70 hover:bg-emerald-600 text-white flex items-center justify-center transition"
                >
                  <i className="fa-solid fa-brain text-xs"></i>
                </button>
              </div>

              {/* Alerta de Rodapé sobre a imagem */}
              {cam.alerta && (
                <div
                  className={`absolute bottom-0 inset-x-0 px-3 py-1 text-[11px] font-medium backdrop-blur-xs flex items-center gap-2 ${
                    cam.status === 'ALERTA'
                      ? 'bg-rose-950/80 text-rose-200 border-t border-rose-800'
                      : 'bg-emerald-950/80 text-emerald-200 border-t border-emerald-800'
                  }`}
                >
                  <i className={`fa-solid ${cam.status === 'ALERTA' ? 'fa-triangle-exclamation' : 'fa-circle-check'}`}></i>
                  <span className="truncate">{cam.alerta}</span>
                </div>
              )}
            </div>

            {/* Barra Inferior com Informações da Câmera */}
            <div className="p-3 bg-slate-900 border-t border-slate-800 flex items-center justify-between text-xs">
              <div className="min-w-0 pr-2">
                <h4 className="font-bold text-white truncate text-xs">{cam.nome}</h4>
                <div className="flex items-center gap-2 mt-0.5 text-[10px] text-slate-400">
                  <span>{cam.setor}</span>
                  <span>•</span>
                  <span className="font-mono text-emerald-400">{cam.pessoas} pessoas detectadas</span>
                </div>
              </div>

              <div className="shrink-0 flex items-center gap-1.5">
                <span className="text-[10px] font-mono text-slate-500">{cam.codigo}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
