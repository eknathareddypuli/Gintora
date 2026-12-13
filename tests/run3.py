import re
from playwright.sync_api import sync_playwright
URL='file:///home/claude/numberlings/index.html'
errs=[];reqs=[]
with sync_playwright() as p:
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=br.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True).new_page()
    pg.on('console',lambda m: errs.append((m.type,m.text)) if m.type in('error','warning') else None)
    pg.on('pageerror',lambda e: errs.append(('pageerror',str(e))))
    pg.on('request',lambda r: reqs.append(r.url) if not r.url.startswith(('file:','data:')) else None)
    pg.goto(URL)
    # old-format profile migration
    old={'v':1,'profiles':[{'id':'o','name':'Old','avatar':'🐼','band':2,'skill':{'garden':2,'ocean':1,'space':1},'stars':{'garden':4,'ocean':0,'space':0},'recent':{'garden':[],'ocean':[],'space':[]},'stats':{'garden':{'a':3,'c':2},'ocean':{'a':0,'c':0},'space':{'a':0,'c':0}}}],'settings':{'sound':True,'speak':True,'breakMin':15},'last':'o'}
    pg.evaluate("d=>localStorage.setItem('gintora.v1',JSON.stringify(d))",old); pg.reload(); pg.click('.pbtn'); pg.wait_for_selector('.worlds')
    print('worlds on map after migration:',len(pg.query_selector_all('.world')))
    pg.screenshot(path='/home/claude/shots/M_map5.png',full_page=True)
    pg.click('[data-act=home]')
    # new player age 8 via UI
    pg.click('[data-act=newPlayer]')
    a,b=map(int,re.findall(r'\d+',pg.inner_text('.gate .big'))[:2]); pg.fill('#gate-in',str(a*b)); pg.click('[data-act=gateGo]')
    pg.click('[data-act=band][data-v="3"]'); pg.fill('#nick','Eight'); pg.screenshot(path='/home/claude/shots/M_new.png')
    pg.click('[data-act=saveNew]'); pg.wait_for_selector('.worlds')
    print([t for t in pg.locator('.wtx small:nth-of-type(2)').all_inner_texts()])
    pg.click('[data-act=grownups]'); a,b=map(int,re.findall(r'\d+',pg.inner_text('.gate .big'))[:2]); pg.fill('#gate-in',str(a*b)); pg.click('[data-act=gateGo]')
    pg.screenshot(path='/home/claude/shots/M_parent.png',full_page=True)
    br.close()
print('ERRORS',errs,'REQS',reqs)
