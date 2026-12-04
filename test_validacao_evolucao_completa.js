const { chromium } = require('playwright-core');
const fs = require('fs');
const path = require('path');

(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath: '/usr/bin/chromium',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
  });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  const consoleErrors = [];
  const networkErrors = [];

  page.on('console', msg => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });

  page.on('response', resp => {
    if (resp.status() >= 400) {
      networkErrors.push(`${resp.status()} ${resp.url()}`);
    }
  });

  // Dialog auto-accept
  page.on('dialog', async dialog => {
    console.log(`[DIALOG ${dialog.type()}]:`, dialog.message().substring(0, 100));
    await dialog.accept();
  });

  console.log('1. Navegando para http://localhost:8080...');
  await page.goto('http://localhost:8080', { waitUntil: 'networkidle' });

  // 1. Validar Multiportaria
  console.log('2. Testando Aba Multiportaria & 4 Gate Sites...');
  await page.evaluate(() => navegar('multiportaria'));
  await page.waitForSelector('#grid-portarias-sites .p-4', { timeout: 10000 });

  // Screenshot Multiportaria
  await page.screenshot({ path: '/home/ubuntu/laux-one-repo/docs/screenshots_jornada/37_multiportaria_4gates_operacional.png' });

  // Testar Liberação Manual Gate 01
  console.log('3. Testando Liberação Manual no Gate 01...');
  await page.click('#grid-portarias-sites button:has-text("Liberar")');
  await page.waitForSelector('#modal-liberacao-manual-gate:not(.hidden)', { timeout: 5000 });
  await page.screenshot({ path: '/home/ubuntu/laux-one-repo/docs/screenshots_jornada/38_modal_liberacao_manual_gate.png' });
  await page.click('#modal-liberacao-manual-gate button:has-text("Confirmar Liberação")');
  await page.waitForTimeout(1000);

  // 4. Validar Ponto REP-P
  console.log('4. Testando PontoClick REP-P...');
  await page.evaluate(() => navegar('ponto'));
  await page.waitForTimeout(1000);
  await page.screenshot({ path: '/home/ubuntu/laux-one-repo/docs/screenshots_jornada/39_pontoclick_rep_p_espelho.png' });

  console.log('5. Abrindo Scanner Facial REP-P...');
  await page.click('#btn-bater-ponto-ultra');
  await page.waitForSelector('#modal-ponto:not(.hidden)', { timeout: 5000 });
  await page.screenshot({ path: '/home/ubuntu/laux-one-repo/docs/screenshots_jornada/40_modal_scanner_facial_ponto.png' });

  console.log('6. Confirmando Registro de Ponto REP-P...');
  await page.click('#btn-confirmar-ponto-modal');
  await page.waitForSelector('#modal-comprovante-ponto:not(.hidden)', { timeout: 10000 });
  await page.screenshot({ path: '/home/ubuntu/laux-one-repo/docs/screenshots_jornada/41_modal_comprovante_trabalhador_repp.png' });
  await page.click('#modal-comprovante-ponto button:has-text("Concluir")');
  await page.waitForTimeout(500);

  // 7. Validar Barramento de Eventos Internos
  console.log('7. Testando Barramento de Eventos Internos...');
  await page.evaluate(() => navegar('eventos_sync'));
  await page.waitForTimeout(1000);
  await page.screenshot({ path: '/home/ubuntu/laux-one-repo/docs/screenshots_jornada/42_barramento_eventos_sync_metricas.png' });

  console.log('8. Testando Filtros de Tópico do Barramento...');
  await page.click('#btn-filtro-evt-ponto');
  await page.waitForTimeout(500);
  await page.click('#btn-filtro-evt-todos');
  await page.waitForTimeout(500);

  // 9. Validar Sub-Aba de Evidências Seguras
  console.log('9. Testando Armazenamento Seguro de Evidências no Ultra...');
  await page.evaluate(() => navegar('camera_map'));
  await page.waitForTimeout(1000);
  await page.click('#btn-subaba-evidencias');
  await page.waitForTimeout(1000);
  await page.screenshot({ path: '/home/ubuntu/laux-one-repo/docs/screenshots_jornada/43_evidence_store_criptografico.png' });

  // 10. Testar Download Dossiê Master PDF
  console.log('10. Validando endpoint do Dossiê Master PDF...');
  const resPdf = await page.request.get('http://localhost:8080/api/relatorios/dossie-executivo-master-pdf');
  console.log('Status Dossiê Master PDF:', resPdf.status());
  console.log('Content-Type:', resPdf.headers()['content-type']);
  const pdfBuf = await resPdf.body();
  console.log('Tamanho Buffer PDF:', pdfBuf.length, 'bytes');

  console.log('\n======================================================');
  console.log('RESULTADO FINAL DA VALIDAÇÃO AUTOMATIZADA:');
  console.log('Total Erros de Console:', consoleErrors.length);
  if (consoleErrors.length > 0) console.log('Erros:', consoleErrors);
  console.log('Total Erros de Rede (HTTP >= 400):', networkErrors.length);
  if (networkErrors.length > 0) console.log('Erros de Rede:', networkErrors);
  console.log('======================================================\n');

  await browser.close();

  if (consoleErrors.length === 0 && networkErrors.length === 0 && resPdf.status() === 200) {
    console.log('🏆 100% DE SUCESSO: ZERO ERROS DE CONSOLE, ZERO ERROS DE REDE E TODOS OS RECURSOS HOMOLOGADOS!');
    process.exit(0);
  } else {
    console.error('Falhas detectadas');
    process.exit(1);
  }
})();
