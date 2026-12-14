/* ===== 00h-data-v8.js : v9 content. Vocabulary words per story, a movement for every sound, seasons, weather, welcome and stop lines. All original. ===== */
/* word stem, picture, a child-sized meaning (one short sentence) */
const VOCAB={
 balloon:[['whoosh','💨','Whoosh is the sound of something moving fast.'],['string','🧵','A string is a thin rope you can hold.'],['float','🎈','To float is to drift softly in the air.']],
 moon:[['petal','🌸','Petals are the soft coloured parts of a flower.'],['sleepy','😴','Sleepy means ready to go to bed.'],['close','🤲','To close means to shut something gently.']],
 pip:[['pond','🏞️','A pond is a small, still pool of water.'],['splash','💦','A splash is water jumping up and out.'],['log','🪵','A log is a thick piece of tree.']],
 seed:[['shoot','🌱','A shoot is a baby plant pushing up from the soil.'],['soil','🟤','Soil is the soft earth where plants grow.'],['sunflower','🌻','A sunflower is a tall flower with a big yellow face.']],
 picnic:[['picnic','🧺','A picnic is a meal you eat outside on a blanket.'],['blanket','🛏️','A blanket is a soft cover to sit or sleep on.'],['spoiled','😟','Spoiled means something got ruined.']],
 mitten:[['mitten','🧤','A mitten keeps your hand warm in the cold.'],['baker','🧑‍🍳','A baker makes bread and cakes.'],['postman','📬','A postman brings letters to our homes.']],
 stars:[['twinkle','✨','To twinkle is to shine with a tiny flicker.'],['slowly','🐢','Slowly means not fast, one gentle step at a time.'],['yawn','🥱','A yawn is a big open-mouth breath when you are sleepy.']],
 zed:[['flour','🌾','Flour is a soft powder used to make bread and cakes.'],['broom','🧹','A broom is for sweeping the floor.'],['careful','🤲','Careful means slow and gentle so nothing breaks.']],
 boat:[['harbour','⚓','A harbour is a safe place where boats rest.'],['lantern','🏮','A lantern is a lamp you can carry.'],['brave','🦁','Brave means doing something even when you feel scared.']],
 owl:[['quiet','🤫','Quiet means with very little sound.'],['darkness','🌑','Darkness is when there is no light.'],['gentle','🪶','Gentle means soft and kind.']],
 sand:[['sandcastle','🏰','A sandcastle is a little castle built from wet sand.'],['tower','🗼','A tower is a tall, thin building.'],['argu','🗣️','To argue is to say, no, mine is better.']],
 tillyrace:[['turtle','🐢','A turtle is a slow animal with a shell on its back.'],['firefly','🪲','A firefly is a little bug that glows at night.'],['chase','🏃','To chase is to run after someone.']],
 berries:[['berr','🫐','Berries are small, soft, sweet fruits.'],['basket','🧺','A basket holds things you carry.'],['sharing','🤝','Sharing means giving others a part of what you have.']],
 button:[['button','🔘','A button is a small round thing that holds a coat closed.'],['smile','😊','A smile is a happy curve on your face.'],['give','🎁','To give is to let someone have something.']],
 hootask:[['acorn','🌰','An acorn is a little nut from an oak tree.'],['heavy','🏋️','Heavy means hard to lift.'],['together','🫂','Together means with other people, not alone.']],
 zipglow:[['lamp','💡','A lamp is a light you can switch on.'],['glow','🌟','To glow is to shine softly.'],['bright','☀️','Bright means full of light.']],
 boast:[['leap','🐸','To leap is to jump high or far.'],['shallow','💧','Shallow water is not deep.'],['silly','🤪','Silly means funny and playful.']],
 moonpath:[['rustle','🍃','A rustle is the soft sound of leaves moving.'],['silver','🥈','Silver is a shiny grey-white colour.'],['scared','😨','Scared means afraid.']],
 rainbowbridge:[['rainbow','🌈','A rainbow has seven colours in an arch.'],['cross','🌉','To cross is to go from one side to the other.'],['valley','⛰️','A valley is low land between hills.']],
 skydragon:[['flap','🪽','To flap is to move wings up and down.'],['thump','💥','A thump is a dull, heavy sound.'],['higher','⬆️','Higher means farther up.']]};
const vwFind=(bid,raw)=>{const w=(raw||'').toLowerCase().replace(/[^a-z]/g,'');const l=VOCAB[bid]||[];return l.find(v=>w.startsWith(v[0])&&w.length<=v[0].length+4)||null;};
Object.entries(VOCAB).forEach(([b,l])=>l.forEach(v=>{SPECIAL['vw_'+b+'_'+v[0]]=v[2];}));
SPECIAL.vw_title='New words today.';
/* a movement for every sound */
const MOVEP={s:'Wiggle your arm like a snake. Sss!',a:'Take a big pretend bite of an apple. Aah!',t:'Stretch your arms up into a tent. Tuh, tuh!',i:'Tiptoe your fingers like a tiny insect. Ih!',p:'Puff your cheeks like a pig. Puh, puh!',n:'Cup your hands to make a nest. Nnn.',
 c:'Make cat paws and scratch the air. Kuh!',k:'Turn an invisible key. Kuh!',e:'Curl up small like an egg. Eh!',h:'Tip your pretend hat. Huh!',r:'Hop like a rabbit. Rrr!',m:'Rub your tummy and hum. Mmm!',d:'Pat your knees like a drum. Duh, duh!',
 g:'Make little goat horns with your fingers. Guh!',o:'Hold a round orange in both hands. Ah!',u:'Open an invisible umbrella over your head. Uh!',l:'Stretch like a lion and lick your lips. Lll!',f:'Swim your hand like a fish. Fff!',b:'Flap your arms like a bat. Buh!',
 ai:'Wiggle your fingers down like rain. Ay!',j:'Zoom your arms out like a jet. Juh!',oa:'Sway side to side like a boat. Oh!',ie:'Pretend to eat a pie. Eye!',ee:'Buzz your finger round like a bee. Ee!',or:'Pretend to eat with a fork. Or!',
 z:'Draw zig-zag stripes in the air. Zzz!',w:'Wiggle your fingers like a spider web. Wuh!',ng:'Twirl a pretend ring on your finger. Ng!',v:'Steer an invisible van. Vvv!',oo:'Scoop with a pretend spoon. Oo!',y:'Stretch your arms up to make a Y. Yuh!',
 x:'Cross your arms to make an X. Ks!',ch:'Pop pretend chips into your mouth. Ch!',sh:'Put a finger to your lips. Shhh!',th:'Give a big thumbs up. Thh!',qu:'Place a pretend crown on your head. Kwuh!',
 ou:'Make a fluffy cloud with your hands. Ow!',oi:'Flip an invisible coin. Oy!',ue:'Make a big blue circle with your arms. Oo!',er:'Creep like a tiger. Er!',ar:'Drive a pretend car. Ar!'};
Object.keys(MOVEP).forEach(g=>{SPECIAL['mp_'+g]=MOVEP[g];});
Object.assign(SPECIAL,{sc_intro:'Let us learn this sound three ways. Listen, move, and trace!',sc_listen:'Listen first.',sc_move:'Now move your body!',sc_trace:'Now draw it with your finger.',sc_done:'You learned that sound with your ears, your body and your fingers. Brilliant!'});
/* seasons: four-season north and south, and a tropical wet and dry year */
const SEASONS={
 spring:{n:'Spring',e:'🌸',amb:['🌸','🦋','🌱'],line:'It is spring! Flowers are waking up.'},
 summer:{n:'Summer',e:'☀️',amb:['☀️','🦋','🐝'],line:'It is summer! The sun is big and warm.'},
 autumn:{n:'Autumn',e:'🍂',amb:['🍂','🍁','🌰'],line:'It is autumn! Leaves are dancing down.'},
 winter:{n:'Winter',e:'❄️',amb:['❄️','⛄','🧣'],line:'It is winter! Time for warm scarves.'},
 wet:{n:'Rainy season',e:'🌧️',amb:['💧','🐸','🌈'],line:'It is the rainy season! Puddles are for splashing.'},
 hot:{n:'Hot season',e:'🌞',amb:['🌞','🍉','🦋'],line:'It is the hot season! Drink lots of water.'},
 cool:{n:'Cool season',e:'🍃',amb:['🍃','🪁','🌼'],line:'It is the cool season! A nice breeze is blowing.'}};
const seasonOf=(m,reg)=>{
 if(reg==='t')return m>=5&&m<=8?'wet':m>=2&&m<=4?'hot':m>=9&&m<=10?'cool':'cool';
 const n=m===11||m<=1?'winter':m<=4?'spring':m<=7?'summer':'autumn';
 if(reg==='s')return{winter:'summer',spring:'autumn',summer:'winter',autumn:'spring'}[n];return n;};
Object.entries(SEASONS).forEach(([k,s])=>{SPECIAL['season_'+k]=s.line;});
/* the weather a child sees out of the window. Tapped by the child. No location, no network. */
const WEATHER={
 sunny:{n:'Sunny',e:'☀️',amb:['☀️','🦋'],line:'Sunny! Let us find some shade and a cool drink.',book:null},
 rainy:{n:'Rainy',e:'🌧️',amb:['💧','💧','🌧️'],line:'Rainy! Splash splash. I know a story about a rainy day picnic.',book:'picnic'},
 cloudy:{n:'Cloudy',e:'☁️',amb:['☁️','☁️'],line:'Cloudy! The sky is wearing a big grey blanket.',book:null},
 windy:{n:'Windy',e:'💨',amb:['🍃','🪁','💨'],line:'Windy! Hold on to your hat. Whoosh!',book:'balloon'},
 snowy:{n:'Snowy',e:'❄️',amb:['❄️','❄️','⛄'],line:'Snowy! Brrr. I know a story about a lost mitten.',book:'mitten'}};
Object.entries(WEATHER).forEach(([k,w])=>{SPECIAL['wx_'+k]=w.line;});
Object.assign(SPECIAL,{sky_ask:'What is it like outside today? Look out of the window and tap!',sky_thanks:'Thank you for telling me!',
 wel_hand:'All set! Now pass me to your child. Hello! I am Ginny!',
 magic_intro:'Tap the sparkles! Pop them all!',magic_done:'You made magic! Let us go!',home_star:'Tap a star!',
 stop_title:'This is a good place to stop.',stop_say:'What a lovely time we had! My eyes are getting sleepy. Shall we rest now?',stop_bye:'See you soon. Sweet dreams!',stop_more:'Okay, one more little go!'});
