/* ======================= plan of the floor =======================
   a round yurt: the hearth in the middle, one avenue from the back wall to
   the door, and two wings of rooms whose streets do not line up          */
const PLAN={
 L:[[['dari',0,129],['gagarin',1.2],['aubak',1],['musab',1],['aimbet',1]],
  [['botai',1.04],['tamgaly',.94],['altyn',1],['tomiris',1.08],['mode',.98]],
  [['kultegin',1],['atlah',1],['qashqari',.94],['farabi',1],['aisha',.94],['yasawi',1.14]],
  [['amangeldi',1.02],['raikhan',.96],['abaiandr',1],['zhambyl',1],['qozy',1],['dalaqyzy',1]],
  [['abai',1.04],['ybyrai',.94],['korkyt',.96],['kui',1.06],['aitys',1]],
  [['amire',.94],['dimash',1.12],['ggg',1],['medeu',1.04]],
  [['botagoz',1],['doctor',1],['kozha',1.02],['aldar',1],['takiya',1]],
  [['karlygash',.94],['aqsaq',.96],['transsib',1.16],['qanter',1],['qugyn',1],['igla',.96]],
  [['tulpan',1.02],['syilyk',1],['shoqay',1],['kelin',.98],['birzhan',1],['shal',1]],
  [['sabina',.96],['bizkz',1.1],['aika',.88],['sarymysyq',1.06]],
  [['qymyz',0,129],['nauryz',1.08],['kiizui',.98],['tusau',.94],['betashar',1]]],
 R:[[['baiterek',1.1],['taue',.98],['semey',.98],['zhelt',.94]],
  [['khanate',1],['biler',.94],['abylai',1],['anyraqai',1.1],['kenesary',.98]],
  [['zhoshy',.98],['beibars',.98],['otrar',1.14],['isatai',.98],['asan',.94],['shokan',.98]],
  [['alash',1.04],['satpayev',.96],['qazhymuqan',.98],['momysh',1.04],['heroines',1]],
  [['reichstag',1.06],['manshuk',1],['anatur',.96],['atameken',1]],
  [['koshpendi',1.04],['mongol',.96],['mynbala',1]],
  [['zhibek',1.04],['ataman',1],['kokserek',.98],['gauhar',1],['alpamys',1]],
  [['balkon',1],['otyrar',1],['wildeast',1.04],['racketir',.98],['ulzhan',1]],
  [['almas',1.02],['kunanbai',1],['ertostik',1.02],['anagazhol',.98],['dosmuk',1]],
  [['kokpar',1.06],['burkit',.94],['qoyandy',1]]]};
const RY0=186,RIN=775,AVE=28,PLZ=172,PRG=214,STW=46,PITL=134,PITR=147.6,DL=88,DR=100,WALLH=36;
const ROOM={},ROWS=[],RTH=[0,0,3,3,5,3,4,2,1,2,1,4,4,4,4,4,4,4,4,6,6];
{const hw=(y0,y1)=>{const d=Math.max(abs(y0-YC[1]),abs(y1-YC[1]))/RIN;return RIN*Math.cbrt(1-d*d*d)},cut=(y0,y1)=>{const d=y0<=YC[1]&&y1>=YC[1]?0:Math.min(abs(y0-YC[1]),abs(y1-YC[1]));return d<PRG?Math.sqrt(PRG*PRG-d*d):AVE};
 const side=(s,i)=>{const L=s==='L',row=PLAN[s][i],pit=L?PITL:PITR,d=L?DL:DR,y=RY0+i*pit,h=hw(y,y+d),c=cut(y,y+d),x0=L?Math.ceil(YC[0]-h):Math.ceil(YC[0]+c),x1=L?Math.floor(YC[0]-c):Math.floor(YC[0]+h),sum=row.reduce((a,b)=>a+b[1],0);let x=x0-(row[0][2]||0);ROWS.push(row.map(r=>r[0]));
  row.forEach(([id,k,fx],j)=>{/* a drawn room has its own width and stands in front of the row */const w=fx||(j===row.length-1?x1-x:Math.round((x1-x0)*k/sum));ROOM[id]={id,x,y:Math.round(y),w,d,row:ROWS.length-1,i,side:s,first:!j,last:j===row.length-1,st:s+(i+1)};x+=w})};
 for(let i=0;i<11;i++){side('L',i);if(i<10)side('R',i)}}
const RIDS=Object.keys(ROOM);
/* streets: y of the middle line; the left wing has twelve, the right wing eleven */
const YSL=i=>RY0+i*PITL-STW/2,YSR=i=>RY0+i*PITR-(PITR-DR)/2;
/* walkers follow a net of nodes: street ends, the avenue, the ring around the hearth, the path along the wall */
const ND=[],NE=[],EXN={L0:300,L1:250,L11:300};
{const add=(x,y,k)=>{ND.push({x,y,k,e:[]});return ND.length-1},tie=(a,b,k,o)=>{if(a===undefined||b===undefined)return;const e={a,b,k,l:Math.hypot(ND[a].x-ND[b].x,ND[a].y-ND[b].y),o};NE.push(e);ND[a].e.push(e);ND[b].e.push(e)};
 const out=y=>{const d=Math.min(.985,abs(y-YC[1])/808);return 808*Math.cbrt(1-d*d*d)},rr=192,ave=[],ring=[];
 for(const s of['L','R']){const n=s==='L'?12:11,Y=s==='L'?YSL:YSR,m=s==='L'?-1:1;let p;for(let i=0;i<n;i++){const y=Y(i),d=abs(y-YC[1]),o=add(EXN[s+i]||YC[0]+m*out(y),y,'o'),inn=d<rr-4;let q;if(inn){q=add(YC[0]+m*Math.sqrt(rr*rr-d*d),y,'p');ring.push(q)}else{q=add(YC[0],y,'a');ave.push(q)}tie(o,q,'s',s+i);if(p!==undefined)tie(p,o,'r');p=o}}
 /* the avenue, cut by the ring around the hearth */
 const t0=add(YC[0],YC[1]-rr,'p'),t1=add(YC[0],YC[1]+rr,'p');ring.push(t0,t1);for(const a of[-.55,.55,PI-.55,PI+.55])ring.push(add(YC[0]+sin(a)*rr,YC[1]-cos(a)*rr,'p'));ave.push(t0,t1);ave.sort((a,b)=>ND[a].y-ND[b].y);for(let i=1;i<ave.length;i++)if(!(ave[i-1]===t0&&ave[i]===t1))tie(ave[i-1],ave[i],'a');
 const an=i=>Math.atan2(ND[i].y-YC[1],ND[i].x-YC[0]);ring.sort((a,b)=>an(a)-an(b));ring.forEach((a,i)=>tie(a,ring[(i+1)%ring.length],'p'))}
