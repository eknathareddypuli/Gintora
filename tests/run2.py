import re, sys, json
from playwright.sync_api import sync_playwright
URL='file:///home/claude/numberlings/index.html'
NW=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty']
NUM={w:i for i,w in enumerate(NW)}
LV={'garden':range(0,5),'ocean':range(0,5),'space':range(0,5),'trail':range(1,4),'bakery':range(1,4)}
errs=[];reqs=[];seen=set()
def solve(pg):
    h=pg.inner_text('.prompt'); sc=pg.inner_text('#scene')
    if 'did you see' in h:
        if not pg.query_selector('#scene .item'):
            pg.click('[data-act=peek]'); pg.wait_for_selector('#scene .item')
        return ('ans',str(len(pg.query_selector_all('#scene .item'))),'flash')
    m=re.search(r'(\d+)\s*\+\s*\?\s*=\s*(\d+)',sc)
    if m: return ('ans',str(int(m.group(2))-int(m.group(1))),'bond')
    if pg.query_selector('#scene .basket'): return ('give',int(re.search(r'Put\s+(\d+)',h).group(1)),'give')
    if h.startswith('Find the number'): return ('ans',str(NUM[h.split()[-1].lower()]),'find')
    if pg.query_selector('#scene .seq'):
        tiles=[t.inner_text() for t in pg.query_selector_all('#scene .tile')]; i=tiles.index('?'); step=int(re.search(r'by (\d+)s',h).group(1))
        return ('ans',str(int(tiles[i-1])+step),'skip')
    if pg.query_selector('#scene .pair'):
        grps=pg.query_selector_all('#scene .grp')
        if 'bigger' in h:
            vals=[]
            for g in grps:
                i=g.query_selector_all('.fr i'); vals.append(int(i[0].inner_text())/int(i[1].inner_text()))
            return ('grp',str(vals.index(max(vals))),'cmp')
        c=[len(g.query_selector_all('.item')) for g in grps]
        return ('grp',str(c.index(min(c) if 'fewer' in h else max(c))),'more')
    if 'fraction is coloured' in h:
        n=len(pg.query_selector_all('#scene .cell')); k=len(pg.query_selector_all('#scene .cell.on')); return ('ans',f'{k}/{n}','shade')
    m=re.search(r'\?\s*×\s*(\d+)\s*=\s*(\d+)',sc)
    if m: return ('ans',str(int(m.group(2))//int(m.group(1))),'mulx')
    m=re.search(r'(\d+)\s*×\s*(\d+)\s*=\s*\?',sc)
    if m: return ('ans',str(int(m.group(1))*int(m.group(2))),'mul')
    m=re.search(r'(\d+)\s*\+\s*(\d+)\s*=',sc)
    if m: return ('ans',str(int(m.group(1))+int(m.group(2))),'add')
    m=re.search(r'(\d+)\s*[−-]\s*(\d+)\s*=',sc)
    if m: return ('ans',str(int(m.group(1))-int(m.group(2))),'sub')
    return ('ans',str(len(pg.query_selector_all('#scene button.item'))),'count')
def seed(pg,w,L):
    skill={k:(1 if k in('trail','bakery') else 1) for k in LV}; skill[w]=L
    db={'v':1,'profiles':[{'id':'t','name':'T','avatar':'🦊','band':1,'skill':skill,'stars':{},'recent':{},'stats':{},'seen':{k:1 for k in LV}}],'settings':{'sound':False,'speak':False,'music':False,'allWorlds':True,'breakMin':0},'last':'t'}
    pg.evaluate("d=>localStorage.setItem('gintora.v1',JSON.stringify(d))",db); pg.reload(); pg.wait_for_selector('.pbtn'); pg.click('.pbtn'); pg.wait_for_selector('.worlds')
def play(pg,w,L,wrong_idx):
    pg.click(f'[data-w={w}]')
    for i in range(5):
        pg.wait_for_selector('#scene',timeout=8000); pg.wait_for_timeout(250)
        kind,val,tag=solve(pg); seen.add((w,L,tag))
        if i==0: pg.screenshot(path=f'/home/claude/shots/L_{w}{L}.png')
        if kind=='give':
            if i==wrong_idx: pg.click('[data-act=done]'); pg.wait_for_timeout(300)
            for _ in range(val): pg.click('#scene .field .item >> nth=0'); pg.wait_for_timeout(40)
            pg.click('[data-act=done]')
        else:
            sel='.ans-btn' if kind=='ans' else '.grp'
            if i==wrong_idx:
                alts=[b.get_attribute('data-v') for b in pg.query_selector_all(sel) if b.get_attribute('data-v')!=val]
                pg.click(f'{sel}[data-v="{alts[0]}"]'); pg.wait_for_timeout(300)
            pg.click(f'{sel}[data-v="{val}"]')
        pg.wait_for_selector('.msg:has-text("🎉")',timeout=8000)
        if i<4: pg.wait_for_function(f"document.querySelectorAll('.dots i.d').length=={i+1}",timeout=8000)
    pg.wait_for_selector('.stars',timeout=8000); pg.click('[data-act=map]')
worlds=sys.argv[1:]
with sync_playwright() as p:
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=br.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True).new_page()
    pg.on('console',lambda m: errs.append((m.type,m.text)) if m.type in('error','warning') else None)
    pg.on('pageerror',lambda e: errs.append(('pageerror',str(e))))
    pg.on('request',lambda r: reqs.append(r.url) if not r.url.startswith(('file:','data:')) else None)
    pg.goto(URL)
    for w in worlds:
        for L in LV[w]:
            seed(pg,w,L); play(pg,w,L,wrong_idx=(L%5))
            print('ok',w,L,flush=True)
    br.close()
print('TYPES',sorted(seen)); print('ERRORS',errs); print('REQS',reqs)
