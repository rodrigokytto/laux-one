import { NextRequest, NextResponse } from 'next/server';
import { sicrediClient, WebhookSicrediPayload } from '@/lib/sicredi/client';

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get('x-sicredi-signature') || '';

    // Validação de segurança em ambiente produtivo
    if (process.env.NODE_ENV === 'production' && !sicrediClient.validarAssinaturaWebhook(rawBody, signature)) {
      console.warn('[Webhook Sicredi] Assinatura inválida recebida:', signature);
      return NextResponse.json({ erro: 'Assinatura inválida' }, { status: 401 });
    }

    const payload: WebhookSicrediPayload = JSON.parse(rawBody);

    console.info(`[Webhook Sicredi] Liquidação recebida para ref: ${payload.seuNumero}, Valor: R$ ${payload.valor}`);

    // Exemplo de baixa automática de faturas no sistema
    // Atualiza status do lote no Pavilhão Hub EV ou da montagem LX BR
    let tipoOperacao = 'OUTROS';
    if (payload.seuNumero.includes('ILHA-01') || payload.seuNumero.includes('LOT-ILHA')) {
      tipoOperacao = 'LOTE_PAVILHAO_ILHA_01_MASTER';
    } else if (payload.seuNumero.includes('EST-LXBR')) {
      tipoOperacao = 'ESTANDE_PERSONALIZADO_LXBR';
    } else if (payload.seuNumero.includes('EST-FACIL')) {
      tipoOperacao = 'ESTANDE_MODULAR_FACIL';
    }

    return NextResponse.json({
      processado: true,
      seuNumero: payload.seuNumero,
      tipoOperacao,
      status: 'PAGO_CONCILIADO',
      timestamp: new Date().toISOString()
    }, { status: 200 });

  } catch (error: any) {
    console.error('[Webhook Sicredi] Erro ao processar:', error);
    return NextResponse.json({ erro: 'Falha interna no processamento do webhook', detalhes: error?.message }, { status: 500 });
  }
}
