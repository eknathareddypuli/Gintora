import re,json
from playwright.sync_api import sync_playwright
URL='file:///home/claude/numberlings/index.html#qa'
errs=[]
OLD={"v":1,"profiles":[{"id":"pold","name":"Old","avatar":"🐼","band":1,"bv":2,"skill":{"garden":2,"ocean":1,"space":1,"trail":1,"bakery":1,"meadow":1,"puzzle":1,"little":1},"stars":{"garden":9,"ocean":3},"gems":{"garden":4,"ocean":2},"recent":{},"stats":{"garden":{"a":10,"c":8}},"reviewDue":{},"seen":{"garden":1},"placed":[],"errs":{},"log":[],"taught":1,"hatched":True,"quest":True,"lastMiss":{},"room":[0],"festival":False}],"settings":{"sound":True,"speak":True,"music":True,"calm":False,"allWorlds":False,"breakMin":15},"last":"pold"}
with sync_playwright() as p:
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    ctx=br.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True)
    ctx.add_init_script("localStorage.setItem('gintora.v1',%s)"%json.dumps(json.dumps(OLD)))
    pg=ctx.new_page()
    pg.on('console',lambda m: errs.append(m.text) if m.type in('error','warning') else None)
    pg.on('pageerror',lambda e: errs.append(str(e)))
    pg.goto(URL); pg.wait_for_timeout(300)
    pg.click('.pbtn'); pg.wait_for_selector('.worlds')
    ws=pg.evaluate("[...document.querySelectorAll('.world')].map(x=>x.dataset.w)"); print('old profile (age 4) worlds',ws)
    d=pg.evaluate("window.__db().profiles[0]"); print('migrated fields',{k:d[k] for k in('stamps','wear','mission')},'skill keys',len(d['skill']),'gems',len(d['gems']))
    assert len(d['skill'])==20 and d['stamps']==0 and d['gems']['garden']==4
    # lantern + festival
    pg.evaluate("()=>{const p=window.__db().profiles[0];['garden','meadow','puzzle','little','feel','ocean','pond','wonder'].forEach(w=>{p.gems[w]=10;});p.gems.pond=9;p.ret.doors={moon:1,rainbow:1,dsky:1};p.tc=p.tc||{};['garden','meadow','puzzle','little','feel','ocean','pond','wonder'].forEach(w=>p.tc[w]=1);window.__save();window.__go('map');}")
    pg.wait_for_selector('.worlds')
    pg.click('[data-w=pond]'); pg.wait_for_selector('[data-act=storyGo]'); pg.click('[data-act=storyGo]')
    for i in range(5):
        pg.wait_for_selector('#scene'); pg.wait_for_timeout(200)
        q=pg.evaluate("window.__qa().q"); i0=pg.evaluate("window.__R().i"); pg.click(f'.ans-btn[data-v="{q["ans"]}"]')
        pg.wait_for_function("i0=>{const r=window.__R();return !r||r.i!==i0||document.querySelector('.gemget')||!document.querySelector('#scene')}",arg=i0,timeout=12000)
        pg.wait_for_timeout(300)
    pg.wait_for_selector('.gemget'); print('end title:',pg.inner_text('.card h2'))
    pg.click('[data-act=map]'); pg.wait_for_selector('.story'); print('finale:',pg.inner_text('.bubble')[:60]); print('festival flag',pg.evaluate("window.__db().profiles[0].festival"))
    assert pg.evaluate("window.__db().profiles[0].festival")==True
    print('errors',errs); assert not errs
    br.close()
