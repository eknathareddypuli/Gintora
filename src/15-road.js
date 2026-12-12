/* ===== 15-road.js : Ginny's Road, a visible learning path the child can see and follow ===== */
const ROAD_DONE=3;               /* gems in a world that make a stop "done" */
const ROAD_SUBJ=['math','words','heart','think','world'];
let ROAD_SPOKEN={};
function roadOrder(p){
 const vis=visWorlds(p),by={};
 vis.forEach(w=>{(by[SUBJ[w]||'world']=by[SUBJ[w]||'world']||[]).push(w);});
 Object.values(by).forEach(l=>l.sort((a,b)=>(MINBAND[a]||0)-(MINBAND[b]||0)||vis.indexOf(a)-vis.indexOf(b)));
 const out=[];let more=true;
 for(let i=0;more;i++){more=false;ROAD_SUBJ.forEach(s=>{if(by[s]&&by[s][i]){out.push(by[s][i]);more=true;}});}
 return out;
}
function roadStops(p){
 const ws=roadOrder(p);let now=ws.findIndex(w=>(p.gems[w]||0)<ROAD_DONE);
 return {now,stops:ws.map((w,i)=>({w,i,g:Math.min(p.gems[w]||0,ROAD_DONE),st:now<0||i<now?'done':i===now?'now':'next'}))};
}
const roadGem=(g)=>Array.from({length:ROAD_DONE},(_,i)=>`<i class="${i<g?'on':''}">💎</i>`).join('');
function roadStop(s,big){
 const W=WORLDS[s.w];
 return `<button class="stop ${s.st} ${W.cls}${big?' big':''}" data-act="world" data-w="${s.w}" aria-label="${W.name}${s.st==='now'?', next stop':s.st==='done'?', done':''}">
  <span class="sico" aria-hidden="true">${W.emoji}</span><b>${esc(W.name)}</b><small aria-hidden="true">${s.st==='done'?'⭐':roadGem(s.g)}</small>${s.st==='now'?'<span class="go" aria-hidden="true">GO!</span>':''}</button>`;
}
function roadGinny(p,idx){
 const arrive=(p.roadAt!=null&&p.roadAt<idx&&!noMotion())?' arrive':'';
 return `<span class="rg${arrive}" aria-hidden="true">${ginny('happy',{costume:''})}</span>`;
}
function roadStrip(p){
 const R2=roadStops(p);if(!R2.stops.length)return '';
 const n=R2.now<0?R2.stops.length-1:R2.now,from=Math.max(0,n-1),win=R2.stops.slice(from,from+4);
 const left=R2.stops.length-(n+1);
 return `<div class="card roadstrip" aria-label="Ginny's road"><div class="rhead"><b>🛤️ Ginny's road</b><button class="btn small" data-act="road">See all</button></div>
 <div class="rtrack">${win.map(s=>`<div class="rcell ${s.st}">${s.st==='now'?roadGinny(p,s.i):''}${roadStop(s)}</div>`).join('')}</div>
 <div class="rbar" role="img" aria-label="${n} of ${R2.stops.length} stops"><i style="width:${Math.round(100*(R2.now<0?R2.stops.length:R2.now)/R2.stops.length)}%"></i></div>
 <p class="small">${R2.now<0?'You walked the whole road! Pick any stop.':left>0?left+' more stop'+(left>1?'s':'')+' on the road':'The last stop!'}</p></div>`;
}
function viewRoad(){
 const p=P(),R2=roadStops(p),n=R2.stops.length,H=n*128+90;
 const pts=R2.stops.map((s,i)=>[i%2?72:28,60+i*128]);
 const d=pts.map((q,i)=>i?`C ${pts[i-1][0]} ${q[1]-64}, ${q[0]} ${q[1]-64}, ${q[0]} ${q[1]}`:`M ${q[0]} ${q[1]}`).join(' ');
 return `<section class="screen"><header class="bar"><button class="btn" data-act="map">⬅️ Worlds</button><h2>Ginny's road</h2></header>
 <div class="card pill pathsum">${R2.now<0?'🏆 You walked the whole road!':'📍 Stop '+(R2.now+1)+' of '+n}</div>
 <div class="roadmap" id="roadmap" style="height:${H}px"><svg viewBox="0 0 100 ${H}" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" class="rpath"/><path d="${d}" class="rdash"/></svg>
 ${R2.stops.map((s,i)=>`<div class="rpos ${s.st}" style="left:${pts[i][0]}%;top:${pts[i][1]}px">${s.st==='now'?roadGinny(p,i):''}${roadStop(s,true)}${(i+1)%5===0&&i<n-1?'<span class="rsign" aria-hidden="true">🏮</span>':''}</div>`).join('')}
 <div class="rpos end" style="left:50%;top:${60+n*128}px"><span class="rtrophy" aria-hidden="true">🏆</span></div></div>
 <p class="small" style="text-align:center">Walk the road one stop at a time. No hurry!</p></section>`;
}
Object.assign(V3,{road:viewRoad});
function afterRoad(){
 const p=P();if(!p||(screen!=='map'&&screen!=='road'))return;
 const R2=roadStops(p),n=R2.now<0?R2.stops.length-1:R2.now;
 if(screen==='road'){const el=document.querySelector('.rpos.now');if(el&&el.scrollIntoView)setTimeout(()=>el.scrollIntoView({block:'center',behavior:noMotion()?'auto':'smooth'}),80);}
 if(R2.stops.length&&p.roadAt!==n){const adv=p.roadAt!=null&&p.roadAt<n;p.roadAt=n;save();if(adv&&screen==='map'){later(()=>{bigCheer(2);sfx('win');},500);}}
 const cur=R2.stops[n];
 if(cur&&R2.now>=0&&!ROAD_SPOKEN[cur.w]&&screen==='map'){ROAD_SPOKEN[cur.w]=1;const g=gen;later(()=>{if(screen==='map')say(SPECIAL['rd_'+cur.w],'rd_'+cur.w);},900);}
}
