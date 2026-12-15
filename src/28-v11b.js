/* =====================  v11b: Picture times and Maths by drawing  ===================== */
/* ---------- Picture times: arrays you can count ---------- */
const TM={a:3,b:4,mode:'explore',row:0,msg:'',opts:null,done:false};
const tmMax=p=>p&&p.band>=4?10:5;
function tmNew(){const mx=tmMax(P());TM.a=rnd(2,mx);TM.b=rnd(2,mx);TM.row=0;TM.msg='';TM.opts=null;TM.done=false;}
function tmOpts(){const t=TM.a*TM.b,s=new Set([t]);let g=0;while(s.size<3&&g++<60){const o=t+pick([-TM.b,-TM.a,TM.a,TM.b,-1,1,2,-2]);if(o>0&&o!==t)s.add(o);}return shuffle([...s]);}
const TMHUE=['#ff7b5c','#6fa8ff'];
function tmSVG(){
 const A=TM.a,B=TM.b,cell=Math.min(30,Math.floor(250/B)),rh=Math.min(34,Math.floor(230/A)),w=B*cell+70,h=A*rh+10;let s='';
 for(let r=0;r<A;r++){const y=r*rh+rh/2+5,on=r<TM.row,c=TMHUE[r%2];
  s+=`<g class="tmrow ${on?'on':''} ${r===TM.row&&TM.row<A?'nx':''}" data-act="tmRow" data-i="${r}" tabindex="0" role="button" aria-label="Row ${r+1} of ${A}"><rect x="2" y="${y-rh/2+1}" width="${B*cell+6}" height="${rh-2}" rx="9" fill="${on?c:'#fff'}" opacity="${on?.22:.001}"/>`;
  for(let i=0;i<B;i++)s+=`<circle cx="${6+cell*i+cell/2}" cy="${y}" r="${Math.max(3,cell*.34)}" fill="${c}" stroke="#fff" stroke-width="1.2"/>`;
  if(on)s+=`<text x="${B*cell+16}" y="${y+5}" font-size="15" font-weight="800" fill="#5a4636">${(r+1)*B}</text>`;
  s+='</g>';}
 return `<svg class="tmboard" viewBox="0 0 ${w} ${h}" role="img" aria-label="${A} rows of ${B}">${s}</svg>`;
}
function viewTimes(){
 const p=P(),mx=tmMax(p),q=TM.mode==='quiz',A=TM.a,B=TM.b,t=A*B,all=TM.row>=A;
 const step=(k,l,v)=>`<div class="tmstep"><span>${l}</span><button class="btn" data-act="tmSet" data-k="${k}" data-v="-1" aria-label="Fewer ${l}">−</button><b>${v}</b><button class="btn" data-act="tmSet" data-k="${k}" data-v="1" aria-label="More ${l}">+</button></div>`;
 if(q&&all&&!TM.opts)TM.opts=tmOpts();
 return `<section class="screen"><header class="bar"><button class="btn" data-act="map">⬅️ Worlds</button><h2>Picture times</h2></header>
 <div class="card tmcard"><p class="small">${esc(q?SPECIAL.v11_times_q.replace('altogether?','altogether?'):SPECIAL.v11_times)}</p>
 ${q?`<div class="tmq">${A} groups of ${B}</div>`:`<div class="tmsteps">${step('a','groups',A)}${step('b','in each',B)}</div>`}
 ${tmSVG()}
 ${all&&!q?`<div class="tmeq" role="status">${A} groups of ${B} is <b>${t}</b><small> &nbsp;${A} × ${B} = ${t}</small></div>`:''}
 ${q&&all&&!TM.done?`<div class="tmopts" role="group" aria-label="Answers">${TM.opts.map(o=>`<button class="btn ans" data-act="tmAns" data-v="${o}">${o}</button>`).join('')}</div>`:''}
 ${TM.done?`<div class="tmeq" role="status">🎉 ${A} × ${B} = <b>${t}</b></div><button class="btn primary" data-act="tmNext">Next picture</button>`:''}
 <div class="msg" role="status">${esc(TM.msg)}</div>
 <div class="row">${q?`<button class="btn" data-act="tmExplore">🔍 Explore</button>`:`<button class="btn" data-act="tmFlip" ${all&&A<=mx&&B<=mx?'':'disabled'} aria-label="Flip the picture">🔄 Flip it</button><button class="btn primary" data-act="tmQuiz">🎲 Try one</button>`}</div></div></section>`;
}

/* ---------- Maths by drawing: pizza fractions and the clock ---------- */
const MD={tab:'pizza',n:4,sel:[],q:null,msg:'',done:false,h:3,m:0,ck:{mode:'free',t:null,opts:null,msg:'',done:false}};
const pzCuts=p=>!p||p.band<=2?[2,4]:p.band===3?[2,4,8]:[2,3,4,6,8];
const gcd11=(a,b)=>b?gcd11(b,a%b):a;
function pzSVG(){
 const n=MD.n,R=88,C=100;let s=`<circle cx="${C}" cy="${C}" r="94" fill="#e6b36a"/>`;
 for(let i=0;i<n;i++){const a0=(-90+i*360/n)*Math.PI/180,a1=(-90+(i+1)*360/n)*Math.PI/180,on=MD.sel.includes(i),big=360/n>180?1:0;
  s+=`<g class="pzs ${on?'on':''}" data-act="pzTap" data-i="${i}" tabindex="0" role="button" aria-label="Slice ${i+1} of ${n}${on?', coloured':''}"><path d="M${C},${C} L${(C+R*Math.cos(a0)).toFixed(1)},${(C+R*Math.sin(a0)).toFixed(1)} A${R},${R} 0 ${big} 1 ${(C+R*Math.cos(a1)).toFixed(1)},${(C+R*Math.sin(a1)).toFixed(1)} Z" fill="${on?'#ff7b5c':'#ffd36b'}" stroke="#b87333" stroke-width="2.2" stroke-linejoin="round"/>${on?`<circle cx="${(C+R*.58*Math.cos((a0+a1)/2)).toFixed(1)}" cy="${(C+R*.58*Math.sin((a0+a1)/2)).toFixed(1)}" r="8" fill="#c93d2b"/>`:''}</g>`;}
 return `<svg class="pizza" viewBox="0 0 200 200" role="img" aria-label="Pizza cut into ${n} equal slices">${s}</svg>`;
}
const frHTML=(k,n)=>`<span class="fr" aria-label="${k} over ${n}"><i>${k}</i><i>${n}</i></span>`;
function viewPizza(){
 const n=MD.n,k=MD.sel.length,q=MD.q,g=k?gcd11(k,n):1;
 return `<div class="card mdcard"><p class="small">${esc(q?`Colour ${q.k} of ${q.n} slices.`:SPECIAL.v11_pizza)}</p>
 ${q?'':`<div class="row" role="group" aria-label="Cut the pizza">${pzCuts(P()).map(c=>`<button class="btn ${n===c?'sel':''}" data-act="pzCut" data-n="${c}">${c===2?'Halves':c===3?'Thirds':c===4?'Quarters':c===6?'Sixths':'Eighths'}</button>`).join('')}</div>`}
 ${pzSVG()}
 <div class="pzinfo" role="status">${k?`${frHTML(k,n)} <span>${k} of ${n} slices${g>1?` &nbsp;= ${frHTML(k/g,n/g)}`:''}</span>`:`<span>Tap slices to colour them.</span>`}</div>
 ${MD.done?`<div class="tmeq">🎉 ${esc(MD.msg)}</div><button class="btn primary" data-act="pzNext">Next pizza</button>`:`<div class="msg" role="status">${esc(MD.msg)}</div>`}
 <div class="row">${q&&!MD.done?`<button class="btn primary" data-act="pzCheck">✓ Check</button><button class="btn" data-act="pzExplore">🔍 Explore</button>`:q?'':`<button class="btn" data-act="pzClear">↩️ Clear</button><button class="btn primary" data-act="pzQuiz">🎲 Try one</button>`}</div></div>`;
}
function ckWords(h,m){const nx=h%12+1;if(m===0)return `${h} o'clock`;if(m===30)return `half past ${h}`;if(m===15)return `quarter past ${h}`;if(m===45)return `quarter to ${nx}`;return m<30?`${m} past ${h}`:`${60-m} to ${nx}`;}
const ckDig=(h,m)=>`${h}:${String(m).padStart(2,'0')}`;
function ckSVG(ro,h,m){
 let s='<circle cx="110" cy="110" r="102" fill="#fff" stroke="#6b5b4a" stroke-width="5"/>';
 for(let i=0;i<60;i++){const a=i*6*Math.PI/180,big=i%5===0;s+=`<line x1="${(110+(big?88:93)*Math.sin(a)).toFixed(1)}" y1="${(110-(big?88:93)*Math.cos(a)).toFixed(1)}" x2="${(110+98*Math.sin(a)).toFixed(1)}" y2="${(110-98*Math.cos(a)).toFixed(1)}" stroke="#6b5b4a" stroke-width="${big?2.5:1}"/>`;}
 for(let i=1;i<=12;i++){const a=i*30*Math.PI/180;s+=`<text x="${(110+72*Math.sin(a)).toFixed(1)}" y="${(110-72*Math.cos(a)+7).toFixed(1)}" text-anchor="middle" font-size="20" font-weight="800" fill="#4a3b2e">${i}</text>`;}
 s+=`<line id="ckH" x1="110" y1="110" x2="110" y2="62" stroke="#ff7b5c" stroke-width="9" stroke-linecap="round" transform="rotate(${(h%12)*30+m*.5} 110 110)"/><line id="ckM" x1="110" y1="110" x2="110" y2="28" stroke="#3b64c4" stroke-width="5" stroke-linecap="round" transform="rotate(${m*6} 110 110)"/><circle cx="110" cy="110" r="7" fill="#4a3b2e"/>`;
 return `<svg id="ckface" class="clock ${ro?'ro':''}" viewBox="0 0 220 220" role="img" aria-label="Clock showing ${ckWords(h,m)}" style="touch-action:none">${s}</svg>`;
}
function viewClock(){
 const C=MD.ck,mode=C.mode,ro=mode==='read',t=C.t,h=ro?t.h:MD.h,m=ro?t.m:MD.m;
 return `<div class="card mdcard"><p class="small">${esc(mode==='set'?`Set the clock to ${ckWords(t.h,t.m)}.`:mode==='read'?'What time does the clock show?':SPECIAL.v11_clock)}</p>
 ${ckSVG(ro,h,m)}
 ${ro?'':`<div class="ckrow"><button class="btn" data-act="ckHour" data-v="-1" aria-label="Earlier hour">◀</button><div class="ckdig"><b id="ckDig">${ckDig(MD.h,MD.m)}</b><small id="ckWords">${esc(mode==='set'?'':ckWords(MD.h,MD.m))}</small></div><button class="btn" data-act="ckHour" data-v="1" aria-label="Later hour">▶</button></div>`}
 ${ro&&!C.done?`<div class="tmopts" role="group" aria-label="Answers">${C.opts.map(o=>`<button class="btn ans" data-act="ckPick" data-v="${o}">${o}</button>`).join('')}</div>`:''}
 ${C.done?`<div class="tmeq">🎉 ${esc(SPECIAL.v11_clock_ok)}</div><button class="btn primary" data-act="ckNext">Next clock</button>`:`<div class="msg" role="status">${esc(C.msg)}</div>`}
 <div class="row">${mode==='free'?`<button class="btn" data-act="ckSet">🕒 Set it</button><button class="btn" data-act="ckRead">👀 Read it</button>`:`${mode==='set'&&!C.done?`<button class="btn primary" data-act="ckCheck">✓ Check</button>`:''}<button class="btn" data-act="ckFree">🔍 Explore</button>`}</div></div>`;
}
function ckUpdate(){const hh=$('#ckH'),mm=$('#ckM');if(hh)hh.setAttribute('transform',`rotate(${(MD.h%12)*30+MD.m*.5} 110 110)`);if(mm)mm.setAttribute('transform',`rotate(${MD.m*6} 110 110)`);const d=$('#ckDig'),w=$('#ckWords');if(d)d.textContent=ckDig(MD.h,MD.m);if(w)w.textContent=MD.ck.mode==='set'?'':ckWords(MD.h,MD.m);}
let CKD=false;
function ckAngle(e){const sv=$('#ckface');if(!sv||sv.classList.contains('ro'))return;const r=sv.getBoundingClientRect();let a=Math.atan2(e.clientX-(r.left+r.width/2),-(e.clientY-(r.top+r.height/2)))*180/Math.PI;if(a<0)a+=360;const m=(Math.round(a/30)*5)%60;if(m!==MD.m){MD.m=m;ckUpdate();hap('soft');}}
document.addEventListener('pointerdown',e=>{if(screen==='mdraw'&&e.target.closest&&e.target.closest('#ckface')){CKD=true;ckAngle(e);}},true);
document.addEventListener('pointermove',e=>{if(CKD)ckAngle(e);},true);
document.addEventListener('pointerup',()=>{CKD=false;},true);document.addEventListener('pointercancel',()=>{CKD=false;},true);
function ckTarget(){const b=P().band,pool=b>=4?[0,15,30,45,0,30,5,10,20,25,35,40,50,55]:[0,30],h=rnd(1,12),m=pick(pool);return {h,m};}
function ckOpts(t){const want=ckDig(t.h,t.m),c=[{h:t.m/5||12,m:(t.h*5)%60},{h:t.h%12+1,m:t.m},{h:t.h,m:(t.m+30)%60},{h:(t.h+10)%12+1,m:t.m}],o=[want];c.forEach(x=>{const s=ckDig(x.h,x.m);if(!o.includes(s)&&o.length<3)o.push(s);});return shuffle(o);}
function viewMdraw(){
 const p=P(),clock=p.band>=3;if(MD.tab==='clock'&&!clock)MD.tab='pizza';
 return `<section class="screen"><header class="bar"><button class="btn" data-act="map">⬅️ Worlds</button><h2>Maths by drawing</h2></header>
 <div class="row" role="tablist" aria-label="Maths games"><button class="btn ${MD.tab==='pizza'?'sel':''}" role="tab" aria-selected="${MD.tab==='pizza'}" data-act="mdTab" data-t="pizza">🍕 Pizza fractions</button>${clock?`<button class="btn ${MD.tab==='clock'?'sel':''}" role="tab" aria-selected="${MD.tab==='clock'}" data-act="mdTab" data-t="clock">🕒 Clock</button>`:''}</div>
 ${MD.tab==='clock'?viewClock():viewPizza()}</section>`;
}

/* ---------- actions ---------- */
function act11(a,el,d){
 const p=P();
 switch(a){
  case 'times':TM.row=0;TM.mode='explore';TM.msg='';TM.done=false;TM.opts=null;go('times');return true;
  case 'mdraw':go('mdraw');return true;
  case 'tmSet':{const mx=tmMax(p),k=d.k;TM[k]=Math.max(1,Math.min(mx,TM[k]+(+d.v)));TM.row=0;TM.msg='';sfx('pop');render();return true;}
  case 'tmRow':{const i=+d.i;if(TM.done)return true;if(i!==TM.row){if(TM.row<TM.a){TM.msg=SPECIAL.v11_times_nudge;render();}return true;}
   TM.row++;TM.msg='';sfxNum(TM.row);say(String(TM.row*TM.b));render();if(TM.mode==='quiz'&&TM.row>=TM.a)say(SPECIAL.v11_times_q,'v11_times_q');return true;}
  case 'tmAns':{const v=+d.v,t=TM.a*TM.b;if(v===t){TM.done=true;TM.msg=SPECIAL.v11_times_ok;p11().times[TM.a+'x'+TM.b]=1;save();sfx('win');hap('win');say(SPECIAL.v11_times_ok,'v11_times_ok');}
   else{TM.msg=SPECIAL.v11_times_try;TM.row=0;TM.opts=null;sfx('oops');say(SPECIAL.v11_times_try,'v11_times_try');}render();return true;}
  case 'tmFlip':{const mx=tmMax(p);if(TM.a<=mx&&TM.b<=mx){const x=TM.a;TM.a=TM.b;TM.b=x;TM.row=0;TM.msg='';sfx('whoosh');}render();return true;}
  case 'tmQuiz':TM.mode='quiz';tmNew();sfx('pop');render();return true;
  case 'tmExplore':TM.mode='explore';TM.row=0;TM.done=false;TM.opts=null;TM.msg='';render();return true;
  case 'tmNext':tmNew();render();return true;

  case 'mdTab':MD.tab=d.t;MD.msg='';MD.done=false;sfx('tap');render();return true;
  case 'pzCut':MD.n=+d.n;MD.sel=[];MD.msg='';sfx('pop');render();return true;
  case 'pzTap':{if(MD.done)return true;const i=+d.i,j=MD.sel.indexOf(i);if(j>=0)MD.sel.splice(j,1);else MD.sel.push(i);MD.msg='';sfx('pop');render();return true;}
  case 'pzClear':MD.sel=[];MD.msg='';render();return true;
  case 'pzQuiz':{const c=pzCuts(p),n=pick(c);MD.n=n;MD.q={n,k:rnd(1,n-1)};MD.sel=[];MD.msg='';MD.done=false;render();return true;}
  case 'pzNext':return act11('pzQuiz',el,d);
  case 'pzExplore':MD.q=null;MD.sel=[];MD.msg='';MD.done=false;render();return true;
  case 'pzCheck':{const q=MD.q,k=MD.sel.length;if(!q)return true;
   if(k===q.k){MD.done=true;const g=gcd11(q.k,q.n);MD.msg=SPECIAL.v11_pizza_ok+(g>1?` That is the same as ${q.k/g} of ${q.n/g}.`:'');p11().frac[q.n+':'+q.k]=1;save();sfx('win');hap('win');say(SPECIAL.v11_pizza_ok,'v11_pizza_ok');}
   else{MD.msg=k<q.k?`You have ${k}. Tap ${q.k-k} more.`:`You have ${k}. Tap a slice to take ${k-q.k} back.`;sfx('oops');}
   render();return true;}

  case 'ckHour':MD.h=((MD.h-1+(+d.v)+12)%12)+1;ckUpdate();sfx('tap');return true;
  case 'ckFree':MD.ck={mode:'free',t:null,opts:null,msg:'',done:false};render();return true;
  case 'ckSet':{const t=ckTarget();MD.ck={mode:'set',t,opts:null,msg:'',done:false};MD.h=12;MD.m=0;render();return true;}
  case 'ckRead':{const t=ckTarget();MD.ck={mode:'read',t,opts:ckOpts(t),msg:'',done:false};render();return true;}
  case 'ckNext':return act11(MD.ck.mode==='set'?'ckSet':'ckRead',el,d);
  case 'ckCheck':{const C=MD.ck,t=C.t;if(!t)return true;
   if(MD.m!==t.m){C.msg=SPECIAL.v11_clock_hint1;sfx('oops');}
   else if(MD.h!==t.h){C.msg=SPECIAL.v11_clock_hint2;sfx('oops');}
   else{C.done=true;p11().clock[t.h+':'+t.m]=1;save();sfx('win');hap('win');say(SPECIAL.v11_clock_ok,'v11_clock_ok');}
   render();return true;}
  case 'ckPick':{const C=MD.ck,t=C.t;if(ckDig(t.h,t.m)===d.v){C.done=true;p11().clock[t.h+':'+t.m]=1;save();sfx('win');hap('win');say(SPECIAL.v11_clock_ok,'v11_clock_ok');}
   else{C.msg='Look at the short hand for the hour, then the long hand for the minutes.';sfx('oops');}
   render();return true;}
 }
 return false;
}
Object.assign(V3,{times:viewTimes,mdraw:viewMdraw});
PLAYSCR.push('times','mdraw');
if(location.hash==='#qa'){Object.assign(window,{__tm:()=>TM,__md:()=>MD,__ckw:ckWords});}
