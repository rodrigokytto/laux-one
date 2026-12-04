const { chromium } = require('playwright-core');
const fs = require('fs');
const path = require('path');

(async () => {
  console.log('🚀 [TESTE PLAYWRIGHT] Iniciando bateria de testes da Central de Compliance & Simulador...');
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
    if (resp.status() >= 400 && !resp.url().includes('favicon')) {
      networkErrors.push(`${resp.status()} - ${resp.url()}`);
    }
  });

  const url = 'http://localhost:8080';
  console.log(`🌐 Navegando para ${url}...`);
  await page.goto(url, { waitUntil: 'networkidle' });

  // 1. Validar Botão Topbar Central de Compliance & Dossiês
  console.log('1️⃣ Testando Botão no Topbar: Central de Laudos & Dossiês...');
  const btnTopbar = page.locator('#btn-topbar-hub-compliance');
  await btnTopbar.waitFor({ state: 'visible', timeout: 5000 });
  await btnTopbar.click();

  // 2. Validar Abertura do Modal de Compliance Master
  console.log('2️⃣ Validando Abertura do Modal de Compliance Master...');
  const modalCompliance = page.locator('#modal-hub-compliance-executivo');
  await modalCompliance.waitFor({ state: 'visible', timeout: 5000 });

  // Capturar Screenshot do Modal de Compliance
  const dirScreenshots = '/home/ubuntu/laux-one-repo/docs/screenshots_jornada';
  if (!fs.existsSync(dirScreenshots)) fs.mkdirSync(dirScreenshots, { recursive: true });

  await page.screenshot({ path: path.join(dirScreenshots, '45_modal_central_compliance_dossies.png') });
  console.log('📸 Screenshot capturado: 45_modal_central_compliance_dossies.png');

  // 3. Testar Visualização de Prévia de Documento (Dossiê Master)
  console.log('3️⃣ Testando acionamento de Prévia do Dossiê Executivo Master...');
  const btnPrevia = page.locator('#modal-hub-compliance-executivo button:has-text("Prévia")').first();
  await btnPrevia.click();

  const previewContainer = page.locator('#hub-doc-preview-container');
  await previewContainer.waitFor({ state: 'visible', timeout: 5000 });
  await page.waitForTimeout(1000);

  await page.screenshot({ path: path.join(dirScreenshots, '46_previa_dossie_executivo_master_iframe.png') });
  console.log('📸 Screenshot capturado: 46_previa_dossie_executivo_master_iframe.png');

  // Fechar o Modal
  const btnFecharModal = page.locator('#modal-hub-compliance-executivo button:has-text("Fechar Central")');
  await btnFecharModal.click();
  await modalCompliance.waitFor({ state: 'hidden', timeout: 5000 });
  console.log('✅ Modal fechado com sucesso.');

  // 4. Navegar para Multiportaria & Testar Simulador com Feedback Rico
  console.log('4️⃣ Navegando para Multiportaria & Catracas...');
  await page.evaluate(() => navegar('multiportaria'));
  await page.waitForTimeout(800);

  console.log('5️⃣ Executando Teste Rápido de Passagem (Marcio Ribeiro - Apto)...');
  const btnCenario1 = page.locator('button:has-text("Marcio Ribeiro (NR-10 & ASO Apto)")');
  await btnCenario1.click();
  await page.waitForTimeout(1000);

  // Verificar se o card rico de telemetria do trabalhador apareceu
  const cardTrab = page.locator('#visor-catraca-card-trabalhador');
  await cardTrab.waitFor({ state: 'visible', timeout: 5000 });

  await page.screenshot({ path: path.join(dirScreenshots, '47_simulador_catraca_feedback_enriquecido.png') });
  console.log('📸 Screenshot capturado: 47_simulador_catraca_feedback_enriquecido.png');

  // 5. Testar Cenário de Bloqueio SST (Lucas Fagundes - ASO Vencido)
  console.log('6️⃣ Executando Teste Rápido de Bloqueio SST (Lucas Fagundes)...');
  const btnCenario2 = page.locator('button:has-text("Lucas Fagundes (ASO Vencido)")');
  await btnCenario2.click();
  await page.waitForTimeout(1000);

  await page.screenshot({ path: path.join(dirScreenshots, '48_simulador_catraca_bloqueio_sst_realtime.png') });
  console.log('📸 Screenshot capturado: 48_simulador_catraca_bloqueio_sst_realtime.png');

  // 6. Testar Abertura do Menu Lateral para Central de Laudos & PDFs
  console.log('7️⃣ Testando link do Menu Lateral para Central de Laudos & PDFs...');
  const linkMenu = page.locator('#link-hub-compliance-menu');
  await linkMenu.click();
  await modalCompliance.waitFor({ state: 'visible', timeout: 5000 });
  console.log('✅ Link do menu lateral abriu a Central com sucesso.');

  await browser.close();

  console.log('====================================================');
  console.log(`📊 TOTAL ERROS DE CONSOLE: ${consoleErrors.length}`);
  if (consoleErrors.length > 0) {
    console.error('Erros no console:', consoleErrors);
  }
  console.log(`📊 TOTAL ERROS DE REDE: ${networkErrors.length}`);
  if (networkErrors.length > 0) {
    console.error('Erros de rede:', networkErrors);
  }
  console.log('====================================================');

  if (consoleErrors.length === 0 && networkErrors.length === 0) {
    console.log('🎉 TODOS OS TESTES PASSARAM COM 100% DE SUCESSO (0 ERROS)!');
    process.exit(0);
  } else {
    process.exit(1);
  }
})();
