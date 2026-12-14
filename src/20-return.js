/* ===== 20-return.js : every visit feels fresh. Greeting by time away, a free daily nest gift, a seed that grows with real time, mission twists, doors that open with learning, Ginny's journal. Nothing here is ever lost, expires or counts days in a row. ===== */
let RTV=null,RTP=null,lastRetScr='',lastSaveT=0,TWP=null;
const dayNum=s=>{const m=/^(\d+)-(\d+)-(\d+)$/.exec(s||'');return m?Math.floor(Date.UTC(+m[1],+m[2]-1,+m[3])/864e5):null;};
const awayDays=p=>{const a=dayNum(p.ret.day),b=dayNum(today());return a==null?0:Math.max(0,b-a);};
const awayCat=dd=>dd<=0?'now':dd===1?'day':dd<7?'few':dd<30?'week':'long';
const pickBy=(arr,seed)=>arr[Math.floor(seeded(seed)()*arr.length)%arr.length];
const memLine=r=>{const m=r.mem;if(!m)return null;
 if(m.k==='w'){const f=WORLD_FRIEND[m.w];return f?['rt_mem_fr_'+f,SPECIAL['rt_mem_fr_'+f]]:['rt_mem_world',SPECIAL.rt_mem_world];}
 const k='rt_mem_'+m.k;return SPECIAL[k]?[k,SPECIAL[k]]:null;};
const bloomed=p=>{const s=p.ret.seed;return !!s&&seedStage(s)>=4;};
function seedStage(s){const h=Math.max(0,(Date.now()-s.t)/36e5);let st=0;SEED_H.forEach((x,i)=>{if(h>=x)st=i;});return st;}
const giftReady=p=>p.ret.gift.d!==today();
/* ---- a visit starts on the first map of a session, or after 30 quiet minutes. Returns true when Ginny has a special greeting. ---- */
function retVisit(){
 const p=P();if(!p)return false;const r=retFix(p),now=Date.now();
 if(RTV&&RTV.pid===p.id&&now-r.t<30*60000)return false;
 const first=!r.t;RTV={pid:p.id,fresh:true};
 const dd=awayDays(p),cat=awayCat(dd),sd=hashS(today()+p.id+r.v);r.v++;RTV.dd=dd;
 if(first){return false;}
 const parts=[],h=new Date().getHours();
 if(cat!=='now'&&sd%2===0){const k=h<12?'rt_tod_m':h<18?'rt_tod_a':'rt_tod_e';parts.push([SPECIAL[k],k]);}
 const k=`rt_${cat}_${sd%3}`;parts.push([SPECIAL[k],k]);
 if(bloomed(p))parts.push([SPECIAL.rt_bloom,'rt_bloom']);
 else if(giftReady(p))parts.push([SPECIAL.rt_gift_intro,'rt_gift_intro']);
 else{const m=memLine(r);if(m)parts.push([m[1],m[0]]);}
 RTP=parts;GREET=parts.map(x=>x[0]).join(' ');GI=-2;return true;
}
/* ---- the daily nest gift ---- */
function giftPick(p){
 const r=p.ret,own=new Set(r.nest),rr=seeded(hashS(today()+p.id+r.nest.length)),dd=(RTV&&RTV.pid===p.id&&RTV.dd!=null)?RTV.dd:awayDays(p);
 if(dd>=7){const w=GIFT_WB.filter(x=>!own.has(x[0]));if(w.length){const x=w[0];return {id:x[0],e:x[1],n:x[2],k:'dec'};}}
 const kinds=['st','pc','dec','st','pc','song','dec'],fav=Object.entries(r.fav).sort((a,b)=>b[1]-a[1])[0];
 let start=Math.floor(rr()*7);
 if(fav&&rr()<.35){const want={song:'song',book:'pc',studio:'dec'}[fav[0]];if(want)start=kinds.indexOf(want);}
 for(let i=0;i<7;i++){
  const k=kinds[(start+i)%7];
  if(k==='st'||k==='dec'){const L=(k==='st'?GIFT_ST:GIFT_DEC).filter(x=>!own.has(x[0]));if(L.length){const x=L[Math.floor(rr()*L.length)];return {id:x[0],e:x[1],n:x[2],k};}}
  else if(k==='pc'){const fr=knownFriends(p).length?knownFriends(p):FRIENDS,L=[];fr.forEach(f=>PCARDS[f.id].forEach((l,n)=>{const id='pc_'+f.id+'_'+n;if(!own.has(id))L.push({id,e:'💌',n:f.name+'\'s postcard',k:'pc',f:f.id,line:l,sid:'rt_pc_'+f.id+'_'+n});}));if(L.length)return L[Math.floor(rr()*L.length)];}
  else if(k==='song'){const vis=visWorlds(p),L=Object.entries(SONGS).filter(([sk,s])=>!own.has('sg_'+sk)&&(!s.w||s.w.some(w=>vis.includes(w))));if(L.length){const [sk,s]=L[Math.floor(rr()*L.length)];return {id:'sg_'+sk,e:s.emoji,n:s.title,k:'song',song:sk};}}
 }
 return {id:'hug',e:'🤗',n:'A big dragon hug',k:'hug'};
}
function giftOpen(){
 const p=P();if(!p||!giftReady(p))return go('nest');const r=retFix(p),g=giftPick(p);
 r.gift={d:today(),id:g.id};if(g.k!=='hug'&&!r.nest.includes(g.id))r.nest.push(g.id);save();sfx('gem');
 if(g.k==='pc')story({w:'home',st:'cheer',friend:g.f,text:g.line,btn:'Thank you!',act:'mapGo',say:true,sid:g.sid});
 else if(g.k==='song')story({w:'home',st:'cheer',text:SPECIAL.rt_gift_song+' It is called '+g.n+'.',btn:'Sing it now',act:'songw',k:g.song,say:true,sid:'rt_gift_song'});
 else if(g.k==='hug')story({w:'home',st:'cheer',text:SPECIAL.rt_gift_hug,btn:'Hug!',act:'mapGo',say:true,sid:'rt_gift_hug'});
 else story({w:'home',st:'cheer',text:SPECIAL.rt_gift_open+' '+g.e+' '+g.n,btn:'Thank you!',act:'mapGo',say:true});
}
const nestItem=(p,id)=>{
 let m=GIFT_ST.concat(GIFT_DEC,GIFT_WB).find(x=>x[0]===id);if(m)return {id,e:m[1],n:m[2],k:id[0]==='s'?'st':'dec'};
 m=PICNIC.find(x=>x[0]===id);if(m)return {id,e:m[1],n:m[2],k:'dec'};
 let a=/^pc_(\w+)_(\d)$/.exec(id);if(a&&PCARDS[a[1]])return {id,e:'💌',n:FRIENDS.find(f=>f.id===a[1]).name+'\'s postcard',k:'pc',line:PCARDS[a[1]][+a[2]],sid:'rt_pc_'+a[1]+'_'+a[2]};
 a=/^sg_(\w+)$/.exec(id);if(a&&SONGS[a[1]])return {id,e:SONGS[a[1]].emoji,n:SONGS[a[1]].title,k:'song',song:a[1]};
 return null;};
/* ---- mission twists and the storybook ---- */
const twistOf=()=>TWISTS[new Date().getDay()];
const twistLabel=()=>{const t=twistOf();return `${t.e} ${t.n}`;};
function twistPage(){
 const p=P(),n=((p.stamps-1)%BTRIP.length+BTRIP.length)%BTRIP.length,t=twistOf();
 story({w:'home',st:'wave',text:`Ginny's Big Trip, page ${n+1} of ${BTRIP.length}. `+BTRIP[n],btn:'Next',act:'twistGo',say:true,sid:'bt_'+n});
}
function twistGo(){
 const p=P(),t=twistOf(),r=retFix(p);
 const say2=(txt,sid)=>story({w:'home',st:'cheer',text:txt,btn:'Back to worlds',act:'mapGo',say:true,sid});
 switch(t.id){
  case 'sleepy':{const sl=BOOKS.filter(b=>b.cat==='sleepy'),b=sl[hashS(today())%sl.length];bookStart(b.id,false);break;}
  case 'helper':hgStart();break;
  case 'song':{const ws=(R&&R.steps)?[...new Set(R.steps)]:[],e=Object.entries(SONGS).filter(([k,s])=>s.w&&s.w.some(w=>ws.includes(w)));const k=(e[0]||Object.entries(SONGS)[0])[0];go('songs');later(()=>{const c=document.getElementById('sg_'+k);if(c)c.scrollIntoView({block:'center'});singNow(k);},450);break;}
  case 'friend':{const f=FRIENDS[hashS(today())%FRIENDS.length],n=hashS(today()+f.id)%3,id='pc_'+f.id+'_'+n;if(!r.nest.includes(id)){r.nest.push(id);save();}story({w:'home',st:'cheer',friend:f.id,text:PCARDS[f.id][n],btn:'Thank you!',act:'mapGo',say:true,sid:'rt_pc_'+f.id+'_'+n});break;}
  case 'story':{const fa=BOOKS.filter(b=>b.cat==='fable'&&(!b.door||r.doors[b.door])),un=fa.filter(b=>!p.books[b.id]),b=(un.length?un:fa)[hashS(today())%(un.length?un.length:fa.length)];bookStart(b.id,false);break;}
  case 'picnic':{const L=PICNIC.filter(x=>!r.nest.includes(x[0])),x=L.length?L[hashS(today())%L.length]:PICNIC[hashS(today())%PICNIC.length];if(L.length){r.nest.push(x[0]);save();}say2(SPECIAL.tw_picnic+' '+x[1]+' '+x[2]+'!','tw_picnic');break;}
  case 'create':go('studio');break;
 }
}
/* ---- doors, journal moments, favourites ---- */
const MOM=[['m_gem','💎','Your first Number Gem',p=>totalGems(p)>=1],['m_mis1','🌟','Your first mission stamp',p=>p.stamps>=1],['m_mis5','🏅','Five mission stamps',p=>p.stamps>=5],['m_mis10','🥇','Ten mission stamps',p=>p.stamps>=10],
 ['m_book','📖','You read a whole story',p=>Object.keys(p.books).length>=1],['m_fab','🦉','You read a fable',p=>BOOKS.some(b=>b.cat==='fable'&&p.books[b.id])],['m_help','🐉','You helped Ginny',p=>p.help.n>=1],
 ['m_arc','🏮','You finished a road story',p=>Object.keys(p.arcDone).length>=1],['m_gift','🎁','Your first nest gift',p=>p.ret.nest.length>=1],['m_flower','🌼','Your first flower bloomed',p=>p.ret.garden.length>=1],
 ['m_song','🎵','You sang with Ginny',p=>(p.ret.fav.song||0)>=1],['m_g25','✨','25 Number Gems',p=>totalGems(p)>=25],['m_g50','🌙','50 Number Gems',p=>totalGems(p)>=50],['m_g100','🌈','100 Number Gems',p=>totalGems(p)>=100],
 ['m_door','🚪','You opened a new door',p=>Object.keys(p.ret.doors).length>=1]];
function momentCheck(p){
 const r=p.ret,base=r.mo==null;if(base)r.mo={};let n=0;
 MOM.forEach(m=>{if(!r.mo[m[0]]&&m[3](p)){r.mo[m[0]]=base?'earlier':today();if(!base)n++;}});
 if(n)r.newMo=true;return n;
}
const doorNext=p=>DOORS.find(d=>!p.ret.doors[d.id]&&totalGems(p)<d.g)||null;
function doorCheck(p){
 const r=p.ret,d=DOORS.find(x=>!r.doors[x.id]&&totalGems(p)>=x.g);if(!d)return false;
 r.doors[d.id]=today();save();sfx('lantern');
 story({w:'home',st:'cheer',text:`${SPECIAL.rt_door} ${d.e} ${d.n} is open. There is a new room in Ginny's home and a new story in the library.`,btn:'Hooray!',act:'mapGo',say:true,sid:'rt_door'});
 return true;
}
const FAVK=s=>({songs:'song',book:'book',studio:'studio',hg:'hg',qp:'quiet',show:'theatre',mv:'move'})[s]||null;
function afterRet(){
 const p=P();if(!p)return;const r=retFix(p);
 if(!RTV||RTV.pid!==p.id)return;
 const now=Date.now();r.t=now;r.day=today();
 if(screen!==lastRetScr){
  lastRetScr=screen;
  if(screen==='play'&&R){r.mem=R.mode==='mission'?{k:'mission'}:{k:'w',w:R.w};r.fav.math=(r.fav.math||0)+(R.mode==='mission'?1:0);}
  else if(screen==='book')r.mem={k:'book'};else if(screen==='songs')r.mem={k:'song'};else if(screen==='studio')r.mem={k:'studio'};else if(screen==='hg')r.mem={k:'hg'};else if(screen==='road')r.mem={k:'road'};
  const fk=FAVK(screen);if(fk)r.fav[fk]=(r.fav[fk]||0)+1;
  if(now-lastSaveT>3000){lastSaveT=now;save();}
 }
 if(screen==='map'){
  momentCheck(p);
  if(RTV.fresh){RTV.fresh=false;}else if(doorCheck(p))return;
 }
}
/* ---- views ---- */
function retCards(p){
 const r=retFix(p);momentCheck(p);let h='';
 if(bloomed(p))h+=`<button class="card rtcard bloomc" data-act="nest"><span class="rte">${seedKind(r.seed).e}</span><b>Your flower has bloomed!</b></button>`;
 else if(giftReady(p))h+=`<button class="card rtcard giftc" data-act="giftOpen"><span class="rte giftbox" aria-hidden="true">🎁</span><b>A little gift is waiting in the nest</b><small>Tap to open it</small></button>`;
 const d=doorNext(p);
 if(d){const t=totalGems(p),w=Math.min(100,Math.round(t/d.g*100));h+=`<div class="card doorc" role="group" aria-label="${d.n} door"><div class="drow"><span class="rte">🚪</span><div><b>${d.e} ${d.n}</b><small>${t} of ${d.g} 💎 — it opens as you learn</small></div></div><div class="dbar"><i style="width:${w}%"></i></div></div>`;}
 if(r.newMo)h+=`<button class="card rtcard" data-act="nest"><span class="rte">📖</span><b>New in Ginny's journal</b></button>`;
 return h;
}
const seedKind=s=>{const k=SEEDS.find(x=>x[0]===s.k)||SEEDS[0];return {id:k[0],e:k[1],n:k[2]};};
function viewNest(){
 const p=P(),r=retFix(p);momentCheck(p);r.newMo=false;save();
 const own=r.nest.map(id=>nestItem(p,id)).filter(Boolean);
 const grp=(k,t)=>{const L=own.filter(x=>x.k===k);return L.length?`<h3 class="grp-h">${t}</h3><div class="ngrid">${L.map(x=>x.k==='pc'?`<button class="ni" data-act="pcShow" data-id="${x.id}" aria-label="${esc(x.n)}">${x.e}</button>`:x.k==='song'?`<button class="ni" data-act="songw" data-k="${x.song}" aria-label="Sing ${esc(x.n)}">${x.e}</button>`:`<span class="ni" role="img" aria-label="${esc(x.n)}">${x.e}</span>`).join('')}</div>`:'';};
 let plot;
 if(r.seed){const st=seedStage(r.seed),sk=seedKind(r.seed),em=st>=4?sk.e:SEED_E[st];
  plot=`<div class="plot"><span class="pl ${st>=4?'bloom':''}" id="plt">${em}</span></div><p class="small" style="text-align:center">${SEED_T[st]}</p><div class="row">${st>=4?'<button class="btn primary" data-act="pickFlower">🌼 Pick the flower</button>':'<button class="btn" data-act="water">💧 Water it</button>'}</div>`;}
 else plot=`<p class="small" style="text-align:center">Pick a seed to plant. It grows a little each time you come back.</p><div class="row seeds">${SEEDS.map(s=>`<button class="btn" data-act="plant" data-k="${s[0]}" aria-label="Plant a ${s[2]} seed">${s[1]}</button>`).join('')}</div>`;
 const mo=MOM.filter(m=>r.mo&&r.mo[m[0]]).sort((a,b)=>(r.mo[b[0]]==='earlier'?'':r.mo[b[0]]).localeCompare(r.mo[a[0]]==='earlier'?'':r.mo[a[0]]));
 return `<section class="screen"><header class="bar"><button class="btn" data-act="map">⬅️ Worlds</button><h2>Ginny's nest</h2></header>
 <div class="gwrap">${gin('happy','md')}<div class="bubble left">${giftReady(p)?esc(SPECIAL.rt_gift_intro):'Welcome to my cosy nest!'}</div></div>
 ${giftReady(p)?'<div class="row"><button class="btn primary" data-act="giftOpen">🎁 Open today\'s gift</button></div>':''}
 <div class="card"><h3>🌱 My seed</h3>${plot}${r.garden.length?`<div class="ngrid garden" aria-label="My flowers">${r.garden.map(k=>`<span class="ni" role="img" aria-label="${(SEEDS.find(s=>s[0]===k)||SEEDS[0])[2]}">${(SEEDS.find(s=>s[0]===k)||SEEDS[0])[1]}</span>`).join('')}</div>`:''}</div>
 <div class="card"><h3>🪺 My nest things</h3>${own.length?grp('st','Stickers')+grp('dec','Cosy things')+grp('pc','Postcards')+grp('song','Songs'):'<p class="small">A new gift arrives each day. They all stay here, always.</p>'}</div>
 <div class="card"><h3>🚪 Doors</h3>${DOORS.map(d=>r.doors[d.id]?`<p class="small">✅ ${d.e} ${d.n} is open</p>`:`<p class="small">🔒 ${d.e} ${d.n} · opens at ${d.g} 💎 (${totalGems(p)} so far)</p>`).join('')}</div>
 <div class="card"><h3>📖 Ginny's journal</h3>${mo.length?mo.map(m=>`<p class="small mom">${m[1]} ${m[2]}${r.mo[m[0]]==='earlier'?'':' <small>· '+r.mo[m[0]]+'</small>'}</p>`).join(''):'<p class="small">Special moments will appear here.</p>'}</div>
 <div class="msg" id="msg" aria-live="polite"></div></section>`;
}
Object.assign(V3,{nest:viewNest});
/* ---- actions ---- */
function act5(a,el,d){
 const p=P();
 switch(a){
  case 'nest':go('nest');return true;
  case 'giftOpen':giftOpen();return true;
  case 'plant':{const r=retFix(p);r.seed={k:d.k,t:Date.now()};save();sfx('pop');say(SPECIAL.rt_planted,'rt_planted');render();return true;}
  case 'water':{sfx('pop');say(SPECIAL.rt_water,'rt_water');const e=$('#plt');if(e){e.classList.remove('wig');void e.offsetWidth;e.classList.add('wig');}return true;}
  case 'pickFlower':{const r=retFix(p);if(r.seed&&seedStage(r.seed)>=4){r.garden.push(r.seed.k);r.seed=null;save();sfx('win');say(SPECIAL.rt_picked,'rt_picked');}render();return true;}
  case 'pcShow':{const x=nestItem(p,d.id);if(x&&x.line){const f=/^pc_(\w+)_/.exec(d.id)[1];story({w:'home',st:'cheer',friend:f,text:x.line,btn:'Back to my nest',act:'nestGo',say:true,sid:x.sid});}return true;}
  case 'nestGo':go('nest');return true;
  case 'twistPage':twistPage();return true;
  case 'twistGo':twistGo();return true;
 }
 return act6(a,el,d);
}
/* ---- story of the month: a calendar rotation of the stories already in the library ---- */
function monthBook(p){
 const L=BOOKS.filter(b=>b.cat!=='sleepy'&&(!b.door||p.ret.doors[b.door])),d=new Date(),b=L[hashS(d.getFullYear()+'-'+d.getMonth())%L.length];
 return `<button class="card rtcard motm" data-act="book" data-id="${b.id}"><span class="rte">⭐</span><b>Story of the month</b><small>${b.e} ${esc(b.t)}</small></button>`;
}
