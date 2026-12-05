import re

file_path = '/home/ubuntu/laux-one-repo/apps/plataforma/public/index.html'

with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Remover a barra de controle superior antiga e inserir elementos de fallback
padrao_barra_superior = re.compile(
    r'<!--\s*=+\s*-->\s*<!--\s*BARRA DE CONTROLE SUPERIOR DISCRETA.*?<!--\s*=+\s*-->\s*<div class="bg-white border-b border-slate-200/80 px-4 py-1\.5 flex flex-wrap.*?(?=\s*<!--\s*=+\s*-->\s*<!--\s*WRAPPER DA APLICAÇÃO)',
    re.DOTALL
)

fallback_div = '''  <!-- Fallbacks de compatibilidade legada (ocultos) -->
  <div class="hidden" aria-hidden="true">
    <button id="btn-desktop"></button>
    <button id="btn-mobile"></button>
    <button id="btn-toggle-sidebar"></button>
    <span id="lbl-sidebar-toggle"></span>
  </div>
'''

if padrao_barra_superior.search(content):
    content = padrao_barra_superior.sub(fallback_div, content, count=1)
    print("✅ 1. Barra de controle superior antiga removida com sucesso!")
else:
    print("⚠️ 1. Não encontrou o padrão da barra superior antiga com regex exata. Tentando abordagem alternativa...")
    # Alternativa: procurar pelo bloco entre <body> e <div id="app-wrapper"
    idx_body = content.find('<body class="')
    idx_wrapper = content.find('<div id="app-wrapper"')
    if idx_body != -1 and idx_wrapper != -1:
        # Encontra o fechamento da tag <body>
        idx_body_close = content.find('>', idx_body) + 1
        content = content[:idx_body_close] + '\n\n' + fallback_div + '\n' + content[idx_wrapper:]
        print("✅ 1. Barra de controle superior antiga removida via corte estrutural!")

# 2. Atualizar o Header principal para design minimalista
antigo_header = re.compile(
    r'<header class="h-16 bg-white border-b border-slate-200/80 px-4 md:px-8.*?</header>',
    re.DOTALL
)

novo_header = '''      <!-- TOPBAR SUPERIOR UNIFICADA, MINIMALISTA & RESPIRANDO -->
      <header class="h-14 bg-white/95 dark:bg-[#0f172a]/95 backdrop-blur-md border-b border-slate-200/70 dark:border-slate-800/80 px-4 md:px-6 flex items-center justify-between sticky top-0 z-30 shrink-0 transition-colors">
        
        <!-- Esquerda: Menu Mobile + Identidade & Seção -->
        <div class="flex items-center gap-3">
          <button onclick="abrirDrawer()" class="md:hidden w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center transition active:scale-95" aria-label="Abrir Menu">
            <i class="fa-solid fa-bars text-sm"></i>
          </button>

          <div class="flex items-center gap-2.5">
            <div class="w-7 h-7 rounded-lg bg-gradient-to-br from-emerald-600 to-teal-700 flex items-center justify-center text-white font-extrabold text-xs shadow-xs">
              LX
            </div>
            <div class="flex items-center gap-2">
              <span class="text-sm font-bold text-slate-900 dark:text-white tracking-tight">Laux One</span>
              <span class="text-slate-300 dark:text-slate-700 text-xs hidden sm:inline">/</span>
              <div class="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500">
                <span id="breadcrumb-secao" class="hidden xl:inline">Hub EV & Gestão</span>
                <span class="text-slate-300 dark:text-slate-700 hidden xl:inline">/</span>
                <h1 id="titulo-pagina" class="font-semibold text-slate-800 dark:text-slate-200 text-xs sm:text-sm truncate max-w-[180px] sm:max-w-none">Planta Comercial do Pavilhão</h1>
              </div>
            </div>
          </div>
        </div>

        <!-- Centro: Busca Rápida ⌘K (Desktop) -->
        <div class="hidden lg:flex items-center flex-1 max-w-xs mx-6">
          <div class="relative w-full">
            <i class="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>
            <input type="text" id="input-busca-topo" onclick="abrirModalBuscaGlobal()" readonly placeholder="Buscar lote, contrato, O.S. (⌘K)" class="cursor-pointer w-full bg-slate-50 dark:bg-slate-800 hover:bg-slate-100/70 dark:hover:bg-slate-750 border border-slate-200 dark:border-slate-700 rounded-lg pl-8 pr-8 py-1.5 text-xs text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none transition">
            <kbd onclick="abrirModalBuscaGlobal()" class="cursor-pointer absolute right-2 top-1/2 -translate-y-1/2 px-1.5 py-0.2 rounded text-[9px] font-semibold bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-300">⌘K</kbd>
          </div>
        </div>

        <!-- Direita: Ações Compactas, Dark Mode & Perfil -->
        <div class="flex items-center gap-2">
          
          <!-- Seletor de Feiras Ativas (Compacto) -->
          <div class="hidden md:flex items-center bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 text-xs">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5 shrink-0"></span>
            <select id="select-feira-ativa" onchange="trocarFeiraAtiva(this.value)" class="bg-transparent font-medium text-slate-700 dark:text-slate-200 focus:outline-none text-xs cursor-pointer">
              <option value="show-safra-mt-2027">Show Safra MT 2027</option>
              <option value="agrishow-2027">Agrishow 2027</option>
              <option value="parecis-superagro-2027">Parecis SuperAgro 2027</option>
              <option value="exposul-2027">Exposul 2027</option>
            </select>
          </div>

          <!-- Central de Compliance & Laudos Oficiais -->
          <button onclick="abrirModalHubCompliance()" id="btn-topbar-hub-compliance" class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/40 dark:hover:bg-amber-950/60 border border-amber-200 dark:border-amber-800/60 text-amber-800 dark:text-amber-300 text-xs font-medium transition" title="Central de Governança, Compliance & Laudos">
            <i class="fa-solid fa-file-shield text-amber-600 dark:text-amber-400 text-xs"></i>
            <span class="hidden sm:inline">Laudos</span>
          </button>

          <!-- Alternar Modo CCO / Dark Mode -->
          <button onclick="alternarModoEscuroCCO()" id="btn-dark-mode" class="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 flex items-center justify-center transition active:scale-95" title="Alternar Modo CCO (Escuro)">
            <i class="fa-solid fa-moon text-xs" id="icon-dark-mode"></i>
            <span id="lbl-dark-mode" class="sr-only">Modo CCO</span>
          </button>

          <!-- Sino de Notificações -->
          <button class="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 flex items-center justify-center relative transition" title="Notificações">
            <i class="fa-regular fa-bell text-xs"></i>
            <span class="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-amber-500"></span>
          </button>

          <!-- Avatar / Perfil -->
          <div class="flex items-center gap-2 pl-1">
            <div class="w-7 h-7 rounded-full bg-emerald-100 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 font-bold text-[11px] flex items-center justify-center">
              RG
            </div>
          </div>

        </div>

      </header>'''

if antigo_header.search(content):
    content = antigo_header.sub(novo_header, content, count=1)
    print("✅ 2. Header atualizado para layout minimalista e unificado!")
else:
    print("⚠️ 2. Não encontrou header antigo com regex exata.")

# 3. Limpeza dos badges decorativos na sidebar (remove <span class="px-1.5 py-0.5 text-[9px] font-bold rounded-full ...">...</span>)
padrao_sidebar_badge = re.compile(
    r'\s*<span class="px-1\.5 py-0\.[25] text-\[9px\] font-(?:bold|semibold) rounded-full [^"]*">.*?</span>',
    re.DOTALL
)

# Aplicar apenas na sidebar
idx_sidebar_start = content.find('<aside id="sidebar-drawer"')
idx_sidebar_end = content.find('</aside>')
if idx_sidebar_start != -1 and idx_sidebar_end != -1:
    sidebar_content = content[idx_sidebar_start:idx_sidebar_end]
    # Remove badges que poluem o visual dos itens de menu
    cleaned_sidebar = padrao_sidebar_badge.sub('', sidebar_content)
    # Também suavizar o header da sidebar para h-14
    cleaned_sidebar = cleaned_sidebar.replace('class="h-16 px-5 border-b border-slate-100', 'class="h-14 px-5 border-b border-slate-100 dark:border-slate-800')
    content = content[:idx_sidebar_start] + cleaned_sidebar + content[idx_sidebar_end:]
    print("✅ 3. Badges decorativos removidos da sidebar, tornando o menu limpo e minimalista!")

# 4. Redesign Minimalista da Seção da Planta (Header, Métricas e Filtros)
padrao_secao_planta = re.compile(
    r'<section id="aba-planta" class="space-y-6">\s*<div class="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-6 space-y-5">.*?<!-- Mapa SVG Interativo e Dinâmico -->',
    re.DOTALL
)

nova_secao_planta = '''<section id="aba-planta" class="space-y-5">
          <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/70 dark:border-slate-800 p-5 sm:p-6 space-y-5">
            
            <!-- Header Minimalista com Toolbar Elegante -->
            <div class="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 gap-3">
              <div>
                <div class="flex items-center gap-2">
                  <h2 class="text-base sm:text-lg font-semibold tracking-tight text-slate-900 dark:text-white">Planta Comercial do Pavilhão</h2>
                  <span class="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-800">Ao Vivo</span>
                </div>
                <p class="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
                  Show Safra MT 2027 · Gestão de lotes, metragens e faturas Sicredi
                </p>
              </div>

              <!-- Toolbar Compacta e Alinhada -->
              <div class="flex flex-wrap items-center gap-2">
                <button onclick="abrirModalCriarLote()" id="btn-planta-novo-lote" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-medium text-xs shadow-xs transition">
                  <i class="fa-solid fa-plus text-[10px]"></i> Novo Lote
                </button>
                <button onclick="abrirModalEditarLoteAtual()" id="btn-planta-editar" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-medium text-xs transition">
                  <i class="fa-solid fa-pen text-[10px] text-slate-400"></i> Editar
                </button>
                <button onclick="abrirModalVendaLoteAtual()" id="btn-planta-vender" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-medium text-xs transition">
                  <i class="fa-solid fa-handshake text-[10px] text-slate-400"></i> Vender
                </button>
                
                <!-- Dropdown de Exportação Minimalista -->
                <div class="relative inline-block text-left" id="dropdown-export-container">
                  <button onclick="toggleExportDropdown()" id="btn-export-dropdown" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-medium text-xs transition">
                    <i class="fa-solid fa-arrow-down-to-bracket text-[10px] text-slate-400"></i> Exportar
                    <i class="fa-solid fa-chevron-down text-[8px] text-slate-400 ml-0.5"></i>
                  </button>
                  <div id="export-dropdown-menu" class="hidden absolute right-0 mt-1 w-44 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xl py-1 z-50">
                    <button onclick="exportarDossiePlantaPDF(); toggleExportDropdown();" class="w-full text-left px-3 py-2 text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center gap-2">
                      <i class="fa-solid fa-file-pdf text-rose-500"></i> Dossiê PDF
                    </button>
                    <button onclick="exportarPlanilhaLotesCSV(); toggleExportDropdown();" class="w-full text-left px-3 py-2 text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center gap-2">
                      <i class="fa-solid fa-file-csv text-emerald-600"></i> Planilha CSV
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Métricas Minimalistas (Layout Arejado e Limpo) -->
            <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 p-3.5 rounded-xl bg-slate-50/60 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800">
              <div>
                <span class="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">VGV Total</span>
                <div id="kpi-planta-vgv" class="text-base sm:text-lg font-bold text-slate-900 dark:text-white mt-0.5 font-mono">R$ 401.200,00</div>
                <span class="text-[10px] text-slate-400 block mt-0.5">12 lotes</span>
              </div>
              <div>
                <span class="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Total Faturado</span>
                <div id="kpi-planta-vendido" class="text-base sm:text-lg font-bold text-emerald-600 dark:text-emerald-400 mt-0.5 font-mono">R$ 146.500,00</div>
                <span id="kpi-planta-vendido-pct" class="text-[10px] text-emerald-600/80 dark:text-emerald-400/80 block mt-0.5 font-medium">36.5% do VGV</span>
              </div>
              <div>
                <span class="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Disponível</span>
                <div id="kpi-planta-disponivel" class="text-base sm:text-lg font-bold text-slate-700 dark:text-slate-300 mt-0.5 font-mono">R$ 187.700,00</div>
                <span id="kpi-planta-livres-qtd" class="text-[10px] text-slate-400 block mt-0.5">7 livres</span>
              </div>
              <div>
                <span class="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Ocupação</span>
                <div class="flex items-baseline gap-1.5 mt-0.5">
                  <span id="kpi-planta-ocupacao" class="text-base sm:text-lg font-bold text-amber-600 dark:text-amber-400 font-mono">25.0%</span>
                  <span id="kpi-planta-reservados-qtd" class="text-[10px] text-slate-400">(2 reservas)</span>
                </div>
                <div class="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-1 mt-1.5 overflow-hidden">
                  <div id="barra-planta-ocupacao" class="bg-amber-500 h-1 rounded-full transition-all" style="width: 25%"></div>
                </div>
              </div>
            </div>

            <!-- Filtros em Segmented Control Elegante -->
            <div class="flex flex-wrap items-center justify-between gap-3 text-xs py-1">
              <div class="inline-flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 text-xs">
                <button onclick="filtrarStatusLotes('TODOS')" id="btn-filtro-todos" class="px-3 py-1 rounded-md font-medium text-xs bg-white dark:bg-slate-700 text-slate-800 dark:text-white shadow-2xs transition">Todos</button>
                <button onclick="filtrarStatusLotes('DISPONIVEL')" id="btn-filtro-livre" class="px-3 py-1 rounded-md font-medium text-xs text-slate-600 dark:text-slate-300 hover:text-slate-900 transition">Disponíveis</button>
                <button onclick="filtrarStatusLotes('RESERVADO')" id="btn-filtro-reserva" class="px-3 py-1 rounded-md font-medium text-xs text-slate-600 dark:text-slate-300 hover:text-slate-900 transition">Reservados</button>
                <button onclick="filtrarStatusLotes('VENDIDO')" id="btn-filtro-vendido" class="px-3 py-1 rounded-md font-medium text-xs text-slate-600 dark:text-slate-300 hover:text-slate-900 transition">Vendidos</button>
              </div>
              <div class="flex items-center gap-3 text-[11px] text-slate-400 dark:text-slate-500">
                <span class="flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-emerald-500"></span> Livre</span>
                <span class="flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-amber-500"></span> Reserva</span>
                <span class="flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-blue-500"></span> Vendido</span>
              </div>
            </div>

            <!-- Mapa SVG Interativo e Dinâmico -->'''

if padrao_secao_planta.search(content):
    content = padrao_secao_planta.sub(nova_secao_planta, content, count=1)
    print("✅ 4. Seção da Planta reestruturada com layout minimalista e elegante!")
else:
    print("⚠️ 4. Não encontrou seção da planta com regex exata.")

# 5. Redesign da Mobile Dock Bar & Ocultação do FAB no Mobile
padrao_dock_fab = re.compile(
    r'<nav id="mobile-dock-bar".*?<!-- BOTÃO FLUTUANTE DE AÇÃO RÁPIDA.*?<div id="fab-container".*?</div>\s*</div>',
    re.DOTALL
)

novo_dock_fab = '''    <!-- ======================================================================= -->
    <!-- DOCK BAR MOBILE MINIMALISTA NATIVA (ESTILO iOS APPLE HIG)               -->
    <!-- ======================================================================= -->
    <nav id="mobile-dock-bar" class="fixed bottom-0 inset-x-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-t border-slate-200/50 dark:border-slate-800/50 md:hidden px-3 py-1.5 flex items-center justify-around">
      <button onclick="navegar('planta')" id="dock-btn-planta" class="flex flex-col items-center justify-center py-0.5 px-3 rounded-lg text-emerald-600 dark:text-emerald-400 transition">
        <i class="fa-regular fa-map text-base"></i>
        <span class="text-[10px] font-medium mt-0.5">Planta</span>
      </button>

      <button onclick="navegar('multiportaria')" id="dock-btn-multiportaria" class="flex flex-col items-center justify-center py-0.5 px-3 rounded-lg text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 transition">
        <i class="fa-regular fa-id-badge text-base"></i>
        <span class="text-[10px] font-medium mt-0.5">Portarias</span>
      </button>

      <button onclick="navegar('cameras_facial')" id="dock-btn-cameras" class="flex flex-col items-center justify-center py-0.5 px-3 rounded-lg text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 transition">
        <i class="fa-solid fa-video text-base"></i>
        <span class="text-[10px] font-medium mt-0.5">CCTV</span>
      </button>

      <button onclick="abrirModalHubCompliance()" id="dock-btn-dossies" class="flex flex-col items-center justify-center py-0.5 px-3 rounded-lg text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 transition">
        <i class="fa-regular fa-file-lines text-base"></i>
        <span class="text-[10px] font-medium mt-0.5">Laudos</span>
      </button>

      <button onclick="abrirDrawer()" id="dock-btn-menu" class="flex flex-col items-center justify-center py-0.5 px-3 rounded-lg text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 transition">
        <i class="fa-solid fa-bars text-base"></i>
        <span class="text-[10px] font-medium mt-0.5">Menu</span>
      </button>
    </nav>

    <!-- ======================================================================= -->
    <!-- BOTÃO FLUTUANTE DE AÇÃO RÁPIDA (DESKTOP ONLY / LIMPO E NÃO POLUÍDO)    -->
    <!-- ======================================================================= -->
    <div id="fab-container" class="hidden md:flex fixed bottom-8 right-8 z-40 flex-col items-end gap-2.5">
      <!-- Popover de Ações Rápidas -->
      <div id="fab-menu" class="hidden flex-col items-end gap-2 animate-scale-up">
        <button onclick="navegar('multiportaria'); fecharFabMenu();" class="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 shadow-lg border border-slate-200 dark:border-slate-700 hover:border-amber-400 font-medium text-xs transition active:scale-95 group">
          <span class="text-slate-700 dark:text-slate-200 font-medium">Testar Catraca Física</span>
          <div class="w-7 h-7 rounded-lg bg-amber-500 text-white flex items-center justify-center shadow-xs">
            <i class="fa-solid fa-shield-halved text-xs"></i>
          </div>
        </button>

        <button onclick="abrirModalHubCompliance(); fecharFabMenu();" class="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 shadow-lg border border-slate-200 dark:border-slate-700 hover:border-indigo-400 font-medium text-xs transition active:scale-95 group">
          <span class="text-slate-700 dark:text-slate-200 font-medium">Dossiê Executivo Master (PDF)</span>
          <div class="w-7 h-7 rounded-lg bg-indigo-600 text-white flex items-center justify-center shadow-xs">
            <i class="fa-solid fa-crown text-xs"></i>
          </div>
        </button>

        <button onclick="abrirModalPonto(); fecharFabMenu();" class="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 shadow-lg border border-slate-200 dark:border-slate-700 hover:border-teal-400 font-medium text-xs transition active:scale-95 group">
          <span class="text-slate-700 dark:text-slate-200 font-medium">PontoClick REP-P (Face)</span>
          <div class="w-7 h-7 rounded-lg bg-teal-600 text-white flex items-center justify-center shadow-xs">
            <i class="fa-solid fa-fingerprint text-xs"></i>
          </div>
        </button>

        <button onclick="abrirModalCentralDespachos(); fecharFabMenu();" class="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 shadow-lg border border-slate-200 dark:border-slate-700 hover:border-emerald-400 font-medium text-xs transition active:scale-95 group">
          <span class="text-slate-700 dark:text-slate-200 font-medium">Despacho WhatsApp Cloud</span>
          <div class="w-7 h-7 rounded-lg bg-emerald-600 text-white flex items-center justify-center shadow-xs">
            <i class="fa-brands fa-whatsapp text-xs"></i>
          </div>
        </button>
      </div>

      <!-- Botão Gatilho Principal -->
      <button onclick="toggleFabMenu()" id="btn-fab-trigger" class="w-11 h-11 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all duration-200 border border-white/20" title="Ações Rápidas Laux One">
        <i class="fa-solid fa-bolt-lightning text-base transition-transform duration-200" id="fab-trigger-icon"></i>
      </button>
    </div>'''

if padrao_dock_fab.search(content):
    content = padrao_dock_fab.sub(novo_dock_fab, content, count=1)
    print("✅ 5. Mobile Dock Bar e FAB ajustados para evitar poluição visual no smartphone!")
else:
    print("⚠️ 5. Não encontrou dock/fab com regex exata.")

# 6. Adicionar a função toggleExportDropdown no script
js_helper = '''
    function toggleExportDropdown() {
      const menu = document.getElementById('export-dropdown-menu');
      if (menu) menu.classList.toggle('hidden');
    }

    document.addEventListener('click', (e) => {
      const container = document.getElementById('dropdown-export-container');
      const menu = document.getElementById('export-dropdown-menu');
      if (container && menu && !container.contains(e.target)) {
        menu.classList.add('hidden');
      }
    });
'''

if 'function toggleExportDropdown' not in content:
    content = content.replace('function alternarModoEscuroCCO() {', js_helper + '\n    function alternarModoEscuroCCO() {')
    print("✅ 6. Helper toggleExportDropdown inserido!")

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(content)

print("🎉 Arquivo index.html atualizado com sucesso!")
