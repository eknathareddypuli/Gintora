/* ===== 21-quiet.js : Quiet Play. Six open-ended toys with no words, no score, no timer, no winning or losing, soft sounds. ===== */
let QP={k:null,t:0};
const QTOYS=[['board','🎛️','Busy board'],['bubbles','🫧','Bubbles'],['blobs','🎵','Music blobs'],['sand','🏖️','Sand drawing'],['creature','🐙','Silly creature'],['stack','🧱','Stack and sway']];
function qtone(f,d,v){if(!DB.settings.sound)return;const c=ctx();if(!c)return;tone(f,c.currentTime+.005,d||.5,{type:'sine',vol:v||.05});}
const QNOTES=[261.63,293.66,329.63,392,440,523.25];
function viewQuiet(){
 return `<section class="screen qscreen"><header class="bar"><button class="btn" data-act="map" aria-label="Back to worlds">⬅️</button><h2 class="sr">Quiet play</h2></header>
 <div class="qgrid" role="group" aria-label="Quiet play toys">${QTOYS.map(t=>`<button class="qtoy" data-act="qpOpen" data-k="${t[0]}" aria-label="${t[2]}"><span aria-hidden="true">${t[1]}</span></button>`).join('')}</div></section>`;
}
function viewQP(){
 const T=QTOYS.find(t=>t[0]===QP.k)||QTOYS[0];
 return `<section class="screen qscreen"><header class="bar"><button class="btn" data-act="quiet" aria-label="Back to quiet play toys">⬅️</button><h2 class="sr">${T[2]}</h2>${QP.k==='sand'?'<button class="btn" data-act="qpClear" aria-label="Clear the sand">🧹</button>':''}</header>
 <div class="qarea qa-${QP.k}" id="qpa" role="application" aria-label="${T[2]}. Tap or drag to play."></div></section>`;
}
const QINIT={
 board(a){
  const cells=[['🔘','🟢'],['💡','🔆'],['⚙️','⚙️'],['🔔','🔔'],['🚪','🌈'],['🌀','🌀'],['😺','😸'],['🎚️','🎛️'],['🧲','⭐'],['🐝','🍯'],['🔦','✨'],['🎈','🎉']];
  QP.s=cells.map(()=>0);
  a.innerHTML=cells.map((c,i)=>`<button class="bcell" data-i="${i}" aria-label="Busy board control ${i+1}"><span class="bi">${c[0]}</span></button>`).join('');
  a.addEventListener('pointerdown',e=>{const b=e.target.closest('.bcell');if(!b)return;const i=+b.dataset.i,c=cells[i];QP.s[i]=(QP.s[i]+1)%2;const sp=b.firstChild;
   if(i===2||i===5||i===7){sp.style.transform=`rotate(${(QP.s[i]?1:0)*180+((sp._r=(sp._r||0)+90),sp._r)}deg)`;}else sp.textContent=c[QP.s[i]];
   b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump');qtone(QNOTES[i%6]*(QP.s[i]?1:.5),.25,.04);});
 },
 bubbles(a){
  QP.n=0;const mk=(x,y)=>{if(a.children.length>22)return;const b=document.createElement('span');b.className='qb';const s=36+Math.random()*44;b.style.cssText=`left:${x}px;top:${y}px;width:${s}px;height:${s}px`;a.appendChild(b);setTimeout(()=>b.remove(),5200);};
  const w=()=>a.clientWidth,h=()=>a.clientHeight;
  a.addEventListener('pointerdown',e=>{const b=e.target.closest('.qb');if(b){b.classList.add('pop');qtone(520+Math.random()*300,.18,.05);setTimeout(()=>b.remove(),220);return;}
   const r=a.getBoundingClientRect();for(let i=0;i<3;i++)mk(e.clientX-r.left-30+Math.random()*60,e.clientY-r.top-20+Math.random()*40);qtone(330+Math.random()*120,.22,.035);});
  const amb=()=>{if(screen!=='qp'||QP.k!=='bubbles')return;mk(Math.random()*(w()-60),h()-70);later(amb,1600);};
  for(let i=0;i<5;i++)mk(30+Math.random()*(w()-90),h()*.3+Math.random()*h()*.5);amb();
 },
 blobs(a){
  const col=['#ff9ecb','#ffd166','#8fd9a8','#8ecae6','#c3a6ff','#ffb38a'];
  a.innerHTML=col.map((c,i)=>`<button class="blob" data-i="${i}" style="--c:${c}" aria-label="Music blob ${i+1}"></button>`).join('');
  a.addEventListener('pointerdown',e=>{const b=e.target.closest('.blob');if(!b)return;const i=+b.dataset.i;qtone(QNOTES[i],.9,.07);b.classList.remove('squish');void b.offsetWidth;b.classList.add('squish');});
 },
 sand(a){
  const c=document.createElement('canvas');const r=a.getBoundingClientRect(),dpr=Math.min(2,window.devicePixelRatio||1);c.width=Math.max(200,r.width)*dpr;c.height=Math.max(200,r.height)*dpr;c.style.cssText='width:100%;height:100%;touch-action:none;border-radius:18px';a.appendChild(c);
  const g=c.getContext('2d');g.scale(dpr,dpr);g.lineCap='round';g.lineJoin='round';g.lineWidth=16;let on=false,hue=30,lx=0,ly=0;
  const pt=e=>{const q=c.getBoundingClientRect();return [(e.clientX-q.left)*(c.width/dpr/q.width),(e.clientY-q.top)*(c.height/dpr/q.height)];};
  c.addEventListener('pointerdown',e=>{on=true;[lx,ly]=pt(e);c.setPointerCapture&&c.setPointerCapture(e.pointerId);});
  c.addEventListener('pointermove',e=>{if(!on)return;const [x,y]=pt(e);hue=(hue+.6)%360;g.strokeStyle=`hsl(${hue},60%,62%)`;g.beginPath();g.moveTo(lx,ly);g.lineTo(x,y);g.stroke();lx=x;ly=y;});
  const off=()=>{on=false;};c.addEventListener('pointerup',off);c.addEventListener('pointercancel',off);
  QP.clear=()=>{g.clearRect(0,0,c.width,c.height);};
 },
 creature(a){
  const L=[['🐱','🐶','🐸','🐵','🦊','🐼','🦁','🐰','🐯','🦄'],['🎈','🍄','🥚','🪨','🎂','🧁','🍉','🏀'],['🦵','🐾','👟','🥾','🩴','🦿'],['🎩','👑','🧢','🎀','🕶️','🌸','⭐','🪽']];
  QP.s=[0,0,0,0];const draw=()=>{a.innerHTML=[3,0,1,2].map(r=>`<button class="cslot" data-r="${r}" aria-label="Change part ${r+1}"><span>${L[r][QP.s[r]]}</span></button>`).join('');};draw();
  a.addEventListener('pointerdown',e=>{const b=e.target.closest('.cslot');if(!b)return;const r=+b.dataset.r;QP.s[r]=(QP.s[r]+1)%L[r].length;b.firstChild.textContent=L[r][QP.s[r]];b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump');qtone(200+r*70+Math.random()*60,.3,.05);});
 },
 stack(a){
  const sh=['#ff9ecb','#ffd166','#8fd9a8','#8ecae6','#c3a6ff'],ty=['sq','ci','tr'];QP.n=0;
  a.innerHTML='<div class="stk" id="stk"></div>';const s=a.firstChild;
  a.addEventListener('pointerdown',e=>{const b=e.target.closest('.sb');if(b){b.remove();qtone(180,.2,.04);return;}
   if(s.children.length>=9)s.firstChild.remove();const d=document.createElement('button');d.className='sb '+ty[QP.n%3];d.style.setProperty('--c',sh[QP.n%5]);d.setAttribute('aria-label','Block');QP.n++;s.appendChild(d);qtone(160+s.children.length*30,.35,.06);});
 }};
function afterQuiet(){
 if(screen!=='qp')return;const a=$('#qpa');if(!a||a.dataset.init)return;a.dataset.init=1;(QINIT[QP.k]||QINIT.board)(a);
}
Object.assign(V3,{quiet:viewQuiet,qp:viewQP});
