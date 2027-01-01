/* ======================= rooms drawn by hand, frame by frame =======================
   draw/ holds a small drawing engine, portraits and rooms. Here a drawn room
   takes its place in the world: every pose is painted once on a canvas, and the
   canvas is laid on the walls and the floor of the room, so that people in the
   street still pass in front of it and behind it                                */
const DRL=[],DRP={};let DRN=0;
/* names in the drawings -> names in the catalogue */
const DRA={'Қыз Жібек':'Жібек','Қажымұқан Мұңайтпасұлы':'Қажымұқан','Лұқман Хакім':'Ақ сақалды Лұқман Хакім'};
for(const id in DRW.BLK){const o=ROOM[id];if(!o)continue;const{rw,rd,nol}=DRW.size(id),k=(o.d-.3)/(rd+11),s=Q2*k/DRW.C,kz=s/CE,RM=DRW.RIM,A=11;
 const P=(x,y,z)=>[o.x+(x+A)*k,o.y+(y+A)*k,(z+RM)*kz,DRW.U(x,y)/DRW.SW,DRW.V(x,y,z)/DRW.SH],wh=DRW.WH,v=[];
 /* nol: the room has no left wall; the plane stays for figures that stand before it, the rest of it is clear */const Z=nol?-A:0;
 for(const q of[[[Z,0,0],[rw,0,0],[rw,rd,0],[Z,rd,0]],[[0,0,0],[0,rd,0],[0,rd,wh],[0,0,wh]],[[Z,0,0],[rw,0,0],[rw,0,wh],[Z,0,wh]],[[-A,-A,wh],[rw,-A,wh],[rw,0,wh],[-A,0,wh]],...(nol?[]:[[[-A,0,wh],[0,0,wh],[0,rd,wh],[-A,rd,wh]],[[-A,rd,-RM],[0,rd,-RM],[0,rd,wh],[-A,rd,wh]]]),[[rw,-A,-RM],[rw,0,-RM],[rw,0,wh],[rw,-A,wh]],[[Z,rd,-RM],[rw,rd,-RM],[rw,rd,0],[Z,rd,0]],[[rw,0,-RM],[rw,rd,-RM],[rw,rd,0],[rw,0,0]]]){const p=q.map(a=>P(...a));v.push(...p[0],...p[1],...p[2],...p[0],...p[2],...p[3])}
 const R={id,v:new Float32Array(v),k,s,kz,f:-1,r:0,nx:0,ms:20,cast:[],
  /* from the picture to the flat world plane */
  u:x=>(o.x-o.y)*Q2+OU+(x-DRW.OX)*s,w:y=>(o.x+o.y+2*A*k)*Q2*SE+OV-RM*s+(y-DRW.OY)*s};
 for(const q of DRW.BLK[id].ord){const c=DRW.BY[q];if(!c)continue;const n=DRA[c.N]||c.N;if(!CHAR[n])continue;const b=DRW.box2(c),h=DRW.headOf(c).slice(),hm=DRW.move(c,c.pf||0);h[0]-=hm[0];h[1]-=hm[1];DRP[n]=DRP[n]||c;R.cast.push({n,c,b:[R.u(b[0]),R.w(b[1]),(b[2]-b[0])*s,(b[3]-b[1])*s],x:(c.x+A)*k,y:(c.y+A)*k,hu:R.u(h[0]),hv:R.w(Math.max(b[1],h[1]-44*h[2]*.335))})}
 DRL.push(R);
 LIVE[id]=()=>{const C=CAST[id]||(CAST[id]={}),s=SPK[id];for(const q of R.cast){const m=DRW.move(q.c,Math.max(0,R.f)),mu=m[0]*R.s,mw=m[1]*R.s;C[q.n]=C[q.n]||{};HOT.push([q.b[0]+mu,q.b[1]+mw,q.b[2],q.b[3],q.n,id,undefined]);if(s&&s.on&&s.name===q.n){s.x=ox+q.x;s.y=oy+q.y;s.u=q.hu+mu;s.v=q.hv+mw;s.z=30;s.hz=CHAR[q.n].fem?215:118+q.n.length%6*7;s.fr=T}}}}
/* walls and floor behind the picture: they throw the shadow and are seen until the first pose is ready */
function drawnArch(id){const R=DRL.find(r=>r.id===id),o=ROOM[id],{rw,rd,nol}=DRW.size(id),w=(rw+11)*R.k,d=(rd+11)*R.k,e=11*R.k-.3,h=(DRW.WH+DRW.RIM)*R.kz-.3,[wc,,fc,,q={}]=STY[id];
 if(o.w>w+1)box(w,0,-1,o.w-w,o.d,1,'#e9ecec',TILE);box(.1,.1,-1,w-.3,d-.3,1+DRW.RIM*R.kz-.3,fc);if(nol){if(!o.first)glassY(.2,3.2,0,d-4,10)}else box(.1,.1,0,e,d-.3,h,wc);box(.1,.1,0,w-.3,e,h,wc);if(q.end)glassY(w-1.5,3.2,0,d-4,10);
 const r=plate(id),ph=6.8,pw=r[2]*ph/r[3];box(3.5,o.d-.1,2.4,pw+1,1.5,ph+1,'#cfd3d6');onBack(4,2.9,pw,ph,r,0,o.d+1.45);
 RC=null;lite(w*.5,d*.45,Math.max(70,w*.62),'#ffdcae',.62)}
/* at most one new pose is painted between two pictures; a slow machine gets fewer poses */
const DRC={};
function drawnPaint(now){let b=null;for(const R of DRL){if(!seenRoom(R.id))continue;const px=PXS*R.s,r=DRW.TIER.find(q=>q>=px*.86)||1.6,f=floor(tA*12+.01)%DRW.FR;if(f===R.f&&r===R.r||now<R.nx)continue;if(!b||!R.t||b.t&&R.nx<b.nx){b=R;b.nr=r;b.nf=f}}
 if(!b)return;const t0=performance.now(),r=b.nr,c=DRC[r]||(DRC[r]=Object.assign(document.createElement('canvas'),{width:DRW.SW*r|0,height:DRW.SH*r|0}).getContext('2d'));DRW.frameTo(c,b.id,b.nf,r);GLR.drawn(b,c.canvas);const ms=performance.now()-t0;b.ms+=(Math.min(ms,120)-b.ms)*.3;b.f=b.nf;b.r=r;b.nx=now+Math.max(PXS*b.s<.12?150:20,b.ms*2.2);DRN++}
/* the first pose of every drawn room is prepared while the visitor looks at the whole yurt */
const drawnWarm=()=>{const L=DRL.slice(),go=()=>{const R=L.shift();if(!R)return;DRW.ready(R.id);setTimeout(go,120)};setTimeout(go,300)};
STY.ybyrai=['#efe5cc',PLAIN,'#d6aa70',WOOD];STY.korkyt=['#c4e2ee',PLAIN,'#dcc28c',WOOD];STY.kui=['#7d2f38',PLAIN,'#c98f55',WOOD];STY.aitys=['#f3ead6',PLAIN,'#d6bd84',WOOD,{end:1}];STY.abai=['#3c6660',PLAIN,'#c58c56',WOOD];STY.qymyz=['#efe3cb',PLAIN,'#cf9d69',WOOD];STY.dari=['#f4eee0',PLAIN,'#ece5d8',WOOD];
