/* ===== 04-questions.js : question generation, prompts, error diagnosis ===== */
function opts(ans,k,ds=[-2,-1,1,2,3]){const s=new Set([ans]);let g=0;while(s.size<k&&g++<80){const v=ans+pick(ds);if(v>=1&&v!==ans)s.add(v);}let n=1;while(s.size<k){if(!s.has(ans+n))s.add(ans+n);n++;}return shuffle([...s]);}
function fracOpts(k,n,dens,cnt){
 const c=[];dens.forEach(d=>{for(let j=1;j<d;j++){if(j*n!==k*d)c.push(`${j}/${d}`);}});
 const s=new Set([`${k}/${n}`]);shuffle(c).forEach(x=>{if(s.size<cnt)s.add(x);});return shuffle([...s]);
}
const countQ=(t,n,k)=>({type:'count',t,n,ans:n,opts:opts(n,k)});
const findQ=(n,k)=>({type:'find',n,ans:n,opts:opts(n,k)});
function moreQ(t,max){const fewer=Math.random()<.3;let a=rnd(1,max),b=rnd(1,max);while(a===b)b=rnd(1,max);return{type:'pick2',kind:fewer?'fewer':'more',t,a,b,ans:(fewer?a<b:a>b)?0:1};}
function blocks(n,off,tkT,tkO){
 const T=Math.floor(n/10),O=n%10,remT=T-(tkT||0),remO=O-(tkO||0);let r='<div class="rods">',i;
 for(i=0;i<T;i++){const lv=i>=remT;r+=`<span class="ten item ${lv?'leaving':''}" ${lv?'':`data-val="${off+(i+1)*10}"`} aria-hidden="true"></span>`;}
 r+='</div><div class="ones">';
 for(i=0;i<O;i++){const lv=i>=remO;r+=`<span class="one item ${lv?'leaving':''}" ${lv?'':`data-val="${off+remT*10+i+1}"`} aria-hidden="true"></span>`;}
 return `<div class="blocks">${r}</div></div>`;
}
function makeQ(w,L,band){
 const k=(band<=1&&L<=1)?2:3,W=WORLDS[w];
 if(MK2[w])return MK2[w](L,k);if(w==='meadow')return makeMeadow(L,k);if(w==='puzzle')return makePuzzle(L,k);if(w==='little')return makeLittle(L,k);
 if(w==='garden'){
  if(L===4){const step=pick([2,5,10]),start=step*rnd(1,3),terms=[0,1,2,3,4].map(i=>start+step*i),blank=rnd(1,3),ans=terms[blank];
   return{type:'skip',step,terms,blank,ans,opts:opts(ans,k,[-step,step,-1,1])};}
  const t=pick(W.things),hi=[3,5,10,20][L],lo=[1,1,1,6][L],r=Math.random();
  if(L===0){if(r<.45)return countQ(t,rnd(1,3),k);if(r<.7)return findQ(rnd(1,3),k);if(r<.85)return moreQ(t,3);const n=rnd(1,3);return{type:'give',t,n,ans:n,pool:6};}
  if(L===1){if(r<.12){const n=rnd(2,5);return{type:'flash',t,n,ans:n,opts:opts(n,k)};}
   if(r<.4)return countQ(t,rnd(1,5),k);if(r<.52)return findQ(rnd(1,5),k);if(r<.76)return moreQ(t,5);const n=rnd(1,5);return{type:'give',t,n,ans:n,pool:12};}
  if(L===2){if(r<.1){const n=rnd(3,6);return{type:'flash',t,n,ans:n,opts:opts(n,k)};}
   if(r<.45)return countQ(t,rnd(1,10),k);if(r<.75){const n=rnd(1,10);return{type:'give',t,n,ans:n,pool:12};}return moreQ(t,10);}
  const n=rnd(lo,hi);if(n<=10&&r<.35)return{type:'give',t,n,ans:n,pool:12};return countQ(t,n,k);
 }
 if(w==='ocean'){
  if(L===4){const a=rnd(11,69),b=rnd(1,Math.min(40,99-a));return{type:'add2',a,b,ans:a+b,opts:opts(a+b,k,[-10,10,-1,1,2,-2])};}
  if((L===1||L===2)&&Math.random()<.16){const tot=L===1?5:10,kk=rnd(1,tot-1);return{type:'bond',tot,k:kk,ans:tot-kk,opts:opts(tot-kk,k)};}
  const [ta,tb]=shuffle(W.things).slice(0,2);let a,s;
  if(L===0){s=rnd(2,3);a=rnd(1,s-1);}
  else if(L===1){s=rnd(2,5);a=rnd(1,s-1);}
  else if(L===2){s=rnd(6,10);a=rnd(1,s-1);}
  else{s=rnd(11,20);a=rnd(Math.max(1,s-10),Math.min(10,s-1));}
  return{type:'add',ta,tb,a,b:s-a,ans:s,opts:opts(s,k)};
 }
 if(w==='space'){
  if(L===4){const ta=rnd(2,9),oa=rnd(0,9);let tb,ob;do{tb=rnd(0,ta-1);ob=rnd(0,oa);}while(tb===0&&ob===0);
   const a=ta*10+oa,b=tb*10+ob;return{type:'sub2',a,b,tb,ob,ans:a-b,opts:opts(a-b,k,[-10,10,-1,1,2,-2])};}
  const t=pick(W.things),st=L===0?rnd(2,3):L===1?rnd(2,5):L===2?rnd(6,10):rnd(11,20),tk=L===3?rnd(1,Math.min(9,st-1)):rnd(1,st-1);
  return{type:'sub',t,start:st,take:tk,ans:st-tk,opts:opts(st-tk,k)};
 }
 if(w==='trail'){
  if(L<3){const t=pick(W.things),a=L===1?rnd(2,5):rnd(2,6),b=L===1?pick([2,3,5]):rnd(2,5);
   return{type:'mul',vis:true,t,a,b,ans:a*b,opts:opts(a*b,k,[-b,b,-a,a,-1,1])};}
  const a=rnd(2,10),b=rnd(2,10);
  if(Math.random()<.65)return{type:'mul',vis:false,a,b,ans:a*b,opts:opts(a*b,k,[-b,b,-a,a,-1,1,2])};
  return{type:'mulx',a,b,p:a*b,ans:a,opts:opts(a,k,[-1,1,2,-2])};
 }
 if(L<3){
  const dens=L===1?[2,4]:[2,3,4,6];let n,kk;
  do{n=pick(dens);kk=rnd(1,n-1);}while(gcd(kk,n)!==1);
  return{type:'shade',k:kk,n,ans:`${kk}/${n}`,opts:fracOpts(kk,n,dens,k)};
 }
 if(Math.random()<.5){let d1=pick([2,3,4,6,8]),d2=pick([2,3,4,6,8]);while(d2===d1)d2=pick([2,3,4,6,8]);
  const pairs=[{k:1,n:d1},{k:1,n:d2}];return{type:'pick2',kind:'cmp',pairs,ans:d1<d2?0:1};}
 const n=pick([4,6,8]);let k1=rnd(1,n-1),k2=rnd(1,n-1);while(k2===k1)k2=rnd(1,n-1);
 return{type:'pick2',kind:'cmp',pairs:[{k:k1,n},{k:k2,n}],ans:k1>k2?0:1};
}
/* 1 in 10 add/take-away questions: "Ginny says it is X. Is she right?" (children love fixing her) */
function addFix(q,L){
 if((q.type==='add'||q.type==='sub')&&L>=1&&Math.random()<.1){
  let wv=q.ans+pick([-2,-1,1,2]);if(wv<0||wv===q.ans)wv=q.ans+1;q.fix=true;q.say=wv;
  if(!q.opts.includes(wv)){const i=q.opts.findIndex(o=>o!==q.ans);q.opts[i]=wv;}
 }
 return q;
}
function genQ(){
 const p=P();let q,t=0;
 const LL=R.forceL!=null?R.forceL:(R.lv?R.lv[R.w]:p.skill[R.w]);
 R.sg=R.sg||{};
 do{q=makeQ(R.w,LL,p.band);t++;
  if(R.memWant&&q.type!==R.memWant&&t<25)continue;
  if(R.last&&q.type===R.last.type&&q.ans===R.last.ans&&t<8)continue;
  if((R.sg[q.type+'|'+q.ans]||0)>=2&&t<12)continue;
  if(R.avoid&&q.type===R.avoid&&t<30)continue;break;}while(true);
 R.sg[q.type+'|'+q.ans]=(R.sg[q.type+'|'+q.ans]||0)+1;
 if(R.mode==='round')addFix(q,p.skill[R.w]);q.w=R.w;q.L=LL;
 if(R.memWant&&q.type===R.memWant)q.mem=true;
 R.memWant=null;R.last=q;return q;
}
const OBJ=t=>['o_'+t.p];
function promptOf(q){
 const x=(h,s)=>({h,s:s||h});
 let r;
 if(NEWTYPES.has(q.type))return promptMore(q);
 switch(q.type){
  case 'count':r=x(`How many ${q.t.p}? ${q.t.e}`);break;
  case 'find':r=x(`Find the number <b>${NW[q.n]}</b>`);break;
  case 'give':r=x(`Put <b>${q.n}</b> ${nm(q.t,q.n)} in the basket`);break;
  case 'skip':r=x(`Count by ${q.step}s. What number is missing?`);break;
  case 'add':r=x(`${q.a} ${nm(q.ta,q.a)} and ${q.b} ${nm(q.tb,q.b)}. How many altogether?`);break;
  case 'add2':r=x(`What is ${q.a} plus ${q.b}?`);break;
  case 'sub':r=x(`${q.start} ${nm(q.t,q.start)}. ${q.take} ${q.take===1?'zooms':'zoom'} away. How many are left?`);break;
  case 'sub2':r=x(`What is ${q.a} minus ${q.b}?`);break;
  case 'mul':r=q.vis?x(`${q.a} bags with ${q.b} ${q.t.p} in each. How many altogether?`):x(`What is ${q.a} times ${q.b}?`);break;
  case 'mulx':r=x(`What number times ${q.b} makes ${q.p}?`);break;
  case 'shade':r=x('What fraction is coloured? 🎨','What fraction is coloured?');break;
  case 'flash':r=x(`How many ${q.t.p} did you see? 👀`,`How many ${q.t.p} did you see?`);break;
  case 'bond':r=x(`How many more to make <b>${q.tot===10?'ten':'five'}</b>?`,`How many more to make ${q.tot===10?'ten':'five'}?`);break;
  default:r=q.kind==='cmp'?x('Which is <b>bigger</b>?','Which is bigger?'):x(`Which group has <b>${q.kind}</b> ${q.t.p}?`,`Which group has ${q.kind} ${q.t.p}?`);
 }
 if(q.fix){r.h+=`<br><small class="gsay">Ginny says it is <b>${q.say}</b>. Is she right? Pick the right number!</small>`;r.s+=` Ginny says it is ${q.say}. Is she right? Pick the right number!`;}
 return r;
}
/* parts for the clip pack: [spoken text, clip id] */
const N=n=>[String(n),'n_'+n];
function partsOf(q){
 if(NEWTYPES.has(q.type))return partsMore(q);
 const o=(t,n)=>[nm(t,n),'o_'+nm(t,n)],S_=k=>[STEMS[k],k];let a;
 switch(q.type){
  case 'count':a=[S_('q_howmany'),o(q.t,2),S_('q_aretherecount')];break;
  case 'find':a=[S_('q_find'),N(q.n)];break;
  case 'give':a=[S_('q_put'),N(q.n),o(q.t,q.n),S_('q_inbasket')];break;
  case 'skip':a=[S_('q_countby_'+q.step),S_('q_missing')];break;
  case 'add':a=[N(q.a),o(q.ta,q.a),S_('q_and'),N(q.b),o(q.tb,q.b),S_('q_altogether')];break;
  case 'add2':a=[S_('q_whatis'),N(q.a),S_('q_plus'),N(q.b)];break;
  case 'sub':a=[N(q.start),o(q.t,q.start),N(q.take),S_(q.take===1?'q_zooms':'q_zoom'),S_('q_howmanyleft')];break;
  case 'sub2':a=[S_('q_whatis'),N(q.a),S_('q_minus'),N(q.b)];break;
  case 'mul':a=q.vis?[N(q.a),S_('q_bags'),N(q.b),o(q.t,2),S_('q_ineach')]:[S_('q_whatis'),N(q.a),S_('q_times'),N(q.b)];break;
  case 'mulx':a=[S_('q_whatnumbertimes'),N(q.b),S_('q_makes'),N(q.p)];break;
  case 'shade':a=[S_('q_whatfraction')];break;
  case 'flash':a=[S_('q_howmanydots')];break;
  case 'bond':a=[S_(q.tot===10?'q_maketen':'q_makefive')];break;
  default:a=q.kind==='cmp'?[S_('q_whichbigger')]:[S_(q.kind==='more'?'q_whichmore':'q_whichfewer'),o(q.t,2)];
 }
 if(q.fix)a=a.concat([S_('q_ginnysays'),N(q.say),S_('q_isright')]);
 return a;
}
/* what kind of slip was it? (shown to Ginny's hint and to the grown-up as "Ginny noticed") */
function diagnose(q,vs){
 if(NEWTYPES.has(q.type))return diagMore(q,vs);
 const v=parseInt(vs,10),ans=q.ans;
 if(q.fix&&v===q.say)return 'ginny-wrong';
 switch(q.type){
  case 'count':case 'flash':return Math.abs(v-ans)===1?'offbyone':'count';
  case 'find':return 'find';
  case 'add':if(v===q.a||v===q.b)return 'one-group';if(v===Math.abs(q.a-q.b))return 'wrong-op-add';return Math.abs(v-ans)===1?'offbyone-add':'other';
  case 'sub':if(v===q.take)return 'took-count';if(v>q.start)return 'wrong-op-sub';return Math.abs(v-ans)===1?'offbyone-sub':'other';
  case 'add2':case 'sub2':{const d=Math.abs(v-ans);if(d>=10&&d%10===0)return 'tens';if(d<10)return 'ones';return 'other';}
  case 'mul':if(v===q.a+q.b)return 'mul-add';return 'other';
  case 'skip':return Math.abs(v-ans)===q.step?'skip-step':'other';
  case 'bond':return +v===q.k?'bond-same':'other';
  case 'shade':{const [j,d]=vs.split('/').map(Number);return d!==q.n?'frac-denom':'frac-swap';}
  case 'pick2':return q.kind==='cmp'?'frac-size':'count';
 }
 return 'other';
}
