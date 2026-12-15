/* ===== 11-studio.js : Creative Studio (draw, colour pages, sticker scenes, design your dragon) and the shared drag-and-place board ===== */
const ART_KEY='gintora.art';
let memArt=null;
const artLoad=()=>{try{return JSON.parse(localStorage.getItem(ART_KEY)||'[]');}catch(e){return memArt||[];}};
const artSave=l=>{try{localStorage.setItem(ART_KEY,JSON.stringify(l));}catch(e){memArt=l;}};
const myArt=()=>{const p=P();return artLoad().filter(a=>a.pid===(p&&p.id));};
function addArt(kind,data,extra){
 const p=P(),all=artLoad(),mine=all.filter(a=>a.pid===p.id);
 const drop=mine.length>=12?mine[0].id:null,list=all.filter(a=>a.id!==drop);list.push(Object.assign({id:'a'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),pid:p.id,kind,t:today(),data},extra||{}));
 artSave(list);return true;
}
const STUDIO_TABS=[['draw','✏️','Draw','Draw with colours and a magic brush'],['colour','🎨','Colour pages','Tap a shape to colour it'],['scene','🌈','Sticker scenes','Make a picture with stickers'],['dragon','🐉','My dragon','Design your own dragon'],['story','📖','Story Maker','Pick three things, Ginny tells a story'],['gallery','🖼️','My pictures','Pictures you saved']];
let ST3={tab:'hub',colour:'#ff7b5c',size:10,magic:false,erase:false,page:0,fills:{},scene:{bg:0,items:[]},hist:[],hue:0,saved:false};
const SCENE_BG=[['Meadow','linear-gradient(#bfe9ff 0,#d6f5ff 55%,#a8e6a0 55%,#7ccf7a 100%)'],['Night sky','linear-gradient(#1c2347,#3b4a85)'],['Sea','linear-gradient(#cdeeff 0,#9ad8ff 45%,#4aa8e0 45%,#2f86c1 100%)'],['Castle land','linear-gradient(#e8dcff,#fbe9ff 60%,#c7e8b0 60%)'],['Island','linear-gradient(#ffe9b8 0,#ffd6a0 40%,#6fd3e0 40%,#35a7c9 100%)'],['Space','linear-gradient(#0f1330,#2a1f55)']];
const BASE_STK=['🌳','🌷','🌻','🐶','🐱','🐰','🦋','🐟','🐠','🐢','🏠','🏰','☀️','🌈','⭐','🌙','🎈','🚗','🚀','🚂','⛵','🍎','🍓','🧁','🎁','👑','🪁','🐉'];
const earnedStk=p=>{const l=[];Object.values(WORLDS).forEach(W=>{const n=stickerCount(p.stars[W.id]||0);W.stickers.slice(0,n).forEach(s=>l.push(s));});return [...new Set(l)];};
/* ---- dragon designer: recolours the same Ginny drawing, so every dragon belongs to the same family ---- */
const DRAG_BODY=['#6fd3bd','#7bb8ff','#ff9db4','#b58cff','#ffd36b','#8fd36f','#ff8f6b','#9aa8bd'],DRAG_WING=['#ffb347','#ff7b5c','#ffd36b','#b58cff','#6fd3bd','#7bb8ff','#ff9db4','#ffffff'],DRAG_BELLY=['#fff1cf','#ffe0ea','#e3f4ff','#e9ffe6'];
function shade(h,f){const n=parseInt(h.slice(1),16),r=n>>16,g=(n>>8)&255,b=n&255,c=x=>clamp(Math.round(x*f),0,255).toString(16).padStart(2,'0');return '#'+c(r)+c(g)+c(b);}
function dragonSVG(cfg,st,o){
 let s=ginnyBase(st||'happy',Object.assign({costume:cfg.acc||''},o||{}));
 s=s.split('#6fd3bd').join(cfg.body).split('#3d9d89').join(shade(cfg.body,.7)).split('#a8ead8').join(shade(cfg.body,1.12)).split('#ffb347').join(cfg.wing).split('#e08a1e').join(shade(cfg.wing,.72)).split('#fff1cf').join(cfg.belly);
 if(cfg.spots)s=s.replace('<ellipse cx="100" cy="86" rx="64" ry="54"',`<ellipse cx="100" cy="86" rx="64" ry="54"`).replace('<path d="M58 62 Q68 46 88 44"',`<g fill="${shade(cfg.body,.85)}" opacity=".55"><circle cx="70" cy="70" r="5"/><circle cx="132" cy="64" r="4"/><circle cx="118" cy="52" r="3.4"/><circle cx="84" cy="56" r="3"/></g><path d="M58 62 Q68 46 88 44"`);
 return s;
}
const defDragon=()=>({name:'Spark',body:DRAG_BODY[2],wing:DRAG_WING[2],belly:DRAG_BELLY[0],spots:true,acc:''});
/* ---- colour pages: original line drawings, each shape fills with a tap ---- */
const mk=(tag,a)=>[tag,a];
const PAGES=[
 {n:'Friendly dragon',e:'🐉',s:[mk('path',{d:'M60 130 C20 100 14 60 40 44 C48 70 62 76 80 84Z'}),mk('path',{d:'M240 130 C280 100 286 60 260 44 C252 70 238 76 220 84Z'}),mk('path',{d:'M200 232 C250 246 276 212 250 186'}),mk('ellipse',{cx:150,cy:206,rx:64,ry:58}),mk('ellipse',{cx:150,cy:218,rx:38,ry:40}),mk('circle',{cx:150,cy:112,r:62}),mk('path',{d:'M110 66 L100 24 L132 54Z'}),mk('path',{d:'M190 66 L200 24 L168 54Z'}),mk('ellipse',{cx:116,cy:268,rx:24,ry:13}),mk('ellipse',{cx:184,cy:268,rx:24,ry:13})],st:'<circle cx="126" cy="104" r="7" fill="#2a2745"/><circle cx="174" cy="104" r="7" fill="#2a2745"/><path d="M130 136 Q150 154 170 136" fill="none" stroke="#2a2745" stroke-width="4" stroke-linecap="round"/>'},
 {n:'Happy fish',e:'🐠',s:[mk('rect',{x:0,y:0,width:300,height:300}),mk('ellipse',{cx:140,cy:150,rx:84,ry:56}),mk('path',{d:'M216 150 L284 96 L284 204Z'}),mk('path',{d:'M110 98 Q140 52 176 100Z'}),mk('path',{d:'M120 200 Q150 244 170 198Z'}),mk('circle',{cx:70,cy:60,r:16}),mk('circle',{cx:96,cy:34,r:10}),mk('path',{d:'M30 300 Q20 250 44 230 Q34 270 60 300Z'}),mk('path',{d:'M250 300 Q260 260 240 240 Q276 262 268 300Z'})],st:'<circle cx="92" cy="138" r="9" fill="#2a2745"/><path d="M70 170 Q86 182 104 170" fill="none" stroke="#2a2745" stroke-width="4" stroke-linecap="round"/>'},
 {n:'Cosy house',e:'🏠',s:[mk('rect',{x:0,y:0,width:300,height:300}),mk('circle',{cx:246,cy:56,r:30}),mk('rect',{x:0,y:236,width:300,height:64}),mk('rect',{x:70,y:130,width:160,height:112}),mk('path',{d:'M50 134 L150 52 L250 134Z'}),mk('rect',{x:136,y:176,width:40,height:66}),mk('rect',{x:84,y:154,width:34,height:34}),mk('rect',{x:186,y:154,width:34,height:34}),mk('rect',{x:196,y:70,width:24,height:44})],st:''},
 {n:'Rocket',e:'🚀',s:[mk('rect',{x:0,y:0,width:300,height:300}),mk('path',{d:'M150 28 C196 70 204 150 194 214 L106 214 C96 150 104 70 150 28Z'}),mk('circle',{cx:150,cy:122,r:26}),mk('path',{d:'M106 170 L58 226 L106 212Z'}),mk('path',{d:'M194 170 L242 226 L194 212Z'}),mk('path',{d:'M120 214 L150 280 L180 214Z'}),mk('path',{d:'M44 60 l5 12 12 5 -12 5 -5 12 -5 -12 -12 -5 12 -5Z'}),mk('path',{d:'M250 90 l4 9 9 4 -9 4 -4 9 -4 -9 -9 -4 9 -4Z'}),mk('path',{d:'M60 220 l4 9 9 4 -9 4 -4 9 -4 -9 -9 -4 9 -4Z'})],st:''},
 {n:'Sandcastle',e:'🏰',s:[mk('rect',{x:0,y:0,width:300,height:300}),mk('rect',{x:0,y:250,width:300,height:50}),mk('rect',{x:80,y:120,width:140,height:130}),mk('rect',{x:40,y:96,width:50,height:154}),mk('rect',{x:210,y:96,width:50,height:154}),mk('path',{d:'M34 100 L65 50 L96 100Z'}),mk('path',{d:'M204 100 L235 50 L266 100Z'}),mk('path',{d:'M132 250 L132 200 Q150 176 168 200 L168 250Z'}),mk('path',{d:'M65 50 L65 20 L95 30 L65 38Z'}),mk('circle',{cx:150,cy:150,r:14})],st:''},
 {n:'Big flower',e:'🌻',s:[mk('rect',{x:0,y:0,width:300,height:300}),mk('circle',{cx:150,cy:62,r:26}),mk('circle',{cx:200,cy:98,r:26}),mk('circle',{cx:182,cy:156,r:26}),mk('circle',{cx:118,cy:156,r:26}),mk('circle',{cx:100,cy:98,r:26}),mk('circle',{cx:150,cy:114,r:28}),mk('rect',{x:142,y:140,width:16,height:100}),mk('path',{d:'M150 200 Q100 170 84 196 Q112 220 150 210Z'}),mk('path',{d:'M150 188 Q200 160 216 186 Q190 212 150 198Z'}),mk('path',{d:'M104 232 L196 232 L184 290 L116 290Z'})],st:''}];
function pageSVG(i,fills,forPng){
 const P0=PAGES[i];
 return `<svg viewBox="0 0 300 300" ${forPng?'xmlns="http://www.w3.org/2000/svg" width="300" height="300"':'class="cpage" role="img" aria-label="Colouring page: '+P0.n+'"'}><rect width="300" height="300" fill="#fff"/>${P0.s.map(([t,a],r)=>`<${t} ${Object.entries(a).map(([k,v])=>`${k}="${v}"`).join(' ')} fill="${fills[r]||'#ffffff'}" stroke="#2a2745" stroke-width="3.5" stroke-linejoin="round" ${forPng?'':`data-act="cfill" data-r="${r}" class="reg"`}/>`).join('')}${P0.st}</svg>`;
}
function svgToPng(svg,cb){
 if(svg.indexOf('xmlns=')<0)svg=svg.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"');
 const img=new Image();img.onload=()=>{const c=document.createElement('canvas');c.width=c.height=240;c.getContext('2d').drawImage(img,0,0,240,240);cb(c.toDataURL('image/png'));};
 img.onerror=()=>cb(null);img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
}
/* ---- shared drag-and-place board (sticker scenes and Ginny's home) ---- */
let PL={sel:-1,drag:null,ctx:null};
const SIZES=[.7,1,1.4,1.9];
function itemHTML(k){
 if(k.startsWith('@fr:'))return `<span class="pdrag">${friendSVG(k.slice(4))}</span>`;
 if(k==='@dragon'){const p=P();return `<span class="pdrag">${dragonSVG(p.dragon||defDragon(),'happy')}</span>`;}
 if(k==='@ginny')return `<span class="pdrag">${ginny('happy',{costume:dressFor('')})}</span>`;
 return k;
}
function placerHTML(id,items,style,extra){
 return `<div class="plc" id="${id}" style="${style}">${extra||''}${items.map((it,i)=>`<span class="pit ${PL.sel===i?'sel':''}" data-i="${i}" style="left:${it.x}%;top:${it.y}%;--s:${it.s||1}">${itemHTML(it.k)}</span>`).join('')}</div>`;
}
function bindPlacer(id,onChange){
 const box=document.getElementById(id);if(!box||!PL.ctx)return;const items=()=>PL.ctx.items();
 const refresh=()=>box.querySelectorAll('.pit').forEach(e=>e.classList.toggle('sel',+e.dataset.i===PL.sel));
 box.addEventListener('pointerdown',e=>{
  const t=e.target.closest('.pit');if(!t){PL.sel=-1;refresh();return;}
  const i=+t.dataset.i,it=items()[i],r=box.getBoundingClientRect();if(!it)return;PL.sel=i;refresh();
  PL.drag={i,el:t,dx:e.clientX-(r.left+it.x/100*r.width),dy:e.clientY-(r.top+it.y/100*r.height),moved:false};
  try{t.setPointerCapture(e.pointerId);}catch(x){}t.classList.add('lift');e.preventDefault();});
 box.addEventListener('pointermove',e=>{
  const d=PL.drag;if(!d)return;const r=box.getBoundingClientRect(),it=items()[d.i];if(!it)return;
  const x=clamp((e.clientX-d.dx-r.left)/r.width*100,3,97),y=clamp((e.clientY-d.dy-r.top)/r.height*100,5,95);
  it.x=+x.toFixed(1);it.y=+y.toFixed(1);d.el.style.left=it.x+'%';d.el.style.top=it.y+'%';d.moved=true;});
 const end=()=>{const d=PL.drag;if(!d)return;d.el.classList.remove('lift');d.el.classList.add('drop');const el=d.el;setTimeout(()=>el.classList.remove('drop'),450);PL.drag=null;if(d.moved){sfx('pop');onChange&&onChange();}};
 box.addEventListener('pointerup',end);box.addEventListener('pointercancel',end);
}
function plAct(a,d){
 const c=PL.ctx;if(!c)return false;const L=c.items();
 switch(a){
  case 'plAdd':if(L.length>=c.max){c.full&&c.full();return true;}L.push({k:d.k,x:50+rnd(-14,14),y:50+rnd(-14,14),s:1});PL.sel=L.length-1;c.save();sfx('pop');render();return true;
  case 'plDel':if(PL.sel>=0&&L[PL.sel]){L.splice(PL.sel,1);PL.sel=-1;c.save();sfx('pop');render();}return true;
  case 'plBig':case 'plSmall':{const it=L[PL.sel];if(it){let i=SIZES.indexOf(it.s||1);i=clamp(i+(a==='plBig'?1:-1),0,SIZES.length-1);it.s=SIZES[i];c.save();render();}return true;}
  case 'plClear':L.length=0;PL.sel=-1;c.save();render();return true;
 }
 return false;
}
const plTools=()=>`<div class="row pltools"><button class="btn" data-act="plSmall" aria-label="Smaller">➖</button><button class="btn" data-act="plBig" aria-label="Bigger">➕</button><button class="btn" data-act="plDel" aria-label="Remove selected">🗑️</button><button class="btn" data-act="plClear" aria-label="Clear all">🧹</button></div>`;
/* ---- studio views ---- */
const sBack=(t)=>`<header class="bar"><button class="btn" data-act="${ST3.tab==='hub'?'map':'studio'}">⬅️ ${ST3.tab==='hub'?'Worlds':'Studio'}</button><h2>${t}</h2></header>`;
function viewStudio(){
 const t=ST3.tab,p=P();
 if(t==='hub')return `<section class="screen">${sBack('Creative Studio')}${gin('happy','md')}<div class="worlds">${STUDIO_TABS.map(([k,e,n,d])=>`<button class="world w-studio" data-act="stab" data-t="${k}"><span class="wem" aria-hidden="true">${e}</span><span class="wtx"><b>${n}</b><small>${d}</small></span></button>`).join('')}</div><p class="small" style="text-align:center">Your pictures stay on this device. Nothing is shared.</p></section>`;
 if(t==='draw'){
  return `<section class="screen">${sBack('Draw')}<div class="card drawcard"><canvas id="dc" width="320" height="320" aria-label="Drawing board"></canvas></div>
  <div class="pal ${palFor().length<8?'big':''}" role="group" aria-label="Colours">${palFor().map(c=>`<button class="sw ${ST3.colour===c&&!ST3.erase&&!ST3.magic?'sel':''}" data-act="dcol" data-c="${c}" style="background:${c}" aria-label="Colour ${c}"></button>`).join('')}</div>
  <div class="row"><button class="btn ${ST3.size===5?'sel':''}" data-act="dsize" data-v="5" aria-label="Thin">•</button><button class="btn ${ST3.size===10?'sel':''}" data-act="dsize" data-v="10" aria-label="Medium">●</button><button class="btn ${ST3.size===20?'sel':''}" data-act="dsize" data-v="20" aria-label="Thick">⬤</button>
  <button class="btn ${ST3.magic?'sel':''}" data-act="dmagic" aria-label="Magic rainbow brush">🌈</button><button class="btn ${ST3.erase?'sel':''}" data-act="derase" aria-label="Rubber">🧽</button></div>
  <div class="row"><button class="btn" data-act="dundo" aria-label="Undo">↩️</button><button class="btn" data-act="dclear" aria-label="Start again">🗑️</button><button class="btn primary" data-act="dsave">💾 Save</button><button class="btn" data-act="ddl">📥</button><button class="btn" data-act="dprint">🖨️</button></div>
  <div class="msg" id="msg" aria-live="polite">${ST3.saved?'Saved to My pictures!':''}</div></section>`;
 }
 if(t==='colour'){
  const f=ST3.fills[ST3.page]||{};
  return `<section class="screen">${sBack('Colour pages')}<div class="row pgsel">${PAGES.map((q,i)=>`<button class="btn ${ST3.page===i?'sel':''}" data-act="cpage" data-i="${i}" aria-label="${q.n}">${q.e}</button>`).join('')}</div>
  <div class="card drawcard">${pageSVG(ST3.page,f,false)}</div>
  <div class="pal ${palFor().length<8?'big':''}" role="group" aria-label="Colours">${palFor().map(c=>`<button class="sw ${ST3.colour===c?'sel':''}" data-act="dcol" data-c="${c}" style="background:${c}" aria-label="Colour ${c}"></button>`).join('')}</div>
  <div class="row"><button class="btn" data-act="cclear">🗑️ Start again</button><button class="btn primary" data-act="csave">💾 Save</button></div><div class="msg" id="msg" aria-live="polite">${ST3.saved?'Saved to My pictures!':''}</div></section>`;
 }
 if(t==='scene'){
  const stk=[...new Set([...earnedStk(p),...BASE_STK])],frs=knownFriends(p);
  PL.ctx={items:()=>ST3.scene.items,save:()=>{},max:30,full:()=>msg('That is a lot of stickers! Remove one to add more.')};
  return `<section class="screen">${sBack('Sticker scenes')}<div class="row pgsel">${SCENE_BG.map((b,i)=>`<button class="btn ${ST3.scene.bg===i?'sel':''}" data-act="sbg" data-i="${i}">${b[0]}</button>`).join('')}</div>
  <div class="card drawcard">${placerHTML('plc1',ST3.scene.items,'background:'+SCENE_BG[ST3.scene.bg][1])}</div>${plTools()}
  <div class="tray" role="group" aria-label="Stickers">${frs.map(f=>`<button class="tk dk" data-act="plAdd" data-k="@fr:${f.id}" aria-label="Add ${f.name}">${friendSVG(f.id)}</button>`).join('')}${stk.map(s=>`<button class="tk" data-act="plAdd" data-k="${s}" aria-label="Add ${s}">${s}</button>`).join('')}</div>
  <div class="row"><button class="btn primary" data-act="ssave">💾 Save</button></div><div class="msg" id="msg" aria-live="polite">${ST3.saved?'Saved to My pictures!':''}</div></section>`;
 }
 if(t==='dragon'){
  const c=p.dragon||defDragon(),costs=COSTUMES.filter(x=>costumeUnlocked(p,x)&&['crown','bow','cap','flower','glasses','wizard','chef','explorer','lily','conductor','straw','phones','binoc','hardhat'].includes(x[0]));
  const sw=(arr,key)=>arr.map(v=>`<button class="sw ${c[key]===v?'sel':''}" data-act="dset" data-key="${key}" data-v="${v}" style="background:${v}" aria-label="${key} ${v}"></button>`).join('');
  return `<section class="screen">${sBack('My dragon')}<div class="card dragcard"><div class="dragview" id="dragview">${dragonSVG(c,'happy')}</div><label class="lbl" for="dname">Name</label><input id="dname" class="inp" maxlength="12" value="${esc(c.name)}" autocomplete="off"></div>
  <div class="card"><div class="lbl">Body</div><div class="pal">${sw(DRAG_BODY,'body')}</div><div class="lbl">Wings</div><div class="pal">${sw(DRAG_WING,'wing')}</div><div class="lbl">Tummy</div><div class="pal">${sw(DRAG_BELLY,'belly')}</div>
  <div class="row"><button class="btn ${c.spots?'sel':''}" data-act="dspots">✨ Spots</button><button class="btn ${!c.acc?'sel':''}" data-act="dset" data-key="acc" data-v="">No hat</button>${costs.map(x=>`<button class="btn ${c.acc===x[0]?'sel':''}" data-act="dset" data-key="acc" data-v="${x[0]}" aria-label="${x[2]}">${x[3]}</button>`).join('')}</div></div>
  <div class="row"><button class="btn primary" data-act="dsavedragon">💾 Keep my dragon</button></div><div class="msg" id="msg" aria-live="polite">${ST3.saved?c.name+' will live in Ginny\'s home!':''}</div><p class="small" style="text-align:center">Hats are earned by finding gems, so there are more to unlock.</p></section>`;
 }
 if(t==='gallery'){
  const l=myArt();
  return `<section class="screen">${sBack('My pictures')}${l.length?`<div class="gal">${l.slice().reverse().map(a=>`<div class="card gi">${a.kind==='scene'?placerHTML('g'+a.id,a.data.items,'background:'+SCENE_BG[a.data.bg][1])+'':a.kind==='dragon'?`<div class="dragview">${dragonSVG(a.data,'happy')}</div><b>${esc(a.data.name)}</b>`:`<img class="${a.an?'an-'+a.an:''}" src="${a.data}" alt="${esc(a.cap||'My picture')}">${a.cap?'<b>'+esc(a.cap)+'</b>':''}`}<small>${a.t}</small><div class="row"><button class="btn" data-act="gdl" data-id="${a.id}" aria-label="Download">📥</button><button class="btn danger" data-act="gdel" data-id="${a.id}" aria-label="Delete">🗑️</button></div></div>`).join('')}</div>`:'<div class="card"><p>No pictures yet. Draw, colour or make a sticker scene and press Save.</p></div>'}</section>`;
 }
 return viewArt(t);
}
/* ---- drawing board ---- */
function setupDraw(){
 const cv=$('#dc');if(!cv)return;const x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,320,320);x.lineCap=x.lineJoin='round';
 if(ST3.keep){const im=new Image();im.onload=()=>x.drawImage(im,0,0);im.src=ST3.keep;}
 ST3.hist=[];let drawing=false,lx=0,ly=0,lastSpark=0;
 const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*320/r.width,(e.clientY-r.top)*320/r.height];};
 const snap=()=>{try{ST3.hist.push(x.getImageData(0,0,320,320));if(ST3.hist.length>10)ST3.hist.shift();}catch(e){}};
 const col=()=>ST3.erase?'#ffffff':ST3.magic?`hsl(${(ST3.hue=(ST3.hue+9)%360)},90%,58%)`:ST3.colour;
 cv.addEventListener('pointerdown',e=>{drawing=true;snap();[lx,ly]=pos(e);try{cv.setPointerCapture(e.pointerId);}catch(z){}x.fillStyle=col();x.beginPath();x.arc(lx,ly,(ST3.erase?ST3.size*1.6:ST3.size)/2,0,7);x.fill();ST3.saved=false;e.preventDefault();});
 cv.addEventListener('pointermove',e=>{if(!drawing)return;const [nx,ny]=pos(e);x.strokeStyle=col();x.lineWidth=ST3.erase?ST3.size*1.6:ST3.size;x.beginPath();x.moveTo(lx,ly);x.lineTo(nx,ny);x.stroke();lx=nx;ly=ny;
  if(ST3.magic&&!DB.settings.calm&&Date.now()-lastSpark>55){lastSpark=Date.now();trailSpark(e.clientX,e.clientY);}});
 const up=()=>{drawing=false;};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 ST3.cv=cv;
}
function trailSpark(cx,cy){const s=document.createElement('span');s.className='trl';s.textContent=pick(['✨','⭐','💫']);s.style.left=cx+'px';s.style.top=cy+'px';document.body.appendChild(s);setTimeout(()=>s.remove(),650);}
function canvasPng(){const cv=ST3.cv||$('#dc');if(!cv)return null;const t=document.createElement('canvas');t.width=t.height=240;const g=t.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,240,240);g.drawImage(cv,0,0,240,240);return t.toDataURL('image/jpeg',.85);}
function download(url,name){if(/^data:image\/jpeg/.test(url))name=name.replace(/\.png$/,'.jpg');const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();}
function studioAct(a,el,d){
 const p=P();
 if(plAct(a,d))return true;
 switch(a){
  case 'studio':ST3.tab='hub';ST3.keep=null;go('studio');return true;
  case 'stab':{const t=d.t;if(t==='story'){CS.tale.show=false;go('tale');return true;}ST3.tab=t;ST3.saved=false;ST3.keep=null;PL.sel=-1;go('studio');return true;}
  case 'dcol':ST3.colour=d.c;ST3.erase=false;ST3.magic=false;sfx('tap');drawSel();return true;
  case 'dsize':ST3.size=+d.v;drawSel();return true;
  case 'dmagic':ST3.magic=!ST3.magic;ST3.erase=false;drawSel();return true;
  case 'derase':ST3.erase=!ST3.erase;ST3.magic=false;drawSel();return true;
  case 'dundo':pcUndo();return true;
  case 'dclear':startFresh();return true;
  case 'dsave':{const u=canvasPng();if(u){clearDraft('draw');saved10('draw',u);msg('Saved to My pictures!');}return true;}
  case 'ddl':{const u=canvasPng();if(u)download(u,'my-gintora-picture.png');return true;}
  case 'dprint':{const u=canvasPng();if(u)printImage(u);return true;}
  case 'cpage':ST3.page=+d.i;ST3.saved=false;render();return true;
  case 'cfill':{const f=ST3.fills[ST3.page]=ST3.fills[ST3.page]||{};f[+d.r]=ST3.colour;ST3.saved=false;sfx('pop');el.setAttribute('fill',ST3.colour);el.classList.remove('pop');void el.getBoundingClientRect();el.classList.add('pop');return true;}
  case 'cclear':ST3.fills[ST3.page]={};render();return true;
  case 'csave':svgToPng(pageSVG(ST3.page,ST3.fills[ST3.page]||{},true),u=>{if(u){addArt('colour',u);ST3.saved=true;sfx('win');bigCheer(1);msg('Saved to My pictures!');}});return true;
  case 'sbg':ST3.scene.bg=+d.i;render();return true;
  case 'ssave':addArt('scene',JSON.parse(JSON.stringify(ST3.scene)));ST3.saved=true;sfx('win');bigCheer(1);msg('Saved to My pictures!');return true;
  case 'dset':{const c=p.dragon=p.dragon||defDragon();c[d.key]=d.v;ST3.saved=false;save();render();return true;}
  case 'dspots':{const c=p.dragon=p.dragon||defDragon();c.spots=!c.spots;save();render();return true;}
  case 'dsavedragon':{const c=p.dragon=p.dragon||defDragon();c.name=(($('#dname')||{}).value||c.name).trim().slice(0,12)||'Spark';save();addArt('dragon',JSON.parse(JSON.stringify(c)));ST3.saved=true;sfx('win');bigCheer(1);render();say(c.name+' is ready!');return true;}
  case 'gdel':{const l=artLoad().filter(x=>x.id!==d.id);artSave(l);render();return true;}
  case 'gdl':{const a=artLoad().find(x=>x.id===d.id);if(a&&typeof a.data==='string')download(a.data,'my-gintora-picture.png');return true;}
 }
 return false;
}
function printImage(url){
 const b=document.createElement('div');b.id='printbox';b.innerHTML=`<img src="${url}" alt="My picture">`;document.body.appendChild(b);printNow('art');setTimeout(()=>b.remove(),500);
}
function afterStudio(){
 if(screen!=='studio')return;
 if(ST3.tab==='draw')setupDraw();
 if(ST3.tab==='scene')bindPlacer('plc1');
 if(ST3.tab==='dragon'){const i=$('#dname');if(i)i.addEventListener('input',()=>{const p=P();p.dragon=p.dragon||defDragon();p.dragon.name=i.value.slice(0,12);save();});}
}
