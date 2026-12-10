from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required'])
    pg=br.new_page(); errs=[]
    pg.on('console',lambda m: errs.append(m.text) if m.type in('error','warning') else None)
    pg.on('pageerror',lambda e: errs.append(str(e)))
    pg.goto('http://localhost:8765/index.html#qa'); pg.wait_for_timeout(300)
    pg.evaluate("window.__clip(true)")
    pg.mouse.click(100,100)   # user gesture
    pg.evaluate("window.__say('Hello','hello_clip')"); pg.wait_for_timeout(300)
    vals=[]
    for _ in range(30):
        vals.append(float(pg.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--mo')||'0'")));pg.wait_for_timeout(60)
    print('lip class',pg.evaluate("document.body.classList.contains('lip')"),'talking',pg.evaluate("document.body.classList.contains('talking')"),'audio',pg.evaluate("window.__audio()"))
    print('--mo min/max',min(vals),max(vals),'distinct',len(set(vals)))
    pg.wait_for_timeout(2200)
    print('after end: talking',pg.evaluate("document.body.classList.contains('talking')"),'lip',pg.evaluate("document.body.classList.contains('lip')"),'mo',pg.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--mo')"))
    # a missing clip falls back to speech without errors
    pg.evaluate("window.__say('Missing clip','nope_not_here')"); pg.wait_for_timeout(600)
    print('errors',errs)
    br.close()
