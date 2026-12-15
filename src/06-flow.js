/* ===== 06-flow.js : render, game flow, events ===== */
let GI=0;
function go(s){if(s==='map'&&slDue())s='stop';gen++;stopSong();screen=s;armed=null;if(s==='map'){GI=rnd(0,GREETS.length-1);GREET=GREETS[GI];if(isNight()&&Math.random()<.5){GI=-1;GREET=SPECIAL.night_greet;}retVisit();}render();}
setInterval(()=>{if(screen==='play'&&!document.hidden)playMs+=1000;},1000);
const themeFor=()=>musicFor();
function render(){
 const th=themeOf();
 document.body.dataset.theme=th;
 document.body.classList.toggle('calm',!!DB.settings.calm);
 const V=Object.assign({home:viewHome,newProfile:viewNew,gate:viewGate,hatch:viewHatch,map:viewMap,story:viewStory,play:viewPlay,end:viewEnd,stickers:viewStickers,cave:viewCave,songs:viewSongs,parent:viewParent,break:viewBreak,path:viewPath,calm:viewCalm},CORNER_VIEWS);
 Object.assign(V,V3);
 if(!V[screen])screen='map';
 $('#app').innerHTML=V[screen]();
 window.scrollTo(0,0);
 {const mf=musicFor();if(mf)Music.set(mf);else Music.stop();}
 updateAmb(th);
 if(screen!=='play')Music.setLayer(0);
 afterCorner();
 afterRender3();
 if(screen==='play')afterPlay();
 else if(screen==='gate'){const i=$('#gate-in');if(i)i.focus();}
 else if(screen==='calm'&&CALMS.phase==='idle')sayLater(SPECIAL.calm_intro,'calm_intro');
 else if(screen==='end'){later(()=>flyTo($('.gemget'),'.gems,.lants','💎'),500);const l=R.result.lantern;sayLater(l?STORY[R.w].win:SPECIAL.round_end,l?'story_'+R.w+'_win':'round_end');const fr=WORLD_FRIEND[R.w];if(fr)later(()=>say(SPECIAL['fr_'+fr+'_cheer'],'fr_'+fr+'_cheer'),3600);}
 else if(screen==='break'){breakTick(20);sayLater(SPECIAL.break_1,'break_1');}
 else if(screen==='story'&&ST.say){if(ST.friend)later(()=>sayParts([[ST.text,ST.sid],[SPECIAL['fr_'+ST.friend+'_hi'],'fr_'+ST.friend+'_hi']]),450);else sayLater(ST.text,ST.sid);}
 else if(screen==='map'){if(GI===-2){if(RTP){const pp=RTP;RTP=null;later(()=>sayParts(pp),450);}}else sayLater(GREET,GI<0?'night_greet':idx('greet',GI));}
}
const sayLater=(t,id)=>later(()=>say(t,id),450);
const sayQ=()=>sayParts(partsOf(R.q));
function afterPlay(){
 const q=R.q;
 if(q.type==='sub'||q.type==='sub2')later(()=>document.querySelectorAll('.item.leaving').forEach(e=>e.classList.add('go')),900);
 later(sayQ,350);
}
function breakTick(n){
 const cd=$('#cd');if(cd)cd.textContent=n;
 if(n<=0){const b=$('#bk');if(b)b.disabled=false;return;}
 later(()=>breakTick(n-1),1000);
}
function setG(st,ms){const g=$('#gin');if(!g)return;const t=++gtok,o={costume:costume()};g.innerHTML=ginny(st,o);if(ms)later(()=>{if(t===gtok){const x=$('#gin');if(x)x.innerHTML=ginny('happy',o);}},ms);}
const msg=t=>{const m=$('#msg');if(m)m.textContent=t;};
const story=(o)=>{ST=o;go('story');};

/* ---- first-time flow: hatch, then the welcome quest ---- */
function afterPick(p){
 playMs=0;
 if(!p.hatched){H={taps:0};return go('hatch');}
 if(!p.quest)return questIntro();
 go('map');
}
function questIntro(){story({st:'wave',text:SPECIAL.quest_intro,btn:'Start the quest!',act:'questStart',btn2:'Skip, let me play',act2:'questSkip',say:true,sid:'quest_intro',w:'home'});}
function startQuest(){
 const p=P();
 const steps=p.band<=1?['garden','garden','meadow','little']:p.band===2?['garden','ocean','meadow','phonics']:p.band===3?['garden','ocean','space','phonics']:['ocean','space','tower','phonics'],ws=[...new Set(steps)];
 R={w:steps[0],mode:'quest',steps,i:0,total:steps.length,firstTry:0,attempts:0,locked:false,q:null,last:null,counted:0,basket:new Set(),result:null,
  lv:Object.fromEntries(ws.map(w=>[w,p.skill[w]])),qs:Object.fromEntries(ws.map(w=>[w,[]]))};
 nextQ(true);
}
function finishQuest(){
 const p=P();
 Object.keys(R.qs).forEach(w=>{const l=R.qs[w][1]||R.qs[w][0];if(l){let v=l.ok?l.lv:l.lv-1;if(p.band<=2)v=Math.min(v,START[p.band][w]);p.skill[w]=clamp(v,LVMIN[w],LVMAX[w]);}p.recent[w]=[];});
 p.quest=true;save();sfx('win');
 story({st:'cheer',text:SPECIAL.quest_done,btn:'Play my first game!',act:'firstRound',w2:R.steps[0],btn2:'See all the worlds',act2:'mapGo',say:true,sid:'quest_done',w:'home'});
}

/* ---- rounds ---- */
function startRound(w){
 const p=P();if(!p)return go('home');
 if(!p.seen[w]){p.seen[w]=1;save();return story({w,st:'wave',costume:WORLDS[w].costume,text:STORY[w].intro,btn:'Let us go!',act:'storyRound',say:true,sid:'story_'+w+'_intro',friend:WORLD_FRIEND[w]});}
 startTeach(w);
}
function beginRound(w){
 const p=P(),miss=p.lastMiss[w]||null;
 R={w,mode:'round',i:0,total:5,firstTry:0,attempts:0,locked:false,q:null,last:null,counted:0,basket:new Set(),result:null,memWant:miss,hidden:false,peeked:false};
 if(miss){delete p.lastMiss[w];save();}
 nextQ(true);
}
function nextQ(first){
 gen++;
 if(!first)R.i++;
 if(R.i>=R.total)return R.mode==='teach'?finishTeach():R.mode==='quest'?finishQuest():R.mode==='probe'?finishProbe():R.mode==='mission'?finishMission():R.mode==='review'?finishReview():R.mode==='check'?finishCheck():finishRound();
 const lim=DB.settings.breakMin;
 if((R.mode==='round'||R.mode==='mission')&&lim&&playMs>=lim*60000){playMs=0;return go('break');}
 if(R.steps&&R.mode!=='round'){const stp=R.steps[R.i];if(typeof stp==='string')R.w=stp;else{R.w=stp.w;R.forceL=stp.L;R.avoid=stp.t||null;}}
 if(!first)sfx('page');
 R.q=genQ();R.attempts=0;R.locked=false;R.counted=0;R.basket=new Set();R.hidden=R.q.type==='flash';R.peeked=false;R.peeks=0;R.patient=0;R.nudged=0;R.qt=Date.now();
 go('play');
}
function rec(ok){
 if(R.mode==='teach')return;
 logToday(ok);
 if(R.mode==='probe'){const w=R.w;R.qs[w].push({lv:R.lv[w],ok});R.lv[w]=clamp(R.lv[w]+(ok?1:-1),LVMIN[w],LVMAX[w]);save();return;}
 if(R.mode==='quest'){const w=R.w;R.qs[w].push({lv:R.lv[w],ok});R.lv[w]=clamp(R.lv[w]+(ok?1:-1),LVMIN[w],LVMAX[w]);save();return;}
 const p=P(),w=R.w,st=p.stats[w];st.a++;if(ok)st.c++;
 try{learnRec(ok);}catch(e){}
 if(R.mode==='review'||R.mode==='check'||R.forceL!=null){save();return;}
 const lv0=p.skill[w];
 const r=p.recent[w];r.push(ok?1:0);if(r.length>6)r.shift();
 const wrong3=r.slice(-3).filter(x=>!x).length,right5=r.slice(-5).reduce((a,b)=>a+b,0);
 if(r.length>=3&&wrong3>=2&&p.skill[w]>LVMIN[w]){p.skill[w]--;p.recent[w]=[];}
 else if(r.length>=5&&right5>=4&&p.skill[w]<LVMAX[w]){p.skill[w]++;p.recent[w]=[];}
 if(p.skill[w]!==lv0){onLevelChange(w,lv0,p.skill[w]);if(p.skill[w]>lv0)R.lvUp=true;}
 save();
}
function finishRound(){
 const p=P(),w=R.w,ft=R.firstTry,stars=ft>=4?3:ft>=2?2:1,before=stickerCount(p.stars[w]);
 p.stars[w]+=stars;
 const gb=p.gems[w],cb=caveUnlocked(p);p.gems[w]=Math.min(gb+1,30);
 const lantern=gb<GEMS&&p.gems[w]>=GEMS,ca=caveUnlocked(p);
 R.result={stars,newStickers:WORLDS[w].stickers.slice(before,stickerCount(p.stars[w])),lantern,cave:ca>cb?ca:0};
 if(lantern&&festivalReady(p)){p.festival=true;R.finale=true;}
 save();sfx(lantern?'lantern':'gem');go('end');
}
function success(btn){
 gen++;R.locked=true;const ok=R.attempts===0;if(ok)R.firstTry++;rec(ok);
 const p=P();
 sfx('ok');sfx(WFOLEY[R.w]||'sparkle');setG('cheer',1600);{const sv=$('#gin svg');if(sv)sv.classList.add('hop');}if(btn){btn.classList.add('right');sparkle(btn);flyTo(btn,'.dots i.c','⭐');}
 R.streak=(R.streak||0)+(ok?1:0);Music.setLayer(Math.min(2,Math.floor(R.streak/2)));
 let m;
 if(R.q.fix){m=SPECIAL.thanks_fix;say(m,'thanks_fix');p.taught++;save();}
 else if(R.q.fact){m='Yes! '+R.q.fact;say(m,R.q.fid||('wf_'+R.q.lv+'_'+String(R.q.idx+1).padStart(2,'0')));if(R.q.type==='xplore')addJournal(R.q);}
 else{const i=rnd(0,PRAISE.length-1);m=PRAISE[i];say(m,idx('praise',i));if(i===0)sfx('roar');}
 if(R.lvUp){R.lvUp=false;m+=' '+SPECIAL.level_up;bigCheer(2);}else if(R.streak>=5&&R.streak%5===0){bigCheer(2);say(SPECIAL.streak,'streak');}else if(ok)bigCheer(1);
 msg('🎉 '+m);try{if(ok&&navigator.vibrate&&!noMotion())navigator.vibrate(12);}catch(e){}
 const sd=singCorrect();later(()=>nextQ(),Math.max(R.q.fact?3600:1700,sd+800));
}
function hintText(q){
 const seq=(s,c)=>Array.from({length:c},(_,i)=>s*(i+1)).join(', ');
 if(q.type==='skip')return `Count by ${q.step}s: ${q.terms.slice(0,q.blank).join(', ')}, and then?`;
 if(q.type==='mulx')return `Count by ${q.b}s: ${seq(q.b,3)}... until you reach ${q.p}.`;
 return `Count by ${q.b}s, ${q.a} times: ${seq(q.b,Math.min(3,q.a-1))}...`;
}
function hint(delay){
 const q=R.q,sc=$('#scene');if(!sc)return 0;
 {const h3=hint3(q,delay);if(h3!=null)return h3;}
 if(NEWTYPES.has(q.type)){later(()=>{setG('think',2200);if(q.type==='spell'){const t=q.tiles.find(x=>!x.used&&x.c===q.word[q.pos]);const b=t&&document.querySelector(`.tile-b[data-i="${t.i}"]`);if(b)b.classList.add('glow');say('Say the word slowly. What sound comes next?');}else if(q.type==='readpic')say(q.sent,'rp_'+String(q.idx+1).padStart(2,'0'));else sayQ();},delay);return delay+2200;}
 if(q.type==='skip'||q.type==='mulx'||(q.type==='mul'&&!q.vis)){const t=hintText(q);later(()=>{msg(t);say(t);setG('think',2800);},delay);return delay+3000;}
 if(q.type==='bond'){later(()=>{const el=[...sc.querySelectorAll('.tfc:not(.on)')];setG('think');el.forEach((e,i)=>later(()=>{e.classList.add('glow');say(String(i+1),'n_'+(i+1));sfx('tap');},i*650));later(()=>{el.forEach(x=>x.classList.remove('glow'));setG('happy');},el.length*650+400);},delay);return delay+q.ans*650+500;}
 if(q.type==='flash'){
  later(()=>{R.hidden=false;R.peeked=true;R.peeks=9;sc.innerHTML=sceneHTML(q);const els=[...sc.querySelectorAll('.item')];setG('think');say(SPECIAL.hint_count,'hint_count');
   els.forEach((e,i)=>later(()=>{els.forEach(x=>x.classList.remove('glow'));e.classList.add('glow');say(String(i+1),'n_'+(i+1));sfx('tap');},1200+i*650));
   later(()=>{els.forEach(x=>x.classList.remove('glow'));setG('happy');},1200+els.length*650+400);},delay);
  return delay+1200+q.n*650+500;
 }
 if((q.type==='add'||q.type==='sub')&&R.attempts>=2&&q.ans<=20){
  later(()=>{sc.insertAdjacentHTML('beforeend',numberLine(q));setG('think');say(SPECIAL.hint_line,'hint_line');},delay);
  const steps=q.type==='add'?Array.from({length:q.b},(_,i)=>q.a+i+1):Array.from({length:q.take},(_,i)=>q.start-i-1);
  steps.forEach((n,i)=>later(()=>{const t=sc.querySelector(`.nt[data-n="${n}"]`);if(t){t.classList.add('hop');}say(String(n),'n_'+n);sfx('tap');},delay+1800+i*700));
  const end=delay+1800+steps.length*700+500;later(()=>setG('happy'),end);return end;
 }
 let groups;
 if(q.type==='pick2')groups=[...sc.querySelectorAll('.grp')].map(g=>[...g.querySelectorAll('.item')]);
 else groups=[[...sc.querySelectorAll(q.type==='sub'||q.type==='sub2'?'.item:not(.leaving)':q.type==='give'?'.basket .item':'.item')]];
 later(()=>setG('think'),delay);
 let t=delay;
 groups.forEach(els=>{
  els.forEach(e=>{e.classList.remove('glow');delete e.dataset.n;});
  els.forEach((e,i)=>{const at=t+i*650;later(()=>{els.forEach(x=>x.classList.remove('glow'));e.classList.add('glow');const v=e.dataset.val||String(i+1);e.dataset.n=v;say(v,'n_'+v);sfxNum(i+1);},at);});
  t+=els.length*650+500;
 });
 later(()=>{sc.querySelectorAll('.glow').forEach(x=>x.classList.remove('glow'));setG('happy');},t);
 return t;
}
function ansLabel(q,spoken){
 if(q.type==='pick2')return 'that one';
 const a=q.ans;
 if(typeof a==='string'){
  if(/^\d+\/\d+$/.test(a)){const [k,n]=a.split('/').map(Number);return fw(k,n);}   /* fractions */
  if(q.type==='psound'||q.type==='pfind'||q.type==='pword')return spoken?(PSND[a]||a):a;
  if(/^[A-Za-z]$/.test(a))return spoken?(LETNAME[a.toUpperCase()]||a):a;               /* letters */
  if(/[A-Za-z0-9]/.test(a))return spoken?a.replace(/:/g,' '):a;                          /* words, times */
  return 'this one';                                                                    /* pictures */
 }
 return a;
}
function onAnswer(v,btn){
 if(R.locked)return;
 const q=R.q,p=P();
 if(v===String(q.ans)){success(btn);return;}
 R.attempts++;R.streak=0;Music.setLayer(0);btn.disabled=true;btn.classList.add('miss');sfx('oops');setG('oops');
 const key=diagnose(q,v);if(R.mode==='round'||R.mode==='mission'){p.errs[key]=(p.errs[key]||0)+1;}
 if(R.attempts>=2){
  R.locked=true;rec(false);if(R.mode==='round'){p.lastMiss[R.w]=q.type;}save();
  document.querySelectorAll('.ans-btn,.grp').forEach(b=>{if(b.dataset.v===String(q.ans))b.classList.add('right');});
  const t=`It is ${ansLabel(q)}! Let us keep going.`;msg(t);say(`It is ${ansLabel(q,true)}! Let us keep going.`);const d=hint(2200);later(()=>nextQ(),d+1200);
 }else{
  let t;
  if(key!=='other'&&DIAG[key]){t=DIAG[key];say(t,'diag_'+key);}
  else{const i=rnd(0,RETRY.length-1);t=RETRY[i];say(t,idx('retry',i));}
  msg(t);save();hint(Math.min(4500,1700+t.length*55));
 }
}
function handleObj(el){
 const q=R.q;if(R.locked)return;
 if(q.type==='count'){
  if(el.dataset.n)return;
  R.counted++;el.dataset.n=R.counted;reactTo(el);sfxNum(R.counted);say(String(R.counted),'n_'+R.counted);
 }else if(q.type==='give'){
  reactTo(el);const i=+el.dataset.i;if(R.basket.has(i))R.basket.delete(i);else R.basket.add(i);
  $('#scene').innerHTML=sceneHTML(q);sfxNum(R.basket.size);say(String(R.basket.size),'n_'+R.basket.size);
 }
}
function giveDone(){
 const q=R.q;if(R.locked)return;
 if(R.basket.size===q.n){success(null);return;}
 R.attempts++;sfx('oops');setG('oops');
 if(R.attempts>=2){
  R.locked=true;rec(false);const p=P();if(R.mode!=='quest'&&R.mode!=='probe'){p.lastMiss[R.w]='give';save();}R.basket=new Set([...Array(q.n).keys()]);$('#scene').innerHTML=sceneHTML(q);
  const t=`Look, that is ${q.n}! Let us keep going.`;msg(t);say(t);const d=hint(2000);later(()=>nextQ(),d+1200);
 }else{const t='Almost! Let us count the basket together.';msg(t);say(t);hint(2200);}
}
function confirmable(key,fn){if(armed===key){armed=null;fn();save();render();}else{armed=key;render();}}
function singNow(k){
 const box=$('#sl_'+k);if(!box)return;Music.stop();
 const dur=60/SONGS[k].bpm*1900;
 Music.song(k,i=>{const ls=[...box.querySelectorAll(':scope>span')];ls.forEach((s,j)=>{s.classList.toggle('on',j===i);s.querySelectorAll('i').forEach(w=>w.classList.remove('w'));});
  const ws=ls[i]?[...ls[i].querySelectorAll('i')]:[];ws.forEach((w,x)=>setTimeout(()=>w.classList.add('w'),dur*x/ws.length));},()=>{box.querySelectorAll('span').forEach(s=>s.classList.remove('on'));box.querySelectorAll('i').forEach(w=>w.classList.remove('w'));Music.set('home');});
}

/* ---- events ---- */
document.addEventListener('pointerdown',e=>{ctx();{const mf=musicFor();if(mf)Music.set(mf);}lookAt(e.clientX,e.clientY);},{passive:true});
document.addEventListener('pointermove',e=>{if(e.pointerType!=='touch'||e.buttons)lookAt(e.clientX,e.clientY);},{passive:true});
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-act]');if(!el||el.disabled)return;
 const a=el.dataset.act,d=el.dataset;
 if(cornerAct(a,el,d))return;
 if(extrasAct(a,el,d))return;
 if(act3(a,el,d))return;
 switch(a){
  case 'pick':DB.last=d.id;save();afterPick(P());break;
  case 'home':go('home');break;
  case 'map':
   if(screen==='end'&&R&&R.finale){R.finale=false;story({w:'home',st:'cheer',text:FINALE,btn:'Hooray!',act:'mapGo',say:true,sid:'story_finale'});}
   else go('map');break;
  case 'mapGo':go('map');break;
  case 'stickers':go('stickers');break;
  case 'cave':go('cave');break;
  case 'songs':go('songs');break;
  case 'song':singNow(d.k);break;
  case 'newPlayer':newGate('newProfile');go('gate');break;
  case 'grownups':newGate('parent');go('gate');break;
  case 'gateGo':{const v=parseInt(($('#gate-in')||{}).value,10);
   if(v===G.a*G.b){if(G.next==='newProfile')F={name:'',avatar:AVATARS[0],band:1};go(G.next);}
   else{newGate(G.next);G.err=true;render();}break;}
  case 'av':F.avatar=d.v;render();break;
  case 'band':F.band=+d.v;render();break;
  case 'saveNew':{
   const name=(F.name||'').trim().slice(0,12)||('Player '+(DB.profiles.length+1));
   const p=Object.assign({id:'p'+Date.now().toString(36)+rnd(0,999),name,avatar:F.avatar,band:F.band},blankProfile(F.band));
   extraProfile(p);DB.profiles.push(p);DB.last=p.id;save();playMs=0;H={taps:0};welcomeOrHatch();break;}
  case 'egg':H.taps++;sfx(H.taps>=3?'hatch':'crack');if(H.taps>=3)say(SPECIAL.ginny_hello,'ginny_hello');render();break;
  case 'hatchGo':{magicStart();break;}
  case 'storyGo':{const s=ST;if(s.act==='storyRound')startTeach(s.w);else if(s.act==='questStart')startQuest();else if(s.act==='firstRound')startRound(s.w2);else go('map');break;}
  case 'storyGo2':{const s=ST,p=P();if(s.act2==='questSkip'){p.quest=true;save();go('map');}else go('map');break;}
  case 'questAgain':{DB.last=d.id;const p=P();p.quest=false;save();questIntro();break;}
  case 'world':startRound(d.w);break;
  case 'again':beginRound(R.w);break;
  case 'ans':case 'grp':onAnswer(d.v,el);break;
  case 'obj':handleObj(el);break;
  case 'done':giveDone();break;
  case 'peek':if(R&&R.q&&R.q.type==='flash'&&R.hidden&&R.peeks<2&&!R.locked){R.peeks++;R.peeked=R.peeks>=2;R.hidden=false;const sc=$('#scene');if(sc)sc.innerHTML=sceneHTML(R.q);say(SPECIAL.peek,'peek');later(()=>{R.hidden=true;const s=$('#scene');if(s)s.innerHTML=sceneHTML(R.q);},2200);}break;
  case 'vtest':say('Hello! I am Ginny. Let us count together: one, two, three!');break;
  case 'say':sayQ();break;
  case 'ginny':{sfx('giggle');const i=rnd(1,4);say(SPECIAL['giggle_'+i],'giggle_'+i);const sv=el.querySelector('svg');if(sv){sv.classList.remove('hop');void sv.getBoundingClientRect();sv.classList.add('hop');}break;}
  case 'help':if(!R.locked)hint(0);break;
  case 'breakEnd':nextQ(true);break;
  case 'tab':ptab=d.t;armed=null;render();break;
  case 'tgSound':DB.settings.sound=!DB.settings.sound;save();render();break;
  case 'tgSpeak':DB.settings.speak=!DB.settings.speak;if(!DB.settings.speak)stopSay();save();render();break;
  case 'tgMusic':DB.settings.music=!DB.settings.music;if(!DB.settings.music)Music.stop();save();render();break;
  case 'tgAll':DB.settings.allWorlds=!DB.settings.allWorlds;save();render();break;
  case 'tgCalm':DB.settings.calm=!DB.settings.calm;save();render();break;
  case 'reset':confirmable('reset:'+d.id,()=>{const p=DB.profiles.find(x=>x.id===d.id);if(p)Object.assign(p,blankProfile(p.band),{hatched:true,quest:false});});break;
  case 'del':confirmable('del:'+d.id,()=>{DB.profiles=DB.profiles.filter(x=>x.id!==d.id);if(DB.last===d.id)DB.last=null;});break;
  case 'tile':{const q=R.q;if(R.locked||!q||q.type!=='spell')break;const t=q.tiles.find(x=>x.i===+d.i);if(!t||t.used)break;
   if(t.c===q.word[q.pos]){t.used=true;q.pos++;sfx('tap');say(LETNAME[t.c]||t.c,'l_'+t.c);$('#scene').innerHTML=sceneHTML(q);if(q.pos>=q.word.length){R.locked=true;success(null);}}
   else{R.attempts++;sfx('oops');setG('oops');el.classList.add('miss');later(()=>el.classList.remove('miss'),500);msg(R.attempts>=3?'Look, this one glows! Tap it.':'Almost! Say the word slowly.');
    if(R.attempts>=3){const ok=document.querySelector(`.tile-b[data-i="${(q.tiles.find(x=>!x.used&&x.c===q.word[q.pos])||{}).i}"]`);if(ok)ok.classList.add('glow');}}
   break;}
  case 'wipe':confirmable('wipe',()=>{DB=defaults();mem=null;try{localStorage.removeItem(KEY);}catch(x){}});break;
 }
});
document.addEventListener('input',e=>{if(e.target.id==='nick'&&F)F.name=e.target.value;});
document.addEventListener('change',e=>{if(e.target.id==='voiceSel'){DB.settings.vname=e.target.value;initVoice();save();say('Hello! I am Ginny!');return;}
 if(e.target.id==='vstyleSel'){DB.settings.vstyle=e.target.value;save();say('Hello! I am Ginny!');return;}
 if(e.target.dataset&&e.target.dataset.age){const p=DB.profiles.find(x=>x.id===e.target.dataset.age);if(p){p.band=+e.target.value;save();render();}return;}
 if(e.target.id==='festSel'){DB.settings.fest=e.target.value;save();render();return;}
 if(e.target.id==='breakSel'){DB.settings.breakMin=+e.target.value;save();}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='gate-in'){const b=document.querySelector('[data-act=gateGo]');if(b)b.click();}});
if(location.hash==='#qa'){window.__lh=()=>LH;window.__txt=()=>({PRAISE,RETRY,STEMS,SPECIAL,SONGS,FRIENDS,BOOKS,ARCS});window.__hg=()=>HG;window.__snap=snapKey;window.__sl=()=>SLI;window.__sd=slDue;window.__la=n=>{lastAct=Date.now()-n*1000;};window.__vf=(b,w)=>!!vwFind(b,w);window.__bs=(id,stage)=>{bookStart(id);if(stage){BK.stage=stage;render();}};window.__wel=()=>WELI;window.__sc=()=>SCI;window.__vx=()=>({VOCAB,MOVEP,BOOKS:BOOKS.map(b=>({id:b.id,text:b.pages.map(p=>p[0]).join(' ')})),PG:Object.keys(PG)});window.__fp=(w,a)=>{startProbe(w);R.qs[w]=a.map((ok,i)=>({lv:R.lv[w]+i,ok}));finishProbe();};window.__ptab=s=>{ptab=s;};window.__fm=()=>{startMission();finishMission();};window.__today=today;window.__rt=()=>({RTV,RTP,GREET,GI});window.__tw=()=>twistOf();window.__txt2=()=>({TWISTS,BTRIP,PCARDS,DOORS,GIFT_ST,GIFT_DEC,GIFT_WB,PICNIC,SEEDS,SPECIAL:Object.fromEntries(Object.entries(SPECIAL).filter(([k])=>/^(rt_|mi_|tw_|bt_)/.test(k)))});window.__quirk=()=>{const o=ginRect();if(!o)return 0;['sneeze','hiccup','rumble','yawn','peek'].forEach(k=>QUIRKS[k](o));return document.querySelectorAll('.qfx').length;};window.__rset=o=>{R=o;};window.__tstart=w=>startTeach(w);window.__qa=()=>({q:R&&R.q,screen});window.__mk=(w,L,b)=>makeQ(w,L,b);window.__start=b=>START[b];window.__clip=v=>{CLIP_PACK=!!v;};window.__say=(t,id)=>say(t,id);window.__audio=()=>curAudio?{paused:curAudio.paused,t:curAudio.currentTime}:null;window.__R=()=>R;window.__go=(s)=>go(s);window.__db=()=>DB;window.__save=()=>save();window.__mk2=(w,L,b)=>makeQ(w,L,b);window.__chk=(q,wrong)=>{R=R||{hidden:false,peeks:0,basket:new Set()};return{prompt:promptOf(q),parts:partsOf(q),scene:sceneHTML(q),ans:answersHTML(q),diag:diagnose(q,wrong),hint:null};};window.__quest=()=>startQuest();window.__ans=()=>{const a=document.querySelector('.ans-btn[data-v="'+R.q.ans+'"]');if(a)a.click();else onAnswer(String(R.q.ans),{disabled:0,classList:{add(){}}});};window.__fix=p=>fixProfile(p);window.__learn=()=>({sr:P().sr,mast:P().mast,pg:P().pg});window.__vis=(b)=>{const p={band:b,gems:Object.fromEntries(WIDS.map(w=>[w,0])),stars:Object.fromEntries(WIDS.map(w=>[w,0]))};const o=DB.settings.allWorlds;DB.settings.allWorlds=false;const v=visWorlds(p);DB.settings.allWorlds=o;return v;};}
render();
