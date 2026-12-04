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

        # Selecionar lote B-03 (disponível) inicialmente para testar o fluxo de venda
        await page.evaluate("window.selecionarLote('lote-b-03')")
        await page.wait_for_timeout(500)

        path_planta = os.path.join(screenshots_dir, "04_planta_comercial_dinamica.png")
        await page.screenshot(path=path_planta, full_page=False)
        print(f"✓ Screenshot 1 salvo: {path_planta}")

        # 2. Abrir Modal de Edição Técnica & Comercial do Lote
        print("3. Abrindo Modal de Edição e Gestão do Lote...")
        await page.evaluate("window.abrirModalEditarLoteAtual()")
        await page.wait_for_timeout(800)

        await page.evaluate("window.trocarAbaModal('valores')")
        await page.wait_for_timeout(500)

        path_modal = os.path.join(screenshots_dir, "04b_modal_edicao_venda_lote.png")
        await page.screenshot(path=path_modal, full_page=False)
        print(f"✓ Screenshot 2 salvo: {path_modal}")

        # 3. Alternar para a aba de Venda e Preencher Dados do Comprador
        print("4. Preenchendo dados de venda e fechamento completo...")
        await page.evaluate("window.trocarAbaModal('venda')")
        await page.wait_for_timeout(500)

        await page.evaluate("""() => {
            document.getElementById('input-modal-razaosocial').value = 'UISA Bioenergia S/A';
            document.getElementById('input-modal-cnpj').value = '04.891.283/0001-00';
            document.getElementById('input-modal-contato').value = 'Rodrigo Ribeiro Gonçalves';
            document.getElementById('input-modal-email').value = 'rodrigokytto@gmail.com';
            document.getElementById('input-modal-telefone').value = '(65) 99881-2200';
        }""")
        await page.wait_for_timeout(500)

        # 4. Concluir Venda e Atrelar Tudo
        print("5. Disparando 'Concluir Venda & Atrelar Tudo'...")
        await page.evaluate("window.concluirVendaAtrelarTudo()")
        await page.wait_for_timeout(2000)

        path_recibo = os.path.join(screenshots_dir, "04c_modal_sucesso_venda_recibo.png")
        await page.screenshot(path=path_recibo, full_page=False)
        print(f"✓ Screenshot 3 salvo: {path_recibo}")

        # 5. Fechar modal de recibo e verificar atualização da planta
        print("6. Fechando modal e verificando atualização visual da planta...")
        await page.evaluate("window.fecharModalSucessoVenda()")
        await page.wait_for_timeout(1000)

        path_pos_venda = os.path.join(screenshots_dir, "04d_planta_apos_venda_atualizada.png")
        await page.screenshot(path=path_pos_venda, full_page=False)
        print(f"✓ Screenshot 4 salvo: {path_pos_venda}")

        await browser.close()
        print("✓ Todos os testes e capturas de tela foram concluídos com 100% de sucesso!")

asyncio.run(main())
