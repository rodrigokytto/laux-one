import re

path = '/home/ubuntu/laux-one-repo/apps/plataforma/public/index.html'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

target = '''  <!-- ========================================================================= -->
  <!-- MODAL: VISUALIZAÇÃO & IMPRESSÃO DE CRACHÁ PERSONALIZADO POR EVENTO        -->
  <!-- ========================================================================= -->
  
          <!-- Rodapé do Crachá com Microtexto de Segurança -->'''

replacement = '''  <!-- ========================================================================= -->
  <!-- MODAL: VISUALIZAÇÃO & IMPRESSÃO DE CRACHÁ PERSONALIZADO POR EVENTO        -->
  <!-- ========================================================================= -->
  <div id="modal-cracha-personalizado" class="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 hidden">
    <div class="bg-white rounded-2xl max-w-2xl w-full p-5 sm:p-6 shadow-2xl border border-slate-200 space-y-4 max-h-[92vh] overflow-y-auto">
      
      <!-- Cabeçalho do Modal -->
      <div class="flex items-center justify-between pb-3 border-b border-slate-100">
        <div class="flex items-center gap-2.5">
          <div id="cracha-modal-icone" class="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-base">
            <i class="fa-solid fa-id-badge"></i>
          </div>
          <div>
            <h2 class="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
              <span id="cracha-modal-titulo">Credencial Oficial</span>
              <span id="cracha-modal-badge-categoria" class="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-emerald-600 text-white">VIP</span>
            </h2>
            <p id="cracha-modal-subtitulo" class="text-[11px] text-slate-500 font-medium">Show Safra MT 2027 · Portarias & Canteiro</p>
          </div>
        </div>
        <button onclick="fecharModalCrachaPersonalizado()" class="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>

      <div id="area-impressao-cracha" class="flex flex-col items-center gap-4">
        <div id="cartao-cracha-frente" class="w-[320px] sm:w-[340px] bg-white rounded-2xl shadow-lg border border-slate-300 overflow-hidden relative flex flex-col justify-between">
          <div class="p-4 flex items-center gap-3 border-b border-slate-100">
            <div class="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-800 font-bold">
              LX
            </div>
            <div>
              <p class="text-xs font-bold text-slate-900">Rodrigo Gonçalves</p>
              <p class="text-[10px] text-slate-500">Administrador Geral</p>
            </div>
          </div>

          <!-- Rodapé do Crachá com Microtexto de Segurança -->'''

if target in content:
    content = content.replace(target, replacement, 1)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    print('✅ modal-cracha-personalizado restaurado e devidamente oculto com classe hidden!')
else:
    # Caso haja pequenas diferenças de espaços/quebras de linha, usar regex
    pattern = re.compile(
        r'<!--\s*=+\s*-->\s*<!--\s*MODAL:\s*VISUALIZAÇÃO\s*&\s*IMPRESSÃO\s*DE\s*CRACHÁ\s*PERSONALIZADO\s*POR\s*EVENTO\s*-->\s*<!--\s*=+\s*-->\s*<!--\s*Rodapé\s*do\s*Crachá\s*com\s*Microtexto\s*de\s*Segurança\s*-->',
        re.DOTALL
    )
    if pattern.search(content):
        content = pattern.sub(replacement, content, count=1)
        with open(path, 'w', encoding='utf-8') as f:
            f.write(content)
        print('✅ modal-cracha-personalizado restaurado via regex!')
    else:
        print('⚠️ Não encontrou o bloco para substituição')
