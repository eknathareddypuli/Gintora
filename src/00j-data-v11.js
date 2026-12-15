/* ---------- v11 data: story maker 2, voice lines ---------- */
const SM_CH=[['🐱','Milo the cat','Milo'],['🐶','Pip the puppy','Pip'],['🐸','Freddo the frog','Freddo'],['🦁','Leo the lion','Leo'],['🐰','Rosie the rabbit','Rosie'],['🐼','Bamboo the panda','Bamboo'],['🐘','Ellie the elephant','Ellie'],['🦉','Olly the owl','Olly']];
const SM_PL=[['🏰','the tall castle','Its stone walls were cool and its windows glittered in the sun.'],['🌳','the whispering forest','Tall trees swayed and the leaves rustled like soft paper.'],['🌊','the sparkling sea','The waves rolled in and tiny shells shimmered at the edge.'],['🌙','the silver moon','The ground was dusty and the stars twinkled all around.'],['🏔️','the snowy mountain','The air was crisp and the peak was wrapped in clouds.'],['🌻','the golden meadow','Butterflies drifted over flowers of every colour.']];
const SM_OB=[['🔑','a golden key','{S} opened a tiny gate with the key, and the bird hopped through to its nest.'],['🎂','a yummy cake','{S} shared the cake, and the bird felt strong enough to fly up to its nest.'],['🪁','a bright kite','{S} flew the kite high, and the bird rode the breeze straight to its nest.'],['⭐','a shiny star','{S} held up the star, and its glow lit the way to the nest.'],['🏮','a warm lantern','{S} carried the lantern, and its soft light showed the path to the nest.'],['🥁','a little drum','{S} tapped the drum, and the whole bird family followed the happy beat home.']];
const SM_FIX={go:'One calm morning, {C} walked to {P}.',find:'There, {S} found {O} and picked it up with care.',voice:'Suddenly {S} heard a tiny voice.',bird:'A little bird could not reach its nest.',end:'The bird chirped a happy thank you, and {S} smiled all the way home.'};
const SM_MAX=6;
Object.assign(SPECIAL,{
 v11_quiet:'Calm start is on. Ginny waits quietly until you tap.',
 v11_sm:'Pick who, where, and what they found.',v11_sm_saved:'Story saved. You can read it again any time.',
 v11_times:'Groups of things. Tap each row to count.',v11_times_q:'How many altogether?',v11_times_ok:'Yes! You counted the whole picture.',v11_times_try:'Count the rows again. You can do it.',v11_times_nudge:'Start with the top row.',
 v11_mdraw:'Maths you can draw and move!',v11_pizza:'Choose how to cut the pizza. Then tap slices.',v11_pizza_ok:'Yes! That is the right amount.',v11_clock:'Drag the long hand to set the time.',v11_clock_ok:'Yes! That is the right time.',
 v11_clock_hint1:'The long hand shows the minutes. Try moving it.',v11_clock_hint2:'The short hand points to the hour. Try the arrows.',
 v11_safe:'This is a self-check, not an independent certification.'
});
