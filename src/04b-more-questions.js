/* ===== 04b-more-questions.js : Alphabet Meadow, Puzzle Park, Little Explorers ===== */
const initOf=w=>w[0].toUpperCase();
const distinctLetters=(ans,k)=>{const s=new Set([ans]);while(s.size<k)s.add(pick(LETTERS));return shuffle([...s]);};
const EASYL='ABCDEHMOSTLP'.split('');
const LOOK={B:'DPR',D:'BPQ',P:'BDQ',Q:'OPG',M:'NW',N:'MH',W:'MV',U:'VN',V:'UY',E:'FL',F:'EP',I:'LJ',L:'IJ',O:'QC',C:'OG'};
function easyLetters(ans,k){const s=new Set([ans]);let g=0;while(s.size<k&&g++<60){const c=pick(EASYL);if(!(LOOK[ans]||'').includes(c)&&!(LOOK[c]||'').includes(ans))s.add(c);}while(s.size<k)s.add(pick(LETTERS));return shuffle([...s]);}
function similarLetters(ans,k){const sim={B:'DPR',D:'BPQ',P:'BDQ',Q:'OPG',M:'NW',N:'MH',W:'MV',U:'VN',V:'UY',E:'FL',F:'EP',I:'LJ',L:'IJ',O:'QC',C:'OG'};const s=new Set([ans]);(sim[ans]||'').split('').forEach(c=>{if(s.size<k&&Math.random()<.7)s.add(c);});while(s.size<k)s.add(pick(LETTERS));return shuffle([...s]);}
function makeMeadow(L,k){
 const ex=meadowExtra(L,k);if(ex)return ex;
 const r=Math.random();
 if(L===0||(L===2&&r<.3)){const a=L===0?pick(EASYL):pick(LETTERS),low=L===2;
  return{type:'letter',letter:a,low,ans:low?a.toLowerCase():a,opts:L===0?easyLetters(a,k):(low?similarLetters(a,k).map(x=>x.toLowerCase()):similarLetters(a,k))};}
 if(L===1){const a=pick(LETTERS.filter(x=>!'QXUV'.includes(x))),ans=INIT[a][0],others=shuffle(LETTERS.filter(x=>x!==a&&!'QXUV'.includes(x)).map(x=>INIT[x][0])).slice(0,k-1);
  return{type:'sound',letter:a,word:INIT[a][1],ans,opts:shuffle([ans,...others])};}
 if(L===2){const g=pick(RHYMES),w=pick(g),ans=pick(g.filter(x=>x!==w)),others=shuffle(RHYMES.filter(x=>x!==g).map(x=>pick(x))).slice(0,k-1);
  return{type:'rhyme',word:w[0],wemo:w[1],ans:ans[1],answ:ans[0],opts:shuffle([ans[1],...others.map(x=>x[1])])};}
 if(L===3){const [w,e]=pick(WORDS3),p=rnd(0,2),ans=w[p];
  return{type:'wordfill',word:w,emo:e,pos:p,ans,opts:distinctLetters(ans,k)};}
 const [w,e]=pick(Math.random()<.65?WORDS3:WORDS4),extra=w.split('');while(extra.length<w.length+2)extra.push(pick(LETTERS));
 return{type:'spell',word:w,emo:e,ans:w,tiles:shuffle(extra).map((c,i)=>({c,i})),pos:0};
}
const patSeq=(unit,len)=>Array.from({length:len},(_,i)=>unit[i%unit.length]);
function shapeSVG(n,sz){
 const f='#ffb347',st='#c26a00',b=sz||64,h=b/2;
 const sh={circle:`<circle cx="32" cy="32" r="26" fill="${f}" stroke="${st}" stroke-width="3"/>`,square:`<rect x="8" y="8" width="48" height="48" fill="#6fd3bd" stroke="#2a8c78" stroke-width="3"/>`,
  triangle:`<path d="M32 6 L58 56 H6Z" fill="#ff8fb3" stroke="#c4527a" stroke-width="3" stroke-linejoin="round"/>`,rectangle:`<rect x="3" y="16" width="58" height="32" fill="#8ab4ff" stroke="#3b64c4" stroke-width="3"/>`,
  star:`<path d="M32 4 L40 24 L61 25 L45 39 L50 60 L32 48 L14 60 L19 39 L3 25 L24 24Z" fill="#ffd36b" stroke="#c99a1d" stroke-width="3" stroke-linejoin="round"/>`}[n];
 return `<svg viewBox="0 0 64 64" width="${b}" height="${b}" aria-hidden="true">${sh}</svg>`;
}
function clockSVG(h,m,sz){
 const a=(deg,len,w)=>{const r=(deg-90)*Math.PI/180;return `<line x1="60" y1="60" x2="${60+len*Math.cos(r)}" y2="${60+len*Math.sin(r)}" stroke="#222" stroke-width="${w}" stroke-linecap="round"/>`;};
 let t='';for(let i=1;i<=12;i++){const r=(i*30-90)*Math.PI/180;t+=`<text x="${60+43*Math.cos(r)}" y="${60+43*Math.sin(r)+5}" text-anchor="middle" font-size="13" font-weight="800" fill="#2a2745" font-family="system-ui,sans-serif">${i}</text>`;}
 return `<svg viewBox="0 0 120 120" width="${sz||190}" height="${sz||190}" role="img" aria-label="Clock"><circle cx="60" cy="60" r="56" fill="#fff" stroke="#e0a93a" stroke-width="5"/>${t}${a((h%12)*30+m*.5,28,5)}${a(m*6,40,3)}<circle cx="60" cy="60" r="4" fill="#222"/></svg>`;
}
const timeLabel=(h,m)=>m===0?`${h} o'clock`:m===15?`quarter past ${h}`:m===45?`quarter to ${h%12+1}`:`half past ${h}`;
function makePuzzle(L,k){
 const ex=puzzleExtra(L,k);if(ex)return ex;
 const r=Math.random();
 const pat=(abc)=>{const u=abc?shuffle(PATSET).slice(0,3):shuffle(PATSET).slice(0,2),len=abc?7:6,seq=patSeq(u,len),ans=seq[len-1],shown=seq.slice(0,len-1);
  const o=shuffle([...new Set([ans,...shuffle(PATSET.filter(x=>x!==ans)).slice(0,k-1)])]);return{type:'pattern',shown,ans,opts:o};};
 const shp=(n4)=>{const ans=pick(SHAPES),o=shuffle([ans,...shuffle(SHAPES.filter(x=>x!==ans)).slice(0,(n4?3:k-1))]);return{type:'shape',name:ans,ans,opts:o};};
 const dir=()=>{let sx,sy,tx,ty,t=0;do{sx=rnd(0,2);sy=rnd(0,2);if(Math.random()<.5){tx=rnd(0,2);ty=sy;}else{ty=rnd(0,2);tx=sx;}t++;}while((sx===tx&&sy===ty)||Math.abs(sx-tx)+Math.abs(sy-ty)>2||t>50);
  const ans=tx>sx?'➡️':tx<sx?'⬅️':ty>sy?'⬇️':'⬆️',steps=Math.abs(tx-sx)+Math.abs(ty-sy);return{type:'dir',sx,sy,tx,ty,steps,ans,opts:shuffle(['⬆️','⬇️','⬅️','➡️'].slice(0,4))};};
 const clk=(half)=>{const h=rnd(1,12),m=half&&Math.random()<.5?30:0,ans=timeLabel(h,m),o=new Set([ans]);while(o.size<k){const hh=rnd(1,12),mm=half?pick([0,30]):0;o.add(timeLabel(hh,mm));}return{type:'clock',h,m,ans,opts:shuffle([...o])};};
 const coins=()=>{const vals=[1,2,5,10],n=rnd(2,4),cs=Array.from({length:n},()=>pick(vals)),tot=cs.reduce((a,b)=>a+b,0);return{type:'money',coins:cs,ans:tot,opts:opts(tot,k,[-1,1,-2,2,5,-5])};};
 if(L===0)return r<.55?pat(false):shp(false);
 if(L===1)return r<.4?pat(true):r<.7?shp(true):dir();
 if(L===2)return r<.4?clk(false):r<.7?dir():pat(true);
 return r<.35?clk(true):r<.65?coins():r<.85?pat(true):dir();
}
function makeLittle(L,k){
 const r=Math.random();
 const colour=()=>{const c=pick(Object.keys(COLOURS).filter(x=>COLOURS[x].length>=1)),ans=pick(COLOURS[c]),others=shuffle(Object.keys(COLOURS).filter(x=>x!==c)).slice(0,k-1).map(x=>pick(COLOURS[x]));return{type:'colour',colour:c,ans,opts:shuffle([ans,...others])};};
 const animal=()=>{const [e,snd]=pick(ANIMALS),others=shuffle(ANIMALS.filter(a=>a[0]!==e)).slice(0,k-1).map(a=>a[0]);return{type:'animal',sound:snd,ans:e,opts:shuffle([e,...others])};};
 const shade=()=>{const e=pick(SHADES),others=shuffle(SHADES.filter(x=>x!==e)).slice(0,k-1);return{type:'shadow',emo:e,ans:e,opts:shuffle([e,...others]),ocls:'shade'};};
 if(L===0)return colour();
 if(L===1)return r<.5?animal():colour();
 return r<.5?shade():r<.75?animal():colour();
}
function sceneMore(q){
 switch(q.type){
  case 'letter':return `<div class="bigletter">${q.letter}</div><div class="small">${q.low?'Tap the small letter that matches':'Tap the matching letter'}</div>`;
  case 'sound':return `<div class="bigletter">${q.letter}</div><div class="small">Say the sound. Which picture starts like that?</div>`;
  case 'rhyme':return `<div class="rhy"><span class="remo">${q.wemo}</span><b>${q.word}</b></div>`;
  case 'wordfill':return `<div class="remo big">${q.emo}</div><div class="wslots">${q.word.split('').map((c,i)=>`<span class="ws ${i===q.pos?'q':''}">${i===q.pos?'?':c}</span>`).join('')}</div>`;
  case 'spell':{const w=q.word.split('');return `<div class="remo big">${q.emo}</div><div class="wslots">${w.map((c,i)=>`<span class="ws ${i<q.pos?'ok':''}">${i<q.pos?c:''}</span>`).join('')}</div><div class="tiles">${q.tiles.map(t=>`<button class="btn tile-b ${t.used?'used':''}" data-act="tile" data-i="${t.i}" ${t.used?'disabled':''}>${t.c}</button>`).join('')}</div>`;}
  case 'pattern':return `<div class="pat">${q.shown.map(x=>`<span>${x}</span>`).join('')}<span class="tile q">?</span></div>`;
  case 'shape':return `<div class="eq">${q.name}</div><div class="small">Tap the matching shape</div>`;
  case 'dir':return `<div class="dgrid" role="img" aria-label="Grid with Ginny and a star">${[0,1,2].map(y=>[0,1,2].map(x=>`<span class="dc">${x===q.sx&&y===q.sy?'🐲':x===q.tx&&y===q.ty?'⭐':''}</span>`).join('')).join('')}</div>`;
  case 'clock':return `<div class="clk">${clockSVG(q.h,q.m)}</div>`;
  case 'money':return `<div class="coins" role="img" aria-label="Coins">${q.coins.map(c=>`<span class="coin c${c}">${c}</span>`).join('')}</div>`;
  case 'colour':return `<div class="remo big">😋</div><div class="small">Ginny is hungry!</div>`;
  case 'animal':return `<div class="eq">${q.sound}!</div><div class="small">Who says it?</div>`;
  case 'shadow':return `<div class="remo big">${q.emo}</div><div class="small">Find its shadow</div>`;
 }
 return sceneMore2(q);
}
function promptMore(q){
 const x=(h,s)=>({h,s:s||h.replace(/<[^>]+>/g,'')});
 switch(q.type){
  case 'letter':return x(`Pop the letter <b>${q.letter}</b> 🫧`,`Pop the letter ${q.letter}.`);
  case 'sound':return x(`Which starts with the sound <b>${q.letter}</b>?`);
  case 'rhyme':return x(`Which one rhymes with <b>${q.word}</b>?`);
  case 'wordfill':return x('Which letter is missing?');
  case 'spell':return x('Spell the word! ✏️','Spell the word by tapping the letters.');
  case 'pattern':return x('What comes next?','What comes next in the pattern?');
  case 'shape':return x(`Find the <b>${q.name}</b>`,`Find the shape called ${q.name}.`);
  case 'dir':return x('Which way to the star? ⭐','Which way should Ginny hop to reach the star?');
  case 'clock':return x('What time is it? 🕒','What time does the clock show?');
  case 'money':return x('How much altogether? 🪙','How much money altogether?');
  case 'colour':return x(`Ginny wants something <b>${q.colour}</b>!`,`Ginny is hungry! She wants something ${q.colour}.`);
  case 'animal':return x(`Which animal says <b>${q.sound}</b>?`);
  case 'shadow':return x('Which shadow matches?');
 }
 return promptMore2(q);
}
function partsMore(q){
 const S_=k=>[STEMS[k],k],Lt=c=>[LETNAME[c.toUpperCase()],'l_'+c.toUpperCase()],Sn=c=>[LETSND[c.toUpperCase()],'ls_'+c.toUpperCase()],Wd=w=>[w,'w_'+w];
 switch(q.type){
  case 'letter':return[S_('q_poptheletter'),Lt(q.letter)];
  case 'sound':return[S_('q_whichstarts'),Sn(q.letter)];
  case 'rhyme':return[S_('q_rhymes'),Wd(q.word)];
  case 'wordfill':return[S_('q_missingletter')];
  case 'spell':return[S_('q_spell')];
  case 'pattern':return[S_('q_nextpattern')];
  case 'shape':return[S_('q_findshape'),['s_'+q.name?q.name:q.name,'s_'+q.name]];
  case 'dir':return[S_('q_whichway')];
  case 'clock':return[S_('q_whattime')];
  case 'money':return[S_('q_howmuch')];
  case 'colour':return[S_('q_wantsred'),[q.colour,'c_'+q.colour]];
  case 'animal':return[S_('q_whosays'),[q.sound,'a_'+q.sound]];
  case 'shadow':return[S_('q_whichshadow')];
 }
 return partsMore2(q);
}
function diagMore(q,v){
 switch(q.type){
  case 'letter':return 'letter-mix';
  case 'sound':return 'sound-letter';
  case 'rhyme':return 'rhyme-first';
  case 'clock':return 'clock-hands';
  case 'pattern':return 'pattern-one';
  case 'dir':return (v==='⬅️'&&q.ans==='➡️')||(v==='➡️'&&q.ans==='⬅️')?'dir-flip':'other';
 }
 return diagMore2(q,v);
}
const NEWTYPES=new Set(['letter','sound','rhyme','wordfill','spell','pattern','shape','dir','clock','money','colour','animal','shadow']);
function optHTML(q,v){
 const s=String(v);
 if(q.type==='shape')return shapeSVG(s,56);
 if(q.type==='shadow')return `<span class="shade">${s}</span>`;
 if(q.type==='letter'||q.type==='wordfill')return `<span class="lt">${s}</span>`;
 if(q.type==='clock')return `<span class="tl">${s}</span>`;
 return optHTML2(q,v);
}
