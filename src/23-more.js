/* ===== 23-more.js : Show Ginny what you know, routines, kind and brave cards, accessibility, and Ginny growing with the child ===== */
/* ---- Show Ginny what you know: a short skip-ahead check that only ever moves a child up ---- */
function viewKnow(){
 const p=P(),v=visWorlds(p).filter(w=>LVMAX[w]>LVMIN[w]);
 return `<section class="screen"><header class="bar"><button class="btn" data-act="map">⬅️ Worlds</button><h2>Show Ginny</h2></header><div class="gwrap">${gin('wave','md')}<div class="bubble left">${esc(SPECIAL.pr_intro)}</div></div>
 <div class="worlds">${v.map(w=>`<button class="world ${WORLDS[w].cls}" data-act="probeGo" data-w="${w}"><span class="wem" aria-hidden="true">${WORLDS[w].emoji}</span><span class="wtx"><b>${WORLDS[w].name}</b><small>Show Ginny what you know</small></span></button>`).join('')}</div></section>`;
}
function startProbe(w){
 const p=P(),s=clamp(p.skill[w]+1,LVMIN[w],LVMAX[w]),steps=[w,w,w,w];
 R={w,mode:'probe',steps,i:0,total:4,firstTry:0,attempts:0,locked:false,q:null,last:null,counted:0,basket:new Set(),result:null,memWant:null,hidden:false,peeked:false,streak:0,lv:{[w]:s},qs:{[w]:[]}};
 nextQ(true);
}
function finishProbe(){
 const p=P(),w=R.w,qs=R.qs[w],ok=qs.filter(x=>x.ok),best=ok.length?Math.max(...ok.map(x=>x.lv)):p.skill[w],old=p.skill[w];
 const nl=ok.length>=2?clamp(Math.min(best,old+3),LVMIN[w],LVMAX[w]):old;
 p.probe=p.probe||{n:0,up:0};p.probe.n++;
 if(nl>old){p.skill[w]=nl;p.recent[w]=[];p.tc=p.tc||{};p.tc[w]=1;p.probe.up++;}
 save();sfx(nl>old?'win':'gem');
 story({w:'home',st:'cheer',text:nl>old?SPECIAL.pr_up:SPECIAL.pr_same,btn:'Thank you!',act:'knowGo',say:true,sid:nl>old?'pr_up':'pr_same'});
}
/* ---- routines ---- */
const rtnLib=id=>RTN_LIB.find(x=>x[0]===id)||RTN_LIB[0];
const rtnKey=k=>today()+'_'+k;
function viewRoutine(){
 const p=P();
 return `<section class="screen"><header class="bar"><button class="btn" data-act="map">⬅️ Worlds</button><h2>Routines</h2></header>${gin('happy','md')}
 <div class="shows">${[['morning','☀️','Morning routine'],['bedtime','🌙','Bedtime routine']].map(([k,e,n])=>{const d=(p.rt.done[rtnKey(k)]||[]).length,t=p.rt.steps[k].length;return `<button class="card showc" data-act="rtnOpen" data-k="${k}"><span class="rte" aria-hidden="true">${e}</span><span><b>${n}</b><small>${d>=t?'All done today ✅':t+' steps'}</small></span></button>`;}).join('')}</div>
 <div class="row"><button class="btn ghost" data-act="rtnEditGate">👪 Grown-ups: change steps</button></div></section>`;
}
function viewRtn(){
 const p=P(),k=RT.k,steps=p.rt.steps[k],done=p.rt.done[rtnKey(k)]||[];
 return `<section class="screen"><header class="bar"><button class="btn" data-act="routine" aria-label="Back to routines">⬅️</button><h2>${k==='morning'?'☀️ Morning':'🌙 Bedtime'}</h2></header>
 <div class="rtn">${steps.map(id=>{const r=rtnLib(id),d=done.includes(id);return `<button class="rstep ${d?'done':''}" data-act="rtnTick" data-id="${id}" aria-pressed="${d}"><span class="rse" aria-hidden="true">${r[1]}</span><b>${r[2]}</b><span class="rck" aria-hidden="true">${d?'✅':'⚪'}</span></button>`;}).join('')}</div>
 <div class="msg" id="msg" aria-live="polite"></div></section>`;
}
function viewRtnEdit(){
 const p=P();
 return `<section class="screen"><header class="bar"><button class="btn" data-act="routine">⬅️ Back</button><h2>Change steps</h2></header>
 ${['morning','bedtime'].map(k=>`<div class="card"><h3>${k==='morning'?'☀️ Morning':'🌙 Bedtime'}</h3><div class="rchips">${RTN_LIB.map(r=>{const on=p.rt.steps[k].includes(r[0]);return `<button class="btn tg ${on?'sel':''}" data-act="rtnSet" data-k="${k}" data-id="${r[0]}" role="switch" aria-checked="${on}">${r[1]} ${r[2]}</button>`;}).join('')}</div></div>`).join('')}</section>`;
}
let RT={k:'morning'};
/* ---- kind and brave ---- */
function actOf(p){const kind=(p.acts.kb!=null?p.acts.kb:(hashS(today())%2)),arr=ACTS[kind?'kind':'brave'],i=(hashS(today())+p.acts.skip)%arr.length;return {kb:kind?'k':'b',i,text:arr[i],sid:'ac_'+(kind?'k':'b')+'_'+i};}
function viewActs(){
 const p=P(),a=actOf(p),done=p.acts.d[today()];
 return `<section class="screen"><header class="bar"><button class="btn" data-act="map">⬅️ Worlds</button><h2>Kind and brave</h2></header><div class="gwrap">${gin(done?'cheer':'happy','md')}<div class="bubble left">${esc(done?(done[0]==='k'?SPECIAL.ac_done_k:SPECIAL.ac_done_b):SPECIAL.ac_intro)}</div></div>
 <div class="card actcard"><div class="rte" aria-hidden="true">${a.kb==='k'?'💛':'🦁'}</div><p class="actt"><b>${a.kb==='k'?'Something kind':'Something brave'}</b><br>${esc(a.text)}</p>
 <div class="row"><button class="btn primary" data-act="actDone">${done?'⭐ Do another one':'✅ I did it!'}</button><button class="btn" data-act="actSwap">🔄 Another idea</button></div></div>
 <p class="small" style="text-align:center">${p.acts.n?`You have done ${p.acts.n} kind and brave thing${p.acts.n===1?'':'s'}. `:''}Nothing to win, just a good feeling.</p></section>`;
}
/* ---- accessibility and big-kid mode ---- */
const A11=()=>DB.settings.a11y||(DB.settings.a11y={clear:false,big:false,contrast:false,slow:false});
const bigOn=p=>!!p&&(p.big!=null?p.big:p.band>=3);
const _G=GREETS.slice(),_P=PRAISE.slice();
function applyA11y(){
 const a=A11(),b=document.body,p=P(),big=bigOn(p);
 b.classList.toggle('a11y-clear',!!a.clear);b.classList.toggle('a11y-big',!!a.big);b.classList.toggle('a11y-con',!!a.contrast);b.classList.toggle('bigkid',big);
 DB.settings.rateMul=(a.slow?.8:1)*(big?1.06:1)*(DB.settings.vrate||1);
 if(!CLIP_PACK){const g=big?GREETS_BIG:_G,pr=big?PRAISE_BIG:_P;GREETS.length=0;GREETS.push(...g);PRAISE.length=0;PRAISE.push(...pr);}
}
const bigName=n=>bigOn(P())&&BIG_NAMES[n]?BIG_NAMES[n]:n;
function a11yCard(){
 const a=A11(),tg=(k,l,d)=>`<button class="btn tg" role="switch" aria-checked="${!!a[k]}" data-act="a11y" data-k="${k}"><span>${l}</span><b>${a[k]?'ON':'OFF'}</b></button><p class="small">${d}</p>`;
 return `<div class="lbl">Accessibility</div>${tg('clear','Clear reading text','Wider letters, words and lines, in a plain font that is easier to tell apart.')}${tg('big','Large buttons','Bigger tap targets and larger text.')}${tg('contrast','High contrast','Darker text and stronger borders.')}${tg('slow','Slower voice','Ginny speaks about 20% slower.')}<p class="small">Calm mode (above) reduces movement. Everything can be used with a keyboard, and buttons have spoken labels for screen readers.</p>`;
}
/* ---- actions ---- */
function act6(a,el,d){
 const p=P();
 switch(a){
  case 'quiet':go('quiet');return true;
  case 'qpOpen':QP={k:d.k};go('qp');return true;
  case 'qpClear':if(QP.clear)QP.clear();return true;
  case 'theatre':go('theatre');return true;
  case 'thOpen':TH={id:d.id,gen:-1};go('show');return true;
  case 'thPlay':{if(!TH)return true;TH.paused=!TH.paused;const b=$('#thp');if(b){b.textContent=TH.paused?'▶️':'⏸️';b.setAttribute('aria-label',TH.paused?'Play':'Pause');}if(TH.paused)stopSay();else if(TH.pend){TH.pend=false;thScene(TH.i+1);}return true;}
  case 'thNext':if(TH){TH.paused=false;thScene(TH.i+1);}return true;
  case 'thPrev':if(TH){TH.paused=false;thScene(Math.max(0,TH.i-1));}return true;
  case 'move':go('move');return true;
  case 'mvOpen':MVS={id:d.id,i:0,gen:-1};go('mv');return true;
  case 'mvPlay':{if(!MVS)return true;MVS.paused=!MVS.paused;const b=$('#mvp');if(b){b.textContent=MVS.paused?'▶️':'⏸️';b.setAttribute('aria-label',MVS.paused?'Play':'Pause');}if(MVS.paused)stopSay();else if(MVS.pend){MVS.pend=false;mvStep(MVS.i+1);}return true;}
  case 'mvNext':if(MVS){MVS.paused=false;mvStep(MVS.i+1);}return true;
  case 'mvPrev':if(MVS){MVS.paused=false;mvStep(Math.max(0,MVS.i-1));}return true;
  case 'know':go('know');return true;
  case 'probeGo':startProbe(d.w);return true;
  case 'knowGo':go('know');return true;
  case 'routine':go('routine');return true;
  case 'rtnOpen':RT={k:d.k};go('rtn');return true;
  case 'rtnTick':{const k=RT.k,key=rtnKey(k),dn=p.rt.done[key]=p.rt.done[key]||[],i=dn.indexOf(d.id);
   if(i>=0)dn.splice(i,1);else{dn.push(d.id);sfx('ok');say(SPECIAL['rtn_'+d.id],'rtn_'+d.id);}
   const all=p.rt.steps[k].every(x=>dn.includes(x));
   if(all&&!p.rt.fin[key]){p.rt.fin[key]=1;p.rt.sets++;sfx('win');later(()=>say(SPECIAL['rtn_'+k+'_done'],'rtn_'+k+'_done'),900);}
   save();render();if(all)msg(SPECIAL['rtn_'+k+'_done']);return true;}
  case 'rtnEditGate':newGate('rtnEdit');go('gate');return true;
  case 'rtnSet':{const L=p.rt.steps[d.k],i=L.indexOf(d.id);if(i>=0){if(L.length>2)L.splice(i,1);}else if(L.length<8)L.push(d.id);save();render();return true;}
  case 'acts':go('acts');return true;
  case 'actDone':{const t=today(),flip=()=>{p.acts.kb=p.acts.kb==null?(hashS(t)%2?0:1):(p.acts.kb?0:1);p.acts.skip=(p.acts.skip||0)+1;};
   if(p.acts.d[t]){delete p.acts.d[t];flip();save();render();return true;}
   p.acts.d[t]=actOf(p).kb;p.acts.n++;sfx('win');const kb=p.acts.d[t];flip();p.acts.d[t]=kb;save();render();say(kb==='k'?SPECIAL.ac_done_k:SPECIAL.ac_done_b,kb==='k'?'ac_done_k':'ac_done_b');return true;}
  case 'actSwap':p.acts.skip=(p.acts.skip||0)+1;save();render();say(SPECIAL.ac_swap,'ac_swap');return true;
  case 'a11y':{const a=A11();a[d.k]=!a[d.k];save();applyA11y();render();return true;}
  case 'bigToggle':p.big=!bigOn(p);save();applyA11y();render();return true;
 }
 return act7(a,el,d);
}
function afterMore(){applyA11y();afterQuiet();afterStage();}
Object.assign(V3,{know:viewKnow,routine:viewRoutine,rtn:viewRtn,rtnEdit:viewRtnEdit,acts:viewActs});
MOM.push(['m_quiet','🫧','You played quietly with Ginny',p=>(p.ret.fav.quiet||0)>=1],['m_theatre','🎭','You watched a Ginny show',p=>(p.ret.fav.theatre||0)>=1],['m_move','🤸','You moved with Ginny',p=>(p.mvN||0)>=1],['m_rtn','☀️','You finished a routine',p=>p.rt&&p.rt.sets>=1],['m_kind','💛','Your first kind or brave thing',p=>p.acts&&p.acts.n>=1],['m_know','⭐','You showed Ginny what you know',p=>p.probe&&p.probe.n>=1]);
