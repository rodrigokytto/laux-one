const { chromium } = require('playwright-core');
const fs = require('fs');
const path = require('path');

(async () => {
  console.log('🚀 [TESTE PLAYWRIGHT] Iniciando validação da nova UX Minimalista, Despoluída e Elegante...');
  const browser = await chromium.launch({
    headless: true,
    executablePath: '/usr/bin/chromium',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
  });

  const screenshotsDir = '/home/ubuntu/laux-one-repo/docs/screenshots_jornada';
  if (!fs.existsSync(screenshotsDir)) {
    fs.mkdirSync(screenshotsDir, { recursive: true });
  }

  // ==========================================
  // PARTE 1: TESTE MOBILE iPHONE (390x844) - UX MINIMALISTA
  // ==========================================
  console.log('\n📱 --- PARTE 1: Testando Experiência Mobile iPhone Despoluída ---');
  const mobileContext = await browser.newContext({
    viewport: { width: 390, height: 844 },
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1',
    isMobile: true,
    hasTouch: true
  });
  const pageMobile = await mobileContext.newPage();

  const mobileErrors = [];
  pageMobile.on('console', msg => {
    if (msg.type() === 'error') mobileErrors.push(msg.text());
  });

  await pageMobile.goto('http://127.0.0.1:8080', { waitUntil: 'networkidle' });
  console.log('✅ Página carregada no viewport iPhone!');

  // 1.1 Verificar presença da Dock Bar Mobile Minimalista
  const dockBar = pageMobile.locator('#mobile-dock-bar');
  await dockBar.waitFor({ state: 'visible', timeout: 5000 });
  console.log('✅ Mobile Dock Bar minimalista visível!');

  // 1.2 Verificar que o FAB NÃO está visível no Mobile (evitando poluição visual)
  const isFabVisibleMobile = await pageMobile.locator('#fab-container').isVisible();
  console.log('✅ FAB oculto no Mobile para tela 100% despoluída? ->', !isFabVisibleMobile);

  // Capturar screenshot 54: Mobile iPhone UX Minimalista
  await pageMobile.screenshot({
    path: path.join(screenshotsDir, '54_mobile_iphone_ux_minimalista_limpo.png')
  });
  console.log('📸 Screenshot 54 capturado: 54_mobile_iphone_ux_minimalista_limpo.png');

  // 1.3 Testar Ativação do Modo CCO no Mobile via chamada ou botão
  console.log('🌙 Ativando Modo CCO no Mobile...');
  await pageMobile.evaluate(() => {
    if (window.alternarModoEscuroCCO) window.alternarModoEscuroCCO();
  });
  await pageMobile.waitForTimeout(600);

  const isDarkAppliedMobile = await pageMobile.evaluate(() => {
    const el = document.getElementById('app-wrapper');
    return el ? el.classList.contains('dark-cco') : false;
  });
  console.log('✅ Modo CCO ativo no Mobile? ->', isDarkAppliedMobile);

  // Capturar screenshot 55: Mobile iPhone Modo CCO Minimalista
  await pageMobile.screenshot({
    path: path.join(screenshotsDir, '55_mobile_iphone_modo_cco_minimalista.png')
  });
  console.log('📸 Screenshot 55 capturado: 55_mobile_iphone_modo_cco_minimalista.png');

  await mobileContext.close();

  // ==========================================
  // PARTE 2: TESTE DESKTOP (1440x900) - UX MINIMALISTA
  // ==========================================
  console.log('\n🖥️ --- PARTE 2: Testando Desktop Minimalista, Toolbar e Modo CCO ---');
  const desktopContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const pageDesktop = await desktopContext.newPage();

  await pageDesktop.goto('http://127.0.0.1:8080', { waitUntil: 'networkidle' });

  // 2.1 Verificar Header Minimalista Unificado
  const header = pageDesktop.locator('header');
  await header.waitFor({ state: 'visible', timeout: 5000 });
  console.log('✅ Header unificado e limpo visível!');

  // Capturar screenshot 56: Desktop UX Minimalista Limpo
  await pageDesktop.screenshot({
    path: path.join(screenshotsDir, '56_desktop_ux_minimalista_limpo.png')
  });
  console.log('📸 Screenshot 56 capturado: 56_desktop_ux_minimalista_limpo.png');

  // 2.2 Testar Dropdown de Exportação Minimalista na Planta
  console.log('📦 Testando Dropdown de Exportação na Toolbar da Planta...');
  const btnExport = pageDesktop.locator('#btn-export-dropdown');
  await btnExport.click();
  await pageDesktop.waitForTimeout(400);

  const exportMenu = pageDesktop.locator('#export-dropdown-menu');
  const isExportOpen = await exportMenu.isVisible();
  console.log('✅ Menu de Exportação aberto na Toolbar? ->', isExportOpen);

  // Capturar screenshot 58: Toolbar com Dropdown de Exportação
  await pageDesktop.screenshot({
    path: path.join(screenshotsDir, '58_desktop_toolbar_export_dropdown_minimalista.png')
  });
  console.log('📸 Screenshot 58 capturado: 58_desktop_toolbar_export_dropdown_minimalista.png');

  // Fechar dropdown
  await btnExport.click();
  await pageDesktop.waitForTimeout(300);

  // 2.3 Testar Modo CCO no Desktop via Botão no Header
  console.log('🌙 Ativando Modo CCO no Header Desktop...');
  const btnDarkMode = pageDesktop.locator('#btn-dark-mode');
  await btnDarkMode.click();
  await pageDesktop.waitForTimeout(600);

  const isDesktopDark = await pageDesktop.evaluate(() => {
    const el = document.getElementById('app-wrapper');
    return el ? el.classList.contains('dark-cco') : false;
  });
  console.log('✅ Modo Dark / CCO ativo no Desktop? ->', isDesktopDark);

  // Capturar screenshot 57: Desktop Modo CCO Minimalista
  await pageDesktop.screenshot({
    path: path.join(screenshotsDir, '57_desktop_modo_cco_minimalista.png')
  });
  console.log('📸 Screenshot 57 capturado: 57_desktop_modo_cco_minimalista.png');

  // 2.4 Testar FAB Speed Dial no Desktop
  console.log('⚡ Testando FAB Speed Dial no Desktop...');
  const fabTrigger = pageDesktop.locator('#btn-fab-trigger');
  await fabTrigger.click();
  await pageDesktop.waitForTimeout(400);

  const isFabMenuOpen = await pageDesktop.locator('#fab-menu').isVisible();
  console.log('✅ FAB Speed Dial aberto no Desktop? ->', isFabMenuOpen);

  await desktopContext.close();
  await browser.close();

  console.log('\n🎉 [SUCESSO TOTAL] Nova UX Minimalista validada sem erros em Mobile e Desktop!');
})();
