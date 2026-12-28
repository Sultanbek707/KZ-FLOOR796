/* ======================= corridors: people with somewhere to go ======================= */
const NC=ROWS.length+1,CY=r=>r*(RD+CW),AG=[],STILL=[],OBST=Array.from({length:NC},()=>[]);
let VIEW=[-1e9,-1e9,1e9,1e9];
const inView=(x,y,m=40)=>{const[u,v]=iso(x,y);return u>VIEW[0]-m&&u<VIEW[2]+m&&v>VIEW[1]-m&&v<VIEW[3]+m+40};
const SHOP=[[120,1],[400,1],[560,2],[250,2],[760,3],[330,4],[90,5],[480,6],[700,7]],BLOCK=r=>[30,340,560,830,274,644].map(x=>[x-13,x+13]).concat(SHOP.filter(s=>s[1]===r).map(s=>[s[0]-6,s[0]+32]));
const AR=(a=0,b=1)=>a+Math.random()*(b-a),AP=a=>a[Math.random()*a.length|0];
{seed=2025;const cols=['#2f5d8a','#a33a3a','#3a7a5a','#c98a2a','#6a4a9a','#33404e','#d8d2c4','#b0507a','#2a8a9a','#7a5a3a','#e07a3a','#4a5a7a'];
 for(let r=0;r<NC;r++)for(let i=0;i<21;i++){const kid=rnd()<.17,fem=rnd()<.48,trad=rnd()<.34,old=!kid&&rnd()<.14;const o={id:'a'+AG.length,robe:pick(cols),pants:pick(['#22304a','#2a2a30','#4a3a2a','#5a5a62','#6a4a3a']),hair:old?'#b8b4b0':pick(['#1d1410','#2a1a12','#5a3820','#120d0c']),fem:fem?1:0,braid:fem&&(trad||kid)&&rnd()<.6,long:fem&&!kid&&rnd()<.42,trim:trad?GOLD:0,hat:trad?(fem?(old?'kim':pick(['uki','tq',0])):pick(['k','tq','tym','bork'])):old&&fem?'kim':rnd()<.16?'cap':0,hc:pick([RED,'#1f4a5a','#2a6a4a','#5a3a7a']),s:kid?.66+rnd()*.12:.94+rnd()*.1,it:rnd()<.36?pick(kid?['balloon','flag','bag']:['bag','phone','book','box','tray','bag','dombra','camera']):0,ic:pick(['#c0392b','#2f8ac0','#e0a02a','#ff4fb8','#55e6ff'])};if(old&&!fem)o.beard='#f2f2f2';if(!o.fem)delete o.fem;
  AG.push({i:AG.length,r,o,kid,x:20+rnd()*860,y:CY(r)+17+rnd()*23,yaw:rnd()*6,sp:0,v:kid?15+rnd()*5:old?7+rnd()*2:10+rnd()*3.4,m:'walk',go:'pass',tm:0,tx:0,ty:0,mate:null,nm:kid?(fem?'Қыз бала':'Ұл бала'):old?(fem?'Әже':'Ата'):trad?(fem?'Ұлттық киімді қыз':'Ұлттық киімді жігіт'):o.it==='camera'?'Фотограф':o.it==='book'?'Студент':o.it==='dombra'?'Күйші':'Жүргінші'})}
 for(const a of AG)aim(a,1)}
function aim(a,first){const y0=CY(a.r);a.m='walk';a.mate=null;const q=Math.random();
 if(!first&&q<.24){const b=AG.find(b=>b.r===a.r&&b!==a&&b.m==='walk'&&!b.mate&&b.go!=='chat'&&abs(b.x-a.x)<110&&b.kid===a.kid);if(b){const mx=Math.min(860,Math.max(40,(a.x+b.x)/2)),my=Math.min(y0+38,Math.max(y0+22,(a.y+b.y)/2)),s=a.x<b.x?-1:1,g=5.4;a.go=b.go='chat';a.mate=b;b.mate=a;a.tx=mx+s*g;b.tx=mx-s*g;a.ty=my;b.ty=my+AR(-2,2);a.wait=b.wait=14;a.ok=b.ok=0;return}}
 if(q<.5&&a.r>0){for(let k=0;k<6;k++){const x=AR(16,884);if(BLOCK(a.r).some(b=>x>b[0]&&x<b[1]))continue;if(AG.some(b=>b!==a&&b.r===a.r&&b.go==='look'&&abs(b.tx-x)<10))continue;a.go='look';a.tx=x;a.ty=y0+AR(8,12);return}}
 if(q<.6){const s=SHOP.filter(s=>s[1]===a.r);if(s.length){const c=AP(s);a.go='shop';a.tx=c[0]+AR(3,23);a.ty=y0+AR(20,23);return}}
 a.go='pass';a.tx=AR(14,886);a.ty=y0+AR(18,41)}
const turn=(a,w,k)=>{let d=Math.atan2(sin(w-a.yaw),cos(w-a.yaw));a.yaw+=Math.max(-k,Math.min(k,d));return abs(d)};
function stepAgent(a,dt){const y0=CY(a.r);
 if(a.m==='walk'){let dx=a.tx-a.x,dy=a.ty-a.y;const d=Math.hypot(dx,dy);if(a.mate&&(a.wait-=dt)<0){const b=a.mate;if(b&&b.mate===a)aim(b);aim(a);return}
  if(d<1.5){a.sp=0;if(a.go==='pass'){if(Math.random()<.45){a.m='idle';a.tm=AR(2,7);a.pose=AP(['stand','stand','phone','wave']);a.fy=a.yaw}else aim(a)}else if(a.go==='chat'){a.ok=1;a.m='idle';a.tm=16;a.pose='stand'}else{a.m='idle';a.tm=AR(5,14);a.pose=AP(a.kid?['stand','cheer','point']:['stand','stand','point','up']);a.fy=PI}return}
  let vx=dx/d,vy=dy/d,slow=1;const nb=(X,Y,R)=>{const ex=a.x-X,ey=a.y-Y,q=ex*ex+ey*ey;if(q>R*R||q<.0001)return;const l=Math.sqrt(q),k=(R-l)/R,ah=-(ex*vx+ey*vy)/l;vx+=ex/l*k*.5;vy+=(abs(ey)<.8?(a.i%2?1:-1):ey/l)*k*1.5;if(ah>.75&&l<R*.62)slow=Math.min(slow,.35)};
  for(const b of AG)if(b.r===a.r&&b!==a&&b!==a.mate&&abs(b.x-a.x)<13)nb(b.x,b.y,12);for(const b of OBST[a.r])nb(b[0],b[1],b[2]);
  const w=Math.atan2(-vx,vy),df=turn(a,w,dt*4.6),tv=a.v*slow*(df>1.2?.25:df>.5?.7:1)*Math.min(1,.35+d/10);a.sp+=(tv-a.sp)*Math.min(1,dt*4);a.x+=-sin(a.yaw)*a.sp*dt;a.y+=cos(a.yaw)*a.sp*dt;a.x=Math.min(890,Math.max(10,a.x));const lo=a.go==='look'&&abs(a.tx-a.x)<9||a.y<y0+15?y0+7.5:y0+16;a.y=Math.min(y0+42,Math.max(lo,a.y));return}
 a.tm-=dt;
 if(a.go==='chat'&&a.mate){const b=a.mate;turn(a,Math.atan2(-(b.x-a.x),b.y-a.y),dt*4);if(a.ok&&b.ok&&a.i<b.i&&!a.pid){a.pid=b.pid='~p'+a.i;chatStart(a,b)}if(a.pid&&!SPK[a.pid]){a.pid=b.pid=null;aim(a);aim(b);return}if(!a.pid&&a.tm<0){b.mate=null;if(b.m==='idle'||b.go==='chat')aim(b);aim(a)}return}
 if(a.poke>0){a.poke-=dt;turn(a,-PI/4,dt*6);return}
 turn(a,a.fy,dt*4);if(a.tm<0)aim(a)}
function robot(x,y,yaw,c='#e8ecf0',n){if(!inView(x,y))return;const b=sin(T*3+x)*.5,g=sgrp(x,y,b,yaw);g(0,0,2.6,8,8,4,'#3a3f4a',METAL,0,3,3);g(0,0,9.6,9.4,8.4,10,c,MARBLE,0,2.6,2.6);g(0,3.8,10,5,1.2,3.4,'#55e6ff',0,.8,4,4);g(0,0,17.6,8,7.4,6.2,c,MARBLE,0,2.6,2.6);g(0,2.8,17.6,6.2,2.2,3.6,'#0b1420',MARBLE,0,3,3);const e=abs(sin(T*.9+x))<.06?.3:1.7;for(const m of[-1.5,1.5])g(m,3.7,17.8,1.3,.6,e,'#55e6ff',0,.95);g(0,0,21.6,.6,.6,3,'#8a9098');g(0,0,23.4,1.8,1.8,1.8,'#ff4fb8',0,.9);for(const m of[-5.4,5.4])g(m,1,9.4,2.2,2.6,6.6,'#8a9098',METAL,0,2,3,0,.4+.4*sin(T*2+m));const[u,v]=iso(x,y);HOT.push([u-7,v-20,14,23,n||'Көмекші робот',null])}
function corridorLive(t,dt){leave();
 const R=[[300+sin(t*.2)*120,24,cos(t*.2),0],[620+sin(t*.17+2)*160,CY(1)+24,cos(t*.17+2),1,'#ffd23a','Тазалаушы робот'],[200+sin(t*.21+1)*130,CY(3)+24,cos(t*.21+1),3,'#ff9ac8','Гид робот'],[560+sin(t*.15+4)*200,CY(5)+30,cos(t*.15+4),5,'#8dff7a','Поэзия оқитын робот'],[420+sin(t*.19+3)*220,CY(7)+24,cos(t*.19+3),7,'#e8ecf0','Көмекші робот']];
 for(const o of OBST)o.length=0;for(const r of R){OBST[r[3]].push([r[0],r[1],16]);robot(r[0],r[1],r[2]>0?-PI/2:PI/2,r[4],r[5])}
 const cx=(t*7)%(FX+60)-30,cy=CY(2)+27;OBST[2].push([cx,cy,24],[cx+22,cy,14],[cx-28,cy,22]);
 if(inView(cx,cy,80)){beast(cx,cy,-PI/2,{kind:'camel',c:'#c9954f',mane:'#7a4a22',leg:11,len:18,saddle:'#1f6f9a'});man(cx+24,cy,-PI/2,{id:'k1',robe:'#c77d2a',trim:GOLD,hat:'k'},'walk','Керуенші');rider(cx-28,cy,-PI/2,{kind:'horse',c:'#7a4a2a',saddle:'#8f1d21'},{id:'k2',robe:'#c0392b',s:.8,hat:'tq',trim:GOLD},'sitwave',0,'Керуенмен келе жатқан бала')}
 const sdt=Math.min(.06,dt);for(const a of AG){stepAgent(a,sdt);if(!inView(a.x,a.y))continue;const it=a.o.it||(a.m==='idle'&&a.pose==='phone'?'phone':0),mv=a.sp>1.2&&a.m==='walk';man(a.x,a.y,a.yaw,{...a.o,it,k:Math.min(1.1,a.sp/(a.kid?11:10.5)/(a.o.s||1)*.98),pid:a.pid||(a.poke>0?'~k'+a.i:0),ag:a.i},mv?(a.kid&&a.sp>13?'run':'walk'):a.poke>0?(a.o.it?'stand':'wave'):a.m==='idle'&&a.go!=='chat'&&a.pose!=='phone'?a.pose:'stand',a.nm)}
 for(const s of STILL)if(inView(s[0],s[1]))man(...s);
 /* light rail along the front edge */
 {const L=150,x=((t*46)%(FX+700))-L-60,Y=FY-36;if(x<FX+20&&inView(x+75,Y,130)){for(let c=0;c<3;c++){const X=x+c*50;smo(X+23.5,Y+8.5,13,0,47,17.4,20,0,'#1f8ac4',MARBLE,0,12,5);box(X+1,Y+1,23,45,15,1.6,'#e8ecf0',METAL);box(X-.1,Y-.2,7,47.2,17.6,1.2,GOLD,METAL,.2);for(let i=0;i<5;i++){box(X+3+i*9,Y+16.9,11,7,.5,8,'#ffe6a8',0,.75);smo(X+6.6+i*9,Y+17.3,14.6,0,3,.6,4.4,0,'#3a2a2a')}}box(x+147,Y+1,6,.8,15,12,'#0f1c2c',MARBLE);for(const m of[3,11])box(x+147.4,Y+m,6,.8,3,2.4,'#fff2c0',0,.95);lite(x+165,Y+8,60,'#fff0c0',.8);lite(x+74,Y+30,70,'#ffe6b0',.4);HOT.push([...(([u,v])=>[u-60,v-60,130,90])(iso(x+75,Y+12)),'Жеңіл рельсті трамвай',null])}}
}
