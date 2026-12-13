/* ===== 17-feel2.js : counting that sings, world-flavoured taps, Ginny's little quirks, calm during questions, cloud transitions ===== */
/* 1. counting that sings: right answers on counting questions play a tune, item by item */
const SING_TYPES=new Set(['count','give','add','sub','add2','sub2','flash','pick2']);
function singItems(sel){
 const els=[...document.querySelectorAll(sel||'#scene .item')].filter(e=>!e.classList.contains('leaving')).slice(0,10);
 if(!els.length)return 0;
 const step=els.length>6?150:230;
 els.forEach((e,i)=>later(()=>{if(!noMotion()){e.classList.remove('sing');void e.offsetWidth;e.classList.add('sing');}sfxNum(i+1);},i*step));
 return els.length*step+250;
}
function singCorrect(){return R&&R.q&&SING_TYPES.has(R.q.type)?singItems('#scene .item'):0;}
/* 2. taps flavoured by the world: sprouts in the garden, bubbles in the sea, stars in space */
const TAPFX={garden:['🌱','🌼'],meadow:['🍃'],ocean:['🫧'],space:['✨','⭐'],pond:['💧'],bakery:['☁️'],market:['🪙'],trail:['🍂'],tower:['✨'],little:['🌈'],feel:['💛'],tales:['📖'],life:['🌟'],phonics:['🔤'],wonder:['🔭'],explore:['🍃'],puzzle:['🧩'],hop:['⭐'],clock:['⏰'],bonds:['🤝'],map:['⭐'],house:['⭐'],home:['⭐']};
function tapBurst(x,y){
 if(noMotion())return;
 const set=TAPFX[document.body.dataset.theme]||null;
 for(let i=0;i<5;i++){
  const s=document.createElement(set?'span':'i');s.className=set?'tbe':'tb';if(set)s.textContent=set[i%set.length];
  const a=Math.PI*2*i/5+Math.random()*.6,r=set?30:26;
  s.style.cssText=`left:${x}px;top:${y}px;--dx:${Math.round(Math.cos(a)*r)}px;--dy:${Math.round(Math.sin(a)*r-(set?14:0))}px`;
  document.body.appendChild(s);setTimeout(()=>s.remove(),620);
 }
}
/* 3. Ginny has quirks: a sneeze, a hiccup, a tummy rumble, a yawn at night. Never the same one twice in a row. */
let lastQuirk=null;
const QUIRK_SCREENS=['map','road','home','cave','songs','album'];
function ginRect(){const g=document.querySelector('.screen .ginny, #gin .ginny, .ginny');if(!g)return null;const r=g.getBoundingClientRect();return r.width?{r,g}:null;}
function qfx(txt,r,dx,dy,cls){
 const s=document.createElement('span');s.className='qfx '+(cls||'');s.textContent=txt;
 s.style.cssText=`left:${r.left+r.width*(dx==null?.5:dx)}px;top:${r.top+r.height*(dy==null?.25:dy)}px`;document.body.appendChild(s);setTimeout(()=>s.remove(),1700);
}
function rumbleSfx(){if(!DB.settings.sound)return;const c=ctx();if(!c)return;const t=c.currentTime;tone(92,t,.35,{type:'sine',vol:.09});tone(84,t+.3,.4,{type:'sine',vol:.08});}
const QUIRKS={
 sneeze(o){const{r,g}=o;g.classList.add('qk-sneeze');setTimeout(()=>g.classList.remove('qk-sneeze'),700);qfx('🔥',r,.85,.35,'flame');qfx('Achoo!',r,.5,.05,'word');sfx('sparkle');},
 hiccup(o){const{r,g}=o;g.classList.add('qk-hic');setTimeout(()=>g.classList.remove('qk-hic'),900);['🫧','🫧','🫧'].forEach((b,i)=>setTimeout(()=>qfx(b,r,.7+i*.08,.3,'bub'),i*220));qfx('hic!',r,.5,.05,'word');sfx('pop');},
 rumble(o){const{r,g}=o;g.classList.add('qk-rum');setTimeout(()=>g.classList.remove('qk-rum'),1100);qfx('grrr…',r,.5,.55,'word');rumbleSfx();},
 yawn(o){const{r,g}=o;g.classList.add('qk-yawn');setTimeout(()=>g.classList.remove('qk-yawn'),1400);qfx('🥱',r,.55,.2,'bub');qfx('zzz',r,.8,.05,'word');},
 peek(o){const{r}=o;qfx('👀',r,.5,.0,'bub');qfx('hm?',r,.2,.1,'word');}
};
function quirkPick(){
 const tod=document.body.dataset.tod,pool=['sneeze','hiccup','rumble','peek'];
 if(tod==='night'||tod==='evening')pool.push('yawn','yawn');
 const ok=pool.filter(q=>q!==lastQuirk);return ok[Math.floor(Math.random()*ok.length)];
}
function quirkTick(){
 setTimeout(quirkTick,11000+Math.random()*9000);
 if(document.hidden||!DB||noMotion()||!QUIRK_SCREENS.includes(screen)||document.querySelector('.modal'))return;
 const o=ginRect();if(!o)return;const q=quirkPick();lastQuirk=q;QUIRKS[q](o);
}
setTimeout(quirkTick,12000);
/* 4. calm during questions: the background stands still while the child thinks */
function setFocus(){document.body.classList.toggle('qfocus',screen==='play'||screen==='hg');}
/* 5. transitions with meaning: clouds part when Ginny takes you into a world */
function cloudReveal(){
 if(noMotion())return;let w=document.getElementById('cwipe');if(w)w.remove();
 w=document.createElement('div');w.id='cwipe';w.setAttribute('aria-hidden','true');w.innerHTML='<i class="cw l"></i><i class="cw r"></i>';document.body.appendChild(w);setTimeout(()=>w.remove(),1000);
}
/* wired from afterPolish */
let lastScrFx=null;
function afterFeel2(){
 setFocus();
 if(lastScrFx!==screen){const prev=lastScrFx;lastScrFx=screen;if(['map','road'].includes(prev)&&['story','play','hg'].includes(screen))cloudReveal();}
}
