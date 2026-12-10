/* ===== 04d-worlds3.js : question makers, scenes, prompts, voice, hints for Phonics Path, Helpers' Town, Explorer Camp and Number Tower ===== */
const P2=i=>String(i+1).padStart(2,'0');
Object.assign(THEMES,{
 phonics:{root:293.66,bpm:90,scale:[0,2,4,7,9],wave:'triangle',seed:127},life:{root:261.63,bpm:86,scale:[0,2,4,7,9],wave:'triangle',seed:131},
 explore:{root:246.94,bpm:80,scale:[0,3,5,7,10],wave:'sine',seed:137},tower:{root:277.18,bpm:98,scale:[0,2,4,7,9],wave:'triangle',seed:139},
 book:{root:233.08,bpm:62,scale:[0,2,4,7,9],wave:'sine',seed:149},studio:{root:293.66,bpm:92,scale:[0,2,4,7,9],wave:'triangle',seed:151},house:{root:261.63,bpm:76,scale:[0,2,4,7,9],wave:'sine',seed:157}});
Object.assign(WFOLEY,{phonics:'chime',life:'sparkle',explore:'whoosh',tower:'clack'});

/* ---------------- Phonics Path ---------------- */
const PMAXU=[0,2,3,5,6];
const gAvail=u=>PUNITS.slice(0,u+1).flatMap(x=>x.g);
const gNew=L=>L===0?PUNITS[0].g.slice():PUNITS.slice(PMAXU[L-1]+1,PMAXU[L]+1).flatMap(x=>x.g);
const gOpts=(ans,pool,k)=>{const bad=GAMBIG[ans];return shuffle([ans,...shuffle(pool.filter(g=>g!==ans&&g!==bad)).slice(0,k-1)]);};
const pWordsUpTo=u=>PWORDS.filter(w=>w[3]<=u);
function picWordQ(type,w,list,k){
 const others=shuffle(list.filter(x=>x[1]!==w[1]&&x[2][0]!==w[2][0])).slice(0,k-1);
 return{type,word:w[0],gs:w[2],emo:w[1],ans:w[1],opts:shuffle([w[1],...others.map(x=>x[1])])};
}
function makePhonics(L,k){
 L=clamp(L,0,4);const u=PMAXU[L],pool=gAvail(u),nw=gNew(L),words=pWordsUpTo(u),r=Math.random();
 const tg=()=>Math.random()<.6?pick(nw):pick(pool);
 const mkSound=()=>{const g=tg();return{type:'psound',g,ans:g,opts:gOpts(g,pool,k)};};
 const mkWord=()=>{const w=pick(words),g=w[2][0];return{type:'pword',word:w[0],emo:w[1],g,ans:g,opts:gOpts(g,pool,k)};};
 const mkBlend=(t)=>{const w=pick(words.filter(x=>x[2].length<=4&&(L>=1||x[2].length===3)));return picWordQ(t,w,words,k);};
 const mkFind=()=>{const g=tg(),good=words.filter(w=>w[2].includes(g));if(!good.length)return mkSound();const w=pick(good),bad=shuffle(words.filter(x=>!x[2].includes(g)&&!(GAMBIG[g]&&x[2].includes(GAMBIG[g]))&&x[1]!==w[1])).slice(0,k-1);
  return{type:'pfind',g,ans:w[1],opts:shuffle([w[1],...bad.map(x=>x[1])])};};
 const mkSpell=()=>{const c=words.filter(x=>x[2].every(g=>g.length===1)&&x[0].length>=3&&x[0].length<=4);if(!c.length)return mkBlend('pblend');const w=pick(c),W=w[0].toUpperCase(),extra=W.split('');while(extra.length<W.length+2)extra.push(pick(LETTERS));
  return{type:'spell',word:W,emo:w[1],ans:W,tiles:shuffle(extra).map((c2,i)=>({c:c2,i})),pos:0};};
 const mkSent=()=>{const l=PSENT.map((s,i)=>[s,i]).filter(x=>x[0][2]<=u),[s,i]=pick(l),others=shuffle(PSENT.filter(x=>x[1]!==s[1])).slice(0,k-1);
  return{type:'psent',idx:i,sent:s[0],ans:s[1],opts:shuffle([s[1],...others.map(x=>x[1])])};};
 if(L===0)return r<.4?mkSound():r<.7?mkWord():mkBlend('pblend');
 if(L===1)return r<.25?mkSound():r<.45?mkWord():r<.75?mkBlend('pblend'):r<.9?mkBlend('pread'):mkSpell();
 if(L===2)return r<.2?mkSound():r<.4?mkFind():r<.6?mkBlend('pblend'):r<.85?mkBlend('pread'):r<.95?mkSpell():makePond(1,k);
 if(L===3)return r<.15?mkSound():r<.4?mkFind():r<.5?mkBlend('pblend'):r<.8?mkBlend('pread'):r<.9?mkSpell():makePond(1,k);
 return r<.35?mkSent():r<.6?mkBlend('pread'):r<.7?mkFind():r<.8?mkSound():r<.9?makePond(1,k):mkSpell();
}
/* ---------------- Explorer Camp ---------------- */
function makeExplore(L,k){
 const lv=clamp(L,0,3),bank=EXPLORE[lv],i=rnd(0,bank.length-1),it=bank[i];
 return{type:'xplore',lv,idx:i,topic:it[0],ques:it[1],ans:it[2],fact:it[5],fid:'xf_'+lv+'_'+P2(i),opts:shuffle([it[2],...shuffle([it[3],it[4]]).slice(0,k-1)])};
}
/* ---------------- Helpers' Town ---------------- */
function makeLife(L,k){
 const lv=clamp(L,0,3),list=LH.filter(x=>x[0]===lv),it=pick(list),gi=LH.indexOf(it),caps={[it[3][0]]:it[3][1]};
 it[4].forEach(b=>{caps[b[0]]=b[1];});
 return{type:'lh',lv,idx:gi,topic:it[1],s:it[2],ans:it[3][0],caps,fact:it[5],fid:'lhf_'+P2(gi),opts:shuffle([it[3][0],...shuffle(it[4]).slice(0,k-1).map(b=>b[0])])};
}
/* ---------------- Number Tower ---------------- */
function towerCmp(lo,hi,cnt,vis,gap){
 const s=new Set();let g=0;while(s.size<cnt&&g++<200){const v=rnd(lo,hi);if([...s].every(x=>Math.abs(x-v)>=(gap||1)))s.add(v);}
 while(s.size<cnt)s.add(hi-s.size);
 const nums=shuffle([...s]),big=Math.random()<.6,ans=big?Math.max(...nums):Math.min(...nums);
 return{type:'ncmp',nums,big,vis:!!vis,ans,opts:nums.slice()};
}
function towerNear(max,k,between){
 const kinds=between?['more','less','before','after','between']:['more','less','before','after'],kind=pick(kinds);
 let n=rnd(2,max-1),a=0,b=0,ans;
 if(kind==='between'){a=rnd(1,max-2);b=a+2;ans=a+1;return{type:'nnear',kind,n:a,b,ans,opts:opts(ans,k,[-2,-1,1,2])};}
 ans=(kind==='more'||kind==='after')?n+1:n-1;
 return{type:'nnear',kind,n,ans,opts:opts(ans,k,[-2,-1,1,2])};
}
function towerPV(three,k){
 const n=three?rnd(101,999):rnd(11,99),s=String(n);if(s.includes('0'))return towerPV(three,k);
 const pos=rnd(0,s.length-1),d=s[pos],val=d+'0'.repeat(s.length-1-pos),c=[val,d];
 s.split('').forEach((ch,i)=>{if(i!==pos)c.push(ch+'0'.repeat(s.length-1-i));});
 const u=[...new Set(c)],w=shuffle(u.filter(x=>x!==val)).slice(0,k-1);
 return{type:'npv',n,d,pos,val,ans:val,opts:shuffle([val,...w])};
}
function towerDbl(L,k){
 const mode=(L>=3&&Math.random()<.45)?'half':'double';let n,ans;
 if(mode==='double'){n=L===2?rnd(2,10):L===3?rnd(6,20):rnd(11,50);ans=n*2;}
 else{n=L===3?2*rnd(2,10):2*rnd(6,50);ans=n/2;}
 return{type:'ndbl',mode,n,ans,opts:opts100(ans,k,mode==='double'?[-2,-1,1,2,10,-10]:[-1,1,2,-2,5,-5],1,200)};
}
function towerRound(L,k){
 if(L>=4&&Math.random()<.5){let n;do{n=rnd(101,999);}while(n%100===50||n%100===0);const ans=Math.round(n/100)*100;return{type:'nround',n,to:100,ans,opts:opts100(ans,k,[-100,100,-200,200,10],0,1000)};}
 let n;do{n=rnd(11,L>=4?999:99);}while(n%10===5||n%10===0);const ans=Math.round(n/10)*10;
 return{type:'nround',n,to:10,ans,opts:opts100(ans,k,[-10,10,-20,20],0,1000)};
}
function towerExp(three,k){
 const t=rnd(1,9),o=rnd(1,9),h=rnd(1,9),n=three?h*100+t*10+o:t*10+o,expr=three?`${h*100} + ${t*10} + ${o}`:`${t*10} + ${o}`;
 const sw=three?h*100+o*10+t:o*10+t,w=new Set([sw,n+10,n-10,n+(three?100:1)]);w.delete(n);
 return{type:'nexp',n,expr,ans:n,opts:shuffle([n,...shuffle([...w].filter(x=>x>0)).slice(0,k-1)])};
}
function makeTower(L,k){
 L=clamp(L,0,4);const r=Math.random();
 if(L===0)return r<.5?towerCmp(1,10,2,true,1):towerNear(10,k,false);
 if(L===1)return r<.3?towerCmp(1,20,2,false,1):r<.5?towerCmp(1,20,3,false,2):towerNear(30,k,true);
 if(L===2)return r<.35?towerPV(false,k):r<.55?towerCmp(10,99,2,false,3):r<.75?{type:'neo',n:rnd(1,20),get ans(){return this.n%2?'Odd':'Even';},opts:['Even','Odd']}:towerDbl(2,k);
 if(L===3)return r<.25?towerDbl(3,k):r<.5?towerRound(3,k):r<.7?towerExp(false,k):r<.85?towerCmp(10,99,3,false,4):{type:'neo',n:rnd(10,50),get ans(){return this.n%2?'Odd':'Even';},opts:['Even','Odd']};
 return r<.3?towerPV(true,k):r<.5?towerCmp(101,999,Math.random()<.5?2:3,false,12):r<.7?towerRound(4,k):r<.85?towerDbl(4,k):towerExp(true,k);
}
Object.assign(MK2,{phonics:makePhonics,explore:makeExplore,life:makeLife,tower:makeTower});

/* ---------------- scenes, prompts, voice parts, diagnoses, option pictures ---------------- */
const optX=s=>{const m=String(s).match(/^(\p{Extended_Pictographic}\S*)\s+(.*)$/u);return m?`<span class="opt2">${m[1]}<small>${esc(m[2])}</small></span>`:`<span class="wd" style="font-size:${s.length>11?1.05:s.length>8?1.3:s.length>6?1.6:2.1}rem">${esc(s)}</span>`;};
const N3=n=>[String(n),n<=100?'n_'+n:null];
const eoDots=n=>`<div class="dotpairs" role="img" aria-label="${n} dots">${Array.from({length:n},()=>'<i></i>').join('')}</div>`;
function sceneMore3(q){
 switch(q.type){
  case 'psound':return `<button class="btn bl big" data-act="psnd" data-g="${q.g}" aria-label="Hear the sound">🔊</button><div class="small">Tap to hear it again</div>`;
  case 'pword':return `<div class="remo big">${q.emo}</div><div class="small">${esc(q.word)}</div>`;
  case 'pblend':return `<div class="blendrow">${q.gs.map(g=>`<button class="btn bl" data-act="psnd" data-g="${g}">${g}</button>`).join('<span class="dotsep">•</span>')}</div><div class="small">Tap each sound to hear it</div>`;
  case 'pread':return `<div class="bigword">${esc(q.word)}</div><div class="small">Sound it out, then pick the picture</div>`;
  case 'pfind':return `<button class="btn bl big" data-act="psnd" data-g="${q.g}" aria-label="Hear the sound">${q.g}</button><div class="small">Tap to hear the sound</div>`;
  case 'psent':return `<div class="sent">${esc(q.sent)}</div><div class="small">Tap Help me and Ginny will read it</div>`;
  case 'xplore':return `<div class="xtop"><span aria-hidden="true">${XTOPICS[q.topic].e}</span><b>${XTOPICS[q.topic].n}</b></div><div class="remo big">${XTOPICS[q.topic].e}</div>`;
  case 'lh':return `<div class="xtop"><span aria-hidden="true">${LHT[q.topic].e}</span><b>${LHT[q.topic].n}</b></div><div class="remo big">${LHT[q.topic].e}</div><div class="small">Pick the best choice</div>`;
  case 'ncmp':return `${q.vis?`<div class="cmpv">${q.nums.map(n=>`<div class="cg" aria-hidden="true">${'⭐'.repeat(n)}</div>`).join('')}</div>`:''}<div class="eq numrow">${q.nums.map(n=>`<span>${n}</span>`).join('<i>or</i>')}</div>`;
  case 'nnear':{const t=x=>`<span class="tile">${x}</span>`,Q='<span class="tile q">?</span>';
   return `<div class="seq">${q.kind==='more'||q.kind==='after'?t(q.n)+Q:q.kind==='less'||q.kind==='before'?Q+t(q.n):t(q.n)+Q+t(q.b)}</div>`;}
  case 'npv':{const s=String(q.n);return `<div class="bigdigits" role="img" aria-label="${q.n}">${s.split('').map((c,i)=>i===q.pos?`<b class="hl">${c}</b>`:`<span>${c}</span>`).join('')}</div>`;}
  case 'neo':return `<div class="eq">${q.n}</div>${q.n<=30?eoDots(q.n):''}`;
  case 'ndbl':return `<div class="eq">${q.mode==='double'?'double':'half of'} ${q.n}</div>${q.mode==='double'&&q.n<=10?`<div class="cmpv"><div class="cg" aria-hidden="true">${'🔵'.repeat(q.n)}</div><div class="cg" aria-hidden="true">${'🔵'.repeat(q.n)}</div></div>`:''}`;
  case 'nround':return `<div class="eq">${q.n}</div><div class="small">Is it closer to ${Math.floor(q.n/q.to)*q.to} or ${Math.ceil(q.n/q.to)*q.to}?</div>`;
  case 'nexp':return `<div class="eq">${q.expr} = ?</div>`;
 }
 return null;
}
function promptMore3(q){
 const x=(h,s)=>({h,s:s||h.replace(/<[^>]+>/g,'')});
 switch(q.type){
  case 'psound':return x('Which letters make this sound?');
  case 'pword':return x('What sound does it start with?');
  case 'pblend':return x('Put the sounds together! Which picture is it?','Listen to the sounds. Which picture is it?');
  case 'pread':return x('Read the word! Which picture?','Read the word. Which picture is it?');
  case 'pfind':return x('Which picture has this sound?');
  case 'psent':return x('Read it! Which picture?','Read the sentence. Which picture matches?');
  case 'xplore':return x(esc(q.ques),q.ques);
  case 'lh':return x(esc(q.s),q.s);
  case 'ncmp':return x(q.nums.length>2?(q.big?'Which is the <b>biggest</b>?':'Which is the <b>smallest</b>?'):(q.big?'Which is <b>bigger</b>?':'Which is <b>smaller</b>?'));
  case 'nnear':return x(q.kind==='more'?`What is <b>one more</b> than ${q.n}?`:q.kind==='less'?`What is <b>one less</b> than ${q.n}?`:q.kind==='before'?`What comes <b>before</b> ${q.n}?`:q.kind==='after'?`What comes <b>after</b> ${q.n}?`:`What is <b>between</b> ${q.n} and ${q.b}?`);
  case 'npv':return x(`What is the value of the <b>${q.d}</b> in ${q.n}?`);
  case 'neo':return x('Is this number <b>even</b> or <b>odd</b>?');
  case 'ndbl':return x(q.mode==='double'?`What is <b>double</b> ${q.n}?`:`What is <b>half</b> of ${q.n}?`);
  case 'nround':return x(`Round <b>${q.n}</b> to the nearest ${q.to===10?'ten':'hundred'}.`);
  case 'nexp':return x('What number is this?');
 }
 return null;
}
function partsMore3(q){
 const S_=k=>[STEMS[k],k],lessA=k=>[S_(k)];
 switch(q.type){
  case 'psound':return[S_('q3_whichsound'),[PSND[q.g],'ps_'+q.g]];
  case 'pword':return[S_('q3_startsound'),[q.word,'w_'+q.word]];
  case 'pblend':return[S_('q_blendsay'),...q.gs.map(g=>[PSND[g],'ps_'+g]),S_('q_whichpicture')];
  case 'pread':return[S_('q3_readword')];
  case 'pfind':return[S_('q3_whichhas'),[PSND[q.g],'ps_'+q.g]];
  case 'psent':return[S_('q_readmatch')];
  case 'xplore':return[[q.ques,'xq_'+q.lv+'_'+P2(q.idx)]];
  case 'lh':return[[q.s,'lh_'+P2(q.idx)]];
  case 'ncmp':return[S_(q.nums.length>2?(q.big?'q3_biggest':'q3_smallest'):(q.big?'q3_biggerq':'q3_smallerq')),...q.nums.flatMap((n,i)=>i?[S_('q_and'),N3(n)]:[N3(n)])];
  case 'nnear':return q.kind==='between'?[S_('q3_between'),N3(q.n),S_('q_and'),N3(q.b)]:[S_(q.kind==='more'?'q3_onemore':q.kind==='less'?'q3_oneless':q.kind==='before'?'q3_before':'q3_after'),N3(q.n)];
  case 'npv':return[S_('q3_digit'),N3(+q.d),S_('q3_inn'),N3(q.n)];
  case 'neo':return[S_('q3_evenodd'),N3(q.n)];
  case 'ndbl':return[S_(q.mode==='double'?'q3_double':'q3_halfof'),N3(q.n)];
  case 'nround':return[S_(q.to===10?'q3_round10':'q3_round100'),N3(q.n)];
  case 'nexp':return[S_('q3_whatnumber')];
 }
 return null;
}
function diagMore3(q,v){
 switch(q.type){
  case 'psound':case 'pfind':return 'ph-sound';case 'pword':return 'sound-letter';case 'pblend':case 'pread':return 'ph-blend';case 'psent':return 'sent-fit';
  case 'xplore':return 'fact-miss';case 'lh':return 'safe-skip';
  case 'ncmp':return q.nums.length===2&&+v===(q.big?Math.min(...q.nums):Math.max(...q.nums))?'cmp-flip':'other';
  case 'nnear':return Math.abs(+v-q.n)===1||(q.kind==='between'&&(+v===q.n||+v===q.b))?'near-step':'other';
  case 'npv':return v===q.d?'pv-digit':'other';
  case 'neo':return 'eo-flip';
  case 'ndbl':return +v===q.n||(q.mode==='half'&&+v===q.n*2)?'dbl-add':'other';
  case 'nround':return 'round-dir';
  case 'nexp':return 'pv-digit';
 }
 return 'other';
}
function optHTML3(q,v){
 const s=String(v);
 switch(q.type){
  case 'psound':case 'pword':return `<span class="lt">${esc(s)}</span>`;
  case 'pblend':case 'pread':case 'pfind':case 'psent':return `<span class="face">${s}</span>`;
  case 'xplore':return optX(s);
  case 'lh':return `<span class="opt2">${s}<small>${esc(q.caps[s]||'')}</small></span>`;
 }
 return null;
}
/* hints that fit the kind of question */
function hint3(q,delay){
 const sc=$('#scene');
 if(q.type==='psound'||q.type==='pfind'){later(()=>{setG('think',2200);say(PSND[q.g],'ps_'+q.g);const b=sc&&sc.querySelector('.bl');if(b){b.classList.add('glow');later(()=>b.classList.remove('glow'),1500);}},delay);return delay+2300;}
 if(q.type==='pblend'||q.type==='pread'){
  later(()=>setG('think'),delay);
  q.gs.forEach((g,i)=>later(()=>{const b=sc&&sc.querySelectorAll('.bl')[i];if(b)b.classList.add('glow');say(PSND[g],'ps_'+g);sfx('tap');later(()=>{if(b)b.classList.remove('glow');},700);},delay+i*900));
  const t=delay+q.gs.length*900+300;later(()=>{say(q.word,'w_'+q.word);setG('happy');},t);return t+900;
 }
 if(q.type==='psent'){later(()=>{setG('think',2800);say(q.sent,'psn_'+P2(q.idx));},delay);return delay+3000;}
 if(q.type==='npv'){later(()=>{setG('think',2200);const h=sc&&sc.querySelector('.hl');if(h)h.classList.add('glow');sayQ();},delay);return delay+2400;}
 return null;
}
['psound','pword','pblend','pread','pfind','psent','xplore','lh','ncmp','nnear','npv','neo','ndbl','nround','nexp'].forEach(t=>NEWTYPES.add(t));
