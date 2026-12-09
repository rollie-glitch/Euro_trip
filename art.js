/* Pixel art for The Broken Timeline (Euro Trip), forked from the Macro Arcade's Long Rebuild: enemy sprites (16x16, drawn as a left half that is mirrored) and arena backgrounds.
   Each sprite row is 8 characters; '.' is transparent and every other letter maps to a colour in its palette. */
(function(){
const K='#140c24';
const SPRITES={
 peacekeeper:{pal:{k:K,h:'#4da3ff',w:'#e6f2ff',s:'#d9a27a',e:'#1a1033',m:'#8a5a4a',u:'#6b6f4a',a:'#4da3ff',l:'#3a2a20',p:'#5a5e3e',t:'#1a1020'},rows:[
  '...kkkkk','..khhhhh','.khhhhhw','.khhhhhh','.kkkkkkk','..ksssss','..ksesss','..ksssss','...kssmm','..kkuuuu','.kuuuuuu','kauuuuuu','kuuuulll','ksukuuuu','ks.kppkp','...kttk.']},
 guillotine:{pal:{k:K,w:'#8a5a3c',d:'#5a3a24',b:'#c9ccd6',l:'#ffffff',e:'#ff4d6d'},rows:[
  '.kkkkkkk','.kwwwwww','.kwk....','.kwk.kkk','.kwk.kbb','.kwk.kbl','.kwk.kbb','.kwk.kkk','.kwk....','.kwk.k.k','.kwk.kee','.kwkkkkk','.kwwwwww','kkddkkkk','kdddddddd'.slice(0,8),'kkkkkkkk']},
 tank:{pal:{k:K,g:'#5a6b3a',d:'#3a4a24',l:'#8a9b5a',t:'#2a2a2a',w:'#8f9bb3',e:'#ff4d6d'},rows:[
  '........','........','.......k','.......k','.....kkk','....kggg','....kgeg','..kkkggg','.kgggggg','kglggggg','kddddddd','ktktktkt','kwtwtwtw','ktktktkt','.kkkkkkk','........']},
 keg:{pal:{k:K,w:'#a8743a',d:'#6b4a2a',b:'#8f9bb3',f:'#ffd23f',r:'#ff4d6d',e:'#1a1033'},rows:[
  '.......f','......rf','.......k','.......k','...kkkkk','..kwwwww','.kbbbbbb','.kwwwwww','kwwekwww','kwwekwww','kwwwwwww','.kbbbbbb','.kwwwwww','..kwwwww','...kkkkk','........']},
 traveler:{pal:{k:K,h:'#6b3a2a',g:'#ffd23f',l:'#35e0ff',s:'#e0a982',e:'#1a1033',r:'#ff4fd8',c:'#3a4f8a',w:'#ffd23f',b:'#6b4a2a',p:'#2a2440',t:'#1a1020'},rows:[
  '....kkkk','...khhhh','..khhhhh','..kgglgg','..kggggg','..ksesss','..ksssss','...kssss','..krrrrr','.kccrrrc','kcccccrc','kscbbbbw','ks.kpppp','.kc.kppk','..k.kppk','....kttk']},
 monk:{pal:{k:K,b:'#6b4a2a',d:'#4a3020',s:'#e0a982',e:'#1a1033',y:'#d9b25a'},rows:[
  '....kkkk','...kbbbb','..kbbbbb','.kbbdkkk','.kbdksss','.kbdkses','.kbdksss','.kbbdkss','..kbbbbb','.kbbbbbb','kbbsbbbb','kbbsyyyy','kbbbbbby','kdbbbbby','kbbbbbbb','.kkkkkkk']},
 knight:{pal:{k:K,r:'#c4203f',m:'#b8c0d0',d:'#6d7590',e:'#ffd23f',g:'#ffd23f'},rows:[
  '......rr','.....krr','...kkkmm','..kmmmmm','..kmkkkk','..kmkekk','..kmmmmm','...kdmmm','.kkmmrrr','kmmmrrgr','kmmmrrrr','kddkrrrr','.kk.kmmm','...kmmk.','..kddmk.','..kkkkk.']},
 conquistador:{pal:{k:K,m:'#c9ccd6',l:'#ffffff',s:'#d9a27a',e:'#1a1033',b:'#3a2418',r:'#a3202f',p:'#5a3a24',t:'#1a1020'},rows:[
  '.......k','......km','..kkkkmm','kmmmmmmm','.kkkkkkk','..ksssss','..ksesss','..ksssss','..kbbbbb','...kbbbb','.kkmmmmm','kssmmmlm','ks.kmmmm','...krrrr','...kppk.','...kttk.']},
 scroll:{pal:{k:K,d:'#a8743a',p:'#f2e3b8',l:'#9a8a6a',e:'#1a1033',r:'#c4203f'},rows:[
  '..kkkkkk','.kdddddd','kdkddddd','.kpppppp','.kplllll','.kpppppp','.kpeeppp','.kpeeppp','.kpppppp','.kplllll','.kppppkr','.kppppkr','.kplllll','kdkddddd','.kdddddd','..kkkkkk']},
 paradox:{pal:{k:K,g:'#ffd23f',c:'#7ad8ff',y:'#ff4fd8',e:'#ffffff',p:'#a98bff'},rows:[
  'kkkkkkkk','kggggggg','.kcccccc','..kcyyyy','...kcyey','....kcyy','pp...kcy','.pp...ky','..p..kcy','....kccy','...kcccc','..kcccyy','.kccyyyy','kcyyyyyy','kggggggg','kkkkkkkk']},
 raider:{pal:{k:K,b:'#8a5a3c',g:'#35e0ff',w:'#e6fbff',s:'#d9a27a',r:'#c4203f',c:'#6b6f4a',t:'#3a2a20'},rows:[
  '....kkkk','...kbbbb','..kbbbbb','.kbbbbbb','.kkgggkk','.ksgwgks','.kssssss','.krrrrrr','..krrrrr','.kccccrc','kcckcccc','kcckcccc','ksk.kccc','...kcck.','...kcck.','...kttk.']},
 rat:{pal:{k:K,f:'#7d6b8a',p:'#ff8fb1',e:'#a3ff3c',w:'#ffffff'},rows:[
  '........','.kk.....','kppk....','kppkkkkk','.kffffff','.kffffff','kfeekfff','kfeekfff','kfffffff','.kfffffp','.kffffkk','..kffkww','..kfffkw','.kfffffk','kff.kfff','kk..kkkk']},
 golem:{pal:{k:K,m:'#8f9bb3',d:'#4d5670',o:'#c4692f',e:'#ff4d6d'},rows:[
  '...kkkkk','...kmmmm','...kmeem','...kmmmm','.kkkdddd','kmmkmmom','kmokmmmm','kmmkmodm','kmmkmmmm','kddkdddd','.kk.kmmm','....kmok','...kmmk.','...kmok.','..kmmmk.','..kkkkk.']},
 vulture:{pal:{k:K,v:'#4a3d5c',n:'#e07a8f',y:'#ffd23f',e:'#ff4d6d',w:'#8a7fa6'},rows:[
  '........','.....kkk','....knnn','....kenn','....knny','k....kky','wk..kvvv','wvkkvvvv','wvvvvvvv','wwvvvvvv','.wwvvvvv','..wwkvvv','....kvvv','.....kvv','.....yk.','....yy..']},
 baron:{pal:{k:K,h:'#6d6d7a',s:'#c9ccd6',g:'#ffd23f',f:'#c98c63',e:'#ff4d6d',c:'#5a1e2e',m:'#3a2418'},rows:[
  '..s...s.','..ks.ksk','..khhhhh','.khhhhhh','.kgggggg','.kffffff','.kfeefff','.kffffff','.kfmmmmm','..kfffff','.kccccgc','kcccccgc','kccgcccc','kcck.kcc','kffk.kcc','.kk..kkk']},
 gouger:{pal:{k:K,t:'#1d1747',b:'#ff4fd8',f:'#c98c63',e:'#ffd23f',c:'#3c6e5a',g:'#ffd23f',w:'#ffffff'},rows:[
  '...kkkkk','...ktttt','...ktttt','...kbbbb','.kkkkkkk','...kffff','...kfeff','...kffff','...kfwww','..kccccc','.kcgcccc','kccccgcc','kcgccccc','.kccckcc','..kcck.k','..kkk...']},
 wurm:{pal:{k:K,s:'#d9a65a',d:'#a8743a',m:'#5a1e2e',w:'#ffffff',n:'#c4924a'},rows:[
  '...kkkkk','..kwkwkw','.kmmmmmm','.kmwmmmm','.kmmmmmm','..kwkwkw','...kssss','...kdddd','...kssss','...kssss','...kdddd','...kssss','..kssssd','nnnkssss','nnnnnnnn','nnnnnnnn']},
 hound:{pal:{k:K,r:'#c4692f',m:'#8f9bb3',e:'#ff4d6d'},rows:[
  'k.......','kmk.....','kmmk....','.kmmkkkk','..kmmmmm','.kmeemmm','.kmeemmm','..kmmmmr','...kmmkk','..kkrrrr','.krrmrrr','.krrrrmr','.krrrrrr','.kmk.kmk','.kmk.kmk','.kkk.kkk']},
 hoarder:{pal:{k:K,a:'#b08a5a',c:'#4a5a3a',e:'#ffd23f'},rows:[
  '..kk....','.kaak...','kaaaak..','kaaaakkk','kaaakccc','.kkkcccc','.kaakcce','kaaaakcc','kaaaakcc','kaaaakcc','.kkkkccc','...kcccc','...kcccc','...kcckc','...kcc.k','...kkk..']},
 hero:{pal:{k:K,h:'#5a6b3a',g:'#ffd23f',s:'#d9a27a',e:'#1a1033',r:'#a3ff3c',c:'#3c5a8a',b:'#6b4a2a',p:'#4a4a5a',t:'#2a1a10'},rows:[
  '...kkkkk','..khhhhh','.kgggkhh','.khhhhhh','..kssess','..ksssss','..krrrrr','.kccrrcc','kcckcccc','kscccccc','ks.kbbbb','...kpppp','...kppk.','...kppk.','...kttk.','...kkkk.']},
 wraith:{pal:{k:K,w:'#e8e4d0',s:'#b9b4a0',e:'#35e0ff'},rows:['....kkkk','...kwwww','..kwwwww','..kwekww','..kwwwww','..kwwkkk','.kwwwwww','.kwswwww','kwwwwsww','kwswwwww','kwwwswww','.kwwwwws','.kwkwwkw','k.k.kwkw','....k.k.','........']},
 slime:{pal:{k:K,g:'#7ae05a',d:'#3f9e3a',h:'#d6ffc0',e:'#1a1033',c:'#ffd23f'},rows:['........','........','........','......kk','....kkgg','...kgggg','..kghggg','..kggggg','.kggekgg','.kggekgg','kggggggg','kggdgggg','kgggggcg','kdgggggg','kddddddd','.kkkkkkk']},
 drone:{pal:{k:K,m:'#8f9bb3',d:'#4d5670',e:'#ff4d6d',p:'#35e0ff'},rows:['........','........','pppp....','..k.....','..k..kkk','..kkkmmm','....kmmm','...kmmmm','...kmdee','...kmmmm','....kddd','....kd.k','...kd...','........','........','........']},
 counter:{pal:{k:K,b:'#a8743a',w:'#3a2a20',r:'#ff4d6d',y:'#ffd23f',m:'#8f9bb3',e:'#35e0ff'},rows:['..kkkkkk','..kmmmmm','..kmekmm','..kmmmmm','kkkkkkkk','kbbbbbbb','kbwrwywr','kbwywrwy','kbrwywrw','kbwrwywr','kbbbbbbb','kkkkkkkk','...kmk..','...kmk..','..kmmk..','..kkkk..']},
 colossus:{pal:{k:K,g:'#4a3d7a',d:'#2a2048',e:'#ff4d6d',c:'#ff9f1c'},rows:['..kk....','.kggk...','.kgggkkk','..kggggg','..kgeegg','..kggggg','.kkgcggg','kggkgggg','kgggkggc','kggggggg','kgdkgggg','kgdkgcgg','.kk.kggg','....kggd','...kgggd','...kkkkk']},
 imp:{pal:{k:K,r:'#ff4fd8',h:'#ffd23f',e:'#ffffff',w:'#35e0ff'},rows:['.h......','.hk.....','..hkkkkk','..krrrrr','w.krekrr','wwkrrrrr','wwwkrkkk','.wwkrrrr','..krrrrr','..kkrrrr','...krrrr','...krkrr','...krk..','...krk..','..krrk..','..kkkk..']},
 beetle:{pal:{k:K,s:'#2ee59d',d:'#127c7c',e:'#ffd23f'},rows:['...k....','....k...','.....kkk','....kddd','...kdede','...kdddd','k.kkkkkk','.kksssss','k.ksssds','.kksssss','k.ksdsss','.kksssss','..ksssss','...kssss','....kkkk','........']},
 serpent:{pal:{k:K,g:'#a98bff',d:'#6a4c9c',e:'#ffd23f',t:'#ff4d6d'},rows:['kkk.....','kggk....','kegk....','kggk....','.tkgk...','...kgk..','....kgk.','....kggk','...kgggg','..kgdgdg','.kgggggg','kgdgdgdg','kggggggg','.kdddddd','..kkkkkk','........']},
 brute:{pal:{k:K,s:'#7ae05a',p:'#5a1e2e',e:'#ff4d6d'},rows:['...kkkkk','...kssss','...ksess','...kskkk','.kkkssss','ksssssss','ksskssss','ksskssss','kssksssk','kss.kppp','kk..kppp','....kppp','....kpk.','...kppk.','...kssk.','...kkkk.']},
 shark:{pal:{k:K,g:'#8f9bb3',w:'#ffffff',e:'#1a1033',c:'#1d1747',t:'#ff4fd8'},rows:['.......k','......kg','.....kgg','...kkggg','..kggggg','.kgegggg','.kgggggg','kwkwkwkw','.kgggggg','..kccccc','.kccccct','kcccccct','kgcccccc','..kcck.k','..kcck..','..kkkk..']},
 panic:{pal:{k:K,w:'#f3f1ff',i:'#ff4d6d',p:'#1a1033',v:'#a98bff'},rows:['....kkkk','..kkwwww','.kwwvwww','.kwwwwii','kwwwwiii','kwvwiiip','kwwwiipp','kwwwiipp','kwwwwiii','.kwwvwii','.kwwwwww','..kkwwww','....kkkk','...k.k.k','..k..k..','.k...k..']},
 snail:{pal:{k:K,s:'#d9a65a',d:'#a8743a',b:'#7ae05a',e:'#1a1033'},rows:['........','.ek.....','..k.....','..k.kkkk','...ksddd','..ksdsss','..ksddds','.ksdssds','.ksdsdds','.ksddsss','..ksssss','.kbbbbbb','kbbbbbbb','kbbbbbbb','.kkkkkkk','........']},
 press:{pal:{k:K,m:'#4d5670',p:'#8f9bb3',b:'#35a85a',e:'#ffd23f'},rows:['..kkkkkk','..kmmmmm','..kmekmm','..kmmmmm','kkkkkkkk','kpppkppp','kpmpkpmp','kppppppp','kkkkkkkk','.kbbbbbb','..kbbbbb','.kbbbbbb','..kbbbbb','.kmk....','.kmk....','.kkk....']},
 dragon:{pal:{k:K,r:'#c4203f',d:'#7a1e2e',w:'#ffd23f',e:'#ffd23f'},rows:['w.....kk','ww...krr','wwk.krer','wwwkrrrr','wwwkrrkk','.wwkrrrr','..wkrrrr','...kdrdr','...krrrr','...krdrd','..krrrrr','..krdrdr','.krrrrrr','.krk..kr','.kk.....','........']},
 crab:{pal:{k:K,o:'#ff9f1c',d:'#c4692f',e:'#1a1033'},rows:['.kk.....','kook....','ko.k....','kook..k.','.kk..kek','..k...k.','...kkkkk','..kooooo','.koodooo','kooooooo','koodoooo','.kkooooo','k.kkkkkk','.k.k.k..','k.k.k...','........']},
 kraken:{pal:{k:K,t:'#127c7c',l:'#35e0ff',e:'#ffd23f'},rows:['....kkkk','...ktttt','..kttttt','..ktlttt','..kttttt','..kteett','..kttttt','..kttttt','.kktkttk','ktk.ktk.','ktk.ktk.','ktk.ktk.','.kt.kt.k','.kt.kt..','..k..k..','........']},
 bat:{pal:{k:K,b:'#4a3d7a',w:'#6a4c9c',e:'#ff4d6d'},rows:['........','........','........','k.......','wk....k.','wwk..kbb','wwwkkbbb','wwwwkbbe','wwwwwkbb','w.wwwkbb','..w.wkbk','.....kk.','........','........','........','........']},
 emperor:{pal:{k:K,s:'#8f8a7a',d:'#5a564a',r:'#c4203f',g:'#ffd23f',e:'#ffd23f'},rows:['kk.kk.kk','kskksksk','ksssssss','ksdsssds','ksseksss','ksssssss','ksdkkkkk','kssssssr','kgggggrr','krrrgrrr','krrrgrrr','krrrrrrr','kssssdss','kdssssss','ksssdsss','kkkkkkkk']},
 king:{pal:{k:K,g:'#ffd23f',j:'#35e0ff',f:'#c98c63',e:'#a3ff3c',r:'#7a1e4a',c:'#e8b830'},rows:[
  '..g..g..','..gg.gjg','..gggggg','..kfffff','..kfefff','..kfffff','...kffff','.krrrrrr','krrrgrrr','krrrrgrr','krrrrrrr','kffkrrrr','.kkrrrrr','.cccccrr','cccgcccc','cccccccc']}
};
function sprite(id,recolor){
  const base=SPRITES[id],s={rows:base.rows,pal:recolor?{...base.pal,...recolor}:base.pal};let r='';
  s.rows.forEach((half,y)=>{const full=half+[...half].reverse().join('');[...full].forEach((ch,x)=>{if(ch!=='.')r+=`<rect x="${x}" y="${y}" width="1.04" height="1.04" fill="${s.pal[ch]}"/>`})});
  return`<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`;
}
/* stepped (banded) pixel sky */
function sky(cols){const h=60/cols.length;return cols.map((c,i)=>`<rect x="0" y="${(i*h).toFixed(2)}" width="160" height="${(h+.3).toFixed(2)}" fill="${c}"/>`).join('')}
const stars=(n,seed)=>{let s=seed,o='';for(let i=0;i<n;i++){s=(s*9301+49297)%233280;const x=(s/233280)*160;s=(s*9301+49297)%233280;const y=(s/233280)*28;o+=`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width=".8" height=".8" fill="#fff" opacity="${.4+((i*37)%6)/10}"/>`}return o};
const BG={
 cathedral:()=>sky(['#120c24','#1c1236','#261848','#30205a'])+`<g fill="#3a2a5a"><path d="M40 60 V18 L80 2 L120 18 V60Z"/></g><g fill="#0c0818">${[0,1,2,3,4].map(i=>`<rect x="${46+i*15}" y="22" width="6" height="34"/>`).join('')}</g>
  <circle cx="80" cy="16" r="7" fill="#c4203f"/><g fill="#ffd23f" opacity=".8"><circle cx="80" cy="16" r="3"/></g><g fill="#35e0ff" opacity=".35">${[0,1,2,3].map(i=>`<rect x="${53+i*15}" y="26" width="7" height="18"/>`).join('')}</g>
  <g fill="#ffd27a"><rect x="20" y="44" width="2" height="8"/><rect x="138" y="44" width="2" height="8"/></g><g fill="#ff9f1c"><rect x="20" y="42" width="2" height="2"/><rect x="138" y="42" width="2" height="2"/></g><rect x="0" y="54" width="160" height="6" fill="#0a0614"/>`,
 versailles:()=>sky(['#5a8ad0','#7aa6e0','#a8c8ee','#d8e8f8'])+`<g fill="#e8dcc0"><rect x="16" y="22" width="128" height="22"/><rect x="62" y="14" width="36" height="10"/></g><path d="M62 14 L80 6 L98 14Z" fill="#5a6a8a"/>
  <g fill="#5a6a8a"><rect x="16" y="20" width="128" height="3"/></g><g fill="#3a4a7a">${Array.from({length:14},(_,i)=>`<rect x="${20+i*9}" y="27" width="4" height="8"/>`).join('')}</g><g fill="#ffd23f"><rect x="76" y="9" width="8" height="3"/></g>
  <rect x="0" y="44" width="160" height="16" fill="#4a8a3a"/><g fill="#2e6a2a">${Array.from({length:10},(_,i)=>`<path d="M${8+i*16} 52 L${12+i*16} 42 L${16+i*16} 52Z"/>`).join('')}</g><rect x="60" y="46" width="40" height="8" fill="#e8dcc0"/><rect x="68" y="48" width="24" height="4" fill="#7ad8ff"/>`,
 observatory:()=>sky(['#04081c','#081030','#0c1844','#122058'])+stars(40,21)+`<circle cx="36" cy="16" r="6" fill="#e7f0ff"/><g fill="#ffd23f">${[0,1,2,3,4].map(i=>`<circle cx="${100+i*10}" cy="${14+(i%2)*6}" r="${1+(i%3)*.6}"/>`).join('')}</g><path d="M96 14 Q120 4 144 18" stroke="#ffd23f" stroke-width=".4" fill="none" stroke-dasharray="1 1"/>
  <g fill="#1a1a2e"><rect x="60" y="34" width="40" height="20"/><path d="M58 34 Q80 14 102 34Z"/></g><rect x="78" y="18" width="4" height="8" fill="#0a0a1a"/><g fill="#8f9bb3"><path d="M82 22 L98 10 L100 13 L84 25Z"/></g><g fill="#ffd27a" opacity=".7"><rect x="66" y="40" width="4" height="4"/><rect x="90" y="40" width="4" height="4"/></g><rect x="0" y="54" width="160" height="6" fill="#060a18"/>`,
 paris:()=>sky(['#3a1420','#5a1a24','#8a2a24','#c4502a'])+`<g fill="#1e0e14"><rect x="0" y="22" width="34" height="38"/><rect x="38" y="28" width="30" height="32"/><rect x="92" y="24" width="30" height="36"/><rect x="126" y="20" width="34" height="40"/></g>
  <g fill="#ffd27a" opacity=".6">${[[6,28],[20,28],[44,34],[56,34],[98,30],[110,30],[132,26],[146,26]].map(([x,y])=>`<rect x="${x}" y="${y}" width="4" height="5"/>`).join('')}</g>
  <g fill="#2a1a14"><path d="M50 56 L64 44 L74 50 L86 42 L96 50 L110 56Z"/></g><g fill="#5a3a24"><rect x="60" y="46" width="12" height="3" transform="rotate(-20 66 47)"/><rect x="86" y="46" width="14" height="3" transform="rotate(15 93 47)"/></g>
  <rect x="78" y="22" width="1.5" height="22" fill="#1a1010"/><rect x="79.5" y="22" width="5" height="4" fill="#2a4aa0"/><rect x="84.5" y="22" width="5" height="4" fill="#f2f2f2"/><rect x="89.5" y="22" width="5" height="4" fill="#c4203f"/><rect x="0" y="56" width="160" height="4" fill="#140a0c"/>`,
 factory:()=>sky(['#3a3a40','#4a4a4e','#5e5a56','#7a6e60'])+`<g fill="#8a8a8a" opacity=".5"><circle cx="28" cy="10" r="7"/><circle cx="38" cy="6" r="5"/><circle cx="98" cy="8" r="8"/><circle cx="110" cy="4" r="5"/></g>
  <g fill="#2a1a18"><rect x="22" y="14" width="8" height="30"/><rect x="94" y="16" width="8" height="28"/><path d="M0 60 V40 L20 32 V40 L40 32 V40 L60 32 V40 L80 32 V40 L100 32 V40 L120 32 V40 L140 32 V40 L160 32 V60Z"/></g>
  <g fill="#ffb35c" opacity=".8">${Array.from({length:8},(_,i)=>`<rect x="${6+i*20}" y="44" width="5" height="4"/>`).join('')}</g><rect x="0" y="54" width="160" height="6" fill="#140c0a"/><g fill="#5a5a5a"><rect x="0" y="55" width="160" height="1"/></g>`,
 trench:()=>sky(['#3a3a2e','#4e4a36','#6a6040','#8a7a4e'])+`<g stroke="#2a2418" stroke-width=".8" fill="none">${Array.from({length:8},(_,i)=>`<path d="M${i*20} 34 l4 -4 l4 4 l4 -4 l4 4"/>`).join('')}</g><g fill="#2a2418">${Array.from({length:9},(_,i)=>`<rect x="${i*20+1}" y="28" width="1" height="8"/>`).join('')}</g>
  <path d="M0 38 Q40 34 80 38 T160 37 V60 H0Z" fill="#4a3e2a"/><path d="M0 46 H160 V60 H0Z" fill="#2e2618"/><g fill="#5a4a30">${Array.from({length:16},(_,i)=>`<rect x="${i*10}" y="46" width="8" height="2"/>`).join('')}</g><g fill="#7a7a5a" opacity=".5"><circle cx="120" cy="20" r="6"/><circle cx="128" cy="18" r="4"/></g>`,
 berlin:()=>sky(['#1a1e2e','#24283a','#2e3448','#3a4058'])+`<g fill="#141824"><rect x="6" y="18" width="20" height="30"/><rect x="30" y="24" width="16" height="24"/><rect x="118" y="20" width="18" height="28"/><rect x="140" y="26" width="16" height="22"/><rect x="74" y="4" width="3" height="30"/><circle cx="75.5" cy="14" r="4"/></g>
  <rect x="0" y="40" width="160" height="14" fill="#9a9a9a"/><g fill="#7a7a7a">${Array.from({length:16},(_,i)=>`<rect x="${i*10}" y="40" width="1" height="14"/>`).join('')}</g><rect x="0" y="38" width="160" height="3" fill="#b8b8b8"/>
  <g fill="#ff4fd8" opacity=".8"><rect x="20" y="44" width="10" height="2"/></g><g fill="#35e0ff" opacity=".8"><rect x="50" y="46" width="8" height="3"/></g><g fill="#ffd23f" opacity=".8"><rect x="104" y="44" width="12" height="2"/></g><rect x="0" y="54" width="160" height="6" fill="#0e1018"/>`,
 florence:()=>sky(['#2a1840','#4a2450','#8a3b5e','#d0704a','#f2a65a'])+`<g fill="#3a1e2a"><rect x="0" y="38" width="160" height="22"/>
  <path d="M66 38 V30 Q80 12 94 30 V38Z"/><rect x="78" y="10" width="4" height="8"/><rect x="72" y="28" width="16" height="10"/><rect x="104" y="14" width="8" height="26"/><path d="M103 14 L108 9 L113 14Z"/>
  <rect x="8" y="30" width="14" height="10"/><rect x="26" y="26" width="10" height="14"/><rect x="40" y="32" width="18" height="8"/><rect x="120" y="28" width="14" height="12"/><rect x="138" y="32" width="18" height="8"/><rect x="30" y="18" width="4" height="10"/></g>
  <g fill="#c4692f"><path d="M66 38 V30 Q80 14 94 30 V38Z" opacity=".55"/></g><g fill="#ffd27a" opacity=".85"><rect x="12" y="33" width="2" height="2"/><rect x="45" y="34" width="2" height="2"/><rect x="124" y="31" width="2" height="2"/><rect x="146" y="34" width="2" height="2"/><rect x="107" y="20" width="2" height="3"/></g>
  <rect x="0" y="46" width="160" height="14" fill="#1d2a4a"/>${Array.from({length:9},(_,i)=>`<rect x="${i*18+5}" y="${49+(i%3)*3}" width="8" height="1" fill="#5a7ab3"/>`).join('')}<rect x="0" y="45" width="160" height="1" fill="#5a2a3a"/>`,
 printshop:()=>sky(['#2a1a14','#3a2418','#4a2e1c','#5a3820'])+`<g fill="#24140c">${[0,1,2,3,4].map(i=>`<rect x="${i*36+4}" y="0" width="5" height="54"/>`).join('')}<rect x="0" y="6" width="160" height="4"/></g>
  <g fill="#f2e3b8" opacity=".9">${Array.from({length:10},(_,i)=>`<rect x="${12+i*14}" y="${12+(i%2)*2}" width="8" height="10"/>`).join('')}</g><path d="M8 12 H156" stroke="#1a0e08" stroke-width=".6"/>
  <g fill="#1a0e08"><rect x="56" y="22" width="4" height="32"/><rect x="100" y="22" width="4" height="32"/><rect x="52" y="20" width="56" height="5"/><rect x="62" y="34" width="36" height="5"/><rect x="78" y="25" width="4" height="9"/><rect x="58" y="44" width="44" height="3"/></g>
  <g fill="#ffd27a" opacity=".25"><path d="M130 0 L146 0 L160 54 L120 54Z"/></g><rect x="0" y="54" width="160" height="6" fill="#140a06"/>`,
 voyage:()=>sky(['#050a24','#0a1438','#11204c','#1a2e60'])+stars(34,5)+`<g fill="none" stroke="#ffd23f" stroke-width=".5" opacity=".6"><circle cx="130" cy="16" r="8"/><path d="M130 6 V26 M120 16 H140"/></g>
  <rect x="0" y="40" width="160" height="20" fill="#0b2a4a"/>${Array.from({length:12},(_,i)=>`<rect x="${i*14+3}" y="${43+(i%4)*3}" width="7" height="1" fill="#3a6a9a"/>`).join('')}
  <g fill="#2a1a14"><path d="M44 40 L76 40 L72 46 L48 46Z"/><rect x="58" y="16" width="2" height="24"/><rect x="68" y="22" width="1.5" height="18"/></g><path d="M60 17 L60 38 L46 38Z" fill="#e8e4d0"/><path d="M69.5 23 L69.5 38 L78 38Z" fill="#d8d0b8"/><rect x="58" y="14" width="3" height="2" fill="#c4203f"/>`,
 rift:()=>sky(['#0a0420','#160838','#220c4e','#2e1064'])+stars(20,13)+`<g fill="none">${[26,20,14,8].map((r,i)=>`<circle cx="80" cy="28" r="${r}" stroke="${['#a98bff','#ff4fd8','#35e0ff','#ffd23f'][i]}" stroke-width="1.4" stroke-dasharray="${4+i} ${3+i}" opacity=".8"/>`).join('')}</g>
  <g fill="#ffd23f">${Array.from({length:12},(_,i)=>`<rect x="${(79+Math.cos(i*.5236)*31).toFixed(1)}" y="${(27+Math.sin(i*.5236)*31).toFixed(1)}" width="2" height="2"/>`).join('')}</g><circle cx="80" cy="28" r="3" fill="#ffffff"/>
  <rect x="0" y="52" width="160" height="8" fill="#08031a"/><rect x="0" y="52" width="160" height="1" fill="#a98bff" opacity=".5"/>`,
 court:()=>sky(['#2a0c18','#3a1020','#4a1428','#5a1a30'])+`<g fill="#7a1e2e">${[0,1,2,3].map(i=>`<rect x="${8+i*42}" y="4" width="22" height="34"/>`).join('')}</g><g fill="#ffd23f">${[0,1,2,3].map(i=>`<rect x="${17+i*42}" y="14" width="4" height="4"/><rect x="${15+i*42}" y="20" width="8" height="2"/>`).join('')}</g>
  <g fill="#c49a3a" opacity=".5">${[0,1,2,3].map(i=>`<rect x="${8+i*42}" y="36" width="22" height="2"/>`).join('')}</g><g fill="#1a0610"><rect x="70" y="28" width="20" height="24"/><rect x="66" y="22" width="28" height="8"/></g><rect x="76" y="34" width="8" height="8" fill="#c4203f"/>
  <rect x="0" y="52" width="160" height="8" fill="#1a0610"/><g fill="#3a1020">${Array.from({length:10},(_,i)=>`<rect x="${i*16+(i%2)*8}" y="54" width="8" height="3"/>`).join('')}</g>`,
 workshop:()=>sky(['#141a2e','#1c2440','#242e52','#2c3864'])+`<g fill="#0e1322"><rect x="6" y="18" width="30" height="36"/><rect x="124" y="14" width="30" height="40"/></g>
  <g fill="#35e0ff" opacity=".6"><rect x="10" y="22" width="8" height="5"/><rect x="22" y="22" width="10" height="5"/><rect x="128" y="18" width="22" height="3"/><rect x="128" y="24" width="14" height="3"/></g>
  <g fill="none" stroke="#ffd23f" stroke-width="1.2"><circle cx="80" cy="36" r="9"/><circle cx="80" cy="36" r="6" stroke="#ff4fd8" stroke-dasharray="2 1.5"/></g><path d="M80 36 L80 30 M80 36 L84 38" stroke="#ffd23f" stroke-width="1.2"/>
  <g fill="#0e1322"><rect x="56" y="48" width="48" height="2"/><rect x="58" y="50" width="3" height="4"/><rect x="99" y="50" width="3" height="4"/></g><rect x="0" y="54" width="160" height="6" fill="#0a0e1a"/>`,
 desert:()=>sky(['#5a2a5e','#8a3b5e','#c45a52','#e8804a','#ffb35c'])+`<circle cx="118" cy="30" r="12" fill="#ffd27a"/><rect x="106" y="30" width="24" height="2" fill="#ffb35c"/><rect x="106" y="34" width="24" height="1.5" fill="#ffb35c"/>
  <path d="M0 44 Q30 36 60 42 T120 40 T160 42 V60 H0Z" fill="#b8643a"/><path d="M0 50 Q40 44 80 49 T160 48 V60 H0Z" fill="#8a4630"/>
  <g fill="#4a2230"><rect x="14" y="30" width="4" height="16"/><rect x="10" y="34" width="4" height="2"/><rect x="18" y="32" width="3" height="2"/><rect x="138" y="28" width="5" height="18"/><rect x="143" y="33" width="4" height="2"/></g>
  <rect x="0" y="56" width="160" height="4" fill="#5c2c24"/>`,
 ruins:()=>sky(['#1d1238','#33204f','#5a2f62','#8a4466','#b3586a'])+stars(18,7)+`<g fill="#24152f"><path d="M6 60V22h14v6h4v32z"/><path d="M30 60V30l6-4 6 6v28z"/><rect x="52" y="16" width="16" height="44"/><path d="M68 60V26l8 3v31z"/><rect x="96" y="24" width="12" height="36"/><path d="M110 60V34l10-6 10 8v24z"/><rect x="138" y="20" width="16" height="40"/></g>
  <g fill="#ffd27a" opacity=".85"><rect x="10" y="28" width="2" height="2"/><rect x="56" y="22" width="2" height="2"/><rect x="62" y="34" width="2" height="2"/><rect x="100" y="30" width="2" height="2"/><rect x="144" y="28" width="2" height="2"/><rect x="148" y="40" width="2" height="2"/></g>
  <rect x="0" y="52" width="160" height="8" fill="#140c1f"/><rect x="0" y="52" width="160" height="1" fill="#3a2450"/>`,
 junkyard:()=>sky(['#070a1f','#0d1433','#152049','#1f2c5c'])+stars(30,3)+`<circle cx="130" cy="14" r="7" fill="#e7f0ff"/><circle cx="133" cy="12" r="6" fill="#152049"/>
  <g fill="#0b0f22"><path d="M0 60V40l14-8 10 6 12-10 14 12 8-4 12 8V60z"/><path d="M84 60V36l16-10 12 8 10-6 14 10 10-4 14 10V60z"/></g>
  <g fill="none" stroke="#2a3870" stroke-width="2"><circle cx="30" cy="48" r="5"/><circle cx="118" cy="46" r="5"/></g><g fill="#2a3870"><rect x="54" y="42" width="14" height="6"/><rect x="96" y="30" width="8" height="5"/></g>
  <rect x="0" y="54" width="160" height="6" fill="#06081a"/>`,
 market:()=>sky(['#120b2b','#1d1442','#2b1d5a','#3b2770'])+stars(14,11)+`<path d="M0 14 Q40 24 80 14 T160 14" fill="none" stroke="#3a2a60" stroke-width=".6"/>
  ${Array.from({length:16},(_,i)=>{const x=5+i*10,y=14+Math.sin(i/2.5)*4+4;return`<rect x="${x}" y="${y.toFixed(1)}" width="2" height="2" fill="${['#ffd23f','#ff4fd8','#35e0ff','#a3ff3c'][i%4]}"/>`}).join('')}
  <g><path d="M4 40 L20 30 L36 40Z" fill="#c4203f"/><rect x="6" y="40" width="28" height="14" fill="#3a1a2a"/><path d="M60 38 L78 28 L96 38Z" fill="#127c7c"/><rect x="62" y="38" width="32" height="16" fill="#1a2a2a"/><path d="M118 40 L136 30 L154 40Z" fill="#d0701f"/><rect x="120" y="40" width="32" height="14" fill="#2a1d14"/></g>
  <g fill="#ffd27a"><rect x="14" y="44" width="3" height="3"/><rect x="74" y="42" width="3" height="3"/><rect x="134" y="44" width="3" height="3"/></g><rect x="0" y="54" width="160" height="6" fill="#0d0820"/>`,
 arena:()=>sky(['#1a0610','#3a0c18','#5e1420','#8a2222','#b8401e'])+`<g fill="#ff9f1c" opacity=".9"><path d="M14 52 L18 40 L22 52Z"/><path d="M138 52 L142 38 L146 52Z"/></g><g fill="#ffd23f"><path d="M16 52 L18 45 L20 52Z"/><path d="M140 52 L142 44 L144 52Z"/></g>
  <g fill="#1a0a10"><rect x="0" y="30" width="160" height="2"/>${Array.from({length:21},(_,i)=>`<rect x="${i*8}" y="26" width="2" height="28"/>`).join('')}</g>
  <g fill="#5e1420"><path d="M40 8h12v16l-6-4-6 4z"/><path d="M108 8h12v16l-6-4-6 4z"/></g><g fill="#ffd23f"><rect x="44" y="11" width="4" height="4"/><rect x="112" y="11" width="4" height="4"/></g>
  <rect x="0" y="52" width="160" height="8" fill="#12050a"/><rect x="0" y="52" width="160" height="1" fill="#ff9f1c" opacity=".5"/>`
,
 office:()=>sky(['#2a2238','#3a2f4a','#4a3d5a','#5a4a66'])+`<g fill="#ffd27a" opacity=".22"><path d="M30 0 L50 0 L70 60 L40 60Z"/><path d="M110 0 L126 0 L146 60 L118 60Z"/></g>
  <g fill="#6b5a8a"><rect x="28" y="4" width="24" height="18"/><rect x="108" y="4" width="20" height="18"/></g><g fill="#ffd27a" opacity=".55"><rect x="30" y="6" width="9" height="7"/><rect x="41" y="6" width="9" height="7"/><rect x="110" y="6" width="8" height="7"/><rect x="119" y="6" width="7" height="7"/></g>
  <g fill="#1f1830"><rect x="4" y="30" width="16" height="26"/><rect x="140" y="28" width="16" height="28"/><rect x="60" y="40" width="40" height="4"/><rect x="62" y="44" width="3" height="12"/><rect x="95" y="44" width="3" height="12"/></g>
  <g fill="#3a2f4a"><rect x="6" y="34" width="12" height="5"/><rect x="6" y="42" width="12" height="5"/><rect x="142" y="32" width="12" height="5"/><rect x="142" y="40" width="12" height="5"/></g><g fill="#e8e4d0" opacity=".7"><rect x="70" y="36" width="8" height="4"/><rect x="82" y="37" width="6" height="3"/><rect x="34" y="50" width="5" height="3"/><rect x="120" y="52" width="6" height="2"/></g>
  <rect x="0" y="54" width="160" height="6" fill="#140f20"/>`,
 vault:()=>sky(['#0c1a14','#102a1e','#143826','#18462e'])+`<circle cx="80" cy="26" r="22" fill="#2e4a3a"/><circle cx="80" cy="26" r="18" fill="#1e3428"/><circle cx="80" cy="26" r="4" fill="#ffd23f"/>
  <g stroke="#ffd23f" stroke-width="2"><line x1="80" y1="12" x2="80" y2="40"/><line x1="66" y1="26" x2="94" y2="26"/></g><g fill="#3a5a48">${[0,1,2,3,4,5,6,7].map(i=>`<rect x="${78+Math.cos(i*.785)*20}" y="${24+Math.sin(i*.785)*20}" width="4" height="4"/>`).join('')}</g>
  <g fill="#ffd23f"><rect x="10" y="46" width="10" height="3"/><rect x="12" y="43" width="10" height="3"/><rect x="11" y="40" width="10" height="3"/><rect x="136" y="46" width="12" height="3"/><rect x="138" y="43" width="9" height="3"/></g>
  <rect x="0" y="52" width="160" height="8" fill="#08120d"/><rect x="0" y="52" width="160" height="1" fill="#2ee59d" opacity=".4"/>`,
 harbor:()=>sky(['#ff9f6b','#e8804a','#c45a52','#8a3b5e'])+`<circle cx="40" cy="34" r="10" fill="#ffd27a"/>
  <rect x="0" y="36" width="160" height="24" fill="#1d3a5a"/>${Array.from({length:10},(_,i)=>`<rect x="${i*17+4}" y="${40+(i%3)*5}" width="8" height="1" fill="#5a8ab3"/>`).join('')}
  <g fill="#2a1a24"><path d="M100 36 L128 36 L124 42 L104 42Z"/><rect x="112" y="18" width="2" height="18"/><path d="M114 20 L126 33 L114 33Z" fill="#e8e4d0"/><rect x="0" y="30" width="30" height="8"/><rect x="4" y="22" width="4" height="8"/><rect x="18" y="26" width="10" height="4"/></g>
  <rect x="0" y="54" width="160" height="6" fill="#4a2c1a"/><g fill="#2a1a10">${Array.from({length:12},(_,i)=>`<rect x="${i*14}" y="54" width="1" height="6"/>`).join('')}</g>`,
 council:()=>sky(['#1a1238','#22184a','#2a1e5a','#33246a'])+`<path d="M20 20 L80 4 L140 20Z" fill="#3a2f6a"/><rect x="20" y="20" width="120" height="4" fill="#4a3d7a"/>
  <g fill="#4a3d7a">${[0,1,2,3,4,5].map(i=>`<rect x="${26+i*21}" y="24" width="6" height="28"/>`).join('')}</g><g fill="#a98bff" opacity=".35">${[0,1,2,3,4,5].map(i=>`<rect x="${27+i*21}" y="24" width="1" height="28"/>`).join('')}</g>
  <g fill="#c4203f"><rect x="72" y="26" width="16" height="14"/></g><g fill="#ffd23f"><rect x="78" y="30" width="4" height="4"/></g>
  <rect x="0" y="52" width="160" height="8" fill="#0f0a24"/><rect x="10" y="50" width="140" height="2" fill="#2a1e5a"/>`
};
function background(kind){return`<svg class="bg" viewBox="0 0 160 60" preserveAspectRatio="xMidYMax slice" shape-rendering="crispEdges" aria-hidden="true">${BG[kind]()}</svg>`}
window.QuestArt={sprite,background};
})();
