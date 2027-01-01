/* ======================= corridors: known people on a walk ======================= */
const NC=ROWS.length+1,CY=r=>r*(RD+CW),AG=[],STILL=[],OBST=Array.from({length:NC},()=>[]);
let VIEW=[-1e9,-1e9,1e9,1e9];
/* a few low tables where old friends sit together */
const KIT=[];
function furnish(r){const y=CY(r)+34;for(const[row,x,...who]of CIRC){if(row!==r)continue;onFloor(x-27,y-17,54,34,rugs2(r),0,.25);cyl(x,y,.2,8.4,4,'#a8703c',WOOD);cyl(x,y,4.2,9.4,.9,'#c98a4e',WOOD);smo(x,y,7.4,0,4.4,4.4,5.4,0,'#d8a23a',METAL,0,2,2.4);for(let i=0;i<5;i++){const a=i*1.26;cyl(x+cos(a)*5.8,y+sin(a)*5.8,5.1,1.1,1.3,'#ffffff')}
  who.forEach(([n,p],i)=>{const a=-PI*.78+i*(who.length>2?.95:1.5),X=x+cos(a)*17,Y=y+sin(a)*11;smo(X,Y,1,a,12,10,2.2,0,['#b3262b','#2f7a86','#f0c24e'][i%3],CLOTH,0,4,3);STILL.push([X,Y,Math.atan2(cos(a),-sin(a)),{id:'s'+STILL.length,pid:'~c'+r},p,n,1])});KIT.push([r,[x,y,30]])}}
const inView=(x,y,m=40)=>{const[u,v]=iso(x,y);return u>VIEW[0]-m&&u<VIEW[2]+m&&v>VIEW[1]-m&&v<VIEW[3]+m+40};
const BLOCK=r=>(r%2?[360,1080]:[180,900]).map(x=>[x-16,x+24]).concat(CIRC.filter(c=>c[0]===r).map(c=>[c[1]-34,c[1]+34]));
const AR=(a=0,b=1)=>a+Math.random()*(b-a),AP=a=>a[Math.random()*a.length|0];
{seed=2027;WALK.forEach((L,r)=>L.forEach(([n,act],k)=>{const C=CHAR[n],fem=C.fem,old=C.f.wr>=3;AG.push({i:AG.length,r,o:{id:'a'+AG.length},kid:false,x:(k+.3+rnd()*.5)*FX/L.length,y:CY(r)+20+rnd()*34,yaw:rnd()*6,sp:0,v:old?8.4:fem?10:10.6+rnd()*1.6,m:'walk',go:'pass',tm:0,tx:0,ty:0,mate:null,nm:n,act,it:C.it})}));for(const a of AG)aim(a,1)}
function aim(a,first){const y0=CY(a.r);a.m='walk';a.mate=null;const q=Math.random();
 if(!first&&q<.42){const b=AG.find(b=>b.r===a.r&&b!==a&&b.m==='walk'&&!b.mate&&b.go!=='chat'&&abs(b.x-a.x)<420);if(b){const mx=Math.min(FX-40,Math.max(40,(a.x+b.x)/2)),my=Math.min(y0+54,Math.max(y0+22,(a.y+b.y)/2)),s=a.x<b.x?-1:1,g=6.6;a.go=b.go='chat';a.mate=b;b.mate=a;a.tx=mx+s*g;b.tx=mx-s*g;a.ty=my;b.ty=my+AR(-2,2);a.wait=b.wait=34;a.ok=b.ok=0;return}}
 if(q<.75&&a.r>0){for(let k=0;k<6;k++){const x=AR(16,FX-16);if(BLOCK(a.r).some(b=>x>b[0]&&x<b[1]))continue;a.go='look';a.tx=x;a.ty=y0+AR(9,13);return}}
 a.go='pass';for(let k=0;k<5;k++){a.tx=Math.min(FX-20,Math.max(20,a.x+AR(90,420)*(Math.random()<.5?-1:1)));a.ty=y0+AR(18,58);if(!CIRC.some(c=>c[0]===a.r&&abs(c[1]-a.tx)<40))break}}
const turn=(a,w,k)=>{let d=Math.atan2(sin(w-a.yaw),cos(w-a.yaw));a.yaw+=Math.max(-k,Math.min(k,d));return abs(d)};
function stepAgent(a,dt){const y0=CY(a.r);
 if(a.m==='walk'){let dx=a.tx-a.x,dy=a.ty-a.y;const d=Math.hypot(dx,dy);if(a.mate&&(a.wait-=dt)<0){const b=a.mate;if(b&&b.mate===a)aim(b);aim(a);return}
  /* slow down before a stop, speed up after a start: people have weight */
  if(d<1.2){a.sp=0;if(a.go==='pass'){if(Math.random()<.55){a.m='idle';a.tm=AR(3,8);a.pose=a.act;a.fy=-PI/4+AR(-.8,.8)}else aim(a)}else if(a.go==='chat'){a.ok=1;a.m='idle';a.tm=16;a.pose='stand'}else{a.m='idle';a.tm=AR(5,13);a.pose=AP(['stand','stand','point']);a.fy=PI}return}
  let vx=dx/d,vy=dy/d,slow=1;const nb=(X,Y,R)=>{const ex=a.x-X,ey=a.y-Y,q=ex*ex+ey*ey;if(q>R*R||q<.0001)return;const l=Math.sqrt(q),k=(R-l)/R,ah=-(ex*vx+ey*vy)/l;vx+=ex/l*k*.5;vy+=(abs(ey)<.8?(a.i%2?1:-1):ey/l)*k*1.5;if(ah>.75&&l<R*.62)slow=Math.min(slow,.35)};
  for(const b of AG)if(b.r===a.r&&b!==a&&b!==a.mate&&abs(b.x-a.x)<16)nb(b.x,b.y,15);for(const b of OBST[a.r])nb(b[0],b[1],b[2]);
  const w=Math.atan2(-vx,vy),df=turn(a,w,dt*3.2*Math.min(1,.45+a.sp/10)),tv=a.v*slow*(df>1.2?.2:df>.5?.6:1)*Math.min(1,.22+d/12);a.sp+=(tv-a.sp)*Math.min(1,dt*(tv<a.sp?4.5:2.2));a.x+=-sin(a.yaw)*a.sp*dt;a.y+=cos(a.yaw)*a.sp*dt;a.x=Math.min(FX-10,Math.max(10,a.x));const lo=a.go==='look'&&abs(a.tx-a.x)<9||a.y<y0+15?y0+7.5:y0+16;a.y=Math.min(y0+62,Math.max(lo,a.y));return}
 a.tm-=dt;
 if(a.go==='chat'&&a.mate){const b=a.mate;turn(a,Math.atan2(-(b.x-a.x),b.y-a.y),dt*3);if(a.ok&&b.ok&&a.i<b.i&&!a.pid){a.pid=b.pid='~p'+a.i;chatStart(a,b)}if(a.pid&&!SPK[a.pid]){a.pid=b.pid=null;aim(a);aim(b);return}if(!a.pid&&a.tm<0){b.mate=null;if(b.m==='idle'||b.go==='chat')aim(b);aim(a)}return}
 if(a.poke>0){a.poke-=dt;turn(a,-PI/4,dt*4);return}
 turn(a,a.fy,dt*2.6);if(a.tm<0)aim(a)}
function corridorLive(t,dt){leave();
 for(const o of OBST)o.length=0;for(const k of KIT)OBST[k[0]].push(k[1]);
 const sdt=Math.min(.1,dt);for(const a of AG){stepAgent(a,sdt);if(!inView(a.x,a.y))continue;const mv=a.sp>.9&&a.m==='walk';man(a.x,a.y,a.yaw,{...a.o,it:mv&&(a.it==='brush'||a.it==='pen')?0:a.it,k:Math.max(.55,Math.min(1.1,a.sp/10.5)),pid:a.pid||(a.poke>0?'~k'+a.i:0),ag:a.i},mv?'walk':a.poke>0?(a.it?'stand':'wave'):a.m==='idle'&&a.go!=='chat'?a.pose:'stand',a.nm)}
 for(const s of STILL)if(inView(s[0],s[1]))man(...s);
 nomads(t)
}
