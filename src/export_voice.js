const fs=require('fs'),vm=require('vm');
const src=fs.readFileSync('00-data.js','utf8')+'\n'+fs.readFileSync('00b-data-worlds.js','utf8')+'\n'+fs.readFileSync('00c-data-v3.js','utf8')+'\n'+fs.readFileSync('00d-data-v4.js','utf8')+'\n'+fs.readFileSync('00e-data-v5.js','utf8')+'\n'+fs.readFileSync('00f-data-v6.js','utf8')+'\n'+fs.readFileSync('00g-data-v7.js','utf8')+'\n'+fs.readFileSync('00h-data-v8.js','utf8')+'\n'+fs.readFileSync('00i-data-v10.js','utf8')+'\n'+fs.readFileSync('00j-data-v11.js','utf8')+`
;globalThis.D={PUNITS,PG,PSND,PWORDS,PSENT,EXPLORE,XTOPICS,LH,BOOKS,STAGES,NW,DEN,WORLDS,PRAISE,RETRY,STEMS,DIAG,SPECIAL,STORY,FINALE,SONGS,idx,LETTERS,INIT,LETNAME,LETSND,WORDS3,WORDS4,RHYMES,ANIMALS,COLOURS,SHAPES,WONDER,KIND,LIFE,FSIT,FEELS,BLEND,SIGHT,FILL,READP,SEQS,COMP,ITEMS,SM_FIX,SM_PL,SM_OB};`;
const ctx={};vm.createContext(ctx);vm.runInContext(src,ctx);const D=ctx.D;
const rows=[];const add=(id,cat,text,dir)=>rows.push([id,cat,text,dir]);
const csv=v=>'"'+String(v).replace(/"/g,'""')+'"';
D.PRAISE.forEach((t,i)=>add(D.idx('praise',i),'praise',t,i===0?'Her catchphrase! Big, bubbly, a little growly-cute':'Delighted, warm, quick'));
D.RETRY.forEach((t,i)=>add(D.idx('retry',i),'retry',t,'Gentle and encouraging, never disappointed; smile in the voice'));
Object.entries(D.DIAG).forEach(([k,t])=>add('diag_'+k,'hint',t,'Kind, slow, like a friend pointing at the page'));
Object.entries(D.STEMS).forEach(([k,t])=>add(k,'question',t,'Clear and calm, neutral energy; leave room before and after for numbers'));
Object.entries(D.SPECIAL).forEach(([k,t])=>add(k,'ginny',t,/giggle|sneeze|yawn/.test(k)?'Short reaction sound, cute, not scary':'Warm, curious, expressive'));
Object.entries(D.STORY).forEach(([w,s])=>{add('story_'+w+'_intro','story',s.intro,'Storyteller voice, a touch of wonder');add('story_'+w+'_win','story',s.win,'Joyful, celebratory');});
add('story_finale','story',D.FINALE,'Biggest celebration of the whole game');
Object.entries(D.SONGS).forEach(([k,s])=>s.lines.forEach((l,i)=>add('song_'+k+'_'+String(i+1).padStart(2,'0'),'song',l,'Sung or chanted on the beat, bright and steady, '+s.bpm+' bpm')));
for(let n=0;n<=100;n++)add('n_'+n,'number',String(n),'Say the number only, even tone, same pitch for all numbers so they chain together');
[['sm_go',D.SM_FIX.go],['sm_find',D.SM_FIX.find],['sm_voice',D.SM_FIX.voice],['sm_bird',D.SM_FIX.bird],['sm_end',D.SM_FIX.end]].forEach(([k,t])=>add(k,'story maker',t,'Storyteller, warm; the name in {} is spoken by the device voice until recorded'));
D.SM_PL.forEach((x,i)=>add('sm_pl_'+i,'story maker',x[2],'Storyteller, with a touch of wonder'));D.SM_OB.forEach((x,i)=>add('sm_ob_'+i,'story maker',x[2],'Storyteller, warm and kind'));
const seen=new Set();
Object.values(D.WORLDS).forEach(w=>w.things.forEach(t=>[t.s,t.p].forEach(x=>{if(!seen.has(x)){seen.add(x);add('o_'+x,'object',x,'Neutral, as part of a sentence');}})));
const fr=[[2,[1]],[3,[1,2]],[4,[1,2,3]],[6,[1,2,3,4,5]],[8,[1,2,3,4,5,6,7]]];
fr.forEach(([n,ks])=>ks.forEach(k=>add('f_'+k+'_'+n,'fraction',D.NW[k]+' '+D.DEN[n][k>1?1:0],'Neutral')));
D.LETTERS.forEach(l=>{add('l_'+l,'letter',D.LETNAME[l],'Say the letter NAME clearly, e.g. bee');add('ls_'+l,'letter sound',D.LETSND[l],'Say the SOUND the letter makes (buh), short and clean, not the name');});
const ws=new Set();[...D.WORDS3,...D.WORDS4].forEach(w=>ws.add(w[0].toLowerCase()));D.RHYMES.forEach(g=>g.forEach(w=>ws.add(w[0])));Object.values(D.INIT).forEach(w=>ws.add(w[1]));
[...ws].forEach(w=>add('w_'+w,'word',w,'Neutral, clear, as part of a sentence'));
D.SHAPES.forEach(x=>add('s_'+x,'shape',x,'Neutral'));
Object.keys(D.COLOURS).forEach(x=>add('c_'+x,'colour',x,'Neutral, as part of a sentence'));
D.ANIMALS.forEach(a=>add('a_'+a[1],'animal',a[1],'Say it like the animal does, playful'));

const P2=(i)=>String(i+1).padStart(2,'0'),artn=n=>(/^[aeiou]/i.test(n)?'an ':'a ')+n;
D.FEELS.forEach(f=>add('fe_'+f[1],'feeling',f[1],'Neutral, as part of a sentence'));
D.KIND.forEach((k,i)=>add('kd_'+P2(i),'kindness',k[0],'Warm, like a friend asking a question'));
D.LIFE.forEach((k,i)=>add('lf_'+P2(i),'life skill',k[0],'Warm and clear, like a friend asking a question'));
D.FSIT.forEach((k,i)=>add('fs_'+P2(i),'feelings story',k[0],'Gentle, with a little feeling in the voice'));
D.FILL.forEach((k,i)=>add('sf_'+P2(i),'sentence',k[0].replace('___','blank'),'Read naturally, say "blank" clearly with a tiny pause'));
D.READP.forEach((k,i)=>add('rp_'+P2(i),'sentence',k[0],'Read slowly and clearly, like a first reader'));
const parts=t=>t.replace(/\.$/,'').split(', ');
D.SEQS.forEach((k,i)=>{add('tf_'+P2(i),'story',k[3],'Storyteller, one beat between each step');const pp=parts(k[3]);add('tn_'+P2(i),'story',pp[0]+', '+pp[1]+'.','Storyteller, stop before the end');});
D.COMP.forEach((k,i)=>{add('st_'+P2(i),'story',k[0],'Storyteller voice, warm and slow');add('sq_'+P2(i),'story question',k[1],'Clear question, rising at the end');});
D.WONDER.forEach((lv,L)=>lv.forEach((k,i)=>{add('wq_'+L+'_'+P2(i),'wonder question',k[0],'Curious, clear question');add('wf_'+L+'_'+P2(i),'wonder fact','Yes! '+k[4],'Delighted, then a clear friendly fact');}));
D.ITEMS.forEach(k=>add('it_'+k[1],'shop item',artn(k[1]),'Neutral, as part of a sentence'));
for(let h=1;h<=12;h++)[0,15,30,45].forEach(m=>add('tm_'+h+'_'+m,'time',m===0?h+' o clock':m===30?h+' thirty':m===15?h+' fifteen':h+' forty five','Say the time clearly, as it would be said on a clock'));
const ws2=new Set();D.BLEND.forEach(b=>ws2.add(b[0]));D.SIGHT.forEach(w=>ws2.add(w));D.FILL.forEach(f=>f[2].concat([f[1]]).forEach(w=>ws2.add(w)));
const have=new Set(rows.map(r=>r[0]));[...ws2].forEach(w=>{if(!have.has('w_'+w))add('w_'+w,'word',w,'Neutral, clear, as part of a sentence');});

/* ---- v3 additions: phonics, explorer, helpers, storybooks, growth, new Ginny lines ---- */
const P3=i=>String(i+1).padStart(2,'0');
for(const f of ['09-learn.js','12-house.js','13-feel.js']){const t=fs.readFileSync(f,'utf8');let i=0;while((i=t.indexOf('Object.assign(SPECIAL,{',i))>=0){let j=i+'Object.assign(SPECIAL,{'.length-1,d=0,k=j;for(;k<t.length;k++){if(t[k]==='{')d++;else if(t[k]==='}'){d--;if(!d)break;}}
 try{const o=vm.runInNewContext('('+t.slice(j,k+1).replace(/STAGES\[(\d)\]\.n\+'! '\+STAGES\[\d\]\.t/g,m=>{const n=m.match(/\d/)[0];return JSON.stringify(D.STAGES[n].n+'! '+D.STAGES[n].t);})+')',{STAGES:D.STAGES});Object.entries(o).forEach(([k2,v])=>{if(!rows.some(r=>r[0]===k2))add(k2,'ginny',v,'Warm, curious, expressive');});}catch(e){console.log('skip',f,e.message);}
 i=k;}}
Object.entries(D.PSND).forEach(([g,t])=>add('ps_'+g,'phonics sound',t,'Say the SOUND, short and clean, no extra uh at the end'));
const kw=new Set();Object.values(D.PG).forEach(v=>kw.add(v[2]));D.PWORDS.forEach(w=>kw.add(w[0]));[...kw].forEach(w=>{if(!rows.some(r=>r[0]==='w_'+w))add('w_'+w,'word',w,'Neutral, clear, as part of a sentence');});
D.PSENT.forEach((s,i)=>add('psn_'+P3(i),'sentence',s[0],'Read slowly and clearly, like a first reader'));
D.EXPLORE.forEach((lv,L)=>lv.forEach((k,i)=>{add('xq_'+L+'_'+P3(i),'explorer question',k[1],'Curious, clear question');add('xf_'+L+'_'+P3(i),'explorer fact','Yes! '+k[5],'Delighted, then a clear friendly fact');add('xj_'+L+'_'+P3(i),'explorer fact',k[5],'Clear friendly fact');}));
D.LH.forEach((k,i)=>{add('lh_'+P3(i),'life skill',k[2],'Warm and clear, like a friend asking a question');add('lhf_'+P3(i),'life skill','Yes! '+k[5],'Warm, gentle reason');});
D.BOOKS.forEach((b,bi)=>{if(b.moral)add('bkm_'+P2(bi),'storybook',b.moral,'Storyteller, warm, a short pause before the lesson');});
D.BOOKS.forEach((b,bi)=>b.pages.forEach((p,i)=>add('bk_'+P3(bi)+'_'+P3(i),'storybook',p[0],'Storyteller, '+(b.cat==='sleepy'?'slow, soft and sleepy, getting quieter':'warm and expressive')+'. One beat before the end of each page')));
fs.writeFileSync('/home/claude/out/voice-script.csv','id,category,text,direction\n'+rows.map(r=>r.map(csv).join(',')).join('\n')+'\n');
console.log('rows',rows.length);
const cats={};rows.forEach(r=>cats[r[1]]=(cats[r[1]]||0)+1);console.log(cats);
