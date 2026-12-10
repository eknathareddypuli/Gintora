/* ===== 04c-worlds2.js : question makers, scenes, voice and hints for the eight new worlds ===== */
const art=n=>(/^[aeiou]/i.test(n)?'an ':'a ')+n;
const opts100=(ans,k,ds,lo,hi)=>{const s=new Set([ans]);let g=0;while(s.size<k&&g++<100){const v=ans+pick(ds);if(v>=lo&&v<=hi&&v!==ans)s.add(v);}let n=1;while(s.size<k){const v=ans+n,w=ans-n;if(v<=hi&&!s.has(v))s.add(v);else if(w>=lo&&!s.has(w))s.add(w);n++;}return shuffle([...s]);};
const others=(pool,ans,n,key)=>shuffle(pool.filter(x=>(key?key(x):x)!==ans)).slice(0,n);
const SQ=['🟥','🟦','🟨','🟩','🟪','🟧'];
const tm=(h,m)=>`${h}:${m===0?'00':m}`;
const wrap12=h=>((h-1)%12)+1;

/* ---- Feelings Forest ---- */
function makeFeel(L,k){
 if(L===0){const pool=FEELS.slice(0,5),[e,n]=pick(pool);return{type:'face',name:n,ans:e,opts:shuffle([e,...others(pool,e,k-1,x=>x[0]).map(x=>x[0])])};}
 if(L===1||L===2){const bank=L===1?KIND:LIFE,i=rnd(0,bank.length-1),it=bank[i],caps={[it[1][0]]:it[1][1]};it[2].forEach(b=>{caps[b[0]]=b[1];});
  const wrong=shuffle(it[2]).slice(0,Math.min(2,k-1)).map(b=>b[0]);
  return{type:L===1?'kind':'life',idx:i,s:it[0],ans:it[1][0],caps,opts:shuffle([it[1][0],...wrong])};}
 const i=rnd(0,FSIT.length-1),it=FSIT[i];
 return{type:'feelsit',idx:i,s:it[0],name:it[2],ans:it[1],opts:shuffle([it[1],...others(FEELS,it[1],k-1,x=>x[0]).map(x=>x[0])])};
}
/* ---- Word Pond ---- */
function makePond(L,k){
 if(L===0){const i=rnd(0,BLEND.length-1),[w,e]=BLEND[i];return{type:'blend',word:w,letters:w.toUpperCase().split(''),ans:e,opts:shuffle([e,...others(BLEND,e,k-1,x=>x[1]).map(x=>x[1])])};}
 if(L===1){const w=pick(SIGHT),c=w[0].toLowerCase(),pool=SIGHT.filter(x=>x[0].toLowerCase()!==c&&Math.abs(x.length-w.length)<=2);return{type:'sight',word:w,ans:w,opts:shuffle([w,...shuffle(pool).slice(0,k-1)])};}
 if(L===2){const i=rnd(0,FILL.length-1),it=FILL[i];return{type:'sentfill',idx:i,sent:it[0],ans:it[1],opts:shuffle([it[1],...it[2].slice(0,k-1)])};}
 const i=rnd(0,READP.length-1),it=READP[i];return{type:'readpic',idx:i,sent:it[0],ans:it[1],opts:shuffle([it[1],...others(READP,it[1],k-1,x=>x[1]).map(x=>x[1])])};
}
/* ---- Story Steps ---- */
const narrParts=s=>s.replace(/\.$/,'').split(', ');
function makeTales(L,k){
 if(L<=2){const i=rnd(0,SEQS.length-1),sq=SEQS[i];
  if(L===0){const w=shuffle([sq[1],sq[2]]).slice(0,k-1);return{type:'tfirst',idx:i,narr:sq[3],ans:sq[0],opts:shuffle([sq[0],...w])};}
  if(L===1){const w=shuffle([sq[0],sq[1]]).slice(0,k-1);return{type:'tlast',idx:i,narr:sq[3],ans:sq[2],opts:shuffle([sq[2],...w])};}
  const np=narrParts(sq[3]),pool=SEQS.filter((_,j)=>j!==i).flatMap(x=>x.slice(0,3)).filter(x=>!sq.slice(0,3).includes(x));
  return{type:'tnext',idx:i,shown:[sq[0],sq[1]],narr:np[0]+', '+np[1]+'.',ans:sq[2],opts:shuffle([sq[2],...shuffle([...new Set(pool)]).slice(0,k-1)])};}
 const i=rnd(0,COMP.length-1),c=COMP[i];return{type:'comp',idx:i,story:c[0],ques:c[1],ans:c[2],opts:shuffle([c[2],...[c[3],c[4]].slice(0,k-1)])};
}
/* ---- Cupcake Bonds ---- */
function makeBonds(L,k){
 if(L===0){const kk=rnd(1,4);return{type:'bond',tot:5,k:kk,ans:5-kk,opts:opts(5-kk,k)};}
 if(L===1){const kk=rnd(1,9);return Math.random()<.5?{type:'bond',tot:10,k:kk,ans:10-kk,opts:opts(10-kk,k)}:{type:'cupb',tot:10,k:kk,ans:10-kk,opts:opts(10-kk,k)};}
 if(L===2){const kk=rnd(1,9);return{type:'bonde',tot:10,k:kk,flip:Math.random()<.3,ans:10-kk,opts:opts(10-kk,k)};}
 if(Math.random()<.6){const kk=rnd(11,19);return{type:'bond20',tot:20,k:kk,ans:20-kk,opts:opts(20-kk,k)};}
 const kk=rnd(2,18);return{type:'bonde',tot:20,k:kk,flip:Math.random()<.3,ans:20-kk,opts:opts100(20-kk,k,[-2,-1,1,2,10,-10],0,20)};
}
/* ---- Lily Hop Lake ---- */
function lily(step,start,dir,k){const terms=[0,1,2,3,4].map(i=>start+(dir==='down'?-1:1)*step*i),blank=rnd(1,4),ans=terms[blank];return{type:'lily',step,dir,terms,blank,ans,opts:opts100(ans,k,[-step,step,-1,1],0,100)};}
function makeHop(L,k){
 if(L===0)return lily(2,2,'up',k);
 if(L===1){const st=pick([5,10]);return lily(st,st,'up',k);}
 if(L===2){const r=Math.random();
  if(r<.4){const n=rnd(11,89);return{type:'tenmore',n,ans:n+10,opts:opts100(n+10,k,[-10,-1,1,10],1,100)};}
  if(r<.7){const n=rnd(21,99);return{type:'tenless',n,ans:n-10,opts:opts100(n-10,k,[-10,-1,1,10],1,100)};}
  const n=rnd(10,98);return{type:'after',n,ans:n+1,opts:opts100(n+1,k,[-1,1,-10,10],1,100)};}
 const r=Math.random();
 if(r<.4){const st=pick([2,5,10]);return lily(st,st*rnd(5,9),'down',k);}
 if(r<.7){let n=rnd(11,99);if(n%10===0)n++;const t=Math.floor(n/10);return{type:'tens',n,ans:t,opts:opts100(t,k,[-1,1,2,-2],1,9)};}
 return lily(10,rnd(2,6)*10,'up',k);
}
/* ---- Money Market ---- */
function mkItem(){const it=pick(ITEMS);return{e:it[0],name:it[1],art:art(it[1])};}
function makeMarket(L,k){
 if(L===0){const vals=[1,2,5];let cs,tot;do{cs=Array.from({length:rnd(2,3)},()=>pick(vals));tot=cs.reduce((a,b)=>a+b,0);}while(tot>10);return{type:'money',coins:cs,ans:tot,opts:opts(tot,k,[-1,1,-2,2,5,-5])};}
 const change=pay=>{const it=mkItem(),lo=pay===10?1:6,hi=pay===10?9:18,price=rnd(lo,hi);return{type:'change',item:it,price,pay,ans:pay-price,opts:opts100(pay-price,k,[-1,1,-2,2,-5,5],1,pay)};};
 const total=mx=>{let a,b,pa,pb;do{a=mkItem();b=mkItem();pa=rnd(1,Math.min(9,mx));pb=rnd(1,Math.min(9,mx));}while(a.e===b.e||pa+pb>mx);const t=pa+pb;return{type:'price2',a:{...a,price:pa},b:{...b,price:pb},ans:t,opts:opts100(t,k,[-1,1,-2,2,10,-10],2,mx+10)};};
 if(L===1)return change(10);
 if(L===2){if(Math.random()<.5){let a,b,pa,pb;do{a=mkItem();b=mkItem();pa=rnd(1,9);pb=rnd(1,9);}while(a.e===b.e||pa===pb);const more=Math.random()<.6;
   return{type:'cheaper',a:{...a,price:pa},b:{...b,price:pb},more,ans:(more?pa>pb:pa<pb)?a.e:b.e,opts:shuffle([a.e,b.e])};}
  return total(18);}
 return Math.random()<.55?change(20):total(20);
}
/* ---- Time Train ---- */
function makeClock(L,k){
 const lab=(h,m)=>timeLabel(h,m);
 const rd=(half)=>{const h=rnd(1,12),m=half&&Math.random()<.5?30:0,ans=lab(h,m),o=new Set([ans]);let g=0;while(o.size<k&&g++<40){o.add(lab(rnd(1,12),half?pick([0,30]):0));}return{type:'clock',h,m,ans,opts:shuffle([...o])};};
 const dc=(q)=>{const h=rnd(1,12),m=q?pick([15,45]):pick([0,30]),ans=tm(h,m),o=new Set([ans]);let g=0;while(o.size<k&&g++<60){const hh=Math.random()<.5?h:rnd(1,12),mm=(q?[15,45]:[0,30]);const m2=pick(mm);const v=tm(hh,m2);if(v!==ans&&!(hh===h&&Math.abs(m2-m)===0))o.add(v);}return{type:'dclock',h,m,time:ans,ans,opts:shuffle([...o])};};
 if(L===0)return rd(false);
 if(L===1)return rd(true);
 if(L===2)return dc(false);
 const r=Math.random();
 if(r<.45){const h=rnd(1,9),dur=rnd(1,3),ans=lab(wrap12(h+dur),0),o=new Set([ans]);while(o.size<k)o.add(lab(wrap12(h+rnd(0,4)),0));return{type:'elapsed',h,dur,ans,opts:shuffle([...o])};}
 if(r<.8){const h=rnd(1,12),m=pick([15,45]),ans=lab(h,m),o=new Set([ans]);let g=0;while(o.size<k&&g++<40){o.add(lab(rnd(1,12),pick([15,45])));}return{type:'clock',h,m,ans,opts:shuffle([...o])};}
 return dc(true);
}
/* ---- Wonder World ---- */
function makeWonder(L,k){
 const bank=WONDER[Math.min(L,3)],i=rnd(0,bank.length-1),it=bank[i];
 return{type:'wonder',lv:Math.min(L,3),idx:i,ques:it[0],ans:it[1],fact:it[4],opts:shuffle([it[1],...shuffle([it[2],it[3]]).slice(0,k-1)])};
}
const MK2={feel:makeFeel,pond:makePond,tales:makeTales,bonds:makeBonds,hop:makeHop,market:makeMarket,clock:makeClock,wonder:makeWonder};
/* extra question kinds added to the older worlds */
function meadowExtra(L,k){
 const r=Math.random(),ok=LETTERS.filter(x=>!'QXUV'.includes(x));
 if((L===1&&r<.3)||(L===2&&r<.2)){const a=pick(ok);return{type:'initial',emo:INIT[a][0],word:INIT[a][1],ans:a,opts:L===1?easyLetters(a,k):similarLetters(a,k)};}
 if((L===2&&r>.8)||(L===3&&r<.15)||(L===4&&r<.1)){const i=rnd(0,22),a=LETTERS[i],b=LETTERS[i+1],c=LETTERS[i+2],o=new Set([c]);[LETTERS[i+3],LETTERS[i-1]||LETTERS[i+4],pick(LETTERS)].forEach(x=>{if(o.size<k&&x!==c&&x!==a&&x!==b)o.add(x);});while(o.size<k)o.add(pick(LETTERS));return{type:'nextletter',seq:[a,b],ans:c,opts:shuffle([...o])};}
 return null;
}
function puzzleExtra(L,k){
 if(L<1||Math.random()>.2)return null;
 const n=L===1?2:3,u=shuffle(SQ).slice(0,n),rule=pick(n===2?['cols','rows','diag']:['cols','rows','diag']),cell=(r,c)=>rule==='cols'?u[c%n]:rule==='rows'?u[r%n]:u[(r+c)%n];
 const grid=[0,1,2].map(r=>[0,1,2].map(c=>cell(r,c))),mr=rnd(0,2),mc=rnd(0,2),ans=grid[mr][mc];
 const o=new Set([ans]);shuffle(SQ).forEach(x=>{if(o.size<Math.min(k,4)&&x!==ans)o.add(x);});
 return{type:'mosaic',grid,mr,mc,ans,opts:shuffle([...o])};
}

/* ---- scenes ---- */
const spk=(c)=>`<button class="btn bl" data-act="snd" data-c="${c}" aria-label="Hear the sound ${c}">${c.toLowerCase()}</button>`;
function sceneMore2(q){
 switch(q.type){
  case 'face':return `<div class="remo big">🌈</div><div class="eq">${q.name}</div>`;
  case 'kind':case 'life':return `<div class="scn">${esc(q.s)}</div>`;
  case 'feelsit':return `<div class="scn">${esc(q.s)}</div><div class="small">How do they feel?</div>`;
  case 'blend':return `<div class="blendrow">${q.letters.map(spk).join('<span class="dotsep">•</span>')}</div><div class="small">Tap each letter to hear its sound</div>`;
  case 'sight':return `<div class="remo big">🦆</div><div class="bigword">${esc(q.word)}</div><div class="small">Catch the same word</div>`;
  case 'sentfill':return `<div class="sent">${esc(q.sent).replace('___','<span class="blank">?</span>')}</div>`;
  case 'readpic':return `<div class="sent">${esc(q.sent)}</div><div class="small">Tap Help me and Ginny will read it</div>`;
  case 'tfirst':case 'tlast':return `<div class="narr">${esc(q.narr)}</div><div class="small">Listen to the story</div>`;
  case 'tnext':return `<div class="narr">${esc(q.narr)}</div><div class="pat"><span>${q.shown[0]}</span><span>➡️</span><span>${q.shown[1]}</span><span>➡️</span><span class="tile q">?</span></div>`;
  case 'comp':return `<div class="narr">${esc(q.story)}</div>`;
  case 'cupb':return `<div class="tf t10" role="img" aria-label="${q.k} of 10 cupcakes iced">${Array.from({length:10},(_,i)=>`<span class="tfc ${i<q.k?'on':''}">${i<q.k?'🧁':''}</span>`).join('')}</div><div class="eq">${q.k} + ? = 10</div>`;
  case 'bonde':return `<div class="eq">${q.flip?`? + ${q.k}`:`${q.k} + ?`} = ${q.tot}</div>`;
  case 'bond20':return `<div role="img" aria-label="${q.k} of 20 filled">${tenFrame(10,10)}${tenFrame(10,q.k-10)}</div><div class="eq">${q.k} + ? = 20</div>`;
  case 'lily':return `<div class="lake"><div class="frog">🐸</div><div class="pads" role="img" aria-label="Lily pads counting ${q.dir==='down'?'back':'up'} by ${q.step}">${q.terms.map((v,i)=>`<span class="pad ${i===q.blank?'q':''}">${i===q.blank?'?':v}</span>`).join('')}</div></div>`;
  case 'tenmore':return `<div class="eq">${q.n} + 10 = ?</div>`;
  case 'tenless':return `<div class="eq">${q.n} − 10 = ?</div>`;
  case 'after':return `<div class="seq"><span class="tile">${q.n-1}</span><span class="tile">${q.n}</span><span class="tile q">?</span></div>`;
  case 'tens':return `<div role="img" aria-label="${q.n} in tens and ones">${blocks(q.n,0)}</div><div class="eq">${q.n}</div>`;
  case 'change':return `<div class="shop"><span class="remo big">${q.item.e}</span><span class="tag">${q.price}</span></div><div class="coins" role="img" aria-label="Pays ${q.pay} coins"><span class="coin c${q.pay}">${q.pay}</span></div>`;
  case 'price2':return `<div class="shop2"><div class="shop"><span class="remo big">${q.a.e}</span><span class="tag">${q.a.price}</span></div><span class="op">+</span><div class="shop"><span class="remo big">${q.b.e}</span><span class="tag">${q.b.price}</span></div></div>`;
  case 'cheaper':return `<div class="shop2"><div class="shop"><span class="remo big">${q.a.e}</span><span class="tag">${q.a.price}</span></div><span class="op">or</span><div class="shop"><span class="remo big">${q.b.e}</span><span class="tag">${q.b.price}</span></div></div>`;
  case 'dclock':return `<div class="digi" role="img" aria-label="${q.time}">${q.time}</div>`;
  case 'elapsed':return `<div class="clk">${clockSVG(q.h,0,150)}</div><div class="eq">🚂 ➡️ ${q.dur} hour${q.dur>1?'s':''}</div>`;
  case 'wonder':return `<div class="remo big">🔭</div><div class="scn">${esc(q.ques)}</div>`;
  case 'mosaic':return `<div class="mos" role="img" aria-label="A 3 by 3 mosaic with one tile missing">${q.grid.map((r,y)=>r.map((c,x)=>y===q.mr&&x===q.mc?'<span class="mt q">?</span>':`<span class="mt">${c}</span>`).join('')).join('')}</div>`;
  case 'nextletter':return `<div class="seq"><span class="tile">${q.seq[0]}</span><span class="tile">${q.seq[1]}</span><span class="tile q">?</span></div>`;
  case 'initial':return `<div class="remo big">${q.emo}</div><div class="small">${q.word}</div>`;
 }
 return sceneMore3(q);
}
function promptMore2(q){
 const x=(h,s)=>({h,s:s||h.replace(/<[^>]+>/g,'')});
 switch(q.type){
  case 'face':return x(`Which face is <b>${q.name}</b>?`);
  case 'kind':return x('What kind thing can we do?');case 'life':return x('What do we do?');case 'feelsit':return x('How does this friend feel?');
  case 'blend':return x('Put the sounds together! Which picture is it?','Listen to the sounds. Which picture is it?');
  case 'sight':return x(`Catch the word <b>${esc(q.word)}</b>`,`Catch the word ${q.word}.`);
  case 'sentfill':return x('Which word fits?','What word fits the blank?');case 'readpic':return x('Read it! Which picture?','Read the sentence. Which picture matches?');
  case 'tfirst':return x('Which came first?');case 'tlast':return x('Which came last?');case 'tnext':return x('What happens next?');case 'comp':return x(esc(q.ques),q.ques);
  case 'cupb':return x('Ice the rest! How many more to make 10?','How many more cupcakes need icing to make ten?');
  case 'bonde':return x(`How many more to make ${q.tot}?`);case 'bond20':return x('How many more to make 20?');
  case 'lily':return x(`${q.dir==='down'?'Count back':'Count'} by ${q.step}s. What is missing?`);
  case 'tenmore':return x(`What is <b>10 more</b> than ${q.n}?`);case 'tenless':return x(`What is <b>10 less</b> than ${q.n}?`);
  case 'after':return x(`What number comes <b>after</b> ${q.n}?`);case 'tens':return x(`How many <b>tens</b> in ${q.n}?`);
  case 'change':return x('How much change? 🪙','How much change does Ginny get?');case 'price2':return x('How much altogether? 🪙','How much altogether?');
  case 'cheaper':return x(q.more?'Which costs <b>more</b>?':'Which costs <b>less</b>?');
  case 'dclock':return x(`Which clock shows <b>${q.time}</b>?`);case 'elapsed':return x('What time will the train arrive? 🚂');
  case 'wonder':return x(esc(q.ques),q.ques);case 'mosaic':return x('Which tile finishes the mosaic?');
  case 'nextletter':return x('What letter comes next?');case 'initial':return x('What letter does it start with?');
 }
 return promptMore3(q);
}
function partsMore2(q){
 const S_=k=>[STEMS[k],k],N=n=>[String(n),'n_'+n],id=(p,i)=>p+'_'+String(i+1).padStart(2,'0');
 const spoken=(h,m)=>m===0?`${h} o clock`:m===30?`${h} thirty`:m===15?`${h} fifteen`:`${h} forty five`;
 switch(q.type){
  case 'face':return[S_('q_whichface'),[q.name,'fe_'+q.name]];
  case 'kind':return[[q.s,id('kd',q.idx)],S_('q_whichkind')];
  case 'life':return[[q.s,id('lf',q.idx)]];
  case 'feelsit':return[[q.s,id('fs',q.idx)],S_('q_howfeel')];
  case 'blend':return[S_('q_blendsay'),...q.letters.map(c=>[LETSND[c],'ls_'+c]),S_('q_whichpicture')];
  case 'sight':return[S_('q_catchword'),[q.word,'w_'+q.word]];
  case 'sentfill':return[[q.sent.replace('___','blank'),id('sf',q.idx)],S_('q_whatwordfits')];
  case 'readpic':return[S_('q_readmatch')];
  case 'tfirst':return[[q.narr,id('tf',q.idx)],S_('q_whichfirst')];
  case 'tlast':return[[q.narr,id('tf',q.idx)],S_('q_whichlast')];
  case 'tnext':return[[q.narr,id('tn',q.idx)],S_('q_whatnext')];
  case 'comp':return[[q.story,id('st',q.idx)],[q.ques,id('sq',q.idx)]];
  case 'cupb':return[S_('q_makeicing'),['ten','n_10']];
  case 'bonde':return q.tot===20?[S_('q_maketwenty')]:[S_('q_maketen')];
  case 'bond20':return[S_('q_maketwenty')];
  case 'lily':return[S_(q.dir==='down'?'q_countbackby':'q_countby_'+(q.step===2||q.step===5||q.step===10?q.step:2)),...(q.dir==='down'?[N(q.step)]:[]),S_('q_missing')];
  case 'tenmore':return[S_('q_tenmore'),N(q.n)];
  case 'tenless':return[S_('q_tenless'),N(q.n)];
  case 'after':return[S_('q_comesafter'),N(q.n)];
  case 'tens':return[S_('q_howmanytens'),N(q.n)];
  case 'change':return[S_('q_buys'),[art(q.item.name),'it_'+q.item.name],S_('q_for'),N(q.price),S_('q_shepays'),N(q.pay),S_('q_howchange')];
  case 'price2':return[S_('q_buys'),[art(q.a.name),'it_'+q.a.name],S_('q_for'),N(q.a.price),S_('q_coinsand'),[art(q.b.name),'it_'+q.b.name],S_('q_for'),N(q.b.price),S_('q_coinsalt')];
  case 'cheaper':return[S_(q.more?'q_whichmorecost':'q_whichcheaper')];
  case 'dclock':return[S_('q_whichclock'),[spoken(q.h,q.m),'tm_'+q.h+'_'+q.m]];
  case 'elapsed':return[S_('q_trainleaves'),[`${q.h} o clock`,'tm_'+q.h+'_0'],S_('q_ridetakes'),N(q.dur),S_('q_hours')];
  case 'wonder':return[[q.ques,'wq_'+q.lv+'_'+String(q.idx+1).padStart(2,'0')]];
  case 'mosaic':return[S_('q_mosaic')];
  case 'nextletter':return[S_('q_nextletter')];
  case 'initial':return[S_('q_whichletterstart'),[q.word,'w_'+q.word]];
 }
 return partsMore3(q);
}
function diagMore2(q,v){
 switch(q.type){
  case 'face':case 'feelsit':return 'face-mix';case 'kind':return 'kind-skip';case 'life':return 'safe-skip';
  case 'blend':return 'blend-first';case 'sight':return 'sight-look';case 'sentfill':case 'readpic':return 'sent-fit';
  case 'tfirst':case 'tlast':case 'tnext':return 'order-skip';
  case 'cupb':case 'bonde':case 'bond20':return v===String(q.k)?'bond-same':(+v>q.ans?'bond-over':'other');
  case 'lily':return 'hop-step';case 'tenmore':case 'tenless':return 'ten-step';
  case 'money':return 'coin-mix';case 'change':return v===String(q.price)?'change-add':'other';case 'price2':return 'coin-mix';
  case 'dclock':case 'elapsed':return 'clock-hours';case 'wonder':return 'fact-miss';case 'mosaic':return 'mosaic-rule';
  case 'nextletter':return 'letter-next';case 'initial':return 'sound-letter';
 }
 return diagMore3(q,v);
}
function optHTML2(q,v){
 const s=String(v);
 switch(q.type){
  case 'kind':case 'life':return `<span class="opt2">${s}<small>${esc(q.caps[s]||'')}</small></span>`;
  case 'face':case 'feelsit':case 'blend':case 'readpic':case 'tfirst':case 'tlast':case 'tnext':case 'wonder':case 'mosaic':case 'cheaper':return `<span class="face">${s}</span>`;
  case 'comp':return /^\d+$/.test(s)?`<span class="wd">${s}</span>`:`<span class="face">${s}</span>`;
  case 'sight':case 'sentfill':return `<span class="wd">${esc(s)}</span>`;
  case 'dclock':{const [h,m]=s.split(':').map(Number);return clockSVG(h,m,96);}
  case 'nextletter':case 'initial':return `<span class="lt">${s}</span>`;
  case 'elapsed':return `<span class="tl">${s}</span>`;
 }
 return optHTML3(q,v);
}
['face','kind','life','feelsit','blend','sight','sentfill','readpic','tfirst','tlast','tnext','comp','cupb','bonde','bond20','lily','tenmore','tenless','after','tens','change','price2','cheaper','dclock','elapsed','wonder','mosaic','nextletter','initial'].forEach(t=>NEWTYPES.add(t));
