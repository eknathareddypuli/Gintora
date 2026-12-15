/* ===== 12-house.js : Ginny's Home (earned items, rooms, friends), growth stages and the evolution cutscene ===== */
function curStage(){const p=P();if(!p)return 0;const g=totalGems(p);let s=0;STAGES.forEach((x,i)=>{if(g>=x.g)s=i;});return s;}
/* extra details on Ginny as she grows: belly star, golden spikes, golden glow with a gem */
function stageSVG(g,hasCostume){
 let r='';
 if(g>=1)r+='<path class="stg-star" d="M100 148 l4.5 9 10 1.4 -7.2 7 1.8 9.9 -9.1 -4.7 -9.1 4.7 1.8 -9.9 -7.2 -7 10 -1.4Z" fill="#ffd36b" stroke="#e0a93a" stroke-width="1.6" stroke-linejoin="round"/>';
 if(g>=2&&!hasCostume)r+='<path d="M72 44 L76 24 L88 38Z M128 44 L124 24 L112 38Z M84 38 L88 16 L98 34Z M116 38 L112 16 L102 34Z" fill="#ffd36b" stroke="#e0a93a" stroke-width="2.4" stroke-linejoin="round"/>';
 if(g>=3&&!hasCostume)r+='<path d="M100 52 l6 8 -6 8 -6 -8Z" fill="#7be0ff" stroke="#2a8cb0" stroke-width="2"/>';
 return r;
}
const AURA='<defs><radialGradient id="auraG"><stop offset="0" stop-color="#fff2b0" stop-opacity=".9"/><stop offset="1" stop-color="#ffd36b" stop-opacity="0"/></radialGradient></defs><circle class="aura" cx="100" cy="120" r="104" fill="url(#auraG)"/>';
function itemUnlocked(p,it){
 const r=it[2];
 if(r.g!=null)return totalGems(p)>=r.g;if(r.w)return p.gems[r.w]>0||p.stars[r.w]>0;if(r.s!=null)return p.stamps>=r.s;
 if(r.b!=null)return Object.keys(p.books).length>=r.b;if(r.j!=null)return p.journal.length>=r.j;if(r.a!=null)return myArt().length>=r.a;return false;
}
const itemHow=it=>{const r=it[2];return r.g!=null?`${r.g} gems`:r.w?`a gem in ${WORLDS[r.w].name}`:r.s!=null?`${r.s} mission stamps`:r.b!=null?`read ${r.b} books`:r.j!=null?`${r.j} Explorer facts`:r.a!=null?'save a picture':'';};
function houseInit(p){
 const h=p.house;
 if(!h.init){h.init=1;if(!h.room)h.room='cave';if(!h.items.some(i=>i.k==='@ginny'))h.items.unshift({k:'@ginny',x:50,y:62,s:1.9});
  (p.room||[]).forEach((i,n)=>{if(CAVE[i]&&h.items.length<24)h.items.push({k:CAVE[i][0],x:14+(n%4)*24,y:22+Math.floor(n/4)*24,s:1});});save();}
}
const roomOK=(p,r)=>totalGems(p)>=r.g;
function viewCave(){
 const p=P();houseInit(p);const h=p.house,st=curStage(),open=HOME_ITEMS.filter(it=>itemUnlocked(p,it)),locked=HOME_ITEMS.length-open.length;
 PL.ctx={items:()=>P().house.items,save:()=>save(),max:24,full:()=>msg('Ginny\'s home is full! Remove something to add more.')};
 return `<section class="screen">${'<header class="bar"><button class="btn" data-act="map">⬅️ Worlds</button><h2>Ginny\'s home</h2></header>'}
 <div class="row rooms" role="group" aria-label="Rooms">${ROOMS.map(r=>roomOK(p,r)?`<button class="btn ${h.room===r.id?'sel':''}" data-act="room" data-id="${r.id}">${r.e} ${r.n}</button>`:`<button class="btn" disabled aria-label="Locked. Needs ${r.g} gems">🔒 ${r.g} 💎</button>`).join('')}</div>
 <div class="card drawcard">${placerHTML('plc2',h.items,'',`<div class="room-bg room-${h.room}"></div>`)}</div>${plTools()}
 ${wallHTML()}
 <div class="card stagebar"><b>${STAGES[st].n}</b> <small>${st<STAGES.length-1?`${STAGES[st+1].g-totalGems(p)} more gem${STAGES[st+1].g-totalGems(p)===1?'':'s'} until ${STAGES[st+1].n}`:'The grandest dragon of all!'}</small><button class="btn" data-act="album">📔 Growth album</button></div>
 <div class="tray" role="group" aria-label="Things for Ginny's home">${knownFriends(p).map(f=>`<button class="tk dk" data-act="plAdd" data-k="@fr:${f.id}" aria-label="Add ${f.name}">${friendSVG(f.id)}</button>`).join('')}${p.dragon?`<button class="tk dk" data-act="plAdd" data-k="@dragon" aria-label="Add ${esc(p.dragon.name)}">${dragonSVG(p.dragon,'happy')}</button>`:''}${open.map(it=>`<button class="tk" data-act="plAdd" data-k="${it[0]}" aria-label="Add ${it[1]}">${it[0]}</button>`).join('')}${locked?`<span class="tk lk" aria-label="${locked} more to earn">🔒 ${locked}</span>`:''}</div>
 <p class="small" style="text-align:center">Drag things to move them. Everything here is earned by learning. ${locked?`${locked} more to find!`:'You found them all!'}</p>
 <div class="card">${wardrobeHTML(p)}</div>
 <div class="row"><button class="btn" data-act="stab" data-t="dragon">🐉 Design my dragon</button></div><div class="msg" id="msg" aria-live="polite"></div></section>`;
}
function afterHouse(){if(screen==='cave')bindPlacer('plc2',()=>save());}
/* ---- growth album ---- */
function viewAlbum(){
 const p=P(),g=totalGems(p);
 return `<section class="screen"><header class="bar"><button class="btn" data-act="cave">⬅️ Home</button><h2>Growth album</h2></header>
 <p class="small" style="text-align:center">Ginny grows as you learn. You have ${g} gem${g===1?'':'s'}.</p>
 <div class="album">${STAGES.map((s,i)=>{const ok=g>=s.g;return `<div class="card alb ${ok?'':'lock'}"><div class="albg" aria-hidden="${!ok}">${ginny('happy',{stage:i,costume:''})}</div><h3>${ok?s.n:'???'}</h3><small>${ok?s.t:`Reach ${s.g} gems`}</small>${ok&&i>0?`<button class="btn" data-act="evoplay" data-i="${i}">▶️ Watch again</button>`:''}</div>`;}).join('')}</div></section>`;
}
/* ---- evolution cutscene (about five seconds, tap to skip) ---- */
let EVO={from:0,to:1,back:'map'};
function evoPending(){const p=P();return !!p&&p.hatched&&p.quest&&curStage()>(p.stage||0);}
function startEvo(from,to,back){EVO={from,to,back:back||'map'};go('evo');}
function viewEvo(){
 const calm=DB.settings.calm;
 return `<section class="screen center evo ${calm?'calm-evo':''}"><div class="evo-stage"><div class="evo-glow"></div><div class="evo-old">${ginny('think',{stage:EVO.from,costume:''})}</div><div class="evo-flash"></div><div class="evo-new">${ginny('cheer',{stage:EVO.to,costume:''})}</div></div>
 <p class="bigmsg evo-t1">${SPECIAL.evo_intro}</p><p class="bigmsg evo-t2">${esc(STAGES[EVO.to].n)}!<br><small>${esc(STAGES[EVO.to].t)}</small></p>
 <button class="btn primary big-btn evo-ok" data-act="evoDone">Wow! ✨</button><button class="btn ghost evo-skip" data-act="evoDone">Skip</button></section>`;
}
function afterEvo(){
 if(screen!=='evo')return;sfx('sparkle');say(SPECIAL.evo_intro,'evo_intro');
 later(()=>{sfx('lantern');},2300);later(()=>{say(STAGES[EVO.to].n+'! '+STAGES[EVO.to].t,'evo_'+EVO.to);bigCheer(2);},2700);
}
function evoDone(){const p=P();if(EVO.back==='map'){p.stage=Math.max(p.stage||0,EVO.to);save();}go(EVO.back);}
Object.assign(SPECIAL,{evo_1:STAGES[1].n+'! '+STAGES[1].t,evo_2:STAGES[2].n+'! '+STAGES[2].t,evo_3:STAGES[3].n+'! '+STAGES[3].t});
