import sys
from playwright.sync_api import sync_playwright

BASE = 'http://localhost:5173'
WIDTHS = [320, 360, 375, 390, 412, 430]
errors = []
fails = []

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)

    # ---------------------------------------------------------------
    # 1) Roteiro funcional + console + imagens (390px)
    # ---------------------------------------------------------------
    page = browser.new_page(viewport={"width": 390, "height": 844})
    page.on("console", lambda m: errors.append(f"[console {m.type}] {m.text}") if m.type == "error" else None)
    page.on("pageerror", lambda e: errors.append(f"[pageerror] {e}"))

    def check_no_overflow(tag):
        overflow = page.evaluate("document.documentElement.scrollWidth > window.innerWidth")
        if overflow:
            fails.append(f"{tag}: overflow horizontal detectado")

    def check_imgs(tag, expect_count):
        imgs = page.locator("img").all()
        if len(imgs) < expect_count:
            fails.append(f"{tag}: poucas imagens ({len(imgs)} < {expect_count})")
        broken = [i.get_attribute("src") for i in imgs if i.evaluate("el => el.complete && el.naturalWidth === 0")]
        if broken:
            fails.append(f"{tag}: imagens quebradas: {broken}")

    # Splash -> Home
    page.goto(BASE, wait_until="networkidle")
    page.wait_for_timeout(400)
    assert page.locator(".splash").count() == 1, "splash ausente"
    page.wait_for_timeout(3600)
    assert page.locator(".splash").count() == 0, "splash nao saiu"
    # logo real na home (img grande no hero)
    assert page.locator(".home-hero img").count() == 1, "logo grande na home ausente"
    assert "/icons/logo-tai-montessi.png" in (page.locator(".home-hero img").get_attribute("src") or ""), "logo incorreta"
    assert page.locator(".banner--photo img").count() == 1, "banner com foto"
    assert page.locator(".cat-scroll .cat-card").count() == 5
    check_imgs("home", 2)
    check_no_overflow("home")
    print("OK splash -> home (logo grande + banner foto)")

    # Serviços: cards com fotos
    page.locator(".bottomnav__item", has_text="Serviços").click()
    page.wait_for_timeout(900)
    n_cards = page.locator(".service-card").count()
    assert n_cards >= 6, f"cards={n_cards}"
    card_imgs = page.locator(".service-card .photo img").all()
    assert len(card_imgs) == n_cards, "todos os cards devem ter foto"
    broken = [i.get_attribute("src") for i in card_imgs if i.evaluate("el => el.complete && el.naturalWidth === 0")]
    assert not broken, f"fotos quebradas nos cards: {broken}"
    # filtro por categoria
    page.locator(".chip", has_text="Pedicure").click()
    page.wait_for_timeout(800)
    names = [c.inner_text() for c in page.locator(".service-card__name").all()]
    assert all("SPA" in n or "Manicure" in n for n in names), f"filtro pedicure errado: {names}"
    page.locator(".chip", has_text="Todos").click()
    page.wait_for_timeout(800)
    # busca
    page.locator(".searchbar input").fill("alongamento")
    page.wait_for_timeout(800)
    assert page.locator(".service-card").count() == 2, "busca alongamento (nome+descricao)"
    page.locator(".searchbar input").fill("zzz inexistente")
    page.wait_for_timeout(700)
    assert page.locator(".empty").count() == 1, "empty state da busca"
    page.locator(".searchbar input").fill("")
    page.wait_for_timeout(700)
    check_no_overflow("servicos")
    print("OK serviços (fotos reais, filtro, busca)")

    # Detalhe com foto no hero + galeria
    page.locator(".service-card").first.click()
    page.wait_for_timeout(900)
    assert page.locator(".detail-hero img").count() == 1, "foto hero detalhe"
    assert page.locator(".gallery-row img").count() == 3, "galeria com 3 fotos"
    check_imgs("detalhe", 4)
    check_no_overflow("detalhe")
    print("OK detalhe (hero foto + galeria)")

    # Booking completo
    page.locator(".sticky-cta button").click()
    page.wait_for_timeout(800)
    assert "/book?service=" in page.url
    assert page.locator(".book-service-item--selected").count() == 1
    sel_img = page.locator(".book-service-item--selected img")
    assert sel_img.count() == 1 and sel_img.evaluate("el => el.complete && el.naturalWidth > 0"), "foto do serviço selecionado"
    page.locator("button.btn-primary", has_text="Continuar").click()
    page.wait_for_timeout(400)
    assert page.locator(".calendar").count() == 1
    page.locator(".calendar__day:not(.calendar__day--off)").first.click()
    page.locator("button.btn-primary", has_text="Continuar").click()
    page.wait_for_timeout(400)
    assert page.locator(".slots").count() == 1
    assert page.locator(".slot:not(:disabled)").count() >= 1, "nenhum slot livre"
    page.locator(".slot:not(:disabled)").first.click()
    page.locator("button.btn-primary", has_text="Continuar").click()
    page.wait_for_timeout(400)
    assert page.locator(".summary-card").count() == 1
    assert page.locator(".summary-card img").count() == 1, "resumo com foto"
    page.locator("button.btn-primary", has_text="Confirmar agendamento").click()
    page.wait_for_timeout(1500)
    assert "Agendamento realizado com sucesso" in page.content()
    print("OK booking (com foto em todas as etapas)")

    # Agendamentos com fotos
    page.goto(BASE + "/appointments", wait_until="networkidle")
    page.wait_for_timeout(700)
    assert page.locator(".appt-card").count() >= 1
    broken = [i.get_attribute("src") for i in page.locator(".appt-card img").all() if i.evaluate("el => el.complete && el.naturalWidth === 0")]
    assert not broken, f"agendamentos: fotos quebradas {broken}"
    print("OK agendamentos (fotos)")

    # Favoritos
    page.goto(BASE + "/services", wait_until="networkidle")
    page.wait_for_timeout(800)
    page.locator("button[aria-label*='favorito']").first.click()
    page.wait_for_timeout(500)
    page.goto(BASE + "/favorites", wait_until="networkidle")
    page.wait_for_timeout(900)
    assert page.locator(".service-card").count() >= 1 and page.locator(".service-card img").count() >= 1
    print("OK favoritos (foto)")

    # Perfil + Mais + instalar
    page.goto(BASE + "/profile", wait_until="networkidle")
    page.wait_for_timeout(500)
    page.locator("button", has_text="Editar perfil").click()
    page.locator("#field-name").fill("Maria Silva")
    page.locator("button", has_text="Salvar").click()
    page.wait_for_timeout(900)
    assert "Maria Silva" in page.content()
    page.goto(BASE + "/more", wait_until="networkidle")
    page.wait_for_timeout(500)
    assert page.locator(".list-item").count() >= 9
    # "Instalar aplicativo" aparece apenas quando o navegador permite instalação (beforeinstallprompt)
    print("OK perfil + mais")

    # ---------------------------------------------
    # 2) Responsividade 320/360/375/390/412/430
    # ---------------------------------------------
    for w in WIDTHS:
        page.set_viewport_size({"width": w, "height": 844})
        for route in ["/home", "/services", "/services/alongamento-f1", "/book?service=esmaltacao-gel", "/appointments", "/more/contato", "/more/localizacao", "/profile"]:
            page.goto(BASE + route, wait_until="networkidle")
            page.wait_for_timeout(500)
            overflow = page.evaluate("document.documentElement.scrollWidth > window.innerWidth")
            if overflow:
                fails.append(f"{w}px {route}: overflow horizontal")
    print("OK larguras", WIDTHS, "sem overflow")

    # ---------------------------------------------
    # 3) PWA: manifest, sw, ícones, instalação
    # ---------------------------------------------
    m = page.evaluate("fetch('/manifest.webmanifest').then(r => r.json())")
    assert m["name"] == "Tai Montessi Estúdio", m.get("name")
    assert m["short_name"] == "Tai Montessi"
    assert m["display"] == "standalone"
    icon_paths = [i["src"] for i in m["icons"]]
    for icon in icon_paths:
        resp = page.evaluate(f"fetch('{icon}').then(r => r.status)")
        assert resp == 200, f"icone sem resposta: {icon}"
    sizes = [i["sizes"] for i in m["icons"]]
    assert "192x192" in sizes and "512x512" in sizes, str(sizes)
    sw = page.evaluate("fetch('/sw.js').then(r => r.text())")
    assert 'tai-montessi' in sw and 'addEventListener' in sw
    fav = page.evaluate("fetch('/favicon.png').then(r => r.status)")
    assert fav == 200
    page.goto(BASE + "/home", wait_until="networkidle")
    page.wait_for_timeout(600)
    favicon_link = page.locator("link[rel='icon']").first.get_attribute("href")
    assert "favicon.png" in (favicon_link or ""), f"favicon: {favicon_link}"
    # antesinstalar (mesmo sem evento real, o item deve existir apenas quando instalável)
    print("OK PWA (manifest válido, ícones 200, sw ok, favicon ok)")

    browser.close()

print()
if fails:
    print("=== FALHAS ===")
    for f in fails:
        print(" -", f)
if errors:
    print("=== ERROS DE CONSOLE ===")
    for e in errors:
        print(" -", e)
if not fails and not errors:
    print("ALL CHECKS PASSED")
    sys.exit(0)
sys.exit(1)