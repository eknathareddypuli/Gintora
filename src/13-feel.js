/* ===== 13-feel.js : animation and feel (cheers, flights, patient and sleepy Ginny, drag and bounce), the new map, view wiring and actions ===== */
Object.assign(SPECIAL,{patient:'Take your time. I am right here.',napwake:'Oh! I am awake!',streak:'You are flying today!',sparkly:'Sparkle time!'});
const reduced=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(e){return false;}};
const noMotion=()=>DB.settings.calm||reduced();
/* three sizes of celebration: a sparkle per answer, confetti per round, fireworks for the day's mission. Tap anywhere to skip. */
function bigCheer(n){
 if(noMotion())return;
 const cols=['#ff7b5c','#ffd36b','#7bd88f','#6fa8ff','#b58cff','#ff8fb3'],cnt=n<=1?8:n===2?26:60,box=document.createElement('div');
 box.className='confetti c'+n;box.setAttribute('aria-hidden','true');
 for(let i=0;i<cnt;i++){const s=document.createElement('i');s.style.cssText=`--x:${rnd(2,98)}vw;--d:${rnd(0,700)/1000}s;--t:${(16+rnd(0,14))/10}s;--r:${rnd(-360,360)}deg;background:${pick(cols)}`;box.appendChild(s);}
 if(n>=3)for(let i=0;i<6;i++){const f=document.createElement('b');f.textContent=pick(['🎆','🎇','✨']);f.style.cssText=`left:${rnd(8,86)}vw;top:${rnd(8,48)}vh;animation-delay:${i*0.28}s`;box.appendChild(f);}
 document.body.appendChild(box);setTimeout(()=>box.remove(),n>=3?3300:2400);if(n>=3)sfx('roar');
}
document.addEventListener('pointerdown',()=>{document.querySelectorAll('.confetti').forEach(e=>e.remove());},true);
/* Ginny flies from the world you tap to the next page */
let flyBusy=false;
function flyIn(el,cb){
 if(noMotion()||!el||window.__qa_nofly){cb();return;}
 const r=el.getBoundingClientRect();if(!r.width){cb();return;}
 const g=document.createElement('div');g.className='flyg';g.setAttribute('aria-hidden','true');g.innerHTML=ginny('cheer',{costume:''});
 g.style.left=(r.left+r.width/2)+'px';g.style.top=(r.top+r.height/2)+'px';document.body.appendChild(g);sfx('whoosh');
 setTimeout(()=>{g.remove();cb();},720);
}
/* ---- patient, sleepy and cheering Ginny ---- */
let lastAct=Date.now(),napping=false;
function wakeGinny(){
 lastAct=Date.now();if(!napping)return;napping=false;
 document.querySelectorAll('.ginny.nap').forEach(s=>s.classList.remove('nap'));document.querySelectorAll('.zzz-fl').forEach(z=>z.remove());
 sfx('yawn');say(SPECIAL.napwake,'napwake');
}
document.addEventListener('pointerdown',wakeGinny,true);
function ginnyNap(){
 if(napping||!['map','play','cave','home','lib','phon','journal','track'].includes(screen))return;
 const s=document.querySelector('.ginny');if(!s)return;napping=true;s.classList.add('nap');
 const z=document.createElement('div');z.className='zzz-fl';z.setAttribute('aria-hidden','true');z.innerHTML='<i>Z</i><i>z</i><i>Z</i>';const r=s.getBoundingClientRect();z.style.left=(r.right-10)+'px';z.style.top=(r.top+8)+'px';document.body.appendChild(z);
}
setInterval(()=>{
 if(document.hidden||DB.settings.calm)return;
 const idle=(Date.now()-lastAct)/1000;
 if(screen==='play'&&R&&R.q&&!R.locked){
  if(idle>=14&&!R.patient){R.patient=1;setG('think',3200);msg('Take your time. I am right here. 💛');say(SPECIAL.patient,'patient');}
  if(idle>=32&&!R.nudged){R.nudged=1;const h=document.querySelector('[data-act=help]');if(h)h.classList.add('glow');}
 }
 if(idle>=(screen==='map'||screen==='home'?30:80)&&!napping)ginnyNap();
},1000);
document.addEventListener('pointerdown',()=>{lastAct=Date.now();},true);
/* ---- drag the toys into the basket (tap still works) ---- */
let DG=null,dgSuppress=false;
document.addEventListener('pointerdown',e=>{
 if(screen!=='play'||!R||!R.q||R.q.type!=='give'||R.locked)return;const it=e.target.closest&&e.target.closest('.field .item');if(!it)return;
 DG={el:it,x:e.clientX,y:e.clientY,moved:false};},true);
document.addEventListener('pointermove',e=>{
 if(!DG)return;const dx=e.clientX-DG.x,dy=e.clientY-DG.y;if(!DG.moved&&Math.hypot(dx,dy)<10)return;
 DG.moved=true;DG.el.classList.add('dragging');DG.el.style.transform=`translate(${dx}px,${dy}px) rotate(${Math.max(-20,Math.min(20,dx/14))}deg) scale(1.2)`;},true);
document.addEventListener('pointerup',e=>{
 if(!DG)return;const d=DG;DG=null;d.el.classList.remove('dragging');if(!d.moved)return;
 dgSuppress=true;setTimeout(()=>{dgSuppress=false;},80);
 const bk=document.querySelector('.basket'),r=bk&&bk.getBoundingClientRect(),inside=r&&e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top-14&&e.clientY<=r.bottom+14;
 if(inside)handleObj(d.el);
 else{d.el.style.transition='transform .45s cubic-bezier(.3,1.9,.5,1)';d.el.style.transform='';setTimeout(()=>{d.el.style.transition='';},480);sfx('boing');}
},true);
document.addEventListener('click',e=>{if(dgSuppress){e.stopPropagation();e.preventDefault();}},true);
/* letter tracing leaves a sparkle trail */
let lastTrail=0;
document.addEventListener('pointermove',e=>{
 if(screen!=='trace'||!(e.buttons&1)||noMotion()||Date.now()-lastTrail<60)return;lastTrail=Date.now();trailSpark(e.clientX,e.clientY);},true);
/* ---- extra little moments ---- */
IDLE.push('wink','hum');
function humNotes(s){const r=s.getBoundingClientRect();for(let i=0;i<3;i++){const n=document.createElement('span');n.className='note';n.textContent=pick(['🎵','🎶']);n.style.left=(r.left+r.width*(.3+i*.2))+'px';n.style.top=(r.top+10)+'px';n.style.animationDelay=(i*.25)+'s';document.body.appendChild(n);setTimeout(()=>n.remove(),1900);}}
/* ---- the new map: worlds grouped by kind of learning, review card, fact of the day, and a hub of other places ---- */
const SUBJ_NAME={math:['🔢','Numbers'],words:['🔤','Words and stories'],think:['🧩','Think and play'],heart:['💛','Feelings and life'],world:['🔭','Our world']};
function worldBtn(p,W){return `<button class="world ${W.cls}" data-act="world" data-w="${W.id}"><span class="wem" aria-hidden="true">${W.emoji}</span><span class="wtx"><b>${W.name}</b><small>${W.tag}</small><small>${gemRow(Math.min(p.gems[W.id],GEMS),GEMS)} <span class="sr"> ${Math.min(p.gems[W.id],GEMS)} of ${GEMS} gems</span> · ${LV_NAME[p.skill[W.id]]}</small></span></button>`;}
function hubTiles(p){
 const v=visWorlds(p),L=[['road','🛤️','My road'],['hgStart','🐉','Help Ginny'],['lib','📚','Stories'],['bed','🌙','Bedtime'],['studio','🎨','Studio'],['garden','🌼','My garden'],['cave','🏠',"Ginny's home"],['nest','🪺',"Ginny's nest"],['quiet','🫧','Quiet play'],['theatre','🎭','Ginny Theatre'],['move','🤸','Move with Ginny'],['routine','☀️','Routines'],['acts','💛','Kind and brave'],['know','⭐','Show Ginny'],['bigToggle','🧑‍🚀',bigOn(p)?'Little Ginny':"I'm bigger now"]];
 if(v.includes('phonics'))L.push(['phon','🔊','Phonics Path']);
 L.push(['track','🧮','Maths Track']);
 if(p.band>=3)L.push(['times','✖️','Picture times']);
 if(p.band>=2)L.push(['mdraw','📐','Maths by drawing']);
 if(v.includes('explore')||p.journal.length)L.push(['journal','🔬','Journal']);
 L.push(['path','🗺️','My path'],['corner','🎈','Play Corner'],['songs','🎵','Songs'],['stickers','🌟','Stickers'],['calm','🧘','Calm Corner']);
 return `<div class="hub" role="group" aria-label="More things to do">${L.map(([a,e,n])=>`<button class="hubt" data-act="${a}"><span aria-hidden="true">${e}</span><b>${bigName(n)}</b></button>`).join('')}</div>`;
}
function viewMap(){
 const p=P(),v=visWorlds(p),order=['math','words','think','heart','world'],by={};
 v.forEach(w=>{(by[SUBJ[w]]=by[SUBJ[w]]||[]).push(w);});
 return `<section class="screen"><header class="bar"><button class="btn" data-act="home" aria-label="Switch player"><span class="av">${p.avatar}</span> ${esc(p.name)}</button><div class="card pill" role="img" aria-label="${totalGems(p)} Number Gems">💎 ${totalGems(p)}</div></header>
 <div class="gwrap">${gin('happy','md')}<div class="bubble left">${esc(GREET)}</div></div>${lanterns(p)}${festBanner()}${skyCard(p)}${pathCard(p)}${retCards(p)}${roadStrip(p)}${missionCard(p)}${reviewCard(p)}${p.band>=2?factCard(p):''}
 ${order.filter(k=>by[k]).map(k=>`<h3 class="grp-h">${SUBJ_NAME[k][0]} ${SUBJ_NAME[k][1]}</h3><div class="worlds">${by[k].map(w=>worldBtn(p,WORLDS[w])).join('')}</div>`).join('')}
 ${friendPeekHTML(p)}${hubTiles(p)}<div class="row"><button class="btn ghost" data-act="grownups">👪 Grown-ups</button></div></section>`;
}
/* ---- views, themes, music, after-render hooks ---- */
const V3={lib:viewLib,book:viewBook,bed:viewBed,sleep:viewSleep,phon:viewPhon,journal:viewJournal,studio:viewStudio,album:viewAlbum,evo:viewEvo,track:viewTrack,cert:viewCert};
function themeOf(){
 if(screen==='play'||screen==='end')return R.w;if(screen==='story')return ST.w||'home';if(screen==='calm'||screen==='sleep')return 'night';
 if(screen==='book')return BK.bed?'night':'book';if(screen==='bed')return 'night';if(screen==='lib')return 'book';if(screen==='studio')return 'studio';
 if(screen==='cave'||screen==='album'||screen==='nest')return 'house';
 if(['map','road','hg','hgEnd','stickers','songs','path','phon','journal','track','cert','quiet','qp','theatre','show','move','mv','know','routine','rtn','rtnEdit','acts',...CORNER].includes(screen))return 'map';
 if(['parent','gate','newProfile'].includes(screen))return 'plain';return 'home';
}
function musicFor(){
 if(quietOn()&&QSCR.includes(screen))return null;
 if(screen==='sleep')return BED.lull?'lullaby':null;if(screen==='calm'||screen==='bed')return 'night';if(screen==='play'||screen==='end')return R.w;
 if(screen==='break')return 'lullaby';if(screen==='story')return ST.w||'home';if(screen==='book')return BK.bed?'night':'book';if(screen==='lib')return 'book';
 if(screen==='studio')return 'studio';if(screen==='cave'||screen==='album')return 'house';return 'home';
}
function afterRender3(){
 afterPolish();afterRoad();afterStudio();afterRet();afterMore();afterHouse();afterEvo();afterV9();afterV10();
 if(screen==='book'&&BK.stage==='read'&&(BK.mode==='listen'||BK.bed))later(()=>bookRead(),550);
 if(screen==='sleep')afterSleep();
 if(screen==='play'){R.qt=R.qt||Date.now();}
}
/* ---- actions ---- */
function act3(a,el,d){
 const p=P();
 if(act4(a,el,d))return true;
 if(studioAct(a,el,d))return true;
 switch(a){
  case 'world':if(flyBusy)return true;flyBusy=true;flyIn(el,()=>{flyBusy=false;startRound(d.w);});return true;
  case 'lib':clearBT();stopSay();go('lib');return true;
  case 'book':bookStart(d.id,false);return true;
  case 'pgprev':clearBT();stopSay();BK.pg=Math.max(0,BK.pg-1);go('book');return true;
  case 'pgnext':bookNext();return true;
  case 'bread':bookRead();return true;
  case 'bmode':BK.mode=BK.mode==='listen'?'self':'listen';clearBT();stopSay();render();return true;
  case 'bword':{if(el.dataset.vw){vocabSay(BK.id,el.dataset.vw);return true;}say((el.textContent||'').replace(/[^A-Za-z0-9']/g,''));el.classList.add('on');setTimeout(()=>el.classList.remove('on'),700);return true;}
  case 'bans':bookAnswer(d.v,el);return true;
  case 'bagain':bookStart(BK.id,false);return true;
  case 'bed':go('bed');return true;
  case 'bedpick':BED.book=d.id;render();return true;
  case 'bedtg':BED[d.k]=!BED[d.k];render();return true;
  case 'bedgo':bedStart();return true;
  case 'bedStop':bedStop();return true;
  case 'wake':BED.on=false;wakeAudio();delete document.body.dataset.asleep;go('map');return true;
  case 'phon':go('phon');return true;
  case 'unit':startUnit(+d.u);return true;
  case 'gsay':{PHSEL=d.g;sayParts([[PSND[d.g],'ps_'+d.g],[PG[d.g][2],'w_'+PG[d.g][2]]]);sfx('pop');render();return true;}
  case 'psnd':sfx('pop');say(PSND[d.g],'ps_'+d.g);return true;
  case 'journal':go('journal');return true;
  case 'jsay':{const l=+d.l,i=+d.i;say(EXPLORE[l][i][5],'xj_'+l+'_'+P2(i));return true;}
  case 'fsay':{const f=factOfDay(p);say(f.it[5],'xj_'+f.lv+'_'+P2(f.i));return true;}
  case 'cave':go('cave');return true;
  case 'room':p.house.room=d.id;save();render();return true;
  case 'album':go('album');return true;
  case 'evoplay':startEvo(+d.i-1,+d.i,'album');return true;
  case 'evoDone':evoDone();return true;
  case 'review':startReview();return true;
  case 'track':go('track');return true;
  case 'trackGo':go('track');return true;
  case 'check':startCheck(d.id);return true;
  case 'cert':CERT=d.id;go('cert');return true;
  case 'print':printNow('cert');return true;
  case 'rprint':printNow('report');return true;
  case 'storyGo':
   if(ST&&(ST.act==='reviewStart'||ST.act==='checkStart')){nextQ(true);return true;}
   return false;
 }
 return false;
}

function addJournal(q){const p=P(),k=q.lv+':'+q.idx;if(!p.journal.includes(k)){p.journal.push(k);save();}}
Object.assign(SUBJ,{phonics:'words',life:'heart',explore:'world',tower:'math'});
Object.assign(AMB,{phonics:['float','🔤','🎵','⭐'],life:['float','🌼','🏡','☀️'],explore:['float','🍃','🦋','🔍'],tower:['float','⭐','🔢','✨'],book:['float','✨','📖'],studio:['float','🎨','✨'],house:['float','✨','💛']});
