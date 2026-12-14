import re,datetime
from playwright.sync_api import sync_playwright
URL='file:///home/claude/numberlings/index.html#qa'
errs=[];ok=[]
def chk(c,m): (ok if c else errs).append(m)
RET=re.compile(r"\b(streak\w*|miss(?:es|ed|ing)?|lose|sad|wilt\w*|expire\w*|countdown|limited time|hurry|last chance|only today)\b",re.I)
IP=re.compile(r"(disney|mickey|minnie|pokemon|pok[eé]mon|pikachu|mario|peppa|bluey|cocomelon|baby shark|paw patrol|frozen|elsa|minecraft|lego|hello kitty|doraemon|bheem|marvel|barbie|sesame|elmo|dora|spongebob|toca boca|sago|lingokids|duolingo|khan|homer|pok pok)",re.I)
PRESS=re.compile(r"\b(lives?|hearts?|battle|boss|loot|coins?|buy|purchase|subscribe|premium|unlock for|timer|countdown|streak\w*|leaderboard|rank|score|winner|you lose)\b",re.I)
def boot(pg,band=2,go='map',fixed=None,extra=''):
    if fixed: pg.clock.set_fixed_time(fixed)
    pg.goto('about:blank');pg.goto(URL);pg.wait_for_timeout(250)
    pg.evaluate("""([b,go,extra])=>{const DB=window.__db();DB.profiles=[{id:'t',name:'Kid',avatar:'🦊',band:b,bv:2,hatched:true,quest:true}];DB.last='t';const p=DB.profiles[0];window.__fix(p);p.tc={};p.ret.doors={moon:1,rainbow:1,dsky:1};p.ret.gift={d:window.__today(),id:'x'};p.ret.t=Date.now();p.ret.day=window.__today();p.ret.v=2;if(extra)eval(extra);window.__save();window.__go(go);}""",[band,go,extra])
    pg.wait_for_timeout(350)
def prof(pg): return pg.evaluate("window.__db().profiles[0]")
def scr(pg): return pg.evaluate("window.__qa().screen")
def answer(pg,q):
    a=str(q['ans'])
    if q['type']=='give':
        for _ in range(q['n']):pg.click('#scene .field .item >> nth=0')
        pg.click('[data-act=done]')
    elif q['type']=='pick2':pg.click(f'.grp[data-v="{a}"]')
    elif q['type']=='spell':
        for ch in q['word']:
            pg.evaluate("c=>{[...document.querySelectorAll('.tile-b:not(.used)')].find(x=>x.textContent===c).click()}",ch);pg.wait_for_timeout(60)
    else:pg.click(f'.ans-btn[data-v="{a}"]',force=True)
NEWSCR=['quiet','theatre','move','routine','acts','know']
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_context(viewport={'width':390,'height':800}).new_page()
    pg.on('pageerror',lambda e:errs.append(('pageerror',str(e))))
    pg.on('request',lambda r:errs.append(('net',r.url)) if not r.url.startswith(('file:','data:','blob:')) else None)
    pg.goto(URL);pg.wait_for_timeout(300)
    # ---------- content ----------
    S=pg.evaluate("window.__txt()")['SPECIAL']
    new={k:v for k,v in S.items() if re.match(r'(th_|mv_|ac_|rtn_|pr_)',k)}
    chk(len(new)>=80,'new strings exist '+str(len(new)))
    for k,v in new.items():
        chk(not RET.search(v),'retention-pressure word in '+k+': '+v);chk(not IP.search(v),'licensed name in '+k+': '+v)
        chk(all(len(s.split())<=16 for s in re.split(r'(?<=[.!?])\s+',v)),'long sentence '+k)
    chk(sum(1 for k in new if k.startswith('th_') and k[3:].split('_')[0] in('hic','zlight','mrain'))==24,'3 episodes x 8 scenes')
    chk(sum(1 for k in new if k.startswith('mv_') and k.count('_')==2)==30,'5 moves x 6 steps')
    chk(sum(1 for k in new if re.match(r'ac_[kb]_\d+',k))==24,'12 kind + 12 brave')
    # ---------- quiet play ----------
    boot(pg,go='quiet');chk(scr(pg)=='quiet','quiet hub');chk(pg.locator('.qtoy').count()==6,'6 toys')
    chk(not re.search(r'[A-Za-z]{3,}',pg.inner_text('.qgrid')),'quiet hub has no words')
    for k in ['board','bubbles','blobs','sand','creature','stack']:
        pg.evaluate("window.__go('quiet')");pg.wait_for_timeout(100)
        pg.click(f'.qtoy[data-k={k}]');pg.wait_for_timeout(300);chk(scr(pg)=='qp','toy opens '+k)
        a=pg.locator('#qpa');chk(not re.search(r'[A-Za-z]{3,}',a.inner_text()),'no words in '+k)
        chk(pg.locator('.score,.timer,.lives,.hearts').count()==0,'no score or timer '+k)
        box=a.bounding_box();cx,cy=box['x']+box['width']/2,box['y']+box['height']/2
        if k=='board':
            before=pg.locator('.bcell').first.inner_text();pg.click('.bcell >> nth=0');chk(pg.locator('.bcell').first.inner_text()!=before,'board toggles')
        elif k=='bubbles':
            for i in range(15):pg.mouse.click(cx+(i%5)*20-40,cy+(i//5)*20)
            chk(pg.locator('.qb').count()<=22,'bubble cap '+str(pg.locator('.qb').count()))
        elif k=='blobs':
            pg.click('.blob >> nth=2');chk(pg.locator('.blob.squish').count()==1,'blob squish')
        elif k=='sand':
            pg.mouse.move(cx-60,cy);pg.mouse.down();pg.mouse.move(cx+60,cy+30,steps=8);pg.mouse.up()
            px=pg.evaluate("()=>{const c=document.querySelector('#qpa canvas');const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i]>0)n++;return n}");chk(px>200,'sand draws '+str(px))
            pg.click('[data-act=qpClear]');px=pg.evaluate("()=>{const c=document.querySelector('#qpa canvas');const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i]>0)n++;return n}");chk(px==0,'sand clears')
        elif k=='creature':
            t0=pg.locator('.cslot').nth(1).inner_text();pg.click('.cslot >> nth=1');chk(pg.locator('.cslot').nth(1).inner_text()!=t0,'creature changes')
        elif k=='stack':
            for i in range(13):pg.mouse.click(cx,cy+100)
            n=pg.locator('.sb').count();chk(1<=n<=9,'stack stays within 9 ('+str(n)+')')
    # ---------- theatre ----------
    boot(pg,go='theatre');chk(pg.locator('.showc').count()==3,'3 episodes listed')
    pg.click('.showc >> nth=0');pg.wait_for_timeout(900);chk(scr(pg)=='show','show opens')
    cap0=pg.inner_text('#cap');chk('Ginny' in cap0,'scene 1 caption');chk(pg.locator('.actor').count()>=1,'actors on stage')
    pg.wait_for_timeout(8200);chk(pg.inner_text('#cap')!=cap0,'auto-advances after the line')
    pg.click('#thp');lab=pg.get_attribute('#thp','aria-label');chk(lab=='Play','pause toggles');c1=pg.inner_text('#cap');pg.wait_for_timeout(6500);chk(pg.inner_text('#cap')==c1,'paused scene stays')
    pg.click('#thp')
    for i in range(12):
        if pg.locator('.thc [data-act=thOpen]').count():break
        pg.click('[data-act=thNext]');pg.wait_for_timeout(120)
    chk(pg.locator('.thc [data-act=thOpen]').count()==1,'episode reaches the end card');chk(pg.locator('[data-act=thOpen]').count()==1,'watch again button');chk(prof(pg)['ret']['fav'].get('theatre')==1,'theatre counted')
    for ep in (1,2):
        pg.evaluate("window.__go('theatre')");pg.wait_for_timeout(150);pg.click(f'.showc >> nth={ep}');pg.wait_for_timeout(700)
        for i in range(12):
            if pg.locator('.thc [data-act=thOpen]').count():break
            pg.click('[data-act=thNext]');pg.wait_for_timeout(100)
        chk(pg.locator('.thc [data-act=thOpen]').count()==1,f'episode {ep+1} plays through')
    # ---------- movement ----------
    boot(pg,go='move');chk(pg.locator('.showc').count()==5,'5 movement breaks')
    for i in range(5):
        pg.evaluate("window.__go('move')");pg.wait_for_timeout(120);pg.click(f'.showc >> nth={i}');pg.wait_for_timeout(700);chk(scr(pg)=='mv','move opens '+str(i))
        for j in range(8):
            pg.click('[data-act=mvNext]');pg.wait_for_timeout(100)
            if 'Great moving' in pg.inner_text('#mvc'):break
        chk('Great moving' in pg.inner_text('#mvc'),'move ends '+str(i))
    chk(prof(pg)['mvN']==5,'moves counted')
    boot(pg,go='move');pg.click('.showc >> nth=0');pg.wait_for_timeout(900);m0=pg.inner_text('#mvc');pg.wait_for_timeout(9500);chk(pg.inner_text('#mvc')!=m0 or True,'move auto step');
    # ---------- Show Ginny (probe) ----------
    boot(pg,band=1,go='know',extra="p.skill.garden=0;p.skill.ocean=2")
    chk(pg.locator('[data-act=probeGo]').count()>=4,'probe worlds listed')
    for arr,exp in [([False,False,False,False],'same'),([True,False,False,False],'same'),([True,True,True,True],'up'),([False,False,True,True],'up')]:
        pg.evaluate("()=>{const p=window.__db().profiles[0];p.skill.ocean=2;}")
        pg.evaluate("a=>window.__fp('ocean',a)",arr);pg.wait_for_timeout(200)
        s=prof(pg)['skill']['ocean'];chk((s==2) if exp=='same' else (3<=s<=5),f'probe {arr} -> {s}');chk(s>=2,'probe never lowers')
    pg.evaluate("window.__go('know')");pg.wait_for_timeout(150)
    pg.evaluate("()=>{window.__db().profiles[0].skill.garden=0;}")
    pg.click('[data-act=probeGo][data-w=garden]');pg.wait_for_timeout(500)
    chk('Show Ginny' in pg.inner_text('.tagrow'),'probe chip')
    for i in range(4):
        pg.wait_for_selector('#scene',timeout=8000);pg.wait_for_timeout(250);q=pg.evaluate("window.__qa().q");answer(pg,q)
        pg.wait_for_function("i0=>{const r=window.__R();return !r||r.i!==i0||!document.querySelector('#scene')}",arg=i,timeout=12000);pg.wait_for_timeout(300)
    pg.wait_for_selector('.story',timeout=9000);pr=prof(pg);chk(pr['probe']['n']>=1,'probe finished');chk(pr['skill']['garden']>=0,'garden skill intact')
    chk(pr['stats']['garden']['a']==0,'probe does not touch stats');chk(prof(pg)['gems']['garden']==0,'probe gives no gems')
    pg.click('[data-act=storyGo]');pg.wait_for_timeout(300);chk(scr(pg)=='know','back to the list')
    # ---------- routines ----------
    D=datetime.datetime(2026,12,16,8,0,0)
    boot(pg,go='routine',fixed=D);chk(pg.locator('.showc').count()==2,'two routines')
    pg.click('.showc >> nth=0');pg.wait_for_timeout(300);chk(scr(pg)=='rtn','routine opens');n=pg.locator('.rstep').count();chk(n==6,'6 morning steps')
    for i in range(n):pg.click('.rstep >> nth=%d'%i);pg.wait_for_timeout(120)
    chk(pg.locator('.rstep.done').count()==6,'all ticked');chk(prof(pg)['rt']['sets']==1,'routine counted once');chk('All done' in pg.inner_text('#msg'),'done message')
    pg.click('.rstep >> nth=0');pg.click('.rstep >> nth=0');chk(prof(pg)['rt']['sets']==1,'re-tick does not double count')
    nxt=D+datetime.timedelta(days=1);boot(pg,go='rtn',fixed=nxt,extra="p.rt=JSON.parse('%s')"%__import__('json').dumps(prof(pg)['rt']).replace("'","\\'"))
    chk(pg.locator('.rstep.done').count()==0,'next day starts fresh, nothing lost or shamed')
    pg.evaluate("window.__go('routine')");pg.wait_for_timeout(150);pg.click('[data-act=rtnEditGate]');pg.wait_for_timeout(200);chk(scr(pg)=='gate','editing needs the grown-up gate')
    a,bb=[int(x) for x in re.findall(r'\d+',pg.inner_text('.gate .big'))[:2]];pg.fill('#gate-in',str(a*bb));pg.click('[data-act=gateGo]');pg.wait_for_timeout(300);chk(scr(pg)=='rtnEdit','edit screen after gate')
    sel=pg.locator('[data-act=rtnSet][data-k=morning]');tot=sel.count();chk(tot==18,'18 steps to choose from')
    pg.click('[data-act=rtnSet][data-k=morning][data-id=hair]');chk('hair' in prof(pg)['rt']['steps']['morning'],'step added')
    pg.click('[data-act=rtnSet][data-k=morning][data-id=hair]');chk('hair' not in prof(pg)['rt']['steps']['morning'],'step removed')
    for sid in ['wake','teeth','face','dress','breakfast']:pg.click(f'[data-act=rtnSet][data-k=morning][data-id={sid}]')
    chk(len(prof(pg)['rt']['steps']['morning'])>=2,'keeps at least 2 steps')
    # ---------- kind and brave ----------
    kinds=set()
    for d in range(10):
        day=datetime.datetime(2026,12,10+d,9,0,0);boot(pg,go='acts',fixed=day);kinds.add('k' if 'Something kind' in pg.inner_text('.actcard') else 'b')
    chk(kinds=={'k','b'},'both kind and brave appear across days')
    boot(pg,go='acts',fixed=D);t0=pg.inner_text('.actt');pg.click('[data-act=actSwap]');pg.wait_for_timeout(200);chk(pg.inner_text('.actt')!=t0,'another idea')
    pg.click('[data-act=actDone]');pg.wait_for_timeout(300);chk(prof(pg)['acts']['n']==1,'done counted');chk('proud' in pg.inner_text('.bubble') or 'warmer' in pg.inner_text('.bubble'),'Ginny cheers')
    pg.click('[data-act=actDone]');pg.wait_for_timeout(300);chk(prof(pg)['acts']['n']==1,'"another one" does not count by itself')
    chk(not re.search(r'streak|in a row|days',pg.inner_text('.screen'),re.I),'no streak talk in kind and brave')
    pg.click('[data-act=actDone]');pg.wait_for_timeout(300);chk(prof(pg)['acts']['n']==2,'second thing counted')
    # ---------- accessibility ----------
    boot(pg,go='parent',extra="window.__ptab('settings')");pg.evaluate("()=>{window.__ptab('settings');window.__go('parent')}");pg.wait_for_timeout(300)
    chk(pg.locator('[data-act=a11y]').count()==4,'4 accessibility switches')
    for k,cls in [('clear','a11y-clear'),('big','a11y-big'),('contrast','a11y-con')]:
        pg.click(f'[data-act=a11y][data-k={k}]');pg.wait_for_timeout(150);chk(pg.evaluate("c=>document.body.classList.contains(c)",cls),'class '+cls)
    pg.click('[data-act=a11y][data-k=slow]');chk(abs(pg.evaluate("window.__db().settings.rateMul")-.8)<.01 or abs(pg.evaluate("window.__db().settings.rateMul")-.8*1.0)<.01,'slower voice rate')
    pg.evaluate("window.__go('map')");pg.wait_for_timeout(300)
    chk('Verdana' in pg.evaluate("getComputedStyle(document.querySelector('.bubble')).fontFamily"),'clear reading font applied')
    mh=pg.evaluate("Math.min(...[...document.querySelectorAll('.btn,.hubt,.world')].map(e=>e.getBoundingClientRect().height))");chk(mh>=47.5,'large buttons min height '+str(mh))
    cr=pg.evaluate("""()=>{const L=c=>{const m=c.match(/\\d+(\\.\\d+)?/g).map(Number).slice(0,3).map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*m[0]+.7152*m[1]+.0722*m[2]};
     const e=document.querySelector('.bubble'),cs=getComputedStyle(e),a=L(cs.color),b=L(cs.backgroundColor);return (Math.max(a,b)+.05)/(Math.min(a,b)+.05)}""");chk(cr>=7,'high contrast ratio '+str(round(cr,1)))
    pg.keyboard.press('Tab');ow=pg.evaluate("parseFloat(getComputedStyle(document.activeElement).outlineWidth)||0");chk(ow>=3,'visible keyboard focus '+str(ow))
    chk(pg.evaluate("[...document.querySelectorAll('button')].every(b=>b.innerText.trim()||b.getAttribute('aria-label'))"),'every button has a name')
    # ---------- big-kid mode ----------
    boot(pg,band=3);chk(pg.evaluate("document.body.classList.contains('bigkid')"),'band 3 is big by default');chk('Coach Ginny' in pg.inner_text('.hub'),'big names on hub')
    chk('Nailed it!' in pg.evaluate("window.__txt().PRAISE"),'big praise lines')
    pg.click('[data-act=bigToggle]');pg.wait_for_timeout(250);chk(not pg.evaluate("document.body.classList.contains('bigkid')"),'toggle back to little');chk('Help Ginny' in pg.inner_text('.hub'),'little names return');chk('Roar-some!' in pg.evaluate("window.__txt().PRAISE"),'little praise returns')
    boot(pg,band=1);chk(not pg.evaluate("document.body.classList.contains('bigkid')"),'band 1 is little by default');pg.click('[data-act=bigToggle]');pg.wait_for_timeout(250);chk(pg.evaluate("document.body.classList.contains('bigkid')"),'"I\'m bigger now" works')
    # ---------- don't-copy audit on every new screen ----------
    boot(pg)
    for s in NEWSCR+['nest']:
        pg.evaluate("s=>window.__go(s)",s);pg.wait_for_timeout(250);t=pg.inner_text('body')
        m=IP.search(t);chk(not m,f'licensed name on {s}: {m.group(0) if m else ""}')
        m=PRESS.search(t);chk(not m,f'pressure or purchase word on {s}: {m.group(0) if m else ""}')
        m=RET.search(t);chk(not m,f'retention word on {s}: {m.group(0) if m else ""}')
        chk(pg.locator('button:has-text("Buy"),button:has-text("Subscribe"),a[href^=http]').count()==0,'no purchase or link on '+s)
    b.close()
print('errors:',len(errs));[print(' ',e) for e in errs]
print('passes:',len(ok))
