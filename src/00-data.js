/* ===== 00-data.js : pure data (no DOM). Also read by the voice-script exporter. ===== */
const NW=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'];
const DEN={2:['half','halves'],3:['third','thirds'],4:['quarter','quarters'],6:['sixth','sixths'],8:['eighth','eighths']};
const fw=(k,n)=>`${NW[k]} ${DEN[n][k>1?1:0]}`;
const gcd=(a,b)=>b?gcd(b,a%b):a;
const idx=(p,i)=>p+'_'+String(i+1).padStart(2,'0');

const WORLDS={
 garden:{id:'garden',name:'Counting Garden',emoji:'🌻',tag:'Count, spot numbers, skip count',cls:'w-garden',costume:'crown',
  things:[{e:'🍎',s:'apple',p:'apples'},{e:'🌻',s:'sunflower',p:'sunflowers'},{e:'🦋',s:'butterfly',p:'butterflies'},{e:'🍓',s:'strawberry',p:'strawberries'},{e:'🐞',s:'ladybug',p:'ladybugs'},{e:'🥭',s:'mango',p:'mangoes'},{e:'🪁',s:'kite',p:'kites'}],
  stickers:['🌷','🌻','🦋','🐝','🐞','🍓','🌈','🌳']},
 ocean:{id:'ocean',name:'Add-Up Ocean',emoji:'🐠',tag:'Put groups together',cls:'w-ocean',costume:'snorkel',
  things:[{e:'🐠',s:'fish',p:'fish'},{e:'🐙',s:'octopus',p:'octopuses'},{e:'🦀',s:'crab',p:'crabs'},{e:'🐚',s:'shell',p:'shells'},{e:'🐢',s:'turtle',p:'turtles'}],
  stickers:['🐬','🐳','🐟','🐠','🐙','🐢','🦀','🐚']},
 space:{id:'space',name:'Take-Away Space',emoji:'🚀',tag:'See what is left',cls:'w-space',costume:'helmet',
  things:[{e:'🚀',s:'rocket',p:'rockets'},{e:'🛸',s:'saucer',p:'saucers'},{e:'👽',s:'alien',p:'aliens'},{e:'⭐',s:'star',p:'stars'}],
  stickers:['🌙','⭐','🌍','🛸','👽','🚀','☄️','☀️']},
 trail:{id:'trail',name:'Times Tables Trail',emoji:'⛺',tag:'Equal groups and times tables',cls:'w-trail',costume:'explorer',
  things:[{e:'🍪',s:'cookie',p:'cookies'},{e:'🎈',s:'balloon',p:'balloons'},{e:'🌸',s:'flower',p:'flowers'},{e:'🪔',s:'diya',p:'diyas'},{e:'🍬',s:'sweet',p:'sweets'}],
  stickers:['🥾','⛺','🏔️','🧭','🦅','🐐','🌄','🏆']},
 bakery:{id:'bakery',name:'Fraction Bakery',emoji:'🥧',tag:'Slice, share and compare',cls:'w-bakery',costume:'chef',things:[],
  stickers:['🥐','🍞','🥖','🧁','🍰','🥧','🍪','🎂']},
 meadow:{id:'meadow',name:'Alphabet Meadow',emoji:'🔤',tag:'Letters, sounds and words',cls:'w-meadow',costume:'bow',things:[],
  stickers:['🅰️','🐝','🐱','🐶','🌼','🦋','🍎','🔤']},
 puzzle:{id:'puzzle',name:'Puzzle Park',emoji:'🧩',tag:'Patterns, shapes, time and coins',cls:'w-puzzle',costume:'cap',things:[],
  stickers:['🧩','🔷','🕒','🪙','🗺️','🔴','⭐','🏁']},
 little:{id:'little',name:'Little Explorers',emoji:'🐾',tag:'Colours, animals and shadows',cls:'w-little',costume:'scarf',things:[],
  stickers:['🐶','🐱','🐘','🦁','🐸','🐵','🦒','🐼']}
};
const WIDS=Object.keys(WORLDS);
const LVMIN={garden:0,ocean:0,space:0,trail:1,bakery:1,meadow:0,puzzle:0,little:0},LVMAX={garden:4,ocean:4,space:4,trail:3,bakery:3,meadow:4,puzzle:3,little:2};
const GEMS=10;
const AVATARS=['🦊','🐼','🐸','🐙','🦄','🐯','🐰','🐳'];
const BANDS=['3','4','5','6–7','8'];
const START=[
 {garden:0,ocean:0,space:0,trail:1,bakery:1,meadow:0,puzzle:0,little:0},
 {garden:1,ocean:0,space:0,trail:1,bakery:1,meadow:0,puzzle:0,little:1},
 {garden:2,ocean:1,space:1,trail:1,bakery:1,meadow:1,puzzle:1,little:2},
 {garden:2,ocean:2,space:2,trail:1,bakery:1,meadow:2,puzzle:1,little:2},
 {garden:3,ocean:3,space:3,trail:2,bakery:1,meadow:3,puzzle:2,little:2}];
/* the youngest children only see worlds that suit them (grown-ups can show all worlds in Settings) */
const MINBAND={garden:0,meadow:0,puzzle:0,little:0,ocean:1,space:2,trail:3,bakery:3};
const THRESH=[2,5,9,14,20,27,35,44];
const LV_NAME=['Seedling','Starter','Explorer','Adventurer','Champion'];
const FOCUS={
 garden:['Counting to 3, spotting numbers','Counting to 5','Counting to 10','Counting to 20','Skip counting (2s, 5s, 10s)'],
 ocean:['Adding up to 3','Adding up to 5','Adding up to 10','Adding up to 20','Two-digit adding (place value)'],
 space:['Taking away within 3','Taking away within 5','Taking away within 10','Taking away within 20','Two-digit taking away (place value)'],
 trail:['','Equal groups (2s, 3s, 5s)','Groups up to 6 × 5','Times tables to 10, missing factors'],
 bakery:['','Halves and quarters','Thirds and sixths','Comparing fractions'],
 meadow:['Matching letters','Letter sounds','Rhyming and lowercase','Missing letters in words','Spelling words'],
 puzzle:['Simple patterns, shapes','Longer patterns, shapes, directions','Reading the clock, directions','Half past, coins, patterns'],
 little:['Colours','Animal sounds','Shadows and colours']};

/* ---- Ginny's voice lines (ids become audio file names: audio/<lang>/<id>.mp3) ---- */
const PRAISE=['Roar-some!','You did it!','Super!','Awesome!','Well done!','Hooray!','Fantastic!','You are so clever!','High five!','That is right!','Brilliant!','I knew you could!'];
const RETRY=['Almost! Let us try again.','Oops! Let us look together.','Nearly there!','Good try! One more time.','Hmm, let us count together.','That is okay! Let us look again.','So close!','Let us think about it together.','Mistakes help us learn!','Try again, you can do it!','Let us work it out together.','Ooh, tricky! Let us see.'];
const STEMS={
 q_howmany:'How many',q_aretherecount:'are there? Tap each one to count.',q_find:'Find the number',q_put:'Put',q_inbasket:'in the basket.',
 q_countby_2:'Count by twos.',q_countby_5:'Count by fives.',q_countby_10:'Count by tens.',q_missing:'What number is missing?',
 q_and:'and',q_altogether:'How many altogether?',q_whatis:'What is',q_plus:'plus',q_minus:'minus',q_zoom:'zoom away.',q_zooms:'zooms away.',q_howmanyleft:'How many are left?',
 q_bags:'bags with',q_ineach:'in each. How many altogether?',q_times:'times',q_whatnumbertimes:'What number times',q_makes:'makes',
 q_whatfraction:'What fraction is coloured?',q_whichbigger:'Which is bigger?',q_whichmore:'Which group has more',q_whichfewer:'Which group has fewer',
 q_howmanydots:'How many did you see?',q_maketen:'How many more to make ten?',q_makefive:'How many more to make five?',
 q_poptheletter:'Pop the letter',q_whichstarts:'Which one starts with the sound',q_rhymes:'Which one rhymes with',q_missingletter:'Which letter is missing?',q_spell:'Spell the word by tapping the letters.',
 q_nextpattern:'What comes next in the pattern?',q_findshape:'Find the shape called',q_whichway:'Which way should Ginny hop to reach the star?',q_whattime:'What time does the clock show?',q_howmuch:'How much money altogether?',
 q_wantsred:'Ginny is hungry! She wants something',q_whosays:'Which animal says',q_whichshadow:'Which shadow matches?',
 q_ginnysays:'Ginny says it is',q_isright:'Is she right? Pick the right number!'};
const DIAG={
 offbyone:'So close! Touch each one and say one number for each.',count:'Let us touch each one and count slowly.',find:'Look at the number word. Say it slowly.',
 'one-group':'That is just one group. We need both groups together.','wrong-op-add':'That is taking away. Plus means putting together.',
 'offbyone-add':'So close! Start at the bigger group and count on.','wrong-op-sub':'That went up! Taking away makes the number smaller.',
 'took-count':'That is how many zoomed away. We want how many are left.','offbyone-sub':'So close! Count back one step at a time.',
 tens:'Check the tens! Count the blue rods in tens.',ones:'Check the ones! Count the orange squares.',
 'mul-add':'That is adding. Times means equal groups. Count each bag.','skip-step':'Count the jumps! Each step is the same size.',
 'bond-same':'That is how many are already there. How many more to fill it?','frac-swap':'The bottom number counts all the parts. The top counts the coloured ones.',
 'frac-denom':'Count all the equal parts first. That is the bottom number.','frac-size':'A bigger number on the bottom means smaller pieces!',
 'letter-mix':'Look closely! Some letters look alike. Check the shape again.','sound-letter':'Say the picture slowly. What sound does it start with?','rhyme-first':'Rhymes sound the same at the END, not the start.','clock-hands':'The short hand shows the hour. The long hand shows the minutes.','pattern-one':'Say the pattern out loud from the start.','dir-flip':'Left and right can be tricky. Left is the side of your left hand!',
 'ginny-wrong':'Ginny made a mistake! Let us check it together.',other:'Almost! Let us work it out together.'};
const ERRLAB={'letter-mix':'Letters that look alike','sound-letter':'Matching letters to first sounds','rhyme-first':'Rhyming (listening at the end of words)','clock-hands':'Hour and minute hands','pattern-one':'Pattern repeating','dir-flip':'Left and right',offbyone:'Counting slips by one (touch each item once)','offbyone-add':'Adding is off by one (count on from the bigger group)','offbyone-sub':'Taking away is off by one (count back step by step)',
 'one-group':'Using one group instead of adding both','wrong-op-add':'Subtracting when the sum says add','wrong-op-sub':'Adding when the sum says take away','took-count':'Answering how many left vs how many went',
 tens:'Tens and ones mix-ups',ones:'Ones digit slips','mul-add':'Adding instead of multiplying','skip-step':'Skip-count step size','bond-same':'Number bonds (how many more)',
 'frac-swap':'Fraction top and bottom swapped','frac-denom':'Counting equal parts for fractions','frac-size':'Bigger bottom number means smaller pieces',count:'Counting carefully',find:'Reading number words'};
const GREETS=['Where shall we play today?',"Let us count together!",'I love numbers! Do you?','Pick a world, friend!'];
const STORY={
 garden:{intro:'Oh no! The Garden Lantern has gone dark. Help me find ten Number Gems to light it again!',win:'The Garden Lantern is glowing! All the flowers are dancing. Roar-some!'},
 ocean:{intro:'Splash! The Ocean Lantern needs Number Gems. Let us add them up together!',win:'The Ocean Lantern is shining! The fish are doing a happy dance. Roar-some!'},
 space:{intro:'Whoosh! The Space Lantern is dim. Help me take away and collect ten Number Gems!',win:'The Space Lantern is twinkling! The stars are cheering. Roar-some!'},
 trail:{intro:'Time to explore! The Trail Lantern needs ten Number Gems. Equal groups will help us find them!',win:'The Trail Lantern is bright! The mountains are cheering. Roar-some!'},
 meadow:{intro:'La la la! The Meadow Lantern needs Number Gems and Letter Gems. Let us play with letters and words!',win:'The Meadow Lantern is glowing! All the letters are dancing. Roar-some!'},
 puzzle:{intro:'Puzzle time! The Park Lantern is dark. Solve puzzles with me to find ten gems!',win:'The Park Lantern is bright! Every puzzle is solved. Roar-some!'},
 little:{intro:'Come exploring with me! The Explorer Lantern needs gems. Colours, animals and shadows will help!',win:'The Explorer Lantern is shining! The animals are cheering. Roar-some!'},
 bakery:{intro:'Mmm, the Bakery Lantern is out! Let us slice and share to find ten Number Gems.',win:'The Bakery Lantern is warm and glowing! Roar-some!'}};
const FINALE='All the lanterns are lit! Welcome to the Gintora Lantern Festival! You are a number hero!';
const CHALLENGES={
 garden:['Find 5 spoons in the kitchen and line them up. Count them out loud!','Go on a number hunt: find 3 round things and 3 square things.','Count the stairs, steps or windows at home.','Count your fingers and toes. Does it come to 10 and 10?'],
 ocean:['Collect 4 socks and 3 more. How many socks altogether?','Put 6 spoons in a row, then add 2 more. How many now?','Find two groups of toys and add them together.','Count 5 steps forward, then 3 more. How far did you go?'],
 space:['Line up 8 blocks and take 3 away. How many are left?','Eat 10 raisins, one by one. How many left after each?','Hide 2 toys from a group of 7. How many can you see?','Count the cups, then put 2 away. How many left?'],
 trail:['Make 3 groups of 2 with spoons. How many in all?','Find a muffin tray or egg box. Count the rows and the columns.','Skip count by 2s up the stairs.','Share 12 sweets into 4 equal groups.'],
 meadow:['Find something that starts with the same sound as your name.','Write your name in the air with your finger.','Find 3 things at home that start with B.','Say a rhyme for cat, hat, bat. How many can you make?'],
 puzzle:['Make a pattern with spoons and forks: spoon, fork, spoon, fork...','Look at the clock at breakfast. What time is it?','Find 3 circles and 3 squares around the house.','Hide a toy and give left, right, forward directions to find it.'],
 little:['Find 3 red things and 3 blue things at home.','Make the sound of 5 animals and ask someone to guess.','Make a shadow with your hand on the wall.','Sort your toys by colour.'],
 bakery:['Fold a paper in half, then in half again. How many parts?','Cut a roti or sandwich into halves and quarters.','Share one chapati between two people. How big is each part?','Pour a drink into 2 cups. Is it equal?']};
const CAVE=[['🛏️','Cosy bed'],['🪴','Plant'],['🖼️','Painting'],['🧸','Teddy'],['🪔','Lamp'],['📚','Books'],['🎈','Balloons'],['🪁','Kite'],['🌟','Star lamp'],['🐚','Shell'],['🏆','Trophy'],['🧁','Cupcake']];
const SPECIAL={
 ginny_hello:"Hello! I am Ginny!",hatch_tap1:'Something is moving in there!',hatch_tap2:'It is cracking!',
 quest_intro:'Welcome quest! Help me find the best place to start.',quest_done:'Now I know where to start! Let us play!',
 round_end:'Great round! I am so proud of you!',gem_got:'You found a Number Gem!',break_1:'Stretch time! I am stretching too.',bye:'See you tomorrow! Roar-some job today!',
 giggle_1:'Hee hee!',giggle_2:'That tickles!',giggle_3:'Hi friend!',giggle_4:'Let us count!',sneeze:'Ah-choo!',yawn:'Yaaawn!',
 thanks_fix:'Thank you! You taught me!',memory_lane:'Memory Lane! Let us remember this one.',hint_count:'Let us count together.',hint_line:'Let us hop along the number line.',peek:'Peek again!',
 song_ten:'Count to ten with me!',song_skip:'Let us skip count by twos!'};
GREETS.forEach((g,i)=>{SPECIAL[idx('greet',i)]=g;});
const SONGS={
 ten:{title:'Count to Ten with Ginny',emoji:'✨',bpm:92,lines:['One little spark!','Two little sparks!','Three little sparks!','Four little sparks!','Five little sparks!','Six little sparks!','Seven little sparks!','Eight little sparks!','Nine little sparks!','Ten little sparks, roar!']},
 skip:{title:'Skip-Count Stomp (by 2s)',emoji:'👣',bpm:104,lines:['Two, stomp!','Four, stomp!','Six, stomp!','Eight, stomp!','Ten, stomp!','Twelve, stomp!','Fourteen, stomp!','Sixteen, stomp!','Eighteen, stomp!','Twenty, roar!']}};

/* ---- letters, words, rhymes, animals, colours (Alphabet Meadow, Little Explorers) ---- */
const LETTERS='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const INIT={A:['🍎','apple'],B:['🐻','bear'],C:['🐱','cat'],D:['🐶','dog'],E:['🥚','egg'],F:['🐟','fish'],G:['🍇','grapes'],H:['🎩','hat'],I:['🍦','ice cream'],J:['🧃','juice'],K:['🔑','key'],L:['🦁','lion'],M:['🌙','moon'],N:['🪺','nest'],O:['🐙','octopus'],P:['🐷','pig'],Q:['👸','queen'],R:['🌈','rainbow'],S:['☀️','sun'],T:['🐢','turtle'],U:['☂️','umbrella'],V:['🎻','violin'],W:['🐳','whale'],X:['🎹','xylophone'],Y:['🧶','yarn'],Z:['🦓','zebra']};
const WORDS3=[['CAT','🐱'],['DOG','🐶'],['SUN','☀️'],['BUS','🚌'],['HAT','🎩'],['PIG','🐷'],['COW','🐮'],['BED','🛏️'],['CUP','☕'],['FOX','🦊'],['BEE','🐝'],['KEY','🔑'],['MAP','🗺️'],['EGG','🥚'],['BAT','🦇'],['HEN','🐔'],['NET','🥅'],['BOX','📦'],['PEN','🖊️'],['LEG','🦵']];
const WORDS4=[['FISH','🐟'],['MOON','🌙'],['STAR','⭐'],['FROG','🐸'],['CAKE','🎂'],['BOAT','⛵'],['DUCK','🦆'],['BEAR','🐻']];
const RHYMES=[[['cat','🐱'],['hat','🎩'],['bat','🦇']],[['dog','🐶'],['frog','🐸'],['log','🪵']],[['bee','🐝'],['key','🔑'],['tree','🌳']],[['star','⭐'],['car','🚗'],['jar','🫙']],[['boat','⛵'],['goat','🐐'],['coat','🧥']],[['moon','🌙'],['spoon','🥄']],[['cake','🎂'],['snake','🐍'],['lake','🏞️']],[['mouse','🐭'],['house','🏠']],[['fish','🐟'],['dish','🍽️']]];
const COLOURS={red:['🍎','🍓','🍒','🍅'],yellow:['🍌','🌽','🍋','🧀'],green:['🥦','🥒','🍏','🥬'],orange:['🍊','🥕','🎃'],purple:['🍇','🍆'],blue:['🫐']};
const ANIMALS=[['🐮','moo'],['🐶','woof'],['🐱','meow'],['🐑','baa'],['🐸','ribbit'],['🦁','roar'],['🐷','oink'],['🐴','neigh'],['🐝','buzz'],['🦆','quack'],['🐔','cluck'],['🐍','hiss']];
const SHADES=['🐘','🦒','🐢','🐟','🦋','🚗','🏠','🌳','⭐','🎈','🐱','🦆'];
const SHAPES=['circle','square','triangle','rectangle','star'];
const PATSET=['🔴','🔵','🟡','🟢','⭐','🌙','🍎','🍌'];
const SENTENCES=[['The','cat','sat'],['I','like','red','apples'],['Ginny','can','fly'],['We','count','to','ten'],['The','sun','is','hot'],['A','frog','can','jump']];
const STORY_CH=['🐱','🐶','🐸','🦁','🐰','🐼'],STORY_PL=[['🏰','a tall castle'],['🌳','a big green forest'],['🌊','the blue sea'],['🌙','the moon'],['🏔️','a snowy mountain']],STORY_OB=[['🔑','a golden key'],['🎂','a yummy cake'],['⚽','a bouncy ball'],['⭐','a shiny star'],['🎈','a red balloon']];

/* how Ginny says letters: names for "the letter B", sounds for "starts with the sound B" */
const LETNAME={A:'ay',B:'bee',C:'see',D:'dee',E:'ee',F:'eff',G:'gee',H:'aitch',I:'eye',J:'jay',K:'kay',L:'el',M:'em',N:'en',O:'oh',P:'pee',Q:'queue',R:'are',S:'ess',T:'tee',U:'you',V:'vee',W:'double you',X:'ex',Y:'why',Z:'zee'};
const LETSND={A:'aah',B:'buh',C:'kuh',D:'duh',E:'eh',F:'fff',G:'guh',H:'huh',I:'ih',J:'juh',K:'kuh',L:'lll',M:'mmm',N:'nnn',O:'ah',P:'puh',Q:'kwuh',R:'rrr',S:'sss',T:'tuh',U:'uh',V:'vvv',W:'wuh',X:'ks',Y:'yuh',Z:'zzz'};
const VSTYLES={gentle:{n:'Gentle',rate:.78,pitch:1.2},bright:{n:'Bright',rate:.86,pitch:1.4},natural:{n:'Natural',rate:.88,pitch:1.0}};
