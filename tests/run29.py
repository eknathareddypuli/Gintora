import re,datetime
from playwright.sync_api import sync_playwright
URL='file:///home/claude/numberlings/index.html#qa'
errs=[];ok=[]
def chk(c,m): (ok if c else errs).append(m)
BAN=re.compile(r"\b(streak\w*|miss(?:es|ed|ing)?|lost|lose|sad|wilt\w*|die\w*|dead|hurry|expire\w*|countdown|limited|forget|forgot|last chance|only today|don't leave|leave me|wrong|bad|stupid|dumb|fail\w*|hate)\b",re.I)
def boot(pg,ret=None,gems=None,books=None,stamps=0,fixed=None,go='map'):
    if fixed: pg.clock.set_fixed_time(fixed)
    pg.goto('about:blank');pg.goto(URL);pg.wait_for_timeout(250)
    pg.evaluate("""([ret,gems,books,stamps,go])=>{const DB=window.__db();DB.profiles=[{id:'t',name:'Kid',avatar:'🦊',band:2,bv:2,hatched:true,quest:true}];DB.last='t';const p=DB.profiles[0];window.__fix(p);p.tc={};
     Object.assign(p.gems,gems||{});Object.assign(p.books,books||{});p.stamps=stamps;Object.assign(p.ret,ret||{});window.__save();window.__go(go);}""",[ret,gems,books,stamps,go])
    pg.wait_for_timeout(400)
def prof(pg): return pg.evaluate("window.__db().profiles[0]")
def ymd(d): return d.strftime('%Y-%m-%d')
NOW=datetime.datetime(2026,12,16,10,0,0)  # a Wednesday
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    ctx=b.new_context(viewport={'width':390,'height':800});pg=ctx.new_page()
    pg.on('pageerror',lambda e:errs.append(('pageerror',str(e))))
    pg.on('request',lambda r:errs.append(('net',r.url)) if not r.url.startswith(('file:','data:','blob:')) else None)
    pg.goto(URL);pg.wait_for_timeout(300)
    # ---- content rules ----
    t=pg.evaluate("window.__txt2()");T=pg.evaluate("window.__txt()")
    for k,v in t['SPECIAL'].items():
        chk(not BAN.search(v),'banned word in '+k+': '+v)
        chk(all(len(s.split())<=16 for s in re.split(r'(?<=[.!?])\s+',v)),'long sentence '+k)
    chk(len(t['TWISTS'])==7,'7 twists');chk(len(t['BTRIP'])==14,'14 storybook pages')
    for f,L in t['PCARDS'].items():chk(len(L)==3,'3 postcards '+f)
    ids=[x[0] for x in t['GIFT_ST']+t['GIFT_DEC']+t['GIFT_WB']+t['PICNIC']];chk(len(ids)==len(set(ids)),'gift ids unique')
    chk(len(t['DOORS'])==3,'3 doors')
    cap={1:7,2:14,3:20}
    for bk in T['BOOKS']:
        if bk.get('door'):
            for i,pgx in enumerate(bk['pages']):
                for s in re.split(r'(?<=[.!?])\s+',pgx[0]):chk(len(s.split())<=cap[bk['lv']],f"door fable {bk['id']} p{i+1} long: {s}")
                chk(not BAN.search(pgx[0]),'door fable banned '+bk['id'])
            chk(len(bk['pages'])==7 and bool(bk['moral']),'door fable shape '+bk['id'])
            for q in bk['q']:chk(len(q)==4 and len(set(q[1:]))==3,'door fable q '+bk['id'])
    # ---- greetings by time away ----
    cases={'now':0,'day':1,'few':3,'week':10,'long':45}
    for cat,dd in cases.items():
        d=NOW-datetime.timedelta(days=dd)
        boot(pg,ret={'t':int(d.timestamp()*1000),'day':ymd(d),'v':3,'gift':{'d':ymd(NOW),'id':'x'}},fixed=NOW)
        rt=pg.evaluate("window.__rt()");g=rt['GREET']
        chk(any(t['SPECIAL'][f'rt_{cat}_{i}'] in g for i in range(3)),f'greeting for {cat}: {g}')
        chk(rt['GI']==-2,'special greeting flagged '+cat)
        chk(pg.locator('.bubble.left').first.inner_text().strip()==g,'bubble shows greeting '+cat)
        pg.evaluate("window.__go('map')");pg.wait_for_timeout(200)
        chk(pg.evaluate("window.__rt().GI")!=-2,'second map in same visit is normal '+cat)
    # first-ever visit: no special greeting
    boot(pg,fixed=NOW);chk(pg.evaluate("window.__rt().GI")!=-2,'first visit not special')
    # memory line
    d=NOW-datetime.timedelta(days=2)
    boot(pg,ret={'t':int(d.timestamp()*1000),'day':ymd(d),'v':3,'gift':{'d':ymd(NOW),'id':'x'},'mem':{'k':'w','w':'garden'}},fixed=NOW)
    chk(t['SPECIAL']['rt_mem_fr_hoot'] in pg.evaluate("window.__rt().GREET"),'memory line (Hoot)')
    # clock set backwards: no crash, treated as same day
    boot(pg,ret={'t':int(NOW.timestamp()*1000),'day':ymd(NOW+datetime.timedelta(days=20)),'v':3,'gift':{'d':ymd(NOW),'id':'x'}},fixed=NOW)
    chk(any(t['SPECIAL'][f'rt_now_{i}'] in pg.evaluate("window.__rt().GREET") for i in range(3)),'clock back = now greeting')
    # no guilt: long away greeting never mentions days away
    boot(pg,ret={'t':1,'day':'2026-01-01','v':3,'gift':{'d':ymd(NOW),'id':'x'}},fixed=NOW)
    chk(not re.search(r'\d|day|week|month|away|while',pg.evaluate("window.__rt().GREET"),re.I),'no day counting in greeting')
    # ---- gift ----
    d=NOW-datetime.timedelta(days=1)
    boot(pg,ret={'t':int(d.timestamp()*1000),'day':ymd(d),'v':2},fixed=NOW,gems={'garden':3,'meadow':2})
    chk(pg.locator('.giftc').count()==1,'gift card on map')
    pg.click('.giftc');pg.wait_for_selector('[data-act=storyGo]');chk(pg.evaluate("window.__qa().screen")=='story','gift opens story')
    pr=prof(pg);chk(len(pr['ret']['nest'])==1 and pr['ret']['gift']['d']==ymd(NOW),'gift saved once')
    pg.click('[data-act=storyGo]');pg.wait_for_timeout(400)
    chk(pg.locator('.giftc').count()==0,'no second gift same day')
    # 60 days of gifts: unique, never throws
    seen=set();kinds=set()
    for i in range(60):
        pg.evaluate("()=>{const p=window.__db().profiles[0];p.ret.gift.d='';window.__save();window.__go('map');}");pg.wait_for_timeout(60)
        if pg.locator('.giftc').count():
            pg.click('.giftc');pg.wait_for_timeout(80)
            pg.evaluate("window.__go('map')")
    nest=prof(pg)['ret']['nest'];chk(len(nest)==len(set(nest)),'nest has no duplicates ('+str(len(nest))+')')
    kinds={n.split('_')[0] for n in nest};chk({'st','dc','pc'}<=kinds,'several gift kinds '+str(kinds))
    # long absence gives a welcome-back gift first
    d=NOW-datetime.timedelta(days=12)
    boot(pg,ret={'t':int(d.timestamp()*1000),'day':ymd(d),'v':2},fixed=NOW)
    pg.click('.giftc');pg.wait_for_timeout(200);chk(prof(pg)['ret']['nest'][0].startswith('wb_'),'welcome-back gift after a long break')
    # ---- nest screen + seed ----
    boot(pg,ret={'t':int(NOW.timestamp()*1000),'day':ymd(NOW),'v':2,'gift':{'d':ymd(NOW),'id':'x'}},fixed=NOW,go='nest')
    chk(pg.evaluate("window.__qa().screen")=='nest','nest screen');chk(pg.locator('[data-act=plant]').count()==8,'8 seeds to plant')
    pg.click('[data-act=plant][data-k=lotus]');pg.wait_for_timeout(200)
    s=prof(pg)['ret']['seed'];chk(s and s['k']=='lotus','seed planted');chk('tiny seed' in pg.inner_text('.screen'),'stage 0 text')
    now=pg.evaluate("Date.now()")
    for hrs,txt,bloom in [(1,'little sprout',0),(7,'growing taller',0),(21,'bud',0),(46,'bloomed',1)]:
        pg.evaluate("h=>{const p=window.__db().profiles[0];p.ret.seed.t=Date.now()-h*3600000;window.__save();window.__go('nest');}",hrs);pg.wait_for_timeout(150)
        chk(txt in pg.inner_text('.screen'),f'seed {hrs}h -> {txt}');chk((pg.locator('[data-act=pickFlower]').count()==1)==bool(bloom),f'pick button at {hrs}h')
        chk(pg.locator('[data-act=water]').count()==(0 if bloom else 1),f'water button at {hrs}h')
    pg.evaluate("window.__go('map')");pg.wait_for_timeout(200);chk(pg.locator('.bloomc').count()==1,'bloom card on map')
    pg.evaluate("window.__go('nest')");pg.wait_for_timeout(150);pg.click('[data-act=pickFlower]');pg.wait_for_timeout(200)
    pr=prof(pg);chk(pr['ret']['seed'] is None and pr['ret']['garden']==['lotus'],'flower picked into garden');chk(pg.locator('[data-act=plant]').count()==8,'can plant again')
    # seed never wilts: 400 days later still a bloom
    pg.click('[data-act=plant][data-k=rose]');pg.evaluate("()=>{const p=window.__db().profiles[0];p.ret.seed.t=Date.now()-400*864e5;window.__save();window.__go('nest');}");pg.wait_for_timeout(150)
    chk('bloomed' in pg.inner_text('.screen') and pg.locator('[data-act=pickFlower]').count()==1,'flower never wilts')
    pg.evaluate("()=>{const p=window.__db().profiles[0];p.ret.seed.t=Date.now()+5*864e5;window.__save();window.__go('nest');}");pg.wait_for_timeout(150)
    chk('tiny seed' in pg.inner_text('.screen'),'future seed time (clock moved) is safe')
    pg.click('[data-act=water]');pg.wait_for_timeout(100)
    # ---- doors ----
    boot(pg,ret={'t':int(NOW.timestamp()*1000),'day':ymd(NOW),'v':2,'gift':{'d':ymd(NOW),'id':'x'}},fixed=NOW,gems={'garden':30,'meadow':19})
    chk('49 of 50' in pg.inner_text('.doorc'),'door progress 49 of 50');chk(pg.evaluate("window.__qa().screen")=='map','no door yet')
    pg.evaluate("()=>{const p=window.__db().profiles[0];p.gems.pond=1;window.__save();window.__go('map');}");pg.wait_for_timeout(500)
    chk(pg.evaluate("window.__qa().screen")=='story' and 'Moon Garden' in pg.inner_text('.bubble'),'moon door reveal story')
    pg.click('[data-act=storyGo]');pg.wait_for_timeout(300)
    chk(prof(pg)['ret']['doors'].get('moon') is not None,'door saved')
    pg.evaluate("window.__go('lib')");pg.wait_for_timeout(200);chk('Zip and the Moon Path' in pg.inner_text('.books'),'door fable now in library')
    pg.evaluate("window.__go('cave')");pg.wait_for_timeout(200);chk('Moon Garden' in pg.inner_text('.rooms'),'moon room unlocked')
    pg.evaluate("()=>{const p=window.__db().profiles[0];p.gems.garden=30;p.gems.meadow=30;p.gems.pond=30;p.gems.puzzle=30;p.gems.little=30;p.gems.feel=30;window.__save();window.__go('map');}");pg.wait_for_timeout(500)
    chk('Rainbow' in pg.inner_text('.bubble'),'one door at a time (rainbow first)');pg.click('[data-act=storyGo]');pg.wait_for_timeout(300)
    pg.wait_for_timeout(500)
    chk('Dragon Sky' in pg.inner_text('.bubble'),'then the next door');pg.click('[data-act=storyGo]');pg.wait_for_timeout(300)
    pg.evaluate("window.__go('lib')");pg.wait_for_timeout(200)
    chk(all(n in pg.inner_text('.books') for n in ['Rainbow Bridge','First Flight']),'all door fables in library')
    pg.evaluate("window.__go('map')");pg.wait_for_timeout(300);chk(pg.locator('.doorc').count()==0,'no door card once all open')
    # locked fable hidden before door opens
    boot(pg,ret={'t':int(NOW.timestamp()*1000),'day':ymd(NOW),'v':2},fixed=NOW,go='lib')
    chk('Moon Path' not in pg.inner_text('.books'),'locked fable hidden');chk(pg.locator('.motm').count()==1,'story of the month')
    # ---- journal ----
    boot(pg,ret={'t':int(NOW.timestamp()*1000),'day':ymd(NOW),'v':2,'gift':{'d':ymd(NOW),'id':'x'}},fixed=NOW,stamps=1)
    pr=prof(pg);chk(pr['ret']['mo'].get('m_mis1')=='earlier','existing moments recorded quietly');chk(not pr['ret']['newMo'],'no flood of new moments')
    pg.evaluate("()=>{const p=window.__db().profiles[0];p.stamps=5;window.__save();window.__go('map');}");pg.wait_for_timeout(300)
    chk(prof(pg)['ret']['mo'].get('m_mis5')==ymd(NOW),'new moment dated');chk(pg.locator('.rtcard:has-text("journal")').count()==1,'journal card shown')
    pg.evaluate("window.__go('nest')");pg.wait_for_timeout(200);chk('Five mission stamps' in pg.inner_text('.screen'),'moment in journal');chk(not prof(pg)['ret']['newMo'],'journal card cleared')
    # ---- mission twists, all 7 weekdays ----
    exp={0:'book',1:'hg',2:'songs',3:'story',4:'book',5:'story',6:'studio'}
    for wd in range(7):
        day=datetime.datetime(2026,12,13+wd,10,0,0)  # 13th is Sunday
        boot(pg,ret={'t':int(day.timestamp()*1000),'day':ymd(day),'v':2,'gift':{'d':ymd(day),'id':'x'}},fixed=day,stamps=2)
        tw=pg.evaluate("window.__tw()");chk(tw['id']==t['TWISTS'][wd]['id'],f'twist for weekday {wd}')
        chk(tw['n'] in pg.inner_text('.mission'),'mission card shows '+tw['n'])
        pg.click('[data-act=mission]');pg.wait_for_selector('[data-act=storyGo]')
        chk(pg.inner_text('.bubble').strip()==t['SPECIAL']['mi_'+tw['id']],'twist intro '+tw['id'])
        pg.evaluate("window.__fm()");pg.wait_for_timeout(300)
        pg.click('[data-act=storyGo]');pg.wait_for_timeout(300)   # mission done -> page
        chk('Ginny\'s Big Trip, page 3 of 14' in pg.inner_text('.bubble'),'storybook page after mission '+tw['id']+': '+pg.inner_text('.bubble')[:50])
        pg.click('[data-act=storyGo]');pg.wait_for_timeout(700)
        sc=pg.evaluate("window.__qa().screen");chk(sc==exp[wd],f'twist {tw["id"]} goes to {exp[wd]} (got {sc})')
        if tw['id']=='picnic':chk('picnic' in pg.inner_text('.bubble').lower() and any(n.startswith('pk_') for n in prof(pg)['ret']['nest']),'picnic item added')
        if tw['id']=='friend':chk(any(n.startswith('pc_') for n in prof(pg)['ret']['nest']),'friend postcard added')
    # mission replay (bonus) has no twist
    boot(pg,ret={'t':int(NOW.timestamp()*1000),'day':ymd(NOW),'v':2,'gift':{'d':ymd(NOW),'id':'x'}},fixed=NOW,stamps=2)
    pg.evaluate("()=>{const p=window.__db().profiles[0];p.mission={d:window.__today(),w:[]};window.__save();}")
    pg.evaluate("window.__fm()");pg.wait_for_timeout(300);chk('Bonus' in pg.inner_text('.bubble'),'bonus mission');chk(pg.locator('[data-act=storyGo]').inner_text().strip().startswith('Back'),'bonus has no twist')
    # ---- avoid-list on screens ----
    for scr in ['map','nest','lib']:
        pg.evaluate("s=>window.__go(s)",scr);pg.wait_for_timeout(300)
        tx=pg.inner_text('body');m=re.search(r'\b(streak|expire\w*|countdown|limited time|you missed|lose|hurry)\b',tx,re.I);chk(not m,'avoid-list text on '+scr+' '+(m.group(0) if m else ''))
        chk(pg.locator('button:has-text("Buy"),button:has-text("Unlock for")').count()==0,'nothing purchasable '+scr)
    # ---- old profile (no ret) loads ----
    pg.goto(URL);pg.evaluate("""()=>{const DB=window.__db();DB.profiles=[{id:'o',name:'Old',avatar:'🦊',band:1,bv:2,skill:{},stars:{},gems:{garden:4}}];DB.last='o';window.__save();}""")
    pg.reload();pg.wait_for_timeout(500);pg.evaluate("window.__go('map')");pg.wait_for_timeout(300)
    chk(isinstance(prof(pg)['ret'],dict),'old profile gets ret')
    b.close()
print('errors:',len(errs));[print(' ',e) for e in errs]
print('passes:',len(ok))
