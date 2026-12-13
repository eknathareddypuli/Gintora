import re
from playwright.sync_api import sync_playwright
URL='file:///home/claude/numberlings/index.html'
errs=[]
with sync_playwright() as p:
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=br.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,device_scale_factor=2).new_page()
    pg.on('console',lambda m: errs.append((m.type,m.text)) if m.type in('error','warning') else None)
    pg.on('pageerror',lambda e: errs.append(('pageerror',str(e))))
    pg.goto(URL)
    db={'v':1,'profiles':[{'id':'t','name':'Mia','avatar':'🦊','band':1,'skill':{'garden':2,'ocean':2,'space':2,'trail':1,'bakery':1},'stars':{},'recent':{},'stats':{}}],'settings':{'sound':False,'speak':False,'breakMin':0},'last':'t'}
    pg.evaluate("d=>localStorage.setItem('gintora.v1',JSON.stringify(d))",db); pg.reload(); pg.click('.pbtn'); pg.wait_for_selector('.worlds')
    for _ in range(12):
        pg.click('[data-w=ocean]'); pg.wait_for_selector('#scene'); 
        if pg.query_selector('.ans-btn'): break
        pg.click('[data-act=map]')
    sc=pg.inner_text('#scene'); m=re.search(r'(\d+)\s*\+\s*(\d+)',sc); ans=int(m.group(1))+int(m.group(2))
    pg.wait_for_timeout(300); pg.screenshot(path='/home/claude/shots/G3_play_happy.png')
    wrong=[b for b in pg.query_selector_all('.ans-btn') if b.get_attribute('data-v')!=str(ans)][0]
    wrong.click(); pg.wait_for_timeout(300); pg.screenshot(path='/home/claude/shots/G4_play_oops.png')
    pg.wait_for_timeout(2200); pg.screenshot(path='/home/claude/shots/G5_play_think.png')
    pg.click(f'.ans-btn[data-v="{ans}"]'); pg.wait_for_timeout(350); pg.screenshot(path='/home/claude/shots/G6_play_cheer.png')
    print('class now:',pg.eval_on_selector('#gin svg','e=>e.getAttribute("class")'))
    br.close()
print('ERRORS',errs)
