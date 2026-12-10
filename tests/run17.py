import csv
from playwright.sync_api import sync_playwright
ids={r[0] for r in list(csv.reader(open('/home/claude/out/voice-script.csv',encoding='utf-8')))[1:]}
allw={'garden':4,'ocean':4,'space':4,'trail':3,'bakery':3,'meadow':4,'puzzle':3,'little':2,'feel':3,'pond':3,'wonder':3,'tales':3,'bonds':3,'hop':3,'clock':3,'market':3}
missing={}
with sync_playwright() as p:
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=br.new_page(); pg.goto('file:///home/claude/numberlings/index.html#qa')
    res=pg.evaluate("""(allw)=>{const out=[];for(const [w,mx] of Object.entries(allw)){for(let L=(w==='trail'||w==='bakery')?1:0;L<=mx;L++){for(let i=0;i<150;i++){const q=window.__mk2(w,L,i%5);try{const r=window.__chk(q,'x');if(r.parts)for(const pt of r.parts)out.push([pt[1],w,q.type]);else out.push(['NOPARTS',w,q.type]);}catch(e){out.push(['ERR '+e.message,w,q.type]);}}}}return out;}""",allw)
    for pid,w,t in res:
        if pid not in ids: missing.setdefault(pid,(w,t))
    print('part refs',len(res),'distinct',len({r[0] for r in res}),'missing from voice script',len(missing))
    for k,v in list(missing.items())[:25]: print(' ',k,v)
    br.close()
