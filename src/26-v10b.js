/* ===== 26-v10b.js : mastery garden, four-ways checks, Today's path, and the v10 look and feel ===== */
/* ---------- mastery garden: skills bloom; the child never sees a number ---------- */
function flowerSVG(stage,hue,petals){
 const col=`hsl(${hue},85%,68%)`,dk=`hsl(${hue},60%,45%)`;
 let s=`<ellipse cx="20" cy="45" rx="13" ry="4" fill="#8a5a3c"/>`;
 if(stage>=1)s+=`<path d="M20 44 C20 36 20 30 20 24" stroke="#4fae5f" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M20 36 C13 36 10 31 9 27 C15 27 19 30 20 36Z" fill="#6fcf7f"/><path d="M20 32 C27 32 30 27 31 23 C25 23 21 26 20 32Z" fill="#6fcf7f"/>`;
 if(stage===1)s+=`<circle cx="20" cy="22" r="3" fill="#8fe29a"/>`;
 if(stage>=2){const n=petals!=null?petals:5,tot=petals!=null?4:5;
  for(let i=0;i<(petals!=null?n:5);i++){const a=(i*(360/tot)-90)*Math.PI/180;s+=`<ellipse cx="${20+Math.cos(a)*7.5}" cy="${20+Math.sin(a)*7.5}" rx="5.2" ry="5.2" fill="${col}" stroke="${dk}" stroke-width=".8"/>`;}
  s+=`<circle cx="20" cy="20" r="${stage>=3?4.6:3.6}" fill="${stage>=3?'#ffd36b':'#fff1b8'}" stroke="${stage>=3?'#e0a93a':'#e8c96a'}" stroke-width=".8"/>`;}
 if(stage>=3)s+=`<path class="gsp" d="M33 8 l1.4 3 3 1.4 -3 1.4 -1.4 3 -1.4 -3 -3 -1.4 3 -1.4Z" fill="#ffd36b"/>`;
 return `<svg viewBox="0 0 40 50" class="flw st${stage}" aria-hidden="true">${s}</svg>`;
}
const HUES=[340,28,48,140,175,215,265,310];
function bloomOf(m){return mastStars(m);}
function gphStage(p,g){const e=p.pg[g]||{a:0,c:0},v=p10(),mk=v.four['g:'+g]||0;if(mk===15)return 3;if(!e.a)return mk?1:0;const r=e.c/e.a;if(e.a>=8&&r>=.85&&((p.msc||{})[g]||mk===15))return 3;if(e.a>=4&&r>=.7)return 2;return 1;}
function viewGarden(){
 const p=P(),v=p10(),vis=visWorlds(p).filter(w=>LVMIN[w]!=null);
 const nums=FOUR_NUM.filter(n=>n<=(p.band<=1?5:10)).map(n=>{const mk=v.four['n'+n]||0,bits=[1,2,4,8].filter(b=>mk&b).length;return `<button class="gf" data-act="gtap" data-k="n${n}" aria-label="Number ${n}, ${bits} of 4 ways learned">${flowerSVG(bits?(bits===4?3:2):0,HUES[n%8],bits?bits:null)}<b>${n}</b></button>`;}).join('');
 const rows=vis.map((w,wi)=>{const W=WORLDS[w],top=Math.min(LVMAX[w],p.skill[w]+1);let fl='';for(let L=LVMIN[w];L<=top;L++){fl+=`<button class="gf" data-act="gtap" data-k="w${w}" aria-label="${esc(W.name)} level ${L}">${flowerSVG(bloomOf(mastOf(p,w,L)),HUES[wi%8])}</button>`;}
  return `<div class="grow"><div class="glab">${W.emoji} ${esc(W.name)}</div><div class="gfl">${fl}</div></div>`;}).join('');
 const gs=Object.keys(MOVEP).filter(g=>g.length===1||p.pg[g]);
 const sounds=gs.map((g,i)=>`<button class="gf sm" data-act="gtap" data-k="g${g}" aria-label="Sound ${g}">${flowerSVG(gphStage(p,g),HUES[i%8])}<b>${esc(g)}</b></button>`).join('');
 return `<section class="screen">${'<header class="bar"><button class="btn" data-act="map">⬅️ Worlds</button><h2>My garden</h2></header>'}
 <div class="gwrap">${gin('happy','md','gardG')}<div class="bubble left">${esc(SPECIAL.v10_garden)}</div></div>
 <div class="card gcard"><div class="glab">🌼 Numbers I know four ways</div><div class="gfl">${nums}</div><div class="row"><button class="btn primary" data-act="fwStart">🌼 Grow a number flower</button></div></div>
 <div class="card gcard">${rows||'<p class="small">Play a world and a flower will start to grow here.</p>'}</div>
 ${sounds?`<div class="card gcard"><div class="glab">🔊 Sounds</div><div class="gfl">${sounds}</div></div>`:''}
 <p class="small" style="text-align:center">Flowers grow bigger the more you practise. Take all the time you like.</p></section>`;
}
function sniff(){const g=$('#gardG');if(!g||noMotion())return;g.classList.remove('sniff');void g.offsetWidth;g.classList.add('sniff');}
/* ---------- four-ways check: see it, hear it, move it, draw it ---------- */
const FW={k:null,step:0,taps:0,opts:[],ans:null,msg:'',got:0};
const fwKey=k=>/^\d+$/.test(k)?'n'+k:'g:'+k;
function fwBit(b){const v=p10(),key=fwKey(FW.k||AR.dn.k);v.four[key]=(v.four[key]||0)|b;FW.got|=b;save();if(v.four[key]===15&&FW.k)fwFinish();}
function fwPickConcept(){
 const p=P(),v=p10(),nums=FOUR_NUM.filter(n=>n<=(p.band<=1?5:10)).map(String),ls=p.band>=1?Object.keys(MOVEP).filter(g=>g.length===1&&g!=='x'&&g!=='q'):[];
 const all=[...nums,...ls],open=all.filter(k=>(v.four[fwKey(k)]||0)!==15);
 return pick(open.length?open:all);
}
function fwOpts(k){
 const isN=/^\d+$/.test(k);let pool;
 if(isN){const n=+k;pool=[n,n+1>10?n-1:n+1,n-1<1?n+2:n-1];pool=[...new Set(pool)].filter(x=>x>=1&&x<=10);while(pool.length<3){const r=rnd(1,10);if(!pool.includes(r))pool.push(r);}return shuf(pool.map(String));}
 const letters='satipnmdgockeurhbfl'.split('').filter(x=>x!==k);pool=[k,...shuf(letters).slice(0,2)];return shuf(pool);
}
const shuf=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
function fwStart(){FW.k=fwPickConcept();FW.step=0;FW.taps=0;FW.got=0;FW.opts=fwOpts(FW.k);FW.msg='';AR.dn={k:FW.k,help:false,fw:true,keep:null,say:''};AR.fw=true;go('four');say(SPECIAL.v10_four_see,'v10_four_see');}
function fwAdvance(sayKey){FW.step++;FW.taps=0;FW.opts=fwOpts(FW.k);FW.msg='';AR.dn.keep=null;AR.dn.say='';if(sayKey)say(SPECIAL[sayKey],sayKey);render();if(FW.step===1)later(()=>fwSayK(),700);}
function fwSayK(){say(/^\d+$/.test(FW.k)?FW.k:(LETSND&&LETSND[FW.k]?LETSND[FW.k]:FW.k));}
function fwFinish(){FW.step=4;sfx('win');bigCheer(2);say(SPECIAL.v10_four_done,'v10_four_done');pathMark('four');save();later(render,50);}
const optBtn=(k,isSee)=>{const isN=/^\d+$/.test(FW.k);const lab=isSee&&isN?`<span class="fwd">${'🍎'.repeat(+k)}</span>`:isSee?`<span class="fwL">${esc(k.toUpperCase())}</span>`:`<span class="fwL">${esc(k)}</span>`;return `<button class="opt fwo" data-act="fwPick" data-k="${esc(k)}" aria-label="${isSee&&isN?k+' things':esc(k)}">${lab}</button>`;};
function viewFour(){
 const isN=/^\d+$/.test(FW.k),dots=[0,1,2,3].map(i=>`<i class="${i<FW.step||FW.step===4?'d':i===FW.step?'c':''}"></i>`).join('');
 const head=`<header class="bar"><button class="btn" data-act="garden">⬅️ Garden</button><h2>Four ways</h2></header><div class="dots fwdots" aria-label="Step ${Math.min(4,FW.step+1)} of 4">${dots}</div><div class="gwrap">${gin(FW.step===4?'cheer':'happy','md')}<div class="bubble left">${esc(FW.msg||[SPECIAL.v10_four_see,SPECIAL.v10_four_hear,SPECIAL.v10_four_move,SPECIAL.v10_four_draw,SPECIAL.v10_four_done][Math.min(4,FW.step)])}</div></div>`;
 if(FW.step===0)return `<section class="screen">${head}<div class="card tipc big"><div class="fwbig">${isN?esc(FW.k):esc(FW.k)}</div></div><p class="small" style="text-align:center">${isN?'Which one shows this many?':'Which one is the same letter?'}</p><div class="opts">${FW.opts.map(k=>optBtn(k,true)).join('')}</div></section>`;
 if(FW.step===1)return `<section class="screen">${head}<div class="card tipc big"><button class="btn primary bigbtn" data-act="fwHear" aria-label="Hear it">🔊 Listen</button></div><div class="opts">${FW.opts.map(k=>optBtn(k,false)).join('')}</div></section>`;
 if(FW.step===2){const line=isN?FOUR_MOVE[+FW.k]:(MOVEP[FW.k]||'Wiggle like the sound!');
  return `<section class="screen">${head}<div class="card tipc big"><b>${esc(line)}</b>${isN?`<div class="fwtaps">${Array.from({length:+FW.k},(_,i)=>`<i class="${i<FW.taps?'d':''}"></i>`).join('')}</div><button class="btn primary fwmv" data-act="fwTap" aria-label="Tap for each one">${MOVE_BTN[+FW.k]||'👏'}</button>`:`<button class="btn primary bigbtn" data-act="fwMoved">✅ I did it!</button>`}</div></section>`;}
 if(FW.step===3)return `<section class="screen">${head}<div class="card drawcard pcard"><div class="cvstack"><canvas id="pg" aria-hidden="true"></canvas><canvas id="pc" aria-label="Drawing board"></canvas></div></div>${palHTML(AR.col)}<div class="row"><button class="btn ${AR.dn.help?'sel':''}" data-act="dnhelp">👀 Show helper</button><button class="btn" data-act="aundo" aria-label="Undo">↩️</button><button class="btn primary" data-act="dndone">✅ I am done</button><button class="btn" data-act="fwSkip">Skip</button></div><div class="msg" aria-live="polite">${AR.dn.say||''}</div></section>`;
 return `<section class="screen">${head}<div class="card tipc big"><div class="fwbig">🌼 ${esc(FW.k)}</div><p>A new flower grew in your garden.</p></div><div class="row"><button class="btn primary" data-act="fwStart">🌼 Another one</button><button class="btn" data-act="garden">🌱 See my garden</button></div></section>`;
}
/* ---------- Today's path: review first, then practice, then a four-ways flower, then something to make ---------- */
function pathSteps(p){
 const v=p10(),td=today(),vis=visWorlds(p);
 if(v.path.d!==td)v.path={d:td,done:{},base:Object.fromEntries(vis.map(w=>[w,(p.stats[w]||{a:0}).a])),rev:p.revDone||0};
 const S=[],acc=w=>{const s=p.stats[w]||{a:0,c:0};return s.a>=3?s.c/s.a:.65;},pl=vis.filter(w=>LVMIN[w]!=null&&w!=='phonics');
 if(srDue(p).length)S.push({id:'rev',e:'🧠',n:'Help Ginny remember',act:'review',done:(p.revDone||0)>v.path.rev});
 const weak=pl.slice().sort((a,b)=>acc(a)-acc(b))[0],other=pl.filter(w=>w!==weak).sort((a,b)=>((p.stats[a]||{a:0}).a)-((p.stats[b]||{a:0}).a))[0];
 [weak,other].filter(Boolean).forEach((w,i)=>S.push({id:'w'+w,e:WORLDS[w].emoji,n:i?'Try something new: '+WORLDS[w].name:'Practise: '+WORLDS[w].name,act:'world',w,done:((p.stats[w]||{a:0}).a-(v.path.base[w]||0))>=5}));
 S.push({id:'four',e:'🌼',n:'Grow a number flower',act:'fwStart',done:!!v.path.done.four});
 const mk=weak&&/puzzle/.test(weak)?'shapes':'dots';
 S.push({id:'make',e:'🎨',n:'Make something',act:'pathMake',k:mk,done:!!v.path.done.make});
 return S;
}
function pathCard(p){
 const S=pathSteps(p);
 return `<div class="card pathc"><b>🧭 Today's path</b> <small>${esc(SPECIAL.v10_path)}</small><div class="pst">${S.map(s=>`<button class="pstep ${s.done?'done':''}" data-act="${s.act}" ${s.w?`data-w="${s.w}"`:''} ${s.k?`data-k="${s.k}"`:''}><span aria-hidden="true">${s.done?'✅':s.e}</span><b>${esc(s.n)}</b></button>`).join('')}</div></div>`;
}
/* ---------- look and feel: evening colours, parallax, haptics, a little Ginny tune ---------- */
function hap(k){if(DB.settings.hap===false||!navigator.vibrate)return;try{navigator.vibrate(k==='ok'?[12]:k==='win'?[10,50,14]:k==='soft'?[6]:[4]);}catch(e){}}
function motif(rev){if(!DB.settings.sound||noMotion())return;const c=ctx();if(!c)return;const n=[659,784,880,1175];(rev?n.slice().reverse():n).forEach((f,i)=>tone(f,c.currentTime+.02+i*.13,.38,{vol:.04,raw:true}));}
const eveHour=()=>{const h=new Date().getHours();return h>=19||h<6;};
function eveLevel(){const m=DB.settings.eve||'auto';if(document.body.classList.contains('a11y-con'))return 0;if(screen==='sleep'||screen==='bed')return 1;return m==='on'?.7:m==='auto'&&eveHour()?.7:0;}
function applyEve(){let e=$('#evl');if(!e){e=document.createElement('div');e.id='evl';e.setAttribute('aria-hidden','true');document.body.appendChild(e);}e.style.opacity=eveLevel();}
setInterval(()=>{try{applyEve();}catch(_){}},60000);
function applyType(){const t=DB.settings.ts||'n',b=document.body;b.classList.toggle('ts-l',t==='l');b.classList.toggle('ts-xl',t==='xl');}
let PLX=null;
function plxSync(){
 const on=(screen==='map')&&!DB.settings.calm,ex=$('.plx');
 if(!on){if(ex)ex.remove();return;}
 if(ex)return;const d=document.createElement('div');d.className='plx';d.setAttribute('aria-hidden','true');
 d.innerHTML=`<svg class="pl pl1" viewBox="0 0 400 100" preserveAspectRatio="none"><path d="M0 60 C60 20 120 30 180 50 C240 70 300 20 400 44 L400 100 L0 100Z" fill="#a8dcc6" opacity=".7"/></svg><svg class="pl pl2" viewBox="0 0 400 100" preserveAspectRatio="none"><path d="M0 70 C80 40 140 70 220 56 C300 42 350 64 400 58 L400 100 L0 100Z" fill="#8fd1a0" opacity=".85"/></svg><svg class="pl pl3" viewBox="0 0 400 100" preserveAspectRatio="none"><path d="M0 82 C100 66 200 90 300 76 C350 70 380 76 400 74 L400 100 L0 100Z" fill="#6fc07f"/></svg>`;
 document.body.prepend(d);
}
document.addEventListener('pointermove',e=>{
 if(noMotion())return;const t=Date.now();if(t-(PLX||0)<60)return;PLX=t;
 const rx=e.clientX/innerWidth-.5,ry=e.clientY/innerHeight-.5,rs=document.documentElement.style;rs.setProperty('--px',rx.toFixed(3));rs.setProperty('--py',ry.toFixed(3));
 const g=document.querySelector('.gin');if(g){const r=g.getBoundingClientRect(),dx=(e.clientX-(r.left+r.width/2))/innerWidth;g.style.setProperty('--lean',clamp(dx*14,-7,7).toFixed(1)+'deg');}
},{passive:true});
document.addEventListener('scroll',()=>{if(noMotion())return;document.documentElement.style.setProperty('--sy',Math.min(60,scrollY*.04).toFixed(1)+'px');},{passive:true,capture:true});
function feelCard(){
 const st=DB.settings,ev=st.eve||'auto',ts=st.ts||'n';
 return `<div class="card wellc"><h3>Look and feel</h3>
 <label class="lbl" for="eveSel">Evening colours (warmer and dimmer at night)</label><select id="eveSel">${[['auto','Automatic, 7 pm to 6 am'],['on','Always on'],['off','Off']].map(([v,l])=>`<option value="${v}" ${ev===v?'selected':''}>${l}</option>`).join('')}</select>
 <label class="lbl" for="tsSel">Text size</label><select id="tsSel">${[['n','Normal'],['l','Large'],['xl','Extra large (for little readers)']].map(([v,l])=>`<option value="${v}" ${ts===v?'selected':''}>${l}</option>`).join('')}</select>
 <button class="btn tg" role="switch" aria-checked="${st.hap!==false}" data-act="hapTog"><span>Gentle vibration</span><b>${st.hap!==false?'ON':'OFF'}</b></button></div>${calmCard()}`;
}
document.addEventListener('change',e=>{
 const t=e.target;if(!t||!t.id)return;
 if(t.id==='eveSel'){DB.settings.eve=t.value;save();applyEve();}
 if(t.id==='tsSel'){DB.settings.ts=t.value;save();applyType();}
});
/* ---------- wiring ---------- */
let V10S={motifDone:false};
function afterV10(){
 afterArt();applyEve();applyType();plxSync();
 if(screen==='four'&&FW.step===3){drawGuide();pcInit($('#pc'),{bg:null,draft:null,swish:1,style:()=>styFor('dnum')});if(AR.dn.keep){try{CV.x.putImageData(AR.dn.keep,0,0);}catch(e){}}}
 if(screen==='map'&&!V10S.motifDone){V10S.motifDone=true;if(!quietOn())later(()=>motif(false),600);}
 if(screen==='sleep'&&!V10S.bedMotif){V10S.bedMotif=true;later(()=>motif(true),400);}
 if(screen!=='sleep')V10S.bedMotif=false;
}
function act9(a,el,d){
 const p=P();
 switch(a){
  case 'garden':go('garden');return true;
  case 'gtap':{sniff();sfx('chime');hap('ok');const k=d.k||'';if(k[0]==='n')say(k.slice(1));else if(k[0]==='g')say(k.slice(1));else say(SPECIAL.v10_garden_tap,'v10_garden_tap');return true;}
  case 'fwStart':fwStart();return true;
  case 'fwPick':{const ok=d.k===FW.k;
   if(ok){sfx('ok');hap('ok');fwBit(FW.step===0?1:2);if(FW.step===0)fwAdvance('v10_four_hear');else fwAdvance('v10_four_move');}
   else{sfx('tap');FW.msg='Hmm, let us look again. 🔍';if(FW.step===1)fwSayK();render();}
   return true;}
  case 'fwHear':fwSayK();return true;
  case 'fwTap':{if(FW.step!==2||FW.taps>=+FW.k)return true;FW.taps++;hap('ok');sfx('pop');const n=+FW.k;
   if(FW.taps===n){fwBit(4);sfx('ok');later(()=>fwAdvance('v10_four_draw'),500);render();}
   else if(FW.taps>n){FW.taps=0;FW.msg='That is lots of moves! Let us count again together.';render();}
   else render();return true;}
  case 'fwMoved':fwBit(4);sfx('ok');fwAdvance('v10_four_draw');return true;
  case 'fwSkip':fwFinishSkip();return true;
  case 'pathMake':{ST3.tab=d.k||'dots';ST3.saved=false;PL.sel=-1;go('studio');return true;}
  case 'hapTog':DB.settings.hap=DB.settings.hap===false;save();render();return true;
 }
 return act10(a,el,d);
}
function fwFinishSkip(){const v=p10(),key=fwKey(FW.k);if((v.four[key]||0)===7){FW.step=4;pathMark('four');}else FW.step=4;save();render();}
Object.assign(V3,{garden:viewGarden,four:viewFour});
PLAYSCR.push('garden','four');
if(location.hash==='#qa'){Object.assign(window,{__ar:()=>AR,__fw:()=>FW,__v10:p10,__pcv:()=>CV,__psteps:()=>pathSteps(P()),__dn:dnScore,__flw:flowerSVG,__eve:eveLevel,__fwk:()=>fwKey(FW.k)});}
if(location.hash==='#qa'){Object.assign(window,{__genq:()=>genQ(),__setR:r=>{R=r;},__getR:()=>R,__lrec:ok=>learnRec(ok),__pstat:()=>0});}
