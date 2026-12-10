const fs=require('fs'),vm=require('vm');
const s=fs.readFileSync('02-ginny.js','utf8');
const pre=`const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));const rnd=(a,b)=>a;const pick=a=>a[0];const document={hidden:true,body:{classList:{contains(){return false}}},querySelector(){return null},documentElement:{style:{}}};const DB={settings:{calm:true}};const sfx=()=>{};const Music={duck(){}};const screen='x';const setTimeout=()=>0,clearTimeout=()=>0;`;
const c={};vm.createContext(c);vm.runInContext(pre+s.replace(/\(function loop[\s\S]*?\}\)\(\);/,'')+';globalThis.ginny=ginny;',c);
const g=(st,o)=>c.ginny(st,o).replace('class="ginny','class="ginny pr');
const gems=Array.from({length:10},(_,i)=>`<div class="gp"><span>${i+1}</span>💎</div>`).join('');
const items=['🍎','🦋','🍓','🐞','🌻'];let hunt='';
const counts=[3,5,2,4,6];items.forEach((e,i)=>{hunt+=`<div class="hrow"><span class="he">${e.repeat(counts[i])}</span><span class="hb">How many? <i></i></span></div>`;});
const html=`<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@page{size:A4;margin:14mm}body{font-family:system-ui,Arial,sans-serif;color:#222}
.pg{page-break-after:always;min-height:260mm;text-align:center}h1{font-size:30pt;margin:0}p{font-size:13pt}
.pr *{fill:#fff!important;stroke:#222!important;stroke-width:3!important;animation:none!important}.pr .g-sp,.pr .x-spark,.pr .x-bfly,.pr .x-scr,.pr .x-talk,.pr .x-yawn{display:none}
.pr text{display:none}.big{width:150mm;margin:6mm auto}
.hrow{display:flex;justify-content:space-between;align-items:center;border:3px dashed #aaa;border-radius:16px;padding:8mm;margin:6mm 0;font-size:34pt}
.hb{font-size:18pt}.hb i{display:inline-block;width:30mm;height:14mm;border:3px solid #222;border-radius:10px;vertical-align:middle}
.path{display:grid;grid-template-columns:repeat(5,1fr);gap:8mm;margin:14mm 0}.gp{border:4px solid #222;border-radius:50%;aspect-ratio:1;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:30pt;filter:grayscale(1)}.gp span{font-size:18pt;font-weight:800;filter:none}
.sm{width:55mm;margin:0 auto}small{color:#666;font-size:10pt}
</style></head><body>
<div class="pg"><h1>Colour Ginny!</h1><p>Gintora: Learn with a baby dragon</p><div class="big">${g('cheer')}</div><p>Colour her teal, give her orange wings, and draw her a friend.</p><small>gintora · printable · free for home and classroom use</small></div>
<div class="pg"><h1>Number Hunt</h1><p>Count each group. Write the number in the box.</p>${hunt}<p>Now hunt at home: find 5 spoons, 3 socks and 2 books!</p></div>
<div class="pg"><h1>Ginny's Gem Path</h1><p>Colour one gem each time you finish a round. Ten gems light a lantern!</p><div class="sm">${g('wave')}</div><div class="path">${gems}</div><p>🏮 Ten gems = one glowing lantern. Draw your lantern here:</p><div style="border:3px dashed #aaa;border-radius:16px;height:50mm;margin:6mm 20mm"></div></div>
</body></html>`;
fs.writeFileSync('/home/claude/out/printables.html',html);
