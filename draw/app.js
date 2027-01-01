/* ======================= сурет салу беті: таймлайн мен кезеңдер ======================= */
const mkc=()=>Object.assign(document.createElement('canvas'),{width:SW*RES,height:SH*RES}),bf=mkc(),bx=bf.getContext('2d'),tmp=mkc().getContext('2d');let solo='';
/* бір қабатты бөлек бетке салып, бозартып қою */
function ghost(c,two,al){tmp.setTransform(1,0,0,1,0,0);tmp.clearRect(0,0,bf.width,bf.height);tmp.scale(RES,RES);const g=G;G=tmp;put(c,two);G=g;G.globalAlpha=al;G.drawImage(tmp.canvas,0,0,SW,SH);G.globalAlpha=1}
function paint(){G=bx;G.setTransform(1,0,0,1,0,0);G.globalAlpha=1;if(ST<2){G.fillStyle='#fbfaf8';G.fillRect(0,0,bf.width,bf.height)}else G.clearRect(0,0,bf.width,bf.height);G.scale(RES,RES);
 for(const o of ORD){if(o[0]==='~'){if(!solo)B.an[o.slice(1)]();continue}if(o[0]==='#'){G.globalAlpha=ST<2?.15:solo?.3:1;G.drawImage(LAY[o.slice(1)],0,0,SW,SH);G.globalAlpha=1;continue}
  const[q,two]=o.split(':'),c=BY[q];CUR=q;sd=F*97+q.length*31+7;
  if(solo&&solo!==q)ghost(c,two,.2);
  else{if(solo&&!ST){const f=F;F=(F+FR-3)%FR;ghost(c,two,.22);F=f}put(c,two)}}
 CUR=''}
/* ======================= көрініс: жылжыту, жақындату ======================= */
const $=s=>document.querySelector(s),cv=$('#cv'),vx=cv.getContext('2d'),cam={x:SW/2,y:SH/2,z:1};let vw=0,vh=0,dp=1,play=true,dirty=1,hov='';
let TH=148;const tlh=()=>$('#tl').hidden?0:TH;
function fit(){cam.z=min((vw-16)/SW,(vh-34-tlh()-12)/SH);cam.x=SW/2+4;cam.y=SH/2+(tlh()-34)/2/cam.z}
function resize(){const a=!vw;dp=window.devicePixelRatio||1;vw=innerWidth;vh=innerHeight;cv.width=vw*dp;cv.height=vh*dp;if(a||cam.z<.7)fit();tlSize();dirty=1}
function view(){vx.setTransform(1,0,0,1,0,0);vx.fillStyle=ST<2?'#fbfaf8':'#3a3a3a';vx.fillRect(0,0,cv.width,cv.height);const z=cam.z*dp;vx.imageSmoothingEnabled=z/RES<2;vx.imageSmoothingQuality='high';vx.setTransform(z,0,0,z,cv.width/2-cam.x*z,cv.height/2-cam.y*z);vx.drawImage(bf,0,0,SW,SH);
 if(hov&&!solo){const c=BY[hov],b=box2(c);vx.setTransform(dp,0,0,dp,0,0);vx.font='13px Tahoma,"Segoe UI",sans-serif';const w=vx.measureText(c.N).width+16,x=(b[0]+b[2])/2,y=b[1]-8,p=[(x-cam.x)*cam.z+vw/2,(y-cam.y)*cam.z+vh/2];vx.fillStyle='rgba(60,60,60,.94)';vx.fillRect(p[0]-w/2,p[1]-24,w,24);vx.fillStyle='#fff';vx.textAlign='center';vx.textBaseline='middle';vx.fillText(c.N,p[0],p[1]-11.5)}}
const toW=(x,y)=>[(x-vw/2)/cam.z+cam.x,(y-vh/2)/cam.z+cam.y];
const pick=(x,y)=>{const[a,b]=toW(x,y);for(let i=ORD.length-1;i>=0;i--){const c=BY[ORD[i].split(':')[0]];if(!c)continue;const q=box2(c);if(a>q[0]&&a<q[2]&&b>q[1]&&b<q[3])return c.id}return''};
function zoom(x,y,k){const[a,b]=toW(x,y);cam.z=min(8,max(.3,cam.z*k));const[c,d]=toW(x,y);cam.x+=a-c;cam.y+=b-d;keep()}
const keep=()=>{cam.x=min(SW,max(0,cam.x));cam.y=min(SH+80,max(-40,cam.y));dirty=1};
const pts=new Map();let mv=0,pd=0;
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);mv=0;cv.classList.add('drag')});
cv.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p){const h=pick(e.clientX,e.clientY);if(h!==hov){hov=h;cv.classList.toggle('hot',!!h);dirty=1}return}const dx=e.clientX-p[0],dy=e.clientY-p[1];pts.set(e.pointerId,[e.clientX,e.clientY]);mv+=abs(dx)+abs(dy);if(pts.size===1){cam.x-=dx/cam.z;cam.y-=dy/cam.z;keep()}else{const[a,b]=[...pts.values()],d=hypot(a[0]-b[0],a[1]-b[1]);if(pd)zoom((a[0]+b[0])/2,(a[1]+b[1])/2,d/pd);pd=d}});
const up=e=>{if(pts.size===1&&mv<6&&e.type==='pointerup')show(pick(e.clientX,e.clientY));pts.delete(e.pointerId);pd=0;cv.classList.remove('drag')};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('wheel',e=>{e.preventDefault();zoom(e.clientX,e.clientY,Math.exp(-e.deltaY*.0014))},{passive:false});
function show(id){const c=BY[id];$('#card').hidden=!c;if(!c)return;$('#card span').textContent=c.e;$('#card h2').textContent=c.N;$('#card p').textContent=c.t}
$('#card .x').onclick=()=>show('');
/* ======================= таймлайн ======================= */
const tc=$('#tc'),tx=tc.getContext('2d');let tw=0;
function names(){$('#nm').textContent='';for(const q of B.cast){const b=document.createElement('button');b.textContent=q.n;b.title=q.n+': тек осы қабатты көрсету';b.onclick=()=>{solo=solo===q.id?'':q.id;for(const x of $('#nm').children)x.setAttribute('aria-pressed',x===b&&!!solo);dirty=2};$('#nm').append(b)}}
function tlSize(){tw=tc.clientWidth;tc.width=tw*dp;tc.height=TH*dp}
/* әр қабаттың негізгі кадрларын бір рет жинап алу */
function keysAll(){const g=G,f=F;G=tmp;for(F=0;F<FR;F+=10)for(const k in BLK)for(const c of BLK[k].cast){CUR=c.id;put(c);if(c.d2)put(c,1)}F=f;CUR='';G=g}
function tlDraw(){if($('#tl').hidden)return;tx.setTransform(dp,0,0,dp,0,0);tx.fillStyle='#3d3d3d';tx.fillRect(0,0,tw,TH);const w=(tw-8)/FR;tx.font='10px Tahoma,sans-serif';tx.textAlign='center';tx.textBaseline='middle';tx.fillStyle='#4a78c8';tx.fillRect(F*w,0,w,17);
 for(let i=0;i<FR;i++)if(w>14||(i+1)%5===0||!i){tx.fillStyle=i===F?'#fff':'#999';tx.fillText(i+1,(i+.5)*w,9)}
 B.cast.forEach((c,j)=>{const y=18+j*18-.5+1;const on=solo===c.id;for(let i=0;i<FR;i++){tx.fillStyle=on?'#5f9a52':i%5===4?'#8c8c8c':'#9a9a9a';tx.fillRect(i*w+.5,y,w-1,16);if(KEYS[c.id].has(i)){tx.fillStyle='#222';tx.beginPath();tx.arc((i+.5)*w,y+8,min(2.2,w*.3),0,7);tx.fill()}}});
 tx.fillStyle='rgba(74,120,200,.55)';tx.fillRect((F+.5)*w-.75,17,1.5,B.cast.length*18)}
let sc=0;const seek=e=>{const r=tc.getBoundingClientRect();F=min(FR-1,max(0,floor((e.clientX-r.left)/((tw-8)/FR))));run(false);dirty=2};
tc.addEventListener('pointerdown',e=>{sc=1;tc.setPointerCapture(e.pointerId);seek(e)});tc.addEventListener('pointermove',e=>{if(sc)seek(e)});tc.addEventListener('pointerup',()=>sc=0);
const run=v=>{play=v;$('#pl').textContent=v?'Тоқтату':'Ойнату'};
$('#pl').onclick=()=>run(!play);$('#tg').onclick=()=>{const h=$('#tl').hidden=!$('#tl').hidden;$('#tg').setAttribute('aria-pressed',!h);tlSize();fit();dirty=1};
const stage=s=>{ST=s;for(const b of document.querySelectorAll('[data-s]'))b.setAttribute('aria-pressed',+b.dataset.s===s);dirty=2};
for(const b of document.querySelectorAll('[data-s]'))b.onclick=()=>stage(+b.dataset.s);
addEventListener('keydown',e=>{if(e.target.tagName==='BUTTON'&&e.key===' ')return;if(e.key===' '){run(!play);e.preventDefault()}else if(e.key==='ArrowRight'||e.key==='ArrowLeft'){run(false);F=(F+(e.key==='ArrowRight'?1:FR-1))%FR;dirty=2}else if(e.key>='1'&&e.key<='4')stage(e.key-1);else if(e.key==='Escape')show('')});
if(innerWidth<700){$('#tl').hidden=true;$('#tg').setAttribute('aria-pressed',false)}
if(matchMedia('(prefers-reduced-motion: reduce)').matches)run(false);
/* блок ауыстыру */
function block(id){if(!BLK[id])id='qymyz';pickB(id);solo='';hov='';show('');TH=18+B.cast.length*18+4;document.documentElement.style.setProperty('--tl',TH+'px');names();for(const b of document.querySelectorAll('[data-b]')){b.setAttribute('aria-pressed',b.dataset.b===id);if(b.dataset.b===id)b.scrollIntoView({block:'nearest',inline:'nearest'})}document.title=B.n+' · SHANYRAQ 796';cv.setAttribute('aria-label',B.n+': кадрлап салынған изометриялық бөлме');if(vw){tlSize();fit()}dirty=2}
for(const b of document.querySelectorAll('[data-b]'))b.onclick=()=>{history.replaceState(null,'','#'+b.dataset.b);block(b.dataset.b)};
addEventListener('hashchange',()=>block(location.hash.slice(1)));
let acc=0,lt=performance.now();
function loop(t){const d=min(200,t-lt);lt=t;if(play){acc+=d;if(acc>=1000/12){const n=floor(acc/(1000/12));acc-=n*1000/12;F=(F+n)%FR;dirty=2}}if(dirty){if(dirty>1){paint();tlDraw()}view();dirty=0}requestAnimationFrame(loop)}
block(location.hash.slice(1));keysAll();addEventListener('resize',resize);resize();paint();tlDraw();requestAnimationFrame(loop);
