/* ======================= rooms, part 6: films of the forties, fifties and sixties; the war ======================= */
/* ---- АМАНГЕЛДІ, 1938 ---- */
STY.amangeldi=['#d6e9f2',PLAIN,'#d3cd8a',GRASS,{solid:1,sc:'#dfe8ea',out:1}];
BUILD.amangeldi=(w,d)=>{backV(w,VW.steppe(101));
 /* field smithy: forge, bellows, anvil, finished spears */
 for(const x of[8,40])for(const y of[9,30])box(x,y,0,1.8,1.8,24,'#8a5a32',WOOD);smo(ox+25,oy+20,27,0,40,30,7,0,'#c9a468',FUR,0,10,3,-.3);box(14,12,0,14,11,9,'#a89a8a',BRICK);box(16,14,9,10,7,1.4,'#3a2c28');smo(ox+36,oy+18,6,0,7,12,7,0,'#8a4f34',CLOTH,0,3,4,-.3);cyl(28,38,0,3,6,'#8a5a32',WOOD);smo(ox+28,oy+38,8,0,10,4.4,3.6,0,'#4a4e58',METAL,0,5,4);for(let i=0;i<5;i++){put(ox+46+i*2.6,oy+12,13,0,.9,.9,26,.16,'#a8763f',WOOD);smo(ox+46+i*2.6,oy+8,26.6,0,1.9,.8,4,.16,'#dfe4ea',METAL,0,2,2,-.3)}
 yurt(84,22,15,'#eee4cc','#8a5a3a');camT(112,64,2.2);grass(w,d,20,'#a8ae54',8,44)};
LIVE.amangeldi=(t,w,d)=>{fire(21,17.5,10,.55);const h=since('hit')/5;st('Бекет',28,49,PI,'work',{it:'hammer'});if(h<1)for(let i=0;i<7;i++)ball(28+cos(i*.9)*(1+h*8),38+sin(i*.9)*(1+h*6),11+h*9-h*h*12,.7-h*.3,i%2?'#ffd24a':'#ffffff',0,.99);
 const g=go(t,'amg',[[56,46,5,'x',V0],[92,50,5,'x',V0],[70,76,0],[36,72,0]],26);rider(g.x,g.y,g.yaw,{kind:'horse',c:'#3a2a24',leg:9.6,len:17,saddle:'#a8322d'},{it:'sword',arm:g.mv?0:'up'},'sit',g.mv,'Амангелді Иманов');st('Балым',72,36,V0+.6,'stand',{arm:(t*.12|0)%2?'eyes':'offer'});
 st('Елубай Өмірзақов',100,76,2.3,'stand',{it:'letter'});puff(21,17,19,4,16,1.2,'#e6e2da')};
/* ---- РАЙХАН, 1940 ---- */
STY.raikhan=['#e4e7ea',PANEL,'#c9ab80',WOOD,{lamp:'#fff2cc'}];
BUILD.raikhan=(w,d)=>{/* a studio: half a yurt built for the camera, painted cloth behind it */
 box(4,5,0,64,1,35,'#c9a878',WOOD);onBack(5,2,62,32,pic(230,118,VW.steppe(103)),0,6.15);for(const x of[6,64])put(ox+x+.5,oy+2.6,17,0,1.6,1.6,34,0,'#a8743e',WOOD);
 for(let i=0;i<9;i++){const a=PI+i/8*PI,x=32+cos(a)*23,y=28+sin(a)*17;put(ox+x,oy+y,10,a+PI/2,7.2,.9,20,0,i%2?'#f4ead2':'#ece0c4',LATT);tube([ox+x,oy+y,20],[ox+32+cos(a)*6,oy+28+sin(a)*5,33],1,'#c8503a',WOOD)}for(let i=0;i<8;i++){const a=i*PI/4;tube([ox+32+cos(a)*6.4,oy+28+sin(a)*6.4,33.4],[ox+32+cos(a+PI/4)*6.4,oy+28+sin(a+PI/4)*6.4,33.4],1.6,'#b8402f',WOOD)}rug(16,22,32,24,'#a8322d','#f0cf7a','#2b5a66');sandyk(12,16,14);
 /* the other side of her life: a desk, books, a lamp */
 table(78,18,24,12,9.4,'#b0743f');for(let i=0;i<4;i++)box(80+(i%2)*.5,20,9.4+i*1.2,7,5,1.1,books[i]);tlamp(98,21,9.4);box(88,23,9.4,6,4.6,.5,'#fffdf4');chair(90,10,0,'#a8643c');
 spotL(72,50,27,2.5);spotL(110,40,25,2);camT(66,72,PI-.1);dirch(86,76,PI,'#2f3f5a')};
LIVE.raikhan=(t,w,d)=>{const g=act('Райхан',[[32,30,5,'stand',V0,{arm:'hold'}],[48,40,2,'stand',VR,{arm:'eyes'}],[74,36,0],[90,35,6,'stand',PI,{it:'book'}],[76,42,3,'stand',V0,{arm:'open'}]],{},8);st('Моисей Левин',86,75,PI,'sit',{it:'mega',arm:0},1.2);st('Шәкен Айманов',104,62,VL+.4,'stand',{it:'scroll'});reel(66-3,71,27.5,PI/2)};
/* ---- АБАЙ ӘНДЕРІ, 1945 ---- */
STY.abaiandr=['#3a4272',PLAIN,'#8f9a72',GRASS,{out:1,lamp:'#ffd79a'}];
BUILD.abaiandr=(w,d)=>{backV(w,VW.night(105));yurt(26,24,19,'#e9e2d0','#3f7f9a');smo(ox+70,oy+44,1,0,58,38,2,0,'#f4ecd8',FELT,0,8,4);rug(46,28,48,32,'#a8322d','#f0cf7a','#2b5a66');korp(88,8,18,12,'#2f8a94');cyl(108,58,0,5,1,'#7a7268',ROCK);for(let i=0;i<8;i++)rockp(108+cos(i*.785)*6,58+sin(i*.785)*6,.34);grass(w,d,16,'#6f8a5a',6,54)};
LIVE.abaiandr=(t,w,d)=>{fire(108,58,0,1);/* the poet steps between the lovers and the old law */const s=beat([6,6,5]);st('Қалибек Қуанышбаев',70,42,V0+.2,'stand',{arm:s[0]===0?'open':s[0]===1?'show':'heart'},2);st('Айдар ақын',38,58,VR-.5,'stand',{it:s[0]===2?'dombra':0,arm:s[0]===2?0:'rhand'},2);st('Ажар',53,49,VR-.3,'stand',{arm:s[0]===2?'heart':'lhand'},2);
 act('Шәріп',[[104,34,6,'stand',VL,{arm:'fold'}],[112,40,4,'stand',VL,{arm:'hips'}]],{},7);};
/* ---- ЖАМБЫЛ, 1952 ---- */
STY.zhambyl=['#eee6da',PANEL,'#c79a64',WOOD];
BUILD.zhambyl=(w,d)=>{/* make-up room: one actor, a whole life */
 box(8,3.4,10,26,1,21,'#b98a58',WOOD);onBack(10,12,22,17,pic(90,70,(c,W,H)=>{PNT.sky(c,W,H,'#cfe2ea','#e9f2f4');c.fillStyle='rgba(255,255,255,.6)';c.beginPath();c.moveTo(W*.1,0);c.lineTo(W*.34,0);c.lineTo(0,H*.8);c.lineTo(0,H*.3);c.fill()}),0,4.55);for(let i=0;i<5;i++){ball(11+i*5,5,30.6,1,'#fff2c0',0,.8)}for(const z of[14,20,26]){ball(8.6,5,z,1,'#fff2c0',0,.8);ball(33.4,5,z,1,'#fff2c0',0,.8)}desk(8,6,26,9,9.4,'#b0743f');for(let i=0;i<4;i++)cyl(12+i*3,9,9.4,1,2,['#c8503a','#f0c24e','#3f8a96','#f4efe2'][i]);smo(ox+28,oy+10,11,0,5,4,3,0,'#ece9e2',FUR);chair(20,22,PI,'#a8643c');
 /* coats and hats of three ages */
 box(42,8,0,1.2,1.2,26,'#8a929a',METAL);box(64,8,0,1.2,1.2,26,'#8a929a',METAL);box(42,8,25,23,1.2,1.2,'#8a929a',METAL);for(let i=0;i<4;i++)smo(ox+46+i*5,oy+8.6,15,0,4.4,7,17,0,['#7a2430','#2f5a7a','#4a6a3a','#c98a2a'][i],CLOTH,0,3,6,.2);
 onBack(74,7,42,26,pic(210,130,(c,W,H)=>{VW.aul(107)(c,W,H);c.strokeStyle='#4a3222';c.lineWidth=5;c.strokeRect(2,2,W-4,H-4)}),0,3.2);podium(66,22,48,34,3,'#a8703e');rug(68,24,44,30,'#8f2f2a','#f0cf7a','#2b5a66');korp(70,32,15,12,'#2f8a94');korp(95,32,15,12,'#c8503a');spotL(60,48,26,-2);armch(38,66,VR-.6,'#a8413a')};
LIVE.zhambyl=(t,w,d)=>{const s=beat([8,8]),A=s[0]===0;st('Шәкен Айманов',20,21,PI,'sit',{arm:(t*.15|0)%2?'rub':'chin'});st('Құлмамбет ақын',78,38,VR-.3,A?'floorplay':'floor',{it:'dombra',arm:A?0:'hold'},4);st('Жас Жамбыл',102,38,VL+.3,A?'floor':'floorplay',{it:'dombra',arm:A?'hold':0},4);notes(A?78:102,38,32,4,['#8f2f2a','#2f8a94']);st('Жамбыл Жабаев',38,66,VR-.5,'sit',{it:'dombra',arm:0},1)};
/* ---- МАХАББАТ ТУРАЛЫ ДАСТАН, 1954 ---- */
STY.qozy=['#d6ecf4',PLAIN,'#bfdc88',GRASS,{out:1}];
BUILD.qozy=(w,d)=>{backV(w,VW.lake(109));water(6,8,46,26,'#7cc4da');for(const[x,y]of[[8,10],[50,12],[10,32]])reeds(x,y,8,14);for(let i=0;i<20;i++)tulip(8+rnd()*50,38+rnd()*16,pick(['#e0506a','#f6c23a','#ffffff','#f48ab0']),5);yurt(104,20,15,'#fbf6ea','#a8322d');fence(70,62,70,84,3);fence(70,84,116,84,6);fence(70,62,116,62,6);tree(66,16,1);grass(w,d,14,'#8fc05c',6,40)};
LIVE.qozy=(t,w,d)=>{/* each time Kodar looks away, Kozy comes with a flower */const s=beat([6,1,5,1]),away=s[0]===0;for(let i=0;i<2;i++){const a=t*.25+i*.5,x=29+cos(a)*13,y=21+sin(a)*7;smo(ox+x,oy+y,1.6,a,3.4,6,2.6,0,'#ffffff');LBq(x-sin(a)*3,y+cos(a)*3,2,6)}
 st('Баян сұлу',50,48,VL-.3,'stand',{it:away?'flower':0,arm:away?0:'heart'});const k=away?ez(s[2]/1.1)*ez((6-s[2])/.9):0,x=mix(18,39,k),y=mix(46,50,k);st('Қозы Көрпеш',x,y,s[2]>5&&away?PI/2:VR,away&&(s[2]<1.2||s[2]>5)?'run':k>.9?'bow':'squat',{arm:k>.9?'offer':0});
 st('Қодар',82,40,away?VR-.4:VL,'stand',{it:'staff'});st('Мақпал',63,33,V0,'stand',{arm:away?'eyes':'fold'});
 for(let i=0;i<5;i++){const g=go(t-i*1.1,'shp'+i,[[78+i*7,70,2+i*.7],[108-i*6,78,2.4],[90+i*3,68,1.6]],8);beast(g.x,g.y,g.yaw,{kind:'sheep',c:i%3?'#fbf6ea':'#e6d8c0',s:.86})}st('Қарабай',110,52,0,'stand',{arm:'show'})};
/* ---- ДАЛА ҚЫЗЫ, 1954 ---- */
STY.dalaqyzy=['#eef0ea',PANEL,'#cfd98e',GRASS,{}];
BUILD.dalaqyzy=(w,d)=>{/* left the girl she was, right the doctor she became */
 backV(56,VW.steppe(111));box(58,3,0,62,80,.5,'#dfe4e2',TILE);box(56.6,3,0,1.6,34,34,'#f8f6ee');box(56.6,62,0,1.6,22,34,'#f8f6ee');box(56.6,3,33,1.6,81,2,'#c9955e',WOOD);
 yurt(18,20,12,'#d8c8a4','#7a5a3a');fence(4,46,34,46,3);for(let i=0;i<10;i++)tulip(8+i*4.6,70+4*sin(i*2),i%2?'#9a7ad0':'#f6c23a',4);
 wnd(64,12,16,17,VW.peaks(113),'#dfeaf0');cabin(86,5,30,24,'#e9ede8',1);for(let i=0;i<3;i++)for(let j=0;j<4;j++)jug(90+j*7,9,3+i*7.4,.36,['#7fae4a','#c98a4a','#8a5a9a','#3f8a96'][(i+j)%4]);
 table(66,24,34,12,9.4,'#e9ecea');cyl(74,29,9.4,1.8,.8,'#3a3e48');put(ox+74,oy+29,13,0,1.8,1.8,6,.4,'#3a3e48',METAL);for(let i=0;i<5;i++)smo(ox+82+i*3.4,oy+28+(i%2)*3,10,i,2.6,1.2,.6,0,i%2?'#7fae4a':'#9a7ad0',LEAF);bedB(98,50,16,30,'#dfe9ee');flamp(64,76,'#dff0e6')};
LIVE.dalaqyzy=(t,w,d)=>{st('Нұржамал',26,58,V0+.2,'stand',{it:'lamb'});const g=act('Ақтамбай',[[12,40,5,'stand',VR-.6,{it:'whip'}],[24,38,4,'stand',V0,{arm:'hips'}]],{},6);act('Малбағар',[[46,54,5,'stand',VL,{it:'staff'}],[44,74,5,'stand',V0,{it:'staff'}],[48,66,0]],{},7);beast(14,62,-1,{kind:'sheep',c:'#fbf6ea'});beast(36,80,1,{kind:'sheep',c:'#efe4ce',s:.8});
 act('Дәрігер Нұржамал',[[80,43,7,'stand',PI,{it:'lens'}],[92,58,5,'stand',VR,{it:'tray'}],[76,62,3,'stand',V0,{arm:'heart'}]],{},7)};
/* ---- РЕЙХСТАГ, 1945 ---- */
STY.reichstag=['#cfd8e0',PLAIN,'#d2cfc6',CONC,{out:1}];
BUILD.reichstag=(w,d)=>{backV(w,VW.front(115));const c='#cdbf9f',X=86;/* steps, six columns, pediment, burnt dome */
 box(X-46,6,0,92,26,10,c,BRICK);for(let i=0;i<5;i++)box(X-26,32+i*3,0,52,3,8.4-i*1.8,'#d9d3c4',CONC);box(X-46,6,10,20,24,26,c,BRICK);box(X+26,6,10,20,24,26,c,BRICK);box(X-26,6,10,52,12,26,shade(c,.82),BRICK);for(let i=0;i<6;i++){const x=X-22+i*8.8;cyl(x,27,10,2.3,24,'#e2d8c0',MARBLE);box(x-3,24,33,6,6,1.8,'#e2d8c0')}box(X-27,20,35,54,12,3.4,'#d8ccb0',BRICK);smo(ox+X,oy+25,41,0,54,11,9,0,'#d8ccb0',BRICK,0,9,1.2,-.98);for(const m of[-1,1])for(let i=0;i<2;i++){box(X+m*36-5.4+i*7-1,30,16,4.4,.6,12,'#5a5448');}
 cyl(X,13,36,11,4,'#b9ae96',BRICK);for(let i=0;i<10;i++){const a=i/10*2*PI;tube([ox+X+cos(a)*10,oy+13+sin(a)*10,40],[ox+X+cos(a)*6.4,oy+13+sin(a)*6.4,50],.8,'#5a6068',METAL);tube([ox+X+cos(a)*6.4,oy+13+sin(a)*6.4,50],[ox+X,oy+13,54],.8,'#5a6068',METAL)}cyl(X,13,45,8.6,.8,'#5a6068',METAL);
 bags(12,44,4,3);hedge(20,80,.8);hedge(132,72,.8);for(let i=0;i<9;i++)rockp(20+i*13,56+5*sin(i*2.3),.34+.16*(i%3),'#b8b2a4');planeP(24,22,9,VR-.3,'#7f9a78',.72);tulip(64,70,'#e0403a');tulip(67,72,'#e0403a')};
LIVE.reichstag=(t,w,d)=>{/* across the square, up the steps, and the flag unfolds */const K=[[0,0],[1,0],[5,1],[7.2,2],[16,2],[17.4,0],[17.5,0]],u=keyv(K),X=86,at=(u,o)=>u<1?[mix(46,X+o,u),mix(82,48+Math.abs(o)*.3,u),0]:[mix(X+o,X+o*1.5,u-1),mix(48,33,u-1),mix(0,10,u-1)];const s=(t%17.5),mv=s>1&&s<7.2,top=s>=7.2&&s<16,vis=s<16.2;
 if(vis){const a=at(u,-4),b=at(u,5);st('Рақымжан Қошқарбаев',a[0],a[1],mv?(u<1?PI+.9:PI):V0+.2,mv?'run':'stand',{it:top?0:'flag',ic:'#d2302c',arm:top?(s>11?'hug':'up'):0},a[2]);st('Григорий Булатов',b[0],b[1],mv?(u<1?PI+.9:PI):V0-.1,mv?'run':'stand',{arm:top?(s>11?'salute':'both'):0},b[2])}
 if(top){const h=ez((s-7.2)/1.4);cyl(X,32,10+.5,.6,30*h+1,'#a8763f',WOOD);if(h>.9)cloth(X+.5,32,35,19,11,'#d2302c',1)}
 act('Қасым Қайсенов',[[34,48,7,'stand',V0,{it:'rifle'}],[44,66,5,'stand',V0+.5,{arm:'eyes'}]],{},7);st('Талғат Бигелдинов',46,32,V0+.2,'stand',{arm:top?'hail':'hips'});birds(70,40,64,6,34,'#ffffff')};
/* ---- МӘНШҮК ТУРАЛЫ ӘН, 1969 ---- */
STY.manshuk=['#d6e0e6',PLAIN,'#cdb98a',GRASS,{out:1}];
BUILD.manshuk=(w,d)=>{backV(w,VW.fall(117));/* trench on a hill, autumn of 1943 */
 smo(ox+42,oy+30,0,0,76,44,14,0,'#b89a66',GRASS,0,2,2.4);bags(16,36,7,3);box(27,26,6,10,1.2,9,'#6f8a68',METAL);tube([ox+32,oy+24,10],[ox+32,oy+40,11],1.6,'#4a5058',METAL);for(const x of[26,38])disc(x,28,7,3.4,1.2,PI/2,'#3a3e46');crate(54,24,7,'#8a9468');birch(12,14,.9,'#e0b048');birch(72,12,1,'#d9a03e');birch(128,16,.9,'#e0b048');
 /* camera on rails */
 for(const y of[72,82])box(58,y,.2,76,1,1,'#9aa2aa',METAL);for(let i=0;i<14;i++)box(59+i*5.6,70,0,2,15,.5,'#a8743e',WOOD);spotL(122,44,28,1.9);dirch(112,58,2.3,'#7a3a30');grass(w,d,14,'#b0a056',84,40)};
LIVE.manshuk=(t,w,d)=>{const s=beat([7,6]);st('Мәншүк (фильм)',32,19,0,'kneel',{arm:s[0]?'eyes':'gun'},5);st('Валерий Ежов',52,34,V0+.4,'sit',{it:s[0]?'letter':'rifle'},5);
 const k=keyv([[0,70],[2,70],[9,122],[11,122],[18,70]]);box(k-9,70,1.4,18,15,1.6,'#4a4e58',METAL);for(const m of[-6,6])for(const y of[72.4,82.4])disc(k+m,y,1.6,1.6,1,0,'#2e3036');{const g=grp(k,76,3,2.5);g(0,0,9,2,2,18,'#4a4e58',METAL);g(0,0,19,4.4,8.6,5.6,'#3a3d46');g(0,5.6,19,2.8,3.6,2.8,'#23252b')}disc(k+2,75,27,2.8,1.3,2.5+PI/2,'#6a7078');disc(k-1.6,79,27,2.8,1.3,2.5+PI/2,'#6a7078');
 st('Мәжит Бегалин',k+6,86.5,2.5,Math.abs(k-70)>1&&Math.abs(k-122)>1?'walk':'stand',{arm:'eyes'})};
/* ---- АНА ТУРАЛЫ АҢЫЗ, 1963 ---- */
STY.anatur=['#d6e9f2',PLAIN,'#d5d596',GRASS,{out:1}];
BUILD.anatur=(w,d)=>{backV(w,VW.vill(119));house(6,8,36,20,20,'#f8f2e2',{w:[4,24],dr:14,rc:'#a8765a',ch:26,dc:'#4f86a8'});house(52,8,36,20,20,'#eaf0f0',{w:[4,24],dr:14,rc:'#6a8a9a',ch:6,dc:'#3f8a6a'});for(const[x,y]of[[46,12],[92,12]])PNTpop(x,y);
 /* his corner at the front: a stump, a lamp, a letter */
 bags(98,56,5,3);smo(ox+112,oy+24,4,0,44,28,14,0,'#b3a878',GRASS,0,2.4,2.6);cyl(114,46,0,4,6,'#8a5a36',WOOD);cyl(122,44,0,3,7,'#8a5a36',WOOD);tlamp(122,44,7,'#6a7a4a');box(44,54,0,16,1.6,1,'#a8743e');for(const x of[20,66])box(x,46,0,18,5,5,'#b98a58',WOOD);/* letter box */cyl(40,40,0,.8,13,'#6a5a4a',WOOD);box(36.6,38,13,7,5,7,'#3f78b8',METAL);box(37.6,43,17,5,.4,1,'#fff');grass(w,d,18,'#a8b85c',6,56)};
const PNTpop=(x,y,s=1)=>{cyl(x,y,0,1,9*s,'#8a6a4a',WOOD);smo(ox+x,oy+y,23*s,0,8*s,8*s,32*s,0,'#7fae5a',LEAF,0,2,2.6,-.2);smo(ox+x+1,oy+y+1,20*s,0,7*s,7*s,20*s,0,'#8fbc66',LEAF,0,2,2.6)};
LIVE.anatur=(t,w,d)=>{/* from door to door with other people's letters; the one she waits for comes last */
 act('Пошташы ана',[[24,40,3.4,'stand',PI,{it:'letter'}],[42,46,2.6,'stand',PI,{arm:'rub'}],[70,40,3.4,'stand',PI,{it:'letter'}],[80,62,0],[50,74,6.5,'stand',V0,{it:'letter'}],[50,74,3,'stand',V0,{arm:'heart'}],[22,62,0]],{},9);st('Ананың ұлы Асан',114,45,V0+.3,(t*.12|0)%3?'write':'sit',{arm:(t*.12|0)%3?0:'chin'},1);
 {const k=(t*.09)%1,x=mix(108,54,k),y=mix(48,68,k),z=22+12*sin(k*PI)+1.5*sin(t*3);const g=grp(x,y,z,sin(t*2)*.5);g(0,0,0,5,.4,3.6,'#ffffff',0,.995);g(0,.3,.2,4,.3,.4,'#c8503a')}beast(74,82,.8,{kind:'sheep',c:'#f4ecdc',leg:5})};
/* ---- АТАМЕКЕН, 1966 ---- */
STY.atameken=['#d6e9f2',PLAIN,'#cbdc96',GRASS,{out:1,end:1}];
BUILD.atameken=(w,d)=>{backV(w,VW.wood(121));box(0,10,0,62,26,.4,'#c9bfa8',CONC);rails(2,62,18);wagon(2,16,54,'#5a7f9a',{dr:40});
 /* the place where the sons lie together */
 stele(108,30,1.1);for(let i=0;i<4;i++)for(const q of[0,1]){smo(ox+86+i*14,oy+52+q*12,.6,0,9,5,2.6,0,'#a8b874',GRASS,0,6,3);tulip(83+i*14,54+q*12,'#e0403a',4);tulip(88+i*14,52.6+q*12,'#ffffff',4)}for(const[x,y,s]of[[74,12,1],[92,10,.84],[130,14,1],[132,46,.8]])birch(x,y,s);grass(w,d,14,'#9cc06a',6,44)};
LIVE.atameken=(t,w,d)=>{const P=[[48,42,3,'stand',V0,{arm:'eyes'}],[72,60,0],[96,44,2,'stand',PI+.2],[96,44,6,'kneel',PI+.2,{arm:'bata'}],[96,44,5,'stand',PI+.2,{arm:'heart'}],[66,66,0]];act('Атамекен қарты',P,{},8);const g=go(t-.9,'bal',[[41,48,3.9,'stand',V0,{arm:'hail'}],[68,68,0],[106,48,2,'stand',PI],[106,48,6,'stand',PI,{it:'flower'}],[106,48,5,'stand',PI,{it:0}],[62,74,0]],8);man(g.x,g.y,g.yaw,{id:'bl',...(g.e||{}),...(g.mv?{arm:0}:{})},g.pose,'Баян (немере)');birds(100,40,60,5,26);if(1)puff(6,24,32,5,18,1.6,'#eef0f2')};
