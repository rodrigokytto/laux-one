/**
 * epiAuditEngine.ts — Motor de Auditoria Regulatória de EPIs (NR-10, NR-12, NR-35)
 * por Visão Computacional.
 */

import {
  InfracaoEPI,
  PessoaAuditada,
  ResultadoAuditoriaEPI,
  TipoEPI,
  TipoNormaRegulamentadora,
} from './types.js';

export interface RegraAuditEPI {
  id: string;
  nome: string;
  norma: TipoNormaRegulamentadora;
  episObrigatorios: TipoEPI[];
  descricao: string;
  severidadePadrao: 'ALERTA' | 'CRITICA';
}

export const REGRAS_REGULAMENTARES_NR: Record<string, RegraAuditEPI> = {
  'NR10_ELETRICA': {
    id: 'NR10_ELETRICA',
    nome: 'NR-10 · Instalações e Serviços em Eletricidade (Subestação)',
    norma: 'NR-10',
    episObrigatorios: ['capacete', 'oculos_protecao', 'botina_bico_aco', 'luva_alta_tensao', 'vestimenta_antichama'],
    descricao: 'Obrigatoriedade de capacete classe B, luvas de borracha isolante e vestimenta ATPV antichama para intervenção em painéis e subestações.',
    severidadePadrao: 'CRITICA',
  },
  'NR12_MAQUINAS': {
    id: 'NR12_MAQUINAS',
    nome: 'NR-12 · Máquinas e Equipamentos (Corte de Perfis & Montagem)',
    norma: 'NR-12',
    episObrigatorios: ['capacete', 'oculos_protecao', 'protetor_auricular', 'botina_bico_aco'],
    descricao: 'Obrigatoriedade de óculos de policarbonato anti-impacto e proteção auditiva durante operação de serras circulares, esmerilhadeiras e corte de alumínio.',
    severidadePadrao: 'ALERTA',
  },
  'NR35_ALTURA': {
    id: 'NR35_ALTURA',
    nome: 'NR-35 · Trabalho em Altura (Testeiras & Mezaninos > 2,00m)',
    norma: 'NR-35',
    episObrigatorios: ['capacete_jugular', 'cinto_paraquedista', 'talabarte_duplo', 'botina_bico_aco'],
    descricao: 'Obrigatoriedade de capacete com fita jugular ajustada e cinto de segurança tipo paraquedista engatado em linha de vida homologada com ART.',
    severidadePadrao: 'CRITICA',
  },
  'CANTEIRO_GERAL': {
    id: 'CANTEIRO_GERAL',
    nome: 'NR-18 · Canteiro de Obras & Montagem de Pavilhões',
    norma: 'NR-18',
    episObrigatorios: ['capacete', 'colete_refletivo', 'botina_bico_aco'],
    descricao: 'Exigência mínima permanente de circulação no canteiro para qualquer montador, técnico ou visitante.',
    severidadePadrao: 'ALERTA',
  },
};

export class EpiAuditEngine {
  /**
   * Avalia conformidade dos EPIs detectados para uma pessoa de acordo com o setor
   */
  public static avaliarPessoa(
    pessoaRaw: {
      id: string;
      nome?: string;
      matricula?: string;
      setor: string;
      tipoTrabalho?: 'ELETRICA' | 'MAQUINAS' | 'ALTURA' | 'CANTEIRO_GERAL';
      episDetectados: TipoEPI[];
      confiancaIA: number;
      box: { x: number; y: number; width: number; height: number };
    }
  ): PessoaAuditada {
    const regraChave = 
      pessoaRaw.tipoTrabalho === 'ELETRICA' ? 'NR10_ELETRICA' :
      pessoaRaw.tipoTrabalho === 'ALTURA' ? 'NR35_ALTURA' :
      pessoaRaw.tipoTrabalho === 'MAQUINAS' ? 'NR12_MAQUINAS' : 'CANTEIRO_GERAL';

    const regra = REGRAS_REGULAMENTARES_NR[regraChave] || REGRAS_REGULAMENTARES_NR['CANTEIRO_GERAL'];
    const episPresentes = new Set<TipoEPI>(pessoaRaw.episDetectados);
    const infracoes: InfracaoEPI[] = [];
    const episAusentes: TipoEPI[] = [];

    for (const epiObrigatorio of regra.episObrigatorios) {
      // Se for capacete_jugular, aceita capacete comum se for nível geral
      const presente = episPresentes.has(epiObrigatorio) || 
        (epiObrigatorio === 'capacete' && episPresentes.has('capacete_jugular'));

      if (!presente) {
        episAusentes.push(epiObrigatorio);
        infracoes.push({
          tipoEpi: epiObrigatorio,
          norma: regra.norma,
          confianca: pessoaRaw.confiancaIA,
          boundingBox: pessoaRaw.box,
          motivo: `Ausência de ${epiObrigatorio.replace(/_/g, ' ')} em desacordo com a ${regra.nome}.`,
          severidade: regra.severidadePadrao,
        });
      }
    }

    const statusConformidade = infracoes.length === 0 ? 'CONFORME' : 'VIOLACAO';

    return {
      id: pessoaRaw.id,
      nome: pessoaRaw.nome,
      matricula: pessoaRaw.matricula,
      confiancaIdentificacao: pessoaRaw.confiancaIA,
      boundingBox: pessoaRaw.box,
      statusConformidade,
      episIdentificados: pessoaRaw.episDetectados,
      episAusentes,
      infracoes,
    };
  }

  /**
   * Executa auditoria agregada para múltiplos operadores em um frame de câmera
   */
  public static auditarFrame(
    cameraId: string,
    operadores: Parameters<typeof EpiAuditEngine.avaliarPessoa>[0][]
  ): ResultadoAuditoriaEPI {
    const pessoas = operadores.map(op => this.avaliarPessoa(op));
    const totalPessoas = pessoas.length;
    const totalConformes = pessoas.filter(p => p.statusConformidade === 'CONFORME').length;
    const totalInfracoes = pessoas.reduce((acc, p) => acc + p.infracoes.length, 0);
    const taxaConformidadePct = totalPessoas > 0 ? (totalConformes / totalPessoas) * 100 : 100.0;

    return {
      cameraId,
      timestamp: new Date().toISOString(),
      totalPessoas,
      totalConformes,
      totalInfracoes,
      taxaConformidadePct: Math.round(taxaConformidadePct * 10) / 10,
      pessoas,
    };
  }
}
