/* ======================= painted faces and clothes =======================
   a second texture of 80 px tiles, 51 in a row: first the faces (neutral, blink,
   "a", "o"), then clothes (front, back)                                */
const FT=document.createElement('canvas');FT.width=4096;FT.height=4096;const FA=FT.getContext('2d');
const TILES=[],DIRTY=[],FB=1804,TC=51;let faceN=0,bodyN=FB,FP=0;
function tile(i,fn){const x=(i%TC)*80,y=floor(i/TC)*80,go=()=>{FA.save();FA.beginPath();FA.rect(x,y,80,80);FA.clip();FA.clearRect(x,y,80,80);FA.translate(x,y);FA.scale(.625,.625);fn(FA);FA.restore()};go();TILES.push(go);DIRTY.push(i)}
const EL=(c,x,y,a,b,f)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,a,b,0,0,7);c.fill()};
const PT=(c,pts,f,s,w)=>{c.beginPath();c.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=4)c.quadraticCurveTo(pts[i],pts[i+1],pts[i+2],pts[i+3]);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w||2;c.lineCap='round';c.stroke()}};
function paintMu(c,f){const X=64,nl=f.nl||0,hc=f.hc||'#1a120e';{const k=f.mu,y=97+nl*.8;c.fillStyle=f.muc||hc;c.beginPath();if(k==='thin'){c.moveTo(X,y-1);c.quadraticCurveTo(X-10,y-3,X-17,y+5);c.quadraticCurveTo(X-9,y+2,X,y+2.4);c.quadraticCurveTo(X+9,y+2,X+17,y+5);c.quadraticCurveTo(X+10,y-3,X,y-1)}
    else if(k==='thick'){c.moveTo(X,y-4);c.quadraticCurveTo(X-16,y-6,X-22,y+8);c.quadraticCurveTo(X-10,y+7,X,y+3);c.quadraticCurveTo(X+10,y+7,X+22,y+8);c.quadraticCurveTo(X+16,y-6,X,y-4)}
    else if(k==='curl'){c.moveTo(X,y-3);c.quadraticCurveTo(X-14,y-7,X-22,y+2);c.quadraticCurveTo(X-29,y+3,X-31,y-7);c.quadraticCurveTo(X-33,y+9,X-20,y+8);c.quadraticCurveTo(X-9,y+7,X,y+3);c.quadraticCurveTo(X+9,y+7,X+20,y+8);c.quadraticCurveTo(X+33,y+9,X+31,y-7);c.quadraticCurveTo(X+29,y+3,X+22,y+2);c.quadraticCurveTo(X+14,y-7,X,y-3)}
    else if(k==='brush'){c.moveTo(X-13,y+5);c.quadraticCurveTo(X-12,y-6,X,y-5);c.quadraticCurveTo(X+12,y-6,X+13,y+5);c.quadraticCurveTo(X,y+1,X-13,y+5)}
    else{c.moveTo(X,y-4);c.quadraticCurveTo(X-18,y-6,X-27,y+20);c.quadraticCurveTo(X-14,y+9,X,y+3);c.quadraticCurveTo(X+14,y+9,X+27,y+20);c.quadraticCurveTo(X+18,y-6,X,y-4)}c.fill()}}
/* ck cheekbones, hl heavy eyelids, dm dimples, hk hooked nose, nl nose length, cd chin dimple, mh painted hairline (m, w, r), sd sideburns, sq jaw corners, fu full cheeks
   f: ey eye size, sl slant, ic iris, bt brow thickness, ba brow angle, bc brow colour, nw nose width, sm smile, lip, mu moustache, be beard, hc hair colour, wr wrinkles, gl glasses, fr freckles, ls lashes, bl blush */
function paintFace(c,f,ex){const hc=f.hc||'#1a120e',bc=f.bc||hc,es=(f.ey||1)*1.27,X=64,ye=66,dx=f.dx||19,nl=f.nl||0,sl=f.sl===undefined?1.6:f.sl;
  const g=c.createLinearGradient(0,0,0,128);g.addColorStop(0,'rgba(60,20,10,.16)');g.addColorStop(.35,'rgba(60,20,10,0)');g.addColorStop(.8,'rgba(60,20,10,0)');g.addColorStop(1,'rgba(60,20,10,.30)');c.fillStyle=g;c.fillRect(0,0,128,128);
  for(const m of[-1,1]){const r=c.createRadialGradient(X+m*28,86,1,X+m*28,86,15);r.addColorStop(0,`rgba(214,70,60,${f.bl||.26})`);r.addColorStop(1,'rgba(214,70,60,0)');c.fillStyle=r;c.fillRect(X+m*28-16,70,32,32)}
  if(f.ck)for(const m of[-1,1]){const k=f.ck;PT(c,[X+m*41,80,X+m*33,86,X+m*20,96],0,`rgba(96,40,22,${.20*k})`,5);PT(c,[X+m*38,74,X+m*30,77,X+m*21,78],0,`rgba(255,226,196,${.26*k})`,5)}
  if(f.fu)for(const m of[-1,1])PT(c,[X+m*15,96,X+m*26,104,X+m*36,92],0,'rgba(96,40,22,.26)',2.6);
  if(f.sq)for(const m of[-1,1])PT(c,[X+m*50,90,X+m*44,112,X+m*20,122],0,'rgba(80,34,20,.22)',6);
  if(f.cd)PT(c,[X,113,X-1,116,X,119],0,'rgba(80,34,20,.5)',2.4);
  if(f.mh){c.fillStyle=f.hhc||hc;c.beginPath();c.moveTo(-2,-2);if(f.mh==='m'){c.lineTo(-2,52);c.quadraticCurveTo(15,40,17,20);c.quadraticCurveTo(30,6,44,12);c.quadraticCurveTo(64,24,84,12);c.quadraticCurveTo(98,6,111,20);c.quadraticCurveTo(113,40,130,52)}else if(f.mh==='w'){c.lineTo(-2,56);c.quadraticCurveTo(16,44,20,28);c.quadraticCurveTo(44,14,64,30);c.quadraticCurveTo(84,14,108,28);c.quadraticCurveTo(112,44,130,56)}else{c.lineTo(-2,58);c.quadraticCurveTo(16,48,22,34);c.quadraticCurveTo(64,16,106,34);c.quadraticCurveTo(112,48,130,58)}c.lineTo(130,-2);c.fill()}
  if(f.sd){c.fillStyle=hc;for(const m of[-1,1]){c.beginPath();c.moveTo(X+m*66,40);c.lineTo(X+m*49,44);c.lineTo(X+m*50,f.sd>1?98:84);c.lineTo(X+m*66,f.sd>1?104:88);c.fill()}}
  if(f.shave){c.fillStyle='rgba(40,40,60,.16)';c.beginPath();c.ellipse(X,108,40,22,0,0,7);c.fill()}
  /* beard under the features */
  if(f.be){const k=f.be;c.fillStyle=f.bec||hc;c.beginPath();if(k==='goat'){c.ellipse(X,118,15,15,0,0,7)}else{c.moveTo(6,k==='full'?70:84);c.quadraticCurveTo(22,98,X-22,k==='full'?92:100);c.quadraticCurveTo(X,82,X+22,k==='full'?92:100);c.quadraticCurveTo(106,98,122,k==='full'?70:84);c.lineTo(126,130);c.lineTo(2,130)}c.fill();
    c.strokeStyle='rgba(255,255,255,.13)';c.lineWidth=1.4;for(let i=0;i<13;i++){c.beginPath();c.moveTo(16+i*8,102+abs(i-6)*-1.4);c.lineTo(18+i*7.6,126);c.stroke()}}
  /* wrinkles */
  if(f.wr){c.strokeStyle=`rgba(90,40,20,${.16+.09*f.wr})`;c.lineWidth=1.6;for(let i=0;i<f.wr;i++){c.beginPath();c.moveTo(40,40+i*5);c.quadraticCurveTo(64,36+i*5,88,40+i*5);c.stroke()}for(const m of[-1,1]){c.beginPath();c.moveTo(X+m*11,84);c.quadraticCurveTo(X+m*20,90,X+m*21,102);c.stroke();for(let i=0;i<f.wr;i++){c.beginPath();c.moveTo(X+m*33,64+i*3);c.lineTo(X+m*40,61+i*5);c.stroke()}c.beginPath();c.moveTo(X+m*12,76);c.quadraticCurveTo(X+m*20,80,X+m*28,75);c.stroke()}}
  /* eyes */
  for(const m of[-1,1]){const x=X+m*dx,w=10.5*es,h=(f.eh||6.2)*es*1.12;c.save();c.translate(x,ye);c.rotate(-m*sl*.06);
    if(ex===1){PT(c,[-w,0,0,h*.8,w,0],0,'#1a0f0c',2.6)}else{
      c.beginPath();c.moveTo(-w,1);c.quadraticCurveTo(0,-h*1.5,w,0);c.quadraticCurveTo(0,h*1.35,-w,1);c.fillStyle='#fbf7f0';c.fill();c.save();c.clip();EL(c,0,-.4,h*.86,h*.95,f.ic||'#2a1710');EL(c,0,-.4,h*.46,h*.52,'#070404');EL(c,2.2,-2.6,1.7,1.7,'#fff');c.fillStyle='rgba(0,0,0,.20)';c.fillRect(-w,-h*1.6,w*2,h*.75);c.restore();
      PT(c,[-w-1,1.4,0,-h*1.62,w+1,.2],0,'#160c09',f.ls?3.6:2.8);PT(c,[-w*.7,h*.62,0,h*1.05,w*.8,h*.4],0,'rgba(80,35,20,.4)',1.2);if(f.hl){c.fillStyle='rgba(150,92,60,.55)';c.beginPath();c.moveTo(-w,-.4);c.quadraticCurveTo(0,-h*1.75,w,-.8);c.quadraticCurveTo(0,-h*(.5-.12*f.hl),-w,-.4);c.fill();PT(c,[-w,-.2,0,-h*(.55-.1*f.hl),w,-.6],0,'#160c09',2.6);PT(c,[-w*.9,-h*1.05,0,-h*1.95,w*.95,-h*.9],0,'rgba(90,42,24,.5)',1.7)}
      if(f.ls)PT(c,m<0?[-w-1,1,-w-4,-1,-w-6,-5]:[w+1,.2,w+4,-2,w+6,-5],0,'#160c09',2.6)}
    c.restore();
    /* brows */
    const by=ye-18-(f.bh||0),a=(f.ba||0)*m;c.save();c.translate(x,by);c.rotate(a*.1);PT(c,m<0?[-13,3,-4,-5,11,1]:[-11,1,4,-5,13,3],0,bc,f.bt||4);c.restore()}
  /* nose */
  const nw=f.nw||6,ny=89+nl;if(f.hk){PT(c,[X-3.4,64,X-6.4,74,X-nw-1,ny-3],0,'rgba(100,38,22,.55)',2.4);PT(c,[X+1.4,66,X+2.8,76,X+1,ny-4],0,'rgba(255,232,206,.5)',3)}else PT(c,[X-3,72,X-nw-2,84,X-nw,ny-1],0,'rgba(110,45,25,.42)',2);PT(c,[X-nw,ny,X,ny+5,X+nw,ny],0,'rgba(100,38,22,.7)',2.3);PT(c,[X-nw-1,ny-3,X-nw-3.4,ny,X-nw,ny+1],0,'rgba(100,38,22,.45)',1.7);PT(c,[X+nw+1,ny-3,X+nw+3.4,ny,X+nw,ny+1],0,'rgba(100,38,22,.45)',1.7);EL(c,X-nw*.5,ny,1.7,1.2,'rgba(60,20,12,.75)');EL(c,X+nw*.5,ny,1.7,1.2,'rgba(60,20,12,.75)');
  /* mouth */
  const sm=f.sm===undefined?.35:f.sm,ym=103+nl*.6,mw=f.mw||12,lp=f.lip||'#9a4338';
  if(ex<2){if(f.teeth&&ex===0){c.beginPath();c.moveTo(X-mw-2,ym-4);c.quadraticCurveTo(X,ym+14,X+mw+2,ym-4);c.quadraticCurveTo(X,ym+1,X-mw-2,ym-4);c.fillStyle='#fffaf2';c.fill();c.strokeStyle=lp;c.lineWidth=2.2;c.stroke()}
    else{PT(c,[X-mw,ym-sm*5,X,ym+sm*8,X+mw,ym-sm*5],0,'#6a241c',2.4);PT(c,[X-mw*.62,ym+3.4,X,ym+6+sm*4,X+mw*.62,ym+3.4],0,lp,f.ls?4:2.4);if(f.ls)PT(c,[X-mw*.8,ym-2,X-3,ym-6,X,ym-3.4,X+3,ym-6,X+mw*.8,ym-2],0,lp,2.6)}}
  else{const a=ex===2?mw*.86:mw*.55,b=ex===2?7.6:6.6;EL(c,X,ym+2,a+1.6,b+1.6,lp);EL(c,X,ym+2,a,b,'#3a0f10');c.save();c.beginPath();c.ellipse(X,ym+2,a,b,0,0,7);c.clip();c.fillStyle='#fff8ee';c.fillRect(X-a,ym-b,a*2,ex===2?4.6:2.6);EL(c,X,ym+b+2,a*.7,b*.6,'#c0504a');c.restore()}
  if(f.dm)for(const m of[-1,1])PT(c,[X+m*(mw+6),ym-7,X+m*(mw+9.5),ym-1,X+m*(mw+6),ym+4],0,'rgba(96,40,22,.6)',2);
  /* moustache on top of the lip */
  if(f.mu)paintMu(c,f);
  if(f.fr){c.fillStyle='rgba(150,70,30,.6)';for(const m of[-1,1])for(let i=0;i<5;i++)c.fillRect(X+m*(14+i*4.4),80+(i*7%9),2.2,2.2)}
  if(f.gl){c.strokeStyle=f.gc||'#1c1a1e';c.lineWidth=f.gl==='rim'?2.2:3.2;for(const m of[-1,1]){c.fillStyle='rgba(220,240,255,.22)';c.beginPath();if(f.gl==='sq')c.rect(X+m*dx-14,ye-9,28,20);else c.arc(X+m*dx,ye+1,14,0,7);c.fill();c.stroke();c.beginPath();c.moveTo(X+m*33,ye-2);c.lineTo(X+m*60,ye-6);c.stroke()}c.beginPath();c.moveTo(X-5,ye-1);c.quadraticCurveTo(X,ye-5,X+5,ye-1);c.stroke()}
}
const FACES={};
function face(f){const k=JSON.stringify(f);if(FACES[k]===undefined){if(faceN>=FB-4){let h=0;for(let i=0;i<k.length;i++)h=(h*31+k.charCodeAt(i))%997;return FACES[k]=FP+h%((FB-4-FP)/4|0)*4}const i=faceN;faceN+=4;FACES[k]=i;for(let e=0;e<4;e++)tile(i+e,c=>paintFace(c,f,e))}return FACES[k]}
/* clothes. front(c) and back(c) paint on 128x128; what stays transparent shows the cloth colour */
const G1='#f2c14a';
const tri=(c,a,f)=>{c.fillStyle=f;c.beginPath();c.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);c.closePath();c.fill()};
const medal=(c,x,y,r='#c0242a')=>{c.fillStyle=r;c.fillRect(x-3.4,y-9,6.8,8);c.fillStyle='#ffe28a';c.fillRect(x-.9,y-9,1.8,8);const p=[];for(let i=0;i<10;i++){const q=i%2?2.4:5.6,a=i*PI/5-PI/2;p.push(x+cos(a)*q,y+4+sin(a)*q)}tri(c,p,'#ffd23a')};
const starP=(c,x,y,r,f)=>{const p=[];for(let i=0;i<10;i++){const q=i%2?r*.42:r,a=i*PI/5-PI/2;p.push(x+cos(a)*q,y+sin(a)*q)}tri(c,p,f)};
/* every cosmonaut wears the flag of their own country */
const flagOf=(k,c,x,y,w)=>{const h=w*.56,S=L=>L.forEach((q,i)=>{c.fillStyle=q;c.fillRect(x,y+h*i/L.length,w,h/L.length+.3)});if(k==='ru')S(['#ffffff','#2a52a8','#d0282f']);else if(k==='at')S(['#d0282f','#ffffff','#d0282f']);else if(k==='su'){S(['#c8202a']);c.fillStyle=G1;c.beginPath();c.arc(x+w*.24,y+h*.36,w*.1,0,7);c.fill()}else if(k==='dk'){S(['#c8202f']);c.fillStyle='#ffffff';c.fillRect(x+w*.3,y,w*.12,h);c.fillRect(x,y+h*.4,w,h*.2)}else if(k==='us'){S(['#c8303a','#ffffff','#c8303a','#ffffff','#c8303a']);c.fillStyle='#2a3f8a';c.fillRect(x,y,w*.44,h*.6)}else flagKZ(c,x,y,w)};
const flagKZ=(c,x,y,w)=>{c.fillStyle='#22a5c4';c.fillRect(x,y,w,w*.56);c.fillStyle=G1;c.beginPath();c.arc(x+w*.52,y+w*.26,w*.13,0,7);c.fill();c.fillRect(x+w*.04,y,w*.07,w*.56)};
const BODY={
 suit:o=>c=>{tri(c,[46,0,82,0,64,62],'#f6f3ec');if(o.bow){tri(c,[54,10,54,20,64,15],o.tie||'#17171c');tri(c,[74,10,74,20,64,15],o.tie||'#17171c')}else{tri(c,[60,8,68,8,71,48,64,58,57,48],o.tie||'#7a1f28');tri(c,[59,4,69,4,67,12,61,12],shade(o.tie||'#7a1f28',.8))}tri(c,[46,0,30,0,38,34,64,70,62,58],shade(o.c,1.3));tri(c,[82,0,98,0,90,34,64,70,66,58],shade(o.c,1.3));c.strokeStyle=shade(o.c,.55);c.lineWidth=2;c.beginPath();c.moveTo(64,68);c.lineTo(64,128);c.stroke();for(const y of[80,98])EL(c,67,y,2,2,shade(o.c,.45));c.strokeStyle='rgba(0,0,0,.3)';c.strokeRect(24,92,20,2);c.strokeRect(84,92,20,2);c.fillStyle='#f6f3ec';c.fillRect(84,44,10,3);if(o.star)starP(c,40,44,7,'#ffcf3a')},
 mil:o=>c=>{c.fillStyle=shade(o.c,.8);c.fillRect(63,14,2.4,114);for(let i=0;i<4;i++)EL(c,64,24+i*20,2.6,2.6,'#e0b23a');tri(c,[50,0,78,0,72,12,56,12],shade(o.c,.75));c.fillStyle='#b3262b';c.fillRect(50,3,9,6);c.fillRect(69,3,9,6);for(const x of[30,82]){c.strokeStyle=shade(o.c,.6);c.lineWidth=2;c.strokeRect(x,50,17,18);c.beginPath();c.moveTo(x,56);c.lineTo(x+8,60);c.lineTo(x+17,56);c.stroke()}c.fillStyle='#4a2c18';c.fillRect(0,104,128,13);c.fillStyle='#e0b23a';c.fillRect(56,103,16,15);c.fillStyle='#4a2c18';c.fillRect(59,107,10,7);c.strokeStyle='#4a2c18';c.lineWidth=6;c.beginPath();c.moveTo(94,0);c.lineTo(34,106);c.stroke();for(let i=0;i<(o.med||0);i++)medal(c,80+(i%3)*9,38+(i/3|0)*14,i%2?'#2f5fa8':'#c0242a')},
 chapan:o=>c=>{const a=o.a||G1,b=o.b||shade(o.c,.7);tri(c,[44,0,84,0,68,40,60,40],o.sh||'#f6f1e4');c.strokeStyle=a;c.lineWidth=7;c.beginPath();c.moveTo(42,0);c.lineTo(62,42);c.lineTo(62,128);c.moveTo(86,0);c.lineTo(66,42);c.lineTo(66,128);c.stroke();c.strokeStyle=b;c.lineWidth=2;c.beginPath();c.moveTo(42,0);c.lineTo(62,42);c.lineTo(62,128);c.moveTo(86,0);c.lineTo(66,42);c.lineTo(66,128);c.stroke();for(const x of[30,98]){horn(c,x,46,10,a);c.save();c.translate(x,72);c.rotate(PI);horn(c,0,-2,8,a);c.restore()}c.fillStyle=o.belt||'#5a2c18';c.fillRect(0,100,128,13);for(let i=0;i<9;i++)EL(c,8+i*14,106.5,3.4,3.4,a);c.fillStyle=a;c.fillRect(55,98,18,17);if(o.fur){c.fillStyle=o.fur;for(let i=0;i<9;i++){EL(c,36+i*3,i*5,8,7,o.fur);EL(c,92-i*3,i*5,8,7,o.fur)}}for(let i=0;i<(o.med||0);i++)medal(c,28+i*11,30)},
 vest:o=>c=>{const a=o.a||G1;c.fillStyle='#f7f3ea';c.fillRect(0,0,128,128);tri(c,[18,0,44,0,62,40,62,128,0,128,8,40],o.c);tri(c,[110,0,84,0,66,40,66,128,128,128,120,40],o.c);c.strokeStyle=a;c.lineWidth=4;c.beginPath();c.moveTo(44,0);c.lineTo(61,40);c.lineTo(61,128);c.moveTo(84,0);c.lineTo(67,40);c.lineTo(67,128);c.moveTo(18,0);c.lineTo(8,44);c.moveTo(110,0);c.lineTo(120,44);c.stroke();for(const x of[34,94]){horn(c,x,60,10,a);horn(c,x,92,8,a)}for(let i=0;i<4;i++)EL(c,64,52+i*18,3,3,a)},
 dress:o=>c=>{const a=o.a||G1;tri(c,[50,0,78,0,64,18],SKIN);c.strokeStyle=a;c.lineWidth=4;c.beginPath();c.moveTo(48,0);c.lineTo(64,20);c.lineTo(80,0);c.stroke();for(let i=0;i<3;i++){c.strokeStyle=i===1?'#d8dde4':'#e0242f';c.lineWidth=3;c.beginPath();c.arc(64,2,20+i*7,.35,PI-.35);c.stroke()}for(let i=0;i<5;i++)EL(c,48+i*8,36-abs(i-2)*3,2.6,3.4,i%2?'#26b0c0':'#e8ecf0');horn(c,64,76,14,a);c.fillStyle=a;c.fillRect(0,104,128,7);for(let i=0;i<8;i++)EL(c,8+i*16,107.5,2.4,2.4,'#b3262b')},
 armor:o=>c=>{const a=o.c;for(let y=0;y<9;y++)for(let x=0;x<11;x++){c.fillStyle=(x+y)%2?shade(a,1.25):shade(a,.95);c.beginPath();c.roundRect(x*12-(y%2?6:0),y*12+4,11,14,4);c.fill();c.fillStyle='rgba(0,0,0,.35)';c.fillRect(x*12-(y%2?6:0),y*12+15,11,2)}EL(c,64,48,17,17,'#d9a83a');EL(c,64,48,13,13,'#8a5a1f');horn(c,64,48,8,'#ffe08a');c.fillStyle='#4a2414';c.fillRect(0,104,128,14);c.fillStyle='#e0b23a';c.fillRect(54,101,20,20)},
 scales:o=>c=>{c.fillStyle=o.c;c.fillRect(0,0,128,128);for(let y=0;y<9;y++)for(let x=0;x<11;x++){const X=x*12+(y%2?0:6),Y=y*13+7;tri(c,[X-5,Y-5,X+5,Y-5,X+5,Y+2,X,Y+8,X-5,Y+2],'#f6c63c');tri(c,[X-5,Y-5,X+5,Y-5,X+3,Y-2,X-3,Y-2],'#fff2b0')}c.fillStyle='#8a1f1f';c.fillRect(0,102,128,14);for(let i=0;i<6;i++){c.fillStyle='#ffd84a';c.fillRect(6+i*21,100,16,18);horn(c,14+i*21,109,4,'#8a5a10')}},
 sk1:()=>c=>{c.strokeStyle='#b8480c';c.lineWidth=3;c.beginPath();c.moveTo(34,0);c.lineTo(48,60);c.lineTo(44,128);c.moveTo(94,0);c.lineTo(80,60);c.lineTo(84,128);c.stroke();c.fillStyle='#d8dce0';c.fillRect(38,0,52,9);c.strokeStyle='#8a9098';c.strokeRect(38,0,52,9);c.fillStyle='#22262c';c.fillRect(48,58,14,10);c.fillRect(68,58,14,10);EL(c,55,63,3,3,'#e8e8e8');EL(c,75,63,3,3,'#c0242a');c.fillStyle='#3a3f48';c.fillRect(0,96,128,8);c.strokeStyle='#5a5f68';c.lineWidth=5;c.beginPath();c.moveTo(48,66);c.quadraticCurveTo(20,90,30,120);c.stroke()},
 sokol:(a={})=>c=>{c.strokeStyle='#2f6fd0';c.lineWidth=5;c.beginPath();c.moveTo(30,0);c.lineTo(54,54);c.lineTo(54,128);c.moveTo(98,0);c.lineTo(74,54);c.lineTo(74,128);c.stroke();c.strokeStyle='#9aa4b0';c.lineWidth=2;c.beginPath();c.moveTo(64,20);c.lineTo(64,128);c.stroke();EL(c,64,44,8,8,'#4a90d8');EL(c,64,44,4,4,'#dfe8f0');flagOf(a.fl,c,14,30,26);c.fillStyle='#c0242a';c.fillRect(90,30,22,12);c.fillStyle='#c9ced6';c.fillRect(0,100,128,7)},
 eva:()=>c=>{c.fillStyle='#cfd5da';c.beginPath();c.roundRect(34,24,60,54,8);c.fill();c.fillStyle='#3a4048';c.fillRect(42,32,20,12);for(let i=0;i<4;i++)EL(c,72+i%2*12,38+(i>>1)*14,4,4,['#e0242f','#ffd23a','#3fd06a','#4a9aff'][i]);c.fillStyle='#8a929a';c.fillRect(42,52,22,16);flagKZ(c,40,2,24);c.fillStyle='#d8262b';c.fillRect(0,86,128,9);c.fillStyle='#9aa2aa';c.fillRect(0,106,128,8)},
 flight:(a={})=>c=>{c.strokeStyle='#cfe0f0';c.lineWidth=2.4;c.beginPath();c.moveTo(64,8);c.lineTo(64,128);c.stroke();tri(c,[48,0,80,0,64,18],'#1d3a6a');flagOf(a.fl,c,18,34,28);EL(c,96,42,11,11,'#f6f6f6');EL(c,96,42,8,8,'#2468b8');horn(c,96,43,4,'#ffd84a');for(const x of[20,84]){c.strokeStyle='rgba(255,255,255,.35)';c.strokeRect(x,66,24,20)}c.fillStyle='#16305a';c.fillRect(0,104,128,8)},
 leather:()=>c=>{tri(c,[50,0,78,0,70,50,58,50],'#0a0a0c');tri(c,[48,0,28,0,34,44,60,70],'#2e2e36');tri(c,[80,0,100,0,94,44,68,70],'#2e2e36');c.strokeStyle='#6a6a74';c.lineWidth=2;c.beginPath();c.moveTo(60,68);c.lineTo(56,128);c.stroke();for(const y of[84,104])EL(c,70,y,2.4,2.4,'#8a8a94');c.strokeStyle='#3a3a44';c.beginPath();c.moveTo(88,78);c.lineTo(104,70);c.stroke()},
 epaul:()=>c=>{for(let i=0;i<6;i++){EL(c,54,22+i*15,3,3,'#ffd84a');EL(c,74,22+i*15,3,3,'#ffd84a')}c.fillStyle='#b3262b';c.fillRect(44,0,40,9);c.fillStyle=G1;c.fillRect(44,8,40,3);for(const x of[2,100]){c.fillStyle='#f2c14a';c.beginPath();c.roundRect(x,2,26,13,5);c.fill();c.strokeStyle='#b8862a';c.lineWidth=2;for(let i=0;i<6;i++){c.beginPath();c.moveTo(x+3+i*4,14);c.lineTo(x+3+i*4,24);c.stroke()}}medal(c,92,48,'#c0242a');c.strokeStyle=G1;c.lineWidth=3;c.beginPath();c.moveTo(100,14);c.quadraticCurveTo(90,50,74,40);c.stroke();c.fillStyle='#e8e2d2';c.fillRect(0,104,128,9)},
 boxer:()=>c=>{c.strokeStyle='rgba(90,40,20,.45)';c.lineWidth=2.6;PT(c,[24,34,46,50,63,38],0,'rgba(90,40,20,.45)',2.6);PT(c,[65,38,82,50,104,34],0,'rgba(90,40,20,.45)',2.6);c.beginPath();c.moveTo(64,20);c.lineTo(64,112);c.stroke();for(let i=0;i<3;i++){PT(c,[48,60+i*16,64,64+i*16,80,60+i*16],0,'rgba(90,40,20,.35)',2.4)}EL(c,40,42,2.2,1.8,'#8a4a36');EL(c,88,42,2.2,1.8,'#8a4a36')},
 glitter:o=>c=>{tri(c,[50,0,78,0,66,56,62,56],'#14141c');tri(c,[50,0,32,0,36,40,62,66],'#ffffff');tri(c,[78,0,96,0,92,40,66,66],'#ffffff');for(let i=0;i<150;i++){const x=(i*47)%128,y=(i*83)%128;if(abs(x-64)>10||y>58){c.fillStyle=['#9fd8ff','#ffffff','#c9b8ff','#ffe9a8'][i%4];c.fillRect(x,y,2.4,2.4)}}c.strokeStyle='#aab4d0';c.lineWidth=2;c.beginPath();c.moveTo(64,62);c.lineTo(64,128);c.stroke()},
 lab:()=>c=>{tri(c,[48,0,80,0,64,50],'#7ab0d8');c.strokeStyle='#b0b8c0';c.lineWidth=2.4;c.beginPath();c.moveTo(48,0);c.lineTo(63,52);c.lineTo(63,128);c.moveTo(80,0);c.lineTo(65,52);c.stroke();c.strokeRect(78,60,22,20);c.fillStyle='#2f6fb8';c.fillRect(84,54,3,12);c.fillStyle='#c0242a';c.fillRect(90,54,3,12)},
 miner:()=>c=>{c.fillStyle='#e8f07a';c.fillRect(24,0,12,128);c.fillRect(92,0,12,128);c.fillRect(0,70,128,12);c.strokeStyle='#8a4410';c.lineWidth=2;c.beginPath();c.moveTo(64,0);c.lineTo(64,128);c.stroke()},
 school:()=>c=>{tri(c,[46,0,82,0,64,26],'#ffffff');c.strokeStyle='#c8ccd4';c.lineWidth=2;c.beginPath();c.moveTo(46,0);c.lineTo(62,30);c.moveTo(82,0);c.lineTo(66,30);c.moveTo(64,28);c.lineTo(64,128);c.stroke();for(let i=0;i<4;i++)EL(c,66,42+i*20,2,2,'#8a90a0')},
 tee:o=>c=>{c.fillStyle='rgba(255,255,255,.16)';c.beginPath();c.arc(64,-4,20,0,7);c.fill();const k=o.v||0;if(k===0){horn(c,64,56,18,'rgba(255,255,255,.75)')}else if(k===1){c.fillStyle='rgba(255,255,255,.75)';for(let i=0;i<3;i++)c.fillRect(0,40+i*16,128,7)}else if(k===2){F(c,800,34);c.fillStyle='rgba(255,255,255,.85)';c.fillText('796',64,58)}else{c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=3;c.beginPath();c.moveTo(64,10);c.lineTo(64,128);c.stroke();c.fillStyle='rgba(0,0,0,.18)';c.fillRect(24,80,30,24);c.fillRect(74,80,30,24)}},
 robe:o=>c=>{const a=o.a||'#e8d9a8';tri(c,[48,0,80,0,64,46],'#f4eee0');c.strokeStyle=a;c.lineWidth=6;c.beginPath();c.moveTo(46,0);c.lineTo(64,50);c.lineTo(82,0);c.stroke();c.fillStyle=o.b||'#8a2f2a';c.fillRect(0,92,128,16);c.strokeStyle='rgba(0,0,0,.18)';c.lineWidth=3;for(let i=0;i<5;i++){c.beginPath();c.moveTo(14+i*24,50);c.lineTo(10+i*26,92);c.stroke()}},
 sheep:o=>c=>{for(let i=0;i<12;i++){EL(c,56+(i%2)*3,i*11,9,8,'#efe6d2');EL(c,72-(i%2)*3,i*11,9,8,'#efe6d2')}c.fillStyle='#4a2c18';c.fillRect(0,100,128,10)},
 apron:()=>c=>{c.fillStyle='#e8e0cc';c.beginPath();c.roundRect(26,26,76,110,8);c.fill();for(const[x,y,q]of[[44,60,'#e0242f'],[70,82,'#2f7ac8'],[84,54,'#ffc21a'],[52,100,'#3f9a4a'],[76,112,'#8a4ab0']])EL(c,x,y,6,5,q);c.strokeStyle='#b8ae94';c.lineWidth=3;c.beginPath();c.moveTo(34,0);c.lineTo(40,28);c.moveTo(94,0);c.lineTo(88,28);c.stroke()}
};
const BACK={mil:o=>c=>{c.fillStyle='#4a2c18';c.fillRect(0,104,128,13);c.strokeStyle='#4a2c18';c.lineWidth=6;c.beginPath();c.moveTo(34,0);c.lineTo(94,106);c.stroke()},chapan:o=>c=>{const a=o.a||G1;horn(c,64,52,20,a);c.save();c.translate(64,84);c.rotate(PI);horn(c,0,-4,12,a);c.restore();c.fillStyle=o.belt||'#5a2c18';c.fillRect(0,100,128,13);for(let i=0;i<9;i++)EL(c,8+i*14,106.5,3.4,3.4,a)},vest:o=>c=>{c.fillStyle=o.c;c.fillRect(0,0,128,128);horn(c,64,56,18,o.a||G1)},armor:o=>BODY.armor(o),scales:o=>BODY.scales(o),miner:()=>BODY.miner(),dress:o=>c=>{horn(c,64,60,16,o.a||G1);c.fillStyle=o.a||G1;c.fillRect(0,104,128,7)},robe:o=>c=>{c.fillStyle=o.b||'#8a2f2a';c.fillRect(0,92,128,16)},tee:o=>c=>{if(o.v===2){F(c,800,46);c.fillStyle='rgba(255,255,255,.85)';c.fillText('KZ',64,56)}},glitter:o=>c=>{for(let i=0;i<120;i++){c.fillStyle=['#9fd8ff','#ffffff','#c9b8ff'][i%3];c.fillRect((i*47)%128,(i*83)%128,2.4,2.4)}},boxer:()=>c=>{c.strokeStyle='rgba(90,40,20,.4)';c.lineWidth=3;c.beginPath();c.moveTo(64,10);c.lineTo(64,120);c.stroke()}};
const BODIES={};
function body(kind,o){const k=kind+JSON.stringify(o);if(BODIES[k]===undefined){if(bodyN>=2598){const q=Object.keys(BODIES).find(b=>b.startsWith(kind));return BODIES[k]=q?BODIES[q]:0}const i=bodyN;bodyN+=2;BODIES[k]=i;tile(i,BODY[kind](o));const b=BACK[kind];tile(i+1,b?b(o):()=>{})}return BODIES[k]}
/* writing on helmets, banners */
let CCCP=0;const badge=(fn)=>{const i=bodyN;bodyN+=2;tile(i,fn);tile(i+1,()=>{});return i};

/* ======================= who is who ======================= */
/* b: clothes kind + options, f: face, hr: hair shape, hat, and any man() option */
const CHAR={
'Юрий Гагарин':{jw:.10,hd:[1.02,1,1],robe:'#ef6c1a',pants:'#ef6c1a',boot:'#26262a',glove:'#7a4a2a',skin:'#efc6a2',b:['sk1',{}],hat:'cosm',txt:1,hr:'short',hair:'#6a4a30',f:{dx:18,dm:1,sl:-.4,ey:1.12,eh:7,ic:'#3f6a8a',hc:'#6a4a30',teeth:1,sm:1,bt:3.6,bl:.34,mw:13}},
'Тоқтар Әубәкіров':{jw:.05,hd:[1,1,1.04],robe:'#eef1f4',pants:'#e6eaee',boot:'#9aa2ac',glove:'#c8d0d8',b:['sokol',{}],hat:'comm',hr:'short',short:1,f:{ck:.6,sq:1,bt:5.4,sm:.7,wr:1,teeth:1}},
'Талғат Мұсабаев':{robe:'#eef1f4',pants:'#e8ecf0',boot:'#8a929a',glove:'#d8dee4',b:['eva',{}],hat:'eva',bulk:1,short:1,f:{}},
'Айдын Айымбетов':{jw:.05,hd:[1.05,1,1],robe:'#2458a8',pants:'#2458a8',boot:'#17171c',b:['flight',{}],hr:'crew',short:1,f:{sd:1,fu:1,bt:4.6,sm:.6,wr:1}},
'Моро (Виктор Цой)':{hk:2.7,jw:.03,hd:[.95,1,1.10],long:0,robe:'#101014',pants:'#15151a',boot:'#0a0a0c',coat:1,skin:'#e6bd94',b:['leather',{}],hr:'tsoi',hair:'#0c0a0c',f:{hl:1,sq:1,ck:1,ey:.98,eh:4.8,sl:2.8,bt:4.2,ba:1.1,sm:-.12,lip:'#8a4a42',bl:.08,mw:11,nw:5}},
'Төлеген':{jw:.10,hd:[.98,1,1.04],robe:'#1f58a0',trim:1,coat:1,b:['chapan',{c:'#1f58a0',belt:'#7a1f1f'}],hat:'bork',hc:'#1f58a0',hr:'short',f:{ck:.5,mu:'thin',bt:4.8,sm:.45,ey:1.05}},
'Жібек':{jw:.20,hd:[.94,1,1.02],robe:'#fbf6ee',long:1,fem:1,skin:'#ecc09a',b:['vest',{c:'#b3202a'}],sleeve:'#fbf6ee',hat:'sauk',braid:1,hair:'#0f0a0a',f:{ck:.4,ls:1,ey:1.18,eh:7,bt:3.2,lip:'#c8303a',sm:.5,bl:.4,nw:4,mw:9}},
'Қожа':{jw:.08,hd:[1.06,1,.98],robe:'#fbfaf4',pants:'#26324a',b:['school',{}],hat:'tqb',hc:'#22325a',ear:1.35,f:{ey:1.22,eh:7.4,bt:4,teeth:1,sm:1,fr:1,bl:.42,ba:-1,mw:14}},
'Қасым ата':{jw:.08,hd:[.98,1,1.06],robe:'#7a5230',coat:1,b:['sheep',{}],hat:'tym',hc:'#7a5230',lbeard:'#f4f4f2',f:{hl:1,ck:1,hc:'#f0f0ee',wr:3,be:'full',mu:'long',bt:5.4,sm:.05,eh:4.8}},
'Сартай':{jw:.05,hd:[1,1,1.05],robe:'#7a2420',b:['armor',{c:'#8a6a4a'}],hr:'long',hair:'#120c0a',band:'#c0242a',f:{sq:1,ck:.8,bt:5.2,ba:1.2,sm:.1,ey:1.06}},
'Алтын адам':{robe:'#a8201f',pants:'#a8201f',boot:'#c98a1a',glove:'#d9a77a',b:['scales',{c:'#a8201f'}],sleeve:'#e2ab2c',hat:'gold',short:1,skirtc:'#e2ab2c',hr:'short',f:{sm:.1,bt:4.2,ey:1.02}},
'Томирис':{jw:.14,hd:[.95,1,1.05],robe:'#8a1f26',long:1,fem:1,cape:'#c0242a',skin:'#dba67c',b:['scales',{c:'#6a1a1e'}],hat:'crown',hr:'long',hair:'#100a0a',braid:1,f:{ck:.9,ls:1,ey:1.12,eh:6,bt:4.4,ba:1.2,lip:'#a82a32',sm:.05,nw:5,mw:10}},
'Әл-Фараби':{jw:.12,hd:[.96,1,1.08],robe:'#7a4a24',long:1,b:['robe',{a:'#e8c878',b:'#2f5fa0'}],hat:'tur',lbeard:'#3a2c26',f:{nl:2,hk:1,be:'full',mu:'thick',hc:'#3a2c26',wr:2,bt:4.4,sm:.25}},
'Керей хан':{jw:.02,hd:[1.05,1,1.04],robe:'#8f1d21',coat:1,trim:1,b:['chapan',{c:'#8f1d21',fur:'#5a3a22'}],hat:'bork',hc:'#8f1d21',lbeard:'#1a1210',f:{hl:1,ck:.8,be:'full',mu:'long',bt:5.6,ba:.6,sm:.1,wr:1}},
'Жәнібек хан':{jw:.10,hd:[1,1,1.05],robe:'#1f5a94',coat:1,trim:1,b:['chapan',{c:'#1f5a94',fur:'#3a2a20'}],hat:'bork',hc:'#1f5a94',f:{ck:.8,be:'goat',mu:'long',bt:5,sm:.2}},
'Абылай хан':{jw:.10,hd:[.97,1,1.08],robe:'#b0202a',coat:1,trim:1,b:['chapan',{c:'#b0202a',fur:'#f0e8d8',belt:'#e0a92a',a:'#ffd86a'}],hat:'bork',hc:'#e6c66a',jewel:1,f:{hk:1,ck:1,be:'goat',mu:'curl',bt:6,ba:1.3,sm:-.05,wr:1}},
'Қабанбай батыр':{jw:.02,hd:[1.05,1,1.06],robe:'#5a6270',b:['armor',{c:'#8a94a2'}],hat:'bor',f:{sq:1,ck:1,mu:'curl',bt:6,ba:1.4,sm:-.1}},
'Бөгенбай батыр':{jw:.02,hd:[1.07,1,1.04],robe:'#6a5038',b:['armor',{c:'#a07a4a'}],hat:'bor',lbeard:'#241814',f:{ck:.8,be:'full',mu:'thick',bt:6,ba:1,sm:0,wr:1}},
'Ахмет Байтұрсынұлы':{ns:[1,1.15,1.05],jw:.13,hd:[.97,1,1.12],robe:'#23252e',pants:'#23252e',boot:'#0e0e10',b:['suit',{c:'#23252e',bow:1}],hr:'swept',f:{mh:'m',nl:2,ck:.7,gl:'round',mu:'thick',bt:4.6,sm:.1,wr:1}},
'Әлихан Бөкейхан':{ns:[1.05,1.1,1.1],jw:.10,hd:[1,1,1.12],robe:'#4a4f58',pants:'#33363e',boot:'#0e0e10',b:['suit',{c:'#4a4f58',tie:'#1c2430'}],hr:'side',lbeard:'#1c1512',sb:1,f:{nl:2,mh:'m',ck:.6,be:'full',mu:'curl',bt:4.8,sm:.05,wr:1}},
'Міржақып Дулатұлы':{jw:.09,hd:[1.03,1,1.05],robe:'#5a4030',pants:'#2f2a28',boot:'#0e0e10',b:['suit',{c:'#5a4030',tie:'#8a2028'}],hr:'side',f:{mh:'r',fu:1,mu:'brush',bt:4.4,sm:.3,ey:1.06}},
'Бауыржан Момышұлы':{ns:[1.1,1.35,1.4],hk:2.7,jw:.08,hd:[.97,1.02,1.14],robe:'#5c6438',pants:'#3a4252',boot:'#0e0e10',b:['mil',{c:'#5c6438',med:4}],hat:'pap',hc:'#6a6a6e',hr:'short',f:{sq:1,nw:7.4,nl:3,hk:1,ck:1.4,mu:'curl',bt:6.6,ba:1.8,sm:-.25,wr:1,eh:5.4}},
'Әлия Молдағұлова':{jw:.14,hd:[1.03,1,.97],robe:'#6a7044',pants:'#4a5232',boot:'#17130f',fem:1,braid:0,b:['mil',{c:'#6a7044',med:1}],hat:'pil',hc:'#6a7044',hr:'bob',f:{mh:'r',fu:1,ls:1,ey:1.16,eh:7,bt:3.4,sm:.4,bl:.4,lip:'#b8504a',nw:4.6,mw:10}},
'Мәншүк Мәметова':{jw:.12,hd:[1.05,1,1],robe:'#5e6640',long:0,pants:'#434a2e',boot:'#17130f',fem:1,b:['mil',{c:'#5e6640',med:2}],hat:'beret',hc:'#33405a',hr:'curl',f:{ck:.5,mh:'r',ls:1,ey:1.1,eh:6.4,bt:4,ba:.6,sm:.2,bl:.34,lip:'#a8443e',nw:5,mw:10}},
'Қаныш Сәтбаев':{ns:[1.15,1.1,1.1],jw:.06,hd:[1.06,1.02,1.10],robe:'#4a525e',pants:'#3a404a',boot:'#101012',b:['suit',{c:'#4a525e',tie:'#23406a',star:1}],hr:'wavy',hair:'#5a5a60',f:{cd:1,nw:7,hhc:'#5a5a60',mh:'m',fu:1,hc:'#3a3a40',bc:'#2a2a2e',gl:'round',gc:'#3a2a1a',bt:4.6,sm:.35,wr:2}},
'Абай Құнанбайұлы':{ns:[1.25,1.1,1.1],hk:2.6,jw:-.01,hd:[1.13,1.05,1.05],robe:'#3a2a22',coat:1,wide:1.1,b:['chapan',{c:'#3a2a22',fur:'#15100e',a:'#c9a24a'}],hat:'tqb',hc:'#17120f',hr:'short',lbeard:'#17110f',sb:1,f:{ck:.6,fu:1,hl:1,be:'full',mu:'long',bt:4.8,sm:.05,wr:1,nw:7,eh:5.6}},
'Мұхтар Әуезов':{ns:[1.25,1.15,1.15],jw:.13,hd:[1.07,1.04,1.16],robe:'#54483e',pants:'#3a322c',boot:'#101012',b:['suit',{c:'#54483e',tie:'#5a1f28'}],hr:'highswept',hair:'#1c1614',f:{hc:'#241a16',mh:'m',fu:1,bt:4.2,sm:.45,wr:2,nw:7,mw:13}},
'Құрманғазы':{jw:.04,hd:[1.05,1,1.05],robe:'#8a4a22',coat:1,trim:1,b:['chapan',{c:'#8a4a22'}],hat:'tym',hc:'#6a3a1e',lbeard:'#e4e0da',f:{ck:.9,be:'full',mu:'long',hc:'#dcd8d2',wr:2,bt:5.4,sm:.3}},
'Дина Нұрпейісова':{ns:[1.1,1,.9],jw:.05,hd:[1.10,1,1],robe:'#2a5a9a',long:1,fem:1,trim:1,b:['vest',{c:'#2a5a9a'}],hat:'kim',f:{ck:.6,hl:1,fu:1,wr:3,bt:3.4,hc:'#8a8480',sm:.55,bl:.34,eh:5}},
'Қорқыт ата':{ns:[1,1.3,1.2],jw:.14,hd:[.93,1,1.14],robe:'#f0ead9',long:1,b:['robe',{a:'#b08a4a',b:'#7a5a34'}],hat:'tur',lbeard:'#ffffff',xl:1,f:{nl:2,hl:1,ck:1.2,hc:'#ffffff',be:'full',mu:'long',wr:3,bt:5.6,sm:0,eh:4.4}},
'Шоқан Уәлиханов':{jw:.15,hd:[.93,1,1.08],robe:'#1d3050',pants:'#2a2f3a',boot:'#0e0e10',b:['epaul',{}],hr:'side',hair:'#17100e',f:{mh:'w',hl:1,ck:.8,mu:'thin',bt:4.2,sm:.1,ey:1.06,sl:2.4,nw:5}},
'Әбілхан Қастеев':{ns:[1.2,1,1],jw:.05,hd:[1.07,1,1.02],robe:'#4a5a78',b:['apron',{}],hat:'tqb',hc:'#2a2430',hr:'short',hair:'#8a8a8c',f:{hl:1,fu:1,hc:'#6a6a6c',wr:2,bt:4.4,sm:.5}},
'Димаш Құдайберген':{jw:.18,hd:[.92,1,1.10],trim:0,robe:'#dfe3f0',pants:'#17171f',boot:'#0c0c10',s:1.07,skin:'#efc9a6',coat:1,b:['glitter',{}],hr:'pop',hair:'#1a1214',f:{mh:'w',ck:.7,ey:1.14,eh:6.6,bt:4.8,sm:.3,lip:'#b85a52',bl:.16,nw:5}},
'Геннадий Головкин':{ns:[1.2,1,1],jw:.06,hd:[1,1.02,1.08],bare:1,skin:'#dfae84',shorts:'#1c4aa0',glove:'#c8202a',b:['boxer',{}],hr:'crew',hair:'#5a4030',f:{ck:.7,mh:'r',hc:'#4a3224',bt:4.4,ba:.5,sm:.15,shave:1,sl:.8,nw:7}},
'Қарсылас':{jw:.02,hd:[1.05,1.02,1.03],bare:1,skin:'#a86e4a',shorts:'#2a2a30',glove:'#22252c',b:['boxer',{}],hr:'crew',f:{sq:1,mh:'r',bt:5,ba:1.4,sm:-.3,shave:1,nw:8}},
'Мұғалім':{jw:.16,hd:[.98,1,1.03],f:{mh:'r',gl:'round',wr:1,bt:3.4,sm:.2,ls:1,lip:'#a8443e'},hr:'bun',fem:1,b:['dress',{a:'#e8d8f0'}]},
'Режиссер':{jw:.08,hd:[1.03,1,1.05],b:['leather',{}],hr:'curl',hat:'cap',f:{gl:'sq',be:'goat',bt:4.6,sm:.5}},
'Білге қаған':{jw:.03,hd:[1.05,1,1.06],robe:'#7a2a24',coat:1,trim:1,b:['armor',{c:'#c0923a'}],hat:'crownm',hr:'long',f:{hl:1,ck:1,mu:'long',be:'goat',bt:5.4,ba:.8,sm:.05}},
'Йоллығ тегін':{jw:.12,hd:[.96,1,1.04],robe:'#3a5a7a',coat:1,trim:1,b:['chapan',{c:'#3a5a7a'}],hr:'long',band:'#d9b25a',f:{ck:.6,mu:'thin',bt:4.4,sm:.25}},
'Сұлтан Бейбарыс':{jw:.05,hd:[1.02,1,1.07],robe:'#1f5a4a',long:1,cape:'#c08a2a',b:['chapan',{c:'#1f5a4a',a:'#ffd86a',belt:'#8a1f1f'}],hat:'turb',skin:'#e0b48a',f:{hk:1,ck:.9,hc:'#4a3020',ic:'#4a7a9a',be:'goat',mu:'thick',bt:5.8,ba:1.4,sm:-.1}},
'Біржан сал':{jw:.10,hd:[1,1,1.05],robe:'#a82430',coat:1,trim:1,b:['chapan',{c:'#a82430',a:'#ffd86a'}],hat:'bork',hc:'#a82430',f:{dm:1,ck:.6,mu:'curl',bt:4.8,sm:.6,ey:1.05}},
'Ақын Сара':{jw:.18,hd:[.96,1,1.02],robe:'#f6f1e8',long:1,fem:1,b:['vest',{c:'#1f7a78'}],sleeve:'#f6f1e8',hat:'uki',hc:'#1f7a78',braid:1,f:{dm:1,ls:1,ey:1.14,eh:6.8,bt:3.2,lip:'#c03a40',sm:.6,bl:.4,nw:4.4,mw:10}},
'Бүркітші':{jw:.04,hd:[1.04,1,1.04],robe:'#6a4a2c',coat:1,b:['sheep',{}],hat:'tym',hc:'#8a3a22',f:{hl:1,ck:1.2,mu:'long',be:'goat',wr:2,bt:5,sm:.3}},
'Бүркітші қыз':{jw:.14,hd:[1.05,1,.98],robe:'#8a2430',coat:1,fem:1,b:['sheep',{}],hat:'tym',hc:'#c98a4a',braid:1,f:{fu:1,ls:1,ey:1.16,eh:7,bt:3.4,sm:.8,bl:.5,lip:'#b8443e',nw:4.6}}
};
/* everyday people: a face is picked from the figure's own number */
const CROWD={m:[{sm:.4},{mu:'brush',sm:.3},{bt:5.4,sm:.1},{gl:'sq',sm:.4},{be:'goat',mu:'thin',sm:.3},{sm:.8,teeth:1},{wr:2,mu:'thick',hc:'#6a6460',sm:.3},{shave:1,bt:4.8,sm:.2}],
 f:[{ls:1,sm:.5,lip:'#b8443e',bl:.36,ey:1.1,nw:4.6,bt:3.2},{ls:1,sm:.8,lip:'#c03a40',bl:.4,ey:1.14,eh:6.8,nw:4.4,bt:3},{ls:1,gl:'round',sm:.4,lip:'#a8443e',nw:4.6,bt:3.2},{ls:1,sm:.3,lip:'#9a3a4a',ey:1.06,nw:5,bt:3.4,bl:.3}],
 e:[{ls:1,wr:3,hc:'#8a8480',bt:3.2,sm:.5,eh:5},{wr:2,ls:1,hc:'#7a7470',bt:3.4,sm:.3,eh:5}],o:[{wr:3,be:'full',mu:'long',hc:'#e8e6e2',bt:5,sm:.3,eh:5},{wr:2,mu:'long',hc:'#b8b4b0',bt:5,sm:.4}],
 k:[{ey:1.26,eh:7.6,bt:3.4,sm:.9,teeth:1,bl:.46,nw:4.4},{ey:1.24,eh:7.4,bt:3.2,sm:.5,bl:.46,nw:4.2},{ey:1.24,eh:7.4,bt:3.2,sm:.7,ls:1,bl:.5,nw:4.2,lip:'#c0504a'}]};
const HAIRF=['bob','long','bun','pony'],HAIRM=['short','side','crew','swept'];
function look(o,name,n){const C=CHAR[name]&&!o.raw?{...o,...CHAR[name]}:o,l={...C};const kid=(C.s||1)<.85,fem=C.fem||C.lh||C.braid||C.hat==='kim'||C.hat==='sauk';l.kid=kid;l.fem=fem;
  l.skin=C.skin||pick2(['#e2b288','#d9a77a','#cf9a6c','#ebc19a'],n);l.hair=C.hair||'#17110f';
  const old=C.beard&&(C.beard==='#f2f2f2'||C.beard==='#dddddd'||C.beard==='#ddd'||C.beard==='#ffffff'||C.beard==='#d8d8d8');
  let f=C.f;if(!f){const g=kid?(fem?[CROWD.k[2]]:CROWD.k.slice(0,2)):C.hat==='kim'?CROWD.e:fem?CROWD.f:old?CROWD.o:CROWD.m;f={...pick2(g,n)};if(C.beard&&!old){f.be=n%2?'full':'goat';f.mu='thick';f.hc=C.beard==='#2a1a12'?C.beard:'#1a1210'}if(C.mus&&!f.mu)f.mu=['thick','curl','thin'][n%3];if(C.glas)f.gl=n%2?'round':'sq';if(old&&!C.lbeard)l.lbeard='#e8e6e2'}
  l.fi=face(f);l.fo=f;
  const rb=l.robe=C.bare?l.skin:(C.robe||'#445566');let b=C.b;
  if(!b&&!C.bare){const a=C.trim&&C.trim!==1?C.trim:G1;b=C.star?['mil',{c:rb,med:C.medal?2:0}]:C.plates?['scales',{c:rb}]:C.medal?['mil',{c:rb,med:3}]:C.hat==='bor'?['armor',{c:rb}]:C.hat==='hard'&&(rb==='#c86a1a')?['miner',{}]:C.trim&&C.hat==='helm'?['sokol',{}]:rb==='#eef1f4'?['lab',{}]:C.trim||C.hat==='tym'||C.hat==='k'||C.hat==='tq'?(fem?['dress',{a}]:['chapan',{c:rb,a}]):C.hat==='kim'?['dress',{a}]:C.hat==='tur'?['robe',{}]:kid?['tee',{v:n%3}]:['tee',{v:[3,0,1,2,3][n%5]}]}
  if(C.bare&&!b)b=['boxer',{}];l.bi=b?body(b[0],b[1]):0;l.kind=b?b[0]:'';
  if(l.trim===undefined||l.trim===0)l.trim=0;l.coat=C.coat||(!C.short&&!C.long&&(l.kind==='chapan'));
  l.sl=C.sleeve||(C.bare?l.skin:shade(rb,.93));l.pn=C.pants||'#33281f';l.bt=C.boot||'#1f1510';l.gv=C.glove||l.skin;
  l.hs=C.hr||(C.lh?HAIRF[n%4]:C.braid?'braids':fem?'long':HAIRM[n%4]);if(C.hat==='mop'){l.hs='tsoi';l.hat=0}if(C.hat==='bun'){l.hs='bun';l.hat=0}
  l.hm=C.hm||(kid?.80:.655);const q=(k,m)=>1+((n*k)%7-3)*m;l.hd=C.hd||(kid?[1.04,1,.98]:[q(3,.022),1,q(5,.02)]);l.jw=C.jw===undefined?(fem?.17:kid?.06:[.06,.1,.13][n%3]):C.jw;l.hk=C.hk||2.35;l.ns=C.ns||(kid?[.8,.8,.8]:fem?[.84,.9,.86]:[1,1,1]);return l}
const pick2=(a,n)=>a[n%a.length];

/* ======================= bodies in motion ======================= */
const HOT=[];let DT=0,FC=0;const FST=new Map();
let fX=0,fY=0,fZ=0,fA=0,fC=1,fS=0,fs=1;
const P=(lx,ly,lz,w,d,h,col,mat=0,em=0,kh=2,kv=2,tp=0,pt=0,ro=0,ry=0)=>smo(fX+(lx*fC-ly*fS)*fs,fY+(lx*fS+ly*fC)*fs,fZ+lz*fs,fA+ry,w*fs,d*fs,h*fs,pt,col,mat,em,kh,kv,tp,ro);
/* a limb from a to b, wider or thinner at b by tp */
const LB=(ax,ay,az,bx,by,bz,w,col,mat=0,tp=0,kv=4,ex=.5,em=0)=>{const x=ax-bx,y=ay-by,z=az-bz,L=Math.hypot(x,y,z)||.01;P((ax+bx)/2,(ay+by)/2,(az+bz)/2,w,w,L+w*ex,col,mat,em,2,kv,tp,Math.acos(Math.max(-1,Math.min(1,z/L))),0,Math.atan2(x,-y))};
/* two-bone joint; result in K (mid) and E (end) */
const K=[0,0,0],E=[0,0,0];
function ik(hx,hy,hz,tx,ty,tz,a,b,px,py,pz){let dx=tx-hx,dy=ty-hy,dz=tz-hz,L=Math.hypot(dx,dy,dz)||.01;const M=(a+b)*.998;dx/=L;dy/=L;dz/=L;if(L>M)L=M;if(L<abs(a-b)+.05)L=abs(a-b)+.05;const x=(a*a-b*b+L*L)/(2*L),h=Math.sqrt(Math.max(0,a*a-x*x)),k=px*dx+py*dy+pz*dz;px-=k*dx;py-=k*dy;pz-=k*dz;const n=Math.hypot(px,py,pz)||1;K[0]=hx+dx*x+px/n*h;K[1]=hy+dy*x+py/n*h;K[2]=hz+dz*x+pz/n*h;E[0]=hx+dx*L;E[1]=hy+dy*L;E[2]=hz+dz*L}
const NV=27,Vt=new Float32Array(NV);
/* pose vector: 0-2 right hand, 3-5 left hand (chest space), 6-9 right ankle + knee pole, 10-13 left, 14 pelvis z, 15 pelvis y, 16 sway,
   17 lean, 18 twist, 19 head yaw, 20 head pitch, 21 head roll, 22 23 foot pitch, 24 elbow pole */
function foot(p,S,lift,run){p-=floor(p);const st=run?.36:.6;if(p<st){const q=p/st;return[S*(.5-q),1.1+Math.pow(Math.max(0,q-.62)/.38,1.6)*1.5,q>.62?-(q-.62)*1.9:q<.16?(.16-q)*2.2:0]}const q=(p-st)/(1-st),e=q*q*(3-2*q);return[S*(-.5+e),1.1+1.5*(1-q)*(1-q)*(1-q)+sin(PI*Math.min(1,q*1.12))*lift*(1-.35*q),-.72*(1-q)*(1-q)+.35*q*q]}
function setPose(V,pose,o,ph,st,t){const s1=(f,k=1)=>sin(t*f+ph*k),j=sin(t*9+ph);
  V[0]=4.2;V[1]=.7;V[2]=7.7;V[3]=-4.2;V[4]=.7;V[5]=7.7;V[6]=1.9;V[7]=.3;V[8]=1.1;V[9]=0;V[10]=-1.9;V[11]=-.2;V[12]=1.1;V[13]=0;V[14]=9.76+.03*s1(1.7);V[15]=0;V[16]=.35*sin(t*.3+ph);V[17]=.015*s1(1.3);V[18]=.05*s1(.6);V[19]=.42*sin(t*.37+ph)*Math.max(0,sin(t*.21+ph*2)+.4);V[20]=.05*s1(.9);V[21]=.05*s1(.5,2);V[22]=0;V[23]=0;V[24]=0;V[25]=0;V[26]=0;
  const legsSit=()=>{V[14]=6.5;V[6]=2;V[7]=5.2;V[8]=1.1;V[10]=-2;V[11]=5;V[12]=1.1;V[16]=0;V[9]=V[13]=.1},legsFloor=()=>{V[14]=1.7;V[6]=-1.6;V[7]=4.4;V[8]=1;V[10]=1.8;V[11]=3.4;V[12]=1.1;V[9]=V[13]=1;V[16]=0;V[22]=V[23]=.2};
  switch(pose){
   case'walk':case'run':{const R=pose==='run',G=o.G||GAIT0,k=o.k===undefined?1:o.k,S=(R?12.4:8.9*G.st)*k,f=st.g/(2*PI),a=foot(f,S,R?4.4:1.5*G.bob,R),b=foot(f+.5,S,R?4.4:1.5*G.bob,R),c=cos(st.g),q=sin(st.g),h=Math.pow(abs(c),1.5);V[7]=a[0];V[8]=a[1];V[22]=a[2];V[11]=b[0];V[12]=b[1];V[23]=b[2];V[6]=1.3*G.nar;V[10]=-1.3*G.nar;V[14]=R?9.5+.75*(1-abs(sin(st.g+.7)))*k:9.78-.46*h*k*G.bob;V[16]=.42*q*k*G.sw;V[17]=(R?.2:.03)*k+G.ln;V[18]=-.15*c*k;V[24]=0;V[25]=.55*c*k;V[26]=.24*q*k*G.sw;
     const arm=(sw,i)=>{sw*=k;if(R){V[i]=i?-3.3:3.3;V[i+1]=1.6+4.4*sw;V[i+2]=12.2+2*sw}else{sw*=G.arm;const A=sw*.5+.06,L=8.6-(sw>0?1.35*sw:.1*sw);V[i]=(i?-1:1)*(4.05*G.out-.7*Math.max(0,sw));V[i+1]=.5+L*sin(A);V[i+2]=15.9-L*cos(A)/1.07}};const u=R?0:.28;arm(-cos(st.g-u),0);arm(cos(st.g-u),3);
     V[19]=.2*sin(t*.31+ph)-V[18];V[20]=.03*sin(st.g*2+.6)-G.ln*.8;V[21]=-.03*q;break}
   case'wave':V[0]=6.4+1.6*sin(t*7+ph);V[1]=1.6;V[2]=22.6-.4*abs(j);V[24]=1;V[21]=.1*s1(3);break;
   case'cheer':{const h=Math.max(0,sin(t*7+ph));V[0]=5.4+.6*j;V[2]=22.6+2*sin(t*7+ph);V[3]=-5.4+.6*j;V[5]=22.6+2*sin(t*7+ph+.7);V[1]=V[4]=1.4;V[14]=9.6+h*1.9;V[8]=V[12]=1.1+h*1.7;V[22]=V[23]=-h*.5;V[20]=-.16;V[24]=1;break}
   case'talk':gest(V,t,ph,1);break;
   case'point':V[0]=3.4;V[1]=8;V[2]=16.6+.4*s1(1.7);V[18]=-.18;V[17]=.05;break;
   case'hold':V[0]=2.5;V[1]=5.4;V[2]=12.6;V[3]=-2.5;V[4]=5.4;V[5]=12.6;break;
   case'up':V[0]=4.6+.2*s1(2);V[1]=1.4;V[2]=24.2;V[24]=1;V[20]=-.18;break;
   case'work':V[0]=2.4+.9*sin(t*5+ph);V[1]=6.6;V[2]=10.6+.9*j*.6;V[3]=-2.6+.7*sin(t*4+ph);V[4]=6.4;V[5]=10.4;V[17]=.16;V[20]=.24;V[19]=.1*s1(1.1);break;
   case'hit':{const p=(t*.62+ph*.37)%1,u=p<.55?p/.55:1-(p-.55)/.14,k=p<.55?u*u*(3-2*u):Math.max(0,u);V[0]=2.8;V[1]=6.6-5.4*k;V[2]=9.6+13*k;V[3]=-1;V[4]=6.4-4.4*k;V[5]=9.2+11*k;V[17]=.3-.42*k;V[14]=9.2+.5*k;V[7]=1.8;V[11]=-2.4;V[20]=.2-.2*k;V[24]=.6;break}
   case'guard':V[0]=1.9;V[1]=4.4;V[2]=18.2;V[3]=-2.2;V[4]=5;V[5]=18.4;bounce(V,t,ph);break;
   case'jab':{bounce(V,t,ph);V[0]=1.9;V[1]=4.2;V[2]=18.2;V[3]=-2.2;V[4]=5;V[5]=18.4;const p=(t*1.15+ph)%1;const a=p<.16?sin(p/.16*PI):0,b=p>.3&&p<.5?sin((p-.3)/.2*PI):0,h=p>.66&&p<.86?sin((p-.66)/.2*PI):0;V[4]+=a*6;V[3]+=a*2.6;V[1]+=b*6.4;V[0]-=b*1.8;V[18]=b*.55-a*.3+h*.7;V[0]+=h*2.4;V[1]+=h*4.4;V[2]+=h*.8;V[17]=.12+.14*(a+b);break}
   case'lie':V[14]=2;V[17]=-1.47;V[6]=1.3;V[7]=10.4;V[8]=1.5;V[10]=-1.3;V[11]=10.2;V[12]=1.5;V[22]=V[23]=1.25;V[0]=3.5;V[1]=1.5+.12*s1(1.3);V[2]=8.8;V[3]=-3.5;V[4]=1.5+.12*s1(1.3);V[5]=8.8;V[16]=V[18]=V[19]=V[20]=V[21]=0;break;
   case'kneel':V[14]=6.3;V[6]=2;V[7]=4;V[8]=1.1;V[10]=-1.9;V[11]=-5.2;V[12]=.9;V[23]=-1.1;V[0]=2.4;V[1]=5;V[2]=10.8;V[3]=-3.4;V[4]=2.4;V[5]=9.4;V[16]=0;break;
   case'seiza':V[14]=4.5;V[6]=1.7;V[10]=-1.7;V[7]=V[11]=-2.3;V[8]=V[12]=.9;V[22]=V[23]=-1.2;V[0]=2.5;V[1]=4.2;V[2]=10.4;V[3]=-2.5;V[4]=4.2;V[5]=10.4;V[16]=0;break;
   case'squat':V[14]=4.2;V[6]=2.6;V[10]=-2.6;V[7]=V[11]=1.6;V[8]=V[12]=1.1;V[17]=.28;V[0]=2.2;V[1]=6;V[2]=9.6;V[3]=-2.2;V[4]=6;V[5]=9.6;V[9]=V[13]=.5;V[16]=0;break;
   case'bow':{const k=.5+.5*sin(t*.9+ph);V[17]=.5+.32*k;V[14]=9.4;V[15]=-.8;V[0]=.6;V[1]=4;V[2]=12.4;V[3]=-.8;V[4]=4;V[5]=11.6;V[20]=.2;V[16]=0;break}
   case'lean':V[17]=.46;V[15]=-2;V[14]=9.5;V[0]=2.7;V[1]=6.6;V[2]=12.8;V[3]=-2.7;V[4]=6.6;V[5]=12.8;V[20]=-.12;V[7]=-1.6;V[11]=-2.6;V[24]=.8;break;
   case'stoop':V[17]=.82;V[15]=-1.4;V[14]=9;V[0]=1.9+.8*s1(4);V[1]=7.6;V[2]=10.4+.7*s1(4,2);V[3]=-1.9+.8*s1(4,3);V[4]=7.6;V[5]=10.4;V[20]=.1;V[7]=1.6;V[11]=-1.2;break;
   case'step':V[7]=3.8;V[11]=-2.6;V[12]=1.5;V[23]=-.25;V[14]=9.3;V[17]=.06;V[16]=0;break;
   case'tug':{const q=sin(t*2.3+ph);V[17]=-.36-.10*q;V[14]=8.5;V[15]=-1.6-.6*q;V[7]=4.4;V[11]=-1.8;V[0]=1.4;V[1]=6.6+q*.5;V[2]=13.2;V[3]=-1.2;V[4]=5+q*.5;V[5]=12.6;V[16]=0;break}
   case'grip':{const q=sin(t*1.7+ph);V[17]=.62;V[14]=8.1+.3*q;V[15]=-1.2;V[7]=2.6+q;V[11]=-2.8+q;V[6]=2.6;V[10]=-2.6;V[0]=3.4;V[1]=7.4;V[2]=14.6;V[3]=-3.2;V[4]=7.2;V[5]=12.4;V[16]=.7*q;V[24]=1;V[20]=-.1;break}
   case'swim':{const q=t*3+ph;V[17]=1.1;V[14]=6;V[0]=3.4;V[1]=3+4*sin(q);V[2]=16+4*cos(q);V[3]=-3.4;V[4]=3-4*sin(q);V[5]=16-4*cos(q);V[7]=-5+sin(q*2);V[11]=-5-sin(q*2);V[8]=V[12]=3;break}
   case'dance':{const a=sin(t*2.4+ph),b=sin(t*2.4+ph+1.4);V[0]=6.6;V[1]=1.6+a;V[2]=16.5+5.6*a;V[3]=-6.6;V[4]=1.6-a;V[5]=16.5-5.6*a;V[24]=1;V[16]=1.1*b;V[18]=.36*a;V[21]=.16*b;V[14]=9.5+.35*abs(sin(t*4.8+ph));V[8]=1.1+Math.max(0,b)*1.5;V[12]=1.1+Math.max(0,-b)*1.5;break}
   case'float':V[0]=5.4+s1(.8);V[1]=3.2;V[2]=14.5+1.6*s1(.9);V[3]=-5.6;V[4]=2.6+s1(.7);V[5]=13.4+1.4*s1(.6);V[24]=1;V[7]=1.6+s1(.7);V[8]=2;V[11]=-1.8;V[12]=2.4+.5*s1(.5);V[17]=.12;V[21]=.12*s1(.4);break;
   case'sit':legsSit();V[0]=2.6;V[1]=5.4;V[2]=10.6;V[3]=-2.6;V[4]=5.4;V[5]=10.6;break;
   case'ride':V[14]=6.5;V[6]=4.1;V[7]=1.6;V[8]=-.4;V[10]=-4.1;V[11]=1.6;V[12]=-.4;V[9]=V[13]=.5;V[0]=1;V[1]=5.8;V[2]=12;V[3]=-1;V[4]=5.8;V[5]=12;V[16]=0;V[17]=.1;break;
   case'write':legsSit();V[0]=2+.5*sin(t*6+ph)+.6*s1(.6);V[1]=6.2+.25*cos(t*6+ph);V[2]=12.2;V[3]=-2.6;V[4]=6;V[5]=12.1;V[17]=.14;V[20]=.34;V[19]=0;break;
   case'play':legsSit();strum(V,t,ph,o);break;
   case'sitwave':legsSit();V[0]=5.6+1.3*sin(t*6+ph);V[1]=1.6;V[2]=22.6;V[3]=-2.6;V[4]=5.4;V[5]=10.8;V[24]=1;break;
   case'floor':legsFloor();V[0]=2.8;V[1]=4.4;V[2]=11.6;V[3]=-2.8;V[4]=4.4;V[5]=11.6;break;
   case'floorplay':legsFloor();strum(V,t,ph,o);break;
   case'clap':{legsFloor();const k=abs(sin(t*4.4+ph));V[0]=.8+2.4*k;V[1]=5.6;V[2]=14.6;V[3]=-.8-2.4*k;V[4]=5.6;V[5]=14.6;V[20]=.05*j;break}
   default:{const w=Math.tanh(3.4*sin(t*.17+ph*2.1+st.n)),wp=Math.max(0,w),wn=Math.max(0,-w),lf=1-w*w;V[16]+=w*.62;V[10]-=wp*.35;V[6]+=wn*.35;V[11]+=1.2*wp;V[7]+=1.2*wn;V[12]+=w>0?lf*.7:0;V[8]+=w<0?lf*.7:0;V[18]+=w*.06;V[26]+=w*.3;V[21]-=w*.04;V[14]-=.12*lf;
    if(!o.it||o.it==='bag'){const v=st.n%6;
     if(v===1){V[3]=-4.2;V[4]=.2;V[5]=10.9;V[24]=.35}else if(v===2){V[0]=.7;V[1]=3;V[2]=8.9;V[3]=-.7;V[4]=3.2;V[5]=8.7}else if(v===3){V[0]=.9;V[1]=-2.7;V[2]=9.4;V[3]=-.9;V[4]=-2.8;V[5]=9.6}else if(v===4){V[0]=-2.1;V[1]=3.3;V[2]=13.5;V[3]=2.3;V[4]=3.9;V[5]=12.9}else if(v===5){V[0]=3.8;V[1]=1.1;V[2]=9.3;V[24]=.15}
     const q=t/9.5+ph*1.7+st.n*.13,k=floor(q),u=(q-k)*3.4;if(u<1&&o.id!=='still'){const e=Math.min(1,Math.min(u,1-u)*5),E2=e*e*(3-2*e),a=(k*7+st.n)%5,to=(i,x,y,z)=>{V[i]+=(x-V[i])*E2;V[i+1]+=(y-V[i+1])*E2;V[i+2]+=(z-V[i+2])*E2};
      if(a===0){to(0,.7,3.1,18.5+.25*sin(t*5));V[20]+=.1*E2}else if(a===1){to(3,-.9,4.6,14.8);V[20]+=.3*E2;V[19]+=(-.25-V[19])*E2}else if(a===2)V[19]+=(.75*sin(u*6.28)-V[19])*E2;else if(a===3){to(0,2.3,-1.2,20.8+.3*sin(t*11));V[21]+=.12*E2}else{V[16]-=w*1.1*E2;V[21]-=w*.08*E2;V[18]-=w*.1*E2}}}}
  }}
/* arms are chosen apart from the legs: o.arm */
const both=(V,x,y,z)=>{V[0]=x;V[1]=y;V[2]=z;V[3]=-x;V[4]=y;V[5]=z},rh=(V,x,y,z,e)=>{V[0]=x;V[1]=y;V[2]=z;if(e!==undefined)V[24]=e},lh=(V,x,y,z)=>{V[3]=x;V[4]=y;V[5]=z};
const ARM={
 clap:(V,t,ph)=>{const k=abs(sin(t*4.4+ph));both(V,.6+2.4*k,5.8,15)},hold:V=>both(V,2.5,5.2,13),
 push:V=>{both(V,2.9,7.4,13.8);V[17]+=.16},pull:V=>{rh(V,2.2,-3.6,10);lh(V,-1,-3.8,10.6);V[17]+=.22},tow:V=>{rh(V,4.6,-3.4,10)},shoulder:V=>{rh(V,3.3,1.5,18.4,.7)},hug:V=>both(V,1.3,5.8,14),
 rhand:V=>{rh(V,6.2,1.2,9.4,.3)},lhand:V=>{lh(V,-6.2,1.2,9.4)},bata:(V,t)=>{both(V,1.9,4.7,15.2+.2*sin(t*1.5));V[20]+=.1},back:V=>both(V,.9,-2.7,9.4),fold:V=>{rh(V,-2.1,3.3,13.5);lh(V,2.3,3.9,12.9)},hips:V=>{both(V,3.7,.5,10.5);V[24]=1},
 chin:(V,t)=>{rh(V,.8,3.2,18.1+.15*sin(t*2));lh(V,1.4,3.5,13.3)},eyes:(V,t)=>{rh(V,2,3.3,20.9,.9);V[19]+=.35*sin(t*.7)},heart:V=>rh(V,-.7,3.5,14.6),salute:V=>rh(V,3,1.9,20.7,1),cry:(V,t)=>{both(V,.9,3.5,18.2+.3*sin(t*5));V[20]+=.34;V[17]+=.1},
 drink:(V,t,ph)=>{const k=Math.max(0,Math.min(1,sin(t*.8+ph)*2.4-.9));rh(V,1.6-.9*k,5.2-1.9*k,12.6+5.2*k);V[20]-=.22*k},eat:(V,t,ph)=>{const k=Math.max(0,sin(t*1.9+ph));rh(V,1.9-1.2*k,5.4-2*k,11.4+6*k)},offer:(V,t,ph)=>{both(V,1.9,6.9+.4*sin(t*1.4+ph),13.6)},
 ear:V=>rh(V,2.9,.8,18.7,.5),open:(V,t,ph)=>both(V,7.4,2.2,15.6+.8*sin(t*1.6+ph)),down:V=>both(V,4.1,.4,7.9),ropes:(V,t,ph)=>{const a=sin(t*3+ph);rh(V,1.3,5.4+a*1.4,14);lh(V,-1.3,5.4-a*1.4,13)},
 aim:V=>{rh(V,1.5,3.5,17);lh(V,-.9,7.4,17.6);V[20]=0;V[18]-=.12},draw:(V,t,ph)=>{const p=(t*.34+ph)%1,k=p<.55?Math.min(1,p/.45):p<.62?1-(p-.55)/.03:0;lh(V,-1.2,8.3,17.2);rh(V,.9,5.9-4.7*Math.max(0,k),17.3,.9);V[18]-=.3},
 type:(V,t,ph)=>{rh(V,1.9+.5*sin(t*9+ph),6.3,12+.35*sin(t*17+ph));lh(V,-1.9+.5*sin(t*8+ph),6.3,12+.35*sin(t*15+ph+1))},stir:(V,t,ph)=>{rh(V,1.2+1.9*cos(t*2.6+ph),6.4+1.5*sin(t*2.6+ph),11.8);V[17]+=.08},
 rub:(V,t,ph)=>{const q=sin(t*5+ph);both(V,1.9,6.4+q,11.2);V[17]+=.16},scoop:(V,t,ph)=>{const q=sin(t*1.5+ph);both(V,1.9,6.6-.8*q,8.6+2.6*q);V[17]+=.3-.16*q},saw:(V,t,ph)=>{rh(V,1.9,4.6+2.4*sin(t*5+ph),12.6);lh(V,-2.6,5.6,11.4);V[17]+=.12},
 rein:V=>{both(V,1.2,5.9,12.3)},whip:(V,t,ph)=>{const k=Math.max(0,sin(t*3+ph));rh(V,4.4,2.2+2.6*k,20.5-5*k,1)},beg:(V,t,ph)=>{both(V,.5,5.2,15.4+.35*sin(t*4+ph))},shake:(V,t,ph)=>{rh(V,.3,6.9,12.9+.4*sin(t*8))},pat:(V,t,ph)=>{rh(V,2,6.6,14.8+.6*Math.max(0,sin(t*3+ph)))},
 conduct:(V,t,ph)=>{const a=sin(t*3.4+ph),b=cos(t*3.4+ph);rh(V,4.2+2*a,5,17+3*b*b);lh(V,-4.2-1.6*a,4.6,15+2.6*b)},throw:(V,t,ph)=>{const p=(t*.5+ph)%1,k=p<.5?p*2:p<.6?1-(p-.5)*10:0;rh(V,3.6,5.4-7*k,13+8*k,.8);V[18]-=.35*k},
 write:(V,t,ph)=>{rh(V,1.9+.5*sin(t*6+ph)+.6*sin(t*.6+ph),6.3,12.6);lh(V,-2.6,5.8,12);V[20]+=.16},paint:(V,t,ph)=>{rh(V,2.6+1.4*sin(t*1.7+ph),7,16.6+1.6*sin(t*2.3+ph),.5);lh(V,-3,4.6,12.6)},hail:(V,t,ph)=>{rh(V,5.8+1.5*sin(t*7+ph),1.6,22.4,1)},up:V=>{rh(V,4.4,1.6,24,1)},both:(V,t,ph)=>{both(V,5.2,1.6,22.8+.5*sin(t*3+ph));V[24]=1},tap:(V,t,ph)=>{rh(V,2.2,6.4,13.8+.7*Math.max(0,sin(t*6+ph)))},show:(V,t,ph)=>{rh(V,6.2,4,15.4+.5*sin(t*1.3+ph),.5)}};
/* everyone walks in a way of their own: the old stoop, batyrs swing their shoulders, children hop */
const GAIT0={st:1,sw:1,arm:1,bob:1,ln:0,nar:1,out:1};
const gaitOf=(l,name)=>{const q=((name?[...name].reduce((a,c)=>(a*31+c.charCodeAt(0))%997,3):5)%9-4)*.018,g=(st,sw,arm,bob,ln,nar,out)=>({st:st+q,sw:sw-q,arm:arm+q*2,bob:bob+q,ln,nar,out}),old=l.fo&&l.fo.wr>=3||l.lbeard&&/^#[c-f]/.test(l.lbeard),r=l.gt?g(...l.gt):l.kid?g(1.06,.9,1.15,1.5,0,1,1):old?g(.8,.8,.55,.6,.12,1.15,1):l.fem?g(.9,1.35,.85,.85,0,.45,.92):l.hat==='bor'||l.wide||l.kind==='armor'?g(1.05,1.5,1.05,1.1,.02,1.3,1.14):g(1,1,1,1,.01,1,1);/* a long hem shortens the step */if(l.long){r.st*=.74;r.bob*=.55;r.nar*=.7}return r};
const bounce=(V,t,ph)=>{const h=abs(sin(t*4.2+ph));V[14]=9+.7*h;V[8]=V[12]=1.1+.25*h;V[7]=2.4;V[11]=-2.4;V[6]=2.2;V[10]=-2.2;V[17]=.1;V[18]=.12*sin(t*2.1+ph);V[16]=.8*sin(t*2.1+ph);V[20]=.1;V[24]=.3};
function gest(V,t,ph,k){const q=t*.42+ph,b=sin(q*PI*2),on=Math.max(0,Math.min(1,b*2.2+.55)),on2=Math.max(0,Math.min(1,sin(q*PI*2+2.2)*2-.35)),a=sin(t*4.1+ph)*.75+.35*sin(t*7.3+ph),mv=(i,x,y,z,e)=>{V[i]+=(x-V[i])*e;V[i+1]+=(y-V[i+1])*e;V[i+2]+=(z-V[i+2])*e};mv(0,2.9+a*.5,4.7+a*.35,12.9+a*1.1,on);mv(3,-2.9-a*.5,4.5,12.3-a*.9,on2);V[20]+=.06*sin(t*4.1+ph)*on;V[21]+=.05*sin(t*1.7+ph);V[18]+=.05*a*k*on;V[17]+=.02*on}
function strum(V,t,ph,o){if(o.it==='kobyz'){V[0]=1.5+4*sin(t*2.4);V[1]=6.8;V[2]=10.4;V[3]=-4+.5*sin(t*.9);V[4]=4.4;V[5]=16+1.2*sin(t*.9);V[24]=.5;V[20]=.14;V[21]=.1*sin(t*1.2);return}const r=t*(o.tempo||11)+ph;V[0]=1.8+.3*sin(r*.5);V[1]=5.5;V[2]=12.4+.95*sin(r);const n=floor(t*2.2+ph)*1.7;V[3]=-7+2.1*sin(n);V[4]=4.7;V[5]=16-1*sin(n)*.9;V[24]=.35;V[20]=.12+.05*sin(r*.25);V[21]=.10*sin(r*.25)}
const SPK={},SPOS={};
/* somebody well known takes the place of an extra: keeps what is being done, not the looks */
const castO=o=>({it:o.it,id:o.id,pid:o.pid,k:o.k,tempo:o.tempo,ag:o.ag,cst:o.cst});
/* people are drawn larger than the furniture would ask for, as in a comic: faces stay readable */
const SITP={lie:1,seiza:1,kneel:1,squat:1,sit:1,play:1,write:1,sitwave:1,floor:1,floorplay:1,clap:1},FIG=1.24,FIGS=1.14,fig=p=>SITP[p]?FIGS:FIG;
/* o: robe,trim,pants,boot,skin,hair,hat,hc,beard,mus,braid,long,glas,bare,it(em),s(cale) */
/* where the elbow points: back when the arm hangs, down when the hand is in front, out when it is raised */
const EP=[0,0,0],elbow=(m,u,ep)=>{const s=Math.max(0,Math.min(1,u+1)),r=Math.max(0,Math.min(1,u));EP[0]=m*(.10+.30*s+.75*r+ep*.45);EP[1]=-1+.72*s+.42*r;EP[2]=-.05-.95*s+.85*r;return EP};
function man(x,y,yaw,o,pose='stand',name,z=0){
  const key=(SID||'~')+(o.id!==undefined?'#'+o.id:FC++);if(!o.cst){const q=castName(name);if(q===undefined)return;if(q!==name)o=castO(o);name=q}let st=FST.get(key);
  if(!st||st.nm!==name||st.rb!==o.robe||st.ht!==o.hat){const n=[...key].reduce((a,c)=>(a*31+c.charCodeAt(0))%9973,7);st={nm:name,rb:o.robe,ht:o.hat,n,l:look(o,name,n),v:new Float32Array(NV),f:new Float32Array(NV),k:1,p:pose,g:n%7,x,y,new:1};FST.set(key,st)}
  if(SID&&CHAR[name]){const q=CAST[SID]||(CAST[SID]={});if(!q[name])q[name]=o}
  const l=st.l,t=T,ph=st.n%10,s0=l.s||1,s=fs=s0*fig(pose),V=st.v,G=st.gt||(st.gt=gaitOf(l,name));
  /* the gait follows the distance really covered, so feet do not slide */
  {const d=Math.hypot(x-st.x,y-st.y);st.g+=d>.002&&d<12?d/((pose==='run'?17.2:14.9*G.st)*s*(o.k||1))*2*PI*(pose==='run'?.72:1):(pose==='walk'||pose==='run')&&d<=.002?DT*5.5:0;st.x=x;st.y=y}
  const pk=o.arm?pose+'|'+o.arm:pose;if(pk!==st.p){st.f.set(V);st.k=0;st.p=pk}const LIE=pose==='lie';
  const spk=SPK[SID||o.pid],me=spk&&spk.on&&name!==undefined&&spk.name===name&&(spk.key===undefined||spk.key===key);if(spk&&spk.on&&spk.name===name&&spk.key===undefined&&(!spk.want||spk.want===key))spk.key=key;
  const it=o.it||l.it;setPose(Vt,pose,{it,k:o.k,tempo:o.tempo,G},ph,st,t);if(o.arm&&ARM[o.arm])ARM[o.arm](Vt,t,ph);if(o.ln)Vt[17]+=o.ln;
  if(me&&!o.arm&&(pose==='stand'||pose==='point'||pose==='hold'&&!it||pose==='up'&&!it))gest(Vt,t,ph,1);
  if(me&&!o.arm&&(pose==='sit'||pose==='floor'||pose==='write'||pose==='seiza')){const q=sin(t*2.7+ph);Vt[0]=3.4+q;Vt[1]=5.4;Vt[2]=14+q*1.4;Vt[20]=.08*sin(t*3.7)}
  /* listeners look at whoever speaks */
  if(o.at&&!LIE){let a=Math.atan2(-(o.at[0]-x),o.at[1]-y)-yaw;a=Math.atan2(sin(a),cos(a));if(abs(a)<1.9)Vt[19]=Math.max(-1.1,Math.min(1.1,a));if(o.at[2]!==undefined)Vt[20]=-Math.atan2(o.at[2]-z-24*s0,Math.hypot(o.at[0]-x,o.at[1]-y)+4)*.9}
  else if(spk&&spk.on&&!me&&spk.x!==undefined&&pose!=='write'&&pose!=='walk'&&!LIE){let a=Math.atan2(-(spk.x-ox-x),spk.y-oy-y)-yaw;a=Math.atan2(sin(a),cos(a));if(abs(a)<1.5)Vt[19]=Math.max(-1,Math.min(1,a))}
  /* faces keep turning a little towards the viewer */
  if((pose!=='write'||CHAR[name])&&pose!=='jab'&&pose!=='guard'&&!LIE){const c=Math.atan2(sin(-PI/4-yaw),cos(-PI/4-yaw));if(abs(c)<2.4){const k=me?.3:pose==='walk'||pose==='run'?.3:.5,b=Math.max(-1.05,Math.min(1.05,c));Vt[19]=Vt[19]*(1-k)+b*k}}if(!LIE)Vt[20]-=pose==='walk'||pose==='run'?.2:.28;if(o.hp)Vt[20]+=o.hp;
  /* things in the hands */
  const seated=Vt[14]<8;
  if(it&&!o.arm)switch(it){case'staff':case'spear':case'flag':if(pose!=='up'&&pose!=='ride'){Vt[0]=5.7;Vt[1]=2.8;Vt[2]=13.6}else if(pose==='ride'){Vt[0]=5.2;Vt[1]=3;Vt[2]=14}break;case'book':case'tray':case'box':Vt[0]=2.9;Vt[3]=-2.9;Vt[1]=Vt[4]=it==='box'?5.6:6;Vt[2]=Vt[5]=it==='tray'?13.4:it==='box'?11.6:13;if(it==='book')Vt[20]=.3;break;case'camera':Vt[0]=3;Vt[1]=5;Vt[2]=19;Vt[3]=-.4;Vt[4]=5.6;Vt[5]=18;break;case'phone':if(pose==='stand'||pose==='walk'){Vt[0]=1.6;Vt[1]=5.6;Vt[2]=15.4;Vt[20]=.28;Vt[19]*=.2}break;case'mic':Vt[0]=1.9;Vt[1]=5;Vt[2]=15.6;break;case'rifle':if(pose==='stand'){Vt[0]=2;Vt[1]=4.4;Vt[2]=11;Vt[3]=-2.4;Vt[4]=5;Vt[5]=15.5}break;case'lighter':Vt[0]=4.4;Vt[1]=5;Vt[2]=15;Vt[3]=-4.6;Vt[4]=.6;Vt[5]=8.8;Vt[20]=-.2;break;case'dombra':if(!seated&&pose!=='talk')strum(Vt,t,ph,{});break}
  if(st.new){V.set(Vt);st.new=0}else if(st.k<1){st.k=Math.min(1,st.k+DT*3.2);const e=st.k*st.k*(3-2*st.k);for(let i=0;i<NV;i++)V[i]=st.f[i]+(Vt[i]-st.f[i])*e}else{V.set(Vt)}
  /* feet step while the body turns on the spot */
  if(pose!=='walk'&&pose!=='run'&&V[14]>8.6&&DT>0){let dy=st.yw===undefined?0:yaw-st.yw;dy=abs(Math.atan2(sin(dy),cos(dy)))/DT;st.tr=(st.tr||0)+(Math.min(1,dy/1.6)-(st.tr||0))*Math.min(1,DT*9);if(st.tr>.04){st.tg=(st.tg||0)+DT*8.5;const q=sin(st.tg)*st.tr;V[8]+=Math.max(0,q)*1.5;V[12]+=Math.max(0,-q)*1.5;V[22]-=Math.max(0,q)*.3;V[23]-=Math.max(0,-q)*.3;V[16]-=q*.4}}st.yw=yaw;
  /* the head always turns gradually */
  st.hy=st.hy===undefined?V[19]:st.hy+(V[19]-st.hy)*Math.min(1,DT*6);V[19]=st.hy;
  fX=ox+x;fY=oy+y;fA=yaw;fC=cos(yaw);fS=sin(yaw);
  const SD=SITP[pose]&&V[14]>4?(s-s0)*6.5:0,lg=.95*Math.max(0,Math.min(1,(V[14]-7)/2)),sd8=SD/s;
  const pz=V[14]+lg+Math.max(0,V[14]-6.5)*.93,py=V[15],px=V[16],ln=V[17],tw=V[18],cl=cos(ln),sl=sin(ln),ct=cos(tw),sT=sin(tw),bk=l.bulk?1.24:1,wd=(l.wide||1)*bk*(l.fem?.92:1),fr=l.fem;
  /* chest space -> figure space */
  fZ=z-SD;const cx=(a,b,c)=>(a*=.87,a*ct-(b*cl+(c-9.8)*1.07*sl)*sT+px),cy=(a,b,c)=>(a*=.87,a*sT+(b*cl+(c-9.8)*1.07*sl)*ct+py),cz=(a,b,c)=>pz+(c-9.8)*1.07*cl-b*sl;
  const Cx=(a,b,c,w,d,h,col,m,e,kh,kv,tp,pt=0,ro=0)=>P(cx(a,b,c),cy(a,b,c),cz(a,b,c),w,d,h,col,m,e,kh,kv,tp,-ln+pt,ro,tw);
  st.mv=(st.mv||0)+((pose==='walk'||pose==='run'?1:0)-(st.mv||0))*Math.min(1,DT*5);const MV=st.mv,br=1+.018*sin(t*1.35+ph);
  const rb=l.robe,lc=l.tights?l.tights:l.bare?l.skin:(l.long?shade(rb,.7):l.pn),tm=l.trim||l.coat&&l.kind==='chapan';
  /* legs */
  for(let i=0;i<2;i++){const m=i?-1:1,q=i?10:6,hx=px+m*1.5,hy=py+m*V[25],hz=pz+m*V[26]-.1,ax=V[q]*.9,ay=V[q+1]+py,az=V[q+2]+sd8,po=V[q+3];ik(hx,hy,hz,ax,ay,az,6.1+lg*.55,5.7+lg*.5,m*po*1.4+m*.12,1,po?.5:.12);
    const hem=l.long&&!seated;if(hem)for(let j=0;j<3;j++)K[j]+=(E[j]-K[j])*.42;else LB(hx,hy,hz,K[0],K[1],K[2],3.2*bk,lc,l.bare?0:CLOTH,.16,4,.35);LB(K[0],K[1],K[2],E[0],E[1],E[2],2.5*bk,l.tights?lc:l.bare?l.skin:l.bootHi===0?lc:(az<3&&!l.bare?lc:lc),l.bare?0:CLOTH,.2,3.4,.4);
    LB(K[0]*.45+E[0]*.55,K[1]*.45+E[1]*.55,K[2]*.45+E[2]*.55,E[0],E[1],E[2],2.55*bk,l.bt,0,.06,5,.35);
    const fp=V[i?23:22],fy=E[1]+.95*cos(fp),fz=E[2]-.3+.95*sin(fp);P(E[0]+m*.1,fy,Math.max(fz,.65),2.2*bk,4.5*bk,1.7*bk,l.bt,0,0,2.6,3,0,fp)}
  /* skirt or coat tail follows the legs */
  if(l.long){if(LIE){P(px,py+5,pz-.1,6.8*wd,13,4.2,rb,CLOTH,0,2.6,3.4)}else if(seated){P(px,py+2.2,pz-.3,7*wd,8,4.4,rb,CLOTH,0,2.4,3);if(pz<4)P(px,py+3,1.6,11.4,8.6,3.2,rb,TRIM,.05,2.2,3)}else{const mid=(V[7]+V[11])/2;P(px*.6,py+mid*.25,pz*.56,7.5*wd,7.2+abs(V[7]-V[11])*.16*MV,pz*1.07,rb,tm?TRIM:CLOTH,.05,2.2,9,-.17,-.07*MV,.05*sin(st.g+.7)*MV,.12*cos(st.g-.4)*MV)}}
  else if(l.coat&&!l.bare){if(LIE)P(px,py+3,pz,6.8*wd,8,4.2,rb,CLOTH,0,2.6,3.4);else if(seated)P(px,py+1.6,pz,7*wd,6.6,3.9,rb,CLOTH,0,2.4,3);else P(px*.8,py+(V[7]+V[11])*.12,pz*.8,6.8*wd,6.2,pz*.62,rb,tm?TRIM:CLOTH,.05,2.3,9,-.13,-ln*.5-.08*MV,.05*sin(st.g+.7)*MV,.10*cos(st.g-.4)*MV)}
  else if(l.bare){P(px,py,pz-.4,6.5*(l.tights?wd*.94:1),4.9*(l.tights?1.15:1),4.8,l.shorts||'#24407a',CLOTH,0,2.4,6,-.08);P(px,py,pz+1.8,6.3*(l.tights?wd*.94:1),4.7*(l.tights?1.15:1),1.3,l.tights?'#3a2418':GOLD,CLOTH,0,2.3,6);for(const m of[-1,1])LB(px+m*1.4,py,pz-1,px+m*1.7,py+(m>0?V[7]:V[11])*.32,pz-5,3.7,l.shorts||'#24407a',CLOTH,.06,6,.2)}
  else P(px,py,pz+.1,5.9*wd,4.1,4,l.short?lc:shade(rb,.9),CLOTH,0,2.4,4);
  if(l.skirtc&&!seated)P(px,py,pz*.82,6.9,5.3,5,l.skirtc,METAL,0,2.3,9,-.12);
  /* torso with its painted clothes */
  Cx(0,0,13.7,(fr?6.2:6.7)*wd,(l.wide?5:4.15)*bk*br,10.3,rb,l.bi?TEX:CLOTH,l.bi?l.bi/4096:0,2.5,3,fr?.04:.15);
  if(l.cape)Cx(0,-2.2,9.4,8.8,2,18,l.cape,CLOTH,0,3,7,-.16,.10+.05*sin(t*1.6));
  if(it==='bag')Cx(0,-3.1,14,5.2,3.1,6.8,o.ic||'#2f6fb8',CLOTH,0,3.4,4);
  if(l.bulk){Cx(0,-3.7,14.2,7.2,4,11,'#d8dee4',METAL,0,4,5);Cx(0,-6.2,16,5,.8,3.4,'#8a929a',METAL,0,4,5)}
  /* arms */
  const HR=[0,0,0],HL=[0,0,0];
  for(let i=0;i<2;i++){const m=i?-1:1,q=i?3:0,sx=cx(m*3.55*wd,-.1,16.1),sy=cy(m*3.55*wd,-.1,16.1),sz=cz(m*3.55*wd,-.1,16.1),tx=cx(V[q],V[q+1],V[q+2]),ty=cy(V[q],V[q+1],V[q+2]),tz=cz(V[q],V[q+1],V[q+2]),ep=V[24];
    ik(sx,sy,sz,tx,ty,tz,4.7,4.4,...elbow(m,(tz-sz)/9.1,ep));const c1=l.sl,mm=l.bare?0:CLOTH;P(sx,sy,sz-.25,(fr?2.3:2.8)*bk,(fr?2.3:2.7)*bk,2.8*bk,c1,mm,0,2,2.2);LB(sx,sy,sz,K[0],K[1],K[2],(fr?2:2.3)*bk,c1,mm,.15,3.2,.46);LB(K[0],K[1],K[2],E[0],E[1],E[2],(fr?1.75:1.95)*bk,c1,mm,.2,3.2,.34);
    const ux=E[0]-K[0],uy=E[1]-K[1],uz=E[2]-K[2],ul=Math.hypot(ux,uy,uz)||1;if(tm&&!l.bare)LB(E[0]-ux/ul*1.1,E[1]-uy/ul*1.1,E[2]-uz/ul*1.1,E[0]-ux/ul*.2,E[1]-uy/ul*.2,E[2]-uz/ul*.2,2.1,typeof l.trim==='string'?l.trim:GOLD,0,0,8,.1);
    const gb=l.bare&&l.glove?1.75:1,Hx=E[0]+ux/ul*.8*gb,Hy=E[1]+uy/ul*.8*gb,Hz=E[2]+uz/ul*.8*gb;P(Hx,Hy,Hz,1.45*gb*bk,1.6*gb*bk,2*gb*bk,l.gv,0,0,2.4,2.4);if(PXS>1.5&&!(l.bare&&l.glove)){LB(Hx+ux/ul*.45,Hy+uy/ul*.45,Hz+uz/ul*.45,Hx+ux/ul*1.45,Hy+uy/ul*1.45+.12,Hz+uz/ul*1.45,1.15*bk,l.gv,0,.22,2.6,.3);LB(Hx-m*.5,Hy+.35,Hz,Hx-m*.72+ux/ul*.6,Hy+.75+uy/ul*.6,Hz+uz/ul*.8,.58*bk,l.gv,0,.1,2.4,.3)}const h=i?HL:HR;h[0]=Hx;h[1]=Hy;h[2]=Hz}
  /* neck and head */
  const hm=l.hm,X=cx(0,.25,18.5),Y=cy(0,.25,18.5),Z=cz(0,.25,18.5),lk=Math.max(0,Math.min(1,(abs(ln)-.55)/.6)),hL=.75+3.6*hm*l.hd[2];P(X,Y,Z+.4,fr?1.9:2.35,fr?1.9:2.3,3.8,shade(l.skin,.86),0,0,2,4,.05);
  const hyw=V[19]+tw,hp=V[20]+ln*(.4+.6*lk),hr=V[21],a1=cos(hyw),a2=sin(hyw),b1=cos(hp),b2=sin(hp),c1=cos(hr),c2=sin(hr),bx=X,by=Y+.25+sl*lk*hL,bz=Z+hL*(1-lk+lk*Math.max(0,cl));
  const h0=l.hd[0],h1=l.hd[1],h2=l.hd[2],Hd=(lx,ly,lz,w,d,h,col,m,e,kh,kv,tp,pt=0)=>{lx*=hm*h0;ly*=hm*h1;lz*=hm*h2;w*=h0;d*=h1;h*=h2;const x1=lx*c1+lz*c2,z1=lz*c1-lx*c2,y1=ly*b1+z1*b2,z2=z1*b1-ly*b2;P(bx+x1*a1-y1*a2,by+x1*a2+y1*a1,bz+z2,w*hm,d*hm,h*hm,col,m,e,kh,kv,tp,-hp+pt,hr,hyw)};
  const talk=me&&spk.tl||o.sing||l.sing||(pose==='talk'&&!(spk&&spk.on)),tk=talk?[2,0,3,2,3,0,2,3][floor(t*8.5+ph*3)%8]:(t*.9+ph)%3.7<.13?1:0;
  if(l.hat!=='eva')Hd(0,0,0,6.3,6.3,7.1,l.skin,TEX,(l.fi+tk)/4096,l.hk,2.5,l.jw);
  headgear(Hd,l,t,ph);
  item(it,o,l,HR,HL,P,Cx,t,ph,V,cx,cy,cz);
  if(name!==undefined){const[u,v]=iso(ox+x,oy+y,z);HOT.push([u-6*s,v-(seated?18.6:25.6)*s,12*s,(seated?21.6:27.6)*s,name,SID,o.ag]);if(me){spk.x=ox+x;spk.y=oy+y;spk.u=u;spk.v=iso(ox+x,oy+y,z+(seated?pz+21:32)*s)[1]-(l.hat==='sauk'||l.hat==='gold'?9:l.hat&&l.hat!=='cap'?2:0);spk.z=z+(seated?21:31)*s;spk.hz=(l.kid?300:l.fem?205:112)+st.n%6*7;spk.fr=T}}
}
function headgear(H,l,t,ph){const c=l.hair,h=l.hat,hc=l.hc||RED,full=h==='kim'||h==='eva'||h==='comm'||h==='cosm';
  /* ears, nose */
  if(!full&&h!=='tym'&&h!=='bor'){const e=l.ear||1;for(const m of[-1,1])H(m*3.15,-.2,-.2,1*e,1.5*e,2.1*e,shade(l.skin,.93))}
  if(h!=='eva'){const n=l.ns;H(0,3.1+.18*n[2],-.55-.25*(n[1]-1),1.35*n[0],1.6*n[2],2.1*n[1],shade(l.skin,.985),0,0,2,2,-.24)}
  /* hair */
  if(!full){const top=!h||h==='band';const cap=(k=1,y=-.62,z=1.12)=>H(0,y,z,6.95*k,6.75*k,6.5,c,FUR);
    switch(l.hs){
     case'crew':H(0,-.5,1.2,6.75,6.6,5.9,c,FUR);break;
     case'side':cap();if(top){H(.9,1.7,3,5,3,2.2,c,FUR,0,2.4,2.2,0,.2);H(-2.4,.4,2.7,2.2,4.6,2.6,c,FUR)}break;
     case'swept':cap();if(top)H(0,.7,3.3,5.8,5.4,2.3,c,FUR,0,2.6,2.2,0,-.16);break;
     case'highswept':H(0,-1.3,1.3,6.9,6,6.6,c,FUR);if(top)for(let i=0;i<4;i++)H((i-1.5)*1.45,-.3,3.6,1.9,5,1.8,c,FUR,0,2,2,0,-.1);break;
     case'wavy':H(0,-1,1.2,7,6.2,6.6,c,FUR);if(top)for(let i=0;i<5;i++)H((i-2)*1.3,.2+(i%2)*.5,3.3+(i%2)*.4,2.2,4.4,2,c,FUR);break;
     case'back':H(0,-1.5,1.5,6.9,5.9,6.7,c,FUR);if(top){H(0,-.2,3.5,5.7,5.6,2,c,FUR,0,2.6,2.2,0,-.2);for(const m of[-1,1])H(m*2.7,-.9,1.6,1.7,4.6,4.4,c,FUR)}break;
     case'aue':H(0,-1.6,1.6,7.2,6,7,c,FUR);if(top)for(let i=0;i<6;i++){const a=(i-2.5)*.46;H(sin(a)*2.9,-.5-(i%2)*.4,3.5+cos(a)*.6,2.3,4,2.2,c,FUR)}for(const m of[-1,1])H(m*3.05,-1.1,.9,1.6,3.8,4.2,c,FUR);break;
     case'tsoi':H(0,-.7,1.4,7.7,7.1,7.2,c,FUR);H(0,1.5,3.1,6.4,4,2.3,c,FUR,0,2.6,2.4,0,.16);for(let i=0;i<5;i++)H((i-2)*1.35,2.95,2.7-(i%2)*.4,1.5,.9,1.6,c,FUR,0,2,2,-.3);for(const m of[-1,1])H(m*3.2,-.3,-.4,1.6,3.6,5,c,FUR);H(0,-2.4,-2.2,6.6,3,6.4,c,FUR);break;
     case'pop':cap(1.02);for(let i=0;i<5;i++)H((i-2)*1.25+.4,1.4-abs(i-2)*.4,3.5+(i%2)*.5,2,3.6,2.4,c,FUR,0,2,2,0,-.35);for(const m of[-1,1])H(m*3,-.6,.6,1.2,3.4,3.6,c,FUR);break;
     case'bob':cap(1.03);for(const m of[-1,1])H(m*2.9,-.3,-1.2,1.9,4.4,6.4,c,FUR);H(0,-2.2,-1.4,6.8,3.2,6.4,c,FUR);if(top)H(-.4,2,2.6,5.2,2,1.8,c,FUR);break;
     case'curl':cap(1.03);for(let i=0;i<9;i++){const a=PI*(.02+i*.12)+PI;H(cos(a)*3.1,sin(a)*2.6-.4,-1.4+(i%2)*1.2,2.4,2.4,3.2,c,FUR)}if(top)for(let i=0;i<5;i++)H((i-2)*1.3,1.2,3.4+(i%2)*.4,2,2.4,2,c,FUR);break;
     case'long':cap(1.03);for(const m of[-1,1])H(m*2.9,-.7,-2.4,1.8,4,8.8,c,FUR);H(0,-2.5,-3.6,6.6,2.8,10.6,c,FUR);break;
     case'bun':cap();H(0,-2.7,3.6,3.6,3.6,3.4,c,FUR);break;
     case'pony':cap();H(0,-3.4,1.8,2.2,2.2,2.2,RED);H(0,-4.2,-1.6,2.4,2.2,7,c,FUR,0,2,2,.2);break;
     case'braids':cap(1.02);break;
     default:cap()}
    if(l.braid)for(const m of[-1,1]){for(let i=0;i<6;i++)H(m*(2.7+.1*i),-1.4+i*.5*(i<3?1:.5),-3-i*1.75,1.7-i*.1,1.7,2.1,c,FUR);H(m*3.2,.2,-13.4,1.1,1.1,1.7,'#d8dce2',METAL)}}
  if(l.band)H(0,-.1,2.3,6.85,6.8,1,l.band,CLOTH,0,2.35,5);
  if(l.lbeard){const b=l.lbeard,L=l.xl?8.6:l.wb?4.2:l.sb?2.4:5.4;if(l.wb)for(const m of[-1,1])H(m*2.3,1.3,-3.2,2,2.8,4,b,FUR,0,2,2.4,.2);H(0,2.1,-3.1-L*.33,4.9,2.7,L+1.6,b,FUR,0,2,2.4,.38,.12)}
  const fur=l.furc||'#5a3c26';
  switch(h){
   case'k':H(0,0,2.7,7.9,7.8,1.3,'#1d1b1e',CLOTH,0,2,5);H(0,-.1,5,7,6.9,5,'#f6f2e8',FELT,0,2,3.4,-.2);H(0,-.1,7.4,3,3,2,'#f6f2e8',FELT);for(const m of[-1,1])H(m*1.7,3,4.6,.5,.6,2.6,'#1d1b1e',0,0,2,2,0,-.2);break;
   case'tq':case'tqb':H(0,-.2,3.5,6.7,6.6,3,hc,CLOTH,0,2,4.4,-.06);H(0,-.2,2.6,6.95,6.85,.9,h==='tq'?GOLD:shade(hc,1.7),TRIM,0,2,6);if(h==='tq')for(let i=0;i<5;i++){const a=PI/2+(i-2)*.52;H(cos(a)*3.3,sin(a)*3.25-.2,3.9,.8,.6,1.2,GOLD,0,.1)}break;
   case'kim':H(0,-1.1,.5,7.9,6.9,8.8,'#faf6ec',CLOTH,0,2.2,2.6);H(0,.4,-4.6,8.4,6.6,5.4,'#faf6ec',CLOTH,0,2.2,3,-.24);H(0,-.3,3.6,8,7.9,3.2,'#f2ecdc',CLOTH,0,2,2.6);H(0,-.3,5,7,6.9,2.2,'#faf6ec',CLOTH);for(let i=0;i<5;i++)H((i-2)*1.2,3.6,-4.4+abs(i-2)*.35,.8,.6,.8,RED);break;
   case'tym':H(0,-.4,4.4,7.4,7.2,5.2,hc,CLOTH,0,2,2.4);H(0,2.5,3.6,7.4,2.4,3,fur,FUR,0,2.6,2.6);for(const m of[-1,1])H(m*3.5,-.5,-.6,2,4.8,7.4,fur,FUR,0,2.4,2.6);H(0,-3.2,-.6,7,2.2,7.6,fur,FUR,0,2.6,2.6);break;
   case'bork':H(0,-.2,5.4,6.5,6.4,5.4,hc,l.jewel?TRIM:CLOTH,0,2,2.9,-.1);H(0,-.2,3,8.1,7.9,2.9,fur,FUR,0,2,2.6);H(0,3.2,5.6,1.5,.7,1.9,GOLD,METAL,.2);if(l.jewel){H(0,3.5,5.8,1,.7,1,'#e0142f',0,.5);H(0,-.2,8.4,1.4,1.4,1.8,GOLD,METAL,.2)}break;
   case'uki':H(0,-.2,5.2,6.4,6.3,4.4,hc,CLOTH,0,2,3.2);H(0,-.2,3,7.7,7.5,2.5,'#e8dcc8',FUR,0,2,2.6);for(let i=0;i<5;i++)H((i-2)*.5,-.2,9.2+abs(i-2)*-.4,.9,.9,4.6,'#ffffff',FUR,0,2,2,0,(i-2)*.12);H(0,3.1,5.4,1.2,.6,1.4,GOLD,0,.2);break;
   case'bor':H(0,-.1,3.9,7.3,7.2,5.8,'#b0b8c2',METAL,0,2,2.2);H(0,-.1,7.4,1.7,1.7,2.6,GOLD,METAL,.05);H(0,-.1,9.6,.8,.8,3.4,GOLD,METAL,.05);H(0,-.1,2.5,7.6,7.5,1.1,GOLD,TRIM,0,2,6);H(0,-2.5,-1.6,7.6,3.6,8.6,'#6e747e',METAL,0,2.4,4,-.1);for(const m of[-1,1])H(m*3.3,-.2,-1.4,1.3,4.6,6.6,'#6e747e',METAL,0,2.4,3);H(0,3.3,1.2,.9,.8,3.6,'#b0b8c2',METAL);H(0,-.6,11.4,.5,1.6,2.4,RED,CLOTH);break;
   case'tur':case'turb':{const w=h==='tur'?'#f4eee0':'#ffffff';for(let i=0;i<3;i++)H(0,-.2,2.9+i*1.05,8.4-i*.8,8.1-i*.8,2,i%2?shade(w,.93):w,CLOTH,0,2,2.4,0,(i-1)*.12);H(0,-.2,5.9,5,4.8,2.6,h==='tur'?'#c9a45a':'#b3262b',CLOTH);if(h==='turb'){H(0,3.6,4.6,1.4,.9,1.6,'#2fd0a0',0,.4);H(0,3.2,7.4,.9,.7,4.4,'#ffffff',FUR)}H(1.6,-3.6,-2,2,1.2,7,w,CLOTH);break}
   case'helm':case'comm':H(0,-1,.7,7.7,6.9,8.2,'#f4f6f8',CLOTH,0,2.3,2.5);for(const m of[-1,1])H(m*3.5,-.2,-.3,1.4,2.6,2.8,'#3a4048',0,0,2,3);H(2.1,3.5,-2.4,2.6,.6,.6,'#2a2e36',0,0,2,2);H(0,-.3,-4.2,8.4,7.8,1.5,'#b8c0c8',METAL,0,2,6);break;
   case'cosm':H(0,-1.7,1.1,9.4,7.4,9.6,'#e4e8ec',CLOTH,0,2.2,2.3);H(0,1.2,4.7,8,5.4,3,'#e4e8ec',CLOTH,0,2.3,2.6);if(CCCP)H(0,2.3,4.7,7,3.6,2.9,'#e4e8ec',TEX,CCCP/4096,2.3,4);for(const m of[-1,1]){H(m*3.95,.2,.4,1.5,4,7,'#e4e8ec',CLOTH,0,2.4,2.6);H(m*4.7,-.4,.8,.9,2.4,2.4,'#9aa4ae',METAL)}H(0,-.4,-4.5,8.6,8,1.4,'#aab4be',METAL,0,2,6);break;
   case'eva':H(0,-.5,.8,10.6,10,10.6,'#f4f6f8',MARBLE,0,2.3,2.5);H(0,1.7,.9,8.4,7.4,7.6,'#e8a92a',METAL,.03,2.3,2.4);H(-1.6,5,2.4,1.6,.7,1.1,'#ffffff',0,.5);for(const m of[-1,1])H(m*4.9,.6,3.6,1.4,2.4,1.4,'#fff2c0',0,.8);H(0,-.2,-4.6,9,8.6,1.8,'#d8262b',METAL,0,2,6);break;
   case'sauk':H(0,-.2,2.9,7.7,7.6,2.3,'#6a3a22',FUR,0,2,2.6);H(0,-.3,6.6,6,5.9,6.4,'#c0242f',TRIM,0,2,5,-.18);H(0,-.3,11.2,4,3.9,5,'#c0242f',TRIM,0,2,4,-.24);H(0,-.3,14,1.8,1.8,1.8,GOLD,METAL,.2);for(let i=0;i<5;i++)H((i-2)*.42,-.5,17-abs(i-2)*.4,.8,.8,5,'#ffffff',FUR);for(let i=0;i<7;i++){const a=PI/2+(i-3)*.36;H(cos(a)*3.5,sin(a)*3.45-.2,4.6,.8,.7,.9,'#ffffff',MARBLE,.25);H(cos(a)*3,sin(a)*2.95-.2,7.2,.9,.7,1.4,GOLD,METAL,.2)}for(const m of[-1,1])for(let i=0;i<5;i++)H(m*3.5,.9,1.4-i*1.35,.75,.75,1,i%2?'#e0242f':'#f4f4f4',0,.12);H(0,-3.5,-3.2,7.6,1.4,17,'#ffffff',CLOTH,0,3,6,-.2,.12);break;
   case'crown':case'crownm':H(0,-.1,3,7.1,7,1.7,GOLD,METAL,.12,2,6);for(let i=0;i<7;i++){const a=PI/2+(i-3)*.42;H(cos(a)*3.3,sin(a)*3.25-.1,4.8+(i===3?1.4:0),1,.9,i===3?5:2.8,GOLD,METAL,.15,2,2,-.4)}H(0,3.4,4,1.2,.8,1.3,'#e0142f',0,.55);if(h==='crown')for(const m of[-1,1])for(let i=0;i<4;i++)H(m*3.35,.8,1-i*1.25,.9,.6,.9,GOLD,METAL,.2);break;
   case'gold':H(0,-.1,3.1,7.4,7.3,2.2,GOLD,METAL,.1,2,6);H(0,-.3,7,6,5.9,7.4,'#a8201f',TRIM,0,2,4,-.24);H(0,-.3,13,3.4,3.3,8,GOLD,METAL,.14,2,3,-.4);for(const m of[-1,1]){H(m*1.6,.4,12.6,.55,.55,12,'#ffe27a',METAL,.25,2,3);H(m*1.6,.4,19.2,1.1,.6,1.7,'#ffe27a',METAL,.25,2,2,-.4);H(m*3.2,1.4,6.8,.6,2.2,3.2,GOLD,METAL,.2);H(m*3.6,-.1,-.4,1.2,3.8,5.6,'#a8201f',TRIM,0,2.4,3)}for(let i=0;i<5;i++){const a=PI/2+(i-2)*.42;H(cos(a)*3.1,sin(a)*3.05-.2,5.6,1,.7,1.5,'#ffe27a',METAL,.25)}H(0,3.4,8.2,1.6,.8,2,'#ffe27a',METAL,.25);H(0,-3.4,-1,7,1.4,7,'#a8201f',TRIM,0,3,4);break;
   case'cap':H(0,-.1,3.4,6.9,6.8,2.6,hc,CLOTH,0,2,3.4);if(l.star){H(0,0,4.3,8,7.9,1.5,hc,CLOTH,0,2,3);H(0,3.35,3.3,1.3,.6,1.3,'#e0142f',0,.35)}H(0,3.4,2.4,5.4,3.2,.6,l.star?'#15151a':shade(hc,.7),MARBLE,0,2.2,3,0,-.14);break;
   case'pap':H(0,-.1,4.6,7.7,7.6,5.2,hc,FUR,0,2,4.6,.03);H(0,3.75,4.6,1.7,.6,1.7,'#e0142f',0,.35);break;
   case'pil':H(.9,-.2,3.5,4.6,7.2,2.7,hc,CLOTH,0,2.6,2.6,-.3);H(.9,3.1,3.5,1,.7,1,'#e0142f',0,.35);break;
   case'cyc':H(0,-.6,1.4,7,6.6,6.6,'#3a2a1e',FUR);H(0,2.9,1,3.6,1.6,3.2,'#fbf7ee');H(0,3.5,1,1.9,.9,2,'#6a8a2a');H(0,3.8,1,.9,.7,1,'#15100c');H(0,3.1,3.1,4.6,1.2,.9,'#3a2a1e',FUR,0,2,2.4);for(const m of[-1,1])H(m*2.2,-.4,4.6,1.3,1.3,2.8,'#d8c8a0',0,0,2,2,-.5);break;
   case'beret':H(.9,-.2,3.9,7.6,7.4,2.6,hc,CLOTH,0,2,2.2);H(1.2,3.2,3.7,1.1,.6,1.1,'#e0142f',0,.35);break;
   case'hard':H(0,-.1,3.4,7.7,7.6,5,hc,MARBLE,0,2,2.4);H(0,.3,2.3,8.6,9,.8,hc,MARBLE,0,2,3);H(0,0,5.2,1.2,6,1.8,shade(hc,1.15),MARBLE);H(0,3.8,3.6,1.9,1.4,1.9,'#fff2b0',0,.9);break;
  }}
function item(it,o,l,R,L,P,Cx,t,ph,V,cx,cy,cz){if(!it)return;const j=sin(t*9+ph);switch(it){
  case'dombra':{const bx=cx(1.4,4.2,12.2),by=cy(1.4,4.2,12.2),bz=cz(1.4,4.2,12.2),nx=L[0],ny=L[1]+.2,nz=L[2]+.6;const q=1.75,ex=bx+(nx-bx)*q,ey=by+(ny-by)*q,ez=bz+(nz-bz)*q;LB(bx,by,bz,ex,ey,ez,1.05,'#7a4522',WOOD,0,6,0);const a=Math.atan2(ez-bz,-(ex-bx));P(bx,by,bz,7.8,2.9,5.8,'#c07a34',WOOD,0,2,2.4,0,0,a);P(bx,by+1.35,bz,5.6,.7,4.2,'#e0a860',WOOD,0,2,3,0,0,a);P(bx,by+1.65,bz,1.4,.5,1.4,'#2a150a',0,0,2,3);LB(bx,by+1.8,bz-.2,ex,ey+.6,ez,.2,'#f4efe3',0,0,6,0,.2);P(ex,ey,ez,2.6,1.4,1.8,'#4a2814',WOOD,0,3,3,0,a);break}
  case'kobyz':{const x=cx(.8,5,9),y=cy(.8,5,9),z=cz(.8,5,9);P(x,y,z,5.4,3.2,7,'#7a4522',WOOD,0,2,2.4,.1);P(x,y+1.4,z+.6,3.4,.8,4,'#3a1f10');LB(x-.5,y,z+3,x-5.4,y-1,z+12,1.3,'#5a3218',WOOD,0,5,0);P(x-5.8,y-1,z+12.6,3,1.6,2.8,'#5a3218',WOOD);for(const m of[-.5,.5])LB(x+m,y+1.9,z,x+m-5.2,y-.1,z+11.6,.22,'#f4efe3',0,0,6,0,.15);LB(R[0]+4,R[1]+.4,R[2]+.4,R[0]-9,R[1]+.8,R[2]+1.4,.5,'#c9a06a',WOOD,0,6,0);break}
  case'staff':LB(R[0]*1.02,R[1]+.3,.2,R[0]-.2,R[1]+.3,25,1.1,'#8a6238',WOOD,-.08,6,0);P(R[0]-.2,R[1]+.3,25,1.9,1.9,2,'#6b4526',WOOD);break;
  case'spear':LB(R[0],R[1]+.3,V[14]<8?6:0,R[0]-.3,R[1]+.3,31,.9,'#6b4128',WOOD,0,8,0);P(R[0]-.3,R[1]+.3,33,1.9,.8,5.4,'#dfe4ea',METAL,.04,2,1.7);P(R[0]-.3,R[1]+.3,29.6,2.2,2.2,3,'#b3262b',FUR,0,2,2,-.3);break;
  case'sword':LB(R[0],R[1],R[2]+1,R[0]+.6,R[1]+2.4,R[2]+12.4,1.1,'#e6ebf0',METAL,.45,6,0,.05);P(R[0],R[1],R[2]+1,3.6,1.6,.9,GOLD,METAL);break;
  case'rifle':LB(R[0]+.4,R[1]+.6,R[2]-4.6,L[0]-1.4,L[1]+.6,L[2]+7.6,1,'#5a3a20',WOOD,.3,6,0);LB(R[0]-1,R[1]+1,R[2]+1.8,L[0]-2.4,L[1]+1,L[2]+11,.55,'#3a3e46',METAL,0,8,0);LB(R[0]-1.6,R[1]+1.6,R[2]+3,L[0]+.6,L[1]+1.6,L[2]+1.4,.8,'#1a1c20',METAL,0,6,0);break;
  case'book':{const x=(R[0]+L[0])/2,y=(R[1]+L[1])/2+.9,z=(R[2]+L[2])/2+.7;for(const m of[-1,1]){P(x+m*1.9,y,z,3.9,5.2,.5,o.ic||'#8f2a2a',CLOTH,0,8,6,0,.35,-m*.3);P(x+m*1.8,y,z+.4,3.5,4.7,.6,'#f8f4e8',0,0,8,5,0,.35,-m*.3)}if((t+ph)%5<.5){const k=((t+ph)%5)/.5;P(x+cos(k*PI)*1.6,y,z+.8+sin(k*PI)*1.5,3.2*abs(cos(k*PI))+.4,4.4,.3,'#ffffff',0,0,8,5,0,.35,-cos(k*PI)*.6)}break}
  case'camera':{const x=cx(1.6,5.6,20),y=cy(1.6,5.6,20),z=cz(1.6,5.6,20);P(x,y,z,4.2,8,4.8,'#22242a',0,0,5,5);P(x,y+4.6,z,3,2.4,3,'#30333c',0,0,2,6);P(x,y+5.7,z,2.2,.6,2.2,'#5fb6ff',0,.3);P(x+1.4,y+2.4,z+2.6,.9,.9,.9,'#ff2a2a',0,(t*2|0)%2?.9:.1);break}
  case'mic':LB(R[0],R[1]+.2,R[2]-.6,R[0]-.2,R[1]+.6,R[2]+2.4,1,'#23232a',0,0,5,0);P(R[0]-.2,R[1]+.8,R[2]+3,1.9,1.9,2.1,'#c9ced4',METAL);break;
  case'tray':{const x=(R[0]+L[0])/2,y=(R[1]+L[1])/2+1.6,z=(R[2]+L[2])/2+.9;P(x,y,z,9,6.4,.7,'#d0a04a',METAL,0,2.2,5);P(x-2.4,y,z+1.2,2.2,2.2,1.8,'#f8f4ea',MARBLE,0,2,4,.2);P(x+2.4,y-1,z+1.2,2.2,2.2,1.8,'#f8f4ea',MARBLE,0,2,4,.2);for(let i=0;i<4;i++)P(x+.2+(i%2)*1.2,y+.6+(i>>1),z+1,1.4,1.3,1.1,'#e0a03a');break}
  case'phone':P(R[0]-.2,R[1]+.7,R[2]+1.4,1.9,.5,3.4,'#15161c',0,0,6,6,0,.2);P(R[0]-.2,R[1]+.4,R[2]+1.45,1.6,.4,3,'#9fe4ff',0,.7,6,6,0,.2);break;
  case'pick':LB(R[0],R[1],R[2]-3,R[0]-.2,R[1]+1.4,R[2]+7,.9,'#7a4a26',WOOD,0,6,0);LB(R[0]-.2,R[1]+5.4,R[2]+5.4,R[0]-.2,R[1]-2.4,R[2]+7.6,1.1,'#aab0b8',METAL,-.3,3,0);break;
  case'hammer':LB(R[0],R[1],R[2]-1,R[0],R[1]+1,R[2]+4.4,.8,'#7a4a26',WOOD,0,6,0);P(R[0],R[1]+1.2,R[2]+4.8,1.9,4,1.9,'#8a9098',METAL,0,4,4);break;
  case'stick':LB(R[0],R[1],R[2],R[0]+.3*j,R[1]+.4,R[2]+6.4,.9,o.ic||'#55e6ff',0,0,4,.4,.95);break;
  case'brush':LB(R[0],R[1]-1,R[2]-.6,R[0]-.4,R[1]+3.4,R[2]+1,.45,'#8a5a32',WOOD,0,6,0);P(R[0]-.4,R[1]+3.8,R[2]+1.1,.9,1.5,.9,o.ic||'#e0242f');P(L[0],L[1]+1.4,L[2]+.4,4.6,3.6,.5,'#c99a5a',WOOD,0,2,5);for(let i=0;i<4;i++)P(L[0]+(i-1.5)*.9,L[1]+1.6+(i%2),L[2]+.8,.9,.9,.5,['#e0242f','#2f7ac8','#ffc21a','#3f9a4a'][i]);break;
  case'pen':LB(R[0]-.2,R[1]+.6,R[2]-1.2,R[0]+.6,R[1]-.6,R[2]+3.6,.4,'#ffffff',FUR,-.6,3,0);break;
  case'lens':LB(R[0],R[1],R[2],R[0],R[1]+.8,R[2]+2.2,.7,'#6b4128',WOOD,0,6,0);P(R[0],R[1]+1.2,R[2]+3.8,3.8,.7,3.8,'#c9a24a',METAL);P(R[0],R[1]+1.4,R[2]+3.8,3,.6,3,'#cfeeff',0,.25);break;
  case'lighter':P(R[0],R[1]+.4,R[2]+1.1,1.1,.9,1.9,'#d0d4da',METAL,0,5,5);P(R[0],R[1]+.4,R[2]+3+.2*j,.9,.9,2.4+.4*j,'#ffb43a',0,.95,2,1.8,-.4);break;
  case'flag':LB(R[0],R[1]+.2,R[2]-8,R[0]-.2,R[1]+.2,R[2]+21,.75,'#d8dce2',METAL,0,8,0);for(let i=0;i<7;i++)P(R[0]+.8+i*1.9,R[1]+.2+sin(t*4.6-i*.7)*(.15+i*.16),R[2]+16.6,2.15,.5,9.4,o.ic||'#35a5c8',CLOTH,0,14,14,0,0,0,cos(t*4.6-i*.7)*.25);P(R[0]-.2,R[1]+.2,R[2]+21.6,1.3,1.3,1.6,GOLD,METAL,.1);if(!o.ic)P(R[0]+7,R[1]+.5+sin(t*4.6-2.1)*.63,R[2]+16.8,4.4,.9,4.4,GOLD);break;
  case'box':P((R[0]+L[0])/2,(R[1]+L[1])/2+1.6,(R[2]+L[2])/2+1.2,7.4,6,5.6,'#b98a52',WOOD,0,9,9);break;
  case'balloon':{const c=o.ic||'#ff4fb8',w=sin(t*1.3+ph)*1.4;LB(R[0],R[1],R[2],R[0]+w,R[1],R[2]+17,.22,'#eeeeee',0,0,6,0);P(R[0]+w*1.1,R[1],R[2]+21,7,7,8,c,MARBLE,.08,2,2,.1);break}
  case'cup':P(R[0],R[1]+.7,R[2]+1,2.8,2.8,1.9,'#a5672f',WOOD,0,2,4,.25);P(R[0],R[1]+.7,R[2]+1.8,2.4,2.4,.4,'#ffffff');break;
  case'lasso':{const a=t*5;LB(R[0],R[1],R[2],R[0],R[1]+2,R[2]+7,.4,'#c9a86a',0,0,6,0);for(let i=0;i<14;i++){const q=i/14*2*PI+a;P(R[0]+cos(q)*6,R[1]+2+sin(q)*6,R[2]+8+sin(q*2)*.4,1.5,1.5,.6,'#d8b878')}break}
  case'bowA':{const x=L[0],y=L[1]+.6,z=L[2];for(const m of[-1,1]){LB(x,y,z,x,y-.6,z+m*4.4,.8,'#8a4a22',WOOD,0,5,.1);LB(x,y-.6,z+m*4.4,x,y-2.6,z+m*7.4,.6,'#b8743a',WOOD,0,5,.1);LB(x,y-2.6,z+m*7.4,R[0],Math.min(R[1]+.4,y-2.6),R[2],.16,'#f4efe3',0,0,6,0)}LB(R[0],R[1]+.3,R[2],x,y+2.6,z,.3,'#e8d8b0',WOOD,0,6,0);P(x,y+3,z,.7,1.5,.7,'#aab0b8',METAL);break}
  case'bucket':P(R[0],R[1]+.2,R[2]-4.2,4.4,4.4,4.6,o.ic||'#9aa6b2',METAL,0,2,6,-.12);P(R[0],R[1]+.2,R[2]-2,3.8,3.8,.4,'#cfeaf6');for(const m of[-1,1])LB(R[0]+m*2,R[1]+.2,R[2]-2.2,R[0],R[1]+.2,R[2]-.2,.3,'#5a6068',METAL,0,6,0);break;
  case'shovel':LB(R[0]-.4,R[1]-1,R[2]+4.5,L[0]+1,L[1]+2.4,L[2]-4,.75,'#a8743e',WOOD,0,6,0);P(L[0]+1.3,L[1]+3.2,L[2]-6,3.2,.8,4,'#9aa2aa',METAL,0,3,4,-.15,.35);break;
  case'fork':LB(R[0]-.4,R[1]-1,R[2]+4,L[0]+1,L[1]+3,L[2]-3,.7,'#b98a52',WOOD,0,6,0);for(const m of[-1,0,1])LB(L[0]+1+m*1.1,L[1]+3.2,L[2]-3.2,L[0]+1+m*1.3,L[1]+5,L[2]-6.2,.35,'#7a8088',METAL,0,5,0);break;
  case'letter':{const x=(R[0]+L[0])/2,y=(R[1]+L[1])/2+1,z=(R[2]+L[2])/2+1.2;P(x,y,z,4.6,.3,5.6,o.ic||'#fbf7ea',0,0,9,9,0,-.5);for(let i=0;i<4;i++)P(x-.2,y+.28-i*.3,z+1.6-i*1,3.2-(i===3?1.2:0),.2,.24,'#6a6a78',0,0,8,8,0,-.5);break}
  case'scroll':{const x=(R[0]+L[0])/2,y=(R[1]+L[1])/2+1,z=(R[2]+L[2])/2;P(x,y,z,5,.3,6.6,'#f0dfb4',0,0,9,9,0,-.35);for(const m of[-1,1])P(x,y-m*1.2,z+m*3.3,6,1.1,1.1,'#a8743e',WOOD,0,6,2.4);for(let i=0;i<4;i++)P(x,y+.5-i*.36,z+1.8-i*1.1,3.6,.2,.26,'#6a4a2a',0,0,8,8,0,-.35);break}
  case'baby':{const x=(R[0]+L[0])/2,y=(R[1]+L[1])/2+.5,z=(R[2]+L[2])/2+1.2;P(x,y,z,8.4,3.8,3.8,o.ic||'#f4f6fb',CLOTH,0,2.4,2.4,0,0,0);P(x,y+.2,z,2,4,4,'#9fc8e4',CLOTH,0,2.4,2.6);P(x+3.6,y+.3,z+.7,2.9,2.9,2.9,'#f0c8a2');P(x+4,y-.2,z+1.1,2.9,3.3,3.3,o.ic||'#f4f6fb',CLOTH);break}
  case'torch':LB(R[0],R[1],R[2]-3,R[0],R[1]+.8,R[2]+5,1,'#7a4a26',WOOD,.2,6,0);for(let i=0;i<4;i++)P(R[0]+.3*sin(t*9+i*2),R[1]+.8,R[2]+6.4+i*.9,2.4-i*.5,2.4-i*.5,3,i%2?'#ffb43a':'#ff7a1a',0,.95,2,1.8,-.4);break;
  case'lantern':LB(R[0],R[1]+.3,R[2],R[0],R[1]+.3,R[2]-2,.3,'#4a4a52',METAL,0,5,0);P(R[0],R[1]+.3,R[2]-4,3,3,3.8,'#ffe08a',0,.85,2.4,4);P(R[0],R[1]+.3,R[2]-2,3.2,3.2,.8,'#4a4a52',METAL);P(R[0],R[1]+.3,R[2]-6,3.2,3.2,.7,'#4a4a52',METAL);break;
  case'whip':{LB(R[0],R[1],R[2]-1,R[0]+.3,R[1]+1.2,R[2]+4.6,.8,'#6b3a1a',WOOD,0,6,0);const w=sin(t*3+ph);LB(R[0]+.3,R[1]+1.2,R[2]+4.6,R[0]+1.6,R[1]+2.6+w,R[2]+1,.5,'#3a2114',0,0,5,0);LB(R[0]+1.6,R[1]+2.6+w,R[2]+1,R[0]+1.8,R[1]+3+w*1.6,R[2]-2.4,.4,'#3a2114',0,.3,5,0);break}
  case'flower':for(let i=0;i<5;i++){const a=i*1.26;LB(R[0],R[1]+.2,R[2]-1.4,R[0]+cos(a)*1.5,R[1]+.4+sin(a)*1.5,R[2]+3.4,.3,'#3f8a3a',0,0,5,0);P(R[0]+cos(a)*1.7,R[1]+.4+sin(a)*1.7,R[2]+4.2,1.7,1.7,1.8,o.ic||['#e8324a','#ffc23a','#e8324a','#f48ab0','#ffffff'][i],0,0,2,2.2)}break;
  case'case':P(R[0],R[1],R[2]-4.4,2.6,8.4,6.2,o.ic||'#8a5a32',WOOD,0,5,6);P(R[0],R[1],R[2]-1,1,2.6,1,'#3a2416',0,0,3,3);for(const m of[-1,1])P(R[0],R[1]+m*2.6,R[2]-4.4,2.8,.8,6.4,shade(o.ic||'#8a5a32',.7));break;
  case'teapot':P(R[0]-.4,R[1]+1.2,R[2]+.2,3.8,3.8,3.4,o.ic||'#f4f1ea',MARBLE,0,2,2.4);LB(R[0]-.4,R[1]+2.8,R[2],R[0]-.4,R[1]+4.8,R[2]+1.4,.8,o.ic||'#f4f1ea',MARBLE,.2,5,0);P(R[0]-.4,R[1]+1.2,R[2]+2.1,1.1,1.1,.9,'#c9573a');break;
  case'ladle':LB(R[0],R[1]-.4,R[2]+2.4,R[0]-.2,R[1]+3.4,R[2]-5.4,.55,'#a8743e',WOOD,0,6,0);P(R[0]-.2,R[1]+3.8,R[2]-6,2.9,2.9,1.9,'#b98a52',WOOD,0,2,3);break;
  case'shield':P(L[0]-.6,L[1]+1.2,L[2]+.6,9,1.3,9,o.ic||'#a8322d',WOOD,0,2,2);P(L[0]-.6,L[1]+1.9,L[2]+.6,6,.9,6,GOLD,METAL,0,2,2);P(L[0]-.6,L[1]+2.4,L[2]+.6,2.6,1.1,2.6,'#8f2f22',METAL);LB(R[0],R[1],R[2]+1,R[0]+.6,R[1]+2.4,R[2]+12,1,'#e6ebf0',METAL,.45,6,0,.03);P(R[0],R[1],R[2]+1,3.4,1.5,.9,GOLD,METAL);break;
  case'horn':LB(R[0],R[1]+.6,R[2],R[0]+.2,R[1]+4,R[2]+2,1.1,'#e8dcc0',0,-.3,4,0);LB(R[0]+.2,R[1]+4,R[2]+2,R[0]+.4,R[1]+6,R[2]+5,1.9,'#8a6238',0,-.3,4,0);break;
  case'mega':P(R[0]-.6,R[1]+2,R[2]+.6,3,5.4,3,'#f4f4f4',0,0,2,6,0,PI/2);P(R[0]-.6,R[1]+4.8,R[2]+.6,4.4,1,4.4,'#d8403a',0,0,2,4);break;
  case'clap':P(R[0]-.4,R[1]+1,R[2]+2.2,7,.7,5,'#26282e',0,0,8,8);{const k=Math.max(0,sin(t*2+ph))*.5;P(R[0]-.4,R[1]+1,R[2]+5.2+k*1.6,7,.8,1.2,'#f4f4f4',0,0,8,6,0,0,-k)}break;
  case'umb':LB(R[0],R[1]+.2,R[2]-2,R[0],R[1]+.2,R[2]+13,.5,'#4a4a52',METAL,0,7,0);P(R[0],R[1]+.2,R[2]+13.4,15,15,6,o.ic||'#c8403a',CLOTH,0,2,2,-.3);break;
  case'pan':P(R[0]-.3,R[1]+3.4,R[2]+.4,6,6,1.2,'#3a3c44',METAL,0,2,4);LB(R[0],R[1],R[2],R[0]-.2,R[1]+1.4,R[2]+.3,.8,'#2a2a30',0,0,5,0);break;
  case'ball':P((R[0]+L[0])/2,(R[1]+L[1])/2+1.4,(R[2]+L[2])/2,4.4,4.4,4.4,o.ic||'#e8843a');break;
  case'bread':for(let i=0;i<3;i++)P((R[0]+L[0])/2+(i-1)*.3,(R[1]+L[1])/2+1.6,(R[2]+L[2])/2+.6+i*1.4,7-i*.6,7-i*.6,1.6,'#d99a4a',0,0,2,3);break;
  case'lamb':{const x=(R[0]+L[0])/2,y=(R[1]+L[1])/2+1.2,z=(R[2]+L[2])/2+1;P(x,y,z,8,4.4,4.4,'#fbf8f0',FUR);P(x+4.6,y+.4,z+1.8,2.8,2.6,2.8,'#3a302a',FUR);for(const m of[-1,1])P(x+4.6,y+.4+m*1.5,z+2.4,1,1.6,.9,'#3a302a');for(const m of[-2.4,-1.2,1.2,2.4])LB(x+m,y,z-1,x+m*1.2,y+.5,z-3.8,.8,'#3a302a',0,0,4,0);break}
  case'eagle':birdL(R[0],R[1]+.6,R[2]+1.4,P,t,ph,.95,0);break;
 }}
/* golden eagle, perched on an arm (fl=0) or flying */
function birdL(x,y,z,P,t,ph,s,fl){const c='#5a3a22',f=fl?sin(t*5+ph):0;P(x,y,z+2.6*s,3*s,fl?7*s:3.2*s,fl?3*s:6*s,c,FUR,0,2,2,.1);const hy=fl?y+4*s:y+.6*s,hz=fl?z+3.2*s:z+6.2*s;P(x,hy,hz,2.3*s,2.7*s,2.3*s,'#8a6236',FUR);P(x,hy+1.5*s,hz-.2*s,.8*s,1.5*s,.9*s,'#ffc23a');for(const m of[-1,1])P(x+m*.8*s,hy+.8*s,hz+.4*s,.5*s,.5*s,.6*s,'#ffd84a',0,.3);
  if(fl)for(const m of[-1,1]){const a=f*.5+.12,b=f*.75-.05,x1=x+m*5.4*cos(a)*s,z1=z+(3+5.4*sin(a))*s,x2=x1+m*5.6*cos(b)*s,z2=z1+5.6*sin(b)*s;P((x+x1)/2+m*.5*s,y+.4*s,(z+3*s+z1)/2,6.8*s,5.4*s,.9*s,c,FUR,0,3.4,3,0,0,-m*a);P((x1+x2)/2,y-.1*s,(z1+z2)/2,6.6*s,4.6*s,.8*s,'#4a2e1a',FUR,0,3,3,0,0,-m*b);P((x+x1)/2+m*1*s,y-2.2*s,(z+3*s+z1)/2-.2*s,6.4*s,2.6*s,.6*s,'#e0cfae',FUR,0,4,3,0,0,-m*a);for(let i=0;i<4;i++)P(x2+m*(.9-i*.25)*s,y+(1.5-i*1.25)*s,z2+.3*s*sin(b),3.4*s,.95*s,.5*s,'#2e1c10',0,0,2,3,0,0,-m*b,-m*(.28-i*.2))}else for(const m of[-1,1])P(x+m*1.5*s,y-.4*s,z+2.4*s,1*s,2.8*s,6*s,'#432a18',FUR);
  P(x,fl?y-4.4*s:y-1.2*s,fl?z+2.4*s:z-.8*s,2.4*s,fl?4.4*s:1*s,fl?.7*s:4*s,'#e8dcc4',FUR)}
const perch=(x,y,z,yaw,s=1)=>{fX=ox+x;fY=oy+y;fZ=z;fA=yaw;fC=cos(yaw);fS=sin(yaw);fs=1;birdL(0,0,0,P,T,x*.1,s,0)};
const bird=(x,y,z,yaw,s=1)=>{fX=ox+x;fY=oy+y;fZ=z;fA=yaw;fC=cos(yaw);fS=sin(yaw);fs=1;birdL(0,0,0,P,T,x*.1,s,1)};

/* ======================= animals ======================= */
let BC=0;
function beast(x,y,yaw,k,run=0,z=0){
  const key=(SID||'~')+'b'+BC++;let st=FST.get(key);if(!st)FST.set(key,st={g:BC*1.7,x,y});
  const s=fs=(k.s||1)*1.14,d=Math.hypot(x-st.x,y-st.y),mv=d>.004&&d<14||run;const L=k.len||17,lh=k.leg||9,cyc=(run?30:L*1.15)*s;st.g+=d>.004&&d<14?d/cyc:run?DT*2:0;st.x=x;st.y=y;
  fX=ox+x;fY=oy+y;fA=yaw;fC=cos(yaw);fS=sin(yaw);
  const c=k.c,dk=shade(c,.78),t=T,g=st.g,bob=run?abs(sin(g*2*PI))*1.6:mv?.25*sin(g*4*PI):.1*sin(t*1.6+x),pit=run?.09*sin(g*2*PI):0;fZ=z+bob*s;
  const fur=k.kind==='sheep'||k.kind==='wolf'?FUR:CLOTH,B=lh+3,w=k.kind==='wolf'?4.6:6.2;
  /* legs: order front right, front left, hind right, hind left */
  const off=run?[0,.12,.55,.66]:[.25,.75,0,.5];
  for(let i=0;i<4;i++){const m=i%2?-1:1,fr=i<2,hy=fr?L*.34:-L*.36,p=(g+off[i])%1;let fy=0,fz=0;if(mv||k.walk){const a=foot(p,run?lh*1.35:lh*.62,run?lh*.4:lh*.2);fy=a[0];fz=a[1]-1.1}const hz=lh+1.2,a1=(lh+1)*.52,a2=(lh+1)*.52;ik(m*w*.3,hy,hz,m*w*.3,hy+fy+(fr?0:-.4),.9+fz-bob,a1,a2,0,fr?1:-1,0);
    LB(m*w*.3,hy,hz,K[0],K[1],K[2],w*.42,dk,fur,.18,3,.4);LB(K[0],K[1],K[2],E[0],E[1],E[2],w*.27,k.kind==='sheep'?'#2a2320':dk,fur,0,4,.3);P(E[0],E[1]+.4,E[2]-.1,w*.33,w*.42,1.6,k.kind==='wolf'?dk:'#1c1512',0,0,2.4,4)}
  P(0,0,B,w,L*1.06,6.8,c,fur,0,2.2,2.3,0,pit);P(0,L*.33,B+.3,w*1.03,L*.42,7,c,fur);P(0,-L*.33,B+.4,w*1.06,L*.44,7,c,fur);
  if(k.kind==='horse'){const n=.16*sin(run?g*2*PI:t*.9+x);const ax=0,ay=L*.42,az=B+2,bx=0,by=L*.42+4.6,bz=B+9.4+n*3;LB(ax,ay,az,bx,by,bz,4.4,c,fur,.24,3,.35);LB(bx,by-.4,bz+.6,0,by+5.4,bz-2.2-n,3.2,c,fur,.22,2.6,.3);P(0,by+5.6,bz-2.5-n,2,2.2,2,shade(c,.6));for(const m of[-1,1]){P(m*1,by-1,bz+2.6,.9,.8,2.4,c,0,0,2,2,-.4);P(m*1.35,by+1.6,bz+.5,.5,.8,.8,'#0c0806')}
    const mn=k.mane||'#1d1410';for(let i=0;i<6;i++){const q=i/5;P(sin(t*3+i)*.2,ay-1.4+(by-ay)*q,az+2.2+(bz-az)*q*1.06,1.2,2.6,3.6,mn,FUR,0,2,2,0,-.5)}const tl=run?1.1:.25+.12*sin(t*1.8+x);LB(0,-L*.5,B+2,0,-L*.5-2-sin(tl)*4,B+2-cos(tl)*4,1.9,mn,FUR,-.2,2.4,.4);LB(0,-L*.5-2-sin(tl)*4,B+2-cos(tl)*4,sin(t*2.2+x)*1.2,-L*.5-2.4-sin(tl)*7,B-cos(tl)*7,2.2,mn,FUR,.3,2.4,.4);if(k.rein!==0&&k.saddle)for(const m of[-1,1])LB(m*1.4,by+4,bz-1.6,m*1,4.6,B+6,.3,'#4a2a18',0,0,6,0)}
  if(k.kind==='camel'){const q=.1*sin(t*.8);LB(0,L*.46,B+1,0,L*.46+5,B-.4,4.2,c,FUR,.12,3,.4);LB(0,L*.46+5,B-.4,0,L*.46+7.4,B+9.6+q*4,3.2,c,FUR,.08,3,.4);LB(0,L*.46+7,B+10+q*4,0,L*.46+12,B+8.6+q*4,2.9,c,FUR,.12,2.6,.3);for(const m of[-1,1]){P(m*1.2,L*.46+6.6,B+11.8+q*4,.8,.8,1.4,c);P(m*1.3,L*.46+9,B+10.4+q*4,.5,.8,.8,'#0c0806')}for(const m of[-1,1])P(0,m*3.7,B+5,4.6,5.6,8.4,k.mane||c,FUR,0,2,1.9,-.25);LB(0,-L*.5,B+1,0,-L*.5-1.6,B-4,1,c,FUR,0,3,.3)}
  if(k.kind==='sheep'){P(0,0,B+.4,7.6,L*1.12,7.8,c,FUR);for(let i=0;i<8;i++){const a=i*.79;P(cos(a)*2.4,sin(a)*L*.34,B+2.6,3.6,3.6,3.2,c,FUR)}const q=.8*Math.max(0,sin(t*.6+x));LB(0,L*.5,B+1.8-q,0,L*.5+3.6,B+.6-q*2,3.1,'#2a2320',FUR,.12,2.6,.2);for(const m of[-1,1])P(m*1.9,L*.5+.6,B+2-q,2,1,.9,'#2a2320');P(0,-L*.55,B-.4,2.6,2,3,c,FUR)}
  if(k.kind==='wolf'){LB(0,L*.42,B+1.4,0,L*.42+3.6,B+4.4,4.2,c,FUR,-.1,2.6,.4);P(0,L*.42+4,B+4.8,4.2,4.4,4,c,FUR);LB(0,L*.42+5,B+4.4,0,L*.42+8,B+3.4,2.1,shade(c,1.15),FUR,-.2,3,.3);P(0,L*.42+8.6,B+3.6,.9,.9,.8,'#101014');for(const m of[-1,1]){P(m*1.3,L*.42+3,B+7.2,1.3,1,2.6,dk,FUR,0,2,2,-.5);P(m*1,L*.42+5.8,B+5.5,.7,.6,.6,k.eye?'#140c08':'#ffd23a',0,k.eye?0:.85)}const q=.35*sin(t*4+x);LB(0,-L*.5,B+1,q*2,-L*.5-6,B-.6+(run?2:0),2.6,c,FUR,.1,2.2,.4)}
  if(k.kind==='cow'){const q=.8*Math.max(0,sin(t*.5+x));P(0,0,B+.4,8,L*1.04,8,c,CLOTH,0,2.4,2.4);P(1.6,-2,B+1.4,6,6,6,'#f6f0e6',CLOTH);P(-2,4,B+1,5.4,5,6,'#f6f0e6',CLOTH);LB(0,L*.44,B+2,0,L*.5+4,B+1.4-q*3,4.4,c,CLOTH,.1,2.6,.3);P(0,L*.5+5.6,B+.8-q*3.4,3.4,5,3.8,c,CLOTH);P(0,L*.5+8,B-.2-q*3.6,2.9,2.2,2.6,'#e8c0a8');for(const m of[-1,1]){P(m*2.6,L*.5+4,B+2.4-q*3.2,2.6,1,1.6,dk);LB(m*1.4,L*.5+4,B+3-q*3.2,m*2.8,L*.5+4.4,B+5.6-q*3.2,.7,'#f0e6d0',0,.4,4,0);P(m*1.6,L*.5+6.4,B+1.8-q*3.3,.6,.7,.8,'#1a1410')}P(0,-L*.28,B-3.6,4,4.4,3,'#f0c0b0');LB(0,-L*.52,B+2.4,sin(t*1.6)*1.4,-L*.56,B-5,.8,dk,FUR,0,3,.3)}
  if(k.wing)for(const m of[-1,1])for(let i=0;i<5;i++)P(m*(3+i*.7),1-i*1.7,B+5+i*2.4+sin(t*3)*1.4*i/3,1.1,7-i*.4,3.4,i%2?'#ffe27a':GOLD,METAL,.12,2.2,2,0,-.5);
  if(k.saddle){P(0,-.2,B+3,6.7,7,1.9,k.saddle,TRIM,.05,2.6,3);P(0,-.2,B+.6,6.9,6.2,5,k.saddle,TRIM,.05,2.6,5);P(0,2.6,B+4.4,2.8,1.2,2,GOLD,METAL)}
  return(B+3.6+bob)*s;
}
const rider=(x,y,yaw,k,o,pose,run,name)=>{const q=castName(name);if(q===undefined)return;o=q!==name?{...castO(o),cst:1}:{...o,cst:1};name=q;const h=beast(x,y,yaw,k,run);man(x,y,yaw,o,!pose||pose==='sit'?'ride':pose,name,h-6.1*FIG*(CHAR[name]&&CHAR[name].s||o.s||1))};
