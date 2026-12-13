import re
from playwright.sync_api import sync_playwright
URL='file:///home/claude/numberlings/index.html'
errs=[];reqs=[]
def gate(pg):
    a,b=map(int,re.findall(r'\d+',pg.inner_text('.gate .big'))[:2]); pg.fill('#gate-in',str(a*b)); pg.click('[data-act=gateGo]')
with sync_playwright() as p:
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=br.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,device_scale_factor=2).new_page()
    pg.on('console',lambda m: errs.append((m.type,m.text)) if m.type in('error','warning') else None)
    pg.on('pageerror',lambda e: errs.append(('pageerror',str(e))))
    pg.on('request',lambda r: reqs.append(r.url) if not r.url.startswith(('file:','data:')) else None)
    pg.goto(URL); print('title:',pg.title())
    pg.wait_for_timeout(500); pg.screenshot(path='/home/claude/shots/G1_home.png')
    pg.click('[data-act=newPlayer]'); gate(pg); pg.fill('#nick','Mia'); pg.click('[data-act=band][data-v="1"]'); pg.click('[data-act=saveNew]')
    pg.wait_for_selector('.worlds'); pg.wait_for_timeout(300); pg.screenshot(path='/home/claude/shots/G2_map.png')
    pg.click('[data-act=ginny]'); pg.wait_for_timeout(250)   # tap Ginny on the map
    pg.click('[data-w=garden]'); pg.wait_for_selector('#scene'); pg.wait_for_timeout(300)
    pg.screenshot(path='/home/claude/shots/G3_play_happy.png')
    # wrong -> oops
    opts=pg.query_selector_all('.ans-btn')
    if opts:
        n=len(pg.query_selector_all('#scene button.item')); 
        wrong=[o for o in opts if o.get_attribute('data-v')!=str(n)] if n else opts[:1]
        wrong[0].click(); pg.wait_for_timeout(300); pg.screenshot(path='/home/claude/shots/G4_play_oops.png')
        pg.wait_for_timeout(2300); pg.screenshot(path='/home/claude/shots/G5_play_think.png')
        pg.click(f'.ans-btn[data-v="{n}"]'); pg.wait_for_timeout(350); pg.screenshot(path='/home/claude/shots/G6_play_cheer.png')
    print('svg classes in play:',pg.eval_on_selector('#gin svg','e=>e.getAttribute("class")'))
    br.close()
print('ERRORS',errs,'REQS',reqs)
