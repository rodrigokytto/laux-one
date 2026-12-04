import { NextResponse } from 'next/server';

export async function GET() {
  const kpis = {
    pessoasIdentificadasHoje: 1420,
    veiculosFiscalizadosHoje: 342,
    taxaConformidadeEpi: 98.6,
    incidentesCriticosHoje: 1,
    alertasResolvidosHoje: 28,
    latenciaMediaMs: 18,
    fpsAgregado: 240,
    tempoMedioResolucaoMinutos: 4.2,
  };

  const heatmap = [
    { hora: '07:00', ilhaCorporativa: 8, pavilhaoComercial: 45, docas: 68, alimentacao: 12 },
    { hora: '08:00', ilhaCorporativa: 22, pavilhaoComercial: 110, docas: 95, alimentacao: 35 },
    { hora: '09:00', ilhaCorporativa: 38, pavilhaoComercial: 185, docas: 84, alimentacao: 62 },
    { hora: '10:00', ilhaCorporativa: 45, pavilhaoComercial: 240, docas: 65, alimentacao: 80 },
    { hora: '11:00', ilhaCorporativa: 50, pavilhaoComercial: 290, docas: 52, alimentacao: 140 },
    { hora: '12:00', ilhaCorporativa: 30, pavilhaoComercial: 210, docas: 38, alimentacao: 380 },
    { hora: '13:00', ilhaCorporativa: 42, pavilhaoComercial: 260, docas: 70, alimentacao: 210 },
    { hora: '14:00', ilhaCorporativa: 64, pavilhaoComercial: 320, docas: 92, alimentacao: 95 },
    { hora: '15:00', ilhaCorporativa: 58, pavilhaoComercial: 310, docas: 88, alimentacao: 110 },
    { hora: '16:00', ilhaCorporativa: 48, pavilhaoComercial: 280, docas: 75, alimentacao: 85 },
    { hora: '17:00', ilhaCorporativa: 35, pavilhaoComercial: 195, docas: 60, alimentacao: 70 },
    { hora: '18:00', ilhaCorporativa: 20, pavilhaoComercial: 90, docas: 42, alimentacao: 45 },
  ];

  const projecao7Dias = [
    { data: '05/Dez', violacoesPrevistas: 4, violacoesReais: 3, fluxoPrevisto: 1450 },
    { data: '06/Dez', violacoesPrevistas: 5, violacoesReais: 4, fluxoPrevisto: 1680 },
    { data: '07/Dez', violacoesPrevistas: 6, violacoesReais: 5, fluxoPrevisto: 1920 },
    { data: '08/Dez', violacoesPrevistas: 3, violacoesReais: 2, fluxoPrevisto: 1350 },
    { data: '09/Dez', violacoesPrevistas: 7, violacoesReais: null, fluxoPrevisto: 2200 },
    { data: '10/Dez', violacoesPrevistas: 8, violacoesReais: null, fluxoPrevisto: 2500 },
    { data: '11/Dez', violacoesPrevistas: 4, violacoesReais: null, fluxoPrevisto: 1800 },
  ];

  const recomendacoesIa = [
    {
      prioridade: 'ALTA',
      setor: 'Doca Sul & Descarga de Tablados',
      texto: 'Reforçar fiscalização de coletes refletivos e botinas no horário das 14h às 16h devido ao pico de carretas pesadas.',
      impactoEsperado: 'Redução de 40% em incidentes de proximidade de empilhadeiras.',
    },
    {
      prioridade: 'MEDIA',
      setor: 'Alameda Estande Fácil (Corredor B)',
      texto: 'Manter rondas para evitar acúmulo de sobras de perfis octanorm nas rotas de fuga das 17h às 19h.',
      impactoEsperado: 'Conformidade 100% com a Instrução Técnica do Corpo de Bombeiros.',
    },
    {
      prioridade: 'INFO',
      setor: 'Subestação 30 kVA',
      texto: 'Temperatura dos barramentos estável em 34°C sob carga de 21 kVA. Manutenção preventiva em dia.',
      impactoEsperado: 'Garantia de fornecimento elétrico sem quedas na abertura oficial.',
    },
  ];

  const telemetriaWorker = {
    nome: 'rtsp-worker-uisa-01',
    status: 'ONLINE',
    uptime: '18d 04h 22m',
    fpsProcessado: 240.0,
    latenciaMedia: '17.8 ms',
    gpuModelo: 'NVIDIA L4 24GB (GCP Cloud Run)',
    gpuUso: '39.4%',
    cpuUso: '26.8%',
    memoriaUso: '3.4 GB / 16.0 GB',
    filaPubSub: '0 msgs pendentes',
    whatsappStatus: 'CONECTADO (WAHA Cloud API)',
  };

  return NextResponse.json({
    sucesso: true,
    kpis,
    heatmap,
    projecao7Dias,
    recomendacoesIa,
    telemetriaWorker,
  });
}
