import sys,json
from playwright.sync_api import sync_playwright
URL='file:///home/claude/numberlings/index.html#qa'
errs=[];reqs=[]
SCREENS=['map','lib','bed','phon','journal','track','studio','cave','album','path','songs','stickers','calm','corner']
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for band in [0,2,3,4]:
        pg=b.new_page(viewport={'width':390,'height':800})
        pg.on('pageerror',lambda e:errs.append(('pageerror',str(e))))
        pg.on('console',lambda m:errs.append(('console',m.text)) if m.type=='error' else None)
        pg.on('request',lambda r:reqs.append(r.url) if not r.url.startswith(('file:','data:','blob:')) else None)
        pg.goto(URL);pg.wait_for_timeout(300)
        pg.evaluate("""b=>{const DB=window.__db();const id='t'+b;DB.profiles=[];const p=Object.assign({id,name:'Kid'+b,avatar:'🦊',band:b},window.__newp(b));DB.profiles.push(p);DB.last=id;window.__save();}""",band) if False else None
        # create via UI-less route
        pg.evaluate("""b=>{const DB=window.__db();DB.profiles=[{id:'t',name:'Kid',avatar:'🦊',band:b,bv:2,hatched:true,quest:true}];DB.last='t';window.__fix(DB.profiles[0]);window.__save();}""",band)
        for s in SCREENS:
            pg.evaluate("s=>window.__go(s)",s);pg.wait_for_timeout(120)
            w=pg.evaluate("[document.documentElement.scrollWidth,window.innerWidth]")
            if w[0]>w[1]+1:errs.append(('overflow',band,s,w))
        pg.close()
    b.close()
print('errors:',len(errs));[print(e) for e in errs[:30]];print('network:',reqs)
