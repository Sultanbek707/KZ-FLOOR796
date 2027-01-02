/* ======================= people drawn with a pen =======================
   The skeleton in figures.js says where every joint is. Here the same joints
   are drawn on paper: thin tinted outlines, flat colour, one soft shadow.
   A figure becomes a small picture that stands in the world like a cut-out  */
const PEN=(()=>{
const min=Math.min,max=Math.max,hyp=Math.hypot,HP=PI/2;
let g,R=4,LW=.28;                                   /* canvas, pixels in a unit, line width */
/* ---- colours: the shadow is a little cooler, the line keeps the hue ---- */
const CC={},hex=(r,g2,b)=>'#'+[r,g2,b].map(v=>max(0,min(255,Math.round(v))).toString(16).padStart(2,'0')).join(''),
 rgb=c=>{c=hx6(c);return[1,3,5].map(i=>parseInt(c.substr(i,2),16))},
 memo=(k,c,fn)=>{const id=k+c;return CC[id]||(CC[id]=fn(...rgb(c)))},
 sh=c=>memo('s',c,(r,a,b)=>hex(r*.80+2,a*.765+3,b*.83+9)),
 dk=c=>memo('d',c,(r,a,b)=>hex(r*.62,a*.58,b*.66+6)),
 hi=c=>memo('h',c,(r,a,b)=>hex(r+(255-r)*.34,a+(252-a)*.34,b+(246-b)*.32)),
 ln=c=>memo('l',c,(r,a,b)=>{const m=(r+a+b)/3,k=.40+.10*m/255;return hex(r*k+m*.05+10,a*k*.93+m*.05+6,b*k*.95+m*.05+10)}),
 mixc=(c,d,k)=>{const p=rgb(c),q=rgb(d);return hex(...p.map((v,i)=>v+(q[i]-v)*k))};
/* ---- paths ---- */
function spl(p,cl=1,k=.17){const q=new Path2D(),n=p.length,G=i=>p[cl?(i+n)%n:i<0?0:i>n-1?n-1:i];q.moveTo(p[0][0],p[0][1]);
 for(let i=0;i<(cl?n:n-1);i++){const A=G(i-1),B=G(i),D=G(i+1),E=G(i+2);q.bezierCurveTo(B[2]?B[0]:B[0]+(D[0]-A[0])*k,B[2]?B[1]:B[1]+(D[1]-A[1])*k,D[2]?D[0]:D[0]-(E[0]-B[0])*k,D[2]?D[1]:D[1]-(E[1]-B[1])*k,D[0],D[1])}if(cl)q.closePath();return q}
const ply=(p,cl=1)=>{const q=new Path2D();q.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)q.lineTo(p[i][0],p[i][1]);if(cl)q.closePath();return q};
/* one closed form: shadow, light part moved to the upper left, line */
function cel(q,c,k=.5,lw=1,lc){if(R<1.5||!k){g.fillStyle=c;g.fill(q)}else{g.fillStyle=sh(c);g.fill(q);g.save();g.clip(q);g.translate(-k,-k*.34);g.fillStyle=c;g.fill(q);g.restore()}if(lw){g.strokeStyle=lc||ln(c);g.lineWidth=LW*lw;g.stroke(q)}}
/* several forms that grow together and have one outline */
function celU(L,c,k=.6,lw=1){const q=new Path2D();for(const p of L)q.addPath(p);if(lw){g.strokeStyle=ln(c);g.lineWidth=LW*2*lw;g.stroke(q)}g.fillStyle=R<1.5?c:sh(c);g.fill(q);if(R>=1.5){g.save();g.clip(q);g.translate(-k,-k*.34);g.fillStyle=c;g.fill(q);g.restore()}}
const shape=(p,c,k,lw,lc)=>cel(spl(p),c,k,lw,lc),flat=(p,c)=>{g.fillStyle=c;g.fill(spl(p))},flatP=(p,c)=>{g.fillStyle=c;g.fill(ply(p))},
 line=(p,c,w=1)=>{if(p.length<2)return;g.strokeStyle=c;g.lineWidth=LW*w;g.stroke(spl(p,0))},
 dot=(x,y,a,b,c,l)=>{g.beginPath();g.ellipse(x,y,a,b===undefined?a:b,0,0,7);g.fillStyle=c;g.fill();if(l){g.strokeStyle=l===1?ln(c):l;g.lineWidth=LW;g.stroke()}};
/* smallest convex outline around points */
function hull(p){p.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const n=p.length,h=[];const x=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);for(let i=0;i<n;i++){while(h.length>1&&x(h[h.length-2],h[h.length-1],p[i])<=0)h.pop();h.push(p[i])}const t=h.length+1;for(let i=n-2;i>=0;i--){while(h.length>=t&&x(h[h.length-2],h[h.length-1],p[i])<=0)h.pop();h.push(p[i])}h.pop();return h}
/* outline through the middles of the sides: round without extra points */
function rnd(p){const q=new Path2D(),n=p.length;if(n<3)return ply(p);let a=p[n-1],b=p[0];q.moveTo((a[0]+b[0])/2,(a[1]+b[1])/2);for(let i=0;i<n;i++){a=p[i];b=p[(i+1)%n];q.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2)}q.closePath();return q}
const C8=[0,1,2,3,4,5,6,7,8,9].map(i=>[cos(i*PI/5),sin(i*PI/5)]);
/* rounded body around circles [x,y,radius] */
const balls=L=>{const p=[];for(const[x,y,r]of L)for(const[c,s]of C8)p.push([x+c*r*1.05,y+s*r*1.05]);return rnd(hull(p))};
/* arm or leg through three joints */
function limb(a,b,c,w0,w1,w2,cap=1){const N=(p,q)=>{const x=q[0]-p[0],y=q[1]-p[1],l=hyp(x,y)||.01;return[-y/l,x/l]},A=N(a,b),B=N(b,c);let m0=A[0]+B[0],m1=A[1]+B[1];const l=hyp(m0,m1);if(l<.35){m0=A[0];m1=A[1]}else{m0/=l;m1/=l}
 const o=[[a[0]+A[0]*w0,a[1]+A[1]*w0],[b[0]+m0*w1,b[1]+m1*w1],[c[0]+B[0]*w2,c[1]+B[1]*w2,1],[c[0]-B[0]*w2,c[1]-B[1]*w2,1],[b[0]-m0*w1,b[1]-m1*w1],[a[0]-A[0]*w0,a[1]-A[1]*w0]];if(cap)o.push([a[0]-A[1]*w0*.85,a[1]+A[0]*w0*.85]);return spl(o)}
/* ram's horns, the main Kazakh ornament */
function orn(x,y,s,c,w=s*.26,r=0){if(s*R<2.2){dot(x,y,s*.45,s*.45,c);return}g.save();g.translate(x,y);if(r)g.rotate(r);g.strokeStyle=c;g.lineWidth=w;for(const m of[-1,1]){g.beginPath();g.moveTo(0,s*.9);g.bezierCurveTo(0,-s*.3,m*s*.3,-s,m*s*.8,-s*.8);g.bezierCurveTo(m*s*1.3,-s*.5,m*s*1.1,s*.15,m*s*.62,-s*.08);g.stroke()}g.restore()}
/* ======================= one figure ======================= */
const VK=.86,DK=.60;
let q,l,s,cr,sr,zp,seat,rt,ct,st,cl,sl;            /* record, look, scale, turn to the viewer, torso */
const wrap=a=>Math.atan2(sin(a),cos(a)),clampA=(a,r,m=1.52)=>r+max(-m,min(m,wrap(a-r)));
const up=z=>{z=z*s-q.sd;return seat?(z<=zp?z*CE:zp*CE+(z-zp)*VK):z*VK};
const pr=(x,y,z)=>{const d=(x*sr+y*cr)*s;return[(x*cr-y*sr)*s,d*DK-up(z),0,d]};
/* chest space to paper */
const TC=(a,b,c)=>{const u=b*cl+(c-9.8)*1.07*sl;return pr(a*ct-u*st+q.px,a*st+u*ct+q.py,q.pz+(c-9.8)*1.07*cl-b*sl)};
/* slices of the trunk: height, half width, half depth */
const TRM=[[7.4,2.95,2],[9.2,2.95,1.95],[11.4,2.72,1.75],[13.7,3.1,2.1],[15.5,3.3,1.75],[16.8,2.25,1.35],[17.8,1.15,1.05]],
 TRF=[[7.4,2.85,2],[9.2,2.7,1.9],[11.4,2.02,1.45],[13.7,2.62,2.05],[15.6,2.72,1.45],[16.8,1.75,1.15],[17.8,.95,.9]];
let TR,tw=1;
const wd=c=>{let i=0;while(i<TR.length-2&&TR[i+1][0]<c)i++;const a=TR[i],b=TR[i+1],k=max(0,min(1,(c-a[0])/(b[0]-a[0])));return[(a[1]+(b[1]-a[1])*k)*tw,(a[2]+(b[2]-a[2])*k)*(tw>1?1+(tw-1)*1.5:tw)]};
/* a point on the cloth: a is the angle from the middle of the chest, c the height; hidden points slide to the edge */
const on=(a,c,k=1)=>{const[w,d]=wd(c);a=clampA(a,rt);return TC(w*sin(a)*k,d*cos(a)*k,c)},see=(a,m=.08)=>cos(a-rt)>m;
function trunk(c0){const A=[],B=[];for(const[c]of TR){if(c<c0-.01)continue;const[w,d]=wd(c),p=TC(0,0,c),e=hyp(w*cos(rt),d*sin(rt))*s;A.push([p,e])}const n=A.length,o=[],u=[];for(let i=0;i<n;i++){const p=A[max(0,i-1)][0],r=A[min(n-1,i+1)][0];let x=r[0]-p[0],y=r[1]-p[1],L=hyp(x,y)||1;const nx=-y/L,ny=x/L,[m,e]=A[i];o.push([m[0]-nx*e,m[1]-ny*e]);u.push([m[0]+nx*e,m[1]+ny*e])}return spl([...o,...u.reverse()],1,.16)}
/* where a leg passes at the height z */
const legAt=(i,z)=>{const j=q.leg[i],[a,b,c]=j;const P=z>b[2]?[a,b]:[b,c],k=max(0,min(1,(P[0][2]-z)/((P[0][2]-P[1][2])||1)));return[P[0][0]+(P[1][0]-P[0][0])*k,P[0][1]+(P[1][1]-P[0][1])*k]};
/* skirt or tail of a coat: returns its outline and a function for lines on it */
function skirt(zb,wt,wb,c0=9.6){const zt=q.pz-.4,top=TC(0,0,c0),[w0,d0]=wd(c0),e0=hyp(w0*wt*cos(rt),d0*wt*sin(rt))*s;
 const L=[legAt(0,zb),legAt(1,zb)],cx=(L[0][0]+L[1][0])/2*.8,cy=(L[0][1]+L[1][1])/2*.8,sp=max(0,hyp(L[0][0]-L[1][0],L[0][1]-L[1][1])-3)*.36,w1=(2.9*tw+wb)+sp*abs(cos(q.r)),d1=(2.3+wb*.8)+sp*abs(cos(q.r))*.3+sp*.5;
 const sw=q.mv*sin(q.g+.6)*.35,C=pr(cx+sw,cy,zb),e1=hyp(w1*cos(q.r),d1*sin(q.r))*s,dd=hyp(w1*sin(q.r),d1*cos(q.r))*s*DK*.62;
 const mid=(k)=>[top[0]+(C[0]-top[0])*k,top[1]+(C[1]-top[1])*k,e0+(e1-e0)*Math.pow(k,.8)+.35*s*sin(k*PI)];
 const f=(a,k)=>{/* a: angle around, k: 0 waist, 1 hem */const m=mid(k),t=clampA(a,rt)-rt;return[m[0]+sin(t)*m[2],m[1]+cos(t)*(dd*k+.3)]};
 const o=[];for(const k of[0,.3,.65,1])o.push([mid(k)[0]-mid(k)[2],mid(k)[1]]);for(let i=1;i<8;i++){const t=-HP+i/8*PI;o.push([C[0]+sin(t)*e1,C[1]+cos(t)*dd*(1+.14*cos(i*2.9+q.n))])}for(const k of[1,.65,.3,0])o.push([mid(k)[0]+mid(k)[2],mid(k)[1]]);o[3][2]=o[11][2]=0;return{p:spl(o,1,.14),f}}
/* sitting: cloth over the knees */
function lap(wide,down){const L=[],[w,d]=wd(9.2),b=TC(0,0,9.2),e=hyp(w*cos(rt),d*sin(rt))*s;L.push([b[0]-e*.6,b[1]+.5,e*.5],[b[0]+e*.6,b[1]+.5,e*.5],[b[0],b[1]-1.4*s,e*.8]);for(const j of q.leg){const k=pr(...j[1]),a=pr(...j[2]);L.push([k[0],k[1],wide*s]);if(down)L.push([k[0]+(a[0]-k[0])*down,k[1]+(a[1]-k[1])*down,wide*.86*s])}return balls(L)}
/* ---- hands and feet ---- */
function hand(i,grip){const A=q.arm[i],e=pr(...A[1]),h=pr(...A[2]),c=l.gv,x=h[0]-e[0],y=h[1]-e[1],L=hyp(x,y)||1,a=L<1.2?HP:Math.atan2(y,x),k=s*(l.bare&&l.glove?1.7:l.kid?.95:1),sd=i?-1:1,f=(h[3]>=e[3]?1:-1)*(cos(q.r)>0?sd:-sd);
 g.save();g.translate(h[0],h[1]);g.rotate(a);g.scale(k,k*(f||1));const w=LW;LW=w/k;
 if(l.bare&&l.glove){shape([[-.7,-.75],[.6,-1],[1.7,-.55],[1.8,.4],[.8,.95],[-.6,.75]],c,.3);line([[-.5,-.7],[-.45,.7]],ln(c));}
 else if(grip){shape([[-.35,-.62],[.5,-.8],[1.35,-.55],[1.5,.15],[1.1,.72],[.2,.78],[-.35,.6]],c,.22);if(R>3.4){for(const u of[.35,.75,1.1])line([[u,-.1],[u+.1,.62]],ln(c),.7);line([[.1,-.7],[.9,-.35],[1.1,.05]],ln(c),.8)}}
 else{shape([[-.35,-.58],[.5,-.66],[1.3,-.5],[2.15,-.2],[2.2,.12],[1.9,.4],[1.1,.62],[.3,.66],[-.35,.55]],c,.2);shape([[.15,-.5],[.7,-.95],[1.25,-.98],[1.3,-.72],[.8,-.45]],c,0);if(R>3.8){line([[1.15,-.14],[2.1,-.02]],ln(c),.65);line([[1.1,.2],[2,.26]],ln(c),.65)}}
 LW=w;g.restore()}
function shoe(i,c,hi2){const[h,kn,an]=q.leg[i],fp=q.fp[i],a=pr(...an),F=(u,v,z)=>{const cy=cos(fp),sy=sin(fp),p=[an[0]+v,an[1]+u*cy-z*sy,an[2]+u*sy+z*cy];return pr(...p)},bk=l.bulk?1.25:1;
 const he=F(-.55,0,-.55),to=F(2.75,(i?-1:1)*.35,-.75),md=F(1.2,(i?-1:1)*.15,-.25),sc=s*bk;
 if(hi2){const k=pr(...kn),t=.58,m=[a[0]+(k[0]-a[0])*t,a[1]+(k[1]-a[1])*t],v=[a[0]+(k[0]-a[0])*.25,a[1]+(k[1]-a[1])*.25];cel(limb(m,v,[a[0],a[1]+.3],1.34*sc,1.14*sc,.95*sc,0),c,.45);line([[m[0]-1.3*sc,m[1]+.3],[m[0]+1.3*sc,m[1]+.3]],ln(c))}
 cel(balls([[a[0],a[1],.92*sc],[he[0],he[1],.72*sc],[md[0],md[1],.86*sc],[to[0],to[1],.66*sc]]),c,.35);if(R>2.6){const b=[he,F(1,(i?-1:1)*.2,-1.15),to];line(b.map(p=>[p[0],p[1]+.5*sc]),mixc(ln(c),'#000000',.35),1.1)}}
/* ======================= clothes ======================= */
const G0='#e9b53c';
/* rows of small things along a line on the chest */
const studs=(n,c0,c1,a,c,r=.2)=>{for(let i=0;i<n;i++){if(!see(a,.1))return;const p=on(a,c0+(c1-c0)*i/max(1,n-1),1.03);dot(p[0],p[1],r*s,r*s,c,R>5?1:0)}};
const strip=(L,c,w)=>{const p=L.filter(v=>see(v[0],-.02)).map(v=>on(v[0],v[1],1.02));if(p.length>1){if(w*R*s>2.4){g.lineCap='butt';line(p,ln(c),w*s/LW+1.5);line(p,c,w*s/LW);g.lineCap='round'}else line(p,c,max(1,w*s/LW))}};
const patch=(L,c,lw=1)=>{if(!L.some(v=>see(v[0],.12)))return;const p=L.map(v=>on(v[0],v[1],1.01));const o=ply(p);g.fillStyle=c;g.fill(o);if(lw){g.strokeStyle=ln(c);g.lineWidth=LW*lw;g.stroke(o)}};
const belt=(c,b,w=.62,h=9.7)=>{const u=[],d=[];for(let i=0;i<=8;i++){const a=rt-HP+i/8*PI;u.push(on(a,h+w,1.05));d.unshift(on(a,h-w,1.05))}cel(ply([...u,...d]),c,.3);if(b&&see(0)){const a=on(-.2,h+w*.9,1.08),e=on(.2,h-w*.9,1.08);g.fillStyle=b;g.fillRect(min(a[0],e[0]),min(a[1],e[1]),abs(e[0]-a[0])+.2,abs(e[1]-a[1])+.1);if(R>3){g.strokeStyle=ln(b);g.lineWidth=LW;g.strokeRect(min(a[0],e[0]),min(a[1],e[1]),abs(e[0]-a[0])+.2,abs(e[1]-a[1])+.1)}}if(b&&R>4)for(const a of[-1.2,-.75,.75,1.2,2,2.6,-2,-2.6])if(see(a,.2)){const p=on(a,h,1.06);dot(p[0],p[1],.17*s,.17*s,b)}};
const medal=(a,c,col)=>{if(!see(a,.2)||R<2.2)return;const p=on(a,c,1.04);g.fillStyle=col;g.fillRect(p[0]-.24*s,p[1]-.5*s,.48*s,.5*s);dot(p[0],p[1]+.25*s,.3*s,.3*s,'#f0c33a',R>5?1:0)};
const flag=(a,c,k)=>{if(!see(a,.2)||R<2)return;const p=on(a,c,1.04),w=1.2*s,h=.75*s,S=L=>L.forEach((v,i)=>{g.fillStyle=v;g.fillRect(p[0]-w/2,p[1]-h/2+h*i/L.length,w,h/L.length+.03)});if(k==='ru')S(['#ffffff','#2a52a8','#d0282f']);else if(k==='at')S(['#d0282f','#ffffff','#d0282f']);else if(k==='su')S(['#c8202a']);else if(k==='dk')S(['#c8202f','#ffffff','#c8202f']);else if(k==='us'){S(['#c8303a','#ffffff','#c8303a','#ffffff','#c8303a','#ffffff','#c8303a']);g.fillStyle='#2a3f8a';g.fillRect(p[0]-w/2,p[1]-h/2,w*.46,h*.57)}else{S(['#22a5c4']);dot(p[0],p[1],.2*s,.2*s,G0)}};
const collar=(c,h=17.4)=>{const n=[],m=[];for(let i=0;i<=6;i++){const a=rt-HP+i/6*PI;n.push(on(a,h+.35,1.12));m.unshift(on(a,h-.55,1.16))}cel(ply([...n,...m]),c,.2)};
const fold=(L,c)=>{if(R<2.4)return;const p=L.filter(v=>see(v[0],.05)).map(v=>on(v[0],v[1],1));if(p.length>1)line(p,sh(c),1.2)};
/* an open front: the shirt below, then both sides */
const opening=(shc,a0,c1,w=.5)=>patch([[-w,17.3],[w,17.3],[w*.5,(17.3+c1)/2],[a0,c1],[a0-w*.5,(17.3+c1)/2]],shc);
const WEAR={
 suit(o){const c=o.c;opening('#f6f4ee',0,12.2,.52);if(o.bow){for(const m of[-1,1])patch([[0,16.9],[m*.42,17.3],[m*.42,16.4]],o.tie||'#1a1a20')}else patch([[-.1,17.1],[.1,17.1],[.13,13.4],[0,12.5],[-.13,13.4]],o.tie||'#7a1f28');
  for(const m of[-1,1]){patch([[m*.40,17.6],[m*.66,17.1],[m*.74,15.9],[m*.60,15.5],[m*.70,15.1],[m*.08,12.1],[m*.2,13.4]],mixc(c,hi(c),.42));fold([[m*.95,13.4],[m*.7,11.6]],c)}strip([[.02,12.1],[.06,10],[.05,7.6]],ln(c),.12);studs(2,11.2,9.8,.16,ln(c),.16);for(const m of[-1,1])strip([[m*.62,9.3],[m*1.05,9.5]],ln(c),.1);if(see(.75)){const p=on(.78,14.6,1.02);g.fillStyle='#f6f4ee';g.fillRect(p[0]-.4*s,p[1],.8*s,.28*s)}if(o.star)medal(-.7,14.6,'#c0242a')},
 mil(o){const c=o.c;strip([[0,17],[.02,10.3]],ln(c),.12);studs(5,16.2,11,.12,'#e3bc4c',.18);for(const m of[-1,1]){patch([[m*.5,14.6],[m*1.05,14.7],[m*1.02,13.1],[m*.5,13]],mixc(c,sh(c),.35));strip([[m*.5,14.1],[m*.78,13.8],[m*1.04,14.2]],ln(c),.1);patch([[m*.18,17.7],[m*.62,17.6],[m*.5,16.7],[m*.12,16.9]],'#b3302b')}
  const med=o.med||0;for(let i=0;i<min(8,med);i++)medal((i<4?.48:-.48)+(i%2)*.26*(i<4?1:-1)+(i%4>1?.08:0),15.5-(i%4>1?1:0),i%3?'#c0303a':'#4a78b0');strip([[.75,16.8],[.1,13.4],[-.7,10.4]],'#6a4426',.42);belt('#6a4426','#e0bc56',.55)},
 chapan(o){const c=o.c,a=o.a||G0;opening(o.sh||'#f4eee0',0,11.2,.46);if(o.fur)for(const m of[-1,1])patch([[m*.3,17.9],[m*.95,17.4],[m*.8,15],[m*.2,11],[m*.05,11.2],[m*.34,15.4]],o.fur);
  for(const m of[-1,1]){if(!o.fur)strip([[m*.52,17.6],[m*.40,14.8],[m*.07,11]],a,.5);strip([[m*.07,11],[m*.07,7.5]],a,.42);if(see(m*.95,.25)){const p=on(m*.95,14,1.02);orn(p[0],p[1],.75*s,a)}}
  if(see(PI,.1)){const p=on(PI,14.2,1.02);orn(p[0],p[1],1.35*s,a);const r=on(PI,11.9,1.02);orn(r[0],r[1],.8*s,a,undefined,PI)}belt(o.belt||'#6a3420',a,.66);for(let i=0;i<(o.med||0);i++)medal(.7+i*.3,15.2,'#c0242a')},
 vest(o){const c=o.c,a=o.a||G0,sv=l.sl;/* white sleeves and a coloured waistcoat */if(see(0,-.2)){patch([[-.36,17.5],[.36,17.5],[.26,14.6],[0,13],[-.26,14.6]],sv);for(const m of[-1,1]){strip([[m*.5,17.4],[m*.34,14.6],[m*.05,12.6],[m*.05,7.8]],a,.34);if(see(m*.8,.25)){const p=on(m*.8,13.4,1.02);orn(p[0],p[1],.7*s,a)}}studs(4,12,9,0,a,.19);if(R>2.6&&l.fem)for(let i=0;i<5;i++){const u=(i-2)*.2;if(see(u,.2)){const p=on(u,15.9-abs(i-2)*-.25,1.05);dot(p[0],p[1],.24*s,.24*s,i%2?'#3aa6b6':'#e6493f',R>5?1:0)}}}if(see(PI,.1)){const p=on(PI,14,1.02);orn(p[0],p[1],1.2*s,a)}belt(mixc(c,'#20141a',.25),a,.45,9.9)},
 dress(o){const a=o.a||G0;patch([[-.5,17.5],[.5,17.5],[.24,16.3],[0,15.9],[-.24,16.3]],l.skin);strip([[-.55,17.4],[-.26,16.1],[0,15.7],[.26,16.1],[.55,17.4]],a,.3);if(R>2.4){for(let i=0;i<5;i++){const u=(i-2)*.22;if(see(u,.2)){const p=on(u,15.3+abs(i-2)*.3,1.05);dot(p[0],p[1],.2*s,.25*s,i%2?'#3aa6b6':'#e9edf0',R>5?1:0)}}if(see(0,.3)){const p=on(0,13.3,1.02);orn(p[0],p[1],.8*s,a)}}fold([[.9,14],[.6,11.5]],l.robe);fold([[-.9,14],[-.6,11.5]],l.robe);belt(mixc(l.robe,a,.5),a,.35,10.2)},
 armor(o){const c=o.c;g.save();g.clip(q.tp);if(R>2)for(let y=0;y<9;y++)for(let x=-4;x<5;x++){const a=rt+(x+(y%2?.5:0))*.34;if(abs(a-rt)>1.5)continue;const p=on(a,16.6-y*.98,1.01),w=.62*s*max(.3,cos(a-rt));g.fillStyle=(x+y)%2?hi(c):c;g.strokeStyle=ln(c);g.lineWidth=LW*.8;g.beginPath();g.ellipse(p[0],p[1],w,.6*s,0,0,PI);g.fill();g.stroke()}g.restore();if(see(0,.1)){const p=on(0,14.1,1.06);dot(p[0],p[1],1.15*s*max(.4,cos(rt)),1.15*s,'#d9a83a',1);dot(p[0],p[1],.72*s*max(.4,cos(rt)),.72*s,'#a87a2a');if(R>3)orn(p[0],p[1],.42*s,'#ffe08a')}collar(dk(c));belt('#5a3018',G0,.72)},
 scales(o){const c=o.c;g.save();g.clip(q.tp);if(R>1.8)for(let y=0;y<10;y++)for(let x=-5;x<6;x++){const a=rt+(x+(y%2?.5:0))*.29;if(abs(a-rt)>1.5)continue;const p=on(a,17-y*.92,1.01),w=.42*s*max(.3,cos(a-rt)),h=.5*s;g.fillStyle=(x*3+y)%4?'#f2c23c':'#ffe38a';g.beginPath();g.moveTo(p[0]-w,p[1]-h*.5);g.lineTo(p[0]+w,p[1]-h*.5);g.lineTo(p[0]+w*.8,p[1]+h*.3);g.lineTo(p[0],p[1]+h*.8);g.lineTo(p[0]-w*.8,p[1]+h*.3);g.fill()}g.restore();belt('#8a1f1f','#ffd84a',.7)},
 robe(o){const a=o.a||'#e8d9a8';opening('#f4eee0',0,13,.5);for(const m of[-1,1])strip([[m*.55,17.6],[m*.2,14.2],[0,12.6]],a,.46);strip([[0,12.6],[.04,7.6]],a,.3);fold([[1,15],[.7,11]],l.robe);fold([[-1,15],[-.6,11]],l.robe);belt(o.b||'#8a2f2a',0,.8);if(see(.5)){const p=on(.5,9.4,1.06);shape([[p[0]-.4,p[1]],[p[0]+.5,p[1]],[p[0]+.7,p[1]+3.4*s],[p[0]-.3,p[1]+3.2*s]],o.b||'#8a2f2a',.2)}},
 sheep(o){const w='#efe6d2';for(const m of[-1,1])patch([[m*.1,17.9],[m*.9,17.6],[m*.66,15],[m*.26,11],[m*.24,7.5],[m*.02,7.5],[m*.02,11]],w);if(R>2.6)for(let i=0;i<7;i++)for(const m of[-1,1])if(see(m*.3,.2)){const p=on(m*(.55-i*.05),17-i*1.4,1.03);line([[p[0]-.3*s,p[1]],[p[0],p[1]+.25*s],[p[0]+.3*s,p[1]-.05]],sh(w),1.1)}belt('#5a3a22','#c9a24a',.55)},
 leather(){const c='#17171c';opening('#2c2c34',0,10.4,.5);for(const m of[-1,1]){patch([[m*.42,17.7],[m*.95,16.9],[m*.82,15.2],[m*.12,11.4],[m*.2,13.4]],'#34343e');strip([[m*.74,16.4],[m*.3,13]],'#6c6c78',.1)}strip([[.1,10.8],[.2,7.6]],'#8a8a94',.16);strip([[.5,12.8],[1,13.4]],'#6c6c78',.12)},
 lab(){const c='#f4f7f9';opening('#86b4d6',0,12,.46);for(const m of[-1,1])patch([[m*.42,17.6],[m*.84,16.8],[m*.7,15],[m*.08,12],[m*.2,13.6]],'#ffffff');strip([[.02,12],[.05,7.5]],'#a9b4bc',.12);studs(3,11.4,8.6,.14,'#a9b4bc',.15);patch([[.5,14.6],[1,14.7],[.98,13.3],[.5,13.2]],'#e6ecf0');strip([[.66,15.1],[.66,14.2]],'#2f6fb8',.16);for(const m of[-1,1])strip([[m*.5,9.6],[m*1,9.8],[m*1,8.2],[m*.5,8]],'#a9b4bc',.1)},
 tee(o){const v=o.v||0,c=l.robe;collar(sh(c),17.1);if(v===1){for(let i=0;i<5;i++)strip([-4,-3,-2,-1,0,1,2,3,4].map(k=>[rt+k*.37,15.6-i*1.5]),'#f2f4f4',.5)}else if(v===0){if(see(0,.3)){const p=on(0,13.7,1.02);orn(p[0],p[1],1.15*s,hi(c))}}else if(v===2){if(see(0,.35)&&R>2){const p=on(0,13.8,1.02);g.fillStyle=hi(c);g.font=`800 ${2*s}px Tahoma,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText('796',p[0],p[1])}}else{strip([[0,17],[.02,7.6]],ln(c),.12);studs(4,15.4,9.6,.12,ln(c),.13);for(const m of[-1,1])patch([[m*.1,17.7],[m*.6,17.5],[m*.44,16.5]],hi(c))}fold([[.9,12.6],[.5,11]],c);fold([[-.9,12.6],[-.5,11]],c)},
 school(){const c=l.robe;for(const m of[-1,1])patch([[m*.06,17.6],[m*.62,17.5],[m*.4,16.2]],'#ffffff');strip([[0,16.8],[.02,7.6]],'#b9c0ca',.12);studs(4,15.4,10,.1,'#9aa2b0',.13);if(!l.fem||1)for(const m of[-1,1])patch([[0,16.8],[m*.3,15.1],[m*.12,15]],'#d0353a')},
 epaul(){for(const m of[-1,1]){studs(6,16.2,9.8,m*.24,'#f2cc52',.19);if(R>2){const p=TC(m*3.1,0,16.9);shape([[p[0]-1.1*s,p[1]+.1],[p[0],p[1]-.5*s],[p[0]+1.1*s,p[1]+.1],[p[0]+.9*s,p[1]+.9*s],[p[0]-.9*s,p[1]+.9*s]],'#eebb45',.2)}}collar('#b3262b');strip([[-.3,17.2],[.3,17.2]],G0,.2);strip([[.8,16.6],[.55,14.4],[.1,14.8]],G0,.24);medal(.6,13.6,'#c0242a');belt('#eae4d4',G0,.55)},
 boxer(){const k=l.skin,c=dk(k);if(R<1.8)return;if(see(0,.1)){strip([[-1.05,14.4],[-.7,13.5],[-.1,13.8]],c,.11);strip([[1.05,14.4],[.7,13.5],[.1,13.8]],c,.11);strip([[0,15.6],[0,10.4]],sh(k),.14);for(let i=0;i<3;i++)strip([[-.45,12.6-i],[0,12.4-i],[.45,12.6-i]],sh(k),.11);for(const m of[-1,1]){const p=on(m*.62,14.3,1.01);dot(p[0],p[1],.17*s,.14*s,'#a05a48')}}if(see(PI,.1)){strip([[PI,16.4],[PI,10.5]],sh(k),.15);strip([[PI-.7,15.6],[PI-.35,14]],sh(k),.13);strip([[PI+.7,15.6],[PI+.35,14]],sh(k),.13)}},
 glitter(){opening('#1a1a24',0,10.8,.44);for(const m of[-1,1])patch([[m*.4,17.7],[m*.84,16.9],[m*.6,14.6],[m*.08,11]],'#ffffff');if(R>2)for(let i=0;i<34;i++){const a=rt+(((i*47)%100)/100-.5)*2.7,c=8+((i*83)%100)/100*8.4;const p=on(a,c,1);dot(p[0],p[1],.11*s,.11*s,['#8fc8ff','#ffffff','#b9a8f4','#ffe6a0'][(i+q.n)%4])}},
 miner(){for(const m of[-1,1])strip([[m*.7,17],[m*.66,7.6]],'#eef28a',.6);strip([-4,-3,-2,-1,0,1,2,3,4].map(k=>[rt+k*.37,12]),'#eef28a',.66);strip([[0,17],[0,7.6]],'#8a4410',.12)},
 apron(){const w='#ece4d2';patch([[-.56,16],[.56,16],[.85,12],[.9,7.4],[-.9,7.4],[-.85,12]],w);for(const m of[-1,1])strip([[m*.5,16],[m*.66,17.6]],w,.3);if(R>2.4)for(const[a,c,k]of[[-.3,13.6,'#d8343a'],[.25,12,'#2f7ac8'],[.45,14,'#f2bc2a'],[-.1,10.6,'#3f9a4a'],[.3,9.4,'#8a4ab0']])if(see(a,.2)){const p=on(a,c,1.02);dot(p[0],p[1],.3*s,.24*s,k)}},
 sk1(){const o2='#b9500f';strip([[-.5,17],[-.2,13],[-.22,7.6]],o2,.14);strip([[.5,17],[.2,13],[.22,7.6]],o2,.14);collar('#d6dade',17.3);patch([[-.34,13.6],[-.02,13.6],[-.02,12.5],[-.34,12.5]],'#3a3f48');patch([[.06,13.6],[.38,13.6],[.38,12.5],[.06,12.5]],'#3a3f48');strip([[-.1,12.5],[-.8,11],[-.6,8]],'#5a5f68',.34);belt('#3f444e',0,.42)},
 sokol(o={}){const b='#3a78c8';for(const m of[-1,1])strip([[m*.66,17.2],[m*.3,13.6],[m*.24,7.6]],b,.44);strip([[0,16.6],[0,7.6]],'#9aa4b0',.13);collar('#c9ced6',17.4);if(see(0,.2)){const p=on(0,13.9,1.04);dot(p[0],p[1],.62*s,.62*s,'#4a90d8',1);dot(p[0],p[1],.28*s,.28*s,'#dfe8f0')}flag(-.72,15.1,o.fl);patch([[.5,15.5],[1,15.5],[1,14.7],[.5,14.7]],'#c0343a');belt('#c9ced6',0,.34)},
 eva(){patch([[-.62,15.9],[.62,15.9],[.66,12],[-.66,12]],'#d6dce0');patch([[-.46,15.2],[-.02,15.2],[-.02,14],[-.46,14]],'#3a4048');if(R>2)for(let i=0;i<4;i++){const a=.16+(i%2)*.28,c=14.9-(i>>1)*1.4;if(see(a,.2)){const p=on(a,c,1.04);dot(p[0],p[1],.2*s,.2*s,['#e0343f','#ffd23a','#3fd06a','#4a9aff'][i])}}flag(-.3,16.6);belt('#d8363b',0,.42)},
 flight(o={}){strip([[0,16.8],[0,7.6]],'#cfe0f0',.14);for(const m of[-1,1])patch([[m*.04,17.8],[m*.6,17.6],[m*.36,16.3]],'#1d3a6a');flag(-.66,15,o.fl);if(see(.66,.2)){const p=on(.66,14.9,1.04);dot(p[0],p[1],.56*s,.56*s,'#f4f6f6',1);dot(p[0],p[1],.36*s,.36*s,'#2468b8')}for(const m of[-1,1])strip([[m*.45,12],[m*1,12.2],[m*1,10.8],[m*.45,10.6]],'#8fb0d8',.1);belt('#1d3a64','#c9ced6',.45)}};
const PATH_SHORT=k=>k==='suit'||k==='lab'||k==='school'||k==='leather'||k==='glitter';
/* ======================= things in the hands =======================
   the boxes and round forms of item() are flattened to paper             */
let PR=null;const AZ=[];for(let i=0;i<14;i++)AZ.push([cos(i*PI/7),sin(i*PI/7)]);
const ZS=[-1,-.82,-.42,0,.42,.82,1];
function prim(x,y,z,w,d,h,col,mat=0,em=0,kh=2,kv=2,tp=0,pt=0,ro=0,ry=0){PR.push([x,y,z,w,d,h,col,mat,em,kh,kv,tp,pt,ro,ry])}
function primDraw(v,X){const[x,y,z,w,d,h,col,mat,em,kh,kv,tp,pt,ro,ry]=v,cy=cos(ry),sy=sin(ry),cp=cos(pt),sp=sin(pt),c1=cos(ro),s1=sin(ro);
 /* R = Rz(ry) Rx(pt) Ry(ro), as in the shader */
 const M=(a,b,c)=>{const a1=a*c1+c*s1,c2=-a*s1+c*c1,b2=b*cp-c2*sp,c3=b*sp+c2*cp;return X(x+a1*cy-b2*sy,y+a1*sy+b2*cy,z+c3)},k=s;
 const big=max(w,d,h)*k*R;if(big<1.1)return;const thin=w<h&&d<h?max(w,d):w<d&&h<d?max(w,h):max(d,h);
 if(thin*k*R<1.9){const e=h>=w&&h>=d?[M(0,0,-h/2),M(0,0,h/2)]:d>=w?[M(0,-d/2,0),M(0,d/2,0)]:[M(-w/2,0,0),M(w/2,0,0)];g.strokeStyle=em>.5?col:mixc(col,ln(col),.35);g.lineWidth=max(thin*k,LW*.9);g.beginPath();g.moveTo(e[0][0],e[0][1]);g.lineTo(e[1][0],e[1][1]);g.stroke();return}
 const c=em>.6?hi(col):col;
 if(kh>=6&&kv>=5){const A=[];for(const a of[-1,1])for(const b of[-1,1])for(const e of[-1,1])A.push([M(a*w/2*(1+tp*e),b*d/2*(1+tp*e),e*h/2),a,b,e]);const o=hull(A.map(p=>p[0].slice()));cel(ply(o),c,0);/* the three faces that are seen */
  const F=(i,sg)=>A.filter(p=>p[i]===sg).map(p=>p[0]),dp=L=>L.reduce((a,p)=>a+p[3]*.8-p[1]*.3,0);for(const i of[1,2,3]){const a=F(i,1),b=F(i,-1),L=dp(a)>dp(b)?a:b,o2=hull(L.map(p=>p.slice()));const m=L.reduce((a,p)=>a+p[1],0)/4-A.reduce((a,p)=>a+p[0][1],0)/8,n=L.reduce((a,p)=>a+p[0],0)/4-A.reduce((a,p)=>a+p[0][0],0)/8;g.fillStyle=m<-.25*max(.5,h*.2)?hi(c):n>.1?sh(c):c;const q2=ply(o2);g.fill(q2);g.strokeStyle=ln(col);g.lineWidth=LW*.8;g.stroke(q2)}return}
 const P=[];for(const t of ZS){let r=Math.pow(max(0,1-Math.pow(abs(t),kv)),1/kv);if(abs(t)===1)r=kv>4.5?.9:.12;r*=1+tp*t;for(const[a,b]of AZ){const e=2/kh,u=Math.sign(a)*Math.pow(abs(a),e),n=Math.sign(b)*Math.pow(abs(b),e);P.push(M(u*r*w/2,n*r*d/2,t*h/2))}}
 const o=rnd(hull(P));cel(o,c,em>.5?0:min(.55,thin*k*.2));
 if(mat===TRIM&&thin*k*R>6){const r=.99,u=[];for(let i=0;i<14;i++){const[a,b]=AZ[i];u.push(M(a*w/2*(1-tp*.7)*.95,b*d/2*(1-tp*.7)*.95,-h*.36))}const f=u.filter(p=>p[3]>=M(0,0,-h*.36)[3]).sort((a,b)=>a[0]-b[0]);if(f.length>2)line(f,G0,1.6)}}
function things(back){if(!q.it&&!q.extra)return;PR=[];const m=q.mir?-1:1,H=q.hand,I=m>0?[H[0],H[1]]:[H[1],H[0]],Rr=[I[0][0]*m,I[0][1],I[0][2]],Ll=[I[1][0]*m,I[1][1],I[1][2]];
 const ce=q.ce,cx=(a,b,c)=>ce(a*m,b,c)[0]*m,cy=(a,b,c)=>ce(a*m,b,c)[1],cz=(a,b,c)=>ce(a*m,b,c)[2];const e1=q.arm[m>0?0:1][1],e2=q.arm[m>0?1:0][1];EL=[[e1[0]*m,e1[1],e1[2]],[e2[0]*m,e2[1],e2[2]]];PX=prim;try{item(q.it,q.o,l,Rr,Ll,prim,null,q.t,q.ph,q.V,cx,cy,cz)}finally{PX=null;EL=null}
 const X=(x,y,z)=>pr(x*m,y,z);PR.sort((a,b)=>X(a[0],a[1],a[2])[3]-X(b[0],b[1],b[2])[3]);for(const v of PR)primDraw(v,X)}
/* long handles go under the fingers, flat things lie over them */
const UNDER={dombra:1,guitar:1,kobyz:1,staff:1,spear:1,flag:1,rifle:1,sword:1,pick:1,hammer:1,stick:1,brush:1,pen:1,umb:1,shovel:1,fork:1,torch:1,whip:1,ladle:1,lasso:1,bowA:1,mic:1,balloon:1,horn:1,lens:1,pan:1,shield:1,flower:1,lantern:1,bucket:1,case:1,mega:1};
/* ======================= the whole person ======================= */
function person(rec){q=rec;l=q.l;s=q.s;cr=cos(q.r);sr=sin(q.r);seat=q.seat;zp=q.pz*s-q.sd;rt=q.r+q.tw;ct=cos(q.tw);st=sin(q.tw);cl=cos(q.ln);sl=sin(q.ln);TR=l.fem?TRF:TRM;tw=(l.wide||1)*(l.bulk?1.26:1)*(l.kid?.92:1);
 const fem=l.fem,rb=l.robe,bk=l.bulk?1.3:1,lie=q.lie,k=l.kind,front=cos(rt)>0,it=q.it;
 g.lineJoin='round';g.lineCap='round';
 const HD=head();HD.back(front);
 if(l.cape&&front)cape();
 /* ---- arms: which of them are behind the trunk ---- */
 const cd=q.py*cr+q.px*sr,arms=[0,1].map(i=>{const[S,K2,E]=q.arm[i],d=v=>v[0]*sr+v[1]*cr-cd;return{i,d:d(K2)*.55+d(E)*.6+d(S)*.35,e:E}}).sort((a,b)=>a.d-b.d);
 const sleeve=a=>{const[S,K2,E]=q.arm[a.i],A=pr(...S),B=pr(...K2),C=pr(...E),c=l.sl,wa=(fem?.92:1.1)*s*bk*(l.kid?.85:1),wb=(l.long||l.coat?.94:.8)*s*bk*(fem?.9:1),wc=(l.long||l.coat?.9:.63)*s*bk*(fem?.9:1),bare=l.bare||k==='boxer';
  const grip=it||q.grip;if(!bare||!l.glove)hand(a.i,grip);
  const P2=bare?limb(A,B,C,1.16*s,.92*s,.6*s):limb(A,B,C,wa,wb,wc);cel(P2,c,.5);
  if(bare&&l.glove)hand(a.i,1);
  if(R>2.4&&!bare){const n=hyp(C[0]-B[0],C[1]-B[1])||1,ux=(C[0]-B[0])/n,uy=(C[1]-B[1])/n;/* crease at the elbow, cuff */line([[B[0]-uy*wb*.7,B[1]+ux*wb*.7],[B[0]+ux*.3,B[1]+uy*.3]],ln(c),.8);const tm=l.trim||l.coat&&k==='chapan';const cu=tm?(typeof l.trim==='string'?l.trim:G0):0,w=wc*1.02,p=(t,m)=>[C[0]-ux*t-uy*w*m,C[1]-uy*t+ux*w*m];if(n>1.2){if(cu)cel(ply([p(1.05,1),p(.15,1),p(.15,-1),p(1.05,-1)]),cu,.2);else line([p(.45,1),p(.45,-1)],ln(c),.8)}}
  if(k==='epaul'||k==='mil'&&R>2.6){const t=[A[0],A[1]-.25];shape([[t[0]-.9*s,t[1]+.35*s],[t[0],t[1]-.75*s],[t[0]+.9*s,t[1]+.35*s]],k==='mil'?mixc(rb,'#c0343a',.25):'#eebb45',.1)}};
 /* an arm that goes behind the body still starts from the shoulder in front */
 const shoulder=a=>{const[S,K2]=q.arm[a.i],A=pr(...S),B=pr(...K2),M=t=>[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t],w=(fem?.92:1.1)*s*bk*(l.kid?.85:1),o=limb(A,M(.3),M(.62),w,w*.96,w*.9);g.fillStyle=l.sl;g.fill(o);g.save();const z=new Path2D();z.rect(-99,-99,198,198);z.addPath(q.tp);g.clip(z,'evenodd');g.strokeStyle=ln(l.sl);g.lineWidth=LW;g.stroke(o);g.restore();if(k==='epaul'||k==='mil'&&R>2.6){const t=[A[0],A[1]-.25];shape([[t[0]-.9*s,t[1]+.35*s],[t[0],t[1]-.75*s],[t[0]+.9*s,t[1]+.35*s]],k==='mil'?mixc(rb,'#c0343a',.25):'#eebb45',.1)}};
 const back=arms.filter(a=>a.d<-.35),fr=arms.filter(a=>a.d>=-.35);
 const itemBack=it&&(cos(q.r)<-.05&&!(it==='bag'));
 if(itemBack)things();
 for(const a of back)sleeve(a);
 /* ---- legs ---- */
 const pn=l.tights||(l.bare?l.skin:l.long?dk(rb):l.pn),ord=[0,1].sort((a,b)=>{const d=i=>{const j=q.leg[i];return(j[1][0]+j[2][0])*sr+(j[1][1]+j[2][1])*cr};return d(a)-d(b)}),hiB=!l.bare&&!l.tights&&(l.coat||l.long||k==='mil'||k==='armor'||k==='epaul'||k==='scales'||k==='sheep');
 const ride=q.pose==='ride',draw=i=>{const j=q.leg[i],A=pr(...j[0]),B=pr(...j[1]),C=pr(...j[2]),w=s*bk*(fem?.94:1)*(l.kid?.85:1);if(!hiB||1)shoe(i,l.bt,hiB);const c=l.bare&&!l.tights?l.skin:pn;
  if(hiB){const t=.52,m=[C[0]+(B[0]-C[0])*t,C[1]+(B[1]-C[1])*t];cel(limb(A,B,m,1.55*w,1.3*w,1.18*w),c,.5);shoeTop(i,l.bt,w)}else{cel(limb(A,B,[C[0],C[1]+.1],(l.bare?1.4:1.55)*w,(l.bare?1.08:1.24)*w,(l.bare?.72:1.06)*w),c,.5);if(R>2.6&&!l.bare)line([[B[0]-.9*w,B[1]+.2],[B[0]+.5*w,B[1]+.35]],ln(c),.7)}};
 const shoeTop=(i,c,w)=>{const j=q.leg[i],B=pr(...j[1]),C=pr(...j[2]),t=.56,m=[C[0]+(B[0]-C[0])*t,C[1]+(B[1]-C[1])*t],v=[C[0]+(B[0]-C[0])*.25,C[1]+(B[1]-C[1])*.25];cel(limb(m,v,[C[0],C[1]+.4],1.32*w,1.12*w,.96*w,0),c,.45)};
 const longSit=l.long&&seat;
 if(!(longSit&&!ride&&q.pz<4))for(const i of ord){if(ride&&i===ord[0])continue;draw(i)}
 /* ---- lower clothes ---- */
 const tm=l.trim||l.coat&&k==='chapan'||k==='chapan'||k==='robe'&&l.trim,tc=typeof l.trim==='string'?l.trim:k==='vest'||k==='dress'?(l.fo.ac||G0):G0;
 let hem=null;
 if(l.long||l.coat&&!l.bare){
  if(seat){const fl=q.pz<4.9,o=lap(fl?2.5:l.long?2.1:1.75,l.long?(fl?.75:.92):fl?.3:.12);cel(o,rb,.7);if(R>2.2){const a=pr(...q.leg[0][1]),b=pr(...q.leg[1][1]),w=TC(0,1.6,9.2),m=[(a[0]+b[0])/2,(a[1]+b[1])/2+1.2];if(front){line([w,[(w[0]+m[0])/2+.2,(w[1]+m[1])/2],m],tm?tc:ln(rb),tm?1.9:1);for(const[p,e]of[[a,1],[b,-1]])line([[w[0]+(p[0]-w[0])*.3,w[1]+.3],[(w[0]+p[0])/2+(p[0]-w[0])*.1,(w[1]+p[1])/2+.5]],sh(rb),1.1)}}}
  else if(!lie){hem=skirt(l.long?1.5:q.pz*(k==='lab'?.50:k==='sheep'?.46:.40),1.02,l.long?1.35:.95);cel(hem.p,rb,.8);if(R>2){const F2=hem.f;if(R>2.4)for(const a of[-.9,.75,-2.2,2.3,1.5])if(see(a,.15))line([F2(a,.25),F2(a*1.02,.62),F2(a*1.05,.95)],sh(rb),1.2);
    const arc=(k2,c,w)=>{const p=[];for(let i=0;i<=8;i++)p.push(F2(rt-1.5+i*.375,k2));line(p,c,w)};if(tm||k==='vest'||k==='dress'){arc(.95,tc,2);if(l.long)arc(.86,tc,.8);if(R>3)for(const a of[-.8,0,.8,1.6,2.4,-1.6,-2.4,PI])if(see(a,.35)){const p=F2(a,.78);orn(p[0],p[1],.55*s,tc)}}
    if(see(0,.05)){if(k==='vest')for(const m of[-1,1])line([F2(m*.5,0),F2(m*.62,.5),F2(m*.66,.96)],tc,1.3);else if(tm)for(const m of[-.09,.09])line([F2(m,0),F2(m,.5),F2(m*1.3,.95)],tc,1.7);else if(k!=='dress')line([F2(0,0),F2(.03,.5),F2(.05,.97)],ln(rb),1)}}}
  else{const a=pr(...q.leg[0][1]),b=pr(...q.leg[1][1]),p=TC(0,0,9.2);cel(balls([[p[0],p[1],2.6*s],[a[0],a[1],1.9*s],[b[0],b[1],1.9*s]]),rb,.6)}}
 else if(l.bare){const c=l.shorts||'#24407a',L=[];for(const j of q.leg){const A=pr(...j[0]),B=pr(...j[1]),m=l.tights?.3:.62;L.push(limb(A,[A[0]+(B[0]-A[0])*m*.5,A[1]+(B[1]-A[1])*m*.5],[A[0]+(B[0]-A[0])*m,A[1]+(B[1]-A[1])*m],1.7*s,1.75*s,1.8*s))}celU(L,l.tights||c,.5)}
 else if(l.skirtc){const h=skirt(q.pz*.62,1.05,.7);cel(h.p,l.skirtc,.6)}
 else if(fem&&!seat&&!l.short&&k!=='mil'&&k!=='armor'&&k!=='sokol'&&k!=='flight'&&k!=='eva'){/* trousers stay */}
 /* ---- trunk ---- */
 const c0=l.long||l.coat||seat?8.2:PATH_SHORT(k)?7.4:8;q.tp=trunk(c0);
 if(l.bare){cel(q.tp,l.skin,.7)}else cel(q.tp,k==='vest'&&l.sl!==rb&&0?l.sl:k==='vest'||k==='armor'||k==='scales'?(q.bc||rb):rb,.7);
 if(l.bare&&!seat){belt(l.tights?'#3a2418':G0,0,.34,8.9)}
 if(k&&WEAR[k]&&R>=1.35)WEAR[k](q.bo||{});
 if(front)for(const a of back)shoulder(a);
 if(l.bulk)pack();
 if(l.cape&&!front)cape();
 if(it==='bag'&&!front){const p=TC(0,-2.9,14);shape([[p[0]-2.2*s,p[1]-2.6*s],[p[0]+2.2*s,p[1]-2.6*s],[p[0]+2.5*s,p[1]+2.4*s],[p[0]-2.5*s,p[1]+2.4*s]],q.o.ic||'#2f6fb8',.6);line([[p[0]-2*s,p[1]-.4*s],[p[0]+2*s,p[1]-.4*s]],ln(q.o.ic||'#2f6fb8'))}else if(it==='bag'){for(const m of[-1,1])strip([[m*.75,17],[m*.85,14],[m*1.1,11.6]],q.o.ic||'#2f6fb8',.5)}
 /* ---- front arms, head, things ---- */
 const hiA=a=>a.e[2]>q.arm[a.i][0][2]-1.6&&a.d>-.1,low=fr.filter(a=>!hiA(a)),hig=fr.filter(hiA),held=it&&!itemBack&&it!=='bag';
 const two=it==='dombra'||it==='kobyz'||UNDER[it];
 if(held&&two&&!hig.length)things();
 for(const a of low)sleeve(a);
 if(held&&!two&&!hig.length)things();
 HD.front();
 if(held&&two&&hig.length)things();
 for(const a of hig)sleeve(a);
 if(held&&!two&&hig.length)things();
 return HD.top}
function cape(){const c=l.cape,sw=[.1,.3,.5,.3,0,-.1][floor(q.t*3+q.n)%6]*.8+q.mv*.9,t=[on(rt-1.45,16.6,1.15),on(rt+1.45,16.6,1.15)],b=TC(0,-2.8,3),w=4.1*s;if(cos(rt)<0){shape([[t[0][0],t[0][1]],[t[1][0],t[1][1]],[b[0]+w*.9+sw,b[1]-3],[b[0]+w+sw,b[1]+1.2],[b[0]+w*.3+sw,b[1]+1.7],[b[0]-w*.4+sw,b[1]+1.2],[b[0]-w+sw,b[1]+1.4],[b[0]-w*.9,b[1]-3]],c,.9);for(const m of[-.45,.1,.55])line([[b[0]+w*m*.6,t[0][1]+2*s],[b[0]+w*m+sw,b[1]]],sh(c),1.3);const p=on(rt,13.6,1.2);orn(p[0],p[1]+.5,1.3*s,G0)}
 else shape([[t[0][0]-.4,t[0][1]],[t[1][0]+.4,t[1][1]],[b[0]+w*1.02+sw,b[1]-3],[b[0]+w*1.1+sw,b[1]+1],[b[0]+sw,b[1]+.6],[b[0]-w*1.1+sw,b[1]+1],[b[0]-w*1.02,b[1]-3]],sh(c),.5)}
/* the back pack of a space suit */
function pack(){if(cos(rt)>.2)return;const p=TC(0,-3,14);shape([[p[0]-2.6*s,p[1]-3.4*s,1],[p[0]+2.6*s,p[1]-3.4*s,1],[p[0]+2.7*s,p[1]+3.6*s,1],[p[0]-2.7*s,p[1]+3.6*s,1]],'#d8dee4',.7);line([[p[0]-2*s,p[1]-.5*s],[p[0]+2*s,p[1]-.5*s]],'#8a929a');g.fillStyle='#8a929a';g.fillRect(p[0]-1.4*s,p[1]-2.6*s,2.8*s,1.3*s)}
/*HEAD*/
/*BEAST*/
/*BUST*/
/* loose forms: a bird, a vessel in the air */
function generic(rec){q=rec;s=q.s;cr=cos(q.r);sr=sin(q.r);seat=0;zp=0;PR=[];g.lineJoin=g.lineCap='round';PX=prim;try{q.gen()}finally{PX=null}PR.sort((a,b)=>pr(a[0],a[1],a[2])[3]-pr(b[0],b[1],b[2])[3]);for(const v of PR)primDraw(v,pr);return null}
return{bust:bustOf,headAt:r=>{q=r;s=r.s;cr=cos(r.r);sr=sin(r.r);return pr(...r.hc)},person,beast:beastP,generic,cel,celU,shape,flat,line,dot,hull,rnd,balls,limb,orn,spl,ply,sh,dk,hi,ln,mixc,primDraw,
 set:(c,r)=>{g=c;R=r;LW=max(.11,.95/r)},scale:v=>{s=v},get R(){return R},get LW(){return LW},set LW(v){LW=v}}})();
