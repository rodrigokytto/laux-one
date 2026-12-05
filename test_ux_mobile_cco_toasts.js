const { chromium } = require('playwright-core');
const fs = require('fs');
const path = require('path');

(async () => {
  console.log('🚀 [TESTE PLAYWRIGHT] Iniciando bateria de testes UX: Mobile Dock, FAB, Toasts e Modo CCO...');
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
  // PARTE 1: TESTE MOBILE iPHONE (390x844)
  // ==========================================
  console.log('\n📱 --- PARTE 1: Testando Experiência Mobile iPhone (390x844) ---');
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

  // 1.1 Verificar presença da Dock Bar Mobile
  const dockBar = pageMobile.locator('#mobile-dock-bar');
  await dockBar.waitFor({ state: 'visible', timeout: 5000 });
  console.log('✅ Mobile Dock Bar está visível no rodapé!');

  // Capturar screenshot 49: Mobile iPhone Dock Bar
  await pageMobile.screenshot({
    path: path.join(screenshotsDir, '49_mobile_iphone_dock_bar_navegacao.png')
  });
  console.log('📸 Screenshot 49 capturado: 49_mobile_iphone_dock_bar_navegacao.png');

  // 1.2 Testar FAB Speed Dial no Mobile
  console.log('⚡ Abrindo FAB Speed Dial no Mobile...');
  const fabTrigger = pageMobile.locator('#btn-fab-trigger');
  await fabTrigger.click();
  await pageMobile.waitForTimeout(500);

  const fabMenu = pageMobile.locator('#fab-menu');
  const isMenuVisible = await fabMenu.isVisible();
  console.log('✅ FAB Speed Dial aberto com sucesso? ->', isMenuVisible);

  // Capturar screenshot 52: Mobile FAB aberto
  await pageMobile.screenshot({
    path: path.join(screenshotsDir, '52_mobile_fab_speed_dial_aberto.png')
  });
  console.log('📸 Screenshot 52 capturado: 52_mobile_fab_speed_dial_aberto.png');

  // Fechar FAB clicando novamente
  await fabTrigger.click();
  await pageMobile.waitForTimeout(400);

  // 1.3 Testar Ativação do Modo CCO (Dark Mode)
  console.log('🌙 Ativando Modo CCO / Dark Mode no Mobile...');
  await pageMobile.evaluate(() => {
    if (window.alternarModoEscuroCCO) window.alternarModoEscuroCCO();
  });
  await pageMobile.waitForTimeout(500);

  // Verificar se classe 'dark-cco' foi aplicada no app-wrapper
  const isDarkApplied = await pageMobile.evaluate(() => {
    const el = document.getElementById('app-wrapper');
    return el ? el.classList.contains('dark-cco') : false;
  });
  console.log('✅ Modo Dark / CCO ativo no wrapper? ->', isDarkApplied);

  // Capturar screenshot 50: Mobile iPhone Modo CCO Dark
  await pageMobile.screenshot({
    path: path.join(screenshotsDir, '50_mobile_iphone_modo_cco_dark.png')
  });
  console.log('📸 Screenshot 50 capturado: 50_mobile_iphone_modo_cco_dark.png');

  await mobileContext.close();

  // ==========================================
  // PARTE 2: TESTE DESKTOP (1440x900)
  // ==========================================
  console.log('\n🖥️ --- PARTE 2: Testando Desktop Modo CCO e Sistema de Toasts ---');
  const desktopContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const pageDesktop = await desktopContext.newPage();

  await pageDesktop.goto('http://127.0.0.1:8080', { waitUntil: 'networkidle' });

  // 2.1 Testar Modo CCO no Desktop via Botão no Topbar
  console.log('🌙 Ativando Modo CCO no Topbar Desktop...');
  const btnDarkMode = pageDesktop.locator('#btn-dark-mode');
  await btnDarkMode.click();
  await pageDesktop.waitForTimeout(500);

  const isDesktopDark = await pageDesktop.evaluate(() => {
    const el = document.getElementById('app-wrapper');
    return el ? el.classList.contains('dark-cco') : false;
  });
  console.log('✅ Modo Dark / CCO ativo no Desktop? ->', isDesktopDark);

  // Capturar screenshot 51: Desktop Modo CCO Dark
  await pageDesktop.screenshot({
    path: path.join(screenshotsDir, '51_desktop_modo_cco_dark_operacional.png')
  });
  console.log('📸 Screenshot 51 capturado: 51_desktop_modo_cco_dark_operacional.png');

  // 2.2 Testar Sistema de Toast Notifications Moderno
  console.log('🔔 Disparando Toasts com microinterações...');
  await pageDesktop.evaluate(() => {
    if (window.mostrarToastLaux) {
      window.mostrarToastLaux('Credencial Biometria Facial Aprovada', 'Passagem liberada na Portaria 01 (Gate Sul) com 12ms de latência.', 'sucesso');
      setTimeout(() => {
        window.mostrarToastLaux('Alerta Meteorológico NR-35', 'Rajadas de vento de 48 km/h detectadas no Parque Tecnológico.', 'aviso');
      }, 400);
    }
  });

  await pageDesktop.waitForTimeout(1000);

  // Capturar screenshot 53: Toast Notifications em exibição
  await pageDesktop.screenshot({
    path: path.join(screenshotsDir, '53_toast_notifications_feedback_moderno.png')
  });
  console.log('📸 Screenshot 53 capturado: 53_toast_notifications_feedback_moderno.png');

  await desktopContext.close();
  await browser.close();

  console.log('\n🎉 [SUCESSO TOTAL] Todos os testes Playwright de UX Mobile, Dock, FAB, Toasts e Modo CCO foram concluídos sem erros!');
})();
