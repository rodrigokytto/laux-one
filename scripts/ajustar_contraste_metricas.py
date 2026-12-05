path = '/home/ubuntu/laux-one-repo/apps/plataforma/public/index.html'

with open(path, 'r', encoding='utf-8') as f:
    c = f.read()

# 1. Ajustar CSS do modo dark-cco para cobrir todas as variações de slate
antigo_css = '''.dark-cco .bg-slate-50, .dark-cco .bg-slate-50\/50, .dark-cco .bg-slate-100 {
      background-color: #1e293b !important;
      color: #e2e8f0 !important;
      border-color: #334155 !important;
    }'''

novo_css = '''.dark-cco .bg-slate-50, .dark-cco .bg-slate-50\/50, .dark-cco .bg-slate-100, .dark-cco [class*="bg-slate-50"], .dark-cco [class*="bg-slate-100"], .dark-cco [class*="bg-slate-800"] {
      background-color: #111a2e !important;
      color: #e2e8f0 !important;
      border-color: #1e293b !important;
    }
    .dark-cco .text-slate-500, .dark-cco .text-slate-400 {
      color: #94a3b8 !important;
    }'''

c = c.replace(antigo_css, novo_css, 1)

# 2. Ajustar classes das métricas para usar classes padrão do Tailwind
antigo_metricas = '''            <!-- Métricas Minimalistas (Layout Arejado e Limpo) -->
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
            </div>'''

novo_metricas = '''            <!-- Métricas Minimalistas (Layout Arejado e Limpo) -->
            <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <div>
                <span class="text-[10px] font-bold text-slate-500 uppercase tracking-wider">VGV Total</span>
                <div id="kpi-planta-vgv" class="text-base sm:text-lg font-bold text-slate-900 mt-0.5 font-mono">R$ 401.200,00</div>
                <span class="text-[10px] text-slate-400 block mt-0.5">12 lotes</span>
              </div>
              <div>
                <span class="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Total Faturado</span>
                <div id="kpi-planta-vendido" class="text-base sm:text-lg font-bold text-emerald-600 mt-0.5 font-mono">R$ 146.500,00</div>
                <span id="kpi-planta-vendido-pct" class="text-[10px] text-emerald-600 block mt-0.5 font-semibold">36.5% do VGV</span>
              </div>
              <div>
                <span class="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Disponível</span>
                <div id="kpi-planta-disponivel" class="text-base sm:text-lg font-bold text-slate-800 mt-0.5 font-mono">R$ 187.700,00</div>
                <span id="kpi-planta-livres-qtd" class="text-[10px] text-slate-400 block mt-0.5">7 livres</span>
              </div>
              <div>
                <span class="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Ocupação</span>
                <div class="flex items-baseline gap-1.5 mt-0.5">
                  <span id="kpi-planta-ocupacao" class="text-base sm:text-lg font-bold text-amber-600 mt-0.5 font-mono">25.0%</span>
                  <span id="kpi-planta-reservados-qtd" class="text-[10px] text-slate-400">(2 reservas)</span>
                </div>
                <div class="w-full bg-slate-200 rounded-full h-1 mt-1.5 overflow-hidden">
                  <div id="barra-planta-ocupacao" class="bg-amber-500 h-1 rounded-full transition-all" style="width: 25%"></div>
                </div>
              </div>
            </div>'''

c = c.replace(antigo_metricas, novo_metricas, 1)

with open(path, 'w', encoding='utf-8') as f:
    f.write(c)

print('✅ Contraste de métricas e CSS dark-cco atualizados com sucesso!')
