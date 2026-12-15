/* ===== 09-learn.js : learning engine (spaced review, mastery stars, time), parent report, maths track and certificates ===== */
const SR_INT=[1,3,7,14];
const addDays=(d,n)=>{const t=new Date(d+'T12:00:00');t.setDate(t.getDate()+n);return t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0');};
const skey=(w,L)=>w+':'+L;
const mastOf=(p,w,L)=>p.mast[skey(w,L)]||{a:0,c:0,f:0,d:[]};
/* mastery: 0 not tried, 1 tried, 2 can do, 3 can do calmly and fluently (never shown to the child as a timer) */
function mastStars(m){
 if(!m||m.a<1)return 0;
 const r=m.c/m.a;
 if(m.c>=10&&r>=.8&&m.f>=7&&m.d.length>=2)return 3;
 if(m.c>=5&&r>=.7)return 2;
 return 1;
}
const starRow=n=>'<span class="mstars" aria-label="'+n+' of 3 mastery stars">'+[1,2,3].map(i=>`<i class="${i<=n?'on':''}">★</i>`).join('')+'</span>';
function phonTrack(p,q,ok){
 let gs=[];
 if(q.type==='psound'||q.type==='pfind'||q.type==='pword')gs=[q.g];else if(q.type==='pblend'||q.type==='pread')gs=q.gs;
 gs.forEach(g=>{const e=p.pg[g]=p.pg[g]||{a:0,c:0};e.a++;if(ok)e.c++;});
}
/* called for every finished question (right first time = ok) */
function learnRec(ok){
 const p=P(),q=R&&R.q;if(!p||!q||R.mode==='quest'||R.mode==='probe')return;
 const w=q.w||R.w,L=q.L!=null?q.L:p.skill[w],k=skey(w,L),td=today(),ms=R.qt?Date.now()-R.qt:99999;
 const m=p.mast[k]=p.mast[k]||{a:0,c:0,f:0,d:[]};
 m.a++;if(ok){m.c++;if(ms<=10000)m.f++;if(!m.d.includes(td)){m.d.push(td);if(m.d.length>6)m.d.shift();}}
 const s=p.sr[k];
 if(!ok)p.sr[k]={s:0,d:addDays(td,1),t:q.type};
 else if(s&&s.d<=td){s.s++;if(s.s>=SR_INT.length)delete p.sr[k];else s.d=addDays(td,SR_INT[s.s]);}
 phonTrack(p,q,ok);R.qt=null;
}
function onLevelChange(w,from,to){
 const p=P();LASTLV={w,from,to};
 if(to>from&&!p.sr[skey(w,from)])p.sr[skey(w,from)]={s:1,d:addDays(today(),3)};
}
let LASTLV=null;
/* ---- spaced review: Ginny "forgot" things the child found hard, and brings them back after 1, 3, 7 and 14 days ---- */
function srDue(p){
 const vis=visWorlds(p),td=today();
 return Object.entries(p.sr).filter(([k,v])=>{const [w,L]=k.split(':');return v.d<=td&&vis.includes(w)&&+L>=LVMIN[w]&&+L<=LVMAX[w];}).sort((a,b)=>a[1].d.localeCompare(b[1].d));
}
function reviewCard(p){
 const n=srDue(p).length;
 return n?`<div class="card revcard"><b>🧠 Ginny forgot something!</b><div class="small">Help her remember ${Math.min(n,5)} thing${n>1?'s':''} from before. Practising again makes memories strong.</div><button class="btn primary" data-act="review">Help Ginny</button></div>`:'';
}
function startReview(){
 const p=P(),due=srDue(p).slice(0,5);if(!due.length)return go('map');
 const steps=due.map(([k,v])=>{const [w,L]=k.split(':');return{w,L:+L,t:v.t};});
 R={w:steps[0].w,mode:'review',steps,i:0,total:steps.length,firstTry:0,attempts:0,locked:false,q:null,last:null,counted:0,basket:new Set(),result:null,memWant:null,hidden:false,peeked:false,streak:0};
 story({w:'home',st:'think',text:SPECIAL.review_intro,btn:'Help Ginny remember',act:'reviewStart',say:true,sid:'review_intro'});
}
function finishReview(){
 const p=P();p.revDone=(p.revDone||0)+1;save();sfx('win');bigCheer(2);
 story({w:'home',st:'cheer',text:SPECIAL.review_done,btn:'Back to worlds',act:'mapGo',say:true,sid:'review_done'});
}
Object.assign(SPECIAL,{review_intro:'Oh no, I forgot some things! Can you help me remember?',review_done:'Thank you! Now I remember. Practising makes memories strong!',
 check_intro:'Checkpoint time! Show me what you can do. There is no rush, and you can try again any time.',check_pass:'You passed! I am so proud of you!',check_try:'Good trying! Let us practise a little more and try again.',
 level_up:'You moved up a level! Your brain is growing!',bed_intro:'It is nearly bedtime. Let us get cosy and listen to a story.',bed_night:'Goodnight, sleep tight. See you tomorrow.',
 evo_intro:'Something is happening to me!',book_done:'What a lovely story! Shall we do the story questions?'});
/* ---- time spent (kept only on this device, shown to the grown-up) ---- */
setInterval(()=>{
 const p=P();if(!p||document.hidden||['home','gate','parent','newProfile','hatch'].includes(screen))return;
 const d=today();let e=p.log[p.log.length-1];
 if(!e||e.d!==d){e={d,q:0,c:0};p.log.push(e);if(p.log.length>14)p.log.shift();}
 e.s=(e.s||0)+1;if(e.s%15===0)save();
},1000);

/* ---- grown-up report ---- */
const dayMin=(p,d)=>{const e=p.log.find(x=>x.d===d);return e?Math.round((e.s||0)/60):0;};
function reportHTML(p){
 const td=today(),days=Array.from({length:7},(_,i)=>addDays(td,i-6)),mins=days.map(d=>dayMin(p,d)),mx=Math.max(5,...mins);
 const vis=visWorlds(p),rows=vis.filter(w=>p.stats[w].a>=1).map(w=>{const s=p.stats[w],acc=Math.round(100*s.c/s.a),L=p.skill[w],ms=mastStars(mastOf(p,w,L));return{w,acc,a:s.a,L,ms};});
 const strong=rows.filter(r=>r.a>=5).sort((a,b)=>b.acc-a.acc).slice(0,3),weak=rows.filter(r=>r.a>=5&&r.acc<70).sort((a,b)=>a.acc-b.acc).slice(0,3);
 const ready=vis.filter(w=>p.skill[w]<LVMAX[w]&&mastStars(mastOf(p,w,p.skill[w]))>=2);
 const gs=Object.keys(p.pg).filter(g=>PG[g]),secure=gs.filter(g=>p.pg[g].c>=3&&p.pg[g].c/p.pg[g].a>=.7),prac=gs.filter(g=>!secure.includes(g));
 const mastered=Object.entries(p.mast).filter(([k,m])=>mastStars(m)>=2&&visWorlds(p).includes(k.split(':')[0])).length;
 const booksRead=Object.keys(p.books).length,mins7=mins.reduce((a,b)=>a+b,0);
 return `<div class="pcard rep"><h3><span class="av">${p.avatar}</span> ${esc(p.name)} <small>(age ${BANDS[p.band]})</small></h3>
 <div class="rbars" role="img" aria-label="Minutes played each day this week">${days.map((d,i)=>`<div class="rb"><i style="height:${Math.round(100*mins[i]/mx)}%"></i><small>${new Date(d+'T12:00:00').toLocaleDateString(undefined,{weekday:'short'}).slice(0,2)}</small><b>${mins[i]||''}</b></div>`).join('')}</div>
 <p class="small">${mins7} minutes this week · ${mastered} skills can-do or better · ${booksRead} book${booksRead===1?'':'s'} read · ${p.journal.length} Explorer fact${p.journal.length===1?'':'s'} · ${p.stamps} mission stamp${p.stamps===1?'':'s'}${p.revDone?' · '+p.revDone+' memory session'+(p.revDone>1?'s':''):''}</p>
 ${strong.length?`<div class="notice good"><b>Strengths</b><ul>${strong.map(r=>`<li>${WORLDS[r.w].emoji} ${esc(WORLDS[r.w].name)}: ${r.acc}% right first time</li>`).join('')}</ul></div>`:''}
 ${weak.length?`<div class="notice"><b>To practise together</b><ul>${weak.map(r=>`<li>${WORLDS[r.w].emoji} ${esc(WORLDS[r.w].name)}: ${esc(FOCUS[r.w][r.L])} <small>(${r.acc}%)</small></li>`).join('')}</ul></div>`:''}
 ${ready.length?`<div class="notice good"><b>Ready for the next level</b><ul>${ready.slice(0,4).map(w=>`<li>${WORLDS[w].emoji} ${esc(WORLDS[w].name)}: Ginny will move up soon</li>`).join('')}</ul></div>`:''}
 ${gs.length?`<div class="notice"><b>Phonics sounds</b><div class="gchips">${secure.map(g=>`<span class="gc ok">${g}</span>`).join('')}${prac.map(g=>`<span class="gc">${g}</span>`).join('')}</div><small>Green = secure. Orange = needs more practice.</small></div>`:''}
 ${noticed(p)}${dinner(p)}</div>`;
}
/* ---- Maths Track: five stages, each with a gentle checkpoint and a printable certificate ---- */
const TRACK=[
 {id:'s1',n:'Number Starters',age:'3–4',e:'🌱',skills:[['garden',0],['garden',1],['ocean',0],['space',0]]},
 {id:'s2',n:'School Ready',age:'5',e:'🎒',skills:[['garden',2],['ocean',1],['space',1],['bonds',0],['tower',0]]},
 {id:'s3',n:'Number Explorer',age:'6',e:'🧭',skills:[['garden',3],['ocean',2],['space',2],['bonds',1],['tower',1],['hop',0],['market',0]]},
 {id:'s4',n:'Number Adventurer',age:'7',e:'🗺️',skills:[['ocean',3],['space',3],['trail',1],['hop',1],['tower',2],['clock',0],['bakery',1],['market',1]]},
 {id:'s5',n:'Maths Champion',age:'8',e:'🏆',skills:[['ocean',4],['space',4],['trail',3],['bakery',2],['hop',3],['tower',3],['clock',3],['market',3]]}];
const stageDone=(p,t)=>t.skills.filter(([w,L])=>mastStars(mastOf(p,w,L))>=2).length;
function viewTrack(){
 const p=P();
 return `<section class="screen"><header class="bar"><button class="btn" data-act="map">⬅️ Worlds</button><h2>Maths Track</h2></header>${gin('happy','md')}
 <p class="small" style="text-align:center">Five stages from counting to times tables. Play to earn stars. Take a friendly checkpoint any time to earn a certificate.</p>
 ${TRACK.map(t=>{const d=stageDone(p,t),n=t.skills.length,c=p.certs[t.id];return `<div class="card stage ${c?'cert':''}"><h3>${t.e} ${t.n} <small>· age ${t.age}</small></h3>
 <div class="meter" role="img" aria-label="${d} of ${n} skills"><i style="width:${Math.round(100*d/n)}%"></i></div>
 <div class="skchips">${t.skills.map(([w,L])=>`<span class="skc" title="${esc(WORLDS[w].name)}">${WORLDS[w].emoji}${starRow(mastStars(mastOf(p,w,L)))}<small>${esc(MILE[w][L]||'')}</small></span>`).join('')}</div>
 <div class="row"><button class="btn primary" data-act="check" data-id="${t.id}">${c?'🔁 Checkpoint again':'🎯 Checkpoint'}</button>${c?`<button class="btn" data-act="cert" data-id="${t.id}">🏅 Certificate</button>`:''}</div></div>`;}).join('')}
 <p class="small" style="text-align:center">Checkpoints have 10 questions. 7 right the first time earns the certificate. No timers.</p></section>`;
}
function startCheck(id){
 const p=P(),t=TRACK.find(x=>x.id===id),pool=shuffle(t.skills),steps=Array.from({length:10},(_,i)=>({w:pool[i%pool.length][0],L:pool[i%pool.length][1]}));
 R={w:steps[0].w,mode:'check',stage:id,steps,i:0,total:10,firstTry:0,attempts:0,locked:false,q:null,last:null,counted:0,basket:new Set(),result:null,memWant:null,hidden:false,peeked:false,streak:0};
 story({w:'home',st:'think',text:SPECIAL.check_intro,btn:'Start checkpoint',act:'checkStart',say:true,sid:'check_intro'});
}
function finishCheck(){
 const p=P(),t=TRACK.find(x=>x.id===R.stage),n=R.firstTry,pass=n>=7;
 if(pass){p.certs[t.id]={d:today(),s:n};save();sfx('lantern');bigCheer(3);CERT=t.id;return go('cert');}
 sfx('win');story({w:'home',st:'happy',text:`${SPECIAL.check_try} You got ${n} of 10 first time.`,btn:'Back to the track',act:'trackGo',say:true,sid:'check_try'});
}
let CERT='s1';
function viewCert(){
 const p=P(),t=TRACK.find(x=>x.id===CERT),c=p.certs[CERT]||{d:today(),s:0};
 return `<section class="screen center"><div class="cert-page"><div class="cert-in">${gin('cheer','md',null,{costume:'crown'})}<div class="cert-top">Certificate of Achievement</div><div class="cert-name">${esc(p.name)}</div>
 <p>has completed the <b>${t.e} ${t.n}</b> checkpoint of the Gintora Maths Track and shown they can:</p>
 <ul>${t.skills.map(([w,L])=>`<li>${esc(MILE[w][L]||'')}</li>`).filter(x=>x.length>9).join('')}</ul>
 <div class="cert-foot"><span>${new Date(c.d+'T12:00:00').toLocaleDateString(undefined,{year:'numeric',month:'long',day:'numeric'})}</span><span>Ginny the Baby Dragon 🐉</span></div></div></div>
 <div class="row noprint"><button class="btn" data-act="track">⬅️ Maths Track</button><button class="btn primary" data-act="print">🖨️ Print</button></div></section>`;
}
function printNow(sel){
 /* the page is printed through a style that hides everything but the chosen block */
 document.body.classList.add('printing');document.body.dataset.pr=sel||'';
 const done=()=>{document.body.classList.remove('printing');delete document.body.dataset.pr;window.removeEventListener('afterprint',done);};
 window.addEventListener('afterprint',done);try{window.print();}catch(e){done();}
 setTimeout(()=>{if(document.body.classList.contains('printing')&&!window.__qa_noprint)done();},4000);
}
