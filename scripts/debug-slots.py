from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 390, "height": 844})
    page.goto('http://localhost:5173/book', wait_until="networkidle")
    page.wait_for_timeout(700)
    page.locator("button.btn-primary", has_text="Continuar").click()
    page.wait_for_timeout(400)
    days = page.locator(".calendar__day:not(.calendar__day--off)")
    print("dias habilitados:", days.count())
    days.first.click()
    page.locator("button.btn-primary", has_text="Continuar").click()
    page.wait_for_timeout(400)
    for slot in page.locator(".slot").all():
        print(slot.inner_text().strip(), "disabled=", slot.is_disabled())
    browser.close()