/* ======================= UI ======================= */
const $=s=>document.querySelector(s);
const card=$('#card'),panel=$('#panel'),toastEl=$('#toast');
let tT=0;function toast(m){toastEl.textContent=m;toastEl.hidden=false;clearTimeout(tT);tT=setTimeout(()=>toastEl.hidden=true,3000)}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function confetti(){if(reduce)return;for(let i=0;i<46;i++){const d=document.createElement('i');d.className='conf';d.style.left=(30+Math.random()*40)+'vw';d.style.top=(10+Math.random()*20)+'vh';d.style.background=['#f2c14a','#55e6ff','#ff4fb8','#7dff6a','#ffffff'][i%5];d.style.setProperty('--dx',(Math.random()*40-20)+'vw');d.style.animationDelay=(Math.random()*.2)+'s';document.body.appendChild(d);setTimeout(()=>d.remove(),1800)}}
/* one card, three pages: the story, facts, questions */
let curS=null;
function openScene(id,tab=0){
  const s=SB[id],x=X[id]||{m:[],k:[]},isNew=!ST.seen[id];if(isNew){ST.seen[id]=1;save();counters()}curS=id;
  const quiz=(z,k,key)=>`<div class="quiz" data-k="${k}"><p><b>${k+1}.</b> ${esc(z[0])}</p><div class="opts">${z[1].map((o,i)=>`<button data-i="${i}" class="${ST[key][id]&&i===z[2]?'ok':''}">${esc(o)}</button>`).join('')}</div><div class="fb" aria-live="polite">${ST[key][id]?'Бұл сұраққа дұрыс жауап бергенсің ★':''}</div></div>`;
  const ql=z2(x.z);const i=ORDER.indexOf(id),ppl=castOf(id);
  card.innerHTML=`<button class="x" id="cxx" aria-label="Жабу">×</button><span class="badge">${esc(s.era)}</span><h2>${esc(s.t)}</h2><p class="who">${esc(s.who)}${FILM[id]?`<br>Режиссер: ${esc(FILM[id])}`:''}</p>${ppl.length?`<div class="ppl">${ppl.map(([n],i)=>`<figure data-m="${esc(n)}"><canvas width="192" height="221" data-c="${i}"></canvas><figcaption>${esc(n)}${CHAR[n]&&CHAR[n].w?`<small>${esc(CHAR[n].w)}</small>`:''}</figcaption></figure>`).join('')}</div>`:''}
   <div class="tabs" role="tablist">${['Оқиға','Деректер','Сұрақтар'].map((n,k)=>`<button role="tab" data-t="${k}" aria-selected="${k===tab}">${n}</button>`).join('')}</div>
   <div class="pg" data-p="0"><p class="st">${esc(s.st)}</p>${x.m.map(p=>`<p class="st">${esc(p)}</p>`).join('')}<blockquote>${esc(s.q[0])}<small>— ${esc(s.q[1])}</small></blockquote>${kkVoice()?'<button class="say" id="rd">Дауыстап оқу</button> ':''}${linkB()}</div>
   <div class="pg" data-p="1"><h3>Білесің бе?</h3><ul>${x.k.map(f=>`<li>${esc(f)}</li>`).join('')}</ul>${D[id]?`<h3>Бөлмедегі әңгіме</h3><div class="dlg">${D[id].map(l=>`<p><b>${esc(l[0])}</b>${esc(l[1])}</p>`).join('')}</div><p class="note">Диалогтар — көркем қиял.</p>`:''}</div>
   <div class="pg" data-p="2">${quiz(s.z,0,'quiz')}${ql?quiz(ql,1,'q2'):''}</div>
   <div class="nav"><button data-n="${ORDER[(i+ORDER.length-1)%ORDER.length]}" aria-label="Алдыңғы сахна">←</button><span>${tour&&tour.st?tour.i+1+' / '+tour.L.length:i+1+' / '+ORDER.length}</span><button data-n="${ORDER[(i+1)%ORDER.length]}" aria-label="Келесі сахна">→</button></div>`;
  const show=k=>{card.querySelectorAll('.pg').forEach(p=>p.hidden=+p.dataset.p!==k);card.querySelectorAll('[data-t]').forEach(b=>b.setAttribute('aria-selected',+b.dataset.t===k));card.scrollTop=0};
  card.querySelectorAll('canvas[data-c]').forEach(v=>bust(v,...ppl[+v.dataset.c]));
  if(vw<=700)pop();$('#hint').style.opacity=0;card.hidden=false;show(tab);spotRoom(id);
  setHash(id);folw=null;card.onclick=e=>{const fm=e.target.closest('[data-m]');if(fm){openMan(fm.dataset.m,id);return}const b=e.target.closest('button');if(!b)return;if(b.id==='cxx'){closeCard();return}if(b.id==='lnk'){copyLink(b);return}if(b.id==='rd'){readAloud([s.st,...x.m].join(' '),b);return}if(b.dataset.t){show(+b.dataset.t);return}if(b.dataset.n){if(tour&&tour.st){tripGo(b.matches(':last-child')?1:-1);return}stopTour();openScene(b.dataset.n);return}
    const q=b.closest('.quiz');if(!q)return;const k=+q.dataset.k,z=k?ql:s.z,key=k?'q2':'quiz',fb=q.querySelector('.fb');
    if(+b.dataset.i===z[2]){b.classList.add('ok');fb.textContent='Дұрыс! Тамаша ★';if(!ST[key][id]){ST[key][id]=1;save()}confetti();chime()}else{b.classList.add('no');fb.textContent='Қате. Тағы бір рет байқап көр!';pluck(150,0,.08)}};
  if(isNew){toast(`Жаңа сахна ашылды · ${nSeen()}/${NS()}`);if(nSeen()===NS())setTimeout(()=>{toast(`Құттықтаймыз! Барлық ${NS()} сахна ашылды`);confetti()},1400)}
  motif();flyScene(id);
}
/* the right answer should not always be the first one: turn the second question by its own length */
const Z2={};const z2=z=>{if(!z)return null;const k=z[0]+z[1].join();if(Z2[k])return Z2[k];const n=z[1].length,h=z[0].length%n,o=z[1].map((_,i)=>z[1][(i+h)%n]);return Z2[k]=[z[0],o,o.indexOf(z[1][z[2]])]};
const ORDER=ROWS.flat();
/* the film's own year (the time line may keep the year of the events) and its name in quotes */
const FYR={mynbala:2012},fYear=id=>FYR[id]||X[id].y,fName=id=>(SB[id].t.match(/«[^»]+»/)||[SB[id].t])[0];
const THEMES=[[0,'Ғарыш және тәуелсіздік'],[4,'Қазақ киносы'],[3,'Ұлы дала мен хандық'],[2,'Алаш және ерлік'],[1,'Әдебиет, күй, мақтан'],[5,'Жібек жолы'],[6,'Салт-дәстүр']];
const themeL=f=>S.filter(s=>s.f===f).sort((a,b)=>f===4?fYear(a.id)-fYear(b.id):X[a.id].y-X[b.id].y),timeL=()=>S.slice().sort((a,b)=>X[a.id].y-X[b.id].y);
const closeCard=()=>{if(!card.hidden)setHash('');card.hidden=true;spot=null;folw=null;hush()};
/* reading aloud only where the device has a Kazakh voice */
const kkVoice=()=>{try{return speechSynthesis.getVoices().find(v=>/^kk/i.test(v.lang))}catch(e){return null}};
const hush=()=>{try{speechSynthesis.cancel()}catch(e){}};
function readAloud(tx,b){const v=kkVoice();if(!v)return;if(speechSynthesis.speaking){hush();b.textContent='Дауыстап оқу';return}const u=new SpeechSynthesisUtterance(tx);u.voice=v;u.lang=v.lang;u.rate=.95;u.onend=()=>b.textContent='Дауыстап оқу';b.textContent='Тоқтату';speechSynthesis.speak(u)}
function openRelic(r){const isNew=!ST.rel[r.id];if(isNew){ST.rel[r.id]=1;save();counters()}
  card.innerHTML=`<button class="x" id="cxx" aria-label="Жабу">×</button><span class="badge">Киелі жәдігер · ${nRel()}/6</span><h2>${esc(r.n)}</h2><p class="st">${esc(r.d)}</p>`;card.hidden=false;spot={n:r.n,p:()=>{const[u,v]=iso(...r.p);return[[u-9,v-22],[u+9,v-22],[u+9,v+7],[u-9,v+7]]}};hush();card.onclick=null;$('#cxx').onclick=closeCard;
  for(let i=0;i<30;i++){const a=Math.random()*7,v=12+Math.random()*22;fx.push({x:r.p[0],y:r.p[1],z:r.p[2]+5,vx:Math.cos(a)*v,vy:Math.sin(a)*v,vz:30+Math.random()*30,l:1.3,c:['#f2c14a','#fff6c8','#55e6ff'][i%3]})}
  chime();if(isNew){toast(nRel()===6?'Барлық 6 жәдігер табылды!':`Жәдігер табылды · ${nRel()}/6`);if(nRel()===6)confetti()}}
const POPS={abt:'#about',flk:'#folk',gmb:'#games',gfxb:'#gfx',mus:'#snd'};
function pop(k){for(const b in POPS){const p=$(POPS[b]),o=b===k&&p.hidden;p.hidden=!o;$('#'+b).classList.toggle('on',o);$('#'+b).setAttribute('aria-expanded',o)}if(k!=='atl'&&!panel.hidden){panel.hidden=true;$('#atl').classList.remove('on')}if(k&&vw<=700)closeCard()}
let atView=0;
function atlas(){
  if(!panel.hidden){panel.hidden=true;$('#atl').classList.remove('on');return}pop('atl');atDraw()}
function atDraw(){
  const row=(s,tl)=>`<button class="row ${ST.seen[s.id]?'seen':''}" data-id="${s.id}"><i class="dot"></i><span>${tl?`<small>${esc(X[s.id].tl||s.era)}</small>`:''}${esc(s.t)}${!tl&&FILM[s.id]?`<small>${fYear(s.id)} · ${esc(FILM[s.id])}</small>`:''}</span><em>${(ST.quiz[s.id]?'★':'')+(ST.q2[s.id]?'★':'')}</em></button>`;
  panel.innerHTML=`<button class="x" id="pxx" aria-label="Жабу">×</button><h2>Атлас</h2><p>Сахна: ${nSeen()}/${NS()} · Дұрыс жауап: ${nQ()}/${NS()*2} · Жәдігер: ${nRel()}/6</p><div class="tabs"><button data-v="0" aria-selected="${!atView}">Бөлмелер</button><button data-v="1" aria-selected="${!!atView}">Уақыт сызығы</button></div>`+
   (atView?'<button class="wide" data-go="t">Уақыт саяхатын бастау</button><div class="line">'+timeL().map(s=>row(s,1)).join('')+'</div>':THEMES.map(([f,n])=>`<h3 class="go">${n}<button data-go="${f}">Саяхат</button></h3>`+themeL(f).map(s=>row(s)).join('')).join(''))+
   `<h3>Киелі жәдігерлер</h3>`+RELICS.map(r=>`<div class="row ${ST.rel[r.id]?'seen':''}"><i class="dot"></i><span>${ST.rel[r.id]?esc(r.n):'Әлі табылған жоқ'}</span></div>`).join('')+
   `<h3>Прогресс</h3><button class="row" id="rst"><span>Прогресті тазалау</span></button>`;
  panel.hidden=false;$('#atl').classList.add('on');
  panel.onclick=e=>{if(e.target.closest('#pxx')){atlas();return}const g=e.target.closest('[data-go]');if(g){ac();panel.hidden=true;$('#atl').classList.remove('on');trip(g.dataset.go);return}const v=e.target.closest('[data-v]');if(v){atView=+v.dataset.v;atDraw();panel.scrollTop=0;return}
    const b=e.target.closest('[data-id]');if(b){panel.hidden=true;$('#atl').classList.remove('on');stopTour();openScene(b.dataset.id);return}
    const r=e.target.closest('#rst');if(r){if(r.dataset.sure){ST={seen:{},quiz:{},rel:{},q2:{},met:{},best:{}};save();counters();panel.hidden=true;$('#atl').classList.remove('on');toast('Прогресс тазартылды')}else{r.dataset.sure=1;r.querySelector('span').textContent='Расымен бе? Тағы бір рет басыңыз'}}};
}
/* graphics panel */
const gfxP=$('#gfx');
function gfxSync(){gfxP.querySelectorAll('[data-g]').forEach(i=>i.checked=!!GFX[i.dataset.g]);$('#mm').hidden=!GFX.map;$('#cine').hidden=!GFX.st;$('#stk').checked=!!talkOn;gfxP.querySelectorAll('[data-st]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.st===GFX.st));gfxP.querySelectorAll('[data-q]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.q==='a'?!!GFX.auto:!GFX.auto&&+b.dataset.q===GFX.q))}
const gfxSave=()=>{try{localStorage.setItem('sh796-gfx3',JSON.stringify(GFX))}catch(e){}};
$('#gfxb').onclick=()=>{pop('gfxb');gfxSync()};$('#abt').onclick=()=>pop('abt');$('#gtour').onclick=()=>{ac();pop();trip('t')};document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>pop());
gfxP.onchange=e=>{const k=e.target.dataset.g;if(k){GFX[k]=e.target.checked?1:0;gfxSave();gfxSync()}};
gfxP.onclick=e=>{const q=e.target.closest('[data-st]');if(q){GFX.st=+q.dataset.st;thumb=-1;if(!GLR.has(GFX.st))toast('Бұл стиль дайындалып жатыр, бірнеше секунд күтіңіз');gfxSave();gfxSync();return}const b=e.target.closest('[data-q]');if(!b)return;if(b.dataset.q==='a'){GFX.auto=1;GFX.q=2;seenN=slowN=slowS=0}else{GFX.auto=0;GFX.q=+b.dataset.q}resize();gfxSync();gfxSave()};
/* sound panel */
const sndP=$('#snd');
function sndSync(){sndP.querySelectorAll('[data-s]').forEach(i=>i.value=SND[i.dataset.s]*100);$('#son').checked=!!SND.on;$('#mus').classList.toggle('off',!SND.on);nowPlaying()}
$('#mus').onclick=()=>{ac();pop('mus');sndSync()};
sndP.oninput=e=>{const k=e.target.dataset.s;if(k){SND[k]=e.target.value/100;sndSave()}};
$('#son').onchange=e=>{SND.on=e.target.checked?1:0;sndSave();sndSync()};$('#stk').onchange=e=>{talkOn=e.target.checked?1:0};
$('#snx').onclick=()=>{ac();if(!SND.on){SND.on=1;sndSave()}const n=((area<0?0:area)+1)%PIECES.length;hold=n;want=n;sndSync()};
/* spotlight: the whole picture is greyed out except one outline, with a caption above it */
let spot=null,hovT=0,spK='',whoN='';const spotEl=$('#spot'),capEl=$('#cap'),whoEl=$('#whoc');
function spotRoom(id){const o=ROOM[id],e=[[o.x,o.y+o.d,0],[o.x,o.y+o.d,24],[o.x,o.y,WALLH],[o.x+o.w,o.y,WALLH],[o.x+o.w,o.y,0],[o.x+o.w,o.y+o.d,0]].map(p=>iso(...p));spot={n:SB[id].t,p:()=>e}}
function spotDraw(now){
 let q=spot,Q0=null;if(!q&&hover&&!pts.size&&now-hovT>380){let b=null,bd=1e9;for(const h of HOT)if(h[4]===hover.name&&h[5]===hover.id&&h[6]===hover.ag){const d=Math.hypot(h[0]-hover.b[0],h[1]-hover.b[1]);if(d<bd){bd=d;b=h}}if(b&&bd<30){hover.b=b;q={n:hover.name,p:()=>capsule(b[0]-2.5,b[1]-3.5,b[2]+5,b[3]+6)}}}
 if(q&&!(Q0=q.p()))q=null;const wn=q&&!spot&&CHAR[q.n]?q.n:'';if(whoN!==wn){whoN=wn;if(wn){let o={};for(const k in CAST)if(CAST[k][wn]){o=CAST[k][wn];break}bust(whoEl,wn,o)}whoEl.classList.toggle('on',!!wn);spK=''}
 const on=!!q;if(spotEl.classList.contains('on')!==on){spotEl.classList.toggle('on',on);capEl.classList.toggle('on',on)}
 if(!q){spK='';return}const P=Q0.map(a=>toS(...a)),k=P.map(a=>a.map(v=>v.toFixed(1)+'px').join(' ')).join(',');const w0=CHAR[q.n]?CHAR[q.n].w:VOXW[q.n],lb=!spot&&w0?q.n+' — '+w0:q.n;if(k===spK&&capEl.textContent===lb)return;spK=k;
 spotEl.style.clipPath='polygon(evenodd,0 0,100% 0,100% 100%,0 100%,0 0,'+k+','+k.split(',')[0]+')';if(capEl.textContent!==lb)capEl.textContent=lb;
 const xs=P.map(a=>a[0]),top=Math.min(...P.map(a=>a[1])),mx=spot&&!spot.man&&P.length===6?P[2][0]:(Math.min(...xs)+Math.max(...xs))/2,w=capEl.offsetWidth;capEl.style.transform=`translate(${Math.max(6,Math.min(vw-w-6,mx-w/2))|0}px,${Math.max(40,top-26)|0}px)`;if(whoN)whoEl.style.transform=`translate(${Math.max(6,Math.min(vw-102,mx-48))|0}px,${(top-26-116>40?top-26-114:Math.max(...P.map(a=>a[1]))+8)|0}px)`}
let tour=null;
function startTour(st,L,n){tour={i:-1,left:0,st,L:L||ORDER,n:n||'',hold:0};if(!st)$('#tour').setAttribute('aria-pressed','true')}
/* a guided trip: one theme, or the whole time line from the first horse herders to our days */
function trip(k){stopTour();const L=(k==='t'?timeL():themeL(+k)).map(s=>s.id);startTour(1,L,k==='t'?'Уақыт саяхаты':THEMES.find(a=>a[0]===+k)[1]);tripEl.hidden=false}
const tripEl=$('#trip');function tripShow(){if(!tour||!tour.st)return;const id=tour.L[tour.i];$('#tn').textContent=tour.n+' · '+(tour.i+1)+'/'+tour.L.length;$('#ty').textContent=FILM[id]&&tour.n!=='Уақыт саяхаты'?String(fYear(id)):X[id].tl||SB[id].era;$('#tp').textContent=tour.hold?'Жалғастыру':'Кідірту'}
function tripGo(d){if(!tour||!tour.st)return;tour.i=(tour.i+d+tour.L.length)%tour.L.length;tour.left=20;openScene(tour.L[tour.i]);tripShow()}
tripEl.onclick=e=>{const b=e.target.closest('button');if(!b||!tour)return;if(b.id==='tx')stopTour();else if(b.id==='tp'){tour.hold=!tour.hold;tripShow()}else tripGo(+b.dataset.d)};
function stopTour(){if(!tour)return;tour=null;tripEl.hidden=true;$('#tour').setAttribute('aria-pressed','false')}
function tourTick(dt){if(!tour)return;if(tour.st){if(!tour.hold)tour.left-=dt;tripEl.style.setProperty('--k',Math.max(0,Math.min(1,1-tour.left/20)));if(tour.left<=0){if(tour.i+1>=tour.L.length){stopTour();toast('Саяхат аяқталды');confetti();return}tripGo(1)}return}tour.left-=dt;if(tour.left<=0&&!tour.st){tour.left=13;const near=ORDER.filter(id=>id!==tour.at&&(!tour.at||abs(ROOM[id].row-ROOM[tour.at].row)<2));tour.at=near[Math.random()*near.length|0];const[x,y,w,h]=sceneRect(tour.at);flyTo(x+w/2,y+h/2+6,HZ()*(.85+Math.random()*.3),9);return}}
$('#tour').onclick=()=>{ac();if(tour)stopTour();else{closeCard();pop();startTour()}};
$('#atl').onclick=atlas;
document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{MODE=+b.dataset.m;document.querySelectorAll('[data-m]').forEach(x=>x.classList.toggle('on',x===b));mLast=0});
$('#zi').onclick=()=>{fly=null;zoomAt(vw/2,vh/2,1.5)};$('#zo').onclick=()=>{fly=null;zoomAt(vw/2,vh/2,1/1.5)};$('#zf').onclick=()=>{fly=null;fit()};
/* the view a visitor starts with: people about as tall as a finger */
const HZ=()=>vw>700?Math.max(3.2,Math.min(4.8,vw/364)):3;
addEventListener('pointerdown',()=>ac(),{once:true});
addEventListener('keydown',e=>{if(e.key==='Escape'){pop();closeCard();stopTour()}if(e.target.closest&&e.target.closest('button,input'))return;if(e.key==='+'||e.key==='=')zoomAt(vw/2,vh/2,1.25);if(e.key==='-')zoomAt(vw/2,vh/2,.8);
  const m={ArrowLeft:[-60,0],ArrowRight:[60,0],ArrowUp:[0,-60],ArrowDown:[0,60]}[e.key];if(m){fly=null;cam.x+=m[0]/cam.z;cam.y+=m[1]/cam.z;clamp()}});
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);moved=0;fly=null;vel={x:0,y:0};lastMove=performance.now();cv.classList.add('drag');if(pts.size===2){const[a,c]=[...pts.values()];pinch=Math.hypot(a[0]-c[0],a[1]-c[1])}});
cv.addEventListener('pointermove',e=>{
  if(!pts.has(e.pointerId)){const h=hit(...toW(e.clientX,e.clientY));{const o=hover;hover=h&&h.k==='fig'?h:null;if(!hover||!o||o.name!==hover.name||o.ag!==hover.ag||o.id!==hover.id)hovT=performance.now()}cv.classList.toggle('hot',!!h);return}
  const p=pts.get(e.pointerId),dx=e.clientX-p[0],dy=e.clientY-p[1];pts.set(e.pointerId,[e.clientX,e.clientY]);moved+=Math.abs(dx)+Math.abs(dy);
  const now=performance.now(),el=Math.max(1,now-lastMove);lastMove=now;
  if(pts.size===1){cam.x-=dx/cam.z;cam.y-=dy/cam.z;vel={x:dx/el*.9+vel.x*.1,y:dy/el*.9+vel.y*.1};clamp()}else if(pts.size===2){vel={x:0,y:0};const[a,c]=[...pts.values()],d=Math.hypot(a[0]-c[0],a[1]-c[1]);if(pinch)zoomAt((a[0]+c[0])/2,(a[1]+c[1])/2,d/pinch);pinch=d}
  if(moved>6){stopTour();if(folw!==null){folw=null;const b=$('#flw');if(b){b.setAttribute('aria-pressed',false);b.textContent='Ізінен еру'}}}});
function up(e){if(!pts.has(e.pointerId))return;pts.delete(e.pointerId);pinch=null;cv.classList.remove('drag');if(performance.now()-lastMove>80)vel={x:0,y:0};
  if(moved<6&&pts.size===0){vel={x:0,y:0};const h=hit(...toW(e.clientX,e.clientY));if(QS){ac();questClick(h)}else if(h){ac();stopTour();if(h.k==='rel')openRelic(h.r);else if(h.k==='fig'&&WHERE[h.name]){openMan(h.name,h.id||(h.ag!==undefined?h.ag:'~'));if(h.ag!==undefined)pokeAgent(h.ag)}else if(h.id)openScene(h.id);else if(h.ag!==undefined){closeCard();pokeAgent(h.ag)}else{closeCard();toast(h.name)}}else{closeCard();if(vw<=700)pop()}}}
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('pointerleave',()=>{if(!pts.size){hover=null;cv.classList.remove('hot')}});
cv.addEventListener('wheel',e=>{e.preventDefault();fly=null;vel={x:0,y:0};zoomAt(e.clientX,e.clientY,Math.exp(-e.deltaY*.0015))},{passive:false});
setTimeout(()=>{const h=$('#hint');if(h)h.style.opacity=0},9000);

