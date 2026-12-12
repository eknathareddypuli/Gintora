/* ===== 00d-data-v4.js : recurring friends, songs for every skill, letter and number personalities ===== */
const FRIENDS=[
 {id:'hoot',name:'Hoot',sp:'owl',w:['garden','ocean','space','bonds','tower'],tag:'loves counting'},
 {id:'fenn',name:'Fenn',sp:'fox',w:['phonics','meadow','pond','tales'],tag:'loves sounds and stories'},
 {id:'tilly',name:'Tilly',sp:'turtle',w:['explore','wonder','little','trail'],tag:'looks closely, goes slowly'},
 {id:'mira',name:'Mira',sp:'mouse',w:['life','feel','market','bakery'],tag:'loves being kind'},
 {id:'zip',name:'Zip',sp:'firefly',w:['puzzle','hop','clock'],tag:'lights up puzzles and bedtime'}];
const WORLD_FRIEND={};FRIENDS.forEach(f=>f.w.forEach(w=>{WORLD_FRIEND[w]=f.id;}));
Object.assign(SPECIAL,{
 fr_hoot_hi:'Hoo-hoo! I am Hoot. I love counting. Shall we count together?',fr_hoot_cheer:'Hoo-ray! You counted like a champion!',fr_hoot_tap:'Hoo! One, two, three!',
 fr_fenn_hi:'Hello, I am Fenn! I love sounds and stories.',fr_fenn_cheer:'Super sounds! I heard every one!',fr_fenn_tap:'Sss, mmm, aaa. Sound it out with me!',
 fr_tilly_hi:'Hello, I am Tilly. I like to go slowly and look closely.',fr_tilly_cheer:'Well done. Slow and steady finds the answer.',fr_tilly_tap:'There is so much to discover!',
 fr_mira_hi:'Squeak! I am Mira. I love being kind.',fr_mira_cheer:'That was kind and clever. Thank you!',fr_mira_tap:'Squeak! Kind friends make a happy day.',
 fr_zip_hi:'Bzzz! I am Zip. I light up puzzles and bedtime.',fr_zip_cheer:'Zip zap! My light is glowing for you!',fr_zip_tap:'Glow, glow, goodnight.'});
/* every letter and number has a way of moving when tapped */
const PERS={S:'slither',B:'bounce',O:'roll',I:'stretch',M:'swing',W:'swing',Z:'zoom',A:'hop',T:'stretch',L:'stretch',C:'chomp',D:'bounce',E:'wiggle',F:'wiggle',G:'roll',H:'hop',J:'swing',K:'shake',N:'wiggle',P:'bounce',Q:'roll',R:'shake',U:'swing',V:'zoom',X:'spin',Y:'wiggle',
 0:'roll',1:'stretch',2:'swing',3:'bounce',4:'spin',5:'wiggle',6:'spin',7:'zoom',8:'roll',9:'swing'};
/* songs for every skill: each song belongs to the worlds it supports */
Object.assign(SONGS.ten,{w:['garden']});Object.assign(SONGS.skip,{w:['trail']});
if(SONGS.abc)SONGS.abc.w=['meadow'];if(SONGS.days)SONGS.days.w=['clock'];if(SONGS.colours)SONGS.colours.w=['little'];if(SONGS.breathe)SONGS.breathe.w=['feel'];
const S4=(title,emoji,bpm,w,lines)=>({title,emoji,bpm,w,lines});
Object.assign(SONGS,{
 num20:S4('Count to Twenty','🔢',96,['garden'],['One, two, three, four, five!','Six, seven, eight, nine, ten!','Eleven, twelve, thirteen, fourteen!','Fifteen, sixteen, seventeen!','Eighteen, nineteen, twenty!','Twenty! Ginny counted them all!']),
 sounds:S4('The Sound Song','🔊',96,['phonics'],['S says sss, like a snake.','A says aaa, like an ant.','T says t, tap tap tap.','P says p, pop pop pop.','I says i, itch itch itch.','N says nnn, nice and neat.','Now sing them all together!','S, A, T, P, I, N!']),
 feelings:S4('All My Feelings','💛',80,['feel'],['Happy, happy, smile and shine.','Sad, sad, a tear may fall.','Cross, cross, take a breath.','Scared, scared, hold a hand.','Every feeling comes and goes.','Tell a friend how you feel.','You are loved just as you are.']),
 hands:S4('Wash Your Hands','🧼',100,['life'],['Wet your hands, one two three.','Soap goes bubble, bubble, bubble.','Rub your palms, rub rub rub.','Rub the backs, rub rub rub.','Rub your fingers, in and out.','Rinse them clean, splash splash splash.','Dry them well, pat pat pat.','Clean hands, hooray!']),
 tidy:S4('Tidy Up Time','🧺',104,['life'],['Put the toys back in the box.','Put the books back on the shelf.','Fold the blanket, one two three.','Tidy up, tidy up, hooray!']),
 doubles:S4('Doubles Dance','💃',100,['ocean'],['One and one is two.','Two and two is four.','Three and three is six.','Four and four is eight.','Five and five is ten.','Doubles are double fun!']),
 blast:S4('Blast Off!','🚀',108,['space'],['Ten, nine, eight, seven!','Six, five, four, three!','Two, one, blast off!','Up we go to the stars!']),
 pattern:S4('Pattern Parade','🧩',104,['puzzle'],['Red, blue, red, blue.','Clap, stomp, clap, stomp.','Star, moon, star, moon.','What comes next? You know!','Patterns repeat again and again.']),
 rhyme:S4('Rhyme Time','🐸',96,['pond'],['Cat and hat and bat.','Dog and frog and log.','Bee and key and tree.','Star and car and jar.','Words that rhyme sound the same.','Can you find another one?']),
 senses:S4('Five Senses','👀',88,['wonder'],['I see with my eyes.','I hear with my ears.','I smell with my nose.','I taste with my tongue.','I touch with my hands.','Five senses help me explore.']),
 once:S4('First, Next, Then, Last','📖',84,['tales'],['First, the sun came up.','Next, Ginny opened her eyes.','Then she flew to the hill.','Last, she waved goodnight.','First, next, then, last.','That is how a story goes.']),
 ten2:S4('Make Ten','🧁',96,['bonds'],['One and nine make ten.','Two and eight make ten.','Three and seven make ten.','Four and six make ten.','Five and five make ten.','Ten is a friendly number.']),
 place:S4('Ones, Tens, Hundreds','🗼',92,['tower'],['Ten ones make one ten.','Ten tens make one hundred.','Hundreds, tens and ones.','Build a number, tall and strong.']),
 explorer:S4('Explorer March','🔬',100,['explore'],['Look up high at the sky.','Look down low at the ground.','Plants grow tall in the sun.','Animals live all around.','Ask a question, find out why.','Explorers never stop!']),
 five:S4('Count by Fives','🖐️',108,['trail'],['Five, ten, fifteen, twenty!','Twenty-five, thirty, thirty-five, forty!','Forty-five, fifty, high five!','Count by fives, jive jive jive.']),
 half:S4('Half and Half','🥧',92,['bakery'],['Cut it in two, equal parts.','One half and one half.','Cut it in four, equal parts.','Share it fair, share it right.']),
 hop:S4('Lily Pad Hop','🪷',104,['hop'],['Hop on one, hop on two!','Hop on three, hop on four!','Add a hop, add another.','Splash! Lily pad five!']),
 tick:S4('Tick Tock Time','🕐',96,['clock'],["Tick tock, one o'clock.","Tick tock, two o'clock.",'Long hand up at the twelve.','Short hand tells the hour.','Tick tock, time to play.']),
 coins:S4('Shop with Coins','🪙',100,['market'],['One coin, two coins, three.','A coin for an apple.','Two coins for a pear.','Count them up, one by one.','Shopping is fun with Ginny.']),
 goodnight:S4('Goodnight Ginny','🌙',60,['bed'],['The moon is up, the stars are bright.','Ginny yawns and says goodnight.','Close your eyes, breathe in slow.','Dream of dragons, soft and low.','Goodnight, sleep tight.'])});
/* a gentle tune is made for every song: pentatonic, rising and falling, always coming home to the first note */
const PENT=[0,2,4,7,9,12,14,16,19,21];
function melodyFor(S){
 const shape=[[0,1,2,3,2,1],[2,3,4,3,2,1],[1,2,3,2,1,0],[0,1,2,1,0,0]];
 return S.lines.map((l,li)=>{const n=l.split(' ').length,sh=shape[li%4],last=li===S.lines.length-1;
  return Array.from({length:n},(_,i)=>last&&i===n-1?0:PENT[Math.min(PENT.length-1,sh[Math.floor(i*sh.length/n)]+(li>=4?1:0))]);});
}

/* ===== Helpers' Town, more life skills: everyday India and home, all original, gentle, no scary pictures ===== */
Object.assign(LHT,{home:{e:'🏡',n:'Helping at home'},earth:{e:'🌍',n:'Caring for Earth'},road:{e:'🚦',n:'Road safety'}});
LH.push(
 [0,'home','Mum is laying the table for lunch.',['🍽️','Help put the plates'],[['📱','Keep watching a screen'],['🛏️','Go back to bed']],'Small jobs at home make everyone smile.'],
 [0,'home','Your shoes are by the door. Where do they go?',['👟','On the shoe rack'],[['🛏️','On the bed'],['🍚','On the table']],'Putting things in their place keeps home tidy.'],
 [0,'earth','There is an empty paper cup.',['🗑️','Put it in the bin'],[['🌳','Drop it on the grass'],['🛝','Leave it on the slide']],'Bins keep our parks and streets clean.'],
 [0,'road','The traffic light is red.',['✋','Stop and wait'],[['🏃','Run across'],['🚲','Ride on']],'Red means stop. We wait for green.'],
 [0,'health','You feel a sneeze coming.',['💪','Sneeze into your elbow'],[['🤲','Sneeze on a friend'],['🙊','Sneeze into the food']],'An elbow catches the germs.'],
 [0,'manners','Granny gives you a gift.',['🙏','Say thank you'],[['🙈','Look away'],['😠','Say nothing and grab']],'Thank you makes people feel happy.'],
 [0,'earth','The tap is dripping.',['🚰','Turn it off tight'],[['💧','Leave it running'],['🙈','Walk away']],'Water is precious. Every drop counts.'],
 [1,'road','You sit in a car or an auto. What keeps you safe?',['🪢','Wear the seat belt'],[['🧍','Stand up inside'],['🤸','Climb on the seat']],'Seat belts keep us safe on every ride.'],
 [1,'road','Where do we walk on a road with no footpath?',['🚶','On the side, facing the traffic'],[['🛣️','In the middle'],['🏃','Behind a parked car']],'Walk on the side, hold a grown-up hand.'],
 [1,'safe','You smell smoke at home.',['📣','Tell a grown-up fast'],[['🛏️','Hide under the bed'],['🔥','Go and look']],'Tell a grown-up and get out. Do not hide.'],
 [1,'safe','The plug socket has little holes. What do we do?',['🙅','Never touch it'],[['✏️','Poke a pencil in'],['🔩','Put a key in']],'Only grown-ups touch plugs and sockets.'],
 [1,'safe','It is Diwali. Someone lights a firecracker.',['👀','Watch from far away'],[['🤚','Hold it in your hand'],['🏃','Run close to it']],'Sparklers and crackers are for grown-ups. We stay back.'],
 [1,'health','It is the monsoon. There is a muddy puddle.',['☂️','Walk around it'],[['🦟','Splash and drink it'],['🍬','Eat sweets in it']],'Dirty water can make us sick. Keep it away from our mouth.'],
 [1,'money','Which of these is money?',['🪙','A coin'],[['🍪','A biscuit'],['🔘','A button']],'Coins and notes are money. We use them to buy things.'],
 [1,'manners','You meet an elder at home.',['🙏','Say namaste'],[['📱','Look at your phone'],['🙈','Hide behind the door']],'A kind hello shows respect.'],
 [1,'home','Your little brother wants to play.',['🧸','Share a toy'],[['🙅','Say no and hide it'],['🏃','Run away']],'Sharing makes games more fun.'],
 [2,'earth','We have wet waste, like peel, and dry waste, like paper. What do we do?',['♻️','Keep them in different bins'],[['🗑️','Mix them together'],['🌳','Throw them outside']],'Sorting waste helps it turn into compost or be recycled.'],
 [2,'earth','We are brushing our teeth.',['🚰','Turn the tap off while we brush'],[['💧','Let the tap run'],['🌊','Fill the sink and leave']],'Saving water helps everyone.'],
 [2,'safe','You are lost in a busy market.',['👮','Stay still, ask a shop for help'],[['🏃','Walk away with a stranger'],['🙈','Hide in a corner']],'Stay where you are and ask a helper in uniform or a shop for help.'],
 [2,'safe','What number do we call in an emergency in India?',['🚨','112'],[['📞','555'],['☎️','999']],'In India, 112 is the emergency number. Only grown-ups call it, unless it is a real emergency.'],
 [2,'safe','A bee is buzzing near you.',['🧘','Stay calm and walk away slowly'],[['👋','Wave your arms wildly'],['🏃','Scream and run']],'Calm and slow is the safe way to go.'],
 [2,'money','You have ₹10. A toy costs ₹6. What do you do?',['🐷','Buy it and keep ₹4'],[['🤷','Buy it and ask for more'],['🙅','Not buy anything ever']],'You can buy it, and ₹4 is left to save.'],
 [2,'home','Your room is messy before dinner.',['🧹','Tidy up and put things back'],[['😴','Leave it for tomorrow'],['🎈','Add more toys']],'Tidy rooms are easier to play in.'],
 [2,'kind','A friend does not get the answer right.',['🤝','Help gently and say, try again'],[['😂','Laugh'],['🙈','Ignore them']],'Gentle help makes friends feel brave.'],
 [3,'money','A game costs ₹50. You have ₹30 saved. What is a good plan?',['🐷','Save a bit more each week'],[['😠','Take money from a bag'],['🤷','Ask a friend to pay for you']],'Saving a little each week gets you to the goal.'],
 [3,'money','Which is a need, and which is a want?',['🍚','Food is a need'],[['🎮','A new game is a need'],['🍬','Candy is a need']],'Needs keep us alive and healthy. Wants are nice to have.'],
 [3,'safe','Someone online asks where you live.',['🙅','Do not tell, ask a grown-up'],[['📍','Tell them the address'],['📸','Send a photo of the house']],'Never share where we live with people we do not know.'],
 [3,'earth','The classroom lights are on and no one is there.',['💡','Switch them off'],[['🙈','Leave them on'],['🔌','Turn on every fan too']],'Saving power helps the planet.'],
 [3,'kind','A new boy speaks a different language.',['👋','Smile and show him around'],[['🙈','Stay away'],['😝','Copy how he talks']],'Everyone feels welcome when we include them.'],
 [3,'road','You cycle to the park with friends.',['⛑️','Wear a helmet'],[['🎒','Carry nothing'],['🎧','Wear headphones and not look']],'A helmet protects our head.']
);
/* ---- Ginny's road: spoken stop names ---- */
Object.keys(WORLDS).forEach(w=>{SPECIAL['rd_'+w]='Next stop, '+WORLDS[w].name+'!';});
Object.assign(SPECIAL,{road_done:'You walked the whole road! Pick any stop you like.',road_hi:'This is my road! Tap the glowing stop to go.'});
