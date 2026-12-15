/* ===== 02-ginny.js : Ginny the Baby Dragon (original SVG), costumes, idle antics ===== */
const E='#2a2745',M='#7b2d45',B='#6fd3bd',O='#3d9d89',A='#ffb347',AO='#e08a1e',H1='#ffd36b',HO='#e0a93a';
function costumeSVG(c){
 switch(c){
  case 'crown':return `<g><ellipse cx="68" cy="44" rx="7" ry="4" fill="#5cb85c" transform="rotate(-30 68 44)"/><ellipse cx="132" cy="44" rx="7" ry="4" fill="#5cb85c" transform="rotate(30 132 44)"/>${[[60,50,'#ff8fb3'],[72,38,'#fff'],[86,32,'#ffd36b'],[100,30,'#ff8fb3'],[114,32,'#fff'],[128,38,'#ffd36b'],[140,50,'#ff8fb3']].map(([x,y,f])=>`<circle cx="${x}" cy="${y}" r="7" fill="${f}" stroke="#d57a9a" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="2.4" fill="#ffb347"/>`).join('')}</g>`;
  case 'snorkel':return `<g><path d="M140 58 Q158 40 152 18" fill="none" stroke="#ff7b7b" stroke-width="8" stroke-linecap="round"/><path d="M152 18 l8 -4" stroke="#ff4d4d" stroke-width="8" stroke-linecap="round"/><rect x="56" y="50" width="88" height="24" rx="12" fill="#bfe6ff" fill-opacity=".55" stroke="#2e86c1" stroke-width="4"/><path d="M64 56 Q76 52 96 54" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/></g>`;
  case 'helmet':return `<g><circle cx="100" cy="88" r="76" fill="#bfe6ff" fill-opacity=".2" stroke="#e6f4ff" stroke-width="5"/><path d="M48 52 Q64 30 92 24" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".75"/><rect x="62" y="152" width="76" height="10" rx="5" fill="#cfd8e6" stroke="#9aa8bd" stroke-width="2"/></g>`;
  case 'explorer':return `<g><ellipse cx="100" cy="46" rx="60" ry="12" fill="#d9a35f" stroke="#a86f2c" stroke-width="3"/><path d="M66 46 Q70 12 100 12 Q130 12 134 46Z" fill="#e8b872" stroke="#a86f2c" stroke-width="3" stroke-linejoin="round"/><rect x="67" y="35" width="66" height="9" fill="#7a4b22"/></g>`;
  case 'bow':return `<g><path d="M100 36 L78 24 Q70 38 78 50Z M100 36 L122 24 Q130 38 122 50Z" fill="#ff8fb3" stroke="#d57a9a" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="37" r="7" fill="#ffd36b" stroke="#e0a93a" stroke-width="2"/></g>`;
  case 'cap':return `<g><path d="M62 56 Q64 20 100 18 Q136 20 138 56Z" fill="#6fa8ff" stroke="#3b64c4" stroke-width="3" stroke-linejoin="round"/><path d="M130 52 Q166 50 168 60 Q150 64 130 60Z" fill="#4f86e8" stroke="#3b64c4" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="14" r="5" fill="#ffd36b"/></g>`;
  case 'scarf':return `<g><path d="M58 128 Q100 150 142 128 L142 142 Q100 164 58 142Z" fill="#ff7b5c" stroke="#c4492e" stroke-width="3" stroke-linejoin="round"/><path d="M120 142 L132 176 L146 170 L134 140Z" fill="#ff7b5c" stroke="#c4492e" stroke-width="3" stroke-linejoin="round"/></g>`;
  case 'flower':return `<g>${[[66,52,'#ff8fb3'],[78,41,'#fff'],[92,35,'#b58cff'],[108,35,'#ff8fb3'],[122,41,'#fff'],[134,52,'#b58cff']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="8" fill="${c}" stroke="#d57a9a" stroke-width="2"/><circle cx="${x}" cy="${y}" r="3" fill="#ffd36b"/>`).join('')}</g>`;
  case 'glasses':return `<g fill="#fff" fill-opacity=".22" stroke="#2a2745" stroke-width="4"><circle cx="76" cy="84" r="20"/><circle cx="124" cy="84" r="20"/><path d="M96 84 H104 M56 80 L46 76 M144 80 L154 76" fill="none" stroke-linecap="round"/></g>`;
  case 'goggles':return `<g><path d="M56 64 Q100 50 144 64" fill="none" stroke="#556" stroke-width="9" stroke-linecap="round"/><circle cx="82" cy="58" r="14" fill="#9fe8ff" stroke="#2a8cb0" stroke-width="4"/><circle cx="118" cy="58" r="14" fill="#9fe8ff" stroke="#2a8cb0" stroke-width="4"/><path d="M75 52 Q80 48 85 51 M111 52 Q116 48 121 51" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
  case 'wizard':return `<g><path d="M66 54 Q100 44 134 54 L110 6 Q103 0 96 6Z" fill="#7a68e0" stroke="#4b3fb0" stroke-width="3" stroke-linejoin="round"/><ellipse cx="100" cy="54" rx="46" ry="9" fill="#6a5acd" stroke="#4b3fb0" stroke-width="3"/><path d="M98 30 l3 6 6 1 -4 4 1 6 -6 -3 -6 3 1 -6 -4 -4 6 -1Z" fill="#ffd36b"/></g>`;
  case 'lily':return `<g><ellipse cx="100" cy="44" rx="38" ry="12" fill="#5cc46a" stroke="#2f8f45" stroke-width="3"/><path d="M100 44 L118 38" stroke="#2f8f45" stroke-width="3"/><circle cx="100" cy="34" r="7" fill="#ff8fb3" stroke="#d57a9a" stroke-width="2"/><circle cx="92" cy="36" r="5" fill="#ffc2d6"/><circle cx="108" cy="36" r="5" fill="#ffc2d6"/><circle cx="100" cy="32" r="3" fill="#ffd36b"/></g>`;
  case 'conductor':return `<g><path d="M64 56 Q66 22 100 20 Q134 22 136 56Z" fill="#d9433b" stroke="#9a2a24" stroke-width="3" stroke-linejoin="round"/><rect x="64" y="46" width="72" height="10" fill="#2a2745"/><circle cx="100" cy="36" r="7" fill="#ffd36b" stroke="#e0a93a" stroke-width="2"/><path d="M66 58 Q100 68 134 58" fill="none" stroke="#2a2745" stroke-width="5" stroke-linecap="round"/></g>`;
  case 'straw':return `<g><ellipse cx="100" cy="50" rx="64" ry="12" fill="#f0cf7a" stroke="#c79a30" stroke-width="3"/><path d="M70 50 Q72 14 100 14 Q128 14 130 50Z" fill="#f6dc94" stroke="#c79a30" stroke-width="3" stroke-linejoin="round"/><rect x="70" y="38" width="60" height="9" fill="#e05a4a"/></g>`;
  case 'nightcap':return `<g><path d="M64 56 Q70 20 108 24 Q140 30 158 62 Q132 46 100 50 Q78 52 64 56Z" fill="#6f8fe8" stroke="#3b57b0" stroke-width="3" stroke-linejoin="round"/><path d="M60 56 Q100 46 140 56 Q100 64 60 56Z" fill="#fff" stroke="#d0d6e6" stroke-width="3"/><circle cx="158" cy="64" r="9" fill="#fff" stroke="#d0d6e6" stroke-width="3"/></g>`;
  case 'chef':return `<g><circle cx="80" cy="26" r="14" fill="#fff" stroke="#d9dee6" stroke-width="3"/><circle cx="100" cy="18" r="16" fill="#fff" stroke="#d9dee6" stroke-width="3"/><circle cx="120" cy="26" r="14" fill="#fff" stroke="#d9dee6" stroke-width="3"/><rect x="72" y="30" width="56" height="18" rx="5" fill="#fff" stroke="#d9dee6" stroke-width="3"/></g>`;
 }
 return '';
}
let GSN=0;
function ginnyBase(st,o){
 st=st||'happy';o=o||{};const gu='gs'+(++GSN);
 const arm=(x,y,r,c)=>`<g class="${c||''}"><ellipse cx="${x}" cy="${y}" rx="14" ry="9" transform="rotate(${r} ${x} ${y})" fill="${B}" stroke="${O}" stroke-width="3"/></g>`;
 const eyeOpen=`<g class="g-blink"><ellipse cx="76" cy="84" rx="12" ry="15" fill="${E}"/><ellipse cx="124" cy="84" rx="12" ry="15" fill="${E}"/><circle cx="72" cy="78" r="5" fill="#fff"/><circle cx="120" cy="78" r="5" fill="#fff"/><circle cx="80" cy="90" r="2.5" fill="#fff"/><circle cx="128" cy="90" r="2.5" fill="#fff"/></g>`;
 const arcs=`<path d="M64 88 Q76 70 88 88 M112 88 Q124 70 136 88" fill="none" stroke="${E}" stroke-width="5" stroke-linecap="round"/>`;
 const smile=`<path d="M88 112 Q100 124 112 112" fill="none" stroke="${M}" stroke-width="3.5" stroke-linecap="round"/>`;
 const sp=(x,y,d)=>`<g transform="translate(${x} ${y})"><path class="g-sp" style="animation-delay:${d}s" d="M0 -9 L2.8 -2.8 L9 0 L2.8 2.8 L0 9 L-2.8 2.8 L-9 0 L-2.8 -2.8Z" fill="${H1}" stroke="${HO}" stroke-width="1.5"/></g>`;
 let arms=arm(54,152,25,'arm-l')+arm(146,152,-25,'arm-r'),eyes=eyeOpen,brows='',mouth=smile,extra='';
 if(st==='cheer'){arms=arm(44,118,-55)+arm(156,118,55);eyes=arcs;mouth=`<path d="M82 106 Q100 142 118 106 Q100 112 82 106Z" fill="${M}"/><ellipse cx="100" cy="117" rx="8" ry="4" fill="#ff8fa3"/>`;extra=sp(26,40,0)+sp(176,34,.3)+sp(18,110,.6)+sp(184,104,.9);}
 else if(st==='wave'){arms=arm(54,152,25,'arm-l')+arm(158,116,62,'g-wave');}
 else if(st==='think'){arms=arm(54,152,25)+arm(134,132,-62);eyes=`<g transform="translate(3 -4)">${eyeOpen}</g>`;brows=`<path d="M64 60 Q76 53 88 60 M112 60 Q124 53 136 60" fill="none" stroke="${O}" stroke-width="3.5" stroke-linecap="round"/>`;mouth=`<ellipse cx="100" cy="114" rx="5" ry="6" fill="${M}"/>`;extra=`<circle cx="160" cy="56" r="3.5" fill="#fff" stroke="#cfd8e6" stroke-width="2"/><circle cx="166" cy="42" r="5.5" fill="#fff" stroke="#cfd8e6" stroke-width="2"/><circle cx="176" cy="22" r="17" fill="#fff" stroke="#cfd8e6" stroke-width="2"/><text x="176" y="30" text-anchor="middle" font-size="22" font-weight="900" fill="${E}" font-family="system-ui,sans-serif">?</text>`;}
 else if(st==='oops'){brows=`<path d="M62 68 Q74 60 90 58 M110 58 Q126 60 138 68" fill="none" stroke="${O}" stroke-width="3.5" stroke-linecap="round"/>`;mouth=`<path d="M91 115 Q100 120 109 115" fill="none" stroke="${M}" stroke-width="3.5" stroke-linecap="round"/>`;}
 else if(st==='proud'){arms=arm(70,148,-14)+arm(130,148,14);eyes=arcs;mouth=smile;extra=sp(30,52,0)+sp(172,50,.35);}
 else if(st==='point'){arms=arm(54,152,25)+`<g class="g-point"><ellipse cx="152" cy="124" rx="24" ry="9" transform="rotate(-26 152 124)" fill="${B}" stroke="${O}" stroke-width="3"/></g>`;}
 const idle=`<g class="x-scr"><g class="x-scr-i"><ellipse cx="50" cy="66" rx="14" ry="9" transform="rotate(-70 50 66)" fill="${B}" stroke="${O}" stroke-width="3"/></g></g>
 <g transform="translate(92 102)"><path class="x-spark" d="M0 -6 L2 -2 L6 0 L2 2 L0 6 L-2 2 L-6 0 L-2 -2Z" fill="${H1}"/></g><g transform="translate(108 102)"><path class="x-spark" style="animation-delay:.08s" d="M0 -6 L2 -2 L6 0 L2 2 L0 6 L-2 2 L-6 0 L-2 -2Z" fill="${H1}"/></g>
 <text class="x-bfly" x="0" y="30" font-size="20">🦋</text>`;
 return `<svg class="ginny ${st}" viewBox="0 0 200 215" role="img" aria-label="Ginny the baby dragon"><defs><radialGradient id="${gu}h" cx=".34" cy=".26" r=".82"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#0b5a4a" stop-opacity=".3"/></radialGradient><radialGradient id="${gu}b" cx=".4" cy=".25" r=".85"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#0b5a4a" stop-opacity=".26"/></radialGradient></defs><ellipse cx="100" cy="209" rx="54" ry="6.5" fill="#1b3a46" opacity=".13"/><g class="g-bob">
 <g class="g-tail"><path d="M136 170 C172 178 194 150 176 126" fill="none" stroke="${O}" stroke-width="22" stroke-linecap="round"/><path d="M136 170 C172 178 194 150 176 126" fill="none" stroke="${B}" stroke-width="16" stroke-linecap="round"/><path d="M166 124 Q172 104 188 116 Q182 132 166 124Z" fill="${A}" stroke="${AO}" stroke-width="3" stroke-linejoin="round"/></g>
 <g class="g-wl"><path d="M64 130 C30 104 20 80 32 62 C42 78 52 78 58 70 C58 88 68 98 80 104Z" fill="${A}" stroke="${AO}" stroke-width="3" stroke-linejoin="round"/></g>
 <g class="g-wr"><path d="M136 130 C170 104 180 80 168 62 C158 78 148 78 142 70 C142 88 132 98 120 104Z" fill="${A}" stroke="${AO}" stroke-width="3" stroke-linejoin="round"/></g>
 <ellipse cx="78" cy="198" rx="18" ry="10" fill="${B}" stroke="${O}" stroke-width="3"/><ellipse cx="122" cy="198" rx="18" ry="10" fill="${B}" stroke="${O}" stroke-width="3"/>
 <circle cx="70" cy="199" r="2.6" fill="${O}"/><circle cx="78" cy="201" r="2.6" fill="${O}"/><circle cx="86" cy="199" r="2.6" fill="${O}"/><circle cx="114" cy="199" r="2.6" fill="${O}"/><circle cx="122" cy="201" r="2.6" fill="${O}"/><circle cx="130" cy="199" r="2.6" fill="${O}"/>
 <ellipse cx="100" cy="150" rx="50" ry="46" fill="${B}" stroke="${O}" stroke-width="3"/><ellipse cx="100" cy="150" rx="50" ry="46" fill="url(#${gu}b)"/>
 <ellipse cx="100" cy="158" rx="30" ry="32" fill="#fff1cf"/><path d="M80 150 Q100 158 120 150 M78 164 Q100 172 122 164 M82 178 Q100 184 118 178" fill="none" stroke="#f1d49a" stroke-width="3" stroke-linecap="round"/>
 <path d="M41 82 Q20 68 22 92 Q24 106 42 102Z" fill="${A}" stroke="${AO}" stroke-width="3" stroke-linejoin="round"/><path d="M159 82 Q180 68 178 92 Q176 106 158 102Z" fill="${A}" stroke="${AO}" stroke-width="3" stroke-linejoin="round"/>
 <path d="M66 46 Q56 16 82 30 Q82 40 82 48Z" fill="${H1}" stroke="${HO}" stroke-width="3" stroke-linejoin="round"/><path d="M134 46 Q144 16 118 30 Q118 40 118 48Z" fill="${H1}" stroke="${HO}" stroke-width="3" stroke-linejoin="round"/>
 <path d="M91 36 L100 22 L109 36Z" fill="${A}" stroke="${AO}" stroke-width="3" stroke-linejoin="round"/>
 <ellipse cx="100" cy="86" rx="64" ry="54" fill="${B}" stroke="${O}" stroke-width="3"/><ellipse cx="100" cy="86" rx="64" ry="54" fill="url(#${gu}h)"/>
 <path d="M58 62 Q68 46 88 44" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".45"/>
 ${arms}
 <circle cx="56" cy="104" r="11" fill="#ff9db4" opacity=".8"/><circle cx="144" cy="104" r="11" fill="#ff9db4" opacity=".8"/>
 <ellipse cx="100" cy="108" rx="24" ry="16" fill="#a8ead8"/><circle cx="92" cy="101" r="2.2" fill="${O}"/><circle cx="108" cy="101" r="2.2" fill="${O}"/>
 <g class="g-eyes">${eyes}</g>${brows}<g class="g-mouth">${mouth}</g>
 <g class="x-talk"><ellipse cx="100" cy="115" rx="9" ry="7" fill="${M}"/><ellipse cx="100" cy="119" rx="5" ry="3" fill="#ff8fa3"/></g>
 <ellipse class="x-yawn" cx="100" cy="116" rx="11" ry="13" fill="${M}"/>
 ${extra}${idle}${costumeSVG(o.costume)||costumeSVG3(o.costume)}
 </g></svg>`;
}
function costumeSVG3(c){
 switch(c){
  case 'phones':return `<g><path d="M50 84 Q50 30 100 30 Q150 30 150 84" fill="none" stroke="#556" stroke-width="7" stroke-linecap="round"/><rect x="40" y="76" width="18" height="30" rx="8" fill="#ff7b5c" stroke="#c4492e" stroke-width="3"/><rect x="142" y="76" width="18" height="30" rx="8" fill="#ff7b5c" stroke="#c4492e" stroke-width="3"/></g>`;
  case 'badge':return `<g><path d="M66 56 Q100 40 134 56 L134 46 Q100 28 66 46Z" fill="#4f86e8" stroke="#3b64c4" stroke-width="3" stroke-linejoin="round"/><path d="M100 150 l7 12 14 2 -10 10 3 14 -14 -7 -14 7 3 -14 -10 -10 14 -2Z" fill="#ffd36b" stroke="#e0a93a" stroke-width="2.5" stroke-linejoin="round"/></g>`;
  case 'binoc':return `<g><circle cx="86" cy="150" r="14" fill="#556" stroke="#2a2745" stroke-width="3"/><circle cx="114" cy="150" r="14" fill="#556" stroke="#2a2745" stroke-width="3"/><rect x="90" y="144" width="20" height="12" fill="#445" /><circle cx="86" cy="150" r="7" fill="#9fe8ff"/><circle cx="114" cy="150" r="7" fill="#9fe8ff"/><path d="M60 56 Q100 40 140 56" fill="none" stroke="#6b8e4e" stroke-width="9" stroke-linecap="round"/></g>`;
  case 'hardhat':return `<g><path d="M62 58 Q64 22 100 20 Q136 22 138 58Z" fill="#ffd36b" stroke="#e0a93a" stroke-width="3" stroke-linejoin="round"/><rect x="54" y="52" width="92" height="10" rx="5" fill="#ffb347" stroke="#e08a1e" stroke-width="3"/><rect x="94" y="22" width="12" height="30" fill="#ffb347"/></g>`;
 }
 return '';
}
/* Ginny grows: a star on the tummy, golden spikes, then a golden glow and a gem */
function ginny(st,o){
 o=o||{};const g=o.stage!=null?o.stage:(typeof curStage==='function'&&P()?curStage():0);let s=ginnyBase(st,o);
 if(g>0){const x=stageSVG(g,!!o.costume);s=s.replace('</g></svg>',x+'</g></svg>');}
 if(g>=3)s=s.replace('<g class="g-bob">',AURA+'<g class="g-bob">');
 return s.replace('<svg class="ginny '+st+'"','<svg class="ginny '+st+' stg'+g+'"');
}
/*END-GINNY*/

/* ---- idle antics: Ginny does something small every 8 to 12 seconds ---- */
const IDLE=['yawn','tail','bfly','scratch','sneeze'];
let idleBusy=false,lastIdle='';
const isNight=()=>{const h=new Date().getHours();return h>=19||h<5;};
function idleOnce(){
 if(DB.settings.calm||idleBusy||document.hidden||document.body.classList.contains('talking'))return;
 if(!['home','map','play','cave','end','story','lantern'].includes(screen))return;
 const s=document.querySelector('.ginny.happy,.ginny.wave');if(!s)return;
 const pool=isNight()?['yawn','yawn','tail','scratch','yawn']:IDLE,a=pick(pool.filter(x=>x!==lastIdle));lastIdle=a;idleBusy=true;s.classList.add('i-'+a);
 if(a==='sneeze')sfx('sneeze');else if(a==='yawn')sfx('yawn');else if(a==='hum'&&typeof humNotes==='function'){humNotes(s);sfx('sparkle');}
 setTimeout(()=>{s.classList.remove('i-'+a);idleBusy=false;},a==='bfly'?2500:1800);
}
(function loop(){setTimeout(()=>{idleOnce();loop();},rnd(8000,12000));})();

/* ---- eyes follow the finger or pointer ---- */
let lookT=null;
function lookAt(x,y){
 const s=document.querySelector('.ginny');if(!s)return;
 const r=s.getBoundingClientRect();if(!r.width)return;
 const dx=clamp((x-(r.left+r.width/2))/Math.max(r.width,90)*9,-4,4),dy=clamp((y-(r.top+r.height*.4))/Math.max(r.height,90)*7,-3,3);
 const d=document.documentElement.style;d.setProperty('--lx',dx.toFixed(2));d.setProperty('--ly',dy.toFixed(2));
 clearTimeout(lookT);lookT=setTimeout(()=>{d.setProperty('--lx',0);d.setProperty('--ly',0);},2200);
}
function setTalking(on){document.body.classList.toggle('talking',!!on);Music.duck(!!on);}
