// =========================================================================
// MÓDULO COMPLEMENTAR ENTERPRISE: GESTÃO AVANÇADA DE TERCEIROS (DOMÍNIOS DO AVD)
// Subcontratação, Alojamentos NR-24, Fila de Alçadas & SLAs, Importações em Lote,
// Refeitório de Prestadores, Pré-qualificação e Barramento de Eventos Internos
// =========================================================================

// 1. SUBCONTRATADAS & CADEIA DE QUARTEIRIZAÇÃO (DEEP V2)
let SUBCONTRATADAS_TERCEIROS = [
  {
    id: 'sub-01',
    contratoPaiNumero: 'CTR-2027/0114-LX',
    contratoPaiObjeto: 'Instalações Elétricas Industriais e Painéis QGBT',
    fornecedorPrincipalId: 'forn-01',
    fornecedorPrincipalNome: 'EletroAgro Montagens MT',
    razaoSocial: 'Caldeiraria & Solda Especializada Pantanal Ltda',
    nomeFantasia: 'Caldeiraria Pantanal',
    cnpj: '19.442.890/0001-33',
    nivel: 1, // Quarteirização Nível 1
    objeto: 'Soldagem e suporte estrutural para esteiramento de eletrocalhas aéreas',
    escopoPercentualBps: 2500, // 25.00% do escopo do contrato principal
    status: 'APROVADO',
    complianceStatus: 'REGULAR',
    decisaoMotivo: 'Homologação técnica de subcontratação deferida com validação de ART e CNDs em dia.',
    trabalhadoresAlocados: 4,
    dataAprovacao: '15/11/2026',
    aprovadorNome: 'Eng. Rodrigo Gonçalves'
  },
  {
    id: 'sub-02',
    contratoPaiNumero: 'CTR-2027/0118-LX',
    contratoPaiObjeto: 'Montagem de Box Truss e Cenografia de Grande Porte',
    fornecedorPrincipalId: 'forn-02',
    fornecedorPrincipalNome: 'Cenografia Pantanal & Estruturas Box Truss',
    razaoSocial: 'Estruturas Metálicas & Andaimes do Cerrado Eireli',
    nomeFantasia: 'Andaimes Cerrado',
    cnpj: '28.114.789/0001-55',
    nivel: 2, // Quarteirização Nível 2
    objeto: 'Locação e montagem de torres tubulares de travamento e linhas de vida',
    escopoPercentualBps: 1850, // 18.50% do escopo
    status: 'EM_ANALISE',
    complianceStatus: 'EM_RISCO',
    decisaoMotivo: 'Pendente apresentação de Laudo de Estanqueidade e Seguro de Vida coletivo dos montadores.',
    trabalhadoresAlocados: 3,
    dataAprovacao: null,
    aprovadorNome: null
  },
  {
    id: 'sub-03',
    contratoPaiNumero: 'CTR-2027/0122-LX',
    contratoPaiObjeto: 'Guindastes e Movimentação de Cargas Pesadas',
    fornecedorPrincipalId: 'forn-03',
    fornecedorPrincipalNome: 'AgroLog Munck & Transportes Pesados',
    razaoSocial: 'Rigging Engenharia e Cálculos de Içamento Ltda',
    nomeFantasia: 'Rigging MT',
    cnpj: '33.901.221/0001-88',
    nivel: 1,
    objeto: 'Elaboração de Planos de Rigging e dimensionamento de cintas e manilhas',
    escopoPercentualBps: 1200, // 12.00%
    status: 'APROVADO',
    complianceStatus: 'REGULAR',
    decisaoMotivo: 'Plano de Rigging chancelado por Engenheiro Mecânico com ART válida.',
    trabalhadoresAlocados: 2,
    dataAprovacao: '20/11/2026',
    aprovadorNome: 'Eng. Carlos Eduardo Bueno'
  }
];

// 2. ALOJAMENTOS & HABITAÇÃO DE TERCEIROS (NR-24)
let ALOJAMENTOS_TERCEIROS = [
  {
    id: 'aloj-01',
    nome: 'Alojamento Central Operacional - Módulo Alpha',
    endereco: 'Rodovia MT-449, Km 08 - Setor Industrial',
    unidade: 'Lucas do Rio Verde - MT',
    empresaResponsavel: 'EletroAgro Montagens MT',
    capacidadeTotalLeitos: 24,
    leitosOcupados: 18,
    status: 'ATIVO',
    laudoHabitabilidadeNr24: 'REGULAR (Válido até 30/06/2027)',
    notaSalubridade: 9.8,
    ultimaVistoriaSanitaria: '28/11/2026',
    responsavelVistoria: 'Dra. Camila Nogueira (Médica do Trabalho / SESMT)',
    possuiRefeitorioProprio: true,
    possuiAguaPotavelTratada: true,
    certificacaoBombeiros: 'AVCB-MT-2026-99144 (Válido)',
    moradores: [
      { id: 'terc-001', nome: 'Marcio Santana Ribeiro', quarto: 'Quarto 04 - Leito B', entradaEm: '01/11/2026', status: 'ATIVO' },
      { id: 'terc-004', nome: 'Lucas Henrique Fagundes', quarto: 'Quarto 02 - Leito A', entradaEm: '10/11/2026', status: 'ATIVO' }
    ]
  },
  {
    id: 'aloj-02',
    nome: 'Pousada Industrial Cerrado - Ala Terceirizados',
    endereco: 'Av. das Indústrias, 1420 - Bairro Bandeirantes',
    unidade: 'Lucas do Rio Verde - MT',
    empresaResponsavel: 'Cenografia Pantanal Ltda',
    capacidadeTotalLeitos: 30,
    leitosOcupados: 26,
    status: 'ATIVO',
    laudoHabitabilidadeNr24: 'REGULAR (Válido até 15/05/2027)',
    notaSalubridade: 9.4,
    ultimaVistoriaSanitaria: '22/11/2026',
    responsavelVistoria: 'Téc. Fernando Peixoto (Segurança do Trabalho)',
    possuiRefeitorioProprio: true,
    possuiAguaPotavelTratada: true,
    certificacaoBombeiros: 'AVCB-MT-2026-88120 (Válido)',
    moradores: [
      { id: 'terc-002', nome: 'Antônio Carlos de Souza', quarto: 'Quarto 08 - Leito A', entradaEm: '05/11/2026', status: 'ATIVO' },
      { id: 'terc-006', nome: 'Rafael Santos Lima', quarto: 'Quarto 08 - Leito B', entradaEm: '12/11/2026', status: 'ATIVO' }
    ]
  },
  {
    id: 'aloj-03',
    nome: 'Alojamento Rural Fazenda Pioneira - Bloco C',
    endereco: 'Estrada Vicinal Linha 12, Km 03',
    unidade: 'Lucas do Rio Verde - MT',
    empresaResponsavel: 'AgroLog Munck MT',
    capacidadeTotalLeitos: 16,
    leitosOcupados: 8,
    status: 'EM_ANALISE',
    laudoHabitabilidadeNr24: 'PENDENTE RENOVAÇÃO (Vence em 10 dias)',
    notaSalubridade: 8.2,
    ultimaVistoriaSanitaria: '15/10/2026',
    responsavelVistoria: 'Eng. de Segurança do Trabalho',
    possuiRefeitorioProprio: false,
    possuiAguaPotavelTratada: true,
    certificacaoBombeiros: 'AVCB-MT-2026-77310 (Em Renovação)',
    moradores: [
      { id: 'terc-003', nome: 'Cleber Marcio Rezende', quarto: 'Quarto 01 - Leito A', entradaEm: '08/11/2026', status: 'ATIVO' }
    ]
  }
];

// 3. FILA DE ALÇADAS & SLAS DE APROVAÇÃO DOCUMENTAL (DEEP V2)
let GRUPOS_ALCADA_SST = [
  {
    id: 'alc-01',
    codigo: 'ALC_SST_MEDICINA',
    nome: 'Medicina Ocupacional & Exames Clínicos (ASO)',
    area: 'SESMT / Saúde',
    slaHorasPadrao: 24,
    membrosCount: 4,
    status: 'ATIVO',
    tarefasPendentes: 2,
    taxaAprovacaoNoPrazo: '98.5%'
  },
  {
    id: 'alc-02',
    codigo: 'ALC_SST_ENGENHARIA',
    nome: 'Segurança Técnica & Certificados de NRs (10, 35, 33)',
    area: 'Engenharia de Segurança',
    slaHorasPadrao: 12,
    membrosCount: 5,
    status: 'ATIVO',
    tarefasPendentes: 1,
    taxaAprovacaoNoPrazo: '99.2%'
  },
  {
    id: 'alc-03',
    codigo: 'ALC_JURIDICO_COMPLIANCE',
    nome: 'Governança Trabalhista, Contratos & CNDs',
    area: 'Jurídico Corporativo',
    slaHorasPadrao: 48,
    membrosCount: 3,
    status: 'ATIVO',
    tarefasPendentes: 3,
    taxaAprovacaoNoPrazo: '96.0%'
  }
];

let TAREFAS_APROVACAO_DOCUMENTAL = [
  {
    id: 'task-01',
    grupoAlcadaCodigo: 'ALC_SST_MEDICINA',
    grupoNome: 'Medicina Ocupacional & Exames Clínicos (ASO)',
    documentoTipo: 'ASO Periódico com Aptidão em Altura e Espaço Confinado',
    trabalhadorNome: 'Marcio Santana Ribeiro',
    trabalhadorCpf: '428.910.331-02',
    empresaNome: 'EletroAgro Montagens MT',
    versao: 1,
    sha256: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    tamanhoBytes: 2457600, // 2.34 MB
    competencia: '2026-12',
    criadoEm: '04/12/2026 08:30',
    prazoSla: '05/12/2026 08:30',
    slaHorasRestantes: 15,
    status: 'PENDENTE',
    decisaoMotivo: null,
    decididoPor: null,
    iaScore: 99.1,
    iaParecer: 'Documento original assinado digitalmente com certificado ICP-Brasil pelo Dr. Roberto Alencar (CRM-MT 8.940).'
  },
  {
    id: 'task-02',
    grupoAlcadaCodigo: 'ALC_SST_ENGENHARIA',
    grupoNome: 'Segurança Técnica & Certificados de NRs',
    documentoTipo: 'Certificado NR-35 (Trabalho em Altura - 8 Horas)',
    trabalhadorNome: 'Antônio Carlos de Souza',
    trabalhadorCpf: '719.332.109-84',
    empresaNome: 'Cenografia Pantanal Ltda',
    versao: 2,
    sha256: '9a0f44b281cf1c149afbf4c8996fb92427ae41e4649b934ca495991b7852c911',
    tamanhoBytes: 1843200, // 1.76 MB
    competencia: '2026-11',
    criadoEm: '04/12/2026 10:15',
    prazoSla: '04/12/2026 22:15',
    slaHorasRestantes: 5,
    status: 'PENDENTE',
    decisaoMotivo: null,
    decididoPor: null,
    iaScore: 97.2,
    iaParecer: 'Carga horária teórica e prática cumprida integralmente. Instrutor habilitado com registro no MTE.'
  },
  {
    id: 'task-03',
    grupoAlcadaCodigo: 'ALC_JURIDICO_COMPLIANCE',
    grupoNome: 'Governança Trabalhista, Contratos & CNDs',
    documentoTipo: 'Certidão Negativa de Débitos Trabalhistas (CNDT Federal)',
    trabalhadorNome: 'N/A (Documento Corporativo)',
    trabalhadorCpf: 'CNPJ: 18.992.311/0001-44',
    empresaNome: 'EletroAgro Montagens MT',
    versao: 1,
    sha256: '44b281cf1c149afbf4c8996fb92427ae41e4649b934ca495991b7852c91100aa',
    tamanhoBytes: 524288, // 512 KB
    competencia: '2026-12',
    criadoEm: '03/12/2026 14:00',
    prazoSla: '05/12/2026 14:00',
    slaHorasRestantes: 21,
    status: 'APROVADO',
    decisaoMotivo: 'Certidão autenticada eletronicamente no portal do TST com código de controle de autenticidade válido.',
    decididoPor: 'Rodrigo Gonçalves (Compliance)',
    iaScore: 100.0,
    iaParecer: 'Autenticidade confirmada na base nacional da Justiça do Trabalho.'
  }
];

// 4. CENTRAL DE IMPORTAÇÕES EM LOTE (CONCEITTO / BATCH INGESTION)
let LOTES_IMPORTACAO = [
  {
    id: 'lote-imp-01',
    entidadeTipo: 'trabalhadores',
    arquivoNome: 'importacao_trabalhadores_safra_novembro_v3.csv',
    totalLinhas: 48,
    linhasValidas: 46,
    linhasRejeitadas: 2,
    status: 'PROCESSADO',
    dataImportacao: '02/12/2026 16:45',
    importadoPor: 'Rodrigo Gonçalves',
    rejeicoes: [
      { linha: 14, campo: 'cpf', erro: 'Dígito verificador inválido no CPF informado.', valor: '428.910.331-99' },
      { linha: 28, campo: 'asoValidade', erro: 'Data de ASO expirada anterior à data de admissão.', valor: '10/08/2025' }
    ]
  },
  {
    id: 'lote-imp-02',
    entidadeTipo: 'empresas',
    arquivoNome: 'novas_empresas_contratadas_safra_2027.xlsx',
    totalLinhas: 12,
    linhasValidas: 12,
    linhasRejeitadas: 0,
    status: 'PROCESSADO',
    dataImportacao: '29/11/2026 11:20',
    importadoPor: 'Carlos Eduardo Bueno',
    rejeicoes: []
  },
  {
    id: 'lote-imp-03',
    entidadeTipo: 'treinamentos_nrs',
    arquivoNome: 'certificados_nr10_nr35_lote_dezembro.csv',
    totalLinhas: 35,
    linhasValidas: 33,
    linhasRejeitadas: 2,
    status: 'AGUARDANDO_CONFIRMACAO',
    dataImportacao: '04/12/2026 14:10',
    importadoPor: 'Rodrigo Gonçalves',
    rejeicoes: [
      { linha: 07, campo: 'cnpjInstrutora', erro: 'CNPJ da entidade formadora não localizado no MEC/MTE.', valor: '00.000.000/0000-00' },
      { linha: 19, campo: 'cargaHoraria', erro: 'Carga horária para NR-10 inferior ao mínimo de 40 horas.', valor: '16' }
    ]
  }
];

// 5. REFEITÓRIO & CONTROLE DE ALIMENTAÇÃO DE TERCEIROS
let REFEITORIO_CONSUMO = [
  {
    id: 'ref-01',
    trabalhadorNome: 'Marcio Santana Ribeiro',
    trabalhadorCpf: '428.910.331-02',
    empresaNome: 'EletroAgro Montagens MT',
    catracaNome: 'Catraca 01 - Refeitório Central Usina',
    tipoRefeicao: 'ALMOÇO',
    horarioConsumo: '04/12/2026 12:15',
    statusAcesso: 'AUTORIZADO',
    valorRefeicaoCobrado: 24.50,
    centroCustoContratado: 'CC-2027-ELETRICA-01'
  },
  {
    id: 'ref-02',
    trabalhadorNome: 'Antônio Carlos de Souza',
    trabalhadorCpf: '719.332.109-84',
    empresaNome: 'Cenografia Pantanal Ltda',
    catracaNome: 'Catraca 02 - Refeitório Campo & Montagem',
    tipoRefeicao: 'ALMOÇO',
    horarioConsumo: '04/12/2026 12:28',
    statusAcesso: 'AUTORIZADO',
    valorRefeicaoCobrado: 24.50,
    centroCustoContratado: 'CC-2027-CENOGRAFIA-02'
  },
  {
    id: 'ref-03',
    trabalhadorNome: 'Cleber Marcio Rezende',
    trabalhadorCpf: '512.648.772-91',
    empresaNome: 'AgroLog Munck MT',
    catracaNome: 'Catraca 01 - Refeitório Central Usina',
    tipoRefeicao: 'CAFÉ DA MANHÃ',
    horarioConsumo: '04/12/2026 06:45',
    statusAcesso: 'AUTORIZADO',
    valorRefeicaoCobrado: 12.00,
    centroCustoContratado: 'CC-2027-LOGISTICA-03'
  }
];

// 6. PRÉ-QUALIFICAÇÃO DE FORNECEDORES (PREQUALIFICATION & DUE DILIGENCE)
let PREQUALIFICACAO_FORNECEDORES = [
  {
    id: 'preq-01',
    fornecedorNome: 'ClimaFrio Climatização & Refrigeração Industrial',
    cnpj: '14.552.100/0001-90',
    categoria: 'Climatização e Ar Condicionado Central',
    scoreDueDiligence: 92,
    status: 'APROVADO_PRE_QUALIFICADO',
    dataSubmissao: '20/11/2026',
    dataAprovacao: '25/11/2026',
    analisadoPor: 'Auditoria de Compliance Corporativo',
    criterios: {
      saudeFinanceira: 'EXCELENTE (Sem protestos)',
      complianceTrabalhista: 'CONFORME (Zero autuações MTE)',
      capacidadeTecnica: 'COMPROVADA (3 atestados similares)',
      politicaAntiCorrupcao: 'ASSINADA (Código de Ética aceito)'
    }
  },
  {
    id: 'preq-02',
    fornecedorNome: 'GiroAgro Locação de Geradores & Subestações',
    cnpj: '22.881.940/0001-11',
    categoria: 'Energia Temporária e Grupos Moto-Geradores',
    scoreDueDiligence: 78,
    status: 'EM_AVALIACAO',
    dataSubmissao: '01/12/2026',
    dataAprovacao: null,
    analisadoPor: 'Engenharia de Infraestrutura',
    criterios: {
      saudeFinanceira: 'BOA (Índice de liquidez 1.45)',
      complianceTrabalhista: 'EM ANÁLISE (Aguardando CND Estadual)',
      capacidadeTecnica: 'COMPROVADA',
      politicaAntiCorrupcao: 'ASSINADA'
    }
  }
];

// 7. FRENTES DE SERVIÇO & HEADCOUNT (WORKFORCE / SERVICE FRONT)
let FRENTES_SERVICO = [
  {
    id: 'fs-01',
    codigo: 'FS-SUBESTACAO-01',
    nome: 'Montagem Eletromecânica da Subestação Principal 138kV',
    local: 'Parque Show Safra - Setor Norte',
    empresaContratada: 'EletroAgro Montagens MT',
    headcountMinimoExigido: 12,
    efetivoAlocadoTotal: 14,
    efetivoAptoEmPlanta: 13,
    status: 'OPERACAO_NORMAL',
    riscoPrincipal: 'Alta Tensão / NR-10 SEP',
    responsavelFrente: 'Eng. Rodrigo Gonçalves'
  },
  {
    id: 'fs-02',
    codigo: 'FS-PORTICO-02',
    nome: 'Içamento e Fixação dos Pórticos de Acesso & Box Truss',
    local: 'Avenida Principal de Entrada',
    empresaContratada: 'Cenografia Pantanal & Andaimes Cerrado',
    headcountMinimoExigido: 18,
    efetivoAlocadoTotal: 22,
    efetivoAptoEmPlanta: 20,
    status: 'OPERACAO_NORMAL',
    riscoPrincipal: 'Trabalho em Altura / NR-35',
    responsavelFrente: 'Mariana Duarte'
  },
  {
    id: 'fs-03',
    codigo: 'FS-PATIO-CARGAS',
    nome: 'Operação de Descarga Pesada com Caminhões Munck 23T',
    local: 'Doca 01 e Pátio Logístico Sul',
    empresaContratada: 'AgroLog Munck MT',
    headcountMinimoExigido: 6,
    efetivoAlocadoTotal: 8,
    efetivoAptoEmPlanta: 7,
    status: 'OPERACAO_NORMAL',
    riscoPrincipal: 'Cargas Suspensas / NR-11',
    responsavelFrente: 'Cleber Rezende'
  }
];

// 9. ASSINATURAS ELETRÔNICAS, TERMOS LGPD & BIOMETRIA (SIGNATURES WORKSPACE)
let ENVELOPES_ASSINATURA = [
  {
    id: 'env-01',
    titulo: 'Ficha de Entrega de EPI & Termo de Guarda NR-06',
    documentoTipo: 'FICHA_EPI',
    fornecedorNome: 'EletroAgro Montagens MT',
    trabalhadorNome: 'Marcio Santana Ribeiro',
    status: 'completed',
    statusLabel: 'Assinado por Todos',
    statusTone: 'ok',
    canalEntrega: 'whatsapp',
    criadoEm: '02/12/2026 14:10',
    concluidoEm: '02/12/2026 14:18',
    hashPdfFinal: 'sha256:7f9a8820c4b1219800bbaae9812401',
    signatarios: [
      { id: 'sig-01', nome: 'Marcio Santana Ribeiro', papel: 'Trabalhador Terceiro', cpf: '428.910.331-02', status: 'signed', canal: 'WhatsApp (65) 99812-4011', assinadoEm: '02/12/2026 14:14', selfieConferida: true },
      { id: 'sig-02', nome: 'Carlos Eduardo Bueno', papel: 'Representante da Empresa', cpf: '189.441.902-11', status: 'signed', canal: 'E-mail', assinadoEm: '02/12/2026 14:16', selfieConferida: false },
      { id: 'sig-03', nome: 'Rodrigo Gonçalves', papel: 'Engenheiro de Segurança (SESMT)', cpf: '301.229.840-00', status: 'signed', canal: 'App Laux One', assinadoEm: '02/12/2026 14:18', selfieConferida: false }
    ],
    eventosTrilha: [
      { data: '02/12/2026 14:10', evento: 'Documento criado e envelope configurado' },
      { data: '02/12/2026 14:11', evento: 'Link com token de uso único enviado via WhatsApp para o trabalhador' },
      { data: '02/12/2026 14:13', evento: 'Trabalhador abriu o documento e realizou verificação facial' },
      { data: '02/12/2026 14:14', evento: 'Assinatura digital do trabalhador confirmada (Selfie OK)' },
      { data: '02/12/2026 14:18', evento: 'Assinado por todos · Hash SHA-256 gerado e arquivado no cofre' }
    ]
  },
  {
    id: 'env-02',
    titulo: 'Termo de Consentimento Biométrico & Tratamento de Dados LGPD',
    documentoTipo: 'TERMO_LGPD',
    fornecedorNome: 'Cenografia Pantanal Ltda',
    trabalhadorNome: 'Antônio Carlos de Souza',
    status: 'sent',
    statusLabel: 'Em Assinatura',
    statusTone: 'warn',
    canalEntrega: 'whatsapp',
    criadoEm: '04/12/2026 09:30',
    concluidoEm: null,
    hashPdfFinal: null,
    signatarios: [
      { id: 'sig-04', nome: 'Antônio Carlos de Souza', papel: 'Trabalhador Terceiro', cpf: '719.332.109-84', status: 'viewed', canal: 'WhatsApp (65) 99944-1288', assinadoEm: null, selfieConferida: false },
      { id: 'sig-05', nome: 'Mariana Duarte', papel: 'Preposto da Empresa', cpf: '441.980.211-55', status: 'pending', canal: 'E-mail', assinadoEm: null, selfieConferida: false }
    ],
    eventosTrilha: [
      { data: '04/12/2026 09:30', evento: 'Documento gerado a partir do onboarding de terceiro' },
      { data: '04/12/2026 09:31', evento: 'Notificação com link seguro disparada via WhatsApp' },
      { data: '04/12/2026 09:42', evento: 'Signatário abriu o documento no smartphone (Aguardando selfie)' }
    ]
  },
  {
    id: 'env-03',
    titulo: 'Ordem de Serviço de Segurança do Trabalho NR-01',
    documentoTipo: 'ORDEM_SERVICO',
    fornecedorNome: 'AgroLog Munck MT',
    trabalhadorNome: 'Cleber Marcio Rezende',
    status: 'completed',
    statusLabel: 'Assinado por Todos',
    statusTone: 'ok',
    canalEntrega: 'email',
    criadoEm: '01/12/2026 10:00',
    concluidoEm: '01/12/2026 11:20',
    hashPdfFinal: 'sha256:4b2190ef01a88421bba891241199',
    signatarios: [
      { id: 'sig-06', nome: 'Cleber Marcio Rezende', papel: 'Operador de Munck Terceiro', cpf: '512.648.772-91', status: 'signed', canal: 'WhatsApp', assinadoEm: '01/12/2026 10:45', selfieConferida: true },
      { id: 'sig-07', nome: 'Rodrigo Gonçalves', papel: 'Técnico / Engenheiro de Segurança', cpf: '301.229.840-00', status: 'signed', canal: 'Portal Laux One', assinadoEm: '01/12/2026 11:20', selfieConferida: false }
    ],
    eventosTrilha: [
      { data: '01/12/2026 10:00', evento: 'Ordem de serviço gerada conforme riscos da função' },
      { data: '01/12/2026 11:20', evento: 'Envelope assinado e certificado digital anexado' }
    ]
  }
];

// 10. NÓS EDGE & TELEMETRIA IOT DE CATRACAS (EDGE WORKSPACE)
let NÓS_EDGE_IOT = [
  {
    id: 'edge-01',
    nome: 'Gateway Edge Central - Portaria Principal 01',
    tipo: 'gateway',
    tipoLabel: 'Gateway Central de Acesso',
    ipLocal: '192.168.10.15',
    macAddress: '00:1A:2B:3C:4D:5E',
    versaoFirmware: 'v3.4.1-edge-laux',
    health: 'online',
    healthLabel: 'Operação Normal (100% Sincronizado)',
    healthTone: 'ok',
    ultimoPingMinutos: 1,
    bufferLocalEventos: 0,
    capacidadeCacheCredenciais: 15000,
    credenciaisEmCache: 1240,
    ultimoHealthCode: 'SYNC_OK',
    regrasLocaisAtivas: ['ANTI_PASSBACK_OFFLINE', 'BIOMETRIA_OFFLINE', 'BLOQUEIO_ASO_VENCIDO']
  },
  {
    id: 'edge-02',
    nome: 'Catraca Biometria Facial - Portaria de Cargas 02',
    tipo: 'turnstile',
    tipoLabel: 'Torniquete Industrial Biométrico',
    ipLocal: '192.168.10.18',
    macAddress: '00:1A:2B:3C:4D:88',
    versaoFirmware: 'v3.2.0-turnstile',
    health: 'degraded',
    healthLabel: 'Degradado (Buffer Retido: 14 eventos)',
    healthTone: 'warn',
    ultimoPingMinutos: 8,
    bufferLocalEventos: 14,
    capacidadeCacheCredenciais: 5000,
    credenciaisEmCache: 840,
    ultimoHealthCode: 'SLOW_NETWORK_RETRY',
    regrasLocaisAtivas: ['ANTI_PASSBACK_OFFLINE', 'BIOMETRIA_OFFLINE']
  },
  {
    id: 'edge-03',
    nome: 'Cancela Rodoviária de Pesados - Balança Sul 03',
    tipo: 'sensor',
    tipoLabel: 'Controlador de Cancela Veicular',
    ipLocal: '192.168.10.22',
    macAddress: '00:1A:2B:3C:4D:99',
    versaoFirmware: 'v2.8.4-gate-controller',
    health: 'online',
    healthLabel: 'Operação Normal',
    healthTone: 'ok',
    ultimoPingMinutos: 2,
    bufferLocalEventos: 0,
    capacidadeCacheCredenciais: 2000,
    credenciaisEmCache: 310,
    ultimoHealthCode: 'SYNC_OK',
    regrasLocaisAtivas: ['TAG_RFID_VEICULAR', 'PLACA_OCR_LPR', 'SEGURO_CARGA_CHECK']
  },
  {
    id: 'edge-04',
    nome: 'Totem Kiosk Autoatendimento - Recepção Prestadores',
    tipo: 'kiosk',
    tipoLabel: 'Totem de Auto-Identificação e Crachá',
    ipLocal: '192.168.10.35',
    macAddress: '00:1A:2B:3C:4D:F1',
    versaoFirmware: 'v4.0.2-kiosk-ui',
    health: 'online',
    healthLabel: 'Operação Normal',
    healthTone: 'ok',
    ultimoPingMinutos: 1,
    bufferLocalEventos: 0,
    capacidadeCacheCredenciais: 8000,
    credenciaisEmCache: 620,
    ultimoHealthCode: 'SYNC_OK',
    regrasLocaisAtivas: ['AUTO_IMPRESSAO_CRACHA', 'LEITURA_DOCUMENTOS_OCR']
  }
];

// 11. ANÁLISE DE RISCO FISCAL & ENCARGOS POR COMPETÊNCIA (FISCAL WORKSPACE)
let RISCO_FISCAL_COMPETENCIAS = [
  {
    competencia: '2026-11',
    competenciaLabel: 'Novembro / 2026',
    totalFornecedoresApurados: 6,
    totalMedidoCents: 148500000, // R$ 1.485.000,00
    totalGlosasAprovadasCents: 2150000, // R$ 21.500,00
    totalGlosasPendentesCents: 4800000, // R$ 48.000,00
    taxaGlosasPorcento: 4.7,
    medicoesRetidas: 1,
    riscoGeral: 'MEDIO',
    riscoGeralTone: 'warn',
    fornecedoresEmRisco: [
      { fornecedorNome: 'Cenografia Pantanal Ltda', cnpj: '18.423.901/0001-44', motivo: 'Pendente apresentação da Guia de FGTS GFIP e CNDT com vencimento em 3 dias.', risco: 'MEDIO', medicaoValor: 'R$ 380.000,00', glosaSugerida: 'R$ 19.000,00' }
    ],
    evidenciasVerificadas: { cndFederal: 6, cndtTrabalhista: 5, crfFgts: 5, gfipMensal: 5 }
  },
  {
    competencia: '2026-12',
    competenciaLabel: 'Dezembro / 2026 (Competência Vigente)',
    totalFornecedoresApurados: 7,
    totalMedidoCents: 182000000, // R$ 1.820.000,00
    totalGlosasAprovadasCents: 0,
    totalGlosasPendentesCents: 1200000, // R$ 12.000,00
    taxaGlosasPorcento: 0.6,
    medicoesRetidas: 0,
    riscoGeral: 'BAIXO',
    riscoGeralTone: 'ok',
    fornecedoresEmRisco: [],
    evidenciasVerificadas: { cndFederal: 7, cndtTrabalhista: 7, crfFgts: 7, gfipMensal: 6 }
  }
];

// 12. SOLICITAÇÕES DE PRIVACIDADE DO APP DO TRABALHADOR (LGPD WORKER APP)
let PEDIDOS_PRIVACIDADE_TRABALHADOR = [
  {
    id: 'prv-01',
    trabalhadorNome: 'Roberto da Silva Santos',
    trabalhadorCpf: '309.221.874-55',
    empresaNome: 'Caldeiraria & Solda Brasil',
    tipoSolicitacao: 'CONFIRMACAO_TRATAMENTO_DADOS',
    descricao: 'Solicitação de relatório completo de registros de ponto e dados biométricos armazenados.',
    status: 'completed',
    statusLabel: 'Respondido',
    statusTone: 'ok',
    dataSolicitacao: '28/11/2026 15:40',
    dataResposta: '29/11/2026 10:12',
    respostaTexto: 'Relatório forense de log de acessos enviado ao e-mail cadastrado.'
  },
  {
    id: 'prv-02',
    trabalhadorNome: 'Lucas Mendes Ferreira',
    trabalhadorCpf: '871.320.198-44',
    empresaNome: 'LogAgro Transportes Pesados',
    tipoSolicitacao: 'REVOGACAO_CONSENTIMENTO_FOTO',
    descricao: 'Desejo utilizar apenas crachá RFID físico e solicitar anonimização da foto no app.',
    status: 'in_progress',
    statusLabel: 'Em Análise Jurídica',
    statusTone: 'warn',
    dataSolicitacao: '03/12/2026 11:20',
    dataResposta: null,
    respostaTexto: null
  }
];

// 8. BARRAMENTO DE EVENTOS INTERNOS (EVENT BRIDGE - REGRA: SINCRONIZAÇÃO POR EVENTO INTERNO)
let BARRAMENTO_OUTBOX_EVENTOS = [
  {
    id: 'evt-outbox-01',
    topico: 'WORKER_MOBILIZED_EVENT',
    entidadeId: 'terc-001',
    origem: 'SISTEMA_GESTAO_TERCEIROS',
    destino: 'SISTEMA_CONTROLE_ACESSO_CATRACAS',
    payload: {
      workerId: 'terc-001',
      nome: 'Marcio Santana Ribeiro',
      cpf: '428.910.331-02',
      empresa: 'EletroAgro Montagens MT',
      portariasAutorizadas: ['PORTARIA_PRINCIPAL', 'PORTARIA_CARGA', 'PORTARIA_INDUSTRIAL'],
      statusAcesso: 'LIBERADO',
      biometriaFacialSincronizada: true,
      hashCriptografico: 'sha256:8a1f49b0e3b0c44298fc1c149afbf4c8'
    },
    statusEntrega: 'DELIVERED',
    tentativasEnvio: 1,
    latenciaMs: 14,
    enviadoEm: '04/12/2026 12:00:15'
  },
  {
    id: 'evt-outbox-02',
    topico: 'GATE_PASSAGE_RECORDED_EVENT',
    entidadeId: 'DEC-8120',
    origem: 'CATRACA_BIOMETRICA_PORTARIA_CARGA',
    destino: 'TELEMETRIA_PRESENCA_EM_TEMPO_REAL',
    payload: {
      workerId: 'terc-003',
      sentido: 'ENTRADA',
      antiPassbackAtualizado: 'DENTRO',
      temperaturaCorporal: 36.4,
      epiDetectadoIa: true
    },
    statusEntrega: 'DELIVERED',
    tentativasEnvio: 1,
    latenciaMs: 8,
    enviadoEm: '04/12/2026 12:05:40'
  },
  {
    id: 'evt-outbox-03',
    topico: 'DOCUMENT_HOMOLOGATION_EVENT',
    entidadeId: 'doc-001',
    origem: 'MESA_TRIAGEM_DIGITAL_SST',
    destino: 'PORTAL_FORNECEDOR_NOTIFICACOES',
    payload: {
      documentoTipo: 'ASO_PERIODICO',
      status: 'APROVADO_COM_PARECER_IA',
      confiancaIa: 99.1,
      medicoCrm: 'CRM-MT 8.940'
    },
    statusEntrega: 'DELIVERED',
    tentativasEnvio: 1,
    latenciaMs: 11,
    enviadoEm: '04/12/2026 12:10:02'
  }
];

function registrarRotasAvd(app) {
  // 1. ROTAS DE SUBCONTRATADAS
  app.get('/api/terceiros/subcontratadas', (req, res) => {
    res.status(200).json({
      sucesso: true,
      total: SUBCONTRATADAS_TERCEIROS.length,
      subcontratadas: SUBCONTRATADAS_TERCEIROS
    });
  });

  app.post('/api/terceiros/subcontratadas', (req, res) => {
    const dados = req.body || {};
    const novo = {
      id: 'sub-' + String(SUBCONTRATADAS_TERCEIROS.length + 1).padStart(2, '0'),
      contratoPaiNumero: dados.contratoPaiNumero || 'CTR-2027/0114-LX',
      contratoPaiObjeto: dados.contratoPaiObjeto || 'Serviços Especializados de Engenharia',
      fornecedorPrincipalId: dados.fornecedorPrincipalId || 'forn-01',
      fornecedorPrincipalNome: dados.fornecedorPrincipalNome || 'Fornecedor Titular',
      razaoSocial: dados.razaoSocial || 'Nova Subcontratada Homologada Ltda',
      nomeFantasia: dados.nomeFantasia || dados.razaoSocial || 'Subcontratada Parceira',
      cnpj: dados.cnpj || '00.000.000/0001-00',
      nivel: Number(dados.nivel) || 1,
      objeto: dados.objeto || 'Escopo técnico especializado delegado',
      escopoPercentualBps: Number(dados.escopoPercentualBps) || 1500, // 15%
      status: 'EM_ANALISE',
      complianceStatus: 'PENDENTE',
      decisaoMotivo: 'Cadastrado no portal de terceiros e submetido para avaliação jurídica e de SST.',
      trabalhadoresAlocados: Number(dados.trabalhadoresAlocados) || 0,
      dataAprovacao: null,
      aprovadorNome: null
    };
    SUBCONTRATADAS_TERCEIROS.unshift(novo);
    res.status(201).json({ sucesso: true, subcontratada: novo });
  });

  app.post('/api/terceiros/subcontratadas/:id/decisao', (req, res) => {
    const { id } = req.params;
    const { acao, motivo, aprovadorNome } = req.body;
    const sub = SUBCONTRATADAS_TERCEIROS.find(s => s.id === id);
    if (!sub) {
      return res.status(404).json({ sucesso: false, erro: 'Subcontratada não encontrada' });
    }

    if (acao === 'APROVAR') {
      sub.status = 'APROVADO';
      sub.complianceStatus = 'REGULAR';
      sub.decisaoMotivo = motivo || 'Subcontratação aprovada com validação documental de conformidade.';
      sub.dataAprovacao = new Date().toLocaleDateString('pt-BR');
      sub.aprovadorNome = aprovadorNome || 'Rodrigo Gonçalves (Compliance Laux One)';
    } else if (acao === 'BLOQUEAR') {
      sub.status = 'BLOQUEADO';
      sub.complianceStatus = 'BLOQUEADO';
      sub.decisaoMotivo = motivo || 'Subcontratação bloqueada preventivamente por inconsistência de SST.';
    }

    res.status(200).json({ sucesso: true, subcontratada: sub });
  });

  // 2. ROTAS DE ALOJAMENTOS NR-24
  app.get('/api/terceiros/alojamentos', (req, res) => {
    res.status(200).json({
      sucesso: true,
      total: ALOJAMENTOS_TERCEIROS.length,
      alojamentos: ALOJAMENTOS_TERCEIROS
    });
  });

  app.post('/api/terceiros/alojamentos', (req, res) => {
    const dados = req.body || {};
    const novo = {
      id: 'aloj-' + String(ALOJAMENTOS_TERCEIROS.length + 1).padStart(2, '0'),
      nome: dados.nome || 'Novo Alojamento Habitacional',
      endereco: dados.endereco || 'Setor Industrial, Lote 10',
      unidade: dados.unidade || 'Lucas do Rio Verde - MT',
      empresaResponsavel: dados.empresaResponsavel || 'Empresa Prestadora',
      capacidadeTotalLeitos: Number(dados.capacidadeTotalLeitos) || 20,
      leitosOcupados: 0,
      status: 'EM_ANALISE',
      laudoHabitabilidadeNr24: 'VISTORIA AGENDADA',
      notaSalubridade: 9.0,
      ultimaVistoriaSanitaria: new Date().toLocaleDateString('pt-BR'),
      responsavelVistoria: 'SESMT / Engenharia',
      possuiRefeitorioProprio: dados.possuiRefeitorioProprio !== false,
      possuiAguaPotavelTratada: true,
      certificacaoBombeiros: 'AVCB Protocolado',
      moradores: []
    };
    ALOJAMENTOS_TERCEIROS.unshift(novo);
    res.status(201).json({ sucesso: true, alojamento: novo });
  });

  app.post('/api/terceiros/alojamentos/:id/alocar', (req, res) => {
    const { id } = req.params;
    const { trabalhadorId, trabalhadorNome, quarto } = req.body;
    const aloj = ALOJAMENTOS_TERCEIROS.find(a => a.id === id);
    if (!aloj) {
      return res.status(404).json({ sucesso: false, erro: 'Alojamento não encontrado' });
    }
    if (aloj.leitosOcupados >= aloj.capacidadeTotalLeitos) {
      return res.status(400).json({ sucesso: false, erro: 'Alojamento com lotação máxima atingida' });
    }

    const morador = {
      id: trabalhadorId || 'terc-' + Math.floor(100 + Math.random() * 900),
      nome: trabalhadorNome || 'Colaborador Alojado',
      quarto: quarto || `Quarto ${(aloj.moradores.length + 1)} - Leito A`,
      entradaEm: new Date().toLocaleDateString('pt-BR'),
      status: 'ATIVO'
    };

    aloj.moradores.push(morador);
    aloj.leitosOcupados += 1;
    res.status(200).json({ sucesso: true, alojamento: aloj, morador });
  });

  // 3. ROTAS DE GRUPOS DE ALÇADA & TAREFAS DE APROVAÇÃO
  app.get('/api/terceiros/grupos-alcada', (req, res) => {
    res.status(200).json({
      sucesso: true,
      total: GRUPOS_ALCADA_SST.length,
      grupos: GRUPOS_ALCADA_SST
    });
  });

  app.get('/api/terceiros/tarefas-aprovacao', (req, res) => {
    const { status, grupo } = req.query;
    let lista = [...TAREFAS_APROVACAO_DOCUMENTAL];
    if (status) lista = lista.filter(t => t.status === status);
    if (grupo) lista = lista.filter(t => t.grupoAlcadaCodigo === grupo);
    res.status(200).json({
      sucesso: true,
      total: lista.length,
      tarefas: lista
    });
  });

  app.post('/api/terceiros/tarefas-aprovacao/:id/decidir', (req, res) => {
    const { id } = req.params;
    const { acao, motivo, decididorNome } = req.body;
    const task = TAREFAS_APROVACAO_DOCUMENTAL.find(t => t.id === id);
    if (!task) {
      return res.status(404).json({ sucesso: false, erro: 'Tarefa de aprovação não localizada' });
    }

    task.status = acao === 'APROVAR' ? 'APROVADO' : 'REPROVADO';
    task.decisaoMotivo = motivo || (acao === 'APROVAR' ? 'Documento validado e homologado pelo grupo de alçada.' : 'Documento rejeitado por não conformidade técnica.');
    task.decididoPor = decididorNome || 'Rodrigo Gonçalves (Compliance Laux One)';

    res.status(200).json({ sucesso: true, tarefa: task });
  });

  // 4. CENTRAL DE IMPORTAÇÕES EM LOTE (CONCEITTO / CSV BATCH)
  app.get('/api/terceiros/importacoes', (req, res) => {
    res.status(200).json({
      sucesso: true,
      total: LOTES_IMPORTACAO.length,
      lotes: LOTES_IMPORTACAO
    });
  });

  app.post('/api/terceiros/importacoes/preview', (req, res) => {
    const { entidadeTipo, arquivoNome, linhasSimuladas } = req.body;
    const total = Number(linhasSimuladas) || 25;
    const validas = Math.max(1, total - 2);
    const rejeitadas = total - validas;

    const preview = {
      id: 'lote-sim-' + Date.now(),
      entidadeTipo: entidadeTipo || 'trabalhadores',
      arquivoNome: arquivoNome || 'planilha_importacao_terceiros.csv',
      totalLinhas: total,
      linhasValidas: validas,
      linhasRejeitadas: rejeitadas,
      taxaSucesso: `${((validas / total) * 100).toFixed(1)}%`,
      rejeicoesExemplo: [
        { linha: 4, campo: 'cpf', erro: 'CPF com máscara inválida ou tamanho divergente de 11 dígitos' },
        { linha: 12, campo: 'funcao', erro: 'Função informada não cadastrada na matriz de cargos industriais' }
      ]
    };

    res.status(200).json({ sucesso: true, preview });
  });

  app.post('/api/terceiros/importacoes/confirmar', (req, res) => {
    const { entidadeTipo, arquivoNome, totalLinhas } = req.body;
    const novoLote = {
      id: 'lote-imp-' + String(LOTES_IMPORTACAO.length + 1).padStart(2, '0'),
      entidadeTipo: entidadeTipo || 'trabalhadores',
      arquivoNome: arquivoNome || 'lote_importado_producao.csv',
      totalLinhas: Number(totalLinhas) || 25,
      linhasValidas: Number(totalLinhas) || 25,
      linhasRejeitadas: 0,
      status: 'PROCESSADO',
      dataImportacao: new Date().toLocaleDateString('pt-BR') + ' ' + new Date().toLocaleTimeString('pt-BR'),
      importadoPor: 'Rodrigo Gonçalves (Administrador Laux One)',
      rejeicoes: []
    };

    LOTES_IMPORTACAO.unshift(novoLote);
    res.status(201).json({ sucesso: true, lote: novoLote });
  });

  // 5. REFEITÓRIO DE TERCEIROS
  app.get('/api/terceiros/refeitorio', (req, res) => {
    res.status(200).json({
      sucesso: true,
      total: REFEITORIO_CONSUMO.length,
      consumos: REFEITORIO_CONSUMO
    });
  });

  // 6. PRÉ-QUALIFICAÇÃO DE FORNECEDORES
  app.get('/api/terceiros/pre-qualificacao', (req, res) => {
    res.status(200).json({
      sucesso: true,
      total: PREQUALIFICACAO_FORNECEDORES.length,
      fornecedores: PREQUALIFICACAO_FORNECEDORES
    });
  });

  // 7. FRENTES DE SERVIÇO & HEADCOUNT
  app.get('/api/terceiros/frentes-servico', (req, res) => {
    res.status(200).json({
      sucesso: true,
      total: FRENTES_SERVICO.length,
      frentes: FRENTES_SERVICO
    });
  });

  // 8. BARRAMENTO DE EVENTOS INTERNOS (EVENT BRIDGE)
  app.get('/api/terceiros/event-bridge', (req, res) => {
    res.status(200).json({
      sucesso: true,
      total: BARRAMENTO_OUTBOX_EVENTOS.length,
      eventos: BARRAMENTO_OUTBOX_EVENTOS
    });
  });

  app.post('/api/terceiros/event-bridge/reprocessar', (req, res) => {
    const { id } = req.body;
    const evt = BARRAMENTO_OUTBOX_EVENTOS.find(e => e.id === id);
    if (evt) {
      evt.tentativasEnvio += 1;
      evt.statusEntrega = 'DELIVERED';
      evt.enviadoEm = new Date().toLocaleDateString('pt-BR') + ' ' + new Date().toLocaleTimeString('pt-BR');
    }
    res.status(200).json({ sucesso: true, mensagem: 'Evento sincronizado com sucesso no barramento interno!', evento: evt });
  });

  // 9. ASSINATURAS ELETRÔNICAS & TERMOS LGPD (SIGNATURES WORKSPACE)
  app.get('/api/terceiros/assinaturas/envelopes', (req, res) => {
    res.status(200).json({
      sucesso: true,
      total: ENVELOPES_ASSINATURA.length,
      envelopes: ENVELOPES_ASSINATURA
    });
  });

  app.post('/api/terceiros/assinaturas/novo-envelope', (req, res) => {
    const dados = req.body || {};
    const novoEnv = {
      id: 'env-' + String(ENVELOPES_ASSINATURA.length + 1).padStart(2, '0'),
      titulo: dados.titulo || 'Novo Termo de Compromisso e Treinamento SST',
      documentoTipo: dados.documentoTipo || 'TERMO_GERAL',
      fornecedorNome: dados.fornecedorNome || 'Empresa Prestadora Homologada',
      trabalhadorNome: dados.trabalhadorNome || 'Colaborador Indicado',
      status: 'sent',
      statusLabel: 'Em Assinatura',
      statusTone: 'warn',
      canalEntrega: dados.canalEntrega || 'whatsapp',
      criadoEm: new Date().toLocaleDateString('pt-BR') + ' ' + new Date().toLocaleTimeString('pt-BR'),
      concluidoEm: null,
      hashPdfFinal: null,
      signatarios: [
        { id: 'sig-' + Date.now(), nome: dados.trabalhadorNome || 'Colaborador', papel: 'Trabalhador Terceiro', cpf: dados.cpf || '000.000.000-00', status: 'pending', canal: dados.canalEntrega === 'whatsapp' ? 'WhatsApp' : 'E-mail', assinadoEm: null, selfieConferida: false }
      ],
      eventosTrilha: [
        { data: new Date().toLocaleDateString('pt-BR') + ' ' + new Date().toLocaleTimeString('pt-BR'), evento: 'Envelope gerado e link com token OTP disparado.' }
      ]
    };
    ENVELOPES_ASSINATURA.unshift(novoEnv);
    res.status(201).json({ sucesso: true, envelope: novoEnv });
  });

  // 10. NÓS EDGE & TELEMETRIA IOT DE CATRACAS (EDGE WORKSPACE)
  app.get('/api/terceiros/edge/nodes', (req, res) => {
    res.status(200).json({
      sucesso: true,
      total: NÓS_EDGE_IOT.length,
      nodes: NÓS_EDGE_IOT
    });
  });

  app.post('/api/terceiros/edge/flush-buffer', (req, res) => {
    const { id } = req.body;
    const node = NÓS_EDGE_IOT.find(n => n.id === id);
    if (node) {
      node.bufferLocalEventos = 0;
      node.health = 'online';
      node.healthLabel = 'Operação Normal (Sincronizado Manualmente)';
      node.healthTone = 'ok';
      node.ultimoHealthCode = 'SYNC_OK';
      node.ultimoPingMinutos = 0;
    }
    res.status(200).json({ sucesso: true, mensagem: `Buffer local do nó ${node ? node.nome : id} descarregado com sucesso no servidor central!`, node });
  });

  // 11. ANÁLISE DE RISCO FISCAL & ENCARGOS POR COMPETÊNCIA (FISCAL WORKSPACE)
  app.get('/api/terceiros/fiscal/competencias', (req, res) => {
    res.status(200).json({
      sucesso: true,
      total: RISCO_FISCAL_COMPETENCIAS.length,
      competencias: RISCO_FISCAL_COMPETENCIAS
    });
  });

  // 12. SIMULADOR DE POLÍTICAS AUTÔNOMAS DE IA (DECISION ENGINE SIMULATOR)
  app.post('/api/terceiros/politicas/simulador', (req, res) => {
    const f = req.body || {};
    const qualityAccepted = f.qualityAccepted !== false;
    const expectedSubjectMatched = f.expectedSubjectMatched !== false;
    const expectedDocumentTypeMatched = f.expectedDocumentTypeMatched !== false;
    const providerAvailable = f.providerAvailable !== false;
    const confidence = Number(f.confidence) || 96.5;
    const approvalThreshold = Number(f.approvalThreshold) || 90.0;
    const criticality = f.criticality || 'medium';
    const fraudRisk = f.fraudRisk || 'low';
    const extractionComplete = f.extractionComplete !== false;
    const evidenceConsistent = f.evidenceConsistent !== false;
    const policyMode = f.policyMode || 'active'; // 'active' ou 'shadow'

    let decisao = 'APROVADO';
    let motivo = 'Todas as regras impeditivas atendidas e confiança IA acima do limiar.';
    let tone = 'ok';
    let acaoSugerida = 'Liberar Credencial e Atualizar Acesso Físico';

    if (!qualityAccepted) {
      decisao = 'REJEITADO_QUALIDADE';
      motivo = 'Imagem com baixa resolução, ilegível ou corte que impede a leitura do CRM/CREA.';
      tone = 'bad';
      acaoSugerida = 'Solicitar reenvio em alta resolução para o fornecedor.';
    } else if (!expectedSubjectMatched) {
      decisao = 'REJEITADO_TITULARIDADE';
      motivo = 'Nome ou CPF do colaborador no documento diverge do cadastro oficial.';
      tone = 'bad';
      acaoSugerida = 'Bloquear homologação e acionar auditoria cadastral.';
    } else if (!expectedDocumentTypeMatched) {
      decisao = 'REJEITADO_TIPO';
      motivo = 'Tipo documental incorreto (ex.: enviado atestado comum em vez de ASO apto para função).';
      tone = 'bad';
      acaoSugerida = 'Recusar com justificativa técnica rastreável.';
    } else if (fraudRisk === 'high') {
      decisao = 'TRANSBORDO_RISCO_FRAUDE';
      motivo = 'Indícios de manipulação digital (metadados alterados ou fonte tipográfica divergente).';
      tone = 'warn';
      acaoSugerida = 'Encaminhar para perícia documental forense humana.';
    } else if (criticality === 'critical' || criticality === 'high') {
      if (confidence < approvalThreshold) {
        decisao = 'TRANSBORDO_MESA_HUMANA';
        motivo = `Score IA (${confidence}%) inferior ao limiar exigido (${approvalThreshold}%) para documentos de alta criticidade.`;
        tone = 'warn';
        acaoSugerida = 'Distribuir para fila de alçada de Engenharia/Medicina.';
      }
    } else if (policyMode === 'shadow') {
      decisao = 'DECISAO_SIMULADA_SHADOW';
      motivo = 'Política operando em modo Shadow (aprendizado assistido). Nenhuma ação real aplicada.';
      tone = 'neutral';
      acaoSugerida = 'Registrar parecer simulado no log de telemetria.';
    }

    res.status(200).json({
      sucesso: true,
      simulacao: {
        decisao,
        motivo,
        tone,
        acaoSugerida,
        scoreIa: confidence,
        limiarExigido: approvalThreshold,
        modoPolitica: policyMode,
        tempoDecisaoMs: 18,
        timestamp: new Date().toISOString()
      }
    });
  });

  // 13. SOLICITAÇÕES DE PRIVACIDADE DO APP DO TRABALHADOR (LGPD)
  app.get('/api/terceiros/trabalhadores-app/sessoes', (req, res) => {
    res.status(200).json({
      sucesso: true,
      totalPedidos: PEDIDOS_PRIVACIDADE_TRABALHADOR.length,
      pedidos: PEDIDOS_PRIVACIDADE_TRABALHADOR,
      totalSessoesMobileAtivas: 18,
      appUrl: 'https://plataforma-862346056504.southamerica-east1.run.app/app-terceiro'
    });
  });
}

module.exports = { registrarRotasAvd };
