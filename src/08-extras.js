/* ===== 08-extras.js : daily mission, learning path, Calm Corner, wardrobe, seasons, ambient scenes, sparkles ===== */
/* ---- daily mission: three short games from three different kinds of learning, picked from today's date (no streaks, nothing to lose) ---- */
const SUBJ={garden:'math',ocean:'math',space:'math',trail:'math',bakery:'math',bonds:'math',hop:'math',market:'math',clock:'math',meadow:'words',pond:'words',tales:'words',puzzle:'think',little:'think',feel:'heart',wonder:'world'};
const STAMPS=['🌟','🌈','🦄','🐉','🚀','🌻','🐠','🦋','🎈','🍓','🐼','🦊','🪁','🍀','🐢','🎨','🧁','🪐','🐝','🌙','🦁','🐙','🍉','🎵'];
const hashS=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;};
const seeded=n=>{let s=n||1;return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};};
function missionPlan(p){
 const vis=visWorlds(p);
 if(p.mplan&&p.mplan.d===today()&&p.mplan.ws.every(w=>vis.includes(w)))return p.mplan.ws;
 const rr=seeded(hashS(today()+p.id)),by={};
 vis.forEach(w=>{(by[SUBJ[w]]=by[SUBJ[w]]||[]).push(w);});
 let subs=Object.keys(by).sort();
 for(let i=subs.length-1;i>0;i--){const j=Math.floor(rr()*(i+1));[subs[i],subs[j]]=[subs[j],subs[i]];}
 subs=subs.slice(0,3);
 if(p.band>=2&&by.math&&!subs.includes('math'))subs[2]='math';
 const ws=subs.map(sb=>{const l=by[sb].slice().sort((a,b)=>p.stats[a].a-p.stats[b].a||a.localeCompare(b));return l[Math.floor(rr()*Math.min(2,l.length))];});
 p.mplan={d:today(),ws};save();return ws;
}
const missionDone=p=>!!(p.mission&&p.mission.d===today());
function missionCard(p){
 const ws=missionPlan(p),done=missionDone(p);
 return `<div class="card mission ${done?'done':''}"><div class="mhead"><b>🗓️ Today's mission</b><small>${p.stamps} stamp${p.stamps===1?'':'s'}</small></div><div class="small twl">Today: ${twistLabel()}</div>
 <div class="mrow">${ws.map(w=>`<span class="mw ${WORLDS[w].cls}" role="img" aria-label="${WORLDS[w].name}">${WORLDS[w].emoji}</span>`).join('<span class="mplus">+</span>')}</div>
 <div class="small">About 5 minutes: ${ws.map(w=>WORLDS[w].name).join(', ')}</div>
 <button class="btn primary" data-act="mission">${done?'✅ Done today · play for fun':'▶️ Start mission'}</button></div>`;
}
function startMission(){
 const p=P(),ws=missionPlan(p),steps=ws.flatMap(w=>[w,w,w]);
 R={w:steps[0],mode:'mission',steps,i:0,total:steps.length,firstTry:0,attempts:0,locked:false,q:null,last:null,counted:0,basket:new Set(),result:null,memWant:null,hidden:false,peeked:false,streak:0,bonus:missionDone(p)};
 {const tw=twistOf();story({w:'home',st:'wave',text:SPECIAL['mi_'+tw.id],btn:'Start!',act:'missionStart',say:true,sid:'mi_'+tw.id});}
}
const festivalReady=p=>{const v=visWorlds(p),lit=v.filter(x=>p.gems[x]>=GEMS).length;return !p.festival&&lit>=Math.min(5,v.length);};
function finishMission(){
 const p=P(),ws=[...new Set(R.steps)],lit=[];let txt;
 if(R.bonus){txt='Bonus mission complete! Practice makes dragons strong.';sfx('win');}
 else{
  ws.forEach(w=>{const gb=p.gems[w];p.gems[w]=Math.min(gb+1,30);if(gb<GEMS&&p.gems[w]>=GEMS)lit.push(w);});
  p.mission={d:today(),w:ws};p.stamps++;
  txt=SPECIAL.mission_done+' You earned a stamp and a gem in '+ws.map(w=>WORLDS[w].name).join(', ')+'.'+(lit.length?' You lit the '+lit.map(w=>WORLDS[w].name).join(' and ')+' lantern!':'');
  sfx(lit.length?'lantern':'win');
 }
 const fin=lit.length>0&&festivalReady(p);if(fin)p.festival=true;
 save();
 story({w:'home',st:'cheer',text:txt,btn:fin?'Hooray!':R.bonus?'Back to worlds':'Next',act:fin?'missionFin':R.bonus?'mapGo':'twistPage',say:true});
}
function stampsCard(p){
 return `<div class="card"><h3>🗓️ Mission stamps: ${p.stamps}</h3><div class="stk-row">${p.stamps?Array.from({length:Math.min(p.stamps,24)},(_,i)=>`<span class="stk">${STAMPS[i%STAMPS.length]}</span>`).join(''):'<small>Finish a daily mission to earn your first stamp.</small>'}</div></div>`;
}
/* ---- learning path ---- */
function viewPath(){
 const p=P();let done=0,total=0;
 const rows=visWorlds(p).map(w=>{const W=WORLDS[w],cur=p.skill[w],ms=[];
  for(let l=LVMIN[w];l<=LVMAX[w];l++){if(!MILE[w][l])continue;const st=l<cur?'done':l===cur?'now':'next';total++;if(st==='done')done++;
   ms.push(`<li class="ms ${st}"><span class="mi" aria-hidden="true">${st==='done'?'✅':st==='now'?'📍':'🔒'}</span><span>You can <b>${MILE[w][l]}</b>${st==='now'?' <small>· working on it</small>':''}</span></li>`);}
  return `<div class="card pathw"><h3>${W.emoji} ${W.name}</h3><ol class="trail2">${ms.join('')}</ol></div>`;}).join('');
 return `<section class="screen"><header class="bar"><button class="btn" data-act="map">⬅️ Worlds</button><h2>My learning path</h2></header>${gin('happy','md')}
 <div class="card pill pathsum">⭐ ${done} of ${total} goals reached</div>${rows}<p class="small" style="text-align:center">Goals are reached by playing. There is no hurry!</p></section>`;
}
function goals(p){
 const l=visWorlds(p).filter(w=>p.stats[w].a>0).sort((a,b)=>p.stats[b].a-p.stats[a].a).slice(0,3).filter(w=>MILE[w][p.skill[w]]);
 return l.length?`<div class="notice"><b>Working towards</b><ul>${l.map(w=>`<li>${WORLDS[w].emoji} ${esc(WORLDS[w].name)}: can ${esc(MILE[w][p.skill[w]])}</li>`).join('')}</ul></div>`:'';
}
/* ---- Calm Corner: five slow breaths with Ginny, lullaby music, soft night colours ---- */
let CALMS={phase:'idle',n:0};
function viewCalm(){
 const c=CALMS;
 return `<section class="screen center calms"><header class="bar"><button class="btn" data-act="calmEnd" aria-label="Back to worlds">⬅️</button><h2>Calm Corner</h2><span style="width:56px"></span></header>
 <div class="breathbox">${gin('happy','md','calm-g',{costume:'nightcap',keep:true})}<div class="breath ${c.phase==='in'?'in':''}" id="breath" role="img" aria-label="Breathing circle that grows and shrinks"></div></div>
 <p class="bigmsg" id="bmsg" aria-live="polite">${c.phase==='done'?'Sweet dreams 🌙':c.phase==='idle'?'Let us breathe together.':'Breathe in…'}</p>
 ${c.phase==='in'?'':`<button class="btn primary big-btn" data-act="calmGo">${c.phase==='done'?'🌙 Breathe again':'🫧 Start'}</button>`}
 <p class="small lite">Five slow breaths. In through the nose, out through the mouth.</p></section>`;
}
function calmCycle(){
 const b=$('#breath'),m=$('#bmsg');if(!b||!m)return;
 if(CALMS.n>=5){CALMS.phase='done';say(SPECIAL.calm_done,'calm_done');sfx('chime');render();return;}
 CALMS.n++;b.className='breath in';m.textContent='Breathe in… '+CALMS.n+' of 5';if(CALMS.n<=2)say(SPECIAL.calm_in,'calm_in');
 later(()=>{b.className='breath out';m.textContent='…and breathe out';if(CALMS.n<=2)say(SPECIAL.calm_out,'calm_out');later(calmCycle,6000);},4000);
}
/* ---- wardrobe ---- */
function wardrobeHTML(p){
 const cur=p.wear||'auto';
 return `<h3 style="text-align:center">Ginny's wardrobe</h3><div class="ward"><button class="btn ${cur==='auto'?'sel':''}" data-act="wear" data-v="auto" aria-label="Wear what suits each world">✨ Auto</button>${COSTUMES.map(c=>costumeUnlocked(p,c)?`<button class="btn ${cur===c[0]?'sel':''}" data-act="wear" data-v="${c[0]}" aria-label="${c[2]}">${c[3]}</button>`:`<button class="btn" disabled aria-label="Locked. Find a gem in ${WORLDS[c[1]].name} to unlock">❔</button>`).join('')}</div><p class="small" style="text-align:center">Hats are earned by finding a gem in each world. They can't be bought.</p>`;
}
/* ---- seasons ---- */
function curFest(){
 const v=DB.settings.fest||'auto';if(v==='off')return null;
 const d=new Date(),k=v==='auto'?SEASON_AUTO(d.getMonth()+1,d.getDate()):v;return k?FESTS[k]:null;
}
const festBanner=()=>{const f=curFest();return f?`<div class="festb" role="img" aria-label="${f.g}">${f.e[0]} ${f.g} ${f.e[1]}</div>`:'';};
/* ---- ambient scenes: tiny things drift past in the background of each world (hidden in Calm mode) ---- */
const AMB={
 garden:['swim','🦋','🐝','🌼'],ocean:['swim','🐟','🐠','🫧','🐙'],space:['twinkle','⭐','✨','🛸','🌙'],trail:['swim','🦅','☁️','🏔️'],bakery:['float','🥐','✨','🧁'],
 meadow:['swim','🦋','🐝','🔤'],puzzle:['float','🧩','🔷','⭐'],little:['swim','🦋','🐞','🐾'],feel:['float','🌸','💛','🦋'],pond:['swim','🦆','🪷','💧'],wonder:['twinkle','🔭','⭐','🪐'],
 tales:['twinkle','✨','🌙','📖'],bonds:['float','🧁','🍓','✨'],hop:['swim','🐸','🦋','🪷'],clock:['swim','🚂','☁️','🚉'],market:['float','🎈','🍎','🍌'],home:['swim','☁️','🦋','🐦'],map:['swim','☁️','🦋','🐦'],night:['twinkle','⭐','🌙','✨']};
function updateAmb(th){
 const el=$('#amb');if(!el)return;
 const f=(th==='home'||th==='map')?curFest():null,a=AMB[th];
 if(!a&&!f){el.innerHTML='';return;}
 const kind=f?'fall':a[0],list=f?f.e:a.slice(1),n=kind==='swim'?4:7;
 el.className='amb '+kind;
 el.innerHTML=Array.from({length:n},(_,i)=>`<span style="--x:${(i*137%90)+4}%;--y:${(i*53%70)+10}%;--d:${14+(i*5)%11}s;--dl:${-(i*3.1)}s">${list[i%list.length]}</span>`).join('');
}
/* ---- sparkle burst and flying star ---- */
function sparkle(el){
 if(DB.settings.calm||!el)return;const r=el.getBoundingClientRect();if(!r.width)return;
 for(let i=0;i<7;i++){const s=document.createElement('span'),a=Math.PI*2*i/7;s.className='spk';s.textContent=pick(['✨','⭐','💫']);s.style.left=(r.left+r.width/2)+'px';s.style.top=(r.top+r.height/2)+'px';
  s.style.setProperty('--dx',Math.round(Math.cos(a)*64)+'px');s.style.setProperty('--dy',Math.round(Math.sin(a)*64)+'px');document.body.appendChild(s);setTimeout(()=>s.remove(),900);}
}
function flyTo(from,sel,emoji){
 if(DB.settings.calm||!from)return;const to=document.querySelector(sel);if(!to)return;
 const a=from.getBoundingClientRect(),b=to.getBoundingClientRect();if(!a.width||!b.width)return;
 const s=document.createElement('span');s.className='fly';s.textContent=emoji;s.style.left=(a.left+a.width/2)+'px';s.style.top=(a.top+a.height/2)+'px';
 s.style.setProperty('--tx',Math.round(b.left+b.width/2-a.left-a.width/2)+'px');s.style.setProperty('--ty',Math.round(b.top+b.height/2-a.top-a.height/2)+'px');
 document.body.appendChild(s);setTimeout(()=>s.remove(),1000);
}
/* ---- actions ---- */
function extrasAct(a,el,d){
 const p=P();
 switch(a){
  case 'path':go('path');return true;
  case 'mission':if(p)startMission();return true;
  case 'calm':CALMS={phase:'idle',n:0};go('calm');return true;
  case 'calmGo':CALMS={phase:'in',n:0};render();calmCycle();return true;
  case 'calmEnd':go('map');return true;
  case 'wear':if(p){p.wear=d.v;save();render();}return true;
  case 'snd':{sfx('pop');say(LETSND[d.c],'ls_'+d.c);return true;}
  case 'storyGo':
   if(ST&&ST.act==='missionStart'){nextQ(true);return true;}
   if(ST&&['twistPage','twistGo','nestGo'].includes(ST.act)){act5(ST.act,el,d);return true;}
   if(ST&&ST.act==='knowGo'){act6('knowGo',el,d);return true;}
   if(ST&&ST.act==='songw'){act4('songw',el,{k:ST.k});return true;}
   if(ST&&ST.act==='missionFin'){story({w:'home',st:'cheer',text:FINALE,btn:'Hooray!',act:(R&&!R.bonus)?'twistPage':'mapGo',say:true,sid:'story_finale'});return true;}
   return false;
 }
 return false;
}
