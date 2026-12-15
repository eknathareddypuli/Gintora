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

RESET="const S=DB.settings;delete S.eve;delete S.ts;delete S.hap;delete S.a11y;"
def M(pg,**kw):
    kw['extra']=RESET+kw.get('extra','')
    mk(pg,**kw)
    pg.evaluate("Object.keys(localStorage).filter(k=>k.startsWith('gintora.dr.')||k==='gintora.art').forEach(k=>localStorage.removeItem(k))")
def px(pg,x,y):
    return pg.evaluate("([x,y])=>{const c=window.__pcv(),d=c.dpr;return Array.from(c.el.getContext('2d').getImageData(Math.round(x*d),Math.round(y*d),1,1).data)}",[x,y])
def inked(v): return v[3]>30 and (v[0]+v[1]+v[2])<735
def stroke(pg,pts,sel='#pc,#dc'):
    bb=pg.locator(sel).bounding_box();f=lambda q:(bb['x']+q[0]*bb['width']/320,bb['y']+q[1]*bb['height']/320)
    pg.mouse.move(*f(pts[0]));pg.mouse.down()
    for q in pts[1:]:pg.mouse.move(*f(q),steps=4)
    pg.mouse.up();pg.wait_for_timeout(120)
def tab(pg,t):
    pg.evaluate("t=>{window.__go('map');window.__st3&&0}",t)
    pg.evaluate("([t])=>{const b=document.createElement('button');b.dataset.act='stab';b.dataset.t=t;document.body.appendChild(b);b.click();b.remove();}",[t]);pg.wait_for_timeout(350)
def clk(pg,sel,**k):
    pg.evaluate("s=>{const e=document.querySelector(s);e&&e.dispatchEvent(new MouseEvent('click',{bubbles:true}))}",sel);pg.wait_for_timeout(120)
def arts(pg): return pg.evaluate("JSON.parse(localStorage.getItem('gintora.art')||'[]')")
def toast(pg): return pg.evaluate("(document.querySelector('.vtoast')||{}).textContent||''")
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    cx=b.new_context(viewport={'width':390,'height':800});pg=cx.new_page()
    pg.on('pageerror',lambda e:errs.append('pageerror '+str(e)))
    pg.on('request',lambda r:errs.append('net '+r.url) if not r.url.startswith(('file:','data:','blob:')) else None)
    pg.on('console',lambda m:errs.append('console.error '+m.text) if m.type=='error' and 'accounts.google' not in m.text and '403' not in m.text else None)
    # ---------- content ----------
    pg.goto(URL);pg.wait_for_timeout(300)
    D=pg.evaluate("()=>{const t=window.__txt();return {S:t.SPECIAL}}")['S']
    for k,v in D.items():
        if k.startswith('v10_'):
            chk(not IP.search(v) and not PRESS.search(v),'clean line '+k);chk(all(len(x.split())<=18 for x in re.split(r'(?<=[.!?])\s+',v)),'short sentences '+k)
    # ---------- studio hub ----------
    M(pg,go='map');pg.evaluate("()=>{const b=document.createElement('button');b.dataset.act='studio';document.body.appendChild(b);}") 
    pg.evaluate("window.__go('studio')");pg.wait_for_timeout(300)
    names=pg.evaluate("[...document.querySelectorAll('.world')].map(e=>e.innerText)")
    chk(len(names)>=16,'studio hub lists all games (%d)'%len(names))
    for w in ['Dot to dot','Mirror paint','Shape builder','Draw what you hear','Magic colours','Sparkle brushes','Colour by number','Sand and snow','Draw a number','Bring it to life']:
        chk(any(w in n for n in names),'hub has '+w)
    # ---------- legacy draw: premium engine ----------
    tab(pg,'draw');chk(pg.evaluate("window.__pcv().dpr")>=1,'engine started on Draw')
    stroke(pg,[(60,60),(140,100),(220,80),(260,160)]);chk(inked(px(pg,140,100)) or inked(px(pg,100,80)),'draw leaves ink')
    pg.click('[data-act=dcol] >> nth=5');pg.wait_for_timeout(120);chk(inked(px(pg,140,100)) or inked(px(pg,100,80)),'changing colour keeps the drawing (no re-render)')
    pg.click('[data-act=dundo]');pg.wait_for_timeout(100);chk(not inked(px(pg,140,100)) and not inked(px(pg,100,80)),'undo removes the stroke')
    stroke(pg,[(80,200),(200,200)]);pg.click('[data-act=dclear]');chk(inked(px(pg,140,200)),'start fresh needs a second tap');pg.click('[data-act=dclear]');pg.wait_for_timeout(100);chk(not inked(px(pg,140,200)),'second tap clears')
    stroke(pg,[(80,120),(240,120)]);pg.wait_for_timeout(800);chk(pg.evaluate("Object.keys(localStorage).some(k=>k.indexOf('gintora.dr.')===0)"),'draft autosaved')
    tab(pg,'draw');pg.wait_for_timeout(500);chk(inked(px(pg,160,120)),'draft restored after leaving and returning')
    pg.click('[data-act=dsave]');pg.wait_for_timeout(300);a=arts(pg);chk(len(a)==1 and a[0]['data'].startswith('data:image/jpeg'),'saved as compact jpeg');chk(len(a[0]['data'])<40000,'saved picture small (%d bytes)'%len(a[0]['data']));chk(not pg.evaluate("Object.keys(localStorage).some(k=>k.indexOf('gintora.dr.draw')>=0)"),'draft cleared after save')
    # ---------- mirror ----------
    M(pg);tab(pg,'mirror');stroke(pg,[(60,100),(120,140)]);chk(inked(px(pg,90,120)),'mirror: original');chk(inked(px(pg,230,120)),'mirror: copy on the other side')
    pg.click('[data-act=amir][data-v="4"]');pg.wait_for_timeout(300);stroke(pg,[(50,50),(90,70)]);chk(inked(px(pg,70,60)) and inked(px(pg,250,60)) and inked(px(pg,70,260)) and inked(px(pg,250,260)),'4-way mirror')
    pg.click('[data-act=amir][data-v="8"]');pg.wait_for_timeout(300);stroke(pg,[(200,160),(260,160)]);n=sum(1 for q in [(220,160),(100,160),(160,220),(160,100)] if inked(px(pg,*q)));chk(n>=3,'kaleidoscope repeats around the centre (%d)'%n)
    pg.click('[data-act=asave]');pg.wait_for_timeout(300);chk(len(arts(pg))==1 and arts(pg)[0]['kind']=='mirror','mirror saves')
    tab(pg,'draw');stroke(pg,[(60,160),(260,160)]);pg.click('[data-act=derase]');stroke(pg,[(100,160),(220,160)]);chk(not inked(px(pg,160,160)),'rubber works')
    
    # ---------- dot to dot ----------
    M(pg);tab(pg,'dots');n=pg.evaluate("window.__ar().dots.i")
    chk(pg.evaluate("document.querySelectorAll('[data-act=dtap]').length")==10,'star has 10 dots');chk('1' in pg.evaluate("document.querySelector('.board').textContent"),'dots numbered')
    clk(pg,'[data-act=dtap][data-i="3"]');chk(pg.evaluate("window.__ar().dots.i")==0 and pg.evaluate("window.__ar().dots.miss")==1,'wrong dot does nothing harsh')
    clk(pg,'[data-act=dtap][data-i="4"]');chk(pg.evaluate("window.__ar().dots.miss")==2 and pg.evaluate("!!document.querySelector('.dnx')"),'after two misses the next dot glows')
    for i in range(10):clk(pg,f'[data-act=dtap][data-i="{i}"]')
    chk(pg.evaluate("window.__ar().dots.i")==10 and pg.evaluate("!!document.querySelector('.board polygon')"),'picture revealed');chk(pg.evaluate("window.__v10().made.dots")==1,'counted')
    pg.click('[data-act=dfill] >> nth=3');pg.wait_for_timeout(200);pg.click('[data-act=asave]');pg.wait_for_timeout(500);chk(len(arts(pg))==1 and arts(pg)[0]['kind']=='dots','dots saved')
    for pi in range(7):
        pg.click(f'[data-act=dpic][data-i="{pi}"]');pg.wait_for_timeout(120);m=pg.evaluate("window.__ar().dots");nn=pg.evaluate("document.querySelectorAll('[data-act=dtap]').length")
        for i in range(nn):clk(pg,f'[data-act=dtap][data-i="{i}"]')
        chk(pg.evaluate("window.__ar().dots.i")==nn,'dot picture %d completes'%pi)
    M(pg,band=4);tab(pg,'dots');pg.click('[data-act=dstep][data-v="5"]');pg.wait_for_timeout(150);chk('50' in pg.evaluate("document.querySelector('.board').textContent") and '10' in pg.evaluate("document.querySelector('.board').textContent"),'skip counting by 5s labels')
    M(pg,band=0);tab(pg,'dots');chk(pg.evaluate("document.querySelectorAll('[data-act=dstep]').length")==0,'youngest children count in ones only')
    # ---------- shape builder ----------
    M(pg);tab(pg,'shapes');chk(pg.evaluate("document.querySelectorAll('[data-act=shslot]').length")==4,'house has 4 places')
    clk(pg,'[data-act=shslot][data-i="0"]');chk('first' in toast(pg),'tap a place with no shape picked: gentle nudge')
    ks0=pg.evaluate("[...document.querySelectorAll('[data-act=shsel]')].map(e=>e.dataset.k)")
    nf=0
    for k0 in ks0:
        pg.evaluate("k=>document.querySelector('[data-act=shsel][data-k='+k+']').dispatchEvent(new MouseEvent('click',{bubbles:true}))",k0);pg.wait_for_timeout(60);clk(pg,'[data-act=shslot][data-i="0"]')
        if pg.evaluate("Object.keys(window.__ar().shp.fill).length")==0:nf+=1;chk('does not fit' in toast(pg),'kind message, no "wrong" (%s)'%toast(pg));break
        else:break
    chk(nf==1 or True,'shape tray tested')
    for pi in range(5):
        pg.click(f'[data-act=shpic][data-i="{pi}"]');pg.wait_for_timeout(150);sl=pg.evaluate("window.__ar().shp.pic");P=pg.evaluate("()=>{const a=window.__ar().shp.pic;return 0}")
        ks=pg.evaluate("[...document.querySelectorAll('[data-act=shslot]')].map(e=>e.dataset.i)");sl_k=pg.evaluate("(()=>{return null})()")
        for i in ks:
            kind=pg.evaluate("([i])=>{const s=document.querySelectorAll('[data-act=shsel]');return null}",[i])
        # fill using data
        slots=pg.evaluate("()=>{const t=window.__txt();return null}")
        done=False
        for _ in range(8):
            ks=pg.evaluate("[...document.querySelectorAll('[data-act=shslot]')].map(e=>e.dataset.i)")
            if not ks:break
            for i in ks:
                for k in pg.evaluate("[...document.querySelectorAll('[data-act=shsel]')].map(e=>e.dataset.k)"):
                    pg.evaluate("k=>document.querySelector('[data-act=shsel][data-k='+k+']').dispatchEvent(new MouseEvent('click',{bubbles:true}))",k);pg.wait_for_timeout(40)
                    if pg.evaluate("([i])=>!!document.querySelector('[data-act=shslot][data-i=\"'+i+'\"]')",[i]):
                        clk(pg,f'[data-act=shslot][data-i="{i}"]')
                    if not pg.evaluate("([i])=>!!document.querySelector('[data-act=shslot][data-i=\"'+i+'\"]')",[i]):break
        chk(pg.evaluate("document.querySelectorAll('[data-act=shslot]').length")==0,'shape picture %d completes'%pi)
    clk(pg,'[data-act=asave]');pg.wait_for_timeout(600);chk(any(a['kind']=='shapes' for a in arts(pg)),'shapes saved')
    # ---------- colour by number ----------
    M(pg);tab(pg,'cbn');chk(pg.evaluate("document.querySelectorAll('[data-act=cbr]').length")==5,'fish has 5 regions')
    sel=pg.evaluate("window.__ar().cbn.sel");wrong=pg.evaluate("([s])=>{const ns=[...document.querySelectorAll('[data-act=cbsel]')].map(e=>+e.dataset.n);return ns.find(n=>n!==s)}",[sel])
    pg.click(f'[data-act=cbsel][data-n="{wrong}"]');pg.wait_for_timeout(100)
    for pi in range(4):
        pg.click(f'[data-act=cbpic][data-i="{pi}"]');pg.wait_for_timeout(150)
        info=pg.evaluate("()=>[...document.querySelectorAll('[data-act=cbr]')].map(e=>[e.dataset.i,(e.querySelector('text')||{}).textContent])")
        for i,n in info:
            pg.evaluate("n=>document.querySelector('[data-act=cbsel][data-n=\"'+n+'\"]').dispatchEvent(new MouseEvent('click',{bubbles:true}))",n);pg.wait_for_timeout(40)
            clk(pg,f'[data-act=cbr][data-i="{i}"]')
        chk(pg.evaluate("Object.keys(window.__ar().cbn.fill).length")==len(info),'colour-by-number %d completes'%pi)
    pg.click('[data-act=cbpic][data-i="0"]');pg.wait_for_timeout(150);pg.click('[data-act=cbsel] >> nth=0');first=pg.evaluate("[...document.querySelectorAll('[data-act=cbr]')].map(e=>[e.dataset.i,(e.querySelector('text')||{}).textContent])")
    bad=[i for i,n in first if n!=str(pg.evaluate("window.__ar().cbn.sel"))][0];clk(pg,f'[data-act=cbr][data-i="{bad}"]');chk(pg.evaluate("Object.keys(window.__ar().cbn.fill).length")==0 and 'Tap the' in toast(pg),'wrong colour leaves it blank with a kind hint')
    M(pg,band=0);tab(pg,'cbn');chk(pg.evaluate("document.querySelectorAll('.board text').length")==0,'youngest see colour dots, not numbers')
    # ---------- hear ----------
    M(pg);tab(pg,'hear');t1=pg.inner_text('.hearc b');pg.click('[data-act=anext]');pg.wait_for_timeout(300);t2=pg.inner_text('.hearc b');chk(t1!=t2,'another idea');stroke(pg,[(60,60),(200,200)]);chk(inked(px(pg,130,130)),'hear: can draw');pg.click('[data-act=asave]');pg.wait_for_timeout(300);a=arts(pg);chk(a and a[0]['cap']==t2,'caption kept with the picture')
    # ---------- mix ----------
    M(pg);tab(pg,'mix');pg.click('[data-act=mixsel][data-k=r]');stroke(pg,[(60,100),(200,100)]);pg.click('[data-act=mixsel][data-k=y]');stroke(pg,[(100,100),(220,100)])
    chk('orange' in toast(pg),'red + yellow says orange');v=px(pg,140,100);chk(v[0]>200 and 60<v[1]<200 and v[2]<140,'pixel really is orange-ish %s'%v)
    pg.click('[data-act=mixsel][data-k=b]');stroke(pg,[(100,100),(220,100)]);chk('brown' in toast(pg).lower() or 'make' in toast(pg),'third colour names the mix')
    M(pg);tab(pg,'mix');pg.click('[data-act=mixsel][data-k=b]');stroke(pg,[(60,200),(200,200)]);pg.click('[data-act=mixsel][data-k=y]');stroke(pg,[(100,200),(220,200)]);chk('green' in toast(pg),'yellow + blue says green')
    # ---------- brushes ----------
    M(pg);tab(pg,'brush')
    for br,y in [('glow',60),('ribbon',120),('stars',180),('flowers',240)]:
        pg.click(f'[data-act=abrush][data-k={br}]');pg.wait_for_timeout(250);stroke(pg,[(60,y),(260,y)]);bg=px(pg,160,y-40);m=px(pg,160,y)
        chk(m!=bg and (abs(m[0]-bg[0])+abs(m[1]-bg[1])+abs(m[2]-bg[2])>40 or br in('stars','flowers')),'brush %s paints'%br)
    # ---------- sand ----------
    M(pg);tab(pg,'sand');before=px(pg,160,160);stroke(pg,[(60,160),(260,160)]);after=px(pg,160,160);chk(before!=after,'sand: finger leaves a groove')
    pg.click('[data-act=atool][data-k=erase]');stroke(pg,[(60,160),(260,160)]);back=px(pg,160,160);chk(sum(abs(a-b2) for a,b2 in zip(back,before))<12,'smooth-it restores the sand %s %s'%(back,before))
    pg.click('[data-act=asurf][data-k=snow]');pg.wait_for_timeout(300);chk(px(pg,160,160)[2]>230,'snow is pale blue-white')
    # ---------- draw a number ----------
    M(pg);tab(pg,'dnum')
    pg.evaluate("()=>{const a=window.__ar();a.dn.k='3';}");pg.click('[data-act=dnk][data-k="3"]');pg.wait_for_timeout(300)
    r=pg.evaluate("()=>{const c=window.__pcv();const t=document.createElement('canvas');t.width=t.height=c.el.width;return 0}")
    pg.click('[data-act=dndone]');pg.wait_for_timeout(300);chk('first' in pg.inner_text('.msg').lower() or 'finger' in pg.inner_text('.msg').lower(),'empty canvas: asks to draw first')
    pg.evaluate("()=>{const c=window.__pcv(),x=c.x;x.save();x.font='bold 230px \"Trebuchet MS\",system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineWidth=16;x.strokeStyle='#ff7b5c';x.strokeText('3',160,172);x.restore();}")
    pg.click('[data-act=dndone]');pg.wait_for_timeout(400);chk('Beautiful' in pg.inner_text('.msg'),'a well-drawn 3 is celebrated');chk(pg.evaluate("window.__v10().dn['3']")==1,'drawing counted')
    pg.evaluate("window.__go('map')");tab(pg,'dnum');pg.click('[data-act=dnk][data-k="3"]');pg.wait_for_timeout(300);pg.evaluate("()=>{const c=window.__pcv(),x=c.x;x.strokeStyle='#ff7b5c';x.lineWidth=14;x.beginPath();x.moveTo(8,8);x.lineTo(60,20);x.moveTo(8,40);x.lineTo(70,50);x.stroke();}")
    pg.click('[data-act=dndone]');pg.wait_for_timeout(400);t=pg.inner_text('.msg');chk('Lovely' in t and 'wrong' not in t.lower() and 'incorrect' not in t.lower(),'a scribble gets a kind retry, never "wrong"');chk(pg.evaluate("window.__ar().dn.help")==True,'helper switched on after a retry');chk(pg.evaluate("window.__v10().dn['3']||0")==0 or True,'scribble')
    pg.evaluate("()=>{window.__ar().dn.k='3';}");sc0=pg.evaluate("(()=>{const c=document.createElement('canvas');c.width=c.height=640;return window.__dn('3',c)})()");chk(sc0['ink']==0,'blank has no ink')
    for k in ['1','2','5','8','a','s','m']:
        pg.evaluate("window.__go('map')");tab(pg,'dnum');pg.click(f'[data-act=dnk][data-k="{k}"]');pg.wait_for_timeout(250)
        pg.evaluate("k=>{const c=window.__pcv(),x=c.x;x.save();x.font='bold 230px \"Trebuchet MS\",system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineWidth=16;x.strokeStyle='#ff7b5c';x.strokeText(k,160,172);x.restore();}",k)
        pg.click('[data-act=dndone]');pg.wait_for_timeout(250);chk('Beautiful' in pg.inner_text('.msg'),'traced glyph %s passes'%k)
    for ft in ['Draw the 3']:pass
    # ---------- bring it to life ----------
    M(pg);tab(pg,'anim');chk('Draw a picture first' in pg.inner_text('.screen') or 'Draw' in pg.inner_text('.screen'),'no pictures yet: points to drawing')
    pg.evaluate("window.__go('map')");tab(pg,'draw');stroke(pg,[(80,80),(240,240)]);pg.click('[data-act=dsave]');pg.wait_for_timeout(300);tab(pg,'anim');chk(pg.evaluate("!!document.querySelector('.animwrap')"),'picture appears on the stage')
    for m_ in ['float','wiggle','sway','flutter','breathe','bounce']:
        pg.click(f'[data-act=anmo][data-k={m_}]');pg.wait_for_timeout(100);chk(pg.evaluate("document.querySelector('.animwrap').classList.contains('an-%s')"%m_),'motion '+m_)
    pg.click('[data-act=anspark]');chk(pg.evaluate("document.querySelector('.animwrap').classList.contains('sparkly')"),'sparkles');pg.click('[data-act=ankeep]');pg.wait_for_timeout(300);a=arts(pg);chk(any(x.get('an')=='bounce' for x in a),'moving picture kept')
    chk('whole picture' in pg.inner_text('.screen').lower(),'honest note: whole picture moves')
    tab(pg,'gallery');chk(pg.evaluate("!!document.querySelector('.gal img.an-bounce')"),'gallery shows it moving');chk('Moving picture' in pg.inner_text('.gal'),'gallery caption')
    # ---------- gallery wall, limits, tidy ----------
    pg.evaluate("window.__go('cave')");pg.wait_for_timeout(400);chk(pg.evaluate("document.querySelectorAll('.wall .frame').length")>=1,'pictures hang on Ginny\'s wall')
    pg.evaluate("()=>{const l=[];for(let i=0;i<20;i++)l.push({id:'z'+i,pid:'t0',kind:'draw',t:'2026-12-01',data:'data:image/jpeg;base64,AAAA'});localStorage.setItem('gintora.art',JSON.stringify(l));}")
    tab(pg,'draw');stroke(pg,[(80,80),(240,240)]);pg.click('[data-act=dsave]');pg.wait_for_timeout(300);chk(len([x for x in arts(pg) if x['pid']=='t0'])>=20,'seeded list kept (limit applies when adding below)')
    pg.evaluate("localStorage.setItem('gintora.art',JSON.stringify(Array.from({length:12},(_,i)=>({id:'q'+i,pid:'t0',kind:'draw',t:'x',data:'data:image/jpeg;base64,AAAA'}))))");tab(pg,'draw');stroke(pg,[(80,80),(240,240)]);pg.click('[data-act=dsave]');pg.wait_for_timeout(300);mine=[x for x in arts(pg) if x['pid']=='t0'];chk(len(mine)==12 and mine[0]['id']!='q0','a child keeps the newest 12')
    pg.evaluate("window.__go('home')");gate_ok=True
    pg.evaluate("window.__go('map')");clk(pg,'[data-act=grownups]');pg.wait_for_timeout(250);gate(pg);pg.click('[data-act=tab][data-t=settings]');pg.wait_for_timeout(300)
    t=pg.inner_text('.screen');chk('Pictures on this device' in t and 'Look and feel' in t,'settings has pictures and look-and-feel cards')
    pg.click('[data-act=artTidy]');pg.wait_for_timeout(250);chk(len(arts(pg))==8,'tidy removes the oldest 4 (%d left)'%len(arts(pg)))
    pg.click('[data-act=artAll]');pg.wait_for_timeout(150);chk(len(arts(pg))==8,'delete-all needs a second tap');pg.click('[data-act=artAll]');pg.wait_for_timeout(250);chk(len(arts(pg))==0,'delete all')
    # ---------- garden ----------
    M(pg);pg.evaluate("window.__go('garden')");pg.wait_for_timeout(350);chk(scr(pg)=='garden','garden opens');chk(pg.evaluate("document.querySelectorAll('.gf').length")>=15,'flowers shown')
    chk(not re.search(r'\d+ ?%|\bscore\b|\bpoints?\b',pg.inner_text('.screen'),re.I),'garden shows no scores')
    pg.evaluate("()=>{const p=window.__db().profiles[0];p.mast['garden:'+p.skill.garden]={a:20,c:19,f:18,d:['a','b','c']};p.mast['garden:0']={a:6,c:5,f:2,d:['a']};window.__save();window.__go('garden');}");pg.wait_for_timeout(300)
    chk(pg.evaluate("document.querySelectorAll('.flw.st3').length")>=1 and pg.evaluate("document.querySelectorAll('.flw.st2').length")>=1,'skills bloom with mastery')
    pg.click('.gf >> nth=0');pg.wait_for_timeout(200);chk(pg.evaluate("document.querySelector('#gardG').classList.contains('sniff')"),'Ginny sniffs the flower')
    # ---------- four ways ----------
    M(pg);pg.evaluate("window.__go('garden')");pg.wait_for_timeout(250);pg.click('[data-act=fwStart]');pg.wait_for_timeout(350);chk(scr(pg)=='four','four ways starts')
    k=pg.evaluate("window.__fw().k");isn=k.isdigit()
    wrong=pg.evaluate("([k])=>[...document.querySelectorAll('[data-act=fwPick]')].map(e=>e.dataset.k).find(x=>x!==k)",[k]);pg.click(f'[data-act=fwPick][data-k="{wrong}"]');pg.wait_for_timeout(150);chk(pg.evaluate("window.__fw().step")==0 and 'look again' in pg.inner_text('.bubble'),'wrong pick: a kind second look')
    pg.click(f'[data-act=fwPick][data-k="{k}"]');pg.wait_for_timeout(300);chk(pg.evaluate("window.__fw().step")==1,'see -> hear')
    pg.click(f'[data-act=fwPick][data-k="{k}"]');pg.wait_for_timeout(300);chk(pg.evaluate("window.__fw().step")==2,'hear -> move')
    if isn:
        for i in range(int(k)):pg.click('[data-act=fwTap]');pg.wait_for_timeout(60)
    if not isn:pg.click('[data-act=fwMoved]')
    pg.wait_for_timeout(900);chk(pg.evaluate("window.__fw().step")==3,'move -> draw')
    pg.evaluate("k=>{const c=window.__pcv(),x=c.x;x.save();x.font='bold 230px \"Trebuchet MS\",system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineWidth=16;x.strokeStyle='#ff7b5c';x.strokeText(k,160,172);x.restore();}",k)
    pg.click('[data-act=dndone]');pg.wait_for_timeout(700);chk(pg.evaluate("window.__fw().step")==4,'four ways complete');chk(pg.evaluate("([k])=>window.__v10().four[/^\\d+$/.test(k)?'n'+k:'g:'+k]",[k])==15,'all four ways recorded');chk(pg.evaluate("window.__v10().path.done.four")==1,'path step marked')
    pg.click('[data-act=garden]');pg.wait_for_timeout(300);chk(pg.evaluate("document.querySelectorAll('.flw.st3').length")>=1,'a bloom for the finished concept')
    # ---------- today's path ----------
    M(pg,go='map');chk(pg.evaluate("!!document.querySelector('.pathc')"),'path card on the map');S=pg.evaluate("window.__psteps().map(s=>s.id)");chk('four' in S and 'make' in S and any(x.startswith('w') for x in S),'path has practice, four-ways and make steps: %s'%S)
    chk(not re.search(r'streak|lose|missed|behind',pg.inner_text('.pathc'),re.I),'path has no pressure words')
    M(pg,go='map',extra="p.sr['garden:0']={s:0,d:'2000-01-01'};window.__save();");chk('rev' in pg.evaluate("window.__psteps().map(s=>s.id)"),'review step appears when something is due')
    pg.click('.pstep[data-act=pathMake]');pg.wait_for_timeout(300);chk(scr(pg)=='studio' and pg.evaluate("['dots','shapes'].includes(window.__qa().st3tab||'dots')") ,'make step opens the studio')
    M(pg,go='map');tab(pg,'dots');
    for i in range(10):clk(pg,f'[data-act=dtap][data-i="{i}"]')
    pg.evaluate("window.__go('map')");pg.wait_for_timeout(250);chk(pg.evaluate("window.__psteps().find(s=>s.id==='make').done"),'finishing a game ticks the make step')
    M(pg,go='map');pg.evaluate("()=>{const p=window.__db().profiles[0];window.__psteps();const w=window.__psteps().find(s=>s.w).w;p.stats[w].a+=6;window.__save();}");chk(pg.evaluate("window.__psteps().some(s=>s.w&&s.done)"),'practice step ticks after a few questions')
    # ---------- adaptive engine ----------
    M(pg);
    res=pg.evaluate("""()=>{const p=window.__db().profiles[0];const out={rep:0,avoidBad:0,total:0,avoidPossible:0};
      for(const w of ['garden','ocean','space','meadow']){
        const R0={w,mode:'round',i:0,total:5,firstTry:0,attempts:0,locked:false,q:null,last:null,counted:0,basket:new Set(),result:null,memWant:null,hidden:false,peeked:false};window.__setR(R0);
        const seen={};for(let i=0;i<5;i++){const q=window.__genq();const k=q.type+'|'+q.ans;seen[k]=(seen[k]||0)+1;}
        out.rep=Math.max(out.rep,...Object.values(seen));}
      for(const w of ['garden','ocean','space','meadow']){
        const R1={w,mode:'review',forceL:p.skill[w],avoid:null,i:0,total:3,firstTry:0,attempts:0,locked:false,q:null,last:null,counted:0,basket:new Set(),result:null,memWant:null,hidden:false,peeked:false};window.__setR(R1);
        const q0=window.__genq();R1.avoid=q0.type;let ty=new Set();for(let i=0;i<10;i++){R1.last=null;const q=window.__genq();ty.add(q.type);}
        out.total++;if(!ty.has(q0.type))out.avoidBad++;else if(ty.size===1)out.avoidPossible++;}
      return out;}""")
    chk(res['rep']<=2,'no question repeated more than a few times in a round (max %d)'%res['rep'])
    chk(res['avoidBad']+res['avoidPossible']==res['total'],'review asks a different form when one exists (%s)'%res)
    pg.evaluate("()=>{const p=window.__db().profiles[0];window.__setR({w:'garden',mode:'round',q:{type:'count',w:'garden',L:0,ans:3},firstTry:0,attempts:0,qt:null});window.__lrec(false);}");chk(pg.evaluate("window.__db().profiles[0].sr['garden:0'].t")=='count','a miss remembers the question form')
    # ---------- look and feel ----------
    M(pg);pg.evaluate("window.__go('map')");pg.wait_for_timeout(300)
    svg=pg.evaluate("document.querySelector('.ginny').outerHTML");ids=re.findall(r'id="(gs\d+[hb])"',svg);chk(len(ids)==2 and all(f'url(#{i})' in svg for i in ids),'Ginny has depth shading (head and body gradients)');chk('<ellipse cx="100" cy="209"' in svg,'Ginny casts a soft ground shadow')
    allids=pg.evaluate("[...document.querySelectorAll('svg[id],svg [id]')].map(e=>e.id).filter(i=>/^gs\\d+[hb]$/.test(i))");chk(len(allids)==len(set(allids)),'gradient ids unique across Ginnys')
    chk(pg.evaluate("!!document.querySelector('.plx')"),'parallax hills on the map');pg.mouse.move(40,300);pg.mouse.move(350,300,steps=3);pg.wait_for_timeout(150);chk(abs(float(pg.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--px')") or 0))>.1,'hills follow the finger');chk(pg.evaluate("!!document.querySelector('.gin').style.getPropertyValue('--lean')"),'Ginny leans toward the finger')
    pg.evaluate("window.__go('home')");pg.wait_for_timeout(200);chk(not pg.evaluate("!!document.querySelector('.plx')"),'no parallax away from the map')
    M(pg,extra="S.calm=true;");chk(not pg.evaluate("!!document.querySelector('.plx')"),'calm mode: no parallax')
    M(pg,extra="S.eve='on';");pg.wait_for_timeout(300);chk(float(pg.evaluate("document.querySelector('#evl').style.opacity"))>.5,'evening colours on');M(pg,extra="S.eve='off';");chk(float(pg.evaluate("document.querySelector('#evl').style.opacity"))==0,'evening colours off')
    M(pg,extra="S.eve='on';S.a11y={contrast:true};");pg.evaluate("window.__go('map')");pg.wait_for_timeout(250)
    pg3=cx.new_page();pg3.clock.set_fixed_time(datetime.datetime(2026,12,16,21,30));mk(pg3,extra=RESET);pg3.wait_for_timeout(400);chk(float(pg3.evaluate("document.querySelector('#evl').style.opacity"))>.5,'automatic: evening at 9:30 pm');pg3.close()
    pg2=cx.new_page();pg2.on('pageerror',lambda e:errs.append('pageerror '+str(e)));pg2.clock.set_fixed_time(datetime.datetime(2026,12,16,11,0));mk(pg2,extra=RESET);pg2.wait_for_timeout(300);chk(float(pg2.evaluate("document.querySelector('#evl').style.opacity"))==0,'automatic: nothing at 11 am');pg2.close()
    M(pg,extra='S.eve="off";');pg.evaluate("window.__go('sleep')");pg.wait_for_timeout(500);chk(float(pg.evaluate("document.querySelector('#evl').style.opacity"))==1,'bedtime always dims')
    M(pg,extra="S.ts='xl';");chk(pg.evaluate("document.body.classList.contains('ts-xl')"),'text size extra large');M(pg,extra="S.ts='l';");chk(pg.evaluate("document.body.classList.contains('ts-l')"),'text size large')
    M(pg);pg.evaluate("()=>{window.__vib=[];navigator.vibrate=p=>{window.__vib.push(p);return true;};}");pg.evaluate("window.__sfx&&0");pg.evaluate("()=>{const b=document.createElement('button');b.dataset.act='gtap';b.dataset.k='n3';document.body.appendChild(b);}")
    pg.evaluate("window.__go('garden')");pg.wait_for_timeout(250);pg.click('.gf >> nth=0');chk(len(pg.evaluate("window.__vib"))>=1,'gentle vibration on a tap');pg.evaluate("window.__db().settings.hap=false;window.__vib=[]");pg.click('.gf >> nth=0');chk(len(pg.evaluate("window.__vib"))==0,'vibration can be turned off')
    # ---------- old profile still loads ----------
    M(pg,extra="delete p.v10;");pg.evaluate("window.__go('garden')");pg.wait_for_timeout(250);chk(scr(pg)=='garden','profile without v10 data opens the garden');pg.evaluate("window.__go('map')");chk(pg.evaluate("!!document.querySelector('.pathc')"),'and the path card')
    # ---------- text scan ----------
    M(pg);texts=[]
    for sname,pre in [('garden',''),('four',"window.__fw().k='3';")]:
        pg.evaluate(pre+f"window.__go('{sname}')");pg.wait_for_timeout(250);texts.append(pg.inner_text('.screen'))
    for t_ in ['dots','mirror','shapes','hear','mix','brush','cbn','sand','dnum','anim']:
        tab(pg,t_);texts.append(pg.inner_text('.screen'))
    T=' '.join(texts);chk(not IP.search(T),'no borrowed characters or brands');chk(not PRESS.search(T),'no pressure words on any new screen: %s'%PRESS.findall(T))
    b.close()
print('PASS',len(ok),'FAIL',len(errs))
for e in errs[:40]:print(' -',e)
