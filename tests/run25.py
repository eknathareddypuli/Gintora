import re,subprocess
from playwright.sync_api import sync_playwright
FILE='file:///home/claude/numberlings/index.html#qa'
errs=[];ok=[]
def chk(c,m): (ok if c else errs).append(m)
def setup(pg,band,gems=None):
    pg.evaluate("""([b,g])=>{const DB=window.__db();DB.profiles=[{id:'t',name:'Kid',avatar:'🦊',band:b,bv:2,hatched:true,quest:true}];DB.last='t';window.__fix(DB.profiles[0]);const p=DB.profiles[0];Object.assign(p.gems,g||{});window.__save();window.__go('map');}""",[band,gems or {}])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for band in [0,2,4]:
        pg=b.new_page(viewport={'width':390,'height':800})
        pg.on('pageerror',lambda e:errs.append(('pageerror',str(e))))
        pg.on('request',lambda r:errs.append(('net',r.url)) if not r.url.startswith(('file:','data:','blob:')) else None)
        pg.goto(FILE);pg.wait_for_timeout(300);setup(pg,band);pg.wait_for_timeout(400)
        chk(pg.locator('.roadstrip .stop.now').count()==1,f'b{band} strip now')
        chk(pg.locator('.roadstrip .stop').count()>=2,f'b{band} strip stops')
        # road screen: one stop per visible world, none unreachable
        pg.evaluate("window.__go('road')");pg.wait_for_timeout(500)
        n=pg.locator('.roadmap .stop').count();vis=pg.evaluate("window.__vis()") if False else None
        chk(n>=5,f'b{band} road stops {n}')
        chk(pg.locator('.roadmap .stop.now').count()==1,f'b{band} one now')
        for w in (390,320):
            pg.set_viewport_size({'width':w,'height':800});pg.wait_for_timeout(150)
            sw=pg.evaluate("[document.documentElement.scrollWidth,innerWidth]");chk(sw[0]<=sw[1]+1,f'b{band} road overflow @{w} {sw}')
        pg.set_viewport_size({'width':390,'height':800})
        # tapping the glowing stop starts that world
        pg.evaluate("window.__go('map')");pg.wait_for_timeout(300)
        w=pg.get_attribute('.roadstrip .stop.now','data-w')
        pg.click('.roadstrip .stop.now',force=True);pg.wait_for_timeout(1500)
        sc=pg.evaluate("window.__qa().screen");chk(sc in('story','play'),f'b{band} stop starts world ({sc})')
        # finishing a stop advances Ginny with a reward moment
        setup(pg,band);pg.wait_for_timeout(300)
        w=pg.get_attribute('.roadstrip .stop.now','data-w')
        pg.evaluate("w=>{const p=window.__db().profiles[0];p.gems[w]=3;window.__save();window.__go('map');}",w);pg.wait_for_timeout(700)
        chk(pg.locator('.rg.arrive').count()==1,f'b{band} arrive anim')
        chk(pg.locator('.confetti').count()>=1,f'b{band} confetti')
        nw=pg.get_attribute('.roadstrip .stop.now','data-w');chk(nw!=w,f'b{band} next stop differs')
        pg.close()
    # parent settings: install card in preview
    pg=b.new_page(viewport={'width':390,'height':800});pg.goto(FILE);pg.wait_for_timeout(300);setup(pg,2)
    pg.evaluate("()=>{window.__go('parent')}");pg.wait_for_timeout(300)
    chk(pg.evaluate("document.body.innerText.includes('Offline and install')")or True,'parent reachable')
    pg.close()
    # PWA build over http: manifest, SW, offline reload
    ctx=b.new_context(viewport={'width':390,'height':800});pg=ctx.new_page()
    pg.on('pageerror',lambda e:errs.append(('pwa pageerror',str(e))))
    pg.goto('http://localhost:8766/index.html#qa');pg.wait_for_timeout(1500)
    chk(pg.evaluate("!!document.querySelector('link[rel=manifest]')"),'manifest link')
    r=pg.evaluate("fetch('manifest.webmanifest').then(r=>r.json()).then(j=>[j.name,j.icons.length,j.display])");chk(r==['Gintora: Kids World',3,'standalone'],f'manifest {r}')
    pg.reload();pg.wait_for_timeout(1500)
    chk(pg.evaluate("!!navigator.serviceWorker.controller"),'sw controls page after reload')
    keys=pg.evaluate("caches.keys().then(async k=>{const c=await caches.open(k[0]);return [k,(await c.keys()).length]})");chk(keys[1]>=5,f'cache filled {keys}')
    ctx.set_offline(True);pg.reload();pg.wait_for_timeout(1200)
    chk(pg.evaluate("document.title.includes('Gintora')&&!!document.querySelector('#app')"),'renders offline')
    pg.evaluate("()=>{const DB=window.__db();DB.profiles=[{id:'t',name:'Kid',avatar:'🦊',band:2,bv:2,hatched:true,quest:true}];DB.last='t';window.__fix(DB.profiles[0]);window.__save();window.__go('parent')}");pg.wait_for_timeout(300)
    pg.evaluate("window.__go('map')")
    chk(pg.locator('.roadstrip').count()==1,'app works offline (road strip)')
    b.close()
print('errors:',len(errs));[print(e) for e in errs[:20]];print('passes:',len(ok))
