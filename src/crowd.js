/* ======================= streets: known people on a walk =======================
   everyone follows the net of streets, keeps to the right, stops to look into
   a room, sits down on a bench, or talks to somebody                          */
const AG=[],STILL=[];let VIEW=[-1e9,-1e9,1e9,1e9];
const inView=(x,y,m=40)=>{const[u,v]=iso(x,y);return u>VIEW[0]-m&&u<VIEW[2]+m&&v>VIEW[1]-m&&v<VIEW[3]+m+40};
const AR=(a=0,b=1)=>a+Math.random()*(b-a),AP=a=>a[Math.random()*a.length|0];
/* guests of the hearth sit in an open ring, so that nobody hides the fire */
const HRX=74,HG=GUESTS.map((_,i)=>PI*(.60+1.30*i/Math.max(1,GUESTS.length-1)));
function furnish(){GUESTS.forEach(([n,p],i)=>{const a=HG[i];STILL.push([HX+cos(a)*HRX,HY+sin(a)*HRX,Math.atan2(cos(a),-sin(a)),{id:'g'+i,pid:'~g'+(i/3|0)},p,n,1.6])})}
const LANE=6.4,dirE=(e,to)=>{const a=ND[to===e.b?e.a:e.b],b=ND[to];return[(b.x-a.x)/e.l,(b.y-a.y)/e.l]};
function pickE(n,e){const L=ND[n].e.filter(q=>q!==e);let s=0;for(const q of L)s+=q.k==='r'?.45:q.k==='p'?1.5:1;let r=Math.random()*s;for(const q of L){r-=q.k==='r'?.45:q.k==='p'?1.5:1;if(r<=0)return q}return L[0]}
/* start along an edge towards node `to`, already knowing where to turn next */
function setOut(a,e,to){a.e=e;a.to=to;a.e2=pickE(to,e);const d=dirE(e,to),n2=a.e2.a===to?a.e2.b:a.e2.a,f=dirE(a.e2,n2),tu=abs(d[0]*f[1]-d[1]*f[0])>.35,N=ND[to];a.gx=N.x+LANE*(-d[1]-(tu?f[1]:0));a.gy=N.y+LANE*(d[0]+(tu?f[0]:0));pass(a)}
const pass=a=>{a.go='pass';a.m='walk';a.tx=a.gx;a.ty=a.gy;a.mate=null;a.st=0;if(a.seat){a.seat[4]=0;a.seat=null}};
/* something to do on the way */
function errand(a){const e=a.e;if(e.k!=='s'||a.m!=='walk'||a.ride)return;const A=ND[e.a],B=ND[e.b],x0=Math.min(A.x,B.x)+26,x1=Math.max(A.x,B.x)-34,y=(A.y+B.y)/2,dx=Math.sign(a.gx-a.x)||1,q=Math.random();
 if(q<.34&&!a.duo){const b=AG.find(b=>b!==a&&!b.duo&&!b.ride&&b.lead===undefined&&b.e===e&&b.m==='walk'&&b.go==='pass'&&!b.mate&&(b.x-a.x)*dx>22&&abs(b.x-a.x)<230);if(b){const mx=Math.max(x0,Math.min(x1,(a.x+b.x)/2)),my=y+AR(-7,3),s=a.x<b.x?-1:1;for(const[c,k]of[[a,1],[b,-1]]){c.go='chat';c.tx=mx+s*k*6.8;c.ty=my+(k>0?0:AR(-1.5,1.5));c.wait=26;c.ok=0}a.mate=b;b.mate=a;return}}
 if(q<.62&&!a.duo){const L=SEAT.filter(s=>s[3]===e.o&&!s[4]&&(s[0]-a.x)*dx>10&&abs(s[0]-a.x)<260);if(L.length){const s=AP(L);s[4]=1;a.seat=s;a.go='sit';a.tx=s[0];a.ty=s[1]+10;return}}
 const x=a.x+dx*AR(40,200);if(x<x0||x>x1)return;a.go='look';a.tx=x;a.ty=y-AR(9,13)}
{let k=0;seed=2027;const mk=(n,act,q={})=>{const C=CHAR[n];if(!C)return;const e=NE[(k*37+5)%NE.length],f=rnd(),to=rnd()<.5?e.a:e.b,A=ND[e.a],B=ND[e.b],a={i:AG.length,o:{id:'a'+AG.length},x:A.x+(B.x-A.x)*f,y:A.y+(B.y-A.y)*f,yaw:rnd()*6,sp:0,v:C.f.wr>=3?8.6:C.fem?10.4:11+rnd()*1.8,m:'walk',tm:0,nm:n,act,it:C.it,cd:rnd()*9,...q};AG.push(a);setOut(a,e,to);k++;return a};for(const[n,act]of WALKERS)mk(n,act);
 for(const[p,q]of PAIRS){const a=mk(p,'stand',{duo:1,v:9.4});if(a)mk(q,'stand',{lead:a.i,x:a.x+6,y:a.y+6})}mk('Толыбай сыншы','stand');mk('Кендебай','stand',{ride:1,v:15})}
/* the second of a couple keeps at the side of the first */
/* the second of a couple must not cut a corner through a room */
const rmIn=(x,y,m=0)=>{for(const id of ROWL){const o=ROOM[id];if(x>o.x-m&&x<o.x+o.w+m&&y>o.y-m&&y<o.y+o.d+m)return o}return null},ROWL=Object.keys(ROOM);
function keepOut(a,g){const o=rmIn(a.x,a.y,g);if(!o)return;const q=[a.x-o.x+g,o.x+o.w+g-a.x,a.y-o.y+g,o.y+o.d+g-a.y],m=Math.min(...q),i=q.indexOf(m);if(i===0)a.x-=m;else if(i===1)a.x+=m;else if(i===2)a.y-=m;else a.y+=m}
function stepMate(a,dt){const b=AG[a.lead];if(a.poke>0){a.poke-=dt;a.m='idle';a.sp=0;turn(a,-PI/4,dt*4);return}const c=cos(b.yaw),n=sin(b.yaw);let gx=b.x-c*8.8+n*1.4,gy=b.y-n*8.8-c*1.4;if(rmIn(gx,gy,4)){gx=b.x+n*9;gy=b.y-c*9}const dx=gx-a.x,dy=gy-a.y,d=Math.hypot(dx,dy),tv=d<.8?0:Math.min(16,b.sp*.92+d*1.2);a.sp+=(tv-a.sp)*Math.min(1,dt*5);if(a.sp>.25&&d>.05){const k=Math.min(1,a.sp*dt/d);a.x+=dx*k;a.y+=dy*k;keepOut(a,3.5)}a.m=a.sp>1.3?'walk':'idle';a.go='pass';a.pose='stand';turn(a,d>5&&a.sp>2?Math.atan2(-dx,dy):b.m==='idle'&&b.fy!==undefined?b.fy+.25:b.yaw,dt*3.4)}
const turn=(a,w,k)=>{let d=Math.atan2(sin(w-a.yaw),cos(w-a.yaw));a.yaw+=Math.max(-k,Math.min(k,d));return abs(d)};
function stepAgent(a,dt){
 if(a.lead!==undefined){stepMate(a,dt);return}
 if(a.poke>0){a.poke-=dt;turn(a,-PI/4,dt*4);return}
 if(a.m==='walk'){if(a.go==='pass'&&(a.cd-=dt)<0){a.cd=AR(7,20);errand(a)}
  const dx=a.tx-a.x,dy=a.ty-a.y,d=Math.hypot(dx,dy);if(a.mate&&(a.wait-=dt)<0){const b=a.mate;pass(a);if(b.mate===a)pass(b);return}
  if(a.go==='pass'&&d<5){setOut(a,a.e2,a.e2.a===a.to?a.e2.b:a.e2.a);return}
  if(d<1.2){a.m='idle';a.sp=0;if(a.go==='chat'){a.ok=1;a.tm=16;a.pose='stand'}else if(a.go==='sit'){a.tm=AR(14,30);a.st=0}else{a.tm=AR(6,14);const f=Math.random()<.55;a.pose=f?AP(['stand','stand','point']):a.act;a.fy=f?PI+AR(-.3,.3):-PI/4+AR(-.5,.9)}return}
  let vx=dx/d,vy=dy/d,slow=1;const nb=(X,Y,R)=>{const ex=a.x-X,ey=a.y-Y,q=ex*ex+ey*ey;if(q>R*R||q<.0001)return;const l=Math.sqrt(q),k=(R-l)/R,ah=-(ex*vx+ey*vy)/l,sx=-vy,sy=vx,sd=ex*sx+ey*sy;const p=(abs(sd)<.9?1:Math.sign(sd))*k*1.35;vx+=ex/l*k*.35+sx*p;vy+=ey/l*k*.35+sy*p;if(ah>.75&&l<R*.6)slow=Math.min(slow,.35)};
  for(const b of AG)if(b!==a&&b!==a.mate&&b.lead!==a.i&&abs(b.x-a.x)<16&&abs(b.y-a.y)<16&&!(b.go==='sit'&&b.m==='idle'))nb(b.x,b.y,15);
  /* slow down before a stop, speed up after a start: people have weight */
  const w=Math.atan2(-vx,vy),df=turn(a,w,dt*3.2*Math.min(1,.45+a.sp/10)),tv=a.v*slow*(df>1.2?.2:df>.5?.6:1)*(a.go==='pass'?1:Math.min(1,.22+d/12));a.sp+=(tv-a.sp)*Math.min(1,dt*(tv<a.sp?4.5:2.2));a.x+=-sin(a.yaw)*a.sp*dt;a.y+=cos(a.yaw)*a.sp*dt;if(a.go!=='sit')keepOut(a,2.5);return}
 a.tm-=dt;
 if(a.go==='chat'&&a.mate){const b=a.mate;turn(a,Math.atan2(-(b.x-a.x),b.y-a.y),dt*3);if(a.ok&&b.ok&&a.i<b.i&&!a.pid){a.pid=b.pid='~p'+a.i;chatStart(a,b)}if(a.pid&&!SPK[a.pid]){a.pid=b.pid=null;pass(a);pass(b);return}if(!a.pid&&a.tm<0){const c=a.mate;pass(a);if(c)pass(c)}return}
 if(a.go==='sit'){const s=a.seat;if(a.tm>0){if(turn(a,s[2],dt*4)<.2&&a.st<1)a.st=Math.min(1,a.st+dt*1.6)}else if(a.st>0)a.st=Math.max(0,a.st-dt*1.8);else{pass(a);return}a.x=s[0];a.y=s[1]+10*(1-a.st);return}
 turn(a,a.fy,dt*2.6);if(a.tm<0)pass(a)}
function corridorLive(t,dt){leave();const sdt=Math.min(.1,dt);
 for(const a of AG){stepAgent(a,sdt);if(!inView(a.x,a.y))continue;const mv=a.sp>.9&&a.m==='walk';if(a.ride){rider(a.x,a.y,a.yaw,{kind:'horse',c:'#c9a050',mane:'#5a4028',leg:9.6,len:17,saddle:'#2f7a5a'},{id:a.o.id,pid:a.poke>0?'~k'+a.i:0,ag:a.i,arm:a.poke>0?'hail':0},'sit',mv?1:0,a.nm);continue}const sit=a.go==='sit'&&a.m==='idle'&&a.st>.3;
  man(a.x,a.y,a.yaw,{...a.o,it:(mv||sit)&&(a.it==='brush'||a.it==='pen')?0:a.it,k:Math.max(.55,Math.min(1.1,a.sp/10.5)),pid:a.pid||(a.poke>0?'~k'+a.i:0),ag:a.i},mv?'walk':sit?(a.it==='book'?'write':'sit'):a.poke>0?(a.it?'stand':'wave'):a.m==='idle'&&a.go!=='chat'?(a.pose||'stand'):'stand',a.nm)}
 for(const s of STILL)if(inView(s[0],s[1],60))man(...s);
 if(inView(HX,HY,90))hearthFire();
 nomads(t)}
