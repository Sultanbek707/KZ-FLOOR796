/* ======================= people: catalogue, search, personal card, following, links ======================= */
const WHERE={},folkP=$('#folk'),flList=$('#fl'),flQ=$('#fq');
{const add=(n,w)=>{if(CHAR[n])(WHERE[n]=WHERE[n]||[]).push(w)};
 for(const id of ORDER){const had={};const dr=DRL.find(r=>r.id===id);if(dr)for(const q of dr.cast){if(!had[q.n]){had[q.n]=1;add(q.n,id)}}for(const m of LIVE[id].toString().matchAll(/'([А-ЯӘІҢҒҮҰҚӨҺ«][^'\n]{2,44})'/g)){const n=castName(m[1]);if(n&&!had[n]){had[n]=1;add(n,id)}}}
 AG.forEach(a=>add(a.nm,a.i));GUESTS.forEach(([n])=>add(n,'~'));
 /* the hand-drawn figure is the one shown first */
 for(const n in DRP)if(WHERE[n]){const i=WHERE[n].findIndex(r=>DRL.some(q=>q.id===r));if(i>0)WHERE[n].unshift(WHERE[n].splice(i,1)[0])}}
const NAMES=Object.keys(WHERE).sort((a,b)=>a.replace(/[«»]/g,'').localeCompare(b.replace(/[«»]/g,''),'kk'));
const FG=['Барлығы','Тарих','Кино','Әдебиет','Өнер','Ғылым','Ғарыш пен спорт','Аңыз'],GR={},IX={},RX={};
for(const n of NAMES){const w=(CHAR[n].w||'').replace('әніне арқау','')+(/жырау$/.test(n)?' жырау':/ сері$/.test(n)?' әнші':''),R=WHERE[n].filter(r=>ROOM[r]);
 GR[n]=R.length&&R.every(r=>SB[r].f===4)||/фильм|режиссер|«Айка»|«Рэкетир»|актер|актриса/i.test(w)?2:/ғарыш|чемпион|балуан|атлет|олимпиада/i.test(w)?6:/аңыз|ертегі|дастанының кейіпкері|жыр кейіпкері|жырының|пірі|дәу$|жыл қонағы|атаның немересі/i.test(w)?7:/ақын|жазушы|жырау|публицист|аудармашы|журналист|әңгіме/i.test(w)?3:/әнші|күйші|композитор|биші|суретші|қобыз|дирижер|авторы|гармон|саксофон|әнін жазып/i.test(w)?4:/ғалым|академик|археолог|геолог|дәрігер|инженер|географ|тарих|ұстаз|ағартушы|конструктор|педагог|заңгер|сәулетші|саяхат|диқан/i.test(w)?5:1}
Object.assign(GR,{'Ақжүніс':7,'Аналық':7,'Гүлбаршын':7,'Құртқа сұлу':7,'Қарлығаш сұлу':7,'Тоқтарбай':7,'Аяз би':7,'Толағай':7,'Қыдыр ата':7,'Қожанасыр':7,'Домалақ ана':7,'Жарықшақ':7,'Арыстан баб':7,'Ғалия':4,'Қорлан ару':4,'Александр Бек':3,'Ахмет Йүгінеки':3,'Бердібек Соқпақбаев':3,'Ілияс Жансүгіров':3,'Жүсіп Баласағұн':3,'Мұхаммед Хайдар Дулати':5,'Юбер Перно':5,'Анатолий Арцебарский':6,'Геннадий Падалка':6,'Асан':3,'Үсен':3});
/* typing without the special Kazakh letters, or in Latin, finds people too */
const LATN={a:'а',b:'б',c:'с',d:'д',e:'е',f:'ф',g:'г',h:'х',i:'и',j:'ж',k:'к',l:'л',m:'м',n:'н',o:'о',p:'п',q:'к',r:'р',s:'с',t:'т',u:'у',v:'в',w:'у',x:'х',y:'и',z:'з'},KZN={'ә':'а','і':'и','ң':'н','ғ':'г','ү':'у','ұ':'у','қ':'к','ө':'о','һ':'х','й':'и','ы':'и','ё':'е','э':'е','щ':'ш','я':'иа','ю':'иу'};
const norm=s=>s.toLowerCase().replace(/sh/g,'ш').replace(/ch/g,'ч').replace(/zh/g,'ж').replace(/[a-z]/g,c=>LATN[c]).replace(/[әіңғүұқөһйыёэщяю]/g,c=>KZN[c]).replace(/[«»ъь]/g,'').replace(/(.)\1+/g,'$1');
const NX={};for(const n of NAMES){NX[n]=norm(n);IX[n]=NX[n]+' '+norm(CHAR[n].w||'')}for(const s of S)RX[s.id]=norm([s.t,s.sign,s.who,s.era,FILM[s.id]||''].join(' '));
/* words people type in Russian */
const SYN={'космонавт':'гаришкер','писател':'жазуши','поэт':'акин','певец':'анши','певиц':'анши','художник':'суретши','учени':'галим','врач':'даригер','доктор':'даригер','боксер':'бокс','борец':'палуан|балуан','герои':'батир','филм':'филм','кино':'филм','сказк':'ертеги','легенд':'ангиз','космос':'гариш','воин':'батир','музикант':'куиши','режисер':'режисер'};
const qNorm=q=>{const k=norm(q);if(q.length>2&&k.length<2)return'§';for(const r in SYN)if(k.startsWith(r.slice(0,Math.max(4,k.length)))&&k.length>3)return SYN[r].split('|').pop();return k};
const nMet=()=>NAMES.filter(n=>ST.met[n]).length;
/* portraits are painted only while they are on screen */
const flIO='IntersectionObserver'in window?new IntersectionObserver(L=>{for(const e of L){const c=e.target;if(e.isIntersecting&&!c.ok){c.ok=1;c.width=132;c.height=152;bust(c,c.dataset.n,{})}else if(!e.isIntersecting&&c.ok){c.ok=0;c.width=c.height=1}}},{root:flList,rootMargin:'260px'}):null;
let flG=0,flL=NAMES;
function flDraw(){const q=qNorm(flQ.value.trim()),hit=(n,k)=>{const a=NX[n],b=IX[n];return a===k?0:a.startsWith(k)?1:a.includes(' '+k)?2:a.includes(k)?3:b.includes(' '+k)?4:5};if(flIO)flIO.disconnect();
 flL=NAMES.filter(n=>(!flG||GR[n]===flG)&&(!q||IX[n].includes(q)));if(q)flL=flL.map((n,i)=>[n,hit(n,q),i]).sort((a,b)=>a[1]-b[1]||a[2]-b[2]).map(a=>a[0]);
 const rm=q?S.filter(s=>RX[s.id].includes(q)).slice(0,7):[];$('#fn').textContent=`${NAMES.length} кейіпкер · таныстыңыз: ${nMet()}`;
 folkP.querySelectorAll('[data-fg]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.fg===flG));
 flList.innerHTML=(rm.length?'<h3>Бөлмелер</h3>'+rm.map(s=>`<button class="row ${ST.seen[s.id]?'seen':''}" data-id="${s.id}"><i class="dot"></i><span>${esc(s.t)}<small>${esc(s.era)}${FILM[s.id]?' · '+esc(FILM[s.id]):''}</small></span></button>`).join('')+(flL.length?'<h3>Кейіпкерлер</h3>':''):'')+
  (flL.length?'<div class="grid">'+flL.map(n=>`<button data-n="${esc(n)}" class="${ST.met[n]?'met':''}"><canvas data-n="${esc(n)}" width="1" height="1"></canvas><b>${esc(n)}</b><small>${esc(CHAR[n].w||'')}</small></button>`).join('')+'</div>':rm.length?'':'<p class="note">Ештеңе табылмады. Басқа сөзбен іздеп көріңіз.</p>');
 flList.scrollTop=0;flList.querySelectorAll('canvas').forEach(c=>{if(flIO)flIO.observe(c);else{c.width=132;c.height=152;bust(c,c.dataset.n,{})}})}
$('#fgs').innerHTML=FG.map((n,i)=>`<button data-fg="${i}">${n}</button>`).join('');
flQ.oninput=flDraw;folkP.addEventListener('click',e=>{const g=e.target.closest('[data-fg]');if(g){flG=+g.dataset.fg;flDraw();return}const r=e.target.closest('[data-id]');if(r){stopTour();openScene(r.dataset.id);return}const b=e.target.closest('button[data-n]');if(b){stopTour();openMan(b.dataset.n,undefined,1);b.classList.add('met')}});
const capsule=(x,y,w,h)=>{const P=[],r=Math.min(w,h)*.34;for(const[cx,cy,a]of[[x+w-r,y+r,-PI/2],[x+w-r,y+h-r,0],[x+r,y+h-r,PI/2],[x+r,y+r,PI]])for(let i=0;i<5;i++)P.push([cx+cos(a+i*PI/8)*r,cy+sin(a+i*PI/8)*r]);return P};
$('#flk').onclick=()=>{pop('flk');if(!folkP.hidden){flDraw();if(matchMedia('(pointer:fine)').matches)flQ.focus()}};
/* one person: portrait, where to find, what is said there */
let folw=null;
function spotMan(n,w){let b0=null;const ag=typeof w==='number'?w:undefined,id=ROOM[w]?w:undefined;spot={n,man:1,p:()=>{let b=null,bd=1e9;for(const h of HOT)if(h[4]===n&&(ag===undefined||h[6]===ag)&&(id===undefined||h[5]===id)){const d=b0?Math.hypot(h[0]-b0[0],h[1]-b0[1]):0;if(d<bd){bd=d;b=h}}if(b)b0=b;if(!b0)return null;const[x,y,ww,hh]=b0;return capsule(x-2.5,y-3.5,ww+5,hh+6)}}}
const sideW=()=>vw>700?[folkP.hidden?0:470,420]:[0,0];
function goMan(n,w){const[l,r]=sideW();if(ROOM[w]){flyScene(w);return}let x,y;if(w==='~'){const s=STILL.find(s=>s[5]===n);x=s[0];y=s[1]}else{x=AG[w].x;y=AG[w].y}const z=vw>700?4.6:3.4,[u,v]=iso(x,y,14);flyTo(u+(r-l)/2/z,v+(vw>700?0:vh*.24/z),z,1.1)}
function followTick(dt){if(folw===null||fly||pts.size)return;const a=AG[folw];if(!a){folw=null;return}const[l,r]=sideW(),[u,v]=iso(a.x,a.y,14),k=1-Math.exp(-3*dt);cam.x+=(u+(card.hidden?0:(r-l)/2/cam.z)-cam.x)*k;cam.y+=(v+(vw>700||card.hidden?0:vh*.24/cam.z)-cam.y)*k;clamp()}
const setHash=h=>{try{history.replaceState(null,'',h?'#'+encodeURIComponent(h):location.pathname+location.search)}catch(e){}};
const canLink=()=>{try{return window.top===window&&/^https?:/.test(location.protocol)&&!!navigator.clipboard}catch(e){return false}};
const linkB=()=>canLink()?'<button id="lnk">Сілтемені көшіру</button>':'';
function copyLink(b){navigator.clipboard.writeText(location.href).then(()=>{b.textContent='Көшірілді';setTimeout(()=>b.textContent='Сілтемені көшіру',1600)},()=>toast('Көшіру мүмкін болмады'))}
function openMan(n,w,go){if(!WHERE[n])return;if(w===undefined)w=WHERE[n][0];const C=CHAR[n],rooms=WHERE[n].filter(r=>ROOM[r]),wk=typeof w==='number',id=ROOM[w]?w:rooms[0],s=id&&SB[id],isNew=!ST.met[n];if(isNew){ST.met[n]=1;save()}hush();folw=null;
 const say=id&&D[id]?D[id].filter(l=>l[0]===n):[],L=flL.includes(n)?flL:NAMES,i=L.indexOf(n),f=rooms.find(r=>FILM[r]);
 card.innerHTML=`<button class="x" id="cxx" aria-label="Жабу">×</button><div class="me"><canvas width="300" height="345"></canvas><div><span class="badge">${FG[GR[n]]}</span><h2>${esc(n)}</h2><p class="who">${esc(C.w||'')}</p>${f&&GR[n]===2?`<p class="who">${esc(fName(f))}, ${fYear(f)}<br>Режиссер: ${esc(FILM[f])}</p>`:''}</div></div>
  <div class="acts">${wk?'<button id="flw" aria-pressed="false">Ізінен еру</button>':''}${go?'':'<button id="gom">Жақыннан көру</button>'}${linkB()}</div>
  ${BIO[n]?`<p class="st"><small class="era">${BIO[n][0]}</small>${esc(BIO[n][1])}</p>`:''}${w==='~'?'<p class="note">Ол ошақ басындағы қонақтардың бірі: алаңның ортасында, шаңырақтың дәл астында отыр.</p>':wk?'<p class="note">Ол бөлмелердің арасында серуендеп жүр: кейде орындыққа отырады, кейде басқалармен әңгімелеседі.</p>':''}
  ${rooms.length?`<h3>${rooms.length>1?'Бөлмелері':'Бөлмесі'}</h3>`+rooms.map(r=>`<button class="row ${ST.seen[r]?'seen':''}" data-id="${r}"><i class="dot"></i><span>${esc(SB[r].t)}<small>${esc(SB[r].era)}</small></span></button>`).join(''):''}
  ${s?`<p class="st" style="margin-top:8px">${esc(s.st)}</p>`:''}${say.length?`<div class="dlg">${say.map(l=>`<p>— ${esc(l[1])}</p>`).join('')}</div><p class="note">Диалогтар — көркем қиял.</p>`:''}
  <div class="nav"><button data-n="${esc(L[(i+L.length-1)%L.length])}" aria-label="Алдыңғы кейіпкер">←</button><span>${i+1} / ${L.length}</span><button data-n="${esc(L[(i+1)%L.length])}" aria-label="Келесі кейіпкер">→</button></div>`;
 bust(card.querySelector('.me canvas'),n,{});if(vw<=700)pop();$('#hint').style.opacity=0;card.hidden=false;card.scrollTop=0;spotMan(n,w);setHash(n);
 const fol=v=>{folw=v?w:null;const b=$('#flw');if(b){b.setAttribute('aria-pressed',!!v);b.textContent=v?'Ермеу':'Ізінен еру'}};
 if(go){goMan(n,w);if(wk)fol(1)}else if(vw>700){const h=HOT.find(h=>h[4]===n);if(h){const[x]=toS(h[0],h[1]);if(x>vw-470)flyTo(cam.x+(x-vw+620)/cam.z,cam.y,cam.z,.6)}}
 card.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='cxx')closeCard();else if(b.id==='flw')fol(folw===null);else if(b.id==='gom'){goMan(n,w);if(wk)fol(1);b.hidden=true}else if(b.id==='lnk')copyLink(b);else if(b.dataset.id)openScene(b.dataset.id);else if(b.dataset.n)openMan(b.dataset.n,undefined,1)};
 if(isNew&&nMet()===NAMES.length){toast('Барлық кейіпкермен таныстыңыз!');confetti()}}
/* ======================= quest: find the person from the portrait ======================= */
let QS=null;const qEl=$('#qst');
const QN=8,ZONE=Object.fromEntries(THEMES);
function questStart(){pop();closeCard();stopTour();const used={},L=[];const P=NAMES.filter(n=>typeof WHERE[n][0]==='string'&&ROOM[WHERE[n][0]]);while(L.length<QN){const n=P[Math.random()*P.length|0],r=WHERE[n][0];if(used[r]||used['f'+SB[r].f]>2)continue;used[r]=1;used['f'+SB[r].f]=(used['f'+SB[r].f]||0)+1;L.push(n)}QS={L,i:0,t:0,h:0,pen:0,w:0};qEl.hidden=false;questShow()}
function questShow(){const n=QS.L[QS.i];QS.h=0;bust($('#qcv'),n,{});$('#qn').textContent=n;$('#qw').textContent=CHAR[n].w||'';$('#qk').textContent=`Кейіпкерді тап · ${QS.i+1}/${QN}`;$('#qh').disabled=false;spot=null}
function questTick(dt){if(!QS)return;if(QS.w>0){QS.w-=dt;if(QS.w<=0){QS.i++;if(QS.i>=QN)questEnd(1);else questShow()}return}QS.t+=dt;const s=Math.floor(QS.t+QS.pen),tx=`${s/60|0}:${String(s%60).padStart(2,'0')}`;if($('#qt').textContent!==tx)$('#qt').textContent=tx;
 const[x,y,w,h]=sceneRect(WHERE[QS.L[QS.i]][0]),d=Math.hypot(x+w/2-cam.x,y+h/2-cam.y)-Math.min(260,vw/cam.z/3),k=d<70?3:d<330?2:d<720?1:0;if(QS.k!==k){QS.k=k;qEl.dataset.k=k;$('#qd').textContent=['Суық','Салқын','Жылы','Ыстық'][k]}}
function questHint(){if(!QS||QS.w>0)return;const n=QS.L[QS.i],id=WHERE[n][0];QS.h++;QS.pen+=15;if(QS.h===1)toast('Ол «'+ZONE[SB[id].f]+'» бөлмелерінің бірінде · +15 секунд');else if(QS.h===2){const o=ROOM[id],[u,v]=iso(o.x+o.w/2+(Math.random()-.5)*60,o.y+o.d/2);flyTo(u,v,vw>700?1.7:1.3,1);toast('Ол осы маңда · +15 секунд')}else{flyScene(id);spotRoom(id);toast('Міне, осы бөлмеде · +15 секунд');setTimeout(()=>{if(card.hidden)spot=null},2600);$('#qh').disabled=true}}
function questClick(h){const n=QS.L[QS.i];if(QS.w>0)return;if(h&&h.k==='fig'&&h.name===n){ST.met[n]=1;save();confetti();chime();spotMan(n,h.id||h.ag);toast('Таптыңыз! '+n);QS.w=1.9}else if(h&&h.k==='fig'){toast('Бұл — '+h.name+'. Іздеп жатқаныңыз: '+n);pluck(165,0,.07)}}
function questEnd(ok){if(!QS)return;const s=Math.floor(QS.t+QS.pen),q=QS;QS=null;qEl.hidden=true;spot=null;if(!ok)return;const b=ST.best.find,f=s=>`${s/60|0}:${String(s%60).padStart(2,'0')}`;if(!b||s<b){ST.best.find=s;save()}confetti();
 card.innerHTML=`<button class="x" id="cxx" aria-label="Жабу">×</button><span class="badge">Кейіпкерді тап</span><h2>${QN} кейіпкердің бәрін таптыңыз!</h2><p class="st">Уақытыңыз: <b>${f(s)}</b>${b?`, үздік нәтиже: ${f(Math.min(b,s))}`:''}</p><div class="ppl">${q.L.map((n,i)=>`<figure><canvas width="192" height="221" data-c="${i}"></canvas><figcaption>${esc(n)}</figcaption></figure>`).join('')}</div><button class="wide" id="qag">Тағы ойнау</button>`;card.querySelectorAll('canvas[data-c]').forEach(v=>bust(v,q.L[+v.dataset.c],{}));card.hidden=false;card.onclick=e=>{if(e.target.closest('#cxx'))closeCard();else if(e.target.closest('#qag'))questStart()}}
$('#qh').onclick=questHint;$('#qx').onclick=()=>questEnd(0);
/* a link may open a room or a person at once */
function openHash(){let h='';try{h=decodeURIComponent(location.hash.slice(1))}catch(e){}if(SB[h]){openScene(h);return 1}if(WHERE[h]){openMan(h,undefined,1);return 1}return 0}
addEventListener('hashchange',openHash);
