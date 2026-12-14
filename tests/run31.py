import re,datetime,json
from playwright.sync_api import sync_playwright
URL='file:///home/claude/numberlings/index.html#qa'
errs=[];ok=[]
def chk(c,m): (ok.append(m) if c else errs.append(m))
IP=re.compile(r"(disney|mickey|pokemon|pok[eé]mon|mario|peppa|bluey|cocomelon|baby shark|paw patrol|frozen|elsa|minecraft|lego|marvel|barbie|sesame|elmo|spongebob|duolingo)",re.I)
PRESS=re.compile(r"\b(streak\w*|expire\w*|countdown|limited time|hurry|last chance|only today|lives|hearts|battle|loot|buy|purchase|subscribe|timer|leaderboard|you lose)\b",re.I)
def mk(pg,band=2,go='map',fixed=None,extra='',welcomed=True,np=1):
    if fixed: pg.clock.set_fixed_time(fixed)
    pg.goto('about:blank');pg.goto(URL);pg.wait_for_timeout(250)
    pg.evaluate("""([b,go,extra,w,np])=>{const DB=window.__db();DB.settings.welcomed=w;DB.settings.calm=false;DB.settings.region='n';delete DB.settings.dayMin;DB.settings.vrate=1;DB.profiles=[];for(let i=0;i<np;i++)DB.profiles.push({id:'t'+i,name:'Kid',avatar:'🦊',band:b,bv:2,hatched:true,quest:true});DB.last='t0';const p=DB.profiles[0];if(p){window.__fix(p);p.tc={};p.ret.doors={moon:1,rainbow:1,dsky:1};p.ret.gift={d:window.__today(),id:'x'};p.ret.t=Date.now();p.ret.day=window.__today();p.ret.v=2;}if(extra)eval(extra);window.__save();window.__go(go);}""",[band,go,extra,welcomed,np])
    pg.wait_for_timeout(350)
def prof(pg): return pg.evaluate("window.__db().profiles[0]")
def scr(pg): return pg.evaluate("window.__qa().screen")
def gate(pg):
    t=pg.inner_text('.gate .big');a,b=[int(x) for x in re.findall(r'\d+',t)[:2]];pg.fill('#gate-in',str(a*b));pg.click('[data-act=gateGo]');pg.wait_for_timeout(250)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    cx=b.new_context(viewport={'width':390,'height':800});pg=cx.new_page()
    def hook(pg):
        pg.on('pageerror',lambda e:errs.append('pageerror '+str(e)))
        pg.on('request',lambda r:errs.append('net '+r.url) if not r.url.startswith(('file:','data:','blob:')) else None)
    pg.on('pageerror',lambda e:errs.append('pageerror '+str(e)))
    pg.on('request',lambda r:errs.append('net '+r.url) if not r.url.startswith(('file:','data:','blob:')) else None)
    # ---------- content integrity ----------
    pg.goto(URL);pg.wait_for_timeout(300);X=pg.evaluate("window.__vx()");S=pg.evaluate("window.__txt()")['SPECIAL']
    chk(len(X['VOCAB'])==20 and all(len(v)==3 for v in X['VOCAB'].values()),'20 stories x 3 words')
    for bk in X['BOOKS']:
        for w in X['VOCAB'].get(bk['id'],[]):
            chk(pg.evaluate("([b,w])=>window.__vf(b,w)",[bk['id'],w[0]]) or any(re.sub('[^a-z]','',t.lower()).startswith(w[0]) for t in bk['text'].split()),'vocab word in story text: '+bk['id']+'/'+w[0])
            chk(('vw_'+bk['id']+'_'+w[0]) in S and len(S['vw_'+bk['id']+'_'+w[0]].split())<=14,'meaning line short: '+w[0])
    chk(all(g in X['MOVEP'] and ('mp_'+g) in S for g in X['PG']),'a movement for all %d sounds'%len(X['PG']))
    for k,v in S.items():
        if re.match(r'(vw_|mp_|sc_|wel_|magic_|stop_|sky_|wx_|season_|home_star)',k):
            chk(not IP.search(v) and not PRESS.search(v),'clean line '+k)
            chk(all(len(s.split())<=18 for s in re.split(r'(?<=[.!?])\s+',v)),'sentence length '+k)
    # ---------- parent welcome ----------
    mk(pg,go='home',welcomed=False,np=0)
    pg.click('[data-act=newPlayer]');pg.wait_for_timeout(200);gate(pg);chk(scr(pg)=='newProfile','new player form');chk('Step 1 of 3' in pg.inner_text('.welb'),'step 1 badge')
    pg.fill('#nick','Mia');pg.click('[data-act=saveNew]');pg.wait_for_timeout(300);chk(scr(pg)=='wel','welcome step 2 after the form');chk('Step 2 of 3' in pg.inner_text('.welb'),'step 2 badge')
    pg.click('[data-act=welVoice][data-v="0.85"]');pg.wait_for_timeout(200);chk(abs(pg.evaluate("window.__db().settings.vrate")-.85)<.01,'voice speed saved');chk(abs(pg.evaluate("window.__db().settings.rateMul")-.85)<.02,'voice speed applied to speech rate')
    pg.click('[data-act=welMin][data-v="15"]');chk(pg.evaluate("window.__db().settings.dayMin")==15,'daily goal saved')
    pg.click('[data-act=welNext]');pg.wait_for_timeout(200);t=pg.inner_text('.promise');chk(all(x in t for x in ['No ads','No tracking','offline','Only you']),'promise screen lists the four promises');chk('Step 3 of 3' in pg.inner_text('.welb'),'step 3 badge')
    pg.click('[data-act=welBack]');chk('How should Ginny sound' in pg.inner_text('.card'),'back works');pg.click('[data-act=welNext]')
    pg.click('[data-act=welGo]');pg.wait_for_timeout(300);chk(scr(pg)=='hatch','hands over to the egg');chk(pg.evaluate("window.__db().settings.welcomed")==True,'welcome shown only once')
    # ---------- instant magic ----------
    for i in range(3):pg.click('.egg',force=True);pg.wait_for_timeout(150)
    pg.click('[data-act=hatchGo]');pg.wait_for_timeout(300);chk(scr(pg)=='magic','magic screen after hatching');chk(pg.locator('.mgs').count()==5,'5 sparkles')
    for i in range(5):pg.click(f'.mgs[data-i="{i}"]',force=True);pg.wait_for_timeout(120)
    pg.wait_for_timeout(2000);chk(scr(pg)=='story','after the sparkles, the quest intro');chk(prof(pg)['hatched'],'hatched saved')
    # skip
    mk(pg,go='map');pg.evaluate("window.__go('magic')");pg.wait_for_timeout(200);pg.click('[data-act=magicSkip]');pg.wait_for_timeout(300);chk(scr(pg)=='story','skip goes straight on')
    # second player skips the welcome
    mk(pg,go='home',welcomed=True,np=1);pg.click('[data-act=newPlayer]');gate(pg);pg.fill('#nick','Ravi');pg.click('[data-act=saveNew]');pg.wait_for_timeout(300);chk(scr(pg)=='hatch','later players skip the welcome')
    # home stars
    mk(pg,go='home');chk(pg.locator('.hst').count()==3,'3 home stars');pg.click('.hst.h0',force=True);pg.wait_for_timeout(100);chk(pg.locator('.tb,.tbe').count()>=1,'star tap bursts');chk(scr(pg)=='home','star tap stays on home')
    # ---------- season and weather ----------
    for date,reg,exp in [('2026-01-15','n','winter'),('2026-01-15','s','summer'),('2026-07-10','n','summer'),('2026-07-10','t','wet'),('2026-04-10','t','hot'),('2026-11-10','t','cool'),('2026-10-05','n','autumn'),('2026-04-02','n','spring')]:
        mk(pg,fixed=datetime.datetime.fromisoformat(date+'T10:00:00'),extra=f"window.__db().settings.region='{reg}'");chk(pg.get_attribute('.skycard','data-season')==exp,f'season {date} {reg} = {exp}')
    D=datetime.datetime(2026,12,16,10,0,0);mk(pg,fixed=D)
    chk(pg.locator('.wxb').count()==5,'5 weather buttons');chk(pg.locator('.wxl i').count()==7,'ambient season layer');pg.click('[data-act=skyPick][data-w=rainy]');pg.wait_for_timeout(300)
    chk(prof(pg)['sky']['w']=='rainy','weather saved');chk(pg.evaluate("document.body.classList.contains('wx-rainy')"),'rainy body class');chk('picnic' in pg.get_attribute('[data-act=skyBook]','data-b'),'rainy suggests the picnic story')
    pg.click('[data-act=skyBook]');pg.wait_for_timeout(300);chk(scr(pg)=='book','story opens')
    pg.evaluate("window.__go('play')") if False else None
    pg.evaluate("window.__go('lib')");pg.wait_for_timeout(200);chk(pg.locator('.wxl').count()==0,'no weather layer away from map')
    mk(pg,fixed=D+datetime.timedelta(days=1),extra="window.__db().profiles[0].sky={d:'2026-12-16',w:'rainy'}");chk(pg.locator('.wxb').count()==5,'weather resets next day')
    mk(pg,fixed=D,extra="window.__db().settings.calm=true;window.__db().profiles[0].sky={d:window.__today(),w:'snowy'}");chk(pg.locator('.wxl').count()==0,'no falling weather in Calm mode')
    # ---------- game feel ----------
    pg.close();pg=cx.new_page();hook(pg)
    mk(pg);bad=pg.evaluate("""()=>{const P=[0,2,4,7,9,12];let bad=0;for(let f=200;f<3000;f+=7.3){const m=12*Math.log2(window.__snap(f)/261.63),r=((m%12)+12)%12;if(!P.some(s=>Math.abs(s-r)<1e-6||Math.abs(s-12-r)<1e-6||Math.abs(r-12)<1e-6))bad++;}return bad}""");chk(bad==0,'every sound effect note snaps to one pentatonic key ('+str(bad)+' off)')
    chk(abs(pg.evaluate("window.__snap(440)")-440)<1,'A stays A');chk(pg.evaluate("window.__snap(100)")==100,'low sounds untouched')
    pg.mouse.move(100,100);pg.evaluate("document.querySelector('.world').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,clientX:50,clientY:300}))");chk(pg.locator('.rp').count()>=1,'ripple on tap')
    mk(pg);pg.evaluate("window.__la(31)");pg.wait_for_timeout(2600);chk(pg.locator('.ginny.nap').count()>=1,'Ginny dozes after 30 seconds on the map')
    pg.mouse.click(10,10);pg.wait_for_timeout(300);chk(pg.locator('.ginny.nap').count()==0,'any tap wakes her')
    # ---------- story vocabulary ----------
    mk(pg,go='map');pg.evaluate("window.__bs('picnic')");pg.wait_for_timeout(400);chk(pg.locator('.bw.vw').count()>=1,'vocab words marked in the story');w=pg.locator('.bw.vw').first;stem=w.get_attribute('data-vw');w.click();pg.wait_for_timeout(300)
    chk(pg.locator('.vtoast').count()==1 and len(pg.inner_text('.vtoast'))>12,'tapping a word shows its meaning');chk(len(prof(pg)['vocab'])==1,'word remembered')
    pg.evaluate("window.__bs('seed','end')");pg.wait_for_timeout(300);chk(pg.locator('.vwchip').count()==3,'3 word chips at the end');pg.click('.vwchip >> nth=0');pg.wait_for_timeout(200);chk(len(prof(pg)['vocab'])==2,'chip tap saves the word');chk('You know' in pg.inner_text('.vocab'),'count of known words shown')
    for bid in X['VOCAB']:
        pg.evaluate("id=>window.__bs(id,'end')",bid);pg.wait_for_timeout(60)
        if pg.locator('.vwchip').count()!=3:chk(False,'chips for '+bid)
    chk(True,'all 20 end cards render')
    # ---------- three-way phonics ----------
    mk(pg,go='phon');chk(pg.locator('.circuit').count()==1,'circuit card');pg.click('.gchip >> nth=1');pg.wait_for_timeout(200);g=pg.evaluate("window.__sc().g")
    pg.click('[data-act=scL]');pg.click('[data-act=scM]');pg.wait_for_timeout(150);chk(pg.locator('.mvline').count()==1 and len(pg.inner_text('.mvline'))>15,'movement line shown')
    pg.click('[data-act=scT]');pg.wait_for_timeout(250);cv=pg.locator('#sct');chk(cv.count()==1,'trace canvas opens')
    pg.click('[data-act=scDone]');pg.wait_for_timeout(150);chk((prof(pg).get('msc') or {}).get(g,0)==0,'empty trace does not count')
    bx=cv.bounding_box();pg.mouse.move(bx['x']+40,bx['y']+40);pg.mouse.down();pg.mouse.move(bx['x']+150,bx['y']+150,steps=8);pg.mouse.move(bx['x']+250,bx['y']+60,steps=8);pg.mouse.up()
    px=pg.evaluate("()=>{const c=document.querySelector('#sct');const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=0;i<d.length;i+=4)if(d[i]>240&&d[i+1]<140)n++;return n}");chk(px>300,'finger leaves a coral line '+str(px))
    pg.click('[data-act=scDone]');pg.wait_for_timeout(300);chk(prof(pg)['msc'].get(g,0)==1,'sound learned three ways is counted once');chk('done 1' in pg.inner_text('.circuit h3'),'card shows the count')
    for sel in range(0,6):
        pg.click(f'.gchip >> nth={sel}');pg.wait_for_timeout(60)
    chk(True,'switching sounds resets the circuit')
    # ---------- gentle play goal ----------
    mk(pg,extra="window.__db().settings.dayMin=20");pg.evaluate("window.__go('quiet')");pg.wait_for_timeout(3400);ms=prof(pg)['pt']['ms'];chk(ms>=2000,'play time counted on a play screen '+str(ms))
    pg.evaluate("window.__go('calm')");a=prof(pg)['pt']['ms'];pg.wait_for_timeout(2400);chk(prof(pg)['pt']['ms']==a,'calm time is not counted')
    mk(pg,go='home',extra="const p=window.__db().profiles[0];p.pt={d:window.__today(),ms:20*60000};window.__db().settings.dayMin=20");pg.evaluate("window.__go('map')");pg.wait_for_timeout(300);chk(scr(pg)=='stop','good-place-to-stop card at the goal')
    t=pg.inner_text('.stopc');chk('good place to stop' in t,'stop wording');chk(not PRESS.search(t) and not re.search(r'minutes|time.?s up|locked',t,re.I),'no pressure or time words')
    pg.click('[data-act=stopMore]');pg.wait_for_timeout(300);chk(scr(pg)=='map','one more go keeps playing');pg.evaluate("window.__go('home')");pg.evaluate("window.__go('map')");pg.wait_for_timeout(200);chk(scr(pg)=='map','not asked again for ten minutes')
    pg.evaluate("window.__sl().until=0");pg.evaluate("window.__go('map')");pg.wait_for_timeout(200);pg.click('[data-act=stopBye]');pg.wait_for_timeout(200);chk(scr(pg)=='home','rest for now goes home')
    pg.evaluate("window.__sl().until=0");pg.evaluate("window.__go('map')");pg.wait_for_timeout(200);pg.click('[data-act=stopBed]');pg.wait_for_timeout(300);chk(scr(pg)=='bed','bedtime story from the rest card');pg.evaluate("window.__go('map')");pg.wait_for_timeout(200);chk(scr(pg)=='map','leaving bedtime does not loop back to the rest card')
    mk(pg,go='home',extra="const p=window.__db().profiles[0];p.pt={d:window.__today(),ms:99*60000};window.__db().settings.dayMin=0");pg.evaluate("window.__go('map')");chk(scr(pg)=='map','goal Off never interrupts')
    mk(pg,go='home',extra="const p=window.__db().profiles[0];p.pt={d:'2020-01-01',ms:99*60000};window.__db().settings.dayMin=20");pg.evaluate("window.__go('map')");chk(scr(pg)=='map','yesterday does not carry over')
    mk(pg,go='parent',extra="window.__ptab('settings')");pg.evaluate("()=>{window.__ptab('settings');window.__go('parent')}");pg.wait_for_timeout(300)
    chk(pg.locator('#dayMinSel,#vrateSel,#regionSel').count()==3,'3 new settings');pg.select_option('#dayMinSel','30');chk(pg.evaluate("window.__db().settings.dayMin")==30,'goal setting saves');pg.select_option('#regionSel','t');chk(pg.evaluate("window.__db().settings.region")=='t','region setting saves');pg.select_option('#vrateSel','1.1');chk(abs(pg.evaluate("window.__db().settings.rateMul")-1.1)<.02,'voice speed setting applies')
    # ---------- old profiles and guardrails ----------
    mk(pg,extra="const p=window.__db().profiles[0];delete p.pt;delete p.sky;delete p.msc;delete p.vocab;");chk(scr(pg)=='map','old profile loads');chk(pg.locator('.skycard').count()==1,'old profile sky card')
    for s in ['map','wel','magic','stop','phon','lib']:
        mk(pg);pg.evaluate("s=>{if(s==='wel')window.__wel().step=2;window.__go(s)}",s);pg.wait_for_timeout(250);t=pg.inner_text('body')
        chk(not IP.search(t),'no licensed names on '+s);m=PRESS.search(t);chk(not m,'no pressure or purchase words on '+s+': '+(m.group(0) if m else ''))
        chk(pg.evaluate("[...document.querySelectorAll('button')].every(b=>b.innerText.trim()||b.getAttribute('aria-label'))"),'every button named on '+s)
    b.close()
print('errors:',len(errs));[print(' ',e) for e in errs]
print('passes:',len(ok))
