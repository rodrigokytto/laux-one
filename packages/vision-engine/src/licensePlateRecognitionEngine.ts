/**
 * licensePlateRecognitionEngine.ts — Motor de Reconhecimento Óptico de Placas Veiculares (LPR/ANPR)
 * com Suporte a Padrão Mercosul e Tradicional Brasileiro.
 */

import { EventoPlacaLPR } from './types.js';

export const REGEX_PLACA_MERCOSUL = /^[A-Z]{3}[0-9][A-Z0-9][0-9]{2}$/;
export const REGEX_PLACA_ANTIGA = /^[A-Z]{3}[0-9]{4}$/;

export interface ManifestoLogistico {
  placa: string;
  transportadora: string;
  motoristaNome: string;
  motoristaCpf: string;
  docaAutorizada: string;
  cargaDescricao: string;
  dataPrevista: string;
  liberadoEntrada: boolean;
}

export class LicensePlateRecognitionEngine {
  /**
   * Normaliza caracteres da placa eliminando hífens, espaços e caracteres especiais
   */
  public static normalizarPlaca(placaBruta: string): string {
    return placaBruta.toUpperCase().replace(/[^A-Z0-9]/g, '');
  }

  /**
   * Valida se a sequência atende ao padrão Mercosul ou antigo do Brasil
   */
  public static validarFormato(placa: string): { valido: boolean; isMercosul: boolean } {
    const limpa = this.normalizarPlaca(placa);
    if (REGEX_PLACA_MERCOSUL.test(limpa)) {
      return { valido: true, isMercosul: true };
    }
    if (REGEX_PLACA_ANTIGA.test(limpa)) {
      return { valido: true, isMercosul: false };
    }
    return { valido: false, isMercosul: false };
  }

  /**
   * Formata a placa para exibição amigável (ex: ABC-1234 ou ABC1D23)
   */
  public static formatarExibicao(placa: string): string {
    const { valido, isMercosul } = this.validarFormato(placa);
    const limpa = this.normalizarPlaca(placa);
    if (!valido) return placa;
    if (isMercosul) return limpa; // Padrão Mercosul é grafado sem hífen
    return `${limpa.slice(0, 3)}-${limpa.slice(3)}`;
  }

  /**
   * Audita uma captura veicular confrontando com os manifestos de carga
   */
  public static processarLeitura(
    cameraId: string,
    placaLida: string,
    confiancaOcr: number,
    tipoVeiculo: EventoPlacaLPR['tipoVeiculo'],
    manifestosHoje: ManifestoLogistico[],
    fotoEvidenciaUrl?: string
  ): EventoPlacaLPR {
    const limpa = this.normalizarPlaca(placaLida);
    const { valido, isMercosul } = this.validarFormato(limpa);

    const manifesto = manifestosHoje.find(m => this.normalizarPlaca(m.placa) === limpa);

    let statusAutorizacao: EventoPlacaLPR['statusAutorizacao'] = 'NAO_AUTORIZADO';
    if (manifesto) {
      statusAutorizacao = manifesto.liberadoEntrada ? 'AUTORIZADO' : 'DOCA_PENDENTE';
    }

    return {
      id: `LPR-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      cameraId,
      placa: this.formatarExibicao(limpa),
      isMercosul,
      confianca: confiancaOcr,
      tipoVeiculo,
      transportadora: manifesto?.transportadora || 'Não cadastrada',
      statusAutorizacao,
      manifestoCarga: manifesto ? `${manifesto.cargaDescricao} (Motorista: ${manifesto.motoristaNome})` : undefined,
      docaDesignada: manifesto?.docaAutorizada || 'Aguardando Liberação de Doca',
      fotoEvidenciaUrl,
      timestamp: new Date().toISOString(),
    };
  }
}
