import json
from playwright.sync_api import sync_playwright
STUB="""
window.__spoken=[];
const V=[{name:'Microsoft David - English (United States)',lang:'en-US',localService:true},{name:'Google UK English Female',lang:'en-GB',localService:false},{name:'Samantha',lang:'en-US',localService:true},{name:'eSpeak English compact',lang:'en',localService:true}];
Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{speaking:false,pending:false,getVoices:()=>V,cancel(){},speak(u){window.__spoken.push({t:u.text,v:u.voice&&u.voice.name,r:u.rate,p:u.pitch});setTimeout(()=>{u.onstart&&u.onstart();setTimeout(()=>{u.onend&&u.onend();},50);},10);},addEventListener(){}}});
window.SpeechSynthesisUtterance=function(t){this.text=t;};
"""
with sync_playwright() as p:
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);ctx=br.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);ctx.add_init_script(STUB);pg=ctx.new_page()
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///home/claude/numberlings/index.html#qa')
    skill={k:0 for k in ['garden','ocean','space','trail','bakery','meadow','puzzle','little']}
    def run(w,L):
        db={'v':1,'profiles':[{'id':'t','name':'T','avatar':'🦊','band':1,'bv':2,'skill':{**skill,w:L},'seen':{k:1 for k in skill}}],'settings':{'sound':False,'speak':True,'music':False,'allWorlds':True,'breakMin':0},'last':'t'}
        pg.evaluate("d=>{localStorage.setItem('gintora.v1',JSON.stringify(d));window.__spoken.length=0}",db); pg.reload(); pg.click('.pbtn'); pg.wait_for_selector('.worlds'); pg.evaluate("window.__spoken.length=0")
        pg.click(f'[data-w={w}]'); pg.wait_for_selector('#scene'); pg.wait_for_timeout(1200)
        return pg.evaluate("window.__spoken")
    print('meadow L0:',run('meadow',0)[:2]); print('meadow L1:',run('meadow',1)[:2]); print('puzzle L3:',run('puzzle',3)[:1]);print('garden L1:',run('garden',1)[:1])
    # flash behaviour: scene hidden at start, shown after Show me
    skill2={**skill,'garden':1}
    for _ in range(12):
        run('garden',1)
        t=pg.evaluate("window.__qa().q.type")
        if t=='flash': break
        pg.click('[data-act=map]')
    print('flash q type',t,'initially hidden:',pg.query_selector('.hid') is not None)
    if t=='flash':
        pg.click('[data-act=peek]'); print('items after peek:',len(pg.query_selector_all('#scene .item'))); pg.wait_for_timeout(2600); print('hidden again:',pg.query_selector('.hid') is not None)
    # settings voice list
    pg.evaluate("localStorage.setItem('gintora.v1',localStorage.getItem('gintora.v1'))")
    pg.click('[data-act=map]') if pg.query_selector('[data-act=map]') else None
    pg.click('[data-act=home]') if pg.query_selector('[data-act=home]') else None
    pg.click('[data-act=grownups]')
    import re
    a,b=[int(x) for x in re.findall(r'\d+',pg.inner_text('.gate .big'))[:2]]; pg.fill('#gate-in',str(a*b)); pg.click('[data-act=gateGo]'); pg.click('[data-t=settings]')
    print('voice options:',pg.eval_on_selector_all('#voiceSel option','o=>o.map(x=>x.textContent+(x.selected?" *":""))'))
    pg.select_option('#vstyleSel','bright'); pg.wait_for_timeout(300); print('after style change:',pg.evaluate("window.__spoken.slice(-1)"))
    br.close()
print('ERR',errs)
