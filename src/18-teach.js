/* ===== 18-teach.js : a 15-second teach card before each new skill: watch Ginny, then try together ===== */
function startTeach(w){
 const p=P();if(!p)return go('home');p.tc=p.tc||{};
 if(p.tc[w])return beginRound(w);
 R={w,mode:'teach',i:0,total:2,firstTry:0,attempts:0,locked:false,q:null,last:null,counted:0,basket:new Set(),result:null,memWant:null,hidden:false,peeked:false,forceL:LVMIN[w]};
 nextQ(true);
}
function finishTeach(){
 const p=P(),w=R.w;p.tc[w]=1;save();sfx('gem');
 story({w,st:'cheer',costume:WORLDS[w].costume,text:SPECIAL.tc_done,btn:'Let us play!',act:'storyRound',say:true,sid:'tc_done'});
}
function tcBar(txt,sid){
 const old=document.getElementById('tcbar');if(old)old.remove();
 const sc=document.querySelector('#app .screen');if(!sc)return;
 const d=document.createElement('div');d.id='tcbar';d.className='tcbar';d.innerHTML=`<span>${txt}</span><button class="btn small" data-act="teachSkip">Skip</button>`;
 const hd=sc.querySelector('header');if(hd)hd.insertAdjacentElement('afterend',d);else sc.prepend(d);
}
function teachGlowAnswer(q){
 const b=[...document.querySelectorAll('.ans-btn')].find(x=>x.dataset.v===String(q.ans));
 if(b){b.classList.add('glow');reactTo(b);}return b;
}
function afterTeach(){
 if(screen!=='play'||!R||R.mode!=='teach'||R.tcKey===R.i)return;
 R.tcKey=R.i;const q=R.q,w=R.w,key=R.i;
 if(R.i===0){
  R.locked=true;tcBar('👀 '+SPECIAL.tc_watch);
  later(()=>{
   const b=teachGlowAnswer(q);let end;
   if(b){const t=`${SPECIAL.tc_ans} ${ansLabel(q)}!`;msg(t);say(`${SPECIAL.tc_ans} ${ansLabel(q,true)}!`);setG('happy',2000);end=3200;}
   else{end=Math.min(hint(300)||3000,9000);}
   later(()=>{if(R&&R.mode==='teach'&&R.i===key){sfx('ok');bigCheer(1);}},end);
   later(()=>{if(R&&R.mode==='teach'&&R.i===key)nextQ();},end+1300);
  },4200);
 }else{
  tcBar('🙌 '+SPECIAL.tc_try);msg(SPECIAL.tc_try);
  later(()=>{if(R&&R.mode==='teach'&&!R.locked&&R.attempts===0){teachGlowAnswer(q);hint(300);}},7000);
 }
}
