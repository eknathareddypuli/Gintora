/* ===== 14-polish.js : recurring friends, songs by skill, tap feedback, letter and number personalities, Ginny's reactions, living backgrounds ===== */
/* ---- friends: five original companions, each tied to a part of learning ---- */
const FSTK='stroke="#2a2745" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
function friendSVG(id){
 const eye=(x,y,r=6)=>`<g class="fr-blink"><circle cx="${x}" cy="${y}" r="${r}" fill="#2a2745"/><circle cx="${x-2}" cy="${y-2}" r="${r/3}" fill="#fff"/></g>`;
 const A={
 hoot:`<ellipse cx="60" cy="72" rx="38" ry="40" fill="#b98a5e" ${FSTK}/><ellipse cx="60" cy="84" rx="24" ry="26" fill="#f3dfc0"/><path d="M30 44 L26 20 L48 36Z M90 44 L94 20 L72 36Z" fill="#b98a5e" ${FSTK}/><circle cx="45" cy="56" r="15" fill="#fff" ${FSTK}/><circle cx="75" cy="56" r="15" fill="#fff" ${FSTK}/>${eye(47,57,7)}${eye(73,57,7)}<path d="M54 68 L66 68 L60 80Z" fill="#ffb347" ${FSTK}/><ellipse cx="24" cy="80" rx="10" ry="22" fill="#9b6f45" ${FSTK}/><ellipse cx="96" cy="80" rx="10" ry="22" fill="#9b6f45" ${FSTK}/><path d="M46 110 l-4 6 M52 112 l0 6 M68 112 l0 6 M74 110 l4 6" ${FSTK} fill="none"/>`,
 fenn:`<path d="M92 96 C122 90 124 60 104 54 C106 74 96 82 84 84Z" fill="#f08a3c" ${FSTK}/><path d="M26 56 L24 18 L52 40Z M94 56 L96 18 L68 40Z" fill="#f08a3c" ${FSTK}/><ellipse cx="60" cy="70" rx="40" ry="34" fill="#f08a3c" ${FSTK}/><path d="M24 76 Q40 108 60 100 Q80 108 96 76 Q80 84 60 84 Q40 84 24 76Z" fill="#fff4e6"/>${eye(44,64)}${eye(76,64)}<ellipse cx="60" cy="82" rx="6" ry="4.5" fill="#2a2745"/><path d="M52 90 Q60 96 68 90" fill="none" ${FSTK}/><path d="M30 46 L30 28 L42 40Z M90 46 L90 28 L78 40Z" fill="#ffd9ae"/>`,
 tilly:`<ellipse cx="58" cy="78" rx="44" ry="32" fill="#5db36f" ${FSTK}/><path d="M34 70 L50 62 L68 62 L84 70 M50 62 L46 86 M68 62 L72 86 M34 70 L46 86 L72 86 L84 70 M46 86 L40 98 M72 86 L78 98" fill="none" stroke="#2f7d44" stroke-width="3" stroke-linejoin="round"/><ellipse cx="34" cy="106" rx="12" ry="8" fill="#8fd08e" ${FSTK}/><ellipse cx="82" cy="106" rx="12" ry="8" fill="#8fd08e" ${FSTK}/><circle cx="102" cy="68" r="15" fill="#8fd08e" ${FSTK}/>${eye(106,64,4.5)}<path d="M100 74 Q106 78 112 72" fill="none" ${FSTK}/><circle cx="98" cy="72" r="3" fill="#ff9db4" opacity=".7"/>`,
 mira:`<path d="M92 100 Q116 96 110 70 Q108 62 100 66" fill="none" stroke="#ff9db4" stroke-width="5" stroke-linecap="round"/><circle cx="34" cy="38" r="19" fill="#b9bfcf" ${FSTK}/><circle cx="86" cy="38" r="19" fill="#b9bfcf" ${FSTK}/><circle cx="34" cy="38" r="10" fill="#ffb3c7"/><circle cx="86" cy="38" r="10" fill="#ffb3c7"/><ellipse cx="60" cy="76" rx="36" ry="34" fill="#b9bfcf" ${FSTK}/><ellipse cx="60" cy="90" rx="22" ry="18" fill="#f4f1ee"/>${eye(46,70)}${eye(74,70)}<ellipse cx="60" cy="82" rx="5" ry="3.8" fill="#ff7b9c" ${FSTK}/><path d="M50 90 Q60 98 70 90" fill="none" ${FSTK}/><path d="M34 82 L12 78 M34 88 L12 92 M86 82 L108 78 M86 88 L108 92" stroke="#2a2745" stroke-width="2" fill="none" stroke-linecap="round"/>`,
 zip:`<ellipse class="fr-wing" cx="36" cy="54" rx="22" ry="12" transform="rotate(-24 36 54)" fill="#dff3ff" stroke="#9cc8e6" stroke-width="3"/><ellipse class="fr-wing" cx="84" cy="54" rx="22" ry="12" transform="rotate(24 84 54)" fill="#dff3ff" stroke="#9cc8e6" stroke-width="3"/><circle class="fr-glow" cx="60" cy="88" r="28" fill="#ffe066" opacity=".35"/><ellipse cx="60" cy="58" rx="17" ry="28" fill="#4b4a6e" ${FSTK}/><circle cx="60" cy="90" r="17" fill="#ffe066" ${FSTK}/><circle cx="60" cy="30" r="14" fill="#6a6990" ${FSTK}/>${eye(54,29,4)}${eye(66,29,4)}<path d="M54 36 Q60 41 66 36" fill="none" ${FSTK}/><path d="M54 18 Q48 6 40 8 M66 18 Q72 6 80 8" fill="none" ${FSTK}/>`};
 const f=FRIENDS.find(x=>x.id===id);
 return `<svg class="fr fr-${id}" viewBox="0 0 120 124" role="img" aria-label="${f?f.name:''} the ${f?f.sp:''}">${A[id]||''}</svg>`;
}
const friendOf=id=>FRIENDS.find(f=>f.id===id);
function friendCameo(id,kind){
 const f=friendOf(id);if(!f)return '';
 return `<button class="fcam" data-act="fpeek" data-id="${id}" aria-label="Hear ${f.name}">${friendSVG(id)}<span class="bubble sm">${esc(SPECIAL['fr_'+id+'_'+kind])}</span></button>`;
}
const knownFriends=p=>FRIENDS.filter(f=>f.w.some(w=>p.seen[w]||p.gems[w]>0));
function friendPeekHTML(p){
 const kn=knownFriends(p);if(!kn.length)return '';
 const f=kn[hashS(today())%kn.length];
 return `<div class="peekrow"><button class="fcam peek" data-act="fpeek" data-id="${f.id}" aria-label="Say hello to ${f.name}">${friendSVG(f.id)}<span class="bubble sm"><b>${f.name}</b> is here! <small>${f.tag}</small></span></button></div>`;
}
/* ---- songs for every skill ---- */
const songsFor=w=>Object.entries(SONGS).filter(([k,s])=>s.w&&s.w.includes(w));
function songBtn(w){const s=songsFor(w)[0];return s?`<button class="btn" data-act="songw" data-k="${s[0]}">🎵 ${esc(s[1].title)}</button>`:'';}
function viewSongs(){
 const p=P(),vis=visWorlds(p),ents=Object.entries(SONGS),mine=ents.filter(([k,s])=>!s.w||s.w.some(w=>vis.includes(w)||w==='bed')),rest=ents.filter(e=>!mine.includes(e));
 const card=([k,s])=>`<div class="card song" id="sg_${k}"><h3>${s.emoji} ${s.title} <small>${(s.w||[]).map(w=>WORLDS[w]?WORLDS[w].emoji:'🌙').join(' ')}</small></h3><div class="slines" id="sl_${k}">${s.lines.map((l,i)=>`<span data-i="${i}">${esc(l).split(' ').map(w=>`<i>${esc(w)}</i>`).join(' ')}</span>`).join('')}</div><button class="btn primary" data-act="song" data-k="${k}">▶️ Sing with Ginny</button></div>`;
 return `<section class="screen"><header class="bar"><button class="btn" data-act="map">⬅️ Worlds</button><h2>Songs</h2></header>${gin('happy','md')}
 ${mine.map(card).join('')}${rest.length?`<h3 class="grp-h">🎵 Songs for older worlds</h3>${rest.map(card).join('')}`:''}
 <p class="small" style="text-align:center">Tap play, then sing and count along.</p></section>`;
}
/* ---- tap feedback: every tap answers at once with a squish and a tiny burst ---- */
const TAPSEL='.world,.hubt,.stop,.book,.item,.ans-btn,.tile-b,.gchip,.tk,.bigletter,.lt,.phbig,.bl,.bigdigits span,.numrow span,.fr-peek,.fcam';
function tapBurst(x,y){
 if(noMotion())return;
 for(let i=0;i<5;i++){const s=document.createElement('i');s.className='tb';const a=Math.PI*2*i/5+Math.random()*.6;s.style.cssText=`left:${x}px;top:${y}px;--dx:${Math.round(Math.cos(a)*26)}px;--dy:${Math.round(Math.sin(a)*26)}px`;document.body.appendChild(s);setTimeout(()=>s.remove(),480);}
}
function persOf(t){
 const el=t.matches('.gchip')?t.querySelector('b'):t;if(!el)return null;
 const txt=(el.textContent||'').trim();let k=null;
 if(/^[A-Za-z]$/.test(txt))k=txt.toUpperCase();else if(/^\d+$/.test(txt))k=txt.slice(-1);else if(/^[A-Za-z]{2}$/.test(txt))k=txt[0].toUpperCase();
 return k!=null&&PERS[k]?[el,PERS[k]]:null;
}
function persPlay(t){const r=persOf(t);if(!r||noMotion())return;const [el,a]=r;el.classList.remove('p-'+a);void el.offsetWidth;el.classList.add('p-'+a);setTimeout(()=>el.classList.remove('p-'+a),900);}
document.addEventListener('pointerdown',e=>{
 const t=e.target.closest&&e.target.closest(TAPSEL);if(!t||t.disabled)return;
 tapBurst(e.clientX,e.clientY);persPlay(t);
},{passive:true});
/* ---- Ginny reacts to what the child does: she looks at it and points ---- */
function reactTo(el){
 if(!el||!el.getBoundingClientRect)return;const r=el.getBoundingClientRect();if(!r.width)return;
 const cx=r.left+r.width/2,cy=r.top+r.height/2;lookAt(cx,cy);
 const g=$('#gin');if(!g)return;g.classList.toggle('pt-l',cx<window.innerWidth/2);setG('point',900);
}
/* ---- living backgrounds: hills drift, a sun or moon follows the clock, weather is a gentle choice ---- */
const FX_FULL=['home','map','cave','album','lib','phon','journal','track','songs','stickers','path','road','corner','cert','nest'];
const FX_LIGHT=['play','end','story','book','studio','hatch','hg','hgEnd'];
let lastWx=null;
function ensureFx(){
 if(document.getElementById('bgfx'))return;
 const d=document.createElement('div');d.id='bgfx';d.setAttribute('aria-hidden','true');
 d.innerHTML='<div class="sunmoon"></div><div class="cloud c1">☁️</div><div class="cloud c2">☁️</div><div class="cloud c3">☁️</div><div class="hills h3"></div><div class="hills h2"></div><div class="hills h1"></div><div id="wx"></div>';
 document.body.insertBefore(d,$('#app'));
 const t=document.createElement('div');t.id='tod';t.setAttribute('aria-hidden','true');document.body.insertBefore(t,$('#app'));
 const f=document.createElement('div');f.setAttribute('aria-hidden','true');f.style.cssText='position:absolute;width:0;height:0;overflow:hidden';f.innerHTML='<svg width="0" height="0"><filter id="wob" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.2"/></filter></svg>';document.body.insertBefore(f,$('#app'));
}
const todOf=h=>h>=5&&h<8?'morning':h>=8&&h<17?'day':h>=17&&h<19.5?'evening':'night';
function updateTod(){
 ensureFx();const n=new Date(),h=n.getHours()+n.getMinutes()/60,t=todOf(h);document.body.dataset.tod=t;
 const sm=document.querySelector('#bgfx .sunmoon');if(!sm)return;
 const night=t==='night',u=night?((h>=19.5?h-19.5:h+4.5)/9.5):clamp((h-5)/14,0,1);
 sm.textContent=night?'🌙':'☀️';sm.style.left=(8+u*76)+'%';sm.style.top=(26-22*Math.sin(Math.PI*u))+'vh';
}
const WXE={petals:['🌸','🌺'],leaves:['🍃','🍂'],snow:['❄️','✨'],rain:['💧']};
function setWeather(){
 const w=DB.settings.weather||'clouds';document.body.dataset.wx=w;
 if(lastWx===w)return;lastWx=w;const box=$('#wx');if(!box)return;
 const e=WXE[w];box.innerHTML=e?Array.from({length:w==='rain'?22:14},(_,i)=>`<span style="--x:${(i*137)%97}%;--d:${(w==='rain'?1.4:7)+(i*1.7)%5}s;--dl:${-(i*0.9)}s">${e[i%e.length]}</span>`).join(''):'';
}
let lastScr=null;
function afterPolish(){
 updateTod();setWeather();afterFeel2();afterTeach();afterHG();
 if(lastScr!==screen){lastScr=screen;const s=document.querySelector('#app>.screen');if(s&&!noMotion()){s.classList.add('enter');setTimeout(()=>s.classList.remove('enter'),450);}}
 document.body.dataset.fx=FX_FULL.includes(screen)?'full':(FX_LIGHT.includes(screen)&&!(screen==='book'&&BK.bed))?'light':'off';
 if(screen==='play'||screen==='map'){const l=document.querySelector('.bigletter,.phbig,.bigdigits span:first-child');if(l&&screen==='play')setTimeout(()=>persPlay(l),500);}
 if(screen==='hatch'){const eg=$('.egg');if(eg)eg.classList.add('hint');}
}
setInterval(updateTod,60000);
/* a patient Ginny leans in when the child seems stuck */
setInterval(()=>{if(screen==='play'&&R&&R.patient){const g=document.querySelector('#gin .ginny');if(g)g.classList.add('lean');}},1500);
/* ---- actions ---- */
function act4(a,el,d){
 switch(a){
  case 'road':go('road');return true;
  case 'teachSkip':{const p=P();if(R&&R.mode==='teach'){p.tc[R.w]=1;save();beginRound(R.w);}return true;}
  case 'hgStart':hgStart();return true;
  case 'hgJudge':hgJudge(d.v);return true;
  case 'hgPick':hgPick(d.v,el);return true;
  case 'hgNext':hgNext();return true;
  case 'arcsay':arcSay();return true;
  case 'doInstall':doInstall();return true;
  case 'swUpdate':swUpdate();return true;
  case 'fpeek':{const f=friendOf(d.id);if(!f)return true;sfx('giggle');say(SPECIAL['fr_'+f.id+'_tap'],'fr_'+f.id+'_tap');const sv=el.querySelector('svg');if(sv){sv.classList.remove('hoppy');void sv.getBoundingClientRect();sv.classList.add('hoppy');}return true;}
  case 'songw':{const k=d.k;go('songs');later(()=>{const c=document.getElementById('sg_'+k);if(c)c.scrollIntoView({block:'center'});singNow(k);},450);return true;}
 }
 return act5(a,el,d);
}
document.addEventListener('change',e=>{if(e.target.id==='wxSel'){DB.settings.weather=e.target.value;save();lastWx=null;setWeather();}});
