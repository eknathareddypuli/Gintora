import re
from playwright.sync_api import sync_playwright
URL='file:///home/claude/numberlings/index.html#qa'
errs=[]
BAN=re.compile(r"\b(wrong|incorrect|bad|fail\w*|stupid|dumb|lose|lost|hate|dead|die|kill|never mind|no!)\b",re.I)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':390,'height':800})
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto(URL);pg.wait_for_timeout(300)
    t=pg.evaluate("window.__txt()")
    chk=lambda c,m:None if c else errs.append(m)
    chk(len(t['RETRY'])<=10,'RETRY>10');chk(len(t['PRAISE'])<=14,'PRAISE>14')
    for s in t['RETRY']+t['PRAISE']:chk(not BAN.search(s),'banned in feedback: '+s)
    for k,v in t['SPECIAL'].items():
        if k.startswith('fr_'):chk(not BAN.search(v) and len(v.split())<=14,'friend line '+k+': '+v)
    for k,s in t['SONGS'].items():
        chk(len(s['lines'])>=4,'song short '+k)
        for l in s['lines']:chk(not BAN.search(l) and len(l.split())<=9,f'song line {k}: {l}')
    chk(len(t['FRIENDS'])==5,'5 friends')
    for f in t['FRIENDS']:
        for kind in ('hi','cheer','tap'):chk(('fr_%s_%s'%(f['id'],kind)) in t['SPECIAL'],'missing line '+f['id']+kind)
    # first five minutes: new profile -> count taps to first question
    pg.evaluate("()=>{const DB=window.__db();DB.profiles=[];DB.last=null;window.__save();location.reload();}");pg.wait_for_timeout(500)
    print('text rules checked; first-run screen:',pg.evaluate("window.__qa().screen"))
    b.close()
print('errors:',len(errs));[print(e) for e in errs[:30]]
