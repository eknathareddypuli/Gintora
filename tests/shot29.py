import datetime
from playwright.sync_api import sync_playwright
NOW=datetime.datetime(2026,12,16,10,0,0);ymd=lambda d:d.strftime('%Y-%m-%d')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_page(viewport={'width':390,'height':844})
    pg.clock.set_fixed_time(NOW);pg.goto('file:///home/claude/numberlings/index.html#qa');pg.wait_for_timeout(300)
    d=NOW-datetime.timedelta(days=3)
    pg.evaluate("""([t,day,n])=>{const DB=window.__db();DB.profiles=[{id:'t',name:'Mia',avatar:'🦊',band:2,bv:2,hatched:true,quest:true}];DB.last='t';const p=DB.profiles[0];window.__fix(p);Object.assign(p.gems,{garden:20,meadow:14,pond:12});p.stamps=3;
     Object.assign(p.ret,{t:t,day:day,v:4,nest:['st_🍭','dc_🧸','pc_hoot_1','st_🦖','dc_🕯️','pk_sand','st_🍩'],garden:['sun','lotus'],seed:{k:'rose',t:Date.now()-8*3600000}});window.__save();window.__go('map');}""",[int(d.timestamp()*1000),ymd(d),0])
    pg.wait_for_timeout(700);pg.screenshot(path='/home/claude/shots/v6_map.png')
    pg.evaluate("window.__go('nest')");pg.wait_for_timeout(600);pg.screenshot(path='/home/claude/shots/v6_nest.png',full_page=True)
    b.close()
