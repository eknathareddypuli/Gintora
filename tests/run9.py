from playwright.sync_api import sync_playwright
EASY0={'count','find','more','give','letter','pattern','shape','colour','animal','pick2'}
with sync_playwright() as p:
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=br.new_context(viewport={'width':390,'height':844}).new_page()
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///home/claude/numberlings/index.html#qa')
    for band in range(5):
        db={'v':1,'profiles':[{'id':'t','name':'T','avatar':'🦊','band':band,'bv':2}],'settings':{'sound':False,'speak':False,'music':False},'last':'t'}
        pg.evaluate("d=>localStorage.setItem('gintora.v1',JSON.stringify(d))",db); pg.reload(); pg.click('.pbtn'); pg.wait_for_selector('.worlds')
        worlds=pg.evaluate("[...document.querySelectorAll('.world b')].map(b=>b.textContent)")
        start=pg.evaluate("b=>__start(b)",band)
        types=pg.evaluate("""([b,s])=>{const o={};for(const w of Object.keys(s)){o[w]={};for(let i=0;i<300;i++){const q=__mk(w,s[w],b);o[w][q.type]=1;}}return o}""",[band,start])
        print('BAND',band,'worlds',len(worlds),worlds)
        for w,t in types.items(): print('   ',w,'L',start[w],sorted(t))
    br.close()
print('ERR',errs)
