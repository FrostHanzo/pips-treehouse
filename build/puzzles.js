/* ---------- Puzzles: matching games, jigsaw puzzles, sliding puzzles ---------- */
{
const ME=(e,s)=>({h:`<span class="mm-e">${e}</span>`,s});
const MT=(t,s)=>({h:`<span class="mm-t">${t}</span>`,s:s||String(t).replace(/<[^>]+>/g,'')});
const MW=(e,w)=>({h:`<span class="mm-e sm">${e}</span><span class="mm-w">${w}</span>`,s:w});
const same=list=>list.map(x=>[x,x]);
const SHP={circle:'<circle cx="50" cy="50" r="38"/>',square:'<rect x="14" y="14" width="72" height="72" rx="4"/>',triangle:'<path d="M50 10 L90 86 H10Z"/>',rectangle:'<rect x="6" y="26" width="88" height="48" rx="4"/>',star:'<path d="M50 6l12 28 30 3-23 20 7 30-26-16-26 16 7-30L8 37l30-3z"/>',heart:'<path d="M50 88C20 66 6 50 6 32 6 18 17 8 30 8c9 0 16 5 20 12 4-7 11-12 20-12 13 0 24 10 24 24 0 18-14 34-44 56z"/>',diamond:'<path d="M50 6 L88 50 L50 94 L12 50Z"/>',oval:'<ellipse cx="50" cy="50" rx="44" ry="28"/>',hexagon:'<path d="M28 12h44l22 38-22 38H28L6 50z"/>',pentagon:'<path d="M50 8l42 31-16 49H24L8 39z"/>',octagon:'<path d="M33 8h34l25 25v34L67 92H33L8 67V33z"/>',trapezoid:'<path d="M28 22h44l22 56H6z"/>'};
const SHC=['#e03131','#1c7ed6','#2f9e44','#f59f00','#ae3ec9','#e64980','#0c8599','#d9480f','#5f3dc4','#c2255c','#087f5b','#1971c2'];
const shapeCard=(n,i)=>({h:`<svg class="mm-s" viewBox="0 0 100 100" aria-hidden="true"><g fill="${SHC[i%SHC.length]}">${SHP[n]}</g></svg>`,s:n});
const dots=n=>{let s='';const cols=n<=5?n:Math.ceil(n/2);for(let i=0;i<n;i++){const r=Math.floor(i/cols),c=i%cols;s+=`<circle cx="${12+c*20}" cy="${12+r*22}" r="8"/>`}const w=24+(Math.min(n,cols)-1)*20,h=24+(Math.ceil(n/cols)-1)*22;return{h:`<svg class="mm-d" viewBox="0 0 ${w} ${h}" aria-hidden="true"><g fill="#f08c00">${s}</g></svg>`,s:n+' dots'}};
const pie=(n,d)=>{let s='';const R=40;for(let i=0;i<d;i++){const a0=(i/d)*2*Math.PI-Math.PI/2,a1=((i+1)/d)*2*Math.PI-Math.PI/2;const x0=50+R*Math.cos(a0),y0=50+R*Math.sin(a0),x1=50+R*Math.cos(a1),y1=50+R*Math.sin(a1);s+=`<path d="M50 50L${x0.toFixed(2)} ${y0.toFixed(2)}A${R} ${R} 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)}Z" fill="${i<n?'#1c7ed6':'#fff'}" stroke="#1d2433" stroke-width="2"/>`}return{h:`<svg class="mm-s" viewBox="0 0 100 100" aria-hidden="true">${s}</svg>`,s:`${n} out of ${d} parts shaded`}};
const frac=(n,d)=>({h:`<span class="mm-f"><sup>${n}</sup>⁄<sub>${d}</sub></span>`,s:`${n} over ${d}`});
function facts(make,count){const out=[],seen=new Set();let guard=0;while(out.length<count&&guard++<500){const [q,a,qs]=make();if(seen.has(a))continue;seen.add(a);out.push([MT(q,qs),MT(a)])}return out}
const ANIMALS=[['🐶','dog'],['🐱','cat'],['🐰','rabbit'],['🦊','fox'],['🐻','bear'],['🐼','panda'],['🐨','koala'],['🐯','tiger'],['🦁','lion'],['🐮','cow'],['🐷','pig'],['🐸','frog'],['🐵','monkey'],['🐔','chicken'],['🐧','penguin'],['🦉','owl'],['🐢','turtle'],['🐙','octopus'],['🦋','butterfly'],['🐳','whale']];
const FOODS=[['🍎','apple'],['🍌','banana'],['🍇','grapes'],['🍓','strawberry'],['🍉','watermelon'],['🍊','orange'],['🍍','pineapple'],['🥕','carrot'],['🌽','corn'],['🥦','broccoli'],['🍒','cherries'],['🍋','lemon'],['🥝','kiwi'],['🍐','pear'],['🍑','peach'],['🥑','avocado'],['🍅','tomato'],['🥔','potato']];
const COLORS=[['red','#e03131'],['orange','#f76707'],['yellow','#fcc419'],['green','#2f9e44'],['blue','#1c7ed6'],['purple','#7048e8'],['pink','#f783ac'],['brown','#8b5a2b'],['black','#111'],['white','#fff'],['gray','#868e96'],['light blue','#74c0fc']];
const RHYMES=[[['🐱','cat'],['🎩','hat']],[['🐶','dog'],['🐸','frog']],[['🐝','bee'],['🌳','tree']],[['🚗','car'],['⭐','star']],[['🌙','moon'],['🥄','spoon']],[['🎂','cake'],['🐍','snake']],[['🐭','mouse'],['🏠','house']],[['🐟','fish'],['🍽️','dish']],[['🤴','king'],['💍','ring']],[['🐐','goat'],['⛵','boat']],[['🐻','bear'],['🪑','chair']],[['🔔','bell'],['🐚','shell']],[['🕰️','clock'],['🧦','sock']],[['🐌','snail'],['🐳','whale']]];
const SIGHT=['the','and','you','said','was','they','have','come','look','here','see','play','like','what','where','from','said','went','she','are'].filter((w,i,a)=>a.indexOf(w)===i);
const OPP=[['hot','cold'],['up','down'],['big','small'],['day','night'],['happy','sad'],['fast','slow'],['open','closed'],['wet','dry'],['full','empty'],['loud','quiet'],['tall','short'],['in','out'],['first','last'],['young','old'],['push','pull'],['early','late'],['win','lose'],['above','below']];
const SYN=[['big','large'],['small','tiny'],['happy','glad'],['fast','quick'],['start','begin'],['end','finish'],['smart','clever'],['shout','yell'],['angry','mad'],['scared','afraid'],['sick','ill'],['close','shut'],['gift','present'],['simple','easy'],['wealthy','rich']];
const FDP=[['1/2','50%'],['1/4','0.25'],['3/4','75%'],['1/5','0.2'],['2/5','40%'],['1/10','0.1'],['3/10','30%'],['1/8','0.125'],['3/8','37.5%'],['9/10','90%'],['7/10','0.7'],['1/20','5%'],['1/100','0.01'],['3/5','60%'],['4/5','0.8']];
const ELEM=[['H','hydrogen'],['He','helium'],['C','carbon'],['N','nitrogen'],['O','oxygen'],['Na','sodium'],['Mg','magnesium'],['Al','aluminum'],['Si','silicon'],['S','sulfur'],['Cl','chlorine'],['K','potassium'],['Ca','calcium'],['Fe','iron'],['Cu','copper'],['Ag','silver'],['Au','gold'],['Zn','zinc']];
const CAPS=[['Alabama','Montgomery'],['Alaska','Juneau'],['Arizona','Phoenix'],['Arkansas','Little Rock'],['California','Sacramento'],['Colorado','Denver'],['Connecticut','Hartford'],['Delaware','Dover'],['Florida','Tallahassee'],['Georgia','Atlanta'],['Hawaii','Honolulu'],['Idaho','Boise'],['Illinois','Springfield'],['Indiana','Indianapolis'],['Iowa','Des Moines'],['Kansas','Topeka'],['Kentucky','Frankfort'],['Louisiana','Baton Rouge'],['Maine','Augusta'],['Maryland','Annapolis'],['Massachusetts','Boston'],['Michigan','Lansing'],['Minnesota','Saint Paul'],['Mississippi','Jackson'],['Missouri','Jefferson City'],['Montana','Helena'],['Nebraska','Lincoln'],['Nevada','Carson City'],['New Hampshire','Concord'],['New Jersey','Trenton'],['New Mexico','Santa Fe'],['New York','Albany'],['North Carolina','Raleigh'],['North Dakota','Bismarck'],['Ohio','Columbus'],['Oklahoma','Oklahoma City'],['Oregon','Salem'],['Pennsylvania','Harrisburg'],['Rhode Island','Providence'],['South Carolina','Columbia'],['South Dakota','Pierre'],['Tennessee','Nashville'],['Texas','Austin'],['Utah','Salt Lake City'],['Vermont','Montpelier'],['Virginia','Richmond'],['Washington','Olympia'],['West Virginia','Charleston'],['Wisconsin','Madison'],['Wyoming','Cheyenne']];
const ROOTS=[['bio','life'],['geo','earth'],['tele','far'],['photo','light'],['graph','write'],['micro','small'],['scope','see'],['phon','sound'],['aqua','water'],['therm','heat'],['chron','time'],['auto','self']];
const sgn=n=>n<0?'−'+(-n):String(n);
const MATCH={
m_animals:{t:'Animal Match',g:'k2',pairs:()=>same(ANIMALS.map(([e,w])=>ME(e,w)))},
m_food:{t:'Fruit and Veggie Match',g:'k2',pairs:()=>same(FOODS.map(([e,w])=>ME(e,w)))},
m_colors:{t:'Color Match',g:'k2',pairs:()=>same(COLORS.map(([w,c])=>({h:`<span class="mm-c" style="background:${c}"></span><span class="mm-w">${w}</span>`,s:w})))},
m_shapes:{t:'Shape Match',g:'k2',pairs:()=>same(Object.keys(SHP).map((n,i)=>shapeCard(n,i)))},
m_letters:{t:'Letter Match: Aa',g:'k2',pairs:()=>'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(L=>[MT(L,'big '+L),MT(L.toLowerCase(),'little '+L)])},
m_numbers:{t:'Number Match',g:'k2',pairs:()=>Array.from({length:12},(_,i)=>[MT(i+1),dots(i+1)])},
m_rhyme:{t:'Rhyme Match',g:'k2',pairs:()=>RHYMES.map(([a,b])=>[MW(...a),MW(...b)])},
m_sight:{t:'Sight Word Match',g:'k2',pairs:()=>same(SIGHT.map(w=>MT(w)))},
m_addsub:{t:'Add and Subtract Match',g:'g35',pairs:()=>facts(()=>{if(Math.random()<.5){const a=2+rnd(10),b=1+rnd(10);return[`${a} + ${b}`,String(a+b),`${a} plus ${b}`]}const a=6+rnd(14),b=1+rnd(a-1);return[`${a} − ${b}`,String(a-b),`${a} minus ${b}`]},18)},
m_times:{t:'Times Table Match',g:'g35',pairs:()=>facts(()=>{const a=2+rnd(11),b=2+rnd(11);return[`${a} × ${b}`,String(a*b),`${a} times ${b}`]},18)},
m_frac:{t:'Fraction Match',g:'g35',pairs:()=>[[1,2],[1,3],[2,3],[1,4],[3,4],[1,5],[2,5],[1,6],[5,6],[1,8],[3,8],[7,8]].map(([n,d])=>[pie(n,d),frac(n,d)])},
m_opp:{t:'Opposites Match',g:'g35',pairs:()=>OPP.map(([a,b])=>[MT(a),MT(b)])},
m_syn:{t:'Same Meaning Match',g:'g35',pairs:()=>SYN.map(([a,b])=>[MT(a),MT(b)])},
m_fdp:{t:'Fractions, Decimals and Percents',g:'g68',pairs:()=>FDP.map(([f,v])=>{const [n,d]=f.split('/');return[frac(n,d),MT(v)]})},
m_int:{t:'Integer Match',g:'g68',pairs:()=>facts(()=>{const a=rnd(21)-10,b=rnd(21)-10;const op=Math.random()<.5?'+':'−';const r=op==='+'?a+b:a-b;return[`${sgn(a)} ${op} ${b<0?'('+sgn(b)+')':b}`,sgn(r),`${a} ${op==='+'?'plus':'minus'} ${b}`]},18)},
m_pow:{t:'Powers and Roots',g:'g68',pairs:()=>facts(()=>{const k=rnd(3);if(k===0){const n=2+rnd(14);return[`${n}²`,String(n*n),`${n} squared`]}if(k===1){const n=2+rnd(14);return[`√${n*n}`,String(n),`square root of ${n*n}`]}const n=2+rnd(4);return[`${n}³`,String(n*n*n),`${n} cubed`]},18)},
m_elem:{t:'Element Symbols',g:'g68',pairs:()=>ELEM.map(([s,n])=>[MT(s,s.split('').join(' ')),MT(n)])},
m_caps:{t:'State Capitals',g:'g68',pairs:()=>shuffle(CAPS).map(([s,c])=>[MT(s),MT(c)])},
m_roots:{t:'Word Roots',g:'g68',pairs:()=>ROOTS.map(([r,m])=>[MT(r,r),MT(m)])}
};
const SIZES=[3,4,6,8,10,12,15,18];
function memory(el,id){const M=MATCH[id];const all=M.pairs();const max=Math.min(18,all.length);const sizes=SIZES.filter(n=>n<=max);
const def=M.g==='k2'?4:8;let n=sizes.includes(def)?def:sizes[0];
const pickSize=()=>{el.innerHTML=`<p class="mm-q">How many pairs?</p><div class="mm-sizes">${sizes.map(k=>`<button class="mm-size${k===n?' on':''}" data-n="${k}"><b>${k}</b><span>pairs · ${k*2} cards</span></button>`).join('')}</div>`;
el.querySelector('.mm-sizes').onclick=e=>{const b=e.target.closest('button');if(b){n=+b.dataset.n;start()}};say('How many pairs do you want to find?')};
const start=()=>{const chosen=shuffle(M.pairs()).slice(0,n);const cards=shuffle(chosen.flatMap((p,k)=>[{k,f:p[0]},{k,f:p[1]}]));
const cols=n*2<=6?3:n*2<=8?4:n*2<=16?4:n*2<=20?5:6;
el.innerHTML=`<div class="mm-bar"><span>Pairs found: <b class="mm-found">0</b> / ${n}</span><span>Turns: <b class="mm-turns">0</b></span><button class="ghost mm-new">New size</button></div><div class="mm-grid" style="--c:${cols}">${cards.map((c,i)=>`<button class="mm-card" data-i="${i}" aria-label="Card ${i+1}, face down"><span class="mm-in"><span class="mm-back" aria-hidden="true">🦉</span><span class="mm-front">${c.f.h}</span></span></button>`).join('')}</div><p class="fb" aria-live="polite" style="text-align:center"></p>`;
el.querySelector('.mm-new').onclick=pickSize;let open=[],found=0,turns=0,lock=false;
el.querySelector('.mm-grid').onclick=e=>{const b=e.target.closest('.mm-card');if(!b||lock||b.classList.contains('up'))return;const c=cards[b.dataset.i];
b.classList.add('up');b.setAttribute('aria-label',c.f.s);say(c.f.s);open.push(b);if(open.length<2)return;
turns++;el.querySelector('.mm-turns').textContent=turns;const [x,y]=open;open=[];
if(cards[x.dataset.i].k===cards[y.dataset.i].k){found++;el.querySelector('.mm-found').textContent=found;setTimeout(()=>{x.classList.add('done');y.classList.add('done');ding()},350);
if(found===n){const st=n<=4?1:n<=10?2:3;addStar(st);setTimeout(()=>{fb(el,true,`You found all ${n} pairs in ${turns} turns! +${st}★`);say(pick(PRAISE)+` You found all the pairs!`)},900);
const f=el.querySelector('.fb');f.insertAdjacentHTML('afterend','<div class="row" style="justify-content:center"><button class="big-btn mm-again">Play again</button></div>');el.querySelector('.mm-again').onclick=start}}
else{lock=true;setTimeout(()=>{x.classList.remove('up');y.classList.remove('up');x.setAttribute('aria-label','Card face down');y.setAttribute('aria-label','Card face down');lock=false},1100)}}};
pickSize()}

/* ---------- pictures for jigsaw and sliding puzzles (drawn here, no outside images) ---------- */
const EF='"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
function seeded(s){return()=>{s=(s*16807)%2147483647;return(s-1)/2147483646}}
function emo(x,e,px,py,size){x.font=`${size}px ${EF}`;x.textAlign='center';x.textBaseline='middle';x.fillText(e,px,py)}
function grad(x,W,H,stops){const g=x.createLinearGradient(0,0,0,H);stops.forEach(([o,c])=>g.addColorStop(o,c));x.fillStyle=g;x.fillRect(0,0,W,H)}
function hill(x,W,H,y,amp,color,ph=0){x.fillStyle=color;x.beginPath();x.moveTo(0,H);for(let i=0;i<=40;i++){const px=i/40*W;x.lineTo(px,y+Math.sin(i/40*Math.PI*2+ph)*amp)}x.lineTo(W,H);x.closePath();x.fill()}
function cloud(x,cx,cy,s){x.fillStyle='rgba(255,255,255,.95)';[[0,0,1],[-.9,.25,.7],[.9,.25,.75],[-.4,-.35,.7],[.45,-.3,.65]].forEach(([dx,dy,r])=>{x.beginPath();x.arc(cx+dx*s,cy+dy*s,r*s,0,7);x.fill()})}
function owlImg(){return new Promise(res=>{try{const sym=document.getElementById('owl');const vb=sym.getAttribute('viewBox')||'0 0 100 112';const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="400" height="448">${sym.innerHTML}</svg>`;const im=new Image();im.onload=()=>res(im);im.onerror=()=>res(null);im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)}catch(e){res(null)}})}
const SCENES=[
{id:'forest',t:"Pip's Forest",ic:'🦉',async draw(x,W,H){grad(x,W,H,[[0,'#9bd4ff'],[1,'#e6f6ff']]);x.fillStyle='#ffd43b';x.beginPath();x.arc(W*.84,H*.16,H*.09,0,7);x.fill();cloud(x,W*.2,H*.16,H*.06);cloud(x,W*.55,H*.1,H*.045);
hill(x,W,H,H*.62,H*.04,'#69db7c');hill(x,W,H,H*.74,H*.035,'#40c057',2);const r=seeded(7);for(let i=0;i<9;i++)emo(x,'🌲',W*(.04+i*.12)+r()*20,H*(.6+r()*.08),H*.17);
x.fillStyle='#8b5a2b';x.fillRect(W*.43,H*.35,W*.05,H*.5);x.fillStyle='#2f9e44';x.beginPath();x.arc(W*.455,H*.3,H*.2,0,7);x.fill();x.fillStyle='#e8590c';x.fillRect(W*.37,H*.33,W*.17,H*.16);x.fillStyle='#c92a2a';x.beginPath();x.moveTo(W*.35,H*.34);x.lineTo(W*.455,H*.22);x.lineTo(W*.56,H*.34);x.fill();
const o=await owlImg();if(o)x.drawImage(o,W*.415,H*.345,H*.12*100/112*1.1,H*.13);['🍄','🌼','🐿️','🦔','🌷'].forEach((e,i)=>emo(x,e,W*(.12+i*.19),H*.9,H*.08));emo(x,'🦋',W*.7,H*.45,H*.07);emo(x,'🐦',W*.25,H*.36,H*.06)}},
{id:'sea',t:'Under the Sea',ic:'🐠',draw(x,W,H){grad(x,W,H,[[0,'#4dabf7'],[.6,'#1971c2'],[1,'#0b4f8a']]);const r=seeded(3);x.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<40;i++){x.beginPath();x.arc(r()*W,r()*H*.8,2+r()*7,0,7);x.fill()}
hill(x,W,H,H*.86,H*.03,'#f2d49b');['🪸','🌿','🪸','🐚','🌿','🪸'].forEach((e,i)=>emo(x,e,W*(.08+i*.17),H*.84,H*.13));[['🐠',.2,.3],['🐟',.7,.22],['🐡',.45,.5],['🐙',.82,.62],['🦀',.3,.88],['🐳',.55,.18],['🐢',.15,.6],['🦈',.85,.38],['🐠',.6,.68]].forEach(([e,a,b])=>emo(x,e,W*a,H*b,H*.13))}},
{id:'farm',t:'Down on the Farm',ic:'🐄',draw(x,W,H){grad(x,W,H,[[0,'#a5d8ff'],[1,'#e7f5ff']]);x.fillStyle='#ffd43b';x.beginPath();x.arc(W*.12,H*.14,H*.08,0,7);x.fill();cloud(x,W*.5,H*.14,H*.05);cloud(x,W*.8,H*.2,H*.05);
hill(x,W,H,H*.55,H*.03,'#8ce99a');x.fillStyle='#c92a2a';x.fillRect(W*.58,H*.3,W*.24,H*.3);x.fillStyle='#a61e4d';x.beginPath();x.moveTo(W*.55,H*.31);x.lineTo(W*.7,H*.16);x.lineTo(W*.85,H*.31);x.fill();x.fillStyle='#fff';x.fillRect(W*.66,H*.42,W*.08,H*.18);x.strokeStyle='#c92a2a';x.lineWidth=4;x.beginPath();x.moveTo(W*.66,H*.42);x.lineTo(W*.74,H*.6);x.moveTo(W*.74,H*.42);x.lineTo(W*.66,H*.6);x.stroke();
x.fillStyle='#8b5a2b';for(let i=0;i<10;i++)x.fillRect(W*i/9.5,H*.7,6,H*.08);x.fillRect(0,H*.72,W,5);[['🐄',.2,.62],['🐖',.4,.86],['🐑',.15,.86],['🐔',.62,.86],['🚜',.85,.8],['🌻',.05,.68],['🐴',.4,.6],['🦆',.75,.66]].forEach(([e,a,b])=>emo(x,e,W*a,H*b,H*.14))}},
{id:'space',t:'Outer Space',ic:'🚀',draw(x,W,H){grad(x,W,H,[[0,'#0b0b2b'],[1,'#2b1a5a']]);const r=seeded(11);x.fillStyle='#fff';for(let i=0;i<140;i++){x.globalAlpha=.4+r()*.6;x.beginPath();x.arc(r()*W,r()*H,r()*2.2,0,7);x.fill()}x.globalAlpha=1;
const pl=(cx,cy,R,c1,c2)=>{const g=x.createRadialGradient(cx-R*.3,cy-R*.3,R*.1,cx,cy,R);g.addColorStop(0,c1);g.addColorStop(1,c2);x.fillStyle=g;x.beginPath();x.arc(cx,cy,R,0,7);x.fill()};pl(W*.2,H*.72,H*.2,'#ffa94d','#d9480f');pl(W*.78,H*.25,H*.1,'#74c0fc','#1864ab');
[['🚀',.5,.45],['🪐',.82,.7],['🌍',.12,.22],['🌙',.4,.15],['👽',.66,.52],['🛸',.3,.42],['☄️',.92,.1],['🛰️',.6,.85]].forEach(([e,a,b])=>emo(x,e,W*a,H*b,H*.14))}},
{id:'dino',t:'Dinosaur Valley',ic:'🦕',draw(x,W,H){grad(x,W,H,[[0,'#ffd8a8'],[1,'#ffe8cc']]);x.fillStyle='#868e96';x.beginPath();x.moveTo(W*.55,H*.6);x.lineTo(W*.72,H*.18);x.lineTo(W*.8,H*.18);x.lineTo(W*.97,H*.6);x.fill();x.fillStyle='#fa5252';x.beginPath();x.moveTo(W*.72,H*.18);x.lineTo(W*.76,H*.06);x.lineTo(W*.8,H*.18);x.fill();
hill(x,W,H,H*.6,H*.04,'#94d82d');hill(x,W,H,H*.78,H*.03,'#66a80f',1);[['🌴',.08,.5],['🌴',.45,.52],['🦕',.25,.6],['🦖',.66,.68],['🥚',.5,.9],['🌋',.9,.85],['🦕',.85,.6],['🌿',.15,.9],['🦴',.35,.92]].forEach(([e,a,b])=>emo(x,e,W*a,H*b,H*.16))}},
{id:'rainbow',t:'Rainbow Meadow',ic:'🌈',draw(x,W,H){grad(x,W,H,[[0,'#d0ebff'],[1,'#f3faff']]);['#e03131','#f76707','#fcc419','#2f9e44','#1c7ed6','#7048e8'].forEach((c,i)=>{x.strokeStyle=c;x.lineWidth=H*.035;x.beginPath();x.arc(W*.5,H*.78,H*(.55-i*.035),Math.PI,0);x.stroke()});cloud(x,W*.16,H*.72,H*.07);cloud(x,W*.84,H*.72,H*.07);
hill(x,W,H,H*.78,H*.02,'#8ce99a');const r=seeded(5);const fl=['🌷','🌼','🌸','🌻','🌺'];for(let i=0;i<14;i++)emo(x,fl[i%5],r()*W,H*(.83+r()*.13),H*.08);[['🦋',.3,.3],['🐝',.7,.35],['🐞',.55,.9],['🐇',.2,.88]].forEach(([e,a,b])=>emo(x,e,W*a,H*b,H*.1))}},
{id:'snow',t:'Snowy Day',ic:'⛄',draw(x,W,H){grad(x,W,H,[[0,'#a5d8ff'],[1,'#e7f5ff']]);hill(x,W,H,H*.62,H*.04,'#fff');hill(x,W,H,H*.78,H*.03,'#f1f3f5',1);const r=seeded(9);for(let i=0;i<8;i++)emo(x,'🌲',W*(.05+i*.13),H*(.55+r()*.06),H*.18);
x.fillStyle='#fff';for(let i=0;i<120;i++){x.beginPath();x.arc(r()*W,r()*H,1.5+r()*3,0,7);x.fill()}[['⛄',.3,.72],['🦌',.68,.7],['🛷',.5,.88],['❄️',.85,.15],['🏔️',.15,.3],['🧤',.8,.9],['🐧',.12,.85]].forEach(([e,a,b])=>emo(x,e,W*a,H*b,H*.15))}},
{id:'jungle',t:'Jungle Friends',ic:'🐒',draw(x,W,H){grad(x,W,H,[[0,'#b2f2bb'],[1,'#2b8a3e']]);const r=seeded(13);for(let i=0;i<10;i++){x.fillStyle=['#2f9e44','#37b24d','#087f5b'][i%3];x.beginPath();x.ellipse(r()*W,r()*H*.5,W*.12,H*.08,r()*3,0,7);x.fill()}
x.strokeStyle='#5c940d';x.lineWidth=5;for(let i=0;i<5;i++){x.beginPath();x.moveTo(W*(.1+i*.2),0);x.quadraticCurveTo(W*(.15+i*.2),H*.3,W*(.1+i*.2),H*.5);x.stroke()}hill(x,W,H,H*.82,H*.02,'#5c940d');
[['🐒',.15,.42],['🦜',.8,.2],['🐅',.35,.78],['🐍',.62,.88],['🌴',.9,.65],['🦥',.55,.35],['🐘',.75,.72],['🦩',.1,.82],['🐸',.48,.9]].forEach(([e,a,b])=>emo(x,e,W*a,H*b,H*.15))}},
{id:'town',t:'Busy Town',ic:'🚌',draw(x,W,H){grad(x,W,H,[[0,'#74c0fc'],[1,'#d0ebff']]);const r=seeded(17);const C=['#f08c00','#1c7ed6','#e64980','#7048e8','#0ca678','#fab005'];let px=0;while(px<W){const w=W*(.09+r()*.07),h=H*(.25+r()*.3);x.fillStyle=C[Math.floor(r()*6)];x.fillRect(px,H*.68-h,w,h);x.fillStyle='rgba(255,255,255,.75)';for(let yy=H*.68-h+12;yy<H*.64;yy+=22)for(let xx=px+8;xx<px+w-12;xx+=18)x.fillRect(xx,yy,9,12);px+=w+4}
x.fillStyle='#495057';x.fillRect(0,H*.68,W,H*.32);x.fillStyle='#fff';for(let i=0;i<12;i++)x.fillRect(i*W/12+10,H*.83,W/24,6);[['🚌',.25,.77],['🚗',.6,.9],['🚒',.8,.77],['🚲',.45,.92],['🚕',.1,.9],['🚦',.92,.55],['🎈',.5,.2],['🐦',.3,.15]].forEach(([e,a,b])=>emo(x,e,W*a,H*b,H*.14))}},
{id:'treats',t:'Sweet Treats',ic:'🧁',draw(x,W,H){grad(x,W,H,[[0,'#ffdeeb'],[1,'#fff0f6']]);const r=seeded(21);for(let i=0;i<30;i++){x.fillStyle=['#ffd43b','#74c0fc','#b197fc','#8ce99a','#ff8787'][i%5];x.beginPath();x.arc(r()*W,r()*H,4+r()*6,0,7);x.fill()}
x.fillStyle='#e599f7';x.fillRect(0,H*.72,W,H*.28);x.fillStyle='#fff';for(let i=0;i<16;i++){x.beginPath();x.arc(i*W/15,H*.72,W/32,0,Math.PI);x.fill()}[['🧁',.15,.35],['🍩',.42,.25],['🍭',.7,.32],['🍦',.88,.5],['🎂',.5,.6],['🍪',.2,.68],['🍓',.75,.72],['🍫',.35,.88],['🍬',.65,.9],['🧃',.9,.88]].forEach(([e,a,b])=>emo(x,e,W*a,H*b,H*.14))}}
];
const PICS={};
async function picture(id){if(PICS[id])return PICS[id];const s=SCENES.find(q=>q.id===id);const W=1200,H=900,P=200;const c=document.createElement('canvas');c.width=W+P*2;c.height=H+P*2;const x=c.getContext('2d');x.translate(P,P);x.save();x.beginPath();x.rect(0,0,W,H);x.clip();await s.draw(x,W,H);x.restore();PICS[id]={c,W,H,P};return PICS[id]}

/* ---------- jigsaw ---------- */
const COUNTS=[[4,2,2],[6,3,2],[9,3,3],[12,4,3],[16,4,4],[20,5,4],[24,6,4],[30,6,5],[36,6,6],[48,8,6],[64,8,8],[80,10,8],[100,10,10]];
const sizeWord=n=>n<=9?'big pieces':n<=24?'medium pieces':n<=48?'small pieces':'tiny pieces';
function edge(x,X,Y,dx,dy,nx,ny,s){const P=(t,h)=>[X+dx*t+nx*h*s*Math.hypot(dx,dy),Y+dy*t+ny*h*s*Math.hypot(dx,dy)];if(!s){x.lineTo(X+dx,Y+dy);return}
const L=(t,h)=>{const p=P(t,h);x.lineTo(p[0],p[1])},B=(a,b,c)=>{const p=P(...a),q=P(...b),r=P(...c);x.bezierCurveTo(p[0],p[1],q[0],q[1],r[0],r[1])};
L(.35,0);B([.41,0],[.42,.05],[.40,.09]);B([.34,.18],[.42,.26],[.50,.26]);B([.58,.26],[.66,.18],[.60,.09]);B([.58,.05],[.59,0],[.65,0]);L(1,0)}
async function jigsaw(el,id){const sc=SCENES.find(s=>s.id===id);let hint=true;
const choose=()=>{el.innerHTML=`<p class="mm-q">How many pieces?</p><div class="mm-sizes jz">${COUNTS.map(([n,c,r])=>`<button class="mm-size" data-n="${n}"><svg viewBox="0 0 ${c*10} ${r*10}" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1">${Array.from({length:c*r},(_,k)=>`<rect x="${(k%c)*10+.5}" y="${Math.floor(k/c)*10+.5}" width="9" height="9" rx="1.5"/>`).join('')}</g></svg><b>${n}</b><span>${sizeWord(n)}</span></button>`).join('')}</div><label class="jz-hint"><input type="checkbox" ${hint?'checked':''}> Show the picture faintly on the board</label>`;
el.querySelector('.jz-hint input').onchange=e=>hint=e.target.checked;el.querySelector('.mm-sizes').onclick=e=>{const b=e.target.closest('button');if(b)play(+b.dataset.n)};say('How many pieces do you want?')};
const play=async n=>{const [,cols,rows]=COUNTS.find(q=>q[0]===n);el.innerHTML='<p class="mm-q">Getting the puzzle ready…</p>';const pic=await picture(id);
el.innerHTML=`<div class="mm-bar"><span>Pieces placed: <b class="jz-done">0</b> / ${n}</span><button class="ghost jz-new">New puzzle</button><button class="ghost jz-peek" aria-pressed="false">Peek at picture</button></div><div class="jz-area" aria-label="Jigsaw puzzle play area. Drag each piece onto the board."></div><p class="fb" aria-live="polite" style="text-align:center"></p>`;
el.querySelector('.jz-new').onclick=choose;const area=el.querySelector('.jz-area');const AW=area.clientWidth;
const BW=Math.min(AW-8,700),BH=Math.round(BW*.75),BX=Math.round((AW-BW)/2),BY=8;const cw=BW/cols,ch=BH/rows,m=Math.ceil(Math.max(cw,ch)*.28);
const pw=cw+2*m,ph=ch+2*m;const trayH=Math.max(220,Math.min(900,Math.ceil(n*pw*ph*.55/AW)+ph));area.style.height=(BY+BH+16+trayH)+'px';
const board=document.createElement('div');board.className='jz-board';Object.assign(board.style,{left:BX+'px',top:BY+'px',width:BW+'px',height:BH+'px'});
const ghost=document.createElement('canvas');ghost.width=BW;ghost.height=BH;ghost.className='jz-ghost';ghost.getContext('2d').drawImage(pic.c,pic.P,pic.P,pic.W,pic.H,0,0,BW,BH);ghost.style.opacity=hint?.28:0;board.appendChild(ghost);area.appendChild(board);
const peek=el.querySelector('.jz-peek');peek.onclick=()=>{const on=peek.getAttribute('aria-pressed')!=='true';peek.setAttribute('aria-pressed',on);ghost.style.opacity=on?1:(hint?.28:0);ghost.style.zIndex=on?500:0};
const Hs=[],Vs=[];for(let r=0;r<=rows;r++){Hs[r]=[];Vs[r]=[];for(let c=0;c<=cols;c++){Hs[r][c]=Math.random()<.5?1:-1;Vs[r][c]=Math.random()<.5?1:-1}}
const dpr=Math.min(2,window.devicePixelRatio||1),k=pic.W/BW;let placed=0,z=10;const pieces=[];
for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const cv=document.createElement('canvas');cv.width=Math.ceil(pw*dpr);cv.height=Math.ceil(ph*dpr);cv.style.width=pw+'px';cv.style.height=ph+'px';cv.className='jz-piece';const x=cv.getContext('2d');x.scale(dpr,dpr);
const st=r?-Hs[r][c]:0,sb=r<rows-1?Hs[r+1][c]:0,sl=c?-Vs[r][c]:0,sr=c<cols-1?Vs[r][c+1]:0;
const path=()=>{x.beginPath();x.moveTo(m,m);edge(x,m,m,cw,0,0,-1,st);edge(x,m+cw,m,0,ch,1,0,sr);edge(x,m+cw,m+ch,-cw,0,0,1,sb);edge(x,m,m+ch,0,-ch,-1,0,sl);x.closePath()};
x.save();path();x.clip();x.drawImage(pic.c,pic.P+(c*cw-m)*k,pic.P+(r*ch-m)*k,pw*k,ph*k,0,0,pw,ph);x.restore();path();x.lineWidth=1.6;x.strokeStyle='rgba(20,25,40,.55)';x.stroke();
const tx=BX+c*cw-m,ty=BY+r*ch-m;const p={cv,tx,ty,done:false};pieces.push(p);
const sx=Math.random()*(AW-pw),sy=BY+BH+16+Math.random()*Math.max(10,trayH-ph);cv.style.left=sx+'px';cv.style.top=sy+'px';cv.style.zIndex=z++;area.appendChild(cv);
let ox=0,oy=0,drag=false;cv.addEventListener('pointerdown',e=>{if(p.done)return;drag=true;cv.setPointerCapture(e.pointerId);cv.style.zIndex=++z;cv.classList.add('lift');const b=cv.getBoundingClientRect();ox=e.clientX-b.left;oy=e.clientY-b.top;e.preventDefault()});
cv.addEventListener('pointermove',e=>{if(!drag)return;const a=area.getBoundingClientRect();let nx=e.clientX-a.left-ox,ny=e.clientY-a.top-oy;nx=Math.max(-m,Math.min(AW-pw+m,nx));ny=Math.max(-m,Math.min(area.clientHeight-ph+m,ny));cv.style.left=nx+'px';cv.style.top=ny+'px'});
const drop=()=>{if(!drag)return;drag=false;cv.classList.remove('lift');const nx=parseFloat(cv.style.left),ny=parseFloat(cv.style.top);if(Math.hypot(nx-tx,ny-ty)<Math.max(14,Math.min(cw,ch)*.32)){cv.style.left=tx+'px';cv.style.top=ty+'px';p.done=true;cv.classList.add('set');cv.style.zIndex=1;placed++;el.querySelector('.jz-done').textContent=placed;ding();
if(placed===n){const st=n<=9?1:n<=36?2:3;addStar(st);ghost.style.opacity=0;fb(el,true,`You finished the ${n}-piece puzzle! +${st}★`);say(pick(PRAISE)+' You finished the puzzle!');el.querySelector('.fb').insertAdjacentHTML('afterend','<div class="row" style="justify-content:center"><button class="big-btn jz-again">Another puzzle</button></div>');el.querySelector('.jz-again').onclick=choose}}};
cv.addEventListener('pointerup',drop);cv.addEventListener('pointercancel',drop)}
say(`Drag each piece onto the board. The ${sc.t} puzzle has ${n} pieces.`)};
choose()}

/* ---------- sliding puzzle ---------- */
async function slider(el){let size=3,pid='numbers';
const choose=()=>{el.innerHTML=`<p class="mm-q">Pick a size</p><div class="mm-sizes">${[[2,'Tiny'],[3,'Easy'],[4,'Medium'],[5,'Hard'],[6,'Expert']].map(([s,w])=>`<button class="mm-size${s===size?' on':''}" data-s="${s}"><b>${s}×${s}</b><span>${w} · ${s*s-1} tiles</span></button>`).join('')}</div><p class="mm-q">Pick a picture</p><div class="sl-pics"><button class="sl-pic${pid==='numbers'?' on':''}" data-p="numbers"><span>🔢</span>Numbers</button>${SCENES.map(s=>`<button class="sl-pic${pid===s.id?' on':''}" data-p="${s.id}"><span>${s.ic}</span>${s.t}</button>`).join('')}</div><div class="row" style="justify-content:center"><button class="big-btn sl-go">Start</button></div>`;
el.querySelector('.mm-sizes').onclick=e=>{const b=e.target.closest('button');if(!b)return;size=+b.dataset.s;el.querySelectorAll('.mm-size').forEach(q=>q.classList.toggle('on',q===b))};
el.querySelector('.sl-pics').onclick=e=>{const b=e.target.closest('button');if(!b)return;pid=b.dataset.p;el.querySelectorAll('.sl-pic').forEach(q=>q.classList.toggle('on',q===b))};el.querySelector('.sl-go').onclick=play;say('Pick a size and a picture, then press start.')};
const play=async()=>{const n=size;let url='';if(pid!=='numbers'){const p=await picture(pid);const c=document.createElement('canvas');c.width=900;c.height=900;c.getContext('2d').drawImage(p.c,p.P+(p.W-p.H)/2,p.P,p.H,p.H,0,0,900,900);url=c.toDataURL('image/jpeg',.85)}
let tiles=[...Array(n*n).keys()];let blank=n*n-1;const nb=i=>{const r=Math.floor(i/n),c=i%n,o=[];if(r)o.push(i-n);if(r<n-1)o.push(i+n);if(c)o.push(i-1);if(c<n-1)o.push(i+1);return o};
let prev=-1;for(let s=0;s<n*n*40;s++){const o=nb(blank).filter(q=>q!==prev);const j=pick(o);[tiles[blank],tiles[j]]=[tiles[j],tiles[blank]];prev=blank;blank=j}
if(tiles.every((t,i)=>t===i)){const j=nb(blank)[0];[tiles[blank],tiles[j]]=[tiles[j],tiles[blank]];blank=j}
let moves=0;el.innerHTML=`<div class="mm-bar"><span>Moves: <b class="sl-moves">0</b></span><button class="ghost sl-new">New puzzle</button></div><div class="sl-grid" style="--n:${n}" role="grid" aria-label="Sliding puzzle. Tap a tile next to the empty space to slide it."></div>${url?`<p class="mm-q" style="font-size:16px">Goal:</p><img class="sl-goal" src="${url}" alt="The finished picture">`:''}<p class="fb" aria-live="polite" style="text-align:center"></p>`;
el.querySelector('.sl-new').onclick=choose;const g=el.querySelector('.sl-grid');
const draw=()=>{g.innerHTML=tiles.map((t,i)=>{if(t===n*n-1)return'<span class="sl-tile blank" aria-hidden="true"></span>';const r=Math.floor(t/n),c=t%n;const st=url?`background-image:url(${url});background-size:${n*100}% ${n*100}%;background-position:${n>1?c/(n-1)*100:0}% ${n>1?r/(n-1)*100:0}%`:'';return`<button class="sl-tile${url?' pic':''}" data-i="${i}" style="${st}" aria-label="Tile ${t+1}">${url?`<i>${t+1}</i>`:t+1}</button>`}).join('')};
const move=i=>{if(!nb(blank).includes(i))return false;[tiles[blank],tiles[i]]=[tiles[i],tiles[blank]];blank=i;moves++;el.querySelector('.sl-moves').textContent=moves;draw();
if(tiles.every((t,k)=>t===k)){const st=n<=3?1:n===4?2:3;addStar(st);g.classList.add('won');fb(el,true,`Solved in ${moves} moves! +${st}★`);say(pick(PRAISE)+' You solved it!');el.querySelector('.fb').insertAdjacentHTML('afterend','<div class="row" style="justify-content:center"><button class="big-btn sl-again">Play again</button></div>');el.querySelector('.sl-again').onclick=play;g.onclick=null;document.removeEventListener('keydown',key)}return true};
g.onclick=e=>{const b=e.target.closest('.sl-tile');if(b&&b.dataset.i)move(+b.dataset.i)};
const key=e=>{if(!el.isConnected){document.removeEventListener('keydown',key);return}const r=Math.floor(blank/n),c=blank%n;const t={ArrowUp:r<n-1?blank+n:-1,ArrowDown:r?blank-n:-1,ArrowLeft:c<n-1?blank+1:-1,ArrowRight:c?blank-1:-1}[e.key];if(t!==undefined&&t>=0){e.preventDefault();move(t)}};document.addEventListener('keydown',key);
draw();say('Slide the tiles to put them in order.')};
choose()}

Object.keys(MATCH).forEach(id=>{ACTS[id]={t:MATCH[id].t,run(el){memory(el,id)}}});
SCENES.forEach(s=>{ACTS['jz_'+s.id]={t:s.t+' Jigsaw',run(el){jigsaw(el,s.id)}}});
ACTS.slide={t:'Sliding Puzzle',run(el){slider(el)}};
window.PUZZLE_LIST={MATCH,SCENES};
}
