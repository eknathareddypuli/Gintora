/* ===== 01-core.js : helpers, local-only storage, profile model ===== */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const nm=(t,n)=>n===1?t.s:t.p;
const fr=(k,n)=>`<span class="fr" role="img" aria-label="${fw(k,n)}"><i>${k}</i><i>${n}</i></span>`;
const stickerCount=s=>THRESH.filter(t=>s>=t).length;
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};

/* Everything lives only in this browser. Nothing is ever sent anywhere. */
const KEY='gintora.v1',OLDKEY='numberlings.v1';
let mem=null;
const defaults=()=>({v:1,profiles:[],settings:{sound:true,speak:true,music:true,calm:false,allWorlds:false,breakMin:15},last:null});
function load(){try{const r=localStorage.getItem(KEY)||localStorage.getItem(OLDKEY);if(r){const d=JSON.parse(r);if(d&&d.v===1)return Object.assign(defaults(),d,{settings:Object.assign(defaults().settings,d.settings||{})});}}catch(e){}return mem||defaults();}
function save(){try{localStorage.setItem(KEY,JSON.stringify(DB));}catch(e){mem=DB;}}
let DB=load();
const P=()=>DB.profiles.find(p=>p.id===DB.last)||null;

function retDefaults(){return {t:0,day:'',v:0,gift:{d:'',id:''},nest:[],garden:[],seed:null,fav:{},mem:null,doors:{},mo:null,newMo:false};}
function retFix(p){const d=retDefaults(),r=p.ret=p.ret||d;Object.keys(d).forEach(k=>{if(r[k]===undefined)r[k]=d[k];});if(!r.gift)r.gift={d:'',id:''};return r;}
function extraProfile(p){
 p.sr=p.sr||{};p.mast=p.mast||{};p.pg=p.pg||{};p.books=p.books||{};p.journal=p.journal||[];p.certs=p.certs||{};
 p.house=p.house||{room:'cave',items:[]};if(!p.house.items)p.house.items=[];p.dragon=p.dragon||null;if(p.stage==null)p.stage=0;if(p.revDone==null)p.revDone='';
 if(p.bedtime==null)p.bedtime=false;p.pt=p.pt||{d:'',ms:0};p.sky=p.sky||{d:'',w:''};p.msc=p.msc||{};p.vocab=p.vocab||{};
 if(!p.tc){p.tc={};try{Object.keys(p.stats||{}).forEach(w=>{if(p.stats[w]&&p.stats[w].a>0)p.tc[w]=1;});}catch(e){}}
 retFix(p);p.rt=p.rt||{};p.rt.done=p.rt.done||{};p.rt.fin=p.rt.fin||{};p.rt.sets=p.rt.sets||0;p.rt.steps=p.rt.steps||{};['morning','bedtime'].forEach(k=>{if(!p.rt.steps[k])p.rt.steps[k]=RTN_DEF[k].slice();});p.acts=p.acts||{};p.acts.n=p.acts.n||0;p.acts.d=p.acts.d||{};p.acts.skip=p.acts.skip||0;if(p.acts.kb===undefined)p.acts.kb=null;p.probe=p.probe||{n:0,up:0};if(p.big===undefined)p.big=null;p.mvN=p.mvN||0;p.help=p.help||{n:0,ok:0};p.arcDone=p.arcDone||{};p.arcSaid=p.arcSaid||{};
}
function fixProfile(p){
 if(p.bv!==2){p.band=[0,1,3,4][p.band]!=null?[0,1,3,4][p.band]:1;p.bv=2;}
 if(!(p.band>=0&&p.band<=4))p.band=1;
 p.skill=p.skill||{};p.stars=p.stars||{};p.recent=p.recent||{};p.stats=p.stats||{};p.gems=p.gems||{};p.reviewDue=p.reviewDue||{};
 WIDS.forEach(w=>{
  if(p.skill[w]==null)p.skill[w]=START[p.band][w];
  p.skill[w]=clamp(p.skill[w],LVMIN[w],LVMAX[w]);
  if(p.stars[w]==null)p.stars[w]=0;
  if(!p.recent[w])p.recent[w]=[];
  if(!p.stats[w])p.stats[w]={a:0,c:0};
  if(p.gems[w]==null)p.gems[w]=0;
  if(p.reviewDue[w]==null)p.reviewDue[w]=0;
 });
 p.seen=p.seen||{};p.placed=p.placed||[];p.errs=p.errs||{};p.log=p.log||[];
 if(p.taught==null)p.taught=0;
 if(p.hatched==null)p.hatched=true;   /* profiles from earlier versions skip the intro */
 if(p.quest==null)p.quest=true;
 p.lastMiss=p.lastMiss||{};p.room=p.room||[];if(p.stamps==null)p.stamps=0;if(!p.wear)p.wear='auto';if(p.mission===undefined)p.mission=null;if(p.mplan===undefined)p.mplan=null;if(p.festival==null)p.festival=false;
 extraProfile(p);
}
DB.profiles.forEach(fixProfile);
const zeros=v=>Object.fromEntries(WIDS.map(w=>[w,typeof v==='function'?v():v]));
function blankProfile(band){return Object.assign({stamps:0,wear:'auto',mission:null,mplan:null},{bv:2,skill:{...START[band]},stars:zeros(0),gems:zeros(0),reviewDue:zeros(0),recent:zeros(()=>[]),stats:zeros(()=>({a:0,c:0})),seen:{},placed:[],errs:{},log:[],taught:0,hatched:false,quest:false,lastMiss:{},festival:false,sr:{},mast:{},pg:{},books:{},journal:[],certs:{},house:{room:'cave',items:[]},dragon:null,stage:0,revDone:''});}
const totalGems=p=>WIDS.reduce((a,w)=>a+p.gems[w],0);
const visWorlds=p=>DB.settings.allWorlds?WIDS:WIDS.filter(w=>(p.band>=MINBAND[w]&&p.band<=MAXBAND[w])||p.gems[w]>0||p.stars[w]>0);
const caveUnlocked=p=>Math.min(CAVE.length,Math.floor(totalGems(p)/3));
function logToday(ok){
 const p=P();if(!p)return;const d=today();let e=p.log[p.log.length-1];
 if(!e||e.d!==d){e={d,q:0,c:0};p.log.push(e);if(p.log.length>14)p.log.shift();}
 e.q++;if(ok)e.c++;
}

/* ---- app state ---- */
let screen='home',gen=0,R=null,G=null,F=null,ST=null,H=null,SG=null,ptab='report',armed=null,playMs=0,GREET=GREETS[0],gtok=0;
const later=(fn,ms)=>{const g=gen;setTimeout(()=>{if(g===gen)fn();},ms);};
