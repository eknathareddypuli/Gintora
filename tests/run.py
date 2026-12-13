import re, sys, time
from playwright.sync_api import sync_playwright
URL='file:///home/claude/numberlings/index.html'
errs=[];reqs=[]
def solve_gate(pg):
    t=pg.inner_text('.gate .big'); a,b=map(int,re.findall(r'\d+',t)[:2])
    pg.fill('#gate-in',str(a*b)); pg.click('[data-act=gateGo]')
def current_answer(pg):
    sc=pg.inner_text('#scene')
    if pg.query_selector('#scene .basket'):
        return ('give', int(re.search(r'Put\s+(\d+)',pg.inner_text('.prompt')).group(1)))
    m=re.search(r'(\d+)\s*\+\s*(\d+)\s*=',sc)
    if m: return ('add',int(m.group(1))+int(m.group(2)))
    m=re.search(r'(\d+)\s*[−-]\s*(\d+)\s*=',sc)
    if m: return ('sub',int(m.group(1))-int(m.group(2)))
    return ('count',len(pg.query_selector_all('#scene button.item')))
def play_round(pg,world,shot=None,wrong_once=False):
    pg.click(f'[data-w={world}]')
    for i in range(5):
        pg.wait_for_selector('#scene',timeout=8000)
        pg.wait_for_timeout(300)
        kind,ans=current_answer(pg)
        if i==0 and shot: pg.screenshot(path=shot)
        if kind=='give':
            if wrong_once and i==0:
                pg.click('[data-act=done]'); pg.wait_for_timeout(300)  # empty basket => wrong
            for _ in range(ans):
                pg.click('#scene .field .item >> nth=0'); pg.wait_for_timeout(50)
            pg.click('[data-act=done]')
        else:
            if wrong_once and i==0:
                opts=[int(b.get_attribute('data-v')) for b in pg.query_selector_all('.ans-btn')]
                wrong=[o for o in opts if o!=ans][0]
                pg.click(f'.ans-btn[data-v="{wrong}"]'); pg.wait_for_timeout(400)
            pg.click(f'.ans-btn[data-v="{ans}"]')
        pg.wait_for_selector('.msg:has-text("🎉")',timeout=8000)
        if i<4: pg.wait_for_function(f"document.querySelectorAll('.dots i.d').length=={i+1}",timeout=8000)
    pg.wait_for_selector('.stars',timeout=8000)
with sync_playwright() as p:
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    ctx=br.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True)
    pg=ctx.new_page()
    pg.on('console',lambda m: errs.append(('console',m.type,m.text)) if m.type in('error','warning') else None)
    pg.on('pageerror',lambda e: errs.append(('pageerror',str(e))))
    pg.on('request',lambda r: reqs.append(r.url) if not r.url.startswith(('file:','data:')) else None)
    pg.goto(URL); pg.screenshot(path='/home/claude/shots/01_home.png')
    pg.click('[data-act=newPlayer]'); pg.screenshot(path='/home/claude/shots/02_gate.png')
    # wrong gate answer first
    pg.fill('#gate-in','1'); pg.click('[data-act=gateGo]'); assert pg.query_selector('.err'), 'gate error missing'
    solve_gate(pg)
    pg.fill('#nick','<b>Tara</b>'); pg.click('[data-act=band][data-v="1"]'); pg.click('[data-act=av][data-v="🐼"]')
    pg.screenshot(path='/home/claude/shots/03_new.png')
    pg.click('[data-act=saveNew]'); pg.wait_for_selector('.worlds'); pg.screenshot(path='/home/claude/shots/04_map.png')
    assert '<b>' not in pg.inner_html('.bar') or '&lt;b&gt;' in pg.inner_html('.bar'), 'XSS'
    play_round(pg,'garden','/home/claude/shots/05_garden.png',wrong_once=True)
    pg.screenshot(path='/home/claude/shots/06_end.png')
    pg.click('[data-act=map]')
    play_round(pg,'ocean','/home/claude/shots/07_ocean.png')
    pg.click('[data-act=map]')
    play_round(pg,'space','/home/claude/shots/08_space.png',wrong_once=True)
    pg.click('[data-act=map]'); pg.screenshot(path='/home/claude/shots/09_map_after.png')
    pg.click('[data-act=stickers]'); pg.screenshot(path='/home/claude/shots/10_stickers.png')
    pg.click('[data-act=map]'); pg.click('[data-act=grownups]'); solve_gate(pg)
    for t in ['progress','settings','privacy','plans']:
        pg.click(f'[data-t={t}]'); pg.screenshot(path=f'/home/claude/shots/11_parent_{t}.png',full_page=True)
    # persistence
    pg.reload(); pg.wait_for_selector('.pbtn'); print('profiles after reload:',len(pg.query_selector_all('.pbtn')))
    print('stars text:'); pg.click('.pbtn'); print(pg.inner_text('.pill'))
    # wipe
    pg.click('[data-act=grownups]'); solve_gate(pg); pg.click('[data-t=settings]')
    pg.click('[data-act=wipe]'); pg.click('[data-act=wipe]'); pg.click('[data-act=home]'); print('after wipe profiles:',len(pg.query_selector_all('.pbtn')))
    br.close()
print('ERRORS:',errs); print('NETWORK REQUESTS:',reqs)
