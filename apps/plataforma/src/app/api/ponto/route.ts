import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const espelhoHoje = [
    {
      colaborador: 'Rodrigo Ribeiro Gonçalves',
      matricula: 'UISA-0892106',
      cargo: 'Super Admin & Engenheiro Coordenador',
      empresa: 'UISA / Grupo Laux Brasil',
      entrada: '07:45',
      saidaAlmoco: '12:05',
      retornoAlmoco: '13:02',
      saida: '—',
      horasTrabalhadas: '04h 12m',
      saldoBanco: '+14h 30m',
      scoreFacial: '99.8%',
      liveness: 'Aprovado',
      status: 'PRESENTE_NO_CANTEIRO',
      cercaGps: 'Dentro do Raio (2.4m da Ilha-01)',
    },
    {
      colaborador: 'Marcos Vinicius de Souza',
      matricula: 'LXBR-8491',
      cargo: 'Montador Especialista em Alumínio',
      empresa: 'LX BR Montadora',
      entrada: '07:30',
      saidaAlmoco: '12:00',
      retornoAlmoco: '13:00',
      saida: '—',
      horasTrabalhadas: '04h 30m',
      saldoBanco: '+06h 15m',
      scoreFacial: '99.2%',
      liveness: 'Aprovado',
      status: 'PRESENTE_NO_CANTEIRO',
      cercaGps: 'Dentro do Raio (5.1m)',
    },
    {
      colaborador: 'Carlos Eduardo Oliveira',
      matricula: 'EF-2091',
      cargo: 'Eletricista Instalador Trifásico',
      empresa: 'Estande Fácil Modular',
      entrada: '08:00',
      saidaAlmoco: '12:15',
      retornoAlmoco: '13:10',
      saida: '—',
      horasTrabalhadas: '03h 50m',
      saldoBanco: '+02h 45m',
      scoreFacial: '98.9%',
      liveness: 'Aprovado',
      status: 'PRESENTE_NO_CANTEIRO',
      cercaGps: 'Dentro do Raio (1.8m da Subestação)',
    },
    {
      colaborador: 'Ana Paula Ferreira',
      matricula: 'HEV-3104',
      cargo: 'Supervisora de Credenciamento',
      empresa: 'Hub EV Gestão',
      entrada: '08:15',
      saidaAlmoco: '—',
      retornoAlmoco: '—',
      saida: '—',
      horasTrabalhadas: '03h 45m',
      saldoBanco: '+08h 00m',
      scoreFacial: '99.5%',
      liveness: 'Aprovado',
      status: 'PRESENTE_NO_CANTEIRO',
      cercaGps: 'Dentro do Raio (Portaria Central)',
    },
  ];

  const cercaVirtual = {
    nome: 'Cerca Eletrônica Parque Show Safra MT',
    cidade: 'Lucas do Rio Verde - MT',
    latitudeCentro: -13.064512,
    longitudeCentro: -55.912344,
    raioMetros: 150.0,
    status: 'ATIVA_3M_PRECISAO',
    totalColaboradoresDentro: 28,
  };

  return NextResponse.json({
    sucesso: true,
    espelhoHoje,
    cercaVirtual,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { tipoBatida, latitude, longitude, fotoBase64 } = body;

    // Simulação do processamento de liveness e verificação biométrica Portaria 671
    const nsr = Math.floor(100000 + Math.random() * 900000);
    const hash = 'a4b8c9d0e1f234567890abcdef1234567890abcdef1234567890abcdef123456';
    const agora = new Date();

    return NextResponse.json({
      sucesso: true,
      mensagem: `Ponto registrado com sucesso via Reconhecimento Facial (${tipoBatida || 'ENTRADA'})!`,
      comprovante: {
        nsr,
        horario: agora.toLocaleTimeString('pt-BR'),
        data: agora.toLocaleDateString('pt-BR'),
        colaborador: 'Rodrigo Ribeiro Gonçalves',
        matricula: 'UISA-0892106',
        scoreFacial: '99.8%',
        liveness: 'Aprovado (Piscada + Textura 3D OK)',
        cercaGps: 'Dentro do Perímetro Homologado (Show Safra MT)',
        portaria671Mte: true,
        hashSha256: hash,
        assinaturaDigital: `ASS-REP-P-${nsr}-GOV-BR`,
      },
    });
  } catch (error) {
    return NextResponse.json({ sucesso: false, erro: 'Falha no registro de ponto.' }, { status: 400 });
  }
}
