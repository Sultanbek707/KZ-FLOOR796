/* ======================= people: how they look and how they move =======================
   A face is described by words, penhead.js draws it:
   ck cheekbones, hl heavy eyelids, dm dimples, hk hooked nose, nl nose length, cd chin dimple, mh painted hairline (m, w, r), sd sideburns, sq jaw corners, fu full cheeks
   f: ey eye size, sl slant, ic iris, bt brow thickness, ba brow angle, bc brow colour, nw nose width, sm smile, lip, mu moustache, be beard, hc hair colour, wr wrinkles, gl glasses, fr freckles, ls lashes, bl blush */
const G1='#f2c14a';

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
  l.skin=C.skin||pick2(['#e9be98','#e2b28b','#dba97f','#eec8a4'],n);l.hair=C.hair||'#17110f';
  const old=C.beard&&(C.beard==='#f2f2f2'||C.beard==='#dddddd'||C.beard==='#ddd'||C.beard==='#ffffff'||C.beard==='#d8d8d8');
  let f=C.f;if(!f){const g=kid?(fem?[CROWD.k[2]]:CROWD.k.slice(0,2)):C.hat==='kim'?CROWD.e:fem?CROWD.f:old?CROWD.o:CROWD.m;f={...pick2(g,n)};if(C.beard&&!old){f.be=n%2?'full':'goat';f.mu='thick';f.hc=C.beard==='#2a1a12'?C.beard:'#1a1210'}if(C.mus&&!f.mu)f.mu=['thick','curl','thin'][n%3];if(C.glas)f.gl=n%2?'round':'sq';if(old&&!C.lbeard)l.lbeard='#e8e6e2'}
  l.fo=f;
  const rb=l.robe=C.bare?l.skin:(C.robe||'#445566');let b=C.b;
  if(!b&&!C.bare){const a=C.trim&&C.trim!==1?C.trim:G1;b=C.star?['mil',{c:rb,med:C.medal?2:0}]:C.plates?['scales',{c:rb}]:C.medal?['mil',{c:rb,med:3}]:C.hat==='bor'?['armor',{c:rb}]:C.hat==='hard'&&(rb==='#c86a1a')?['miner',{}]:C.trim&&C.hat==='helm'?['sokol',{}]:rb==='#eef1f4'?['lab',{}]:C.trim||C.hat==='tym'||C.hat==='k'||C.hat==='tq'?(fem?['dress',{a}]:['chapan',{c:rb,a}]):C.hat==='kim'?['dress',{a}]:C.hat==='tur'?['robe',{}]:kid?['tee',{v:n%3}]:['tee',{v:[3,0,1,2,3][n%5]}]}
  if(C.bare&&!b)b=['boxer',{}];l.bo=b&&b[1]||{};l.kind=b?b[0]:'';
  if(l.trim===undefined||l.trim===0)l.trim=0;l.coat=C.coat||(!C.short&&!C.long&&(l.kind==='chapan'));
  l.sl=C.sleeve||(C.bare?l.skin:shade(rb,.93));l.pn=C.pants||'#33281f';l.bt=C.boot||'#1f1510';l.gv=C.glove||l.skin;
  l.hs=C.hr||(C.lh?HAIRF[n%4]:C.braid?'braids':fem?'long':HAIRM[n%4]);if(C.hat==='mop'){l.hs='tsoi';l.hat=0}if(C.hat==='bun'){l.hs='bun';l.hat=0}
  l.hm=C.hm||(kid?.80:.655);const q=(k,m)=>1+((n*k)%7-3)*m;l.hd=C.hd||(kid?[1.04,1,.98]:[q(3,.022),1,q(5,.02)]);l.jw=C.jw===undefined?(fem?.17:kid?.06:[.06,.1,.13][n%3]):C.jw;l.hk=C.hk||2.35;l.ns=C.ns||(kid?[.8,.8,.8]:fem?[.84,.9,.86]:[1,1,1]);return l}
const pick2=(a,n)=>a[n%a.length];

/* ======================= bodies in motion ======================= */
const HOT=[];let DT=0,FC=0;const FST=new Map();
let fX=0,fY=0,fZ=0,fA=0,fC=1,fS=0,fs=1;
let PX=null;/* set: the same forms go to paper, see pen.js */
const P=(lx,ly,lz,w,d,h,col,mat=0,em=0,kh=2,kv=2,tp=0,pt=0,ro=0,ry=0)=>PX?PX(lx,ly,lz,w,d,h,col,mat,em,kh,kv,tp,pt,ro,ry):smo(fX+(lx*fC-ly*fS)*fs,fY+(lx*fS+ly*fC)*fs,fZ+lz*fs,fA+ry,w*fs,d*fs,h*fs,pt,col,mat,em,kh,kv,tp,ro);
/* a limb from a to b, wider or thinner at b by tp */
const LB=(ax,ay,az,bx,by,bz,w,col,mat=0,tp=0,kv=4,ex=.5,em=0)=>{const x=ax-bx,y=ay-by,z=az-bz,L=Math.hypot(x,y,z)||.01;P((ax+bx)/2,(ay+by)/2,(az+bz)/2,w,w,L+w*ex,col,mat,em,2,kv,tp,Math.acos(Math.max(-1,Math.min(1,z/L))),0,Math.atan2(x,-y))};
/* two-bone joint; result in K (mid) and E (end) */
const K=[0,0,0],E=[0,0,0];
function ik(hx,hy,hz,tx,ty,tz,a,b,px,py,pz){let dx=tx-hx,dy=ty-hy,dz=tz-hz,L=Math.hypot(dx,dy,dz)||.01;const M=(a+b)*.998;dx/=L;dy/=L;dz/=L;if(L>M)L=M;if(L<abs(a-b)+.05)L=abs(a-b)+.05;const x=(a*a-b*b+L*L)/(2*L),h=Math.sqrt(Math.max(0,a*a-x*x)),k=px*dx+py*dy+pz*dz;px-=k*dx;py-=k*dy;pz-=k*dz;const n=Math.hypot(px,py,pz)||1;K[0]=hx+dx*x+px/n*h;K[1]=hy+dy*x+py/n*h;K[2]=hz+dz*x+pz/n*h;E[0]=hx+dx*L;E[1]=hy+dy*L;E[2]=hz+dz*L}
const NV=28,Vt=new Float32Array(NV);
/* pose vector: 0-2 right hand, 3-5 left hand (chest space), 6-9 right ankle + knee pole, 10-13 left, 14 pelvis z, 15 pelvis y, 16 sway,
   17 lean, 18 twist, 19 head yaw, 20 head pitch, 21 head roll, 22 23 foot pitch, 24 elbow pole, 27 state of the thing in the hands.
   setPose only says how the body rests; what it does is acting.js */
function foot(p,S,lift,run){p-=floor(p);const st=run?.36:.6;if(p<st){const q=p/st;return[S*(.5-q),1.1+Math.pow(Math.max(0,q-.62)/.38,1.6)*1.5,q>.62?-(q-.62)*1.9:q<.16?(.16-q)*2.2:0]}const q=(p-st)/(1-st),e=q*q*(3-2*q);return[S*(-.5+e),1.1+1.5*(1-q)*(1-q)*(1-q)+sin(PI*Math.min(1,q*1.12))*lift*(1-.35*q),-.72*(1-q)*(1-q)+.35*q*q]}
function setPose(V,pose,o,ph,st,t){
  V[0]=4.2;V[1]=.7;V[2]=7.7;V[3]=-4.2;V[4]=.7;V[5]=7.7;V[6]=1.9;V[7]=.3;V[8]=1.1;V[9]=0;V[10]=-1.9;V[11]=-.2;V[12]=1.1;V[13]=0;V[14]=9.76;for(let i=15;i<NV;i++)V[i]=0;
  const legsSit=()=>{V[14]=6.5;V[6]=2;V[7]=5.2;V[8]=1.1;V[10]=-2;V[11]=5;V[12]=1.1;V[9]=V[13]=.1},legsFloor=()=>{V[14]=1.7;V[6]=-1.6;V[7]=4.4;V[8]=1;V[10]=1.8;V[11]=3.4;V[12]=1.1;V[9]=V[13]=1;V[22]=V[23]=.2},box2=()=>{V[0]=1.9;V[1]=4.4;V[2]=18.2;V[3]=-2.2;V[4]=5;V[5]=18.4;V[14]=9.2;V[7]=2.4;V[11]=-2.4;V[6]=2.2;V[10]=-2.2;V[24]=.3};
  switch(pose){
   case'plain':break;
   case'walk':case'run':{const R=pose==='run',G=o.G||GAIT0,k=o.k===undefined?1:o.k,S=(R?12.4:8.9*G.st)*k,f=st.g/(2*PI),a=foot(f,S,R?4.8:1.9*G.bob,R),b=foot(f+.5,S,R?4.8:1.9*G.bob,R),c=cos(st.g),q=sin(st.g),h=Math.pow(abs(c),1.5);V[7]=a[0];V[8]=a[1];V[22]=a[2];V[11]=b[0];V[12]=b[1];V[23]=b[2];V[6]=1.3*G.nar;V[10]=-1.3*G.nar;V[14]=R?9.5+.95*(1-abs(sin(st.g+.7)))*k:9.8-.62*h*k*G.bob;V[16]=.5*q*k*G.sw;V[17]=(R?.24:.04)*k+G.ln+(R?0:.02*h);V[18]=-.2*c*k;V[24]=0;V[25]=.6*c*k;V[26]=.3*q*k*G.sw;
     const arm=(sw,i)=>{sw*=k;if(R){V[i]=i?-3.3:3.3;V[i+1]=1.6+4.8*sw;V[i+2]=12.2+2.3*sw}else{sw*=G.arm;const A=sw*.62+.06,L=8.6-(sw>0?1.6*sw:.1*sw);V[i]=(i?-1:1)*(4.05*G.out-.7*Math.max(0,sw));V[i+1]=.5+L*sin(A);V[i+2]=15.9-L*cos(A)/1.07}};const u=R?0:.34;arm(-cos(st.g-u),0);arm(cos(st.g-u),3);
     V[19]=-V[18];V[20]=.05*sin(st.g*2+.9)-G.ln*.8;V[21]=-.04*q;break}
   case'cheer':case'talk':case'point':case'wave':case'up':case'bow':break;
   case'hold':V[0]=2.5;V[1]=5.4;V[2]=12.6;V[3]=-2.5;V[4]=5.4;V[5]=12.6;break;
   case'work':V[0]=2.4;V[1]=6.4;V[2]=11;V[3]=-2.6;V[4]=6.4;V[5]=10.6;V[17]=.08;V[20]=.14;V[6]=2.3;V[10]=-2.3;V[11]=-1;break;
   case'hit':V[0]=2.8;V[1]=6;V[2]=11;V[3]=-1;V[4]=6;V[5]=10.6;V[7]=1.8;V[11]=-2.4;V[6]=2.3;V[10]=-2.3;V[24]=.3;break;
   case'guard':case'jab':box2();break;
   case'lie':V[14]=2;V[17]=-1.47;V[6]=1.3;V[7]=10.4;V[8]=1.5;V[10]=-1.3;V[11]=10.2;V[12]=1.5;V[22]=V[23]=1.25;V[0]=3.5;V[1]=1.5;V[2]=8.8;V[3]=-3.5;V[4]=1.5;V[5]=8.8;break;
   case'kneel':V[14]=6.3;V[6]=2;V[7]=4;V[8]=1.1;V[10]=-1.9;V[11]=-5.2;V[12]=.9;V[23]=-1.1;V[0]=2.4;V[1]=5;V[2]=10.8;V[3]=-3.4;V[4]=2.4;V[5]=9.4;break;
   case'seiza':V[14]=4.5;V[6]=1.7;V[10]=-1.7;V[7]=V[11]=-2.3;V[8]=V[12]=.9;V[22]=V[23]=-1.2;V[0]=2.5;V[1]=4.2;V[2]=10.4;V[3]=-2.5;V[4]=4.2;V[5]=10.4;break;
   case'squat':V[14]=4.2;V[6]=2.6;V[10]=-2.6;V[7]=V[11]=1.6;V[8]=V[12]=1.1;V[17]=.28;V[0]=2.2;V[1]=6;V[2]=9.6;V[3]=-2.2;V[4]=6;V[5]=9.6;V[9]=V[13]=.5;break;
   case'lean':V[17]=.46;V[15]=-2;V[14]=9.5;V[0]=2.7;V[1]=6.6;V[2]=12.8;V[3]=-2.7;V[4]=6.6;V[5]=12.8;V[20]=-.12;V[7]=-1.6;V[11]=-2.6;V[24]=.8;break;
   case'stoop':V[17]=.72;V[15]=-1.4;V[14]=9;V[0]=1.9;V[1]=7.6;V[2]=10.4;V[3]=-1.9;V[4]=7.6;V[5]=10.4;V[20]=.1;V[7]=1.6;V[11]=-1.2;break;
   case'step':V[14]=9.3;V[17]=.06;break;
   case'tug':V[14]=9;V[7]=3.6;V[11]=-2.2;V[6]=2.2;V[10]=-2.2;V[0]=1.4;V[1]=6.6;V[2]=13.2;V[3]=-1.2;V[4]=5;V[5]=12.6;break;
   case'grip':V[17]=.56;V[14]=8.3;V[15]=-1;V[7]=2.6;V[11]=-2.8;V[6]=2.6;V[10]=-2.6;V[0]=3.4;V[1]=7.4;V[2]=14.6;V[3]=-3.2;V[4]=7.2;V[5]=12.4;V[24]=1;V[20]=-.1;break;
   case'swim':{const q=t*3+ph;V[17]=1.1;V[14]=6;V[0]=3.4;V[1]=3+4*sin(q);V[2]=16+4*cos(q);V[3]=-3.4;V[4]=3-4*sin(q);V[5]=16-4*cos(q);V[7]=-5+sin(q*2);V[11]=-5-sin(q*2);V[8]=V[12]=3;break}
   case'dance':V[0]=3;V[1]=5;V[2]=14;V[3]=-3;V[4]=5;V[5]=14;V[14]=9.7;break;
   case'float':{/* without weight arms and legs drift by themselves: here the soft motion is the truth */const q=(f,k)=>sin(t*f+ph*k);V[0]=5.4+q(.5,1);V[1]=3.2;V[2]=14.5+1.4*q(.6,2);V[3]=-5.6;V[4]=2.6+q(.45,3);V[5]=13.4+1.3*q(.4,1);V[24]=1;V[7]=1.6+1.2*q(.5,2);V[8]=2;V[11]=-1.8;V[12]=2.4+.6*q(.35,1);V[17]=.12;V[21]=.1*q(.3,2);V[19]=.35*Math.round(2*q(.22,1))/2;break}
   case'sit':case'sitwave':legsSit();V[0]=2.6;V[1]=5.4;V[2]=10.6;V[3]=-2.6;V[4]=5.4;V[5]=10.6;break;
   case'ride':V[14]=6.5;V[6]=4.1;V[7]=1.6;V[8]=-.4;V[10]=-4.1;V[11]=1.6;V[12]=-.4;V[9]=V[13]=.5;V[0]=1;V[1]=5.8;V[2]=12;V[3]=-1;V[4]=5.8;V[5]=12;V[17]=.06;break;
   case'write':legsSit();V[0]=1.6;V[1]=6.2;V[2]=12.4;V[3]=-2.6;V[4]=6;V[5]=12.1;V[17]=.06;V[20]=.18;break;
   case'play':legsSit();break;
   case'floor':case'floorplay':case'clap':legsFloor();V[0]=2.8;V[1]=4.4;V[2]=11.6;V[3]=-2.8;V[4]=4.4;V[5]=11.6;break;
   default:/* everybody has a favourite way to keep the hands */if(!o.it||o.it==='bag'){const v=st.n%6;
     if(v===1){V[3]=-4.2;V[4]=.2;V[5]=10.9;V[24]=.35}else if(v===2){V[0]=.7;V[1]=3;V[2]=8.9;V[3]=-.7;V[4]=3.2;V[5]=8.7;V[24]=.8}else if(v===3){V[0]=.9;V[1]=-2.7;V[2]=9.4;V[3]=-.9;V[4]=-2.8;V[5]=9.6}else if(v===5){V[0]=3.8;V[1]=1.1;V[2]=9.3;V[24]=.15}V[6]+=.3;V[7]+=v%2?.6:-.3;V[11]-=v%2?.5:-.4}}
  }
/* what has been drawn in the film is laid over the resting body */
function actOn(V,A,i,flip){const m=flip?-1:1;let w=A[i+6];if(w){V[0]+=(A[i]-V[0])*w;V[1]+=(A[i+1]-V[1])*w;V[2]+=(A[i+2]-V[2])*w}w=A[i+7];if(w){V[3]+=(A[i+3]-V[3])*w;V[4]+=(A[i+4]-V[4])*w;V[5]+=(A[i+5]-V[5])*w}w=Math.max(A[i+6],A[i+7]);V[24]+=(A[i+24]-V[24])*w;
 const up=V[14]>7.4;if(up){V[6]+=A[i+8];V[7]+=A[i+9];V[8]+=Math.max(0,A[i+10]);V[10]+=A[i+11];V[11]+=A[i+12];V[12]+=Math.max(0,A[i+13]);V[14]+=A[i+14];V[15]+=A[i+15];V[16]+=A[i+16];V[22]+=A[i+22];V[23]+=A[i+23]}else if(V[14]>1.8){V[14]+=A[i+14]*(A[i+14]>2?1:.3);V[16]+=A[i+16]*.5}
 V[17]+=A[i+17]*(up?1:.8);V[18]+=A[i+18];V[21]+=A[i+21]*m;V[27]=A[i+25]}
/* everyone walks in a way of their own: the old stoop, batyrs swing their shoulders, children hop */
const GAIT0={st:1,sw:1,arm:1,bob:1,ln:0,nar:1,out:1};
const gaitOf=(l,name)=>{const q=((name?[...name].reduce((a,c)=>(a*31+c.charCodeAt(0))%997,3):5)%9-4)*.018,g=(st,sw,arm,bob,ln,nar,out)=>({st:st+q,sw:sw-q,arm:arm+q*2,bob:bob+q,ln,nar,out}),old=l.fo&&l.fo.wr>=3||l.lbeard&&/^#[c-f]/.test(l.lbeard),r=l.gt?g(...l.gt):l.kid?g(1.06,.9,1.15,1.5,0,1,1):old?g(.8,.8,.55,.6,.12,1.15,1):l.fem?g(.9,1.35,.85,.85,0,.45,.92):l.hat==='bor'||l.wide||l.kind==='armor'?g(1.05,1.5,1.05,1.1,.02,1.3,1.14):g(1,1,1,1,.01,1,1);/* a long hem shortens the step */if(l.long){r.st*=.74;r.bob*=.55;r.nar*=.7}return r};
const SPK={},SPOS={};
/* somebody well known takes the place of an extra: keeps what is being done, not the looks */
const castO=o=>({it:o.it,arm2:o.arm,sy:o.sy,id:o.id,pid:o.pid,k:o.k,tempo:o.tempo,ag:o.ag,cst:o.cst});
/* people are drawn larger than the furniture would ask for, as in a comic: faces stay readable */
const FIGQ=[],GRIP={jab:1,guard:1,hit:1,tug:1,grip:1,ride:1,ropes:1,pull:1,tow:1,rein:1,whip:1,saw:1,push:0,stir:1,write:1,paint:1,draw:1,aim:1,work:1,cheer:1},
 MIRI={guitar:1,dombra:1,kobyz:1,pen:1,brush:1,sword:1,rifle:1,bowA:1,whip:1,shield:1,hammer:1,ladle:1,mic:1,phone:1,pick:1,eagle:0},MIRA={heart:1,salute:1,write:1,paint:1,draw:1,aim:1,whip:1,throw:1,stir:1,saw:1,chin:1,tap:1,pat:1,shake:1},MIRP={write:1,hit:1},
 turnOver=V=>{for(let i=0;i<3;i++){const a=V[i];V[i]=V[i+3];V[i+3]=a}V[0]=-V[0];V[3]=-V[3];for(let i=6;i<10;i++){const a=V[i];V[i]=V[i+4];V[i+4]=a}V[6]=-V[6];V[10]=-V[10];const f=V[22];V[22]=V[23];V[23]=f;V[16]=-V[16];V[18]=-V[18];V[21]=-V[21];V[25]=-V[25];V[26]=-V[26]};
const SITP={lie:1,seiza:1,kneel:1,squat:1,sit:1,play:1,write:1,sitwave:1,floor:1,floorplay:1,clap:1},FIG=1.12,FIGS=1.07,fig=p=>SITP[p]?FIGS:FIG;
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
  const spk=SPK[SID||o.pid],me=spk&&spk.on&&name!==undefined&&spk.name===name&&(spk.key===undefined||spk.key===key);if(spk&&spk.on&&spk.name===name&&spk.key===undefined&&(!spk.want||spk.want===key))spk.key=key;const LIE=pose==='lie';
  /* one who drinks has a bowl in the hand */
  const it=o.it||(o.arm==='drink'?'cup':o.arm==='eat'?'bite':o.it===0&&0)||l.it,pk=pose+'|'+(o.arm||0)+'|'+(it||0)+'|'+(me?1:0);
  if(pk!==st.p){st.f.set(V);st.k=st.new?1:0;st.kn=3;st.p=pk;st.cl=pickClip(pose,o,it,l,st.n,me);st.f0=st.new?FRM()-st.n*29%211:FRM()-1;st.bit=-1;st.gz=null}
  setPose(Vt,pose,{it,k:o.k,G},ph,st,t);
  /* who stands where: for looks between people */
  {const q=SID||'~';let R=NBS[q];if(!R)R=NBS[q]={T:-1,L:[],P:[]};if(R.T!==T){R.P=R.L;R.L=[];R.T=T}if(name!==undefined)R.L.push([x,y,key])}
  /* listeners look at whoever speaks */
  if(o.at&&!LIE){let a=Math.atan2(-(o.at[0]-x),o.at[1]-y)-yaw;a=Math.atan2(sin(a),cos(a));if(abs(a)<1.9)Vt[19]=Math.max(-1.1,Math.min(1.1,a));if(o.at[2]!==undefined)Vt[20]=-Math.atan2(o.at[2]-z-24*s0,Math.hypot(o.at[0]-x,o.at[1]-y)+4)*.9}
  else if(spk&&spk.on&&!me&&spk.x!==undefined&&pose!=='write'&&pose!=='walk'&&!LIE&&!o.arm){let a=Math.atan2(-(spk.x-ox-x),spk.y-oy-y)-yaw;a=Math.atan2(sin(a),cos(a));if(abs(a)<1.5)Vt[19]=Math.max(-1,Math.min(1,a))}
  /* faces keep turning a little towards the viewer */
  if((pose!=='write'||CHAR[name])&&pose!=='jab'&&pose!=='guard'&&!LIE){const c=Math.atan2(sin(-PI/4-yaw),cos(-PI/4-yaw));if(abs(c)<2.4){const k=me?.3:pose==='walk'||pose==='run'?.3:.5,b=Math.max(-1.05,Math.min(1.05,c));Vt[19]=Vt[19]*(1-k)+b*k}}if(!LIE)Vt[20]-=pose==='walk'||pose==='run'?.2:.28;if(o.hp)Vt[20]+=o.hp;
  /* things in the hands */
  const seated=Vt[14]<8;
  if(it&&!o.arm)switch(it){case'staff':case'spear':case'flag':if(pose==='ride'){Vt[0]=5.2;Vt[1]=3;Vt[2]=14}else{Vt[0]=5.7;Vt[1]=2.8;Vt[2]=13.6}break;case'book':case'tray':case'box':Vt[0]=2.9;Vt[3]=-2.9;Vt[1]=Vt[4]=it==='box'?5.6:6;Vt[2]=Vt[5]=it==='tray'?13.4:it==='box'?11.6:13;if(it==='book')Vt[20]+=.34;break;case'letter':case'scroll':Vt[0]=1.9;Vt[3]=-1.9;Vt[1]=Vt[4]=5.7;Vt[2]=Vt[5]=14;Vt[20]+=.2;break;case'lamb':Vt[0]=2.2;Vt[3]=-2.2;Vt[1]=Vt[4]=4.7;Vt[2]=Vt[5]=12.6;break;case'camera':Vt[0]=3;Vt[1]=5;Vt[2]=19;Vt[3]=-.4;Vt[4]=5.6;Vt[5]=18;break;case'phone':if(pose==='stand'||pose==='walk'){Vt[0]=1.6;Vt[1]=5.6;Vt[2]=15.4;Vt[20]=.1;Vt[19]*=.2}break;case'mic':Vt[0]=1.9;Vt[1]=5;Vt[2]=15.6;break;case'eagle':Vt[0]=4.4;Vt[1]=3.2;Vt[2]=15.4;break;case'rifle':if(pose==='stand'){Vt[0]=2;Vt[1]=4.4;Vt[2]=11;Vt[3]=-2.4;Vt[4]=5;Vt[5]=15.5}break;case'lantern':case'torch':Vt[0]=4.6;Vt[1]=4.4;Vt[2]=16;break;case'flower':case'lens':Vt[0]=2.8;Vt[1]=5;Vt[2]=13.4;break;case'sword':Vt[0]=4.4;Vt[1]=2.8;Vt[2]=10.6;break;case'lighter':Vt[0]=4.4;Vt[1]=5;Vt[2]=15;Vt[3]=-4.6;Vt[4]=.6;Vt[5]=8.8;Vt[20]=-.2;break;case'guitar':case'dombra':case'kobyz':if(pose!=='ride'){Vt[0]=2;Vt[1]=5.5;Vt[2]=12;Vt[3]=-7;Vt[4]=4.7;Vt[5]=16}break}
  /* the skeleton holds tools in the left hand; such work is turned over */
  const MR=!!(MIRI[it]||MIRA[o.arm]||MIRP[pose]||st.cl==='hit')&&!LIE;
  const fl=filmOf(st,pose,o,it,l);let face=0;
  if(fl){const A=fl[0],i=fl[1],m=MR?-1:1;actOn(Vt,A,i);const hk=o.at?.35:.85;Vt[19]+=A[i+19]*hk*m;Vt[20]+=A[i+20];face=A[i+26];const gz=A[i+28];if(gz>0&&!o.at&&!(spk&&spk.on)){if(st.gz===null)st.gz=nbr(st,key,x,y,yaw);if(st.gz){const a=Math.max(-1.25,Math.min(1.25,amod(toward(x,y,st.gz[0],st.gz[1])-yaw)));Vt[19]+=(a-Vt[19])*gz;Vt[18]+=a*.14*gz*m}}if(A[i+27]){yaw+=A[i+27];st.yw=yaw}}
  if(o.rg!==undefined&&pose==='ride'){/* the rider gives way to the back of the horse */const q=o.rg*2*PI;Vt[17]+=o.rn?.16+.1*sin(q+.6):.03*sin(q*2);Vt[14]+=o.rn?.5+.5*sin(q+2.4):0;Vt[20]-=o.rn?.1+.08*sin(q+.6):0;Vt[2]-=o.rn&&!it?.5*sin(q):0}
  if(o.ln)Vt[17]+=o.ln;
  if(MR)turnOver(Vt);
  /* still people breathe: one small step up, one down */
  if(!LIE&&pose!=='walk'&&pose!=='run'&&pose!=='ride'){const b=[0,0,.07,.1,.1,.06,0][floor(FRM()/6+st.n)%7];Vt[2]+=b*1.6;Vt[5]+=b*1.6;Vt[14]+=b*.7}
  if(st.new){V.set(Vt);st.new=0}else if(st.k<1){if(!st.k&&abs(Vt[14]-st.f[14])>1.6)st.kn=6;st.k=Math.min(1,st.k+DT*12/st.kn);const e=st.kn>3?st.k*st.k*(3-2*st.k):1-Math.pow(1-st.k,2.1);for(let i=0;i<NV-1;i++)V[i]=st.f[i]+(Vt[i]-st.f[i])*e;V[27]=Vt[27]}else V.set(Vt);
  /* feet step while the body turns on the spot */
  if(pose!=='walk'&&pose!=='run'&&V[14]>8.6&&DT>0){let dy=st.yw===undefined?0:yaw-st.yw;dy=abs(Math.atan2(sin(dy),cos(dy)))/DT;st.tr=(st.tr||0)+(Math.min(1,dy/1.6)-(st.tr||0))*Math.min(1,DT*9);if(st.tr>.04){st.tg=(st.tg||0)+DT*8.5;const q=sin(st.tg)*st.tr;V[8]+=Math.max(0,q)*1.5;V[12]+=Math.max(0,-q)*1.5;V[22]-=Math.max(0,q)*.3;V[23]-=Math.max(0,-q)*.3;V[16]-=q*.4}}st.yw=yaw;
  /* the head always turns gradually */
  st.hy=st.hy===undefined?V[19]:st.hy+(V[19]-st.hy)*(1-Math.pow(.3,DT*12));if(abs(V[19]-st.hy)<.03)st.hy=V[19];V[19]=st.hy;
  fX=ox+x;fY=oy+y;fA=yaw;fC=cos(yaw);fS=sin(yaw);
  const SD=SITP[pose]&&V[14]>4?(s-s0)*6.5:0,lg=.95*Math.max(0,Math.min(1,(V[14]-7)/2)),sd8=SD/s;
  const pz=V[14]+lg+Math.max(0,V[14]-6.5)*.93,py=V[15],px=V[16],ln=V[17],tw=V[18],cl=cos(ln),sl=sin(ln),ct=cos(tw),sT=sin(tw),bk=l.bulk?1.24:1,wd=(l.wide||1)*bk*(l.fem?.92:1),fr=l.fem;
  /* chest space -> figure space */
  fZ=z-SD;const cx=(a,b,c)=>(a*=.87,a*ct-(b*cl+(c-9.8)*1.07*sl)*sT+px),cy=(a,b,c)=>(a*=.87,a*sT+(b*cl+(c-9.8)*1.07*sl)*ct+py),cz=(a,b,c)=>pz+(c-9.8)*1.07*cl-b*sl;
  st.mv=(st.mv||0)+((pose==='walk'||pose==='run'?1:0)-(st.mv||0))*Math.min(1,DT*5);
  const rec={st,key,l,s,sd:SD,seat:seated||pose==='ride',pz,px,py,tw,ln,V,mv:st.mv,g:st.g,n:st.n,t,ph,it,o,pose,lie:LIE,mir:MR,r:yaw+PI/4,ce:(a,b,c)=>[cx(a,b,c),cy(a,b,c),cz(a,b,c)],fp:[V[22],V[23]],leg:[],arm:[],hand:[],bo:l.bo,bc:l.bo&&l.bo.c,grip:GRIP[pose]||GRIP[o.arm]||GRIP[st.cl],wx:ox+x,wy:oy+y,wz:z,nm:name,z:0};
  for(let i=0;i<2;i++){const m=i?-1:1,q=i?10:6,hx=px+m*1.32,hy=py+m*V[25],hz=pz+m*V[26]-.1,po=V[q+3];ik(hx,hy,hz,V[q]*.9,V[q+1]+py,V[q+2]+sd8,6.1+lg*.55,5.7+lg*.5,m*po*1.4+m*.12,1,po?.5:.12);rec.leg.push([[hx,hy,hz],K.slice(),E.slice()])}
  for(let i=0;i<2;i++){const m=i?-1:1,q=i?3:0,S=rec.ce(m*3.25*wd,-.1,15.9),D=rec.ce(V[q],V[q+1],V[q+2]);ik(...S,...D,4.7,4.4,...elbow(m,(D[2]-S[2])/9.1,V[24]));const ux=E[0]-K[0],uy=E[1]-K[1],uz=E[2]-K[2],ul=Math.hypot(ux,uy,uz)||1;rec.arm.push([S,K.slice(),E.slice()]);rec.hand.push([E[0]+ux/ul*.8,E[1]+uy/ul*.8,E[2]+uz/ul*.8])}
  {const hm=l.hm,X=cx(0,.25,18.1),Y=cy(0,.25,18.1),Z=cz(0,.25,18.1),lk=Math.max(0,Math.min(1,(abs(ln)-.55)/.6)),hL=.35+3.45*hm*l.hd[2];rec.nb=[X,Y,Z];rec.hc=[X,Y+.2+sl*lk*hL,Z+hL*(1-lk+lk*Math.max(0,cl))];rec.hy=V[19]+tw;rec.hpi=V[20]+ln*(.4+.6*lk)+(LIE?0:.13);rec.hr=V[21]}
  /* the face: words, laughter, effort; eyes shut for one drawing now and then */const fr0=FRM()+st.n*3,talk=me&&spk.tl||o.sing||l.sing||face===9&&!(spk&&spk.on);rec.ex=talk?TKM[(fr0*.7|0)%8]:FACE[face]||(fr0%43<2?1:0);
  {const[u,v]=iso(ox+x,oy+y,z);rec.u=u;rec.v=v;const top=st.top||[0,-(seated?19:27)*s],chair=seated&&V[14]>5.6&&pose!=='ride';rec.chair=chair;rec.bias=LIE?7:pose==='ride'?4:chair?2.4:3.4;rec.z=pose==='ride'?1:0;if(pose!=='ride'&&pose!=='swim'&&!chair&&!o.nosh){rec.sx=LIE?4.6*s:seated?6.4*s:4.3*s;rec.sy=LIE?12*s:seated?6*s:3.7*s}
   if(u+40>VIEW[0]&&u-40<VIEW[2]&&v+20>VIEW[1]&&v-44<VIEW[3]){SPR.push(rec);if(pose==='ride')for(let i=FIGQ.length-2;i>=0&&i>FIGQ.length-5;i--){const b=FIGQ[i];if(b.beast&&!b.part&&abs(b.wx-rec.wx)+abs(b.wy-rec.wy)<4&&cos(b.r)>.74){SPR.push({...b,part:1,st:b.st.h||(b.st.h={}),wx:rec.wx,wy:rec.wy,z:2,bias:5.2,sx:0,sy:0,done:0,sp:0});break}}}
   if(name!==undefined){HOT.push(LIE?[u+Math.min(0,top[0])-5*s,v+Math.min(-6,top[1]),abs(top[0])+10*s,Math.max(9,4-top[1]),name,SID,o.ag]:[u-5.6*s,v+top[1],11.2*s,2-top[1],name,SID,o.ag]);if(me){spk.x=ox+x;spk.y=oy+y;spk.u=u+top[0]*.7;spk.v=v+top[1]-1.4;spk.z=z+(seated?21:31)*s;spk.hz=(l.kid?300:l.fem?205:112)+st.n%6*7;spk.fr=T}}}
}
/* a blade or a handle stands across the forearm (q=0) or goes on with it (q=1); el: elbows, set by the pen */
let EL=null;const tip=(R,i,q=0,x=0)=>{const e=EL?EL[i]:[R[0],R[1]-3,R[2]-3];let a=R[0]-e[0],b=R[1]-e[1],c=R[2]-e[2],n=Math.hypot(a,b,c)||1;a/=n;b/=n;c/=n;let u=-c*a+x*.4,v=-c*b+.25,w=1-c*c;n=Math.hypot(u,v,w)||1;u/=n;v/=n;w/=n;const k=(1-q)*1.45,s=sin(k),g=cos(k);return[a*g+u*s,b*g+v*s,c*g+w*s]},on3=(R,d,k)=>[R[0]+d[0]*k,R[1]+d[1]*k,R[2]+d[2]*k],dz=(R,V)=>(V[27]||0)*1.8;
function item(it,o,l,R,L,P,Cx,t,ph,V,cx,cy,cz){if(!it)return;const j=sin(t*9+ph);switch(it){
  case'dombra':{const bx=cx(1.4,4.2,12.2),by=cy(1.4,4.2,12.2),bz=cz(1.4,4.2,12.2),nx=L[0],ny=L[1]+.2,nz=L[2]+.6;const q=1.75,ex=bx+(nx-bx)*q,ey=by+(ny-by)*q,ez=bz+(nz-bz)*q;LB(bx,by,bz,ex,ey,ez,1.05,'#7a4522',WOOD,0,6,0);const a=Math.atan2(ez-bz,-(ex-bx));P(bx,by,bz,7.8,2.9,5.8,'#c07a34',WOOD,0,2,2.4,0,0,a);P(bx,by+1.35,bz,5.6,.7,4.2,'#e0a860',WOOD,0,2,3,0,0,a);P(bx,by+1.65,bz,1.4,.5,1.4,'#2a150a',0,0,2,3);LB(bx,by+1.8,bz-.2,ex,ey+.6,ez,.2,'#f4efe3',0,0,6,0,.2);P(ex,ey,ez,2.6,1.4,1.8,'#4a2814',WOOD,0,3,3,0,a);break}
  case'guitar':{const bx=cx(1.2,4.3,12),by=cy(1.2,4.3,12),bz=cz(1.2,4.3,12),nx=L[0],ny=L[1]+.2,nz=L[2]+.4,c=o.ic||'#c8502e',q=1.5,ex=bx+(nx-bx)*q,ey=by+(ny-by)*q,ez=bz+(nz-bz)*q,a=Math.atan2(ez-bz,-(ex-bx)),u=cos(a),w=sin(a);LB(bx,by+.3,bz,ex,ey,ez,1,'#3a2416',WOOD,0,6,0);P(bx+2*u,by,bz-2*w,5.6,2,6.4,c,MARBLE,0,2,2.2,0,0,a);P(bx-1.6*u,by,bz+1.6*w,4.6,2,5,c,MARBLE,0,2,2.2,0,0,a);P(bx-.2*u,by+1,bz+.2*w,3.4,.6,3.2,'#f4efe3',0,0,2,2.4,0,0,a);LB(bx+2.6*u,by+1.5,bz-2.6*w,ex,ey+.5,ez,.24,'#dfe3e6',METAL,0,6,0,.2);P(ex,ey,ez,2.8,1.1,1.7,'#1f1510',WOOD,0,3,3,0,a);break}
  case'kobyz':{const x=cx(.8,5,9),y=cy(.8,5,9),z=cz(.8,5,9);P(x,y,z,5.4,3.2,7,'#7a4522',WOOD,0,2,2.4,.1);P(x,y+1.4,z+.6,3.4,.8,4,'#3a1f10');LB(x-.5,y,z+3,x-5.4,y-1,z+12,1.3,'#5a3218',WOOD,0,5,0);P(x-5.8,y-1,z+12.6,3,1.6,2.8,'#5a3218',WOOD);for(const m of[-.5,.5])LB(x+m,y+1.9,z,x+m-5.2,y-.1,z+11.6,.22,'#f4efe3',0,0,6,0,.15);LB(R[0]+4,R[1]+.4,R[2]+.4,R[0]-9,R[1]+.8,R[2]+1.4,.5,'#c9a06a',WOOD,0,6,0);break}
  case'staff':{const u=dz(R,V);LB(R[0]*1.02,R[1]+.3,.2+u,R[0]-.2,R[1]+.3,25+u,1.1,'#8a6238',WOOD,-.08,6,0);P(R[0]-.2,R[1]+.3,25+u,1.9,1.9,2,'#6b4526',WOOD);break}
  case'spear':{const u=dz(R,V);LB(R[0],R[1]+.3,(V[14]<8?6:0)+u,R[0]-.3,R[1]+.3,31+u,.9,'#6b4128',WOOD,0,8,0);P(R[0]-.3,R[1]+.3,33+u,1.9,.8,5.4,'#dfe4ea',METAL,.04,2,1.7);P(R[0]-.3,R[1]+.3,29.6+u,2.2,2.2,3,'#b3262b',FUR,0,2,2,-.3);break}
  case'sword':{const d=tip(R,0,V[27],.3);LB(...on3(R,d,.6),...on3(R,d,12.6),1.1,'#e6ebf0',METAL,.45,6,0,.05);P(...on3(R,d,.9),2.2,2.2,1.5,GOLD,METAL);break}
  case'rifle':{/* the barrel always goes from the back hand through the front one */let dx=L[0]-R[0],dy=L[1]-R[1],dz2=L[2]-R[2];const n=Math.hypot(dx,dy,dz2)||1;dx/=n;dy/=n;dz2/=n;const u=k=>[R[0]+dx*k,R[1]+dy*k+.5,R[2]+dz2*k+.5],w=k=>[R[0]+dx*k,R[1]+dy*k+.5,R[2]+dz2*k+1.1];LB(...u(-4),...u(n+3.4),1.15,'#5a3a20',WOOD,-.3,6,0);LB(...w(1),...w(n+8.6),.55,'#3a3e46',METAL,0,8,0);if(V[27]>.5){P(...w(n+10),3.4,3.4,3.4,'#fff0a8',0,.95,2,1.4);P(...w(n+12),2,2,2,'#ffb43a',0,.95,2,1.4)}break}
  case'book':{const x=(R[0]+L[0])/2,y=(R[1]+L[1])/2+.9,z=(R[2]+L[2])/2+.7;for(const m of[-1,1]){P(x+m*1.9,y,z,3.9,5.2,.5,o.ic||'#8f2a2a',CLOTH,0,8,6,0,.35,-m*.3);P(x+m*1.8,y,z+.4,3.5,4.7,.6,'#f8f4e8',0,0,8,5,0,.35,-m*.3)}if(V[27]>.02&&V[27]<1){const k=V[27];P(x+cos(k*PI)*1.6,y,z+.8+sin(k*PI)*1.5,3.2*abs(cos(k*PI))+.4,4.4,.3,'#ffffff',0,0,8,5,0,.35,-cos(k*PI)*.6)}break}
  case'camera':{const x=cx(1.6,5.6,20),y=cy(1.6,5.6,20),z=cz(1.6,5.6,20);P(x,y,z,4.2,8,4.8,'#22242a',0,0,5,5);P(x,y+4.6,z,3,2.4,3,'#30333c',0,0,2,6);P(x,y+5.7,z,2.2,.6,2.2,'#5fb6ff',0,.3);P(x+1.4,y+2.4,z+2.6,.9,.9,.9,'#ff2a2a',0,(t*2|0)%2?.9:.1);break}
  case'mic':LB(R[0],R[1]+.2,R[2]-.6,R[0]-.2,R[1]+.6,R[2]+2.4,1,'#23232a',0,0,5,0);P(R[0]-.2,R[1]+.8,R[2]+3,1.9,1.9,2.1,'#c9ced4',METAL);break;
  case'tray':{const x=(R[0]+L[0])/2,y=(R[1]+L[1])/2+1.6,z=(R[2]+L[2])/2+.9;P(x,y,z,9,6.4,.7,'#d0a04a',METAL,0,2.2,5);P(x-2.4,y,z+1.2,2.2,2.2,1.8,'#f8f4ea',MARBLE,0,2,4,.2);P(x+2.4,y-1,z+1.2,2.2,2.2,1.8,'#f8f4ea',MARBLE,0,2,4,.2);for(let i=0;i<4;i++)P(x+.2+(i%2)*1.2,y+.6+(i>>1),z+1,1.4,1.3,1.1,'#e0a03a');break}
  case'phone':P(R[0]-.2,R[1]+.7,R[2]+1.4,1.9,.5,3.4,'#15161c',0,0,6,6,0,.2);P(R[0]-.2,R[1]+.4,R[2]+1.45,1.6,.4,3,'#9fe4ff',0,.7,6,6,0,.2);break;
  case'pick':LB(R[0],R[1],R[2]-3,R[0]-.2,R[1]+1.4,R[2]+7,.9,'#7a4a26',WOOD,0,6,0);LB(R[0]-.2,R[1]+5.4,R[2]+5.4,R[0]-.2,R[1]-2.4,R[2]+7.6,1.1,'#aab0b8',METAL,-.3,3,0);break;
  case'hammer':{const d=tip(R,0,V[27]*.5,.15),e=on3(R,d,5.6);LB(...on3(R,d,-1.2),...e,.8,'#7a4a26',WOOD,0,6,0);const n=[0,d[2],-d[1]];LB(e[0],e[1]-n[1]*2,e[2]-n[2]*2,e[0],e[1]+n[1]*2,e[2]+n[2]*2,2.1,'#8a9098',METAL,0,5,.3);break}
  case'stick':{const d=tip(R,0,V[27],.3);LB(...on3(R,d,-2.6),...on3(R,d,9),.8,o.ic||'#8a6238',WOOD,0,5,.3);break}
  case'brush':LB(R[0],R[1]-1,R[2]-.6,R[0]-.4,R[1]+3.4,R[2]+1,.45,'#8a5a32',WOOD,0,6,0);P(R[0]-.4,R[1]+3.8,R[2]+1.1,.9,1.5,.9,o.ic||'#e0242f');P(L[0],L[1]+1.4,L[2]+.4,4.6,3.6,.5,'#c99a5a',WOOD,0,2,5);for(let i=0;i<4;i++)P(L[0]+(i-1.5)*.9,L[1]+1.6+(i%2),L[2]+.8,.9,.9,.5,['#e0242f','#2f7ac8','#ffc21a','#3f9a4a'][i]);break;
  case'pen':LB(R[0]-.2,R[1]+.6,R[2]-1.2,R[0]+.6,R[1]-.6,R[2]+3.6,.4,'#ffffff',FUR,-.6,3,0);break;
  case'bite':P(R[0],R[1]+.9,R[2]+.9,1.7,1.5,1.5,'#dc9a44');break;
  case'lens':LB(R[0],R[1],R[2],R[0],R[1]+.8,R[2]+2.2,.7,'#6b4128',WOOD,0,6,0);P(R[0],R[1]+1.2,R[2]+3.8,3.8,.7,3.8,'#c9a24a',METAL);P(R[0],R[1]+1.4,R[2]+3.8,3,.6,3,'#cfeeff',0,.25);break;
  case'lighter':P(R[0],R[1]+.4,R[2]+1.1,1.1,.9,1.9,'#d0d4da',METAL,0,5,5);P(R[0],R[1]+.4,R[2]+3+.2*j,.9,.9,2.4+.4*j,'#ffb43a',0,.95,2,1.8,-.4);break;
  case'flag':{const q=V[27]||0,X=z=>R[0]-.2+q*(z>0?z:z*.4)*.34,Z=z=>R[2]+z*(1-.08*q*q),w=floor(t*12+.01)*.42,am=.15+.12*abs(q);LB(X(-8),R[1]+.2,Z(-8),X(21),R[1]+.2,Z(21),.75,'#d8dce2',METAL,0,8,0);for(let i=0;i<7;i++)P(X(16.6)+1+i*1.9*(1-.1*abs(q)),R[1]+.2+sin(w-i*.7)*(am+i*.16),Z(16.6)+(q?-abs(q)*i*.2:0),2.15,.5,9.4,o.ic||'#35a5c8',CLOTH,0,14,14,0,0,0,cos(w-i*.7)*.25);P(X(21.6),R[1]+.2,Z(21.6),1.3,1.3,1.6,GOLD,METAL,.1);if(!o.ic)P(X(16.8)+7,R[1]+.5+sin(w-2.1)*.63,Z(16.8),4.4,.9,4.4,GOLD);break}
  case'box':P((R[0]+L[0])/2,(R[1]+L[1])/2+1.6,(R[2]+L[2])/2+1.2,7.4,6,5.6,'#b98a52',WOOD,0,9,9);break;
  case'balloon':{const c=o.ic||'#ff4fb8',w=sin(t*1.3+ph)*1.4;LB(R[0],R[1],R[2],R[0]+w,R[1],R[2]+17,.22,'#eeeeee',0,0,6,0);P(R[0]+w*1.1,R[1],R[2]+21,7,7,8,c,MARBLE,.08,2,2,.1);break}
  case'cup':{const q=(V[27]||0)*.9;P(R[0],R[1]+.7-q*.5,R[2]+1,2.8,2.8,1.9,'#a5672f',WOOD,0,2,4,.25,-q);if(q<.5)P(R[0],R[1]+.7,R[2]+1.8,2.4,2.4,.4,'#ffffff');break}
  case'lasso':{const a=t*5;LB(R[0],R[1],R[2],R[0],R[1]+2,R[2]+7,.4,'#c9a86a',0,0,6,0);for(let i=0;i<14;i++){const q=i/14*2*PI+a;P(R[0]+cos(q)*6,R[1]+2+sin(q)*6,R[2]+8+sin(q*2)*.4,1.5,1.5,.6,'#d8b878')}break}
  case'bowA':{const x=L[0],y=L[1]+.6,z=L[2],u=V[27]>.5,sx=u?R[0]:x,sy=u?Math.min(R[1]+.4,y-2.6):y-2.6,sz=u?R[2]:z,b=u?Math.max(0,Math.min(1,(y-2.6-sy)/5)):0;for(const m of[-1,1]){LB(x,y,z,x,y-.6,z+m*4.4,.8,'#8a4a22',WOOD,0,5,.1);LB(x,y-.6,z+m*4.4,x,y-2.6-b*1.4,z+m*(7.4-b),.6,'#b8743a',WOOD,0,5,.1);LB(x,y-2.6-b*1.4,z+m*(7.4-b),sx,sy,sz,.16,'#f4efe3',0,0,6,0)}if(u){LB(sx,sy,sz,sx+(x-sx)*1.1,sy+10.6,sz+(z-sz)*1.1,.3,'#e8d8b0',WOOD,0,6,0);P(sx+(x-sx)*1.1,sy+10.8,sz+(z-sz)*1.1,.7,1.5,.7,'#aab0b8',METAL)}break}
  case'bucket':P(R[0],R[1]+.2,R[2]-4.2,4.4,4.4,4.6,o.ic||'#9aa6b2',METAL,0,2,6,-.12);P(R[0],R[1]+.2,R[2]-2,3.8,3.8,.4,'#cfeaf6');for(const m of[-1,1])LB(R[0]+m*2,R[1]+.2,R[2]-2.2,R[0],R[1]+.2,R[2]-.2,.3,'#5a6068',METAL,0,6,0);break;
  case'shovel':LB(R[0]-.4,R[1]-1,R[2]+4.5,L[0]+1,L[1]+2.4,L[2]-4,.75,'#a8743e',WOOD,0,6,0);P(L[0]+1.3,L[1]+3.2,L[2]-6,3.2,.8,4,'#9aa2aa',METAL,0,3,4,-.15,.35);break;
  case'fork':LB(R[0]-.4,R[1]-1,R[2]+4,L[0]+1,L[1]+3,L[2]-3,.7,'#b98a52',WOOD,0,6,0);for(const m of[-1,0,1])LB(L[0]+1+m*1.1,L[1]+3.2,L[2]-3.2,L[0]+1+m*1.3,L[1]+5,L[2]-6.2,.35,'#7a8088',METAL,0,5,0);break;
  case'letter':{const u=V[27]>1.5,x=u?L[0]:(R[0]+L[0])/2,y=(u?L[1]:(R[1]+L[1])/2)+1,z=(u?L[2]:(R[2]+L[2])/2)+1.2;P(x,y,z,4.6,.3,5.6,o.ic||'#fbf7ea',0,0,9,9,0,-.5);for(let i=0;i<4;i++)P(x-.2,y+.28-i*.3,z+1.6-i*1,3.2-(i===3?1.2:0),.2,.24,'#6a6a78',0,0,8,8,0,-.5);break}
  case'scroll':{const u=V[27]>1.5,x=u?L[0]:(R[0]+L[0])/2,y=(u?L[1]:(R[1]+L[1])/2)+1,z=u?L[2]:(R[2]+L[2])/2;P(x,y,z,5,.3,6.6,'#f0dfb4',0,0,9,9,0,-.35);for(const m of[-1,1])P(x,y-m*1.2,z+m*3.3,6,1.1,1.1,'#a8743e',WOOD,0,6,2.4);for(let i=0;i<4;i++)P(x,y+.5-i*.36,z+1.8-i*1.1,3.6,.2,.26,'#6a4a2a',0,0,8,8,0,-.35);break}
  case'baby':{const x=(R[0]+L[0])/2,y=(R[1]+L[1])/2+.5,z=(R[2]+L[2])/2+1.2;P(x,y,z,8.4,3.8,3.8,o.ic||'#f4f6fb',CLOTH,0,2.4,2.4,0,0,0);P(x,y+.2,z,2,4,4,'#9fc8e4',CLOTH,0,2.4,2.6);P(x+3.6,y+.3,z+.7,2.9,2.9,2.9,'#f0c8a2');P(x+4,y-.2,z+1.1,2.9,3.3,3.3,o.ic||'#f4f6fb',CLOTH);break}
  case'torch':LB(R[0],R[1],R[2]-3,R[0],R[1]+.8,R[2]+5,1,'#7a4a26',WOOD,.2,6,0);for(let i=0;i<4;i++)P(R[0]+[.3,-.2,.4,-.4,.1][(floor(t*12+.01)+i*2)%5],R[1]+.8,R[2]+6.4+i*.9,2.4-i*.5,2.4-i*.5,3,i%2?'#ffb43a':'#ff7a1a',0,.95,2,1.8,-.4);break;
  case'lantern':LB(R[0],R[1]+.3,R[2],R[0],R[1]+.3,R[2]-2,.3,'#4a4a52',METAL,0,5,0);P(R[0],R[1]+.3,R[2]-4,3,3,3.8,'#ffe08a',0,.85,2.4,4);P(R[0],R[1]+.3,R[2]-2,3.2,3.2,.8,'#4a4a52',METAL);P(R[0],R[1]+.3,R[2]-6,3.2,3.2,.7,'#4a4a52',METAL);break;
  case'whip':{const d=tip(R,0,V[27],.3),e=on3(R,d,5),q=V[27]||0,a=on3(R,d,q>.5?9:4),b=[e[0]+(a[0]-e[0])*.5+.8,e[1]+(q>.5?4:1.4),e[2]-(q>.5?-.6:2.6)],c=[b[0]+.3,b[1]+(q>.5?4.6:.4),b[2]-(q>.5?1.6:3.4)];LB(...on3(R,d,-1),...e,.8,'#6b3a1a',WOOD,0,6,0);LB(...e,...b,.5,'#3a2114',0,0,5,0);LB(...b,...c,.4,'#3a2114',0,.3,5,0);break}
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
function birdL(x,y,z,P,t,ph,s,fl){const c='#5a3a22',f=fl?flap(FRM(),6,3,24):0;P(x,y,z+2.6*s,3*s,fl?7*s:3.2*s,fl?3*s:6*s,c,FUR,0,2,2,.1);const hy=fl?y+4*s:y+.6*s,hz=fl?z+3.2*s:z+6.2*s;P(x,hy,hz,2.3*s,2.7*s,2.3*s,'#8a6236',FUR);P(x,hy+1.5*s,hz-.2*s,.8*s,1.5*s,.9*s,'#ffc23a');for(const m of[-1,1])P(x+m*.8*s,hy+.8*s,hz+.4*s,.5*s,.5*s,.6*s,'#ffd84a',0,.3);
  if(fl)for(const m of[-1,1]){const a=f*.5+.12,b=f*.75-.05,x1=x+m*5.4*cos(a)*s,z1=z+(3+5.4*sin(a))*s,x2=x1+m*5.6*cos(b)*s,z2=z1+5.6*sin(b)*s;P((x+x1)/2+m*.5*s,y+.4*s,(z+3*s+z1)/2,6.8*s,5.4*s,.9*s,c,FUR,0,3.4,3,0,0,-m*a);P((x1+x2)/2,y-.1*s,(z1+z2)/2,6.6*s,4.6*s,.8*s,'#4a2e1a',FUR,0,3,3,0,0,-m*b);P((x+x1)/2+m*1*s,y-2.2*s,(z+3*s+z1)/2-.2*s,6.4*s,2.6*s,.6*s,'#e0cfae',FUR,0,4,3,0,0,-m*a);for(let i=0;i<4;i++)P(x2+m*(.9-i*.25)*s,y+(1.5-i*1.25)*s,z2+.3*s*sin(b),3.4*s,.95*s,.5*s,'#2e1c10',0,0,2,3,0,0,-m*b,-m*(.28-i*.2))}else for(const m of[-1,1])P(x+m*1.5*s,y-.4*s,z+2.4*s,1*s,2.8*s,6*s,'#432a18',FUR);
  P(x,fl?y-4.4*s:y-1.2*s,fl?z+2.4*s:z-.8*s,2.4*s,fl?4.4*s:1*s,fl?.7*s:4*s,'#e8dcc4',FUR)}
/* anything made of simple forms can go to the pen too */
const penned=(x,y,z,yaw,fn,o={})=>{const key=(SID||'~')+'g'+BC++;let st=FST.get(key);if(!st)FST.set(key,st={});const[u,v]=iso(ox+x,oy+y,z);if(u+40<VIEW[0]||u-40>VIEW[2]||v+20<VIEW[1]||v-44>VIEW[3])return;SPR.push({st,key,gen:fn,s:1,r:yaw+PI/4,wx:ox+x,wy:oy+y,wz:z,u,v,z:0,bias:3,sd:0,...o})};
const perch=(x,y,z,yaw,s=1)=>{const t=T;penned(x,y,z,yaw,()=>birdL(0,0,0,P,t,x*.1,s,0))};
const bird=(x,y,z,yaw,s=1)=>{const t=T;penned(x,y,z,yaw,()=>birdL(0,0,0,P,t,x*.1,s,1),{bias:1})};

/* ======================= animals ======================= */
let BC=0;
function beast(x,y,yaw,k,run=0,z=0){
  const key=(SID||'~')+'b'+BC++;let st=FST.get(key);if(!st)FST.set(key,st={g:BC*1.7,x,y});
  const s=(k.s||1)*1.1,d=Math.hypot(x-st.x,y-st.y),mv=d>.004&&d<14||run;const L=k.len||17,lh=k.leg||9,cyc=(run?25:L*1.15)*s;st.g+=d>.004&&d<14?d/cyc:run?DT*2:0;st.x=x;st.y=y;
  const t=T,g=st.g,ph=x*.37,sit=!mv&&!run,bf=beastFilm(st,k.kind,BC,k.saddle?1:k.rest||0),bob=run?(.5+.5*sin(g*2*PI+2.2))*2.1:mv?.25*sin(g*4*PI):[0,.06,.1,.06][floor(FRM()/7+BC)%4],pit=run?.13*sin(g*2*PI):0,B=lh+3,w=k.kind==='wolf'?4.6:k.kind==='cow'?6.6:6.2,leg=[];
  /* legs: front right, front left, hind right, hind left */
  const off=run?[0,.12,.55,.66]:[.25,.75,0,.5];
  for(let i=0;i<4;i++){const m=i%2?-1:1,fr=i<2,hy=fr?L*.34:-L*.36,p=(g+off[i])%1;let fy=0,fz=0;if(mv||k.walk){const a=foot(p,run?lh*1.6:lh*.66,run?lh*.55:lh*.24,run);fy=a[0];fz=a[1]-1.1}else if(i===0){fy=bf.fy;fz=Math.max(0,bf.fz)}const hz=lh+1.2,a1=(lh+1)*.52,a2=(lh+1)*.52;ik(m*w*.3,hy,hz,m*w*.3,hy+fy+(fr?0:-.4),.9+fz-bob,a1,a2,0,fr?1:-1,0);leg.push([[m*w*.3,hy,hz],K.slice(),E.slice()])}
  const[u,v]=iso(ox+x,oy+y,z);if(u+46>VIEW[0]&&u-46<VIEW[2]&&v+20>VIEW[1]&&v-50<VIEW[3])SPR.push({st,key,beast:1,k,s,L,B,w,leg,bob,pit,run,t,ph,n:BC,r:yaw+PI/4,nod:run?.34*sin(g*2*PI+.5):mv?.16*sin(g*4*PI):bf.nod*.34,graze:sit&&!k.rd?bf.graze:0,tf:run?.5*sin(g*2*PI):mv?.35*sin(g*2*PI):bf.tail,hy:sit?bf.yaw:0,wind:run?1:0,wx:ox+x,wy:oy+y,wz:z,u,v,z:0,bias:3.2,sx:3.8*s,sy:L*.52*s});
  return(B+3.6+bob)*s;
}
const rider=(x,y,yaw,k,o,pose,run,name)=>{const q=castName(name);if(q===undefined)return;o=q!==name?{...castO(o),cst:1}:{...o,cst:1};name=q;/* one who waves stays in the saddle */if(pose==='sitwave'){pose='sit';if(!o.arm)o.arm=o.it?'up':'hail'}k.rd=1;const bk=(SID||'~')+'b'+BC,h=beast(x,y,yaw,k,run);o.rg=FST.get(bk).g;o.rn=run?1:0;man(x,y,yaw,o,!pose||pose==='sit'?'ride':pose,name,h-6.1*FIG*(CHAR[name]&&CHAR[name].s||o.s||1))};
