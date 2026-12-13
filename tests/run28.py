import re,statistics
from playwright.sync_api import sync_playwright
html=open('/home/claude/numberlings/index.html',encoding='utf-8').read()
css=re.search(r'<style[^>]*>(.*?)</style>',html,re.S).group(1)
errs=[];info=[]
# 1. keyframes must only animate cheap properties (transform, opacity, filter), with two known exceptions
BADP=re.compile(r'^(left|top|right|bottom|width|height|margin[\w-]*|padding[\w-]*|box-shadow|background-position|mask-position|-webkit-mask-position|border[\w-]*|font-size|outline[\w-]*)$')
ALLOW_KF={'rdashmove','eggHint','fadeo'}   # one-off screens: road dashes, egg hint, evolution cutscene
for m in re.finditer(r'@keyframes\s+([\w-]+)\s*\{((?:[^{}]|\{[^{}]*\})*)\}',css):
    name,body=m.group(1),m.group(2)
    props=set(re.findall(r'([\w-]+)\s*:',re.sub(r'\{[^{}]*\}',lambda x:x.group(0),body)))
    props={p for p in props if not re.match(r'^(from|to|\d+%)$',p)}
    bad=[p for p in props if BADP.match(p)]
    if bad and name not in ALLOW_KF and not (name=='rdashmove'):errs.append(('keyframe uses costly property',name,bad))
# 2. celebrations stay short: finite animations no longer than 3.5s (infinite ones are idle loops)
for m in re.finditer(r'animation:([^;}]*)',css):
    d=m.group(1)
    if 'infinite' in d or 'var(' in d.split(' ')[0] or d.startswith(('evo','fadeo')):continue
    t=re.findall(r'(?<![\w.])(\d*\.?\d+)s\b',d)
    if t and float(t[0])>3.5:errs.append(('finite animation too long',d[:80]))
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':390,'height':800});pg.on('pageerror',lambda e:errs.append(('pageerror',str(e))))
    pg.goto('file:///home/claude/numberlings/index.html#qa');pg.wait_for_timeout(300)
    pg.evaluate("""()=>{const DB=window.__db();DB.profiles=[{id:'t',name:'Kid',avatar:'🦊',band:2,bv:2,hatched:true,quest:true}];DB.last='t';window.__fix(DB.profiles[0]);const p=DB.profiles[0];p.tc={garden:1,ocean:1,meadow:1};window.__save();window.__go('map');}""")
    pg.wait_for_timeout(800)
    # 3. motion budget: how many infinite animations run while a child answers a question
    pg.click('.world[data-w=garden]',force=True);pg.wait_for_timeout(1500)
    if pg.evaluate("window.__qa().screen")=='story':pg.click('[data-act=storyGo]');pg.wait_for_timeout(900)
    run=pg.evaluate("document.getAnimations().filter(a=>a.playState==='running').length")
    info.append(('running animations on a question screen',run))
    if run>8:errs.append(('motion budget exceeded on question screen',run))
    # 4. frame times with the CPU slowed 4x (software rendering here, so numbers are worst case)
    cdp=pg.context.new_cdp_session(pg);cdp.send('Emulation.setCPUThrottlingRate',{'rate':4})
    JS="""()=>new Promise(res=>{const t=[];let last=performance.now(),n=0;function f(now){t.push(now-last);last=now;if(++n<150)requestAnimationFrame(f);else res(t)}requestAnimationFrame(f)})"""
    def meas(label):
        t=pg.evaluate(JS)[5:];t.sort();p95=t[int(len(t)*.95)];info.append((label,'median %.0f ms, p95 %.0f ms'%(statistics.median(t),p95)))
        return p95
    meas('question screen (idle)')
    ans=pg.evaluate("String(window.__qa().q.ans)")
    if pg.locator(f'.ans-btn[data-v="{ans}"]').count():
        pg.click(f'.ans-btn[data-v="{ans}"]',force=True);pg.wait_for_timeout(100);meas('celebration after a right answer')
    pg.evaluate("window.__go('map')");pg.wait_for_timeout(800);meas('map')
    pg.evaluate("window.__go('road')");pg.wait_for_timeout(1200);meas('road')
    b.close()
print('errors:',len(errs));[print(e) for e in errs];[print('info',i) for i in info]
