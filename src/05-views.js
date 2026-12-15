/* ===== 05-views.js : every screen ===== */
const TAG='Learn with a baby dragon';
const costumeUnlocked=(p,c)=>c[1]===''||p.gems[c[1]]>0||p.stars[c[1]]>0;
const wornCostume=()=>{const p=P();if(!p||!p.wear||p.wear==='auto')return '';const c=COSTUMES.find(x=>x[0]===p.wear);return c&&costumeUnlocked(p,c)?c[0]:'';};
const dressFor=base=>wornCostume()||base||'';
const costume=()=>dressFor(((screen==='play'||screen==='end'||screen==='story')&&R&&R.w&&WORLDS[R.w])?WORLDS[R.w].costume:(isNight()&&['home','map','cave','songs','stickers','path'].includes(screen)?'nightcap':''));
const gin=(st,cls,id,o)=>{o=Object.assign({},o||{});o.costume=o.keep?o.costume:dressFor(o.costume!=null?o.costume:costume());return `<button class="gin ${cls}" ${id?`id="${id}"`:''} data-act="ginny" aria-label="Tap Ginny the baby dragon">${ginny(st,o)}</button>`;};
const lanterns=p=>`<div class="lants" role="img" aria-label="${visWorlds(p).filter(w=>p.gems[w]>=GEMS).length} of ${visWorlds(p).length} lanterns lit">${visWorlds(p).map(w=>`<span class="lant ${p.gems[w]>=GEMS?'lit':''}">🏮</span>`).join('')}</div>`;
const gemRow=(n,max)=>`<span class="gems" aria-hidden="true">${Array.from({length:max},(_,i)=>`<i class="${i<n?'on':''}">💎</i>`).join('')}</span>`;

function viewHome(){
 const ps=DB.profiles;
 return `<section class="screen center"><div class="bubble">Hi! I'm Ginny!</div>${gin('wave','lg')}${homeStars()}<h1 class="brand">Gintora</h1><p class="tagline">${TAG}</p>${festBanner()}
 ${ps.length?`<h2 class="who">Who's playing?</h2><div class="plist">${ps.map(p=>`<button class="btn pbtn" data-act="pick" data-id="${p.id}"><span class="av">${p.avatar}</span><span>${esc(p.name)}</span></button>`).join('')}</div>`:`<div class="card note">Welcome! A grown-up needs to set up the first player.</div>`}
 <div class="row">${ps.length<4?`<button class="btn primary" data-act="newPlayer">➕ New player <small>(grown-ups)</small></button>`:''}<button class="btn ghost" data-act="grownups">👪 Grown-ups</button></div>
 <p class="foot">Ages 3–8 · Works offline · No ads · No tracking</p></section>`;
}
function viewNew(){
 return `<section class="screen"><div class="card"><h2>New player</h2>${welBadge(1)}
 <p class="small">For grown-ups: Gintora keeps only a nickname, an avatar and game progress. They are stored on this device only and are never sent anywhere. Please don't use a full name.</p>
 <label class="lbl" for="nick">Nickname</label><input id="nick" class="inp" maxlength="12" autocomplete="off" placeholder="e.g. Star" value="${esc(F.name)}">
 <div class="lbl">Avatar</div><div class="avs" role="radiogroup" aria-label="Avatar">${AVATARS.map(a=>`<button class="btn av-opt ${F.avatar===a?'sel':''}" role="radio" aria-checked="${F.avatar===a}" data-act="av" data-v="${a}">${a}</button>`).join('')}</div>
 <div class="lbl">Age</div><div class="row" role="radiogroup" aria-label="Age">${BANDS.map((b,i)=>`<button class="btn ${F.band===i?'sel':''}" role="radio" aria-checked="${F.band===i}" data-act="band" data-v="${i}">${b}</button>`).join('')}</div>
 <p class="small">Age sets the worlds and starting level, so younger children see only gentle games. Ginny also plays a short welcome quest. You can change age any time in Settings.</p></div>
 <div class="row"><button class="btn" data-act="home">Cancel</button><button class="btn primary" data-act="saveNew">Create player</button></div></section>`;
}
function newGate(next){G={a:rnd(13,19),b:rnd(6,9),next,err:false};}
function viewGate(){
 return `<section class="screen center"><div class="card gate"><h2>Grown-ups only</h2><p>To continue, solve:</p><p class="big">${G.a} × ${G.b} = ?</p>${G.err?'<p class="err" role="alert">Not quite. Here is a new one.</p>':''}
 <input id="gate-in" class="inp" inputmode="numeric" pattern="[0-9]*" autocomplete="off" aria-label="Answer"><div class="row"><button class="btn" data-act="home">Cancel</button><button class="btn primary" data-act="gateGo">Continue</button></div></div></section>`;
}
/* ---- Ginny hatches from an egg (first time a child plays) ---- */
function viewHatch(){
 const n=H.taps;
 return `<section class="screen center"><div class="card hatch"><h2>${n>=3?'Hello!':'A mystery egg!'}</h2>
 ${n>=3?`${gin('cheer','lg')}<p class="big2">I am Ginny! Let us be friends.</p><button class="btn primary" data-act="hatchGo">Say hello 👋</button>`
 :`<button class="egg e${n}" data-act="egg" aria-label="Tap the egg"><svg viewBox="0 0 120 150" aria-hidden="true"><ellipse cx="60" cy="84" rx="46" ry="60" fill="#fff6dd" stroke="#e0a93a" stroke-width="5"/><circle cx="40" cy="60" r="8" fill="#6fd3bd"/><circle cx="78" cy="48" r="6" fill="#ffb347"/><circle cx="76" cy="100" r="9" fill="#6fd3bd"/><circle cx="44" cy="112" r="6" fill="#ffb347"/>${n>=1?'<path d="M30 76 L48 66 L58 82 L72 64 L90 78" fill="none" stroke="#7a5a1e" stroke-width="4" stroke-linejoin="round"/>':''}${n>=2?'<path d="M44 40 L52 56 L40 66 M80 100 L70 112 L84 122" fill="none" stroke="#7a5a1e" stroke-width="4" stroke-linejoin="round"/>':''}</svg></button><p class="small">Tap the egg to help it hatch! (${n}/3)</p>`}</div></section>`;
}
function viewMap(){
 const p=P(),tot=Object.values(p.stars).reduce((a,b)=>a+b,0),cv=caveUnlocked(p);
 return `<section class="screen"><header class="bar"><button class="btn" data-act="home" aria-label="Switch player"><span class="av">${p.avatar}</span> ${esc(p.name)}</button><div class="card pill" role="img" aria-label="${totalGems(p)} Number Gems">💎 ${totalGems(p)}</div></header>
 <div class="gwrap">${gin('happy','md')}<div class="bubble left">${esc(GREET)}</div></div>${lanterns(p)}${festBanner()}${missionCard(p)}
 <div class="worlds">${visWorlds(p).map(w=>WORLDS[w]).map(W=>`<button class="world ${W.cls}" data-act="world" data-w="${W.id}"><span class="wem" aria-hidden="true">${W.emoji}</span><span class="wtx"><b>${W.name}</b><small>${W.tag}</small><small>${gemRow(Math.min(p.gems[W.id],GEMS),GEMS)} <span class="sr"> ${Math.min(p.gems[W.id],GEMS)} of ${GEMS} gems</span> · ${LV_NAME[p.skill[W.id]]}</small></span></button>`).join('')}</div>
 <div class="row"><button class="btn" data-act="path">🗺️ My path</button><button class="btn" data-act="corner">🎈 Play Corner</button><button class="btn" data-act="calm">🌙 Calm</button><button class="btn" data-act="cave">🏠 Cave <small>${cv}/${CAVE.length}</small></button><button class="btn" data-act="songs">🎵 Songs</button><button class="btn" data-act="stickers">🌟 Stickers</button><button class="btn ghost" data-act="grownups">👪 Grown-ups</button></div></section>`;
}
/* generic story card: Ginny + words + one big button */
function viewStory(){
 const s=ST,cs=s.costume||'';
 return `<section class="screen center"><div class="card story">${gin(s.st||'wave','lg',null,{costume:cs})}<div class="bubble">${esc(s.text)}</div>${s.friend?friendCameo(s.friend,'hi'):''}<button class="btn primary big-btn" data-act="storyGo">${esc(s.btn||'Let us go!')}</button>${s.btn2?`<button class="btn ghost" data-act="storyGo2">${esc(s.btn2)}</button>`:''}</div></section>`;
}
function viewCave(){
 const p=P(),n=caveUnlocked(p),room=(p.room||[]).filter(i=>i<n);
 return `<section class="screen"><header class="bar"><button class="btn" data-act="map">⬅️ Worlds</button><h2>Ginny's cave</h2></header>
 <div class="card cave"><div class="room">${Array.from({length:8},(_,i)=>`<span class="slot">${room[i]!=null?CAVE[room[i]][0]:''}</span>`).join('')}</div><div class="cave-g">${gin('happy','md')}</div><p class="small" style="text-align:center">Tap items to put them in Ginny's room. Tap again to take them out.</p><div class="cave-grid">${CAVE.map((c,i)=>i<n?`<button class="citem ${room.includes(i)?'on':''}" data-act="citem" data-i="${i}" aria-label="${c[1]}">${c[0]}</button>`:`<span class="citem lock" aria-label="Locked">❔</span>`).join('')}</div>
 ${wardrobeHTML(p)}<p class="small" style="text-align:center">Every 3 Number Gems adds something new. ${n<CAVE.length?`Next one: ${3-(totalGems(p)%3)} more gem${3-(totalGems(p)%3)===1?'':'s'}!`:'Her cave is full!'}</p></div></section>`;
}
function viewSongs(){
 return `<section class="screen"><header class="bar"><button class="btn" data-act="map">⬅️ Worlds</button><h2>Songs</h2></header>
 ${Object.entries(SONGS).map(([k,s])=>`<div class="card song"><h3>${s.emoji} ${s.title}</h3><div class="slines" id="sl_${k}">${s.lines.map((l,i)=>`<span data-i="${i}">${esc(l).split(' ').map(w=>`<i>${w}</i>`).join(' ')}</span>`).join('')}</div><button class="btn primary" data-act="song" data-k="${k}">▶️ Sing with Ginny</button></div>`).join('')}
 <p class="small" style="text-align:center">Tap play, then sing and count along.</p></section>`;
}
const grid=(t,n,idx0,inter,cls='',maxc=5)=>`<div class="grid" style="--c:${Math.min(n,maxc)}">${Array.from({length:n},(_,i)=>inter?`<button class="item ${cls}" data-act="obj" data-i="${idx0+i}" aria-label="${t.s} ${i+1}">${t.e}</button>`:`<span class="item ${cls}" aria-hidden="true">${t.e}</span>`).join('')}</div>`;
const bar=(k,n,big)=>`<div class="bar2 ${big?'big':''}" role="img" aria-label="${k} of ${n} equal parts coloured">${Array.from({length:n},(_,i)=>`<span class="cell item ${i<k?'on':''}"></span>`).join('')}</div>`;
const tenFrame=(tot,k)=>`<div class="tf t${tot}" role="img" aria-label="${k} filled of ${tot}">${Array.from({length:tot},(_,i)=>`<span class="tfc ${i<k?'on':''}">${i<k?'●':''}</span>`).join('')}</div>`;
function numberLine(q){
 const mx=q.type==='add'?q.ans:q.start,from=q.type==='add'?q.a:q.start,to=q.ans;
 return `<div class="nline" id="nl" role="img" aria-label="Number line from ${from} to ${to}">${Array.from({length:mx+1},(_,i)=>`<span class="nt ${i===from?'st':''}" data-n="${i}"><b>${i}</b></span>`).join('')}</div>`;
}
function sceneHTML(q){
 if(NEWTYPES.has(q.type))return sceneMore(q);
 switch(q.type){
  case 'count':return grid(q.t,q.n,0,true);
  case 'flash':return R.hidden?`<div class="hid" role="img" aria-label="Hidden">❓</div><button class="btn primary" data-act="peek" ${R.peeks>=2?'disabled':''}>${R.peeks?'👀 Peek again':'👀 Show me!'}</button>`:grid(q.t,q.n,0,false);
  case 'bond':return `${tenFrame(q.tot,q.k)}<div class="eq">${q.k} + ? = ${q.tot}</div>`;
  case 'find':return `<div class="eq">${NW[q.n]}</div><div class="grid" style="--c:${Math.min(q.n,5)}" aria-hidden="true">${Array.from({length:q.n},()=>'<span class="item">⭐</span>').join('')}</div><div class="small">Tap the matching number</div>`;
  case 'skip':return `<div class="seq" role="img" aria-label="Number pattern">${q.terms.map((v,i)=>i===q.blank?'<span class="tile q">?</span>':`<span class="tile">${v}</span>`).join('')}</div>`;
  case 'add':return `<div class="eq-scene" role="img" aria-label="${q.a} ${nm(q.ta,q.a)} plus ${q.b} ${nm(q.tb,q.b)}">${grid(q.ta,q.a,0,false)}<span class="op">+</span>${grid(q.tb,q.b,0,false)}</div><div class="eq">${q.a} + ${q.b} = ?</div>`;
  case 'add2':return `<div class="eq-scene" role="img" aria-label="${q.a} plus ${q.b} in tens and ones">${blocks(q.a,0)}<span class="op">+</span>${blocks(q.b,q.a)}</div><div class="eq">${q.a} + ${q.b} = ?</div>`;
  case 'sub':return `<div class="grid" style="--c:5" role="img" aria-label="${q.start} ${nm(q.t,q.start)}, ${q.take} zoom away">${Array.from({length:q.start},(_,i)=>`<span class="item ${i>=q.start-q.take?'leaving':''}" aria-hidden="true">${q.t.e}</span>`).join('')}</div><div class="eq">${q.start} − ${q.take} = ?</div>`;
  case 'sub2':return `<div role="img" aria-label="${q.a} in tens and ones, take away ${q.b}">${blocks(q.a,0,q.tb,q.ob)}</div><div class="eq">${q.a} − ${q.b} = ?</div>`;
  case 'mul':return q.vis?`<div class="bags" role="img" aria-label="${q.a} bags with ${q.b} each">${Array.from({length:q.a},()=>`<div class="bag">${grid(q.t,q.b,0,false,'',Math.min(q.b,3))}</div>`).join('')}</div><div class="eq">${q.a} × ${q.b} = ?</div>`:`<div class="eq">${q.a} × ${q.b} = ?</div>`;
  case 'mulx':return `<div class="eq">? × ${q.b} = ${q.p}</div>`;
  case 'shade':return bar(q.k,q.n,true);
  case 'pick2':{
   const side=i=>q.kind==='cmp'?`${bar(q.pairs[i].k,q.pairs[i].n,false)}<span style="font-size:1.8rem">${fr(q.pairs[i].k,q.pairs[i].n)}</span>`:grid(q.t,i?q.b:q.a,0,false,'',4);
   const lab=i=>q.kind==='cmp'?fw(q.pairs[i].k,q.pairs[i].n):`${i?q.b:q.a} ${q.t.p}`;
   return `<div class="pair">${[0,1].map(i=>`<button class="btn grp" data-act="grp" data-v="${i}" aria-label="${lab(i)}">${side(i)}</button>`).join('')}</div>`;}
  default:{const inB=[...R.basket],out=[...Array(q.pool).keys()].filter(i=>!R.basket.has(i));
   return `<div class="give"><div class="grid field" style="--c:6" role="group" aria-label="Pile of ${q.t.p}">${out.map(i=>`<button class="item" data-act="obj" data-i="${i}" aria-label="${q.t.s}, put in basket">${q.t.e}</button>`).join('')}</div><div class="basket"><div class="bk-lbl">🧺 Basket</div><div class="grid" style="--c:6">${inB.map(i=>`<button class="item" data-act="obj" data-i="${i}" aria-label="${q.t.s}, take out of basket">${q.t.e}</button>`).join('')}</div></div></div>`;}
 }
}
function answersHTML(q){
 if(q.type==='give')return `<button class="btn primary big-btn" data-act="done">✅ Done</button>`;
 if(q.type==='pick2')return '';
 if(q.type==='spell')return '';
 return `<div class="ans" style="--k:${q.opts.length}">${q.opts.map(v=>{const s=String(v),m=s.match(/^(\d+)\/(\d+)$/),oh=NEWTYPES.has(q.type)?optHTML(q,v):null;return `<button class="btn ans-btn ${q.type==='clock'?'wide':''}" data-act="ans" data-v="${s}" aria-label="${esc(q.type==='shape'?s:q.type==='shadow'?'shadow '+(SHADES.indexOf(s)+1):s)}">${oh!==null?oh:m?fr(+m[1],+m[2]):s}</button>`;}).join('')}</div>`;
}
function viewPlay(){
 const q=R.q,pr=promptOf(q),c=WORLDS[R.w].costume;
 return `<section class="screen ${R.i>0?'pgin':''}"><header class="bar"><button class="btn" data-act="map" aria-label="Back to worlds">⬅️</button>
 <div class="dots" role="img" aria-label="Question ${R.i+1} of ${R.total}">${Array.from({length:R.total},(_,i)=>`<i class="${i<R.i?'d':i===R.i?'c':''}"></i>`).join('')}</div>
 ${canSpeak()?`<button class="btn" data-act="say" aria-label="Read the question aloud">🔊</button>`:'<span style="width:56px"></span>'}</header>
 ${R.mode==='probe'?'<div class="tagrow"><span class="chip">⭐ Show Ginny</span></div>':R.mode==='quest'?'<div class="tagrow"><span class="chip">🗺️ Welcome quest</span></div>':R.mode==='mission'?`<div class="tagrow"><span class="chip">🗓️ Daily mission · ${WORLDS[R.w].emoji} ${WORLDS[R.w].name}</span></div>`:q.mem?'<div class="tagrow"><span class="chip">🧠 Memory Lane</span></div>':''}
 <div class="card pq">${gin('happy','sm','gin',{costume:c})}<h2 class="prompt">${pr.h}</h2></div>
 <div class="card scene" id="scene">${sceneHTML(q)}</div>
 <div class="msg" id="msg" aria-live="polite"></div>
 ${answersHTML(q)}
 <div class="row"><button class="btn ghost" data-act="help">👆 Help me</button></div></section>`;
}
function viewEnd(){
 const r=R.result,W=WORLDS[R.w],p=P();
 return `<section class="screen center"><div class="card">${gin('cheer','lg',null,{costume:W.costume})}<h2>${r.lantern?'The lantern is lit!':'Round complete!'}</h2>
 <p class="small">${r.lantern?esc(STORY[R.w].win):'Ginny is so proud of you! '+W.emoji}</p>
 <div class="gemget" role="img" aria-label="You found a Number Gem">💎 <b>+1 Number Gem</b></div>
 <div class="stars" role="img" aria-label="${r.stars} of 3 stars">${[1,2,3].map(i=>`<span class="${i<=r.stars?'on':'off'}">⭐</span>`).join('')}</div>
 ${r.lantern?lanterns(p):`<p class="small">${gemRow(Math.min(p.gems[R.w],GEMS),GEMS)}</p>`}
 ${r.cave?`<p class="newst">New in Ginny's cave: ${CAVE[r.cave-1][0]} ${CAVE[r.cave-1][1]}!</p>`:''}
 ${r.newStickers.length?`<p class="newst">New sticker${r.newStickers.length>1?'s':''}!</p><div class="stk-row">${r.newStickers.map(s=>`<span class="stk">${s}</span>`).join('')}</div>`:''}
 <p class="small">Every round earns gems and stars. You can't lose!</p>${friendCameo(WORLD_FRIEND[R.w],'cheer')}</div>
 <div class="row">${songBtn(R.w)}<button class="btn" data-act="map">🗺️ Worlds</button><button class="btn primary" data-act="again">▶️ Play again</button></div></section>`;
}
function viewStickers(){
 const p=P();
 return `<section class="screen sb"><header class="bar"><button class="btn" data-act="map">⬅️ Worlds</button><h2>My stickers</h2></header>
 ${stampsCard(p)}${Object.values(WORLDS).map(W=>{const n=stickerCount(p.stars[W.id]);return `<div class="card"><h3>${W.emoji} ${W.name}</h3><div class="stk-row">${W.stickers.map((s,i)=>i<n?`<span class="stk">${s}</span>`:`<div><span class="stk lock" aria-label="Locked sticker">❔</span><small>⭐ ${THRESH[i]}</small></div>`).join('')}</div></div>`;}).join('')}
 <p class="small" style="text-align:center">Stickers are earned by playing. They can't be bought.</p></section>`;
}
function viewBreak(){
 return `<section class="screen center"><div class="card">${gin('cheer','md')}<h2>Stretch time!</h2><p>Ginny is stretching too. Stand up, wiggle your fingers and look at something far away.</p><div class="big" id="cd" aria-live="off">20</div><button class="btn primary" id="bk" data-act="breakEnd" disabled>Back to play</button></div></section>`;
}
/* ---- grown-ups ---- */
const weekOf=p=>{const l=p.log.slice(-7),q=l.reduce((a,e)=>a+e.q,0),c=l.reduce((a,e)=>a+e.c,0);return{days:l.length,q,acc:q?Math.round(100*c/q):null};};
function noticed(p){
 const e=Object.entries(p.errs).filter(([k])=>ERRLAB[k]).sort((a,b)=>b[1]-a[1]).slice(0,3);
 return e.length?`<div class="notice"><b>Ginny noticed</b><ul>${e.map(([k,n])=>`<li>${esc(ERRLAB[k])} <small>(${n}×)</small></li>`).join('')}</ul></div>`:'';
}
function dinner(p){
 const w=WIDS.filter(x=>p.stats[x].a>=3).sort((a,b)=>p.stats[a].c/p.stats[a].a-p.stats[b].c/p.stats[b].a)[0]||p.last||'garden';
 const L=CHALLENGES[w]||CHALLENGES.garden,i=(p.stats[w]?p.stats[w].a:0)%L.length;
 return `<div class="notice dn"><b>Try at dinner</b><p class="small">${esc(DQ[w]||DQ.garden)}</p><p class="small">Off-screen challenge: ${esc(L[i])}</p></div>`;
}
function viewParent(){
 const tabs=[['report','📈 Report'],['progress','📊 Progress'],['summary','🗓️ This week'],['settings','⚙️ Settings'],['privacy','🔒 Privacy'],['plans','💎 Plans']];
 let body='';
 if(ptab==='report'){
  body=DB.profiles.length?DB.profiles.map(reportHTML).join('')+'<div class="row noprint"><button class="btn" data-act="rprint">🖨️ Print the report</button></div><p class="small">Built on this device only. Nothing is sent anywhere.</p>':'<p>No players yet.</p>';
 }else if(ptab==='progress'){
  body=DB.profiles.length?`<p class="small">Accuracy counts answers that were right on the first try. Difficulty adapts automatically and gently.</p>`+DB.profiles.map(p=>`<div class="pcard"><h3><span class="av">${p.avatar}</span> ${esc(p.name)} <small>(age ${BANDS[p.band]})</small></h3>${noticed(p)}${Object.values(WORLDS).map(W=>{const s=p.stats[W.id],acc=s.a?Math.round(100*s.c/s.a):null;return `<div class="prow"><div><b>${W.emoji} ${W.name}</b><small>${FOCUS[W.id][p.skill[W.id]]}</small></div><div class="meter" role="img" aria-label="${acc===null?'No data yet':acc+' percent right first time'}"><i style="width:${acc||0}%"></i></div><div class="pn">${acc===null?'—':acc+'%'}<small>${s.a} answered · 💎 ${p.gems[W.id]}</small></div></div>`;}).join('')}</div>`).join(''):'<p>No players yet. Go back and create one.</p>';
 }else if(ptab==='summary'){
  body=DB.profiles.length?DB.profiles.map(p=>{const w=weekOf(p);return `<div class="pcard"><h3><span class="av">${p.avatar}</span> ${esc(p.name)}</h3>
  <p>${w.days?`Played on <b>${w.days}</b> day${w.days>1?'s':''} recently, answered <b>${w.q}</b> questions${w.acc!==null?`, <b>${w.acc}%</b> right first time`:''}.`:'No play yet this week.'}</p>
  <p class="small">Ginny's cave: ${caveUnlocked(p)} of ${CAVE.length} items · Lanterns lit: ${visWorlds(p).filter(x=>p.gems[x]>=GEMS).length} of ${visWorlds(p).length}${p.taught?` · Ginny was taught ${p.taught} time${p.taught>1?'s':''} 😄`:''}</p>${noticed(p)}${goals(p)}${dinner(p)}</div>`;}).join(''):'<p>No players yet.</p>';
  body+=`<p class="small">This summary is built on this device only. Nothing is sent anywhere.</p>`;
 }else if(ptab==='settings'){
  const st=DB.settings,tg=(k,l,act)=>`<button class="btn tg" role="switch" aria-checked="${st[k]}" data-act="${act}"><span>${l}</span><b>${st[k]?'ON':'OFF'}</b></button>`;
  body=`${tg('sound','Sound effects','tgSound')}${tg('music','Background music','tgMusic')}${tg('speak',"Ginny's voice (read aloud)",'tgSpeak')}${tg('calm','Calm mode (no idle animations)','tgCalm')}${tg('allWorlds','Show all worlds (including ones for older children)','tgAll')}
  <label class="lbl" for="voiceSel">Ginny's voice (offline voices on this device)</label><select id="voiceSel">${(VOICES.length?VOICES:[]).map(x=>`<option value="${esc(x.name)}" ${VOICE&&VOICE.name===x.name?'selected':''}>${esc(x.name)} (${esc(x.lang)})</option>`).join('')||'<option>No offline voice found</option>'}</select>
  <label class="lbl" for="vstyleSel">Voice style</label><select id="vstyleSel">${Object.entries(VSTYLES).map(([k,x])=>`<option value="${k}" ${(st.vstyle||'gentle')===k?'selected':''}>${x.n}</option>`).join('')}</select>
  <button class="btn" data-act="vtest">🔊 Hear Ginny</button>
  ${canSpeak()?'':'<p class="small">Voice is unavailable: this device has no built-in offline voice. Gintora never uses online voices, so children\'s activity stays on the device.</p>'}
  <label class="lbl" for="wxSel">Weather decorations</label><select id="wxSel">${[['clouds','Soft clouds'],['off','None'],['petals','Falling petals'],['leaves','Drifting leaves'],['snow','Gentle snow'],['rain','Light rain']].map(([v,l])=>`<option value="${v}" ${(st.weather||'clouds')===v?'selected':''}>${l}</option>`).join('')}</select>
  <label class="lbl" for="festSel">Celebration decorations (dates change every year, so you choose)</label><select id="festSel">${[['auto','Automatic (gentle seasons)'],['off','None'],...Object.entries(FESTS).filter(([k])=>!['lights','spring','winter'].includes(k)).map(([k,f])=>[k,f.n])].map(([v,l])=>`<option value="${v}" ${(st.fest||'auto')===v?'selected':''}>${l}</option>`).join('')}</select>
  <label class="lbl" for="breakSel">Break reminder</label><select id="breakSel">${[[0,'Off'],[10,'Every 10 minutes'],[15,'Every 15 minutes'],[20,'Every 20 minutes']].map(([v,l])=>`<option value="${v}" ${st.breakMin===v?'selected':''}>${l}</option>`).join('')}</select>
  ${a11yCard()}${wellCard()}${feelCard()}${artCard()}
  ${installCard()}
  <div class="lbl">Players and data</div>
  ${DB.profiles.map(p=>`<div class="prm"><b>${p.avatar} ${esc(p.name)}</b> <label class="small">Age <select data-age="${p.id}" aria-label="Age for ${esc(p.name)}">${BANDS.map((b,i)=>`<option value="${i}" ${p.band===i?'selected':''}>${b}</option>`).join('')}</select></label><br><button class="btn" data-act="questAgain" data-id="${p.id}">Redo welcome quest</button><button class="btn danger" data-act="reset" data-id="${p.id}">${armed==='reset:'+p.id?'Tap again to confirm':'Reset progress'}</button><button class="btn danger" data-act="del" data-id="${p.id}">${armed==='del:'+p.id?'Tap again to confirm':'Remove player'}</button></div>`).join('')}
  <button class="btn danger" data-act="wipe">${armed==='wipe'?'Tap again to confirm':'Delete all data on this device'}</button>`;
 }else if(ptab==='privacy'){
  body=`<h3>Built for children</h3><ul>
  <li><b>No ads. No tracking. No data sale.</b> No third-party code, no analytics, no ad networks.</li>
  <li><b>Offline by default.</b> The game loads only its own files and makes no other network requests. It works with no internet.</li>
  <li><b>No accounts.</b> A nickname, an avatar, progress, pictures and Ginny's home are saved only in this browser on this device. You can delete everything under Settings.</li>
  <li><b>No chat, no photos, no links out.</b> Children cannot contact anyone or leave the game.</li>
  <li><b>Grown-up gate.</b> Creating players, reports, settings and any future purchases sit behind an adult question.</li>
  <li><b>Offline voice only.</b> Ginny speaks with recorded clips or voices built into the device, never an online voice.</li>
  <li><b>Calm design.</b> No lives, no timers shown to the child, no streak penalties. Wrong answers get a gentle hint, and Ginny never says "wrong".</li></ul>
  <p class="small">If a future version adds accounts or syncing, it will ask a parent for verifiable consent first, in line with children's privacy laws (for example COPPA, GDPR and India's DPDP Act).</p>${safetyCard()}`;
 }else{
  body=`<p class="small">Prototype: everything is unlocked and nothing can be bought. This is only a suggested plan.</p>
  <div class="plan"><h3>Free forever</h3><p class="small">Counting Garden, Alphabet Meadow, Puzzle Park, Little Explorers, Feelings Forest, Add-Up Ocean, Word Pond and Take-Away Space, plus the daily mission, learning path, Calm Corner, songs, stickers, Ginny's home and parent progress. No ads.</p></div>
  <div class="plan"><h3>Premium (planned, bought by a grown-up)</h3><p class="small">Phonics Path, the Story Library, Explorer Camp, Number Tower, Helpers' Town, the Maths Track with certificates, the Creative Studio, Wonder World, Story Steps, Cupcake Bonds, Times Tables Trail, Fraction Bakery, Lily Hop Lake, Time Train and Money Market, plus more languages, recorded voices, several children synced across devices and grown-up reports.</p></div>
  <div class="plan"><h3>Promises</h3><ul><li>No ads, ever.</li><li>No pay-to-win: nothing sold makes a child's game easier or gives a score advantage.</li><li>No loot boxes, no countdown pressure, no purchases by children.</li><li>Stickers, gems and cave items are earned by playing, not bought.</li></ul></div>`;
 }
 return `<section class="screen par"><header class="bar"><button class="btn" data-act="home">⬅️ Done</button><h2>Grown-ups</h2></header>
 <nav class="tabs" role="tablist">${tabs.map(([k,l])=>`<button class="btn ${ptab===k?'sel':''}" role="tab" aria-selected="${ptab===k}" data-act="tab" data-t="${k}">${l}</button>`).join('')}</nav><div class="card">${body}</div></section>`;
}
