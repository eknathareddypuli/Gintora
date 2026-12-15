/* ===== 24-v9.js : parent welcome in a minute, instant magic, season and weather, game feel, story vocabulary, three-way phonics, gentle play limit ===== */
const VDISP={argu:'argue',berr:'berries',petal:'petals',acorn:'acorns',careful:'careful',leap:'leap',flap:'flap',glow:'glow',lamp:'lamps',shoot:'shoot',blanket:'blanket',give:'give',smile:'smile',log:'log',close:'close',sharing:'sharing',float:'float'};
const vwName=v=>VDISP[v[0]]||v[0];
const p9=()=>{const p=P();if(p){p.pt=p.pt||{d:'',ms:0};p.sky=p.sky||{d:'',w:''};p.msc=p.msc||{};p.vocab=p.vocab||{};}return p;};
const wait9=(fn,ms)=>setTimeout(fn,ms);
/* ---------- 1. a grown-up welcome in about a minute ---------- */
let WELI={step:2},SCI={g:'',l:0,m:0,t:0,open:false,len:0},MGI={n:0};
const welBadge=n=>DB.settings.welcomed?'':`<p class="welb" role="status">Step ${n} of 3 · about a minute</p>`;
function welcomeOrHatch(){if(DB.settings.welcomed)return go('hatch');WELI={step:2};go('wel');}
function viewWel(){
 const st=DB.settings,vr=st.vrate||1,dm=st.dayMin==null?20:st.dayMin;
 if(WELI.step===2)return `<section class="screen"><div class="card">${welBadge(2)}<h2>How should Ginny sound?</h2><p class="small">Tap one to hear it. You can change this later in Settings.</p>
 <div class="row" role="radiogroup" aria-label="Voice speed">${[['slow','🐢 Calm',.85],['normal','🙂 Normal',1],['lively','🐇 Lively',1.1]].map(([k,l,v])=>`<button class="btn ${Math.abs(vr-v)<.01?'sel':''}" role="radio" aria-checked="${Math.abs(vr-v)<.01}" data-act="welVoice" data-v="${v}">${l}</button>`).join('')}</div>
 <h2 style="margin-top:18px">Daily play goal</h2><p class="small">Ginny gently suggests a rest when it is reached. Nothing ever locks, and your child never sees a clock.</p>
 <div class="row" role="radiogroup" aria-label="Daily play goal">${[[0,'Off'],[15,'15 min'],[20,'20 min'],[30,'30 min']].map(([v,l])=>`<button class="btn ${dm===v?'sel':''}" role="radio" aria-checked="${dm===v}" data-act="welMin" data-v="${v}">${l}</button>`).join('')}</div></div>
 <div class="row"><button class="btn primary" data-act="welNext">Next ➡️</button></div></section>`;
 return `<section class="screen center"><div class="card">${welBadge(3)}<h2>Our promise to you</h2>
 <ul class="promise"><li>🚫 No ads, ever</li><li>🕵️ No tracking and no data sold</li><li>📵 Works offline. Nothing leaves this device</li><li>👪 Only you can change settings or make payments</li><li>💛 Calm play: no pressure and no clock shown to your child</li></ul>
 <button class="btn primary big-btn" data-act="welGo">Hand to your child 🐉</button><button class="btn ghost" data-act="welBack">⬅️ Back</button></div></section>`;
}
/* ---------- 2. instant magic: sparkles to pop within ten seconds of meeting Ginny, and stars on the home screen ---------- */
const MGPOS=[[18,22],[72,16],[44,48],[20,70],[76,66]];
function magicStart(){MGI={n:0};go('magic');}
function viewMagic(){
 return `<section class="screen center"><div class="card magic">${gin('wave','lg')}<p class="big2" id="mgt">Tap the sparkles!</p><div class="mgfield" aria-label="Sparkles to tap">${MGPOS.map((p,i)=>`<button class="mgs" data-act="magicTap" data-i="${i}" style="left:${p[0]}%;top:${p[1]}%" aria-label="Sparkle ${i+1}">✨</button>`).join('')}</div><button class="btn ghost" data-act="magicSkip">Skip</button></div></section>`;
}
function magicEnd(){const p=P();p.hatched=true;save();questIntro();}
const homeStars=()=>`<div class="hstars" aria-label="Tap a star">${[0,1,2].map(i=>`<button class="hst h${i}" data-act="homeStar" data-i="${i}" aria-label="Star ${i+1}">⭐</button>`).join('')}</div>`;
/* ---------- 3. season and weather, from the device date and the child's own eyes ---------- */
function seasonNow(){const d=new Date();return seasonOf(d.getMonth(),DB.settings.region||'n');}
function skyOf(p){p9();return p.sky.d===today()?p.sky.w:'';}
function skyCard(p){
 p9();const s=SEASONS[seasonNow()],w=skyOf(p),W=WEATHER[w];
 return `<div class="card skycard" data-season="${seasonNow()}"><div class="skyh"><span class="skye" aria-hidden="true">${s.e}</span><b>${s.n}</b></div>
 ${W?`<p class="small skyl">${W.e} ${esc(W.line)}</p>${W.book?`<button class="btn small" data-act="skyBook" data-b="${W.book}">📖 ${esc(BOOKS.find(b=>b.id===W.book).t)}</button>`:''}`
 :`<p class="small skyl">${esc(SPECIAL.sky_ask)}</p><div class="skyrow" role="group" aria-label="Weather outside">${Object.entries(WEATHER).map(([k,x])=>`<button class="btn wxb" data-act="skyPick" data-w="${k}" aria-label="${x.n}">${x.e}</button>`).join('')}</div>`}</div>`;
}
let wxLayer=null;
function applySky(){
 const b=document.body,p=P();Object.keys(WEATHER).forEach(k=>b.classList.remove('wx-'+k));b.dataset.season=seasonNow();
 const show=p&&['map','home'].includes(screen)&&!noMotion();let w=p?skyOf(p):'';
 if(wxLayer){wxLayer.remove();wxLayer=null;}
 if(!show)return;
 if(w)b.classList.add('wx-'+w);
 const list=(w&&WEATHER[w]?WEATHER[w].amb:SEASONS[seasonNow()].amb);
 const L=document.createElement('div');L.className='wxl';L.setAttribute('aria-hidden','true');
 for(let i=0;i<7;i++){const s=document.createElement('i');s.textContent=list[i%list.length];s.style.cssText=`left:${6+i*13}%;animation-delay:${-i*2.1}s;animation-duration:${11+(i%3)*3}s;font-size:${18+(i%3)*6}px`;L.appendChild(s);}
 document.body.appendChild(L);wxLayer=L;
}
/* ---------- 4. game feel: one musical key, a soft ripple, and a sooner sleepy Ginny ---------- */
const PENTA=[0,2,4,7,9];
function snapKey(f){if(f<180||f>3200)return f;const m=12*Math.log2(f/261.63),oct=Math.floor(m/12),r=m-12*oct;let best=0,bd=99;PENTA.concat([12]).forEach(s=>{const d=Math.abs(s-r);if(d<bd){bd=d;best=s;}});return 261.63*Math.pow(2,(12*oct+best)/12);}
document.addEventListener('pointerdown',e=>{
 if(noMotion())return;const t=e.target.closest&&e.target.closest('.btn,.world,.item,.opt,.ans-btn,.tile');if(!t||t.disabled)return;
 const r=document.createElement('i');r.className='rp';r.style.left=e.clientX+'px';r.style.top=e.clientY+'px';document.body.appendChild(r);setTimeout(()=>r.remove(),520);},{passive:true});
/* ---------- 5. story vocabulary: three new words per story, with a picture ---------- */
function vocabSay(bid,stem){const v=(VOCAB[bid]||[]).find(x=>x[0]===stem);if(!v)return;const el=document.querySelector(`[data-vw="${stem}"]`);if(el){el.classList.add('on');setTimeout(()=>el.classList.remove('on'),900);}
 const p=p9();p.vocab[bid+'_'+stem]=1;save();sayParts([[vwName(v),null],[v[2],'vw_'+bid+'_'+stem]]);toast9(`${v[1]} ${vwName(v)}: ${v[2]}`);}
function toast9(t){const o=document.querySelector('.vtoast');if(o)o.remove();const d=document.createElement('div');d.className='vtoast';d.setAttribute('role','status');d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),4200);}
function vocabCard(b){
 const l=VOCAB[b.id];if(!l)return '';const p=p9(),n=Object.keys(p.vocab).length;
 return `<div class="card vocab"><h3>📚 New words</h3><div class="vwrow">${l.map(v=>`<button class="btn vwchip" data-act="vwSay" data-b="${b.id}" data-w="${v[0]}"><span aria-hidden="true">${v[1]}</span> ${vwName(v)}</button>`).join('')}</div><p class="small">Tap a word to hear what it means.${n?` You know ${n} story word${n>1?'s':''}!`:''}</p></div>`;
}
/* ---------- 6. every sound three ways: listen, move, trace ---------- */
function circuitCard(g){
 if(SCI.g!==g)SCI={g,l:0,m:0,t:0,open:false,len:0};const p=p9(),n=p.msc[g]||0;
 return `<div class="card circuit"><h3>Learn <b>${g}</b> three ways${n?` <small>· done ${n}×</small>`:''}</h3>
 <div class="row"><button class="btn ${SCI.l?'sel':''}" data-act="scL" aria-pressed="${!!SCI.l}">👂 Listen</button><button class="btn ${SCI.m?'sel':''}" data-act="scM" aria-pressed="${!!SCI.m}">🕺 Move</button><button class="btn ${SCI.t?'sel':''}" data-act="scT" aria-pressed="${!!SCI.t}">✍️ Trace</button></div>
 ${SCI.m?`<p class="mvline"><span class="mvemo" aria-hidden="true">${PG[g][1]}</span> ${esc(MOVEP[g])}</p>`:''}
 ${SCI.open?`<div class="tcw"><canvas id="sct" width="300" height="190" aria-label="Trace the sound ${g} with your finger"></canvas><button class="btn primary" data-act="scDone">✔️ Done</button></div>`:''}</div>`;
}
function setupSct(){
 const cv=$('#sct');if(!cv)return;const x=cv.getContext('2d');x.clearRect(0,0,300,190);
 x.font='bold 150px "Trebuchet MS",system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle='rgba(47,181,155,.28)';x.fillText(SCI.g,150,100,270);
 x.setLineDash([2,10]);x.lineWidth=3;x.strokeStyle='rgba(47,181,155,.7)';x.strokeText(SCI.g,150,100,270);x.setLineDash([]);
 let down=false,lx=0,ly=0;SCI.len=0;
 const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*300/r.width,(e.clientY-r.top)*190/r.height];};
 cv.onpointerdown=e=>{down=true;[lx,ly]=pos(e);try{cv.setPointerCapture(e.pointerId);}catch(_){}};
 cv.onpointermove=e=>{if(!down)return;const[px,py]=pos(e);x.strokeStyle='#ff7b5c';x.lineWidth=14;x.lineCap='round';x.beginPath();x.moveTo(lx,ly);x.lineTo(px,py);x.stroke();SCI.len+=Math.hypot(px-lx,py-ly);lx=px;ly=py;if(!noMotion()&&Date.now()-lastTrail>70){lastTrail=Date.now();trailSpark(e.clientX,e.clientY);}};
 cv.onpointerup=cv.onpointercancel=()=>{down=false;};
}
function scCheck(){
 if(SCI.l&&SCI.m&&SCI.t&&!SCI.done){SCI.done=1;const p=p9();p.msc[SCI.g]=(p.msc[SCI.g]||0)+1;save();sfx('win');say(SPECIAL.sc_done,'sc_done');toast9('✨ Sound learned three ways!');}
}
/* ---------- 7. a gentle play goal: Ginny suggests rest at a natural stopping place, never a lock ---------- */
const SLI={until:0};
const PLAYSCR=['play','book','trace','paint','memory','maze','tale','bridge','corner','quiet','qp','theatre','show','move','mv','studio','album','house','know','acts','rtn','phon','lib'];
setInterval(()=>{const p=P();if(!p||document.hidden||!PLAYSCR.includes(screen))return;p9();if(p.pt.d!==today()){p.pt={d:today(),ms:0};}p.pt.ms+=1000;if(p.pt.ms%15000===0)save();},1000);
function slDue(){
 const p=P(),m=DB.settings.dayMin==null?20:DB.settings.dayMin;if(!p||!m||!DB.profiles.length)return false;
 if(['bed','sleep','calm','stop','hatch','magic','wel'].includes(screen)||(typeof BED!=='undefined'&&BED.on))return false;
 p9();if(p.pt.d!==today())return false;return p.pt.ms>=m*60000&&Date.now()>SLI.until;
}
function viewStop(){
 return `<section class="screen center"><div class="card stopc">${gin('happy','lg',null,{costume:'nightcap'})}<h2>${esc(SPECIAL.stop_title)}</h2><p class="big2">${esc(SPECIAL.stop_say)}</p>
 <button class="btn primary big-btn" data-act="stopBye">😴 Rest for now</button><button class="btn" data-act="stopBed">🌙 A bedtime story</button><button class="btn ghost" data-act="stopMore">➕ One more little go</button></div></section>`;
}
/* ---------- wellbeing and sky settings for grown-ups ---------- */
function wellCard(){
 const st=DB.settings,p=P(),m=st.dayMin==null?20:st.dayMin,vr=st.vrate||1,mins=p&&p9().pt.d===today()?Math.round(p.pt.ms/60000):0;
 return `<div class="card wellc"><h3>Play, voice and sky</h3>
 <label class="lbl" for="dayMinSel">Daily play goal (a gentle rest suggestion, never a lock)</label><select id="dayMinSel">${[[0,'Off'],[15,'15 minutes'],[20,'20 minutes'],[30,'30 minutes'],[45,'45 minutes']].map(([v,l])=>`<option value="${v}" ${m===v?'selected':''}>${l}</option>`).join('')}</select>
 <p class="small">${p?`${esc(p.name)} has played about ${mins} minute${mins===1?'':'s'} today.`:''}</p>
 <label class="lbl" for="vrateSel">Ginny's voice speed</label><select id="vrateSel">${[[.85,'Calm'],[1,'Normal'],[1.1,'Lively']].map(([v,l])=>`<option value="${v}" ${Math.abs(vr-v)<.01?'selected':''}>${l}</option>`).join('')}</select>
 <label class="lbl" for="regionSel">Seasons where you live</label><select id="regionSel">${[['n','Four seasons, north of the equator'],['s','Four seasons, south of the equator'],['t','Tropics: rainy, hot and cool seasons']].map(([v,l])=>`<option value="${v}" ${(st.region||'n')===v?'selected':''}>${l}</option>`).join('')}</select>
 <p class="small">Seasons use only the date on this device. Weather is whatever your child sees out of the window and taps. No location, no internet.</p></div>`;
}
document.addEventListener('change',e=>{const t=e.target,st=DB.settings;
 if(t.id==='dayMinSel'){st.dayMin=+t.value;save();}
 else if(t.id==='vrateSel'){st.vrate=+t.value;save();applyA11y();say('Hello! I am Ginny!');}
 else if(t.id==='regionSel'){st.region=t.value;save();}});
/* ---------- actions ---------- */
function act7(a,el,d){
 const p=P();
 switch(a){
  case 'welVoice':DB.settings.vrate=+d.v;save();applyA11y();render();say('Hello! I am Ginny!');return true;
  case 'welMin':DB.settings.dayMin=+d.v;save();render();return true;
  case 'welNext':WELI.step=3;render();return true;
  case 'welBack':WELI.step=2;render();return true;
  case 'welGo':DB.settings.welcomed=true;save();sfx('pop');say(SPECIAL.wel_hand,'wel_hand');H={taps:0};go('hatch');return true;
  case 'magicTap':{if(el.dataset.done)return true;el.dataset.done='1';el.classList.add('pop');MGI.n++;sfxNum(MGI.n);const r=el.getBoundingClientRect();tapBurst(r.left+r.width/2,r.top+r.height/2);
   if(MGI.n>=MGPOS.length){const t=$('#mgt');if(t)t.textContent='You made magic! ✨';sfx('win');say(SPECIAL.magic_done,'magic_done');const g=gen;setTimeout(()=>{if(g===gen)magicEnd();},1500);}return true;}
  case 'magicSkip':magicEnd();return true;
  case 'homeStar':{const i=+d.i;sfxNum(i*2+1);const r=el.getBoundingClientRect();tapBurst(r.left+r.width/2,r.top+r.height/2);el.classList.add('pop');setTimeout(()=>el.classList.remove('pop'),600);const s=document.querySelector('.ginny');if(s){s.classList.add('hop');setTimeout(()=>s.classList.remove('hop'),600);}return true;}
  case 'skyPick':{p9();p.sky={d:today(),w:d.w};save();sfx('chime');say(WEATHER[d.w].line,'wx_'+d.w);render();return true;}
  case 'skyBook':bookStart(d.b);return true;
  case 'vwSay':vocabSay(d.b,d.w);return true;
  case 'scL':SCI.l=1;sayParts([[PSND[SCI.g],'ps_'+SCI.g],[PG[SCI.g][2],'w_'+PG[SCI.g][2]]]);scCheck();render();return true;
  case 'scM':SCI.m=1;say(MOVEP[SCI.g],'mp_'+SCI.g);scCheck();render();return true;
  case 'scT':SCI.open=!SCI.open;render();return true;
  case 'scDone':if(SCI.len<90){msg9('Try drawing the shape with your finger first. ✍️');return true;}SCI.t=1;SCI.open=false;sfx('ok');scCheck();render();return true;
  case 'stopBye':say(SPECIAL.stop_bye,'stop_bye');SLI.until=0;go('home');return true;
  case 'stopBed':go('bed');return true;
  case 'stopMore':SLI.until=Date.now()+10*60000;say(SPECIAL.stop_more,'stop_more');go('map');return true;
 }
 return act8(a,el,d);
}
function msg9(t){toast9(t);}
V3.wel=viewWel;V3.magic=viewMagic;V3.stop=viewStop;
function afterV9(){
 applySky();
 if(screen==='phon'&&SCI.open)setupSct();
 if(screen==='magic')later(()=>{const t=$('#mgt');if(t&&MGI.n<MGPOS.length)t.textContent='Tap the sparkles!';},10);
}
