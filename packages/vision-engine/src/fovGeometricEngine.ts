/**
 * fovGeometricEngine.ts — Motor Geométrico de Cones de Visão (Field of View)
 * e Cobertura Espacial de Câmeras em Planta Técnica.
 */

export interface ConeVisaoGeometria {
  verticeX: number; // 0..100 (%)
  verticeY: number; // 0..100 (%)
  anguloCentralGraus: number; // 0..360°
  aberturaGraus: number; // 30..120°
  alcancePercentual: number; // 5..50% da largura da planta
}

export interface PontoPlanta {
  x: number; // 0..100 (%)
  y: number; // 0..100 (%)
}

export class FovGeometricEngine {
  /**
   * Converte graus para radianos
   */
  private static degToRad(deg: number): number {
    return (deg * Math.PI) / 180;
  }

  /**
   * Normaliza um ângulo para o intervalo [0, 360)
   */
  private static normalizarAngulo(deg: number): number {
    let a = deg % 360;
    if (a < 0) a += 360;
    return a;
  }

  /**
   * Gera os vértices de um cone de visão para renderização em SVG ou Canvas
   */
  public static calcularPoligonoCone(cone: ConeVisaoGeometria, segmentos = 16): PontoPlanta[] {
    const pontos: PontoPlanta[] = [{ x: cone.verticeX, y: cone.verticeY }];

    const anguloInicio = cone.anguloCentralGraus - cone.aberturaGraus / 2;
    const anguloFim = cone.anguloCentralGraus + cone.aberturaGraus / 2;
    const passo = (anguloFim - anguloInicio) / segmentos;

    for (let i = 0; i <= segmentos; i++) {
      const anguloAtual = anguloInicio + i * passo;
      const rad = this.degToRad(anguloAtual);
      const px = cone.verticeX + cone.alcancePercentual * Math.cos(rad);
      const py = cone.verticeY + cone.alcancePercentual * Math.sin(rad);
      pontos.push({ x: px, y: py });
    }

    return pontos;
  }

  /**
   * Gera o path SVG compatível com Tailwind e HTML nativo
   */
  public static gerarSvgPathCone(cone: ConeVisaoGeometria): string {
    const pontos = this.calcularPoligonoCone(cone);
    if (pontos.length === 0) return '';
    const d = pontos.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(' ');
    return `${d} Z`;
  }

  /**
   * Testa se um ponto específico (ex: colaborador ou veículo) está dentro da cobertura da câmera
   */
  public static isPontoNoCone(ponto: PontoPlanta, cone: ConeVisaoGeometria): boolean {
    const dx = ponto.x - cone.verticeX;
    const dy = ponto.y - cone.verticeY;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist > cone.alcancePercentual) {
      return false;
    }

    let anguloPonto = (Math.atan2(dy, dx) * 180) / Math.PI;
    anguloPonto = this.normalizarAngulo(anguloPonto);

    const anguloMin = this.normalizarAngulo(cone.anguloCentralGraus - cone.aberturaGraus / 2);
    const anguloMax = this.normalizarAngulo(cone.anguloCentralGraus + cone.aberturaGraus / 2);

    if (anguloMin <= anguloMax) {
      return anguloPonto >= anguloMin && anguloPonto <= anguloMax;
    } else {
      // Cruzou o 0° / 360°
      return anguloPonto >= anguloMin || anguloPonto <= anguloMax;
    }
  }
}
