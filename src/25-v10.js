/* ===== 25-v10.js : premium drawing engine + the new drawing and painting games =====
   Smoothed strokes with velocity-aware width, undo, safe "start fresh", draft autosave, sound, and ten new games. */
const AR={col:'#ff7b5c',size:10,mir:2,brush:'glow',surf:'sand',tool:'pen',mix:'r',hear:0,fresh:0,sp:0,said:'',
 dots:{pic:0,i:0,step:1,miss:0,fill:null},shp:{pic:0,sel:null,fill:{},miss:{}},cbn:{pic:0,sel:1,fill:{},miss:0},dn:{k:'3',help:false,fw:false,tries:0},an:{src:null,mo:'float',spark:false}};
const ART_TABS=[['dots','🔵','Dot to dot','Join the numbers to find a picture'],['mirror','🦋','Mirror paint','Draw once, see it copied'],['shapes','🔷','Shape builder','Build a picture from shapes'],['hear','👂','Draw what you hear','Ginny says what to draw'],['mix','🎨','Magic colours','Mix colours by painting'],['brush','🌟','Sparkle brushes','Glow, stars and flowers'],['cbn','🔢','Colour by number','Find the number, tap the colour'],['sand','🏖️','Sand and snow','Draw with your finger'],['dnum','✍️','Draw a number','Draw numbers and letters'],['anim','🪄','Bring it to life','Make a picture move']];
STUDIO_TABS.splice(1,0,...ART_TABS);
const ARTSET=ART_TABS.map(t=>t[0]);
const TIPKEY={dots:'v10_dots',mirror:'v10_mirror',shapes:'v10_shapes',hear:'v10_hear',mix:'v10_mix',brush:'v10_brush',cbn:'v10_cbn',sand:'v10_sand',dnum:'v10_dnum',anim:'v10_anim'};
const p10=()=>{const p=P();if(!p)return {};p.v10=p.v10||{};p.v10.dn=p.v10.dn||{};p.v10.four=p.v10.four||{};p.v10.made=p.v10.made||{};p.v10.path=p.v10.path||{d:'',done:{},base:{}};return p.v10;};
const palFor=()=>{const p=P();return (p&&p.band<=1)?[0,2,3,5,6,7].map(i=>PALETTE[i]):PALETTE.slice(0,10);};
const palHTML=(sel,act)=>{const l=palFor();return `<div class="pal ${l.length<8?'big':''}" role="group" aria-label="Colours">${l.map(c=>`<button class="sw ${sel===c?'sel':''}" data-act="${act||'acol'}" data-c="${c}" style="background:${c}" aria-label="Colour ${c}"></button>`).join('')}</div>`;};
const whiteBg=x=>{x.fillStyle='#fff';x.fillRect(0,0,320,320);};
/* ---------- the canvas engine ---------- */
const CV={el:null,x:null,o:null,hist:[],dpr:1,tex:null,hue:0};
const draftKey=k=>'gintora.dr.'+((P()||{}).id||'x')+'.'+k;
function canvasFlat(cv,bgc,size){const s=size||240,t=document.createElement('canvas');t.width=t.height=s;const g=t.getContext('2d');g.fillStyle=bgc||'#fff';g.fillRect(0,0,s,s);g.drawImage(cv,0,0,s,s);return t.toDataURL('image/jpeg',.85);}
function drawSeg(x,A,C,B,st,stamp){
 const w=Math.max(1,(st.w||10)*(st.wf||1)),dot=A.x===B.x&&A.y===B.y;x.save();
 if(st.comp)x.globalCompositeOperation=st.comp;if(st.alpha!=null)x.globalAlpha=st.alpha;
 const path=()=>{x.beginPath();x.moveTo(A.x,A.y);x.quadraticCurveTo(C.x,C.y,B.x,B.y);};
 const dotAt=(col,r)=>{x.fillStyle=col;x.beginPath();x.arc(B.x,B.y,r,0,7);x.fill();};
 switch(st.type){
  case 'stamp':if(stamp){x.font=(st.size||30)+'px serif';x.textAlign='center';x.textBaseline='middle';x.translate(B.x,B.y);x.rotate((Math.random()-.5)*.9);x.fillText(pick(st.glyphs),0,0);}break;
  case 'sanderase':{const n=Math.max(1,Math.ceil(Math.hypot(B.x-A.x,B.y-A.y)/4));for(let i=1;i<=n;i++){const q={x:A.x+(B.x-A.x)*i/n,y:A.y+(B.y-A.y)*i/n};x.save();x.beginPath();x.arc(q.x,q.y,w/2+3,0,7);x.clip();x.drawImage(CV.tex,0,0,320,320);x.restore();}break;}
  case 'glow':{x.globalCompositeOperation='lighter';x.shadowColor=st.col;x.shadowBlur=16;if(dot)dotAt(st.col,w*.35);else{x.strokeStyle=st.col;x.lineWidth=w*.7;path();x.stroke();x.shadowBlur=0;x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=Math.max(1,w*.2);path();x.stroke();}break;}
  case 'ribbon':{CV.hue=(CV.hue+6)%360;const c1=`hsl(${CV.hue},95%,62%)`;if(dot)dotAt(c1,w*.6);else{x.strokeStyle=c1;x.lineWidth=w*1.25;path();x.stroke();x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=Math.max(1,w*.3);x.translate(-w*.2,-w*.2);path();x.stroke();}break;}
  case 'rainbow':{CV.hue=(CV.hue+9)%360;const c1=`hsl(${CV.hue},90%,58%)`;if(dot)dotAt(c1,w/2);else{x.strokeStyle=c1;x.lineWidth=w;path();x.stroke();}break;}
  case 'sand':{if(dot)dotAt('rgba(140,100,50,.45)',w/2);else{x.lineWidth=w;x.strokeStyle='rgba(255,247,222,.7)';x.save();x.translate(-1,-1);path();x.stroke();x.restore();x.strokeStyle='rgba(120,84,40,.5)';x.save();x.translate(1.2,1.2);path();x.stroke();x.restore();x.strokeStyle='rgba(165,125,70,.35)';x.lineWidth=w*.7;path();x.stroke();}break;}
  default:{if(dot)dotAt(st.col,w/2);else{x.strokeStyle=st.col;x.lineWidth=w;path();x.stroke();}}
 }
 x.restore();
}
function pcInit(cv,o){
 const dpr=Math.min(2,window.devicePixelRatio||1);cv.width=cv.height=Math.round(320*dpr);
 const x=cv.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);x.lineCap=x.lineJoin='round';
 Object.assign(CV,{el:cv,x,o,hist:[],dpr});if(o.bg)o.bg(x);
 if(o.draft){try{const u=localStorage.getItem(draftKey(o.draft));if(u){const im=new Image();im.onload=()=>{x.save();x.globalCompositeOperation='source-over';x.drawImage(im,0,0,320,320);x.restore();};im.src=u;}}catch(e){}}
 let down=false,a=null,m0=null,lastT=0,wf=1,stampP=null,swT=0,dt=null;
 const pos=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*320/r.width,y:(e.clientY-r.top)*320/r.height};};
 const run=(A,C,B,st,stamp)=>{const T=o.tf?o.tf():[null];T.forEach(f=>{const m=q=>f?f(q):q;drawSeg(x,m(A),m(C),m(B),st,stamp);});};
 const snap=()=>{try{CV.hist.push(x.getImageData(0,0,cv.width,cv.height));if(CV.hist.length>8)CV.hist.shift();}catch(e){}};
 const swish=()=>{if(!o.swish||!DB.settings.sound)return;const n=Date.now();if(n-swT<130)return;swT=n;const c=ctx();if(c)nz(c.currentTime+.005,.09,{f:2600,q:.5,vol:.014,type:'highpass'});};
 const draft=()=>{if(!o.draft)return;clearTimeout(dt);dt=setTimeout(()=>{try{localStorage.setItem(draftKey(o.draft),canvasFlat(cv,'#fff',320));}catch(e){}},500);};
 cv.onpointerdown=e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId);}catch(_){}down=true;snap();const p=pos(e);a=p;m0=p;lastT=performance.now();wf=1;stampP=null;
  const st=o.style(e);st.wf=1;if(st.type==='stamp')stampP=p;run(p,p,p,st,true);ST3.saved=false;if(o.start)o.start(p,e);if(o.move)o.move(p,e,st);};
 const step=ev=>{const p=pos(ev),now=performance.now(),d=Math.hypot(p.x-a.x,p.y-a.y);if(d<1.2)return;const sp=d/Math.max(1,now-lastT);lastT=now;
  const tg=(ev.pointerType==='pen'&&ev.pressure>0)?.5+ev.pressure:clamp(1.18-sp*.32,.58,1.18);wf+=(tg-wf)*.3;
  const mid={x:(a.x+p.x)/2,y:(a.y+p.y)/2},st=o.style(ev);st.wf=wf;
  let sn=false;if(st.type==='stamp'&&(!stampP||Math.hypot(mid.x-stampP.x,mid.y-stampP.y)>=(st.gap||26))){sn=true;stampP=mid;}
  run(m0,a,mid,st,sn);m0=mid;a=p;swish();if(o.move)o.move(mid,ev,st);};
 cv.onpointermove=e=>{if(!down)return;const l=(e.getCoalescedEvents&&e.getCoalescedEvents())||[];(l.length?l:[e]).forEach(step);};
 const up=()=>{if(!down)return;down=false;if(a&&m0){const st=o.style({});st.wf=wf;if(st.type!=='stamp')run(m0,a,a,st,false);}draft();if(o.end)o.end();};
 cv.onpointerup=up;cv.onpointercancel=up;
}
function pcUndo(){if(CV.x&&CV.hist.length){CV.x.putImageData(CV.hist.pop(),0,0);sfx('pop');}}
function pcClear(){const o=CV.o;if(!CV.x||!o)return;CV.x.save();CV.x.setTransform(CV.dpr,0,0,CV.dpr,0,0);CV.x.clearRect(0,0,320,320);CV.x.restore();if(o.bg)o.bg(CV.x);CV.hist=[];if(o.draft)try{localStorage.removeItem(draftKey(o.draft));}catch(e){}sfx('whoosh');}
function startFresh(){
 if(!AR.fresh){AR.fresh=1;toast9(SPECIAL.v10_start_fresh);say(SPECIAL.v10_start_fresh,'v10_start_fresh');setTimeout(()=>{AR.fresh=0;},3500);return;}
 AR.fresh=0;pcClear();
}
function setupDraw(){
 const cv=$('#dc');if(!cv)return;ST3.cv=cv;
 pcInit(cv,{bg:whiteBg,draft:'draw',swish:1,style:()=>ST3.erase?{type:'pen',col:'#fff',w:ST3.size*2.4}:ST3.magic?{type:'rainbow',w:ST3.size}:{type:'pen',col:ST3.colour,w:ST3.size},
  move:(p,e)=>{if(ST3.magic&&!DB.settings.calm&&Date.now()-AR.sp>55){AR.sp=Date.now();trailSpark(e.clientX,e.clientY);}}});
}
function drawSel(){
 document.querySelectorAll('[data-act=dcol]').forEach(b=>b.classList.toggle('sel',b.dataset.c===ST3.colour&&!ST3.erase&&!ST3.magic));
 document.querySelectorAll('[data-act=dsize]').forEach(b=>b.classList.toggle('sel',+b.dataset.v===ST3.size));
 document.querySelectorAll('[data-act=dmagic]').forEach(b=>b.classList.toggle('sel',!!ST3.magic));
 document.querySelectorAll('[data-act=derase]').forEach(b=>b.classList.toggle('sel',!!ST3.erase));
}
/* ---------- saving ---------- */
function pathMark(k){try{const v=p10();if(v.path){if(v.path.d!==today())v.path={d:today(),done:{},base:{}};v.path.done[k]=1;}}catch(e){}}
function saved10(kind,u,extra){
 addArt(kind,u,extra);ST3.saved=true;AR.fresh=0;const v=p10();v.made[kind]=(v.made[kind]||0)+1;pathMark('make');save();
 sfx('chime');bigCheer(1);toast9('💾 '+SPECIAL.v10_saved);
}
function clearDraft(k){try{localStorage.removeItem(draftKey(k));}catch(e){}}
function svgBoard(inner,cls){return `<svg class="board ${cls||''}" viewBox="0 0 100 100" role="img" aria-label="Picture board">${inner}</svg>`;}
/* ---------- shapes ---------- */
function shapeEl(k,x,y,w,h,c,extra){
 const e=extra||'';
 if(k==='triangle')return `<polygon points="${x+w/2},${y} ${x+w},${y+h} ${x},${y+h}" fill="${c}" ${e}/>`;
 if(k==='circle')return `<ellipse cx="${x+w/2}" cy="${y+h/2}" rx="${w/2}" ry="${h/2}" fill="${c}" ${e}/>`;
 if(k==='half')return `<path d="M${x},${y} L${x+w},${y} A${w/2},${h} 0 0 1 ${x},${y} Z" fill="${c}" ${e}/>`;
 return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5" fill="${c}" ${e}/>`;
}
function shapesSVG(forSave){
 const S=AR.shp,pic=SHAPEP[S.pic];
 const inner=pic.slots.map((s,i)=>{const f=S.fill[i];
  if(f)return shapeEl(s.k,s.x,s.y,s.w,s.h,s.c,'stroke="rgba(0,0,0,.25)" stroke-width="1"');
  if(forSave)return '';
  return `<g class="slot" data-act="shslot" data-i="${i}" tabindex="0" role="button" aria-label="Empty place for a shape">${shapeEl(s.k,s.x,s.y,s.w,s.h,'rgba(255,255,255,.55)','stroke="#7b8aa8" stroke-width="1.2" stroke-dasharray="3 2.4"')}<rect x="${Math.min(s.x-3,s.x)}" y="${s.y-3}" width="${s.w+6}" height="${s.h+6}" fill="transparent"/></g>`;}).join('');
 return svgBoard((forSave?'<rect width="100" height="100" fill="#e8f6ff"/>':'')+inner);
}
/* ---------- colour by number ---------- */
function cbnEl(r,fill,i,extra){
 const a=r.a,f=fill,e=extra||'';
 if(r.s==='e')return `<ellipse cx="${a[0]}" cy="${a[1]}" rx="${a[2]}" ry="${a[3]}" fill="${f}" ${e}/>`;
 if(r.s==='c')return `<circle cx="${a[0]}" cy="${a[1]}" r="${a[2]}" fill="${f}" ${e}/>`;
 if(r.s==='r')return `<rect x="${a[0]}" y="${a[1]}" width="${a[2]}" height="${a[3]}" rx="1.5" fill="${f}" ${e}/>`;
 return `<polygon points="${a.map(q=>q.join(',')).join(' ')}" fill="${f}" ${e}/>`;
}
function cbnCentre(r){const a=r.a;if(r.s==='e'||r.s==='c')return [a[0],a[1]];if(r.s==='r')return [a[0]+a[2]/2,a[1]+a[3]/2];const n=a.length;return [a.reduce((s,q)=>s+q[0],0)/n,a.reduce((s,q)=>s+q[1],0)/n+(n===3?4:0)];}
function cbnSVG(forSave){
 const C=AR.cbn,pic=CBNP[C.pic],young=(P()||{band:2}).band<=1;
 const inner=pic.r.map((r,i)=>{const done=C.fill[i],[cx,cy]=cbnCentre(r);
  const body=cbnEl(r,done?CBN_COL[r.n]:'#fffdf7',i,`stroke="#6b5b4a" stroke-width="1.1"`);
  if(forSave)return body;
  const lab=done?'':(young?`<circle cx="${cx}" cy="${cy}" r="3.4" fill="${CBN_COL[r.n]}" stroke="#6b5b4a" stroke-width=".6"/>`:`<text x="${cx}" y="${cy+2.2}" text-anchor="middle" font-size="7" font-weight="800" fill="#4a3d33">${r.n}</text>`);
  return `<g data-act="cbr" data-i="${i}" tabindex="0" role="button" aria-label="${done?'Coloured':'Region number '+r.n}">${body}${lab}</g>`;}).join('');
 return svgBoard((forSave?'<rect width="100" height="100" fill="#fff"/>':'')+inner);
}
/* ---------- dot to dot ---------- */
function dotsSVG(forSave){
 const D=AR.dots,pic=DOTP[D.pic],pts=pic.pts,n=pts.length,done=D.i>=n;
 let s='';
 if(done)s+=`<polygon points="${pts.map(q=>q.join(',')).join(' ')}" fill="${D.fill||pic.col}" stroke="#6b5b4a" stroke-width="1.4" stroke-linejoin="round"/>`;
 else if(D.i>1)s+=`<polyline points="${pts.slice(0,D.i).map(q=>q.join(',')).join(' ')}" fill="none" stroke="#6b5b4a" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>`;
 if(!forSave&&!done)s+=pts.map((q,i)=>{const l=(i+1)*D.step,tapped=i<D.i,nx=i===D.i&&D.miss>=2;
  return `<g data-act="dtap" data-i="${i}" tabindex="0" role="button" aria-label="Dot ${l}"><circle cx="${q[0]}" cy="${q[1]}" r="9" fill="transparent"/><circle class="${nx?'dnx':''}" cx="${q[0]}" cy="${q[1]}" r="3.6" fill="${tapped?'#6fd3bd':nx?'#ffd36b':'#fff'}" stroke="#6b5b4a" stroke-width=".9"/><text x="${q[0]+(q[0]>50?-5.4:5.4)}" y="${q[1]-3.4}" text-anchor="middle" font-size="${String(l).length>2?3.6:4.4}" font-weight="800" fill="#4a3d33">${l}</text></g>`;}).join('');
 return svgBoard((forSave?'<rect width="100" height="100" fill="#fff"/>':'')+s);
}
/* ---------- views ---------- */
const tipCard=t=>`<div class="card tipc"><span>${esc(SPECIAL[TIPKEY[t]])}</span> <button class="btn" data-act="aspeak" aria-label="Hear Ginny">🔊</button></div>`;
const cvCard=(extra)=>`<div class="card drawcard pcard"><div class="cvstack"><canvas id="pc" aria-label="Drawing board"></canvas>${extra||''}</div></div>`;
const sizesHTML=()=>`<div class="row" role="group" aria-label="Brush size">${[[6,'•','Thin'],[12,'●','Medium'],[22,'⬤','Thick']].map(([v,l,n])=>`<button class="btn ${AR.size===v?'sel':''}" data-act="asize" data-v="${v}" aria-label="${n}">${l}</button>`).join('')}</div>`;
const toolsHTML=(sel)=>`<div class="row" role="group" aria-label="Tools">${(sel||[['pen','✏️','Pen'],['rainbow','🌈','Rainbow'],['erase','🧽','Rubber']]).map(([k,e,n])=>`<button class="btn ${AR.tool===k?'sel':''}" data-act="atool" data-k="${k}" aria-label="${n}">${e}</button>`).join('')}</div>`;
const actsHTML=(dl)=>`<div class="row"><button class="btn" data-act="aundo" aria-label="Undo">↩️</button><button class="btn" data-act="afresh" aria-label="Start fresh">🗑️</button><button class="btn primary" data-act="asave">💾 Save</button>${dl===false?'':'<button class="btn" data-act="adl" aria-label="Download">📥</button><button class="btn" data-act="aprint" aria-label="Print">🖨️</button>'}</div><div class="msg" id="msg" aria-live="polite">${ST3.saved?SPECIAL.v10_saved:''}</div>`;
const guideSVG=m=>`<svg class="guide" viewBox="0 0 100 100" aria-hidden="true"><line x1="50" y1="0" x2="50" y2="100"/>${m>=4?'<line x1="0" y1="50" x2="100" y2="50"/>':''}${m>=8?'<line x1="0" y1="0" x2="100" y2="100"/><line x1="100" y1="0" x2="0" y2="100"/>':''}</svg>`;
function viewArt(t){
 const meta=ART_TABS.find(x=>x[0]===t);if(!meta)return '<section class="screen"></section>';
 const head=sBack(meta[2])+tipCard(t),p=P();
 if(t==='dots'){
  const D=AR.dots,pic=DOTP[D.pic],steps=p.band<=1?[1]:p.band===2?[1,2]:[1,2,5,10],done=D.i>=pic.pts.length;
  return `<section class="screen">${head}<div class="card drawcard">${dotsSVG(false)}</div>
  <div class="row pgsel" role="group" aria-label="Pictures">${DOTP.map((q,i)=>`<button class="btn ${AR.dots.pic===i?'sel':''}" data-act="dpic" data-i="${i}">${['⭐','🏠','🐟','⛵','🚀','🌳','💗'][i]}</button>`).join('')}</div>
  ${steps.length>1?`<div class="row" role="group" aria-label="Count in">${steps.map(s=>`<button class="btn ${D.step===s?'sel':''}" data-act="dstep" data-v="${s}">${s===1?'Count 1s':'Count in '+s+'s'}</button>`).join('')}</div>`:''}
  ${done?`<div class="card tipc"><b>🎉 It is ${pic.n}!</b></div>${palHTML(D.fill||pic.col,'dfill')}<div class="row"><button class="btn" data-act="afresh">🔁 Again</button><button class="btn primary" data-act="asave">💾 Save</button><button class="btn" data-act="adl" aria-label="Download">📥</button></div>`:''}
  <div class="msg" id="msg" aria-live="polite">${ST3.saved?SPECIAL.v10_saved:''}</div></section>`;
 }
 if(t==='mirror')return `<section class="screen">${head}${cvCard(guideSVG(AR.mir))}<div class="row" role="group" aria-label="Mirror type">${[[2,'◧','Two sides'],[4,'⊞','Four corners'],[8,'✳️','Kaleidoscope']].map(([v,l,n])=>`<button class="btn ${AR.mir===v?'sel':''}" data-act="amir" data-v="${v}" aria-label="${n}">${l} ${n}</button>`).join('')}</div>${palHTML(AR.col)}${sizesHTML()}${toolsHTML()}${actsHTML()}</section>`;
 if(t==='hear')return `<section class="screen">${sBack(meta[2])}<div class="card tipc hearc"><b>${esc(HEARP[AR.hear])}</b> <button class="btn" data-act="aspeak" aria-label="Hear it again">🔊</button><button class="btn" data-act="anext" aria-label="Another idea">🎲</button></div>${cvCard()}${palHTML(AR.col)}${sizesHTML()}${toolsHTML()}${actsHTML()}</section>`;
 if(t==='mix')return `<section class="screen">${head}${cvCard()}<div class="pal big" role="group" aria-label="Paint colours">${Object.entries(MIXC).map(([k,v])=>`<button class="sw ${AR.mix===k?'sel':''}" data-act="mixsel" data-k="${k}" style="background:${v.c}" aria-label="${v.n}"></button>`).join('')}</div>${sizesHTML()}${actsHTML()}</section>`;
 if(t==='brush')return `<section class="screen">${head}${cvCard()}<div class="row" role="group" aria-label="Brushes">${GALLERY_BRUSH.map(([k,e,n])=>`<button class="btn ${AR.brush===k?'sel':''}" data-act="abrush" data-k="${k}" aria-label="${n}">${e} ${n}</button>`).join('')}</div>${AR.brush==='glow'?palHTML(AR.col):''}${sizesHTML()}${actsHTML()}</section>`;
 if(t==='sand')return `<section class="screen">${head}${cvCard()}<div class="row" role="group" aria-label="Surface"><button class="btn ${AR.surf==='sand'?'sel':''}" data-act="asurf" data-k="sand">🏖️ Sand</button><button class="btn ${AR.surf==='snow'?'sel':''}" data-act="asurf" data-k="snow">❄️ Snow</button></div><div class="row" role="group" aria-label="Tool">${[['pen','☝️','Finger'],['erase','🖐️','Smooth it']].map(([k,e,n])=>`<button class="btn ${AR.tool===k?'sel':''}" data-act="atool" data-k="${k}">${e} ${n}</button>`).join('')}</div>${sizesHTML()}${actsHTML()}</section>`;
 if(t==='shapes'){
  const S=AR.shp,pic=SHAPEP[S.pic],kinds=[...new Set(pic.slots.map(s=>s.k))],done=pic.slots.every((s,i)=>S.fill[i]);
  return `<section class="screen">${head}<div class="card drawcard">${shapesSVG(false)}</div>
  <div class="tray shtray" role="group" aria-label="Shapes">${kinds.map(k=>`<button class="tk shk ${S.sel===k?'sel':''}" data-act="shsel" data-k="${k}" aria-label="${SHAPE_NAME[k]}"><svg viewBox="0 0 30 30" width="44" height="44">${shapeEl(k,3,3,24,24,'#6fa8ff','stroke="#3b64c4" stroke-width="1"')}</svg><small>${SHAPE_NAME[k]}</small></button>`).join('')}</div>
  <div class="row pgsel" role="group" aria-label="Pictures">${SHAPEP.map((q,i)=>`<button class="btn ${S.pic===i?'sel':''}" data-act="shpic" data-i="${i}">${['🏠','🚀','⛵','🤖','🌳'][i]}</button>`).join('')}</div>
  ${done?`<div class="card tipc"><b>🎉 You built ${pic.n}!</b></div><div class="row"><button class="btn" data-act="afresh">🔁 Again</button><button class="btn primary" data-act="asave">💾 Save</button></div>`:''}<div class="msg" id="msg" aria-live="polite">${ST3.saved?SPECIAL.v10_saved:''}</div></section>`;
 }
 if(t==='cbn'){
  const C=AR.cbn,pic=CBNP[C.pic],ns=[...new Set(pic.r.map(r=>r.n))].sort(),done=pic.r.every((r,i)=>C.fill[i]),young=p.band<=1;
  return `<section class="screen">${head}<div class="card drawcard">${cbnSVG(false)}</div>
  <div class="pal big" role="group" aria-label="Colours with numbers">${ns.map(n=>`<button class="sw ${C.sel===n?'sel':''} nsw" data-act="cbsel" data-n="${n}" style="background:${CBN_COL[n]}" aria-label="${CBN_NAME[n]}, number ${n}">${young?'':n}</button>`).join('')}</div>
  <div class="row pgsel" role="group" aria-label="Pictures">${CBNP.map((q,i)=>`<button class="btn ${C.pic===i?'sel':''}" data-act="cbpic" data-i="${i}">${['🐟','🏠','🌼','🚀'][i]}</button>`).join('')}</div>
  ${done?`<div class="card tipc"><b>🎉 ${esc(SPECIAL.v10_cbn_done)}</b></div><div class="row"><button class="btn" data-act="afresh">🔁 Again</button><button class="btn primary" data-act="asave">💾 Save</button></div>`:''}<div class="msg" id="msg" aria-live="polite">${ST3.saved?SPECIAL.v10_saved:''}</div></section>`;
 }
 if(t==='dnum'){
  const N=AR.dn,set=dnSet(),isD=/\d/.test(N.k);
  return `<section class="screen">${sBack(meta[2])}<div class="card tipc hearc"><b>Draw the ${isD?'number':'letter'} ${esc(N.k)}</b> <button class="btn" data-act="aspeak" aria-label="Hear it">🔊</button><button class="btn" data-act="anext" aria-label="Another one">🎲</button></div>
  <div class="card drawcard pcard"><div class="cvstack"><canvas id="pg" aria-hidden="true"></canvas><canvas id="pc" aria-label="Drawing board"></canvas></div></div>
  <div class="row" role="group" aria-label="Pick one">${set.map(k=>`<button class="btn ${N.k===k?'sel':''}" data-act="dnk" data-k="${k}">${k}</button>`).join('')}</div>
  ${palHTML(AR.col)}<div class="row"><button class="btn ${N.help?'sel':''}" data-act="dnhelp">👀 Show helper</button><button class="btn" data-act="aundo" aria-label="Undo">↩️</button><button class="btn" data-act="afresh" aria-label="Start fresh">🗑️</button><button class="btn primary" data-act="dndone">✅ I am done</button><button class="btn" data-act="asave">💾 Save</button></div><div class="msg" id="msg" aria-live="polite">${N.say||''}</div></section>`;
 }
 if(t==='anim'){
  const A=AR.an,l=myArt().filter(a=>typeof a.data==='string'&&a.kind!=='dragon');
  if(!l.length)return `<section class="screen">${sBack(meta[2])}<div class="card tipc"><p>${esc(SPECIAL.v10_anim_none)}</p><button class="btn primary" data-act="stab" data-t="draw">✏️ Draw something</button></div></section>`;
  const cur=l.find(a=>a.id===A.src)||l[l.length-1];A.src=cur.id;
  return `<section class="screen">${head}<div class="card drawcard animstage"><div class="animwrap an-${A.mo}${A.spark?' sparkly':''}"><img src="${cur.data}" alt="Your picture, moving"></div></div>
  <div class="row" role="group" aria-label="How it moves">${MOTIONS.map(([k,e,n])=>`<button class="btn ${A.mo===k?'sel':''}" data-act="anmo" data-k="${k}" aria-label="${n}">${e} ${n}</button>`).join('')}<button class="btn ${A.spark?'sel':''}" data-act="anspark" aria-label="Sparkles">✨</button></div>
  <div class="gal pick">${l.slice(-8).reverse().map(a=>`<button class="tk ${a.id===cur.id?'sel':''}" data-act="anpick" data-id="${a.id}" aria-label="Pick this picture"><img src="${a.data}" alt="" width="56" height="56"></button>`).join('')}</div>
  <div class="row"><button class="btn primary" data-act="ankeep">💾 Keep it moving</button></div><p class="small" style="text-align:center">The whole picture moves. Moving only an arm or a tail is not possible yet.</p><div class="msg" id="msg" aria-live="polite">${ST3.saved?SPECIAL.v10_saved:''}</div></section>`;
 }
 return '<section class="screen"></section>';
}
/* ---------- draw a number or letter: gentle shape coverage, never right or wrong ---------- */
function dnSet(){const p=P(),b=p?p.band:2,dg='0123456789'.split(''),lt='abcdefghijklmnopqrstuvwxyz'.split('');return b<=0?['1','2','3','4','5','o','l','i']:b===1?[...dg,'a','s','t','i','p','n','m','d']:[...dg,...lt];}
function glyphFont(){return 'bold 230px "Trebuchet MS",system-ui,sans-serif';}
function drawGuide(){
 const g=$('#pg');if(!g)return;const dpr=Math.min(2,window.devicePixelRatio||1);g.width=g.height=Math.round(320*dpr);const x=g.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,320,320);
 if(!AR.dn.help)return;x.font=glyphFont();x.textAlign='center';x.textBaseline='middle';x.fillStyle='rgba(47,181,155,.22)';x.fillText(AR.dn.k,160,172);
 x.setLineDash([3,12]);x.lineWidth=3;x.strokeStyle='rgba(47,181,155,.7)';x.strokeText(AR.dn.k,160,172);
}
function dnGrid(draw){const c=document.createElement('canvas');c.width=c.height=40;const g=c.getContext('2d');draw(g);const d=g.getImageData(0,0,40,40).data,m=[];for(let i=0;i<1600;i++)m.push(d[i*4+3]>25?1:0);return m;}
function dnScore(k,inkCv){
 const tpl=dnGrid(g=>{g.scale(40/320,40/320);g.font=glyphFont();g.textAlign='center';g.textBaseline='middle';g.fillStyle='#000';g.lineWidth=44;g.lineJoin='round';g.strokeStyle='#000';g.fillText(k,160,172);g.strokeText(k,160,172);});
 const wide=dnGrid(g=>{g.scale(40/320,40/320);g.font=glyphFont();g.textAlign='center';g.textBaseline='middle';g.fillStyle='#000';g.lineWidth=90;g.lineJoin='round';g.strokeStyle='#000';g.fillText(k,160,172);g.strokeText(k,160,172);});
 const ink=dnGrid(g=>{g.imageSmoothingEnabled=true;g.drawImage(inkCv,0,0,40,40);});
 const tn=tpl.reduce((s,v)=>s+v,0),inn=ink.reduce((s,v)=>s+v,0);let hit=0,out=0;
 for(let i=0;i<1600;i++){if(tpl[i]&&ink[i])hit++;if(ink[i]&&!wide[i])out++;}
 return {cov:tn?hit/tn:0,out:inn?out/inn:1,ink:inn};
}
function dnDone(){
 const N=AR.dn,r=dnScore(N.k,CV.el),ok=r.ink>=22&&r.cov>=.33&&r.out<=.4,v=p10();
 if(r.ink<22){N.say='Draw it with your finger first. ✍️';render();return;}
 if(ok){v.dn[N.k]=(v.dn[N.k]||0)+1;N.say='⭐ '+SPECIAL.v10_dnum_yes;sfx('chime');say(SPECIAL.v10_dnum_yes,'v10_dnum_yes');bigCheer(1);if(screen==='four'){fwBit(8);}save();}
 else{N.say='💛 '+SPECIAL.v10_dnum_try;N.help=true;say(SPECIAL.v10_dnum_try,'v10_dnum_try');}
 const keep=CV.x.getImageData(0,0,CV.el.width,CV.el.height);N.keep=keep;render();
}
/* ---------- wiring after each render ---------- */
function styFor(t){
 const s=AR.size;
 if(t==='mirror'||t==='hear')return AR.tool==='erase'?{type:'pen',col:'#fff',w:s*2.4}:AR.tool==='rainbow'?{type:'rainbow',w:s}:{type:'pen',col:AR.col,w:s};
 if(t==='dnum')return AR.tool==='erase'?{type:'pen',comp:'destination-out',col:'#000',w:s*2.4}:{type:'pen',col:AR.col,w:Math.max(s,12)};
 if(t==='mix')return {type:'pen',comp:'multiply',alpha:.55,col:MIXC[AR.mix].c,w:s*1.7};
 if(t==='sand')return AR.tool==='erase'?{type:'sanderase',w:s*2.2}:{type:'sand',w:s};
 if(t==='brush'){const b=AR.brush;return b==='glow'?{type:'glow',col:AR.col,w:s*1.4}:b==='ribbon'?{type:'ribbon',w:s}:{type:'stamp',gap:s*2.2+12,size:s*2.2+16,glyphs:b==='stars'?['⭐','✨','💫','🌟']:b==='flowers'?['🌸','🌼','🌷','🌺']:['💖','💗','💕','💜']};}
 return {type:'pen',col:AR.col,w:s};
}
const MIXG={};
function mixTrack(p){
 const cell=Math.floor(p.x/14)+Math.floor(p.y/14)*24,bit=AR.mix==='r'?1:AR.mix==='y'?2:4,old=MIXG[cell]||0;MIXG[cell]=old|bit;
 if(old&&!(old&bit)){const m=MIXN[old|bit];if(m&&!MIXG['t'+(old|bit)]){MIXG['t'+(old|bit)]=1;toast9(`${m[1]} ${m[2]} make ${m[0]}!`);}}
}
function afterArt(){
 if(screen!=='studio')return;const t=ST3.tab;if(!ARTSET.includes(t))return;
 const cv=$('#pc');
 if(AR.said!==t){AR.said=t;if(TIPKEY[t])later(()=>say(SPECIAL[TIPKEY[t]],TIPKEY[t]),400);}
 if(t==='mirror')pcInit(cv,{bg:whiteBg,draft:'mirror',swish:1,tf:mirTf,style:()=>styFor('mirror')});
 else if(t==='hear')pcInit(cv,{bg:whiteBg,draft:'hear',swish:1,style:()=>styFor('hear')});
 else if(t==='mix'){for(const k in MIXG)delete MIXG[k];pcInit(cv,{bg:whiteBg,draft:null,swish:1,style:()=>styFor('mix'),move:p=>mixTrack(p)});}
 else if(t==='brush')pcInit(cv,{bg:x=>{const g=x.createLinearGradient(0,0,0,320);g.addColorStop(0,'#141a3d');g.addColorStop(1,'#2b2a63');x.fillStyle=g;x.fillRect(0,0,320,320);for(let i=0;i<40;i++){x.fillStyle='rgba(255,255,255,'+(.2+Math.random()*.5)+')';x.fillRect(Math.random()*320,Math.random()*320,1.4,1.4);}},draft:'brush',swish:0,style:()=>styFor('brush')});
 else if(t==='sand'){pcInit(cv,{bg:x=>{CV.tex=makeTex(AR.surf);x.drawImage(CV.tex,0,0,320,320);},draft:null,swish:1,style:()=>styFor('sand')});}
 else if(t==='dnum'){drawGuide();pcInit(cv,{bg:null,draft:null,swish:1,style:()=>styFor('dnum')});if(AR.dn.keep){try{CV.x.putImageData(AR.dn.keep,0,0);}catch(e){}}}
}
function makeTex(kind){const c=document.createElement('canvas');c.width=c.height=Math.round(320*CV.dpr);const g=c.getContext('2d');g.scale(CV.dpr,CV.dpr);
 g.fillStyle=kind==='sand'?'#f0d9a2':'#eef5ff';g.fillRect(0,0,320,320);
 for(let i=0;i<2600;i++){const l=Math.random();g.fillStyle=kind==='sand'?(l<.5?'rgba(190,150,90,.35)':'rgba(255,248,225,.5)'):(l<.5?'rgba(160,190,230,.25)':'rgba(255,255,255,.85)');g.fillRect(Math.random()*320,Math.random()*320,1.4,1.4);}
 return c;}
function mirTf(){const m=AR.mir;if(m===2)return[null,q=>({x:320-q.x,y:q.y})];if(m===4)return[null,q=>({x:320-q.x,y:q.y}),q=>({x:q.x,y:320-q.y}),q=>({x:320-q.x,y:320-q.y})];const L=[];for(let k=0;k<8;k++){const a=k*Math.PI/4,co=Math.cos(a),si=Math.sin(a);L.push(q=>({x:160+(q.x-160)*co-(q.y-160)*si,y:160+(q.x-160)*si+(q.y-160)*co}));}return L;}
/* ---------- the picture shelf on Ginny's wall and the grown-up tidy-up ---------- */
function wallHTML(){
 const l=myArt().filter(a=>typeof a.data==='string'&&a.kind!=='dragon').slice(-4);
 if(!l.length)return '';
 return `<div class="card wallc"><b>🖼️ Pictures on Ginny's wall</b><div class="wall">${l.map(a=>`<button class="frame ${a.an?'an-'+a.an:''}" data-act="stab" data-t="gallery" aria-label="See my pictures"><img src="${a.data}" alt="${esc(a.cap||'A picture you made')}"></button>`).join('')}</div></div>`;
}
function artCard(){
 const all=artLoad(),kb=Math.round(all.reduce((s,a)=>s+(typeof a.data==='string'?a.data.length:600),0)/1024);
 return `<div class="card wellc"><h3>Pictures on this device</h3><p class="small">${all.length} saved picture${all.length===1?'':'s'}, about ${kb} KB. Each child keeps their newest 12.</p><div class="row"><button class="btn" data-act="artTidy">Remove the oldest 4 for each child</button><button class="btn danger" data-act="artAll">${AR.artAll?'Tap again to delete all pictures':'Delete all pictures'}</button></div></div>`;
}
/* ---------- actions ---------- */
function act8(a,el,d){
 const p=P();
 switch(a){
  case 'acol':AR.col=d.c;sfx('tap');document.querySelectorAll('[data-act=acol]').forEach(b=>b.classList.toggle('sel',b.dataset.c===d.c));if(AR.tool==='erase')AR.tool='pen';artTools();return true;
  case 'asize':AR.size=+d.v;document.querySelectorAll('[data-act=asize]').forEach(b=>b.classList.toggle('sel',+b.dataset.v===AR.size));return true;
  case 'atool':AR.tool=d.k;sfx('tap');artTools();return true;
  case 'abrush':AR.brush=d.k;sfx('tap');render();return true;
  case 'amir':AR.mir=+d.v;render();return true;
  case 'mixsel':AR.mix=d.k;sfx('tap');document.querySelectorAll('[data-act=mixsel]').forEach(b=>b.classList.toggle('sel',b.dataset.k===d.k));return true;
  case 'asurf':AR.surf=d.k;render();return true;
  case 'aundo':if(ST3.tab==='dnum'&&AR.dn.keep)AR.dn.keep=null;pcUndo();return true;
  case 'aspeak':{const t=ST3.tab;if(t==='hear')say(HEARP[AR.hear]);else if(t==='dnum')say('Draw the '+(/\d/.test(AR.dn.k)?'number ':'letter ')+AR.dn.k);else if(TIPKEY[t])say(SPECIAL[TIPKEY[t]],TIPKEY[t]);return true;}
  case 'anext':{const t=ST3.tab;if(t==='hear'){AR.hear=(AR.hear+1+rnd(0,HEARP.length-2))%HEARP.length;pcClear();render();say(HEARP[AR.hear]);}else if(t==='dnum'){const s=dnSet().filter(k=>k!==AR.dn.k);AR.dn.k=pick(s);AR.dn.help=false;AR.dn.keep=null;AR.dn.say='';render();say('Draw the '+(/\d/.test(AR.dn.k)?'number ':'letter ')+AR.dn.k);}return true;}
  case 'afresh':{const t=ST3.tab;
   if(t==='dots'){AR.dots.i=0;AR.dots.miss=0;AR.dots.fill=null;ST3.saved=false;render();}
   else if(t==='shapes'){AR.shp.fill={};AR.shp.miss={};AR.shp.sel=null;ST3.saved=false;render();}
   else if(t==='cbn'){AR.cbn.fill={};AR.cbn.miss=0;ST3.saved=false;render();}
   else if(t==='dnum'){if(!AR.fresh){AR.fresh=1;toast9(SPECIAL.v10_start_fresh);setTimeout(()=>{AR.fresh=0;},3500);}else{AR.fresh=0;AR.dn.keep=null;AR.dn.say='';render();}}
   else startFresh();return true;}
  case 'dfill':AR.dots.fill=d.c;sfx('tap');render();return true;
  case 'dpic':AR.dots={pic:+d.i,i:0,step:AR.dots.step,miss:0,fill:null};ST3.saved=false;render();return true;
  case 'dstep':AR.dots.step=+d.v;AR.dots.i=0;AR.dots.miss=0;render();return true;
  case 'dtap':{const D=AR.dots,i=+d.i,pic=DOTP[D.pic];if(D.i>=pic.pts.length)return true;
   if(i===D.i){D.i++;D.miss=0;sfx(D.i>=pic.pts.length?'win':'pop');if(D.i>=pic.pts.length){say(SPECIAL.v10_dots_done,'v10_dots_done');bigCheer(2);const v=p10();v.made.dots=(v.made.dots||0)+1;pathMark('make');save();}render();}
   else if(i>D.i){D.miss++;sfx('tap');if(D.miss===2)say(SPECIAL.v10_dots_hint,'v10_dots_hint');render();}
   return true;}
  case 'shsel':AR.shp.sel=d.k;sfx('tap');render();return true;
  case 'shpic':AR.shp={pic:+d.i,sel:null,fill:{},miss:{}};ST3.saved=false;render();return true;
  case 'shslot':{const S=AR.shp,i=+d.i,pic=SHAPEP[S.pic],s=pic.slots[i];if(S.fill[i])return true;
   if(!S.sel){toast9('Pick a shape from below first. 👇');return true;}
   if(S.sel===s.k){S.fill[i]=1;sfx('pop');if(pic.slots.every((q,j)=>S.fill[j])){say(SPECIAL.v10_shapes_done,'v10_shapes_done');bigCheer(2);const v=p10();v.made.shapes=(v.made.shapes||0)+1;pathMark('make');save();}render();}
   else{S.miss[i]=(S.miss[i]||0)+1;sfx('tap');toast9(S.miss[i]>=2?`Look for the ${SHAPE_NAME[s.k]}! 🔍`:'Hmm, that one does not fit there. Try another shape!');}
   return true;}
  case 'cbpic':AR.cbn={pic:+d.i,sel:1,fill:{},miss:0};ST3.saved=false;{const ns=[...new Set(CBNP[AR.cbn.pic].r.map(r=>r.n))].sort();AR.cbn.sel=ns[0];}render();return true;
  case 'cbsel':AR.cbn.sel=+d.n;sfx('tap');render();return true;
  case 'cbr':{const C=AR.cbn,i=+d.i,pic=CBNP[C.pic],r=pic.r[i];if(C.fill[i])return true;
   if(C.sel===r.n){C.fill[i]=1;sfx('pop');if(pic.r.every((q,j)=>C.fill[j])){say(SPECIAL.v10_cbn_done,'v10_cbn_done');bigCheer(2);const v=p10();v.made.cbn=(v.made.cbn||0)+1;pathMark('make');save();}render();}
   else{C.miss++;sfx('tap');toast9(`That one is number ${r.n}. Tap the ${CBN_NAME[r.n]} colour! 🎨`);}
   return true;}
  case 'dnk':AR.dn.k=d.k;AR.dn.help=false;AR.dn.keep=null;AR.dn.say='';render();say('Draw the '+(/\d/.test(d.k)?'number ':'letter ')+d.k);return true;
  case 'dnhelp':AR.dn.help=!AR.dn.help;AR.dn.keep=CV.x?CV.x.getImageData(0,0,CV.el.width,CV.el.height):null;render();return true;
  case 'dndone':dnDone();return true;
  case 'anmo':AR.an.mo=d.k;sfx('tap');render();return true;
  case 'anspark':AR.an.spark=!AR.an.spark;render();return true;
  case 'anpick':AR.an.src=d.id;render();return true;
  case 'ankeep':{const a=artLoad().find(x=>x.id===AR.an.src);if(a){addArt('anim',a.data,{an:AR.an.mo,cap:'Moving picture'});const v=p10();v.made.anim=(v.made.anim||0)+1;pathMark('make');save();ST3.saved=true;sfx('chime');bigCheer(1);toast9('💾 '+SPECIAL.v10_saved);}return true;}
  case 'asave':{const t=ST3.tab,mk=(k,cap)=>{const u=canvasFlat(CV.el,'#fff');if(t!=='dnum')clearDraft(t);saved10(k,u,cap?{cap}:null);};
   if(t==='dots'){svgToPng(dotsSVG(true),u=>{if(u)saved10('dots',u,{cap:'Dot to dot'});});}
   else if(t==='shapes')svgToPng(shapesSVG(true),u=>{if(u)saved10('shapes',u,{cap:'Shape builder'});});
   else if(t==='cbn')svgToPng(cbnSVG(true),u=>{if(u)saved10('cbn',u,{cap:'Colour by number'});});
   else if(t==='hear')mk('hear',HEARP[AR.hear]);
   else if(t==='dnum')mk('dnum','The '+(/\d/.test(AR.dn.k)?'number ':'letter ')+AR.dn.k);
   else if(CV.el)mk(t,{mirror:'Mirror paint',mix:'Magic colours',brush:'Sparkle brush',sand:AR.surf==='sand'?'Sand drawing':'Snow drawing'}[t]);
   return true;}
  case 'adl':{const t=ST3.tab;if(t==='dots')svgToPng(dotsSVG(true),u=>u&&download(u,'my-gintora-dots.png'));else if(CV.el)download(canvasFlat(CV.el,'#fff',480),'my-gintora-picture.jpg');return true;}
  case 'aprint':{if(CV.el){const u=canvasFlat(CV.el,'#fff',480);printImage(u);}return true;}
  case 'artTidy':{const all=artLoad(),pids=[...new Set(all.map(a=>a.pid))];let keep=[];pids.forEach(pid=>{const m=all.filter(a=>a.pid===pid);keep.push(...m.slice(Math.min(4,m.length)));});artSave(keep);render();toast9('Tidied up.');return true;}
  case 'artAll':if(!AR.artAll){AR.artAll=1;setTimeout(()=>{AR.artAll=0;if(screen==='settings')render();},4000);render();}else{AR.artAll=0;artSave([]);render();toast9('All pictures deleted.');}return true;
 }
 return act9(a,el,d);
}
function artTools(){document.querySelectorAll('[data-act=atool]').forEach(b=>b.classList.toggle('sel',b.dataset.k===AR.tool));}
Object.assign(V3,{});
