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
