/* ===== 00b-data-worlds.js : eight more worlds, the age map, milestones, facts, seasons. Pure data. ===== */
Object.assign(WORLDS,{
 feel:{id:'feel',name:'Feelings Forest',emoji:'🌈',tag:'Feelings, kindness and staying safe',cls:'w-feel',costume:'flower',things:[],stickers:['🌈','🌸','🤗','💛','🦋','🌳','🐿️','🏡']},
 pond:{id:'pond',name:'Word Pond',emoji:'🦆',tag:'Blend sounds, catch sight words, read',cls:'w-pond',costume:'glasses',things:[],stickers:['🦆','🐟','🪷','💧','📚','🐸','🌊','⭐']},
 wonder:{id:'wonder',name:'Wonder World',emoji:'🔭',tag:'Animals, body, weather and space',cls:'w-wonder',costume:'goggles',things:[],stickers:['🔭','🦒','🌋','🪐','🦋','🐋','🌈','🧪']},
 tales:{id:'tales',name:'Story Steps',emoji:'📖',tag:'First, next, last and story questions',cls:'w-tales',costume:'wizard',things:[],stickers:['📖','🧙','🏰','🐉','🌙','🔑','👑','🪄']},
 bonds:{id:'bonds',name:'Cupcake Bonds',emoji:'🧁',tag:'Make 5, 10 and 20',cls:'w-bonds',costume:'chef',things:[],stickers:['🧁','🍰','🍩','🍪','🎂','🍓','🍒','🎀']},
 hop:{id:'hop',name:'Lily Hop Lake',emoji:'🐸',tag:'Skip counting and numbers to 100',cls:'w-hop',costume:'lily',things:[],stickers:['🐸','🪷','🦆','🐢','🦋','🌿','🐞','💦']},
 clock:{id:'clock',name:'Time Train',emoji:'🚂',tag:'Clocks, hours and train times',cls:'w-clock',costume:'conductor',things:[],stickers:['🚂','🕒','🚉','🎫','🌉','🚦','⏰','🏁']},
 market:{id:'market',name:'Money Market',emoji:'🛒',tag:'Coins, prices and change',cls:'w-market',costume:'straw',things:[],stickers:['🛒','🍎','🍌','🪙','🧺','🥕','🎈','🏪']}});
/* children see worlds in age order; the map is built from this order */
const ORDER=['garden','meadow','puzzle','little','feel','ocean','pond','wonder','space','tales','bonds','trail','bakery','hop','clock','market'];
ORDER.forEach(k=>{const w=WORLDS[k];delete WORLDS[k];WORLDS[k]=w;});
WIDS.length=0;ORDER.forEach(k=>WIDS.push(k));
Object.assign(LVMIN,{feel:0,pond:0,wonder:0,tales:0,bonds:0,hop:0,clock:0,market:0});
Object.assign(LVMAX,{feel:3,pond:3,wonder:3,tales:3,bonds:3,hop:3,clock:3,market:3});
/* ---- THE AGE MAP: one table decides which worlds a child sees. Bands: 0 = age 3, 1 = 4, 2 = 5, 3 = 6-7, 4 = 8 ---- */
Object.assign(MINBAND,{feel:0,pond:1,wonder:1,tales:2,bonds:2,hop:3,clock:3,market:3});
const MAXBAND={garden:4,meadow:4,puzzle:4,little:2,feel:3,ocean:4,pond:4,wonder:4,space:4,tales:4,bonds:4,trail:4,bakery:4,hop:4,clock:4,market:4};
{const S=[[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0],[1,0,0,0,0,0,0,0],[2,1,2,1,1,0,0,0],[3,2,3,2,2,1,1,1]]; /* feel,pond,wonder,tales,bonds,hop,clock,market */
 const K=['feel','pond','wonder','tales','bonds','hop','clock','market'];
 START.forEach((s,b)=>K.forEach((k,i)=>{s[k]=S[b][i];}));
 START[1].feel=0;START[3].feel=2;START[4].feel=3;}
Object.assign(FOCUS,{
 feel:['Naming feelings from faces','Kind actions for friends','Staying safe and healthy (hands, roads, strangers)','Understanding how others feel in a story'],
 pond:['Blending sounds into 3-letter words','Sight words (the, is, you...)','Finishing sentences with the right word','Reading a sentence and matching a picture'],
 wonder:['Body senses and familiar animals','Weather, plants and where food comes from','Space, habitats and what animals eat','How living things grow and what they need'],
 tales:['What happened first','What happened last','What happens next','Listening to a short story and answering questions'],
 bonds:['Pairs that make 5 (with pictures)','Pairs that make 10 (with pictures)','Pairs that make 10 (numbers only)','Pairs that make 20'],
 hop:['Skip counting by 2s','Skip counting by 5s and 10s','10 more, 10 less and the number after (to 100)','Counting back, tens and ones, counting by 10s to 100'],
 clock:["Reading o'clock times",'Reading half past times','Matching digital times to clock faces','Quarter past, quarter to and train journey times'],
 market:['Counting coins up to 10','Giving change from 10','Adding two prices and comparing prices','Giving change from 20 and adding prices to 20']});
FOCUS.meadow=['Matching letters','Letter sounds and first letters','Rhyming, small letters and the next letter','Missing letters in words','Spelling words'];
/* ---- learning path: what a child CAN DO at each level (child-friendly) ---- */
const MILE={
 garden:['count to 3 and spot the numbers','count to 5','count to 10','count to 20','skip count by 2s, 5s and 10s'],
 ocean:['add up to 3','add up to 5','add up to 10','add up to 20','add two-digit numbers'],
 space:['take away within 3','take away within 5','take away within 10','take away within 20','take away two-digit numbers'],
 trail:['','make equal groups','multiply up to 6 × 5','know the times tables'],
 bakery:['','share into halves and quarters','name thirds and sixths','compare fractions'],
 meadow:['match letters','match letters to sounds','find rhymes, small letters and the next letter','fill in missing letters','spell words'],
 puzzle:['spot patterns and shapes','finish long patterns and mosaics','read the clock and find the way','tell half past and count coins'],
 little:['know your colours','know animal sounds','match shadows'],
 feel:['name feelings','be kind to friends','stay safe and healthy','understand how others feel'],
 pond:['blend sounds into words','catch sight words','finish sentences','read a sentence and match the picture'],
 wonder:['know your body senses and animals','know weather and plants','know about space and animal homes','know how living things grow'],
 tales:['say what came first','say what came last','say what happens next','answer questions about a story'],
 bonds:['make 5','make 10','make 10 with numbers only','make 20'],
 hop:['skip count by 2s','skip count by 5s and 10s','find 10 more and 10 less','count back and use tens and ones to 100'],
 clock:["read o'clock times",'read half past times','match digital and clock times','read quarter past and plan train trips'],
 market:['count coins','give change from 10','add two prices','give change from 20']};
Object.assign(STORY,{
 feel:{intro:'Welcome to Feelings Forest! Every animal here has a feeling. Help me find ten gems by being kind and understanding feelings!',win:'The Forest Lantern is glowing! All the animals feel happy. Roar-some!'},
 pond:{intro:'Splash! The Pond Lantern is dark. Blend the sounds and catch the words to find ten gems!',win:'The Pond Lantern is shining! The ducks are quacking for joy. Roar-some!'},
 wonder:{intro:'Look at the stars! The Wonder Lantern needs ten gems. Let us find out about our wonderful world!',win:'The Wonder Lantern is sparkling! You know so much! Roar-some!'},
 tales:{intro:'Once upon a time, the Story Lantern went dark. Listen to my stories and help me light it!',win:'The Story Lantern is glowing! And they all lived happily ever after. Roar-some!'},
 bonds:{intro:'Mmm, cupcakes! The Cupcake Lantern needs ten gems. Help me ice the cupcakes and make the numbers just right!',win:'The Cupcake Lantern is sweet and bright! Roar-some!'},
 hop:{intro:'Boing! Hop with me over the lily pads. Count along to light the Lake Lantern!',win:'The Lake Lantern is shining! The frogs are dancing. Roar-some!'},
 clock:{intro:'All aboard! The Train Lantern is out. Read the clocks to keep the trains on time!',win:'The Train Lantern is bright! Toot toot! Roar-some!'},
 market:{intro:'Welcome to the market! The Market Lantern needs ten gems. Count coins and give change with me!',win:'The Market Lantern is shining! Everyone is shopping happily. Roar-some!'}});
Object.assign(CHALLENGES,{
 feel:['Make a happy face, a sad face and a surprised face. Can someone guess?','Do one kind thing for someone today.','Ask someone at home: how do you feel today?','Wash your hands and sing a little song while you do it.'],
 pond:['Say the sounds of a word slowly, like c-a-t, and then say it fast.','Find the word the on a box or a book.','Read a sign near your home with a grown-up.','Make a sentence with the word like.'],
 wonder:['Find 3 things that live in water.','Look at the sky. Is it sunny, cloudy or rainy?','Feel your heartbeat after jumping 10 times.','Plant a seed in a cup and give it water.'],
 tales:['Tell a story with a beginning, a middle and an end.','Tell what you did first, next and last this morning.','Ask someone to tell you a short story.','Draw three pictures of a story in order.'],
 bonds:['Hold up 10 fingers. Fold some down. How many are still up?','Put 10 toys in two groups. Make different groups!','Make 5 with your two hands in different ways.','Find two numbers that make 10.'],
 hop:['Hop and count by 2s across the room.','Count the steps of a staircase by 5s.','Count your fingers by 10s with a friend.','Make a number line with chalk and hop along it.'],
 clock:['Look at a clock at lunch time. What does it say?','Show 3 o\'clock with your arms like clock hands.','Ask a grown-up when bedtime is on the clock.','Find a clock with big numbers at home.'],
 market:['Play shop with toy money: buy and give change.','Find 3 coins and count them.','Which costs more: a sweet or a book? Ask at a real shop.','Save 5 coins in a jar and count them each day.']});
const DQ={garden:'How many plates are on the table? How many forks?',ocean:'If 3 more people join us, how many of us are there?',space:'We have 6 mangoes and eat 2. How many are left?',trail:'How many legs do 3 cats have in all?',bakery:'If we cut this roti in 4, what is one piece called?',
 meadow:'What letter does your name start with? Name something at the table that starts with it.',puzzle:'Look at the clock. What time is it right now?',little:'Can you find three red things in the room?',
 feel:'Ask: What made you feel happy today? What made you feel a bit sad?',pond:'Say the word we are eating, slowly, one sound at a time.',wonder:'What do you think plants need to grow?',tales:'Tell me what you did first, next and last today.',
 bonds:'I have 10 grapes. I give you some. How many do I still have?',hop:'Count the stairs by 2s as we walk up.',clock:'What time do we eat dinner? Can you show it on the clock?',market:'If a sweet costs 3 coins and I have 5, how much is left?'};
/* ---- voice lines for the new worlds ---- */
Object.assign(STEMS,{
 q_whichface:'Which face is',q_whichkind:'What kind thing can we do?',q_whatdo:'What do we do?',q_howfeel:'How does this friend feel?',
 q_whichpicture:'Which picture is it?',q_blendsay:'Listen. Put the sounds together.',q_catchword:'Catch the word',q_whatwordfits:'What word fits?',q_readmatch:'Read the sentence. Which picture matches?',
 q_whichfirst:'Which came first?',q_whichlast:'Which came last?',q_whatnext:'What happens next?',
 q_makeicing:'How many more cupcakes need icing to make',q_maketwenty:'How many more to make twenty?',q_missingpart:'What number is missing?',
 q_countbackby:'Count back by',q_tenmore:'What is ten more than',q_tenless:'What is ten less than',q_comesafter:'What number comes after',q_howmanytens:'How many tens are in',
 q_buys:'Ginny buys',q_coinsand:'coins, and',q_coinsalt:'coins. How much altogether?',q_for:'for',q_shepays:'coins. She pays',q_howchange:'coins. How much change?',q_whichmorecost:'Which costs more?',q_whichcheaper:'Which costs less?',q_totalprice:'How much altogether?',
 q_whichclock:'Which clock shows',q_trainleaves:'The train leaves at',q_ridetakes:'The ride takes',q_hours:'hours. What time does it arrive?',
 q_nextletter:'What letter comes next?',q_whichletterstart:'What letter does it start with?',q_mosaic:'Which tile finishes the mosaic?',q_watch:'Watch the pattern.'});
Object.assign(DIAG,{
 'face-mix':'Look at the mouth and the eyes. How does the face feel?','kind-skip':'Kind friends help, share and say nice things. Which one is kind?','safe-skip':'Let us think about staying safe. What would a grown-up say?',
 'blend-first':'Say each sound slowly, then push them together. Cuh, ah, tuh.','sight-look':'Look at the first letter, then the next one. Say the word slowly.','sent-fit':'Read the sentence again. Which word sounds right?',
 'order-skip':'Listen to the story again. What happened at the very start?','bond-over':'That is too many! Count the empty ones to see how many are left.','hop-step':'Count the hops. Every hop is the same size!','ten-step':'Ten more means the tens digit goes up by one.',
 'coin-mix':'Count each coin one by one. Start with the biggest.','change-add':'Change is what comes back. Take the price away from the money.','clock-hours':'The short hand tells the hour. The long hand tells the minutes.',
 'letter-next':'Say the alphabet song quietly. What comes after?','mosaic-rule':'Look along the row and the column. What colour comes next?','fact-miss':'Hmm! Let us think about it again.'});
Object.assign(ERRLAB,{
 'face-mix':'Reading feelings on faces','kind-skip':'Choosing kind actions','safe-skip':'Safety and healthy habits','blend-first':'Blending sounds into words','sight-look':'Recognising sight words','sent-fit':'Choosing the word that fits a sentence',
 'order-skip':'Putting story events in order','bond-over':'Number bonds (how many more)','hop-step':'Skip-count step size','ten-step':'Ten more and ten less','coin-mix':'Counting coins','change-add':'Working out change','clock-hours':'Hour and minute hands',
 'letter-next':'The order of the alphabet','mosaic-rule':'Spotting rules in mosaics','fact-miss':'Facts about the world'});
Object.assign(SPECIAL,{mission_intro:'Here is your mission for today! It is short and fun.',mission_done:'Mission complete! You are amazing!',calm_intro:'Let us breathe together, nice and slow.',calm_in:'Breathe in.',calm_out:'And breathe out.',calm_done:'Well done. Sweet dreams.',night_greet:'Yaaawn! It is getting late. Shall we do something calm?'});
/* ---- songs (original words) ---- */
Object.assign(SONGS,{
 abc:{title:'Alphabet Hop',emoji:'🔤',bpm:92,lines:['A B C D E F G','H I J K L M N','O P Q R S T','U V W X Y Z','Now I know my ABC','Sing along with me!']},
 days:{title:'Seven Sunny Days',emoji:'📅',bpm:96,lines:['Monday, Monday, sun is up','Tuesday, Tuesday, hop and play','Wednesday, Wednesday, in the middle','Thursday, Thursday, skip and sing','Friday, Friday, nearly there','Saturday, Sunday, rest and play']},
 colours:{title:'Rainbow Roar',emoji:'🌈',bpm:88,lines:['Red like an apple','Orange like a sun','Yellow like a banana','Green like a leaf','Blue like the sky','Purple like a grape']},
 breathe:{title:'Little Dragon Breaths',emoji:'🌙',bpm:60,lines:['Breathe in slowly','Hold it gently','Breathe out softly','Wiggle my fingers','Wiggle my toes','Sleepy dragon, goodnight']}});
/* ---- wardrobe: costume -> the world that unlocks it (earned by finding a gem there, never bought) ---- */
const COSTUMES=[['crown','garden','Crown','👑'],['bow','meadow','Bow','🎀'],['cap','puzzle','Cap','🧢'],['scarf','little','Scarf','🧣'],['flower','feel','Flowers','🌸'],['snorkel','ocean','Snorkel','🤿'],['glasses','pond','Glasses','👓'],['goggles','wonder','Goggles','🥽'],
 ['helmet','space','Space helmet','👨‍🚀'],['wizard','tales','Wizard hat','🧙'],['chef','bakery','Chef hat','👨‍🍳'],['explorer','trail','Explorer hat','🧭'],['lily','hop','Lily hat','🪷'],['conductor','clock','Train cap','🚂'],['straw','market','Straw hat','👒'],['nightcap','','Sleepy cap','🌙']];
/* ---- seasons: the grown-up chooses a celebration (dates differ every year), or Auto uses gentle generic seasons ---- */
const FESTS={
 lights:{n:'Festival of lights',e:['🪔','✨','🎆'],g:'Happy festival of lights!'},spring:{n:'Spring',e:['🌸','🌿','🦋'],g:'Happy spring!'},winter:{n:'Winter sparkle',e:['❄️','⭐','✨'],g:'Happy winter days!'},
 diwali:{n:'Diwali',e:['🪔','✨','🎆'],g:'Happy Diwali!'},ugadi:{n:'Ugadi',e:['🌿','🥭','🌸'],g:'Happy Ugadi!'},pongal:{n:'Pongal',e:['🌾','☀️','🍚'],g:'Happy Pongal!'},holi:{n:'Holi',e:['🎨','💛','💜'],g:'Happy Holi!'},
 eid:{n:'Eid',e:['🌙','⭐','✨'],g:'Eid Mubarak!'},christmas:{n:'Christmas',e:['🎄','⭐','❄️'],g:'Merry Christmas!'},newyear:{n:'New Year',e:['🎆','🎉','✨'],g:'Happy New Year!'}};
const SEASON_AUTO=(m,d)=>{const v=m*100+d;return (v>=1015&&v<=1120)?'lights':(v>=310&&v<=420)?'spring':(v>=1215||v<=105)?'winter':null;};
/* ---- facts for Wonder World: [question, answer, wrong, wrong, fact Ginny says] ---- */
const WONDER=[
 [ /* level 0 */
  ['Which one do we see with?','👀','👂','👃','We see with our eyes.'],['Which one do we hear with?','👂','👀','👄','We hear with our ears.'],['Which one do we smell with?','👃','👂','🦶','We smell with our nose.'],
  ['Which animal can fly?','🐦','🐘','🐢','Birds can fly with their wings.'],['Which animal lives in water?','🐟','🐶','🐄','Fish live in water.'],['Which animal gives us milk?','🐄','🐔','🐍','Cows give us milk.'],
  ['Which one is a fruit?','🍎','🥕','🍞','An apple is a fruit.'],['What do we wear on our feet?','👟','🧢','🧤','We wear shoes on our feet.'],['Which one is hot?','🔥','❄️','🧊','Fire is hot. We stay away from it.'],
  ['Which one gives us light in the day?','☀️','🌙','☁️','The sun gives us light in the day.'],['What do we drink when we are thirsty?','💧','🍪','🧸','Water helps our body when we are thirsty.'],['Which one has wheels?','🚗','🏠','🌳','A car has wheels.']],
 [ /* level 1 */
  ['What keeps us dry in the rain?','☂️','🕶️','🩴','An umbrella keeps us dry in the rain.'],['Which one grows from a seed?','🌱','🪨','🧸','Plants grow from seeds.'],['What do plants need to grow?','💧','🍫','🧸','Plants need water and sunlight to grow.'],
  ['Which one is cold?','❄️','☀️','🔥','Snow and ice are cold.'],['Which animal lays eggs?','🐔','🐄','🐕','Hens lay eggs.'],['Which one grows under the ground?','🥕','🍎','🍌','Carrots grow under the ground.'],
  ['What do bees make?','🍯','🥛','🍞','Bees make honey.'],['Which one can we see after rain and sunshine?','🌈','🌙','⭐','A rainbow can appear when the sun shines while it rains.'],['What moves leaves and kites?','💨','🌈','🪨','Wind moves leaves and kites.'],
  ['Which animal has a long trunk?','🐘','🦒','🐢','Elephants use their trunk like a hand.'],['Which animal has a very long neck?','🦒','🐘','🐢','Giraffes have long necks to reach tall trees.'],['What do we taste with?','👅','👂','👀','We taste with our tongue.']],
 [ /* level 2 */
  ['Which one shines in the sky at night?','🌙','☀️','☁️','The Moon shines at night. It reflects light from the Sun.'],['Which planet do we live on?','🌍','🪐','☀️','Earth is our home planet.'],['Which one is a star?','☀️','🌍','🌙','The Sun is a star. It is very big and very hot.'],
  ['Which animal lives in a desert?','🐪','🐧','🐠','Camels can live in deserts.'],['Which animal lives in a very cold place?','🐧','🐪','🐘','Penguins live in cold places.'],['Which animal eats only plants?','🐄','🦁','🐊','Cows eat grass. They only eat plants.'],
  ['Which animal eats meat?','🦁','🐇','🐄','Lions eat meat.'],['Which one starts as a caterpillar?','🦋','🐦','🐟','A caterpillar turns into a butterfly.'],['What do bees visit for nectar?','🌸','🪨','🚗','Bees drink nectar from flowers.'],
  ['What helps us see far away in the sky?','🔭','🔬','🔦','A telescope helps us see far away.'],['What flies into space?','🚀','🚲','⛵','Rockets fly into space.'],['Which one makes our bones strong?','🥛','🍬','🍟','Milk has calcium, which helps our bones.']],
 [ /* level 3 */
  ['What do all living things need?','💧','🧸','🪨','Plants, animals and people all need water.'],['Which animal sleeps through much of the winter?','🐻','🐕','🐟','Some bears sleep for much of the winter.'],['What makes the air we need to breathe?','🌳','🪨','🚗','Plants make oxygen, the air we breathe.'],
  ['Which part of the body pumps blood?','❤️','🧠','🦴','Our heart pumps blood around our body.'],['Which part of the body helps us think?','🧠','🦷','🦵','Our brain helps us think.'],['What helps us chew food?','🦷','👃','👂','Our teeth chew our food.'],
  ['What happens to ice when it gets warm?','💧','🧊','🌈','Ice melts into water when it gets warm.'],['Which animal is a mammal?','🐬','🐟','🐙','Dolphins are mammals. They breathe air.'],['Which one is an insect?','🐜','🐍','🐟','Ants are insects. They have six legs.'],
  ['Which animal spins a web?','🕷️','🐦','🐟','Spiders spin webs.'],['What do we call a baby hen?','🐥','🐕','🐮','A baby hen is called a chick.'],['Which gives us light at night in our home?','💡','🪨','🧸','A lamp gives us light at night.']]];
/* ---- feelings, kindness, safety ---- */
const FEELS=[['😊','happy'],['😢','sad'],['😠','angry'],['😴','sleepy'],['😮','surprised'],['😨','scared'],['🥰','loved']];
const KIND=[
 ['Mia is sad. She dropped her ice cream.',['🤗','give a hug'],[['🙈','look away'],['😠','shout']]],['Sam has no one to play with.',['👋','say come and play'],[['🙈','walk away'],['😝','tease him']]],
 ['A friend fell down and is crying.',['🙋','help them up'],[['😂','laugh'],['🏃','run away']]],['You have two cookies. Your friend has none.',['🍪','share one'],[['🙈','hide them'],['😋','eat both']]],
 ['A new child comes to your class.',['👋','say hello'],[['🙈','ignore them'],['😠','push them']]],['Your baby sister is crying.',['🧸','give her a toy'],[['😠','shout'],['🙉','cover your ears']]],
 ['Grandma needs help carrying bags.',['💪','help carry'],[['📱','keep playing'],['🙈','look away']]],['Your friend says sorry to you.',['🤝','say it is okay'],[['😠','stay angry'],['🙈','turn away']]]];
const LIFE=[
 ['Before we eat, what do we do?',['🧼','wash our hands'],[['🏃','run around'],['😴','go to sleep']]],['We cross the road. What do we do?',['👀','look both ways'],[['🏃','run fast'],['🙈','close our eyes']]],
 ['The stove is hot. What do we do?',['🙅','stay away'],[['🤚','touch it'],['😋','taste it']]],['What keeps our teeth clean?',['🪥','a toothbrush'],[['🍬','sweets'],['🍫','chocolate']]],
 ['It is dark and bedtime. What do we do?',['😴','go to sleep'],[['🏃','run outside'],['📺','watch TV all night']]],['A stranger offers us sweets. What do we do?',['🧑‍🤝‍🧑','tell a grown-up'],[['🍬','take them'],['🚶','go with them']]],
 ['We feel hot and thirsty. What do we do?',['💧','drink water'],[['🔥','sit by a fire'],['🧸','keep quiet']]],['We finish playing. What about the toys?',['🧸','put them away'],[['🗑️','leave them on the floor'],['🏃','run away']]],
 ['It is raining. What do we take outside?',['☂️','an umbrella'],[['🕶️','sunglasses'],['🩴','sandals']]]];
const FSIT=[['Mia lost her favourite toy.','😢','sad'],['Sam won the race!','😊','happy'],['Leo heard a loud bang in the night.','😨','scared'],['Ava got a big surprise gift.','😮','surprised'],
 ['Nina was very tired after playing.','😴','sleepy'],['Raj hugged his mum.','🥰','loved'],['Someone took Tom\'s toy without asking.','😠','angry'],['Mina cannot find her mum in the shop.','😨','scared']];
/* ---- reading: blends, sight words, sentences ---- */
const BLEND=[['cat','🐱'],['dog','🐶'],['sun','☀️'],['bus','🚌'],['hat','🎩'],['pig','🐷'],['bed','🛏️'],['cup','☕'],['fox','🦊'],['bat','🦇'],['bug','🐛'],['log','🪵'],['web','🕸️'],['pen','🖊️'],['hen','🐔']];
const SIGHT=['I','a','the','is','to','and','you','it','we','my','me','he','she','see','can','go','up','no','like','look','play','said','run','big'];
const FILL=[['I can ___ a red hat.','see',['the','is']],['The cat ___ on the mat.','sat',['red','and']],['We ___ to the park.','go',['is','big']],['She has a big ___.','pig',['to','up']],['The sun is ___.','hot',['sit','cat']],
 ['I like ___ play.','to',['up','red']],['A frog can ___.','jump',['blue','the']],['Look at ___ big moon!','the',['run','is']],['The dog ___ fast.','runs',['red','to']],['My mum ___ me.','hugs',['the','blue']]];
const READP=[['The dog can run.','🐶'],['The fish is in the pond.','🐟'],['It is a hot sun.','☀️'],['I see a big bus.','🚌'],['A pig is in the mud.','🐷'],['The moon is up.','🌙'],['I eat a red apple.','🍎'],['It is a little bug.','🐛'],['A frog can jump.','🐸'],['The cow says moo.','🐮']];
/* ---- stories ---- */
const SEQS=[['🌱','🌿','🌻','First a seed, then a sprout, then a flower.'],['🥚','🐣','🐔','First an egg, then a chick, then a hen.'],['☁️','🌧️','🌈','First clouds, then rain, then a rainbow.'],['🥣','🔥','🎂','First we mix, then we bake, then we eat cake.'],
 ['🌅','☀️','🌙','First sunrise, then the bright sun, then the moon.'],['🧦','👟','🏃','First socks, then shoes, then we run.'],['🛏️','🪥','🏫','First we wake up, then brush our teeth, then go to school.'],['🍦','☀️','💧','First an ice cream, then the hot sun, then it melts.'],['🌳','🍎','🧺','First a tree, then apples, then a full basket.']];
const COMP=[
 ['Mia has a red kite. The wind is strong. The kite flies up high.','What does Mia have?','🪁','🚲','🎈'],['Sam has a dog named Max. Max likes to run in the park.','Who likes to run in the park?','🐶','🐱','🐟'],
 ['It is raining. Leo takes his umbrella to school.','What does Leo take?','☂️','🧢','🧤'],['Ava plants a seed. She gives it water. After many days, a flower grows.','What grows?','🌻','🍎','🐟'],
 ['A little frog sits on a lily pad. It jumps into the pond.','Who jumps into the pond?','🐸','🐟','🦆'],['Nina has two cookies. She gives one to her friend.','How many cookies does Nina have now?','1','2','3'],
 ['The moon is bright. The owl hoots in the tree.','What hoots?','🦉','🐸','🐶'],['Raj and his dad bake a cake. It smells so good!','What do they bake?','🎂','🍕','🍪'],
 ['The bus is yellow. It takes children to school.','What colour is the bus?','🟡','🔴','🔵'],['Zara has a big red balloon. The wind takes it away.','What did the wind take?','🎈','⚽','👟'],
 ['The sun is hot. Ben drinks cold water.','What does Ben drink?','💧','🥛','🧃'],['Priya sees three birds in a tree. Then two more birds come.','How many birds are there now?','5','4','6']];
const ITEMS=[['🍎','apple'],['🍌','banana'],['🍪','cookie'],['🧁','cupcake'],['🍦','ice cream'],['🎈','balloon'],['🖍️','crayon'],['🧸','teddy'],['⚽','ball'],['📒','book']];
