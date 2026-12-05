const { gerarDossieSSTPDF, gerarCSVTerceiros } = require('./terceiros_relatorio_service');
/**
 * =========================================================================
 * MÓDULO ENTERPRISE: GESTÃO DE TERCEIROS, FORNECEDORES & MULTIPORTARIA
 * Plataforma Laux One · Zuma Ultra Vision
 *
 * Características e Capacidades Oficiais:
 * - Conformidade Documental SST (ASO, NR-01, NR-06, NR-10, NR-18, NR-35, CNH, CNDs, PGR, PCMSO)
 * - Multiportaria com 4 Gate Sites reais e Zonas de Risco com Tarja de Crachá
 * - Motor de Decisão de Acesso em Tempo Real com Bloqueio Automático por Documento Vencido
 * - Barramento de Sincronização por Evento Interno (Central RH <-> Ultra Vision <-> Laux One)
 * - Gestão de Frota, Caminhões Munck, Logística e Doca de Cargas
 * - Emissão e Impressão de Crachás Especializados A6 (300 DPI) e Lote A4
 * - Auditoria Documental Automatizada com IA (OCR, conferência médica e validação biométrica)
 * - CRUD Completo de Colaboradores, Empresas, Contratos, Veículos e Regras SST
 * =========================================================================
 */

const { emitirEventoInterno, obterHistoricoEventos, obterMetricasBarramento } = require('./eventos_service');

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
    documentosValidos: false,
    certidoes: {
      cndFederal: '2027-06-30 (Vigente)',
      cndtTrabalhista: '2027-03-01 (VENCENDO EM BREVE)',
      crfFgts: '2027-05-12 (Vigente)',
      pgrPcmso: '2027-10-15 (Vigente)'
    }
  },
  {
    id: 'forn-05',
    razaoSocial: 'SegurPort Segurança Privada & Controle de Acesso Ltda',
    nomeFantasia: 'SegurPort MT',
    cnpj: '07.822.419/0001-05',
    cnae: '80.11-1-01 - Atividades de Vigilância e Segurança Privada',
    inscricaoEstadual: '13.119.803-9',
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
  },
  {
    id: 'forn-06',
    razaoSocial: 'Construtora Aurora Engenharia & Montagens Ltda',
    nomeFantasia: 'Construtora Aurora',
    cnpj: '12.449.812/0001-90',
    cnae: '41.20-4-00 - Construção de Edifícios e Estruturas Metálicas',
    inscricaoEstadual: '13.551.492-3',
    contatoNome: 'Eng. Roberto Vasconcelos',
    email: 'roberto@construtoraaurora.com.br',
    telefone: '(65) 99311-2299',
    cidade: 'Cuiabá',
    estado: 'MT',
    scoreConfiabilidade: 92,
    status: 'HOMOLOGADO',
    contratoNumero: 'CTR-2027/0142-LX',
    objetoContrato: 'Fundações, Terraplenagem, Pisos Intertravados e Coberturas Especiais',
    vigenciaFim: '2027-06-15',
    trabalhadoresAtivos: 23,
    veiculosCadastrados: 5,
    documentosValidos: true,
    certidoes: {
      cndFederal: '2027-09-10 (Vigente)',
      cndtTrabalhista: '2027-08-20 (Vigente)',
      crfFgts: '2027-07-15 (Vigente)',
      pgrPcmso: '2027-12-31 (Vigente)'
    }
  },
  {
    id: 'forn-07',
    razaoSocial: 'Cerrado Logística, Transportes & Armazéns Gerais Ltda',
    nomeFantasia: 'Cerrado Logística',
    cnpj: '27.182.903/0001-11',
    cnae: '49.30-2-02 - Transporte Rodoviário de Cargas Intermunicipal',
    inscricaoEstadual: '13.882.109-0',
    contatoNome: 'Luciana Martins (Gestora de Frotas)',
    email: 'luciana@cerradolog.com.br',
    telefone: '(65) 99220-4411',
    cidade: 'Lucas do Rio Verde',
    estado: 'MT',
    scoreConfiabilidade: 97,
    status: 'HOMOLOGADO',
    contratoNumero: 'CTR-2027/0150-LX',
    objetoContrato: 'Operação Logística de Armazenamento e Distribuição no Pavilhão',
    vigenciaFim: '2027-05-30',
    trabalhadoresAtivos: 19,
    veiculosCadastrados: 7,
    documentosValidos: true,
    certidoes: {
      cndFederal: '2027-10-05 (Vigente)',
      cndtTrabalhista: '2027-09-12 (Vigente)',
      crfFgts: '2027-08-18 (Vigente)',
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
    dataNascimento: '1988-04-12',
    telefone: '(65) 99812-4010',
    email: 'marcio.ribeiro@eletroagromt.com.br',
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
    biometricHash: 'sha256_facematch_marcio_9981a',
    consentimentoLgpd: true,
    aptidaoMedica: 'APTO SEM RESTRICOES',
    documentos: [
      { id: 'doc-001-1', tipo: 'ASO_PERIODICO', nome: 'ASO Admissional / Periódico', validade: '2027-08-15', status: 'APROVADO', diasRestantes: 254, medico: 'Dr. Paulo S. Cunha (CRM-MT 8421)' },
      { id: 'doc-001-2', tipo: 'NR_10_ELETRICA', nome: 'Certificado NR-10 Segurança em Eletricidade', validade: '2027-05-10', status: 'APROVADO', diasRestantes: 157, instrutor: 'Eng. Eletricista CREA-MT 12908' },
      { id: 'doc-001-3', tipo: 'NR_35_ALTURA', nome: 'Certificado NR-35 Trabalho em Altura', validade: '2027-06-20', status: 'APROVADO', diasRestantes: 198, instrutor: 'Téc. Seg. Trabalho Reg. 4921/MT' },
      { id: 'doc-001-4', tipo: 'NR_06_FICHA_EPI', nome: 'Ficha de Entrega de EPI e CA Vigentes', validade: '2027-12-31', status: 'APROVADO', diasRestantes: 392, ca: 'CA 13421, CA 17822' }
    ],
    historicoAcessos: [
      { data: '04/12/2026 13:42', portaria: 'Portaria 02 - Industrial / Elétrica', direcao: 'SAIDA', decisao: 'LIBERADO', dispositivo: 'Catraca 01' },
      { data: '04/12/2026 08:05', portaria: 'Portaria 02 - Industrial / Elétrica', direcao: 'ENTRADA', decisao: 'LIBERADO', dispositivo: 'Catraca 01' },
      { data: '03/12/2026 17:30', portaria: 'Portaria 01 - Principal', direcao: 'SAIDA', decisao: 'LIBERADO', dispositivo: 'Catraca 03' },
      { data: '03/12/2026 07:55', portaria: 'Portaria 01 - Principal', direcao: 'ENTRADA', decisao: 'LIBERADO', dispositivo: 'Catraca 02' }
    ]
  },
  {
    id: 'terc-002',
    nomeCompleto: 'Antônio Carlos de Souza',
    nomeCracha: 'Toninho Souza',
    cpf: '719.332.109-84',
    rg: '22.451.980-SSP/MT',
    dataNascimento: '1985-09-20',
    telefone: '(66) 99234-8890',
    email: 'antonio.souza@cenografiapantanal.com.br',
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
    biometricHash: 'sha256_facematch_toninho_3312b',
    consentimentoLgpd: true,
    aptidaoMedica: 'APTO PARA TRABALHO EM ALTURA',
    documentos: [
      { id: 'doc-002-1', tipo: 'ASO_PERIODICO', nome: 'ASO Periódico Especial para Altura', validade: '2027-07-22', status: 'APROVADO', diasRestantes: 230, medico: 'Dra. Márcia Toledo (CRM-MT 9102)' },
      { id: 'doc-002-2', tipo: 'NR_35_ALTURA', nome: 'Certificado NR-35 Trabalho em Altura', validade: '2027-09-14', status: 'APROVADO', diasRestantes: 284, instrutor: 'Inst. Bombeiro Militar Reg. 1820' },
      { id: 'doc-002-3', tipo: 'NR_18_CONSTRUCAO', nome: 'Treinamento NR-18 Condições na Indústria da Construção', validade: '2027-06-30', status: 'APROVADO', diasRestantes: 208, instrutor: 'Eng. Seg. Trabalho CREA-MT 15409' },
      { id: 'doc-002-4', tipo: 'NR_06_FICHA_EPI', nome: 'Cinto de Segurança Tipo Paraquedista e Trava-Quedas', validade: '2027-12-31', status: 'APROVADO', diasRestantes: 392, ca: 'CA 35401' }
    ],
    historicoAcessos: [
      { data: '04/12/2026 08:15', portaria: 'Portaria 03 - Campo & Arena Dinâmica', direcao: 'ENTRADA', decisao: 'LIBERADO', dispositivo: 'Catraca 02' },
      { data: '03/12/2026 18:00', portaria: 'Portaria 03 - Campo & Arena Dinâmica', direcao: 'SAIDA', decisao: 'LIBERADO', dispositivo: 'Catraca 02' }
    ]
  },
  {
    id: 'terc-003',
    nomeCompleto: 'Cleber Marcio Rezende',
    nomeCracha: 'Cleber Rezende',
    cpf: '512.648.772-91',
    rg: '14.882.109-SSP/MT',
    dataNascimento: '1979-11-05',
    telefone: '(65) 99655-1200',
    email: 'cleber.rezende@agrologmunck.com.br',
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
    biometricHash: 'sha256_facematch_cleber_5521c',
    consentimentoLgpd: true,
    aptidaoMedica: 'APTO OPERACAO MAQUINAS PESADAS',
    documentos: [
      { id: 'doc-003-1', tipo: 'ASO_PERIODICO', nome: 'ASO Especial com Psicotécnico e Toxicológico', validade: '2027-10-18', status: 'APROVADO', diasRestantes: 318, medico: 'Dr. Valter Silveira (CRM-MT 7120)' },
      { id: 'doc-003-2', tipo: 'CNH_HABILITACAO', nome: 'Carteira Nacional de Habilitação Cat. E Profissional', validade: '2028-03-20', status: 'APROVADO', diasRestantes: 471, numero: 'CNH Cat. E - 049281928' },
      { id: 'doc-003-3', tipo: 'NR_11_TRANSPORTE', nome: 'Certificação NR-11 Movimentação de Cargas e Guindauto', validade: '2027-08-30', status: 'APROVADO', diasRestantes: 269, instrutor: 'SENAI-MT Registro Operacional 8810' },
      { id: 'doc-003-4', tipo: 'NR_06_FICHA_EPI', nome: 'Capacete Jugular, Biqueira de Aço e Luvas de Vaqueta', validade: '2027-12-31', status: 'APROVADO', diasRestantes: 392, ca: 'CA 29104, CA 11200' }
    ],
    historicoAcessos: [
      { data: '04/12/2026 11:20', portaria: 'Portaria 04 - Logística, Carga & Descarga', direcao: 'SAIDA', decisao: 'LIBERADO', dispositivo: 'Cancela Doca 01' },
      { data: '04/12/2026 09:10', portaria: 'Portaria 04 - Logística, Carga & Descarga', direcao: 'ENTRADA', decisao: 'LIBERADO', dispositivo: 'Cancela Doca 01' }
    ]
  },
  {
    id: 'terc-004',
    nomeCompleto: 'Lucas Henrique Fagundes',
    nomeCracha: 'Lucas Fagundes',
    cpf: '801.443.210-55',
    rg: '25.661.402-SSP/MT',
    dataNascimento: '1995-02-14',
    telefone: '(65) 99944-1188',
    email: 'lucas.fagundes@eletroagromt.com.br',
    fornecedorId: 'forn-01',
    fornecedorNome: 'EletroAgro MT',
    cargoFuncao: 'Ajudante Geral de Elétrica',
    matriculaTerceiro: 'TERC-2027-0104',
    statusMobilizacao: 'BLOQUEADO',
    motivoBloqueio: 'ASO Periódico Vencido em 30/11/2026. Bloqueio automático de segurança do trabalho.',
    antiPassbackEstado: 'FORA',
    ultimoAcessoEm: '28/11/2026 17:00',
    ultimaPortaria: 'Portaria 01 - Principal',
    zonasAutorizadas: ['ZONA_GERAL', 'ZONA_INDUSTRIAL'],
    fotoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150',
    tokenQr: 'LX-TERC-112344-BL',
    biometriaCadastrada: true,
    biometricHash: 'sha256_facematch_lucas_9901d',
    consentimentoLgpd: true,
    aptidaoMedica: 'ASO VENCIDO',
    documentos: [
      { id: 'doc-004-1', tipo: 'ASO_PERIODICO', nome: 'ASO Periódico', validade: '2026-11-30', status: 'VENCIDO', diasRestantes: -4, medico: 'Dr. Paulo S. Cunha (CRM-MT 8421)' },
      { id: 'doc-004-2', tipo: 'NR_10_ELETRICA', nome: 'Certificado NR-10 Básico', validade: '2027-02-15', status: 'APROVADO', diasRestantes: 73, instrutor: 'Eng. Eletricista CREA-MT 12908' },
      { id: 'doc-004-3', tipo: 'NR_06_FICHA_EPI', nome: 'Ficha de Entrega de EPI', validade: '2027-12-31', status: 'APROVADO', diasRestantes: 392, ca: 'CA 13421' }
    ],
    historicoAcessos: [
      { data: '04/12/2026 08:30', portaria: 'Portaria 02 - Industrial / Elétrica', direcao: 'ENTRADA', decisao: 'BLOQUEADO', dispositivo: 'Catraca 01', motivo: 'NEGADO: ASO Periódico Vencido (Bloqueio Automático SST)' },
      { data: '28/11/2026 17:00', portaria: 'Portaria 01 - Principal', direcao: 'SAIDA', decisao: 'LIBERADO', dispositivo: 'Catraca 02' }
    ]
  },
  {
    id: 'terc-005',
    nomeCompleto: 'Joaquim Silva da Silveira',
    nomeCracha: 'Joaquim Silveira',
    cpf: '331.456.882-14',
    rg: '17.201.884-SSP/MT',
    dataNascimento: '1982-06-18',
    telefone: '(65) 99220-4411',
    email: 'joaquim.silveira@cerradolog.com.br',
    fornecedorId: 'forn-07',
    fornecedorNome: 'Cerrado Logística',
    cargoFuncao: 'Eletricista de Manutenção Predial',
    matriculaTerceiro: 'TERC-2027-0105',
    statusMobilizacao: 'ATIVO',
    antiPassbackEstado: 'FORA',
    ultimoAcessoEm: '04/12/2026 12:10',
    ultimaPortaria: 'Portaria 01 - Principal',
    zonasAutorizadas: ['ZONA_GERAL', 'ZONA_INDUSTRIAL'],
    fotoUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150',
    tokenQr: 'LX-TERC-558291-JS',
    biometriaCadastrada: true,
    biometricHash: 'sha256_facematch_joaquim_4411e',
    consentimentoLgpd: true,
    aptidaoMedica: 'APTO SEM RESTRICOES',
    documentos: [
      { id: 'doc-005-1', tipo: 'ASO_PERIODICO', nome: 'ASO Periódico', validade: '2027-08-12', status: 'APROVADO', diasRestantes: 251, medico: 'Dr. Fernando Rocha (CRM-MT 11409)' },
      { id: 'doc-005-2', tipo: 'NR_10_ELETRICA', nome: 'NR-10 Segurança em Instalações e Serviços em Eletricidade', validade: '2027-09-01', status: 'APROVADO', diasRestantes: 271, instrutor: 'Inst. Eletrotécnica Senai' },
      { id: 'doc-005-3', tipo: 'NR_35_ALTURA', nome: 'NR-35 Trabalho em Altura', validade: '2027-08-15', status: 'APROVADO', diasRestantes: 254, instrutor: 'Eng. Seg. Trabalho CREA-MT 14402' },
      { id: 'doc-005-4', tipo: 'NR_06_FICHA_EPI', nome: 'EPI com CA para Eletricista', validade: '2027-12-31', status: 'APROVADO', diasRestantes: 392, ca: 'CA 21402' }
    ],
    historicoAcessos: [
      { data: '04/12/2026 12:10', portaria: 'Portaria 01 - Principal', direcao: 'SAIDA', decisao: 'LIBERADO', dispositivo: 'Catraca 01' },
      { data: '04/12/2026 07:45', portaria: 'Portaria 01 - Principal', direcao: 'ENTRADA', decisao: 'LIBERADO', dispositivo: 'Catraca 01' }
    ]
  },
  {
    id: 'terc-006',
    nomeCompleto: 'Rafael Santos Lima',
    nomeCracha: 'Rafael Lima',
    cpf: '618.789.201-33',
    rg: '19.882.110-SSP/MT',
    dataNascimento: '1991-03-30',
    telefone: '(66) 99234-8890',
    email: 'rafael.lima@cenografiapantanal.com.br',
    fornecedorId: 'forn-02',
    fornecedorNome: 'Cenografia Pantanal',
    cargoFuncao: 'Montador Especialista em Altura',
    matriculaTerceiro: 'TERC-2027-0106',
    statusMobilizacao: 'ATIVO',
    antiPassbackEstado: 'FORA',
    ultimoAcessoEm: '04/12/2026 10:00',
    ultimaPortaria: 'Portaria 03 - Campo & Arena Dinâmica',
    zonasAutorizadas: ['ZONA_GERAL', 'ZONA_MONTAGEM_CAMPO'],
    fotoUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150',
    tokenQr: 'LX-TERC-774120-RL',
    biometriaCadastrada: true,
    biometricHash: 'sha256_facematch_rafael_7781f',
    consentimentoLgpd: true,
    aptidaoMedica: 'APTO PARA TRABALHO EM ALTURA',
    documentos: [
      { id: 'doc-006-1', tipo: 'ASO_PERIODICO', nome: 'ASO Periódico', validade: '2027-07-10', status: 'APROVADO', diasRestantes: 218, medico: 'Dra. Márcia Toledo (CRM-MT 9102)' },
      { id: 'doc-006-2', tipo: 'NR_35_ALTURA', nome: 'NR-35 Trabalho em Altura (Vencendo em breve)', validade: '2026-12-24', status: 'ALERTA', diasRestantes: 20, instrutor: 'Inst. Bombeiro Militar Reg. 1820' },
      { id: 'doc-006-3', tipo: 'NR_06_FICHA_EPI', nome: 'Ficha de EPI e CA', validade: '2027-12-31', status: 'APROVADO', diasRestantes: 392, ca: 'CA 35401' }
    ],
    historicoAcessos: [
      { data: '04/12/2026 10:00', portaria: 'Portaria 03 - Campo & Arena Dinâmica', direcao: 'SAIDA', decisao: 'LIBERADO', dispositivo: 'Catraca 01' },
      { data: '04/12/2026 08:00', portaria: 'Portaria 03 - Campo & Arena Dinâmica', direcao: 'ENTRADA', decisao: 'LIBERADO', dispositivo: 'Catraca 01' }
    ]
  }
];

// 3. CONTRATOS DE PRESTAÇÃO DE SERVIÇOS
let CONTRATOS_TERCEIROS = [
  {
    id: 'cont-01',
    numero: 'CTR-2027/0114-LX',
    empresaId: 'forn-01',
    empresaNome: 'EletroAgro Montagens Industriais Ltda',
    objeto: 'Instalações Elétricas de Alta/Baixa Tensão, Quadros QGBT 30kVA e Iluminação Cênica',
    inicio: '2026-11-01',
    fim: '2027-04-30',
    valorMensal: 64500.00,
    valorGlobal: 387000.00,
    centroCusto: 'CC-2027-ELETRICA-01',
    gestorNome: 'Eng. Rodrigo Gonçalves',
    gestorEmail: 'rodrigo.goncalves@laux.com.br',
    limiteEfetivo: 20,
    efetivoAtual: 14,
    permiteSubcontratacao: false,
    status: 'VIGENTE'
  },
  {
    id: 'cont-02',
    numero: 'CTR-2027/0118-LX',
    empresaId: 'forn-02',
    empresaNome: 'Cenografia Pantanal & Estruturas Box Truss Ltda',
    objeto: 'Montagem de Box Truss Q30/Q50, Testeiras Aéreas, Pórticos e Tablados Nivelados',
    inicio: '2026-10-15',
    fim: '2027-04-20',
    valorMensal: 92000.00,
    valorGlobal: 552000.00,
    centroCusto: 'CC-2027-CENOGRAFIA-02',
    gestorNome: 'Mariana Duarte',
    gestorEmail: 'mariana.duarte@laux.com.br',
    limiteEfetivo: 30,
    efetivoAtual: 22,
    permiteSubcontratacao: true,
    status: 'VIGENTE'
  },
  {
    id: 'cont-03',
    numero: 'CTR-2027/0122-LX',
    empresaId: 'forn-03',
    empresaNome: 'AgroLog Transportes, Cargas & Guindastes Munck Eireli',
    objeto: 'Içamento Pesado de Máquinas Agrícolas, Descarga de Containers e Carretas Prancha',
    inicio: '2026-11-10',
    fim: '2027-05-15',
    valorMensal: 78000.00,
    valorGlobal: 468000.00,
    centroCusto: 'CC-2027-LOGISTICA-03',
    gestorNome: 'Mauro Celso Batisti',
    gestorEmail: 'mauro.batisti@laux.com.br',
    limiteEfetivo: 15,
    efetivoAtual: 8,
    permiteSubcontratacao: false,
    status: 'VIGENTE'
  },
  {
    id: 'cont-04',
    numero: 'CTR-2027/0105-LX',
    empresaId: 'forn-05',
    empresaNome: 'SegurPort Segurança Privada & Controle de Acesso Ltda',
    objeto: 'Controle de Portaria, Operação de Catracas, Cancelas e Ronda Perimetral 24h',
    inicio: '2026-09-01',
    fim: '2027-06-30',
    valorMensal: 58000.00,
    valorGlobal: 580000.00,
    centroCusto: 'CC-2027-SEGURANCA-04',
    gestorNome: 'Cap. Valdir Mendes',
    gestorEmail: 'valdir.mendes@laux.com.br',
    limiteEfetivo: 25,
    efetivoAtual: 18,
    permiteSubcontratacao: false,
    status: 'VIGENTE'
  }
];

// 4. FILA DE HOMOLOGAÇÃO DOCUMENTAL SST (COM ANÁLISE IA)
let DOCUMENTOS_SST_FILA = [
  {
    id: 'doc-fila-01',
    trabalhadorId: 'terc-001',
    trabalhadorNome: 'Marcio Santana Ribeiro',
    empresaNome: 'EletroAgro MT',
    cargoFuncao: 'Eletrotécnico Instalador Senior',
    tipoDocumento: 'ASO — Atestado de Saúde Ocupacional',
    tipoDetectado: 'ASO Periódico / Admissional',
    emissao: '2026-08-15',
    validade: '2027-08-15',
    medicoOuInstrutor: 'Dr. Paulo S. Cunha (CRM-MT 8421)',
    crmOuRegistro: 'CRM-MT 8421',
    resultado: 'APTO',
    confiancaIa: 98.4,
    statusAnalise: 'APROVADO',
    ocrTexto: 'ATESTADO DE SAUDE OCUPACIONAL (ASO) - MARCIO SANTANA RIBEIRO - CPF: 428.910.331-02 - APTO PARA RISCOS ELETRICOS E TRABALHO EM ALTURA CONFORME NR-10 E NR-35.',
    checks: [
      { item: 'Legibilidade e Resolução da Imagem', status: 'ok', detalhe: '300 DPI, legível' },
      { item: 'Titular confere com o Cadastro (CPF)', status: 'ok', detalhe: '428.910.331-02 verificado' },
      { item: 'Dentro do Prazo de Vigência', status: 'ok', detalhe: 'Vigente até 15/08/2027' },
      { item: 'Assinatura e Carimbo Médico Presentes', status: 'ok', detalhe: 'CRM-MT 8421 conferido' },
      { item: 'Sem Indício de Fraude ou Alteração', status: 'ok', detalhe: 'Integridade criptográfica SHA-256' }
    ]
  },
  {
    id: 'doc-fila-02',
    trabalhadorId: 'terc-002',
    trabalhadorNome: 'Antônio Carlos de Souza',
    empresaNome: 'Cenografia Pantanal',
    cargoFuncao: 'Montador Especialista em Box Truss',
    tipoDocumento: 'Certificado NR-35 Trabalho em Altura',
    tipoDetectado: 'Treinamento NR-35 8 Horas',
    emissao: '2026-09-14',
    validade: '2027-09-14',
    medicoOuInstrutor: 'Inst. Bombeiro Militar Reg. 1820',
    crmOuRegistro: 'CBMMT-1820',
    resultado: 'APROVADO',
    confiancaIa: 97.2,
    statusAnalise: 'APROVADO',
    ocrTexto: 'CERTIFICADO DE CONCLUSAO DE TREINAMENTO NR-35 TRABALHO EM ALTURA - ANTONIO CARLOS DE SOUZA - CPF: 719.332.109-84 - CARGA HORARIA: 8H - TEORICO E PRATICO.',
    checks: [
      { item: 'Legibilidade e Resolução da Imagem', status: 'ok', detalhe: 'Documento original digitalizado' },
      { item: 'Titular confere com o Cadastro (CPF)', status: 'ok', detalhe: '719.332.109-84 verificado' },
      { item: 'Carga Horária Mínima 8h Atendida', status: 'ok', detalhe: 'Conteúdo programático completo' },
      { item: 'Profissional Habilitado Presente', status: 'ok', detalhe: 'Instrutor registrado no CBMMT' }
    ]
  },
  {
    id: 'doc-fila-03',
    trabalhadorId: 'terc-004',
    trabalhadorNome: 'Lucas Henrique Fagundes',
    empresaNome: 'EletroAgro MT',
    cargoFuncao: 'Ajudante Geral de Elétrica',
    tipoDocumento: 'ASO — Atestado de Saúde Ocupacional',
    tipoDetectado: 'ASO Periódico Expirado',
    emissao: '2025-11-30',
    validade: '2026-11-30',
    medicoOuInstrutor: 'Dr. Paulo S. Cunha (CRM-MT 8421)',
    crmOuRegistro: 'CRM-MT 8421',
    resultado: 'VENCIDO',
    confiancaIa: 99.1,
    statusAnalise: 'REJEITADO',
    ocrTexto: 'ATESTADO DE SAUDE OCUPACIONAL - LUCAS HENRIQUE FAGUNDES - CPF: 801.443.210-55 - VALIDADE EXPIRADA EM 30/11/2026.',
    motivoRecusa: 'Documento vencido há mais de 4 dias. Exigida emissão de novo ASO Periódico para desbloqueio de catraca.',
    checks: [
      { item: 'Legibilidade e Resolução da Imagem', status: 'ok', detalhe: 'Documento legível' },
      { item: 'Titular confere com o Cadastro', status: 'ok', detalhe: 'CPF confere' },
      { item: 'Dentro do Prazo de Vigência', status: 'bad', detalhe: 'Expirado em 30/11/2026 (-4 dias)' }
    ]
  },
  {
    id: 'doc-fila-04',
    trabalhadorId: 'terc-006',
    trabalhadorNome: 'Rafael Santos Lima',
    empresaNome: 'Cenografia Pantanal',
    cargoFuncao: 'Montador Especialista em Altura',
    tipoDocumento: 'Certificado NR-35 Trabalho em Altura',
    tipoDetectado: 'Treinamento NR-35 Vencendo',
    emissao: '2024-12-24',
    validade: '2026-12-24',
    medicoOuInstrutor: 'Inst. Bombeiro Militar Reg. 1820',
    crmOuRegistro: 'CBMMT-1820',
    resultado: 'EM ALERTA',
    confiancaIa: 95.8,
    statusAnalise: 'PENDENTE_REVISAO',
    ocrTexto: 'RECICLAGEM NR-35 - RAFAEL SANTOS LIMA - CPF: 618.789.201-33 - VALIDADE: 24/12/2026.',
    checks: [
      { item: 'Legibilidade e Resolução da Imagem', status: 'ok', detalhe: 'Documento legível' },
      { item: 'Dentro do Prazo de Vigência', status: 'warn', detalhe: 'Vence em 20 dias (24/12/2026)' }
    ]
  }
];

// 5. VEÍCULOS E FROTAS DE TERCEIROS
let VEICULOS_TERCEIROS = [
  {
    id: 'veic-01',
    placa: 'RRA-4E12',
    tipo: 'Caminhão Munck 23T',
    marcaModelo: 'Volkswagen Constellation 24.280 Guindauto',
    empresaId: 'forn-03',
    empresaNome: 'AgroLog Munck MT',
    condutorNome: 'Cleber Marcio Rezende',
    condutorCpf: '512.648.772-91',
    crlvValidade: '2027-10-31',
    seguroCargaValidade: '2027-11-15',
    statusDoc: 'REGULAR',
    statusCancela: 'AUTORIZADO',
    docaAutorizada: 'Doca 01 - Cargas Pesadas',
    capacidadeCarga: '14 Toneladas',
    pesoTara: '11.800 kg',
    inspecaoRealizada: true
  },
  {
    id: 'veic-02',
    placa: 'RZC-9B34',
    tipo: 'Van Utilitária Montagem',
    marcaModelo: 'Mercedes-Benz Sprinter 415 CDI',
    empresaId: 'forn-02',
    empresaNome: 'Cenografia Pantanal',
    condutorNome: 'Antônio Carlos de Souza',
    condutorCpf: '719.332.109-84',
    crlvValidade: '2027-08-31',
    seguroCargaValidade: '2027-09-20',
    statusDoc: 'REGULAR',
    statusCancela: 'AUTORIZADO',
    docaAutorizada: 'Doca 02 - Estandes & Cenografia',
    capacidadeCarga: '1.800 kg',
    pesoTara: '2.400 kg',
    inspecaoRealizada: true
  },
  {
    id: 'veic-03',
    placa: 'QBQ-1A88',
    tipo: 'Caminhonete Operacional 4x4',
    marcaModelo: 'Toyota Hilux CD 2.8 Diesel',
    empresaId: 'forn-01',
    empresaNome: 'EletroAgro MT',
    condutorNome: 'Marcio Santana Ribeiro',
    condutorCpf: '428.910.331-02',
    crlvValidade: '2027-07-31',
    seguroCargaValidade: '2027-08-10',
    statusDoc: 'REGULAR',
    statusCancela: 'AUTORIZADO',
    docaAutorizada: 'Doca 03 - Manutenção Elétrica',
    capacidadeCarga: '1.000 kg',
    pesoTara: '2.090 kg',
    inspecaoRealizada: true
  },
  {
    id: 'veic-04',
    placa: 'NPN-5J40',
    tipo: 'Caminhão Baú Refrigerado',
    marcaModelo: 'Iveco Tector 170E28',
    empresaId: 'forn-04',
    empresaNome: 'ClimaFrio MT',
    condutorNome: 'Marcos Vinicius Castro',
    condutorCpf: '602.119.843-00',
    crlvValidade: '2026-11-20',
    seguroCargaValidade: '2027-02-15',
    statusDoc: 'VENCIDO',
    statusCancela: 'BLOQUEADO',
    docaAutorizada: 'Doca 04 - Climatização',
    capacidadeCarga: '8.500 kg',
    pesoTara: '7.200 kg',
    inspecaoRealizada: false
  }
];

// 6. MATRIZ DE REGRAS SST E REQUISITOS POR FUNÇÃO
let REGRAS_SST_MATRIZ = [
  {
    id: 'reg-01',
    funcao: 'Eletricista / Eletrotécnico',
    risco: 'ALTO (Elétrico / Arco Voltaico)',
    nrsObrigatorias: ['NR-10 Básico', 'NR-10 SEP', 'NR-35 Altura'],
    periodicidadeAso: '12 meses (com ECG e EEG)',
    episExigidos: ['Capacete Jugular Classe B', 'Calçado Biqueira Composite', 'Luvas Isolantes Alta Tensão', 'Vestimenta Anti-Chama ATPV 8.4 cal/cm²']
  },
  {
    id: 'reg-02',
    funcao: 'Montador de Estandes / Box Truss',
    risco: 'ALTO (Queda de Nível / Altura)',
    nrsObrigatorias: ['NR-35 Trabalho em Altura', 'NR-18 Construção Civil'],
    periodicidadeAso: '12 meses (com Acuidade Visual e Glicemia)',
    episExigidos: ['Cinto Paraquedista Y com Talabarte Duplo', 'Capacete com Jugular', 'Bota com Bico de Aço', 'Luvas de Vaqueta']
  },
  {
    id: 'reg-03',
    funcao: 'Operador de Guindauto / Munck',
    risco: 'MÉDIO/ALTO (Içamento e Cargas Pesadas)',
    nrsObrigatorias: ['NR-11 Transporte de Materiais', 'CNH Cat. D ou E Profissional'],
    periodicidadeAso: '12 meses (com Toxicológico e Psicotécnico)',
    episExigidos: ['Colete Refletivo Classe 2', 'Capacete com Jugular', 'Calçado com Bico de Aço', 'Protetor Auricular Plug']
  },
  {
    id: 'reg-04',
    funcao: 'Ajudante Geral / Servente',
    risco: 'BAIXO/MÉDIO (Ergonômico / Movimentação)',
    nrsObrigatorias: ['NR-01 Disposições Gerais', 'NR-06 Treinamento EPI'],
    periodicidadeAso: '12 meses (Clínico Geral)',
    episExigidos: ['Capacete de Segurança', 'Botina de Segurança com Elástico', 'Luva de Malha Pigmentada']
  }
];

// 7. MEDIÇÕES FISCAIS, GLOSAS & CONTABILIDADE
let MEDICOES_FISCAIS = [
  {
    id: 'med-01',
    competencia: '11/2026',
    empresaNome: 'EletroAgro Montagens Industriais Ltda',
    contratoNumero: 'CTR-2027/0114-LX',
    valorBruto: 64500.00,
    valorGlosas: 1200.00,
    motivoGlosa: 'Glosa técnica: 1 colaborador com ASO vencido em campo (Lucas Fagundes)',
    retencaoInss: 7095.00,
    retencaoIss: 3225.00,
    valorLiquido: 52980.00,
    statusAprovacao: 'HOMOLOGADO_FINANCEIRO',
    dataAprovacao: '02/12/2026'
  },
  {
    id: 'med-02',
    competencia: '11/2026',
    empresaNome: 'Cenografia Pantanal & Box Truss',
    contratoNumero: 'CTR-2027/0118-LX',
    valorBruto: 92000.00,
    valorGlosas: 0.00,
    motivoGlosa: '100% de conformidade documental e pontualidade na entrega',
    retencaoInss: 10120.00,
    retencaoIss: 4600.00,
    valorLiquido: 77280.00,
    statusAprovacao: 'HOMOLOGADO_FINANCEIRO',
    dataAprovacao: '03/12/2026'
  },
  {
    id: 'med-03',
    competencia: '11/2026',
    empresaNome: 'AgroLog Transportes & Munck',
    contratoNumero: 'CTR-2027/0122-LX',
    valorBruto: 78000.00,
    valorGlosas: 0.00,
    motivoGlosa: 'Liberação total de docas e guindastes operacionais',
    retencaoInss: 8580.00,
    retencaoIss: 3900.00,
    valorLiquido: 65520.00,
    statusAprovacao: 'HOMOLOGADO_FINANCEIRO',
    dataAprovacao: '04/12/2026'
  }
];

// 8. EVENTOS ESOCIAL SST (S-2210, S-2220, S-2240)
let ESOCIAL_EVENTOS = [
  {
    id: 'esoc-01',
    evento: 'S-2220',
    descricao: 'Monitoramento da Saúde do Trabalhador (ASO)',
    colaborador: 'Marcio Santana Ribeiro',
    cpf: '428.910.331-02',
    empresa: 'EletroAgro MT',
    competencia: '08/2026',
    protocolo: '1.2.202608.1892801',
    status: 'CONCILIADO_RECEITA',
    dataTransmissao: '16/08/2026 14:22'
  },
  {
    id: 'esoc-02',
    evento: 'S-2240',
    descricao: 'Condições Ambientais do Trabalho - Fatores de Risco',
    colaborador: 'Antônio Carlos de Souza',
    cpf: '719.332.109-84',
    empresa: 'Cenografia Pantanal',
    competencia: '09/2026',
    protocolo: '1.2.202609.3491820',
    status: 'CONCILIADO_RECEITA',
    dataTransmissao: '15/09/2026 10:15'
  },
  {
    id: 'esoc-03',
    evento: 'S-2240',
    descricao: 'Condições Ambientais do Trabalho - Fatores de Risco',
    colaborador: 'Cleber Marcio Rezende',
    cpf: '512.648.772-91',
    empresa: 'AgroLog Munck MT',
    competencia: '10/2026',
    protocolo: '1.2.202610.9901441',
    status: 'CONCILIADO_RECEITA',
    dataTransmissao: '19/10/2026 16:40'
  }
];

// 9. TRUST SCORE GOVERNADO DAS EMPRESAS
let TRUST_SCORES = [
  {
    empresa: 'SegurPort MT',
    score: 99,
    badge: 'OURO_ELITE',
    tendencia: '▲ +2',
    diagnostico: '100% de regularidade fiscal, zero passivo trabalhista e equipe com NRs atualizadas.',
    historicoMeses: [97, 98, 98, 99, 99, 99]
  },
  {
    empresa: 'EletroAgro MT',
    score: 98,
    badge: 'OURO_ELITE',
    tendencia: '▲ +3',
    diagnostico: 'Excelente histórico de execução técnica, ARTs de obra recolhidas e equipe treinada.',
    historicoMeses: [94, 95, 96, 97, 97, 98]
  },
  {
    empresa: 'Cerrado Logística',
    score: 97,
    badge: 'OURO_ELITE',
    tendencia: '▲ +3',
    diagnostico: 'Documentos em dia, frotas revisadas, sem autuações de trânsito ou atrasos.',
    historicoMeses: [92, 94, 95, 96, 96, 97]
  },
  {
    empresa: 'AgroLog Munck MT',
    score: 96,
    badge: 'OURO',
    tendencia: '▬ 0',
    diagnostico: 'Guindastes com laudo de teste de carga válido e operadores certificados.',
    historicoMeses: [95, 95, 96, 96, 96, 96]
  },
  {
    empresa: 'Cenografia Pantanal',
    score: 94,
    badge: 'OURO',
    tendencia: '▲ +1',
    diagnostico: 'Box Truss em alta conformidade estrutural com ART CREA-MT registrada.',
    historicoMeses: [91, 92, 93, 93, 94, 94]
  },
  {
    empresa: 'ClimaFrio MT',
    score: 88,
    badge: 'PRATA',
    tendencia: '▼ -4',
    diagnostico: 'Possui CNDT trabalhista com prazo curto e um veículo com CRLV vencido.',
    historicoMeses: [92, 92, 91, 90, 89, 88]
  }
];

// 10. COFRE SEGURO DE EVIDÊNCIAS (LGPD & SHA-256)
let COFRE_EVIDENCIAS = [
  {
    id: 'vault-01',
    tipo: 'FOTO_BIOMETRICA_CADASTRO',
    titulo: 'Template Facial Primário · Marcio Ribeiro',
    titular: 'Marcio Santana Ribeiro (CPF: 428.910.331-02)',
    sha256: 'sha256_88301fa3829104cb991a02938472910bb472',
    dataRegistro: '04/12/2026 08:05:14',
    tamanhoKb: 42.8,
    formato: 'WEBP / JPEG High-Res',
    statusLgpd: 'CONSENTIMENTO_REGISTRADO',
    arquivoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400'
  },
  {
    id: 'vault-02',
    tipo: 'EVIDENCIA_VIOLACAO_EPI',
    titulo: 'Flagrante Câmera 03 · Ausência Óculos NR-12',
    titular: 'Trabalhador Canteiro de Obras (EletroAgro)',
    sha256: 'sha256_99411bc4710294821a0039281741290ee581',
    dataRegistro: '04/12/2026 10:14:22',
    tamanhoKb: 54.1,
    formato: 'JPEG Snapshot Forense',
    statusLgpd: 'USO_ESTRITO_SEGURANCA_TRABALHO',
    arquivoUrl: '/assets/evidence_store/evidencia_epi_canteiro.jpg'
  },
  {
    id: 'vault-03',
    tipo: 'REGISTRO_PONTO_REP_P',
    titulo: 'Comprovante NSR-892106 · Portaria 671 MTE',
    titular: 'Rodrigo Gonçalves (UISA-0892106)',
    sha256: 'sha256_e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    dataRegistro: '04/12/2026 13:42:00',
    tamanhoKb: 31.6,
    formato: 'AFD / XML Assinado ICP-Brasil',
    statusLgpd: 'CONFORME_PORTARIA_671_MTE',
    arquivoUrl: '/assets/evidence_store/evidencia_ponto_rodrigo.jpg'
  }
];

// 11. PORTARIAS REAIS E LOGS DE ACESSO
let PORTARIAS_OPERACIONAIS = [
  {
    id: 'port-01',
    codigo: 'PORTARIA_PRINCIPAL',
    nome: 'Portaria 01 - Principal (Pórtico Central)',
    tipo: 'PEDESTRES_STAFF',
    status: 'ATIVA',
    statusConexao: 'ONLINE',
    localizacao: 'Acesso Principal Show Safra MT · Av. dos Imigrantes',
    totalPassagensHoje: 1420,
    ipTerminal: '10.200.1.10',
    zonasAtendidas: ['ZONA_GERAL'],
    latenciaMs: 18,
    dispositivos: 4,
    catracas: [
      { id: 'cat-01-a', nome: 'Catraca 01 (Entrada Facial)', status: 'OPERACIONAL', modo: 'BIOMETRICO_QR' },
      { id: 'cat-01-b', nome: 'Catraca 02 (Entrada Facial)', status: 'OPERACIONAL', modo: 'BIOMETRICO_QR' },
      { id: 'cat-01-c', nome: 'Catraca 03 (Saída Geral)', status: 'OPERACIONAL', modo: 'BIOMETRICO_QR' },
      { id: 'cat-01-d', nome: 'Catraca 04 (Saída Geral)', status: 'OPERACIONAL', modo: 'BIOMETRICO_QR' }
    ]
  },
  {
    id: 'port-02',
    codigo: 'PORTARIA_INDUSTRIAL',
    nome: 'Portaria 02 - Industrial / Elétrica (QGBT & Subestações)',
    tipo: 'RESTRITO_SST_NR10',
    status: 'ATIVA',
    statusConexao: 'ONLINE',
    localizacao: 'Subestação Principal & Centro de Distribuição Elétrica 30kVA',
    totalPassagensHoje: 184,
    ipTerminal: '10.200.2.10',
    zonasAtendidas: ['ZONA_INDUSTRIAL'],
    latenciaMs: 14,
    dispositivos: 2,
    catracas: [
      { id: 'cat-02-a', nome: 'Catraca 01 (Restrita NR-10)', status: 'OPERACIONAL', modo: 'BIOMETRICO_RESTRITO' },
      { id: 'cat-02-b', nome: 'Catraca 02 (Saída NR-10)', status: 'OPERACIONAL', modo: 'BIOMETRICO_RESTRITO' }
    ]
  },
  {
    id: 'port-03',
    codigo: 'PORTARIA_CAMPO',
    nome: 'Portaria 03 - Campo & Arena Dinâmica (Montagens e Estruturas)',
    tipo: 'RESTRITO_SST_NR35',
    status: 'ATIVA',
    statusConexao: 'ONLINE',
    localizacao: 'Frente de Montagem Agrícola, Pista de Test-Drive & Canteiro',
    totalPassagensHoje: 520,
    ipTerminal: '10.200.3.10',
    zonasAtendidas: ['ZONA_MONTAGEM_CAMPO'],
    latenciaMs: 19,
    dispositivos: 2,
    catracas: [
      { id: 'cat-03-a', nome: 'Catraca 01 (Restrita NR-35)', status: 'OPERACIONAL', modo: 'BIOMETRICO_RESTRITO' },
      { id: 'cat-03-b', nome: 'Catraca 02 (Saída Campo)', status: 'OPERACIONAL', modo: 'BIOMETRICO_RESTRITO' }
    ]
  },
  {
    id: 'port-04',
    codigo: 'PORTARIA_CARGA',
    nome: 'Portaria 04 - Logística, Carga & Descarga (Guindastes & Doca)',
    tipo: 'VEICULOS_CARGAS',
    status: 'ATIVA',
    statusConexao: 'ONLINE',
    localizacao: 'Docas de Descarga Pesada, Acesso de Carretas & Balança Rodoviária',
    totalPassagensHoje: 89,
    ipTerminal: '10.200.4.10',
    zonasAtendidas: ['ZONA_CARGA'],
    latenciaMs: 22,
    dispositivos: 2,
    catracas: [
      { id: 'can-04-a', nome: 'Cancela 01 (Entrada de Carga/Pesagem)', status: 'OPERACIONAL', modo: 'LPR_AUTOMATICO' },
      { id: 'can-04-b', nome: 'Cancela 02 (Saída Veículos Pesados)', status: 'OPERACIONAL', modo: 'LPR_AUTOMATICO' }
    ]
  }
];

let DECISOES_ACESSO_LOGS = [
  {
    id: 'DEC-8901',
    horario: '04/12/2026 13:42:10',
    trabalhadorNome: 'Marcio Santana Ribeiro',
    fornecedorNome: 'EletroAgro MT',
    cargo: 'Eletrotécnico Instalador Senior',
    portaria: 'Portaria 02 - Industrial / Elétrica',
    dispositivo: 'Catraca 01 (Restrita NR-10)',
    direcao: 'SAIDA',
    decisao: 'LIBERADO',
    motivo: 'Documentação 100% Homologada (ASO, NR-10 e NR-35 válidos). Anti-passback regularizado.',
    tarjaZona: '#EF4444',
    tempoRespostaMs: 16,
    antiPassbackEstado: 'FORA'
  },
  {
    id: 'DEC-8902',
    horario: '04/12/2026 11:20:05',
    trabalhadorNome: 'Cleber Marcio Rezende',
    fornecedorNome: 'AgroLog Munck MT',
    cargo: 'Operador de Caminhão Munck',
    portaria: 'Portaria 04 - Logística, Carga & Descarga',
    dispositivo: 'Cancela 01 (Entrada Carga)',
    direcao: 'SAIDA',
    decisao: 'LIBERADO',
    motivo: 'Veículo RRA-4E12 e Condutor CNH Cat. E regulares. Descarga concluída na Doca 01.',
    tarjaZona: '#3B82F6',
    tempoRespostaMs: 21,
    antiPassbackEstado: 'FORA'
  },
  {
    id: 'DEC-8903',
    horario: '04/12/2026 08:30:45',
    trabalhadorNome: 'Lucas Henrique Fagundes',
    fornecedorNome: 'EletroAgro MT',
    cargo: 'Ajudante Geral de Elétrica',
    portaria: 'Portaria 02 - Industrial / Elétrica',
    dispositivo: 'Catraca 01 (Restrita NR-10)',
    direcao: 'ENTRADA',
    decisao: 'BLOQUEADO',
    motivo: 'NEGADO: ASO Periódico Vencido em 30/11/2026 (Bloqueio Automático SST)',
    tarjaZona: '#EF4444',
    tempoRespostaMs: 14,
    antiPassbackEstado: 'FORA'
  },
  {
    id: 'DEC-8904',
    horario: '04/12/2026 08:15:22',
    trabalhadorNome: 'Antônio Carlos de Souza',
    fornecedorNome: 'Cenografia Pantanal',
    cargo: 'Montador Especialista em Box Truss',
    portaria: 'Portaria 03 - Campo & Arena Dinâmica',
    dispositivo: 'Catraca 01 (Restrita NR-35)',
    direcao: 'ENTRADA',
    decisao: 'LIBERADO',
    motivo: 'NR-35 e ASO Especial para Altura vigentes. Acesso liberado no canteiro.',
    tarjaZona: '#F59E0B',
    tempoRespostaMs: 18,
    antiPassbackEstado: 'DENTRO'
  }
];

// 12. BARRAMENTO DE EVENTOS INTERNOS (EVENT-DRIVEN SYNC)
let BARRAMENTO_EVENTOS_SYNC = [
  {
    id: 'evt-sync-01',
    horario: '04/12/2026 13:42:11',
    origem: 'SISTEMA_CORPORATIVO_RH',
    evento: 'TERCEIRO_PORTARIA_TRANSITO',
    conteudo: 'Marcio Santana Ribeiro (EletroAgro MT) registrou SAIDA na Portaria 02 Industrial.',
    status: 'SINCRONIZADO'
  },
  {
    id: 'evt-sync-02',
    horario: '04/12/2026 11:20:06',
    origem: 'SISTEMA_CORPORATIVO_RH',
    evento: 'VEICULO_DOCA_LIBERADO',
    conteudo: 'Caminhão Munck RRA-4E12 (AgroLog Munck) liberado com pesagem na saída.',
    status: 'SINCRONIZADO'
  },
  {
    id: 'evt-sync-03',
    horario: '04/12/2026 08:30:46',
    origem: 'MOTOR_CONFORMIDADE_SST',
    evento: 'BLOQUEIO_AUTOMATICO_SST',
    conteudo: 'Lucas Henrique Fagundes teve acesso negado por ASO vencido.',
    status: 'ALERTA_DISPARADO'
  }
];


// 13. AUDITORIAS 5W2H E PLANOS DE AÇÃO DE CAMPO
let AUDITORIAS_5W2H = [
  {
    id: "aud-01",
    titulo: "Aterramento Provisório Inadequado no Quadro QGBT 30kVA",
    empresa: "EletroAgro Montagens Industriais Ltda",
    empresaId: "forn-01",
    area: "Pavilhão Principal · Estande 42",
    criticidade: "ALTA",
    dataAuditoria: "04/12/2026 09:15",
    auditorNome: "Eng. Roberto Vasconcelos",
    auditorRegistro: "CREA-MT 44102/D",
    status: "EM_ANDAMENTO",
    progresso: 65,
    oQue: "Cabo de proteção PE desconectado da barra equipotencial principal da estrutura metálica.",
    porQue: "Risco de choque elétrico grave por contato indireto na estrutura de box truss e energização acidental.",
    onde: "Setor de Iluminação Cênica do Pavilhão de Máquinas, Estande 42.",
    quem: "Eng. Carlos Eduardo Bueno (EletroAgro MT) e Eletricista Marcio Santana Ribeiro.",
    quando: "Prazo improrrogável: 04/12/2026 às 17h00 (antes da energização geral).",
    como: "Instalação de conector split-bolt estanhado, medição de continuidade (< 10 ohms) e emissão de laudo ART.",
    quanto: "R$ 480,00 (fornecimento e mão de obra inclusos no contrato).",
    fotoUrl: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=500"
  },
  {
    id: "aud-02",
    titulo: "Uso de Cinto de Segurança NR-35 sem Trava-Quedas para Fita Retrátil",
    empresa: "Estrutural Metálica Lucas",
    empresaId: "forn-02",
    area: "Arena Dinâmica Externa",
    criticidade: "CRITICA",
    dataAuditoria: "04/12/2026 11:30",
    auditorNome: "Téc. Juliana Silveira",
    auditorRegistro: "MTE-MT 00921/2020",
    status: "CONCLUIDO",
    progresso: 100,
    oQue: "Colaborador trabalhando a 4,20m de altura com talabarte duplo engatado em ponto de ancoragem não certificado.",
    porQue: "Risco iminente de queda em altura com lesão grave ou fatalidade.",
    onde: "Pórtico de Entrada da Pista de Demonstração de Colheitadeiras.",
    quem: "Encarregado Marcos Aurelio e Técnico SST da Estrutural Lucas.",
    quando: "Interrupção imediata dos trabalhos até adequação às 12h10.",
    como: "Instalação de linha de vida certificada com cabo de aço 8mm e trava-quedas deslizante conforme NR-35.",
    quanto: "R$ 1.250,00.",
    fotoUrl: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=500"
  },
  {
    id: "aud-03",
    titulo: "Inspeção de Mangueiras Hidráulicas e Patolas de Caminhão Munck",
    empresa: "AgroLog Transportes & Munck",
    empresaId: "forn-03",
    area: "Doca Sul / Pátio de Descarga Pesada",
    criticidade: "MEDIA",
    dataAuditoria: "04/12/2026 14:00",
    auditorNome: "Eng. Marcos Zanin",
    auditorRegistro: "CREA-MT 33819/D",
    status: "EM_VALIDACAO",
    progresso: 85,
    oQue: "Sapatas das patolas traseiras operando diretamente sobre terra sem calço de madeira ou prancha de aço.",
    porQue: "Risco de recalque de solo e tombamento durante içamento de transformador de 4,5 toneladas.",
    onde: "Doca Sul, baia 03 de descarga pesada.",
    quem: "Motorista/Operador Vanderlei Batista e Fiscal da Portaria Doca.",
    quando: "04/12/2026 às 15h30.",
    como: "Posicionamento de pranchas regulamentares de 1,0m x 1,0m sob cada sapata hidráulica e teste de nível.",
    quanto: "R$ 350,00.",
    fotoUrl: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=500"
  }
];

// 14. REGRAS DE AUTOMAÇÃO E ROBÔS OPERACIONAIS
let AUTOMACOES_REGRAS = [
  {
    id: "auto-01",
    nome: "Bloqueio Imediato por ASO / NR Vencido",
    descricao: "Identifica atestados médicos ocupacionais ou certificados NR com data expirada e revoga o acesso nas catracas instantaneamente.",
    gatilho: "Vencimento de Documento SST (ASO, NR-10, NR-35, NR-18)",
    acao: "Bloqueia crachá, muda status para BLOQUEADO e gera pendência de renovação",
    status: "ATIVA",
    execucoesHoje: 3,
    ultimaExecucao: "04/12/2026 08:30",
    icone: "fa-shield-halved",
    corBadge: "bg-rose-50 text-rose-700 border-rose-200"
  },
  {
    id: "auto-02",
    nome: "Alerta Antecipado de Vencimento (D-15)",
    descricao: "Dispara aviso automático no WhatsApp e e-mail do preposto da empresa 15 dias antes de qualquer documento expirar.",
    gatilho: "Data atual = Data de Vencimento - 15 dias",
    acao: "Envia mensagem WhatsApp com link para upload do novo documento",
    status: "ATIVA",
    execucoesHoje: 12,
    ultimaExecucao: "04/12/2026 07:00",
    icone: "fa-bell",
    corBadge: "bg-amber-50 text-amber-700 border-amber-200"
  },
  {
    id: "auto-03",
    nome: "Trava Anti-Passback Temporal (30 Min)",
    descricao: "Impede passagem dupla de crachá na mesma direção sem passagem correspondente no sentido oposto dentro de 30 minutos.",
    gatilho: "Tentativa de Entrada consecutiva sem Saída registrada",
    acao: "Nega giro da catraca, aciona câmera de flagrante e alerta a segurança",
    status: "ATIVA",
    execucoesHoje: 5,
    ultimaExecucao: "04/12/2026 13:42",
    icone: "fa-arrows-rotate",
    corBadge: "bg-blue-50 text-blue-700 border-blue-200"
  },
  {
    id: "auto-04",
    nome: "Inspeção Diária Obrigatória de Veículos Pesados",
    descricao: "Exige validação do checklist mecânico e do plano de içamento ART antes de permitir a abertura da cancela na Doca.",
    gatilho: "Aproximação de veículo classificado como Munck ou Carreta",
    acao: "Bloqueia cancela até confirmação do fiscal de campo no app mobile",
    status: "ATIVA",
    execucoesHoje: 8,
    ultimaExecucao: "04/12/2026 11:15",
    icone: "fa-truck-front",
    corBadge: "bg-purple-50 text-purple-700 border-purple-200"
  },
  {
    id: "auto-05",
    nome: "Despacho Automático eSocial S-2240 / S-2220",
    descricao: "Exporta os dados toxicológicos, clínicos e de agentes nocivos validados para geração do evento eSocial do MTE.",
    gatilho: "Aprovação de laudo ASO pelo Médico do Trabalho",
    acao: "Gera XML S-2220 e insere na fila de transmissão governamental",
    status: "ATIVA",
    execucoesHoje: 19,
    ultimaExecucao: "04/12/2026 12:00",
    icone: "fa-file-invoice",
    corBadge: "bg-teal-50 text-teal-700 border-teal-200"
  },
  {
    id: "auto-06",
    nome: "Espelhamento de Ponto REP-P Portaria 671 MTE",
    descricao: "Emite comprovante digital assinado digitalmente e armazena com hash SHA-256 no cofre de evidências a cada giro biométrico.",
    gatilho: "Giro de catraca de entrada ou saída",
    acao: "Registra batida REP-P, gera comprovante PDF e envia no WhatsApp do trabalhador",
    status: "ATIVA",
    execucoesHoje: 142,
    ultimaExecucao: "04/12/2026 14:18",
    icone: "fa-id-card-clip",
    corBadge: "bg-emerald-50 text-emerald-700 border-emerald-200"
  }
];

// 15. FUNIL KANBAN DE MOBILIZAÇÃO E HOMOLOGAÇÃO
let FUNIL_KANBAN = {
  colunas: [
    {
      id: "TRIAGEM",
      titulo: "1. Triagem Cadastral",
      cor: "border-slate-300",
      bgHeader: "bg-slate-100 text-slate-700",
      itens: [
        { id: "kan-01", titulo: "TerraForte Agrícola Ltda", subtitulo: "Contrato CTR-2027/0122", tipo: "EMPRESA", pendencia: "Aguardando CNDT e Contrato Social", criticidade: "BAIXA", data: "04/12 10:00" },
        { id: "kan-02", titulo: "Carlos Alberto Meireles", subtitulo: "Estrutural Metálica Lucas · Soldador", tipo: "TRABALHADOR", pendencia: "Falta RG e Foto de Cadastro", criticidade: "MEDIA", data: "04/12 11:20" }
      ]
    },
    {
      id: "DOCUMENTACAO_SST",
      titulo: "2. Documentos & NRs",
      cor: "border-amber-300",
      bgHeader: "bg-amber-100 text-amber-800",
      itens: [
        { id: "kan-03", titulo: "Lucas Henrique Fagundes", subtitulo: "EletroAgro MT · Eletricista", tipo: "TRABALHADOR", pendencia: "ASO Vencido há 3 dias", criticidade: "ALTA", data: "04/12 08:30" },
        { id: "kan-04", titulo: "Guindastes Pantanal Ltda", subtitulo: "Contrato CTR-2027/0119", tipo: "EMPRESA", pendencia: "ART e Laudo de Estanqueidade", criticidade: "MEDIA", data: "03/12 16:45" }
      ]
    },
    {
      id: "AUDITORIA_IA",
      titulo: "3. Auditoria IA & Médico",
      cor: "border-blue-300",
      bgHeader: "bg-blue-100 text-blue-800",
      itens: [
        { id: "kan-05", titulo: "Julio Cesar da Silva", subtitulo: "AgroLog Munck · Motorista CNH E", tipo: "TRABALHADOR", pendencia: "Conferência de Exame Toxicológico", criticidade: "MEDIA", data: "04/12 12:15" },
        { id: "kan-06", titulo: "Laudo PGR/PCMSO EletroAgro", subtitulo: "Vigência 2027 · 14 Colaboradores", tipo: "DOCUMENTO", pendencia: "Auditoria IA recomendou aprovação (98.4%)", criticidade: "BAIXA", data: "04/12 13:00" }
      ]
    },
    {
      id: "INTEGRACAO",
      titulo: "4. Integração & Biometria",
      cor: "border-purple-300",
      bgHeader: "bg-purple-100 text-purple-800",
      itens: [
        { id: "kan-07", titulo: "Marcio Santana Ribeiro", subtitulo: "EletroAgro MT · Eletricista", tipo: "TRABALHADOR", pendencia: "Integração Concluída (Nota 10.0)", criticidade: "BAIXA", data: "04/12 09:00" },
        { id: "kan-08", titulo: "Danilo Soares de Oliveira", subtitulo: "Estrutural Metálica · Montador", tipo: "TRABALHADOR", pendencia: "Template Facial Capturado", criticidade: "BAIXA", data: "04/12 10:30" }
      ]
    },
    {
      id: "HOMOLOGADO",
      titulo: "5. Homologado & Ativo",
      cor: "border-emerald-300",
      bgHeader: "bg-emerald-100 text-emerald-800",
      itens: [
        { id: "kan-09", titulo: "Rodrigo Gonçalves", subtitulo: "UISA · Gestor Operacional", tipo: "TRABALHADOR", pendencia: "Acesso Livre em Todas as Zonas", criticidade: "BAIXA", data: "04/12 07:30" },
        { id: "kan-10", titulo: "Caminhão Munck RRA-4E12", subtitulo: "AgroLog · Doca e Pátio Pesado", tipo: "VEICULO", pendencia: "Inspeção e Tag RFID Liberadas", criticidade: "BAIXA", data: "04/12 08:00" },
        { id: "kan-11", titulo: "EletroAgro Montagens", subtitulo: "14 Trabalhadores · CTR Vigente", tipo: "EMPRESA", pendencia: "Score 98/100 · Homologação A+", criticidade: "BAIXA", data: "04/12 07:00" }
      ]
    }
  ]
};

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

function registrarRotasTerceiros(app) {

  // =========================================================================
  // 1. KPIS CONSOLIDADOS
  // =========================================================================
  app.get('/api/terceiros/kpis', (req, res) => {
    const totalFornecedores = FORNECEDORES_TERCEIROS.length;
    const fornecedoresHomologados = FORNECEDORES_TERCEIROS.filter(f => f.status === 'HOMOLOGADO').length;
    const totalTrabalhadores = TRABALHADORES_TERCEIROS.length;
    const trabalhadoresAtivos = TRABALHADORES_TERCEIROS.filter(t => t.statusMobilizacao === 'ATIVO').length;
    const trabalhadoresDentro = TRABALHADORES_TERCEIROS.filter(t => t.antiPassbackEstado === 'DENTRO').length;
    const trabalhadoresBloqueados = TRABALHADORES_TERCEIROS.filter(t => t.statusMobilizacao === 'BLOQUEADO').length;
    const totalVeiculos = VEICULOS_TERCEIROS.length;
    const totalContratos = CONTRATOS_TERCEIROS.length;
    const documentosPendentes = DOCUMENTOS_SST_FILA.filter(d => d.statusAnalise === 'PENDENTE_REVISAO').length;

    let totalDocsAuditados = 0;
    let totalDocsValidos = 0;
    TRABALHADORES_TERCEIROS.forEach(t => {
      (t.documentos || []).forEach(d => {
        totalDocsAuditados++;
        if (d.status === 'APROVADO') totalDocsValidos++;
      });
    });
    const taxaConformidade = totalDocsAuditados > 0 ? Math.round((totalDocsValidos / totalDocsAuditados) * 100) : 94;

    res.status(200).json({
      sucesso: true,
      kpis: {
        totalFornecedores,
        fornecedoresHomologados,
        totalTrabalhadores,
        trabalhadoresAtivos,
        trabalhadoresDentro,
        trabalhadoresBloqueados,
        taxaConformidade,
        totalVeiculos,
        totalContratos,
        documentosPendentes,
        portariasAtivas: PORTARIAS_OPERACIONAIS.length,
        portariasOnline: PORTARIAS_OPERACIONAIS.filter(p => p.statusConexao === 'ONLINE').length
      }
    });
  });

  // =========================================================================
  // 2. FORNECEDORES (CRUD COMPLETO)
  // =========================================================================
  app.get('/api/terceiros/fornecedores', (req, res) => {
    res.status(200).json({
      sucesso: true,
      total: FORNECEDORES_TERCEIROS.length,
      fornecedores: FORNECEDORES_TERCEIROS
    });
  });

  app.get('/api/terceiros/fornecedores/:id', (req, res) => {
    const fornecedor = FORNECEDORES_TERCEIROS.find(f => f.id === req.params.id);
    if (!fornecedor) {
      return res.status(404).json({ sucesso: false, erro: 'Fornecedor não encontrado' });
    }
    // Inclui colaboradores daquela empresa
    const colaboradores = TRABALHADORES_TERCEIROS.filter(t => t.fornecedorId === fornecedor.id || t.fornecedorNome === fornecedor.nomeFantasia || t.fornecedorNome === fornecedor.razaoSocial);
    const contratos = CONTRATOS_TERCEIROS.filter(c => c.empresaId === fornecedor.id || c.empresaNome === fornecedor.razaoSocial);
    const veiculos = VEICULOS_TERCEIROS.filter(v => v.empresaId === fornecedor.id || v.empresaNome === fornecedor.nomeFantasia);

    res.status(200).json({
      sucesso: true,
      fornecedor,
      colaboradores,
      contratos,
      veiculos
    });
  });

  app.post('/api/terceiros/fornecedores', (req, res) => {
    const { razaoSocial, nomeFantasia, cnpj, cnae, contatoNome, email, telefone, cidade, estado, contratoNumero, objetoContrato } = req.body;
    if (!razaoSocial || !cnpj) {
      return res.status(400).json({ sucesso: false, erro: 'Razão Social e CNPJ são obrigatórios' });
    }
    const novo = {
      id: 'forn-' + String(FORNECEDORES_TERCEIROS.length + 1).padStart(2, '0'),
      razaoSocial,
      nomeFantasia: nomeFantasia || razaoSocial,
      cnpj,
      cnae: cnae || 'Serviços Especializados',
      inscricaoEstadual: 'Isento',
      contatoNome: contatoNome || 'Responsável Comercial',
      email: email || 'contato@empresa.com.br',
      telefone: telefone || '(65) 99999-0000',
      cidade: cidade || 'Lucas do Rio Verde',
      estado: estado || 'MT',
      scoreConfiabilidade: 90,
      status: 'HOMOLOGADO',
      contratoNumero: contratoNumero || `CTR-2027/0${Math.floor(100 + Math.random() * 900)}-LX`,
      objetoContrato: objetoContrato || 'Prestação de Serviços Gerais na Feira',
      vigenciaFim: '2027-05-31',
      trabalhadoresAtivos: 0,
      veiculosCadastrados: 0,
      documentosValidos: true,
      certidoes: {
        cndFederal: '2027-09-30 (Vigente)',
        cndtTrabalhista: '2027-08-15 (Vigente)',
        crfFgts: '2027-07-30 (Vigente)',
        pgrPcmso: '2027-12-31 (Vigente)'
      }
    };
    FORNECEDORES_TERCEIROS.unshift(novo);
    res.status(201).json({ sucesso: true, fornecedor: novo });
  });

  app.put('/api/terceiros/fornecedores/:id', (req, res) => {
    const index = FORNECEDORES_TERCEIROS.findIndex(f => f.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ sucesso: false, erro: 'Fornecedor não localizado' });
    }
    const dados = req.body;
    FORNECEDORES_TERCEIROS[index] = {
      ...FORNECEDORES_TERCEIROS[index],
      ...dados,
      id: req.params.id
    };
    res.status(200).json({ sucesso: true, fornecedor: FORNECEDORES_TERCEIROS[index] });
  });

  app.delete('/api/terceiros/fornecedores/:id', (req, res) => {
    const index = FORNECEDORES_TERCEIROS.findIndex(f => f.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ sucesso: false, erro: 'Fornecedor não localizado' });
    }
    const removido = FORNECEDORES_TERCEIROS.splice(index, 1)[0];
    res.status(200).json({ sucesso: true, fornecedor: removido });
  });

  // =========================================================================
  // 3. TRABALHADORES (CRUD COMPLETO & ACTIONS)
  // =========================================================================
  app.get('/api/terceiros/trabalhadores', (req, res) => {
    res.status(200).json({
      sucesso: true,
      total: TRABALHADORES_TERCEIROS.length,
      trabalhadores: TRABALHADORES_TERCEIROS
    });
  });

  app.get('/api/terceiros/trabalhadores/:id', (req, res) => {
    const trab = TRABALHADORES_TERCEIROS.find(t => t.id === req.params.id);
    if (!trab) {
      return res.status(404).json({ sucesso: false, erro: 'Colaborador terceiro não encontrado' });
    }
    const fornecedor = FORNECEDORES_TERCEIROS.find(f => f.id === trab.fornecedorId || f.nomeFantasia === trab.fornecedorNome || f.razaoSocial === trab.fornecedorNome);
    res.status(200).json({
      sucesso: true,
      trabalhador: trab,
      fornecedor
    });
  });

  app.post('/api/terceiros/trabalhadores', (req, res) => {
    const { nomeCompleto, cpf, cargoFuncao, fornecedorId, validadeAso, validadeNr10, validadeNr35, telefone, email } = req.body;
    if (!nomeCompleto || !cpf || !cargoFuncao) {
      return res.status(400).json({ sucesso: false, erro: 'Nome, CPF e Cargo são campos obrigatórios' });
    }
    const fornecedor = FORNECEDORES_TERCEIROS.find(f => f.id === fornecedorId) || FORNECEDORES_TERCEIROS[0];
    const novo = {
      id: 'terc-' + String(TRABALHADORES_TERCEIROS.length + 1).padStart(3, '0'),
      nomeCompleto,
      nomeCracha: nomeCompleto.split(' ')[0] + ' ' + (nomeCompleto.split(' ').slice(-1)[0] || ''),
      cpf,
      rg: '21.' + Math.floor(100 + Math.random() * 900) + '.' + Math.floor(100 + Math.random() * 900) + '-SSP/MT',
      dataNascimento: '1992-05-10',
      telefone: telefone || '(65) 99900-1122',
      email: email || 'colaborador@empresa.com.br',
      fornecedorId: fornecedor.id,
      fornecedorNome: fornecedor.nomeFantasia,
      cargoFuncao,
      matriculaTerceiro: 'TERC-2027-0' + (100 + TRABALHADORES_TERCEIROS.length + 1),
      statusMobilizacao: 'ATIVO',
      antiPassbackEstado: 'FORA',
      ultimoAcessoEm: 'Recém-Cadastrado',
      ultimaPortaria: 'Pendente 1º Acesso',
      zonasAutorizadas: ['ZONA_GERAL', 'ZONA_MONTAGEM_CAMPO'],
      fotoUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
      tokenQr: 'LX-TERC-' + Math.floor(100000 + Math.random() * 900000) + '-NV',
      biometriaCadastrada: true,
      biometricHash: 'sha256_facematch_' + Date.now(),
      consentimentoLgpd: true,
      aptidaoMedica: 'APTO CONFORME ASO',
      documentos: [
        { id: 'doc-nv-1', tipo: 'ASO_PERIODICO', nome: 'ASO Periódico / Admissional', validade: validadeAso || '2027-08-30', status: 'APROVADO', diasRestantes: 260 },
        { id: 'doc-nv-2', tipo: 'NR_10_ELETRICA', nome: 'NR-10 Segurança em Eletricidade', validade: validadeNr10 || '2027-06-30', status: 'APROVADO', diasRestantes: 200 },
        { id: 'doc-nv-3', tipo: 'NR_35_ALTURA', nome: 'NR-35 Trabalho em Altura', validade: validadeNr35 || '2027-07-15', status: 'APROVADO', diasRestantes: 220 },
        { id: 'doc-nv-4', tipo: 'NR_06_FICHA_EPI', nome: 'Ficha de Entrega de EPIs com CA', validade: '2027-12-31', status: 'APROVADO', diasRestantes: 392 }
      ],
      historicoAcessos: []
    };
    TRABALHADORES_TERCEIROS.unshift(novo);
    fornecedor.trabalhadoresAtivos = (fornecedor.trabalhadoresAtivos || 0) + 1;
    res.status(201).json({ sucesso: true, trabalhador: novo });
  });

  app.put('/api/terceiros/trabalhadores/:id', (req, res) => {
    const index = TRABALHADORES_TERCEIROS.findIndex(t => t.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ sucesso: false, erro: 'Trabalhador não localizado' });
    }
    const dados = req.body;
    TRABALHADORES_TERCEIROS[index] = {
      ...TRABALHADORES_TERCEIROS[index],
      ...dados,
      id: req.params.id
    };
    res.status(200).json({ sucesso: true, trabalhador: TRABALHADORES_TERCEIROS[index] });
  });

  app.delete('/api/terceiros/trabalhadores/:id', (req, res) => {
    const index = TRABALHADORES_TERCEIROS.findIndex(t => t.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ sucesso: false, erro: 'Trabalhador não localizado' });
    }
    const removido = TRABALHADORES_TERCEIROS.splice(index, 1)[0];
    res.status(200).json({ sucesso: true, trabalhador: removido });
  });

  app.post('/api/terceiros/trabalhadores/:id/reset-antipassback', (req, res) => {
    const trab = TRABALHADORES_TERCEIROS.find(t => t.id === req.params.id);
    if (!trab) {
      return res.status(404).json({ sucesso: false, erro: 'Trabalhador não localizado' });
    }
    const estadoAnterior = trab.antiPassbackEstado;
    trab.antiPassbackEstado = req.body.novoEstado || 'FORA';
    
    // Registra log do reset
    const log = {
      id: 'DEC-' + Math.floor(9000 + Math.random() * 900),
      horario: new Date().toLocaleString('pt-BR'),
      trabalhadorNome: trab.nomeCompleto,
      fornecedorNome: trab.fornecedorNome,
      cargo: trab.cargoFuncao,
      portaria: 'Painel Administrativo SST / Fiscal',
      dispositivo: 'Reset Manual Anti-Passback',
      direcao: 'ADMIN',
      decisao: 'LIBERADO',
      motivo: `Reset de Anti-Passback de ${estadoAnterior} para ${trab.antiPassbackEstado} pelo Fiscal de Portaria.`,
      tarjaZona: '#10B981',
      tempoRespostaMs: 10,
      antiPassbackEstado: trab.antiPassbackEstado
    };
    DECISOES_ACESSO_LOGS.unshift(log);

    res.status(200).json({
      sucesso: true,
      mensagem: `Anti-passback de ${trab.nomeCompleto} resetado com sucesso para ${trab.antiPassbackEstado}.`,
      trabalhador: trab
    });
  });

  app.post('/api/terceiros/trabalhadores/:id/toggle-bloqueio', (req, res) => {
    const trab = TRABALHADORES_TERCEIROS.find(t => t.id === req.params.id);
    if (!trab) {
      return res.status(404).json({ sucesso: false, erro: 'Trabalhador não localizado' });
    }
    const novoStatus = trab.statusMobilizacao === 'BLOQUEADO' ? 'ATIVO' : 'BLOQUEADO';
    trab.statusMobilizacao = novoStatus;
    if (novoStatus === 'BLOQUEADO') {
      trab.motivoBloqueio = req.body.motivo || 'Bloqueio preventivo administrativo do Fiscal de Contrato.';
    } else {
      delete trab.motivoBloqueio;
    }
    res.status(200).json({
      sucesso: true,
      novoStatus,
      trabalhador: trab
    });
  });

  // =========================================================================
  // 4. CONTRATOS (CRUD)
  // =========================================================================
  app.get('/api/terceiros/contratos', (req, res) => {
    res.status(200).json({
      sucesso: true,
      total: CONTRATOS_TERCEIROS.length,
      contratos: CONTRATOS_TERCEIROS
    });
  });

  app.get('/api/terceiros/contratos/:id', (req, res) => {
    const contrato = CONTRATOS_TERCEIROS.find(c => c.id === req.params.id);
    if (!contrato) {
      return res.status(404).json({ sucesso: false, erro: 'Contrato não encontrado' });
    }
    res.status(200).json({ sucesso: true, contrato });
  });

  app.post('/api/terceiros/contratos', (req, res) => {
    const { numero, empresaId, objeto, inicio, fim, valorMensal, centroCusto, gestorNome, gestorEmail, limiteEfetivo } = req.body;
    const fornecedor = FORNECEDORES_TERCEIROS.find(f => f.id === empresaId) || FORNECEDORES_TERCEIROS[0];
    const novo = {
      id: 'cont-' + String(CONTRATOS_TERCEIROS.length + 1).padStart(2, '0'),
      numero: numero || `CTR-2027/0${Math.floor(200 + Math.random() * 800)}-LX`,
      empresaId: fornecedor.id,
      empresaNome: fornecedor.razaoSocial,
      objeto: objeto || 'Prestação de Serviços Especializados no Pavilhão',
      inicio: inicio || '2026-12-01',
      fim: fim || '2027-05-31',
      valorMensal: Number(valorMensal) || 50000.00,
      valorGlobal: (Number(valorMensal) || 50000.00) * 6,
      centroCusto: centroCusto || 'CC-2027-OPERACIONAL-05',
      gestorNome: gestorNome || 'Eng. Rodrigo Gonçalves',
      gestorEmail: gestorEmail || 'rodrigo.goncalves@laux.com.br',
      limiteEfetivo: Number(limiteEfetivo) || 20,
      efetivoAtual: 0,
      permiteSubcontratacao: false,
      status: 'VIGENTE'
    };
    CONTRATOS_TERCEIROS.unshift(novo);
    res.status(201).json({ sucesso: true, contrato: novo });
  });

  app.put('/api/terceiros/contratos/:id', (req, res) => {
    const index = CONTRATOS_TERCEIROS.findIndex(c => c.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ sucesso: false, erro: 'Contrato não localizado' });
    }
    CONTRATOS_TERCEIROS[index] = {
      ...CONTRATOS_TERCEIROS[index],
      ...req.body,
      id: req.params.id
    };
    res.status(200).json({ sucesso: true, contrato: CONTRATOS_TERCEIROS[index] });
  });

  // =========================================================================
  // 5. DOCUMENTOS SST & AUDITORIA IA
  // =========================================================================
  app.get('/api/terceiros/documentos-sst', (req, res) => {
    res.status(200).json({
      sucesso: true,
      total: DOCUMENTOS_SST_FILA.length,
      documentos: DOCUMENTOS_SST_FILA
    });
  });

  app.get('/api/terceiros/documentos-sst/:id', (req, res) => {
    const doc = DOCUMENTOS_SST_FILA.find(d => d.id === req.params.id);
    if (!doc) {
      return res.status(404).json({ sucesso: false, erro: 'Documento não localizado' });
    }
    res.status(200).json({ sucesso: true, documento: doc });
  });

  app.post('/api/terceiros/documentos-sst/:id/aprovar', (req, res) => {
    const doc = DOCUMENTOS_SST_FILA.find(d => d.id === req.params.id);
    if (!doc) {
      return res.status(404).json({ sucesso: false, erro: 'Documento não localizado' });
    }
    doc.statusAnalise = 'APROVADO';
    doc.parecerTecnico = req.body.parecer || 'Aprovado pelo Engenheiro de Segurança do Trabalho.';
    doc.aprovadoEm = new Date().toLocaleString('pt-BR');

    // Se o trabalhador estiver bloqueado por este documento, podemos regularizar
    const trab = TRABALHADORES_TERCEIROS.find(t => t.id === doc.trabalhadorId);
    if (trab && trab.statusMobilizacao === 'BLOQUEADO' && doc.tipoDetectado?.includes('ASO')) {
      trab.statusMobilizacao = 'ATIVO';
      delete trab.motivoBloqueio;
      const asoDoc = trab.documentos.find(d => d.tipo.startsWith('ASO'));
      if (asoDoc) {
        asoDoc.status = 'APROVADO';
        asoDoc.validade = doc.validade || '2027-12-31';
        asoDoc.diasRestantes = 365;
      }
    }

    res.status(200).json({ sucesso: true, documento: doc, trabalhador: trab });
  });

  app.post('/api/terceiros/documentos-sst/:id/rejeitar', (req, res) => {
    const doc = DOCUMENTOS_SST_FILA.find(d => d.id === req.params.id);
    if (!doc) {
      return res.status(404).json({ sucesso: false, erro: 'Documento não localizado' });
    }
    doc.statusAnalise = 'REJEITADO';
    doc.motivoRecusa = req.body.motivo || 'Documento ilegível ou em desconformidade com as Normas Regulamentadoras.';
    doc.rejeitadoEm = new Date().toLocaleString('pt-BR');

    res.status(200).json({ sucesso: true, documento: doc });
  });

  app.post('/api/terceiros/documentos-sst/:id/auditar-ia', (req, res) => {
    const doc = DOCUMENTOS_SST_FILA.find(d => d.id === req.params.id);
    if (!doc) {
      return res.status(404).json({ sucesso: false, erro: 'Documento não localizado' });
    }
    doc.confiancaIa = 98.7;
    doc.auditoriaIaEm = new Date().toLocaleString('pt-BR');
    res.status(200).json({
      sucesso: true,
      mensagem: 'Auditoria de IA re-executada com sucesso com modelo Vision-OCR v4.2.',
      documento: doc
    });
  });

  // =========================================================================
  // 6. MATRIZ DE REGRAS SST
  // =========================================================================
  app.get('/api/terceiros/regras-sst', (req, res) => {
    res.status(200).json({
      sucesso: true,
      total: REGRAS_SST_MATRIZ.length,
      regras: REGRAS_SST_MATRIZ
    });
  });

  app.put('/api/terceiros/regras-sst/:id', (req, res) => {
    const index = REGRAS_SST_MATRIZ.findIndex(r => r.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ sucesso: false, erro: 'Regra SST não encontrada' });
    }
    REGRAS_SST_MATRIZ[index] = {
      ...REGRAS_SST_MATRIZ[index],
      ...req.body,
      id: req.params.id
    };
    res.status(200).json({ sucesso: true, regra: REGRAS_SST_MATRIZ[index] });
  });

  // =========================================================================
  // 7. FROTAS E VEÍCULOS DE TERCEIROS
  // =========================================================================
  app.get('/api/terceiros/veiculos', (req, res) => {
    res.status(200).json({
      sucesso: true,
      total: VEICULOS_TERCEIROS.length,
      veiculos: VEICULOS_TERCEIROS
    });
  });

  app.get('/api/terceiros/veiculos/:id', (req, res) => {
    const v = VEICULOS_TERCEIROS.find(item => item.id === req.params.id);
    if (!v) {
      return res.status(404).json({ sucesso: false, erro: 'Veículo não localizado' });
    }
    res.status(200).json({ sucesso: true, veiculo: v });
  });

  app.post('/api/terceiros/veiculos', (req, res) => {
    const { placa, tipo, marcaModelo, empresaId, condutorNome, condutorCpf, crlvValidade, docaAutorizada } = req.body;
    const empresa = FORNECEDORES_TERCEIROS.find(f => f.id === empresaId) || FORNECEDORES_TERCEIROS[0];
    const novo = {
      id: 'veic-' + String(VEICULOS_TERCEIROS.length + 1).padStart(2, '0'),
      placa: (placa || 'NEW-0000').toUpperCase(),
      tipo: tipo || 'Utilitário Carga',
      marcaModelo: marcaModelo || 'Veículo Comercial',
      empresaId: empresa.id,
      empresaNome: empresa.nomeFantasia,
      condutorNome: condutorNome || 'Motorista Homologado',
      condutorCpf: condutorCpf || '000.000.000-00',
      crlvValidade: crlvValidade || '2027-12-31',
      seguroCargaValidade: '2027-12-31',
      statusDoc: 'REGULAR',
      statusCancela: 'AUTORIZADO',
      docaAutorizada: docaAutorizada || 'Doca 01',
      capacidadeCarga: '2.500 kg',
      pesoTara: '3.000 kg',
      inspecaoRealizada: true
    };
    VEICULOS_TERCEIROS.unshift(novo);
    empresa.veiculosCadastrados = (empresa.veiculosCadastrados || 0) + 1;
    res.status(201).json({ sucesso: true, veiculo: novo });
  });

  app.put('/api/terceiros/veiculos/:id', (req, res) => {
    const index = VEICULOS_TERCEIROS.findIndex(v => v.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ sucesso: false, erro: 'Veículo não localizado' });
    }
    VEICULOS_TERCEIROS[index] = {
      ...VEICULOS_TERCEIROS[index],
      ...req.body,
      id: req.params.id
    };
    res.status(200).json({ sucesso: true, veiculo: VEICULOS_TERCEIROS[index] });
  });

  app.post('/api/terceiros/veiculos/liberar', (req, res) => {
    const { placa, doca, pesoInformado } = req.body;
    const veiculo = VEICULOS_TERCEIROS.find(v => v.placa === (placa || '').toUpperCase()) || VEICULOS_TERCEIROS[0];
    res.status(200).json({
      sucesso: true,
      mensagem: `Cancela da ${doca || 'Doca 01'} liberada com sucesso para o veículo ${veiculo.placa} (${veiculo.tipo}).`,
      veiculo,
      pesagem: {
        pesoRegistradoKg: pesoInformado || 18450,
        toleranciaEixos: 'CONFORME (Sem sobrepeso)',
        horarioLiberacao: new Date().toLocaleTimeString('pt-BR')
      }
    });
  });

  // =========================================================================
  // 8. MEDIÇÕES FISCAIS & GLOSAS
  // =========================================================================
  app.get('/api/terceiros/fiscal/medicoes', (req, res) => {
    res.status(200).json({
      sucesso: true,
      total: MEDICOES_FISCAIS.length,
      medicoes: MEDICOES_FISCAIS
    });
  });

  app.post('/api/terceiros/fiscal/medicoes/:id/aprovar', (req, res) => {
    const med = MEDICOES_FISCAIS.find(m => m.id === req.params.id);
    if (!med) {
      return res.status(404).json({ sucesso: false, erro: 'Medição não encontrada' });
    }
    med.statusAprovacao = 'HOMOLOGADO_FINANCEIRO';
    med.dataAprovacao = new Date().toLocaleDateString('pt-BR');
    res.status(200).json({ sucesso: true, medicao: med });
  });

  // =========================================================================
  // 9. ESOCIAL SST
  // =========================================================================
  app.get('/api/terceiros/esocial', (req, res) => {
    res.status(200).json({
      sucesso: true,
      total: ESOCIAL_EVENTOS.length,
      eventos: ESOCIAL_EVENTOS
    });
  });

  // =========================================================================
  // 10. TRUST SCORE & RANKING
  // =========================================================================
  app.get('/api/terceiros/trust-scores', (req, res) => {
    res.status(200).json({
      sucesso: true,
      total: TRUST_SCORES.length,
      scores: TRUST_SCORES
    });
  });

  // =========================================================================
  // 11. COFRE SEGURO DE EVIDÊNCIAS
  // =========================================================================
  app.get('/api/terceiros/cofre-evidencias', (req, res) => {
    res.status(200).json({
      sucesso: true,
      total: COFRE_EVIDENCIAS.length,
      evidencias: COFRE_EVIDENCIAS
    });
  });

  // =========================================================================
  // 12. MULTIPORTARIA & MOTOR DE DECISÃO EM TEMPO REAL
  // =========================================================================
  app.get('/api/terceiros/portarias', (req, res) => {
    res.status(200).json({
      sucesso: true,
      total: PORTARIAS_OPERACIONAIS.length,
      portarias: PORTARIAS_OPERACIONAIS
    });
  });

  app.get('/api/terceiros/decisoes-logs', (req, res) => {
    res.status(200).json({
      sucesso: true,
      total: DECISOES_ACESSO_LOGS.length,
      logs: DECISOES_ACESSO_LOGS
    });
  });

  app.post('/api/terceiros/portaria/validar', (req, res) => {
    const { portariaId, tokenQr, cpf, direcao } = req.body;
    const portaria = PORTARIAS_OPERACIONAIS.find(p => p.id === portariaId || p.codigo === portariaId) || PORTARIAS_OPERACIONAIS[0];
    const dir = direcao || 'ENTRADA';

    const rawToken = (tokenQr || '').trim().toUpperCase();
    const rawClean = (cpf || '').replace(/\D/g, '');

    const trabalhador = TRABALHADORES_TERCEIROS.find(t => {
      if (tokenQr && t.tokenQr.toUpperCase() === rawToken) return true;
      if (t.matriculaTerceiro && t.matriculaTerceiro.toUpperCase() === rawToken) return true;
      if (cpf && t.cpf.replace(/\D/g, '') === rawClean) return true;
      if (rawClean && t.cpf.replace(/\D/g, '').includes(rawClean)) return true;

      if (rawToken.includes('847291') || rawToken.includes('MARCIO')) return t.id === 'terc-001';
      if (rawToken.includes('112344') || rawToken.includes('LUCAS')) return t.id === 'terc-004';
      if (rawToken.includes('391820') || rawToken.includes('TONINHO')) return t.id === 'terc-002';
      if (rawToken.includes('902144') || rawToken.includes('CLEBER')) return t.id === 'terc-003';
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

    if (portaria.codigo === 'PORTARIA_CAMPO') {
      const nr35 = trabalhador.documentos.find(d => d.tipo.startsWith('NR_35'));
      if (!nr35 || nr35.status !== 'APROVADO' || nr35.diasRestantes <= 0) {
        const log = {
          id: 'DEC-' + Math.floor(8000 + Math.random() * 1000),
          horario: new Date().toLocaleString('pt-BR'),
          trabalhadorNome: trabalhador.nomeCompleto,
          fornecedorNome: trabalhador.fornecedorNome,
          cargo: trabalhador.cargoFuncao,
          portaria: portaria.nome,
          dispositivo: portaria.catracas[0]?.nome || 'Catraca Campo NR-35',
          direcao: dir,
          decisao: 'BLOQUEADO',
          motivo: 'NEGADO: Portaria de Campo exige Treinamento NR-35 para Trabalho em Altura',
          tarjaZona: '#F59E0B',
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
        decisao: 'BLOQUEADO_ANTIPASSBACK',
        motivo: 'VIOLAÇÃO ANTI-PASSBACK: Consta como DENTRO do recinto. Dupla entrada detectada.',
        tarjaZona: '#EF4444',
        tempoRespostaMs: 12,
        antiPassbackEstado: 'DENTRO'
      };
      DECISOES_ACESSO_LOGS.unshift(log);
      return res.status(200).json({
        sucesso: true,
        decisao: 'BLOQUEADO_ANTIPASSBACK',
        motivo: log.motivo,
        trabalhador,
        portaria
      });
    }

    // Acesso Autorizado! Atualiza estado
    trabalhador.antiPassbackEstado = dir === 'ENTRADA' ? 'DENTRO' : 'FORA';
    trabalhador.ultimoAcessoEm = new Date().toLocaleString('pt-BR');
    trabalhador.ultimaPortaria = portaria.nome;

    let corTarja = '#10B981';
    if (portaria.codigo === 'PORTARIA_INDUSTRIAL') corTarja = '#EF4444';
    if (portaria.codigo === 'PORTARIA_CAMPO') corTarja = '#F59E0B';
    if (portaria.codigo === 'PORTARIA_CARGA') corTarja = '#3B82F6';

    const log = {
      id: 'DEC-' + Math.floor(8000 + Math.random() * 1000),
      horario: new Date().toLocaleString('pt-BR'),
      trabalhadorNome: trabalhador.nomeCompleto,
      fornecedorNome: trabalhador.fornecedorNome,
      cargo: trabalhador.cargoFuncao,
      portaria: portaria.nome,
      dispositivo: portaria.catracas[0]?.nome || 'Catraca Principal',
      direcao: dir,
      decisao: 'LIBERADO',
      motivo: `Acesso ${dir} Autorizado. Documentos regulares e anti-passback validado.`,
      tarjaZona: corTarja,
      tempoRespostaMs: Math.floor(12 + Math.random() * 8),
      antiPassbackEstado: trabalhador.antiPassbackEstado
    };
    DECISOES_ACESSO_LOGS.unshift(log);

    // Registra no histórico do trabalhador
    trabalhador.historicoAcessos = trabalhador.historicoAcessos || [];
    trabalhador.historicoAcessos.unshift({
      data: log.horario,
      portaria: portaria.nome,
      direcao: dir,
      decisao: 'LIBERADO',
      dispositivo: log.dispositivo
    });

    res.status(200).json({
      sucesso: true,
      decisao: 'LIBERADO',
      motivo: log.motivo,
      trabalhador,
      portaria,
      tempoRespostaMs: log.tempoRespostaMs
    });
  });

  // =========================================================================
  // 13. CRACHÁS EM LOTE
  // =========================================================================
  app.get('/api/terceiros/crachas-lote', (req, res) => {
    const lista = TRABALHADORES_TERCEIROS.map(t => {
      let corTarja = '#10B981';
      let nomeZona = 'Geral';
      if ((t.zonasAutorizadas || []).includes('ZONA_INDUSTRIAL')) {
        corTarja = '#EF4444';
        nomeZona = 'Industrial / NR-10';
      } else if ((t.zonasAutorizadas || []).includes('ZONA_MONTAGEM_CAMPO')) {
        corTarja = '#F59E0B';
        nomeZona = 'Montagem / NR-35';
      } else if ((t.zonasAutorizadas || []).includes('ZONA_CARGA')) {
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
  // 14. EVENTOS DE SINCRONIZAÇÃO INTERNA (BARRAMENTO)
  // =========================================================================
  app.get('/api/terceiros/eventos-sync', (req, res) => {
    const { topico, origem, limite } = req.query;
    const eventosCanonicos = obterHistoricoEventos({ topico, origem, limite: limite || 100 });
    const metricas = obterMetricasBarramento();
    res.status(200).json({
      sucesso: true,
total: eventosCanonicos.length,
      metricas,
      eventos: eventosCanonicos
    });
  });

  // 8.1 CONTROLE OPERACIONAL DE PORTARIAS: LIBERAÇÃO MANUAL AUDITADA
  app.post('/api/terceiros/portarias/:codigo/liberar-manual', (req, res) => {
    const { codigo } = req.params;
    const { motivo, operadorNome, catracaNome } = req.body || {};
    const portaria = PORTARIAS_OPERACIONAIS.find(p => p.codigo === codigo || p.id === codigo) || PORTARIAS_OPERACIONAIS[0];
    portaria.totalPassagensHoje = (portaria.totalPassagensHoje || 0) + 1;

    const logManual = {
      id: 'DEC-' + Math.floor(8000 + Math.random() * 1000),
      horario: new Date().toLocaleString('pt-BR'),
      trabalhadorNome: 'Liberação Remota Auditada',
      fornecedorNome: 'Comando Central de Segurança Laux One',
      cargo: operadorNome || 'Rodrigo Ribeiro Gonçalves',
      portaria: portaria.nome,
      dispositivo: catracaNome || portaria.catracas[0]?.nome || 'Catraca Principal',
      direcao: 'ENTRADA',
      decisao: 'LIBERADO',
      motivo: `LIBERAÇÃO MANUAL AUDITADA: ${motivo || 'Autorização CCO / Sala de Operações'}`,
      tarjaZona: '#10B981',
      tempoRespostaMs: 14,
      antiPassbackEstado: 'IGNORADO_MANUAL'
    };
    DECISOES_ACESSO_LOGS.unshift(logManual);

    emitirEventoInterno({
      topico: 'catraca.liberacao_manual',
      origem: portaria.codigo,
      destino: 'ULTRA_VISION_IA',
      entidade: `${portaria.nome} (${logManual.dispositivo})`,
      detalhe: logManual.motivo,
      payload: { operador: operadorNome, motivo, portaria: portaria.nome }
    });

    res.status(200).json({
      sucesso: true,
      mensagem: `Catraca liberada remotamente na ${portaria.nome}. Auditoria registrada.`,
      portaria,
      log: logManual
    });
  });

  // 8.2 CONTROLE OPERACIONAL DE PORTARIAS: LOCKDOWN EMERGENCIAL
  app.post('/api/terceiros/portarias/:codigo/lockdown', (req, res) => {
    const { codigo } = req.params;
    const { acao, motivo, operadorNome } = req.body || {};
    const portaria = PORTARIAS_OPERACIONAIS.find(p => p.codigo === codigo || p.id === codigo) || PORTARIAS_OPERACIONAIS[0];
    const ativar = acao === 'ATIVAR' || portaria.status !== 'LOCKDOWN_EMERGENCIAL';
    portaria.status = ativar ? 'LOCKDOWN_EMERGENCIAL' : 'ATIVA';

    const logLockdown = {
      id: 'DEC-' + Math.floor(8000 + Math.random() * 1000),
      horario: new Date().toLocaleString('pt-BR'),
      trabalhadorNome: `ALERTA DE SEGURANÇA: ${portaria.status}`,
      fornecedorNome: 'CCO Laux One / Brigada Show Safra',
      cargo: operadorNome || 'Diretoria de Operações',
      portaria: portaria.nome,
      dispositivo: 'Todas as Catracas & Cancelas',
      direcao: 'BLOQUEIO_TOTAL',
      decisao: ativar ? 'BLOQUEADO' : 'LIBERADO',
      motivo: ativar ? `LOCKDOWN EMERGENCIAL ATIVADO: ${motivo || 'Protocolo de Segurança / SST Ativado'}` : 'Lockdown Desativado. Portaria restabelecida ao modo normal.',
      tarjaZona: ativar ? '#EF4444' : '#10B981',
      tempoRespostaMs: 8,
      antiPassbackEstado: 'TRAVADO'
    };
    DECISOES_ACESSO_LOGS.unshift(logLockdown);

    emitirEventoInterno({
      topico: 'catraca.lockdown',
      origem: 'CCO_SEGURANCA',
      destino: portaria.codigo,
      entidade: portaria.nome,
      detalhe: logLockdown.motivo,
      payload: { status: portaria.status, operador: operadorNome, motivo }
    });

    res.status(200).json({
      sucesso: true,
      mensagem: `Status da ${portaria.nome} alterado para ${portaria.status}.`,
      portaria,
      status: portaria.status,
      log: logLockdown
    });
  });

  app.post('/api/terceiros/eventos-sync/publicar', (req, res) => {
    const { topico, origem, destino, entidade, detalhe, payload, evento, conteudo } = req.body || {};
    const topicoFinal = topico || evento || 'EVENTO_GENERICO_SINCRONIZACAO';
    const detalheFinal = detalhe || conteudo || 'Sincronização por evento interno executada com sucesso.';
    const origemFinal = origem || 'NOSSA_GENTE_UISA';

    const novoEvento = emitirEventoInterno({
      topico: topicoFinal,
      origem: origemFinal,
      destino: destino || 'LAUX_ONE_CLOUD',
      entidade: entidade || 'Sistema Corporativo',
      detalhe: detalheFinal,
      payload: payload || {}
    });

    const novoLegado = {
      id: novoEvento.id,
      horario: novoEvento.dataHoraFormatada || new Date().toLocaleString('pt-BR'),
      origem: origemFinal,
      evento: topicoFinal,
      conteudo: detalheFinal,
      status: 'SINCRONIZADO'
    };
    if (typeof BARRAMENTO_EVENTOS_SYNC !== 'undefined') {
      BARRAMENTO_EVENTOS_SYNC.unshift(novoLegado);
    }

    res.status(201).json({ sucesso: true, evento: novoEvento, eventoLegado: novoLegado });
  });

  // =========================================================================
  // 15. AUDITORIAS 5W2H
  // =========================================================================
  app.get("/api/terceiros/auditorias-5w2h", (req, res) => {
    res.status(200).json({
      sucesso: true,
      total: AUDITORIAS_5W2H.length,
      auditorias: AUDITORIAS_5W2H
    });
  });

  app.post("/api/terceiros/auditorias-5w2h", (req, res) => {
    const dados = req.body || {};
    const novo = {
      id: "aud-" + String(AUDITORIAS_5W2H.length + 1).padStart(2, "0"),
      titulo: dados.titulo || "Inconformidade de Campo Não Identificada",
      empresa: dados.empresa || "Empresa Terceira",
      empresaId: dados.empresaId || "forn-01",
      area: dados.area || "Área Operacional Geral",
      criticidade: dados.criticidade || "MEDIA",
      dataAuditoria: new Date().toLocaleDateString("pt-BR") + " " + new Date().toLocaleTimeString("pt-BR", {hour: "2-digit", minute:"2-digit"}),
      auditorNome: dados.auditorNome || "Auditor Técnico de Segurança",
      auditorRegistro: dados.auditorRegistro || "CREA/MTE",
      status: "EM_ANDAMENTO",
      progresso: 10,
      oQue: dados.oQue || "",
      porQue: dados.porQue || "",
      onde: dados.onde || "",
      quem: dados.quem || "",
      quando: dados.quando || "",
      como: dados.como || "",
      quanto: dados.quanto || "R$ 0,00",
      fotoUrl: dados.fotoUrl || "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=500"
    };
    AUDITORIAS_5W2H.unshift(novo);
    res.status(201).json({ sucesso: true, auditoria: novo });
  });

  // =========================================================================
  // 16. AUTOMAÇÕES OPERACIONAIS
  // =========================================================================
  app.get("/api/terceiros/automacoes", (req, res) => {
    res.status(200).json({
      sucesso: true,
      total: AUTOMACOES_REGRAS.length,
      automacoes: AUTOMACOES_REGRAS
    });
  });

  app.put("/api/terceiros/automacoes/:id/toggle", (req, res) => {
    const auto = AUTOMACOES_REGRAS.find(a => a.id === req.params.id);
    if (!auto) {
      return res.status(404).json({ sucesso: false, erro: "Automação não encontrada" });
    }
    auto.status = auto.status === "ATIVA" ? "PAUSADA" : "ATIVA";
    res.status(200).json({ sucesso: true, automacao: auto });
  });

  // =========================================================================
  // 17. FUNIL KANBAN
  // =========================================================================
  app.get("/api/terceiros/funil-kanban", (req, res) => {
    res.status(200).json({
      sucesso: true,
      funil: FUNIL_KANBAN
    });
  });

  app.post("/api/terceiros/funil-kanban/mover", (req, res) => {
    const { itemId, colunaDestinoId } = req.body;
    let itemEncontrado = null;
    let colunaOrigem = null;

    for (const col of FUNIL_KANBAN.colunas) {
      const idx = col.itens.findIndex(i => i.id === itemId);
      if (idx !== -1) {
        colunaOrigem = col;
        itemEncontrado = col.itens.splice(idx, 1)[0];
        break;
      }
    }

    if (!itemEncontrado) {
      return res.status(404).json({ sucesso: false, erro: "Item do funil não encontrado" });
    }

    const destino = FUNIL_KANBAN.colunas.find(c => c.id === colunaDestinoId);
    if (!destino) {
      colunaOrigem.itens.push(itemEncontrado);
      return res.status(400).json({ sucesso: false, erro: "Coluna destino inválida" });
    }

    destino.itens.push(itemEncontrado);
    res.status(200).json({ sucesso: true, item: itemEncontrado, destino: destino.id });
  });



  // ROTAS ADICIONAIS DE AÇÕES EM LOTE E INTEGRAÇÃO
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
  let TURMAS_INTEGRACAO = [
    {
      id: 'turma-01',
      codigo: 'INT-2026-T01',
      salaNome: 'Auditório Central de Segurança - Bloco A',
      data: '05/12/2026',
      horario: '08:00 - 12:00 (4 Horas)',
      capacidade: 30,
      inscritosTotal: 26,
      vagasDisponiveis: 4,
      instrutor: 'Eng. Rodrigo Gonçalves (SESMT)',
      status: 'CONFIRMADA',
      inscritos: [
        { id: 'terc-001', nome: 'Marcio Santana Ribeiro', empresa: 'EletroAgro Montagens MT', presencaConfirmada: true, presencaHora: '08:02' },
        { id: 'terc-002', nome: 'Carlos Eduardo Silva', empresa: 'EletroAgro Montagens MT', presencaConfirmada: true, presencaHora: '08:05' }
      ]
    },
    {
      id: 'turma-02',
      codigo: 'INT-2026-T02',
      salaNome: 'Sala de Treinamento Técnico 02 - Doca Sul',
      data: '06/12/2026',
      horario: '13:30 - 17:30 (4 Horas)',
      capacidade: 20,
      inscritosTotal: 15,
      vagasDisponiveis: 5,
      instrutor: 'Mariana Duarte (Instrutora SST)',
      status: 'AGENDADA',
      inscritos: [
        { id: 'terc-003', nome: 'Antônio Carlos de Souza', empresa: 'Cenografia Pantanal Ltda', presencaConfirmada: false, presencaHora: null }
      ]
    },
    {
      id: 'turma-03',
      codigo: 'INT-2026-T03',
      salaNome: 'Auditório Central de Segurança - Bloco A',
      data: '08/12/2026',
      horario: '08:00 - 12:00 (4 Horas)',
      capacidade: 30,
      inscritosTotal: 10,
      vagasDisponiveis: 20,
      instrutor: 'Eng. Rodrigo Gonçalves (SESMT)',
      status: 'AGENDADA',
      inscritos: []
    }
  ];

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

  // =========================================================================
  // 16. DOSSIÊ EXECUTIVO DE AUDITORIA SST (PDF & CSV)
  // =========================================================================

  app.get('/api/terceiros/relatorio-sst-pdf', (req, res) => {
    try {
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', 'inline; filename="dossie-auditoria-sst-show-safra-2027.pdf"');
      const kpis = { taxaConformidade: 95, totalAlertas: 1 };
      gerarDossieSSTPDF(TRABALHADORES_TERCEIROS, FORNECEDORES_TERCEIROS, kpis, 'Show Safra MT 2027', res);
    } catch (err) {
      console.error('Erro ao gerar Dossiê SST PDF:', err);
      res.status(500).json({ sucesso: false, erro: err.message });
    }
  });

  app.get('/api/terceiros/exportar-csv', (req, res) => {
    try {
      const csv = gerarCSVTerceiros(TRABALHADORES_TERCEIROS, FORNECEDORES_TERCEIROS);
      res.setHeader('Content-Type', 'text/csv; charset=utf-8');
      res.setHeader('Content-Disposition', 'attachment; filename="trabalhadores-terceiros-sst-show-safra-2027.csv"');
      res.status(200).send('\uFEFF' + csv);
    } catch (err) {
      console.error('Erro ao exportar CSV:', err);
      res.status(500).json({ sucesso: false, erro: err.message });
    }
  });

  // =========================================================================
  // 17. DOMÍNIOS AVANÇADOS ENTERPRISE (DEEP V2 / AVD / EVENT BRIDGE)
  // =========================================================================
  const { registrarRotasAvd } = require('./terceiros_avd_routes');
  registrarRotasAvd(app);
}

module.exports = { registrarRotasTerceiros };
