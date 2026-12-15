/* =====================  v11: quiet by default, weighted touch, idle delight,
   Story Maker 2, safety self-check  ===================== */
const p11=()=>{const p=P();if(!p)return {};p.v11=p.v11||{};const v=p.v11;v.stories=v.stories||[];v.times=v.times||{};v.frac=v.frac||{};v.clock=v.clock||{};return v;};

/* ---- quiet by default: nothing speaks, plays or chimes on its own on calm screens ---- */
const QSCR=['map','home','studio','garden','cave','nest','album','house'];
let LT11=0,LTS11='';
const touch11=()=>{LT11=Date.now();LTS11=screen;};
document.addEventListener('pointerdown',touch11,true);
document.addEventListener('keydown',touch11,true);
document.addEventListener('pointermove',e=>{if(e.buttons)LT11=Date.now();},true);
function quietOn(){return DB.settings.qs!==false;}
function quietBlock(){try{if(!quietOn()||!QSCR.includes(screen))return false;return !(Date.now()-LT11<1200&&LTS11===screen);}catch(e){return false;}}

/* ---- weighted touch: a small press, then a springy release (Web Animations, so nothing is overwritten) ---- */
let PR11=null;
document.addEventListener('pointerdown',e=>{
 if(noMotion())return;const el=e.target&&e.target.closest&&e.target.closest('button,[data-act],.world');
 if(!el||!(el instanceof HTMLElement)||el.matches('canvas,input,select,textarea,.noweight')||el.disabled)return;
 hap('soft');try{if(el.__pa)el.__pa.cancel();el.__pa=el.animate([{scale:1,translate:'0 0'},{scale:.94,translate:'0 2px'}],{duration:90,fill:'forwards',easing:'ease-out'});PR11=el;}catch(_){}
},true);
function pressUp(){const el=PR11;PR11=null;if(!el||!el.__pa)return;const a=el.__pa;el.__pa=null;
 try{a.cancel();el.animate([{scale:.94,translate:'0 2px'},{scale:1.04,translate:'0 -1px',offset:.55},{scale:1,translate:'0 0'}],{duration:340,easing:'cubic-bezier(.3,1.2,.5,1)'});}catch(_){}}
document.addEventListener('pointerup',pressUp,true);document.addEventListener('pointercancel',pressUp,true);

/* ---- idle delight: one small silent surprise, rarely, never asking for anything ---- */
const IDL11={n:0,last:0,spell:0,k:''};
const IDLSCR=['map','home','studio','garden','cave'];
function idleDelight(force){
 if(!force){
  if(document.hidden||noMotion()||DB.settings.idl===false||!IDLSCR.includes(screen)||napping)return null;
  const idle=(Date.now()-lastAct)/1000;if(idle<10||idle>26)return null;
  if(IDL11.spell===lastAct||Date.now()-IDL11.last<45000||IDL11.n>=8)return null;
 }
 const g=$('#gin')||($('.ginny')&&$('.ginny').parentElement);if(!g)return null;
 IDL11.spell=lastAct;IDL11.last=Date.now();IDL11.n++;
 const ks=screen==='garden'?['look','sniff','hop']:['hop','yawn','look','fly'];const k=pick(ks);IDL11.k=k;
 if(k==='sniff'){try{sniff();}catch(e){}}
 else if(k==='fly'){const b=document.createElement('span');b.className='idl-fly';b.setAttribute('aria-hidden','true');b.textContent='🦋';document.body.appendChild(b);setTimeout(()=>b.remove(),7200);g.classList.add('idl-look');setTimeout(()=>g.classList.remove('idl-look'),2600);}
 else{g.classList.add('idl-'+k);setTimeout(()=>g.classList.remove('idl-'+k),2000);}
 return k;
}
setInterval(()=>{try{idleDelight(false);}catch(_){}},2000);

/* ---- Story Maker 2: a short story with a beginning, a kind act and a happy end ---- */
function smSents(T){T=T||CS.tale;const c=SM_CH[T.ch%SM_CH.length],pl=SM_PL[T.pl%SM_PL.length],ob=SM_OB[T.ob%SM_OB.length];
 const f=s=>s.replace(/\{C\}/g,c[1]).replace(/\{S\}/g,c[2]).replace(/\{P\}/g,pl[1]).replace(/\{O\}/g,ob[1]);
 return [f(SM_FIX.go),pl[2],f(SM_FIX.find),f(SM_FIX.voice),SM_FIX.bird,f(ob[2]),f(SM_FIX.end)];}
function taleText(){return smSents().join(' ');}
const smMs=s=>Math.max(1400,s.split(/\s+/).length*470+300);
let SMT=[];
function smStop(){SMT.forEach(clearTimeout);SMT=[];}
function smHl(i){CS.tale.hl=i;document.querySelectorAll('.smsent').forEach((e,j)=>e.classList.toggle('hl',j===i));}
function smPlay(){smStop();const S=smSents();say(S.join(' '));let t=0;S.forEach((s,i)=>{SMT.push(setTimeout(()=>{if(screen==='tale')smHl(i);},t));t+=smMs(s);});SMT.push(setTimeout(()=>{if(screen==='tale')smHl(-1);},t));}
function viewTale(){
 const T=CS.tale,v=p11(),grp=(k,arr,sel)=>`<div class="tgrp" role="group">${arr.map((a,i)=>`<button class="btn tpick ${sel===i?'sel':''}" data-act="tpick" data-g="${k}" data-i="${i}" aria-label="${esc(a[1])}">${a[0]}</button>`).join('')}</div>`;
 const S=T.show?smSents():[],c=SM_CH[T.ch%SM_CH.length],pl=SM_PL[T.pl%SM_PL.length],ob=SM_OB[T.ob%SM_OB.length];
 const sv=v.stories||[];
 return `${backBar('Story Maker')}<div class="card"><p class="small">${esc(SPECIAL.v11_sm)}</p>
 <div class="lbl">Who?</div>${grp('ch',SM_CH,T.ch)}<div class="lbl">Where?</div>${grp('pl',SM_PL,T.pl)}<div class="lbl">What did they find?</div>${grp('ob',SM_OB,T.ob)}
 <div class="row"><button class="btn primary" data-act="smTell">📖 Tell my story</button><button class="btn" data-act="smMore" aria-label="Surprise me">🎲</button></div>
 ${T.show?`<div class="story-out"><div class="se">${c[0]}${pl[0]}${ob[0]}</div>${S.map((s,i)=>`<p class="smsent ${T.hl===i?'hl':''}" data-act="smHear" data-i="${i}" role="button" tabindex="0">${esc(s)}</p>`).join('')}
 <div class="row"><button class="btn" data-act="smTell">🔊 Read it again</button><button class="btn" data-act="smSave">💾 Keep it</button><button class="btn" data-act="smDraw">🎨 Draw it</button></div></div>`:''}
 ${sv.length?`<div class="lbl">My stories</div><div class="tgrp" role="group">${sv.map((s,i)=>`<button class="btn tpick" data-act="smOpen" data-i="${i}" aria-label="Story ${i+1}">${SM_CH[s.ch%SM_CH.length][0]}${SM_PL[s.pl%SM_PL.length][0]}${SM_OB[s.ob%SM_OB.length][0]}</button>`).join('')}</div>`:''}</div>`;
}

/* ---- Safety self-check (live facts about this device; not a certification) ---- */
function safetyStats(){let ext=0,own=0,keys=[],bytes=0;
 try{performance.getEntriesByType('resource').forEach(r=>{try{const u=new URL(r.name);if(u.protocol==='http:'||u.protocol==='https:'){if(u.origin===location.origin)own++;else ext++;}}catch(e){}});}catch(e){}
 try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/^(gintora|numberlings)/i.test(k)){keys.push(k);bytes+=(localStorage.getItem(k)||'').length;}}}catch(e){}
 return {ext,own,keys:keys.length,kb:Math.round(bytes/1024)};}
function safetyCard(){const s=safetyStats();
 return `<div class="card wellc safec"><h3>Safety self-check</h3>
 <ul><li>Requests to other websites since this page opened: <b class="sfx-ext">${s.ext}</b></li>
 <li>Saved on this device: <b>${s.keys}</b> items, about <b>${s.kb} KB</b></li>
 <li>No accounts, no chat, no photos, no links out, no third-party code</li></ul>
 <p class="small">${esc(SPECIAL.v11_safe)} The project includes a safety audit and a checklist for applying to a children's privacy programme.</p></div>`;}

/* ---- settings cards for the new choices ---- */
function calmCard(){const st=DB.settings;
 return `<div class="card wellc"><h3>Calm and surprises</h3>
 <button class="btn tg" role="switch" aria-checked="${st.qs!==false}" data-act="qsTog"><span>Calm start (the map and Studio stay quiet until your child taps)</span><b>${st.qs!==false?'ON':'OFF'}</b></button>
 <button class="btn tg" role="switch" aria-checked="${st.idl!==false}" data-act="idlTog"><span>Ginny's little surprises (silent, rare, never asking for a tap)</span><b>${st.idl!==false?'ON':'OFF'}</b></button></div>`;}

/* ---- actions ---- */
function act10(a,el,d){
 const T=CS.tale;
 switch(a){
  case 'qsTog':DB.settings.qs=DB.settings.qs===false;save();render();return true;
  case 'idlTog':DB.settings.idl=DB.settings.idl===false;save();render();return true;
  case 'smTell':T.show=true;T.hl=-1;sfx('win');hap('win');pathMark('make');render();smPlay();return true;
  case 'smHear':{const i=+d.i,S=smSents();smStop();say(S[i]);smHl(i);SMT.push(setTimeout(()=>smHl(-1),smMs(S[i])));return true;}
  case 'smMore':T.ch=rnd(0,SM_CH.length-1);T.pl=rnd(0,SM_PL.length-1);T.ob=rnd(0,SM_OB.length-1);T.show=false;smStop();sfx('pop');render();return true;
  case 'smSave':{const v=p11(),k=[T.ch,T.pl,T.ob].join('-');v.stories=v.stories.filter(s=>[s.ch,s.pl,s.ob].join('-')!==k);v.stories.unshift({ch:T.ch,pl:T.pl,ob:T.ob});v.stories=v.stories.slice(0,SM_MAX);save();sfx('chime');toast9(SPECIAL.v11_sm_saved);render();return true;}
  case 'smOpen':{const s=p11().stories[+d.i];if(s){T.ch=s.ch;T.pl=s.pl;T.ob=s.ob;T.show=true;T.hl=-1;smStop();render();}return true;}
  case 'smDraw':ST3.tab='draw';ST3.saved=false;PL.sel=-1;go('studio');return true;
 }
 return act11(a,el,d);
}
if(location.hash==='#qa'){Object.assign(window,{__qb:quietBlock,__mf:()=>musicFor(),__idl:idleDelight,__idlst:()=>IDL11,__sm:smSents,__tale:()=>CS.tale,__p11:p11,__safe:safetyStats,__lt:(t,s)=>{LT11=t;LTS11=s;}});}
