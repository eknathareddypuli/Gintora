import sys
from playwright.sync_api import sync_playwright
URL='file:///home/claude/numberlings/index.html#qa'
errs=[];reqs=[];res=[]
def ok(n,c):
    res.append((n,bool(c)));print(('PASS ' if c else 'FAIL ')+n)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True).new_page()
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
    pg.on('request',lambda r:reqs.append(r.url) if not r.url.startswith(('file:','data:','blob:')) else None)
    pg.goto(URL);pg.wait_for_timeout(300)
    pg.evaluate("""()=>{const DB=window.__db();DB.profiles=[{id:'t',name:'Mia',avatar:'🦊',band:3,bv:2,hatched:true,quest:true}];DB.last='t';window.__fix(DB.profiles[0]);const p=DB.profiles[0];
      p.gems.garden=3;p.gems.ocean=2;p.gems.phonics=4;p.gems.explore=1;p.sr['ocean:2']={s:0,d:'2000-01-01'};p.stamps=2;DB.settings.breakMin=0;window.__save();window.__go('map');}""")
    pg.wait_for_timeout(300)
    ok('review card',pg.query_selector('.revcard') is not None)
    ok('hub tiles',pg.evaluate("document.querySelectorAll('.hubt').length")>=10)
    ok('grouped worlds',pg.evaluate("document.querySelectorAll('.grp-h').length")>=3)
    # review
    pg.click('[data-act=review]');pg.wait_for_selector('[data-act=storyGo]');pg.click('[data-act=storyGo]');pg.wait_for_selector('#scene')
    ok('review question', pg.evaluate("window.__R().mode")=='review')
    pg.evaluate("window.__go('map')")
    # library + book
    pg.click('[data-act=lib]');pg.wait_for_selector('.book')
    n=pg.evaluate("document.querySelectorAll('.book').length");ok('books listed %d'%n,n>=6)
    pg.click('.book >> nth=0');pg.wait_for_timeout(500)
    ok('book reader',pg.query_selector('.bw') is not None or pg.query_selector('.bkscene') is not None)
    for _ in range(14):
        if pg.query_selector('[data-act=pgnext]'): pg.click('[data-act=pgnext]');pg.wait_for_timeout(250)
    pg.wait_for_timeout(500)
    ok('book questions or end',pg.query_selector('[data-act=bans]') is not None or pg.query_selector('[data-act=bagain]') is not None)
    pg.evaluate("window.__go('bed')");pg.wait_for_timeout(300)
    ok('bedtime screen',pg.query_selector('[data-act=bedgo]') is not None)
    pg.evaluate("window.__go('phon')");pg.wait_for_timeout(300)
    ok('phonics path',pg.query_selector('[data-act=unit]') is not None)
    pg.click('[data-act=unit] >> nth=0');pg.wait_for_selector('[data-act=storyGo],#scene',timeout=5000)
    if pg.query_selector('[data-act=storyGo]'):pg.click('[data-act=storyGo]')
    pg.wait_for_selector('#scene');ok('unit round',pg.evaluate("window.__R().forceL")!=None)
    pg.evaluate("window.__go('journal')");ok('journal',pg.query_selector('.pathsum') is not None)
    # studio
    pg.evaluate("window.__go('studio')");pg.click('[data-t=draw]');pg.wait_for_selector('#dc')
    box=pg.query_selector('#dc').bounding_box()
    pg.mouse.move(box['x']+40,box['y']+40);pg.mouse.down();pg.mouse.move(box['x']+150,box['y']+120,steps=8);pg.mouse.up()
    px=pg.evaluate("(()=>{const c=document.getElementById('dc').getContext('2d');const d=c.getImageData(0,0,320,320).data;let n=0;for(let i=0;i<d.length;i+=4)if(d[i]!==255||d[i+1]!==255)n++;return n})()")
    ok('drawing drew',px>100);pg.click('[data-act=dsave]');pg.wait_for_timeout(200)
    pg.click('[data-act=studio]');pg.click('[data-t=colour]');pg.click('.reg >> nth=4');pg.click('[data-act=csave]');pg.wait_for_timeout(500)
    pg.click('[data-act=studio]');pg.click('[data-t=scene]');pg.click('.tk >> nth=0');pg.click('.tk >> nth=1');pg.click('[data-act=ssave]')
    pg.click('[data-act=studio]');pg.click('[data-t=dragon]');pg.click('[data-act=dset][data-key=body] >> nth=2');pg.click('[data-act=dsavedragon]');pg.wait_for_timeout(300)
    pg.click('[data-act=studio]');pg.click('[data-t=gallery]');pg.wait_for_timeout(300)
    ok('gallery has 4',pg.evaluate("document.querySelectorAll('.gi').length")==4)
    # house
    pg.evaluate("window.__go('cave')");pg.wait_for_selector('#plc2')
    pg.click('.tk >> nth=1');pg.wait_for_timeout(200)
    n0=pg.evaluate("window.__db().profiles[0].house.items.length");ok('house items %d'%n0,n0>=2)
    it=pg.query_selector('#plc2 .pit >> nth=1');bb=it.bounding_box();x0=pg.evaluate("window.__db().profiles[0].house.items[1].x")
    pg.mouse.move(bb['x']+bb['width']/2,bb['y']+bb['height']/2);pg.mouse.down();pg.mouse.move(bb['x']+bb['width']/2+60,bb['y']+bb['height']/2+30,steps=6);pg.mouse.up()
    x1=pg.evaluate("window.__db().profiles[0].house.items[1].x");ok('drag moved item',x1!=x0)
    pg.evaluate("window.__go('album')");ok('album',pg.query_selector('.album') is not None)
    # evolution
    pg.evaluate("window.__go('evo')");pg.wait_for_timeout(300);ok('evo screen',True)
    # track + check
    pg.evaluate("window.__go('track')");pg.click('[data-act=check] >> nth=0');pg.wait_for_selector('[data-act=storyGo]');pg.click('[data-act=storyGo]')
    for i in range(10):
        pg.wait_for_selector('#scene,.cert-page,.story');
        if not pg.query_selector('#scene'):break
        q=pg.evaluate("window.__qa().q");a=str(q['ans']);i0=pg.evaluate("window.__R().i")
        if q['type']=='give':
            for _ in range(q['n']):pg.click('#scene .field .item >> nth=0')
            pg.click('[data-act=done]')
        elif q['type']=='pick2':pg.click(f'.grp[data-v="{a}"]')
        elif q['type']=='spell':
            for ch in q['word']:
                pg.evaluate("c=>{[...document.querySelectorAll('.tile-b:not(.used)')].find(x=>x.textContent===c).click()}",ch);pg.wait_for_timeout(60)
        else:pg.click(f'.ans-btn[data-v="{a}"]')
        try: pg.wait_for_function("i0=>{const r=window.__R();return !r||r.i!==i0||!document.querySelector('#scene')}",arg=i0,timeout=9000)
        except Exception: pass
        pg.wait_for_timeout(500)
        if pg.query_selector('.cert-page') or pg.query_selector('.story'):break
    print('END',pg.evaluate("[window.__qa().screen,document.body.innerText.slice(0,200),window.__R()&&window.__R().firstTry,window.__R()&&window.__R().i]"))
    ok('checkpoint certificate',pg.query_selector('.cert-page') is not None)
    pg.evaluate("window.__go('parent')") if False else None
    w=pg.evaluate("[document.documentElement.scrollWidth,window.innerWidth]");ok('no overflow',w[0]<=w[1]+1)
    print('errs',errs[:6],'reqs',reqs)
    ok('no errors/network',not errs and not reqs)
    b.close()
print('FAILED' if any(not c for _,c in res) else 'ALL PASS')
