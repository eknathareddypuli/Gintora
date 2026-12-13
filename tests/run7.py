import sys,re
from playwright.sync_api import sync_playwright
URL='file:///home/claude/numberlings/index.html#qa'
LV={'meadow':range(0,5),'puzzle':range(0,4),'little':range(0,3)}
errs=[];reqs=[];seen=set()
CLICK="""v=>{const b=[...document.querySelectorAll('.ans-btn')].find(x=>x.dataset.v===v);b.click();}"""
WRONG="""a=>{const b=[...document.querySelectorAll('.ans-btn')].find(x=>x.dataset.v!==a);b.click();}"""
def seed(pg,w,L):
    skill={k:1 for k in ['garden','ocean','space','trail','bakery','meadow','puzzle','little']}; skill[w]=L
    db={'v':1,'profiles':[{'id':'t','name':'T','avatar':'🦊','band':1,'skill':skill,'seen':{k:1 for k in skill}}],'settings':{'sound':False,'speak':False,'music':False,'allWorlds':True,'breakMin':0},'last':'t'}
    pg.evaluate("d=>localStorage.setItem('gintora.v1',JSON.stringify(d))",db); pg.reload(); pg.wait_for_selector('.pbtn'); pg.click('.pbtn'); pg.wait_for_selector('.worlds')
def play(pg,w,L,wrong):
    pg.click(f'[data-w={w}]')
    for i in range(5):
        pg.wait_for_selector('#scene',timeout=8000); pg.wait_for_timeout(250)
        q=pg.evaluate("window.__qa().q"); seen.add((w,L,q['type']))
        if i==0: pg.screenshot(path=f'/home/claude/shots/N_{w}{L}.png')
        if q['type']=='spell':
            if i==wrong:
                wl=[t['c'] for t in q['tiles'] if t['c']!=q['word'][0]]
                pg.evaluate("c=>{[...document.querySelectorAll('.tile-b')].find(b=>b.textContent===c).click()}",wl[0]); pg.wait_for_timeout(200)
            for pos in range(len(q['word'])):
                pg.evaluate("c=>{[...document.querySelectorAll('.tile-b:not(.used)')].find(b=>b.textContent===c).click()}",q['word'][pos]); pg.wait_for_timeout(60)
        else:
            if i==wrong: pg.evaluate(WRONG,str(q['ans'])); pg.wait_for_timeout(300)
            pg.evaluate(CLICK,str(q['ans']))
        pg.wait_for_selector('.msg:has-text("🎉")',timeout=8000)
        if i<4: pg.wait_for_function(f"document.querySelectorAll('.dots i.d').length=={i+1}",timeout=8000)
    pg.wait_for_selector('.stars',timeout=8000); pg.click('[data-act=map]')
with sync_playwright() as p:
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=br.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True).new_page()
    pg.on('console',lambda m: errs.append((m.type,m.text)) if m.type in('error','warning') else None)
    pg.on('pageerror',lambda e: errs.append(('pageerror',str(e))))
    pg.on('request',lambda r: reqs.append(r.url) if not r.url.startswith(('file:','data:')) else None)
    pg.goto(URL)
    for w in sys.argv[1:]:
        for L in LV[w]:
            seed(pg,w,L); play(pg,w,L,wrong=(L%5)); print('ok',w,L,flush=True)
    br.close()
print('TYPES',sorted(seen)); print('ERRORS',errs); print('REQS',reqs)
