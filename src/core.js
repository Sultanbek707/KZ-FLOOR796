/* ======================= isometric core =======================
   Everything is built from boxes and flat decals, seen by one fixed
   isometric camera. x runs to the lower right, y to the lower left.   */
const PI=Math.PI,sin=Math.sin,cos=Math.cos,abs=Math.abs,floor=Math.floor;
const FX=1800,FY=1800,ISOE=42*PI/180,SE=sin(ISOE),CE=cos(ISOE),Q2=Math.SQRT1_2,OU=1400,OV=440,W=2800,H=2040;
let T=0,MODE=0;
const RED='#b3262b',GOLD='#f2b632',SKIN='#d9a77a';
const iso=(x,y,z=0)=>[(x-y)*Q2+OU,(x+y)*Q2*SE-z*CE+OV];
const ground=(u,v)=>{const a=(u-OU)/Q2,b=(v-OV)/(Q2*SE);return[(a+b)/2,(b-a)/2]};
const hx6=h=>h.length===4?'#'+h[1]+h[1]+h[2]+h[2]+h[3]+h[3]:h;
const LC={};const lin=h=>LC[h]||(LC[h]=[1,3,5].map(i=>Math.pow(parseInt(hx6(h).substr(i,2),16)/255,2.2)));
const shade=(h,k)=>(h=hx6(h),'#'+[1,3,5].map(i=>Math.max(0,Math.min(255,Math.round(parseInt(h.substr(i,2),16)*k))).toString(16).padStart(2,'0')).join(''));
let seed=796;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647,pick=a=>a[rnd()*a.length|0];
/* materials */
const FLOOR=11,PANEL=14,LATT=15,PLAIN=0,WOOD=1,TILE=2,METAL=3,BRICK=4,GRASS=5,WATER=6,CLOTH=7,CONC=8,SNOW=9,SAND=10,FELT=13,TEX=20,TRIM=21,FUR=22,STARS=16,LEAF=17,ROCK=18,MARBLE=19;
/* instance writers: static boxes once, moving boxes every frame */
const SA=[],DA=new Float32Array(12*76000);let dn=0,DYN=false;
function put(cx,cy,cz,yaw,w,d,h,pt,col,mat=0,em=0){if(DYN&&gone(cx,cy,cz,w>d?w>h?w:h:d>h?d:h))return;const c=lin(col),m=mat+Math.min(.99,em);
  if(!DYN){SA.push(cx,cy,cz,yaw,w,d,h,pt,c[0],c[1],c[2],m);return}
  if(dn>=75990)return;const i=dn++*12;DA[i]=cx;DA[i+1]=cy;DA[i+2]=cz;DA[i+3]=yaw;DA[i+4]=w;DA[i+5]=d;DA[i+6]=h;DA[i+7]=pt;DA[i+8]=c[0];DA[i+9]=c[1];DA[i+10]=c[2];DA[i+11]=m}
/* smooth shapes: superellipsoids given by two roundness exponents, a taper and a roll */
const SM=[],DM=new Float32Array(16*76000);let dm=0;
/* moving shapes that are off the screen or thinner than a pixel are dropped; PXS = pixels per unit, VIEW is set by the camera */
const GMIN=[1.9,1.6,1.25];let PXS=1e9,LN=0;const gone=(x,y,z,m)=>{if(m*PXS<GMIN[GFX.q])return true;const u=(x-y)*Q2+OU,v=(x+y)*Q2*SE-z*CE+OV;return u+m<VIEW[0]||u-m>VIEW[2]||v+m<VIEW[1]||v-m>VIEW[3]};
function smo(x,y,z,yaw,w,d,h,pt,col,mat=0,em=0,kh=2,kv=2,tp=0,ro=0){if(DYN&&gone(x,y,z,w>d?w>h?w:h:d>h?d:h))return;const c=lin(col),m=mat+Math.min(.999,em);
  if(!DYN){SM.push(x,y,z,yaw,w,d,h,pt,c[0],c[1],c[2],m,kh,kv,tp,ro);return}
  if(dm>=75990)return;const i=dm++*16;DM[i]=x;DM[i+1]=y;DM[i+2]=z;DM[i+3]=yaw;DM[i+4]=w;DM[i+5]=d;DM[i+6]=h;DM[i+7]=pt;DM[i+8]=c[0];DM[i+9]=c[1];DM[i+10]=c[2];DM[i+11]=m;DM[i+12]=kh;DM[i+13]=kv;DM[i+14]=tp;DM[i+15]=ro}
/* current room origin */
let ox=0,oy=0,RC=null,SID=null;
const box=(x,y,z,w,d,h,col,mat,em)=>put(ox+x+w/2,oy+y+d/2,z+h/2,0,w,d,h,0,col,mat,em);
const cyl=(x,y,z,r,h,col,mat,em,tp)=>smo(ox+x,oy+y,z+h/2,0,r*2,r*2,h,0,col,mat,em,2,h<2?6:14,tp);
const ball=(x,y,z,r,col,mat,em)=>smo(ox+x,oy+y,z,0,r*2,r*2,r*2,0,col,mat,em);
const sgrp=(x,y,z,yaw)=>{const c=cos(yaw),s=sin(yaw),X=ox+x,Y=oy+y;return(lx,ly,lz,w,d,h,col,mat,em,kh,kv,tp,pt=0,ro=0,ry=0)=>smo(X+lx*c-ly*s,Y+lx*s+ly*c,z+lz,yaw+ry,w,d,h,pt,col,mat,em,kh,kv,tp,ro)};
const grp=(x,y,z,yaw)=>{const c=cos(yaw),s=sin(yaw),X=ox+x,Y=oy+y;return(lx,ly,lz,w,d,h,col,mat,em,pt=0,ry=0)=>put(X+lx*c-ly*s,Y+lx*s+ly*c,z+lz,yaw+ry,w,d,h,pt,col,mat,em)};
/* lights: lightmap entries and visible halos */
const LTS=[],HALO=[];let DLT=[],DHA=[];
const lite=(x,y,r,c,k=1,fl=0)=>{const e=[ox+x,oy+y,r,typeof c==='string'?lin(c):c,k,RC,fl];(DYN?DLT:LTS).push(e)};
const halo=(x,y,z,r,c,k=1)=>(DYN?DHA:HALO).push([ox+x,oy+y,z,r,typeof c==='string'?lin(c):c,k]);

/* ---- decals: pictures drawn on a 2D canvas, placed on floors and walls ---- */
const ATL=2048,ATH=4096,atl=document.createElement('canvas');atl.width=ATL*2;atl.height=ATH;const A=atl.getContext('2d');
let ax=2,ay=2,ah=0;const DEC=[],REDRAW=[];
function pic(w,h,fn){w=Math.ceil(w);h=Math.ceil(h);if(ax+w+2>ATL*2){ax=2;ay+=ah+2;ah=0}if(ay+h>ATH){console.warn('atlas full');return[0,0,1,1]}const r=[ax,ay,w,h];ax+=w+2;ah=Math.max(ah,h);
  const go=()=>{A.save();A.beginPath();A.rect(r[0],r[1],w,h);A.clip();A.clearRect(r[0],r[1],w,h);A.translate(r[0],r[1]);fn(A,w,h);A.restore()};go();REDRAW.push(go);return r}
const dec=(o,U,V,r,em)=>DEC.push(ox+o[0],oy+o[1],o[2],em,...U,0,...V,0,...r);
const onFloor=(x,y,w,d,r,em=0,z=.12)=>dec([x,y,z],[w,0,0],[0,d,0],r,em);
const onBack=(x,z,w,h,r,em=0,y=3.15)=>dec([x,y,z+h],[w,0,0],[0,0,-h],r,em);      /* wall at the top right */
const onSide=(y,z,w,h,r,em=0,x=3.15)=>dec([x,y,z+h],[0,-w,0],[0,0,-h],r,em);     /* wall at the top left; y = left edge */
const F=(c,wt,sz)=>{c.font=`${wt} ${sz}px Tahoma,"Segoe UI",Arial,sans-serif`;c.textBaseline='middle';c.textAlign='center'};
function horn(c,x,y,s,col){c.strokeStyle=col;c.lineWidth=Math.max(1,s*.2);c.lineCap='round';for(const m of[-1,1]){c.beginPath();c.moveTo(x,y+s);c.bezierCurveTo(x,y-s*.5,x+m*s*.35,y-s,x+m*s*.85,y-s*.75);c.bezierCurveTo(x+m*s*1.25,y-s*.4,x+m*s*.9,y+s*.15,x+m*s*.55,y-s*.12);c.stroke()}c.beginPath();c.moveTo(x-s*.6,y+s*.75);c.lineTo(x+s*.6,y+s*.75);c.stroke()}
const rugs={};
function rug(x,y,w,d,a='#8f1d21',b=GOLD,c2='#1f3f6b'){const k=[w,d,a,b,c2].join();const r=rugs[k]||(rugs[k]=pic(w*2,d*2,(c,W,H)=>{c.fillStyle=a;c.fillRect(0,0,W,H);c.fillStyle=c2;c.fillRect(5,5,W-10,H-10);c.fillStyle=a;c.fillRect(10,10,W-20,H-20);c.strokeStyle=b;c.lineWidth=1.5;c.strokeRect(5,5,W-10,H-10);c.strokeRect(10,10,W-20,H-20);
  const s=Math.min(W,H)*.17,n=Math.max(1,Math.round((W-26)/(s*3.1)));for(let i=0;i<n;i++){const X=W/2+(i-(n-1)/2)*s*3.1;c.save();c.translate(X,H/2);horn(c,0,-s*1.1,s,b);c.rotate(PI);horn(c,0,-s*1.1,s,b);c.restore()}
  c.fillStyle=b;for(let i=8;i<W-6;i+=8){c.fillRect(i,6.5,3,2);c.fillRect(i,H-8.5,3,2)}for(let i=8;i<H-6;i+=8){c.fillRect(6.5,i,2,3);c.fillRect(W-8.5,i,2,3)}}));onFloor(x,y,w,d,r,0,.14)}
function neon(txt,col){A.save();F(A,800,34);const w=Math.ceil(A.measureText(txt).width)+36;A.restore();return pic(w,54,(c,W,H)=>{c.fillStyle='#fbf3e0';c.fillRect(0,0,W,H);c.fillStyle=shade(col,.82);c.fillRect(0,0,9,H);F(c,700,31);c.fillStyle='#4a2c1c';c.fillText(txt,W/2+4,H/2+2)})}
/* railings are pieces of kerege, the crossed lattice of a yurt: along x and along y */
let GT=null;const gt=()=>GT||(GT=pic(128,60,(c,W,H)=>{c.lineCap='butt';for(const[k,w,m]of[['#9a5a34',7,0],['#d08a56',4.6,0],['#9a5a34',7,1],['#e0a06c',4.6,1]]){c.strokeStyle=k;c.lineWidth=w;for(let i=-3;i<8;i++){c.beginPath();if(m){c.moveTo(i*25.6+H,0);c.lineTo(i*25.6,H)}else{c.moveTo(i*25.6,0);c.lineTo(i*25.6+H,H)}c.stroke()}}}));
const WH='#fbfaf6',WD='#c98a54',GLS={};
/* one pane: k picks the streaks, o the ornament etched into the glass */
const pane=(w,h,k=0,o=0)=>{const n=[Math.round(w/4),Math.round(h/3),k%3,o].join();return GLS[n]||(GLS[n]=pic(Math.max(24,w*2.4),h*2.4,(c,W,H)=>{c.fillStyle='rgba(150,208,226,.30)';c.fillRect(0,0,W,H);c.fillStyle='rgba(255,255,255,.34)';const s=[.12,.45,.7][k%3]*W;for(const[a,b]of[[0,W*.10+4],[W*.10+9,3]]){c.beginPath();c.moveTo(s+a+H*.5,0);c.lineTo(s+a+b+H*.5,0);c.lineTo(s+a+b,H);c.lineTo(s+a,H);c.fill()}if(o){c.globalAlpha=.3;c.save();c.translate(W/2,H*.5);horn(c,0,-H*.10,H*.17,'#ffffff');c.rotate(PI);horn(c,0,-H*.10,H*.17,'#ffffff');c.restore();c.globalAlpha=1}c.fillStyle='rgba(255,255,255,.55)';c.fillRect(0,0,W,1.6)}))};
const glassX=(x,y,z,w,h,o=0)=>{const n=Math.max(1,Math.round(w/26)),q=w/n;for(let i=0;i<n;i++)onBack(x+i*q,z,q,h,pane(q,h,i,o),0,y+.7);for(let i=0;i<=n;i++)box(x+i*q-.65,y,z,1.3,1.3,h,WH);box(x-.65,y-.15,z+h,w+1.3,1.6,1.3,WH)},
 glassY=(x,y,z,d,h,o=0)=>{const n=Math.max(1,Math.round(d/26)),q=d/n;for(let i=0;i<n;i++)onSide(y+(i+1)*q,z,q,h,pane(q,h,i+1,o),0,x+.7);for(let i=0;i<=n;i++)box(x,y+i*q-.65,z,1.3,1.3,h,WH);box(x-.15,y-.65,z+h,1.6,d+1.3,1.3,WH)},
 kerX=(x,y,z,w,h)=>{const n=Math.max(1,Math.round(w/30)),q=w/n;for(let i=0;i<n;i++)onBack(x+i*q,z,q,h,gt(),0,y+.5);for(let i=0;i<=n;i++)box(x+i*q-.6,y,z,1.2,1.2,h,WD);box(x-.5,y-.1,z+h,w+1,1.4,1.3,WD)};
const frame=(x,z,w,h,fn,em=0,y=3.15)=>{box(x-1,y-.15,z-1,w+2,.9,h+2,'#6b4128',WOOD);onBack(x,z,w,h,pic(w*4,h*4,fn),em,y+.85)};
const frameS=(y,z,w,h,fn,em=0)=>{box(3,y-w-1,z-1,.9,w+2,h+2,'#6b4128',WOOD);onSide(y,z,w,h,pic(w*4,h*4,fn),em,4)};
const land=(a,b,s)=>(c,W,H)=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,W,H);c.fillStyle='#eef3f8';c.beginPath();c.moveTo(0,H*.7);for(let i=0;i<=8;i++)c.lineTo(W*i/8,H*(.62-(i%2)*.32-sin(i*s)*.08));c.lineTo(W,H);c.lineTo(0,H);c.fill();c.fillStyle='#4f8a4a';c.beginPath();c.moveTo(0,H*.8);c.quadraticCurveTo(W*.4,H*.6,W,H*.82);c.lineTo(W,H);c.lineTo(0,H);c.fill()};
const poster=(t1,t2,a,b)=>(c,W,H)=>{c.fillStyle=a;c.fillRect(0,0,W,H);c.fillStyle=b;c.beginPath();c.arc(W/2,H*.42,H*.24,0,7);c.fill();horn(c,W/2,H*.42,H*.12,a);F(c,800,H*.15);c.fillStyle='#fff';c.fillText(t1,W/2,H*.8,W*.9);if(t2){F(c,600,H*.09);c.fillText(t2,W/2,H*.93,W*.9)}};

/* ======================= furniture ======================= */
const table=(x,y,w,d,h=9,c='#8a5a32')=>{box(x,y,h-1.4,w,d,1.4,c,WOOD);for(const[a,b]of[[.6,.6],[w-2.2,.6],[.6,d-2.2],[w-2.2,d-2.2]])box(x+a,y+b,0,1.6,1.6,h-1.4,shade(c,.7))};
const stool=(x,y,c='#7a4a26')=>{box(x-3,y-3,4.4,6,6,1.4,c,WOOD);box(x-2.4,y-2.4,0,4.8,4.8,4.4,shade(c,.6))};
const chair=(x,y,yaw,c='#7a2f2f')=>{const g=grp(x,y,0,yaw);g(0,0,5.2,7,7,1.4,c,CLOTH);g(0,-3.4,10,7,1.2,8.4,c,CLOTH);for(const a of[-2.8,2.8])for(const b of[-2.8,2.8])g(a,b,2.3,1,1,4.6,'#2a1d16')};
const books=['#8f2a2a','#2f5d8a','#3d6b4a','#c77d2a','#5b4a8a','#c9b48a','#1f6f6a'];
function shelf(x,y,w,h=28,rows=3){box(x,y,0,w,.8,h,'#3f2613',WOOD);for(const a of[0,w-1.2])box(x+a,y,0,1.2,6,h,'#5b3820',WOOD);for(let r=0;r<=rows;r++)box(x,y,r*(h-1.2)/rows,w,6,1.2,'#6b4326',WOOD);
  for(let r=0;r<rows;r++){let q=1.6;while(q<w-3.4){const bw=1.2+rnd()*1.2,bh=(h/rows-2.4)*(.65+rnd()*.35);if(rnd()<.9)box(x+q,y+1.4,r*(h-1.2)/rows+1.2,bw,3.8,bh,pick(books));q+=bw+.15}}}
const plant=(x,y,s=1)=>{cyl(x,y,0,2.7*s,4.4*s,'#a8552f',0,0,.16);cyl(x,y,3.6*s,3*s,1*s,'#b9653b');for(let i=0;i<11;i++){const a=i*2.4,q=i%3,r=(.8+q*1.3)*s;smo(ox+x+cos(a)*r,oy+y+sin(a)*r,(8.4-q*1.1)*s,a-PI/2,1.9*s,.9*s,(8.4-q)*s,-.2-q*.34,['#2f7a3a','#3f9a4a','#256a34'][i%3],LEAF,0,2,2,-.2)}};
/* snowy spruce: tapering tiers of branches with snow on top */
const spruce=(x,y,s=1)=>{cyl(x,y,0,1.3*s,9*s,'#4a3626',WOOD);for(let i=0;i<5;i++){const r=(17-i*2.9)*s,z=(8+i*4.5)*s;for(let j=0;j<7;j++){const a=j*PI*2/7+i*.5;smo(ox+x+cos(a)*r*.27,oy+y+sin(a)*r*.27,z-.6*s,a,r*.52,r*.3,3.4*s,0,j%2?'#2b5a44':'#347050',LEAF);smo(ox+x+cos(a)*r*.27,oy+y+sin(a)*r*.27,z+.8*s,a,r*.44,r*.24,1.7*s,0,'#eef4fa',SNOW)}smo(ox+x,oy+y,z+.4*s,0,r*.62,r*.62,5.4*s,0,'#2f6248',LEAF,0,2,2,-.7)}smo(ox+x,oy+y,31.4*s,0,2.6*s,2.6*s,5*s,0,'#eef4fa',SNOW,0,2,2,-.8)};
const tree=(x,y,s=1,fr)=>{cyl(x,y,0,1.3*s,11*s,'#6b4128',WOOD,0,-.2);for(let i=0;i<9;i++){const a=i*2.4,r=(i%3)*2.6*s;smo(ox+x+cos(a)*r,oy+y+sin(a)*r,(12+(i%4)*2.6)*s,a,8.4*s,8.4*s,7*s,0,['#2f7a3a','#3d8f45','#256a34'][i%3],LEAF)}if(fr)for(let i=0;i<8;i++){const a=i*2.1;ball(x+cos(a)*5.6*s,y+sin(a)*5.6*s,(11+(i*3.7%8))*s,1,fr)}};
const bush=(x,y,c)=>{for(let i=0;i<4;i++)smo(ox+x+cos(i*2)*1.6,oy+y+sin(i*2)*1.6,2+i%2,i,4.6,4.6,4.4,0,'#3d8f45',LEAF);if(c)for(let i=0;i<6;i++)ball(x+cos(i*2.5)*2.6,y+sin(i*2.5)*2.6,3.4+i%3,.75,c)};
const crate=(x,y,s=8,z=0,c='#a87a45')=>{box(x,y,z,s,s,s,c,WOOD);box(x-.2,y-.2,z+s*.42,s+.4,s+.4,s*.16,shade(c,.7))};
const lampP=(x,y,h=22,c='#ffd08a',r=62,k=1)=>{box(x-2,y-2,0,4,4,1,'#2a2a30');box(x-.5,y-.5,0,1,1,h,'#4a4a52');cyl(x,y,h,3,3.6,c,0,.9);lite(x,y,r,c,k);halo(x,y,h+2,11,c,.45)};
const pend=(x,y,c='#ffd08a',r=70,k=1)=>{lite(x,y,r,c,k)};
const candle=(x,y,z,k=.7)=>{cyl(x,y,z,.75,3,'#f4efe3');smo(ox+x,oy+y,z+4.2,0,1,1,2.6,0,'#ffcf5a',0,.95,2,1.7,-.4);lite(x,y,40,'#ffb050',k,1);halo(x,y,z+4,7,'#ffb050',.4)};
const screenB=(x,z,w,h,fn,y=3.15)=>{box(x-1,y-.15,z-1,w+2,1.6,h+2,'#15171e',METAL);onBack(x,z,w,h,pic(w*4,h*4,fn),.62,y+1.6)};
const monitor=(x,y,yaw,r,z=9)=>{const g=grp(x,y,z,yaw);g(0,0,1,3,2,2,'#2a2d36');g(0,0,5.4,9,1,6.6,'#1a1c24');const c=cos(yaw),s=sin(yaw),lx=4,ly=-.62;const o=[x+lx*c-ly*s,y+lx*s+ly*c,z+8.2];/* screen looks to local -y, towards the operator */dec(o,[-8*c,-8*s,0],[0,0,-5.6],r,.6)};
function yurt(x,y,r,c='#efe6d0',band=RED){smo(ox+x,oy+y,r*.31,0,r*2,r*2,r*.62,0,c,FELT,0,2,16);cyl(x,y,r*.5,r*1.03,r*.12,band,TRIM);smo(ox+x,oy+y,r*.6,0,r*2.1,r*2.1,r*1.14,0,c,CLOTH,0,2,2.3);for(const a of[.5,.5+PI/3,.5+PI*2/3])smo(ox+x,oy+y,r*.61,a,r*2.13,r*.09,r*1.17,0,band,CLOTH,0,2,2.3);cyl(x,y,r*1.12,r*.2,r*.08,'#8a5a32',WOOD);box(x-r*.2,y+r*.9,0,r*.4,r*.12,r*.5,'#a8322d',WOOD);box(x-r*.13,y+r*1.02,r*.06,r*.26,.5,r*.36,GOLD,TRIM)}
const barrel=(x,y,c='#3a6a8a',z=0)=>{cyl(x,y,z,3.4,9,c,METAL);cyl(x,y,z+2.4,3.6,.8,'#c9ced4');cyl(x,y,z+6,3.6,.8,'#c9ced4')};
const rope=(x0,y0,x1,y1,n)=>{for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;cyl(x,y,0,.8,8,GOLD,METAL);ball(x,y,8.6,1,GOLD,METAL);if(i<n)put(ox+x+(x1-x0)/n/2,oy+y+(y1-y0)/n/2,6.6,Math.atan2(y1-y0,x1-x0),Math.hypot(x1-x0,y1-y0)/n,.8,.8,0,'#a3202a')}};
const fire=(x,y,z,s=1)=>{for(let i=0;i<3;i++)smo(ox+x,oy+y,z+.8*s,i*PI/3+.3,8*s,1.6*s,1.6*s,0,'#5a3420',WOOD,0,2,5);for(let i=0;i<9;i++){const a=i*2.4+sin(T*3+i)*.3,k=(T*1.5+i*.37)%1,h=(4.4+2.2*sin(T*8+i*1.7))*s*(1-k*.25),r=(i?1.7:0)*s*(1-k*.5);smo(ox+x+cos(a)*r,oy+y+sin(a)*r,z+(1.4+k*3.4)*s+h/2,a,(2.9-k*1.6)*s,(2.9-k*1.6)*s,h,0,i%3?i%3>1?'#ff7a1a':'#ffb43a':'#ffd86a',0,.95,2,1.7,-.5)}for(let i=0;i<4;i++){const k=(T*.6+i*.27)%1;smo(ox+x+sin(i*5+T*2)*2.4*s,oy+y+cos(i*4)*2*s,z+(6+k*16)*s,0,.8,.8,.8,0,'#ffb43a',0,.995)}lite(x,y,78*s,'#ff8a34',1.1+.25*sin(T*11),0);halo(x,y,z+5*s,13*s,'#ff8a34',.5)};
const snowf=(w,d,n,h=40)=>{for(let i=0;i<n;i++){const k=(i*.6180339+T*.11*(1+i%3*.3))%1;smo(ox+((i*37.7+sin(T+i)*3)%w+w)%w,oy+(i*53.3)%d,h*(1-k),0,1.1,1.1,1.1,0,'#ffffff',0,.995)}};
const notes=(x,y,z,n,cs)=>{for(let i=0;i<n;i++){const p=(T*.35+i/n)%1,X=x+sin(p*7+i*2)*5+p*8,Y=y+cos(p*5+i)*4,Z=z+p*30,c=cs[i%cs.length],k=(1-p*.6)*Math.min(1,p*6);const g=sgrp(X,Y,Z,-PI/4);g(0,0,0,2.8*k,1.6,2.1*k,c,0,.9);g(1.1*k,0,2.6*k,.6,.6,5.4*k,c,0,.9,2,8);g(1.9*k,0,4.8*k,2.2*k,.6,1.2*k,c,0,.9,4,4)}};
const YC=[900,900],YA=900,YB=900;
