import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Iniciando seed oficial expandido do Laux One (Ondas 1 a 4)...');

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
    where: { email: 'organizador@lauxbrasil.com.br' },
    update: { role: 'ORGANIZADOR' },
    create: {
      name: 'Coordenação Geral de Pavilhões',
      email: 'organizador@lauxbrasil.com.br',
      role: 'ORGANIZADOR',
      empresa: 'Fundação Rio Verde',
      documento: '02.441.902/0001-88'
    }
  });

  // 2. Catálogo Oficial de Feiras Ativas (Onda 3)
  const feiras = [
    {
      slug: 'show-safra-mt-2027',
      nome: 'Show Safra MT 2027',
      cidade: 'Lucas do Rio Verde',
      estado: 'MT',
      dataInicio: new Date('2027-03-22T08:00:00Z'),
      dataFim: new Date('2027-03-26T18:00:00Z'),
      ativo: true
    },
    {
      slug: 'agrishow-2027',
      nome: 'Agrishow 2027',
      cidade: 'Ribeirão Preto',
      estado: 'SP',
      dataInicio: new Date('2027-04-26T08:00:00Z'),
      dataFim: new Date('2027-04-30T18:00:00Z'),
      ativo: true
    },
    {
      slug: 'parecis-superagro-2027',
      nome: 'Parecis SuperAgro 2027',
      cidade: 'Campo Novo do Parecis',
      estado: 'MT',
      dataInicio: new Date('2027-04-06T08:00:00Z'),
      dataFim: new Date('2027-04-09T18:00:00Z'),
      ativo: true
    },
    {
      slug: 'exposul-2027',
      nome: 'Exposul 2027',
      cidade: 'Rondonópolis',
      estado: 'MT',
      dataInicio: new Date('2027-08-09T08:00:00Z'),
      dataFim: new Date('2027-08-14T22:00:00Z'),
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

    // 6. Vistoria Técnica Homologada (Onda 3)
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

    // 7. Ordens de Serviço (Onda 4)
    await prisma.ordemServico.upsert({
      where: { numero: 1042 },
      update: {},
      create: {
        numero: 1042,
        tipo: 'Elétrica Trifásica 30 kVA',
        lote: 'ILHA-01',
        descricao: 'Instalação de quadro trifásico 30kVA e aferição de DR no Lote ILHA-01.',
        status: 'EM_EXECUCAO',
        prioridade: 'ALTA',
        tecnico: 'Marcos Oliveira',
        whatsappNotificado: true
      }
    });

    await prisma.ordemServico.upsert({
      where: { numero: 1043 },
      update: {},
      create: {
        numero: 1043,
        tipo: 'Limpeza Fina & Polimento',
        lote: 'A-12',
        descricao: 'Polimento de tablado de piso e higienização geral pós-montagem.',
        status: 'EM_ABERTO',
        prioridade: 'MEDIA',
        tecnico: 'Equipe Limpeza 02',
        whatsappNotificado: false
      }
    });
  }

  console.log('Seed expandido das Ondas 1 a 4 concluído com sucesso!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.();
  });
