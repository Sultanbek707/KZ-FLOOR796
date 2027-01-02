/* ======================= rooms, part 7: nomads, lovers, tricksters ======================= */
/* ---- КӨШПЕНДІЛЕР, 2005 ---- */
STY.koshpendi=['#d6e9f2',PLAIN,'#d6cb86',GRASS,{out:1}];
BUILD.koshpendi=(w,d)=>{backV(w,VW.canyon(131));
 /* the walled town built for the film */
 const c='#dcb884';for(const[x,h]of[[10,34],[66,40]]){cyl(x+9,18,0,10,h,c,BRICK,0,-.08);for(let i=0;i<8;i++){const a=i*PI/4;box(x+9+cos(a)*8.6-1.5,18+sin(a)*8.6-1.5,h,3,3,3.6,c,BRICK)}cyl(x+9,18,h+4,.5,11,'#8a5a32',WOOD);smo(ox+x+13,oy+18,h+12,0,8,.8,5,0,x<40?'#3f9ac8':'#b3262b',CLOTH,0,4,6)}box(28,13,0,38,10,24,c,BRICK);for(let i=0;i<6;i++)box(29+i*6.4,13,24,3.6,10,3.4,c,BRICK);box(38,22.6,0,18,1.2,18,'#7a4f30',WOOD);onBack(40,19,14,6,pic(80,34,(q,W,H)=>{horn(q,W/2,H*.5,13,'#f0c24e')}),0,23.95);
 yurt(118,22,17,'#fbf6ea','#2f6f9a');yurt(154,20,14,'#f2e8d2','#a8322d');/* training posts */for(const[x,y]of[[96,46],[110,40]]){put(ox+x,oy+y,11,0,2,2,22,0,'#9a6a3a',WOOD);put(ox+x,oy+y,15,.4,14,1.6,1.6,0,'#9a6a3a',WOOD);smo(ox+x,oy+y+.6,15,0,6,4,9,0,'#d9b36a',FUR,0,3,4)}
 /* camera crane */
 box(150,66,0,20,14,4,'#5a626c',METAL);for(const x of[153,167])for(const y of[66,80])disc(x,y,3,3,1.6,0,'#2b2e36');cyl(160,73,4,2.4,16,'#737b88',METAL);
 podium(12,66,30,20,2,'#a8402f',FELT);rug(14,68,26,16,'#8f2f2a','#f0cf7a','#2b5a66');box(18,71,2,15,8,5,'#a8743e',WOOD);box(21,72.4,7,8,5,.5,'#fbf4de');grass(w,d,26,'#aaa850',6,44)};
LIVE.koshpendi=(t,w,d)=>{/* friends from childhood, swords in hand; the teacher watches */const a=.5,cx=74,cy=62,r=10,k=since('swA');st('Мансұр',cx+cos(a)*r,cy-sin(a)*r,toward(cx+cos(a)*r,cy-sin(a)*r,cx,cy),'guard',{it:'sword',arm:'swA'});st('Ералы',cx-cos(a)*r,cy+sin(a)*r,toward(cx-cos(a)*r,cy+sin(a)*r,cx,cy),'guard',{it:'sword',arm:'swB'});if(k<4)for(let i=0;i<6;i++)ball(cx+cos(i*1.1)*(.6+k*1.6),cy+sin(i*1.1)*(.6+k*1.6),22+sin(i*2)*k*1.2-k*k*.3,.7-k*.12,i%2?'#ffe27a':'#ffffff',0,.99);
 st('Ораз данышпан',98,64,VL-.4,'stand',{it:'staff'});act('Гауһар',[[122,48,6,'stand',VL-.5,{arm:'heart'}],[108,60,5,'stand',VL-.3,{arm:'eyes'}]],{},8);const g=go(t,'shr',[[178,40,4,'x',VL],[134,54,4,'x',VL-.3],[130,88,0],[182,84,0]],29);rider(g.x,g.y,g.yaw,{kind:'horse',c:'#2c221e',leg:9.8,len:18,saddle:'#7a2430'},{it:'spear'},'sit',g.mv,'Шарыш');
 st('Ілияс Есенберлин',25,69,0,'seiza',{arm:'write'},2);/* the crane swings its camera over the field */const q=.9+.5*sin(t*.3),z=34+8*sin(t*.23);const X=160-cos(q)*40,Y=73-sin(q)*26;tube([ox+164,oy+75.6,20-(z-20)*.1],[ox+X,oy+Y,z],1.8,'#8a93a0',METAL);const e=grp(X,Y,z-3,2.3);e(0,0,0,4.6,8,5.4,'#6a7280',METAL);e(0,5,0,2.8,3,2.8,'#2b2e36');smo(ox+168,oy+77.4,18-(z-20)*.16,0,6,6,6,0,'#4a4e58',METAL,0,4,4)};
/* ---- МОҢҒОЛ, 2007 ---- */
STY.mongol=['#cfe0ec',PLAIN,'#dcd7b4',GRASS,{out:1}];
BUILD.mongol=(w,d)=>{backV(w,VW.peaks(133));
 /* heap of stones with blue scarves: a prayer to the sky */
 for(let i=0;i<16;i++){const a=i*2.4,r=10-i*.55;rockp(46+cos(a)*r,24+sin(a)*r*.8,.7,'#b4aca0');smo(ox+46+cos(a)*r*.6,oy+24+sin(a)*r*.5,4+i*.7,i,7,6,5,0,'#a8a094',ROCK,0,3,2.6)}for(let i=0;i<4;i++){put(ox+44+i*1.6,oy+23,26,0,.9,.9,26+i*2,(i-1.5)*.1,'#8a6a4a',WOOD)}
 yurt(108,24,19,'#e8dcc2','#4a5a6a');yurt(152,20,15,'#dccdb0','#6a4a3a');fence(66,10,88,10,3);cyl(118,60,0,5,1,'#7a7268',ROCK);for(let i=0;i<8;i++)rockp(118+cos(i*.785)*6,60+sin(i*.785)*6,.34);
 cart(160,56,VR+.2,1);crate(136,48,7);for(const[x,y,r]of[[14,40,9],[74,76,10],[168,82,11],[30,84,8]])snowm(x,y,r,.3);spruce(14,14,.8);spruce(70,16,.7);grass(w,d,20,'#a9a468',6,44)};
LIVE.mongol=(t,w,d)=>{fire(118,60,0,1);for(let i=0;i<4;i++)cloth(44.6+i*1.6,23.4,36-i*2.4,8.5,3.4,i%2?'#3f8fd0':'#f4f6f8',i%2?1:-1,.8);
 const s=beat([7,6,5]);st('Темужін',44,46,PI-.1,s[0]===0?'kneel':'stand',{arm:s[0]===0?'bata':s[0]===1?'fold':'open'});act('Бөрте',[[96,54,6,'stand',VL,{arm:'heart'}],[70,54,6,'stand',VL,{arm:'hold'}],[88,68,0]],{},8);st('Жамуха',104,70,VR-.6,'floor',{arm:s[0]===1?'up':'drink'});
 act('Тарғұтай',[[142,72,6,'stand',VL-.4,{it:'spear'}],[156,80,5,'stand',V0,{it:'spear'}]],{},8);const g=go(t,'mgh',[[20,66,5],[52,80,5],[30,72,0]],10);beast(g.x,g.y,g.yaw,{kind:'horse',c:'#e8dcc4',mane:'#7a6a58',leg:8,len:15,s:.92,saddle:'#4a5a6a'});beast(166,38,.9,{kind:'horse',c:'#7a4a30',leg:8,len:15,s:.9,saddle:'#8a3a2a'});snowf(w,d,22,44)};
/* ---- ЖАУЖҮРЕК МЫҢ БАЛА, 2012 ---- */
STY.mynbala=['#d6e9f2',PLAIN,'#c3d286',GRASS,{out:1,end:1}];
BUILD.mynbala=(w,d)=>{backV(w,VW.peaks(135));
 /* camp at the foot of the cliffs */
 for(const[x,y,W,H]of[[18,14,40,34],[50,10,34,26],[168,14,40,36]])smo(ox+x,oy+y,H/2-3,0,W,26,H+6,0,'#a9a29a',ROCK,0,4,3.4,-.12);smo(ox+20,oy+28,9,0,15,5,19,0,'#3a3430',0,0,3,3);
 yurt(84,20,14,'#e9dcc0','#4a6a3a');yurt(110,18,12,'#dccbaa','#8a4a2a');
 for(const[x,y]of[[146,18],[136,14]]){for(const m of[-1,1])put(ox+x+m*4,oy+y-2,8,0,1.2,1.2,17,0,'#8a5a32',WOOD);disc(x,y,13,7,3,0,'#e2bf62',FUR);disc(x,y+1.6,13,4.4,1,0,'#f6f0e0');disc(x,y+2,13,2,1,0,'#c8403a')}
 cyl(92,60,0,5,1,'#8a8278',ROCK);for(let i=0;i<8;i++)rockp(92+cos(i*.785)*6.4,60+sin(i*.785)*6.4,.36);for(const[x,y]of[[78,66],[104,68]])disc(x,y,2.6,2.6,9,VR+.4,'#8a5a36',WOOD);grass(w,d,30,'#8fae50',6,42);spruce(66,12,.8);spruce(122,10,.74)};
LIVE.mynbala=(t,w,d)=>{fire(92,60,0,.9);/* children who grew up too early learn to fight */const g=go(t,'srt',[[40,46,4,'x',V0],[66,44,0],[130,80,0],[60,86,0],[22,70,0]],30);rider(g.x,g.y,g.yaw,{kind:'horse',c:'#a8643c',leg:9.6,len:17,saddle:'#3f6a8a'},{it:'spear'},g.mv?'sit':'sitwave',g.mv,'Сартай');
 st('Таймас',126,44,toward(126,44,146,18),'stand',{it:'bowA',arm:'draw'});{const u=(cut('draw').i-25)/5;if(u>0&&u<1){const yw=toward(126,44,146,18);put(ox+mix(127,145,u),oy+mix(41,20,u),mix(21,13,u)+2*sin(u*PI),yw,.6,8,.6,0,'#8a5a32',WOOD)}}
 act('Қорлан',[[112,62,6,'guard',V0,{it:'sword'}],[118,74,5,'jab',V0+.4,{it:'sword'}]],{keep:1},9);act('Зере',[[78,48,5,'stoop',VR,{arm:'stir'}],[60,62,4,'stand',V0,{it:'tray'}],[82,52,0]],{},8);beast(160,54,1,{kind:'horse',c:'#3a2a24',leg:9,len:16,saddle:'#a8322d'});beast(176,62,1.9,{kind:'horse',c:'#d8c09a',mane:'#6a5038',leg:9,len:16,saddle:'#2f6a8a'});birds(90,30,62,4,40)};
/* ---- БОТАГӨЗ, 1957 ---- */
STY.botagoz=['#d6e9f2',PLAIN,'#cdd792',GRASS,{out:1,solid:1,sc:'#dfe8ea'}];
BUILD.botagoz=(w,d)=>{backV(w,VW.aul(141));
 /* lessons under the open sky */
 for(const x of[16,42])box(x,14,0,1.6,1.6,26,'#8a5a32',WOOD);box(15,14.2,9,30,1.2,18,'#8a5a32',WOOD);onBack(16.4,10.4,27,15.2,pic(130,74,(c,W,H)=>{c.fillStyle='#2f4a42';c.fillRect(0,0,W,H);chalk(['А Ә Б В Г Ғ','Білім — шырақ'],.3)(c,W,H)}),0,15.45);rug(12,36,34,30,'#2f6a78','#f0cf7a','#8a2f2a');box(20,44,0,18,8,5,'#a8743e',WOOD);box(23,45,5,9,6,.5,'#fffdf4');
 /* the rich man's white tent */
 podium(76,8,34,26,2.4,'#a8402f',FELT);for(const x of[77,108])for(const y of[9,24])box(x,y,2.4,1.4,1.4,31,'#8a5a32',WOOD);smo(ox+93,oy+16,35,0,40,22,7,0,'#fbf7ec',CLOTH,0,10,3,-.35);box(95,14,2.4,12,9,6,'#a8743e',WOOD);samov(101,18,8.4);for(let i=0;i<3;i++)cupS(96.4+i*1.2,15.6+i*2.4,8.4);korp(79,18,15,13,'#2f8a94');grass(w,d,16,'#9fb858',6,60)};
LIVE.botagoz=(t,w,d)=>{const s=beat([6,5,5]);st('Асқар',50,26,VL-.5,'stand',{arm:s[0]?'show':'open'});st('Ботагөз',29,58,PI,'seiza',{it:0,arm:s[0]===1?'hail':'write'});st('Итбай',86,25,V0,'floor',{arm:s[0]===2?'show':'drink'},3.6);
 const g=go(t,'amt',[[64,54,6,'x',V0],[98,70,5,'x',VL],[70,80,0]],22);rider(g.x,g.y,g.yaw,{kind:'horse',c:'#8a5a34',leg:9.4,len:17,saddle:'#3f6a8a'},{it:g.mv?0:'whip'},g.mv?'sit':'sitwave',g.mv,'Амантай')};
/* ---- БІЗДІҢ СҮЙІКТІ ДӘРІГЕР, 1957 ---- */
STY.doctor=['#d6ecf4',PLAIN,'#d8e4b4',GRASS,{out:1}];
BUILD.doctor=(w,d)=>{backV(w,VW.peaks(143));
 /* garden stage with an arch of bulbs, flower beds, a fountain */
 podium(36,8,54,26,4,'#f4efe2');for(let i=0;i<=14;i++){const a=PI-i/14*PI;const x=63+cos(a)*25,z=5+sin(a)*29;put(ox+x,oy+9,z,0,3.4,1.6,3.4,0,i%2?'#fbf7ec':'#e0605a');ball(x,10.4,z,1,'#fff0b0',0,.7)}micst(63,30,21);pianoP(42,13,16,'#3a2c26');
 cyl(22,62,0,13,3,'#e6e2d6',MARBLE);cyl(22,62,2.4,11.6,.8,'#7cc4da',WATER);cyl(22,62,2,2,8,'#e6e2d6',MARBLE);cyl(22,62,9.6,5,1,'#e6e2d6',MARBLE);for(let i=0;i<14;i++)tulip(44+i*3.4,38+(i%2)*2,['#e0506a','#f6c23a','#ffffff','#9a7ad0'][i%4],4);
 cyl(92,62,0,1,9,'#b98a58',WOOD);cyl(92,62,9,8,1,'#fbf7ec',WOOD);/* birthday cake */cyl(92,62,10,4.4,2.4,'#fbeee6');cyl(92,62,12.4,3.2,2.2,'#f4b8c4');cyl(92,62,14.6,2,1.8,'#fbeee6');candle(92,62,16);for(const[x,y,a]of[[78,68,VR],[92,76,PI]])chair(x,y,a,'#7fb0c4');tree(106,14,.8);tree(12,14,.8);lampo(106,44,30)};
LIVE.doctor=(t,w,d)=>{for(let i=0;i<8;i++){const a=i*PI/4,k=(t*.9+i*.13)%1;smo(ox+22+cos(a)*k*9,oy+62+sin(a)*k*9,10.5+10*k*(1-k)*2-k*5,0,1,1,1.6,0,'#dff4fb',0,.99)}
 const s=beat([8,5]);st('Ермек Серкебаев',63,26,V0+.2,s[0]?'bow':'stand',{arm:s[0]?0:'open'},4);if(!s[0])notes(63,28,40,5,['#e0506a','#3f8a96','#f0c24e']);act('Шара Жиенқұлова',[[56,54,7,'dance',V0],[68,48,5,'dance',V0+.4],[60,64,5,'dance',V0-.3]],{},8);st('Бибігүл Төлегенова',80,24,V0,'stand',{arm:s[0]?'clap':'hold'},4);
 st('Доктор Лавров',92,77,PI,'sit',{arm:s[0]?'clap':'heart'})};
/* ---- АЛДАР КӨСЕ, 1964 ---- */
STY.aldar=['#cfdfeb',PLAIN,'#f2f6fa',SNOW,{out:1}];
BUILD.aldar=(w,d)=>{backV(w,VW.snow(145));yurt(92,22,17,'#f4ecda','#b8402f');for(const[x,y,r]of[[14,30,12],[40,12,13],[24,82,10],[104,70,11]])snowm(x,y,r,.34);for(const[x,y]of[[12,12],[62,10]])spruce(x,y,.74);put(ox+66,oy+40,8,0,1.6,1.6,16,0,'#8a5a32',WOOD);hay(112,48,.6)};
LIVE.aldar=(t,w,d)=>{/* a coat full of holes that is "hot" in the frost: the oldest joke of the steppe */const s=beat([7,4.4,6,.6]),sold=s[0]>=2&&s[0]<3;
 st('Алдар Көсе',38,52,VR-.3,'stand',{arm:s[0]===0?(s[2]<3?'fan':'hips'):s[0]===1?'offer':'~laugh',cst:0});st('Бай',58,42,VL-.2,'stand',{arm:s[0]===0?(s[2]<3?'cold':'chin'):s[0]===1?'offer':'cold'});
 if(s[0]===1){const u=ez(s[1]),z=17+6*sin(u*PI),A=[44,49],B=[53,45];const coat=(k,c,c2)=>{const x=mix(A[0],B[0],k),y=mix(A[1],B[1],k);smo(ox+x,oy+y,z,0,6,4,8,0,c,FUR,0,3,4);smo(ox+x,oy+y+1,z+4,0,5,3.4,2.4,0,c2,FUR)};coat(u,'#a89a86','#c8503a');coat(1-u,'#c9722e','#fff6e6')}
 if(sold)for(let i=0;i<5;i++){const a=i*1.26+t;ball(58+cos(a)*6,42+sin(a)*5,26+2*sin(t*5+i),.7,'#bfe0f4',0,.99)}
 beast(16,30,-.7,{kind:'horse',c:'#b9a48a',mane:'#7a6a58',leg:9,len:14,s:.84,saddle:'#8a5a3a'});beast(22,76,-1.1,{kind:'horse',c:'#3a2620',leg:9.8,len:17,saddle:'#a8322d'});
 st('Жиренше шешен',88,66,2.2,'stand',{arm:sold?'hips':'chin'});st('Қарашаш сұлу',103,54,2,'stand',{arm:sold?'clap':'hold'});act('Тазша бала',[[46,74,5,'stand',PI,{arm:sold?'both':'eyes'}],[60,80,4,'stand',PI,{arm:'eyes'}]],{},11);snowf(w,d,34,42)};
/* ---- ТАҚИЯЛЫ ПЕРІШТЕ, 1968 ---- */
STY.takiya=['#d6ecf4',PLAIN,'#dcdcd6',TILE,{out:1}];
BUILD.takiya=(w,d)=>{backV(w,VW.city(147));
 /* a street of the sixties */
 box(0,58,0,w,26,.3,'#9a9ea6',CONC);for(let i=0;i<6;i++)box(4+i*20,70,.3,10,1.2,.2,'#ffffff');box(0,56,0,w,2,1.4,'#e6e2d8',CONC);
 box(10,8,0,15,15,30,'#c8403a',METAL);onBack(12,4,11,21,pic(60,110,(c,W,H)=>{c.fillStyle='#bfe0ea';c.fillRect(0,0,W,H);c.strokeStyle='#c8403a';c.lineWidth=3;for(let i=1;i<5;i++){c.beginPath();c.moveTo(0,H*i/5);c.lineTo(W,H*i/5);c.stroke()}}),0,23.15);onBack(11,26,13,3,pic(70,16,(c,W,H)=>{c.fillStyle='#fff';c.fillRect(0,0,W,H);F(c,800,12);c.fillStyle='#c8403a';c.fillText('ТЕЛЕФОН',W/2,H/2+1)}),0,23.15);
 box(50,10,0,28,12,22,'#f4efe2');smo(ox+64,oy+17,24,0,32,18,4,0,'#3f8a96',0,0,10,4);onBack(52,15,24,5,pic(130,28,(c,W,H)=>{c.fillStyle='#3f8a96';c.fillRect(0,0,W,H);F(c,800,18);c.fillStyle='#fff';c.fillText('БАСПАСӨЗ',W/2,H/2+1)}),0,22.15);for(let i=0;i<4;i++)onBack(53+i*6,6,5,7,pic(28,38,page('',['#f8f2e2','#f6e2c0','#e2eef2','#f4dcd6'][i],i%2)),0,22.15);
 for(const x of[36,88])tree(x,12,.8);bench2(90,30);lampo(44,44,32);lampo(74,50,32);/* fountain of lemonade: a street cart */box(30,34,4,14,8,10,'#e8b03a',METAL);onBack(31,6,12,6,pic(60,30,(c,W,H)=>{c.fillStyle='#fff3cf';c.fillRect(0,0,W,H);F(c,800,18);c.fillStyle='#a8502f';c.fillText('КВАС',W/2,H/2+1)}),0,42.15);for(const x of[33,41])disc(x,42.4,3,3,1.2,0,'#2e3036')};
const bench2=(x,y,c='#8a5a3a')=>{for(const q of[2,18])box(x+q,y,0,1.6,7,6,'#4a4e56',METAL);for(let i=0;i<3;i++)box(x,y+i*2.4,6,22,1.8,1,c,WOOD);for(let i=0;i<2;i++)box(x,y-.4,8.6+i*3,22,1,1.8,c,WOOD)};
LIVE.takiya=(t,w,d)=>{/* mother walks the town to find him a bride; he hides behind a newspaper */const P=[[20,48,3,'stand',V0,{arm:'eyes'}],[52,46,3,'stand',V0,{arm:'hips'}],[82,48,3,'stand',V0,{arm:'eyes'}],[96,54,0],[60,52,0]];const g=act('Тана апа',P,{it:'bag'},9);
 const near=g.x>70;st('Тайлақ',101,33,0,'sit',{it:near?0:'book',arm:near?'offer':0},.6);if(near){const q=grp(101,39,16,0);q(0,0,0,13,.5,10,'#f8f2e2')}act('Шәкен Айманов',[[66,30,6,'stand',V0,{it:'mega'}],[74,38,5,'stand',V0,{arm:'show'}]],{},8);
 const y=71,x=keyv([[0,24],[4,24],[8,88],[12,88],[16,24]]);carP(x,y,VR,'#e6d9a8',.86)};

/* ---- ҚЫЗ ЖІБЕК, 1970 ---- */
STY.zhibek=['#cfe6f2',PLAIN,'#c6da8c',GRASS,{out:1}];
BUILD.zhibek=(w,d)=>{backV(w,VW.lake(151));water(4,8,44,30,'#74bcd6');for(const[x,y]of[[6,10],[46,12],[8,36],[44,36]])reeds(x,y,9,15);
 /* the white wedding yurt of Ak Zhaiyk */
 yurt(100,26,21,'#ffffff','#b8402f');for(let i=0;i<5;i++)put(ox+84+i*8,oy+49,17,0,.5,.5,5,0,['#c8403a','#f0c24e','#2f8a94'][i%3]);cart(70,18,VR-.2);smo(ox+70,oy+18,13,VR-.2,13,20,11,0,'#b8402f',CLOTH,0,3,2.4);for(let i=0;i<10;i++)tulip(54+i*5,54+3*sin(i*2),i%2?'#e0506a':'#f6c23a',5);camT(118,80,2.5);spotL(122,62,27,2);grass(w,d,22,'#98b858',6,44)};
LIVE.zhibek=(t,w,d)=>{for(let i=0;i<5;i++){const a=t*.22+i*1.25,x=25+cos(a)*12,y=23+sin(a)*8;smo(ox+x,oy+y,1.6,a,3.4,6,2.6,0,'#ffffff');LBq(x-sin(a)*3,y+cos(a)*3,2,6)}
 /* a last look before the long road */const s=beat([8,6,8]);st('Жібек',62,56,VL,'stand',{arm:s[0]===0?'rhand':s[0]===1?'hail':'heart'});const g=go(t,'tol',[[48,62,8,'x',VR-.2],[20,74,6,'x',VL+.3],[14,50,0],[40,46,6,'x',VR-.4]],20);rider(g.x,g.y,g.yaw,{kind:'horse',c:'#f0e8d8',mane:'#cfc4b0',leg:10,len:18,saddle:'#2f6a8a'},{it:0,arm:g.mv?0:g.i===0?'rhand':'hail'},'sit',g.mv,'Төлеген');
 st('Шеге',82,70,VL+.2,'floorplay',{it:'dombra'});notes(82,70,24,4,['#b8402f','#2f8a94']);act('Дүрия',[[92,56,6,'stand',VL+.3,{arm:'hold'}],[78,48,5,'stand',VL,{it:'tray'}]],{},7);st('Сұлтан-Ахмет Қожықов',112,90,2.6,'stand',{arm:'show'});act('Бекежан',[[73,38,8,'stand',V0+.3,{arm:'fold'}],[60,31,5,'stand',V0+.7,{arm:'eyes'}]],{},6);birds(40,30,58,7,24,'#ffffff')};
/* ---- АТАМАННЫҢ АҚЫРЫ, 1970 ---- */
STY.ataman=['#e9dcc4',PANEL,'#a8703e',WOOD,{lamp:'#ffd48a'}];
BUILD.ataman=(w,d)=>{/* headquarters in a Chinese town: a set open to the camera */
 wnd(8,11,18,18,(c,W,H)=>{VW.dusk(153)(c,W,H);c.fillStyle='#7a3a30';for(const[x,y,q]of[[.5,.86,30],[.5,.6,22],[.5,.38,15]]){c.beginPath();c.moveTo(W*x-q,H*y);c.quadraticCurveTo(W*x-q*.4,H*y-4,W*x,H*(y-.2));c.quadraticCurveTo(W*x+q*.4,H*y-4,W*x+q,H*y);c.fill();c.fillRect(W*x-q*.5,H*y,q,H*.1)}},'#8f3a34');
 frame(34,14,16,18,(c,W,H)=>{c.fillStyle='#d9c9a4';c.fillRect(0,0,W,H);c.strokeStyle='#6a8a6a';c.lineWidth=2;for(let i=0;i<4;i++){c.beginPath();c.moveTo(W*.2,H*(.3+i*.18));c.quadraticCurveTo(W*.5,H*(.1+i*.2),W*.8,H*(.34+i*.16));c.stroke()}});desk(36,14,34,13,9.6,'#8a4f2c');tlamp(42,20,9.6);onFloor(48,16,18,9,pic(96,48,(c,W,H)=>{c.fillStyle='#efe2bc';c.fillRect(0,0,W,H);c.strokeStyle='#b3262b';c.lineWidth=2.4;c.beginPath();c.moveTo(W*.1,H*.8);c.lineTo(W*.5,H*.3);c.lineTo(W*.9,H*.5);c.stroke()}),0,9.75);armch(53,8.6,0,'#7a2f2a');cabin(76,5,14,26,'#8a4f2c');rug(28,38,48,30,'#7a2430','#f0cf7a','#2b4f66');
 for(const[x,z]of[[100,31],[28,31]]){cyl(x,9,z-3,3.4,6,'#c8403a',CLOTH,.35);cyl(x,9,z+3,2,.8,GOLD);cyl(x,9,z-4,2,.8,GOLD);lite(x,14,46,'#ff9a6a',.7)}
 /* film crew */camT(88,72,2.5);spotL(112,50,28,1.9);spotL(20,74,27,-2.4);dirch(104,80,2.6,'#2f3f5a')};
LIVE.ataman=(t,w,d)=>{const s=beat([7,6,4]);st('Дутов атаман',53,9,0,'sit',{arm:s[0]===0?'tap':s[0]===1?'chin':'show'});act('Қасымхан Чадьяров',[[60,42,7,'stand',PI,{arm:'salute'}],[42,54,5,'stand',V0,{arm:'chin'}],[66,56,5,'stand',PI+.3,{it:'letter'}]],{},8);st('Шәкен Айманов',104,79,2.6,'sit',{it:'mega'},1.2)};
/* ---- КӨКСЕРЕК, 1973 ---- */
STY.kokserek=['#cfdcea',PLAIN,'#eff4f9',SNOW,{out:1}];
BUILD.kokserek=(w,d)=>{backV(w,VW.snow(155));smo(ox+102,oy+18,3,0,56,40,28,0,'#f4f8fb',SNOW,0,2.2,2.4);rockp(96,26,1.3);rockp(112,30,1);
 /* winter house with a turf roof */
 box(8,8,0,42,24,15,'#d9c6a0',BRICK);smo(ox+29,oy+20,16,0,48,30,9,0,'#f6fafd',SNOW,0,6,2.6);box(22,32,0,9,.9,13,'#8a5a36',WOOD);onBack(36,5,8,7,pic(36,32,VW.night(3)),0,32.2);box(35,31.8,4,10,.6,1,'#fff');cyl(42,16,19,1.8,9,'#8a7a6a');fence(56,10,56,36,3);hay(64,16,.8);
 cyl(36,62,0,5,1,'#7a7268',ROCK);for(const[x,y,r]of[[14,46,8],[74,80,9],[112,66,9]])snowm(x,y,r,.32)};
LIVE.kokserek=(t,w,d)=>{puff(42,16,28,5,18,1.4,'#e6eaf0');fire(36,62,0,.8);/* the cub follows the boy, then the grown wolf answers the mountains */
 const P=[[30,46,2,'squat',V0,{arm:'pat'}],[62,58,0],[78,66,1],[56,78,0],[30,72,1.5,'squat',PI,{arm:'pat'}]];act('Құрмаш',P,{run:1},15);const g=go(t-.8,'kk',P,15);tazy(g.x+3,g.y+4,g.yaw,'#8a8f9a',0,{s:.5,len:12,leg:6.4,eye:0});
 const s=beat([7,4]);beast(98,20,V0+.4,{kind:'wolf',c:'#7a808c',leg:8.4,len:15,eye:1,hp:s[0]?-.7:0},0,26-9);if(s[0])for(let i=0;i<3;i++){const k=(s[2]*.5+i/3)%1;ball(94-k*8,26+k*8,34+k*10,.8,'#dfe8f4',0,.99)}
 st('Құрмаштың атасы',48,70,VL+.4,'sit',{it:'staff'},1);st('Құрмаштың әжесі',22,56,VR-.3,'stand',{arm:'stir'});act('Ақанғұл',[[80,44,6,'stand',PI+.5,{it:'rifle'}],[92,62,5,'stand',V0,{it:'rifle'}]],{},7);snowf(w,d,30,42)};
/* ---- ГАУҺАРТАС, 1975 ---- */
STY.gauhar=['#d6e9f2',PLAIN,'#bcd680',GRASS,{out:1}];
BUILD.gauhar=(w,d)=>{backV(w,VW.peaks(157));yurt(26,24,19,'#f6efde','#8a5a9a');water(88,8,30,70,'#8ccbdc');for(let i=0;i<12;i++)rockp(86+(i%2)*34,12+i*5.6,.5,'#b4b0a8');fence(54,10,84,10,4);tree(50,14,.8);
 /* washing line */for(const x of[40,76])box(x,58,0,1.2,1.2,20,'#a8743e',WOOD);put(ox+58.5,oy+58.6,19.4,0,36,.4,.4,0,'#e8dcc0');grass(w,d,20,'#8fb850',6,44);for(let i=0;i<9;i++)tulip(8+i*5,48+3*sin(i),i%2?'#9a7ad0':'#f6c23a',4)};
LIVE.gauhar=(t,w,d)=>{for(let i=0;i<3;i++)cloth(43+i*11,58.6,14,9,10,['#ffffff','#e8b8c8','#a8c8e0'][i],1,.7);for(let i=0;i<7;i++){const k=(t*.35+i/7)%1;smo(ox+92+(i*7%22),oy+12+k*62,.5,0,1,5,.3,0,'#e6f7fb',0,.99)}
 act('Салтанат',[[84,46,6,'stoop',VR,{arm:'scoop'}],[62,50,5,'stand',0,{arm:'hail'}],[50,66,5,'stand',V0,{it:'bucket'}]],{},8);const g=go(t,'tas',[[66,28,4,'x',V0],[32,50,4,'x',V0],[30,76,0],[76,78,0]],29);rider(g.x,g.y,g.yaw,{kind:'horse',c:'#5a3a2a',leg:9.6,len:17,saddle:'#8a5a3a'},{it:g.mv?0:'whip'},'sit',g.mv,'Тастан');
 st('Қайыркен',34,46,V0+.2,'sit',{it:'guitar',arm:0},1);cyl(34,45,0,3.6,5,'#8a5a36',WOOD);notes(34,46,22,3,['#8a5a9a','#3f8a96']);beast(70,18,-.9,{kind:'horse',c:'#d8b07c',mane:'#5a4030',leg:9,len:15})};
/* ---- АЛПАМЫС МЕКТЕПКЕ БАРАДЫ, 1976 ---- */
STY.alpamys=['#d6e9f2',PLAIN,'#d5d596',GRASS,{out:1,end:1}];
BUILD.alpamys=(w,d)=>{backV(w,VW.vill(159));house(58,8,58,24,24,'#fbf6ea',{w:[4,44],dr:24,rc:'#4f86a0',dc:'#c8503a'});onBack(80,20.6,14,3.6,pic(74,20,(c,W,H)=>{c.fillStyle='#fff';c.fillRect(0,0,W,H);F(c,800,14);c.fillStyle='#c8503a';c.fillText('МЕКТЕП',W/2,H/2+1)}),0,33.2);pennon(60,116,35,10);
 house(6,10,28,20,17,'#eaf2ea',{w:[17],dr:4,rc:'#a8765a',dc:'#3f8a6a'});tree(44,14,.9);fence(4,44,26,44,3);for(let i=0;i<5;i++){smo(ox+8+i*4,oy+40,7,0,4,1,3.6,0,'#f6c23a',0,0,2,2);cyl(8+i*4,39.6,0,.4,8,'#5a9a4a')}box(66,52,0,26,1.6,1,'#a8743e');cyl(40,56,0,5,7,'#c9c2b4',ROCK);cyl(40,56,6.4,4,.8,'#4a7a94',WATER);for(const m of[-4.6,4.6])box(40+m-.6,55.4,0,1.2,1.2,16,'#8a5a32',WOOD);box(34,55,16,12,2,1.2,'#8a5a32',WOOD);grass(w,d,14,'#a8b85c',6,60)};
LIVE.alpamys=(t,w,d)=>{/* too young for school, but the bag is packed already */act('Алпамыс',[[28,50,3,'stand',V0,{arm:'hips'}],[60,60,0],[86,46,3,'stand',PI,{arm:'eyes'}],[92,42,4,'stand',PI,{arm:'hail'}],[78,66,2,'stand',V0,{arm:'both'}],[48,72,0]],{it:'case',run:1},17);
 act('Қалихан',[[88,54,5,'stand',PI+.4,{it:'book'}],[104,62,5,'stand',VL,{arm:'show',it:'book'}]],{},8);act('Алпамыстың анасы',[[20,48,7,'stand',VR-.3,{arm:'eyes'}],[32,62,4,'stand',VR-.3,{arm:'hips'}]],{},8);st('Абдолла Қарсақбаев',70,90-5,PI-.7,'stand',{it:'camera',arm:'eyes'});beast(64,82,.6,{kind:'horse',c:'#a8a098',mane:'#5a5450',leg:6.6,len:11,s:.74,saddle:'#a8322d'});beast(14,66,-1,{kind:'sheep',c:'#fbf6ea',s:.8})};
