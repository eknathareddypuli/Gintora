/* ===== 00c-data-v3.js : four more worlds (Phonics Path, Helpers' Town, Explorer Camp, Number Tower), storybooks, growth stages, home items. Pure data. ===== */
Object.assign(WORLDS,{
 phonics:{id:'phonics',name:'Phonics Path',emoji:'🔊',tag:'Letter sounds, blending and reading',cls:'w-phonics',costume:'phones',things:[],stickers:['🔊','🐍','🐱','🚢','🌧️','🐑','🚗','🎤']},
 life:{id:'life',name:"Helpers' Town",emoji:'🏘️',tag:'Safety, health, kindness and money sense',cls:'w-life',costume:'badge',things:[],stickers:['🏘️','🚒','🧼','🤝','🐷','🚦','🌳','⭐']},
 explore:{id:'explore',name:'Explorer Camp',emoji:'🔬',tag:'Animals, space, weather, body and Earth',cls:'w-explore',costume:'binoc',things:[],stickers:['🔬','🐘','🪐','⛈️','🫀','🌱','⚙️','🌍']},
 tower:{id:'tower',name:'Number Tower',emoji:'🗼',tag:'Compare, place value, doubles and rounding',cls:'w-tower',costume:'hardhat',things:[],stickers:['🗼','🔢','🧱','🏗️','🥇','🎯','🧮','⭐']}});
{const ORD=['garden','meadow','puzzle','little','feel','ocean','phonics','life','pond','wonder','space','tales','bonds','tower','explore','trail','bakery','hop','clock','market'];
 ORD.forEach(k=>{const w=WORLDS[k];delete WORLDS[k];WORLDS[k]=w;});
 WIDS.length=0;ORD.forEach(k=>WIDS.push(k));}
Object.assign(LVMIN,{phonics:0,life:0,explore:0,tower:0});
Object.assign(LVMAX,{phonics:4,life:3,explore:3,tower:4});
Object.assign(MINBAND,{phonics:1,life:1,explore:2,tower:2});
Object.assign(MAXBAND,{phonics:4,life:4,explore:4,tower:4});
{const S={phonics:[0,0,1,2,3],life:[0,0,0,1,2],explore:[0,0,0,1,2],tower:[0,0,0,2,3]};
 START.forEach((s,b)=>Object.keys(S).forEach(k=>{s[k]=S[k][b];}));}
Object.assign(FOCUS,{
 phonics:['First sounds: s a t i p n','Sounds c k e h r m d g o u l f b, and blending','Vowel pairs ai oa ie ee or, and reading words','Digraphs ch sh th ng qu, and reading words','Sounds ou oi ue er ar, and reading sentences'],
 life:['Washing, road safety, sharing and asking for help','Staying safe with strangers, kindness and healthy choices','Body safety, online safety, saving and looking after others','Online choices, money needs and wants, peer pressure and feelings'],
 explore:['Familiar animals, weather and what things are for','Body parts, plants, space and how things help us','Mammals, planets, clouds, magnets and the equator','Gravity, photosynthesis, levers, layers of Earth and the oceans'],
 tower:['Comparing numbers to 10, one more and one less','Comparing and ordering numbers to 20, between and before','Tens and ones in 2-digit numbers, doubles and odd or even','Halves, doubles, rounding to 10 and expanded form','Hundreds, tens and ones, rounding to 100 and bigger doubles']});
Object.assign(MILE,{
 phonics:['say the sounds s a t i p n','say 18 letter sounds and blend words','read words with ai, oa, ie, ee and or','read words with ch, sh, th, ng and qu','read short sentences'],
 life:['stay clean, safe and kind','handle strangers and say sorry','keep your body and online life safe','make wise choices with friends, screens and money'],
 explore:['know animals, weather and tools','know your body, plants and the Moon','know mammals, planets and magnets','know gravity, food-making plants and Earth'],
 tower:['compare numbers to 10','compare and order numbers to 20','read tens and ones','double, halve and round','work with hundreds']});
Object.assign(STORY,{
 phonics:{intro:'Welcome to the Phonics Path! Every sound is a stepping stone. Listen, say it and find ten gems to light the lantern!',win:'The Phonics Lantern is glowing! You can read the sounds! Roar-some!'},
 life:{intro:"Welcome to Helpers' Town! Here we learn how to stay safe, healthy and kind. Find ten gems to light the lantern!",win:"The Helpers' Lantern is shining! You are a town helper! Roar-some!"},
 explore:{intro:'Explorer Camp! Put on your binoculars. Let us discover amazing facts about our world and find ten gems!',win:'The Explorer Lantern is bright! You are a great discoverer! Roar-some!'},
 tower:{intro:'Welcome to the Number Tower! Climb a floor with every gem. Ten gems light the lantern at the top!',win:'The Tower Lantern is shining at the top! You are a number builder! Roar-some!'}});
Object.assign(CHALLENGES,{
 phonics:['Find three things that start with the sound s.','Say the sounds in the word cat: c, a, t. Then say it fast!','Go on a sound hunt: what sound does your name start with?','Read a word on a sign or a box with a grown-up.'],
 life:['Practise washing hands for as long as it takes to sing a song.','Ask a grown-up: who are the people who help us stay safe?','Tell someone one thing that made you feel brave.','Make a plan with your family: what do we do if there is a fire alarm?'],
 explore:['Go outside and look for three living things.','Ask a grown-up to show you the Moon at night.','Plant a seed and give it water every day.','Draw your favourite animal and one fact about it.'],
 tower:['Pick two numbers on a car number plate. Which is bigger?','Roll two dice and double the number.','Find an odd and an even number on a clock.','Write your age in tens and ones.']});
Object.assign(DQ,{phonics:'Say the first sound of the food on your plate.',life:'What should we do if we feel unsafe? Who can we tell?',explore:'Why do you think the sky is dark at night?',tower:'Which number is bigger: the page of your book or your age?'});
Object.assign(STEMS,{
 q3_whichsound:'Which letters make this sound?',q3_startsound:'What sound does it start with?',q3_readword:'Read the word. Which picture is it?',q3_whichhas:'Which picture has this sound?',
 q3_biggerq:'Which number is bigger?',q3_smallerq:'Which number is smaller?',q3_biggest:'Which number is the biggest?',q3_smallest:'Which number is the smallest?',
 q3_onemore:'What is one more than',q3_oneless:'What is one less than',q3_between:'What number is between',q3_before:'What number comes before',q3_after:'What number comes after',
 q3_digit:'What is the value of the',q3_inn:'in',q3_evenodd:'Is this number even or odd?',q3_double:'What is double',q3_halfof:'What is half of',q3_round10:'Round to the nearest ten:',q3_round100:'Round to the nearest hundred:',q3_whatnumber:'What number is this?',q3_which:'Which one is it?'});
Object.assign(DIAG,{
 'cmp-flip':'Check the question again. Are we looking for the bigger or the smaller?','pv-digit':'That is just the digit. Look at the place: tens are worth ten each.','eo-flip':'Even numbers make pairs with none left over. Try pairing them up.',
 'dbl-add':'Double means two groups of the same number added together.','round-dir':'Look at the ones digit. Five or more rounds up. Less than five stays down.','near-step':'Count one step on the number line, no more.',
 'ph-sound':'Listen again. Say the sound slowly. What letters make it?','ph-blend':'Say each sound, then slide them together.'});
Object.assign(ERRLAB,{'cmp-flip':'Mixing up bigger and smaller','pv-digit':'Place value (digit versus its worth)','eo-flip':'Even and odd numbers','dbl-add':'Doubles and halves','round-dir':'Rounding to tens','near-step':'One more, one less','ph-sound':'Letter sounds (phonics)','ph-blend':'Blending sounds into words'});

/* ===================== PHONICS: a seven-unit programme ===================== */
const PUNITS=[
 {n:'Unit 1',g:['s','a','t','i','p','n']},
 {n:'Unit 2',g:['c','k','e','h','r','m','d']},
 {n:'Unit 3',g:['g','o','u','l','f','b']},
 {n:'Unit 4',g:['ai','j','oa','ie','ee','or']},
 {n:'Unit 5',g:['z','w','ng','v','oo','y']},
 {n:'Unit 6',g:['x','ch','sh','th','qu']},
 {n:'Unit 7',g:['ou','oi','ue','er','ar']}];
/* grapheme -> [sound for the voice, picture, keyword] */
const PG={
 s:['sss','🐍','snake'],a:['aah','🍎','apple'],t:['tuh','⛺','tent'],i:['ih','🐜','insect'],p:['puh','🐷','pig'],n:['nnn','🪺','nest'],
 c:['kuh','🐱','cat'],k:['kuh','🔑','key'],e:['eh','🥚','egg'],h:['huh','🎩','hat'],r:['rrr','🐰','rabbit'],m:['mmm','🌙','moon'],d:['duh','🐶','dog'],
 g:['guh','🐐','goat'],o:['ah','🍊','orange'],u:['uh','☂️','umbrella'],l:['lll','🦁','lion'],f:['fff','🐟','fish'],b:['buh','🦇','bat'],
 ai:['ay','🌧️','rain'],j:['juh','✈️','jet'],oa:['oh','⛵','boat'],ie:['eye','🥧','pie'],ee:['ee','🐝','bee'],or:['or','🍴','fork'],
 z:['zzz','🦓','zebra'],w:['wuh','🕸️','web'],ng:['ng','💍','ring'],v:['vvv','🚐','van'],oo:['oo','🥄','spoon'],y:['yuh','🍠','yam'],
 x:['ks','📦','box'],ch:['ch','🍟','chips'],sh:['shhh','🚢','ship'],th:['thh','👍','thumb'],qu:['kwuh','👑','queen'],
 ou:['ow','☁️','cloud'],oi:['oy','🪙','coin'],ue:['oo','🔵','blue'],er:['er','🐯','tiger'],ar:['ar','🚗','car']};
const PSND={};Object.keys(PG).forEach(g=>{PSND[g]=PG[g][0];});
const GUNIT={};PUNITS.forEach((u,i)=>u.g.forEach(g=>{GUNIT[g]=i;}));
const GAMBIG={c:'k',k:'c',oo:'ue',ue:'oo'};
/* decodable picture words: [word, picture, graphemes] */
const PWORDS=[
 ['ant','🐜',['a','n','t']],['pin','📌',['p','i','n']],['pan','🍳',['p','a','n']],['tin','🥫',['t','i','n']],['tap','🚰',['t','a','p']],['nap','😴',['n','a','p']],
 ['cat','🐱',['c','a','t']],['hat','🎩',['h','a','t']],['rat','🐀',['r','a','t']],['map','🗺️',['m','a','p']],['hen','🐔',['h','e','n']],['pen','🖊️',['p','e','n']],['net','🥅',['n','e','t']],['red','🟥',['r','e','d']],['ham','🍖',['h','a','m']],['cap','🧢',['c','a','p']],['kit','🧰',['k','i','t']],
 ['dog','🐶',['d','o','g']],['pig','🐷',['p','i','g']],['log','🪵',['l','o','g']],['bug','🐛',['b','u','g']],['sun','☀️',['s','u','n']],['bus','🚌',['b','u','s']],['cup','🥤',['c','u','p']],['bed','🛏️',['b','e','d']],['leg','🦵',['l','e','g']],['bat','🦇',['b','a','t']],['bag','👜',['b','a','g']],['nut','🥜',['n','u','t']],['pot','🍲',['p','o','t']],['mug','☕',['m','u','g']],['lip','👄',['l','i','p']],['fog','🌫️',['f','o','g']],
 ['rain','🌧️',['r','ai','n']],['boat','⛵',['b','oa','t']],['coat','🧥',['c','oa','t']],['goat','🐐',['g','oa','t']],['pie','🥧',['p','ie']],['bee','🐝',['b','ee']],['feet','🦶',['f','ee','t']],['jet','✈️',['j','e','t']],['jug','🫗',['j','u','g']],['fork','🍴',['f','or','k']],['corn','🌽',['c','or','n']],['tie','👔',['t','ie']],['seed','🌱',['s','ee','d']],
 ['web','🕸️',['w','e','b']],['van','🚐',['v','a','n']],['ring','💍',['r','i','ng']],['king','🤴',['k','i','ng']],['moon','🌙',['m','oo','n']],['boot','🥾',['b','oo','t']],['spoon','🥄',['s','p','oo','n']],['yam','🍠',['y','a','m']],
 ['ship','🚢',['sh','i','p']],['fish','🐟',['f','i','sh']],['chip','🍟',['ch','i','p']],['bath','🛁',['b','a','th']],['thumb','👍',['th','u','m','b']],['box','📦',['b','o','x']],['fox','🦊',['f','o','x']],['six','6️⃣',['s','i','x']],['queen','👑',['qu','ee','n']],['sheep','🐑',['sh','ee','p']],['shop','🏪',['sh','o','p']],
 ['cloud','☁️',['c','l','ou','d']],['coin','🪙',['c','oi','n']],['oil','🛢️',['oi','l']],['blue','🔵',['b','l','ue']],['car','🚗',['c','ar']],['star','⭐',['s','t','ar']],['farm','🚜',['f','ar','m']],['shark','🦈',['sh','ar','k']],['park','🏞️',['p','ar','k']],['tiger','🐯',['t','i','g','er']],['fern','🌿',['f','er','n']]];
PWORDS.forEach(w=>{w[3]=Math.max(...w[2].map(g=>GUNIT[g]));});
/* short decodable sentences for the top level: [sentence, picture, highest unit used] */
const PSENT=[['A cat sat on a mat.','🐱',1],['The dog is in the log.','🐶',2],['A pig can dig.','🐷',2],['The sun is hot.','☀️',2],['I see a red bug.','🐛',2],['The hen sat on a nest.','🐔',2],
 ['The boat is on the sea.','⛵',3],['A bee is on the seed.','🐝',3],['It is a rainy day.','🌧️',3],['I put on my coat.','🧥',3],
 ['The ship is in the shop.','🚢',5],['The queen has a ring.','👑',5],['The sheep can chew.','🐑',5],['A fish is in the dish.','🐟',5],['The moon is up.','🌙',4],
 ['The car is at the farm.','🚗',6],['A shark is in the dark.','🦈',6],['A cloud is in the sky.','☁️',6],['I see a blue star.','⭐',6],['The tiger is in the park.','🐯',6]];

/* ===================== EXPLORER CAMP: [topic, level, question, answer, wrong, wrong, fact] ===================== */
const XTOPICS={animals:{e:'🐾',n:'Animals'},space:{e:'🪐',n:'Space'},weather:{e:'⛅',n:'Weather'},body:{e:'🫀',n:'My body'},plants:{e:'🌱',n:'Plants'},machines:{e:'⚙️',n:'How things work'},earth:{e:'🌍',n:'Our Earth'}};
const EXPLORE=[
 [ /* level 0 */
  ['animals','Which animal says moo?','🐄 Cow','🐶 Dog','🐑 Sheep','Cows say moo and give us milk.'],
  ['animals','Which animal lives in water?','🐟 Fish','🐱 Cat','🐔 Hen','Fish live in water and breathe with gills.'],
  ['space','What shines in the sky at night?','🌙 The Moon','🌳 A tree','🚗 A car','The Moon shines because the Sun lights it up.'],
  ['space','What gives us light in the day?','☀️ The Sun','🌙 The Moon','⭐ A star','The Sun is a star. It gives us light and warmth.'],
  ['weather','What do we use when it rains?','☂️ Umbrella','🧤 Gloves','🕶️ Sunglasses','An umbrella keeps us dry in the rain.'],
  ['weather','What falls from clouds?','💧 Rain','🪨 Rocks','🍎 Apples','Rain falls from clouds and helps plants grow.'],
  ['body','What do we see with?','👀 Eyes','👂 Ears','👃 Nose','Our eyes let us see colours and shapes.'],
  ['body','What do we hear with?','👂 Ears','👀 Eyes','👅 Tongue','Ears catch sounds from all around.'],
  ['plants','What do plants drink?','💧 Water','🥛 Milk','🧃 Juice','Plants drink water through their roots.'],
  ['plants','Which part of a plant is under the ground?','Roots','🌸 Flower','🍃 Leaf','Roots grow under the ground and drink water.'],
  ['machines','What do we use to cut paper?','✂️ Scissors','🔨 Hammer','🧽 Sponge','Scissors have two blades that cut paper.'],
  ['machines','Which one has wheels?','🚲 Bicycle','🛏️ Bed','🪑 Chair','Wheels roll round and round to help things move.'],
  ['earth','Where do boats float?','🌊 On the sea','🏜️ On sand','🏔️ On a mountain','Boats float on seas, rivers and lakes.'],
  ['earth','Which land is very tall?','🏔️ Mountain','🌊 Wave','🏖️ Beach','Mountains are very tall and sometimes have snow on top.']],
 [ /* level 1 */
  ['animals','Which animal has a long trunk?','🐘 Elephant','🦒 Giraffe','🐻 Bear','Elephants use their trunks to drink, smell and pick things up.'],
  ['animals','A baby cat is called a…','🐱 Kitten','🐶 Puppy','🐻 Cub','A baby cat is called a kitten.'],
  ['space','What planet do we live on?','🌍 Earth','🌙 The Moon','☀️ The Sun','Earth is our home planet.'],
  ['space','How many Moons does Earth have?','1','2','5','Earth has one Moon. It travels around us.'],
  ['weather','What do we call frozen water?','🧊 Ice','💨 Steam','💧 Dew','Water turns to ice when it gets very cold.'],
  ['weather','What makes a rainbow?','🌦️ Sun and rain','🌨️ Snow only','🌬️ Wind only','A rainbow appears when sunlight shines through raindrops.'],
  ['body','What do we use to taste food?','👅 Tongue','👃 Nose','🦶 Foot','Your tongue tastes sweet, sour and salty things.'],
  ['body','What pumps blood around our body?','❤️ Heart','🧠 Brain','🦴 Bone','Your heart pumps blood all around your body.'],
  ['plants','What do bees love to visit?','🌼 Flowers','🪨 Rocks','🧱 Bricks','Bees drink sweet nectar from flowers.'],
  ['plants','Which of these grows on a tree?','🍎 Apple','🥕 Carrot','🥔 Potato','Apples grow on trees. Carrots and potatoes grow under the ground.'],
  ['machines','What helps us see far away things?','🔭 Telescope','🧲 Magnet','🔦 Torch','A telescope makes faraway things look close.'],
  ['machines','What do we use to tell the time?','⌚ A clock','🧭 A compass','📏 A ruler','Clocks and watches tell us the time.'],
  ['earth','What do maps help us do?','🗺️ Find places','🍳 Cook food','🎵 Sing songs','Maps show us where places are.'],
  ['earth','Which season is the warmest?','🌞 Summer','❄️ Winter','🍂 Autumn','Summer is the warmest season of the year.']],
 [ /* level 2 */
  ['animals','Animals that eat only plants are called…','Herbivores','Carnivores','Insects','Herbivores, like cows and rabbits, eat only plants.'],
  ['animals','Which animal is a mammal?','🐬 Dolphin','🦈 Shark','🦎 Lizard','Dolphins are mammals. They breathe air and feed their babies milk.'],
  ['space','Which planet has big rings?','🪐 Saturn','🌍 Earth','☀️ The Sun','Saturn has beautiful rings made of ice and rock.'],
  ['space','How long does Earth take to go around the Sun?','1 year','1 day','1 month','Earth goes around the Sun once every year.'],
  ['weather','What makes the flash in a storm?','⚡ Lightning','🌈 A rainbow','🌫️ Fog','Lightning makes a bright flash, and thunder is the sound that follows.'],
  ['weather','Clouds are made of…','💧 Tiny water drops','🧶 Cotton','💨 Smoke','Clouds are made of tiny drops of water floating in the sky.'],
  ['body','What do our lungs do?','🫁 Help us breathe','👂 Help us hear','👅 Help us taste','Your lungs bring air into your body.'],
  ['body','Which food helps build strong bones?','🥛 Milk','🍬 Sweets','🍟 Chips','Milk has calcium to build strong bones and teeth.'],
  ['plants','What do leaves use to make food?','☀️ Sunlight','🌙 Moonlight','🔥 Fire','Leaves use sunlight, air and water to make food for the plant.'],
  ['plants','What grows from a seed?','🌱 A new plant','🪨 A stone','🧊 Ice','A seed grows into a new plant when it has water and warmth.'],
  ['machines','What does a magnet pick up?','📎 A paper clip','🧸 A teddy','🪵 A stick','Magnets pull things made of iron, like paper clips.'],
  ['machines','What makes a light bulb glow?','⚡ Electricity','🥛 Milk','🪨 A stone','Electricity flows through the wire and makes the bulb glow.'],
  ['earth','The line around the middle of Earth is the…','Equator','Coast','Border','The equator is an imaginary line around the middle of Earth.'],
  ['earth','Which is the biggest continent?','Asia','Europe','Australia','Asia is the biggest continent on Earth.']],
 [ /* level 3 */
  ['animals','A group of fish swimming together is called a…','School','Herd','Flock','Fish swim together in a school.'],
  ['animals','Which animal is an amphibian?','🐸 Frog','🐍 Snake','🐊 Crocodile','Frogs live in water and on land. They are amphibians.'],
  ['space','What pulls us towards the ground?','Gravity','Wind','Magnets','Gravity pulls everything towards Earth, so we do not float away.'],
  ['space','Which planet is closest to the Sun?','Mercury','Venus','Neptune','Mercury is closest to the Sun, so it gets very hot.'],
  ['weather','Heat turns water into vapour. This is called…','Evaporation','Freezing','Melting','Heat from the Sun makes water rise into the air. That is evaporation.'],
  ['weather','What does a thermometer measure?','🌡️ Temperature','💨 Wind','🌧️ Rain','A thermometer tells us how hot or cold it is.'],
  ['body','Which part of the body is the control centre?','🧠 Brain','🦷 Tooth','🦶 Foot','Your brain sends messages all around your body.'],
  ['body','About how many bones does a grown-up have?','206','50','1000','A grown-up has about 206 bones.'],
  ['plants','How do plants make their own food?','Photosynthesis','Digestion','Migration','Photosynthesis lets plants make food from sunlight, air and water.'],
  ['plants','Which part of a plant takes in water from the soil?','Roots','Petals','Fruit','Roots drink water from the soil and hold the plant in place.'],
  ['machines','A seesaw is which kind of simple machine?','Lever','Wheel','Pulley','A seesaw is a lever that tips on a middle point.'],
  ['machines','What do solar panels use to make electricity?','☀️ Sunlight','🌬️ Wind','🌊 Waves','Solar panels turn sunlight into electricity.'],
  ['earth','What is the thin outer layer of Earth called?','Crust','Core','Mantle','We live on the crust, the thin outer layer of Earth.'],
  ['earth','Which is the biggest ocean?','Pacific','Atlantic','Indian','The Pacific is the biggest ocean on Earth.']]];

/* ===================== HELPERS' TOWN: {level, topic, scenario, [right pic, caption], [[wrong pic, caption],..], why} ===================== */
const LHT={safe:{e:'🦺',n:'Staying safe'},health:{e:'🍎',n:'Healthy me'},kind:{e:'🤝',n:'Being kind'},manners:{e:'🙏',n:'Good manners'},money:{e:'🐷',n:'Money sense'},online:{e:'💻',n:'Online safety'},body:{e:'💛',n:'My body is mine'},care:{e:'🌳',n:'Caring'}};
const LH=[
 /* level 0 */
 [0,'health',"Ginny's hands are muddy before lunch.",['🧼','Wash hands with soap'],[['🙌','Wipe on shirt'],['🍽️','Eat right away']],'Washing with soap and water washes germs away.'],
 [0,'safe','We are crossing the road.',['🧑‍🧒',"Hold a grown-up's hand"],[['🏃','Run across'],['⚽','Chase a ball']],'Hold hands and look both ways when we cross.'],
 [0,'health','It is bedtime.',['🪥','Brush teeth, then sleep'],[['🍬','Eat more sweets'],['📺','Watch TV all night']],'Brushing keeps teeth strong, and sleep helps us grow.'],
 [0,'kind','Your friend drops her crayons.',['🤝','Help pick them up'],[['🚶','Walk away'],['😆','Laugh']],'Helping makes friends feel happy.'],
 [0,'safe','There is a hot cup of tea on the table.',['🙅','Do not touch. Tell a grown-up.'],[['🤲','Pick it up'],['🏃','Carry it around']],'Hot things can burn. A grown-up should handle them.'],
 [0,'health','You feel thirsty on a hot day.',['💧','Drink some water'],[['🥤','Only fizzy drinks'],['🙈','Ignore it']],'Water keeps our body cool and strong.'],
 [0,'manners','You want a toy your friend is using.',['🗣️','Ask nicely, then wait'],[['✋','Grab it'],['😠','Shout']],'Asking nicely and waiting is kind.'],
 [0,'safe','There is a medicine bottle on the shelf.',['👩‍⚕️','Only a grown-up gives medicine'],[['😋','Taste it'],['🧃','Mix it in juice']],'Medicine is only for the right person, from a grown-up.'],
 [0,'kind','You have two apples and a friend has none.',['🍎','Share one'],[['🍏','Eat both'],['🙈','Hide them']],'Sharing makes both friends happy.'],
 [0,'health','You need to sneeze.',['💪','Sneeze into your elbow'],[['😮','Sneeze at your friends'],['🍪','Eat a snack']],'Sneezing into your elbow stops germs flying.'],
 /* level 1 */
 [1,'safe','A stranger offers you sweets at the park.',['🏃','Say no and go to your grown-up'],[['🍬','Take them'],['🚗','Go with them']],'We only go with people our family trusts.'],
 [1,'safe','You get lost in a shop.',['🧑‍✈️','Stay still and ask a shop helper'],[['🏃','Run around'],['🚪','Go outside']],'Stay where you are and ask a helper in uniform.'],
 [1,'health','You want a snack.',['🍎','Choose some fruit'],[['🍭','Only lollies'],['🍟','Only chips']],'Fruit gives energy and vitamins. Sweets are for sometimes.'],
 [1,'kind','A new child is standing alone at school.',['👋','Say hello and invite them to play'],[['🙄','Ignore them'],['😏','Whisper about them']],'Being friendly helps new children feel welcome.'],
 [1,'safe','The fire alarm is ringing at school.',['🚶','Walk calmly outside with your teacher'],[['🙈','Hide under a desk'],['🏃','Run and push']],'Walk calmly and follow the adults to stay safe.'],
 [1,'safe','You are next to a swimming pool.',['🧑‍🏫','Only swim with a grown-up watching'],[['🤿','Jump in alone'],['🏊','Race friends alone']],'Water can be dangerous, so a grown-up must always watch.'],
 [1,'manners','Someone gives you a gift.',['😊','Say thank you'],[['😐','Say nothing'],['😠','Say I do not like it']],'Saying thank you shows we are grateful.'],
 [1,'money','You get a coin. What is a good idea?',['🐷','Save some, spend some wisely'],[['🗑️','Throw it away'],['🌊','Drop it down a drain']],'Saving a little helps us buy something special later.'],
 [1,'health','You are tired and your tummy rumbles.',['🛌','Rest and eat a healthy meal'],[['🍬','Only sweets'],['🏃','Run more']],'Rest and good food give us energy.'],
 [1,'kind','You break a toy by accident.',['🗣️','Say sorry and tell the truth'],[['🙈','Hide it'],['👉','Blame your brother']],'Telling the truth is brave, and saying sorry helps.'],
 /* level 2 */
 [2,'body','Someone makes you feel uncomfortable, or asks you to keep a worrying secret.',['🧑‍🧑‍🧒','Tell a trusted grown-up'],[['🤐','Keep the secret'],['🙈','Say nothing']],'Your body belongs to you. Tell a trusted grown-up if something feels wrong. It is never your fault.'],
 [2,'online','A game asks for your home address.',['🛑','Stop and ask a grown-up'],[['✍️','Type it in'],['📸','Send a photo']],'Never share private details online without a grown-up.'],
 [2,'health','You have been on a screen for a long time.',['🏃','Take a break and move'],[['📱','Keep going'],['🍬','Eat sweets']],'Breaks help your eyes, your body and your mood.'],
 [2,'kind','A friend is being teased.',['🛡️','Stand with them and tell a teacher'],[['😂','Join in'],['🙈','Look away']],'Standing up kindly, and telling an adult, helps.'],
 [2,'money','You want a toy that costs more than you have.',['🐷','Save a little each week'],[['😡','Have a tantrum'],['🤥','Take it']],'Saving small amounts adds up. Patience pays off.'],
 [2,'safe','You smell smoke at home.',['🚪','Get out and tell a grown-up'],[['🔍','Search for the fire'],['🛏️','Hide in bed']],'Get out first and let grown-ups call for help.'],
 [2,'health','Which breakfast gives you energy for school?',['🥣','Porridge with fruit'],[['🍬','Sweets'],['🥤','Fizzy drink']],'Healthy breakfasts help us think and play.'],
 [2,'care','Your pet is hungry.',['🐶','Feed it and give fresh water'],[['😴','Wait until tomorrow'],['🍫','Give it chocolate']],'Pets depend on us. Chocolate can hurt dogs.'],
 [2,'manners','Someone is talking and you have something to say.',['⏳','Wait for your turn'],[['📢','Interrupt loudly'],['😶','Never speak']],'Waiting for a turn is respectful.'],
 [2,'care','You finish your snack at the park.',['🗑️','Put the wrapper in the bin'],[['🌳','Drop it on the grass'],['💨','Let the wind take it']],'Keeping places clean helps animals and people.'],
 /* level 3 */
 [3,'online','A stranger messages you in a game and wants a private chat.',['🚫','Do not reply. Tell a grown-up.'],[['💬','Chat to be polite'],['📍','Tell them where you live']],'People online may not be who they say. Tell a trusted adult.'],
 [3,'money','Which of these is a need?',['🍞','Food'],[['🎮','A new game'],['🧸','Another toy']],'Needs keep us alive and well. Wants are nice extras.'],
 [3,'kind','Friends ask you to do something unsafe for fun.',['🙅','Say no and walk away'],[['😬','Do it to fit in'],['🤷','Do it just once']],'Real friends respect your no.'],
 [3,'health','Why is sleep important?',['🧠','It helps our body and brain grow'],[['🎈','It makes us float'],['🍬','It gives us sweets']],'Children need about nine to eleven hours of sleep.'],
 [3,'care','You find a wallet on the street.',['👮','Give it to a grown-up or the police'],[['💰','Keep the money'],['🗑️','Throw it away']],'Returning lost things is honest and kind.'],
 [3,'health','You feel very angry.',['🌬️','Breathe slowly and talk about it'],[['👊','Hit something'],['💥','Break a toy']],'Calm breaths help our body relax before we speak.'],
 [3,'online','A pop-up says you won a prize and asks you to click.',['❌','Close it and tell a grown-up'],[['🖱️','Click it'],['✍️','Enter your name']],'Pop-ups can trick people. Do not click.'],
 [3,'money','You get birthday money. What is a wise plan?',['🐷','Save some, spend some, share some'],[['💸','Spend it all on day one'],['🙈','Hide it and forget']],'A plan helps money last.'],
 [3,'kind','Someone looks or speaks differently from you.',['🌍','Be curious and kind'],[['😒','Laugh'],['🚫','Leave them out']],'Everyone is different, and everyone deserves respect.'],
 [3,'safe','You are home and someone knocks on the door.',['🔒','Keep the door shut and call a grown-up'],[['🚪','Open it'],['👋','Invite them in']],'Only open the door when a trusted grown-up says so.']];

/* ===================== STORYBOOKS: original stories. pages are [text, picture] ===================== */
const BOOKS=[
 {id:'balloon',t:'Ginny and the Red Balloon',e:'🎈',lv:1,cat:'story',bg:'#ffe3e3',pages:[['Ginny has a red balloon.','🐉🎈'],['Whoosh! The wind pulls it up.','🎈💨'],['Up, up, up goes the balloon.','☁️🎈'],['Ginny jumps. She flaps her wings.','🐉✨'],['She catches the string!','🎈🐉'],['Ginny and the balloon float home.','🏠🎈🐉']],
  q:[['What colour was the balloon?','Red','Blue','Green']]},
 {id:'moon',t:'The Sleepy Moon',e:'🌙',lv:1,cat:'sleepy',bg:'#dfe4ff',pages:[['The moon is very sleepy.','🌙😴'],['The stars say, shh, shh, shh.','⭐🤫'],['The owl says, hoo, hoo, hush.','🦉🌙'],['The little fish stop swimming.','🐟💤'],['The flowers close their petals.','🌷🌙'],['Goodnight, moon. Goodnight, everyone.','🌙💤']],
  q:[['Who is sleepy?','The moon','The sun','A bee']]},
 {id:'pip',t:'Pip the Little Frog',e:'🐸',lv:1,cat:'story',bg:'#dcf7df',pages:[['Pip is a little green frog.','🐸'],['Pip hops on a log. Hop!','🪵🐸'],['Pip hops on a rock. Hop, hop!','🪨🐸'],['Splash! Pip jumps in the pond.','💦🐸'],['Pip finds a friend, a duck.','🦆🐸'],['Now they swim and play.','🌊🦆🐸']],
  q:[['What is Pip?','A frog','A duck','A fish']]},
 {id:'seed',t:'Ginny Plants a Seed',e:'🌻',lv:2,cat:'science',bg:'#fff4cf',pages:[['Ginny finds a tiny seed. "What will you be?" she asks.','🌰🐉'],['She digs a small hole and puts the seed inside.','🪴⛏️'],['Every day Ginny pours water on the soil.','🪣💧'],['Days go by. A green shoot pops up!','🌱✨'],['The sun shines, and the plant grows taller.','☀️🌿'],['One day, a big yellow sunflower opens.','🌻'],['Ginny smiles. Seeds need water, sun and time.','🐉🌻']],
  q:[['What did the seed grow into?','A sunflower','An apple tree','A carrot'],['What do seeds need?','Water, sun and time','Only sweets','Only toys']]},
 {id:'picnic',t:'The Rainy Day Picnic',e:'🧺',lv:2,cat:'story',bg:'#e2f1ff',pages:[['Mina and Ginny planned a picnic in the park.','🧺🌳'],['But grey clouds rolled in, and rain began to fall.','☁️🌧️'],['"Oh no!" said Mina. "Our picnic is spoiled!"','😟🧺'],['Ginny had an idea. "Let us picnic inside the tent!"','⛺💡'],['They sat on blankets and listened to the rain on the roof.','⛺🌧️'],['They ate sandwiches and told funny stories.','🥪😂'],['It was the best picnic ever.','🌈⛺']],
  q:[['Where did they have the picnic in the end?','In a tent','On the beach','In a car']]},
 {id:'mitten',t:'Mina and the Lost Mitten',e:'🧤',lv:2,cat:'story',bg:'#eaf3ff',pages:[['On a snowy day, Mina found a small blue mitten.','❄️🧤'],['Someone must be sad without it, she thought.','🤔🧤'],['Mina asked the baker. "Not mine," he said.','🥖🧑‍🍳'],['She asked the postman. "Not mine," he said.','📬🚲'],['Then she saw a little boy with one cold hand.','👦🥶'],['"That is mine!" he cried. "Thank you!"','🧤😀'],['Mina felt warm inside, even in the snow.','☃️💛']],
  q:[['What did Mina find?','A mitten','A hat','A shoe']]},
 {id:'stars',t:'The Counting Stars',e:'⭐',lv:2,cat:'sleepy',bg:'#e0e4ff',pages:[['When the sun goes down, the stars wake up.','🌅⭐'],['One star twinkles over the hill.','⭐⛰️'],['Two stars twinkle over the lake.','⭐⭐🏞️'],['Three stars twinkle over the sleepy town.','⭐⭐⭐🏘️'],['Ginny counts them slowly: one, two, three.','🐉⭐'],['She yawns a big yawn and closes her eyes.','🥱🌙'],['The stars keep watch all night. Sweet dreams.','✨💤']],
  q:[['How many stars were over the town?','3','2','1']]},
 {id:'zed',t:'Zed the Zippy Robot',e:'🤖',lv:2,cat:'story',bg:'#e6f0ff',pages:[['Zed was a little robot who loved to zoom.','🤖💨'],['He zoomed round the kitchen. Zip, zap, zoom!','🍳🤖'],['Crash! He knocked over a bowl of flour.','🥣💥'],['White dust floated everywhere. Zed looked like a ghost!','👻🤖'],['He felt sorry and picked up his broom.','🧹🤖'],['Slowly and carefully, Zed cleaned it all up.','✨🧹'],['"Slow and steady," said Zed. "That is zippy too."','🐢🤖']],
  q:[['What did Zed knock over?','A bowl of flour','A cup of milk','A plate of cake']]},
 {id:'boat',t:'The Brave Little Boat',e:'⛵',lv:2,cat:'story',bg:'#dff4ff',pages:[['A little boat sat by the big, grey harbour.','⛵⚓'],['Big ships sailed out to sea. The little boat stayed home.','🚢🌊'],['"I am too small," sighed the little boat.','😔⛵'],['One foggy morning, a big ship was lost.','🌫️🚢'],['The little boat sailed out with a bright lantern.','🏮⛵'],['The big ship saw the light and followed it home.','🚢✨'],['Now everyone cheers for the brave little boat.','🎉⛵']],
  q:[['How did the little boat help?','With a bright lantern','With a loud horn','With a big sail']]},
 {id:'owl',t:'Why the Owl Hoots at Night',e:'🦉',lv:3,cat:'sleepy',bg:'#e3defa',pages:[['Long ago, Owl loved to sing in the daytime, but nobody could hear her because the other birds were too noisy.','🦉🐦'],['So Owl decided to sing when the world was quiet. She waited until the sun slipped behind the hills.','🌄🦉'],['When darkness came, the forest grew still, and Owl opened her beak.','🌲🌑'],['"Hoo, hoo," she sang, and the sound floated softly through the trees.','🦉🎶'],['The sleepy deer, the tired rabbits and the little mice all heard her gentle song.','🦌🐇🐭'],['They loved it so much that they fell asleep with a smile.','😴😊'],['That is why Owl still hoots at night, singing the whole forest to sleep.','🌙🦉'],['Goodnight, Owl. Goodnight, forest.','🌌💤']],
  q:[['Why did Owl sing at night?','Because it was quiet','Because she was scared','Because she was hungry'],['Who listened to the song?','Deer, rabbits and mice','Fish and whales','Lions and tigers']]},
 {id:'sand',t:'The Great Sandcastle Mix-up',e:'🏰',lv:3,cat:'story',bg:'#fff0d4',pages:[['Dev and Anya both wanted to build the biggest sandcastle on the beach.','🏖️🏰'],['Dev piled the sand into a tall tower. Anya dug a deep, wide moat.','🧱🪣'],['Soon they were arguing. "My tower is better!" "No, my moat is better!"','😠😤'],['Then a big wave rolled in and washed both of their ideas away.','🌊💦'],['They stared at the flat sand and then at each other. Dev began to laugh.','😮😂'],['"Let us build one together," said Anya. "Your tower and my moat!"','🤝🏰'],['Their castle was the best on the beach, because it had two ideas inside it.','🏰🌟']],
  q:[['What did they learn?','Working together makes things better','Waves are scary','Sand is warm']]},
 {id:'dream',t:"Ginny's Big Dream Journey",e:'☁️',lv:3,cat:'sleepy',bg:'#dde2ff',pages:[['When Ginny closed her eyes, a soft silver cloud floated to her bed.','☁️🛏️'],['"Climb aboard," said the cloud. "Tonight we are going on a dream journey."','☁️🐉'],['They drifted over sleepy hills where the fireflies glowed like tiny lanterns.','🌄✨'],['They floated past a quiet sea, where the whales sang low, slow songs.','🐋🌊'],['They passed the moon, who gave a sleepy wave and a gentle smile.','🌙👋'],["Ginny's wings felt heavy and warm, and her eyes grew heavier still.",'🐉😴'],['The cloud carried her home and tucked her in with a blanket of stars.','🌌🛏️'],['And Ginny slept, safe and happy, until the morning sun said hello.','🌅😊']],
  q:[['Who took Ginny on the journey?','A silver cloud','A big bird','A little boat']]}];

/* ===================== GROWTH, HOME, WARDROBE ===================== */
const STAGES=[{n:'Baby Ginny',g:0,t:'Ginny is a cheeky baby dragon!'},{n:'Little Ginny',g:8,t:'Ginny grew a little! She has a sparkly belly star.'},{n:'Young Ginny',g:24,t:'Ginny grew again! She has a golden crown of spikes.'},{n:'Grand Ginny',g:48,t:'Ginny is a grand dragon now, glowing with golden light!'}];
COSTUMES.push(['phones','phonics','Headphones','🎧'],['badge','life','Helper badge','🦺'],['binoc','explore','Binoculars','🔬'],['hardhat','tower','Builder hat','👷']);
/* Ginny's home: [emoji, name, how it is earned]. {g:n} = total gems, {w:id} = a gem in that world, {s:n} = mission stamps, {b:n} = books read, {j:n} = journal facts, {a:n} = pictures saved */
const HOME_ITEMS=[
 ...CAVE.map((c,i)=>[c[0],c[1],{g:(i+1)*3}]),
 ['🌻','Sunflower',{w:'garden'}],['🐠','Fish tank',{w:'ocean'}],['🚀','Rocket toy',{w:'space'}],['🧭','Compass',{w:'trail'}],['🍰','Cake stand',{w:'bakery'}],['🔤','ABC blocks',{w:'meadow'}],['🧩','Puzzle',{w:'puzzle'}],['🦋','Butterfly jar',{w:'little'}],['🪞','Mirror',{w:'feel'}],['🪷','Lily pot',{w:'pond'}],['🦖','Toy dino',{w:'wonder'}],['🏰','Toy castle',{w:'tales'}],['🍓','Berries',{w:'bonds'}],['🐸','Frog friend',{w:'hop'}],['⏰','Clock',{w:'clock'}],['🧺','Basket',{w:'market'}],['🎤','Microphone',{w:'phonics'}],['🚒','Fire truck',{w:'life'}],['🔭','Telescope',{w:'explore'}],['🗼','Tower model',{w:'tower'}],
 ['🏅','Medal',{s:3}],['🥇','Gold medal',{s:10}],['📚','Bookshelf',{b:2}],['🛋️','Reading sofa',{b:5}],['📓','Explorer journal',{j:8}],['🖼️','My art frame',{a:1}],['🐣','Chick friend',{g:15}],['🐢','Turtle friend',{g:30}],['🦄','Unicorn friend',{g:45}]];
const ROOMS=[{id:'cave',n:'Cosy cave',e:'🏠',g:0},{id:'garden',n:'Sunny garden',e:'🌳',g:10},{id:'sky',n:'Sky nest',e:'☁️',g:25},{id:'sea',n:'Under the sea',e:'🌊',g:40}];
