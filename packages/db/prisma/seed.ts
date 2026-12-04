import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log("Iniciando seed oficial do Laux One...");

  // 1. Admin Master
  const admin = await prisma.user.upsert({
    where: { email: 'rodrigo.goncalves@uisa.com.br' },
    update: { role: 'SUPER_ADMIN' },
    create: {
      name: 'Rodrigo Gonçalves',
      email: 'rodrigo.goncalves@uisa.com.br',
      role: 'SUPER_ADMIN',
      empresa: 'UISA / Grupo Laux Brasil',
      documento: '048.912.831-00'
    }
  });

  // 2. Evento Show Safra MT 2027
  const evento = await prisma.evento.upsert({
    where: { slug: 'show-safra-mt-2027' },
    update: {},
    create: {
      slug: 'show-safra-mt-2027',
      nome: 'Show Safra MT 2027',
      cidade: 'Lucas do Rio Verde',
      estado: 'MT',
      dataInicio: new Date('2027-03-22T08:00:00Z'),
      dataFim: new Date('2027-03-26T18:00:00Z'),
      ativo: true
    }
  });

  console.log("Seed concluído com sucesso:", { admin: admin.email, evento: evento.nome });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
