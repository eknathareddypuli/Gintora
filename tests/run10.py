import sys
from playwright.sync_api import sync_playwright
LV={'garden':range(0,5),'ocean':range(0,5),'space':range(0,5),'trail':range(1,4),'bakery':range(1,4),'meadow':range(0,5),'puzzle':range(0,4),'little':range(0,3)}
fails=[]
def seed(pg,w,L):
    skill={k:1 for k in LV}; skill[w]=L
    db={'v':1,'profiles':[{'id':'t','name':'T','avatar':'🦊','band':1,'bv':2,'skill':skill,'seen':{k:1 for k in skill}}],'settings':{'sound':False,'speak':False,'music':False,'allWorlds':True,'breakMin':0},'last':'t'}
    pg.evaluate("d=>localStorage.setItem('gintora.v1',JSON.stringify(d))",db); pg.reload(); pg.click('.pbtn'); pg.wait_for_selector('.worlds')
with sync_playwright() as p:
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    ctx=br.new_context(viewport={'width':360,'height':640},is_mobile=True,has_touch=True); pg=ctx.new_page()
    pg.on('pageerror',lambda e:fails.append(('pageerror',str(e))))
    pg.goto('file:///home/claude/numberlings/index.html#qa')
    for w in sys.argv[1:]:
        for L in LV[w]:
            seed(pg,w,L)
            try:
                pg.click(f'[data-w={w}]',timeout=4000)
                for i in range(5):
                    pg.wait_for_selector('#scene',timeout=4000); pg.wait_for_timeout(200)
                    q=pg.evaluate("window.__qa().q"); t=q['type']
                    # is the answer area visible without scrolling beyond viewport? (check bounding boxes)
                    if t=='spell':
                        for pos in range(len(q['word'])):
                            c=q['word'][pos]; pg.locator('.tile-b:not(.used)',has_text=c).first.click(timeout=3000)
                    elif t=='give':
                        for _ in range(q['n']): pg.locator('#scene .field .item').first.click(timeout=3000)
                        pg.click('[data-act=done]',timeout=3000)
                    elif t=='count':
                        for k in range(q['n']): pg.locator('#scene button.item:not([data-n])').first.click(timeout=3000)
                        pg.click(f'.ans-btn[data-v="{q["ans"]}"]',timeout=3000)
                    elif t=='pick2':
                        pg.click(f'.grp[data-v="{q["ans"]}"]',timeout=3000)
                    elif t=='flash':
                        if pg.locator('[data-act=peek]').count(): pg.click('[data-act=peek]',timeout=3000)
                        pg.click(f'.ans-btn[data-v="{q["ans"]}"]',timeout=3000)
                    else:
                        pg.click(f'.ans-btn[data-v="{q["ans"]}"]',timeout=3000)
                    pg.wait_for_selector('.msg:has-text("🎉")',timeout=5000)
                    if i<4: pg.wait_for_function(f"document.querySelectorAll('.dots i.d').length=={i+1}",timeout=5000)
                pg.wait_for_selector('.stars',timeout=5000); pg.click('[data-act=map]'); print('ok',w,L,flush=True)
            except Exception as e:
                msg=str(e).split('\n')[0][:140]; fails.append((w,L,msg)); pg.screenshot(path=f'/home/claude/shots/F_{w}{L}.png'); print('FAIL',w,L,msg,flush=True)
    br.close()
print('FAILS',fails)
