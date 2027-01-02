/* ======================= figures as small pictures =======================
   man() and beast() only say how somebody stands. The pen draws the figure on
   a scratch canvas, the picture goes into a cell of a big texture, and the
   renderer puts it into the world as a cut-out with a true depth, so walls,
   tables and other people still cover it. A figure is drawn again only when
   it has moved by more than half a pixel, the liveliest ones first          */
const SPR=(()=>{
 const TIER=[1.3,2,3,4.4,6.5,9,11],CW=40,CH=46,AX=20,AY=41,BX=40,BY=77,SW=4096,SH=2048,BUD=[4,5.5,7];
 const SC=document.createElement('canvas');SC.width=2048;SC.height=1240;let sg=null;
 const sheet=[0,1].map(()=>({gen:0,tr:0,nx:0,ny:0,cw:0,ch:0,own:[]}));let cur=-1,tier=0,tick=0,lastZ=0,stillT=0,lim=9,limT=0;
 const D=new Float32Array(16*1400);let cnt=0;
 const bigOf=r=>r.beast||r.lie||r.pose==='ride'||r.pose==='swim'||r.it==='flag'||r.it==='umb'||r.it==='balloon'||r.it==='lasso'||r.it==='spear'||r.gen;
 function setTier(i){cur=cur<0?0:1-cur;const q=sheet[cur];q.gen++;q.tr=TIER[i];q.cw=Math.ceil(CW*q.tr)+2;q.ch=Math.ceil(CH*q.tr)+2;q.nx=SW/q.cw|0;q.ny=SH/q.ch|0;q.own=new Array(q.nx*q.ny).fill(null);/* large pictures fill the sheet from the top, small ones from the odd edge and the bottom */q.od=q.own.map((_,k)=>k).sort((a,b)=>w(b)-w(a)||b-a);function w(k){return(q.nx&1&&k%q.nx===q.nx-1||q.ny&1&&(k/q.nx|0)===q.ny-1)?1:0}tier=i}
 const live2=c=>c&&sheet[c.s].gen===c.gen;
 function free(c){if(!live2(c))return;const q=sheet[c.s];for(let a=0;a<c.n;a++)for(let b=0;b<c.n;b++)q.own[c.i+a+(c.j+b)*q.nx]=null}
 function take(n,sp){const q=sheet[cur],go=()=>{if(n===1){for(const i of q.od)if(!q.own[i])return[i%q.nx,i/q.nx|0]}else for(let j=0;j+1<q.ny;j+=2)for(let i=0;i+1<q.nx;i+=2){const o=i+j*q.nx;if(!q.own[o]&&!q.own[o+1]&&!q.own[o+q.nx]&&!q.own[o+q.nx+1])return[i,j]}return null};
  let p=go();if(!p){/* forget those who have not been seen for longest */const u=[...new Set(q.own.filter(o=>o&&o.seen<tick-1))].sort((a,b)=>a.seen-b.seen);for(const o of u.slice(0,Math.max(6,u.length>>1))){free(o.c);o.c=null}p=go()}
  if(!p)return null;const c={s:cur,gen:q.gen,i:p[0],j:p[1],n,x:p[0]*q.cw,y:p[1]*q.ch};for(let a=0;a<n;a++)for(let b=0;b<n;b++)q.own[c.i+a+(c.j+b)*q.nx]=sp;return c}
 /* how far the pose is from the picture that is shown, in units */
 const sig=(r,o)=>{let k=0;const p=v=>{for(let i=0;i<3;i++)o[k++]=v[i]};if(r.leg)for(const j of r.leg){p(j[1]);p(j[2]);if(j.length>3)p(j[3])}if(r.arm)for(const j of r.arm){p(j[1]);p(j[2])}if(r.hc)p(r.hc);o[k++]=(r.hy||0)*2.6;o[k++]=(r.hpi||0)*2.2;o[k++]=(r.hr||0)*2.4;o[k++]=r.ex?r.ex*.7:0;o[k++]=cos(r.r)*7;o[k++]=sin(r.r)*7;o[k++]=(r.tw||0)*3;o[k++]=(r.ln||0)*8;o[k++]=(r.nod||0)*6;o[k++]=(r.graze||0)*6;o[k++]=(r.tf||0)*1.6;o[k++]=r.wind?FRM()%4:0;o[k++]=r.V?r.V[27]*3:0;o[k++]=r.wz||0;return k};
 const BUF=new Float32Array(64),MOVES={flag:1,balloon:1,lasso:1,torch:1,clap:1,lighter:1};
 function push(r){const st=r.st,sp=st.sp||(st.sp={c:null,P:new Float32Array(64),seen:0,at:0,R:0});r.sp=sp;sp.seen=tick;const n=sig(r,BUF);let d=0;for(let i=0;i<n;i++){const e=abs(BUF[i]-sp.P[i]);if(e>d)d=e}if(r.it&&MOVES[r.it]||r.gen)d+=.7;if(r.l&&r.l.cape)d+=.15;r.d=d;r.big=bigOf(r)?2:1;if(sp.look!==r.l){sp.look=r.l;r.d=1e3}FIGQ.push(r)}
 const begin=()=>{FIGQ.length=0;tick++};
 function draw1(r,x,y,px){const big=r.big>1,w=(big?CW*2:CW)*px,h=(big?CH*2:CH)*px;sg.save();sg.beginPath();sg.rect(x,y,w,h);sg.clip();sg.setTransform(px,0,0,px,x+(big?BX:AX)*px,y+(big?BY:AY)*px);PEN.set(sg,px);try{const top=r.beast?PEN.beast(r):r.gen?PEN.generic(r):PEN.person(r);if(top)r.st.top=top}catch(e){/* one bad figure must not spoil the others: drop every saved state */for(let i=0;i<24;i++)sg.restore();if(!draw1.bad){draw1.bad=1;console.error('pen '+(r.nm||r.k&&r.k.kind)+' '+e.stack)}}sg.restore();sg.setTransform(1,0,0,1,0,0)}
 /* cells needed by those in the picture, cells there are at a step */
 const limN=()=>{let n=0;for(const r of FIGQ)if(r.sp.seen===tick)n+=r.big*r.big;return n},room=i=>{const q=TIER[Math.min(i,TIER.length-1)];return(SW/(Math.ceil(CW*q)+2)>>1)*(SH/(Math.ceil(CH*q)+2)>>1)*4};
 /* called before every picture */
 function paint(now){if(!sg)sg=SC.getContext('2d');/* on the way to another place the pictures are made for the size they will have there */const px=fly?fly.b.z*cv.width/vw:PXS,zr=lastZ?abs(Math.log(px/lastZ)):0;if(zr>.0005)stillT=now;lastZ=px;const still=now-stillT>130||!!fly;
  let w=TIER.findIndex(v=>v>=px*.995);if(w<0)w=TIER.length-1;/* when a close view holds more people than cells, the pictures are one step smaller */if(zr>.02||now-limT>4000&&limN()<room(lim+1)*.8)lim=9;w=Math.min(w,lim);if(cur<0)setTier(w);else if(w!==tier){const k=TIER[tier]/px;if(still||k<.55||k>2.6)setTier(w)}
  const R=Math.min(TIER[tier],Math.max(.9,px)),L=[],cx=fly?fly.b.x:cam.x,cy=fly?fly.b.y:cam.y;/* close by, those outside the picture get no cell */const cut=!fly&&px>3.4,vx=cv.width/px/2+4,vy=cv.height/px/2+4;let miss=0,old=0;
  for(const r of FIGQ){const sp=r.sp,c=sp.c,ok=live2(c);let e;if(cut){const b=r.big>1;if(abs(r.u-cx)>vx+(b?BX:AX)||r.v-cy>vy+(b?BY:AY)||cy-r.v>vy+(b?15:5)){sp.seen=Math.min(sp.seen,tick-2);continue}}if(!ok){e=1e5-Math.hypot(r.u-cx,r.v-cy);miss++}else{e=r.done?0:r.d*px;if(r.d*px<.55)e=0;if(c.n!==r.big)e=1e4;if(still&&(c.s!==cur||abs(sp.R/R-1)>.012)){old++;e+=3-Math.hypot(r.u-cx,r.v-cy)*px*.0005}if(e>0)e+=(tick-sp.at)*.12}if(e>.55){r.e=e;L.push(r)}}
  /* people are redrawn about 24 times a second, like frames of a cartoon; new and resized ones at once */
  if(!L.length||!miss&&!old&&now-lastP<40)return;lastP=now;L.sort((a,b)=>b.e-a.e);
  const t0=performance.now(),bud=miss>12?16:old>16?11:BUD[GFX.q],up=[];let x=0,y=0,rh=0;
  for(const r of L){const w=Math.ceil((r.big>1?CW*2:CW)*R),h=Math.ceil((r.big>1?CH*2:CH)*R);if(x+w>SC.width){x=0;y+=rh+1;rh=0}if(y+h>SC.height)break;if(!up.length)sg.clearRect(0,0,SC.width,SC.height);
   let c=r.sp.c;if(!live2(c)||c.s!==cur||c.n!==r.big){const o=c;c=take(r.big,r.sp);if(!c){r.done=1;if(still&&tier>2&&lim>=tier){lim=tier-1;limT=now}continue}if(o)free(o);r.sp.c=null}
   draw1(r,x,y,R);up.push([r,c,x,y,w,h]);x+=w+1;rh=Math.max(rh,h);if(performance.now()-t0>bud)break}
  if(!up.length)return;GLR.cells(SC,up);
  for(const[r,c]of up){const sp=r.sp;sp.c=c;sp.R=R;sp.at=tick;sig(r,sp.P);r.done=1}
  ms+=(performance.now()-t0-ms)*.1;made+=up.length;DRN++}
 let ms=0,made=0,lastP=0;
 /* one line for every figure: place, cell, size, kind, shadow */
 function data(){const Q=FIGQ.filter(r=>live2(r.sp.c)).sort((a,b)=>a.wx+a.wy-b.wx-b.wy||a.z-b.z);cnt=Math.min(1400,Q.length);for(let i=0;i<cnt;i++){const r=Q[i],c=r.sp.c,o=i*16,q=sheet[c.s],big=c.n>1;D[o]=r.wx;D[o+1]=r.wy;D[o+2]=r.wz;D[o+3]=r.lie?-1:r.pose==='ride'?-.5:r.chair?Math.max(.01,(r.pz*r.s-r.sd)*CE):0;D[o+4]=c.x;D[o+5]=c.y;D[o+6]=(big?CW*2:CW)*r.sp.R;D[o+7]=(big?CH*2:CH)*r.sp.R;D[o+8]=r.sp.R;D[o+9]=c.s;D[o+10]=(big?BX:AX)*r.sp.R;D[o+11]=(big?BY:AY)*r.sp.R;D[o+12]=r.bias;D[o+13]=r.sx||0;D[o+14]=r.sy||0;D[o+15]=r.r-PI/4}return cnt}
 return{push,begin,paint,data,D,get n(){return cnt},SW,SH,stat:()=>({tick,lim,tier,cells:sheet.map(q=>q.own.filter(Boolean).length),n:FIGQ.length,ms:+ms.toFixed(2),made})}})();
