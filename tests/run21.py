from playwright.sync_api import sync_playwright
errs=[];reqs=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for vp in [(390,800),(1200,900)]:
        pg=b.new_page(viewport={'width':vp[0],'height':vp[1]})
        pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
        pg.on('request',lambda r:reqs.append(r.url) if not r.url.startswith(('file:','data:')) else None)
        pg.goto('file:///home/claude/site/index.html');pg.wait_for_timeout(300)
        for i in range(4):pg.click('#dq .item >> nth=%d'%i)
        pg.wait_for_timeout(1900)
        pg.click('.opt[data-v="2"]');pg.wait_for_timeout(300);hint=pg.inner_text('#db');pg.click('.opt[data-v="3"]');pg.wait_for_timeout(1700)
        pg.click('.opt[data-v="snake"]');pg.wait_for_timeout(1700)
        print(vp,'ended:',pg.inner_text('#db'),'| hint:',hint)
        w=pg.evaluate("[document.documentElement.scrollWidth,innerWidth]");print('overflow',w)
        assert w[0]<=w[1]+1
        pg.screenshot(path=f'/home/claude/shots/land_{vp[0]}.png',full_page=False)
        pg.goto('file:///home/claude/site/privacy.html');print('privacy ok',pg.inner_text('h1'))
        pg.close()
print('errs',errs,'reqs',reqs)
