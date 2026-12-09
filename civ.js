/* Euro Trip machine builder (forked from the Civics Arcade). Each unit file calls CIV.unit({...}) with card decks and case-file bosses.
   A deck is either a sorting deck (bins + cards [text, binIndex, why]) or a question deck (mc:true, cards {q,c,w,x}).
   A regular round is a stack of 3 cards; rounds 5 and 10 are case files (bosses) with 3 linked questions.
   Units register into window.UNITS, which the arcade engine and Battle Mode both read. */
window.UNITS=window.UNITS||{};
(function(){
const css=`
.card{position:relative;margin:8px;min-height:170px;border-radius:14px;background:#f6f1df;color:#1d1640;padding:18px 20px 22px;box-shadow:0 8px 0 #c9bf9a,0 0 30px color-mix(in srgb,var(--neon) 25%,transparent);display:flex;flex-direction:column;gap:10px;overflow:hidden}
.card .tag{font-family:var(--px);font-size:10px;color:#6a6390;line-height:1.6}
.card .txt{font-size:clamp(18px,2.3vw,22px);font-weight:600;line-height:1.35}
.card .ap{align-self:flex-start;font-family:var(--px);font-size:9px;background:#1d1640;color:#ffd23f;border-radius:6px;padding:5px 7px}
.stamp{position:absolute;right:12px;bottom:12px;font-family:var(--px);font-size:12px;line-height:1.5;padding:7px 9px;border:3px solid;border-radius:8px;transform:rotate(-7deg);max-width:78%;text-align:center;animation:stamp .4s both;background:#f6f1dfe6}
@keyframes stamp{from{opacity:0;transform:rotate(-7deg) scale(2.2)}to{opacity:1;transform:rotate(-7deg) scale(1)}}
.stamp.ok{color:#118a55;border-color:#118a55}.stamp.no{color:#c4203f;border-color:#c4203f}
.chips{display:flex;gap:8px;justify-content:center;margin:12px 0 2px}
.chips i{width:30px;height:30px;border-radius:6px;display:grid;place-items:center;font-style:normal;font-family:var(--px);font-size:10px;background:#1d1747;color:var(--soft);border:2px solid var(--line)}
.chips i.on{border-color:var(--neon);color:var(--neon);box-shadow:0 0 10px color-mix(in srgb,var(--neon) 60%,transparent)}.chips i.ok{background:#0f3d2c;border-color:var(--ok);color:var(--ok)}.chips i.no{background:#46142a;border-color:var(--bad);color:var(--bad)}
.bins{display:grid;grid-template-columns:repeat(auto-fit,minmax(118px,1fr));gap:8px;margin:12px 8px 4px}
.bins b{display:flex;align-items:center;justify-content:center;text-align:center;min-height:48px;padding:6px 8px;border-radius:10px;border:2px solid var(--line);background:#120d33;color:var(--soft);font-size:13px;font-weight:700;line-height:1.25;transition:all .3s}
.bins b.ok{border-color:var(--ok);color:#fff;background:#0f3d2c;box-shadow:0 0 14px #2ee59d88}
.bins b.no{border-color:var(--bad);color:#fff;background:#46142a}
.bins.pipe{display:flex;flex-wrap:wrap;align-items:center;gap:6px}
.bins.pipe b{flex:1 1 90px}
.bins.pipe i{color:var(--neon);font-style:normal;font-weight:800;flex:none}
.scale{margin:16px 8px 22px;position:relative;padding-top:34px}
.scale .post{position:absolute;left:50%;top:34px;width:0;height:0;margin-left:-12px;border:12px solid transparent;border-bottom:18px solid var(--neon);transform:translateY(-30px);filter:drop-shadow(0 0 6px var(--neon))}
.scale .beam{position:relative;height:6px;border-radius:3px;background:var(--neon);box-shadow:0 0 10px var(--neon);transition:transform .8s cubic-bezier(.3,1.4,.5,1);transform-origin:50% 50%}
.scale .pans{display:grid;gap:10px;margin-top:6px}
.scale .pans b{display:flex;align-items:center;justify-content:center;text-align:center;min-height:52px;padding:6px 8px;border-radius:0 0 18px 18px;border:2px solid var(--line);border-top:4px solid color-mix(in srgb,var(--neon) 55%,transparent);background:#120d33;color:var(--soft);font-size:13px;font-weight:700;line-height:1.25;transition:transform .8s cubic-bezier(.3,1.4,.5,1),background .3s,border-color .3s,color .3s}
.scale .pans b.ok{border-color:var(--ok);color:#fff;background:#0f3d2c;box-shadow:0 0 14px #2ee59d88}.scale .pans b.no{border-color:var(--bad);color:#fff;background:#46142a}
.file{margin:8px;border-radius:14px;background:#f6f1df;color:#1d1640;padding:16px 18px;box-shadow:0 8px 0 #c9bf9a}
.file .tag{font-family:var(--px);font-size:10px;color:#6a6390;line-height:1.6}
.file ol{margin:10px 0 0;padding:0;list-style:none;display:grid;gap:8px}
.file li{display:flex;gap:10px;align-items:flex-start;font-size:15px;line-height:1.35;padding:8px 10px;border-radius:10px;background:#ebe3c6}
.file li i{flex:none;width:26px;height:26px;border-radius:6px;display:grid;place-items:center;font-style:normal;font-family:var(--px);font-size:10px;background:#1d1640;color:#f6f1df}
.file li.ok i{background:#118a55}.file li.no i{background:#c4203f}.file li.on{outline:3px solid var(--neon)}
.file li span{flex:1}.file li em{display:block;font-style:normal;font-weight:700;margin-top:2px}
`;
const s=document.createElement('style');s.textContent=css;document.head.appendChild(s);

const esc=s=>Arcade.esc(s);
const AP=/^AP required/i;

function unit(def){
  const decks=def.decks.map((d,di)=>({...d,di,cards:d.cards.map((c,ci)=>d.mc?{...c,deck:di,id:`${di}-${ci}`}:{t:c[0],a:c[1],x:c[2],deck:di,id:`${di}-${ci}`})}));
  const bosses=def.bosses.map((b,bi)=>({m:b.m,h:b.h,s:b.s,boss:1,id:'b'+bi,memorial:!!b.memorial}));
  /* memorial decks (the Holocaust, the Yugoslav genocide) appear in every mode; in Battle Mode only a non-combat memorial encounter (a peacekeeper) asks them, never an enemy */
  const isMemorial=r=>r.boss?!!r.memorial:r.cards.some(c=>decks[c.deck].memorial);
  const D=r=>decks[r.cards[0].deck];

  function build(rand){
    const {shuffle}=Arcade;
    const left=decks.map(d=>shuffle(d.cards,rand));
    const order=shuffle(decks.map(d=>d.di),rand);
    const rounds=[];let k=0,guard=0;
    while(rounds.length<8&&guard++<200){
      const di=order[k++%order.length];
      if(left[di].length>=3){rounds.push({cards:left[di].splice(0,3)});continue}
      if(left.every(l=>l.length<3)){const pool=shuffle(left.flat(),rand);const take=pool.slice(0,3);take.forEach(c=>{const l=left[c.deck];l.splice(l.indexOf(c),1)});
        if(take.length)rounds.push({cards:take,mix:1});else break}
    }
    const b=shuffle(bosses,rand);
    return[rounds[0],rounds[1],rounds[2],rounds[3],b[0],rounds[4],rounds[5],rounds[6],rounds[7],b[1%b.length]];
  }

  function steps(r,rand){
    const {mc,shuffle}=Arcade;
    if(r.boss)return r.s.map(([t,c,w,x])=>({...mc(t,c,w,x,rand),hint:def.hint,review:`${r.m}: ${t}`,follow:1}));
    return r.cards.map(c=>{const d=decks[c.deck];
      if(d.mc)return{...mc(c.q,c.c,c.w,c.x,rand),hint:d.hint,review:c.q};
      if(d.bins.length<=5)return{t:d.ask,o:d.bins.slice(),a:c.a,x:c.x,hint:d.hint,review:c.t,bin:1};
      const wrong=shuffle(d.bins.filter((_,i)=>i!==c.a),rand).slice(0,3);
      return{...mc(d.ask,d.bins[c.a],wrong,c.x,rand),hint:d.hint,review:c.t,bin:1}});
  }

  function ticket(r){
    if(r.boss)return`<h3>${esc(r.m)}<span class="boss">CASE FILE</span></h3><p class="news"><span>CASE</span>${esc(r.h)}</p><p class="mk">Three linked questions. Each one builds on the last.</p>`;
    const d=D(r);
    return`<h3>${r.mix?'Mixed stack':esc(d.name)}</h3><p class="mk" style="border:0;padding:0;margin-top:4px">${esc(r.mix?'Cards from different decks. Read each one carefully.':d.intro)} <b>${r.cards.length} cards</b> in this stack.</p>`;
  }

  function board(d,c,m,pick){
    if(d.mc)return'';
    const cls=i=>m==null?'':i===c.a?'ok':i===pick?'no':'';
    if(d.layout==='scale'){
      const n=d.bins.length,side=m==null?0:n===2?(c.a===0?-1:1):(c.a===0?-1:c.a===n-1?1:0),mid=(n-1)/2,k=n===2?10:14;
      return`<div class="scale"><div class="beam" style="transform:rotate(${side*6}deg)"></div><div class="post"></div><div class="pans" style="grid-template-columns:repeat(${n},1fr)">${d.bins.map((b,i)=>`<b class="${cls(i)}" style="transform:translateY(${side*(i-mid)*k}px)">${esc(b)}</b>`).join('')}</div></div>`}
    if(d.layout==='pipe')return`<div class="bins pipe">${d.bins.map((b,i)=>`${i?'<i>→</i>':''}<b class="${cls(i)}">${esc(b)}</b>`).join('')}</div>`;
    return`<div class="bins">${d.bins.map((b,i)=>`<b class="${cls(i)}">${esc(b)}</b>`).join('')}</div>`;
  }

  function visual(r,st,stp){
    if(r.boss){
      const items=r.s.map((q,i)=>{const m=st.marks[i];const cl=m===1?'ok':m===0?'no':i===st.i?'on':'';
        return`<li class="${cl}"><i>${m===1?'✓':m===0?'✗':i+1}</i><span>${esc(q[0])}${m!=null?`<em>${esc(stp[i].o[stp[i].a])}</em>`:''}</span></li>`}).join('');
      return{html:`<div class="file"><span class="tag">CASE FILE · ${esc(r.m.toUpperCase())}</span><ol>${items}</ol></div>`,cap:st.done?'Case closed.':'Answer each question to fill in the case file.'};
    }
    const k=st.i,c=r.cards[k],d=decks[c.deck],m=st.marks[k],q=stp[k],pick=m==null?null:(d.mc?null:(q.o.length===d.bins.length&&d.bins.length<=5?st.picks[k]:d.bins.indexOf(q.o[st.picks[k]])));
    const text=d.mc?c.q:c.t;
    const ap=!d.mc&&AP.test(c.x)||d.mc&&AP.test(c.x)?'<span class="ap">★ AP REQUIRED</span>':'';
    const stamp=m==null?'':`<div class="stamp ${m?'ok':'no'}">${m?'✓ ':''}${esc(q.o[q.a])}</div>`;
    const chips=`<div class="chips">${r.cards.map((_,i)=>`<i class="${st.marks[i]===1?'ok':st.marks[i]===0?'no':i===k?'on':''}">${st.marks[i]===1?'✓':st.marks[i]===0?'✗':i+1}</i>`).join('')}</div>`;
    return{html:`<div class="card"><span class="tag">${esc(d.name.toUpperCase())} · CARD ${k+1} OF ${r.cards.length}</span><div class="txt">${esc(text)}</div>${m!=null?ap:''}${stamp}</div>${board(d,c,m,pick)}${chips}`,
      cap:m==null?(d.mc?'Read the card, then answer.':'Read the card, then sort it.'):(k<r.cards.length-1?'Stamped. Next card coming up.':'Stack cleared.')};
  }

  window.UNITS[def.n]={n:def.n,title:def.title,neon:def.neon,ap:def.ap,lede:def.lede,how:def.how||[
     'Each round is a stack of 3 cards. Sort each card into the right bin, or answer its question.',
     'Press 1–9 on your keyboard to answer fast. Read every explanation: they are the review.',
     'Rounds 5 and 10 are case files: one longer scenario with three linked questions and extra time.'],
    isMemorial,limit:r=>r.boss?75:50,name:r=>r.boss?r.m:(r.mix?'Mixed stack':D(r).name),build,steps,ticket,visual,decks,bosses,hint:def.hint};
}
window.CIV={unit};
})();
