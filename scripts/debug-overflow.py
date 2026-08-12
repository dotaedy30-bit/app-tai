from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    b = p.chromium.launch(headless=True)
    for route in ['/appointments', '/services/alongamento-f1']:
        page = b.new_page(viewport={'width': 320, 'height': 844})
        page.goto('http://localhost:5173' + route, wait_until='networkidle')
        page.wait_for_timeout(4300)
        info = page.evaluate('''() => {
          const w = document.documentElement.clientWidth;
          const out = { scrollW: document.documentElement.scrollWidth, els: [] };
          document.querySelectorAll('body *').forEach(el => {
            const r = el.getBoundingClientRect();
            if (r.right > w + 1) {
              let clipped = false;
              let anc = el.parentElement;
              while (anc && anc !== document.body) {
                const o = getComputedStyle(anc);
                if (['hidden','clip','auto','scroll'].includes(o.overflowX)) { clipped = true; break; }
                anc = anc.parentElement;
              }
              if (!clipped) {
                out.els.push(el.tagName + '.' + String(el.className).toString().split(' ').slice(0,4).join('.') + ' R=' + Math.round(r.right) + ' w=' + Math.round(r.width));
              }
            }
          });
          return out;
        }''')
        print(route, '-> scrollWidth =', info['scrollW'], '(view 320)')
        for e in info['els'][:20]:
            print('   ', e)
        b.close()