/* ======================= rooms, part 3: the great steppe, the khanate ======================= */
/* ---- ТАҢБАЛЫ ---- */
STY.tamgaly=['#f0d9c0',PLAIN,'#e0c48e',SAND,{out:1}];
BUILD.tamgaly=(w,d)=>{backV(w,VW.canyon(4));
 const C=['#b9805c','#a8704e','#c48e68'];for(const[x,y,W,D,H,k]of[[2,4,30,16,30,0],[30,4,26,12,24,1],[56,4,34,14,33,2],[90,4,23,18,26,0]])smo(ox+x+W/2,oy+y+D/2,H/2-2,0,W*1.1,D*1.1,H+5,0,C[k],ROCK,0,5,6,.04);for(const[x,y,s]of[[14,26,1.1],[50,20,.8],[98,30,1.2],[108,60,.9],[10,66,.8]])rockp(x,y,s,'#b9805c');
 /* the sun-headed one, pecked into the dark skin of the rock */
 onBack(60,5,26,25,pic(160,154,(c,W,H)=>{c.clearRect(0,0,W,H);c.strokeStyle=c.fillStyle='#fbe9c8';c.lineWidth=4;const x=W/2,y=H*.34;c.beginPath();c.arc(x,y,21,0,7);c.stroke();c.beginPath();c.arc(x,y,11,0,7);c.stroke();for(let i=0;i<18;i++){const a=i/18*6.283;c.beginPath();c.moveTo(x+cos(a)*25,y+sin(a)*25);c.lineTo(x+cos(a)*36,y+sin(a)*36);c.stroke();c.beginPath();c.arc(x+cos(a)*42,y+sin(a)*42,2.4,0,7);c.fill()}c.lineWidth=6;c.beginPath();c.moveTo(x,y+36);c.lineTo(x,H*.8);c.moveTo(x-26,H*.62);c.lineTo(x+26,H*.62);c.moveTo(x,H*.8);c.lineTo(x-16,H*.97);c.moveTo(x,H*.8);c.lineTo(x+16,H*.97);c.stroke()}),0,18.6);
 table(70,46,24,12,8,'#c79258');box(73,48,8,17,8,.5,'#fbf6e6');grass(w,d,10,'#b9a85c',6,40)};
LIVE.tamgaly=(t,w,d)=>{/* the pecked animals wake up and run over the rock */
 for(let i=0;i<4;i++){const k=((t*.07+i*.25)%1),x=4+k*52,z=13+4*sin(k*9+i)+(i%2)*6,y=i%2?17.4:20.6,c='#fbe9c8',g=(a,b,W,H,r=0)=>put(ox+x+a,oy+y,z+b,0,W,.5,H,0,c,0,.1),s=sin(t*9+i*2);g(0,0,6.4,1.5);g(-2.6,-2.2+.4*s,.9,3.4);g(-1.4,-2.2-.4*s,.9,3.4);g(1.6,-2.2+.4*s,.9,3.4);g(2.8,-2.2-.4*s,.9,3.4);g(3.6,1.6,1,3);if(i===3){g(4.8,3.2,2.4,1.2)}else{g(3.4,4,1,2.4);g(2.2,5.2,2.6,.9);g(.9,4.4,.9,1.6)}}
 const s=beat([6,5,6]);st('Анна Максимова',82,40,PI,'stand',{arm:s[0]===0?'eyes':s[0]===1?'paint':'show'});act('Алан Медоев',[[40,40,5,'stand',PI,{arm:'chin'}],[22,48,5,'squat',PI-.4,{arm:'rub'}],[46,64,4,'stand',V0,{arm:'fold'}]],{},9);
 const g=go(t,'tl',[[100,50,6],[60,76,5],[24,70,4],[70,66,0]],8);beast(g.x,g.y,g.yaw,{kind:'sheep',c:'#c9a474',leg:5,len:10,s:.9})};
/* ---- АЛТЫН АДАМ ---- */
STY.altyn=['#e9e4d8',PANEL,'#e4ddcc',TILE,{lamp:'#ffe2a0'}];
BUILD.altyn=(w,d)=>{/* the burial chamber under a cut mound */
 backV(w*.44,(c,W,H)=>{c.fillStyle='#b9a07a';c.fillRect(0,0,W,H);for(let i=0;i<7;i++){c.fillStyle=i%2?'#a98e68':'#c6ad86';c.fillRect(0,H*i/7,W,H/7);c.fillStyle='rgba(60,40,20,.25)';c.fillRect(0,H*i/7,W,1.2)}c.fillStyle='#7a5c40';c.fillRect(W*.14,H*.5,W*.72,H*.5);c.fillStyle='#a27b54';for(let i=0;i<5;i++)c.fillRect(W*.14,H*(.5+i*.1),W*.72,H*.07)},2);
 box(6,12,-.9,44,24,1.1,'#c9a878',SAND);for(const z of[0,3])for(const q of[11,36])box(5,q,z,46,2.4,3,'#a27b54',WOOD);for(const q of[5,48.6])box(q,11,0,2.4,27,6,'#a27b54',WOOD);jug(12,18,0,.8);jug(44,18,0,.7,'#8a5a3a');for(let i=0;i<6;i++)smo(ox+20+i*3,oy+24+(i%2)*3,1,i,2.4,2,1,0,GOLD,METAL);
 podium(66,10,32,24,4,'#b23a34');podium(69,12,26,20,6.4,'#f0e6d0',MARBLE);for(const[x,y]of[[67,11],[96,11],[67,32],[96,32]]){cyl(x,y,4,1,8,GOLD,METAL);ball(x,y,13,1.5,GOLD,METAL)}tusk(104,8,16,22,'#a8322d');spotL(112,26,26,.9);
 table(56,54,30,12,8.6,'#c79258');for(let i=0;i<10;i++)smo(ox+60+(i%5)*5,oy+57+(i/5|0)*5,9.2,i,2.6,2,.9,0,GOLD,METAL);tlamp(83,57,8.6)};
LIVE.altyn=(t,w,d)=>{/* when nobody looks, the golden warrior stretches; when they turn, he is a statue again */
 const s=beat([5.5,6.5]),seen=s[0]===0,X=82,Y=22;st('Алтын адам',X,Y,V0+(seen?0:.5*sin(t*.9)),'stand',seen?{it:'spear'}:{it:0,arm:s[1]<.3?'both':s[1]<.6?'hips':'hail'},6.4);
 st('Бекен Нұрмұханбетов',62,48,seen?toward(62,48,X,Y):0,'stand',{arm:seen?'show':'rub'});st('Кемел Ақышев',80,48,seen?toward(80,48,X,Y):0,'stand',{it:seen?'lens':0,arm:seen?0:'rub'});st('Крым Алтынбеков',71,72,PI,'stand',{arm:seen?'eyes':'tap'});
 /* winged snow leopards circle the stage */
 for(const i of[0,1]){const a=-t*.3+i*PI,x=X+cos(a)*25,y=Y+6+sin(a)*17;if(y>12)beast(x,y,Math.atan2(-sin(a)*25*1,-cos(a)*17*1)+0,{kind:'wolf',c:'#efe6d4',wing:1,leg:6.4,len:14,eye:1,s:.84})}};
/* ---- ТОМИРИС ---- */
STY.tomiris=['#f6dcb4',PLAIN,'#dcc78c',SAND,{out:1,lamp:'#ffd49a'}];
BUILD.tomiris=(w,d)=>{backV(w,VW.dusk(6));
 podium(44,8,42,22,5,'#a8503a',FELT);rug(46,10,38,18,'#8f2a24','#f0cf7a','#3a5a6a');for(let i=0;i<2;i++)box(50+i*0,30+i*4,0,30,4,3.4-i*1.7,'#b8603f',FELT);
 box(58,9,5,14,10,7,'#b8802f',METAL);box(58,8,5,14,2.4,24,'#c99a3a',METAL);for(const m of[58,70])smo(ox+m+1,oy+9,30,0,3.4,3.4,5,0,GOLD,METAL,0,2,2,-.4);smo(ox+65,oy+14,12.6,0,13,9,2.4,0,'#a8263a',CLOTH,0,6,4);
 yurt(18,22,15,'#eadcc0','#a8402f');for(const x of[92,104,116]){cyl(x,12,0,1,30,'#8a5a32',WOOD);smo(ox+x,oy+12,31,0,3,3,4,0,GOLD,METAL);smo(ox+x,oy+13,24,0,5,1.4,9,0,['#b3262b','#f0c24e','#2f7a86'][(x/12|0)%3],FUR,0,2.4,3,.1)}
 cyl(106,40,0,4.4,1.4,'#8a8278',ROCK);grass(w,d,12,'#b8a85c',6,46);crate(10,52,8);smo(ox+14,oy+56,9.6,0,8,8,2.4,0,GOLD,METAL,0,2,4)};
LIVE.tomiris=(t,w,d)=>{fire(106,40,1.4,.9);const s=beat([6,4,6]);st('Томирис',65,24,V0+.5,'stand',{it:s[0]===1?'sword':0,arm:s[0]===0?'fold':s[0]===2?'show':0},5);st('Спаргапис',46,40,VR,'stand',{it:'spear'});
 /*elshi*/act('Кир патшаның елшісі',[[90,72,1,'stand',2.5,{it:'box'}],[74,48,3,'bow',2.7,{it:0}],[74,48,7,'kneel',2.7,{it:'scroll'}],[80,54,3,'stand',2.5,{arm:'beg',it:0}]],{},8);st('Кир патша',112,70,.9,'stand',{arm:s[0]===2?'hips':'fold'});
 act('Геродот',[[22,54,7,'stand',VR,{it:'scroll'}],[32,70,6,'stand',PI-.6,{it:'scroll'}]],{},6);beast(96,24,1.2,{kind:'horse',c:'#5a3a28',leg:9,len:16,saddle:'#a8322d'});birds(60,40,58,4,30)};
/* ---- ҒҰНДАР ---- */
STY.mode=['#d6e9f2',PLAIN,'#d0cc84',GRASS,{out:1}];
BUILD.mode=(w,d)=>{backV(w,VW.peaks(13));
 /* straw targets */
 for(const[x,y]of[[104,16],[84,13]]){for(const m of[-1,1])put(ox+x+m*5,oy+y-2,8,0,1.3,1.3,17,0,'#8a5a32',WOOD);disc(x,y,14,8,3.4,0,'#e2bf62',FUR);disc(x,y+1.6,14,5.6,1,0,'#f6f0e0');disc(x,y+2,14,3.2,1,0,'#c8403a')}
 podium(6,8,34,20,4,'#b0603f',FELT);for(const x of[7,38])box(x,8,4,1.6,1.6,26,'#a8763f',WOOD);smo(ox+23,oy+17,31,0,40,24,5,0,'#c8503a',CLOTH,0,5,2.4);smo(ox+23,oy+27.6,27,0,36,1,5,0,'#f0c24e',CLOTH,0,6,8);smo(ox+22,oy+15,7,0,14,10,6,0,'#8a5a32',FUR,0,4,4);
 cart(18,60,VR+.3);grass(w,d,18,'#a8b25a',6,34);for(let i=0;i<5;i++)smo(ox+96+i*3,oy+17.6,14+2*sin(i*3),PI/2,5,.5,.5,0,'#8a5a32',WOOD)};
LIVE.mode=(t,w,d)=>{/* wherever the whistling arrow flies, all arrows must follow */
 const P=3.4,k=(t%P)/P,X=52,Y=44;st('Мөде қаған',X,Y,toward(X,Y,104,16),'stand',{it:'bowA',arm:'draw'});{const u=(k-.5)/.18;if(u>0&&u<1){const x=mix(X,104,u),y=mix(Y,16,u),z=mix(20,14,u)+5*sin(u*PI),yw=toward(X,Y,104,16);put(ox+x,oy+y,z,yw,.7,9,.7,0,'#8a5a32',WOOD);ball(x-sin(yw)*4.6,y+cos(yw)*4.6,z,1.2,'#f4efe2');for(let i=1;i<4;i++)smo(ox+x+sin(yw)*i*4,oy+y-cos(yw)*i*4,z,yw,2+i,.5,2+i,0,'#ffffff',0,.995,2,2)}}
 st('Тұман қаған',22,20,V0+.5,'sit',{arm:k>.5&&k<.8?'both':'chin'},3);act('Сыма Цянь',[[34,66,8,'seiza',PI-.7,{arm:'write'}],[44,76,4,'stand',V0,{it:'scroll',keep:0}]],{},7);
 const h=go(t,'att',[[92,72,4],[60,78,0],[30,80,3],[70,62,0]],16);rider(h.x,h.y,h.yaw,{kind:'horse',c:'#3a2a24',leg:9.4,len:17,saddle:'#a8322d'},{it:'spear'},'sit',h.mv,'Еділ (Аттила)');beast(108,44,1,{kind:'horse',c:'#d8c09a',mane:'#6a5038',leg:9,len:16,saddle:'#2f6a8a'})};
/* ---- ҚАЗАҚ ХАНДЫҒЫ ---- */
STY.khanate=['#d6e9f2',PLAIN,'#c6da8c',GRASS,{out:1}];
BUILD.khanate=(w,d)=>{backV(w,VW.aul(15));yurt(24,24,19,'#fbf6ea','#2f8ab0');yurt(104,20,14,'#f2ead6','#b8402f');
 smo(ox+66,oy+44,.9,0,44,26,1.8,0,'#ffffff',FELT,0,9,4);onFloor(48,35,36,18,pic(144,72,(c,W,H)=>{for(let i=0;i<4;i++){horn(c,W*(i+.5)/4,H*.3,14,'#3f8ab0');c.save();c.translate(W*(i+.5)/4,H*.72);c.rotate(PI);horn(c,0,0,14,'#3f8ab0');c.restore()}}),0,1.95);
 cart(20,68,VR,1);cyl(106,58,0,4.6,1,'#8a8278',ROCK);put(ox+100,oy+58,7,0,1,1,14,0,'#8a5a36',WOOD);put(ox+112,oy+58,7,0,1,1,14,0,'#8a5a36',WOOD);put(ox+106,oy+58,14,0,14,1,1,0,'#8a5a36',WOOD);smo(ox+106,oy+58,8,0,8.6,8.6,7,0,'#4a4c54',METAL,0,2,2.4);grass(w,d,22,'#8fb454',6,50)};
LIVE.khanate=(t,w,d)=>{fire(106,58,0,.7);/* two sultans raise the flag of a new country */const s=beat([5,6,5]);const X=62,Y=40,ln=s[0]===0?mix(1.1,0,ez(s[1])):s[0]===1?0:mix(0,1.1,ez(s[1]));
 put(ox+X+14*sin(ln),oy+Y-1,2+18*cos(ln)+.5,VR,1.2,1.2,38,ln,'#a8763f',WOOD);if(ln<.3)cloth(X+1,Y,34-ln*20,20,12,'#3f9ac8',1);if(ln<.3){smo(ox+X+10,oy+Y+1.2,34-ln*20,0,6,.8,6,0,GOLD)}
 st('Керей хан',X-9,Y+5,VR+.2,'stand',{arm:s[0]===1?'hail':'ropes'},1.6);st('Жәнібек хан',X+12,Y+8,VL-.4,'stand',{arm:s[0]===1?'show':'ropes'},1.6);st('Қасым би',86,42,VL,'stand',{arm:s[0]===1?'bata':'fold'},1.6);
 st('Қазтуған жырау',46,64,PI-.8,'floorplay',{it:'dombra'});act('Мұхаммед Хайдар Дулати',[[72,74,7,'stand',PI,{it:'book'}],[92,80,6,'stand',V0,{it:'book'}]],{},7);const g=go(t,'khc',[[20,88,5],[60,90,0],[110,84,6],[60,86,0]],6);beast(g.x,g.y,g.yaw,{kind:'camel',c:'#cfa46a',mane:'#9a7448',leg:10,len:15,s:.82})};
/* ---- ҮШ БИ ---- */
STY.biler=['#d6e9f2',PLAIN,'#cbd98c',GRASS,{out:1}];
BUILD.biler=(w,d)=>{backV(w,VW.steppe(17));smo(ox+58,oy+46,2.4,0,70,46,3.2,0,'#ffffff',FELT,0,2.4,4);smo(ox+58,oy+46,2.7,0,62,39,3.2,0,'#c8503a',FELT,0,2.4,4);smo(ox+58,oy+46,3,0,54,33,3.2,0,'#f6ecd4',FELT,0,2.4,4);dast(58,46,9,0);/* the laws lie open on a stand */
 yurt(100,18,14,'#fbf6ea','#2f7a86');for(const[x,y]of[[10,70],[18,80],[104,78]])rockp(x,y,.7);grass(w,d,12,'#8fb454',4,62)};
LIVE.biler=(t,w,d)=>{const s=beat([6,6,6,6]),who=s[0];const L=[['Тәуке хан',58,26,0],['Төле би',34,46,VR],['Қазыбек би',82,46,VL],['Әйтеке би',60,66,PI]];L.forEach(([n,x,y,a],i)=>st(n,x,y,a,'floor',{arm:i===who?(s[1]<.5?'show':'open'):i===(who+1)%4?'chin':0,z:4},4));st('Әнет баба',36,66,PI-.7,'floor',{arm:'bata'},3.6);
const g=go(t,'bh',[[100,46,6],[106,74,5],[88,84,4],[104,60,0]],8);beast(g.x,g.y,g.yaw,{kind:'horse',c:'#f0e6d4',mane:'#b8a890',leg:9,len:16,saddle:'#2f6a8a'});beast(14,22,-1.1,{kind:'horse',c:'#6a4030',leg:9,len:16,saddle:'#a8322d'});birds(50,30,52,4,28)};
/* ---- АБЫЛАЙ ХАН ---- */
STY.abylai=['#f3e7cf',LATT,'#d6b27e',WOOD,{lamp:'#ffdba0'}];
BUILD.abylai=(w,d)=>{for(let i=0;i<5;i++)tusk(6+i*24,8,18,24,['#a8322d','#2f6f7a','#a8322d','#8a5a9a','#2f6f7a'][i],'#f4ecd8',['#23555f','#8a2a24','#23555f','#3a3a5a','#8a2a24'][i]);
 podium(42,5,42,18,4,'#a8402f',FELT);box(54,6,4,18,11,7,'#c99a3a',METAL);box(54,5,4,18,2.4,25,'#b8802f',METAL);smo(ox+63,oy+6,31,0,8,3,6,0,GOLD,METAL,0,2,2);smo(ox+63,oy+12,11.6,0,16,10,2.4,0,'#7a2a4a',CLOTH,0,6,4);
 /* the map of the campaign on a wide low table */
 rug(22,34,82,50,'#9a2f2a','#f0cf7a','#2b4f66');box(44,46,0,38,22,5,'#a8743e',WOOD);onFloor(45,47,36,20,pic(216,120,(c,W,H)=>{c.fillStyle='#f2e4bc';c.fillRect(0,0,W,H);c.strokeStyle='#4a8ab0';c.lineWidth=4;c.beginPath();c.moveTo(0,H*.3);c.bezierCurveTo(W*.3,H*.1,W*.4,H*.8,W*.7,H*.5);c.lineTo(W,H*.7);c.stroke();c.fillStyle='#a8743e';for(const[x,y]of[[.2,.7],[.3,.78],[.78,.2],[.86,.28],[.7,.16]]){c.beginPath();c.moveTo(W*x-12,H*y+9);c.lineTo(W*x,H*y-12);c.lineTo(W*x+12,H*y+9);c.fill()}c.strokeStyle='#b3262b';c.setLineDash([7,5]);c.lineWidth=3;c.beginPath();c.moveTo(W*.1,H*.5);c.lineTo(W*.5,H*.4);c.lineTo(W*.82,H*.6);c.stroke();c.setLineDash([])}),0,5.12);for(let i=0;i<6;i++){cyl(50+i*5,52+(i*7%11),5,.9,2.4,i%2?'#b3262b':'#2f6f9a');ball(50+i*5,52+(i*7%11),8,.9,GOLD)}
 for(const x of[10,112]){cyl(x,34,0,1,30,'#8a5a32',WOOD);smo(ox+x,oy+34,31,0,3,3,4.6,0,GOLD,METAL);smo(ox+x+1.6,oy+35,22,0,7,1.2,13,0,x<50?'#3f9ac8':'#b3262b',CLOTH,0,4,6)}};
LIVE.abylai=(t,w,d)=>{const s=beat([5,5,5,6]),k=s[0];st('Абылай хан',63,42,0,'stand',{arm:k===0?'show':k===3?'tap':'fold'});st('Қабанбай батыр',40,58,VR,'stand',{arm:k===1?'show':'hips'});st('Бөгенбай батыр',86,58,VL,'stand',{arm:k===2?'tap':'fold'});st('Бұқар жырау',56,76,PI,'stand',{arm:k===3?'open':'back'});
 st('Баян батыр',74,76,PI,'stand',{arm:k===1?'chin':0});st('Малайсары батыр',112,48,VL,'stand',{it:'spear'});act('Дайырқожа би',[[24,40,8,'seiza',-1,{arm:'write'}],[22,70,5,'stand',V0+.4,{it:'scroll'}]],{},7)};
/* ---- АҢЫРАҚАЙ ---- */
STY.anyraqai=['#f0dcc0',PLAIN,'#d9c680',GRASS,{out:1}];
BUILD.anyraqai=(w,d)=>{backV(w,VW.steppe(41));smo(ox+110,oy+16,2,0,60,34,22,0,'#c3b06c',GRASS,0,2,2.4);smo(ox+20,oy+12,1,0,44,26,14,0,'#cdbb78',GRASS,0,2,2.4);
 for(const[x,y,c]of[[108,16,'#3f9ac8'],[118,18,'#b3262b'],[98,18,'#f0c24e']]){cyl(x,y,10,.9,30,'#8a5a32',WOOD);smo(ox+x,oy+y,41,0,2.6,2.6,4.4,0,'#dfe4ea',METAL,0,2,2,-.3);smo(ox+x+6,oy+y,33,0,12,1,9,0,c,CLOTH,0,5,7)}grass(w,d,30,'#b0aa56',6,34);for(const[x,y]of[[12,70],[126,84],[70,24]])rockp(x,y,.8)};
LIVE.anyraqai=(t,w,d)=>{/* the united host rides out in waves */
 const c=['#8a5a34','#3a2a24','#d8c09a','#a8643c'];const R=(n,i,o,q)=>{const g=go(t,'any'+i,[[14+i*6,84-i*16,2.4],[108-i*4,74-i*13,2.4,'stand',VL],[60,80-i*15,0]],22,i*1.3);rider(g.x,g.y,g.yaw,{kind:'horse',c:c[i],leg:9.4,len:17,saddle:q},o,g.mv?'sit':'sitwave',g.mv,n)};
 R('Әбілқайыр хан',0,{it:'sword'},'#2f6a8a');R('Наурызбай Құттымбетұлы',1,{it:'spear'},'#a8322d');R('Бөлек батыр',2,{it:'flag'},'#c98a2a');
 const s=beat([6,5]);st('Райымбек батыр',112,22,V0+.5,'stand',{it:'sword',arm:s[0]?'up':0},11);st('Өтеген батыр',26,20,V0,'stand',{it:s[0]?0:'spear',arm:s[0]?'eyes':0},7)};
/* ---- КЕНЕСАРЫ ---- */
STY.kenesary=['#d9e4ea',PLAIN,'#ccd08a',GRASS,{out:1,end:1}];
BUILD.kenesary=(w,d)=>{backV(w,VW.peaks(23));palis(4,10,44,20,'#b08250');palis(80,10,38,20,'#a87846');for(const x of[47,79]){cyl(x,11,0,3.4,28,'#9a6a3a',WOOD);smo(ox+x,oy+11,30,0,8,8,7,0,'#8a5a32',WOOD,0,2,2,-.6)}box(48,9,25,31,4,2.4,'#9a6a3a',WOOD);
 /* white tent of the khan */
 yurt(98,30,15,'#fbf8f0','#a8322d');for(const[x,y]of[[18,28],[26,32]])hay(x,y,.7);cyl(60,62,0,6.4,1.2,'#8a8278',ROCK);for(let i=0;i<9;i++)rockp(60+cos(i*.7)*7,62+sin(i*.7)*7,.36);for(let i=0;i<4;i++)put(ox+14+i*2.4,oy+46,8,0,.9,.9,18,.22,'#8a5a32',WOOD);grass(w,d,18,'#98b058',6,40)};
LIVE.kenesary=(t,w,d)=>{fire(60,62,0,1);st('Нысанбай жырау',44,70,-1.1,'floorplay',{it:'dombra'});const s=beat([6,6]);st('Бопай ханым',76,70,VL+.3,'stand',{arm:s[0]?'show':'hips'});st('Ағыбай батыр',58,34,0,'stand',{it:'spear'});
 const g=go(t,'ken',[[28,54,5,'x',V0],[40,44,0],[88,54,5,'x',VL],[96,80,3,'x',V0],[30,86,0]],15);rider(g.x,g.y,g.yaw,{kind:'horse',c:'#efe6d6',mane:'#cfc4b0',leg:9.6,len:17,saddle:'#2f5a8a'},{it:'sword'},g.mv?'sit':'sitwave',g.mv,'Кенесары хан');act('Наурызбай батыр',[[84,88,5,'stand',PI,{it:'flag'}],[66,84,5,'stand',PI+.4,{it:'flag'}]],{},8);beast(112,62,1.2,{kind:'horse',c:'#3a2a22',leg:9.2,len:16,saddle:'#a8322d'})};
