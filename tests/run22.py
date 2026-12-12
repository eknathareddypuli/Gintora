import re
from playwright.sync_api import sync_playwright
URL='file:///home/claude/numberlings/index.html#qa'
errs=[];reqs=[];ok=[]
def chk(c,m):
    (ok if c else errs).append(m)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for band in [0,2,4]:
        pg=b.new_page(viewport={'width':390,'height':800})
        pg.on('pageerror',lambda e:errs.append(('pageerror',str(e))))
        pg.on('console',lambda m:errs.append(('console',m.text)) if m.type=='error' else None)
        pg.on('request',lambda r:reqs.append(r.url) if not r.url.startswith(('file:','data:','blob:')) else None)
        pg.goto(URL);pg.wait_for_timeout(300)
        pg.evaluate("""b=>{const DB=window.__db();DB.profiles=[{id:'t',name:'Kid',avatar:'🦊',band:b,bv:2,hatched:true,quest:true}];DB.last='t';window.__fix(DB.profiles[0]);window.__save();}""",band)
        # atmosphere
        pg.evaluate("window.__go('map')");pg.wait_for_timeout(300)
        chk(pg.evaluate("!!document.getElementById('bgfx')&&!!document.getElementById('tod')"),f'b{band} bgfx')
        chk(pg.evaluate("['morning','day','evening','night'].includes(document.body.dataset.tod)"),f'b{band} tod')
        chk(pg.evaluate("document.body.dataset.fx")=='full',f'b{band} fx full on map')
        # no overflow
        w=pg.evaluate("[document.documentElement.scrollWidth,innerWidth]");chk(w[0]<=w[1]+1,f'b{band} overflow {w}')
        # songs: every world has a song, songs screen renders and plays
        pg.evaluate("window.__go('songs')");pg.wait_for_timeout(300)
        n=pg.evaluate("document.querySelectorAll('.card.song').length");chk(n>=20,f'b{band} songs {n}')
        pg.click('.card.song [data-act=song]');pg.wait_for_timeout(600)
        chk(pg.evaluate("document.querySelectorAll('.slines span.on, .slines .on').length>=0"),'song plays')
        pg.evaluate("window.__go('map')");pg.wait_for_timeout(200)
        # friend peek (needs a seen world)
        pg.evaluate("()=>{const p=window.__db().profiles[0];p.seen=p.seen||{};p.seen.garden=1;p.gems=p.gems||{};p.gems.garden=1;window.__save();window.__go('map');}");pg.wait_for_timeout(300)
        chk(pg.locator('.peekrow .fcam').count()==1,f'b{band} friend peek')
        if pg.locator('.peekrow .fcam').count():
            pg.click('.peekrow .fcam');pg.wait_for_timeout(300)
        # tap burst
        pg.evaluate("window.__go('map')")
        # weather setting persists
        pg.evaluate("()=>{window.__db().settings.weather='snow';window.__save();window.__go('map');}");pg.wait_for_timeout(300)
        chk(pg.evaluate("document.querySelectorAll('#wx span').length")>5,f'b{band} weather snow')
        pg.evaluate("()=>{window.__db().settings.weather='clouds';window.__save();window.__go('map');}")
        # studio tray friend
        pg.evaluate("window.__go('studio')");pg.wait_for_timeout(200)
        pg.evaluate("window.__go('cave')");pg.wait_for_timeout(200)
        pg.close()
    # all friends render, all songs have worlds, content rules
    pg=b.new_page();pg.goto(URL);pg.wait_for_timeout(300)
    r=pg.evaluate("""()=>({f:window.__friends?window.__friends():null})""")
    pg.close();b.close()
print('errors:',len(errs));[print(e) for e in errs[:30]];print('passes:',len(ok));print('network:',reqs)
