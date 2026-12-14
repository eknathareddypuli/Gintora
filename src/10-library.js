/* ===== 10-library.js : storybook library with read-aloud, bedtime mode, Phonics Path screen, Explorer's Journal, fact of the day ===== */
const bookIdx=id=>BOOKS.findIndex(b=>b.id===id);
const EMO_RE=/\p{Extended_Pictographic}(?:️?‍\p{Extended_Pictographic}|️|\p{Emoji_Modifier})*/gu;
let BK={id:null,pg:0,stage:'read',qi:0,mode:'listen',auto:false,bed:false,right:0,tries:0,opts:[]};
let BED={book:'moon',breath:true,lull:true,auto:true,on:false};
let BT=[];                                   /* timers for highlighting words */
const clearBT=()=>{BT.forEach(clearTimeout);BT=[];};
const lvLabel=n=>['','Short','Medium','Long'][n];
function viewLib(){
 const p=P(),rec=[0,1,2,3,3][p.band]||1;
 const card=b=>{const done=p.books[b.id];return `<button class="book ${done?'read':''} ${b.cat==='fable'?'fable':''}" data-act="book" data-id="${b.id}" style="--bg:${b.bg}"><span class="be">${b.e}</span><b>${esc(b.t)}</b><small>${lvLabel(b.lv)} story${b.cat==='sleepy'?' · 🌙 bedtime':b.cat==='science'?' · 🔬 science':''}</small>${done?'<span class="bdone" aria-label="Read">✅</span>':''}${b.lv<=rec&&!done?'<span class="bfor">For you</span>':''}</button>`;};
 return `<section class="screen"><header class="bar"><button class="btn" data-act="map">⬅️ Worlds</button><h2>Story Library</h2></header>${gin('happy','md')}
 <p class="small" style="text-align:center">Ginny reads aloud and every word lights up. Or tap words and read it yourself!</p>
 ${monthBook(p)}<div class="books">${BOOKS.filter(b=>!b.door||(p.ret&&p.ret.doors[b.door])).map(card).join('')}</div>
 <div class="row"><button class="btn" data-act="bed">🌙 Bedtime mode</button></div></section>`;
}
function bookStart(id,bed){
 BK={id,pg:0,stage:'read',qi:0,mode:canSpeak()?'listen':'self',auto:!!bed||false,bed:!!bed,right:0,tries:0,opts:[]};
 clearBT();go('book');
}
function sceneEmojis(s){return s.match(EMO_RE)||[];}
function viewBook(){
 const b=BOOKS.find(x=>x.id===BK.id);
 if(BK.stage==='q')return viewBookQ(b);
 if(BK.stage==='end')return viewBookEnd(b);
 const pg=b.pages[BK.pg],es=sceneEmojis(pg[1]),n=b.pages.length;
 return `<section class="screen bkscreen ${BK.bed?'bed':''}"><header class="bar"><button class="btn" data-act="${BK.bed?'bedStop':'lib'}" aria-label="Close the book">✖️</button>
 <div class="dots" role="img" aria-label="Page ${BK.pg+1} of ${n}">${b.pages.map((_,i)=>`<i class="${i<BK.pg?'d':i===BK.pg?'c':''}"></i>`).join('')}</div>
 <button class="btn" data-act="bmode" aria-label="Switch reading mode">${BK.mode==='listen'?'🎧':'📖'}</button></header>
 <div class="bkscene pgin" style="background:${b.bg}">${es.map((e,i)=>`<span class="bs a${i%3} n${es.length}">${e}</span>`).join('')}</div>
 <div class="card bktext" id="bktext" aria-live="polite">${pg[0].split(' ').map((w,i)=>`<i class="bw${vwFind(b.id,w)?' vw':''}" data-act="bword" data-i="${i}" data-vw="${vwFind(b.id,w)?vwFind(b.id,w)[0]:''}">${esc(w)}</i>`).join(' ')}</div>
 <div class="row bkctl"><button class="btn" data-act="pgprev" ${BK.pg===0?'disabled':''} aria-label="Previous page">⬅️</button><button class="btn primary" data-act="bread">🔊 ${BK.mode==='listen'?'Read to me':'Hear the page'}</button><button class="btn" data-act="pgnext" aria-label="Next page">${BK.pg===n-1?'🏁':'➡️'}</button></div>
 ${BK.mode==='self'?'<p class="small" style="text-align:center">Tap a word to hear it.</p>':''}</section>`;
}
function bookRead(){
 const b=BOOKS.find(x=>x.id===BK.id);if(!b||BK.stage!=='read')return;
 clearBT();const pg=b.pages[BK.pg],words=pg[0].split(' '),el=$('#bktext');if(!el)return;
 const ids=[...el.querySelectorAll('.bw')];ids.forEach(w=>w.classList.remove('on','dn'));
 say(pg[0],'bk_'+P2(bookIdx(b.id))+'_'+P2(BK.pg));
 const wm=words.map(w=>Math.max(260,Math.min(900,w.length*95+160)));let t=250;
 words.forEach((w,i)=>{BT.push(setTimeout(()=>{ids.forEach((x,j)=>{x.classList.toggle('on',j===i);x.classList.toggle('dn',j<i);});},t));t+=wm[i];});
 BT.push(setTimeout(()=>{ids.forEach(x=>{x.classList.remove('on');x.classList.add('dn');});if(BK.auto)bookNext();},t+(BK.bed?1800:900)));
}
function bookNext(){
 const b=BOOKS.find(x=>x.id===BK.id);if(!b)return;clearBT();
 if(BK.pg<b.pages.length-1){BK.pg++;go('book');return;}
 if(BK.bed){go('sleep');return;}
 sfx('chime');BK.stage='q';BK.qi=0;BK.tries=0;BK.opts=null;go('book');
}
function viewBookQ(b){
 const q=b.q[BK.qi];if(!BK.opts)BK.opts=shuffle([q[1],q[2],q[3]]);
 return `<section class="screen bkscreen"><header class="bar"><button class="btn" data-act="lib" aria-label="Close">✖️</button><h2>Story questions</h2><span style="width:56px"></span></header>${gin('think','md')}
 <div class="card"><h2 class="prompt">${esc(q[0])}</h2></div><div class="msg" id="msg" aria-live="polite"></div>
 <div class="ans" style="--k:${BK.opts.length}">${BK.opts.map(o=>`<button class="btn ans-btn" data-act="bans" data-v="${esc(o)}"><span class="wd">${esc(o)}</span></button>`).join('')}</div></section>`;
}
function viewBookEnd(b){
 const p=P();
 return `<section class="screen center"><div class="card">${gin('cheer','lg')}<h2>The end! 🌟</h2><p>You finished <b>${esc(b.t)}</b>.</p>${b.moral?`<p class="moral">🦉 ${esc(b.moral)}</p>`:''}${vocabCard(b)}<p class="small">${p.books[b.id]?`${Object.keys(p.books).length} book${Object.keys(p.books).length>1?'s':''} read so far.`:''}</p></div>
 <div class="row"><button class="btn" data-act="bagain">📖 Read again</button><button class="btn primary" data-act="lib">📚 More stories</button></div></section>`;
}
function bookAnswer(v,el){
 const b=BOOKS.find(x=>x.id===BK.id),q=b.q[BK.qi];
 if(v===q[1]){
  if(BK.tries===0)BK.right++;sfx('ok');setG('cheer',1400);if(el){el.classList.add('right');sparkle(el);}msg('🎉 '+PRAISE[rnd(0,PRAISE.length-1)]);say('Yes! '+q[1]);
  setTimeout(()=>{BK.qi++;BK.tries=0;BK.opts=null;if(BK.qi>=b.q.length)finishBook(b);else go('book');},1600);
 }else{
  BK.tries++;el.disabled=true;el.classList.add('miss');sfx('oops');setG('oops');
  if(BK.tries>=2){const r=[...document.querySelectorAll('.ans-btn')].find(x=>x.dataset.v===q[1]);if(r)r.classList.add('right');msg('It is '+q[1]+'. Let us keep going!');say('It is '+q[1]+'! Let us keep going.');
   setTimeout(()=>{BK.qi++;BK.tries=0;BK.opts=null;if(BK.qi>=b.q.length)finishBook(b);else go('book');},2200);}
  else{msg('Almost! Let us think about the story again.');say('Almost! Let us think about the story again.');}
 }
}
function finishBook(b){
 const p=P();if(!p.books[b.id]){p.books[b.id]={d:today(),n:BK.right};}save();
 sfx('win');bigCheer(2);BK.stage='end';go('book');{const bb=BOOKS.find(x=>x.id===BK.id);if(bb&&bb.moral)later(()=>say(bb.moral,'bkm_'+P2(bookIdx(bb.id))),900);}
}
/* ---- bedtime mode: breaths, a sleepy story read slowly, then Ginny falls asleep and the screen dims ---- */
function viewBed(){
 const sl=BOOKS.filter(b=>b.cat==='sleepy'),tg=(k,l)=>`<button class="btn tg" role="switch" aria-checked="${BED[k]}" data-act="bedtg" data-k="${k}"><span>${l}</span><b>${BED[k]?'ON':'OFF'}</b></button>`;
 return `<section class="screen center"><header class="bar"><button class="btn" data-act="map">⬅️ Worlds</button><h2>Bedtime</h2></header>${gin('happy','md',null,{costume:'nightcap',keep:true})}
 <p class="small" style="text-align:center">Pick a sleepy story. Ginny will read it slowly, then fall asleep with you.</p>
 <div class="books">${sl.map(b=>`<button class="book ${BED.book===b.id?'sel':''}" data-act="bedpick" data-id="${b.id}" style="--bg:${b.bg}"><span class="be">${b.e}</span><b>${esc(b.t)}</b><small>${lvLabel(b.lv)} story</small></button>`).join('')}</div>
 <div class="card">${tg('breath','Start with five slow breaths')}${tg('lull','Play a lullaby while Ginny sleeps')}</div>
 <button class="btn primary big-btn" data-act="bedgo">🌙 Start bedtime</button></section>`;
}
function bedStart(){
 BED.on=true;stopSay();
 if(BED.breath){CALMS={phase:'in',n:0};go('calm');calmCycle();return;}
 bookStart(BED.book,true);
}
function bedStop(){BED.on=false;clearBT();stopSay();wakeAudio();go('map');}
let SLEEPMS=45000;
function viewSleep(){
 return `<section class="screen center sleepscr"><div class="sleepbox">${gin('happy','lg','sleepg',{costume:'nightcap',keep:true})}<div class="zzz" aria-hidden="true"><i>Z</i><i>z</i><i>Z</i></div></div>
 <p class="bigmsg" id="bmsg">Goodnight 🌙</p><div id="sleepov" class="sleepov" aria-hidden="true"></div>
 <button class="btn wakebtn" data-act="wake">☀️ Wake Ginny</button></section>`;
}
function wakeAudio(){try{if(MU&&AC)MU.gain.setTargetAtTime(1,AC.currentTime,.1);}catch(e){}}
function afterSleep(){
 say(SPECIAL.bed_night,'bed_night');const ov=$('#sleepov');
 if(ov){ov.style.transition='opacity '+(SLEEPMS/1000)+'s linear';requestAnimationFrame(()=>requestAnimationFrame(()=>{ov.style.opacity='.93';}));}
 later(()=>{try{if(MU&&AC)MU.gain.setTargetAtTime(0,AC.currentTime,SLEEPMS/6000);}catch(e){}},SLEEPMS*.6);
 later(()=>{Music.stop();BED.on=false;document.body.dataset.asleep='1';},SLEEPMS*1.3);
}
/* ---- Phonics Path screen ---- */
const UNITLEVEL=[0,1,1,2,3,3,4];
let PHSEL='s';
const gState=(p,g)=>{const e=p.pg[g];return !e?'new':(e.c>=3&&e.c/e.a>=.7)?'ok':'try';};
function viewPhon(){
 const p=P(),L=p.skill.phonics,sel=PHSEL,all=PUNITS.flatMap(u=>u.g),secure=all.filter(g=>gState(p,g)==='ok').length;
 return `<section class="screen"><header class="bar"><button class="btn" data-act="map">⬅️ Worlds</button><h2>Phonics Path</h2></header>
 <div class="card phsel"><div class="phbig">${sel}</div><div class="phpic">${PG[sel][1]}</div><div class="small"><b>${sel}</b> says <b>${PG[sel][0]}</b> like in <b>${PG[sel][2]}</b></div><button class="btn primary" data-act="gsay" data-g="${sel}">🔊 Hear it</button></div>
 ${circuitCard(sel)}<div class="card pill pathsum">🔊 ${secure} of ${all.length} sounds secure</div>
 ${PUNITS.map((u,i)=>{const open=i<=PMAXU[L],next=!open&&i===PMAXU[L]+1||(!open&&i===PMAXU[Math.min(4,L+1)]);return `<div class="card unit ${open?'':'lock'}"><h3>${open?'':'🔒 '}${u.n} <small>${u.g.length} sounds</small></h3>
 <div class="gchips">${u.g.map(g=>`<button class="gchip st-${gState(p,g)} ${g===sel?'sel':''}" data-act="gsay" data-g="${g}" aria-label="${g}, ${PG[g][2]}"><b>${g}</b><span>${PG[g][1]}</span></button>`).join('')}</div>
 <button class="btn ${open?'primary':''}" data-act="unit" data-u="${i}" ${open?'':'disabled'}>▶️ Practise ${u.n}</button></div>`;}).join('')}
 <p class="small" style="text-align:center">Practise to unlock the next unit. Green means secure, yellow means keep practising.</p></section>`;
}
function startUnit(u){
 const p=P();
 R={w:'phonics',mode:'round',forceL:UNITLEVEL[u],i:0,total:5,firstTry:0,attempts:0,locked:false,q:null,last:null,counted:0,basket:new Set(),result:null,memWant:null,hidden:false,peeked:false};
 p.seen.phonics=1;nextQ(true);
}
/* ---- Explorer's Journal and fact of the day ---- */
function viewJournal(){
 const p=P(),got=new Set(p.journal),total=EXPLORE.reduce((a,l)=>a+l.length,0);
 return `<section class="screen"><header class="bar"><button class="btn" data-act="map">⬅️ Worlds</button><h2>Explorer's Journal</h2></header>${gin('happy','md',null,{costume:'binoc'})}
 <div class="card pill pathsum">🔬 ${p.journal.length} of ${total} facts found</div>
 ${Object.entries(XTOPICS).map(([k,t])=>{const items=[];EXPLORE.forEach((lv,L)=>lv.forEach((it,i)=>{if(it[0]===k&&got.has(L+':'+i))items.push([L,i,it]);}));
  return `<div class="card"><h3>${t.e} ${t.n}</h3>${items.length?items.map(([L,i,it])=>`<button class="jfact" data-act="jsay" data-l="${L}" data-i="${i}">💡 ${esc(it[5])}</button>`).join(''):'<small>Answer questions in Explorer Camp to find facts for this page.</small>'}</div>`;}).join('')}</section>`;
}
function factOfDay(p){
 const lv=[0,0,1,2,3][p.band]||0,bank=EXPLORE[lv],i=hashS(today()+lv)%bank.length,it=bank[i];
 return {lv,i,it};
}
function factCard(p){
 const f=factOfDay(p);
 return `<div class="card fotd"><span class="fe">${XTOPICS[f.it[0]].e}</span><div><b>Fact of the day</b><div class="small">${esc(f.it[5])}</div></div><button class="btn" data-act="fsay" aria-label="Hear the fact">🔊</button></div>`;
}
