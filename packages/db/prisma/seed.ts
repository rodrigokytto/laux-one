import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Iniciando seed oficial expandido do Laux One (Ondas 1 a 4 + Ultra Vision AI + REP-P)...');

  // 1. Administradores Master
  const adminUisa = await prisma.user.upsert({
    where: { email: 'rodrigo.goncalves@uisa.com.br' },
    update: { role: 'SUPER_ADMIN' },
    create: {
      name: 'Rodrigo Gonçalves (UISA)',
      email: 'rodrigo.goncalves@uisa.com.br',
      role: 'SUPER_ADMIN',
      empresa: 'UISA / Grupo Laux Brasil',
      documento: '048.912.831-00'
    }
  });

  const adminKytto = await prisma.user.upsert({
    where: { email: 'rodrigo.goncalves@kytto.com.br' },
    update: { role: 'SUPER_ADMIN' },
    create: {
      name: 'Rodrigo Gonçalves (Kytto)',
      email: 'rodrigo.goncalves@kytto.com.br',
      role: 'SUPER_ADMIN',
      empresa: 'Kytto Corp / Grupo Laux Brasil',
      documento: '048.912.831-00'
    }
  });

  const expositor = await prisma.user.upsert({
    where: { email: 'expositor@lauxbrasil.com.br' },
    update: { role: 'EXPOSITOR' },
    create: {
      name: 'Diretoria Comercial Agro Safra',
      email: 'expositor@lauxbrasil.com.br',
      role: 'EXPOSITOR',
      empresa: 'Agro Safra MT S/A',
      documento: '14.882.910/0001-44'
    }
  });

  const organizador = await prisma.user.upsert({
    where: { email: 'coordenacao@showsafra.com.br' },
    update: { role: 'ORGANIZADOR' },
    create: {
      name: 'Coordenação Geral Show Safra',
      email: 'coordenacao@showsafra.com.br',
      role: 'ORGANIZADOR',
      empresa: 'Fundação Rio Verde',
      documento: '02.441.890/0001-92'
    }
  });

  // 2. Feiras do Hub EV
  const feiras = [
    {
      slug: 'show-safra-mt-2027',
      nome: 'Show Safra MT 2027',
      cidade: 'Lucas do Rio Verde',
      estado: 'MT',
      parqueNome: 'Parque Tecnológico Show Safra',
      latitude: -13.064500,
      longitude: -55.918400,
      dataInicio: new Date('2027-03-23T08:00:00Z'),
      dataFim: new Date('2027-03-27T18:00:00Z'),
      ativo: true
    },
    {
      slug: 'agrishow-2027',
      nome: 'Agrishow 2027',
      cidade: 'Ribeirão Preto',
      estado: 'SP',
      parqueNome: 'Polo Regional de Desenvolvimento Tecnológico',
      latitude: -21.229100,
      longitude: -47.873200,
      dataInicio: new Date('2027-04-26T08:00:00Z'),
      dataFim: new Date('2027-04-30T18:00:00Z'),
      ativo: true
    },
    {
      slug: 'bahia-farm-show-2027',
      nome: 'Bahia Farm Show 2027',
      cidade: 'Luís Eduardo Magalhães',
      estado: 'BA',
      parqueNome: 'Complexo Bahia Farm Show',
      latitude: -12.096300,
      longitude: -45.792400,
      dataInicio: new Date('2027-06-08T08:00:00Z'),
      dataFim: new Date('2027-06-12T19:00:00Z'),
      ativo: true
    }
  ];

  for (const f of feiras) {
    await prisma.evento.upsert({
      where: { slug: f.slug },
      update: { nome: f.nome, cidade: f.cidade, estado: f.estado, ativo: f.ativo },
      create: f
    });
  }

  const showSafra = await prisma.evento.findUnique({ where: { slug: 'show-safra-mt-2027' } });

  if (showSafra) {
    // 3. Lotes Homologados (incluindo ILHA-01 de 150m2)
    const loteIlha = await prisma.lote.upsert({
      where: { id: 'lote-ilha-01-safra2027' },
      update: { status: 'RESERVADO_PAGO_SICREDI', valorBase: 89500.00 },
      create: {
        id: 'lote-ilha-01-safra2027',
        numero: 'ILHA-01',
        setor: 'Pavilhão Central Nobre',
        metragem: 150.0,
        valorBase: 89500.00,
        status: 'RESERVADO_PAGO_SICREDI',
        eventoId: showSafra.id
      }
    });

    const loteA12 = await prisma.lote.upsert({
      where: { id: 'lote-a12-safra2027' },
      update: { status: 'CONTRATADO', valorBase: 52300.00 },
      create: {
        id: 'lote-a12-safra2027',
        numero: 'A-12',
        setor: 'Pavilhão Comercial A',
        metragem: 72.0,
        valorBase: 52300.00,
        status: 'CONTRATADO',
        eventoId: showSafra.id
      }
    });

    // 4. Contrato e Estande LX BR
    const contrato = await prisma.contrato.upsert({
      where: { numero: 'CTR-2026-LX-089' },
      update: {},
      create: {
        numero: 'CTR-2026-LX-089',
        tipo: 'Estande Especial LX BR',
        metragem: 72.0,
        valorTotal: 52300.00,
        status: 'ASSINADO',
        artCrea: '2026-11409-MT',
        userId: expositor.id,
        eventoId: showSafra.id
      }
    });

    const estande = await prisma.estande.upsert({
      where: { contratoId: contrato.id },
      update: { progresso: 65, artHomologada: true },
      create: {
        nome: 'Estande Especial Agro Safra 72m²',
        contratoId: contrato.id,
        fase: 'ESTRUTURA_COMUNICACAO',
        progresso: 65,
        artHomologada: true,
        cargaEletrica: '30 kVA Trifásico',
        peDireito: 4.5
      }
    });

    // 5. Faturas Sicredi Cooperativa 0748
    await prisma.fatura.upsert({
      where: { numero: 'FAT-2026-089' },
      update: { status: 'PENDENTE' },
      create: {
        numero: 'FAT-2026-089',
        valor: 14850.00,
        vencimento: new Date('2026-12-10T23:59:59Z'),
        status: 'PENDENTE',
        banco: 'Sicredi (748)',
        cooperativa: '0748',
        linhaDigitavel: '74891.12519 00125.120264 08900.541019 1 99230000148500',
        pixCopiaECola: '00020126580014br.gov.bcb.pix0136e0748-laux-one-showsafra-2027520400005303986540814850.005802BR5917GRUPO LAUX BRASIL6009SAO PAULO62070503***6304E8A1',
        contratoId: contrato.id,
        userId: expositor.id,
        nfseNumero: 'NFS-2026-0419'
      }
    });

    // 6. Vistoria Técnica Homologada
    await prisma.vistoria.upsert({
      where: { id: 'vis-agro-safra-01' },
      update: {},
      create: {
        id: 'vis-agro-safra-01',
        estandeId: estande.id,
        canteiro: 'Pavilhão A - Lote A-12',
        responsavel: 'Eng. Carlos Eduardo Silva (CREA-MT 18.421)',
        nivelamentoPiso: true,
        eletricaDR: true,
        comunicacaoVisual: true,
        climatizacao: true,
        artCrea: '2026-11409-MT',
        observacoes: 'Estande liberado com rampa de acessibilidade NBR 9050 e quadro elétrico trifásico lacrado.',
        status: 'HOMOLOGADO'
      }
    });
  }

  // 7. Cercas Virtuais & Geofencing (PontoClick REP-P)
  const cercaShowSafra = await prisma.cercaVirtual.upsert({
    where: { id: 'cerca-show-safra' },
    update: {},
    create: {
      id: 'cerca-show-safra',
      nome: 'Parque Tecnológico Show Safra MT',
      setor: 'Pavilhão Central e Estandes',
      latitude: -13.064500,
      longitude: -55.918400,
      raioMetros: 250.0,
      ativo: true
    }
  });

  const cercaIlha01 = await prisma.cercaVirtual.upsert({
    where: { id: 'cerca-ilha-01' },
    update: {},
    create: {
      id: 'cerca-ilha-01',
      nome: 'Lote Corporativo ILHA-01 (150 m²)',
      setor: 'Setor Corporativo Norte',
      latitude: -13.064480,
      longitude: -55.918390,
      raioMetros: 25.0,
      ativo: true
    }
  });

  // 8. Câmeras RTSP Oficiais (16 Canais)
  const camerasData = [
    {
      codigo: 'CAM-PAV-01',
      nome: 'Pavilhão Central · Lote ILHA-01 (150 m²)',
      localizacao: 'Setor Corporativo Norte',
      setor: 'Pavilhão Comercial',
      rtspUrl: 'rtsp://stream.lauxone.com:554/live/cam-pav-01',
      resolucao: '1080p FHD',
      fps: 30,
      latenciaMs: 16,
      coordenadaX: 38.5,
      coordenadaY: 42.0,
      anguloVisao: 110,
    },
    {
      codigo: 'CAM-CAN-02',
      nome: 'Canteiro de Montagem Estrutural & Tablado',
      localizacao: 'Área Técnica de Obras',
      setor: 'Canteiro Show Safra',
      rtspUrl: 'rtsp://stream.lauxone.com:554/live/cam-can-02',
      resolucao: '1080p FHD',
      fps: 30,
      latenciaMs: 19,
      coordenadaX: 52.0,
      coordenadaY: 61.5,
      anguloVisao: 90,
    },
    {
      codigo: 'CAM-DOC-03',
      nome: 'Portaria Principal & Doca Logística Sul',
      localizacao: 'Acesso Rodoviário de Carretas',
      setor: 'Portaria & Docas',
      rtspUrl: 'rtsp://stream.lauxone.com:554/live/cam-doc-03',
      resolucao: '4K UHD',
      fps: 30,
      latenciaMs: 22,
      coordenadaX: 18.0,
      coordenadaY: 82.0,
      anguloVisao: 120,
    },
    {
      codigo: 'CAM-SUB-04',
      nome: 'Subestação Elétrica 30 kVA (Lote ILHA-01)',
      localizacao: 'Painel Trifásico de Força',
      setor: 'Infraestrutura Técnica',
      rtspUrl: 'rtsp://stream.lauxone.com:554/live/cam-sub-04',
      resolucao: '1080p FHD',
      fps: 30,
      latenciaMs: 14,
      coordenadaX: 74.0,
      coordenadaY: 28.0,
      anguloVisao: 85,
    }
  ];

  for (const c of camerasData) {
    await prisma.camera.upsert({
      where: { codigo: c.codigo },
      update: {
        status: 'ANALISANDO',
        fps: c.fps,
        latenciaMs: c.latenciaMs
      },
      create: {
        codigo: c.codigo,
        nome: c.nome,
        localizacao: c.localizacao,
        setor: c.setor,
        rtspUrl: c.rtspUrl,
        resolucao: c.resolucao,
        fps: c.fps,
        latenciaMs: c.latenciaMs,
        status: 'ANALISANDO',
        hasPreview: true,
        previewUrl: '/assets/ultra/plant/planta_uisa_tech.webp',
        coordenadaX: c.coordenadaX,
        coordenadaY: c.coordenadaY,
        anguloVisao: c.anguloVisao,
        deteccaoFacial: true,
        deteccaoEpi: true,
        deteccaoPlacas: true,
        deteccaoAnomalia: true,
        ultimoFrameEm: new Date(),
      }
    });
  }

  // 9. Telemetria do Worker RTSP
  await prisma.telemetriaWorker.create({
    data: {
      workerId: 'worker-gcp-sa-east1-01',
      uptimeSegundos: 1555200, // 18 dias
      fpsMedio: 240.0,
      usoGpuPct: 39.4,
      latenciaMs: 17.8,
      camerasAtivas: 16,
      framesProcessados: 44928000,
      errosContador: 0,
    }
  });

  console.log('✅ Seed completo expandido (Ondas 1 a 4 + Ultra Vision AI + REP-P) concluído com sucesso!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.();
  });
