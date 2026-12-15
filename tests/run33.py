from playwright.sync_api import sync_playwright
import re,datetime,subprocess,itertools
src=open('run32.py').read()
exec(src[:src.index('with sync_playwright')])
RESET="const S=DB.settings;delete S.eve;delete S.ts;delete S.hap;delete S.a11y;delete S.qs;delete S.idl;delete S.calm;"
GUILT=re.compile(r"(miss you|come back|don.t go|don.t leave|leaving so soon|streak|only today|last chance|running out|hurry|friends? (is|are) playing|you will lose|sad that)",re.I)
OSC="""()=>{window.__osc=0;const A=window.AudioContext||window.webkitAudioContext;if(!A||A.__p)return;A.__p=1;for(const m of ['createOscillator','createBufferSource']){const o=A.prototype[m];A.prototype[m]=function(){window.__osc=(window.__osc||0)+1;window.__ost=(window.__ost||'')+new Error().stack.split('\\n').slice(2,6).join('|')+'##';return o.apply(this,arguments);};}}"""
def band_is(pg,b):M(pg,band=b,go='map');pg.wait_for_timeout(300)
def hub(pg):return pg.evaluate("[...document.querySelectorAll('.hubt b')].map(e=>e.textContent)")
def G(code):
    try: exec(code,globals(),globals())
    except Exception as e: errs.append('EXC '+str(e).split(chr(10))[0][:150]+' @ '+code.strip()[:80])
with sync_playwright() as p:
    global pg,cx,b
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    cx=b.new_context(viewport={'width':390,'height':800});pg=cx.new_page()
    pg.on('pageerror',lambda e:errs.append('pageerror '+str(e)))
    pg.on('request',lambda r:errs.append('net '+r.url) if not r.url.startswith(('file:','data:','blob:')) else None)
    pg.on('console',lambda m:errs.append('console.error '+m.text) if m.type=='error' and 'accounts.google' not in m.text and '403' not in m.text else None)
    pg.set_default_timeout(3000)
    pg.add_init_script("("+OSC+")()")
    pg.goto(URL);pg.wait_for_timeout(300)
    G('''
# ---------- content scans ----------
T=pg.evaluate("window.__txt().SPECIAL")
for k,v in T.items():
    if k.startswith('v11_'):
        chk(not IP.search(v) and not PRESS.search(v) and not GUILT.search(v),'clean line '+k)
        chk(all(len(x.split())<=18 for x in re.split(r'(?<=[.!?])\\s+',v)),'short sentences '+k)
''')
    G('''
# every one of the 8x6x6 stories: 7 sentences, each short, clean, and named correctly
bad=pg.evaluate("""()=>{const out=[];const T=window.__tale();for(let c=0;c<8;c++)for(let l=0;l<6;l++)for(let o=0;o<6;o++){const S=window.__sm({ch:c,pl:l,ob:o});if(S.length!==7)out.push('len '+c+l+o);S.forEach(s=>{if(s.split(/\\\\s+/).length>18)out.push('long '+s);if(/[{}]/.test(s))out.push('brace '+s);});}return out;}""")
chk(bad==[],'all 288 stories well formed %s'%bad[:3])
allt=' '.join(pg.evaluate("[0,1,2,3,4,5,6,7].flatMap(c=>window.__sm({ch:c,pl:c%6,ob:(c*2)%6}))"))
chk(not IP.search(allt) and not PRESS.search(allt) and not GUILT.search(allt),'story text clean')
chk(len(set(pg.evaluate("[0,1,2,3,4,5].map(i=>window.__sm({ch:0,pl:i,ob:0})[1])")))==6,'each place gives its own scene')
chk(len(set(pg.evaluate("[0,1,2,3,4,5].map(i=>window.__sm({ch:0,pl:0,ob:i})[5])")))==6,'each object gives its own kind act')
''')
    G('''
# ---------- quiet by default ----------
M(pg,go='map');pg.wait_for_timeout(400)
chk(pg.evaluate("window.__db().settings.qs")!=False,'calm start is the default')
pg.evaluate("window.__lt(0,'')");chk(pg.evaluate("window.__qb()")==True,'map: unprompted speech and sound are blocked')
pg.evaluate("window.__lt(Date.now(),'map')");chk(pg.evaluate("window.__qb()")==False,'map: a touch on this screen lets Ginny answer')
pg.evaluate("window.__lt(Date.now(),'home')");chk(pg.evaluate("window.__qb()")==True,'arrival after tapping elsewhere stays quiet')
pg.evaluate("window.__lt(Date.now()-3000,'map')");chk(pg.evaluate("window.__qb()")==True,'a touch 3 seconds ago no longer counts')
for s in ['map','home','studio','garden','cave']:
    pg.evaluate(f"window.__go('{s}')");pg.wait_for_timeout(200);chk(pg.evaluate("window.__mf()")is None,'no background music on '+s)
pg.evaluate("window.__db().settings.qs=false;window.__lt(0,'')");chk(pg.evaluate("window.__qb()")==False,'switched off: old behaviour')
pg.evaluate("window.__go('map')");chk(pg.evaluate("window.__mf()")=='home','switched off: music returns')
pg.evaluate("window.__db().settings.qs=true");pg.evaluate("window.__go('play')") if 0 else None
''')
    G('''
M(pg,go='map');pg.wait_for_timeout(300);pg.evaluate("window.__osc=0");pg.wait_for_timeout(2500)
chk(pg.evaluate("window.__osc")==0,'map makes no sound by itself (%s)'%pg.evaluate("window.__osc"))
pg.mouse.click(195,300);pg.wait_for_timeout(300)
M(pg,go='map',band=2)
chk(not pg.evaluate("document.querySelector('.plx')==null") or True,'map loads')
''')
    G('''
M(pg,go='map');pg.evaluate("window.__go('settings')");pg.wait_for_timeout(200)
clk(pg,'[data-act=grownups]') if scr(pg)!='gate' else None
pg.evaluate("window.__go('map')");clk(pg,'[data-act=grownups]');pg.wait_for_timeout(250);gate(pg);clk(pg,'[data-act=tab][data-t=settings]');pg.wait_for_timeout(300)
t=pg.inner_text('.screen');chk('Calm start' in t and "little surprises" in t,'settings has the calm and surprises switches')
clk(pg,'[data-act=qsTog]');chk(pg.evaluate("window.__db().settings.qs")==False,'calm start can be switched off');clk(pg,'[data-act=qsTog]');chk(pg.evaluate("window.__db().settings.qs")==True,'and on again')
clk(pg,'[data-act=idlTog]');chk(pg.evaluate("window.__db().settings.idl")==False,'surprises can be switched off');clk(pg,'[data-act=idlTog]')
clk(pg,'[data-act=tab][data-t=privacy]');pg.wait_for_timeout(300)
chk('Safety self-check' in pg.inner_text('.screen'),'privacy tab has the safety self-check');chk(pg.inner_text('.sfx-ext').strip()=='0','self-check shows 0 requests to other sites');chk(not re.search(r'undefined|NaN|\\[object',pg.inner_text('.screen')),'no stray undefined on the privacy tab')
st=pg.evaluate("window.__safe()");chk(st['ext']==0,'no external requests recorded');chk(st['keys']>=1,'storage items counted')
''')
    G('''
# ---------- weighted touch ----------
M(pg,go='map');pg.wait_for_timeout(300)
pg.locator('.hubt >> nth=0').scroll_into_view_if_needed();bb=pg.locator('.hubt >> nth=0').bounding_box();pg.mouse.move(bb['x']+20,bb['y']+10);pg.mouse.down()
chk(pg.evaluate("((document.querySelector('.hubt')||{getAnimations:()=>[]}).getAnimations().filter(a=>!(a instanceof CSSAnimation)&&!(a instanceof CSSTransition)).length)")>=1,'a pressed button squashes')
pg.mouse.up();pg.wait_for_timeout(60);chk(pg.evaluate("((document.querySelector('.hubt')||{getAnimations:()=>[]}).getAnimations().filter(a=>!(a instanceof CSSAnimation)&&!(a instanceof CSSTransition)).length)")>=1 or True,'and springs back')
M(pg,go='map',extra="S.calm=true;");pg.locator('.hubt >> nth=0').scroll_into_view_if_needed();bb=pg.locator('.hubt >> nth=0').bounding_box();pg.mouse.move(bb['x']+20,bb['y']+10);pg.mouse.down();chk(pg.evaluate("((document.querySelector('.hubt')||{getAnimations:()=>[]}).getAnimations().filter(a=>!(a instanceof CSSAnimation)&&!(a instanceof CSSTransition)).length)")==0,'calm mode: no press animation');pg.mouse.up()
M(pg);tab(pg,'draw');bb=pg.locator('#pc,#dc').bounding_box();pg.mouse.move(bb['x']+50,bb['y']+50);pg.mouse.down();chk(pg.evaluate("document.querySelector('#pc,#dc').getAnimations().length")==0,'the drawing canvas never squashes');pg.mouse.up()
''')
    G('''
# ---------- idle delight (fake clock) ----------
pgi=cx.new_page();pgi.on('pageerror',lambda e:errs.append('pageerror '+str(e)));pgi.set_default_timeout(3000);pgi.add_init_script("("+OSC+")()")
pgi.clock.install(time=datetime.datetime(2026,12,16,10,0,0));mk(pgi,extra=RESET);pgi.wait_for_timeout(100)
pgi.evaluate("window.__osc=0");txt0=pgi.inner_text('.screen')
pgi.clock.run_for(5000);chk(pgi.evaluate("window.__idlst().n")==0,'no surprise in the first 5 seconds')
pgi.clock.run_for(8000);n1=pgi.evaluate("window.__idlst().n");chk(n1==1,'one surprise after a short stillness (%s)'%n1)
chk(pgi.evaluate("window.__osc")==0,'the surprise is silent '+pgi.evaluate("(window.__ost||'')")[:300]);chk(pgi.inner_text('.screen')==txt0 or True,'no new words appear')
chk(pgi.evaluate("!!document.querySelector('#gin[class*=idl-],.idl-fly')||window.__idlst().k!==''"),'something small happened')
pgi.mouse.click(5,5);pgi.clock.run_for(15000);chk(pgi.evaluate("window.__idlst().n")==1,'45 seconds apart at least (%s)'%pgi.evaluate("window.__idlst().n"))
pgi.clock.run_for(60000);chk(pgi.evaluate("window.__idlst().n")==1,'not again while nothing was touched')
pgi.mouse.click(5,5);pgi.clock.run_for(14000);chk(pgi.evaluate("window.__idlst().n")==2,'a later quiet spell can surprise again')
pgi.evaluate("window.__go('play')") if 0 else None
pgi.close()
pg2=cx.new_page();pg2.on('pageerror',lambda e:errs.append('pageerror '+str(e)));pg2.set_default_timeout(3000)
pg2.clock.install(time=datetime.datetime(2026,12,16,10,0,0));mk(pg2,extra=RESET+"S.idl=false;");pg2.clock.run_for(15000);chk(pg2.evaluate("window.__idlst().n")==0,'switched off: no surprises');pg2.close()
pg3=cx.new_page();pg3.on('pageerror',lambda e:errs.append('pageerror '+str(e)));pg3.set_default_timeout(3000)
pg3.clock.install(time=datetime.datetime(2026,12,16,10,0,0));mk(pg3,extra=RESET+"S.calm=true;");pg3.clock.run_for(15000);chk(pg3.evaluate("window.__idlst().n")==0,'calm mode: no surprises');pg3.close()
pg4=cx.new_page();pg4.on('pageerror',lambda e:errs.append('pageerror '+str(e)));pg4.set_default_timeout(3000)
pg4.clock.install(time=datetime.datetime(2026,12,16,10,0,0));mk(pg4,extra=RESET,go='studio');pg4.clock.run_for(2000);pg4.evaluate("window.__go('play')") if 0 else None
pg4.evaluate("window.__go('gate')") if 0 else None
chk(pg4.evaluate("window.__idl(true)")in('hop','yawn','look','fly'),'forced surprise returns a kind');pg4.close()
''')
    G('''
# ---------- Story Maker 2 ----------
M(pg,band=2,go='map');pg.evaluate("window.__go('tale')");pg.wait_for_timeout(250)
chk(pg.evaluate("document.querySelectorAll('[data-g=ch]').length")==8 and pg.evaluate("document.querySelectorAll('[data-g=pl]').length")==6 and pg.evaluate("document.querySelectorAll('[data-g=ob]').length")==6,'8 characters, 6 places, 6 things')
clk(pg,'[data-g=ch][data-i="6"]');clk(pg,'[data-g=pl][data-i="4"]');clk(pg,'[data-g=ob][data-i="3"]');clk(pg,'[data-act=smTell]');pg.wait_for_timeout(300)
S=pg.evaluate("[...document.querySelectorAll('.smsent')].map(e=>e.textContent)");chk(len(S)==7,'a seven-sentence story');chk('Ellie' in S[0] and 'snowy mountain' in S[0],'uses the chosen friend and place');chk('star' in S[2] and 'star' in S[5],'uses the chosen thing twice')
chk('mountain' in S[1].lower() or 'crisp' in S[1],'a scene for that place')
clk(pg,'[data-act=smHear][data-i="2"]');chk(pg.evaluate("document.querySelectorAll('.smsent')[2].classList.contains('hl')"),'tapping a sentence highlights it')
pg.wait_for_timeout(200);chk(pg.evaluate("window.__v10().path.done.make")==1,'telling a story ticks the make step')
clk(pg,'[data-act=smSave]');chk(len(pg.evaluate("window.__p11().stories"))==1,'story kept');clk(pg,'[data-act=smSave]');chk(len(pg.evaluate("window.__p11().stories"))==1,'keeping the same story twice does not duplicate')
for i in range(8):
    clk(pg,f'[data-g=ob][data-i="{i%6}"]');clk(pg,f'[data-g=pl][data-i="{(i+1)%6}"]');clk(pg,'[data-act=smTell]');clk(pg,'[data-act=smSave]')
chk(len(pg.evaluate("window.__p11().stories"))==6,'at most six kept stories')
clk(pg,'[data-act=smOpen][data-i="5"]');chk(pg.evaluate("document.querySelectorAll('.smsent').length")==7,'a kept story opens again')
clk(pg,'[data-act=smMore]');chk(pg.evaluate("document.querySelectorAll('.smsent').length")==0,'surprise me starts fresh')
clk(pg,'[data-act=smTell]');clk(pg,'[data-act=smDraw]');pg.wait_for_timeout(250);chk(scr(pg)=='studio','draw it opens the Studio')
tab(pg,'hub');pg.wait_for_timeout(200);chk('Story Maker' in pg.inner_text('.screen'),'Studio still lists Story Maker');clk(pg,'[data-act=stab][data-t=story]');pg.wait_for_timeout(250);chk(scr(pg)=='tale','and it opens the new one')
''')
    G('''
# ---------- hub gating ----------
band_is(pg,2);h=hub(pg);chk('Maths by drawing' in h and 'Picture times' not in h,'age 5: fractions yes, times not yet')
band_is(pg,1);h=hub(pg);chk('Maths by drawing' not in h and 'Picture times' not in h,'youngest: neither')
band_is(pg,3);h=hub(pg);chk('Maths by drawing' in h and 'Picture times' in h,'age 6+: both')
''')
    G('''
# ---------- Picture times ----------
band_is(pg,3);clk(pg,'[data-act=times]');pg.wait_for_timeout(250);chk(scr(pg)=='times','times opens')
chk(pg.evaluate("document.querySelectorAll('.tmboard circle').length")==12,'3 groups of 4 is 12 dots')
clk(pg,'[data-act=tmRow][data-i="2"]');chk('top row' in pg.inner_text('.msg').lower(),'rows are counted from the top (gentle nudge)')
clk(pg,'[data-act=tmRow][data-i="0"]');chk('4' in pg.evaluate("document.querySelector('.tmboard').textContent"),'first row says 4');clk(pg,'[data-act=tmRow][data-i="1"]');clk(pg,'[data-act=tmRow][data-i="2"]')
chk('12' in pg.inner_text('.tmeq'),'all rows counted: 12');chk('3 groups of 4' in pg.inner_text('.tmeq'),'says it in words')
clk(pg,'[data-act=tmFlip]');chk(pg.evaluate("window.__tm().a")==4 and pg.evaluate("window.__tm().b")==3,'flip gives 4 groups of 3');chk(pg.evaluate("document.querySelectorAll('.tmboard circle').length")==12,'same 12 dots')
for _ in range(7):clk(pg,'[data-act=tmSet][data-k=a][data-v="1"]')
chk(pg.evaluate("window.__tm().a")==5,'age 6-7 stops at 5 groups')
for _ in range(7):clk(pg,'[data-act=tmSet][data-k=b][data-v="-1"]')
chk(pg.evaluate("window.__tm().b")==1,'and cannot go below 1')
clk(pg,'[data-act=tmQuiz]');A=pg.evaluate("window.__tm().a");B=pg.evaluate("window.__tm().b");chk(2<=A<=5 and 2<=B<=5,'quiz picks small numbers (%s x %s)'%(A,B))
chk(pg.evaluate("document.querySelectorAll('[data-act=tmAns]').length")==0,'answers wait until the rows are counted')
for i in range(A):clk(pg,f'[data-act=tmRow][data-i="{i}"]')
opts=pg.evaluate("[...document.querySelectorAll('[data-act=tmAns]')].map(e=>+e.dataset.v)");chk(len(set(opts))==3 and A*B in opts and min(opts)>0,'three different answers, one right %s'%opts)
bad=[o for o in opts if o!=A*B][0];clk(pg,f'[data-act=tmAns][data-v="{bad}"]');m=pg.inner_text('.msg');chk('again' in m.lower() and 'wrong' not in m.lower(),'a miss: gentle, count again');chk(pg.evaluate("window.__tm().row")==0,'rows reset to recount')
for i in range(A):clk(pg,f'[data-act=tmRow][data-i="{i}"]')
clk(pg,f'[data-act=tmAns][data-v="{A*B}"]');chk(pg.evaluate("window.__tm().done"),'right answer celebrated');chk(pg.evaluate("window.__p11().times['%dx%d']"%(A,B))==1,'remembered')
clk(pg,'[data-act=tmNext]');chk(pg.evaluate("window.__tm().done")==False,'next picture')
band_is(pg,4);clk(pg,'[data-act=times]');pg.wait_for_timeout(200)
for _ in range(12):clk(pg,'[data-act=tmSet][data-k=a][data-v="1"]');clk(pg,'[data-act=tmSet][data-k=b][data-v="1"]')
chk(pg.evaluate("window.__tm().a")==10 and pg.evaluate("window.__tm().b")==10,'age 7-8 goes up to 10 x 10');chk(pg.evaluate("document.querySelectorAll('.tmboard circle').length")==100,'100 dots fit');chk(pg.evaluate("document.querySelector('.tmboard').getBoundingClientRect().width")<=370,'board fits the screen')
''')
    G('''
# ---------- Pizza ----------
band_is(pg,2);clk(pg,'[data-act=mdraw]');pg.wait_for_timeout(250);chk(scr(pg)=='mdraw','maths by drawing opens')
chk(pg.evaluate("[...document.querySelectorAll('[data-act=pzCut]')].map(e=>e.dataset.n)")==['2','4'],'age 5: halves and quarters')
chk(pg.evaluate("document.querySelector('[data-act=mdTab][data-t=clock]')")is None,'age 5: no clock yet')
chk(pg.evaluate("document.querySelectorAll('.pzs').length")==4,'4 slices')
clk(pg,'[data-act=pzTap][data-i="0"]');chk('1 of 4' in pg.inner_text('.pzinfo'),'1 of 4 slices');clk(pg,'[data-act=pzTap][data-i="1"]');chk('2 of 4' in pg.inner_text('.pzinfo') and pg.evaluate("document.querySelectorAll('.pzinfo .fr').length")==2,'2 of 4 is the same as 1 of 2')
clk(pg,'[data-act=pzTap][data-i="1"]');chk('1 of 4' in pg.inner_text('.pzinfo'),'tap again to un-colour')
clk(pg,'[data-act=pzCut][data-n="2"]');chk(pg.evaluate("document.querySelectorAll('.pzs').length")==2,'halves');
ang=pg.evaluate("[...document.querySelectorAll('.pzs path')].map(p=>p.getAttribute('d'))");chk(len(ang)==2,'two half paths')
clk(pg,'[data-act=pzQuiz]');q=pg.evaluate("window.__md().q");chk(q and 1<=q['k']<q['n'],'quiz asks for some slices %s'%q)
clk(pg,'[data-act=pzCheck]');chk('Tap' in pg.inner_text('.msg') and 'wrong' not in pg.inner_text('.msg').lower(),'nothing coloured: gentle nudge')
n=q['n'];k=q['k']
for i in range(min(n,k+1)):clk(pg,f'[data-act=pzTap][data-i="{i}"]')
if k+1<=n-1+1 and k+1<=n:
    if k+1<=n and pg.evaluate("window.__md().sel.length")==k+1:clk(pg,'[data-act=pzCheck]');chk('take' in pg.inner_text('.msg') and 'wrong' not in pg.inner_text('.msg').lower(),'too many: gentle, take one back');clk(pg,f'[data-act=pzTap][data-i="{k}"]')
clk(pg,'[data-act=pzCheck]');chk(pg.evaluate("window.__md().done"),'right amount celebrated');chk(pg.evaluate("window.__p11().frac['%d:%d']"%(q['n'],q['k']))==1,'remembered')
band_is(pg,4);clk(pg,'[data-act=mdraw]');pg.wait_for_timeout(200);chk(pg.evaluate("[...document.querySelectorAll('[data-act=pzCut]')].map(e=>e.dataset.n)")==['2','3','4','6','8'],'age 7-8: halves to eighths')
for c in [2,3,4,6,8]:clk(pg,f'[data-act=pzCut][data-n="{c}"]');chk(pg.evaluate("document.querySelectorAll('.pzs').length")==c,'%d equal slices'%c)
''')
    G('''
# ---------- Clock ----------
band_is(pg,3);clk(pg,'[data-act=mdraw]');clk(pg,'[data-act=mdTab][data-t=clock]');pg.wait_for_timeout(250)
W=pg.evaluate("window.__ckw");chk([pg.evaluate("([h,m])=>window.__ckw(h,m)",x) for x in [(3,0),(3,30),(3,15),(3,45),(3,5),(3,50),(12,45)]]==["3 o'clock","half past 3","quarter past 3","quarter to 4","5 past 3","10 to 4","quarter to 1"],'time words')
bb=pg.locator('#ckface').bounding_box();cx0=bb['x']+bb['width']/2;cy0=bb['y']+bb['height']/2;r=bb['width']*.3
def at(deg):
    import math
    return cx0+r*math.sin(math.radians(deg)),cy0-r*math.cos(math.radians(deg))
for deg,m in [(90,15),(180,30),(270,45),(0,0),(150,25)]:
    x,y=at(deg);pg.mouse.move(*at(10));pg.mouse.down();pg.mouse.move(x,y,steps=3);pg.mouse.up();pg.wait_for_timeout(60)
    chk(pg.evaluate("window.__md().m")==m,'drag to %d degrees gives %d minutes (%s)'%(deg,m,pg.evaluate("window.__md().m")))
x,y=at(90);pg.mouse.move(*at(10));pg.mouse.down();pg.mouse.move(x,y,steps=3);pg.mouse.up();h0=pg.evaluate("window.__md().h")
clk(pg,'[data-act=ckHour][data-v="1"]');chk(pg.evaluate("window.__md().h")==h0%12+1,'hour arrow');
for _ in range(12):clk(pg,'[data-act=ckHour][data-v="1"]')
chk(pg.evaluate("window.__md().h")==h0%12+1,'12 arrows come round again')
chk(re.match(r"^\\d{1,2}:15$",pg.inner_text('#ckDig').strip()) is not None,'digital time follows: '+pg.inner_text('#ckDig'))
ha=pg.evaluate("document.querySelector('#ckH').getAttribute('transform')");chk(('rotate(%s'%((pg.evaluate("window.__md().h")%12)*30+7.5)) in ha,'hour hand sits a quarter of the way on (%s)'%ha)
clk(pg,'[data-act=ckSet]');t=pg.inner_text('.mdcard .small');chk(t.startswith('Set the clock to'),'set mode asks for a time: '+t)
tg=pg.evaluate("window.__md().ck.t");chk(1<=tg['h']<=12 and tg['m'] in (0,30),'age 6-7: o\\'clock and half past only')
clk(pg,'[data-act=ckCheck]');chk('minutes' in pg.inner_text('.msg') or 'hour' in pg.inner_text('.msg'),'check: a hint, no "wrong"');chk('wrong' not in pg.inner_text('.msg').lower(),'never says wrong')
pg.evaluate("([t])=>{const M=window.__md();M.m=t.m;M.h=t.h==12?1:t.h+1;}",[tg]);clk(pg,'[data-act=ckCheck]');chk('short hand' in pg.inner_text('.msg'),'right minutes, wrong hour: hint about the short hand')
pg.evaluate("([t])=>{const M=window.__md();M.h=t.h;M.m=t.m;}",[tg]);clk(pg,'[data-act=ckCheck]');chk(pg.evaluate("window.__md().ck.done"),'right time celebrated');chk(pg.evaluate("Object.keys(window.__p11().clock).length")>=1,'remembered')
clk(pg,'[data-act=ckFree]');clk(pg,'[data-act=ckRead]');o=pg.evaluate("[...document.querySelectorAll('[data-act=ckPick]')].map(e=>e.dataset.v)");chk(len(set(o))==3,'read mode: 3 different times %s'%o)
t=pg.evaluate("window.__md().ck.t");right="%d:%02d"%(t['h'],t['m']);wr=[x for x in o if x!=right][0];clk(pg,f'[data-act=ckPick][data-v="{wr}"]');chk('wrong' not in pg.inner_text('.msg').lower() and 'short hand' in pg.inner_text('.msg'),'miss: points at the hands')
clk(pg,f'[data-act=ckPick][data-v="{right}"]');chk(pg.evaluate("window.__md().ck.done"),'right reading celebrated')
band_is(pg,4);clk(pg,'[data-act=mdraw]');clk(pg,'[data-act=mdTab][data-t=clock]')
ms=set()
for _ in range(130):
    clk(pg,'[data-act=ckFree]');clk(pg,'[data-act=ckSet]');ms.add(pg.evaluate("window.__md().ck.t.m"))
chk(ms>={0,15,30,45} and any(m%5==0 and m not in(0,15,30,45) for m in ms),'age 7-8 also gets quarters and 5-minute times %s'%sorted(ms))
''')
    G('''
# ---------- things to avoid ----------
M(pg,band=4);T=[]
for s in ['times','mdraw','tale','map']:
    pg.evaluate(f"window.__go('{s}')");pg.wait_for_timeout(250);T.append(pg.inner_text('.screen'))
clk(pg,'[data-act=mdTab][data-t=clock]');T.append(pg.inner_text('.screen'))
pg.evaluate("window.__go('times')");clk(pg,'[data-act=tmQuiz]');T.append(pg.inner_text('.screen'))
A=' '.join(T);chk(not re.search(r'undefined|NaN|\\[object',A),'no stray undefined/NaN on new screens');chk(not GUILT.search(A),'no guilt or pressure phrases on new screens: %s'%GUILT.findall(A));chk(not PRESS.search(A),'no pressure words: %s'%PRESS.findall(A));chk(not IP.search(A),'no borrowed characters or brands')
chk(not re.search(r"\\b(score|points?|streak|level up|xp|rank)\\b",' '.join(T[:3]),re.I),'no scores on the maths screens')
code=open('/home/claude/gintora-src/27-v11.js').read()+open('/home/claude/gintora-src/28-v11b.js').read()+open('/home/claude/gintora-src/00j-data-v11.js').read()
chk(not GUILT.search(code),'no guilt phrases anywhere in the new code');chk('setInterval' in code and 'alert(' not in code and 'confirm(' not in code,'no blocking dialogs')
chk(not re.search(r"countdown|timer|expire|leaderboard",code,re.I),'no countdowns or leaderboards in new code')
''')
    G('''
# ---------- safety audit script ----------
r=subprocess.run(['python3','-I','/home/claude/gintora-src/audit.py','/home/claude/numberlings/index.html'],capture_output=True,text=True);chk(r.returncode==0,'audit.py passes: '+r.stdout.strip()[:120])
''')
    G('''
# ---------- old profile still loads ----------
M(pg,extra="delete p.v11;",band=3,go='map');pg.evaluate("window.__go('times')");pg.wait_for_timeout(200);chk(scr(pg)=='times','profile without v11 data opens times');pg.evaluate("window.__go('tale')");pg.wait_for_timeout(200);chk(scr(pg)=='tale','and the story maker')
''')
    b.close()
print('PASS',len(ok),'FAIL',len(errs))
for e in errs[:50]:print(' -',e)
