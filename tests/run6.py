import re
from playwright.sync_api import sync_playwright
URL='file:///home/claude/numberlings/index.html#qa'
errs=[];reqs=[]
with sync_playwright() as p:
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=br.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True).new_page()
    pg.on('console',lambda m: errs.append((m.type,m.text)) if m.type in('error','warning') else None)
    pg.on('pageerror',lambda e: errs.append(('pageerror',str(e))))
    pg.on('request',lambda r: reqs.append(r.url) if not r.url.startswith(('file:','data:')) else None)
    pg.goto(URL); pg.wait_for_timeout(400)
    pg.screenshot(path='/home/claude/shots/v4_home.png')
    # create player through gate
    pg.click('[data-act=newPlayer]')
    a,b=[int(x) for x in re.findall(r'\d+',pg.inner_text('.gate .big'))[:2]]
    pg.fill('#gate-in',str(a*b)); pg.click('[data-act=gateGo]')
    pg.fill('#nick','Mia'); pg.click('[data-act=saveNew]')
    pg.click('[data-act=welNext]'); pg.click('[data-act=welGo]')
    pg.wait_for_selector('.egg'); pg.screenshot(path='/home/claude/shots/v4_egg.png')
    for _ in range(3): pg.click('.egg',force=True); pg.wait_for_timeout(150)
    pg.wait_for_selector('[data-act=hatchGo]'); pg.screenshot(path='/home/claude/shots/v4_hatched.png'); pg.click('[data-act=hatchGo]')
    pg.wait_for_selector('[data-act=storyGo]'); print('quest intro:',pg.inner_text('.story .bubble')); pg.click('[data-act=storyGo]')
    # solve quest by trusting solver from run2
    import importlib.util,sys
    sys.argv=['x']
    src=open('run2.py').read().split("worlds=sys.argv[1:]")[0]
    ns={}; exec(src,ns)
    for i in range(6):
        pg.wait_for_selector('#scene'); pg.wait_for_timeout(250)
        q=pg.evaluate("window.__qa().q")
        if q['type'] in ('give','count','find','pick2','flash','add','sub') and q['type'] not in ('flash',):
            kind,val,tag=ns['solve'](pg)
            if kind=='give':
                for _ in range(val): pg.click('#scene .field .item >> nth=0')
                pg.click('[data-act=done]')
            else: pg.click(f"{'.ans-btn' if kind=='ans' else '.grp'}[data-v=\"{val}\"]")
        else:
            pg.evaluate("v=>{[...document.querySelectorAll('.ans-btn')].find(x=>x.dataset.v===v).click()}",str(q['ans']))
        pg.wait_for_selector('.msg:has-text("🎉")')
        if i<5: pg.wait_for_function(f"document.querySelectorAll('.dots i.d').length=={i+1}")
    pg.wait_for_selector('[data-act=storyGo]'); print('quest done:',pg.inner_text('.story .bubble')); pg.click('[data-act=storyGo]')
    pg.wait_for_selector('.worlds'); pg.screenshot(path='/home/claude/shots/v4_map.png')
    print('skills after quest:',pg.evaluate("JSON.parse(localStorage.getItem('gintora.v1')).profiles[0].skill"))
    # world intro story
    pg.click('[data-w=garden]'); pg.wait_for_selector('[data-act=storyGo]'); print('story:',pg.inner_text('.story .bubble')); pg.screenshot(path='/home/claude/shots/v4_story.png'); pg.click('[data-act=storyGo]')
    pg.wait_for_selector('#scene')
    # wrong answer to see diagnosis
    pg.wait_for_timeout(300)
    kind,val,tag=ns['solve'](pg)
    if kind=='ans':
        alts=[b.get_attribute('data-v') for b in pg.query_selector_all('.ans-btn') if b.get_attribute('data-v')!=val]
        pg.click(f'.ans-btn[data-v="{alts[0]}"]'); pg.wait_for_timeout(300); print('retry msg:',pg.inner_text('#msg')); pg.screenshot(path='/home/claude/shots/v4_play_wrong.png')
    # idle antics + talking classes
    pg.click('[data-act=map]'); pg.wait_for_selector('.worlds')
    for a in ['yawn','tail','bfly','scratch','sneeze']:
        pg.evaluate(f"document.querySelector('.ginny').classList.add('i-{a}')"); pg.wait_for_timeout(500)
        pg.screenshot(path=f'/home/claude/shots/v4_idle_{a}.png',clip={'x':0,'y':60,'width':390,'height':250})
        pg.evaluate(f"document.querySelector('.ginny').classList.remove('i-{a}')")
    pg.evaluate("document.body.classList.add('talking')"); pg.wait_for_timeout(200); pg.screenshot(path='/home/claude/shots/v4_talk.png',clip={'x':0,'y':60,'width':390,'height':250}); pg.evaluate("document.body.classList.remove('talking')")
    for s,act in [('cave','cave'),('songs','songs')]:
        pg.click(f'[data-act={act}]'); pg.wait_for_timeout(300); pg.screenshot(path=f'/home/claude/shots/v4_{s}.png'); pg.click('[data-act=map]'); pg.wait_for_selector('.worlds')
    pg.click('[data-act=songs]'); pg.click('[data-act=song][data-k=ten]'); pg.wait_for_timeout(1500); print('song line on:',pg.inner_text('.slines span.on')); pg.click('[data-act=map]')
    # gems/lantern: give 9 gems then play a round
    pg.evaluate("()=>{const d=JSON.parse(localStorage.getItem('gintora.v1'));d.profiles[0].gems.garden=9;d.profiles[0].seen={garden:1,ocean:1,space:1,trail:1,bakery:1};localStorage.setItem('gintora.v1',JSON.stringify(d));}"); pg.reload(); pg.click('.pbtn'); pg.wait_for_selector('.worlds')
    pg.click('[data-w=garden]')
    for i in range(5):
        pg.wait_for_selector('#scene'); pg.wait_for_timeout(250)
        kind,val,tag=ns['solve'](pg)
        if kind=='give':
            for _ in range(val): pg.click('#scene .field .item >> nth=0')
            pg.click('[data-act=done]')
        else: pg.click(f"{'.ans-btn' if kind=='ans' else '.grp'}[data-v=\"{val}\"]")
        pg.wait_for_selector('.msg:has-text("🎉")')
        if i<4: pg.wait_for_function(f"document.querySelectorAll('.dots i.d').length=={i+1}")
    pg.wait_for_selector('.gemget'); print('end title:',pg.inner_text('.card h2')); pg.screenshot(path='/home/claude/shots/v4_end.png')
    # parent
    pg.click('[data-act=map]'); pg.click('[data-act=grownups]')
    a,b=[int(x) for x in re.findall(r'\d+',pg.inner_text('.gate .big'))[:2]]
    pg.fill('#gate-in',str(a*b)); pg.click('[data-act=gateGo]')
    for t in ['summary','progress','settings']:
        pg.click(f'[data-t={t}]'); pg.wait_for_timeout(150); pg.screenshot(path=f'/home/claude/shots/v4_par_{t}.png',full_page=True)
    br.close()
print('ERRORS',errs); print('REQS',reqs)
