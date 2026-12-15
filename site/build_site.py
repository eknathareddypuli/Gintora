import re,base64,os
d='/home/claude/gintora-src/'
js=open(d+'02-ginny.js',encoding='utf-8').read()
a=js.index("const E='#2a2745'");b=js.index("/*END-GINNY*/")
ginny=js[a:b].replace("typeof curStage==='function'&&P()?curStage():0","0")
css=''.join(open(d+'style.base.css').read().split('\n')[145:164])
css+='\n.ginny.think{transform:rotate(-6deg);transform-origin:50% 92%}.x-talk,.x-yawn,.x-scr,.x-spark,.x-bfly{opacity:0}'
img=lambda n:'data:image/jpeg;base64,'+base64.b64encode(open(f'/home/claude/site/{n}.jpg','rb').read()).decode()
PAGE=r'''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Gintora: Kids World | Learn with a baby dragon</title>
<meta name="description" content="Gintora is a calm learning world for ages 3 to 8, with maths, phonics, stories and science. No ads, no tracking, no data sale, and it works offline.">
<style>
:root{--ink:#243044;--card:#fffdf7;--teal:#2fb59b;--sun:#ffc24d;--coral:#ff7b5c;--navy:#1d2547}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;font-family:ui-rounded,"Nunito","Trebuchet MS","Segoe UI",system-ui,sans-serif;color:var(--ink);background:#fff9ec;line-height:1.55}
a{color:#1f5fd6}.wrap{max-width:1040px;margin:0 auto;padding:0 20px}
nav{display:flex;justify-content:space-between;align-items:center;padding:14px 0}nav b{font-size:1.3rem}nav a{font-weight:800;text-decoration:none;margin-left:16px;color:var(--ink)}
.hero{background:linear-gradient(#bfe6ff,#fff2c9);padding:8px 0 56px;border-radius:0 0 48px 48px}
.hero .grid{display:grid;grid-template-columns:1.1fr .9fr;gap:24px;align-items:center}
h1{font-size:clamp(2.2rem,6vw,3.6rem);line-height:1.08;margin:.2em 0}h2{font-size:clamp(1.6rem,4vw,2.3rem);margin:0 0 .3em}h3{margin:.2em 0}
.lead{font-size:1.25rem;max-width:34ch}.btn{display:inline-block;font:inherit;font-weight:900;font-size:1.15rem;border:0;border-radius:22px;padding:14px 24px;min-height:56px;background:var(--sun);color:var(--ink);box-shadow:0 5px 0 rgba(0,0,0,.15);cursor:pointer;text-decoration:none}
.btn.alt{background:#fff}.btn:active{transform:translateY(2px)}.btn:focus-visible,a:focus-visible,button:focus-visible{outline:4px solid #2b6fff;outline-offset:3px}
.pills{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0}.pill{background:#fff;border-radius:99px;padding:6px 14px;font-weight:800;font-size:.95rem;box-shadow:0 2px 0 rgba(0,0,0,.1)}
.heroG{max-width:340px;margin:0 auto}
section{padding:56px 0}.sub{max-width:60ch;font-size:1.1rem}
.demo{background:linear-gradient(#d6f5d0,#b8e0ff);border-radius:36px;padding:22px;max-width:460px;margin:20px auto 0;box-shadow:0 8px 0 rgba(0,0,0,.12);text-align:center;position:relative;overflow:hidden}
.demo .g{width:150px;margin:0 auto}.bubble{background:#fff;border-radius:22px;padding:12px 16px;font-weight:800;font-size:1.25rem;margin:8px 0 14px;min-height:3.4em;display:flex;align-items:center;justify-content:center}
.field{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:8px 0 14px}
.item{font-size:2.6rem;background:#fff;border:0;border-radius:20px;min-width:68px;min-height:68px;cursor:pointer;position:relative;box-shadow:0 4px 0 rgba(0,0,0,.12)}.item.n{background:#ffe9a8}.item.n::after{content:attr(data-n);position:absolute;right:4px;top:0;font-size:1rem;font-weight:900;background:var(--coral);color:#fff;border-radius:99px;min-width:22px}
.opts{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}.opt{font:inherit;font-weight:900;font-size:1.8rem;background:#fff;border:0;border-radius:20px;min-width:84px;min-height:72px;cursor:pointer;box-shadow:0 4px 0 rgba(0,0,0,.14)}
.opt.miss{opacity:.4}.opt.right{background:#b8f0cb}.dots{display:flex;gap:6px;justify-content:center;margin-bottom:6px}.dots i{width:12px;height:12px;border-radius:50%;background:#fff;border:2px solid #7d8aa8}.dots i.d{background:#2fb66b;border-color:#2fb66b}
.speak{position:absolute;right:14px;top:14px;font-size:1.2rem;min-width:46px;min-height:46px;border-radius:50%;border:0;background:#fff;cursor:pointer}
.big{font-size:3rem}.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px;margin-top:22px}
.card{background:var(--card);border-radius:24px;padding:18px;box-shadow:0 5px 0 rgba(0,0,0,.1)}.card .e{font-size:2rem}.card p{margin:.3em 0 0}
.band{background:#eaf7f2;border-radius:48px;padding:56px 0}.trust{background:var(--navy);color:#eef2ff;border-radius:48px}.trust .card{background:#27305d;color:#eef2ff;box-shadow:none}.trust a{color:#bcd4ff}
.shots{display:flex;gap:16px;overflow-x:auto;padding:10px 4px 18px;scroll-snap-type:x mandatory}.shots figure{margin:0;flex:0 0 auto;scroll-snap-align:center;width:min(70vw,260px)}.shots img{width:100%;border-radius:28px;box-shadow:0 8px 0 rgba(0,0,0,.14);display:block;background:#fff}.shots figcaption{text-align:center;font-weight:800;margin-top:8px}
.steps{counter-reset:s;display:grid;gap:14px;margin-top:18px}.steps .card{display:flex;gap:14px;align-items:flex-start}.steps .card::before{counter-increment:s;content:counter(s);flex:0 0 40px;height:40px;border-radius:50%;background:var(--sun);display:grid;place-items:center;font-weight:900}
footer{padding:34px 0 50px;text-align:center;font-size:.95rem}
.loopc{position:relative;max-width:360px;margin:18px auto;border-radius:36px;overflow:hidden;aspect-ratio:1/1.05;box-shadow:0 8px 0 rgba(0,0,0,.12);background:#bfe6ff}
.lsky{position:absolute;inset:0;background:linear-gradient(#bfe6ff,#fff2c9);animation:sky 20s linear infinite}
@keyframes sky{0%,40%{background:linear-gradient(#bfe6ff,#fff2c9)}60%{background:linear-gradient(#ffb199,#ffe0a3)}80%,100%{background:linear-gradient(#2a2d6b,#5a4a9a)}}
.lg{position:absolute;left:50%;bottom:6%;width:62%;transform:translateX(-50%)}
.lbar{position:absolute;left:14px;right:14px;bottom:10px;height:6px;border-radius:9px;background:rgba(255,255,255,.55)}.lbar i{display:block;height:100%;width:0;border-radius:9px;background:#2fb59b;animation:lb 20s linear infinite}
@keyframes lb{from{width:0}to{width:100%}}
.loopc.paused .lsky,.loopc.paused .lbar i{animation-play-state:paused}
@media (prefers-reduced-motion:reduce){.lsky,.lbar i{animation:none!important}}
@media (max-width:760px){.hero .grid{grid-template-columns:1fr}.heroG{order:-1;max-width:220px}}
@media (prefers-reduced-motion:reduce){*{animation:none!important;scroll-behavior:auto!important}}
/*GCSS*/
</style></head><body>
<div class="hero"><div class="wrap"><nav><b>🐉 Gintora</b><span><a href="#try">Try it</a><a href="#new">What's new</a><a href="#how">How it teaches</a><a href="#trust">Trust</a></span></nav>
<div class="grid"><div><h1>Learn with a baby dragon.</h1><p class="lead">Gintora: Kids World is a calm place for ages 3 to 8 to learn maths, phonics, stories and science with Ginny.</p>
<div class="pills"><span class="pill">🚫 No ads</span><span class="pill">🕵️ No tracking</span><span class="pill">✈️ Works offline</span><span class="pill">👪 Parent gate</span></div>
<a class="btn" href="#try">▶️ Try a 30-second lesson</a> <a class="btn alt" href="#trust">Why parents trust it</a></div>
<div class="heroG" id="heroG" aria-hidden="true"></div></div></div></div>

<section id="try"><div class="wrap"><h2>Try it right now</h2><p class="sub">Three little questions, just like a real round. Wrong answers get a gentle hint, never a buzzer.</p>
<div class="demo" id="demo" aria-live="polite"><button class="speak" id="spk" aria-label="Read aloud with this device's voice">🔊</button><div class="g" id="dg"></div><div class="dots" id="dd"></div><div class="bubble" id="db"></div><div id="dq"></div></div></div></section>

<section class="band" id="how"><div class="wrap"><h2>How it teaches</h2><p class="sub">Every part is built on how young children actually learn: small steps, lots of success, and practice that returns at the right time.</p>
<div class="cards">
<div class="card"><div class="e">🎯</div><h3>Adapts to your child</h3><p>Questions get a little easier after a stumble and a little harder after a run of right answers. The level is always visible to you, never to a stressed child.</p></div>
<div class="card"><div class="e">🧠</div><h3>Remembers for them</h3><p>Ginny "forgets" things your child found hard and brings them back after 1, 3, 7 and 14 days. Spaced practice makes memories stick.</p></div>
<div class="card"><div class="e">💡</div><h3>Hints that notice the slip</h3><p>Count the wrong way or flip bigger and smaller? Ginny answers the actual mistake, not just "try again".</p></div>
<div class="card"><div class="e">⭐</div><h3>Three mastery stars</h3><p>Tried, can do, and fluent. Speed is checked quietly in the background. A child never sees a timer.</p></div>
<div class="card"><div class="e">📈</div><h3>A report you can read in a minute</h3><p>Minutes played, strengths, what to practise together, sounds that are secure, and an off-screen idea for dinner.</p></div>
<div class="card"><div class="e">🏅</div><h3>Maths Track with certificates</h3><p>Five stages from counting to times tables. A friendly 10-question checkpoint earns a certificate you can print.</p></div></div></div></section>

<section><div class="wrap"><h2>What is inside</h2>
<div class="cards">
<div class="card"><div class="e">🔢</div><h3>Maths worlds</h3><p>Counting, adding, taking away, number bonds, place value, times tables, fractions, time and money, mapped to each age.</p></div>
<div class="card"><div class="e">🔊</div><h3>Phonics Path</h3><p>Seven units from the first sounds to blending, vowel teams and reading short sentences.</p></div>
<div class="card"><div class="e">📚</div><h3>Read-aloud stories</h3><p>Twenty original stories where every word lights up as Ginny reads, plus gentle questions at the end.</p></div>
<div class="card"><div class="e">🌙</div><h3>Bedtime mode</h3><p>Slow breaths, a sleepy story, a lullaby, and Ginny falls asleep with the screen dimming.</p></div>
<div class="card"><div class="e">🔬</div><h3>Explorer Camp</h3><p>Animals, plants, weather, space and our bodies, with a journal that fills with facts they find.</p></div>
<div class="card"><div class="e">🏘️</div><h3>Helpers' Town</h3><p>Kindness, safety and everyday life skills through simple choices and gentle reasons.</p></div>
<div class="card"><div class="e">🎨</div><h3>Creative Studio</h3><p>Draw, colour, build sticker scenes and design your own dragon. Save and print.</p></div>
<div class="card"><div class="e">🏠</div><h3>Ginny's home</h3><p>Decorate her cave, garden, sky nest and sea home with things earned by learning. Ginny grows as your child does.</p></div></div></div></section>

<section id="new"><div class="wrap"><h2>What's new</h2><p class="sub">Gintora has grown a lot since the first prototype. Here is what changed, newest first.</p>
<div class="cards">
<div class="card"><div class="e">🤫</div><h3>Calm start</h3><p>The map and Studio stay quiet until your child taps. Nothing speaks, plays music or chimes on its own there. Grown-ups can switch this off.</p></div>
<div class="card"><div class="e">👆</div><h3>Weighted touch and small surprises</h3><p>Buttons press down and spring back. After a still moment Ginny may hop, yawn or watch a butterfly. It is silent, rare, and never asks for a tap.</p></div>
<div class="card"><div class="e">📖</div><h3>A bigger Story Maker</h3><p>Eight friends, six places and six things make a seven-sentence story with a kind act and a happy end. Tap any sentence to hear it. Keep your favourites.</p></div>
<div class="card"><div class="e">✖️</div><h3>Picture times</h3><p>Multiplication as rows of dots. Count row by row, flip a picture to see the same answer, then try one.</p></div>
<div class="card"><div class="e">📐</div><h3>Maths by drawing</h3><p>Cut a pizza into equal slices and colour a fraction. Drag the long hand to set the clock, or read the time.</p></div>
<div class="card"><div class="e">🛡️</div><h3>Safety self-check</h3><p>We publish our own audit and an in-app check that shows zero requests to other sites. We have not yet earned an independent certification, and we say so.</p></div>
<div class="card"><div class="e">🖍️</div><h3>Ten drawing and painting games</h3><p>Dot to dot with skip counting, mirror and kaleidoscope painting, shape builder, colour by number, magic colour mixing, sparkle brushes, sand and snow, draw what you hear, trace a number or letter, and bring a picture to life. Every way of drawing is welcome. Feedback is gentle and never says wrong.</p></div>
<div class="card"><div class="e">🌼</div><h3>My garden</h3><p>Skills show up as flowers that bloom as the child practises. No scores are shown to the child.</p></div>
<div class="card"><div class="e">🧩</div><h3>Four ways to learn one thing</h3><p>See it, hear it, move it and draw it. A number or sound grows a full flower once all four are done.</p></div>
<div class="card"><div class="e">🧭</div><h3>Today's path</h3><p>A short, optional list: a review if one is due, practice, something new, a flower and something to make. Do as many as you like.</p></div>
<div class="card"><div class="e">🌙</div><h3>A softer, richer look</h3><p>Ginny has soft depth shading, the map has gentle parallax, taps give a light buzz where the device allows it, and evening colours and larger text are one tap away for grown-ups.</p></div>
<div class="card"><div class="e">🌦️</div><h3>Seasons and weather</h3><p>Ginny notices the season and the child can tell her today's weather. A matching story and a soft sky layer follow. The weather is whatever the child taps; nothing is looked up.</p></div>
<div class="card"><div class="e">🙋</div><h3>Parent welcome</h3><p>A short grown-up screen sets voice speed and a daily play goal, then lists the promises before the child begins.</p></div>
<div class="card"><div class="e">✨</div><h3>Instant magic</h3><p>The first minute is five sparkles to tap, with no reading and no wrong answers.</p></div>
<div class="card"><div class="e">📖</div><h3>Story words</h3><p>Three new words in each of 20 stories are underlined. Tap one to hear what it means.</p></div>
<div class="card"><div class="e">👂</div><h3>Hear, move, trace</h3><p>Each phonics sound can be heard, acted out with a movement, and traced with a finger.</p></div>
<div class="card"><div class="e">😴</div><h3>A good place to stop</h3><p>After the play goal a grown-up chose, Ginny suggests a rest. It never locks, and "one more go" is always there.</p></div>
<div class="card"><div class="e">🤫</div><h3>Quiet Play, Theatre and breaks</h3><p>Slow colour play, short Ginny shows, movement breaks, routines, and small acts of kindness and courage.</p></div>
<div class="card"><div class="e">♿</div><h3>Accessibility and big-kid mode</h3><p>Larger targets, reduced motion, high contrast, and a calmer look for older children.</p></div>
<div class="card"><div class="e">🎁</div><h3>Earlier updates</h3><p>Help Ginny, teach cards, story arcs, fables and songs; greetings, a daily gift, a growing seed, doors and a journal.</p></div></div></div></section>
<section class="band" id="look"><div class="wrap"><h2>A look inside</h2><p class="sub">Real screens from the current build, captured in a phone-sized window.</p><div class="shots" tabindex="0" aria-label="Screenshots">
<figure><img src="/*I_n_story*/" alt="A seven-sentence story about an elephant at the sea" loading="lazy"><figcaption>Story Maker</figcaption></figure>
<figure><img src="/*I_n_times*/" alt="Three rows of four dots counted: 4, 8, 12" loading="lazy"><figcaption>Picture times</figcaption></figure>
<figure><img src="/*I_n_pizza*/" alt="A pizza cut into eighths with three slices coloured" loading="lazy"><figcaption>Pizza fractions</figcaption></figure>
<figure><img src="/*I_n_clock*/" alt="A clock set to quarter past three" loading="lazy"><figcaption>Set the clock</figcaption></figure>
<figure><img src="/*I_n_safety*/" alt="The Safety self-check showing zero requests to other websites" loading="lazy"><figcaption>Safety self-check</figcaption></figure>
<figure><img src="/*I_n_studio*/" alt="The Creative Studio with ten drawing and painting games" loading="lazy"><figcaption>Creative Studio</figcaption></figure>
<figure><img src="/*I_n_mirror*/" alt="Kaleidoscope painting" loading="lazy"><figcaption>Mirror and kaleidoscope</figcaption></figure>
<figure><img src="/*I_n_dots*/" alt="A finished dot to dot star" loading="lazy"><figcaption>Dot to dot</figcaption></figure>
<figure><img src="/*I_n_shapes*/" alt="Shape builder with a dotted house outline" loading="lazy"><figcaption>Shape builder</figcaption></figure>
<figure><img src="/*I_n_cbn*/" alt="Colour by number with a fish" loading="lazy"><figcaption>Colour by number</figcaption></figure>
<figure><img src="/*I_n_garden*/" alt="My garden with flower beds" loading="lazy"><figcaption>My garden</figcaption></figure>
<figure><img src="/*I_n_eve*/" alt="The map in soft evening colours" loading="lazy"><figcaption>Evening colours</figcaption></figure>
<figure><img src="/*I_n_map*/" alt="Map with a rainy-day sky card and a story picked for the weather" loading="lazy"><figcaption>Season and weather</figcaption></figure>
<figure><img src="/*I_n_welcome*/" alt="The parent welcome screen listing the promises" loading="lazy"><figcaption>Parent welcome</figcaption></figure>
<figure><img src="/*I_n_magic*/" alt="Ginny asking the child to tap sparkles" loading="lazy"><figcaption>First-minute magic</figcaption></figure>
<figure><img src="/*I_n_phon*/" alt="Phonics with Listen, Move and Trace for one sound" loading="lazy"><figcaption>Hear, move, trace</figcaption></figure>
<figure><img src="/*I_n_vocab*/" alt="A story end screen with new words and meanings" loading="lazy"><figcaption>Story words</figcaption></figure>
<figure><img src="/*I_n_book*/" alt="A read-aloud story page with tappable words" loading="lazy"><figcaption>Read-aloud</figcaption></figure>
<figure><img src="/*I_n_theatre*/" alt="Ginny Theatre with a firefly scene" loading="lazy"><figcaption>Ginny Theatre</figcaption></figure>
<figure><img src="/*I_n_quiet*/" alt="Quiet Play with soft colour circles" loading="lazy"><figcaption>Quiet Play</figcaption></figure>
<figure><img src="/*I_n_routine*/" alt="A morning routine checklist with ticks" loading="lazy"><figcaption>Routines</figcaption></figure>
<figure><img src="/*I_n_move*/" alt="Ginny dragon moves, a movement break" loading="lazy"><figcaption>Movement breaks</figcaption></figure>
<figure><img src="/*I_n_stop*/" alt="Ginny suggesting a rest after the day's play goal" loading="lazy"><figcaption>A good place to stop</figcaption></figure></div></div></section>
<section class="band" id="loop"><div class="wrap"><h2>Ginny, in 20 seconds</h2><p class="sub">A silent loop: no sound, no text to read. It starts paused if your device asks for reduced motion.</p>
<div class="loopc" id="loopc" role="img" aria-label="A 20-second silent loop of Ginny waving, cheering, thinking, feeling proud and resting"><div class="lsky"></div><div class="lg" id="lg"></div><div class="lbar"><i id="lbi"></i></div></div>
<p style="text-align:center"><button class="btn alt" id="lpause" aria-pressed="false">⏸ Pause loop</button></p></div></section>


<section class="trust" id="trust"><div class="wrap"><h2>Built so you can relax</h2><p class="sub">The promise is short, and it is built into how the app works, not just written on a page.</p>
<div class="cards">
<div class="card"><div class="e">🚫</div><h3>No ads</h3><p>No ad networks and no sponsored content, ever.</p></div>
<div class="card"><div class="e">🕵️</div><h3>No tracking</h3><p>No analytics, no third-party code, no fingerprinting.</p></div>
<div class="card"><div class="e">💸</div><h3>No data sale</h3><p>There is no data to sell. Progress lives only on your device.</p></div>
<div class="card"><div class="e">✈️</div><h3>Offline by default</h3><p>It loads its own files and makes no other network requests.</p></div>
<div class="card"><div class="e">👪</div><h3>Parent gate</h3><p>Reports, settings and any future purchases sit behind a grown-up question.</p></div>
<div class="card"><div class="e">🧘</div><h3>Calm by design</h3><p>No lives, no timers shown to the child, no loot boxes, no pay-to-win. Wrong answers get a hint, and Ginny never says "wrong".</p></div>
<div class="card"><div class="e">🐉</div><h3>Original characters</h3><p>Ginny and her friends were created for Gintora. No borrowed cartoon characters.</p></div>
<div class="card"><div class="e">🔒</div><h3>No chat, no links out</h3><p>Children cannot contact anyone or leave the app.</p></div></div>
<p style="margin-top:22px"><a class="btn alt" href="privacy.html">📄 Read the one-page privacy policy</a></p></div></section>

<section><div class="wrap"><h2>What happens next</h2><div class="steps">
<div class="card"><div><h3>Playable prototype</h3><p>The full learning world you are looking at runs in a browser today.</p></div></div>
<div class="card"><div><h3>Mobile app</h3><p>A native app for phones and tablets is planned, with the same promises.</p></div></div>
<div class="card"><div><h3>Free to try, one fair price</h3><p>The plan is a generous free tier and a paid full version bought by a grown-up. Nothing in Gintora will ever be sold to a child or make a game easier.</p></div></div></div>
<p class="sub" style="margin-top:20px">This page does not collect email addresses, so there is no sign-up form here. Details will be shared when the app is ready.</p></div></section>
<footer><div class="wrap">🐉 Gintora: Kids World · Learn with a baby dragon · <a href="privacy.html">Privacy</a><br><small>This page loads no external files, fonts or scripts, and uses no cookies.</small></div></footer>
<script>
/*GJS*/
const $=s=>document.querySelector(s);
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const gin=(st)=>ginnyBase(st,{costume:''});
$('#heroG').innerHTML=gin('wave');
const D={step:0,gem:false,count:0,tries:0},steps=3;
function say(t){try{if(!window.__voice)return;const u=new SpeechSynthesisUtterance(t);u.rate=.85;u.pitch=1.25;speechSynthesis.cancel();speechSynthesis.speak(u);}catch(e){}}
function setG(s,ms){$('#dg').innerHTML=gin(s);if(ms)setTimeout(()=>{$('#dg').innerHTML=gin('happy');},ms);}
function dots(){$('#dd').innerHTML=Array.from({length:steps},(_,i)=>`<i class="${i<D.step?'d':''}"></i>`).join('');}
function bub(t){$('#db').textContent=t;say(t);}
function next(){D.tries=0;D.count=0;dots();
 if(D.step===0){bub('Help me count the apples! Tap each one.');$('#dq').innerHTML='<div class="field">'+[1,2,3,4].map(()=>'<button class="item" aria-label="apple">🍎</button>').join('')+'</div>';
  document.querySelectorAll('#dq .item').forEach(b=>b.onclick=()=>{if(b.classList.contains('n'))return;D.count++;b.classList.add('n');b.dataset.n=D.count;say(String(D.count));
   if(D.count===4){setG('cheer',1500);bub('Yes! There are 4 apples!');setTimeout(()=>{D.step++;next();},1700);}});}
 else if(D.step===1){bub('Now 2 apples and 1 more apple. How many?');$('#dq').innerHTML='<div class="field"><span class="item">🍎🍎</span><span class="item">➕</span><span class="item">🍎</span></div><div class="opts">'+[2,3,4].map(n=>`<button class="opt" data-v="${n}">${n}</button>`).join('')+'</div>';choose(3,'Almost! Let us count on together: 2... then 3!');}
 else if(D.step===2){bub('Which picture starts with the sound sss?');$('#dq').innerHTML='<div class="opts">'+[['🐍','snake'],['🐶','dog'],['🐱','cat']].map(([e,n])=>`<button class="opt" data-v="${n}" aria-label="${n}">${e}</button>`).join('')+'</div>';choose('snake','Almost! Say it slowly: sss-nake. Listen to the first sound.');}
 else done();}
function choose(ans,hint){document.querySelectorAll('#dq .opt').forEach(b=>b.onclick=()=>{
  if(b.dataset.v==String(ans)){b.classList.add('right');setG('cheer',1500);bub(['Yes! Great job!','You did it!','Wonderful!'][rnd(0,2)]);setTimeout(()=>{D.step++;next();},1500);}
  else{D.tries++;b.classList.add('miss');b.disabled=true;setG('oops',1200);bub(hint);if(D.tries>=2){document.querySelectorAll('#dq .opt').forEach(x=>{if(x.dataset.v==String(ans))x.classList.add('right');});}}});}
function done(){dots();setG('cheer');bub('You found a Number Gem! 💎 Ginny is so proud of you!');$('#dq').innerHTML='<div class="big" aria-hidden="true">💎⭐⭐⭐</div><p>Every round earns gems and stars. You cannot lose.</p><button class="btn" id="again">🔁 Play again</button>';$('#again').onclick=()=>{D.step=0;setG('happy');next();};}
$('#spk').onclick=()=>{window.__voice=!window.__voice;$('#spk').textContent=window.__voice?'🔊':'🔇';$('#spk').setAttribute('aria-pressed',window.__voice);if(window.__voice)say($('#db').textContent);else try{speechSynthesis.cancel();}catch(e){}};

(function(){const seq=['wave','happy','cheer','think','proud'];let i=0,t=null,paused=false;const g=$('#lg'),c=$('#loopc'),btn=$('#lpause');
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function show(){g.innerHTML=ginnyBase(seq[i%5],{costume:i%5===4?'nightcap':''});}
function tick(){if(paused)return;i++;show();}
show();
if(rm){paused=true;btn.textContent='▶ Play loop';btn.setAttribute('aria-pressed','true');c.classList.add('paused');}
t=setInterval(tick,4000);
btn.onclick=()=>{paused=!paused;c.classList.toggle('paused',paused);btn.textContent=paused?'▶ Play loop':'⏸ Pause loop';btn.setAttribute('aria-pressed',paused);};
})();
window.__voice=false;$('#spk').textContent='🔇';setG('happy');next();
</script></body></html>'''
page=PAGE.replace('/*GCSS*/',css).replace('/*GJS*/',ginny)
for n in ['map','phonics','book','home','track']+['n_'+x for x in ['map','welcome','magic','phon','vocab','book','theatre','quiet','routine','move','stop','studio','mirror','dots','shapes','cbn','garden','eve','story','times','pizza','clock','safety']]:page=page.replace('/*I_%s*/'%n,img(n))
open('/home/claude/site/index.html','w',encoding='utf-8').write(page)
PRIV=r'''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Gintora privacy policy</title>
<style>body{margin:0;font-family:ui-rounded,"Nunito","Trebuchet MS","Segoe UI",system-ui,sans-serif;color:#243044;background:#fff9ec;line-height:1.6}main{max-width:660px;margin:0 auto;padding:24px 20px 60px}h1{font-size:2rem;margin:.2em 0}h2{font-size:1.15rem;margin:1.3em 0 .2em}p,li{font-size:1.05rem}a{color:#1f5fd6}.tl{background:#eaf7f2;border-radius:18px;padding:12px 16px;font-weight:800}</style></head><body><main>
<a href="index.html">⬅️ Gintora</a><h1>Privacy policy</h1><p class="tl">Short version: Gintora collects nothing. It does not show ads, does not track anyone, and does not sell data. It works offline.</p>
<h2>What we collect</h2><p>Nothing. Gintora has no accounts, no analytics and no servers that receive your child's information.</p>
<h2>What stays on your device</h2><p>A nickname, an avatar, progress, pictures your child saves, and Ginny's home. They are saved only in this browser on this device. They are not sent anywhere.</p>
<h2>Network use</h2><p>The app loads its own files and makes no other network requests. If you install it, your device keeps a copy of those files so it works with no internet. Ginny's voice uses voices already built into your device, never an online voice.</p>
<h2>Ads, tracking and sales</h2><ul><li>No ads, no ad networks.</li><li>No tracking, no third-party code.</li><li>No data sale. There is no data to sell.</li></ul>
<h2>Children</h2><p>Children cannot chat, share photos, or follow links out. Reports and settings sit behind a grown-up question. If a future version adds accounts or syncing, it will ask a parent for verifiable consent first, in line with COPPA, GDPR and India's DPDP Act.</p>
<h2>Your control</h2><p>Open Grown-ups, then Settings, and choose "Delete all data on this device" at any time. Clearing the browser's site data does the same.</p>
<h2>Changes</h2><p>If this policy ever changes, the new version will say so at the top and explain what is different before anything new is switched on.</p></main></body></html>'''
open('/home/claude/site/privacy.html','w',encoding='utf-8').write(PRIV)
import re as _r
txt=_r.sub(r'<style>.*?</style>','',PRIV,flags=_r.S);txt=_r.sub(r'<[^>]+>',' ',txt);print('privacy words',len(txt.split()),'index bytes',len(page))
