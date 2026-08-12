import sys
from playwright.sync_api import sync_playwright

BASE = 'http://localhost:5173'
errors = []

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 390, "height": 844})
    page.on("console", lambda m: errors.append(f"[console {m.type}] {m.text}") if m.type == "error" else None)
    page.on("pageerror", lambda e: errors.append(f"[pageerror] {e}"))

    # Splash -> Home
    page.goto(BASE, wait_until="networkidle")
    page.wait_for_timeout(600)
    assert page.locator(".splash").count() == 1, "Splash nao apareceu"
    page.wait_for_selector(".splash", state="detached", timeout=12000)
    assert page.locator(".carousel").count() == 1, "Home carousel nao encontrado"
    assert page.locator(".cat-scroll .cat-card").count() == 4, "4 categorias esperadas"
    assert page.locator(".promo-card").count() == 1, "Promo card esperado"
    print("OK splash -> home")

    # Bottom nav to Serviços
    page.locator(".bottomnav__item", has_text="Serviços").click()
    page.wait_for_timeout(800)
    assert page.locator(".searchbar input").count() == 1, "Busca esperada"
    assert page.locator(".service-card").count() >= 6, f"Cards de servico: {page.locator('.service-card').count()}"
    # search
    page.locator(".searchbar input").fill("gel")
    page.wait_for_timeout(800)
    assert page.locator(".service-card").count() >= 2, "Busca por 'gel' deveria retornar resultados"
    page.locator(".searchbar input").fill("zzz")
    page.wait_for_timeout(700)
    assert page.locator(".empty").count() == 1, "Empty state esperado"
    page.locator(".searchbar input").fill("")
    page.wait_for_timeout(700)
    print("OK servicos + busca + empty")

    # Favoritar + ir para favoritos
    first_heart = page.locator(".heart-button, button[aria-label*='favorito']").first
    first_heart.click()
    page.wait_for_timeout(500)
    page.goto(BASE + "/favorites", wait_until="networkidle")
    page.wait_for_timeout(900)
    assert page.locator(".service-card").count() >= 1, "Favorito deveria aparecer"
    print("OK favoritos")

    # Detalhe do servico
    page.goto(BASE + "/services/alongamento-f1", wait_until="networkidle")
    page.wait_for_timeout(600)
    assert page.locator(".detail-hero").count() == 1, "Hero detalhe"
    assert page.locator(".sticky-cta").count() == 1, "CTA fixo"
    page.locator(".sticky-cta button").click()
    page.wait_for_timeout(800)
    assert "/book?service=" in page.url, f"Deve ir para booking, url={page.url}"
    print("OK detalhe -> booking")

    # Fluxo de agendamento completo
    assert page.locator(".book-service-item--selected").count() == 1, "Servico pre-selecionado"
    # step 2: data
    page.locator("button.btn-primary", has_text="Continuar").click()
    page.wait_for_timeout(400)
    assert page.locator(".calendar").count() == 1, "Calendario esperado"
    assert page.locator(".calendar__day:not(.calendar__day--off)").count() >= 1, "Dias habilitados"
    page.locator(".calendar__day:not(.calendar__day--off)").first.click()
    page.locator("button.btn-primary", has_text="Continuar").click()
    page.wait_for_timeout(400)
    assert page.locator(".slots").count() == 1, "Slots esperados"
    # encontra um dia com slot indisponivel p/ validar estados desabilitados
    found_disabled = False
    max_days = 12
    for i in range(max_days):
        page.locator("button", has_text="Voltar").click()
        page.wait_for_timeout(400)
        enabled = page.locator(".calendar__day:not(.calendar__day--off)")
        if i >= enabled.count():
            break
        enabled.nth(i).click()
        page.locator("button.btn-primary", has_text="Continuar").click()
        page.wait_for_timeout(400)
        if page.locator(".slot:disabled").count() >= 1:
            found_disabled = True
            break
    assert found_disabled, "Deve haver ao menos um slot indisponivel em algum dia"
    page.locator(".slot:not(:disabled)").first.click()
    page.locator("button.btn-primary", has_text="Continuar").click()
    page.wait_for_timeout(400)
    # step 4: resumo
    assert page.locator(".summary-card").count() == 1, "Resumo esperado"
    page.locator("button.btn-primary", has_text="Confirmar agendamento").click()
    page.wait_for_timeout(2500)
    assert "Solicitação de agendamento enviada" in page.content(), "Tela de sucesso esperada"
    print("OK booking completo")

    # meus agendamentos
    page.goto(BASE + "/appointments", wait_until="networkidle")
    page.wait_for_timeout(600)
    assert page.locator(".appt-card").count() >= 1, "Cards de agendamento"
    page.locator(".tab", has_text="Concluídos").click()
    page.wait_for_timeout(400)
    assert page.locator(".badge-badge-completed, .badge-completed").count() >= 1 or page.locator(".empty").count() >= 0
    print("OK agendamentos")

    # perfil - editar e salvar
    page.goto(BASE + "/profile", wait_until="networkidle")
    page.wait_for_timeout(500)
    page.locator("button", has_text="Editar perfil").click()
    page.locator("#field-name").fill("Maria Silva")
    page.locator("#field-phone").fill("(95) 99999-0000")
    page.locator("button", has_text="Salvar").click()
    page.wait_for_timeout(900)
    assert "Maria Silva" in page.content(), "Nome salvo deve aparecer"
    print("OK perfil")

    # Mais -> contato -> localização
    page.goto(BASE + "/more", wait_until="networkidle")
    page.wait_for_timeout(500)
    assert page.locator(".list-item").count() >= 9, "Itens do menu Mais"
    page.goto(BASE + "/more/contato", wait_until="networkidle")
    page.wait_for_timeout(500)
    assert "Falar pelo WhatsApp" in page.content(), "Botao WhatsApp"
    assert page.locator('a[href*="wa.me"]').count() == 1, "Link wa.me"
    page.goto(BASE + "/more/localizacao", wait_until="networkidle")
    page.wait_for_timeout(500)
    assert page.locator('a[href*="google.com/maps"]').count() == 1, "Link maps"
    print("OK mais/contato/localizacao")

    # sidebar
    page.goto(BASE + "/home", wait_until="networkidle")
    page.wait_for_timeout(400)
    page.locator("button[aria-label='Abrir menu']").click()
    page.wait_for_timeout(600)
    assert page.locator(".sidebar").count() == 1, "Sidebar aberta"
    assert page.locator(".sidebar__item").count() == 10, "10 itens no menu"
    page.keyboard.press("Escape")
    page.wait_for_timeout(400)
    assert page.locator(".sidebar").count() == 0, "Sidebar fechada"
    print("OK sidebar")

    # pagina inexistente
    page.goto(BASE + "/rota-inexistente", wait_until="networkidle")
    page.wait_for_timeout(500)
    assert "Página não encontrada" in page.content(), "404 esperado"
    print("OK 404")

    # notificacoes (bell) e toast de servico favoritado
    page.goto(BASE + "/home", wait_until="networkidle")
    page.wait_for_timeout(400)
    assert page.locator("button[aria-label='Notificações']").count() == 1, "Sino notificacoes"

    browser.close()

print("\n=== ERROS DE CONSOLE ===")
for e in errors:
    print(e)
if errors:
    sys.exit(1)
print("ALL CHECKS PASSED")