/* ===== 07-corner.js : Play Corner (free play, no scores): trace, colour, memory, maze, story, bridge, cave decorating ===== */
const CORNER=['corner','trace','paint','memory','maze','tale','bridge'];
let CS={trace:{i:0,low:false},color:'#ff7b5c',mem:null,maze:null,tale:{ch:0,pl:0,ob:0,show:false},br:null};
const PALETTE=['#ff7b5c','#ffb347','#ffd36b','#7bd88f','#6fd3bd','#6fa8ff','#b58cff','#ff8fb3','#8a5a3c','#ffffff'];
const backBar=(t)=>`<header class="bar"><button class="btn" data-act="corner">⬅️ Play Corner</button><h2>${t}</h2></header>`;
function viewCorner(){
 const L=[['trace','✏️','Letter Trace','Draw the letters with your finger'],['paint','🎨','Colour Ginny','Tap to colour her in'],['memory','🃏','Memory Cards','Match letters and pictures'],['maze','🧭','Maze Quest','Give Ginny arrows to reach the star'],['tale','📖','Story Maker','Pick three things, Ginny tells a story'],['bridge','🌉','Sentence Bridge','Tap words to build a sentence'],['cave','🏠',"Ginny's cave",'Decorate her home']];
 return `<section class="screen"><header class="bar"><button class="btn" data-act="map">⬅️ Worlds</button><h2>Play Corner</h2></header>${gin('happy','md')}<div class="worlds">${L.map(([k,e,n,t])=>`<button class="world w-corner" data-act="cgo" data-k="${k}"><span class="wem" aria-hidden="true">${e}</span><span class="wtx"><b>${n}</b><small>${t}</small></span></button>`).join('')}</div><p class="small" style="text-align:center">Just for fun: no scores, no pressure.</p></section>`;
}
/* ---- Letter Trace ---- */
function viewTrace(){
 const T=CS.trace,c=LETTERS[T.i];
 return `${backBar('Letter Trace')}<div class="card tr"><div class="trname"><b>${c}${c.toLowerCase()}</b> <span class="small">${INIT[c][1]} starts with ${c}</span></div><canvas id="tc" width="300" height="300" aria-label="Trace the letter ${c}"></canvas>
 <div class="row"><button class="btn" data-act="tprev" aria-label="Previous letter">⬅️</button><button class="btn" data-act="tcase">Aa</button><button class="btn" data-act="tclear">🧽</button><button class="btn" data-act="tnext" aria-label="Next letter">➡️</button></div><button class="btn primary" data-act="tdone">✅ Done</button></div>`;
}
function setupTrace(){
 const cv=$('#tc');if(!cv)return;const T=CS.trace,x=cv.getContext('2d'),ch=T.low?LETTERS[T.i].toLowerCase():LETTERS[T.i];
 x.clearRect(0,0,300,300);x.font='bold 250px system-ui,Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#d9e3ef';x.fillText(ch,150,160);
 x.lineWidth=20;x.lineCap='round';x.lineJoin='round';x.strokeStyle='#ff7b5c';let d=false,lx=0,ly=0;
 const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*300/r.width,(e.clientY-r.top)*300/r.height];};
 cv.onpointerdown=e=>{d=true;[lx,ly]=pt(e);cv.setPointerCapture(e.pointerId);x.beginPath();x.moveTo(lx,ly);x.lineTo(lx+.1,ly);x.stroke();};
 cv.onpointermove=e=>{if(!d)return;const[a,b]=pt(e);x.beginPath();x.moveTo(lx,ly);x.lineTo(a,b);x.stroke();lx=a;ly=b;};
 cv.onpointerup=cv.onpointercancel=()=>{d=false;};
}
/* ---- Colour Ginny ---- */
function viewPaint(){
 return `${backBar('Colour Ginny')}<div class="card"><div class="paintbox cs">${ginny('happy')}</div><div class="pal">${PALETTE.map(c=>`<button class="sw ${CS.color===c?'sel':''}" style="background:${c}" data-act="pcol" data-c="${c}" aria-label="Colour ${c}"></button>`).join('')}</div><div class="row"><button class="btn" data-act="pclear">🧽 Start again</button></div><p class="small">Pick a colour, then tap a part of Ginny.</p></div>`;
}
document.addEventListener('click',e=>{const t=e.target;if(screen==='paint'&&t.closest&&t.closest('.paintbox')&&t.tagName!=='svg'&&t.style){t.style.fill=CS.color;sfx('pop');}});
/* ---- Memory Cards ---- */
function startMem(n){const ls=shuffle(LETTERS.filter(x=>!'QXUV'.includes(x))).slice(0,n),cards=[];ls.forEach((l,i)=>{cards.push({id:i,f:l,s:'l'},{id:i,f:INIT[l][0],s:'e'});});CS.mem={n,cards:shuffle(cards),open:[],done:0,busy:false};}
function viewMemory(){
 if(!CS.mem)startMem(4);const M=CS.mem,fin=M.done===M.n;
 return `${backBar('Memory Cards')}<div class="card"><p class="small">Match each letter with a picture that starts with it.</p><div class="mgrid" id="mg">${M.cards.map((c,i)=>`<button class="mc ${c.up||c.ok?'up':''} ${c.ok?'ok':''} ${c.s}" data-act="mcard" data-i="${i}" ${c.up||c.ok?'disabled':''} aria-label="${c.up||c.ok?c.f:'card'}">${c.up||c.ok?c.f:'❔'}</button>`).join('')}</div>
 ${fin?`<div class="gemget">🎉 All matched!</div><button class="btn primary" data-act="mnext">Next game</button>`:''}</div>`;
}
function memTap(i){
 const M=CS.mem,c=M.cards[i];if(M.busy||c.up||c.ok)return;c.up=true;M.open.push(i);sfx('tap');
 if(M.open.length===2){const[a,b]=M.open.map(k=>M.cards[k]);
  if(a.id===b.id){a.ok=b.ok=true;a.up=b.up=false;M.open=[];M.done++;sfx('gem');if(M.done===M.n){sfx('win');say(pick(PRAISE));}}
  else{M.busy=true;sfx('oops');const g=gen;setTimeout(()=>{if(g!==gen||screen!=='memory')return;a.up=b.up=false;M.open=[];M.busy=false;render();},1000);}}
 render();
}
/* ---- Maze Quest (tiny coding) ---- */
function bfs(n,rocks,s,g){const k=p=>p[0]+','+p[1],R_=new Set(rocks.map(k)),q=[[s,0]],seen=new Set([k(s)]);while(q.length){const[[x,y],d]=q.shift();if(x===g[0]&&y===g[1])return d;[[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx,dy])=>{const nx=x+dx,ny=y+dy,p=[nx,ny];if(nx<0||ny<0||nx>=n||ny>=n||R_.has(k(p))||seen.has(k(p)))return;seen.add(k(p));q.push([p,d+1]);});}return -1;}
function newMaze(n){let m;do{const s=[0,0],g=[rnd(n-2,n-1),rnd(n-2,n-1)],rocks=[];const cnt=n===4?3:5;while(rocks.length<cnt){const p=[rnd(0,n-1),rnd(0,n-1)];if((p[0]===0&&p[1]===0)||(p[0]===g[0]&&p[1]===g[1])||rocks.some(r=>r[0]===p[0]&&r[1]===p[1]))continue;rocks.push(p);}
 const d=bfs(n,rocks,s,g);if(d>=3&&d<=8){m={n,s,g,rocks,prog:[],pos:s.slice(),run:false,msg:'Tap arrows to plan Ginny\'s path, then press Go!',won:false};}}while(!m);CS.maze=m;}
const ARW={'⬆️':[0,-1],'⬇️':[0,1],'⬅️':[-1,0],'➡️':[1,0]};
function mazeHTML(){
 const m=CS.maze,cell=(x,y)=>m.pos[0]===x&&m.pos[1]===y?'🐲':m.g[0]===x&&m.g[1]===y?'⭐':m.rocks.some(r=>r[0]===x&&r[1]===y)?'🪨':'';
 return `<div class="mz" style="--n:${m.n}" role="img" aria-label="Maze grid">${Array.from({length:m.n*m.n},(_,i)=>`<span class="mzc">${cell(i%m.n,Math.floor(i/m.n))}</span>`).join('')}</div>
 <div class="prog" aria-label="Plan">${m.prog.length?m.prog.map(a=>`<span>${a}</span>`).join(''):'<small>Your plan will show here</small>'}</div>
 <div class="msg">${esc(m.msg)}</div>
 ${m.won?`<button class="btn primary" data-act="mznext">Next maze ➡️</button>`:`<div class="arrows">${Object.keys(ARW).map(a=>`<button class="btn arw" data-act="marw" data-a="${a}" ${m.run?'disabled':''} aria-label="Arrow">${a}</button>`).join('')}</div>
 <div class="row"><button class="btn" data-act="mundo" ${m.run?'disabled':''}>↩️ Undo</button><button class="btn" data-act="mclear" ${m.run?'disabled':''}>🧽 Clear</button><button class="btn primary" data-act="mgo" ${m.run||!m.prog.length?'disabled':''}>▶️ Go!</button></div>`}`;
}
function viewMaze(){if(!CS.maze)newMaze(4);return `${backBar('Maze Quest')}<div class="card" id="mzc">${mazeHTML()}</div>`;}
const mzRedraw=()=>{const c=$('#mzc');if(c)c.innerHTML=mazeHTML();};
function mazeGo(){
 const m=CS.maze;m.run=true;m.pos=m.s.slice();m.msg='Off we go!';mzRedraw();let i=0;
 const step=()=>{if(screen!=='maze')return;
  if(i>=m.prog.length){m.run=false;m.msg='Not at the star yet. Change the plan and try again!';m.pos=m.s.slice();say('Let us try a different plan.');mzRedraw();return;}
  const[dx,dy]=ARW[m.prog[i++]],nx=m.pos[0]+dx,ny=m.pos[1]+dy;
  if(nx<0||ny<0||nx>=m.n||ny>=m.n||m.rocks.some(r=>r[0]===nx&&r[1]===ny)){m.run=false;m.msg='Bump! A rock or the edge. Fix the plan.';sfx('oops');say('Bump! Let us fix the plan.');m.pos=m.s.slice();mzRedraw();return;}
  m.pos=[nx,ny];sfx('tap');mzRedraw();
  if(nx===m.g[0]&&ny===m.g[1]){m.run=false;m.won=true;m.msg='You did it! Ginny got the star!';sfx('win');say(pick(PRAISE));mzRedraw();return;}
  setTimeout(step,600);};
 setTimeout(step,500);
}
/* ---- Story Maker ---- */
const TCH=[['🐱','the cat'],['🐶','the puppy'],['🐸','the frog'],['🦁','the lion'],['🐰','the rabbit'],['🐼','the panda']];
function taleText(){const T=CS.tale,c=TCH[T.ch][1],p=STORY_PL[T.pl][1],o=STORY_OB[T.ob][1];return `Once upon a time, ${c} went to ${p}. There, ${c} found ${o}. ${c[0].toUpperCase()+c.slice(1)} was so happy that Ginny gave a big roar! The end.`;}
function viewTale(){
 const T=CS.tale,grp=(k,arr,sel)=>`<div class="tgrp">${arr.map((a,i)=>`<button class="btn tpick ${sel===i?'sel':''}" data-act="tpick" data-g="${k}" data-i="${i}" aria-label="${a[1]}">${a[0]}</button>`).join('')}</div>`;
 return `${backBar('Story Maker')}<div class="card"><div class="lbl">Who?</div>${grp('ch',TCH,T.ch)}<div class="lbl">Where?</div>${grp('pl',STORY_PL,T.pl)}<div class="lbl">What did they find?</div>${grp('ob',STORY_OB,T.ob)}
 <button class="btn primary" data-act="tread">📖 Tell my story</button>${T.show?`<div class="story-out"><div class="se">${TCH[T.ch][0]}${STORY_PL[T.pl][0]}${STORY_OB[T.ob][0]}</div><p>${esc(taleText())}</p></div>`:''}</div>`;
}
/* ---- Sentence Bridge ---- */
function newBridge(){const s=pick(SENTENCES);CS.br={s,tiles:shuffle(s.map((w,i)=>({w,i}))),pos:0,msg:''};}
function viewBridge(){
 if(!CS.br)newBridge();const B=CS.br,done=B.pos>=B.s.length;
 return `${backBar('Sentence Bridge')}<div class="card"><p class="small">Tap the words in order to build the bridge.</p><div class="bridge">${B.s.map((w,i)=>`<span class="plank ${i<B.pos?'ok':''}">${i<B.pos?esc(w):''}</span>`).join('')}</div><div class="bpic">🐲 ${done?'➡️ 🌸':'🌊'}</div>
 ${done?`<div class="gemget">🌉 The bridge is ready!</div><button class="btn primary" data-act="bnext">Next sentence</button>`:`<div class="tiles">${B.tiles.map(t=>`<button class="btn tile-b word ${t.used?'used':''}" data-act="btile" data-i="${t.i}" ${t.used?'disabled':''}>${esc(t.w)}</button>`).join('')}</div>`}<div class="msg">${esc(B.msg)}</div></div>`;
}
/* ---- actions ---- */
function cornerAct(a,el,d){
 switch(a){
  case 'corner':go('corner');return true;
  case 'cgo':{const k=d.k;if(k==='cave')go('cave');else{if(k==='memory')CS.mem=null;if(k==='maze')CS.maze=null;if(k==='bridge')CS.br=null;if(k==='tale')CS.tale.show=false;go(k);}return true;}
  case 'tprev':CS.trace.i=(CS.trace.i+25)%26;render();return true;
  case 'tnext':CS.trace.i=(CS.trace.i+1)%26;render();return true;
  case 'tcase':CS.trace.low=!CS.trace.low;setupTrace();return true;
  case 'tclear':setupTrace();return true;
  case 'tdone':sfx('ok');{const c=LETTERS[CS.trace.i];say(`${c}! ${INIT[c][1]}!`);}CS.trace.i=(CS.trace.i+1)%26;render();return true;
  case 'pcol':CS.color=d.c;sfx('tap');render_keep();return true;
  case 'pclear':render();return true;
  case 'mcard':memTap(+d.i);return true;
  case 'mnext':startMem(Math.min(6,CS.mem.n+1));render();return true;
  case 'marw':if(!CS.maze.run&&CS.maze.prog.length<10){CS.maze.prog.push(d.a);sfx('tap');mzRedraw();}return true;
  case 'mundo':CS.maze.prog.pop();mzRedraw();return true;
  case 'mclear':CS.maze.prog=[];mzRedraw();return true;
  case 'mgo':mazeGo();return true;
  case 'mznext':newMaze(CS.maze.n<5&&CS.maze.prog.length<=4?5:4);render();return true;
  case 'tpick':CS.tale[d.g]=+d.i;CS.tale.show=false;sfx('pop');render();return true;
  case 'tread':CS.tale.show=true;sfx('win');render();say(taleText());return true;
  case 'btile':{const B=CS.br,t=B.tiles.find(x=>x.i===+d.i);if(!t||t.used)return true;
   if(B.s[B.pos]===t.w&&t.i===B.pos){t.used=true;B.pos++;B.msg='';sfx('tap');if(B.pos>=B.s.length){sfx('win');say(B.s.join(' ')+'!');}}
   else{sfx('oops');B.msg='Almost! Which word comes next? Say the sentence out loud.';}
   render();return true;}
  case 'bnext':newBridge();render();return true;
  case 'citem':{const p=P(),i=+d.i,r=p.room=p.room||[],k=r.indexOf(i);if(k>=0)r.splice(k,1);else if(r.length<8)r.push(i);else{}save();sfx('pop');render();return true;}
 }
 return false;
}
const render_keep=()=>{const pal=$('.pal');if(pal)pal.querySelectorAll('.sw').forEach(b=>b.classList.toggle('sel',b.dataset.c===CS.color));};
const scr=f=>()=>`<section class="screen">${f()}</section>`;
const CORNER_VIEWS={corner:viewCorner,trace:scr(viewTrace),paint:scr(viewPaint),memory:scr(viewMemory),maze:scr(viewMaze),tale:scr(viewTale),bridge:scr(viewBridge)};
function afterCorner(){if(screen==='trace')setupTrace();}
