'use strict';
/* ======================= сурет салу құралы ======================= */
const {sin,cos,PI,max,min,abs,hypot,floor}=Math;
const RES=1.6,LB=.72,SW=900,SH=790,OX=362,OY=205,C=.866,VC=.5795,FS=1.25,FR=60;
const U=(x,y)=>OX+(x-y)*C,V=(x,y,z=0)=>OY+(x+y)*VC-z;
const RED='#b0484c',INK='#2c2226';
let G,ST=3,F=0,LW=LB;            /* бет, кезең, кадр, сызық қалыңдығы */
let sd=1;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
const HEX={},hx=c=>HEX[c]||(HEX[c]=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)));
const SHD={};
/* k<0 қараңғы (сәл суық), k>0 ашық (сәл жылы) */
function sh(c,k){const id=c+k;if(SHD[id])return SHD[id];const[r,g,b]=hx(c),t=k<0?[r*(1+k*1.02),g*(1+k*1.08),b*(1+k*.9)]:[r+(255-r)*k,g+(252-g)*k,b+(244-b)*k*.9];return SHD[id]='#'+t.map(v=>max(0,min(255,Math.round(v))).toString(16).padStart(2,'0')).join('')}
const mix=(a,b,k)=>{const p=hx(a),q=hx(b);return'#'+p.map((v,i)=>Math.round(v+(q[i]-v)*k).toString(16).padStart(2,'0')).join('')};
const ln=c=>sh(c,-.52);
/* нүктелер арқылы өтетін иілген сызық; үшінші мән 1 болса, бұрыш сүйір */
function trace(p,cl){const n=p.length,g=i=>p[cl?(i+n)%n:max(0,min(n-1,i))];G.beginPath();G.moveTo(p[0][0],p[0][1]);
 for(let i=0;i<(cl?n:n-1);i++){const A=g(i-1),B=g(i),D=g(i+1),E=g(i+2),k=.17;
  G.bezierCurveTo(B[2]?B[0]:B[0]+(D[0]-A[0])*k,B[2]?B[1]:B[1]+(D[1]-A[1])*k,D[2]?D[0]:D[0]-(E[0]-B[0])*k,D[2]?D[1]:D[1]-(E[1]-B[1])*k,D[0],D[1])}
 if(cl)G.closePath()}
const jit=p=>p.map(q=>[q[0]+(rnd()-.5)*1.5,q[1]+(rnd()-.5)*1.5,q[2]]);
function rough(p,cl){G.strokeStyle=RED;G.lineWidth=LW;G.globalAlpha=.62;trace(jit(p),cl);G.stroke();G.globalAlpha=.42;trace(jit(p),cl);G.stroke();G.globalAlpha=1}
/* жабық пішін: бояу, көлеңке, жарық, контур */
function S(p,c,o={}){
 if(ST<2){trace(p,1);G.fillStyle='#ffffff';G.globalAlpha=ST?1:.8;G.fill();G.globalAlpha=1;if(o.l===0)return;if(!ST)rough(p,1);else{trace(p,1);G.strokeStyle=sh(c,-.42);G.lineWidth=o.w||LW;G.stroke()}return}
 trace(p,1);G.fillStyle=c;G.fill();
 if(o.pat||ST>2&&(o.sh||o.hi)){G.save();G.clip();if(o.pat)o.pat();if(ST>2){for(const q of o.sh||[]){trace(q,1);G.fillStyle=o.pat?'rgba(40,20,50,.2)':sh(c,-.19);G.fill()}for(const q of o.hi||[]){trace(q,1);G.fillStyle=o.pat?'rgba(255,250,230,.25)':sh(c,.24);G.fill()}}G.restore();trace(p,1)}
 if(o.l!==0){G.strokeStyle=o.l||ln(c);G.lineWidth=o.w||LW;G.stroke()}}
/* ашық сызық */
function L(p,c,w=1){if(!ST){if(w<3)rough(p,0);else{G.strokeStyle=RED;G.globalAlpha=.25;G.lineWidth=w*LW;trace(p,0);G.stroke();G.globalAlpha=1}return}trace(p,0);G.strokeStyle=c;G.lineWidth=w*LW;G.stroke()}
/* сопақ: көз, моншақ, тамшы */
function D(x,y,a,b,c,l,r=0){G.beginPath();G.ellipse(x,y,a,b,r,0,7);if(ST<2){if(c==='#ffffff')return;if(max(a,b)<1.5){G.fillStyle=ST?c:RED;G.fill();return}G.strokeStyle=ST?sh(c,-.3):RED;G.lineWidth=LW*.8;G.stroke();return}G.fillStyle=c;G.fill();if(l){G.strokeStyle=l===1?ln(c):l;G.lineWidth=LW;G.stroke()}}
/* тек дайын кезеңде көрінетін нәрсе: бу, жарық */
const fxOn=()=>ST>2;
/* негізгі кадрлар: [[кадр, мән], …], цикл 60 кадр; кілттер таймлайнға жазылады */
const KEYS={};let CUR='';
function K(k){if(CUR)for(const q of k)KEYS[CUR].add(q[0]%FR);const n=k.length;let i=n-1;for(let j=0;j<n&&k[j][0]<=F;j++)i=j;const A=k[i],B=k[(i+1)%n];let s=B[0]-A[0],u=F-A[0];if(s<=0)s+=FR;if(u<0)u+=FR;u=min(1,u/s);u=u*u*(3-2*u);return Array.isArray(A[1])?A[1].map((v,j)=>v+(B[1][j]-v)*u):A[1]+(B[1]-A[1])*u}
const W=(n=1,p=0)=>sin(F/FR*2*PI*n+p),IN=(a,b)=>F>=a&&F<=b;
const pt=(x,y,q)=>q[2]?[x,y,1]:[x,y];
const lean=(p,l,b=0)=>p.map(q=>pt(q[0]+l*max(0,(-q[1]-14)/66),q[1]+b*min(1,max(0,(-q[1]-10)/40)),q));
/* ======================= дене бөліктері ======================= */
function ik(sx,sy,hx,hy,a,b,d){let x=hx-sx,y=hy-sy,l=hypot(x,y)||1;const m=a+b-.6;if(l>m){x*=m/l;y*=m/l;l=m}if(l<abs(a-b)+1)l=abs(a-b)+1;const A=Math.atan2(y,x),B=Math.acos(max(-1,min(1,(a*a+l*l-b*b)/(2*a*l))));return[sx+cos(A+d*B)*a,sy+sin(A+d*B)*a,sx+x,sy+y]}
const HAND={
 open:k=>{S([[-.5,-2.5],[3.5,-3],[8.4,-2.6],[9,-1.2],[6,-.4],[8.6,.6],[8,2],[5,2],[2.5,3],[-.5,2.4]],k);S([[1.5,-2.6],[4,-5.6],[5.6,-5],[4.4,-2.4]],k);L([[4.5,-1.2],[7.6,-1]],ln(k),.8)},
 fist:k=>{S([[-.5,-2.5],[2.5,-3.5],[5.6,-2.6],[6.4,0],[5.4,2.8],[2.4,3.2],[-.5,2.4]],k);L([[3.4,-1.5],[6,-1.2]],sh(k,-.36),.8);L([[3.4,.4],[6,.6]],sh(k,-.36),.8)},
 point:k=>{S([[3,-2.8],[10.4,-2.6],[11,-1.4],[10.2,-.6],[3,-.2]],k);HAND.fist(k)},
 flat:k=>{S([[-.5,-2.3],[3,-2.6],[8.6,-1.4],[9.2,.2],[6,1.8],[2,2.6],[-.5,2.3]],k)}};
/* жең: иық, шынтақ, білек; ұшында қол */
function arm(sx,sy,hx,hy,o){const a=o.a||20,b=o.b||20,[ex,ey,x,y]=ik(sx,sy,hx,hy,a,b,o.d||1),w0=o.w0||6.4,w1=o.w1||5.6,w2=o.w2||5;
 const n=(p,q)=>{const l=hypot(q[0]-p[0],q[1]-p[1])||1;return[-(q[1]-p[1])/l,(q[0]-p[0])/l]},s=[sx,sy],e=[ex,ey],h=[x,y],A=n(s,e),B=n(e,h),M=[(A[0]+B[0])/2,(A[1]+B[1])/2],ml=hypot(M[0],M[1])||1;M[0]/=ml;M[1]/=ml;
 const q=(p,v,w)=>[p[0]+v[0]*w,p[1]+v[1]*w],ang=Math.atan2(y-ey,x-ex);
 const hand=()=>{if(!o.h)return;G.save();G.translate(x,y);G.rotate(ang+(o.hr||0));G.scale(1,o.hf?-1:1);(HAND[o.h]||o.h)(o.k);G.restore()};
 if(!o.over)hand();
 const c=o.c,out=[q(s,A,w0),q(e,M,w1),q([...h,1],B,w2).concat(1),q(h,B,-w2).concat(1),q(e,M,-w1),q(s,A,-w0)];
 S(out,c,{pat:o.pat,sh:[[q(s,A,w0*1.3),q(e,M,w1*1.3),q(h,B,w2*1.3),q(h,B,w2*.25),q(e,M,w1*.3),q(s,A,w0*.35)]]});
 L([q(e,M,-w1*.5),q(e,A,w1*.35)],ln(c),.8);L([q([ex+(x-ex)*.16,ey+(y-ey)*.16],B,-w1*.55),q([ex+(x-ex)*.1,ey+(y-ey)*.1],B,w1*.1)],ln(c),.7);
 if(o.cuff)S([q([ex+(x-ex)*.84,ey+(y-ey)*.84],B,w2+.5).concat(1),q(h,B,w2+.9).concat(1),q(h,B,-w2-.9).concat(1),q([ex+(x-ex)*.84,ey+(y-ey)*.84],B,-w2-.5).concat(1)],o.cuff);
 if(o.over)hand();return[x,y,ang]}
/* бас: оңға қараған үштен екі бұрыш, q бетті бұрады */
function eye(x,y,r,o){const d=o.lash||INK;if(o.bl){L([[x-r,y-.1],[x,y+.9],[x+r,y-.1]],d,1.1);return}if(o.sq){L([[x-r,y+.5],[x,y-.9],[x+r,y+.5]],d,1.2);return}
 D(x,y,r,2.15,'#ffffff');D(x+(o.lx||0)*.95,y+.1+(o.ly||0)*.75,min(1.1,r*.66),1.35,o.ic||'#3a2418');L([[x-r-.1,y-.8],[x-.1,y-2.2],[x+r+.2,y-.9]],d,o.fem?1.25:.85);if(o.fem)L([[x-r-.2,y-.4],[x-r-1.4,y-1.6]],d,1)}
const FACE=[[-7.6,-8.5],[0,-12],[7.2,-9],[8.9,-3.4],[8.9,2],[7,7.8],[3.4,11.2],[-1.6,10.4],[-6.2,5.6],[-8.4,-1]];
function face(o){const k=o.k,q=o.q||0,a=o.w||1,j=o.jaw||1;
 if(o.ear!==0)S([[-6,-3],[-9.2,-3.6],[-9.9,.6],[-7,4.4]],k,{sh:[[[-8.4,-1.6],[-6,-1],[-6.4,3]]]});
 S(FACE.map(p=>[p[0]*a*(p[1]>5?j:1)+(p[1]>5?(1-j)*1.6:0),p[1]*(o.hh||1)]),k,{sh:[[[-13,-14],[-5,-14],[-5.4,-2],[-3.6,4.6],[1,8.6],[7,8.4],[6,14],[-13,14]],[[-12,-14],[12,-14],[11,-6.2],[2,-7.4],[-12,-6]]]});
 if(o.rosy&&ST>1){G.globalAlpha=.26;D(-1.6+q,4,2.5,1.6,'#e0604e');D(7.2+q*.6,3.8,1.2,1.5,'#e0604e');G.globalAlpha=1}
 if(o.old){L([[-4.6,1.4],[-3,2.3],[-1.4,2.4]],sh(k,-.28),.8);L([[3.4,4],[2.4,6]],sh(k,-.34),.8);L([[-1,-6.4],[3,-6.9],[7,-6.4]],sh(k,-.3),.8)}
 const e={...o};eye(1.7+q,-.5,2.3,e);eye(6.5+q*.7,-.5,1.65,e);
 const b=o.by||0,ba=o.ba||0,bw=o.bw||1.6;L([[-1.4+q,-4.1-b+ba*.4],[1.4+q,-5.3-b],[3.8+q,-4.5-b-ba*.5]],o.hc,bw);L([[5.6+q*.7,-4.6-b-ba*.5],[7+q*.7,-5.2-b],[8.5+q*.5,-4.3-b+ba*.4]],o.hc,bw);
 const n=o.n||1;if(ST>1)S([[5+q,-1.6],[6.6+q+1.6*n,2.4],[7+q,3.9],[4.2+q,3.6]],k,{l:0});L([[5.9+q+.6*n,.7],[6.2+q+2*n,2.5],[6.6+q,3.8],[4.6+q,3.7]],sh(k,-.45),1);
 const m=o.m||0,mx=4.8+q,my=6.8;
 if(m===0)L([[mx-2.6,my],[mx,my+.4],[mx+2.4,my-.1]],o.lip||sh(k,-.5),o.lip?1.35:1.1);
 else if(m===1)L([[mx-3,my-.9],[mx,my+.8],[mx+2.8,my-1]],o.lip||sh(k,-.5),o.lip?1.35:1.2);
 else if(m===2)S([[mx-3,my-1],[mx,my-.6],[mx+3,my-1.1],[mx+1.6,my+2.2],[mx-1.4,my+2.2]],'#7a2428',{hi:[[[mx-3,my-1.6],[mx+3,my-1.6],[mx+2.4,my+.1],[mx-2.4,my+.2]]]});
 else if(m===3)S([[mx-3.6,my-1.3],[mx,my-.3],[mx+3.4,my-1.5],[mx+2,my+1.9],[mx-2,my+2]],'#fffaf0',{l:'#6a2a28'});
 else if(m===4)L([[mx-2.8,my+.9],[mx-.8,my-.5],[mx+.8,my+.6],[mx+2.6,my-.3]],sh(k,-.5),1.2)}
const at=(x,y,f,fn,z=0,sd=1)=>{G.save();G.translate(U(x,y),V(x,y,z));if(ST>1&&sd){G.fillStyle='rgba(60,46,40,.2)';G.beginPath();G.ellipse(0,1,24,10,0,0,7);G.fill()}G.scale(f*FS,FS);LW=LB/FS;G.lineCap=G.lineJoin='round';fn();G.restore();LW=LB};
const turn=(x,y,r,fn)=>{G.save();G.translate(x,y);G.rotate(r);fn();G.restore()};
/* ======================= жазықтықтар ======================= */
const onR=(x,y,z,fn)=>{G.save();G.transform(C,VC,0,1,U(x,y),V(x,y,z));fn();G.restore()};
const onL=(x,y,z,fn)=>{G.save();G.transform(C,-VC,0,1,U(x,y),V(x,y,z));fn();G.restore()};
const onF=(x,y,z,fn)=>{G.save();G.transform(C,VC,-C,VC,U(x,y),V(x,y,z));fn();G.restore()};
const R=(x,y,w,h,c,l,lw=1)=>{if(c){G.fillStyle=c;G.fillRect(x,y,w,h)}if(l){G.strokeStyle=l;G.lineWidth=lw*.8;G.strokeRect(x,y,w,h)}};
function box(x,y,z,w,d,h,c,o={}){const l=o.l||ln(c);onR(x,y+d,z,()=>R(0,-h,w,h,o.a||sh(c,-.04),l));onL(x+w,y+d,z,()=>R(0,-h,d,h,o.b||sh(c,-.2),l));onF(x,y,z+h,()=>R(0,0,w,d,o.t||sh(c,.16),l))}
/* бөлменің алдыңғы жиегі: жеке бетте қалың әрі ою-өрнекті, әлемде жұқа */
function rim(a,b,fa,fb){onR(0,RD,0,()=>RIM>20?fa():R(0,0,RW,RIM,a,ln(a)));onL(RW,RD,0,()=>RIM>20?fb():R(0,0,RD,RIM,b,ln(b)))}
/* қошқармүйіз */
function horn(x,y,s,c,w=s*.3){G.save();G.translate(x,y);G.strokeStyle=c;G.lineWidth=w;G.lineCap='round';for(const m of[-1,1]){G.beginPath();G.moveTo(0,s);G.bezierCurveTo(0,-s*.3,m*s*.3,-s*1.05,m*s*.9,-s*.9);G.bezierCurveTo(m*s*1.45,-s*.7,m*s*1.35,s*.1,m*s*.85,s*.02);G.bezierCurveTo(m*s*.6,-s*.05,m*s*.66,-s*.35,m*s*.86,-s*.4);G.stroke()}G.restore()}
const diam=(x,y,a,b,c)=>{G.fillStyle=c;G.beginPath();G.moveTo(x,y-b);G.lineTo(x+a,y);G.lineTo(x,y+b);G.lineTo(x-a,y);G.fill()};
/* ======================= бас киім мен сақал ======================= */
const fur=(p,c)=>{S(p,c);if(ST<2)return;const n=p.length;for(let i=0;i<n;i++){const a=p[i],b=p[(i+1)%n];for(let j=0;j<3;j++){const k=(j+.5)/3,x=a[0]+(b[0]-a[0])*k,y=a[1]+(b[1]-a[1])*k;L([[x,y],[x*.86+(i%2)*.8,y+1.8]],sh(c,j%2?-.3:.3),.9)}}};
const beard=(c,len,s=0,w=1)=>{S([[-6.6,1],[-4,4.6],[-.4,7.6],[2.8,9.6],[6.6,9.2],[8.8,4.4],[9.4*w,8.6],[7.4*w+s*.5,9+len*.5],[3+s,10+len],[-2*w+s*.5,8+len*.6],[-6*w,7]],c,{sh:[[[-9,0],[-4,5],[-1,10],[0+s,12+len],[-12,12+len]]],hi:[[[5,10],[7,9.6],[5.4+s*.5,9+len*.6],[3.8+s*.5,8+len*.6]]]});for(const x of[-2,1.6,5])L([[x,9.8],[x*.9+s*.6,9+len*.72]],ln(c),.7)};
const mous=(c,q=0,w=1)=>S([[5+q,4.5],[8.9+q*.6,5.4],[9.2+q*.6,7.3*w],[6.4+q,6.3],[3.4+q,6.5],[0+q,8.4*w],[-.6+q,7],[1.6+q,5]],c);
function turban(c,s=1,j){const q=p=>p.map(v=>[v[0]*s,-7+(v[1]+7)*s]);S(q([[-10,-5.4],[-12.4,-11],[-9.4,-18],[-1,-22],[8,-19.6],[12,-13],[10.8,-5.8],[1,-8.4]]),c,{sh:[q([[-14,-4],[-14,-20],[-6,-22],[-6.6,-12],[-4,-5]])]});for(const p of[[[-11.6,-9],[-2,-12],[11.6,-9.6]],[[-11.6,-13.6],[-1,-16],[11.4,-13.6]],[[-8.6,-18.2],[1,-18.6],[8.6,-18]],[[-3,-21.4],[4,-15],[9.6,-7.4]]])L(q(p),ln(c),.8);if(j)D(6*s,-7-5.4*s,1.9,2.3,j,1)}
const boot=(x,y,c,o=0)=>{S([[x-4.4,y-12,1],[x+4,y-12,1],[x+4.6,y-4],[x+9,y-2.6],[x+11.6+(o?1.5:0),y-(o?5:.4)],[x+10,y+1.6],[x-4,y+1.8],[x-5,y-3]],c,{sh:[[[x-6,y-13],[x-1.6,y-13],[x-1.4,y+3],[x-6,y+3]]]});L([[x-4.6,y+1.6],[x+10,y+1.6]],INK,1.1)};
/* шапан */
function chapan(c,T,o={}){const w=o.w||1,X=p=>T(p.map(v=>[v[0]*w,v[1],v[2]])),b=o.belly||0;
 S(X([[-5,-86],[-12,-82.6],[-15.4,-74],[-14,-52],[-16,-30],[-19,-6],[-8,-2.6],[4,-2],[18,-6],[15+b*.4,-28],[13.4+b,-50],[14.4+b*.4,-72],[11,-82.6],[5,-86]]),c,{pat:o.pat&&(()=>o.pat(X)),sh:[X([[-22,-90],[-10,-85],[-9,-52],[-10.6,-28],[-12,0],[-24,0]]),X([[-3,-45],[1,-44],[-1,-24],[-3,0],[-7,0],[-4,-24]]),X([[10+b*.6,-45],[12+b*.6,-45],[13,-22],[14,0],[10,0]])],hi:[X([[7,-80],[10.6,-79],[10+b*.6,-58],[7.4+b*.6,-58]])]});
 if(o.a){L(X([[-18.4,-9],[-8,-5.6],[4,-5],[17.4,-9]]),o.a,2.3);L(X([[2.4,-85],[6.6,-72],[7.4+b*.5,-52],[7.4+b*.3,-28],[9.4,-5]]),o.a,2.3)}else L(X([[2.4,-85],[6.6,-72],[7.4+b*.5,-52],[7.4+b*.3,-28],[9.4,-4]]),ln(c),1);
 if(o.shirt)S(X([[-2,-87,1],[6,-86,1],[6.2,-73,1]]),o.shirt);
 if(o.belt){S(X([[-14.2,-54,1],[0,-51],[13.5+b,-54.4,1],[13.6+b,-49,1],[0,-45.6],[-14.5,-48.6,1]]),o.belt);if(ST>1)for(const x of[-9,-3,10+b*.5])D(x*w,-50+abs(x)*-.12,1.3,1.3,'#f0cf7a');S(X([[3,-53],[9,-53.6],[9,-46.6],[3,-46]]),'#e2b65a')}}
const hide=(y,fn)=>{G.save();G.beginPath();G.rect(-90,-200,180,200+y);G.clip();fn();G.restore()};
