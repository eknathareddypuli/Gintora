import re,json
from playwright.sync_api import sync_playwright
URL='file:///home/claude/numberlings/index.html#qa'
NEW=['feel','pond','wonder','tales','bonds','hop','clock','market','phonics','life','explore','tower']
LV={w:3 for w in NEW};LV.update({'phonics':4,'life':3,'explore':3,'tower':4});LV.update({'meadow':4,'puzzle':3,'little':2,'garden':4,'ocean':4,'space':4,'trail':3,'bakery':3})
OLD=['meadow','puzzle','little','garden','ocean','space','trail','bakery']
errs=[];reqs=[]
with sync_playwright() as p:
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=br.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True).new_page()
    pg.on('console',lambda m: errs.append((m.type,m.text)) if m.type in('error','warning') else None)
    last=[None]
    pg.on('pageerror',lambda e: errs.append(('pageerror',str(e),(e.stack or '')[:400],last[0])))
    pg.on('request',lambda r: reqs.append(r.url) if not r.url.startswith(('file:','data:')) else None)
    pg.goto(URL); pg.wait_for_timeout(300)
    pg.click('[data-act=newPlayer]'); a,b=[int(x) for x in re.findall(r'\d+',pg.inner_text('.gate .big'))[:2]]
    pg.fill('#gate-in',str(a*b)); pg.click('[data-act=gateGo]'); pg.fill('#nick','T'); pg.click('[data-act=band][data-v="3"]'); pg.click('[data-act=saveNew]')
    pg.click('[data-act=welNext]'); pg.click('[data-act=welGo]')
    pg.wait_for_selector('.egg')
    for _ in range(3): pg.click('.egg',force=True); pg.wait_for_timeout(120)
    pg.click('[data-act=hatchGo]'); pg.click('[data-act=magicSkip]'); pg.click('[data-act=storyGo]')
    # skip quest quickly: mark done in db
    pg.evaluate("()=>{const d=window.__db();d.profiles[0].quest=true;window.__save();window.__go('map');}")
    pg.wait_for_selector('.worlds')
    pg.click('[data-w=feel]'); pg.wait_for_selector('[data-act=storyGo]'); pg.click('[data-act=storyGo]'); pg.wait_for_selector('[data-act=teachSkip],#scene'); (pg.click('[data-act=teachSkip]') if pg.query_selector('[data-act=teachSkip]') else None); pg.wait_for_selector('#scene')
    seen=set();n=0
    for w in NEW+OLD:
        for L in range(1 if w in('trail','bakery') else 0,LV[w]+1):
            for rep in range(6):
                q=pg.evaluate(f'window.__mk2("{w}",{L},3)')
                pg.evaluate("([q,w])=>{const R=window.__R();R.q=q;R.w=w;R.attempts=0;R.locked=false;R.basket=new Set();R.hidden=false;R.peeks=0;window.__go('play');}",[q,w])
                pg.wait_for_selector('#scene'); pg.wait_for_timeout(120)
                t=q['type'];seen.add(t);n+=1;last[0]=(w,L,t)
                # help button
                pg.click('[data-act=help]'); pg.wait_for_timeout(150)
                # tap a speaker 'snd' if present
                if t=='blend': pg.click('[data-act=snd] >> nth=0')
                # one wrong answer
                wrong=[x.get_attribute('data-v') for x in pg.query_selector_all('.ans-btn') if x.get_attribute('data-v')!=str(q['ans'])]
                if wrong:
                    pg.click(f'.ans-btn[data-v="{wrong[0]}"]'); pg.wait_for_timeout(120)
                    m=pg.inner_text('#msg'); assert m and 'undefined' not in m,(t,m)
                    if rep%2==0 and len(wrong)>1:
                        pg.click(f'.ans-btn[data-v="{wrong[1]}"]'); pg.wait_for_timeout(150)
                        m=pg.inner_text('#msg'); assert 'undefined' not in m and 'NaN' not in m,(t,m)
                        assert pg.evaluate("window.__R().locked")==True,(t,'not locked after 2 misses')
                # horizontal overflow check
                ov=pg.evaluate("[document.documentElement.scrollWidth,window.innerWidth]"); assert ov[0]<=ov[1]+1,(t,ov)
    print('questions exercised',n,'types',len(seen),sorted(seen))
    print('errors',errs[:6],'requests',reqs)
    assert not errs and not reqs
    br.close()
