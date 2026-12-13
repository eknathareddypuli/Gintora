/* ===== 19-help.js : Help Ginny. Ginny makes a claim and sometimes gets it wrong. The child checks her work and fixes it. ===== */
const HG_W=[['🍎','apple','A'],['🏀','ball','B'],['🐱','cat','C'],['🐶','dog','D'],['🥚','egg','E'],['🐟','fish','F'],['🐐','goat','G'],['🎩','hat','H'],['🪁','kite','K'],['🦁','lion','L'],['🌙','moon','M'],['🐷','pig','P'],['☀️','sun','S'],['🌳','tree','T'],['🚐','van','V'],['🦓','zebra','Z']];
const HG_C=[['🍌','banana','yellow','#ffd93d'],['🍎','apple','red','#ff6b6b'],['🌿','leaf','green','#6bcb77'],['🌊','sea','blue','#4d96ff'],['🍊','orange','orange','#ff9f43'],['🍇','grapes','purple','#9b5de5']];
const HG_E=['🍎','🐟','⭐','🌸','🍪','🐥','🎈','🧸'];
let HG=null,hgSaid='';
const hgPick3=(arr,n)=>{const a=[...arr];for(let i=a.length-1;i>0;i--){const j=rnd(0,i);[a[i],a[j]]=[a[j],a[i]];}return a.slice(0,n);};
function hgMake(p){
 const b=p.band,kinds=b<=0?['count','colour']:b===1?['count','colour','letter']:b===2?['count','add','letter','colour']:['add','sub','count','letter'];
 const kind=kinds[rnd(0,kinds.length-1)],right=Math.random()<.5;
 const e=HG_E[rnd(0,HG_E.length-1)];
 if(kind==='count'){
  const max=b<=1?5:10,k=rnd(1,max);let c=k;if(!right){c=k+(Math.random()<.5&&k>1?-1:1);if(c>max+1)c=k-1;if(c<1)c=k+1;}
  const opts=hgPick3([...new Set([k,k+1,k-1,k+2,k-2].filter(x=>x>=1&&x<=max+2))].filter(x=>x!==k),2).concat([k]);
  return {kind,right,truth:String(k),claimed:String(c),scene:`<div class="hgitems">${Array.from({length:k},()=>`<span class="item hgi">${e}</span>`).join('')}</div>`,
   claim:`I counted ${c}. Am I right?`,parts:[[SPECIAL.hg_count_a,'hg_count_a'],[String(c),'n_'+c],[SPECIAL.hg_count_b,'hg_count_b']],opts:hgPick3(opts,3),lab:v=>`<b class="hgnum">${v}</b>`,reveal:`There are ${k}!`,sing:true,spk:`There are ${k}!`};
 }
 if(kind==='add'||kind==='sub'){
  const mx=b<=2?5:b===3?10:20,x=rnd(1,mx),y=rnd(1,Math.min(mx,kind==='sub'?x:mx)),T=kind==='add'?x+y:x-y;
  let c=T;if(!right){c=T+(Math.random()<.5&&T>0?-1:1);if(c<0)c=T+1;}
  const op=kind==='add'?'+':'−',opw=kind==='add'?'plus':'minus',oid=kind==='add'?'hg_plus':'hg_minus';
  const pool=[...new Set([T+1,T-1,T+2,T-2].filter(z=>z>=0))].filter(z=>z!==T);const opts=hgPick3(pool,2).concat([T]);
  return {kind,right,truth:String(T),claimed:String(c),scene:`<div class="hgeq">${x} ${op} ${y} = <b>${c}</b></div>`,claim:`${x} ${opw} ${y} is ${c}. Am I right?`,
   parts:[[String(x),'n_'+x],[SPECIAL[oid],oid],[String(y),'n_'+y],[SPECIAL.hg_is,'hg_is'],[String(c),'n_'+c],[SPECIAL.hg_count_b,'hg_count_b']],opts:hgPick3(opts,3),lab:v=>`<b class="hgnum">${v}</b>`,reveal:`${x} ${opw} ${y} is ${T}!`,sing:false,spk:`${x} ${opw} ${y} is ${T}!`};
 }
 if(kind==='colour'){
  const it=HG_C[rnd(0,HG_C.length-1)],other=HG_C.filter(z=>z[2]!==it[2]),c=right?it:other[rnd(0,other.length-1)];
  const opts=hgPick3(HG_C.filter(z=>z[2]!==it[2]),2).map(z=>z[2]).concat([it[2]]);
  return {kind,right,truth:it[2],claimed:c[2],scene:`<div class="hgbig">${it[0]}</div>`,claim:`A ${it[1]} is ${c[2]}. Am I right?`,parts:null,opts:hgPick3(opts,3),
   lab:v=>{const z=HG_C.find(y=>y[2]===v);return `<span class="hgdot" style="background:${z[3]}"></span><b>${v}</b>`;},reveal:`A ${it[1]} is ${it[2]}!`,sing:false,spk:`A ${it[1]} is ${it[2]}!`};
 }
 const it=HG_W[rnd(0,HG_W.length-1)],others=HG_W.filter(z=>z[2]!==it[2]),c=right?it:others[rnd(0,others.length-1)];
 const opts=hgPick3(others,2).map(z=>z[2]).concat([it[2]]);
 return {kind:'letter',right,truth:it[2],claimed:c[2],scene:`<div class="hgbig">${it[0]}</div>`,claim:`${it[1]} starts with ${c[2]}. Am I right?`,parts:null,opts:hgPick3(opts,3),lab:v=>`<b class="hgnum">${v}</b>`,reveal:`${it[1]} starts with ${it[2]}!`,sing:false,spk:`${it[1]} starts with ${it[2]}!`};
}
function hgStart(){HG={i:0,total:5,ok:0,q:null,step:'judge',tries:0,locked:false};hgNext(true);}
function hgNext(first){
 if(!first)HG.i++;
 if(HG.i>=HG.total)return hgFinish();
 HG.q=hgMake(P());HG.step='judge';HG.tries=0;hgSaid='';go('hg');
}
function viewHG(){
 const q=HG.q,st=HG.step;
 const h=st==='judge'?esc(q.claim):st==='fix'?esc(SPECIAL.hg_fixme+' '+SPECIAL.hg_which):esc(q.reveal);
 const body=st==='judge'?`<div class="answers two"><button class="ans-btn hgbtn" data-act="hgJudge" data-v="yes"><span>👍</span><b>Yes</b></button><button class="ans-btn hgbtn" data-act="hgJudge" data-v="no"><span>🤔</span><b>Not quite</b></button></div>`
  :st==='fix'?`<div class="answers">${q.opts.map(v=>`<button class="ans-btn hgbtn" data-act="hgPick" data-v="${esc(v)}">${q.lab(v)}</button>`).join('')}</div>`
  :`<div class="row"><button class="btn primary" data-act="hgNext">${HG.i+1>=HG.total?'Finish ➡️':'Next ➡️'}</button></div>`;
 return `<section class="screen hgs"><header class="bar"><button class="btn" data-act="map" aria-label="Back to worlds">⬅️</button>
 <div class="dots" role="img" aria-label="Question ${HG.i+1} of ${HG.total}">${Array.from({length:HG.total},(_,i)=>`<i class="${i<HG.i?'d':i===HG.i?'c':''}"></i>`).join('')}</div><span style="width:56px"></span></header>
 <div class="tagrow"><span class="chip">🐉 Help Ginny</span></div>
 <div class="card pq">${gin('think','sm','gin',{})}<h2 class="prompt">${h}</h2></div>
 <div class="card scene" id="scene">${q.scene}</div><div class="msg" id="msg" aria-live="polite"></div>${body}</section>`;
}
function hgAfter(good,msgText,ms){
 sfx(good?'ok':'oops');if(good){bigCheer(1);setG('cheer',1500);}msg(msgText);
}
function hgJudge(v){
 const q=HG.q,sayRight=v==='yes';if(HG.locked)return;
 if(sayRight===q.right){
  if(q.right){HG.locked=true;sfx('ok');bigCheer(1);setG('cheer',1500);msg('🎉 '+SPECIAL.hg_right);say(SPECIAL.hg_right,'hg_right');if(HG.tries===0)HG.ok++;logToday(true);later(()=>{HG.locked=false;hgNext();},2200);}
  else{HG.step='fix';hgSaid='';go('hg');}
 }else{
  HG.tries++;logToday(false);HG.step='show';go('hg');
  later(()=>{msg(SPECIAL.hg_together);say(SPECIAL.hg_together,'hg_together');},500);
  later(()=>{const d=q.sing?singItems('#scene .item'):0;later(()=>{msg(q.reveal);say(q.spk);setG('happy',1800);},d+300);},1800);
 }
}
function hgPick(v,el){
 const q=HG.q;if(HG.locked)return;
 if(v===q.truth){HG.locked=true;sfx('ok');bigCheer(1);setG('cheer',1500);if(el)el.classList.add('right');msg('🎉 '+SPECIAL.hg_thanks);say(SPECIAL.hg_thanks,'hg_thanks');if(HG.tries===0)HG.ok++;logToday(true);later(()=>{HG.locked=false;hgNext();},2200);}
 else{HG.tries++;if(el){el.disabled=true;el.classList.add('miss');}sfx('oops');setG('oops',1200);
  if(HG.tries>=2){HG.step='show';logToday(false);go('hg');later(()=>{msg(q.reveal);say(q.spk);if(q.sing)singItems('#scene .item');},600);}
  else{const i=rnd(0,RETRY.length-1);msg(RETRY[i]);say(RETRY[i],idx('retry',i));}}
}
function hgFinish(){
 const p=P(),stars=HG.ok>=4?3:HG.ok>=2?2:1;p.help.n++;p.help.ok+=HG.ok;save();
 HG.stars=stars;sfx('gem');go('hgEnd');
}
function viewHGEnd(){
 const p=P();
 return `<section class="screen center"><div class="card">${gin('cheer','lg',null,{costume:'badge'})}<h2>${esc(SPECIAL.hg_end)}</h2>
 <div class="stars" role="img" aria-label="${HG.stars} of 3 stars">${[1,2,3].map(i=>`<span class="${i<=HG.stars?'on':'off'}">⭐</span>`).join('')}</div>
 <p class="small">You checked Ginny's work ${p.help.n} time${p.help.n>1?'s':''}. Helping others learn helps you learn too.</p>${friendCameo('hoot','cheer')}</div>
 <div class="row"><button class="btn" data-act="map">🗺️ Worlds</button><button class="btn primary" data-act="hgStart">🐉 Help again</button></div></section>`;
}
Object.assign(V3,{hg:viewHG,hgEnd:viewHGEnd});
function afterHG(){
 if(screen==='hgEnd'&&hgSaid!=='end'){hgSaid='end';later(()=>say(SPECIAL.hg_end,'hg_end'),500);return;}
 if(screen!=='hg'||!HG)return;
 const key=HG.i+HG.step+HG.tries;if(hgSaid===key)return;hgSaid=key;
 if(HG.step==='judge'){const q=HG.q;later(()=>{if(q.parts)sayParts(q.parts);else say(q.claim);},500);}
 else if(HG.step==='fix'){later(()=>say(SPECIAL.hg_fixme+' '+SPECIAL.hg_which),400);}
}
