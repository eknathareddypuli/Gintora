/* ===== 03-audio.js : SFX, generative music, Ginny's voice (clip pack with offline TTS fallback) ===== */
let AC=null,MG=null,MU=null,SF=null;
function ctx(){
 try{
  if(!AC){AC=new(window.AudioContext||window.webkitAudioContext)();MG=AC.createGain();MG.gain.value=1;MG.connect(AC.destination);
   MU=AC.createGain();MU.gain.value=1;MU.connect(MG);SF=AC.createGain();SF.gain.value=1;SF.connect(MG);}
  if(AC.state==='suspended')AC.resume();return AC;
 }catch(e){return null;}
}
let keySnap=false;
function tone(f,t,d,o){
 o=o||{};if(quietBlock())return;const c=ctx();if(!c)return;if(keySnap&&!o.raw)f=snapKey(f);
 const os=c.createOscillator(),g=c.createGain();os.type=o.type||'sine';os.frequency.value=f;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(o.vol||.06,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d);
 os.connect(g);g.connect(o.dest||SF);os.start(t);os.stop(t+d+.03);
}
const S={ok:[[523,.14],[659,.14],[784,.22]],tap:[[660,.07]],oops:[[330,.18],[294,.25]],win:[[523,.12],[659,.12],[784,.12],[1047,.3]],
 roar:[[392,.09],[523,.09],[659,.09],[784,.28]],gem:[[1047,.07],[1319,.07],[1568,.22]],lantern:[[392,.14],[523,.14],[659,.14],[784,.14],[1047,.4]],
 sneeze:[[1250,.05],[1500,.05],[420,.18]],yawn:[[520,.35],[430,.45]],crack:[[180,.05],[260,.05],[200,.07]],pop:[[880,.05]],hatch:[[523,.1],[659,.1],[784,.1],[988,.1],[1319,.35]],
 giggle:[[880,.06],[988,.06],[1175,.12]]};
/* ---- foley-style effects: shaped noise and pitch sweeps, so taps pop, frogs boing and water splashes ---- */
let NB=null;
function noiseBuf(){const c=ctx();if(!c)return null;if(!NB){NB=c.createBuffer(1,c.sampleRate,c.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;}return NB;}
function nz(t,d,o){o=o||{};if(quietBlock())return;const c=ctx(),b=noiseBuf();if(!c||!b)return;const s=c.createBufferSource();s.buffer=b;s.loop=true;const f=c.createBiquadFilter();f.type=o.type||'bandpass';f.frequency.setValueAtTime(o.f||1200,t);if(o.f2)f.frequency.exponentialRampToValueAtTime(o.f2,t+d);f.Q.value=o.q||1;
 const g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(o.vol||.1,t+(o.a||.01));g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(g);g.connect(o.dest||SF);s.start(t);s.stop(t+d+.05);}
function sweep(f1,f2,t,d,o){o=o||{};if(quietBlock())return;const c=ctx();if(!c)return;const os=c.createOscillator(),g=c.createGain();os.type=o.type||'sine';os.frequency.setValueAtTime(f1,t);os.frequency.exponentialRampToValueAtTime(f2,t+d);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(o.vol||.08,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);os.connect(g);g.connect(o.dest||SF);os.start(t);os.stop(t+d+.03);}
const FOLEY={
 pop:t=>{sweep(900,260,t,.09,{vol:.09});nz(t,.05,{f:2400,q:.8,vol:.05});},
 tap:t=>{sweep(520,300,t,.07,{type:'triangle',vol:.07});nz(t,.03,{f:1800,q:2,vol:.03});},
 boing:t=>{sweep(180,620,t,.16,{type:'triangle',vol:.08});sweep(620,240,t+.15,.3,{type:'triangle',vol:.07});},
 sparkle:t=>{[1568,1976,2349,2637].forEach((f,i)=>tone(f,t+i*.05,.18,{vol:.035}));nz(t,.25,{f:6000,type:'highpass',q:.5,vol:.02});},
 splash:t=>{nz(t,.45,{f:600,f2:2600,q:.7,vol:.12,a:.04});sweep(700,300,t+.05,.2,{vol:.04});},
 whoosh:t=>{nz(t,.5,{f:300,f2:2200,q:1.2,vol:.1,a:.2});},
 bubble:t=>{sweep(400,900,t,.1,{vol:.07});sweep(500,1100,t+.09,.1,{vol:.05});},
 chime:t=>{[1047,1319,1568].forEach((f,i)=>tone(f,t+i*.07,.5,{vol:.04}));},
 page:t=>{nz(t,.22,{f:3000,f2:900,q:.6,vol:.09,a:.02});},
 clack:t=>{nz(t,.05,{f:900,q:3,vol:.08});sweep(300,200,t,.05,{type:'square',vol:.02});},
 coin:t=>{tone(1319,t,.09,{type:'square',vol:.03});tone(1760,t+.07,.35,{type:'square',vol:.03});},
 toot:t=>{sweep(330,350,t,.25,{type:'sawtooth',vol:.03});sweep(262,262,t,.25,{type:'sawtooth',vol:.025});}};
const WFOLEY={garden:'sparkle',ocean:'bubble',space:'whoosh',trail:'chime',bakery:'chime',meadow:'sparkle',puzzle:'clack',little:'boing',feel:'chime',pond:'splash',wonder:'sparkle',tales:'page',bonds:'pop',hop:'boing',clock:'toot',market:'coin'};
/* counting has a tune: number 1 is the lowest note and every number climbs the scale */
function sfxNum(n){if(!DB.settings.sound)return;const c=ctx();if(!c)return;const sc=[0,2,4,7,9],k=Math.max(0,n-1),deg=sc[k%5]+12*Math.min(3,Math.floor(k/5));tone(261.63*Math.pow(2,deg/12),c.currentTime+.01,.32,{type:'triangle',vol:.075});}
function sfx(n){keySnap=true;try{sfx0(n);}finally{keySnap=false;}if(n==='ok'||n==='gem')hap('ok');else if(n==='win')hap('win');else if(n==='oops')hap('soft');else if(n==='pop')hap('tick');}
function sfx0(n){if(!DB.settings.sound||quietBlock())return;if(FOLEY[n]){const c0=ctx();if(c0)FOLEY[n](c0.currentTime+.005);return;}const s=S[n];if(!s)return;const c=ctx();if(!c)return;let t=c.currentTime;for(const [f,d] of s){tone(f,t,d,{type:n==='sneeze'?'square':'sine',vol:n==='sneeze'?.025:.06});t+=d*.8;}}
const beep=seq=>{if(!DB.settings.sound)return;const c=ctx();if(!c)return;let t=c.currentTime;for(const [f,d] of seq){tone(f,t,d);t+=d*.8;}};

/* ---- music: each world has its own gentle pentatonic loop, quieter while Ginny talks ---- */
const THEMES={
 home:{root:261.63,bpm:84,scale:[0,2,4,7,9],wave:'sine',seed:3},
 garden:{root:293.66,bpm:96,scale:[0,2,4,7,9],wave:'triangle',seed:11},
 ocean:{root:246.94,bpm:76,scale:[0,2,4,7,9],wave:'sine',seed:23},
 space:{root:220,bpm:68,scale:[0,3,5,7,10],wave:'sine',seed:37},
 trail:{root:261.63,bpm:104,scale:[0,2,4,7,9],wave:'triangle',seed:41},
 bakery:{root:329.63,bpm:90,scale:[0,2,4,7,9],wave:'triangle',seed:53},
 lullaby:{root:196,bpm:54,scale:[0,2,4,7,9],wave:'sine',seed:61}};
/* ---- music themes for the new worlds (same gentle pentatonic family) ---- */
Object.assign(THEMES,{
 meadow:{root:293.66,bpm:92,scale:[0,2,4,7,9],wave:'triangle',seed:67},puzzle:{root:277.18,bpm:100,scale:[0,2,4,7,9],wave:'triangle',seed:71},little:{root:261.63,bpm:88,scale:[0,2,4,7,9],wave:'sine',seed:73},
 feel:{root:233.08,bpm:72,scale:[0,2,4,7,9],wave:'sine',seed:79},pond:{root:246.94,bpm:84,scale:[0,2,4,7,9],wave:'triangle',seed:83},wonder:{root:220,bpm:76,scale:[0,3,5,7,10],wave:'sine',seed:89},
 tales:{root:196,bpm:70,scale:[0,2,4,7,9],wave:'sine',seed:97},bonds:{root:329.63,bpm:96,scale:[0,2,4,7,9],wave:'triangle',seed:101},hop:{root:311.13,bpm:108,scale:[0,2,4,7,9],wave:'triangle',seed:103},
 clock:{root:261.63,bpm:112,scale:[0,2,4,7,9],wave:'triangle',seed:107},market:{root:293.66,bpm:100,scale:[0,2,4,7,9],wave:'triangle',seed:109},night:{root:174.61,bpm:50,scale:[0,2,4,7,9],wave:'sine',seed:113}});

const Music={th:null,timer:null,step:0,motif:[],
 motifFor(k){let s=THEMES[k].seed,m=[],d=2;for(let i=0;i<16;i++){s=(s*1103515245+12345)&0x7fffffff;const r=(s>>8)%10;if(r<2){m.push(-1);continue;}d=clamp(d+(r<5?-1:r<8?1:(r%2?2:-2)),0,9);m.push(d);}return m;},
 set(k){if(!THEMES[k])k='home';if(this.th===k&&this.timer)return;this.stop();if(!DB.settings.music||!AC)return;this.th=k;this.step=0;this.motif=this.motifFor(k);
  const T=THEMES[k],ms=60000/T.bpm/2;this.timer=setInterval(()=>this.tick(),ms);},
 tick(){const T=THEMES[this.th];if(!T||!AC||document.hidden||!DB.settings.music)return;const c=AC,t=c.currentTime+.02,m=this.motif[this.step%16];
  if(m>=0){const n=T.scale.length,oct=Math.floor(m/n),deg=T.scale[m%n];tone(T.root*Math.pow(2,(deg+12*oct)/12),t,.5,{type:T.wave,vol:.028,dest:MU});}
  if(this.step%8===0)tone(T.root/2,t,1.2,{type:'sine',vol:.03,dest:MU});
  if(this.step%8===4)tone(T.root*Math.pow(2,T.scale[2]/12)/2,t,.9,{type:'sine',vol:.02,dest:MU});
  const L=this.layer||0;   /* the music grows a little richer while the child is on a run of right answers */
  if(L>=1&&this.step%8===2){tone(T.root*Math.pow(2,(T.scale[2]+12)/12),t,.8,{type:'sine',vol:.016,dest:MU});tone(T.root*Math.pow(2,(T.scale[3]+12)/12),t+.05,.8,{type:'sine',vol:.014,dest:MU});}
  if(L>=2){if(this.step%2===1)nz(t,.05,{f:7000,type:'highpass',vol:.012,dest:MU});if(this.step%4===0)tone(T.root*Math.pow(2,(T.scale[((this.step/4)|0)%5]+24)/12),t,.25,{type:'sine',vol:.014,dest:MU});}
  this.step++;},
 layer:0,setLayer(n){this.layer=n;},
 stop(){clearInterval(this.timer);this.timer=null;this.th=null;this.layer=0;},
 duck(on){if(!MU||!AC)return;MU.gain.setTargetAtTime(on?.25:1,AC.currentTime,.08);},
 song(key,cb,done){const S0=SONGS[key],c=ctx();if(!c)return;this.stop();const beat=60/S0.bpm;let i=0;const mel=S0.mel||melodyFor(S0);
  const play=()=>{if(i>=S0.lines.length){setTimeout(()=>{done&&done();},400);return;}
   const k=i++,ns=mel[k],step=beat*2/ns.length;
   ns.forEach((deg,j)=>tone(261.63*Math.pow(2,deg/12),c.currentTime+.02+j*step,Math.max(.18,step*1.2),{type:'triangle',vol:.06,dest:MU}));
   cb(k);say(S0.lines[k],'song_'+key+'_'+String(k+1).padStart(2,'0'));SGT=setTimeout(play,beat*2000);};
  play();}};
let SGT=null;
function stopSong(){clearTimeout(SGT);SGT=null;}

/* ---- Ginny's voice. Ship recordings as audio/en/<id>.mp3 next to index.html and set CLIP_PACK=true;
        until then (or if a clip is missing) she uses only offline built-in device voices. ---- */
let CLIP_PACK=false;
let VOICE=null,VOICES=[],curUtt=null;
const GOODV=/samantha|karen|moira|tessa|fiona|serena|allison|ava\b|susan|victoria|zira|aria|jenny|hazel|heera|neerja|libby|sonia|catherine|natasha|female|google uk english f|kate|lekha|veena/i;
const BADV=/compact|espeak|robot|\bmale\b|david|mark\b|alex\b|fred|daniel|george|rishi|ravi|bad news|whisper|bells|boing|cellos|good news|jester|organ|superstar|trinoids|zarvox|albert|bahh|bubbles/i;
function scoreVoice(v){let s=0;if(GOODV.test(v.name))s+=6;if(BADV.test(v.name))s-=8;if(/en[-_](US|GB|IN|AU)/i.test(v.lang))s+=2;if(/en[-_](US|GB)/i.test(v.lang))s+=1;if(/natural|neural|enhanced|premium/i.test(v.name))s+=3;return s;}
function initVoice(){
 try{if(!('speechSynthesis' in window))return;
  VOICES=speechSynthesis.getVoices().filter(v=>v.localService&&/^en/i.test(v.lang));   /* offline voices only: children's speech never leaves the device */
  const saved=DB.settings.vname&&VOICES.find(v=>v.name===DB.settings.vname);
  VOICE=saved||VOICES.slice().sort((a,b)=>scoreVoice(b)-scoreVoice(a))[0]||null;}catch(e){}
}
initVoice();
try{if('speechSynthesis' in window&&speechSynthesis.addEventListener)speechSynthesis.addEventListener('voiceschanged',()=>{initVoice();});}catch(e){}
const canSpeak=()=>DB.settings.speak&&(!!VOICE||CLIP_PACK);
let curAudio=null,talkGuard=null,speakT=null;
function stopSay(){
 clearTimeout(speakT);lipStop();
 try{if(speechSynthesis.speaking||speechSynthesis.pending)speechSynthesis.cancel();}catch(e){}
 if(curAudio){try{curAudio.pause();}catch(e){}curAudio=null;}
 clearTimeout(talkGuard);setTalking(false);
}
/* make written text sound right when read aloud */
function ttsPrep(t){
 return String(t).replace(/[\u{1F000}-\u{1FFFF}\u2600-\u27BF\uFE0F]/gu,' ').replace(/\s+/g,' ').replace(/\bo'clock\b/gi,"o clock").replace(/\s([?!.,])/g,'$1').trim();
}
function speak(t){
 if(!VOICE||quietBlock())return;
 const text=ttsPrep(t);if(!text)return;
 const st=VSTYLES[DB.settings.vstyle]||VSTYLES.gentle;
 clearTimeout(speakT);
 const go=()=>{try{const u=new SpeechSynthesisUtterance(text);u.voice=VOICE;u.lang=VOICE.lang;u.rate=st.rate*(DB.settings.rateMul||1);u.pitch=st.pitch;u.volume=1;
   u.onstart=()=>setTalking(true);u.onend=u.onerror=()=>{if(curUtt===u){setTalking(false);curUtt=null;}};
   curUtt=u;speechSynthesis.speak(u);   /* keep a reference: some browsers drop the end event if it is collected */
   clearTimeout(talkGuard);talkGuard=setTimeout(()=>setTalking(false),Math.max(1800,text.length*130));}catch(e){}};
 try{if(speechSynthesis.speaking||speechSynthesis.pending){speechSynthesis.cancel();speakT=setTimeout(go,90);}else go();}catch(e){}
}
/* lip-sync: when recorded clips are used, Ginny's mouth follows the loudness of the clip (browsers that serve the page over http/https) */
let lipAn=null,lipRun=false;
function lipAttach(a){
 if(location.protocol==='file:')return;
 try{const c=ctx();if(!c||!MG)return;if(!lipAn){lipAn=c.createAnalyser();lipAn.fftSize=256;lipAn.connect(MG);}
  c.createMediaElementSource(a).connect(lipAn);document.body.classList.add('lip');lipRun=true;lipLoop();}catch(e){lipRun=false;}
}
function lipLoop(){if(!lipRun||!lipAn)return;const d=new Uint8Array(lipAn.fftSize);lipAn.getByteTimeDomainData(d);let s=0;for(let i=0;i<d.length;i++){const x=(d[i]-128)/128;s+=x*x;}
 document.documentElement.style.setProperty('--mo',Math.min(1,Math.sqrt(s/d.length)*4).toFixed(2));requestAnimationFrame(lipLoop);}
function lipStop(){lipRun=false;document.body.classList.remove('lip');document.documentElement.style.setProperty('--mo',0);}
function playClips(ids,fallback){
 let i=0;const next=()=>{if(i>=ids.length){curAudio=null;lipStop();setTalking(false);return;}
  const a=new Audio('audio/en/'+ids[i++]+'.mp3');curAudio=a;lipAttach(a);a.onplay=()=>setTalking(true);
  a.onended=next;a.onerror=()=>{stopSay();speak(fallback);};a.play().catch(()=>{stopSay();speak(fallback);});};
 next();
}
/* say(text, id) for one line; sayParts([[text,id],...]) for composed prompts */
function say(t,id){
 if(!DB.settings.speak||quietBlock())return;stopSay();
 if(CLIP_PACK&&id){playClips([id],t);return;}
 speak(t);
}
function sayParts(parts){
 if(!DB.settings.speak||quietBlock())return;stopSay();
 const text=parts.map(p=>p[0]).join(' ');
 if(CLIP_PACK&&parts.every(p=>p[1])){playClips(parts.map(p=>p[1]),text);return;}
 speak(text);
}
const sayPick=(arr,pre)=>{const i=rnd(0,arr.length-1);say(arr[i],idx(pre,i));return arr[i];};
