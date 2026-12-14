/* ===== 00g-data-v7.js : theatre episodes, movement breaks, routines, kind and brave cards, big-kid lines. All original. ===== */
const THEATRE=[
 {id:'hic',e:'😮‍💨',t:"Ginny's Hiccup Day",tag:'counting to 5',sc:[
  {bg:'meadow',who:['ginny'],props:['🌻','🌻','🦋'],mv:'hop',line:'It was a sunny morning. Ginny the baby dragon went for a walk.'},
  {bg:'meadow',who:['ginny'],props:['💨'],mv:'jolt',line:'Hic! Ginny got the hiccups. That is one hiccup.'},
  {bg:'meadow',who:['ginny','hoot'],props:['💨','💨'],mv:'jolt',line:'Hic, hic! Hoot the owl came by. That is two hiccups.'},
  {bg:'meadow',who:['ginny','fenn'],props:['💧','💨'],mv:'jolt',line:'Hic, hic, hic! Fenn the fox said, "Sip some water." That is three hiccups.'},
  {bg:'meadow',who:['ginny','tilly'],props:['🌬️'],mv:'sway',line:'Hic, hic, hic, hic! Tilly said, "Breathe in slowly. Breathe out slowly." That is four hiccups.'},
  {bg:'meadow',who:['ginny','mira'],props:['🎵','🎶'],mv:'sway',line:'Ginny breathed in, and out. Mira hummed a gentle song.'},
  {bg:'meadow',who:['ginny'],props:['✨'],mv:'jolt',line:'Hic... that was five hiccups. And then... no more hiccups!'},
  {bg:'meadow',who:['ginny','hoot','fenn','tilly','mira'],props:['🌈','✨'],mv:'hop',line:'Ginny smiled. Slow breaths helped, and friends helped too. The end.'}]},
 {id:'zlight',e:'✨',t:"Zip's Little Light",tag:'kindness',sc:[
  {bg:'night',who:['zip'],props:['🌙','⭐'],mv:'float',line:'It was night in the meadow. Zip the firefly was ready to glow.'},
  {bg:'night',who:['zip'],props:['✨'],mv:'glow',line:'But Zip had a very small light. It was only one tiny glow.'},
  {bg:'night',who:['zip'],props:['💭'],mv:'sway',line:'Zip felt shy. "Other fireflies glow brighter," he said.'},
  {bg:'night',who:['zip','tilly'],props:['🌿'],mv:'sway',line:'Tilly the turtle said, "A small light is good for small paths."'},
  {bg:'night',who:['zip'],props:['🐞','🍃'],mv:'sway',line:'Then they heard a tiny voice. A baby ladybird could not find her leaf.'},
  {bg:'night',who:['zip'],props:['🐞','🍃','✨'],mv:'glow',line:'Zip flew close. His little light shone on the leaf. The ladybird got home.'},
  {bg:'night',who:['zip','tilly'],props:['🐞','🐞','🐞'],mv:'hop',line:'"Thank you, Zip!" said the ladybird. Her friends came out and cheered.'},
  {bg:'night',who:['zip'],props:['✨','⭐','🌙'],mv:'glow',line:'Zip glowed warm and happy. A little light can do a big job. The end.'}]},
 {id:'mrain',e:'🌧️',t:"Mira's Rainy Picnic",tag:'sharing',sc:[
  {bg:'day',who:['mira'],props:['🍎','🧺'],mv:'hop',line:'Mira the mouse planned a picnic. She packed one big apple.'},
  {bg:'rain',who:['mira'],props:['☁️','🍎'],mv:'sway',line:'Then the rain came, pitter-patter, pitter-patter!'},
  {bg:'rain',who:['mira','fenn'],props:['🍃','🍎'],mv:'jolt',line:'Mira hid under a big leaf. Fenn the fox ran in, all wet.'},
  {bg:'rain',who:['mira','fenn'],props:['🍃','💭'],mv:'sway',line:'"I have no snack," said Fenn. His tummy rumbled.'},
  {bg:'rain',who:['mira','fenn'],props:['🍎','🔪'],mv:'hop',line:'Mira cut the apple in two halves. One half for Fenn, one half for Mira.'},
  {bg:'rain',who:['mira','fenn','hoot'],props:['🍃','🍎'],mv:'jolt',line:'Then Hoot came by, with wet feathers. "Come in!" said Mira and Fenn.'},
  {bg:'rain',who:['mira','fenn','hoot'],props:['🍎','🎵'],mv:'sway',line:'They shared the apple in three small pieces, and the rain sang a song.'},
  {bg:'day',who:['mira','fenn','hoot'],props:['🌈','☀️'],mv:'hop',line:'The rain stopped. A rainbow shone. Sharing made a rainy day sunny. The end.'}]}];
THEATRE.forEach(e=>e.sc.forEach((s,i)=>{SPECIAL['th_'+e.id+'_'+i]=s.line;}));
const MOVES=[
 {id:'wake',e:'⬆️',n:'Wake-up stretch',st:[['🌳','reach','Reach up high like a tall tree.'],['↔️','sway','Reach to the left. Now reach to the right.'],['🦶','bow','Touch your toes. Slowly, slowly.'],['⚙️','spin','Roll your shoulders like little wheels.'],['🙌','shake','Shake out your hands and feet.'],['🌬️','breath','Take one big breath in, and let it out.']]},
 {id:'yoga',e:'🐱',n:'Animal yoga',st:[['🐱','bow','Cat. Round your back, like a sleepy cat.'],['🐄','reach','Cow. Lift your head up and let your tummy go soft.'],['🌲','sway','Tree. Stand on one foot. Wobbles are okay!'],['🐸','hop','Frog. Crouch low, and hop, hop, hop.'],['🦋','shake','Butterfly. Flap your arms like soft wings.'],['🌬️','breath','Sit down and breathe slowly.']]},
 {id:'dino',e:'🦖',n:'Dino dance',st:[['🦖','stomp','Stomp like a big dinosaur. Stomp, stomp, stomp!'],['↔️','sway','Swing your long tail from side to side.'],['🤏','shake','Tiny arms! Wiggle them fast.'],['🤫','tiptoe','Tiptoe like a quiet dinosaur.'],['🗣️','reach','Roar softly. Raaar!'],['🗿','breath','Freeze like a statue. Then breathe.']]},
 {id:'dragon',e:'🐉',n:"Ginny's dragon moves",st:[['🪽','shake','Flap your wings. Slow, slow, fast!'],['🌀','spin','Fly in a big circle. Wheee!'],['🦶','tiptoe','Land softly on your tiptoes.'],['🔥','breath','Breathe in. Puff out warm dragon air.'],['🥚','bow','Curl up small like a sleepy dragon.'],['😊','reach','Stretch out wide and smile.']]},
 {id:'wiggle',e:'🎉',n:'Wiggle and shake',st:[['🙌','shake','Shake your hands. Shake, shake, shake!'],['💃','sway','Wiggle your hips. Wiggle, wiggle.'],['🐰','hop','Jump like a bunny. Hop, hop, hop!'],['🌀','spin','Turn slowly around one time.'],['👏','clap','Clap three times. One, two, three!'],['🌬️','breath','Rest, and breathe in and out.']]}];
MOVES.forEach(m=>m.st.forEach((s,i)=>{SPECIAL['mv_'+m.id+'_'+i]=s[2];}));
Object.assign(SPECIAL,{mv_intro:'Make a little space around you. Move in a way that feels good. You can stop any time.',mv_end:'Great moving! Your body feels awake.',th_end:'The end! Would you like to watch again?'});
const RTN_LIB=[['wake','⏰','Wake up and stretch'],['teeth','🪥','Brush my teeth'],['face','🫧','Wash my face'],['dress','👕','Get dressed'],['breakfast','🥣','Eat breakfast'],['bag','🎒','Pack my bag'],['shoes','👟','Put on my shoes'],['hair','🪮','Brush my hair'],['water','💧','Drink some water'],['tidy','🧸','Tidy my toys'],['bath','🛁','Have a bath'],['pjs','🌙','Put on my pajamas'],['story','📖','Read a story'],['hug','🤗','Give a hug'],['lights','💡','Lights out'],['hands','🧼','Wash my hands'],['plate','🍽️','Put my plate in the sink'],['shower','🚿','Have a shower']];
const RTN_DEF={morning:['wake','teeth','face','dress','breakfast','bag'],bedtime:['tidy','bath','pjs','teeth','story','hug']};
RTN_LIB.forEach(r=>{SPECIAL['rtn_'+r[0]]=r[2]+'!';});
Object.assign(SPECIAL,{rtn_intro:'Let us do it together, one step at a time.',rtn_step:'Well done!',rtn_morning_done:'All done! You are ready for a great day.',rtn_bedtime_done:'All done! Sleep well, and sweet dreams.'});
const ACTS={kind:['Say thank you to someone today.','Share a toy or a snack with a friend.','Help a grown-up tidy up.','Give someone a gentle hug.','Draw a picture for someone you love.','Say something nice to a friend.','Water a plant.','Help to set the table.','Let someone else go first.','Smile at someone and say hello.','Wave or call a grandparent.','Help a younger child with something.'],
 brave:['Try one new food. Just one small bite!','Say hello to someone new, with a grown-up nearby.','Ask for help when something is hard.','Tell a grown-up how you feel.','Try again after a mistake.','Say sorry and give a hug.','Take three deep breaths before something that feels scary.','Wave to a neighbour.','Speak up politely when you want something.','Try a new game with new friends.','Put your hand up to answer a question.','If something feels wrong, tell a grown-up you trust.']};
Object.keys(ACTS).forEach(k=>ACTS[k].forEach((l,i)=>{SPECIAL['ac_'+k[0]+'_'+i]=l;}));
Object.assign(SPECIAL,{ac_done_k:'That was kind! The world is a little warmer now.',ac_done_b:'That was brave! I am so proud of you.',ac_swap:'Here is another idea.',ac_intro:'Here is something kind or brave you can try today.'});
Object.assign(SPECIAL,{pr_intro:'Pick a world and show me what you know! There is no wrong answer.',pr_up:'Wow, you already know a lot! I moved you up.',pr_same:'Thank you for showing me! We will start right where you are.'});
const GREETS_BIG=['What shall we explore today?','Ready for a challenge?','Pick a world, explorer!','Let us see what you can do!'];
const PRAISE_BIG=['Nice one!','Sharp thinking!','Nailed it!','Well done!','Exactly!','Smart!','Great work!','You got it!'];
const BIG_NAMES={'Help Ginny':'Coach Ginny','Stories':'Story vault',"Ginny's home":'Base camp','Bedtime':'Wind down','My road':'Journey','Play Corner':'Arcade corner'};
