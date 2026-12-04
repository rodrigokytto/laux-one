import { NextResponse } from 'next/server';

export interface OcorrenciaData {
  id: string;
  codigo: string;
  cameraId: string;
  cameraNome: string;
  setor: string;
  tipo: 'VIOLACAO_EPI' | 'PESSOA_DETECTADA' | 'PLACA_VEICULAR' | 'OBSTRUCAO_OPERACIONAL' | 'FOGO_FUMACA';
  severidade: 'CRITICA' | 'ALERTA' | 'INFO';
  status: 'NOVO' | 'EM_ANALISE' | 'RESOLVIDO' | 'FALSO_POSITIVO';
  descricao: string;
  confianca: number;
  colaborador?: {
    nome: string;
    matricula: string;
    empresa: string;
    cargo: string;
    fotoUrl: string;
    scoreFacial: number;
    livenessAprovado: boolean;
  };
  epiAuditado?: {
    capacete: boolean;
    colete: boolean;
    oculos: boolean;
    botina: boolean;
    protetorAuricular: boolean;
    conformidadeScore: number;
  };
  veiculoAuditado?: {
    placa: string;
    tipo: string;
    empresa: string;
    manifesto: string;
    autorizado: boolean;
  };
  boundingBox: {
    x: number;
    y: number;
    largura: number;
    altura: number;
    label: string;
    cor: string;
  }[];
  fotoEvidenciaUrl: string;
  notificadoWhatsApp: boolean;
  dataHora: string;
  laudoPericialUrl?: string;
}

const OCORRENCIAS_MOCK: OcorrenciaData[] = [
  {
    id: 'oco-101',
    codigo: 'OC-2027-0841',
    cameraId: 'cam-02',
    cameraNome: 'Canteiro de Montagem Estrutural & Tablado',
    setor: 'Canteiro Show Safra',
    tipo: 'VIOLACAO_EPI',
    severidade: 'ALERTA',
    status: 'NOVO',
    descricao: 'Operador identificado sem óculos de proteção durante corte de perfis octanorm (NR-12/NR-10)',
    confianca: 0.984,
    colaborador: {
      nome: 'Marcos Vinicius de Souza',
      matricula: 'LXBR-8491',
      empresa: 'LX BR Montadora',
      cargo: 'Montador Especialista em Alumínio',
      fotoUrl: '/assets/ultra/bucha/step1-normal.jpg',
      scoreFacial: 0.992,
      livenessAprovado: true,
    },
    epiAuditado: {
      capacete: true,
      colete: true,
      oculos: false,
      botina: true,
      protetorAuricular: true,
      conformidadeScore: 80.0,
    },
    boundingBox: [
      { x: 35, y: 18, largura: 30, altura: 65, label: 'Pessoa: Marcos V. (99.2%)', cor: '#10b981' },
      { x: 42, y: 22, largura: 16, altura: 8, label: 'FALTA: Óculos de Proteção', cor: '#ef4444' },
      { x: 38, y: 15, largura: 24, altura: 10, label: 'EPI OK: Capacete Verde', cor: '#10b981' },
    ],
    fotoEvidenciaUrl: '/assets/ultra/bucha/bucha-annotated.jpg',
    notificadoWhatsApp: true,
    dataHora: new Date(Date.now() - 4 * 60 * 1000).toISOString(),
    laudoPericialUrl: '/laudos/laudo-oco-101.pdf',
  },
  {
    id: 'oco-102',
    codigo: 'OC-2027-0840',
    cameraId: 'cam-01',
    cameraNome: 'Pavilhão Central · Lote ILHA-01 (150 m²)',
    setor: 'Pavilhão Comercial',
    tipo: 'PESSOA_DETECTADA',
    severidade: 'INFO',
    status: 'RESOLVIDO',
    descricao: 'Engenheiro Responsável UISA / LX BR identificado com crachá e ART válida no lote corporativo',
    confianca: 0.998,
    colaborador: {
      nome: 'Rodrigo Ribeiro Gonçalves',
      matricula: 'UISA-0892106',
      empresa: 'UISA / Grupo Laux Brasil',
      cargo: 'Super Admin & Engenheiro Coordenador',
      fotoUrl: '/assets/ultra/bucha/step2-pre-alert.jpg',
      scoreFacial: 0.998,
      livenessAprovado: true,
    },
    epiAuditado: {
      capacete: true,
      colete: true,
      oculos: true,
      botina: true,
      protetorAuricular: true,
      conformidadeScore: 100.0,
    },
    boundingBox: [
      { x: 40, y: 20, largura: 25, altura: 60, label: 'Rodrigo Gonçalves (99.8%)', cor: '#059669' },
      { x: 43, y: 16, largura: 19, altura: 9, label: 'EPI OK: Capacete Branco', cor: '#059669' },
    ],
    fotoEvidenciaUrl: '/assets/ultra/bucha/step1-normal.jpg',
    notificadoWhatsApp: false,
    dataHora: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
  },
  {
    id: 'oco-103',
    codigo: 'OC-2027-0839',
    cameraId: 'cam-03',
    cameraNome: 'Portaria Principal & Doca Logística Sul',
    setor: 'Portaria & Docas',
    tipo: 'PLACA_VEICULAR',
    severidade: 'INFO',
    status: 'RESOLVIDO',
    descricao: 'Reconhecimento LPR: Carreta Scania R450 placa RZA-4D92 com carga de 150m² de tablados homologada',
    confianca: 0.995,
    veiculoAuditado: {
      placa: 'RZA-4D92',
      tipo: 'Carreta Baú Pesada',
      empresa: 'TransLaux Logística MT',
      manifesto: 'MAN-2027-SAFRA-091',
      autorizado: true,
    },
    boundingBox: [
      { x: 20, y: 45, largura: 60, altura: 40, label: 'Placa LPR: RZA-4D92 (99.5%)', cor: '#0284c7' },
    ],
    fotoEvidenciaUrl: '/assets/ultra/plant/planta_uisa_tech.webp',
    notificadoWhatsApp: true,
    dataHora: new Date(Date.now() - 32 * 60 * 1000).toISOString(),
  },
  {
    id: 'oco-104',
    codigo: 'OC-2027-0838',
    cameraId: 'cam-05',
    cameraNome: 'Alameda Estande Fácil · Lotes 9 a 54 m²',
    setor: 'Estande Fácil Modular',
    tipo: 'OBSTRUCAO_OPERACIONAL',
    severidade: 'CRITICA',
    status: 'EM_ANALISE',
    descricao: 'Palete de perfis de alumínio posicionado bloqueando rota de fuga de emergência do Corredor B',
    confianca: 0.971,
    boundingBox: [
      { x: 28, y: 55, largura: 44, altura: 30, label: 'OBSTRUÇÃO: Rota de Fuga NR-23', cor: '#dc2626' },
    ],
    fotoEvidenciaUrl: '/assets/ultra/bucha/step3-choke.jpg',
    notificadoWhatsApp: true,
    dataHora: new Date(Date.now() - 48 * 60 * 1000).toISOString(),
  },
];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const tipo = searchParams.get('tipo');
  const severidade = searchParams.get('severidade');

  let filtradas = [...OCORRENCIAS_MOCK];
  if (tipo && tipo !== 'todos') {
    filtradas = filtradas.filter((o) => o.tipo === tipo);
  }
  if (severidade && severidade !== 'todas') {
    filtradas = filtradas.filter((o) => o.severidade === severidade);
  }

  return NextResponse.json({
    sucesso: true,
    ocorrencias: filtradas,
    total: filtradas.length,
    metricas: {
      totalHoje: 34,
      criticas: 1,
      alertas: 5,
      resolvidas: 28,
      conformidadeEpiGeral: 98.4,
    },
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { acao, ocorrenciaId, novoStatus } = body;

    if (acao === 'atualizar_status') {
      return NextResponse.json({
        sucesso: true,
        mensagem: `Ocorrência ${ocorrenciaId} atualizada para ${novoStatus}.`,
      });
    }

    if (acao === 'gerar_laudo') {
      return NextResponse.json({
        sucesso: true,
        laudoUrl: `/laudos/${ocorrenciaId}-laudo-pericial-ia.pdf`,
        mensagem: 'Laudo pericial de segurança emitido com assinatura digital e carimbo de data/hora.',
      });
    }

    return NextResponse.json({ sucesso: true, mensagem: 'OK' });
  } catch (error) {
    return NextResponse.json({ sucesso: false, erro: 'Erro ao processar.' }, { status: 400 });
  }
}
