from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 390, "height": 844})
    page.goto('http://localhost:5173/book?service=esmaltacao-gel', wait_until="networkidle")
    page.wait_for_timeout(600)
    page.locator("button.btn-primary", has_text="Continuar").click()
    page.wait_for_timeout(400)
    enabled = page.locator(".calendar__day:not(.calendar__day--off)")
    print("enabled days:", enabled.count())
    for i in range(min(6, enabled.count())):
        page.locator("button", has_text="Voltar").click() if i > 0 else None
        page.wait_for_timeout(150)
        enabled.nth(i).click()
        page.locator("button.btn-primary", has_text="Continuar").click()
        page.wait_for_timeout(300)
        slots = page.locator(".slot").all()
        row = [(s.inner_text().strip(), s.is_disabled()) for s in slots]
        print("day", i, "->", row)
    browser.close()