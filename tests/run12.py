import asyncio,json,re,sys
from playwright.async_api import async_playwright
URL='file:///home/claude/numberlings/index.html#qa'
NEW=['feel','pond','wonder','tales','bonds','hop','clock','market','phonics','life','explore','tower']
async def main():
    async with async_playwright() as pw:
        b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        pg=await b.new_page()
        errs=[];reqs=[]
        pg.on('console',lambda m:errs.append(m.text) if m.type in('error','warning') else None)
        pg.on('pageerror',lambda e:errs.append('PAGEERR '+str(e)))
        pg.on('request',lambda r:reqs.append(r.url) if not r.url.startswith('file:') and not r.url.startswith('data:') else None)
        await pg.goto(URL)
        # 1 age map
        exp=None
        vis={}
        for bd in range(5):
            vis[bd]=await pg.evaluate(f'window.__vis({bd})')
            print('band',bd,len(vis[bd]),' '.join(vis[bd]))
        # 2 question validation
        bad=[]
        total=0
        worlds=await pg.evaluate('Object.keys(window.__qa?{}:{}) ')
        allw=['garden','ocean','space','trail','bakery','meadow','puzzle','little']+NEW
        LV={'garden':4,'ocean':4,'space':4,'trail':3,'bakery':3,'meadow':4,'puzzle':3,'little':2}
        for w in NEW: LV[w]=3
        for w in ('phonics','life','explore','tower'): LV[w]=4
        for w in allw:
            lo=1 if w in('trail','bakery') else 0
            for L in range(lo,LV[w]+1):
                for band in (0,1,3):
                    for it in range(40):
                        q=await pg.evaluate(f'window.__mk2("{w}",{L},{band})')
                        total+=1
                        opts=[str(o) for o in q.get('opts',[])] if 'opts' in q else None
                        t=q['type']
                        if opts is not None and t not in('give','pick2'):
                            if str(q['ans']) not in opts: bad.append((w,L,t,'ans not in opts',q))
                            if len(set(opts))!=len(opts): bad.append((w,L,t,'dup opts',opts))
                            if len(opts)<2: bad.append((w,L,t,'few opts',opts))
                        wrong=[o for o in (opts or []) if o!=str(q.get('ans'))]
                        r=await pg.evaluate('([q,w])=>window.__chk(q,w)',[q,wrong[0] if wrong else 'x'])
                        blob=json.dumps(r,ensure_ascii=False)
                        blob=re.sub(r'\["(\d+)", null\]','["\\1"]',blob)
                        if re.search(r'undefined|NaN|\[object|null',blob.replace('"hint": null','')): bad.append((w,L,t,'bad text',blob[:300]))
                        if r['parts']:
                            for p_ in r['parts']:
                                if not p_[0] or (not p_[1] and not str(p_[0]).isdigit()) or 'undefined' in str(p_): bad.append((w,L,t,'part',r['parts']))
                        else: bad.append((w,L,t,'no parts'))
                        # type checks
                        if t in('bond','cupb','bonde','bond20'):
                            if q['k']+q['ans']!=q['tot']: bad.append((w,L,t,'bond math',q))
                        if t=='change' and q['pay']-q['price']!=q['ans']: bad.append((w,L,t,'change',q))
                        if t=='price2' and q['a']['price']+q['b']['price']!=q['ans']: bad.append((w,L,t,'price2',q))
                        if t=='lily':
                            if q['terms'][q['blank']]!=q['ans']: bad.append((w,L,t,'lily',q))
                            d=[q['terms'][i+1]-q['terms'][i] for i in range(4)]
                            if len(set(d))!=1 or min(q['terms'])<0 or max(q['terms'])>100: bad.append((w,L,t,'lily seq',q))
                        if t=='tens' and q['ans']!=q['n']//10: bad.append((w,L,t,'tens',q))
                        if t in('tenmore','tenless','after') and not(1<=q['ans']<=100): bad.append((w,L,t,'range',q))
                        if t=='mosaic':
                            g=q['grid'];ans=g[q['mr']][q['mc']]
                            if ans!=q['ans']: bad.append((w,L,t,'mosaic',q))
                            # uniqueness: removing cell, does row or column give ans?
                            row=[g[q['mr']][c] for c in range(3) if c!=q['mc']];col=[g[r][q['mc']] for r in range(3) if r!=q['mr']]
                            diag_ok=True
                        if t=='dclock':
                            hh,mm=map(int,q['time'].split(':'))
                            if q['time']!=q['ans']: bad.append((w,L,t,'dclock',q))
                        if t=='elapsed':
                            e=((q['h']+q['dur']-1)%12)+1
                            if q['ans']!=f"{e} o'clock": bad.append((w,L,t,'elapsed',q))
                        if t=='nextletter':
                            A='ABCDEFGHIJKLMNOPQRSTUVWXYZ';i=A.index(q['seq'][0])
                            if A[i+2]!=q['ans']: bad.append((w,L,t,'nextletter',q))
                        if t=='initial' and q['ans']!=q['word'][0].upper() and q['ans'] not in 'AEIOU': pass
        print('questions checked',total,'bad',len(bad))
        for x in bad[:12]: print(x)
        print('console',errs[:6],'requests',reqs)
        assert not bad and not errs and not reqs
        await b.close()
asyncio.run(main())
