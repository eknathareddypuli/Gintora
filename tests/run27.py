import re
from playwright.sync_api import sync_playwright
URL='file:///home/claude/numberlings/index.html#qa'
errs=[];ok=[]
def chk(c,m): (ok if c else errs).append(m)
BAN=re.compile(r"\b(wrong|bad|stupid|dumb|die|dead|kill|hurt|fail\w*|hate|lose|lost)\b",re.I)
def setup(pg,band=2,**kw):
    pg.evaluate("""([b,kw])=>{const DB=window.__db();DB.profiles=[{id:'t',name:'Kid',avatar:'🦊',band:b,bv:2,hatched:true,quest:true}];DB.last='t';window.__fix(DB.profiles[0]);const p=DB.profiles[0];p.tc=kw.tc||{};p.seen=kw.seen||{};Object.assign(p.gems,kw.gems||{});window.__save();window.__go('map');}""",[band,kw])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':390,'height':800})
    pg.on('pageerror',lambda e:errs.append(('pageerror',str(e))))
    pg.on('request',lambda r:errs.append(('net',r.url)) if not r.url.startswith(('file:','data:','blob:')) else None)
    pg.goto(URL);pg.wait_for_timeout(300)
    # ---------- content rules: fables, arcs, songs ----------
    t=pg.evaluate("window.__txt()")
    cap={1:7,2:14,3:20}
    for bk in t['BOOKS']:
        if bk.get('cat')!='fable':continue
        for i,pgx in enumerate(bk['pages']):
            for s in re.split(r'(?<=[.!?])\s+',pgx[0]):
                chk(len(s.split())<=cap[bk['lv']],f"fable {bk['id']} p{i+1} sentence too long ({len(s.split())}): {s}")
            chk(not BAN.search(pgx[0]),f"fable banned word {bk['id']} p{i+1}")
        chk(bool(bk.get('moral')),'moral '+bk['id']);chk(len(bk['pages'])==7,'7 pages '+bk['id'])
        for q in bk['q']:chk(len(set(q[1:4]))==3 and len(q)==4,'fable question options '+bk['id'])
    chk(sum(1 for b2 in t['BOOKS'] if b2.get('cat')=='fable')==9,'nine fables')
    chk(len(t['ARCS'])==5,'five arcs')
    for a in t['ARCS']:
        chk(len(a['lines'])==6,'arc lines '+a['id'])
        for l in a['lines']:chk(len(l.split())<=20 and not BAN.search(l),'arc line '+l)
    for k in ['lantern','glow','slow','mkt','wtree','kind']:
        s=t['SONGS'].get(k);chk(bool(s) and len(s['lines'])>=4 and all(len(l.split())<=9 and not BAN.search(l) for l in s['lines']),'song '+k)
    # ---------- teach card ----------
    done=False
    for attempt in range(8):
        setup(pg,2);pg.wait_for_timeout(400)
        pg.click('.world[data-w=garden]');pg.wait_for_selector('[data-act=storyGo]');pg.click('[data-act=storyGo]');pg.wait_for_timeout(600)
        r=pg.evaluate("window.__qa()");chk(r['screen']=='play','teach starts on play')
        chk(pg.locator('#tcbar').count()==1,'teach bar');chk('Watch' in pg.inner_text('#tcbar'),'watch phase')
        pg.evaluate("document.querySelector('.ans-btn')&&document.querySelector('.ans-btn').click()");pg.wait_for_timeout(200)
        chk(pg.evaluate("window.__db().profiles[0].stats.garden.a")==0,'demo tap not counted')
        pg.wait_for_timeout(9800)
        chk('together' in pg.inner_text('#tcbar'),'try phase after demo')
        ans=pg.evaluate("String(window.__qa().q.ans)");sel=f'.ans-btn[data-v="{ans}"]'
        if not pg.locator(sel).count():continue
        pg.click(sel,force=True);pg.wait_for_timeout(2600)
        chk(pg.evaluate("window.__qa().screen")=='story','teach done story')
        pg.click('[data-act=storyGo]');pg.wait_for_timeout(800)
        chk(pg.evaluate("window.__qa().screen")=='play','round starts after teach')
        chk(pg.evaluate("window.__db().profiles[0].tc.garden")==1,'tc saved')
        chk(pg.evaluate("window.__db().profiles[0].stats.garden.a")==0,'teach not counted in stats')
        done=True;break
    chk(done,'teach flow completed with a button question')
    # skip button
    setup(pg,2,seen={'ocean':1});pg.wait_for_timeout(300)
    pg.click('.world[data-w=ocean]');pg.wait_for_timeout(900)
    if pg.evaluate("window.__qa().screen")=='story':pg.click('[data-act=storyGo]');pg.wait_for_timeout(600)
    pg.click('[data-act=teachSkip]');pg.wait_for_timeout(500)
    chk(pg.locator('#tcbar').count()==0 and pg.evaluate("window.__db().profiles[0].tc.ocean")==1,'skip works')
    # taught worlds go straight to round
    setup(pg,2,seen={'meadow':1},tc={'meadow':1});pg.wait_for_timeout(300)
    pg.click('.world[data-w=meadow]');pg.wait_for_timeout(900);chk(pg.locator('#tcbar').count()==0,'no teach if already taught')
    # ---------- Help Ginny ----------
    for band in (0,2,4):
        setup(pg,band);pg.wait_for_timeout(300)
        pg.click('[data-act=hgStart]');pg.wait_for_timeout(500)
        chk(pg.evaluate("window.__qa().screen")=='hg',f'b{band} help screen')
        for i in range(5):
            h=pg.evaluate("({right:window.__hg().q.right,truth:window.__hg().q.truth,kind:window.__hg().q.kind})")
            btns=pg.locator('.hgbtn').count();chk(btns in (2,3),f'b{band} q{i} buttons {btns}')
            if i==3:  # one deliberate mistake: say the opposite
                pg.click(f'[data-act=hgJudge][data-v={"no" if h["right"] else "yes"}]');pg.wait_for_timeout(2600)
                chk(pg.locator('[data-act=hgNext]').count()==1,f'b{band} reveal after wrong judge')
                pg.click('[data-act=hgNext]');pg.wait_for_timeout(500);continue
            pg.click(f'[data-act=hgJudge][data-v={"yes" if h["right"] else "no"}]');pg.wait_for_timeout(300)
            if not h['right']:
                pg.click(f'[data-act=hgPick][data-v="{h["truth"]}"]')
            pg.wait_for_timeout(2600)
        chk(pg.evaluate("window.__qa().screen")=='hgEnd',f'b{band} end screen')
        chk(pg.locator('.stars .on').count()>=2,f'b{band} stars')
        chk(pg.evaluate("window.__db().profiles[0].help.n")==1,f'b{band} help saved')
    # ---------- story arcs ----------
    setup(pg,2);pg.wait_for_timeout(400)
    chk(pg.locator('.arccard').count()==1,'arc card on map');chk('Chapter 1' in pg.inner_text('.arccard'),'chapter 1 title')
    pg.evaluate("""()=>{const p=window.__db().profiles[0];window.__go('road');}""");pg.wait_for_timeout(500)
    chk(pg.locator('.rchap').count()>=3,'chapter labels on road')
    # finish five stops
    setup(pg,2);pg.wait_for_timeout(300)
    stops=pg.evaluate("[...document.querySelectorAll('.roadstrip .stop')].length")
    ws=pg.evaluate("(()=>{const p=window.__db().profiles[0];return window.__roadws?window.__roadws():null})()")
    pg.evaluate("window.__go('road')");pg.wait_for_timeout(300)
    order=pg.evaluate("[...document.querySelectorAll('.roadmap .stop')].map(e=>e.dataset.w)")
    pg.evaluate("""([o])=>{const p=window.__db().profiles[0];o.slice(0,4).forEach(w=>p.gems[w]=3);p.roadAt=0;window.__save();window.__go('map');}""",[order]);pg.wait_for_timeout(600)
    chk('Piece four' in pg.inner_text('.arccard') or 'four' in pg.inner_text('.arccard').lower(),'beat 4 shown')
    pg.evaluate("""([o])=>{const p=window.__db().profiles[0];o.slice(0,5).forEach(w=>p.gems[w]=3);p.roadAt=4;window.__save();window.__go('map');}""",[order]);pg.wait_for_timeout(3600)
    chk(pg.evaluate("window.__qa().screen")=='story' and 'whole again' in pg.inner_text('#app'),'chapter finale story')
    chk(pg.evaluate("window.__db().profiles[0].arcDone[0]")==1,'arcDone saved')
    pg.click('[data-act=storyGo]');pg.wait_for_timeout(500)
    chk('Chapter 2' in pg.inner_text('.arccard'),'chapter 2 begins')
    # ---------- animation touches ----------
    setup(pg,2,tc={'garden':1});pg.wait_for_timeout(300)
    pg.evaluate("document.body.dataset.theme='ocean'");pg.mouse.click(200,300)
    pg.evaluate("window.__go('map')");pg.wait_for_timeout(200)
    pg.click('.world',force=True,no_wait_after=True);pg.wait_for_timeout(60);chk(pg.locator('.tbe,.tb').count()>=3,'tap burst')
    # counting tune: answer a count question correctly, items sing
    got=False
    for _ in range(14):
        pg.evaluate("window.__go('map')");pg.click('.world[data-w=garden]',force=True);pg.wait_for_timeout(500)
        if pg.evaluate("window.__qa().screen")=='story':pg.click('[data-act=storyGo]');pg.wait_for_timeout(400)
        ty=pg.evaluate("window.__qa().q.type")
        if ty=='count':
            if pg.evaluate("document.body.classList.contains('qfocus')")!=True:errs.append('qfocus missing')
            ans=pg.evaluate("String(window.__qa().q.ans)")
            pg.wait_for_timeout(600);pg.click(f'.ans-btn[data-v="{ans}"]',force=True);pg.wait_for_timeout(500)
            got=pg.locator('.item.sing').count()>=1;break
    chk(got,'counting tune: items sing on correct answer')
    # cloud transition
    setup(pg,2,tc={'garden':1,'ocean':1});pg.wait_for_timeout(300)
    pg.click('.world[data-w=garden]',force=True)
    try:
        pg.wait_for_selector('#cwipe',state='attached',timeout=4000);cw=True
    except Exception: cw=False
    chk(cw,'cloud wipe on entering world')
    # quirks: force one
    setup(pg,2);pg.wait_for_timeout(300)
    n=pg.evaluate("(()=>{let c=0;const o=window.__quirk&&window.__quirk();return o||0})()")
    b.close()
print('errors:',len(errs));[print(e) for e in errs[:30]];print('passes:',len(ok))
