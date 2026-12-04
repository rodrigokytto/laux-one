/**
 * @laux-one/vision-engine — Tipagens Centrais de Visão Computacional,
 * Câmeras RTSP, Auditoria de Segurança, LPR e REP-P Homologado.
 */

export type StatusCamera = 'ONLINE' | 'OFFLINE' | 'ANALISANDO' | 'ERRO';

export interface CameraStreamInfo {
  id: string;
  codigo: string;
  nome: string;
  localizacao: string;
  setor: string;
  rtspUrl: string;
  ip?: string;
  porta: number;
  status: StatusCamera;
  resolucao: string;
  fps: number;
  latenciaMs: number;
  hasPreview: boolean;
  previewUrl: string;
  coordenadaX: number; // Porcentagem 0-100 na planta técnica
  coordenadaY: number; // Porcentagem 0-100 na planta técnica
  anguloVisao: number; // Ângulo de rotação em graus (0-360°)
  aberturaFov: number; // Ângulo de abertura do feixe (30-120°)
  alcanceMetros: number; // Alcance útil em metros (5-60m)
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

export type TipoNormaRegulamentadora = 'NR-10' | 'NR-12' | 'NR-35' | 'NR-18' | 'GERAL';

export type TipoEPI = 
  | 'capacete'
  | 'capacete_jugular'
  | 'oculos_protecao'
  | 'colete_refletivo'
  | 'botina_bico_aco'
  | 'protetor_auricular'
  | 'cinto_paraquedista'
  | 'talabarte_duplo'
  | 'luva_alta_tensao'
  | 'vestimenta_antichama';

export interface NormalizedBox {
  x: number; // 0..1
  y: number; // 0..1
  width: number; // 0..1
  height: number; // 0..1
}

export interface InfracaoEPI {
  tipoEpi: TipoEPI;
  norma: TipoNormaRegulamentadora;
  confianca: number;
  boundingBox: NormalizedBox;
  motivo: string;
  severidade: 'ALERTA' | 'CRITICA';
}

export interface PessoaAuditada {
  id: string;
  nome?: string;
  matricula?: string;
  empresa?: string;
  funcao?: string;
  confiancaIdentificacao: number;
  boundingBox: NormalizedBox;
  statusConformidade: 'CONFORME' | 'VIOLACAO' | 'PARCIAL' | 'NAO_AVALIAVEL';
  episIdentificados: TipoEPI[];
  episAusentes: TipoEPI[];
  infracoes: InfracaoEPI[];
}

export interface ResultadoAuditoriaEPI {
  cameraId: string;
  timestamp: string;
  totalPessoas: number;
  totalConformes: number;
  totalInfracoes: number;
  taxaConformidadePct: number;
  pessoas: PessoaAuditada[];
}

export interface EventoPlacaLPR {
  id: string;
  cameraId: string;
  placa: string; // Formato Mercosul (ABC1D23) ou antigo (ABC1234)
  isMercosul: boolean;
  confianca: number;
  tipoVeiculo: 'CAMINHAO' | 'CARRETA' | 'UTILITARIO' | 'VAN' | 'AUTOMOVEL';
  transportadora?: string;
  statusAutorizacao: 'AUTORIZADO' | 'NAO_AUTORIZADO' | 'LISTA_NEGRA' | 'DOCA_PENDENTE';
  manifestoCarga?: string;
  docaDesignada?: string;
  fotoEvidenciaUrl?: string;
  timestamp: string;
}

export interface BuchaObstrucaoEquipamento {
  id: string;
  tagEquipamento: string;
  nomeEquipamento: string;
  setor: string;
  cameraCodigo: string;
  status: 'NORMAL' | 'PRE_ALERTA' | 'OBSTRUCAO_CRITICA' | 'PARADA';
  nivelAcumuloPct: number; // 0 a 100%
  riscoEjecaoPct: number; // 0 a 100%
  vazaoEstimadaTph: number;
  roiChute: NormalizedBox;
  roiEjecao: NormalizedBox;
  ultimoAlertaEm?: string;
}

export interface LivenessProofResult {
  livenessAprovado: boolean;
  score3D: number; // 0..1
  antiSpoofingScore: number; // 0..1
  desafioExecutado: 'PISCAR_OLHOS' | 'SORRISO' | 'ROTACAO_CABECA' | 'FLASH_PASSIVO';
  embedding128d?: number[];
  matchGaleria?: {
    colaboradorId: string;
    nome: string;
    matricula: string;
    similaridade: number; // 0..1
  };
}

export interface RegistroPontoPortaria671 {
  nsr: number; // Número Sequencial de Registro (9 dígitos)
  tipoRegistro: 'ENTRADA' | 'SAIDA_ALMOCO' | 'RETORNO_ALMOCO' | 'SAIDA';
  dataHora: Date;
  colaboradorCpf: string;
  colaboradorNome: string;
  colaboradorMatricula: string;
  cercaVirtualId: string;
  latitude: number;
  longitude: number;
  distanciaCercaMetros: number;
  dentroDoRaio: boolean;
  livenessScore: number;
  hashRegistroSha256: string;
  assinaturaDigitalIcp?: string;
}

export interface WahaNotificacaoEnvio {
  numeroDestino: string;
  mensagem: string;
  imagemUrl?: string;
  imagemBase64?: string;
  legenda?: string;
  prioridade: 'ALTA' | 'NORMAL';
}
