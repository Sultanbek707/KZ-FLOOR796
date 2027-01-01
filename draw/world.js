/* ======================= әлемге арналған бөлік =======================
   негізгі сайт осы арқылы салынған бөлмені кез келген кадрда сұрап алады */
RIM=6;
/* қабатты шетінен қиып, кішірейтілген көшірмелерімен сақтау: телефонда жад аз кетеді */
const TIER=[.2,.4,.8,1.6];
function trim(c){const q=10,w=Math.ceil(c.width/q),h=Math.ceil(c.height/q),s=document.createElement('canvas');s.width=w;s.height=h;const g=s.getContext('2d',{willReadFrequently:true});g.imageSmoothingQuality='high';g.drawImage(c,0,0,w,h);const a=g.getImageData(0,0,w,h).data;let x0=w,y0=h,x1=-1,y1=-1;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(a[(y*w+x)*4+3]){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
 if(x1<0)return{c,x:0,y:0,w:SW,h:SH,m:{}};x0=max(0,x0-1)*q;y0=max(0,y0-1)*q;x1=min(c.width,(x1+2)*q);y1=min(c.height,(y1+2)*q);const o=document.createElement('canvas');o.width=x1-x0;o.height=y1-y0;o.getContext('2d').drawImage(c,-x0,-y0);c.width=c.height=1;return{c:o,x:x0/RES,y:y0/RES,w:(x1-x0)/RES,h:(y1-y0)/RES,m:{}}}
function mip(l,r){if(r>=RES*.9)return l.c;if(l.m[r])return l.m[r];const c=document.createElement('canvas');c.width=Math.ceil(l.w*r);c.height=Math.ceil(l.h*r);const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(mip(l,r*2),0,0,c.width,c.height);return l.m[r]=c}
function ready(id){const b=pickB(id);if(!b.tr){b.tr={};for(const k in b.lay){b.tr[k]=trim(b.lay[k]);b.lay[k]=null}}return b}
/* бір кадр: g бетіне r дәлдігімен */
function frameTo(g,id,f,r){const b=ready(id);G=g;F=f;ST=3;G.setTransform(1,0,0,1,0,0);G.globalAlpha=1;G.clearRect(0,0,g.canvas.width,g.canvas.height);G.scale(r,r);for(const o of b.ord){if(o[0]==='#'){const l=b.tr[o.slice(1)];G.drawImage(mip(l,r),l.x,l.y,l.w,l.h);continue}if(o[0]==='~'){b.an[o.slice(1)]();continue}const[q,two]=o.split(':');sd=F*97+q.length*31+7;put(BY[q],two)}}
/* бастың орны: портретті дәл қию үшін бір рет өлшенеді */
let HEADP=null;const ph0=ph;ph=function(id,e){if(HEADP){const m=G.getTransform();HEADP.push([m.e,m.f,hypot(m.a,m.b)])}return ph0(id,e)};
const HC={};function headOf(c){if(HC[c.id])return HC[c.id];const t=document.createElement('canvas').getContext('2d'),g=G,f=F,s=ST;t.canvas.width=t.canvas.height=4;G=t;F=c.pf||0;ST=3;HEADP=[];pickB(c.blk,1);put(c);G=g;F=f;ST=s;const h=HEADP[0]||[U(c.x,c.y),V(c.x,c.y)-100,1];HEADP=null;return HC[c.id]=h}
/* кейіпкердің жақыннан салынған портреті */
function bustTo(g,c,w,h,z=1){const[x,y,k]=headOf(c),q=h*.0135*z*1.25/k;pickB(c.blk,1);G=g;F=c.pf||0;ST=3;sd=F*97+c.id.length*31+7;G.save();G.translate(w*(.5-(c.px||0)*c.f),h*(c.py||.45));G.scale(q,q);G.translate(-x,-y);put(c);if(c.d2)put(c,1);G.restore()}
return{BLK,BY,TIER,SW,SH,OX,OY,C,VC,RIM,WH,U,V,FR,box2,frameTo,ready,bustTo,headOf,size:id=>({rw:BLK[id].rw||560,rd:BLK[id].rd||380,nol:BLK[id].nol}),move(c,f){if(!c.mv)return[0,0];F=f;return c.mv()}};
