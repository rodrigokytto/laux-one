/**
 * MÓDULO ENTERPRISE: GESTÃO DE TERCEIROS, FORNECEDORES & MULTIPORTARIA
 * Adaptado e integrado das plataformas Nossa Gente (nossagente.uisa.com.br)
 * e AVD Permanente UISA (avd-uisa-permanente).
 *
 * Características:
 * - Conformidade Documental SST (ASO, NR-01, NR-06, NR-10, NR-18, NR-35, CNH, CNDs, PGR, PCMSO)
 * - Multiportaria com 4 Gate Sites reais e Zonas de Risco com Tarja de Crachá
 * - Motor de Decisão de Acesso em Tempo Real com Bloqueio Automático por Documento Vencido
 * - Barramento de Sincronização por Evento Interno (Nossa Gente <-> Ultra Vision <-> Laux One)
 * - Gestão de Frota, Caminhões Munck e Carga/Descarga
 * - Emissão de Crachás Personalizados de Terceiros com Tarjas de Zona e QR Code
 */

// 1. FORNECEDORES E PRESTADORES HOMOLOGADOS
let FORNECEDORES_TERCEIROS = [
  {
    id: 'forn-01',
    razaoSocial: 'EletroAgro Montagens Industriais Ltda',
    nomeFantasia: 'EletroAgro MT',
    cnpj: '18.423.901/0001-44',
    cnae: '43.21-5-00 - Instalações Elétricas em Feiras e Indústrias',
    inscricaoEstadual: '13.489.102-1',
    contatoNome: 'Eng. Carlos Eduardo Bueno (CREA-MT 19842)',
    email: 'carlos.bueno@eletroagromt.com.br',
    telefone: '(65) 99812-4010',
    cidade: 'Lucas do Rio Verde',
    estado: 'MT',
    scoreConfiabilidade: 98,
    status: 'HOMOLOGADO',
    contratoNumero: 'CTR-2027/0114-LX',
    objetoContrato: 'Instalações Elétricas de Alta/Baixa Tensão, Quadros QGBT 30kVA e Iluminação Cênica',
    vigenciaFim: '2027-04-30',
    trabalhadoresAtivos: 14,
    veiculosCadastrados: 3,
    documentosValidos: true,
    certidoes: {
      cndFederal: '2027-08-20 (Vigente)',
      cndtTrabalhista: '2027-06-15 (Vigente)',
      crfFgts: '2027-05-10 (Vigente)',
      pgrPcmso: '2027-12-31 (Vigente)'
    }
  },
  {
    id: 'forn-02',
    razaoSocial: 'Cenografia Pantanal & Estruturas Box Truss Ltda',
    nomeFantasia: 'Cenografia Pantanal',
    cnpj: '09.312.876/0001-19',
    cnae: '73.19-0-01 - Cenografia, Estandes e Estruturas Metálicas',
    inscricaoEstadual: '13.204.991-8',
    contatoNome: 'Renata Silveira (Gerente Operacional)',
    email: 'renata@cenografiapantanal.com.br',
    telefone: '(66) 99234-8890',
    cidade: 'Rondonópolis',
    estado: 'MT',
    scoreConfiabilidade: 94,
    status: 'HOMOLOGADO',
    contratoNumero: 'CTR-2027/0118-LX',
    objetoContrato: 'Montagem de Box Truss Q30/Q50, Testeiras Aéreas, Pórticos e Tablados Nivelados',
    vigenciaFim: '2027-04-20',
    trabalhadoresAtivos: 22,
    veiculosCadastrados: 5,
    documentosValidos: true,
    certidoes: {
      cndFederal: '2027-07-14 (Vigente)',
      cndtTrabalhista: '2027-05-28 (Vigente)',
      crfFgts: '2027-04-30 (Vigente)',
      pgrPcmso: '2027-11-30 (Vigente)'
    }
  },
  {
    id: 'forn-03',
    razaoSocial: 'AgroLog Transportes, Cargas & Guindastes Munck Eireli',
    nomeFantasia: 'AgroLog Munck MT',
    cnpj: '24.108.552/0001-83',
    cnae: '49.30-2-02 - Transporte Rodoviário de Carga e Içamento de Pesados',
    inscricaoEstadual: '13.771.554-0',
    contatoNome: 'Mauro Celso Batisti (Diretor de Frota)',
    email: 'operacoes@agrologmunck.com.br',
    telefone: '(65) 99655-1200',
    cidade: 'Cuiabá',
    estado: 'MT',
    scoreConfiabilidade: 96,
    status: 'HOMOLOGADO',
    contratoNumero: 'CTR-2027/0122-LX',
    objetoContrato: 'Içamento Pesado de Máquinas Agrícolas, Descarga de Containers e Carretas Prancha',
    vigenciaFim: '2027-05-15',
    trabalhadoresAtivos: 8,
    veiculosCadastrados: 6,
    documentosValidos: true,
    certidoes: {
      cndFederal: '2027-09-01 (Vigente)',
      cndtTrabalhista: '2027-08-11 (Vigente)',
      crfFgts: '2027-06-25 (Vigente)',
      pgrPcmso: '2027-12-15 (Vigente)'
    }
  },
  {
    id: 'forn-04',
    razaoSocial: 'ClimaFrio Refrigeração, Exaustão & Climatizadores S/A',
    nomeFantasia: 'ClimaFrio MT',
    cnpj: '33.891.204/0001-62',
    cnae: '43.22-3-02 - Instalação de Ar Condicionado e Climatização Industrial',
    inscricaoEstadual: '13.609.443-5',
    contatoNome: 'Fernando Alencar (Eng. Mecânico)',
    email: 'contato@climafriomt.com.br',
    telefone: '(65) 98111-3040',
    cidade: 'Sinop',
    estado: 'MT',
    scoreConfiabilidade: 88,
    status: 'EM_ANALISE',
    contratoNumero: 'CTR-2027/0130-LX',
    objetoContrato: 'Sistemas de Ar Condicionado Central 60.000 BTUs Inverter para Estandes Fechados',
    vigenciaFim: '2027-04-10',
    trabalhadoresAtivos: 6,
    veiculosCadastrados: 2,
    documentosValidos: false, // Possui pendência para demonstrar controle de compliance
    certidoes: {
      cndFederal: '2027-06-30 (Vigente)',
      cndtTrabalhista: '2027-03-01 (VENCENDO EM BREVE)',
      crfFgts: '2027-05-14 (Vigente)',
      pgrPcmso: '2027-10-10 (Vigente)'
    }
  },
  {
    id: 'forn-05',
    razaoSocial: 'SegurPort Portaria, CFTV & Vigilância Privada Especializada Ltda',
    nomeFantasia: 'SegurPort MT',
    cnpj: '05.672.311/0001-90',
    cnae: '80.11-1-01 - Atividades de Vigilância e Segurança Privada Armada e Desarmada',
    inscricaoEstadual: '13.990.112-9',
    contatoNome: 'Cap. Valdir Mendes (Coord. Segurança)',
    email: 'operacional@segurport.com.br',
    telefone: '(66) 99770-5520',
    cidade: 'Nova Mutum',
    estado: 'MT',
    scoreConfiabilidade: 99,
    status: 'HOMOLOGADO',
    contratoNumero: 'CTR-2027/0105-LX',
    objetoContrato: 'Controle de Portaria, Operação de Catracas, Cancelas e Ronda Perimetral 24h',
    vigenciaFim: '2027-06-30',
    trabalhadoresAtivos: 18,
    veiculosCadastrados: 4,
    documentosValidos: true,
    certidoes: {
      cndFederal: '2027-11-20 (Vigente)',
      cndtTrabalhista: '2027-09-15 (Vigente)',
      crfFgts: '2027-08-30 (Vigente)',
      pgrPcmso: '2027-12-31 (Vigente)'
    }
  }
];

// 2. TRABALHADORES TERCEIRIZADOS (WORKFORCE)
let TRABALHADORES_TERCEIROS = [
  {
    id: 'terc-001',
    nomeCompleto: 'Marcio Santana Ribeiro',
    nomeCracha: 'Marcio Ribeiro',
    cpf: '428.910.331-02',
    rg: '18.992.311-SSP/MT',
    fornecedorId: 'forn-01',
    fornecedorNome: 'EletroAgro MT',
    cargoFuncao: 'Eletrotécnico Instalador Senior',
    matriculaTerceiro: 'TERC-2027-0101',
    statusMobilizacao: 'ATIVO',
    antiPassbackEstado: 'FORA',
    ultimoAcessoEm: '04/12/2026 13:42',
    ultimaPortaria: 'Portaria 02 - Industrial / Elétrica',
    zonasAutorizadas: ['ZONA_GERAL', 'ZONA_INDUSTRIAL', 'ZONA_MONTAGEM_CAMPO'],
    fotoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    tokenQr: 'LX-TERC-847291-EA',
    biometriaCadastrada: true,
    consentimentoLgpd: true,
    aptidaoMedica: 'APTO SEM RESTRICOES',
    documentos: [
      { tipo: 'ASO_PERIODICO', validade: '2027-08-15', status: 'APROVADO', diasRestantes: 254 },
      { tipo: 'NR_10_ELETRICA', validade: '2027-05-10', status: 'APROVADO', diasRestantes: 157 },
      { tipo: 'NR_35_ALTURA', validade: '2027-06-20', status: 'APROVADO', diasRestantes: 198 },
      { tipo: 'NR_06_FICHA_EPI', validade: '2027-12-31', status: 'APROVADO', diasRestantes: 392 }
    ]
  },
  {
    id: 'terc-002',
    nomeCompleto: 'Antônio Carlos de Souza',
    nomeCracha: 'Toninho Souza',
    cpf: '719.332.109-84',
    rg: '22.451.980-SSP/MT',
    fornecedorId: 'forn-02',
    fornecedorNome: 'Cenografia Pantanal',
    cargoFuncao: 'Montador Especialista em Box Truss',
    matriculaTerceiro: 'TERC-2027-0102',
    statusMobilizacao: 'ATIVO',
    antiPassbackEstado: 'DENTRO',
    ultimoAcessoEm: '04/12/2026 08:15',
    ultimaPortaria: 'Portaria 03 - Campo & Arena Dinâmica',
    zonasAutorizadas: ['ZONA_GERAL', 'ZONA_MONTAGEM_CAMPO'],
    fotoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    tokenQr: 'LX-TERC-391820-CP',
    biometriaCadastrada: true,
    consentimentoLgpd: true,
    aptidaoMedica: 'APTO PARA TRABALHO EM ALTURA',
    documentos: [
      { tipo: 'ASO_PERIODICO', validade: '2027-07-22', status: 'APROVADO', diasRestantes: 230 },
      { tipo: 'NR_35_ALTURA', validade: '2027-09-14', status: 'APROVADO', diasRestantes: 284 },
      { tipo: 'NR_18_CONSTRUCAO', validade: '2027-06-30', status: 'APROVADO', diasRestantes: 208 },
      { tipo: 'NR_06_FICHA_EPI', validade: '2027-12-31', status: 'APROVADO', diasRestantes: 392 }
    ]
  },
  {
    id: 'terc-003',
    nomeCompleto: 'Cleber Marcio Rezende',
    nomeCracha: 'Cleber Rezende',
    cpf: '512.648.772-91',
    rg: '14.882.109-SSP/MT',
    fornecedorId: 'forn-03',
    fornecedorNome: 'AgroLog Munck MT',
    cargoFuncao: 'Operador de Caminhão Munck & Cargas Pesadas',
    matriculaTerceiro: 'TERC-2027-0103',
    statusMobilizacao: 'ATIVO',
    antiPassbackEstado: 'FORA',
    ultimoAcessoEm: '04/12/2026 11:20',
    ultimaPortaria: 'Portaria 04 - Logística, Carga & Descarga',
    zonasAutorizadas: ['ZONA_GERAL', 'ZONA_CARGA', 'ZONA_MONTAGEM_CAMPO'],
    fotoUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    tokenQr: 'LX-TERC-902144-AL',
    biometriaCadastrada: true,
    consentimentoLgpd: true,
    aptidaoMedica: 'APTO OPERACAO MAQUINAS PESADAS',
    documentos: [
      { tipo: 'ASO_PERIODICO', validade: '2027-10-18', status: 'APROVADO', diasRestantes: 318 },
      { tipo: 'CNH_HABILITACAO', validade: '2028-03-20', status: 'APROVADO', diasRestantes: 471, numero: 'CNH Cat. E - 049281928' },
      { tipo: 'NR_11_TRANSPORTE', validade: '2027-08-30', status: 'APROVADO', diasRestantes: 269 },
      { tipo: 'NR_06_FICHA_EPI', validade: '2027-12-31', status: 'APROVADO', diasRestantes: 392 }
    ]
  },
  {
    id: 'terc-004',
    nomeCompleto: 'Lucas Henrique Fagundes',
    nomeCracha: 'Lucas Fagundes',
    cpf: '801.443.210-55',
    rg: '25.661.402-SSP/MT',
    fornecedorId: 'forn-01',
    fornecedorNome: 'EletroAgro MT',
    cargoFuncao: 'Ajudante Geral de Elétrica',
    matriculaTerceiro: 'TERC-2027-0104',
    statusMobilizacao: 'BLOQUEADO', // Demonstra bloqueio de segurança na prática
    antiPassbackEstado: 'FORA',
    ultimoAcessoEm: '28/11/2026 17:00',
    ultimaPortaria: 'Portaria 01 - Principal',
    zonasAutorizadas: ['ZONA_GERAL'],
    fotoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150',
    tokenQr: 'LX-TERC-112344-EA',
    biometriaCadastrada: false,
    consentimentoLgpd: true,
    motivoBloqueio: 'ASO Periódico Vencido em 01/12/2026. Renovação médica pendente pela contratada.',
    aptidaoMedica: 'INAPTO TEMPORARIO (EXAME VENCIDO)',
    documentos: [
      { tipo: 'ASO_PERIODICO', validade: '2026-12-01', status: 'VENCIDO', diasRestantes: -3 },
      { tipo: 'NR_10_ELETRICA', validade: '2027-02-15', status: 'APROVADO', diasRestantes: 73 },
      { tipo: 'NR_06_FICHA_EPI', validade: '2027-12-31', status: 'APROVADO', diasRestantes: 392 }
    ]
  },
  {
    id: 'terc-005',
    nomeCompleto: 'Wellington Paiva Silva',
    nomeCracha: 'Wellington Silva',
    cpf: '321.789.456-12',
    rg: '19.443.201-SSP/MT',
    fornecedorId: 'forn-02',
    fornecedorNome: 'Cenografia Pantanal',
    cargoFuncao: 'Pintor & Cenógrafo de Estandes',
    matriculaTerceiro: 'TERC-2027-0105',
    statusMobilizacao: 'ATIVO',
    antiPassbackEstado: 'FORA',
    ultimoAcessoEm: '03/12/2026 18:22',
    ultimaPortaria: 'Portaria 01 - Principal',
    zonasAutorizadas: ['ZONA_GERAL', 'ZONA_MONTAGEM_CAMPO'],
    fotoUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150',
    tokenQr: 'LX-TERC-774412-CP',
    biometriaCadastrada: true,
    consentimentoLgpd: true,
    aptidaoMedica: 'APTO SEM RESTRICOES',
    documentos: [
      { tipo: 'ASO_PERIODICO', validade: '2027-09-05', status: 'APROVADO', diasRestantes: 275 },
      { tipo: 'NR_18_CONSTRUCAO', validade: '2027-08-10', status: 'APROVADO', diasRestantes: 249 },
      { tipo: 'NR_06_FICHA_EPI', validade: '2027-12-31', status: 'APROVADO', diasRestantes: 392 }
    ]
  },
  {
    id: 'terc-006',
    nomeCompleto: 'Robson Albuquerque Prado',
    nomeCracha: 'Robson Prado',
    cpf: '994.221.330-77',
    rg: '20.119.845-SSP/MT',
    fornecedorId: 'forn-04',
    fornecedorNome: 'ClimaFrio MT',
    cargoFuncao: 'Técnico em Sistemas de Refrigeração',
    matriculaTerceiro: 'TERC-2027-0106',
    statusMobilizacao: 'EM_VALIDACAO',
    antiPassbackEstado: 'FORA',
    ultimoAcessoEm: 'Nunca acessou',
    ultimaPortaria: '-',
    zonasAutorizadas: ['ZONA_GERAL', 'ZONA_INDUSTRIAL'],
    fotoUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150',
    tokenQr: 'LX-TERC-665521-CF',
    biometriaCadastrada: true,
    consentimentoLgpd: true,
    aptidaoMedica: 'AGUARDANDO VALIDACAO DO LAUDO MEDICO',
    documentos: [
      { tipo: 'ASO_ADMISSIONAL', validade: '2027-11-20', status: 'PENDENTE', diasRestantes: 351 },
      { tipo: 'NR_10_ELETRICA', validade: '2027-10-15', status: 'PENDENTE', diasRestantes: 315 },
      { tipo: 'NR_35_ALTURA', validade: '2027-10-15', status: 'PENDENTE', diasRestantes: 315 }
    ]
  }
];

// 3. MULTIPORTARIA & ZONAS DE RISCO
let PORTARIAS_SITES = [
  {
    codigo: 'PORTARIA_PRINCIPAL',
    nome: 'Portaria 01 - Principal / Pavilhão Central',
    localizacao: 'Acesso Principal Show Safra MT · Av. dos Imigrantes',
    tipo: 'MISTA',
    status: 'ATIVA',
    ipTerminal: '10.200.1.10',
    zonasAtendidas: ['ZONA_GERAL', 'ZONA_VIP'],
    totalPassagensHoje: 1420,
    catracas: [
      { id: 'CAT-P01-01', nome: 'Catraca 01 (Pedestre Bidirecional)', status: 'ONLINE', ip: '10.200.1.11' },
      { id: 'CAT-P01-02', nome: 'Catraca 02 (Pedestre Bidirecional)', status: 'ONLINE', ip: '10.200.1.12' },
      { id: 'TOTEM-P01', nome: 'Totem Facial Autoatendimento Express', status: 'ONLINE', ip: '10.200.1.15' }
    ]
  },
  {
    codigo: 'PORTARIA_INDUSTRIAL',
    nome: 'Portaria 02 - Industrial / Elétrica & QGBT',
    localizacao: 'Subestação Principal & Centro de Distribuição Elétrica 30kVA',
    tipo: 'PEDESTRE_RESTRITA',
    status: 'ATIVA',
    ipTerminal: '10.200.2.10',
    zonasAtendidas: ['ZONA_INDUSTRIAL'],
    totalPassagensHoje: 184,
    exigenciasCriticas: ['NR-10 (Básico/SEP) Vigente', 'ASO Apto', 'Botina com Bico de Composite e Óculos de Segurança'],
    catracas: [
      { id: 'CAT-P02-01', nome: 'Catraca Biométrica NR-10 Restrita', status: 'ONLINE', ip: '10.200.2.11' },
      { id: 'TERMINAL-FACIAL-02', nome: 'Reconhecimento Facial Hikvision Ultra', status: 'ONLINE', ip: '10.200.2.12' }
    ]
  },
  {
    codigo: 'PORTARIA_CAMPO',
    nome: 'Portaria 03 - Campo & Arena Dinâmica',
    localizacao: 'Frente de Montagem Agrícola, Pista de Test-Drive & Canteiro Aberto',
    tipo: 'MISTA',
    status: 'ATIVA',
    ipTerminal: '10.200.3.10',
    zonasAtendidas: ['ZONA_MONTAGEM_CAMPO'],
    totalPassagensHoje: 520,
    exigenciasCriticas: ['NR-35 para Trabalho Aéreo', 'NR-18 Canteiro', 'Capacete com Jugular'],
    catracas: [
      { id: 'CAT-P03-01', nome: 'Catraca Robusta Canteiro 01', status: 'ONLINE', ip: '10.200.3.11' },
      { id: 'CANCELA-CAMPO-01', nome: 'Cancela Automática de Maquinário Agrícola', status: 'ONLINE', ip: '10.200.3.20' }
    ]
  },
  {
    codigo: 'PORTARIA_CARGA',
    nome: 'Portaria 04 - Logística, Carga & Descarga',
    localizacao: 'Docas de Descarga Pesada, Acesso de Carretas & Muncks',
    tipo: 'VEICULOS_CARGA',
    status: 'ATIVA',
    ipTerminal: '10.200.4.10',
    zonasAtendidas: ['ZONA_CARGA'],
    totalPassagensHoje: 89,
    exigenciasCriticas: ['Checklist Veicular Aprovado', 'CRLV Vigente', 'CNH Compatível do Motorista', 'Colete Refletivo'],
    catracas: [
      { id: 'CANCELA-CARGA-ENTRADA', nome: 'Cancela Pesada Entrada (Leitura OCR Placa)', status: 'ONLINE', ip: '10.200.4.11' },
      { id: 'CANCELA-CARGA-SAIDA', nome: 'Cancela Pesada Saída (Balança Rodoviária)', status: 'ONLINE', ip: '10.200.4.12' },
      { id: 'TOTEM-DOCA-MOTORISTA', nome: 'Totem de Triagem de Manifestos & CT-e', status: 'ONLINE', ip: '10.200.4.15' }
    ]
  }
];

// ZONAS DE ACESSO COM CORES DE SEGURANÇA E REQUISITOS
let ZONAS_ACESSO = [
  {
    codigo: 'ZONA_GERAL',
    nome: 'Zona Geral · Pavilhão Comercial & Estandes',
    nivelRisco: 'BAIXO',
    corTarja: '#10B981', // Verde
    corTarjaNome: 'Verde Esmeralda',
    exigeNr10: false,
    exigeNr35: false,
    exigeEpi: false,
    descricao: 'Acesso livre a expositores, visitantes credenciados, promotores e equipes administrativas.'
  },
  {
    codigo: 'ZONA_MONTAGEM_CAMPO',
    nome: 'Zona Canteiro · Montagem Box Truss & Arena',
    nivelRisco: 'MEDIO',
    corTarja: '#F59E0B', // Amarelo
    corTarjaNome: 'Amarelo Segurança',
    exigeNr10: false,
    exigeNr35: true,
    exigeEpi: true,
    descricao: 'Obrigatório NR-35 e NR-18 vigentes, calçado fechado e capacete para montagem de estruturas.'
  },
  {
    codigo: 'ZONA_INDUSTRIAL',
    nome: 'Zona Industrial · Subestação & Painéis QGBT',
    nivelRisco: 'ALTO',
    corTarja: '#EF4444', // Vermelho
    corTarjaNome: 'Vermelho Crítico',
    exigeNr10: true,
    exigeNr35: false,
    exigeEpi: true,
    descricao: 'Restrito exclusivamente a engenheiros eletricistas e técnicos com NR-10 Básico e SEP homologados.'
  },
  {
    codigo: 'ZONA_CARGA',
    nome: 'Zona de Carga · Docas & Estacionamento Pesado',
    nivelRisco: 'MEDIO',
    corTarja: '#3B82F6', // Azul
    corTarjaNome: 'Azul Logística',
    exigeNr10: false,
    exigeNr35: false,
    exigeEpi: true,
    descricao: 'Obrigatório colete refletivo, calçado de segurança e CNH compatível para manobras de carga/descarga.'
  }
];

// 4. VEÍCULOS E FROTAS DE TERCEIROS
let VEICULOS_TERCEIROS = [
  {
    id: 'veic-01',
    placa: 'RRA-4E12',
    marcaModelo: 'Ford Cargo 2428 6x2 (Munck Palfinger 45t)',
    tipo: 'CAMINHAO_MUNCK',
    fornecedorId: 'forn-03',
    fornecedorNome: 'AgroLog Munck MT',
    motoristaNome: 'Cleber Marcio Rezende',
    motoristaCpf: '512.648.772-91',
    crlvValidade: '2027-10-31',
    vistoriaStatus: 'APROVADO',
    statusAcesso: 'LIBERADO',
    pesoBrutoKg: 23500,
    cargaDescricao: 'Içamento e posicionamento de colheitadeira em estande',
    docaDesignada: 'Doca Sul 02'
  },
  {
    id: 'veic-02',
    placa: 'QBQ-8J90',
    marcaModelo: 'Scania R450 Trucada (Carreta Prancha Rebaixada)',
    tipo: 'CARRETA_PRANCHA',
    fornecedorId: 'forn-03',
    fornecedorNome: 'AgroLog Munck MT',
    motoristaNome: 'Geraldo Antunes Bastos',
    motoristaCpf: '334.890.112-40',
    crlvValidade: '2027-09-30',
    vistoriaStatus: 'APROVADO',
    statusAcesso: 'LIBERADO',
    pesoBrutoKg: 38000,
    cargaDescricao: 'Transporte de módulos estruturais e geradores 250kVA',
    docaDesignada: 'Doca Norte 01'
  },
  {
    id: 'veic-03',
    placa: 'NJY-5120',
    marcaModelo: 'Renault Master 2.3 Executiva 16 Lugares',
    tipo: 'VAN_TRANSPORTE',
    fornecedorId: 'forn-02',
    fornecedorNome: 'Cenografia Pantanal',
    motoristaNome: 'José Almir Nogueira',
    motoristaCpf: '601.229.445-81',
    crlvValidade: '2027-11-30',
    vistoriaStatus: 'APROVADO',
    statusAcesso: 'LIBERADO',
    pesoBrutoKg: 3500,
    cargaDescricao: 'Translado de equipe técnica de montadores de estande',
    docaDesignada: 'Estacionamento Operacional'
  },
  {
    id: 'veic-04',
    placa: 'RRI-9B04',
    marcaModelo: 'Fiat Strada Endurance 1.4 Cabine Plus',
    tipo: 'UTILITARIO_LEVE',
    fornecedorId: 'forn-01',
    fornecedorNome: 'EletroAgro MT',
    motoristaNome: 'Marcio Santana Ribeiro',
    motoristaCpf: '428.910.331-02',
    crlvValidade: '2027-12-31',
    vistoriaStatus: 'APROVADO',
    statusAcesso: 'LIBERADO',
    pesoBrutoKg: 1850,
    cargaDescricao: 'Ferramentas elétricas, cabos de cobre 70mm² e multímetros',
    docaDesignada: 'Doca Elétrica Central'
  }
];

// 5. BARRAMENTO DE EVENTOS INTERNOS (EVENT-DRIVEN SYNC: NOSSA GENTE <-> ULTRA <-> LAUX ONE)
let EVENTOS_SINCRONIZACAO_INTERNA = [
  {
    id: 'EVT-0912',
    topico: 'TERCEIRO_MOBILIZADO',
    origem: 'NOSSA_GENTE',
    destino: 'LAUX_ONE_CLOUD',
    entidade: 'Marcio Santana Ribeiro (CPF: 428.910.331-02)',
    detalhe: 'Trabalhador mobilizado pela EletroAgro MT com ASO e NR-10/NR-35 homologados.',
    status: 'PROCESSADO_SUCESSO',
    latenciaMs: 8,
    timestamp: '04/12/2026 13:40:12'
  },
  {
    id: 'EVT-0913',
    topico: 'DOCUMENTO_HOMOLOGADO_SST',
    origem: 'NOSSA_GENTE_SST',
    destino: 'CATRACAS_HUB_EV',
    entidade: 'Antônio Carlos de Souza (NR-35 Altura)',
    detalhe: 'Certificado de treinamento 8h homologado pelo Eng. de Segurança do Trabalho.',
    status: 'PROCESSADO_SUCESSO',
    latenciaMs: 12,
    timestamp: '04/12/2026 12:15:00'
  },
  {
    id: 'EVT-0914',
    topico: 'ACESSO_PORTARIA_REGISTRADO',
    origem: 'CATRACA_P02_INDUSTRIAL',
    destino: 'ULTRA_VISION_IA',
    entidade: 'Marcio Santana Ribeiro',
    detalhe: 'Acesso Liberado com checagem de capacete e botina de segurança via Ultra Vision.',
    status: 'PROCESSADO_SUCESSO',
    latenciaMs: 15,
    timestamp: '04/12/2026 13:42:05'
  },
  {
    id: 'EVT-0915',
    topico: 'DOCUMENTO_VENCIDO_BLOQUEIO_AUTO',
    origem: 'MOTOR_CONFORMIDADE_NOSSA_GENTE',
    destino: 'CATRACAS_TODAS_PORTARIAS',
    entidade: 'Lucas Henrique Fagundes (CPF: 801.443.210-55)',
    detalhe: 'Bloqueio preventivo disparado: ASO vencido em 01/12/2026. Alerta enviado ao preposto.',
    status: 'PROCESSADO_SUCESSO',
    latenciaMs: 9,
    timestamp: '04/12/2026 00:01:00'
  },
  {
    id: 'EVT-0916',
    topico: 'CRACHA_EMISSAO_LOTE',
    origem: 'HUB_EV_CREDENCIAMENTO',
    destino: 'IMPRESSORA_LASER_A4',
    entidade: 'Lote 04 - Terceiros Montagem Show Safra',
    detalhe: 'Geração de folha A4 com 4 crachás A6 com tarja amarela e marcas de corte guilhotina.',
    status: 'PROCESSADO_SUCESSO',
    latenciaMs: 6,
    timestamp: '04/12/2026 14:02:44'
  }
];

// 6. LOGS DE DECISÃO DE ACESSO AO VIVO (AUDITORIA DAS CATRACAS)
let DECISOES_ACESSO_LOGS = [
  {
    id: 'DEC-8091',
    horario: '04/12/2026 13:42:05',
    trabalhadorNome: 'Marcio Santana Ribeiro',
    fornecedorNome: 'EletroAgro MT',
    cargo: 'Eletrotécnico Instalador',
    portaria: 'Portaria 02 - Industrial / Elétrica',
    dispositivo: 'Catraca Biométrica NR-10 Restrita',
    direcao: 'ENTRADA',
    decisao: 'LIBERADO',
    motivo: 'ASO e NR-10 Vigentes · Zona Industrial Autorizada',
    tarjaZona: '#EF4444',
    tempoRespostaMs: 18,
    antiPassbackEstado: 'DENTRO'
  },
  {
    id: 'DEC-8092',
    horario: '04/12/2026 13:45:22',
    trabalhadorNome: 'Lucas Henrique Fagundes',
    fornecedorNome: 'EletroAgro MT',
    cargo: 'Ajudante Geral',
    portaria: 'Portaria 02 - Industrial / Elétrica',
    dispositivo: 'Catraca Biométrica NR-10 Restrita',
    direcao: 'ENTRADA',
    decisao: 'BLOQUEADO',
    motivo: 'NEGADO: ASO Periódico Vencido em 01/12/2026 (Bloqueio Automático SST)',
    tarjaZona: '#EF4444',
    tempoRespostaMs: 14,
    antiPassbackEstado: 'FORA'
  },
  {
    id: 'DEC-8093',
    horario: '04/12/2026 13:48:10',
    trabalhadorNome: 'Antônio Carlos de Souza',
    fornecedorNome: 'Cenografia Pantanal',
    cargo: 'Montador Box Truss',
    portaria: 'Portaria 03 - Campo & Arena Dinâmica',
    dispositivo: 'Catraca Robusta Canteiro 01',
    direcao: 'ENTRADA',
    decisao: 'BLOQUEADO',
    motivo: 'ANTI-PASSBACK: Colaborador já constava como DENTRO às 08:15',
    tarjaZona: '#F59E0B',
    tempoRespostaMs: 12,
    antiPassbackEstado: 'DENTRO'
  },
  {
    id: 'DEC-8094',
    horario: '04/12/2026 13:52:00',
    trabalhadorNome: 'Cleber Marcio Rezende',
    fornecedorNome: 'AgroLog Munck MT',
    cargo: 'Operador de Caminhão Munck',
    portaria: 'Portaria 04 - Logística, Carga & Descarga',
    dispositivo: 'Cancela Pesada Entrada (OCR Placa RRA-4E12)',
    direcao: 'ENTRADA',
    decisao: 'LIBERADO',
    motivo: 'CNH Cat. E Vigente · CRLV 2027 Aprovado · Doca Sul 02 Designada',
    tarjaZona: '#3B82F6',
    tempoRespostaMs: 22,
    antiPassbackEstado: 'DENTRO'
  }
];

/**
 * Registra todas as rotas de Gestão de Terceiros e Multiportaria no Express app
 */

// 7. MESA DE ANÁLISE DOCUMENTAL (DOCUMENTOS P/ APROVAR)
let DOCUMENTOS_PARA_APROVAR = [
  {
    id: 'DOC-901',
    fornecedorId: 'forn-01',
    fornecedorNome: 'EletroAgro MT',
    trabalhadorNome: 'Lucas Henrique Fagundes',
    trabalhadorCpf: '801.443.210-55',
    tipoDocumento: 'ASO_PERIODICO',
    nomeDocumento: 'Atestado de Saúde Ocupacional (ASO) Periódico com ECG e Audiometria',
    dataUpload: '04/12/2026 14:15',
    dataEmissao: '03/12/2026',
    dataValidade: '03/12/2027',
    medicoCoordenador: 'Dra. Vanessa Martins (CRM-MT 8421)',
    clinica: 'MedSeg Ocupacional Lucas do Rio Verde - MT',
    criticidade: 'ALTA',
    status: 'PENDENTE_APROVACAO',
    arquivoUrl: '/docs/aso_lucas_fagundes_2026.pdf',
    tamanho: '2.4 MB',
    hashSha256: '9f83a215b810fe123498acbd1204889102481029481024981024981024891024',
    historico: [
      { data: '04/12/2026 14:15', acao: 'Upload realizado pelo preposto da EletroAgro MT via Portal do Fornecedor' }
    ]
  },
  {
    id: 'DOC-902',
    fornecedorId: 'forn-02',
    fornecedorNome: 'Cenografia Pantanal',
    trabalhadorNome: 'Antônio Carlos de Souza',
    trabalhadorCpf: '311.455.908-11',
    tipoDocumento: 'NR_35_ALTURA',
    nomeDocumento: 'Certificado de Treinamento NR-35 Trabalho em Altura (8 Horas)',
    dataUpload: '04/12/2026 11:20',
    dataEmissao: '20/11/2026',
    dataValidade: '20/11/2028',
    medicoCoordenador: 'Eng. Segurança Carlos Bueno (CREA-MT 19842)',
    clinica: 'Centro de Capacitação Técnica Pantanal',
    criticidade: 'ALTA',
    status: 'PENDENTE_APROVACAO',
    arquivoUrl: '/docs/nr35_antonio_carlos.pdf',
    tamanho: '1.9 MB',
    hashSha256: 'a12904810249810248102498102489102481029481024981024981024891024',
    historico: [
      { data: '04/12/2026 11:20', acao: 'Envio documental para homologação de canteiro de obras' }
    ]
  },
  {
    id: 'DOC-903',
    fornecedorId: 'forn-01',
    fornecedorNome: 'EletroAgro MT',
    trabalhadorNome: 'Empresa (Corporativo)',
    trabalhadorCpf: '18.423.901/0001-44',
    tipoDocumento: 'PGR_PCMSO',
    nomeDocumento: 'Programa de Gerenciamento de Riscos (PGR) com Inventário de Riscos Elétricos',
    dataUpload: '02/12/2026 09:30',
    dataEmissao: '01/11/2026',
    dataValidade: '01/11/2027',
    medicoCoordenador: 'Dra. Vanessa Martins (CRM-MT 8421)',
    clinica: 'MedSeg Ocupacional',
    criticidade: 'CRITICA',
    status: 'APROVADO',
    aprovador: 'Rodrigo Gonçalves (Compliance UISA / Laux One)',
    aprovadoEm: '03/12/2026 10:15',
    arquivoUrl: '/docs/pgr_eletroagro_2026.pdf',
    tamanho: '5.2 MB',
    hashSha256: '77cba8910249810248102498102489102481029481024981024981024891024',
    historico: [
      { data: '02/12/2026 09:30', acao: 'Upload do documento' },
      { data: '03/12/2026 10:15', acao: 'Aprovado com carimbo digital SST UISA' }
    ]
  },
  {
    id: 'DOC-904',
    fornecedorId: 'forn-03',
    fornecedorNome: 'TransAgro Cargas Pesadas',
    trabalhadorNome: 'Cleber Marcio Rezende',
    trabalhadorCpf: '712.901.884-20',
    tipoDocumento: 'LAUDO_MUNCK',
    nomeDocumento: 'Laudo Pericial de Integridade Estrutural e ART do Guindauto Palfinger 45kNm',
    dataUpload: '04/12/2026 15:40',
    dataEmissao: '15/10/2026',
    dataValidade: '15/10/2027',
    medicoCoordenador: 'Eng. Mecânico Marcos Frota (CREA-MT 12890)',
    clinica: 'Inspetora Veicular Pantanal',
    criticidade: 'ALTA',
    status: 'PENDENTE_APROVACAO',
    arquivoUrl: '/docs/laudo_munck_cleber.pdf',
    tamanho: '3.1 MB',
    hashSha256: '3819024810249810248102498102489102481029481024981024981024891024',
    historico: [
      { data: '04/12/2026 15:40', acao: 'Submissão de laudo para liberação de cancela de docas' }
    ]
  },
  {
    id: 'DOC-905',
    fornecedorId: 'forn-04',
    fornecedorNome: 'ClimaFrio Refrigeração & HVAC',
    trabalhadorNome: 'Roberto Silva Nogueira',
    trabalhadorCpf: '419.002.391-72',
    tipoDocumento: 'NR_10_ELETRICA',
    nomeDocumento: 'Certificado NR-10 Básico e SEP (Sistema Elétrico de Potência) - 40h',
    dataUpload: '04/12/2026 16:05',
    dataEmissao: '10/05/2026',
    dataValidade: '10/05/2028',
    medicoCoordenador: 'Instrutor Homologado SENAI-MT',
    clinica: 'SENAI Lucas do Rio Verde',
    criticidade: 'ALTA',
    status: 'PENDENTE_APROVACAO',
    arquivoUrl: '/docs/nr10_roberto_silva.pdf',
    tamanho: '1.5 MB',
    hashSha256: 'bb91024810249810248102498102489102481029481024981024981024891024',
    historico: [
      { data: '04/12/2026 16:05', acao: 'Aguardando validação do preposto SST' }
    ]
  }
];

// 8. GESTÃO DE INTEGRAÇÃO DE TERCEIROS (AGENDA, SALAS & CERTIFICADOS)
let TURMAS_INTEGRACAO = [
  {
    id: 'TURMA-2027-01',
    data: '05/12/2026',
    horario: '08:00 - 10:00',
    sala: 'Sala 01 · Auditório Central Show Safra (Fundação Rio Verde)',
    instrutor: 'Eng. Roberto Albuquerque (Eng. Segurança do Trabalho · CREA-MT 18940)',
    modalidade: 'PRESENCIAL',
    capacidadeTotal: 30,
    vagasDisponiveis: 8,
    inscritosTotal: 22,
    status: 'CONFIRMADA',
    inscritos: [
      { id: 'terc-001', nome: 'Marcio Santana Ribeiro', empresa: 'EletroAgro MT', presencaConfirmada: true, presencaHora: '08:02' },
      { id: 'terc-003', nome: 'Antônio Carlos de Souza', empresa: 'Cenografia Pantanal', presencaConfirmada: false, presencaHora: null }
    ]
  },
  {
    id: 'TURMA-2027-02',
    data: '05/12/2026',
    horario: '14:00 - 16:00',
    sala: 'Sala 02 · Espaço Estande Fácil & Treinamento Modular',
    instrutor: 'Téc. Mariana Rios (SST Agro Brasil · MTE 3910)',
    modalidade: 'PRESENCIAL',
    capacidadeTotal: 25,
    vagasDisponiveis: 14,
    inscritosTotal: 11,
    status: 'CONFIRMADA',
    inscritos: [
      { id: 'terc-004', nome: 'Cleber Marcio Rezende', empresa: 'TransAgro Munck', presencaConfirmada: false, presencaHora: null }
    ]
  },
  {
    id: 'TURMA-2027-EAD-01',
    data: '06/12/2026',
    horario: '09:00 - 11:00',
    sala: 'Sala Virtual EAD · Portal do Fornecedor Laux One (Scorm UISA)',
    instrutor: 'Plataforma Interativa Scorm (Nossa Gente / UISA Partner)',
    modalidade: 'EAD_ONLINE',
    capacidadeTotal: 100,
    vagasDisponiveis: 63,
    inscritosTotal: 37,
    status: 'ABERTA',
    inscritos: []
  }
];

// 9. MATRIZ DE ENCARGOS TRABALHISTAS & LIBERAÇÃO DE MEDIÇÕES (FGTS / INSS / CNDs)
let ENCARGOS_TRABALHISTAS = [
  {
    id: 'ENC-2026-11-01',
    competencia: '11/2026',
    fornecedorId: 'forn-01',
    fornecedorNome: 'EletroAgro MT',
    cnpj: '18.423.901/0001-44',
    contratoNumero: 'CTR-2027/0114-LX',
    totalTrabalhadoresAlocados: 14,
    guiaFgts: { status: 'ENTREGUE_QUITADO', valor: 'R$ 14.820,40', protocolo: 'GFIP-891024-CAIXA', dataEnvio: '28/11/2026' },
    guiaInss: { status: 'ENTREGUE_QUITADO', valor: 'R$ 22.450,10', protocolo: 'DARF-DCTFWEB-99120', dataEnvio: '28/11/2026' },
    folhaPagamento: { status: 'AUDITADA_CONFORME', totalProventos: 'R$ 185.250,00', dataEnvio: '28/11/2026' },
    cndtTrabalhista: { status: 'REGULAR', validade: '15/06/2027' },
    cndFederal: { status: 'REGULAR', validade: '20/08/2027' },
    statusMedicao: 'LIBERADO_PARA_PAGAMENTO',
    valorMedicaoFatura: 'R$ 88.500,00',
    aprovadoPor: 'Fiscal de Contratos Laux One',
    aprovadoEm: '30/11/2026 16:45'
  },
  {
    id: 'ENC-2026-11-02',
    competencia: '11/2026',
    fornecedorId: 'forn-02',
    fornecedorNome: 'Cenografia Pantanal',
    cnpj: '09.312.876/0001-19',
    contratoNumero: 'CTR-2027/0118-LX',
    totalTrabalhadoresAlocados: 8,
    guiaFgts: { status: 'ENTREGUE_QUITADO', valor: 'R$ 8.910,00', protocolo: 'GFIP-339102-CAIXA', dataEnvio: '29/11/2026' },
    guiaInss: { status: 'ENTREGUE_QUITADO', valor: 'R$ 13.200,50', protocolo: 'DARF-DCTFWEB-10293', dataEnvio: '29/11/2026' },
    folhaPagamento: { status: 'AUDITADA_CONFORME', totalProventos: 'R$ 111.370,00', dataEnvio: '29/11/2026' },
    cndtTrabalhista: { status: 'REGULAR', validade: '20/05/2027' },
    cndFederal: { status: 'REGULAR', validade: '18/07/2027' },
    statusMedicao: 'LIBERADO_PARA_PAGAMENTO',
    valorMedicaoFatura: 'R$ 62.400,00',
    aprovadoPor: 'Fiscal de Contratos Laux One',
    aprovadoEm: '30/11/2026 17:10'
  },
  {
    id: 'ENC-2026-11-03',
    competencia: '11/2026',
    fornecedorId: 'forn-03',
    fornecedorNome: 'TransAgro Cargas Pesadas',
    cnpj: '24.891.022/0001-50',
    contratoNumero: 'CTR-2027/0122-LX',
    totalTrabalhadoresAlocados: 6,
    guiaFgts: { status: 'PENDENTE_ENVIO', valor: 'Pendente', protocolo: '-', dataEnvio: null },
    guiaInss: { status: 'PENDENTE_ENVIO', valor: 'Pendente', protocolo: '-', dataEnvio: null },
    folhaPagamento: { status: 'PENDENTE_ENVIO', totalProventos: 'Pendente', dataEnvio: null },
    cndtTrabalhista: { status: 'REGULAR', validade: '12/04/2027' },
    cndFederal: { status: 'REGULAR', validade: '10/06/2027' },
    statusMedicao: 'BLOQUEADO_RETENCAO_SST',
    valorMedicaoFatura: 'R$ 34.000,00',
    motivoBloqueio: 'Pendente comprovante de quitação FGTS e Folha de Pagamento analítica da competência 11/2026'
  }
];

// 10. CADASTROS ADMINISTRATIVOS CANÔNICOS (CONFORME ESCOPO NOSSA GENTE / AVD)
let CADASTROS_ADMINISTRATIVOS = {
  unidadesEventos: [
    { id: 'EVT-SAFRA-2027', nome: 'Show Safra MT 2027', cidade: 'Lucas do Rio Verde - MT', periodo: '23 a 26 de Março de 2027', status: 'ATIVO', totalEstandes: 420 },
    { id: 'EVT-AGRI-2027', nome: 'Agrishow 2027', cidade: 'Ribeirão Preto - SP', periodo: '28 de Abril a 02 de Maio de 2027', status: 'PLANEJADO', totalEstandes: 800 },
    { id: 'EVT-BAHIA-2027', nome: 'Bahia Farm Show 2027', cidade: 'Luís Eduardo Magalhães - BA', periodo: '08 a 12 de Junho de 2027', status: 'PLANEJADO', totalEstandes: 350 }
  ],
  tiposDocumentos: [
    { codigo: 'ASO_PERIODICO', nome: 'Atestado de Saúde Ocupacional (ASO)', periodicidade: '12 Meses', obrigatorioTodos: true, norma: 'NR-07 (PCMSO)' },
    { codigo: 'NR_06_FICHA_EPI', nome: 'Ficha de Entrega de EPI com CA Vigente', periodicidade: 'Admissão/Troca', obrigatorioTodos: true, norma: 'NR-06' },
    { codigo: 'NR_10_ELETRICA', nome: 'Certificado NR-10 Segurança em Instalações Elétricas', periodicidade: '24 Meses', obrigatorioFuncoes: ['Eletricista', 'Eletrotécnico', 'Engenheiro Elétrico'], norma: 'NR-10' },
    { codigo: 'NR_35_ALTURA', nome: 'Certificado NR-35 Trabalho em Altura (> 2 metros)', periodicidade: '24 Meses', obrigatorioFuncoes: ['Montador', 'Cenógrafo', 'Pintor', 'Eletricista'], norma: 'NR-35' },
    { codigo: 'NR_18_OBRAS', nome: 'Certificado NR-18 Condições de Segurança na Indústria da Construção', periodicidade: 'Admissão', obrigatorioFuncoes: ['Montador', 'Pedreiro', 'Servente'], norma: 'NR-18' },
    { codigo: 'LAUDO_MUNCK', nome: 'Laudo de Estanqueidade / Carga de Guindauto e Munck com ART', periodicidade: '12 Meses', obrigatorioFuncoes: ['Operador de Munck', 'Caminhoneiro'], norma: 'NR-11 / CREA' },
    { codigo: 'PGR_PCMSO', nome: 'PGR / PCMSO da Contratada Homologada', periodicidade: '12 Meses', obrigatorioEmpresa: true, norma: 'NR-01 / NR-07' }
  ],
  salasTreinamento: [
    { id: 'SALA-01', nome: 'Auditório Central Show Safra', capacidade: 30, localizacao: 'Pavilhão Administrativo Central', arCondicionado: true, projetor: true },
    { id: 'SALA-02', nome: 'Espaço Estande Fácil & Treinamento Modular', capacidade: 25, localizacao: 'Arena Técnica Bloco B', arCondicionado: true, bancadasPraticas: true },
    { id: 'SALA-03', nome: 'Auditório Hub EV & Logística', capacidade: 20, localizacao: 'Doca Norte de Cargas', arCondicionado: true, simuladorMunck: true },
    { id: 'SALA-EAD', nome: 'Sala Virtual EAD · Scorm LMS', capacidade: 500, localizacao: 'Nuvem GCP (SouthAmerica-East1)', arCondicionado: true, conexaoGigabit: true }
  ]
};

// 11. CONFIGURAÇÕES AVANÇADAS DE CREDENCIAIS & CRACHÁS PERSONALIZADOS POR EVENTO
let CONFIGURACOES_CREDENCIAS_EVENTOS = {
  eventoAtivo: 'Show Safra MT 2027',
  perfisCredenciais: [
    { codigo: 'EXPOSITOR_VIP', nome: 'Expositor VIP / Titular', corTarja: '#8B5CF6', corTarjaSecundaria: '#D97706', textoTarja: 'EXPOSITOR VIP · PAVILHÃO & LOUNGE', zonas: ['ZONA_GERAL', 'ZONA_VIP', 'ESTACIONAMENTO_VIP'], formatoPadrao: 'A6_CORDAO' },
    { codigo: 'MONTADOR_TECNICO', nome: 'Montador Técnico / Box Truss', corTarja: '#F59E0B', corTarjaSecundaria: '#EA580C', textoTarja: 'MONTAGEM & CENOGRAFIA · NR-35', zonas: ['ZONA_MONTAGEM_CAMPO', 'ZONA_GERAL', 'DOCAS_SUL'], formatoPadrao: 'A6_CORDAO' },
    { codigo: 'ELETRICISTA_NR10', nome: 'Eletrotécnico / Subestação', corTarja: '#EF4444', corTarjaSecundaria: '#991B1B', textoTarja: 'ZONA INDUSTRIAL · ELETRICIDADE NR-10', zonas: ['ZONA_INDUSTRIAL', 'ZONA_GERAL', 'QGBT_CENTRAL'], formatoPadrao: 'A6_CORDAO' },
    { codigo: 'LOGISTICA_FROTAS', nome: 'Operador Logístico / Munck', corTarja: '#3B82F6', corTarjaSecundaria: '#1D4ED8', textoTarja: 'LOGÍSTICA & CARGA · DOCAS LIVRES', zonas: ['ZONA_CARGA', 'DOCAS_SUL', 'DOCAS_NORTE'], formatoPadrao: 'PVC_CR80' },
    { codigo: 'ENGENHARIA_SST', nome: 'Engenharia, SST & Brigada', corTarja: '#059669', corTarjaSecundaria: '#064E3B', textoTarja: 'ACESSO IRRESTRITO 24H · SEGURANÇA', zonas: ['ACESSO_TOTAL_24H'], formatoPadrao: 'PVC_CR80' },
    { codigo: 'VISITANTE_QUALIFICADO', nome: 'Comprador / Visitante Agro', corTarja: '#10B981', corTarjaSecundaria: '#047857', textoTarja: 'VISITANTE COMERCIAL · PAVILHÃO', zonas: ['ZONA_GERAL'], formatoPadrao: 'ETIQUETA_ADESIVA' },
    { codigo: 'IMPRENSA_MIDIA', nome: 'Imprensa & Mídia Especializada', corTarja: '#6366F1', corTarjaSecundaria: '#4338CA', textoTarja: 'IMPRENSA OFICIAL · ARENA & ESTÚDIO', zonas: ['ZONA_GERAL', 'SALA_IMPRENSA'], formatoPadrao: 'A6_CORDAO' }
  ]
};

function registrarRotasTerceiros(app) {
  // 1. KPIs CONSOLIDADOS DO MÓDULO DE TERCEIROS
  app.get('/api/terceiros/kpis', (req, res) => {
    const totalFornecedores = FORNECEDORES_TERCEIROS.length;
    const fornecedoresHomologados = FORNECEDORES_TERCEIROS.filter(f => f.status === 'HOMOLOGADO').length;
    const totalTrabalhadores = TRABALHADORES_TERCEIROS.length;
    const trabalhadoresAtivos = TRABALHADORES_TERCEIROS.filter(t => t.statusMobilizacao === 'ATIVO').length;
    const trabalhadoresBloqueados = TRABALHADORES_TERCEIROS.filter(t => t.statusMobilizacao === 'BLOQUEADO').length;
    const trabalhadoresDentro = TRABALHADORES_TERCEIROS.filter(t => t.antiPassbackEstado === 'DENTRO').length;
    const totalVeiculos = VEICULOS_TERCEIROS.length;
    const veiculosLiberados = VEICULOS_TERCEIROS.filter(v => v.statusAcesso === 'LIBERADO').length;
    const totalPassagensHoje = PORTARIAS_SITES.reduce((acc, p) => acc + p.totalPassagensHoje, 0);

    // Documentos vencidos ou a vencer
    let totalDocs = 0;
    let docsVencidos = 0;
    let docsVencendo15Dias = 0;
    TRABALHADORES_TERCEIROS.forEach(t => {
      t.documentos.forEach(d => {
        totalDocs++;
        if (d.status === 'VENCIDO' || d.diasRestantes <= 0) docsVencidos++;
        else if (d.diasRestantes <= 15) docsVencendo15Dias++;
      });
    });

    const taxaConformidade = totalDocs > 0 ? Math.round(((totalDocs - docsVencidos) / totalDocs) * 100) : 100;

    res.status(200).json({
      sucesso: true,
      kpis: {
        totalFornecedores,
        fornecedoresHomologados,
        totalTrabalhadores,
        trabalhadoresAtivos,
        trabalhadoresBloqueados,
        trabalhadoresDentro,
        totalVeiculos,
        veiculosLiberados,
        taxaConformidade,
        docsVencidos,
        docsVencendo15Dias,
        totalPassagensHoje,
        portariasAtivas: PORTARIAS_SITES.filter(p => p.status === 'ATIVA').length
      }
    });
  });

  // 2. FORNECEDORES (EMPRESAS CONTRATADAS)
  app.get('/api/terceiros/fornecedores', (req, res) => {
    const { status, busca } = req.query;
    let lista = [...FORNECEDORES_TERCEIROS];
    if (status && status !== 'todos') {
      lista = lista.filter(f => f.status.toUpperCase() === status.toUpperCase());
    }
    if (busca) {
      const b = busca.toLowerCase();
      lista = lista.filter(f =>
        f.razaoSocial.toLowerCase().includes(b) ||
        f.nomeFantasia.toLowerCase().includes(b) ||
        f.cnpj.includes(b) ||
        f.cidade.toLowerCase().includes(b)
      );
    }
    res.status(200).json({ sucesso: true, total: lista.length, fornecedores: lista });
  });

  app.post('/api/terceiros/fornecedores', (req, res) => {
    const { razaoSocial, nomeFantasia, cnpj, cnae, contatoNome, email, telefone, cidade, estado, contratoNumero, objetoContrato } = req.body;
    if (!razaoSocial || !cnpj) {
      return res.status(400).json({ sucesso: false, erro: 'Razão Social e CNPJ são campos obrigatórios' });
    }
    const novo = {
      id: 'forn-' + String(FORNECEDORES_TERCEIROS.length + 1).padStart(2, '0'),
      razaoSocial,
      nomeFantasia: nomeFantasia || razaoSocial,
      cnpj,
      cnae: cnae || '43.21-5-00 - Serviços e Montagens de Estandes',
      inscricaoEstadual: 'ISENTO',
      contatoNome: contatoNome || 'Preposto Operacional',
      email: email || 'contato@fornecedor.com.br',
      telefone: telefone || '(65) 99000-0000',
      cidade: cidade || 'Lucas do Rio Verde',
      estado: estado || 'MT',
      scoreConfiabilidade: 95,
      status: 'HOMOLOGADO',
      contratoNumero: contratoNumero || `CTR-2027/01${FORNECEDORES_TERCEIROS.length + 30}-LX`,
      objetoContrato: objetoContrato || 'Montagem e Apoio Operacional ao Show Safra MT',
      vigenciaFim: '2027-05-31',
      trabalhadoresAtivos: 0,
      veiculosCadastrados: 0,
      documentosValidos: true,
      certidoes: {
        cndFederal: '2027-10-01 (Vigente)',
        cndtTrabalhista: '2027-09-01 (Vigente)',
        crfFgts: '2027-08-01 (Vigente)',
        pgrPcmso: '2027-12-31 (Vigente)'
      }
    };
    FORNECEDORES_TERCEIROS.push(novo);

    // Disparar evento interno
    EVENTOS_SINCRONIZACAO_INTERNA.unshift({
      id: 'EVT-' + Math.floor(1000 + Math.random() * 9000),
      topico: 'FORNECEDOR_CADASTRADO',
      origem: 'LAUX_ONE_PLATAFORMA',
      destino: 'NOSSA_GENTE_INTEGRACAO',
      entidade: `${novo.razaoSocial} (CNPJ: ${novo.cnpj})`,
      detalhe: 'Empresa homologada com sucesso no Laux One e replicada para o Nossa Gente.',
      status: 'PROCESSADO_SUCESSO',
      latenciaMs: 14,
      timestamp: new Date().toLocaleString('pt-BR')
    });

    res.status(201).json({ sucesso: true, mensagem: 'Fornecedor homologado com sucesso.', fornecedor: novo });
  });

  // 3. TRABALHADORES TERCEIROS (WORKFORCE)
  app.get('/api/terceiros/trabalhadores', (req, res) => {
    const { status, fornecedorId, busca, antiPassback } = req.query;
    let lista = [...TRABALHADORES_TERCEIROS];
    if (status && status !== 'todos') {
      lista = lista.filter(t => t.statusMobilizacao.toUpperCase() === status.toUpperCase());
    }
    if (fornecedorId && fornecedorId !== 'todos') {
      lista = lista.filter(t => t.fornecedorId === fornecedorId);
    }
    if (antiPassback && antiPassback !== 'todos') {
      lista = lista.filter(t => t.antiPassbackEstado === antiPassback);
    }
    if (busca) {
      const b = busca.toLowerCase();
      lista = lista.filter(t =>
        t.nomeCompleto.toLowerCase().includes(b) ||
        (t.nomeCracha && t.nomeCracha.toLowerCase().includes(b)) ||
        t.cpf.includes(b) ||
        t.cargoFuncao.toLowerCase().includes(b) ||
        t.fornecedorNome.toLowerCase().includes(b) ||
        t.tokenQr.toLowerCase().includes(b)
      );
    }
    res.status(200).json({ sucesso: true, total: lista.length, trabalhadores: lista });
  });

  app.post('/api/terceiros/trabalhadores', (req, res) => {
    const { nomeCompleto, nomeCracha, cpf, rg, fornecedorId, cargoFuncao, zonasAutorizadas, asoValidade, nr10Validade, nr35Validade } = req.body;
    if (!nomeCompleto || !cpf || !fornecedorId) {
      return res.status(400).json({ sucesso: false, erro: 'Nome, CPF e Fornecedor são obrigatórios' });
    }
    const forn = FORNECEDORES_TERCEIROS.find(f => f.id === fornecedorId) || FORNECEDORES_TERCEIROS[0];
    const docs = [
      { tipo: 'ASO_PERIODICO', validade: asoValidade || '2027-08-30', status: 'APROVADO', diasRestantes: 260 },
      { tipo: 'NR_06_FICHA_EPI', validade: '2027-12-31', status: 'APROVADO', diasRestantes: 392 }
    ];
    if (nr10Validade) docs.push({ tipo: 'NR_10_ELETRICA', validade: nr10Validade, status: 'APROVADO', diasRestantes: 200 });
    if (nr35Validade) docs.push({ tipo: 'NR_35_ALTURA', validade: nr35Validade, status: 'APROVADO', diasRestantes: 220 });

    const tokenRand = Math.floor(100000 + Math.random() * 900000);
    const novo = {
      id: 'terc-' + String(TRABALHADORES_TERCEIROS.length + 1).padStart(3, '0'),
      nomeCompleto,
      nomeCracha: nomeCracha || nomeCompleto.split(' ').slice(0, 2).join(' '),
      cpf,
      rg: rg || '15.980.123-SSP/MT',
      fornecedorId: forn.id,
      fornecedorNome: forn.nomeFantasia,
      cargoFuncao: cargoFuncao || 'Montador Técnico de Estande',
      matriculaTerceiro: 'TERC-2027-' + String(TRABALHADORES_TERCEIROS.length + 101),
      statusMobilizacao: 'ATIVO',
      antiPassbackEstado: 'FORA',
      ultimoAcessoEm: 'Nunca acessou',
      ultimaPortaria: '-',
      zonasAutorizadas: zonasAutorizadas || ['ZONA_GERAL', 'ZONA_MONTAGEM_CAMPO'],
      fotoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      tokenQr: `LX-TERC-${tokenRand}-${forn.nomeFantasia.substring(0, 2).toUpperCase()}`,
      biometriaCadastrada: true,
      consentimentoLgpd: true,
      aptidaoMedica: 'APTO SEM RESTRICOES',
      documentos: docs
    };
    TRABALHADORES_TERCEIROS.push(novo);
    forn.trabalhadoresAtivos = (forn.trabalhadoresAtivos || 0) + 1;

    // Disparo de evento interno
    EVENTOS_SINCRONIZACAO_INTERNA.unshift({
      id: 'EVT-' + Math.floor(1000 + Math.random() * 9000),
      topico: 'TERCEIRO_MOBILIZADO',
      origem: 'LAUX_ONE_PLATAFORMA',
      destino: 'NOSSA_GENTE_DB',
      entidade: `${novo.nomeCompleto} (${forn.nomeFantasia})`,
      detalhe: `Trabalhador cadastrado e credenciado com sucesso. QR: ${novo.tokenQr}`,
      status: 'PROCESSADO_SUCESSO',
      latenciaMs: 11,
      timestamp: new Date().toLocaleString('pt-BR')
    });

    res.status(201).json({ sucesso: true, mensagem: 'Colaborador terceiro mobilizado e credenciado com sucesso.', trabalhador: novo });
  });

  // 4. MOTOR DE DECISÃO DE ACESSO EM TEMPO REAL (VALIDAÇÃO EM CATRACA)
  app.post('/api/terceiros/portaria/validar', (req, res) => {
    const { tokenQr, cpf, portariaCodigo, direcao } = req.body;
    const dir = (direcao || 'ENTRADA').toUpperCase();
    const portaria = PORTARIAS_SITES.find(p => p.codigo === portariaCodigo) || PORTARIAS_SITES[0];

    // Busca trabalhador com suporte a Token QR, CPF, Matrícula e Aliases de Teste
    const rawToken = ((tokenQr || cpf || '') + '').trim().toUpperCase();
    const rawClean = rawToken.replace(/\D/g, '');

    const trabalhador = TRABALHADORES_TERCEIROS.find(t => {
      if (tokenQr && t.tokenQr.toUpperCase() === rawToken) return true;
      if (t.matriculaTerceiro && t.matriculaTerceiro.toUpperCase() === rawToken) return true;
      if (cpf && t.cpf.replace(/\D/g, '') === rawClean) return true;
      if (rawClean && t.cpf.replace(/\D/g, '').includes(rawClean)) return true;

      // Suporte a apelidos e atalhos de teste de 1-clique
      if (rawToken.includes('847291') || rawToken.includes('TRAB-01') || rawToken.includes('MARCIO') || rawToken.includes('ELT')) {
        return t.id === 'terc-001';
      }
      if (rawToken.includes('112344') || rawToken.includes('TRAB-04') || rawToken.includes('LUCAS') || rawToken.includes('FAGUNDES')) {
        return t.id === 'terc-004';
      }
      if (rawToken.includes('391820') || rawToken.includes('TRAB-02') || rawToken.includes('TONINHO') || rawToken.includes('CEN')) {
        return t.id === 'terc-002';
      }
      if (rawToken.includes('902144') || rawToken.includes('CLEBER') || rawToken.includes('RRA4E12') || rawToken.includes('MUNCK') || rawToken.includes('DOCA')) {
        return t.id === 'terc-003';
      }
      return false;
    });

    if (!trabalhador) {
      return res.status(404).json({
        sucesso: false,
        decisao: 'NEGADO',
        motivo: 'Credencial ou CPF não localizado na base corporativa',
        detalhe: 'Acesso negado imediatamente nas catracas.'
      });
    }

    // Regra 1: Colaborador Bloqueado Administrativamente
    if (trabalhador.statusMobilizacao === 'BLOQUEADO') {
      const log = {
        id: 'DEC-' + Math.floor(8000 + Math.random() * 1000),
        horario: new Date().toLocaleString('pt-BR'),
        trabalhadorNome: trabalhador.nomeCompleto,
        fornecedorNome: trabalhador.fornecedorNome,
        cargo: trabalhador.cargoFuncao,
        portaria: portaria.nome,
        dispositivo: portaria.catracas[0]?.nome || 'Catraca Principal',
        direcao: dir,
        decisao: 'BLOQUEADO',
        motivo: `NEGADO: ${trabalhador.motivoBloqueio || 'Bloqueio de Segurança SST'}`,
        tarjaZona: '#EF4444',
        tempoRespostaMs: 16,
        antiPassbackEstado: trabalhador.antiPassbackEstado
      };
      DECISOES_ACESSO_LOGS.unshift(log);
      return res.status(200).json({
        sucesso: true,
        decisao: 'BLOQUEADO',
        motivo: log.motivo,
        trabalhador,
        portaria
      });
    }

    // Regra 2: Verificação de Validade Documental (ASO e NRs)
    const asoDoc = trabalhador.documentos.find(d => d.tipo.startsWith('ASO'));
    if (asoDoc && (asoDoc.status === 'VENCIDO' || asoDoc.diasRestantes <= 0)) {
      trabalhador.statusMobilizacao = 'BLOQUEADO';
      trabalhador.motivoBloqueio = 'ASO Médico Vencido. Bloqueio automático de segurança do trabalho.';
      const log = {
        id: 'DEC-' + Math.floor(8000 + Math.random() * 1000),
        horario: new Date().toLocaleString('pt-BR'),
        trabalhadorNome: trabalhador.nomeCompleto,
        fornecedorNome: trabalhador.fornecedorNome,
        cargo: trabalhador.cargoFuncao,
        portaria: portaria.nome,
        dispositivo: portaria.catracas[0]?.nome || 'Catraca Principal',
        direcao: dir,
        decisao: 'BLOQUEADO',
        motivo: 'NEGADO: ASO Periódico Vencido (Bloqueio Automático SST)',
        tarjaZona: '#EF4444',
        tempoRespostaMs: 14,
        antiPassbackEstado: trabalhador.antiPassbackEstado
      };
      DECISOES_ACESSO_LOGS.unshift(log);
      return res.status(200).json({
        sucesso: true,
        decisao: 'BLOQUEADO',
        motivo: log.motivo,
        trabalhador,
        portaria
      });
    }

    // Regra 3: Requisitos Especiais da Portaria / Zona (ex: Portaria Industrial exige NR-10)
    if (portaria.codigo === 'PORTARIA_INDUSTRIAL') {
      const nr10 = trabalhador.documentos.find(d => d.tipo.startsWith('NR_10'));
      if (!nr10 || nr10.status !== 'APROVADO' || nr10.diasRestantes <= 0) {
        const log = {
          id: 'DEC-' + Math.floor(8000 + Math.random() * 1000),
          horario: new Date().toLocaleString('pt-BR'),
          trabalhadorNome: trabalhador.nomeCompleto,
          fornecedorNome: trabalhador.fornecedorNome,
          cargo: trabalhador.cargoFuncao,
          portaria: portaria.nome,
          dispositivo: portaria.catracas[0]?.nome || 'Catraca NR-10 Restrita',
          direcao: dir,
          decisao: 'BLOQUEADO',
          motivo: 'NEGADO: Portaria Industrial exige Treinamento NR-10 Homologado e Vigente',
          tarjaZona: '#EF4444',
          tempoRespostaMs: 15,
          antiPassbackEstado: trabalhador.antiPassbackEstado
        };
        DECISOES_ACESSO_LOGS.unshift(log);
        return res.status(200).json({
          sucesso: true,
          decisao: 'BLOQUEADO',
          motivo: log.motivo,
          trabalhador,
          portaria
        });
      }
    }

    // Regra 4: Anti-Passback Rigoroso
    if (dir === 'ENTRADA' && trabalhador.antiPassbackEstado === 'DENTRO') {
      const log = {
        id: 'DEC-' + Math.floor(8000 + Math.random() * 1000),
        horario: new Date().toLocaleString('pt-BR'),
        trabalhadorNome: trabalhador.nomeCompleto,
        fornecedorNome: trabalhador.fornecedorNome,
        cargo: trabalhador.cargoFuncao,
        portaria: portaria.nome,
        dispositivo: portaria.catracas[0]?.nome || 'Catraca Principal',
        direcao: dir,
        decisao: 'BLOQUEADO',
        motivo: 'ANTI-PASSBACK: Entrada duplicada sem registro prévio de saída do recinto',
        tarjaZona: '#F59E0B',
        tempoRespostaMs: 12,
        antiPassbackEstado: 'DENTRO'
      };
      DECISOES_ACESSO_LOGS.unshift(log);
      return res.status(200).json({
        sucesso: true,
        decisao: 'BLOQUEADO',
        motivo: log.motivo,
        trabalhador,
        portaria
      });
    }

    if (dir === 'SAIDA' && trabalhador.antiPassbackEstado === 'FORA') {
      const log = {
        id: 'DEC-' + Math.floor(8000 + Math.random() * 1000),
        horario: new Date().toLocaleString('pt-BR'),
        trabalhadorNome: trabalhador.nomeCompleto,
        fornecedorNome: trabalhador.fornecedorNome,
        cargo: trabalhador.cargoFuncao,
        portaria: portaria.nome,
        dispositivo: portaria.catracas[0]?.nome || 'Catraca Principal',
        direcao: dir,
        decisao: 'BLOQUEADO',
        motivo: 'ANTI-PASSBACK: Saída sem registro de entrada anterior',
        tarjaZona: '#F59E0B',
        tempoRespostaMs: 12,
        antiPassbackEstado: 'FORA'
      };
      DECISOES_ACESSO_LOGS.unshift(log);
      return res.status(200).json({
        sucesso: true,
        decisao: 'BLOQUEADO',
        motivo: log.motivo,
        trabalhador,
        portaria
      });
    }

    // Regra 5: ACESSO TOTALMENTE LIBERADO!
    trabalhador.antiPassbackEstado = dir === 'ENTRADA' ? 'DENTRO' : 'FORA';
    trabalhador.ultimoAcessoEm = new Date().toLocaleString('pt-BR');
    trabalhador.ultimaPortaria = portaria.nome;
    portaria.totalPassagensHoje += 1;

    const logSucesso = {
      id: 'DEC-' + Math.floor(8000 + Math.random() * 1000),
      horario: new Date().toLocaleString('pt-BR'),
      trabalhadorNome: trabalhador.nomeCompleto,
      fornecedorNome: trabalhador.fornecedorNome,
      cargo: trabalhador.cargoFuncao,
      portaria: portaria.nome,
      dispositivo: portaria.catracas[0]?.nome || 'Catraca Principal',
      direcao: dir,
      decisao: 'LIBERADO',
      motivo: `Acesso Autorizado (${dir}) · Documentação 100% Homologada`,
      tarjaZona: portaria.codigo === 'PORTARIA_INDUSTRIAL' ? '#EF4444' : (portaria.codigo === 'PORTARIA_CAMPO' ? '#F59E0B' : '#10B981'),
      tempoRespostaMs: 18,
      antiPassbackEstado: trabalhador.antiPassbackEstado
    };
    DECISOES_ACESSO_LOGS.unshift(logSucesso);

    // Publicar evento interno de telemetria
    EVENTOS_SINCRONIZACAO_INTERNA.unshift({
      id: 'EVT-' + Math.floor(1000 + Math.random() * 9000),
      topico: 'ACESSO_PORTARIA_REGISTRADO',
      origem: portaria.codigo,
      destino: 'ULTRA_VISION_IA',
      entidade: `${trabalhador.nomeCompleto} (${dir})`,
      detalhe: `Liberação de passagem registrada com sucesso na ${portaria.nome}.`,
      status: 'PROCESSADO_SUCESSO',
      latenciaMs: 18,
      timestamp: new Date().toLocaleString('pt-BR')
    });

    res.status(200).json({
      sucesso: true,
      decisao: 'LIBERADO',
      motivo: logSucesso.motivo,
      trabalhador,
      portaria,
      log: logSucesso
    });
  });

  // 5. LISTA DE PORTARIAS E ZONAS
  app.get('/api/terceiros/portarias', (req, res) => {
    res.status(200).json({
      sucesso: true,
      portarias: PORTARIAS_SITES,
      zonas: ZONAS_ACESSO
    });
  });

  // 6. HISTÓRICO DE LOGS DE DECISÃO DE ACESSO
  app.get('/api/terceiros/decisoes-logs', (req, res) => {
    res.status(200).json({
      sucesso: true,
      total: DECISOES_ACESSO_LOGS.length,
      logs: DECISOES_ACESSO_LOGS
    });
  });

  // 7. GESTÃO DE VEÍCULOS E CARGA/DESCARGA
  app.get('/api/terceiros/veiculos', (req, res) => {
    res.status(200).json({
      sucesso: true,
      total: VEICULOS_TERCEIROS.length,
      veiculos: VEICULOS_TERCEIROS
    });
  });

  app.post('/api/terceiros/veiculos/liberar', (req, res) => {
    const { placa, doca, pesoKg } = req.body;
    const veic = VEICULOS_TERCEIROS.find(v => v.placa.toUpperCase() === (placa || '').toUpperCase().trim());
    if (!veic) {
      return res.status(404).json({ sucesso: false, erro: 'Veículo não localizado no cadastro' });
    }
    veic.statusAcesso = 'LIBERADO';
    if (doca) veic.docaDesignada = doca;
    if (pesoKg) veic.pesoBrutoKg = parseFloat(pesoKg);

    const logCancela = {
      id: 'DEC-' + Math.floor(8000 + Math.random() * 1000),
      horario: new Date().toLocaleString('pt-BR'),
      trabalhadorNome: veic.motoristaNome,
      fornecedorNome: veic.fornecedorNome,
      cargo: `Motorista Veículo ${veic.tipo}`,
      portaria: 'Portaria 04 - Logística, Carga & Descarga',
      dispositivo: 'Cancela Pesada Entrada (OCR Placa)',
      direcao: 'ENTRADA',
      decisao: 'LIBERADO',
      motivo: `Cancela acionada · Placa ${veic.placa} homologada · Destino: ${veic.docaDesignada}`,
      tarjaZona: '#3B82F6',
      tempoRespostaMs: 25,
      antiPassbackEstado: 'DENTRO'
    };
    DECISOES_ACESSO_LOGS.unshift(logCancela);

    res.status(200).json({
      sucesso: true,
      mensagem: `Cancela liberada com sucesso para o veículo ${veic.placa}. Doca: ${veic.docaDesignada}`,
      veiculo: veic
    });
  });

  // 8. BARRAMENTO DE EVENTOS INTERNOS (EVENT-DRIVEN SYNC)
  app.get('/api/terceiros/eventos-sync', (req, res) => {
    res.status(200).json({
      sucesso: true,
      total: EVENTOS_SINCRONIZACAO_INTERNA.length,
      eventos: EVENTOS_SINCRONIZACAO_INTERNA
    });
  });

  app.post('/api/terceiros/eventos-sync/publicar', (req, res) => {
    const { topico, origem, destino, entidade, detalhe } = req.body;
    const novoEvento = {
      id: 'EVT-' + Math.floor(1000 + Math.random() * 9000),
      topico: topico || 'EVENTO_GENERICO_SINCRONIZACAO',
      origem: origem || 'NOSSA_GENTE_UISA',
      destino: destino || 'LAUX_ONE_CLOUD',
      entidade: entidade || 'Sistema Corporativo',
      detalhe: detalhe || 'Sincronização por evento interno executada com sucesso.',
      status: 'PROCESSADO_SUCESSO',
      latenciaMs: Math.floor(5 + Math.random() * 15),
      timestamp: new Date().toLocaleString('pt-BR')
    };
    EVENTOS_SINCRONIZACAO_INTERNA.unshift(novoEvento);
    res.status(201).json({ sucesso: true, evento: novoEvento });
  });


  // 10. MESA DE ANÁLISE DOCUMENTAL (DOCUMENTOS P/ APROVAR)
  app.get('/api/terceiros/documentos-aprovar', (req, res) => {
    const { status, fornecedorId, criticidade } = req.query;
    let filtrados = [...DOCUMENTOS_PARA_APROVAR];
    if (status) filtrados = filtrados.filter(d => d.status === status);
    if (fornecedorId) filtrados = filtrados.filter(d => d.fornecedorId === fornecedorId);
    if (criticidade) filtrados = filtrados.filter(d => d.criticidade === criticidade);

    const pendentesCount = DOCUMENTOS_PARA_APROVAR.filter(d => d.status === 'PENDENTE_APROVACAO').length;
    res.status(200).json({
      sucesso: true,
      total: filtrados.length,
      pendentesCount,
      documentos: filtrados
    });
  });

  // Decisão de Documento: Aprovar / Reprovar / Solicitar Correção
  app.post('/api/terceiros/documentos-aprovar/:id/decisao', (req, res) => {
    const { id } = req.params;
    const { acao, motivo, aprovadorNome } = req.body;
    const doc = DOCUMENTOS_PARA_APROVAR.find(d => d.id === id);

    if (!doc) {
      return res.status(404).json({ sucesso: false, mensagem: 'Documento não localizado na fila de análise.' });
    }

    const agora = new Date().toLocaleString('pt-BR');
    if (acao === 'APROVAR') {
      doc.status = 'APROVADO';
      doc.aprovador = aprovadorNome || 'Rodrigo Gonçalves (Compliance Laux One / UISA)';
      doc.aprovadoEm = agora;
      doc.motivoDecisao = 'Documento validado com carimbo digital SST conforme Portaria MTE.';
      doc.historico.push({ data: agora, acao: `Documento APROVADO por ${doc.aprovador}` });
    } else if (acao === 'REPROVAR') {
      doc.status = 'REPROVADO';
      doc.aprovador = aprovadorNome || 'Compliance SST Laux One';
      doc.reprovadoEm = agora;
      doc.motivoDecisao = motivo || 'Documentação não atende aos requisitos mínimos de conformidade SST.';
      doc.historico.push({ data: agora, acao: `Documento REPROVADO: ${doc.motivoDecisao}` });
    } else if (acao === 'SOLICITAR_CORRECAO') {
      doc.status = 'CORRECAO_SOLICITADA';
      doc.solicitadoEm = agora;
      doc.motivoDecisao = motivo || 'Necessário envio de nova via legível com assinatura do responsável técnico.';
      doc.historico.push({ data: agora, acao: `Correção solicitada ao fornecedor: ${doc.motivoDecisao}` });
    }

    // Publica no barramento de eventos
    EVENTOS_SINCRONIZACAO_INTERNA.unshift({
      id: 'EVT-' + Math.floor(1000 + Math.random() * 9000),
      topico: 'HOMOLOGACAO_DOCUMENTAL_DECISAO',
      origem: 'MESA_ANALISE_SST',
      destino: 'PORTAL_FORNECEDOR_E_PORTARIAS',
      entidade: `${doc.fornecedorNome} · ${doc.nomeDocumento}`,
      detalhe: `Decisão [${doc.status}] registrada em ${agora}.`,
      status: 'PROCESSADO_SUCESSO',
      latenciaMs: 8,
      timestamp: agora
    });

    res.status(200).json({ sucesso: true, mensagem: `Decisão de documento [${doc.status}] registrada com sucesso.`, documento: doc });
  });

  // 11. GESTÃO DE INTEGRAÇÕES & SALAS DE TREINAMENTO
  app.get('/api/terceiros/integracoes', (req, res) => {
    res.status(200).json({
      sucesso: true,
      totalTurmas: TURMAS_INTEGRACAO.length,
      turmas: TURMAS_INTEGRACAO
    });
  });

  app.post('/api/terceiros/integracoes/agendar', (req, res) => {
    const { turmaId, trabalhadorId, trabalhadorNome, fornecedorNome } = req.body;
    const turma = TURMAS_INTEGRACAO.find(t => t.id === turmaId);
    if (!turma) {
      return res.status(404).json({ sucesso: false, mensagem: 'Turma de integração não encontrada.' });
    }
    if (turma.vagasDisponiveis <= 0) {
      return res.status(400).json({ sucesso: false, mensagem: 'Turma sem vagas disponíveis. Selecione outra data.' });
    }

    turma.vagasDisponiveis -= 1;
    turma.inscritosTotal += 1;
    turma.inscritos.push({
      id: trabalhadorId || 'terc-' + Math.floor(100 + Math.random() * 900),
      nome: trabalhadorNome || 'Colaborador Inscrito',
      empresa: fornecedorNome || 'Prestador Terceiro',
      presencaConfirmada: false,
      presencaHora: null
    });

    res.status(200).json({ sucesso: true, mensagem: 'Inscrição na integração confirmada com sucesso.', turma });
  });

  app.post('/api/terceiros/integracoes/:id/presenca', (req, res) => {
    const { id } = req.params;
    const { trabalhadorId, confirmou } = req.body;
    const turma = TURMAS_INTEGRACAO.find(t => t.id === id);
    if (!turma) {
      return res.status(404).json({ sucesso: false, mensagem: 'Turma não encontrada.' });
    }

    const insc = turma.inscritos.find(i => i.id === trabalhadorId);
    if (insc) {
      insc.presencaConfirmada = confirmou !== false;
      insc.presencaHora = confirmou !== false ? new Date().toLocaleTimeString('pt-BR') : null;
    }

    res.status(200).json({ sucesso: true, mensagem: 'Presença atualizada com sucesso.', turma });
  });

  // 12. MATRIZ DE ENCARGOS TRABALHISTAS & LIBERAÇÃO FINANCEIRA
  app.get('/api/terceiros/encargos', (req, res) => {
    res.status(200).json({
      sucesso: true,
      total: ENCARGOS_TRABALHISTAS.length,
      encargos: ENCARGOS_TRABALHISTAS
    });
  });

  app.post('/api/terceiros/encargos/:id/liberar-medicao', (req, res) => {
    const { id } = req.params;
    const enc = ENCARGOS_TRABALHISTAS.find(e => e.id === id);
    if (!enc) {
      return res.status(404).json({ sucesso: false, mensagem: 'Encargo não encontrado.' });
    }

    enc.statusMedicao = 'LIBERADO_PARA_PAGAMENTO';
    enc.aprovadoPor = 'Rodrigo Gonçalves (Diretoria / Laux One)';
    enc.aprovadoEm = new Date().toLocaleString('pt-BR');

    res.status(200).json({ sucesso: true, mensagem: `Medição [${enc.contratoNumero}] liberada para faturamento financeiro.`, encargo: enc });
  });

  // 13. CENTRAL DE CADASTROS ADMINISTRATIVOS
  app.get('/api/terceiros/cadastros', (req, res) => {
    res.status(200).json({
      sucesso: true,
      cadastros: CADASTROS_ADMINISTRATIVOS
    });
  });

  // 14. CONFIGURAÇÕES DE CREDENCIAIS & CRACHÁS PERSONALIZADOS POR EVENTO
  app.get('/api/terceiros/credenciais/config', (req, res) => {
    res.status(200).json({
      sucesso: true,
      config: CONFIGURACOES_CREDENCIAS_EVENTOS
    });
  });

  app.post('/api/terceiros/credenciais/config', (req, res) => {
    const { eventoAtivo, novosPerfis } = req.body;
    if (eventoAtivo) CONFIGURACOES_CREDENCIAS_EVENTOS.eventoAtivo = eventoAtivo;
    if (novosPerfis && Array.isArray(novosPerfis)) CONFIGURACOES_CREDENCIAS_EVENTOS.perfisCredenciais = novosPerfis;

    res.status(200).json({
      sucesso: true,
      mensagem: 'Configurações de credenciamento atualizadas com sucesso.',
      config: CONFIGURACOES_CREDENCIAS_EVENTOS
    });
  });

  // 9. LOTE DE IMPRESSÃO DE CRACHÁS DE TERCEIROS (A6 / PVC CR80 COM TARJAS)
  app.get('/api/terceiros/crachas-lote', (req, res) => {
    const lista = TRABALHADORES_TERCEIROS.map(t => {
      let corTarja = '#10B981';
      let nomeZona = 'Geral';
      if (t.zonasAutorizadas.includes('ZONA_INDUSTRIAL')) {
        corTarja = '#EF4444';
        nomeZona = 'Industrial / NR-10';
      } else if (t.zonasAutorizadas.includes('ZONA_MONTAGEM_CAMPO')) {
        corTarja = '#F59E0B';
        nomeZona = 'Montagem / NR-35';
      } else if (t.zonasAutorizadas.includes('ZONA_CARGA')) {
        corTarja = '#3B82F6';
        nomeZona = 'Logística';
      }

      return {
        id: t.id,
        nomeCompleto: t.nomeCompleto,
        nomeCracha: t.nomeCracha || t.nomeCompleto,
        cpf: t.cpf,
        empresa: t.fornecedorNome,
        cargo: t.cargoFuncao,
        matricula: t.matriculaTerceiro,
        tokenQr: t.tokenQr,
        fotoUrl: t.fotoUrl,
        corTarja,
        nomeZona,
        eventoNome: 'Show Safra MT 2027',
        cidade: 'Lucas do Rio Verde - MT',
        validade: '23 a 26 de Março de 2027',
        statusSST: t.statusMobilizacao === 'ATIVO' ? 'HOMOLOGADO' : 'PENDENTE'
      };
    });

    res.status(200).json({
      sucesso: true,
      total: lista.length,
      crachas: lista
    });
  });

  // =========================================================================
  // 15. AÇÕES EM LOTE E EXPANSÃO ENTERPRISE DE INTERATIVIDADE
  // =========================================================================

  // Homologar todos os documentos pendentes de uma só vez (Mesa de Análise)
  app.post('/api/terceiros/documentos-aprovar/homologar-todos', (req, res) => {
    const agora = new Date().toLocaleString('pt-BR');
    let totalHomologados = 0;
    DOCUMENTOS_PARA_APROVAR.forEach(doc => {
      if (doc.status === 'PENDENTE_APROVACAO') {
        doc.status = 'APROVADO';
        doc.aprovador = 'Rodrigo Gonçalves (Compliance UISA / Laux One)';
        doc.aprovadoEm = agora;
        doc.motivoDecisao = 'Homologação e carimbo digital ICP-Brasil em lote pela Mesa de Análise SST.';
        doc.historico.push({ data: agora, acao: 'Homologado em lote com carimbo digital SST UISA' });
        totalHomologados++;
      }
    });

    EVENTOS_SINCRONIZACAO_INTERNA.unshift({
      id: 'EVT-' + Math.floor(1000 + Math.random() * 9000),
      topico: 'HOMOLOGACAO_LOTE_SST',
      origem: 'MESA_ANALISE_SST',
      destino: 'PORTAL_FORNECEDOR_E_PORTARIAS',
      entidade: `${totalHomologados} Documentos Homologados em Lote`,
      detalhe: `Todos os documentos pendentes foram carimbados digitalmente em ${agora}.`,
      status: 'PROCESSADO_SUCESSO',
      latenciaMs: 6,
      timestamp: agora
    });

    res.status(200).json({
      sucesso: true,
      mensagem: `${totalHomologados} documentos homologados e carimbados digitalmente com sucesso!`,
      totalHomologados,
      documentos: DOCUMENTOS_PARA_APROVAR
    });
  });

  // Inscrever colaborador em turma de integração
  app.post('/api/terceiros/integracoes/:id/inscrever', (req, res) => {
    const { id } = req.params;
    const { trabalhadorId, trabalhadorNome, fornecedorNome } = req.body;
    const turma = TURMAS_INTEGRACAO.find(t => t.id === id);
    if (!turma) {
      return res.status(404).json({ sucesso: false, mensagem: 'Turma de integração não encontrada.' });
    }
    if (turma.vagasDisponiveis <= 0) {
      return res.status(400).json({ sucesso: false, mensagem: 'Turma sem vagas disponíveis. Selecione outra turma.' });
    }

    turma.vagasDisponiveis -= 1;
    turma.inscritosTotal += 1;
    const novoInscrito = {
      id: trabalhadorId || 'terc-' + Math.floor(100 + Math.random() * 900),
      nome: trabalhadorNome || 'Colaborador Terceiro',
      empresa: fornecedorNome || 'Prestador Terceiro',
      presencaConfirmada: false,
      presencaHora: null
    };
    turma.inscritos.push(novoInscrito);

    res.status(200).json({ sucesso: true, mensagem: `Colaborador ${novoInscrito.nome} inscrito com sucesso na turma ${(turma.sala || turma.salaNome)}.`, turma });
  });

  // Confirmar presenças e emitir certificados da turma
  app.post('/api/terceiros/integracoes/:id/confirmar-todos', (req, res) => {
    const { id } = req.params;
    const turma = TURMAS_INTEGRACAO.find(t => t.id === id);
    if (!turma) {
      return res.status(404).json({ sucesso: false, mensagem: 'Turma de integração não encontrada.' });
    }

    const agora = new Date().toLocaleTimeString('pt-BR');
    let qtdConfirmados = 0;
    turma.inscritos.forEach(i => {
      if (!i.presencaConfirmada) {
        i.presencaConfirmada = true;
        i.presencaHora = agora;
        qtdConfirmados++;
      }
    });

    EVENTOS_SINCRONIZACAO_INTERNA.unshift({
      id: 'EVT-' + Math.floor(1000 + Math.random() * 9000),
      topico: 'INTEGRACAO_PRESENCA_CONFIRMADA_LOTE',
      origem: 'SALA_TREINAMENTO_SST',
      destino: 'PORTARIA_E_CATRACAS',
      entidade: `Turma ${turma.id} · ${(turma.sala || turma.salaNome)}`,
      detalhe: `${qtdConfirmados} participantes confirmados com emissão de certificado NR-01.`,
      status: 'PROCESSADO_SUCESSO',
      latenciaMs: 7,
      timestamp: new Date().toLocaleString('pt-BR')
    });

    res.status(200).json({ sucesso: true, mensagem: `Presenças confirmadas para ${qtdConfirmados} participantes da turma ${(turma.sala || turma.salaNome)}. Certificados emitidos!`, turma });
  });

  // Criar nova turma de integração
  app.post('/api/terceiros/integracoes/nova-turma', (req, res) => {
    const { salaNome, tipo, data, horario, instrutor, capacidade } = req.body;
    const novaTurma = {
      id: 'TURMA-' + Math.floor(100 + Math.random() * 900),
      salaNome: salaNome || 'Auditório Central Show Safra',
      tipo: tipo || 'PRESENCIAL',
      data: data || new Date().toLocaleDateString('pt-BR'),
      horario: horario || '08:00 - 10:00',
      instrutor: instrutor || 'Eng. de Segurança do Trabalho (CREA-MT)',
      capacidadeTotal: Number(capacidade) || 30,
      vagasDisponiveis: Number(capacidade) || 30,
      inscritosTotal: 0,
      inscritos: []
    };
    TURMAS_INTEGRACAO.unshift(novaTurma);
    res.status(201).json({ sucesso: true, mensagem: 'Nova turma de integração criada com sucesso.', turma: novaTurma });
  });

  // Liberar todas as medições de encargos trabalhistas
  app.post('/api/terceiros/encargos/liberar-todas', (req, res) => {
    let liberadas = 0;
    const agora = new Date().toLocaleString('pt-BR');
    ENCARGOS_TRABALHISTAS.forEach(enc => {
      if (enc.statusMedicao !== 'LIBERADO_PARA_PAGAMENTO') {
        enc.statusMedicao = 'LIBERADO_PARA_PAGAMENTO';
        enc.aprovadoPor = 'Rodrigo Gonçalves (Diretoria / Laux One)';
        enc.aprovadoEm = agora;
        liberadas++;
      }
    });

    EVENTOS_SINCRONIZACAO_INTERNA.unshift({
      id: 'EVT-' + Math.floor(1000 + Math.random() * 9000),
      topico: 'MEDICOES_LIBERADAS_LOTE',
      origem: 'COMPLIANCE_TRABALHISTA_SST',
      destino: 'FINANCEIRO_ERP_SICREDI',
      entidade: `${liberadas} Medições Contratuais`,
      detalhe: `Liberação financeira autorizada em ${agora}.`,
      status: 'PROCESSADO_SUCESSO',
      latenciaMs: 5,
      timestamp: agora
    });

    res.status(200).json({ sucesso: true, mensagem: `${liberadas} medições liberadas com sucesso para processamento financeiro.`, liberadas, encargos: ENCARGOS_TRABALHISTAS });
  });

  // Cadastrar novo trabalhador terceiro
  app.post('/api/terceiros/trabalhadores/novo', (req, res) => {
    const { nome, cpf, fornecedorNome, fornecedorId, funcao, asoValidade, nrs, zonasAutorizadas, fotoUrl } = req.body;
    if (!nome || !cpf) {
      return res.status(400).json({ sucesso: false, mensagem: 'Nome e CPF são obrigatórios.' });
    }

    const novo = {
      id: 'terc-' + Math.floor(100 + Math.random() * 900),
      nome,
      cpf,
      fornecedorId: fornecedorId || 'forn-01',
      fornecedorNome: fornecedorNome || 'Prestador Terceiro Homologado',
      matriculaPrestador: 'TERC-2027-' + Math.floor(1000 + Math.random() * 9000),
      funcao: funcao || 'Montador Técnico',
      fotoUrl: fotoUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
      statusAcesso: 'ATIVO',
      antiPassback: 'FORA',
      localizacaoRecinto: 'Fora do Parque',
      ultimoAcesso: null,
      documentosSST: {
        asoValidade: asoValidade || '31/12/2027',
        asoStatus: 'CONFORME',
        treinamentosNR: nrs && nrs.length ? nrs : ['NR-06 (EPI)']
      },
      zonasAutorizadas: zonasAutorizadas && zonasAutorizadas.length ? zonasAutorizadas : ['ZONA_GERAL', 'ZONA_VIP'],
      credencial: {
        qrcodeHash: 'LX-TRB-' + Math.floor(100000 + Math.random() * 900000),
        codigoBarras: '789' + Math.floor(100000000 + Math.random() * 900000000),
        corTarja: '#10B981',
        tipoCracha: 'A6_CORDAO'
      }
    };

    TRABALHADORES_TERCEIROS.unshift(novo);

    EVENTOS_SINCRONIZACAO_INTERNA.unshift({
      id: 'EVT-' + Math.floor(1000 + Math.random() * 9000),
      topico: 'TERCEIRO_CADASTRADO',
      origem: 'GESTAO_TERCEIROS',
      destino: 'PORTARIAS_BIOMETRICAS_E_CATRACAS',
      entidade: `${novo.nome} (${novo.fornecedorNome})`,
      detalhe: `Credencial ${novo.credencial.qrcodeHash} sincronizada com sucesso.`,
      status: 'PROCESSADO_SUCESSO',
      latenciaMs: 8,
      timestamp: new Date().toLocaleString('pt-BR')
    });

    res.status(201).json({ sucesso: true, mensagem: `Trabalhador ${novo.nome} cadastrado com sucesso! Credencial emitida.`, trabalhador: novo });
  });

  // Cadastrar nova empresa fornecedora / contratada
  app.post('/api/terceiros/fornecedores/novo', (req, res) => {
    const { razaoSocial, nomeFantasia, cnpj, contratoNumero, gestorContrato, seguroApolice, valorContrato } = req.body;
    if (!razaoSocial || !cnpj) {
      return res.status(400).json({ sucesso: false, mensagem: 'Razão Social e CNPJ são obrigatórios.' });
    }

    const novo = {
      id: 'forn-' + Math.floor(100 + Math.random() * 900),
      razaoSocial,
      nomeFantasia: nomeFantasia || razaoSocial,
      cnpj,
      contratoNumero: contratoNumero || 'CTR-2027/' + Math.floor(100 + Math.random() * 900) + '-LX',
      vigenciaContrato: '15/12/2026 a 30/03/2027',
      gestorContrato: gestorContrato || 'Rodrigo Gonçalves (Laux One)',
      statusHomologacao: 'HOMOLOGADO',
      scoreConformidade: 100,
      cnds: {
        receitaFederal: { status: 'ATIVA', validade: '15/06/2027' },
        trabalhistaCNDT: { status: 'ATIVA', validade: '10/05/2027' },
        fgtsCRF: { status: 'ATIVA', validade: '20/04/2027' }
      },
      seguroResponsabilidadeCivil: {
        apolice: seguroApolice || 'AP-RC-2027-99120',
        seguradora: 'Porto Seguro Cia de Seguros',
        valorCobertura: 'R$ 1.500.000,00',
        validade: '31/03/2027'
      },
      colaboradoresAlocados: 0,
      colaboradoresNoRecinto: 0
    };

    FORNECEDORES_CONTRATADAS.unshift(novo);
    res.status(201).json({ sucesso: true, mensagem: `Fornecedor ${novo.nomeFantasia} cadastrado e homologado com sucesso!`, fornecedor: novo });
  });
}

module.exports = { registrarRotasTerceiros };
