/* ======================= rooms: walls, glass, floors ======================= */
const fx=[],BUILD={},LIVE={};
/* lamps of a room light only that room: RC is the clip rectangle */
const enter=id=>{const o=ROOM[id];ox=o.x;oy=o.y;SID=id;RC=[o.x+1,o.y+2,o.x+o.w+1,o.y+o.d+12]},leave=()=>{ox=oy=0;SID=null;RC=null};
/* ready-made looks: wall colour, wall relief, floor colour, floor material */
const LOOKS={felt:['#f6f2e8',LATT,'#ead6b2',WOOD],hall:['#f3f4f2',PANEL,'#e9ecec',TILE],wood:['#f4ecdc',PANEL,'#dfbf92',WOOD],grass:['#cfe6f2',PLAIN,'#c3da90',GRASS],snow:['#dfe9f2',PLAIN,'#f4f8fb',SNOW],sand:['#d8e8ee',PLAIN,'#eedcb2',SAND],stone:['#efe9dc',PANEL,'#dcd6c8',TILE],marble:['#f2efe8',PANEL,'#ecebe6',MARBLE],dark:['#3a3f5c',PANEL,'#4a4f70',TILE],red:['#a8413a',PANEL,'#d9b48a',WOOD]};
const STY={};
/* the name plate on the front glass */
const PLT={},plate=id=>{if(PLT[id])return PLT[id];const s=SB[id],film=s.f===4,y=film?(String(s.era).match(/\d{4}/)||[''])[0]:'',tx=s.sign;A.save();F(A,800,25);const w=Math.ceil(A.measureText(tx).width);F(A,400,21);const w2=y?Math.ceil(A.measureText(y).width)+12:0;A.restore();
 return PLT[id]=pic(w+w2+54,38,(c,W,H)=>{c.fillStyle='#ffffff';c.fillRect(0,0,W,H);const k=['#3f6fb0','#8a5a9a','#a8463a','#5f8a4a','#2f2f36','#2f8a94','#c2802c'][s.f]||'#777';c.fillStyle=k;c.fillRect(0,0,34,H);if(film){c.fillStyle='#fff';c.fillRect(7,10,20,18);c.fillStyle=k;for(let i=0;i<4;i++){c.fillRect(8.5+i*5,11.5,2.6,3);c.fillRect(8.5+i*5,23.5,2.6,3)}c.fillRect(8.5,16.5,17,5)}else horn(c,17,20,9,'#fff');F(c,800,25);c.fillStyle='#2b2f36';c.textAlign='left';c.fillText(tx,42,H/2+1.5);if(y){F(c,400,21);c.textAlign='left';c.fillStyle='#8a8f98';c.fillText(y,42+w+10,H/2+1.5)}})};
const TRC=['#d9a56f','#c98a54'];
/* white building blocks: every wall wears a thick white cap with a thin coloured ornament, the colour tells the age or the theme */
const KC=['#3f6fb0','#8a5a9a','#a8463a','#5f8a4a','#56607a','#2f8a94','#c2802c'],CW='#f6f8f9',CG='#dfe6ea';
const CAPP={},capPic=(k,v)=>{const n=k+(v?'v':'');return CAPP[n]||(CAPP[n]=pic(v?32:192,v?192:32,(c,W,H)=>{if(v){c.translate(W,0);c.rotate(PI/2);[W,H]=[H,W]}c.fillStyle=CW;c.fillRect(0,0,W,H);c.fillStyle='#e7edf0';c.fillRect(0,H*.2,W,H*.6);c.strokeStyle='#aeb9c1';c.lineWidth=1.3;c.strokeRect(-4,H*.2,W+8,H*.6);c.beginPath();c.moveTo(1,0);c.lineTo(1,H);c.stroke();
  for(let i=0;i<4;i++){const x=W*(i+.5)/4,s=H*.15;for(const m of[-1,1]){c.save();c.translate(x,H*.5);c.rotate(m*PI/2);horn(c,0,-s*1.35,s,k);c.restore()}c.fillStyle=k;c.save();c.translate(x+W/8,H*.5);c.rotate(PI/4);c.fillRect(-3.4,-3.4,6.8,6.8);c.restore()}
  c.fillStyle='#8d99a3';for(const x of[7,W-6])for(const y of[H*.1,H*.9]){c.beginPath();c.arc(x,y,1.5,0,7);c.fill()}}))};
/* cap of a wall along x or along y */
function capX(x,w,k,z=WALLH,y=-2.6){box(x,y,z,w,6.4,1.5,CW);box(x,y+5.5,z-1.9,w,.9,1.9,CG);const n=Math.max(1,Math.round(w/32)),q=w/n;for(let i=0;i<n;i++)onFloor(x+i*q,y+.5,q,5.2,capPic(k),0,z+1.56)}
function capY(y,d,k,z=WALLH,x=-2.6){box(x,y,z,6.4,d,1.5,CW);box(x+5.5,y,z-1.9,.9,d,1.9,CG);const n=Math.max(1,Math.round(d/32)),q=d/n;for(let i=0;i<n;i++)onFloor(x+.5,y+i*q,5.2,q,capPic(k,1),0,z+1.56)}
/* a post with a small lamp where walls meet */
function post(x,y,h=WALLH+3.4,k){box(x-2.3,y-2.3,0,4.6,4.6,h,CW);box(x-2.7,y-2.7,0,5.4,5.4,2.6,CG);box(x-2.7,y-2.7,h-1,5.4,5.4,1.6,CW);box(x-1.3,y-1.3,h+.6,2.6,2.6,1,k);box(x-.7,y+2.3,h*.62,1.4,.25,5,'#ffe48a',0,.55);box(x+2.3,y-.7,h*.62,.25,1.4,5,'#ffe48a',0,.55)}
/* the landscape behind a room is a row of big windows with cut corners */
const WINP={},winPic=(w,h)=>{const n=Math.round(w);return WINP[n]||(WINP[n]=pic(w*4,h*4,(c,W,H)=>{const P=(m,q)=>{c.moveTo(m+q,m);c.lineTo(W-m-q,m);c.lineTo(W-m,m+q);c.lineTo(W-m,H-m-q);c.lineTo(W-m-q,H-m);c.lineTo(m+q,H-m);c.lineTo(m,H-m-q);c.lineTo(m,m+q);c.closePath()};
  c.save();c.beginPath();P(6,17);c.clip();c.fillStyle='rgba(120,200,240,.10)';c.fillRect(0,0,W,H);c.fillStyle='rgba(255,255,255,.26)';for(const[a,b]of[[W*.16,16],[W*.16+24,6],[W*.66,9]]){c.beginPath();c.moveTo(a+H*.5,0);c.lineTo(a+b+H*.5,0);c.lineTo(a+b,H);c.lineTo(a,H);c.fill()}c.restore();
  c.fillStyle=CW;c.beginPath();c.rect(0,0,W,H);P(6,17);c.fill('evenodd');c.strokeStyle='#8f9da8';c.lineWidth=1.5;c.beginPath();P(6,17);c.stroke();c.strokeStyle='#c3ced5';c.lineWidth=1.1;c.beginPath();P(3,15);c.stroke();c.strokeStyle='#aeb9c1';c.beginPath();c.moveTo(.7,0);c.lineTo(.7,H);c.stroke();
  c.fillStyle='#8d99a3';for(const[x,y]of[[9,9],[W-9,9],[9,H-9],[W-9,H-9]]){c.beginPath();c.arc(x,y,1.7,0,7);c.fill()}}))};
function winX(w){box(0,3,0,w,.8,2.6,CG);const h=WALLH-4.4,n=Math.max(1,Math.round(w/46)),q=w/n;GZ=1;for(let i=0;i<n;i++)onBack(i*q,2.5,q,h,winPic(q,h),0,3.5);GZ=0}
function winY(d){box(3,3,0,.8,d-3,2.6,CG);const h=WALLH-4.4,n=Math.max(1,Math.round((d-3)/46)),q=(d-3)/n;GZ=1;for(let i=0;i<n;i++)onSide(3+(i+1)*q,2.5,q,h,winPic(q,h),0,3.5);GZ=0}
/* walls and floor of one room */
function arch(id){if(DRL.some(r=>r.id===id))return drawnArch(id);const o=ROOM[id],L=STY[id]||LOOKS.felt,[wc,wm,fc,fm,q={}]=L,w=o.w,d=o.d,kc=KC[SB[id].f]||'#777';
 box(0,0,-1,w,d,1,fc,fm);box(0,d-1.5,-.96,w,1.5,1.02,CG);
 if(!q.nowall){box(0,0,0,w,3,WALLH,wc,wm);capX(0,w,kc);if(q.out)winX(w);else{box(0,3,0,w,.7,2.4,shade(wc,.9));box(0,3,11.6,w,.4,.7,shade(wc,.93))}}
 if(q.solid){box(0,3,0,3,d-3,WALLH,q.sc||wc,wm);capY(3,d-3,kc);if(q.out)winY(d);else{box(3,3,0,.7,d-3,2.4,shade(wc,.88));box(3,3,11.6,.4,d-3,.7,shade(wc,.91))}}else{/* beside a drawn room the glass is low, so that nobody there is hidden */const b=!o.first&&ROWS[o.row][ROWS[o.row].indexOf(id)-1];if(!DRW.BLK[b])glassY(.2,3.2,0,d-4,24,id.length%2);else if(b!=='dari')glassY(.2,3.2,0,d-4,10)}
 post(0,.6,undefined,kc);if(o.last||q.end)post(w,.6,undefined,kc);
 if(o.last||q.end)glassY(w-1.5,3.2,0,d-4,10);
 if(!q.open){const g=q.gap===undefined?w-34:q.gap,gw=q.gw||28;if(g>8)glassX(1.6,d-1.5,0,g-1.6,10);if(w-g-gw>6)glassX(g+gw,d-1.5,0,w-g-gw-1.6,10)}
 {const r=plate(id),h=6.8,pw=r[2]*h/r[3];box(3.5,d-1.1,2.4,pw+1,1.5,h+1,CW);onBack(4,2.9,pw,h,r,0,d+.45)}
 RC=null;lite(w*.5,d*.45,Math.max(70,w*.62),q.lamp||'#ffdcae',.62);RC=[o.x+1,o.y+2,o.x+w+1,o.y+d+12]}
/* seats in the streets: [x, y, yaw, street] */
const SEAT=[];
function bench(x,y,w=26){box(x,y,4.2,w,7,1.3,'#e3b27c',WOOD);for(const a of[1.5,w-3.5])box(x+a,y+1,0,2,5,4.2,'#f4f4f2');box(x,y-.2,5.5,w,1,5.6,'#e3b27c',WOOD)}
function streets(){leave();put(900,900,-1.06,0,1800,1800,2,0,'#f2efe7',FLOOR);
 for(const id of RIDS){const o=ROOM[id],q=(STY[id]||[])[4]||{};if(q.open||o.w<100||DRW.BLK[id])continue;const r=plate(id),pw=r[2]*6.8/r[3]+6,g=q.gap===undefined?o.w-34:q.gap;if(g-pw>29){const x=o.x+pw+(g-pw-26)/2,y=o.y+o.d+1.4;bench(x,y);SEAT.push([x+7,y+5,0,o.st],[x+19,y+5,0,o.st])}}
 /* lamp posts with a little shanyrak on top, where streets meet the avenue */
 for(const n of ND)if(n.k==='a')for(const m of[-1,1]){const x=n.x+m*31,y=n.y-15;if(RIDS.some(i=>{const o=ROOM[i];return x>o.x-4&&x<o.x+o.w+4&&y>o.y-4&&y<o.y+o.d+4}))continue;cyl(x,y,0,2.6,1.4,'#8a5a3a',WOOD);cyl(x,y,1.4,.8,35,'#c98a54',WOOD);cyl(x,y,36,4.6,1.2,'#b4462f',WOOD);ball(x,y,40.4,3.4,'#fff6dc',0,.4);lite(x,y,96,'#ffe0b0',.85);halo(x,y,40,13,'#ffdca0',.4)}
 for(const e of NE)if(e.k==='s'||e.k==='p'){const a=ND[e.a],b=ND[e.b],n=Math.max(1,Math.round(e.l/150));for(let i=0;i<n;i++)lite(a.x+(b.x-a.x)*(i+.5)/n,a.y+(b.y-a.y)*(i+.5)/n,100,'#ffe2bc',.62)}}
/* ======================= the hearth: one fire, one cauldron, one shanyrak over everyone ======================= */
const HX=YC[0],HY=YC[1],SHZ=176,SHR=54;
const tube=(a,b,w,c,m=WOOD,e=0)=>{const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],L=Math.hypot(x,y,z),h=Math.hypot(x,y);put((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,Math.atan2(x,-y),w,w,L+w*.3,Math.atan2(h,z),c,m,e)};
/* a round syrmaq lies under the guests: one quarter is drawn and laid down four times */
const CARR=147.5,CARC={red:'#c4523e',dk:'#8d3527',cr:'#f4e9cf',oc:'#e2a848',bl:'#3f7f8e',db:'#2b5c69',sn:'#e6d3ac'};
function ramHorn(c,s,col,edge){for(const[k,w]of[[edge,s*.36+.9],[col,s*.36]]){c.strokeStyle=k;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';for(const m of[-1,1]){c.beginPath();c.moveTo(0,s*1.05);c.bezierCurveTo(0,-s*.35,m*s*.25,-s*1.12,m*s*.88,-s*.98);c.bezierCurveTo(m*s*1.5,-s*.82,m*s*1.42,s*.1,m*s*.86,s*.06);c.bezierCurveTo(m*s*.56,s*.03,m*s*.6,-s*.38,m*s*.86,-s*.4);c.stroke()}}
 for(const[k,w]of[[edge,.5],[col,0]]){c.fillStyle=k;c.beginPath();c.moveTo(0,-s*1.5-w*1.4);c.lineTo(s*.27+w,-s*1.12);c.lineTo(0,-s*.74+w*1.4);c.lineTo(-s*.27-w,-s*1.12);c.closePath();c.fill()}}
/* the carpet of the square takes its place in the sheet first, it is the largest picture */
let RUGB;const rugPic=()=>RUGB=pic(960,960,(c,W)=>{c.scale(W/(CARR+.8),W/(CARR+.8));c.translate(.8,.8);const disc=(r,k)=>{c.fillStyle=k;c.beginPath();c.arc(0,0,r,0,7);c.fill()},line=(r,w,k)=>{c.strokeStyle=k;c.lineWidth=w;c.beginPath();c.arc(0,0,r,0,7);c.stroke()},
   ring=(n,o,r,fn)=>{for(let i=0;i<n;i++){const a=(i+o)/n*2*PI;if(cos(a)<-.3||sin(a)<-.3)continue;c.save();c.rotate(a+PI/2);c.translate(0,-r);fn(i);c.restore()}},
   rh=(w,h,k,e)=>{for(const[u,v]of[[e,.55],[k,0]]){c.fillStyle=u;c.beginPath();c.moveTo(0,-h-v);c.lineTo(w+v,0);c.lineTo(0,h+v);c.lineTo(-w-v,0);c.closePath();c.fill()}};
   disc(CARR-.3,CARC.dk);disc(CARR-1,CARC.red);ring(112,.5,CARR-3.6,()=>{c.fillStyle=CARC.cr;c.fillRect(-1.7,-.9,3.4,1.8)});disc(CARR-6.2,CARC.dk);disc(CARR-6.8,CARC.cr);
   /* the wide band of ram's horns */
   ring(20,.5,122,()=>ramHorn(c,9.2,CARC.red,CARC.dk));ring(20,0,131,()=>rh(3.4,5.2,CARC.bl,CARC.db));ring(20,0,115.5,()=>rh(2,3,CARC.oc,'#a8742a'));
   disc(107.2,CARC.db);disc(106.6,CARC.bl);ring(72,.5,103.4,()=>{for(const[u,v]of[[CARC.cr,0]]){c.fillStyle=u;c.beginPath();c.moveTo(-3.6,3);c.lineTo(0,-2.4);c.lineTo(3.6,3);c.closePath();c.fill()}});disc(100.2,CARC.db);disc(99.6,CARC.sn);
   /* a calm field for the guests, then the star around the fire */
   line(96.4,.5,'#b99a68');line(61,.5,'#b99a68');
   disc(60.4,CARC.cr);c.fillStyle=CARC.dk;for(const[k,r1,r2]of[[CARC.dk,59.6,42],[CARC.red,58.4,41.2]]){c.fillStyle=k;c.beginPath();for(let i=0;i<32;i++){const a=i/32*2*PI,r=i%2?r1:r2;c.lineTo(cos(a)*r,sin(a)*r)}c.closePath();c.fill()}
   disc(40.6,CARC.dk);disc(40,CARC.oc);disc(36.4,'#a8742a');disc(35.8,CARC.cr)});
function bigRug(){for(let j=0;j<4;j++){const a=j*PI/2,u=Math.round(cos(a)),v=Math.round(sin(a));dec([HX-(u-v)*.8,HY-(v+u)*.8,.1],[u*(CARR+.8),v*(CARR+.8),0],[-v*(CARR+.8),u*(CARR+.8),0],RUGB,0)}}
/* the fire burns all round the foot of the cauldron, steam rises through the shanyraq */
/* steam: thin white curls without an outline */
function wisp(x,y,z,h,s=1,p=0){const n=34;for(let i=0;i<n;i++){const k=i/(n-1),a=sin(k*6.4-T*2.1+p)*2.6*(.35+k)*s,q=(.55+1.25*Math.pow(sin(PI*k),.7)*(.75+.25*sin(T*1.3+p)))*s;smo(ox+x+a*Q2,oy+y-a*Q2,z+k*h,0,q,q,Math.max(q,h/n*1.3),0,'#fffdf8',0,.995)}}
function hearthFire(){for(let i=0;i<7;i++){const a=i/7*2*PI+.3;smo(HX+cos(a)*6.5,HY+sin(a)*6.5,2+i%2,a+PI/2,2.6,14,2.6,0,i%2?'#6a4028':'#54301e',WOOD,0,3,5)}
 for(let i=0;i<22;i++){const a=i/22*2*PI+sin(T*2.1+i*1.9)*.13,k=(T*1.15+i*.381)%1,r=12.4-k*1.1+(i%2)*1.3,h=(10.5+3.4*sin(T*6.5+i*2.1))*(1-k*.42),q=5.6-k*3;smo(HX+cos(a)*r,HY+sin(a)*r,1+k*4+h/2,a,q,q,h,0,['#ff6a1a','#ffa632','#ffd65a'][i%3],0,.95,2,1.6,-.55)}
 for(let i=0;i<8;i++){const k=(T*.42+i*.137)%1;smo(HX+sin(i*5+T*1.6)*(15+k*5),HY+cos(i*4+T*.6)*(15+k*4),8+k*66,0,1,1,1,0,'#ffb43a',0,.995)}
 for(const[x,y,p,h]of[[-7,3,0,30],[0,-4,2.1,38],[7,1,4.2,27]])wisp(HX+x,HY+y,31,h,1,p);
 lite(HX,HY,150,'#ff8a34',1.05+.22*sin(T*9.3)+.1*sin(T*23),0);halo(HX,HY,9,30,'#ff8a34',.5)}
function plaza(){leave();
 /* hearth stones, tripod and cauldron */
 cyl(HX,HY,-.05,27,.5,'#dcd3c2',ROCK);for(let i=0;i<14;i++){const a=i/14*2*PI;smo(HX+cos(a)*21,HY+sin(a)*21,2.2,a,9,7.4,5.4,0,['#b9b0a2','#c9c1b3','#a8a092'][i%3],ROCK,0,2.8,2.6)}
 for(const a of[.5,2.6,4.7])tube([HX+cos(a)*19,HY+sin(a)*19,0],[HX-cos(a)*1.5,HY-sin(a)*1.5,49],1.7,'#4a4a52',METAL);ball(HX,HY,49,2.4,'#4a4a52',METAL);
 smo(HX,HY,20.5,0,31,31,17,0,'#4e5058',METAL,0,2,2.3);cyl(HX,HY,26,16.6,3,'#6a6d76',METAL);cyl(HX,HY,28,14.6,1.4,'#f7eed8');for(let i=0;i<10;i++)smo(HX+cos(i*2.4)*(2.4+i),HY+sin(i*2.4)*(2.4+i),29.5,i,3.6+i%3,2.8+i%2,1.2,0,['#e0b070','#d99a5a','#fffaf0'][i%3]);for(const m of[-1,1]){smo(HX+m*16,HY,26,0,2.4,7,4,0,'#3a3c44',METAL);tube([HX+m*15,HY,28],[HX,HY,44],.6,'#3a3c44',METAL)}
 /* the pavilion: bent poles rise from the edge of the square and carry the crown */
 const n=12,crv=[[163,0],[166,46],[152,96],[112,140],[SHR+2,SHZ-4]];
 for(let i=0;i<n;i++){const a=i/n*2*PI,p=crv.map(([r,z])=>[HX+cos(a)*r,HY+sin(a)*r,z]),P=[];for(let k=0;k<crv.length-1;k++)for(let j=0;j<3;j++){const u=j/3,g=q=>{const A=p[Math.max(0,k-1)],B=p[k],C=p[k+1],D=p[Math.min(p.length-1,k+2)];return .5*(2*B[q]+(C[q]-A[q])*u+(2*A[q]-5*B[q]+4*C[q]-D[q])*u*u+(3*B[q]-A[q]-3*C[q]+D[q])*u*u*u)};P.push([g(0),g(1),g(2)])}P.push(p[p.length-1]);
  for(let k=1;k<P.length;k++)tube(P[k-1],P[k],k<4?3:2.5,k%4===2?'#f0c24e':'#b8482f');cyl(P[0][0],P[0][1],0,4,2.6,'#8f3f28',WOOD);cyl(P[0][0],P[0][1],2.6,3,1.2,GOLD)}
 for(let i=0;i<32;i++){const a=(i+.5)/32*2*PI,q=2*PI/32;put(HX+cos(a)*SHR,HY+sin(a)*SHR,SHZ,a+PI/2,SHR*q+1,6,8,0,'#a83c28',WOOD);put(HX+cos(a)*(SHR+3.3),HY+sin(a)*(SHR+3.3),SHZ+.6,a+PI/2,(SHR+3)*q+.6,.6,2,0,GOLD)}
 for(const m of[0,1])for(const o of[-9,0,9])for(let i=0;i<10;i++){const f=k=>{const x=-SHR+k*2*SHR/10,r=Math.sqrt(SHR*SHR-o*o),q=x/SHR*r;return[HX+(m?o:q),HY+(m?q:o),SHZ+3+19*(1-Math.pow(x/SHR,2))]};tube(f(i),f(i+1),2.4,'#d2925a')}
 for(let i=0;i<8;i++){const a=(i+.5)/8*2*PI+.2,x=HX+cos(a)*(SHR-1),y=HY+sin(a)*(SHR-1);for(let k=0;k<3;k++)smo(x,y,SHZ-8-k*6,.6,3.4-k*.4,1.4,6,0,['#b3262b','#f0c24e','#2f7a86'][(i+k)%3],CLOTH,0,5,8);smo(x,y,SHZ-27,0,2.4,2.4,8,0,'#b3262b',FUR,0,2,2.4,.3)}
 /* felt rugs and low tables for the guests */
 for(let i=0;i<HG.length;i++){const a=HG[i],x=HX+cos(a)*HRX,y=HY+sin(a)*HRX;smo(x,y,1.1,a+PI/2,17,13,2.2,0,['#c8453c','#3f8a96','#f0c24e','#e9dcc0'][i%4],CLOTH,0,4,3)}
 for(const a of[.2,1.35,2.5,3.75,4.9,5.9]){const x=HX+cos(a)*52,y=HY+sin(a)*52;cyl(x,y,0,7.4,4.6,'#b8703c',WOOD);cyl(x,y,4.6,8.6,.8,'#dca468',WOOD);smo(x,y,8,0,4,4,5,0,'#e0b048',METAL,0,2,2.4);for(let i=0;i<4;i++)cyl(x+cos(i*1.57+.5)*5.4,y+sin(i*1.57+.5)*5.4,5.4,1.1,1.2,'#ffffff')}
 /* household things around the carpet, toys and dishes on its open side */
 {const at=(n,a,r,s)=>thing(n,HX+cos(a*PI)*r,HY+sin(a*PI)*r,s);for(const[n,a,r,s]of[['juk',1.25,156,1.15],['loom',1.085,157,1.1],['tuskp',1.415,157,1.1],['dombra2',1.0,155],['sandyk',1.5,156,1.1],['kubi',.915,154,1.1],['saba',.87,156,1.1],['tugyr',1.585,156,1.15],['besik',.75,155,1.1],['saddle',1.75,155,1.1],['kiiz',1.17,156],['qobyz',1.33,155],['wool',.69,153],['jugs',1.69,153],['samov',.585,154,1.05],['bask',1.83,153],['asyq',.25,86,1.2],['toghyz',.07,88,1.15],['horseT',.42,88],['baur',.3,62,1.1],['kese',.17,64,1.1],['bread',.44,63],['drum',-.08,90],['kumg',.53,88]])at(n,a,r,s)}
 RC=null;lite(HX,HY,150,'#ffc07a',1);lite(HX,HY,210,'#ffdcae',.5)}
/* ======================= building everything once ======================= */
function buildWorld(){SM.length=SA.length=DEC.length=GLZ.length=LTS.length=HALO.length=STILL.length=SEAT.length=0;DYN=false;leave();seed=796;
 RUGB||rugPic();yurtFrame();for(const id of RIDS){enter(id);arch(id);if(BUILD[id]){seed=1000+id.length*77+id.charCodeAt(0)*13+id.charCodeAt(1);BUILD[id](ROOM[id].w,ROOM[id].d)}decoRoom(id)}
 leave();seed=4242;streets();plaza();furnish();camps();leave();for(const[n,x,y,k]of DECS)thing(n,x,y,k||1);
 /* glass and standing pictures are laid from far to near */
 const G=[];for(let i=0;i<GLZ.length;i+=16)G.push(GLZ.slice(i,i+16));const far=q=>q[0]+q[1]+(q[4]+q[5]+q[8]+q[9])/2;G.sort((a,b)=>far(a)-far(b));GLZ.length=0;for(const q of G)GLZ.push(...q);bigRug()}
/* one frame of life: fills DA with every moving box */
const sceneRect=id=>{const o=ROOM[id],l=iso(o.x,o.y+o.d)[0],r=iso(o.x+o.w,o.y)[0],t=iso(o.x,o.y,WALLH)[1],b=iso(o.x+o.w,o.y+o.d)[1];return[l,t,r-l,b-t]};
const seenRoom=id=>{const[x,y,w,h]=sceneRect(id);return x+w>VIEW[0]&&x<VIEW[2]&&y+h>VIEW[1]-20&&y-50<VIEW[3]};
function live(t,dt=0){LN++;T=t;DT=dt;DYN=true;dn=dm=0;HOT.length=0;SPR.begin();DLT=[];DHA=[];BC=FC=0;CNT={};corridorLive(t,dt);
 for(const id of RIDS){if(!LIVE[id]||!seenRoom(id))continue;enter(id);BC=FC=0;LIVE[id](t,ROOM[id].w,ROOM[id].d)}leave();
 for(const r of RELICS)relicLive(r,t);sayMarks();for(const q of fx)smo(q.x,q.y,q.z,q.l*9,1.7,1.7,1.7,q.l*5,q.c,0,.9);DYN=false}
/* hidden relics: world position */
const RPOS={shan:[900,1090,0],aport:[640,430,0],kazan:[300,1100,0],kokbori:[1500,900,0],kymyz:[1390,1340,0],dombra:[700,1500,0]};
function relicLive(r,t){const[x,y,z]=r.p,g=grp(x,y,z,t*.8*(r.id==='kazan'?0:1)),f=ST.rel[r.id];
 switch(r.id){case'shan':for(let i=0;i<12;i++){const a=i*PI/6;g(cos(a)*4,sin(a)*4,2,2.4,2.4,1,'#c98a4a',WOOD,.2)}g(0,0,2.4,8,1,.8,'#c98a4a');g(0,0,2.4,1,8,.8,'#c98a4a');break;case'aport':ball(x,y,z+2.6,2.8,'#e0141f',MARBLE,.2);g(0,0,5.6,.6,.6,2,'#4a2a14');break;case'kazan':cyl(x,y,0,4,2,'#6a5a4a',METAL);cyl(x,y,2,6.4,6,'#8a7a62',METAL);cyl(x,y,8,7.2,1.4,'#b8a27a',METAL,.1);break;case'kokbori':g(0,0,3,5,1.4,6,'#2f8ad8',METAL,.3);g(0,0,7,3,1,2,GOLD,METAL,.2);break;case'kymyz':cyl(x,y,z,3,2.4,'#a5672f',WOOD);cyl(x,y,z+2.4,2.6,.4,'#ffffff',0,.3);break;case'dombra':g(0,0,3,6,2.6,6,GOLD,METAL,.3);g(0,0,11,1.4,1.2,11,'#ffd84a',METAL,.3)}
 if(!f){const k=.5+.5*sin(t*4+x);const q=grp(x,y,z+12+sin(t*2)*1,-PI/4);q(0,0,0,.6,.4,1+k*5,'#fff6c8',0,.95);q(0,0,0,1+k*5,.4,.6,'#fff6c8',0,.95);DHA.push([x,y,z+6,9,lin('#ffe27a'),.25+.35*k])}
 r.uv=iso(x,y,z+4)}
