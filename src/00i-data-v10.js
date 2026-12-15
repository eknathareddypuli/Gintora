/* ===== 00i-data-v10.js : v10 content only (drawing games, four-ways checks, garden, path). No logic. ===== */
/* dot-to-dot pictures, points on a 0..100 board, in drawing order */
const DOTP=(()=>{
 const star=[],heart=[];
 for(let i=0;i<10;i++){const a=(-90+i*36)*Math.PI/180,r=i%2?19:46;star.push([Math.round(50+r*Math.cos(a)),Math.round(54+r*Math.sin(a))]);}
 for(let i=0;i<14;i++){const t=i/14*2*Math.PI,x=16*Math.pow(Math.sin(t),3),y=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);heart.push([Math.round(50+x*2.6),Math.round(46-y*2.6)]);}
 return [
  {id:'star',n:'a star',col:'#ffd36b',pts:star},
  {id:'house',n:'a house',col:'#ff9d7a',pts:[[20,90],[20,50],[50,20],[80,50],[80,90],[60,90],[60,66],[40,66],[40,90]]},
  {id:'fish',n:'a fish',col:'#6fd3f0',pts:[[8,50],[24,33],[46,25],[66,32],[80,44],[93,30],[93,70],[80,56],[66,68],[46,75],[24,67]]},
  {id:'boat',n:'a boat',col:'#7bb8ff',pts:[[10,64],[46,64],[46,14],[82,56],[56,56],[56,64],[92,64],[76,86],[24,86]]},
  {id:'rocket',n:'a rocket',col:'#c9a6ff',pts:[[50,6],[66,26],[66,64],[82,84],[62,78],[56,94],[44,94],[38,78],[18,84],[34,64],[34,26]]},
  {id:'tree',n:'a tree',col:'#7bd88f',pts:[[50,6],[72,28],[62,34],[80,56],[56,58],[56,92],[44,92],[44,58],[20,56],[38,34],[28,28]]},
  {id:'heart',n:'a heart',col:'#ff8fb3',pts:heart}
 ];
})();
/* shape builder pictures: slots are {k:kind,x,y,w,h,c:colour} on a 0..100 board */
const SHAPEP=[
 {id:'house',n:'a house',slots:[{k:'square',x:22,y:46,w:56,h:44,c:'#ffb38a'},{k:'triangle',x:16,y:14,w:68,h:34,c:'#ff7b5c'},{k:'rectangle',x:42,y:62,w:16,h:28,c:'#8a5a3c'},{k:'square',x:28,y:54,w:12,h:12,c:'#bfe6ff'}]},
 {id:'rocket',n:'a rocket',slots:[{k:'rectangle',x:38,y:30,w:24,h:48,c:'#e9eef7'},{k:'triangle',x:38,y:8,w:24,h:24,c:'#ff7b5c'},{k:'triangle',x:18,y:58,w:20,h:24,c:'#6fa8ff'},{k:'triangle',x:62,y:58,w:20,h:24,c:'#6fa8ff'},{k:'circle',x:42,y:40,w:16,h:16,c:'#9fe8ff'}]},
 {id:'boat',n:'a boat',slots:[{k:'half',x:14,y:58,w:72,h:28,c:'#8a5a3c'},{k:'rectangle',x:48,y:18,w:5,h:40,c:'#6b4a30'},{k:'triangle',x:54,y:20,w:28,h:36,c:'#fff'}]},
 {id:'robot',n:'a robot',slots:[{k:'square',x:30,y:10,w:40,h:34,c:'#b8c4d6'},{k:'rectangle',x:34,y:46,w:32,h:38,c:'#9aa8bd'},{k:'circle',x:37,y:20,w:10,h:10,c:'#ffd36b'},{k:'circle',x:53,y:20,w:10,h:10,c:'#ffd36b'},{k:'rectangle',x:16,y:48,w:14,h:30,c:'#b8c4d6'},{k:'rectangle',x:70,y:48,w:14,h:30,c:'#b8c4d6'}]},
 {id:'tree',n:'a tree',slots:[{k:'rectangle',x:44,y:54,w:12,h:36,c:'#8a5a3c'},{k:'circle',x:24,y:10,w:52,h:52,c:'#7bd88f'},{k:'circle',x:14,y:34,w:26,h:26,c:'#5fc47a'},{k:'circle',x:60,y:34,w:26,h:26,c:'#5fc47a'}]}
];
const SHAPE_NAME={square:'square',triangle:'triangle',rectangle:'rectangle',circle:'circle',half:'half circle'};
/* colour by number pictures: regions are {s:shape,a:[args],n:number}; legend maps numbers to colours */
const CBN_COL={1:'#ff7b5c',2:'#ffd36b',3:'#7bd88f',4:'#6fa8ff',5:'#b58cff',6:'#ff8fb3'};
const CBN_NAME={1:'orange',2:'yellow',3:'green',4:'blue',5:'purple',6:'pink'};
const CBNP=[
 {id:'fish',n:'a fish',r:[{s:'e',a:[48,52,30,20],n:1},{s:'p',a:[[76,52],[96,34],[96,70]],n:2},{s:'c',a:[36,46,5],n:4},{s:'p',a:[[44,32],[58,16],[62,34]],n:5},{s:'p',a:[[44,72],[58,88],[62,70]],n:5}]},
 {id:'house',n:'a house',r:[{s:'r',a:[22,48,56,42],n:1},{s:'p',a:[[14,50],[50,16],[86,50]],n:6},{s:'r',a:[44,62,14,28],n:5},{s:'r',a:[28,56,12,12],n:4},{s:'c',a:[86,16,9],n:2}]},
 {id:'flower',n:'a flower',r:[{s:'c',a:[50,24,13],n:1},{s:'c',a:[74,40,13],n:1},{s:'c',a:[64,66,13],n:1},{s:'c',a:[36,66,13],n:1},{s:'c',a:[26,40,13],n:1},{s:'c',a:[50,46,12],n:2},{s:'r',a:[46,58,8,34],n:3},{s:'p',a:[[54,76],[78,62],[76,82]],n:3}]},
 {id:'rocket',n:'a rocket',r:[{s:'r',a:[38,30,24,46],n:6},{s:'p',a:[[38,30],[50,6],[62,30]],n:1},{s:'p',a:[[38,56],[18,80],[38,76]],n:4},{s:'p',a:[[62,56],[82,80],[62,76]],n:4},{s:'c',a:[50,46,8],n:5},{s:'p',a:[[42,76],[50,96],[58,76]],n:2}]}
];
/* draw what you hear */
const HEARP=['a red balloon floating up','a fish with three bubbles','a big yellow sun with a smiley face','a house with a round door','a caterpillar with five legs','a tall tree with two birds','a rainbow over a hill','a snail with a swirly shell','a cat with long whiskers','a boat on blue waves','a flower with four petals','a rocket going to the moon','a happy cloud with raindrops','a dragon with big wings','an ice cream with two scoops','a bus with square windows','a butterfly with spotty wings','a kite with a long tail','a worm in the grass','a star with a face','a train with three carriages','a turtle with a patterned shell','a spider on a web','a robot waving hello'];
/* colour mixing */
const MIXC={r:{c:'#ff5a6e',n:'red',e:'🔴'},y:{c:'#ffe14d',n:'yellow',e:'🟡'},b:{c:'#4d8dff',n:'blue',e:'🔵'}};
const MIXN={3:['orange','🟠','red and yellow'],5:['purple','🟣','red and blue'],6:['green','🟢','yellow and blue'],7:['brown','🟤','all three']};
/* four-ways concepts: movement for each number (child taps the big button that many times) */
const FOUR_NUM=[1,2,3,4,5,6,7,8,9,10];
const FOUR_MOVE={1:'Jump once!',2:'Clap two times!',3:'Stamp three times!',4:'Tap your knees four times!',5:'Wiggle five times!',6:'Nod six times!',7:'Spin seven little times!',8:'Pat your head eight times!',9:'Flap nine times!',10:'Do ten happy hops!'};
const MOVE_BTN={1:'🦘',2:'👏',3:'🦶',4:'🙌',5:'💃',6:'🙂',7:'🌀',8:'🤚',9:'🪽',10:'🐇'};
const GALLERY_BRUSH=[['glow','🌟','Glow'],['ribbon','🌈','Ribbon'],['stars','⭐','Stars'],['flowers','🌸','Flowers'],['hearts','💖','Love']];
const MOTIONS=[['float','🫧','Float'],['wiggle','💃','Wiggle'],['sway','🌬️','Sway'],['flutter','🦋','Flutter'],['breathe','💓','Breathe'],['bounce','🪁','Bounce']];
Object.assign(SPECIAL,{
 v10_dots:'Tap the dots in order. Follow the numbers!',v10_dots_done:'You joined them all! Look what appeared!',v10_dots_hint:'The next one is glowing for you.',
 v10_mirror:'Draw on one side. I will copy it on the other!',v10_shapes:'Pick a shape, then tap where it fits.',v10_shapes_done:'You built it! Every shape fits just right.',
 v10_hear:'Listen, then draw what you hear. There is no wrong way to draw.',v10_mix:'Paint with two colours on the same spot. Watch what happens!',
 v10_brush:'Try the sparkly brushes on the night sky.',v10_cbn:'Find the number, then tap the matching colour.',v10_cbn_done:'All coloured in! What a beautiful picture!',
 v10_sand:'Draw with your finger in the sand. Swish!',v10_dnum:'Draw it any way you like. The faint shape is here to help.',v10_dnum_yes:'Beautiful! I can see it.',v10_dnum_try:'Lovely drawing! Let us trace it once with the helper, then try again.',
 v10_anim:'Pick a picture and choose how it moves!',v10_anim_none:'Draw a picture first, then I can bring it to life.',v10_saved:'Saved to My pictures!',
 v10_garden:'Look how your garden is growing!',v10_garden_tap:'Mmm, that smells lovely.',v10_path:'Do as many as you like. Take all the time you like.',
 v10_four_see:'First, look closely. Which one shows it?',v10_four_hear:'Now listen. Which one did you hear?',v10_four_move:'Now move your body!',v10_four_draw:'Last, draw it!',v10_four_done:'You know it four different ways! A flower grows in your garden.',
 v10_start_fresh:'Start fresh? Tap again to be sure.',v10_eve:'Evening colours are on. Cosy and calm.'
});
