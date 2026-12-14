import re,sys,json
from playwright.sync_api import sync_playwright
URL='file:///home/claude/numberlings/index.html#qa'
BAND=int(sys.argv[1]) if len(sys.argv)>1 else 3
errs=[];reqs=[]
def answer(pg,q):
    t=q['type'];a=str(q['ans'])
    if t=='give':
        for _ in range(q['n']): pg.click('#scene .field .item >> nth=0')
        pg.click('[data-act=done]')
    elif t=='pick2': pg.click(f'.grp[data-v="{a}"]')
    elif t=='spell':
        for ch in q['word']:
            pg.evaluate("c=>{const b=[...document.querySelectorAll('.tile-b:not(.used)')].find(x=>x.textContent===c);b.click()}",ch)
            pg.wait_for_timeout(60)
    else: pg.click(f'.ans-btn[data-v="{a}"]')
def noover(pg,label):
    w=pg.evaluate("[document.documentElement.scrollWidth,window.innerWidth]")
    assert w[0]<=w[1]+1,('horizontal overflow',label,w)
def settle(pg):
    pg.wait_for_function("()=>{const m=document.querySelector('#msg');return !m||!m.textContent||document.querySelector('.story,.end,.bubble')&&!document.querySelector('#scene')}",timeout=9000)
def play_questions(pg,n,label):
    seen=[]
    for i in range(n):
        pg.wait_for_selector('#scene',timeout=8000); pg.wait_for_timeout(200)
        q=pg.evaluate("window.__qa().q"); seen.append(q['type'])
        if i==0: pg.screenshot(path=f'/home/claude/shots/v5_{label}.png')
        i0=pg.evaluate('window.__R().i'); answer(pg,q)
        pg.wait_for_function("i0=>{const r=window.__R();return !r||r.i!==i0||!document.querySelector('#scene')}",arg=i0,timeout=12000)
        pg.wait_for_timeout(300)
    return seen
with sync_playwright() as p:
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=br.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True).new_page()
    pg.on('console',lambda m: errs.append((m.type,m.text)) if m.type in('error','warning') else None)
    pg.on('pageerror',lambda e: errs.append(('pageerror',str(e))))
    pg.on('request',lambda r: reqs.append(r.url) if not r.url.startswith(('file:','data:')) else None)
    pg.goto(URL); pg.wait_for_timeout(300)
    pg.click('[data-act=newPlayer]')
    a,b=[int(x) for x in re.findall(r'\d+',pg.inner_text('.gate .big'))[:2]]
    pg.fill('#gate-in',str(a*b)); pg.click('[data-act=gateGo]')
    pg.fill('#nick','Mia'); pg.click(f'[data-act=band][data-v="{BAND}"]'); pg.click('[data-act=saveNew]')
    pg.click('[data-act=welNext]'); pg.click('[data-act=welGo]')
    pg.wait_for_selector('.egg')
    for _ in range(3): pg.click('.egg',force=True); pg.wait_for_timeout(150)
    pg.click('[data-act=hatchGo]'); pg.click('[data-act=magicSkip]'); pg.wait_for_selector('[data-act=storyGo]'); pg.click('[data-act=storyGo]')
    # welcome quest: 6 questions
    pg.wait_for_selector('#scene'); play_questions(pg,pg.evaluate('window.__R().total'),'quest')
    pg.wait_for_selector('[data-act=storyGo2]'); print('first-run buttons:',pg.inner_text('.story .btn.primary,.story [data-act=storyGo]')); pg.click('[data-act=storyGo2]'); pg.wait_for_selector('.worlds')
    ws=pg.evaluate("[...document.querySelectorAll('.world')].map(x=>x.dataset.w)")
    print('band',BAND,'map worlds',len(ws),ws); noover(pg,'map')
    pg.screenshot(path=f'/home/claude/shots/v5_map_b{BAND}.png',full_page=True)
    print('mission card:',pg.inner_text('.mission').replace('\n',' | '))
    # --- daily mission: 9 questions
    pg.click('[data-act=mission]'); pg.wait_for_selector('[data-act=storyGo]'); print('mission intro:',pg.inner_text('.bubble')); pg.click('[data-act=storyGo]'); pg.wait_for_selector('[data-act=teachSkip],#scene'); (pg.click('[data-act=teachSkip]') if pg.query_selector('[data-act=teachSkip]') else None)
    types=play_questions(pg,9,'mission')
    pg.wait_for_selector('.story'); print('mission end:',pg.inner_text('.bubble')); pg.screenshot(path=f'/home/claude/shots/v5_mission_end_b{BAND}.png')
    pg.click('[data-act=storyGo]'); pg.wait_for_selector('.story'); print('storybook page:',pg.inner_text('.bubble')[:60]); pg.evaluate("window.__go('map')"); pg.wait_for_selector('.worlds')
    d=pg.evaluate("window.__db().profiles[0]")
    print('stamps',d['stamps'],'mission',d['mission'],'gems',{k:v for k,v in d['gems'].items() if v})
    assert d['stamps']==1 and d['mission'] and sum(d['gems'].values())>=3
    print('mission card after:',pg.inner_text('.mission').replace('\n',' | '))
    # --- one full round in every visible world
    for w in ws:
        pg.click(f'.world[data-w={w}]'); pg.wait_for_selector('[data-act=storyGo]'); pg.click('[data-act=storyGo]'); pg.wait_for_selector('[data-act=teachSkip],#scene'); (pg.click('[data-act=teachSkip]') if pg.query_selector('[data-act=teachSkip]') else None)
        t=play_questions(pg,5,'w_'+w+f'_b{BAND}')
        pg.wait_for_selector('.gemget',timeout=8000)
        print(w,'types',sorted(set(t)),'OK')
        pg.click('[data-act=map]'); pg.wait_for_selector('.worlds')
    # --- path, stickers, cave+wardrobe, songs, calm
    pg.click('[data-act=path]'); pg.wait_for_selector('.pathw'); noover(pg,'path'); print('path:',pg.inner_text('.pathsum')); pg.screenshot(path=f'/home/claude/shots/v5_path_b{BAND}.png',full_page=True); pg.click('[data-act=map]')
    pg.click('[data-act=stickers]'); pg.wait_for_selector('.sb'); print('stamps card:',pg.inner_text('.sb .card').replace('\n',' ')[:60]); pg.click('[data-act=map]')
    pg.click('[data-act=cave]'); pg.wait_for_selector('.ward'); n=pg.evaluate("document.querySelectorAll('.ward .btn:not([disabled])').length"); noover(pg,'cave'); print('wardrobe unlocked buttons',n)
    pg.click('.ward [data-act=wear]:not([data-v=auto]) >> nth=0'); pg.wait_for_timeout(200)
    print('wear',pg.evaluate("window.__db().profiles[0].wear")); pg.screenshot(path=f'/home/claude/shots/v5_cave_b{BAND}.png',full_page=True)
    pg.click('[data-act=map]')
    pg.click('[data-act=songs]'); pg.wait_for_selector('.song')
    ks=pg.evaluate("[...document.querySelectorAll('[data-act=song]')].map(x=>x.dataset.k)"); print('songs',ks); assert set(['abc','days','colours','breathe']).issubset(ks)
    pg.click('[data-act=song][data-k=abc]'); pg.wait_for_timeout(1800)
    print('song highlight on:',pg.evaluate("document.querySelectorAll('#sl_abc span.on').length"),'words lit:',pg.evaluate("document.querySelectorAll('#sl_abc i.w').length"))
    pg.click('[data-act=map]')
    pg.click('[data-act=calm]'); pg.wait_for_selector('.breath'); pg.click('[data-act=calmGo]'); pg.wait_for_timeout(2500)
    print('calm msg:',pg.inner_text('#bmsg'),'class',pg.get_attribute('#breath','class')); pg.screenshot(path=f'/home/claude/shots/v5_calm_b{BAND}.png')
    pg.wait_for_timeout(3000); print('calm out:',pg.inner_text('#bmsg'),pg.get_attribute('#breath','class'))
    pg.click('[data-act=calmEnd]'); pg.wait_for_selector('.worlds')
    # --- settings: festival
    pg.click('[data-act=grownups]'); a,b=[int(x) for x in re.findall(r'\d+',pg.inner_text('.gate .big'))[:2]]
    pg.fill('#gate-in',str(a*b)); pg.click('[data-act=gateGo]'); pg.click('[data-t=settings]'); pg.select_option('#festSel','diwali'); pg.wait_for_timeout(200)
    pg.click('[data-t=summary]'); print('summary:',pg.inner_text('.pcard')[:330].replace('\n',' | '))
    pg.click('[data-t=progress]'); print('progress rows',pg.evaluate("document.querySelectorAll('.prow').length"))
    pg.click('[data-t=plans]'); print('plans ok',len(pg.inner_text('.card')))
    pg.click('[data-act=home]'); pg.wait_for_selector('.plist'); pg.click('.pbtn'); pg.wait_for_selector('.worlds')
    print('festival banner:',pg.inner_text('.festb') if pg.query_selector('.festb') else None,'amb spans',pg.evaluate("document.querySelectorAll('#amb span').length"))
    pg.screenshot(path=f'/home/claude/shots/v5_map_fest_b{BAND}.png')
    print('errors',errs[:8],'requests',reqs)
    assert not errs and not reqs
    br.close()
