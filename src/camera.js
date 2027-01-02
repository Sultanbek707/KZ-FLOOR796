if(!GLR){LOADED();document.querySelector('#about').hidden=false;document.querySelector('#abtx').innerHTML='Бұл нұсқаға WebGL2 керек, ал сіздің браузеріңіз оны қолдамайды. <a href="classic.html" style="color:#fff">Қарапайым нұсқаны ашыңыз</a>.';break main}
/* ======================= camera ======================= */
const cv=document.getElementById('cv');
let vw=0,vh=0,dpr=1;const cam={x:W/2,y:H/2,z:1};let fly=null,hover=null,t=0,last=performance.now(),vel={x:0,y:0};
const pts=new Map();let moved=0,pinch=null,lastMove=0;
const minZ=()=>Math.min(vw/W,vh/H)*.95,maxZ=()=>8;
function clamp(){cam.z=Math.min(maxZ(),Math.max(minZ(),cam.z));const hw=vw/2/cam.z,hh=vh/2/cam.z;cam.x=hw*2>=W?W/2:Math.min(W-hw,Math.max(hw,cam.x));cam.y=hh*2>=H?H/2:Math.min(H-hh,Math.max(hh,cam.y));
 /* stay over the floor, so that little of the outside is seen */
 const g=ground(cam.x,cam.y),dx=g[0]-YC[0],dy=g[1]-YC[1],r=Math.cbrt(abs(dx)**3+abs(dy)**3),m=Math.max(0,YA-60-Math.min(560,hw*.55));if(hw*2<W*.8&&r>m){const k=m/r,c=iso(YC[0]+dx*k,YC[1]+dy*k);cam.x=c[0];cam.y=c[1]}}
function fit(){cam.x=W/2;cam.y=H/2;cam.z=Math.max(vw/W,vh/H);clamp()}
function resize(){dpr=Math.min(2,window.devicePixelRatio||1);vw=innerWidth;vh=innerHeight;let k=dpr;k*=[.62,.85,1][GFX.q];k=Math.min(k,Math.sqrt(2.7e6/(vw*vh)));const a=Math.max(1,vw*k|0),b=Math.max(1,vh*k|0);if(cv.width!==a||cv.height!==b){cv.width=a;cv.height=b}clamp()}
const toW=(sx,sy)=>[(sx-vw/2)/cam.z+cam.x,(sy-vh/2)/cam.z+cam.y];
const toS=(wx,wy)=>[(wx-cam.x)*cam.z+vw/2,(wy-cam.y)*cam.z+vh/2];
function zoomAt(sx,sy,f){const[wx,wy]=toW(sx,sy);cam.z*=f;clamp();const[nx,ny]=toS(wx,wy);cam.x+=(nx-sx)/cam.z;cam.y+=(ny-sy)/cam.z;clamp()}
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function flyTo(x,y,z,d=.9){vel={x:0,y:0};const b={x,y,z:Math.min(maxZ(),Math.max(minZ(),z))};if(reduce){Object.assign(cam,b);clamp()}else fly={a:{...cam},b,k:0,d}}
function flyScene(id){const[x,y,w,h]=sceneRect(id);const[lw,cardW]=sideW(),cardH=vw>700?0:vh*.55;const z=Math.max(1.2,Math.min((vw-cardW-lw)/(w*1.4),(vh-cardH-70)/(h*1.4),4.5));flyTo(x+w/2+(cardW-lw)/2/z,y+h/2+cardH/2/z-(vw>700?0:20/z),z)}
/* what is under the pointer: relic, figure, then the room whose wall or floor it is */
function roomAt(u,v){const[gx,gy]=ground(u,v);let b=null,bd=-1e9;for(const id of RIDS){const o=ROOM[id];
  if(gx>=o.x&&gx<o.x+o.w&&gy>=o.y&&gy<o.y+o.d){const d=(gx+gy)*Q2*CE;if(d>bd){bd=d;b=id}}
  const x=(u-OU)/Q2+o.y,z=((x+o.y)*Q2*SE+OV-v)/CE;if(x>=o.x&&x<o.x+o.w&&z>=0&&z<WALLH+1){const d=(x+o.y)*Q2*CE+z*SE;if(d>bd){bd=d;b=id}}}return b}
function hit(wx,wy){
  const pad=Math.max(2,9/cam.z),inb=(b,p=0)=>wx>=b[0]-p&&wx<b[0]+b[2]+p&&wy>=b[1]-p&&wy<b[1]+b[3]+p;
  for(const r of RELICS)if(r.uv&&inb([r.uv[0]-7,r.uv[1]-9,14,14],pad))return{k:'rel',r};
  for(let i=HOT.length-1;i>=0;i--)if(inb(HOT[i]))return{k:'fig',name:HOT[i][4],id:HOT[i][5],ag:HOT[i][6],b:HOT[i]};
  const id=roomAt(wx,wy);return id?{k:'scene',id}:null;
}
let fresh2=0,thumb=-1,thumbT=0,simA=1,tA=0,seenC=[0,0,1],slowN=0,seenN=0,slowS=0;
/* automatic quality: step down when frames stay slow */
let tqx=0,tqy=0;
function tuneQuality(dt){const mv=cam.x!==tqx||cam.y!==tqy;tqx=cam.x;tqy=cam.y;if(!mv||!GFX.auto||document.hidden||dt>=.1)return;seenN++;if(seenN<60)return;slowS+=dt;slowN++;if(slowN>=90){const m=slowS/slowN;slowN=slowS=0;if(m>(GFX.q>1?.025:.030)&&GFX.q>0){GFX.q--;seenN=0;resize()}}}
/* the opening screen stays until two whole pictures have been made */
let UP=0;
function render(now){
  if(UP<3){if(!UP){if(!GLR.ready()){requestAnimationFrame(render);return}try{GLR.link()}catch(e){LOADED(e);return}last=now}if(++UP===3)opened()}
  if(GM&&!(GWAKE-->0)){GWAKE=0;last=now;requestAnimationFrame(render);return}
  const dt=Math.max(0,Math.min(.1,(now-last)/1000));last=now;t+=dt;T=t;
  if(fly){fly.k=Math.min(1,fly.k+dt/fly.d);const e=fly.d>2?fly.k*fly.k*fly.k*(fly.k*(6*fly.k-15)+10):1-(1-fly.k)**3;cam.x=fly.a.x+(fly.b.x-fly.a.x)*e;cam.y=fly.a.y+(fly.b.y-fly.a.y)*e;cam.z=fly.a.z+(fly.b.z-fly.a.z)*e;clamp();if(fly.k>=1)fly=null}
  else if(!pts.size&&(Math.abs(vel.x)>.01||Math.abs(vel.y)>.01)){cam.x-=vel.x*dt*1000/cam.z;cam.y-=vel.y*dt*1000/cam.z;vel.x*=Math.pow(.004,dt);vel.y*=Math.pow(.004,dt);clamp()}
  followTick(dt);questTick(dt);tourTick(dt);soundTick(now);speech(dt);{const m=60,a=toW(0,0),b=toW(vw,vh);VIEW=[a[0]-m,a[1]-m,b[0]+m,b[1]+m];PXS=cam.z*cv.width/vw}
  /* like a drawn cartoon, the world moves twelve times a second; the camera stays smooth */
  simA+=dt;const st=GFX.sm?0:PXS<1.25?1/8:1/12;if(simA>=st){const d=st?floor(simA/st)*st:simA;simA-=d;tA+=d;for(const q of fx){q.l-=d;q.x+=q.vx*d;q.y+=q.vy*d;q.z+=q.vz*d;q.vz-=60*d}while(fx.length&&fx[0].l<=0)fx.shift();live(tA,d);fresh2=1;seenC=[cam.x,cam.y,cam.z]}else if(abs(cam.x-seenC[0])>30||abs(cam.y-seenC[1])>30||abs(Math.log(cam.z/seenC[2]))>.06){live(tA,0);fresh2=1;seenC=[cam.x,cam.y,cam.z]}
  if(GFX.map&&(thumb!==MODE||now-thumbT>30000)){thumb=MODE;thumbT=now;const z=Math.min(vw/W,vh/H),kv=VIEW,kp=PXS;VIEW=[-1e9,-1e9,1e9,1e9];PXS=z*cv.width/vw;live(tA,0);VIEW=kv;PXS=kp;GLR.frame({x:W/2,y:H/2,z},tA);const w=W*z/vw*cv.width,h=H*z/vh*cv.height;mt.drawImage(cv,(cv.width-w)/2,(cv.height-h)/2,w,h,0,0,432,316);live(tA,0)}
  drawnPaint(now);SPR.paint(now);GLR.frame(cam,tA,fresh2);fresh2=0;tuneQuality(dt);spotDraw(now);bubbles(now);miniDraw(now);requestAnimationFrame(render);
}

/* ======================= minimap ======================= */
const mini=document.getElementById('mini'),mctx=mini.getContext('2d');let mLast=0;const mThumb=Object.assign(document.createElement('canvas'),{width:432,height:316}),mt=mThumb.getContext('2d');
function miniDraw(now){
  if(!GFX.map||now-mLast<60)return;mLast=now;
  mctx.clearRect(0,0,432,316);mctx.drawImage(mThumb,0,0);const s=432/W;
  for(const sc of S){if(ST.seen[sc.id])continue;const[x,y,w,h]=sceneRect(sc.id);const p=.5+.5*Math.sin(now/300+x);mctx.fillStyle=`rgba(63,151,168,${.4+.6*p})`;mctx.beginPath();mctx.arc((x+w/2)*s,(y+h/2)*s,3+p*2,0,7);mctx.fill()}
  const[a,b]=toW(0,0),[c,d]=toW(vw,vh);mctx.strokeStyle='#d2483f';mctx.lineWidth=3;mctx.strokeRect(a*s,b*s,(c-a)*s,(d-b)*s);
}
function miniGo(e){const r=mini.getBoundingClientRect();fly=null;vel={x:0,y:0};cam.x=(e.clientX-r.left)/r.width*W;cam.y=(e.clientY-r.top)/r.height*H;clamp()}
let mdrag=false;mini.addEventListener('pointerdown',e=>{mdrag=true;mini.setPointerCapture(e.pointerId);miniGo(e)});mini.addEventListener('pointermove',e=>{if(mdrag)miniGo(e)});mini.addEventListener('pointerup',()=>mdrag=false);

