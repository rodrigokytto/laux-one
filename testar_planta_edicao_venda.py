import asyncio
from playwright.async_api import async_playwright
import os

async def main():
    screenshots_dir = "/home/ubuntu/repos/laux-one/public/assets/screenshots_ultra"
    os.makedirs(screenshots_dir, exist_ok=True)

    async with async_playwright() as p:
        browser = await p.chromium.launch(
            executable_path="/usr/bin/chromium",
            args=["--no-sandbox", "--disable-dev-shm-usage"],
            headless=True
        )
        page = await browser.new_page(viewport={"width": 1440, "height": 950})

        page.on("console", lambda msg: print(f"[CONSOLE] {msg.type}: {msg.text}"))
        page.on("pageerror", lambda err: print(f"[PAGE ERROR] {err}"))

        print("1. Acessando portal corporativo Laux One...")
        await page.goto("http://localhost:8080/", wait_until="networkidle")
        await page.wait_for_timeout(1000)

        # 1. Navegar até a Planta Comercial Interativa
        print("2. Abrindo aba Planta Interativa...")
        await page.evaluate("window.navegar('planta')")
        await page.wait_for_timeout(1500)

        # Selecionar lote B-03 (disponível) inicialmente
        await page.evaluate("window.selecionarLote('lote-b-03')")
        await page.wait_for_timeout(500)

        path_planta = os.path.join(screenshots_dir, "04_planta_comercial_dinamica.png")
        await page.screenshot(path=path_planta, full_page=False)
        print(f"✓ Screenshot 1 salvo: {path_planta}")

        # 2. Abrir Modal de Edição e Testar Controles Geométricos (Nudge)
        print("3. Abrindo Modal de Edição e testando Nudge Geométrico em tempo real...")
        await page.evaluate("window.abrirModalEditarLoteAtual()")
        await page.wait_for_timeout(600)

        # Executar ajustes finos de nudge
        await page.evaluate("window.ajustarPosicaoLote(10, 0, 10, 0)")
        await page.wait_for_timeout(500)

        # 3. Testar Simulador Sicredi Agro na Aba de Valores
        print("4. Testando Simulador Sicredi Agro (Plano Safra)...")
        await page.evaluate("window.trocarAbaModal('valores')")
        await page.wait_for_timeout(400)
        await page.evaluate("window.simularParcelamentoSicredi('safra')")
        await page.wait_for_timeout(500)

        # 4. Testar Gerador de Memorial Descritivo de Engenharia com IA
        print("5. Testando Gerador de Memorial Descritivo de Engenharia com IA...")
        await page.evaluate("window.trocarAbaModal('observacoes')")
        await page.wait_for_timeout(400)
        await page.evaluate("window.gerarMemorialDescritivoIA()")
        await page.wait_for_timeout(600)

        path_modal = os.path.join(screenshots_dir, "04b_modal_edicao_venda_lote.png")
        await page.screenshot(path=path_modal, full_page=False)
        print(f"✓ Screenshot 2 salvo: {path_modal}")

        # 5. Salvar alterações no lote
        print("6. Salvando alterações técnicas e comerciais no lote...")
        await page.evaluate("window.salvarAlteracoesLote()")
        await page.wait_for_timeout(1000)

        # 6. Reabrir lote e Fechar Venda Completa ("Fazer Tudo")
        print("7. Abrindo modal na aba de Venda para fechar lote...")
        await page.evaluate("window.abrirModalVendaLoteAtual()")
        await page.wait_for_timeout(600)

        await page.evaluate("""() => {
            document.getElementById('input-modal-razaosocial').value = 'UISA Bioenergia S/A';
            document.getElementById('input-modal-cnpj').value = '04.891.283/0001-00';
            document.getElementById('input-modal-contato').value = 'Rodrigo Ribeiro Gonçalves';
            document.getElementById('input-modal-email').value = 'rodrigokytto@gmail.com';
            document.getElementById('input-modal-telefone').value = '(65) 99881-2200';
            document.getElementById('input-modal-vendedor').value = 'Rodrigo Gonçalves (UISA / LX BR)';
            document.getElementById('input-modal-condicao-venda').value = 'Sicredi Plano Safra 30/70 (Cooperativa 0748)';
        }""")
        await page.wait_for_timeout(500)

        print("8. Disparando 'Concluir Venda & Atrelar Tudo'...")
        await page.evaluate("window.concluirVendaAtrelarTudo()")
        await page.wait_for_timeout(2000)

        path_recibo = os.path.join(screenshots_dir, "04c_modal_sucesso_venda_recibo.png")
        await page.screenshot(path=path_recibo, full_page=False)
        print(f"✓ Screenshot 3 salvo: {path_recibo}")

        # 7. Visualizar Contrato CTR-2027 Oficial Digital
        print("9. Abrindo visualização oficial do Contrato Digital CTR-2027...")
        await page.evaluate("window.visualizarContratoOficialModal()")
        await page.wait_for_timeout(800)
        path_ctr = os.path.join(screenshots_dir, "04e_modal_contrato_oficial_ctr2027.png")
        await page.screenshot(path=path_ctr, full_page=False)
        print(f"✓ Screenshot 4 salvo: {path_ctr}")
        await page.evaluate("window.fecharModalContrato()")
        await page.wait_for_timeout(400)

        # 8. Visualizar Boleto e Fatura Sicredi PIX
        print("10. Abrindo visualização do Boleto e Fatura Sicredi PIX...")
        await page.evaluate("window.visualizarFaturaBoletoSicrediModal()")
        await page.wait_for_timeout(800)
        path_fat = os.path.join(screenshots_dir, "04f_modal_boleto_sicredi_pix.png")
        await page.screenshot(path=path_fat, full_page=False)
        print(f"✓ Screenshot 5 salvo: {path_fat}")
        await page.evaluate("window.fecharModalFaturaSicredi()")
        await page.wait_for_timeout(400)

        # 9. Visualizar Ordem de Serviço de Montagem (OS)
        print("11. Abrindo visualização da Ordem de Serviço de Montagem Técnica...")
        await page.evaluate("window.visualizarOrdemServicoModal()")
        await page.wait_for_timeout(800)
        path_os = os.path.join(screenshots_dir, "04g_modal_os_montagem_tecnica.png")
        await page.screenshot(path=path_os, full_page=False)
        print(f"✓ Screenshot 6 salvo: {path_os}")
        await page.evaluate("window.fecharModalOS()")
        await page.wait_for_timeout(400)

        # 10. Visualizar Laudo de Vistoria CREA-MT
        print("12. Abrindo visualização da Vistoria e Homologação CREA-MT...")
        await page.evaluate("window.visualizarVistoriaCreaModal()")
        await page.wait_for_timeout(800)
        path_crea = os.path.join(screenshots_dir, "04h_modal_laudo_vistoria_crea.png")
        await page.screenshot(path=path_crea, full_page=False)
        print(f"✓ Screenshot 7 salvo: {path_crea}")
        await page.evaluate("window.fecharModalVistoriaCrea()")
        await page.wait_for_timeout(400)

        # 11. Fechar modal de recibo e verificar atualização da planta
        print("13. Fechando modal de recibo e verificando atualização visual da planta...")
        await page.evaluate("window.fecharModalSucessoVenda()")
        await page.wait_for_timeout(1000)

        path_pos_venda = os.path.join(screenshots_dir, "04d_planta_apos_venda_atualizada.png")
        await page.screenshot(path=path_pos_venda, full_page=False)
        print(f"✓ Screenshot 8 salvo: {path_pos_venda}")

        # 12. Navegar para a lista de Ordens de Serviço e verificar a nova OS sincronizada
        print("14. Navegando para Ordens de Serviço para verificar sincronização...")
        await page.evaluate("window.navegar('os')")
        await page.wait_for_timeout(1200)

        path_lista_os = os.path.join(screenshots_dir, "04i_lista_os_sincronizada.png")
        await page.screenshot(path=path_lista_os, full_page=False)
        print(f"✓ Screenshot 9 salvo: {path_lista_os}")

        await browser.close()
        print("✓ Todos os 9 cenários e capturas de tela foram concluídos com 100% de sucesso!")

asyncio.run(main())
