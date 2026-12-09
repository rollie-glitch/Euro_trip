/* The Broken Timeline: one chapter per AP European History unit. Each playable chapter lists its 10 enemies (sprite, optional recolor, ability).
   Questions for every chapter come from that unit's round builder (civ.js). Used by Battle Mode on every machine and by the quest page.
   CHAPTER_PLAN lists all nine chapters so the quest map can show the ones still being built. */
(function(){
const e=(sp,name,bg,ab,taunt,lore,fall,o={})=>({sp,name,bg,ab,taunt,lore,fall,hp:o.boss?8:4,ac:o.ac||(o.boss?12:10),dmg:o.boss?2:1,boss:!!o.boss,rc:o.rc});
const CHAPTER_PLAN=[
 {n:1,title:'The Shattered Renaissance',unit:'Unit 1: Renaissance and Exploration',era:'c. 1450–1648'},
 {n:2,title:'The Cracked Church',unit:'Unit 2: Age of Reformation',era:'c. 1450–1648'},
 {n:3,title:'Crowns and Parliaments',unit:'Unit 3: Absolutism and Constitutionalism',era:'c. 1648–1815'},
 {n:4,title:'The Age of Reason',unit:'Unit 4: Scientific, Philosophical, and Political Developments',era:'c. 1648–1815'},
 {n:5,title:'Liberty, Terror, Empire',unit:'Unit 5: Conflict, Crisis, and Reaction in the Late 18th Century',era:'c. 1648–1815'},
 {n:6,title:'Steam and Smoke',unit:'Unit 6: Industrialization and Its Effects',era:'c. 1815–1914'},
 {n:7,title:'Isms and Nations',unit:'Unit 7: 19th-Century Perspectives and Political Developments',era:'c. 1815–1914'},
 {n:8,title:'The World on Fire',unit:'Unit 8: 20th-Century Global Conflicts',era:'c. 1914–present'},
 {n:9,title:'Walls and Bridges',unit:'Unit 9: Cold War and Contemporary Europe',era:'c. 1914–present'}];
const CHAPTERS=[
 {n:1,title:'The Shattered Renaissance',unit:'Unit 1: Renaissance and Exploration',banner:'florence',
  intro:['You were supposed to be cleaning out your history teacher\'s storage closet. Instead you found the Chronoscope: a brass device covered in dials, still warm, with a note taped to it. "The Unmaker is loose. Fix what it breaks. —V."',
   'The Unmaker is a creature of pure paradox, smashing European history into glittering Chrono Shards. Its first target is the Renaissance. The Chronoscope hums, the Workshop fades, and you land in Florence in 1480, where history is starting to bend. Every enemy here is a piece of the past the Unmaker has twisted. Set it straight with the real history.'],
  outro:'The Renaissance and the Age of Discovery are back on course.',
  next:'The Unmaker fled to Wittenberg in 1517, where a monk is about to publish a list of complaints against the Church. The Church is about to crack, and the Unmaker wants to shatter it completely.',
  unitN:1,enemies:[
   e('rat','Plague Rat','florence','rabid','Squeak! The plague took a third of Europe. Who will work the fields now?','A rat left over from the Black Death, still scurrying through 1480. It wants you to forget how the plague reshaped Europe.','The rat flees. With fewer workers after the plague, wages rose and wealth gathered in fewer hands, and some of that wealth paid for the Renaissance.'),
   e('monk','The Old Schoolman','florence','surge','Why read Cicero himself? My teachers\' commentaries on Aristotle are all you need!','A university master who wants the classics kept behind layers of old commentary.','The schoolman\'s notes scatter. Humanists went back to the original texts and read them for themselves.',{ac:11,rc:{b:'#5a5a6e',d:'#3a3a4a'}}),
   e('scroll','The Forged Donation','court','burrow','I am ancient! I am authentic! Whatever you do, don\'t study my Latin!','A document claiming Emperor Constantine handed the West to the pope. The Unmaker wants everyone to keep believing it.','Its Latin gives it away. Humanist philology exposes the forgery.',{ac:11}),
   e('knight','Condottiero Captain','florence','swoop','My lances fight for whichever city pays the most. Loyalty costs extra.','A mercenary captain for hire in Italy\'s feuding city-states.','The captain rides off to a better offer. Italy\'s divided, war-torn states pushed Machiavelli to rethink politics.',{ac:11}),
   e('monk','The Bonfire Preacher','florence','guards','Throw them on the fire! The paintings, the poetry, the mirrors, all of it!','A fiery friar, twisted by the Unmaker, who wants to burn Florence\'s art and books.','The bonfire fizzles out. The paintings, books, and classical learning survive.',{boss:1,rc:{b:'#2a1418',d:'#c4203f',y:'#ff9f1c'}}),
   e('press','The Runaway Press','printshop','thief','CLANK! A THOUSAND COPIES BEFORE A MONK FINISHES ONE PAGE! ALL OF THEM WRONG!','A printing press the Unmaker jammed into overdrive, spitting out pages full of scrambled facts.','The press calms down and prints the truth. Ideas now travel faster than ever before.',{ac:11}),
   e('king','The New Monarch','court','armor','One kingdom. One tax. One army. One church. All of them mine.','A crowned paradox stitched together from three centralizing kings at once.','The monarch\'s grip loosens for now. But the centralized state is here to stay.',{ac:11,rc:{r:'#1d3a7a',c:'#c9a227'}}),
   e('kraken','Kraken of the Sea of Darkness','voyage','regen','Beyond the edge of the map, sailor, there is only ME.','Sailors\' fear of the open ocean, given tentacles. Only new navigation can beat it.','The kraken sinks. Compass, astrolabe, and caravel carry you past the edge of the map.',{ac:11}),
   e('conquistador','Gilded Conquistador','voyage','lockon','Gold, glory, and the Gospel. Mostly gold.','A conqueror chasing the riches of the Americas, leaving disease and destruction in his wake.','The conquistador retreats. The cost of conquest was paid by millions of Indigenous people.',{ac:12}),
   e('paradox','The Unmaker','rift','corner','Every fact you fix, I can break again. History is mine to unmake.','The creature of paradox itself, made of broken moments and stolen centuries.','The Unmaker shatters into a storm of shards and flees forward in time, toward 1517.',{boss:1,ac:13})]}
];
CHAPTERS.forEach(ch=>{const U=()=>UNITS[ch.unitN];
  ch.rounds=seed=>{const reg=[],boss=[];for(let j=0;j<6;j++)U().build(Arcade.mulberry(seed+j*977)).forEach(r=>(r.boss?boss:reg).push(r));
    const seen=new Set(),uniq=a=>a.filter(r=>{const k=r.boss?r.id:r.cards.map(c=>c.id).join();if(seen.has(k))return false;seen.add(k);return true});return{reg:uniq(reg),boss:uniq(boss)}};
  ch.steps=(r,rand)=>U().steps(r,rand);ch.visual=(r,st,steps)=>U().visual(r,st,steps);ch.ticket=r=>U().ticket(r)});
window.CHAPTERS=CHAPTERS;window.CHAPTER_PLAN=CHAPTER_PLAN;
})();
