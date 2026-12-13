from playwright.sync_api import sync_playwright
URL='file:///home/claude/numberlings/index.html#qa'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_page();errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)));pg.goto(URL);pg.wait_for_timeout(300)
    r=pg.evaluate("""()=>{const bad=[],cnt={};const T=window.__txt();return window.__lh().map((it,i)=>{const e=[it[3][0],...it[4].map(x=>x[0])],c=[it[3][1],...it[4].map(x=>x[1])];const prob=[];if(new Set(e).size!==e.length)prob.push('dup emoji');if(new Set(c).size!==c.length)prob.push('dup caption');if(it[2].split(' ').length>16)prob.push('long scene');if(c.some(x=>x.length>46))prob.push('long caption');if(/\\b(wrong|bad|stupid|dumb|die|dead|kill|hurt)\\b/i.test(it[2]+c.join(' ')+it[5]))prob.push('banned');return prob.length&&![20,27].includes(i)?[i,it[2],prob]:null}).filter(Boolean)}""")
    print('LH problems:',r,'js errors',errs)
