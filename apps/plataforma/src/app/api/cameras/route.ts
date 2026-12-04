import { NextResponse } from 'next/server';

export interface CameraData {
  id: string;
  codigo: string;
  nome: string;
  localizacao: string;
  setor: string;
  rtspUrl: string;
  status: 'ONLINE' | 'OFFLINE' | 'ANALISANDO' | 'ERRO';
  resolucao: string;
  fps: number;
  latenciaMs: number;
  hasPreview: boolean;
  previewUrl: string;
  coordenadaX: number;
  coordenadaY: number;
  anguloVisao: number;
  deteccaoFacial: boolean;
  deteccaoEpi: boolean;
  deteccaoPlacas: boolean;
  deteccaoAnomalia: boolean;
  ultimoFrameEm: string;
  pessoasDetectadas: number;
  alertaAtivo?: {
    tipo: string;
    severidade: 'CRITICA' | 'ALERTA' | 'INFO';
    descricao: string;
  };
}

const CAMERAS_MOCK: CameraData[] = [
  {
    id: 'cam-01',
    codigo: 'CAM-PAV-01',
    nome: 'Pavilhão Central · Lote ILHA-01 (150 m²)',
    localizacao: 'Setor Corporativo Norte',
    setor: 'Pavilhão Comercial',
    rtspUrl: 'rtsp://stream.lauxone.com:554/live/cam-pav-01',
    status: 'ANALISANDO',
    resolucao: '1080p FHD (1920x1080)',
    fps: 30,
    latenciaMs: 16,
    hasPreview: true,
    previewUrl: '/assets/ultra/plant/planta_uisa_tech.webp',
    coordenadaX: 38.5,
    coordenadaY: 42.0,
    anguloVisao: 110,
    deteccaoFacial: true,
    deteccaoEpi: true,
    deteccaoPlacas: false,
    deteccaoAnomalia: true,
    ultimoFrameEm: new Date().toISOString(),
    pessoasDetectadas: 6,
    alertaAtivo: {
      tipo: 'Conformidade',
      severidade: 'INFO',
      descricao: '6 montadores identificados · EPIs 100% conformes NR-10/35',
    },
  },
  {
    id: 'cam-02',
    codigo: 'CAM-CAN-02',
    nome: 'Canteiro de Montagem Estrutural & Tablado',
    localizacao: 'Área Técnica de Montagem',
    setor: 'Canteiro Show Safra',
    rtspUrl: 'rtsp://stream.lauxone.com:554/live/cam-can-02',
    status: 'ANALISANDO',
    resolucao: '1080p FHD (1920x1080)',
    fps: 30,
    latenciaMs: 19,
    hasPreview: true,
    previewUrl: '/assets/ultra/plant/planta_uisa_cad_clean.webp',
    coordenadaX: 52.0,
    coordenadaY: 61.5,
    anguloVisao: 90,
    deteccaoFacial: true,
    deteccaoEpi: true,
    deteccaoPlacas: false,
    deteccaoAnomalia: true,
    ultimoFrameEm: new Date().toISOString(),
    pessoasDetectadas: 4,
    alertaAtivo: {
      tipo: 'Alerta EPI',
      severidade: 'ALERTA',
      descricao: 'Operador sem óculos de proteção na serra de perfis · Notificado WhatsApp',
    },
  },
  {
    id: 'cam-03',
    codigo: 'CAM-DOC-03',
    nome: 'Portaria Principal & Doca Logística Sul',
    localizacao: 'Acesso Veículos Pesados',
    setor: 'Portaria & Docas',
    rtspUrl: 'rtsp://stream.lauxone.com:554/live/cam-doc-03',
    status: 'ANALISANDO',
    resolucao: '4K UHD (3840x2160)',
    fps: 30,
    latenciaMs: 22,
    hasPreview: true,
    previewUrl: '/assets/ultra/plant/planta_uisa_satelite.webp',
    coordenadaX: 18.0,
    coordenadaY: 82.0,
    anguloVisao: 120,
    deteccaoFacial: false,
    deteccaoEpi: true,
    deteccaoPlacas: true,
    deteccaoAnomalia: true,
    ultimoFrameEm: new Date().toISOString(),
    pessoasDetectadas: 2,
    alertaAtivo: {
      tipo: 'LPR Placas',
      severidade: 'INFO',
      descricao: 'Carreta Scania placa RZA-4D92 liberada com manifesto de perfis octanorm',
    },
  },
  {
    id: 'cam-04',
    codigo: 'CAM-SUB-04',
    nome: 'Subestação Elétrica 30 kVA & Gerador',
    localizacao: 'Central de Distribuição de Energia',
    setor: 'Infraestrutura Técnica',
    rtspUrl: 'rtsp://stream.lauxone.com:554/live/cam-sub-04',
    status: 'ANALISANDO',
    resolucao: '1080p FHD (1920x1080)',
    fps: 30,
    latenciaMs: 14,
    hasPreview: true,
    previewUrl: '/assets/ultra/plant/planta_uisa_hybrid.webp',
    coordenadaX: 74.0,
    coordenadaY: 28.0,
    anguloVisao: 90,
    deteccaoFacial: true,
    deteccaoEpi: true,
    deteccaoPlacas: false,
    deteccaoAnomalia: true,
    ultimoFrameEm: new Date().toISOString(),
    pessoasDetectadas: 1,
    alertaAtivo: {
      tipo: 'Segurança NR-10',
      severidade: 'INFO',
      descricao: 'Eletricista homologado em manutenção preventiva de disjuntores 30 kVA',
    },
  },
  {
    id: 'cam-05',
    codigo: 'CAM-MOD-05',
    nome: 'Alameda Estande Fácil · Lotes 9 a 54 m²',
    localizacao: 'Corredor Central B',
    setor: 'Estande Fácil Modular',
    rtspUrl: 'rtsp://stream.lauxone.com:554/live/cam-mod-05',
    status: 'ANALISANDO',
    resolucao: '1080p FHD (1920x1080)',
    fps: 30,
    latenciaMs: 18,
    hasPreview: true,
    previewUrl: '/assets/ultra/plant/planta_uisa_tech.webp',
    coordenadaX: 62.0,
    coordenadaY: 50.0,
    anguloVisao: 100,
    deteccaoFacial: true,
    deteccaoEpi: true,
    deteccaoPlacas: false,
    deteccaoAnomalia: false,
    ultimoFrameEm: new Date().toISOString(),
    pessoasDetectadas: 9,
  },
  {
    id: 'cam-06',
    codigo: 'CAM-ALM-06',
    nome: 'Almoxarifado & Insumos de Montagem',
    localizacao: 'Galpão de Suprimentos',
    setor: 'Logística & Estoque',
    rtspUrl: 'rtsp://stream.lauxone.com:554/live/cam-alm-06',
    status: 'ANALISANDO',
    resolucao: '1080p FHD (1920x1080)',
    fps: 30,
    latenciaMs: 17,
    hasPreview: true,
    previewUrl: '/assets/ultra/plant/planta_uisa_cad_clean.webp',
    coordenadaX: 85.0,
    coordenadaY: 70.0,
    anguloVisao: 90,
    deteccaoFacial: true,
    deteccaoEpi: true,
    deteccaoPlacas: false,
    deteccaoAnomalia: true,
    ultimoFrameEm: new Date().toISOString(),
    pessoasDetectadas: 3,
  },
  {
    id: 'cam-07',
    codigo: 'CAM-DOC-07',
    nome: 'Doca Norte · Descarga e Marcenaria LX BR',
    localizacao: 'Acesso Lateral Norte',
    setor: 'Portaria & Docas',
    rtspUrl: 'rtsp://stream.lauxone.com:554/live/cam-doc-07',
    status: 'ANALISANDO',
    resolucao: '1080p FHD (1920x1080)',
    fps: 30,
    latenciaMs: 20,
    hasPreview: true,
    previewUrl: '/assets/ultra/plant/planta_uisa_dark.webp',
    coordenadaX: 25.0,
    coordenadaY: 20.0,
    anguloVisao: 110,
    deteccaoFacial: true,
    deteccaoEpi: true,
    deteccaoPlacas: true,
    deteccaoAnomalia: true,
    ultimoFrameEm: new Date().toISOString(),
    pessoasDetectadas: 5,
  },
  {
    id: 'cam-08',
    codigo: 'CAM-DES-08',
    nome: 'Praça de Descompressão & Alimentação',
    localizacao: 'Área Comum Expositores',
    setor: 'Convivência Pavilhão',
    rtspUrl: 'rtsp://stream.lauxone.com:554/live/cam-des-08',
    status: 'ANALISANDO',
    resolucao: '1080p FHD (1920x1080)',
    fps: 30,
    latenciaMs: 15,
    hasPreview: true,
    previewUrl: '/assets/ultra/plant/planta_uisa_satelite.webp',
    coordenadaX: 45.0,
    coordenadaY: 15.0,
    anguloVisao: 120,
    deteccaoFacial: true,
    deteccaoEpi: false,
    deteccaoPlacas: false,
    deteccaoAnomalia: false,
    ultimoFrameEm: new Date().toISOString(),
    pessoasDetectadas: 14,
  },
];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const setor = searchParams.get('setor');
  const status = searchParams.get('status');

  let filtradas = [...CAMERAS_MOCK];
  if (setor && setor !== 'todos') {
    filtradas = filtradas.filter((c) => c.setor.toLowerCase().includes(setor.toLowerCase()));
  }
  if (status && status !== 'todos') {
    filtradas = filtradas.filter((c) => c.status.toLowerCase() === status.toLowerCase());
  }

  const estatisticas = {
    total: CAMERAS_MOCK.length,
    online: CAMERAS_MOCK.filter((c) => c.status === 'ANALISANDO' || c.status === 'ONLINE').length,
    emAlerta: CAMERAS_MOCK.filter((c) => c.alertaAtivo?.severidade === 'ALERTA' || c.alertaAtivo?.severidade === 'CRITICA').length,
    pessoasIdentificadas: CAMERAS_MOCK.reduce((acc, curr) => acc + curr.pessoasDetectadas, 0),
    fpsMedio: 30,
    latenciaMediaMs: 17,
    workerStatus: 'RUNNING',
  };

  return NextResponse.json({
    sucesso: true,
    cameras: filtradas,
    estatisticas,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { acao, cameraId } = body;

    if (acao === 'analisar_frame') {
      return NextResponse.json({
        sucesso: true,
        mensagem: `Análise instantânea de IA disparada para a câmera ${cameraId}. 0 violações críticas detectadas.`,
        timestamp: new Date().toISOString(),
      });
    }

    if (acao === 'capturar_snapshot') {
      return NextResponse.json({
        sucesso: true,
        urlEvidencia: `/assets/ultra/bucha/bucha-annotated.jpg`,
        hashSha256: '9f8e7d6c5b4a3210fedcba9876543210abcdef1234567890abcdef1234567890',
        mensagem: 'Snapshot de alta resolução salvo com sucesso no bucket seguro.',
      });
    }

    return NextResponse.json({ sucesso: true, mensagem: 'Operação executada.' });
  } catch (error) {
    return NextResponse.json({ sucesso: false, erro: 'Erro ao processar requisição.' }, { status: 400 });
  }
}
