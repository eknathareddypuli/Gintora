import itertools
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=br.new_page(); pg.goto('file:///home/claude/numberlings/index.html#qa')
    qs=pg.evaluate("()=>{const a=[];let g=0;while(a.length<1500&&g++<20000){const q=window.__mk2('puzzle',1+(g%3),3);if(q.type==='mosaic')a.push(q);}return a;}")
    print('mosaics',len(qs))
    amb=0
    for q in qs:
        g=q['grid'];mr,mc=q['mr'],q['mc'];preds=set()
        cols=sorted({c for r in g for c in r}-set())
        for rule in('cols','rows','diag'):
            for n in(2,3):
                # find assignment u of n symbols to classes consistent with visible cells
                def cls(r,c): return c%n if rule=='cols' else r%n if rule=='rows' else (r+c)%n
                m={};ok=True
                for r in range(3):
                    for c in range(3):
                        if (r,c)==(mr,mc): continue
                        k=cls(r,c)
                        if k in m and m[k]!=g[r][c]: ok=False;break
                        m[k]=g[r][c]
                    if not ok:break
                if not ok: continue
                # distinct symbols per class required
                if len(set(m.values()))!=len(m): continue
                k=cls(mr,mc)
                if k in m: preds.add(m[k])
                else: preds.add('?')
        if len(preds)!=1: amb+=1
    print('ambiguous mosaics',amb)
    br.close()
