from playwright.sync_api import sync_playwright
errs=[];reqs=[]
with sync_playwright() as p:
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=br.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True).new_page()
    pg.on('console',lambda m: errs.append((m.type,m.text)) if m.type in('error','warning') else None)
    pg.on('pageerror',lambda e: errs.append(('pageerror',str(e))))
    pg.on('request',lambda r: reqs.append(r.url) if not r.url.startswith(('file:','data:')) else None)
    pg.goto('file:///home/claude/numberlings/index.html#qa')
    db={'v':1,'profiles':[{'id':'t','name':'T','avatar':'🦊','band':1,'seen':{},'gems':{'garden':12,'ocean':12,'space':9}}],'settings':{'sound':False,'speak':False,'music':False,'breakMin':0},'last':'t'}
    pg.evaluate("d=>localStorage.setItem('gintora.v1',JSON.stringify(d))",db); pg.reload(); pg.click('.pbtn'); pg.wait_for_selector('.worlds')
    pg.screenshot(path='/home/claude/shots/N_map.png',full_page=True)
    pg.click('[data-act=corner]'); pg.wait_for_timeout(200); pg.screenshot(path='/home/claude/shots/N_corner.png')
    # trace
    pg.click('[data-k=trace]'); pg.wait_for_selector('#tc')
    b=pg.query_selector('#tc').bounding_box(); pg.mouse.move(b['x']+80,b['y']+60); pg.mouse.down(); pg.mouse.move(b['x']+150,b['y']+240,steps=8); pg.mouse.up()
    pg.screenshot(path='/home/claude/shots/N_trace.png'); pg.click('[data-act=tdone]'); pg.click('[data-act=corner]')
    # paint
    pg.click('[data-k=paint]'); pg.wait_for_selector('.paintbox svg')
    pg.click('.sw >> nth=5'); pg.evaluate("document.querySelector('.paintbox svg ellipse').dispatchEvent(new MouseEvent('click',{bubbles:true}))")
    pg.evaluate("[...document.querySelectorAll('.paintbox svg ellipse')].slice(0,6).forEach(e=>e.dispatchEvent(new MouseEvent('click',{bubbles:true})))")
    pg.screenshot(path='/home/claude/shots/N_paint.png'); pg.click('[data-act=corner]')
    # memory: solve by reading cards
    pg.click('[data-k=memory]'); pg.wait_for_selector('.mc')
    cards=pg.evaluate("[...document.querySelectorAll('.mc')].map(()=>0).length"); print('cards',cards)
    for rnd_ in range(6):
        st=pg.evaluate("window.__qa&&0")  # no-op
        break
    # reveal pairing by clicking pairs until done using brute force
    done=False
    for a in range(8):
        for b_ in range(a+1,8):
            if pg.query_selector('.gemget'): done=True;break
            ba=pg.query_selector(f'.mc[data-i="{a}"]'); bb=pg.query_selector(f'.mc[data-i="{b_}"]')
            if not ba or ba.is_disabled() or not bb or bb.is_disabled(): continue
            pg.click(f'.mc[data-i="{a}"]'); pg.click(f'.mc[data-i="{b_}"]'); pg.wait_for_timeout(1150)
        if done: break
    print('memory done:',bool(pg.query_selector('.gemget'))); pg.screenshot(path='/home/claude/shots/N_memory.png'); pg.click('[data-act=corner]')
    # maze: build plan by BFS in page
    pg.click('[data-k=maze]'); pg.wait_for_selector('.mz'); pg.screenshot(path='/home/claude/shots/N_maze.png')
    plan=pg.evaluate("""()=>{const m=CS_dbg();return m}""") if False else None
    br_=pg.evaluate("""()=>{const cells=[...document.querySelectorAll('.mzc')].map(c=>c.textContent),n=Math.sqrt(cells.length);
      const g=cells.indexOf('⭐'),gx=g%n,gy=Math.floor(g/n),rocks=new Set(cells.map((c,i)=>c==='🪨'?i:-1));
      const q=[[0,0,'']],seen=new Set(['0,0']);while(q.length){const [x,y,p]=q.shift();if(x===gx&&y===gy)return p;
       for(const [a,dx,dy] of [['⬆️',0,-1],['⬇️',0,1],['⬅️',-1,0],['➡️',1,0]]){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=n||ny>=n||rocks.has(ny*n+nx)||seen.has(nx+','+ny))continue;seen.add(nx+','+ny);q.push([nx,ny,p+a+'|']);}}return null;}""")
    print('plan',br_)
    for a in br_.strip('|').split('|'): pg.click(f'[data-act=marw][data-a="{a}"]')
    pg.click('[data-act=mgo]'); pg.wait_for_selector('[data-act=mznext]',timeout=15000); print('maze won'); pg.screenshot(path='/home/claude/shots/N_maze_win.png'); pg.click('[data-act=corner]')
    # tale
    pg.click('[data-k=tale]'); pg.click('[data-act=tpick][data-g=pl][data-i="2"]'); pg.click('[data-act=tread]'); print(pg.inner_text('.story-out p')); pg.screenshot(path='/home/claude/shots/N_tale.png'); pg.click('[data-act=corner]')
    # bridge
    pg.click('[data-k=bridge]'); pg.wait_for_selector('.bridge')
    s=pg.evaluate("[...document.querySelectorAll('.plank')].length")
    pg.screenshot(path='/home/claude/shots/N_bridge.png')
    sent=pg.evaluate("""()=>{return SENT_DBG}""") if False else None
    # solve by trying words in order
    for pos in range(s):
        n=len(pg.query_selector_all('.tile-b.word:not(.used)'))
        for k in range(n):
            ts=pg.query_selector_all('.tile-b.word:not(.used)')
            if k>=len(ts): break
            ts[k].click(); pg.wait_for_timeout(60)
            if len(pg.query_selector_all('.plank.ok'))>pos: break
    print('bridge done:',bool(pg.query_selector('.gemget'))); pg.click('[data-act=corner]')
    # cave decorating
    pg.click('[data-k=cave]'); pg.wait_for_selector('.cave-grid'); 
    items=pg.query_selector_all('.citem:not(.lock)'); print('cave items',len(items))
    if items: items[0].click(); pg.wait_for_timeout(100)
    pg.screenshot(path='/home/claude/shots/N_cave.png')
    br.close()
print('ERRORS',errs);print('REQS',reqs)
