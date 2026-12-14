/* ===== 22-stage.js : Ginny Theatre (short animated read-along episodes) and movement breaks ===== */
let TH=null,MVS=null;
const thMs=t=>1500+t.split(/\s+/).length*430;
function viewTheatre(){
 return `<section class="screen"><header class="bar"><button class="btn" data-act="map">⬅️ Worlds</button><h2>Ginny Theatre</h2></header>${gin('happy','md')}
 <p class="small" style="text-align:center">Short shows with Ginny and friends. Ginny reads along.</p>
 <div class="shows">${THEATRE.map(e=>`<button class="card showc" data-act="thOpen" data-id="${e.id}"><span class="rte" aria-hidden="true">${e.e}</span><span><b>${esc(e.t)}</b><small>about ${Math.max(1,Math.round(e.sc.reduce((a,s)=>a+thMs(s.line),0)/60000*2)/2)} min · ${e.tag}</small></span></button>`).join('')}</div></section>`;
}
function viewShow(){
 const e=THEATRE.find(x=>x.id===TH.id);
 return `<section class="screen show"><header class="bar"><button class="btn" data-act="theatre" aria-label="Back to Ginny Theatre">⬅️</button><h2 class="sr">${esc(e.t)}</h2><span class="chip">${esc(e.t)}</span></header>
 <div class="stage bg-day" id="stg" role="img" aria-label="Show stage"><div class="rain" id="rn"></div><div class="props" id="prp"></div><div class="actors" id="act"></div></div>
 <p class="cap" id="cap" aria-live="polite"></p>
 <div class="dots" id="thd" aria-hidden="true">${e.sc.map(()=>'<i></i>').join('')}</div>
 <div class="row thc"><button class="btn" data-act="thPrev" aria-label="Previous scene">⏮️</button><button class="btn primary" id="thp" data-act="thPlay" aria-label="Pause">⏸️</button><button class="btn" data-act="thNext" aria-label="Next scene">⏭️</button></div></section>`;
}
function thScene(i){
 const e=THEATRE.find(x=>x.id===TH.id);if(!e||screen!=='show')return;
 if(i>=e.sc.length){return thEnd(e);}
 TH.i=i;const s=e.sc[i],stg=$('#stg');if(!stg)return;
 stg.className='stage bg-'+s.bg;
 $('#act').innerHTML=s.who.map((w,k)=>`<div class="actor mv-${s.mv} n${s.who.length}" style="--k:${k}">${w==='ginny'?ginny('happy',{costume:null}):friendSVG(w)}</div>`).join('');
 $('#prp').innerHTML=s.props.map((p,k)=>`<span class="prop pk${k%5}" aria-hidden="true">${p}</span>`).join('');
 $('#rn').innerHTML=s.bg==='rain'?Array.from({length:12},(_,k)=>`<i style="left:${k*8.5+2}%;animation-delay:${(k%5)*.25}s"></i>`).join(''):'';
 $('#cap').textContent=s.line;
 document.querySelectorAll('#thd i').forEach((d,k)=>d.classList.toggle('on',k<=i));
 say(s.line,'th_'+e.id+'_'+i);
 TH.tok=(TH.tok||0)+1;const tok=TH.tok;
 later(()=>{if(TH&&TH.tok===tok){if(TH.paused){TH.pend=true;}else thScene(i+1);}},Math.max(5200,thMs(s.line)));
}
function thEnd(e){
 const p=P();p.ret.fav.theatre=(p.ret.fav.theatre||0)+1;save();sfx('win');
 $('#stg').className='stage bg-day';$('#act').innerHTML=gin('cheer','md');$('#prp').innerHTML='<span class="prop pk0">🎭</span><span class="prop pk2">✨</span>';$('#rn').innerHTML='';
 $('#cap').textContent='The end!';say(SPECIAL.th_end,'th_end');
 $('.thc').innerHTML='<button class="btn primary" data-act="thOpen" data-id="'+e.id+'">🔁 Watch again</button><button class="btn" data-act="theatre">🎭 More shows</button>';
}
/* ---- movement breaks ---- */
function viewMove(){
 return `<section class="screen"><header class="bar"><button class="btn" data-act="map">⬅️ Worlds</button><h2>Move with Ginny</h2></header>${gin('happy','md')}
 <p class="small" style="text-align:center">Make a little space. Move in a way that feels good, and stop any time.</p>
 <div class="shows">${MOVES.map(m=>`<button class="card showc" data-act="mvOpen" data-id="${m.id}"><span class="rte" aria-hidden="true">${m.e}</span><span><b>${esc(m.n)}</b><small>${m.st.length} moves</small></span></button>`).join('')}</div></section>`;
}
function viewMV(){
 const m=MOVES.find(x=>x.id===MVS.id),s=m.st[Math.min(MVS.i,m.st.length-1)];
 return `<section class="screen mvs"><header class="bar"><button class="btn" data-act="move" aria-label="Back to movement breaks">⬅️</button><span class="chip">${esc(m.n)}</span></header>
 <div class="mvpose"><span class="mvem mvx-${s[1]}" id="mve" aria-hidden="true">${s[0]}</span></div>
 <p class="cap" id="mvc" aria-live="polite">${esc(s[2])}</p>
 <div class="dots" aria-hidden="true">${m.st.map((_,k)=>`<i class="${k<=MVS.i?'on':''}"></i>`).join('')}</div>
 <div class="row thc"><button class="btn" data-act="mvPrev" aria-label="Previous move">⏮️</button><button class="btn primary" id="mvp" data-act="mvPlay" aria-label="Pause">⏸️</button><button class="btn" data-act="mvNext" aria-label="Next move">⏭️</button></div></section>`;
}
function mvStep(i,first){
 const m=MOVES.find(x=>x.id===MVS.id);if(!m||screen!=='mv')return;
 if(i>=m.st.length){return mvEnd(m);}
 MVS.i=i;const s=m.st[i];MVS.tok=(MVS.tok||0)+1;const tok=MVS.tok;
 const e=$('#mve');if(e){e.textContent=s[0];e.className='mvem mvx-'+s[1];}const c=$('#mvc');if(c)c.textContent=s[2];
 document.querySelectorAll('.mvs .dots i').forEach((d,k)=>d.classList.toggle('on',k<=i));
 const go2=()=>{say(s[2],'mv_'+m.id+'_'+i);later(()=>{if(MVS&&MVS.tok===tok){if(MVS.paused)MVS.pend=true;else mvStep(i+1);}},Math.max(7500,thMs(s[2])+2500));};
 if(first){say(SPECIAL.mv_intro,'mv_intro');later(go2,thMs(SPECIAL.mv_intro)+600);}else go2();
}
function mvEnd(m){
 const p=P();p.mvN=(p.mvN||0)+1;p.ret.fav.move=(p.ret.fav.move||0)+1;save();sfx('win');
 const e=$('#mve');if(e){e.textContent='🌟';e.className='mvem mvx-reach';}$('#mvc').textContent='Great moving!';say(SPECIAL.mv_end,'mv_end');
 $('.thc').innerHTML='<button class="btn primary" data-act="mvOpen" data-id="'+m.id+'">🔁 Again</button><button class="btn" data-act="move">🤸 More moves</button>';
}
function afterStage(){
 if(screen==='show'&&TH&&TH.gen!==gen){TH.gen=gen;TH.paused=false;TH.pend=false;later(()=>thScene(0),400);}
 if(screen==='mv'&&MVS&&MVS.gen!==gen){MVS.gen=gen;MVS.paused=false;MVS.pend=false;later(()=>mvStep(0,true),400);}
}
Object.assign(V3,{theatre:viewTheatre,show:viewShow,move:viewMove,mv:viewMV});
