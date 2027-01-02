/* ======================= rooms, part 2: space, independence, the ancient steppe ======================= */
/* ---- СОЮЗ ТМ-13 ---- */
STY.aubak=['#d6e9f2',PLAIN,'#dccb8c',GRASS,{out:1}];
BUILD.aubak=(w,d)=>{backV(w,VW.steppe(5));
 /* parachute on the grass, scorched capsule */
 for(let i=0;i<10;i++){const a=i/10*2*PI;smo(ox+70+cos(a)*11,oy+20+sin(a)*8,2.4,a,15,9,5,0,i%2?'#f08a3a':'#fbf7ee',CLOTH,0,2,2.4)}smo(ox+70,oy+20,4,0,12,10,6,0,'#f08a3a',CLOTH);for(let i=0;i<4;i++)tube([ox+60+i*3,oy+22+i*2,3],[ox+36,oy+22,15],.3,'#f4f0e6');
 smo(ox+28,oy+22,9.6,0,25,25,19,0,'#8a6e58',METAL,0,2,5,-.32);cyl(28,22,.2,13,2.6,'#4a3a32',METAL);cyl(28,22,12,10.9,1.2,'#5e493c',METAL);cyl(28,22,19,6.4,3,'#a88c74',METAL);cyl(28,22,21.6,5,1.6,'#3c3434',METAL);disc(26,32.6,10.6,4.6,1.6,0,'#f4f1ea',METAL);disc(26,33.2,10.6,3.4,1.6,0,'#a9cfdf',MARBLE);disc(38,26,10.6,3.4,1.6,-1.2,'#f4f1ea',METAL);disc(38.6,26.3,10.6,2.3,1.6,-1.2,'#3a4250');
 for(const[x,y,c]of[[34,52,'#5a8ab0'],[54,50,'#b8643f'],[74,48,'#5a9a7a']])armch(x,y,V0+.4,c);rug(24,42,60,26,'#a83a32','#f0cf7a','#2b5a66');
 /* rescue helicopter */
 grass(w,d,20,'#b3b25e')};
LIVE.aubak=(t,w,d)=>{const s=beat([7,5,6]);
 if(s[0]<2)st('Тоқтар Әубәкіров',54,50,V0+.4,s[0]?'sitwave':'sit',{it:'flower'});else st('Тоқтар Әубәкіров',60,64,V0,'stand',{arm:'both'});
 st('Анатолий Арцебарский',34,52,V0+.4,'sit',{arm:'drink'});st('Франц Фибёк',74,48,V0+.4,(t*.15|0)%2?'sitwave':'sit',{});
 const g=go(t,'aubcam',[[92,30,6],[92,72,7],[20,76,5],[86,78,0]],9);beast(g.x,g.y,g.yaw,{kind:'camel',c:'#c39a62',mane:'#8a6a44',leg:11,len:16,s:.9},0);beast(12,74,-.9,{kind:'camel',c:'#d8b47c',mane:'#a8845a',leg:8,len:11,s:.7});
 wflag(90,10,0,34,'#39a9c8',18,11,GOLD);birds(50,30,62,3,24)};
/* ---- АШЫҚ ҒАРЫШ ---- */
STY.musab=['#1d2452',PLAIN,'#232c5e',STARS,{out:1,trim:'#8f9ab8',lamp:'#a8c4ff'}];
BUILD.musab=(w,d)=>{backV(w,VW.space(4));
 const W0='#eef1f3';/* station: a long module, a node, two wings of solar cells */
 const g=sgrp(46,26,24,VR);g(0,0,0,19,46,19,W0,METAL,0,2,2,0,0,0,0);smo(ox+46,oy+26,24,0,50,18,18,0,W0,METAL,0,8,2);for(const x of[26,38,54,66])smo(ox+x,oy+26,24,0,1.6,18.8,18.8,0,'#9aa6b4',METAL,0,8,2);
 smo(ox+78,oy+26,24,0,15,15,15,0,'#dfe4e8',METAL);smo(ox+88,oy+26,24,0,8,10,10,0,'#c9d0d8',METAL,0,8,2);onBack(28,19,18,8,pic(110,48,(c,W,H)=>{c.fillStyle='#39a9c8';c.fillRect(0,0,30,H*.62);c.fillStyle=GOLD;c.beginPath();c.arc(15,H*.3,8,0,7);c.fill();F(c,800,26);c.fillStyle='#3a4a66';c.fillText('МИР',76,H*.36)}),0,35.2);
 for(const m of[-1,1]){box(50,26+m*22-9,31,30,18,.8,'#2f5aa8',TILE);box(49,26+m*22-9.6,30.4,32,.8,2,'#c9d0d8',METAL);box(49,26+m*22+8.8,30.4,32,.8,2,'#c9d0d8',METAL);box(64,26+(m<0?-14:8),30.6,1.4,6,1.4,'#c9d0d8',METAL)}
 /* an open cabin with the flight engineer's desk */
 podium(8,54,38,26,3,'#c9d2da',METAL);box(8,54,3,38,1.6,17,'#dfe6ec',METAL);box(14,56,3,26,7,8,'#aebac6',METAL);for(let i=0;i<4;i++)box(16+i*6,55.8,13,4.6,.6,4.4,['#8fe0b0','#8fd0f0','#f6c84a','#f08a70'][i],0,.4);smo(ox+27,oy+70,6,0,9,8,5,0,'#5a7aa8',CLOTH,0,4,3)};
LIVE.musab=(t,w,d)=>{
 /* the cosmonaut works along the hull on a tether */
 const x=mix(52,86,.5+.5*sin(t*.16)),y=58+5*sin(t*.23),z=16+4*sin(t*.37);man(x,y,-.9+.5*sin(t*.19),{id:'sw',arm:(t*.09|0)%3===1?'hail':0},'float','Талғат Мұсабаев',z);
 {const p=[ox+80,oy+32,26];let q=p;for(let i=1;i<=9;i++){const u=i/9,r=[mix(p[0],ox+x,u)+sin(u*6+t)*2*(1-u),mix(p[1],oy+y,u)+cos(u*5+t)*2*(1-u),mix(p[2],z+20,u)-9*sin(u*PI)];tube(q,r,.8,'#f0c24e');q=r}}
 man(84,66+2*sin(t*.3),VL,{id:'bd',arm:'show'},'float','Николай Бударин',26+2*sin(t*.4+1));
 st('Юрий Маленченко',27,70,PI,'sit',{arm:'type'},3);man(60,76,V0+.3*sin(t*.2),{id:'ti',arm:(t*.12|0)%2?'hail':'open'},'float','Деннис Тито',5+2.4*sin(t*.5));
 for(let i=0;i<3;i++){const q=grp(66+i*5+sin(t*.4+i)*3,74+i*3,22+i*5+sin(t*.6+i*2)*2,t*.5+i);q(0,0,0,i?1.2:3.4,i?1.2:1,i?1.2:4.4,['#f6f2e8','#f0c24e','#c8503a'][i],0,0,t*.3+i)}};
/* ---- KAZSAT ---- */
STY.aimbet=['#e6eef2',PANEL,'#dfe6ea',TILE,{end:1,lamp:'#e6f4ff'}];
BUILD.aimbet=(w,d)=>{box(10,2.8,8,62,1.4,26,'#22304a',METAL);onBack(11,9,60,24,pic(280,112,(c,W,H)=>{c.fillStyle='#1b3a5c';c.fillRect(0,0,W,H);c.fillStyle='#4f8a8a';for(const[x,y,a,b]of[[.18,.34,.11,.18],[.27,.68,.05,.2],[.5,.3,.06,.12],[.52,.58,.07,.2],[.69,.32,.17,.18],[.85,.74,.06,.09]]){c.beginPath();c.ellipse(W*x,H*y,W*a,H*b,0,0,7);c.fill()}c.fillStyle='#8fe0c0';c.beginPath();c.ellipse(W*.63,H*.33,W*.045,H*.07,0,0,7);c.fill();c.strokeStyle='#ffd84a';c.lineWidth=2;for(const o of[0,1.3]){c.beginPath();for(let i=0;i<=60;i++)c.lineTo(W*i/60,H*(.5+.3*sin(i/60*6.28+o)));c.stroke()}F(c,800,15);c.fillStyle='#fff';c.fillText('KAZSAT-3 · 58,5° E',W*.24,H*.9)}),.14,4.3);
 for(const[x,y]of[[14,28],[46,28],[30,48]]){box(x,y,0,26,8,8.4,'#eef2f4',METAL);box(x-.6,y-.4,8.4,27.2,9.4,1,'#9fb0bc',METAL);for(const m of[3,14]){box(x+m,y+.6,9.4,9,.9,7,'#39424e');onBack(x+m+.5,10,8,5.8,pic(40,28,graph(m>9?'#7dff9a':'#ffd84a')),.2,y+1.6)}box(x+6,y+5.6,9.4,12,2.4,.6,'#c9d2d8')}
 /* dish antenna on the right */
 cyl(88,18,0,5,2,'#aab4bc',METAL);cyl(88,18,2,1.4,14,'#c9d0d6',METAL);smo(ox+86,oy+20,22,.7,22,22,5,.9,'#f4f6f7',METAL,0,2,2.4);tube([ox+86,oy+20,22],[ox+77,oy+30,28],.7,'#8a949c');ball(77,30,28,1.5,'#c8503a');plant(97,48,1);flamp(8,46,'#dfeef4')};
LIVE.aimbet=(t,w,d)=>{const s=beat([6,4,5]);st('Геннадий Падалка',27,42,PI,'sit',{arm:s[0]===1?'hail':'type'});st('Андреас Могенсен',59,42,PI,'sit',{arm:s[0]===2?'ear':'type'});
 act('Айдын Айымбетов',[[40,68,4,'stand',V0,{it:'flag'}],[72,62,5,'stand',PI+.4,{it:0,arm:'show'}],[88,66,4,'stand',V0,{it:0,arm:'both'}],[60,74,0]],{},10);
 /* the satellite turns under the ceiling with its wings open */
 const g=sgrp(72,52,39+1.5*sin(t*.6),t*.35),b=grp(72,52,39+1.5*sin(t*.6),t*.35);b(0,0,0,7,7,9,'#e6b84e',METAL);b(0,0,5,5,5,1.4,'#dfe4e8',METAL);for(const m of[-1,1]){b(m*13,0,0,17,.7,7,'#2f5aa8',TILE);b(m*5,0,0,3,1,1,'#aab4bc',METAL)}g(0,3.8,1,6,1.4,6,'#f4f6f7',METAL,0,2,2.4,0,0);
 for(let i=0;i<3;i++){const k=(t*.6+i/3)%1;if(k<.9)ball(80-3*k*4,28+k*18,29+k*9,1+.6*k,'#8fd8f0',0,.6)}};
/* ---- БӘЙТЕРЕК ---- */
STY.baiterek=['#dcecf2',PLAIN,'#e6ebec',MARBLE,{out:1}];
BUILD.baiterek=(w,d)=>{backV(w,VW.city(21));const X=34,Y=30;cyl(X,Y,0,20,1.4,'#cfd6d8',MARBLE);cyl(X,Y,1.4,15,1.2,'#eef1f2',MARBLE);
 /* the tree of life: a white lattice that opens to hold the golden egg */
 for(let i=0;i<14;i++){const a=i/14*2*PI,P=[[7.6,2],[4.6,18],[3.6,36],[5.6,52],[12,64],[14,71]];for(let k=1;k<P.length;k++)tube([ox+X+cos(a)*P[k-1][0],oy+Y+sin(a)*P[k-1][0],P[k-1][1]],[ox+X+cos(a)*P[k][0],oy+Y+sin(a)*P[k][0],P[k][1]],k<3?1.5:1.2,'#fbfcfc',METAL)}cyl(X,Y,2,3.2,54,'#d8e4ea',MARBLE);for(const[z,r]of[[18,5],[36,4.2],[52,6.2]])cyl(X,Y,z,r,1,'#ffffff',METAL);ball(X,Y,70,10.6,'#f2b632',METAL,.08);smo(ox+X,oy+Y,70,0,21.6,21.6,1.2,0,'#c98a1a',METAL);
 /* the maker of the flag at his table, a piano for the anthem */
 desk(60,16,24,11,9.4,'#c79258');box(63,18,9.4,17,8,.5,'#39a9c8');smo(ox+71,oy+21.6,10.2,0,5,4,.8,0,GOLD);pianoP(92,8,22,'#3a2c26');stool(102,26);table(58,58,24,12,9,'#e9ecec');onFloor(60,59.5,20,9,pic(120,54,(c,W,H)=>{c.fillStyle='#fdfcf6';c.fillRect(0,0,W,H);c.strokeStyle='#3a6a9a';c.lineWidth=1.4;c.strokeRect(6,6,W-12,H-12);c.beginPath();c.arc(W*.3,H*.5,14,0,7);c.moveTo(W*.3,H*.1);c.lineTo(W*.3,H*.9);c.moveTo(W*.45,H*.5);c.lineTo(W*.92,H*.5);for(let i=0;i<5;i++)c.rect(W*(.5+i*.09),H*.3,W*.06,H*.4);c.stroke()}),0,9.15);for(const x of[10,52,110])tree(x,10,.7)};
LIVE.baiterek=(t,w,d)=>{/* Samruk circles the crown */const a=t*.5,x=34+cos(a)*25,y=30+sin(a)*20;bird(x,y,76+4*sin(t*.7),Math.atan2(-(-sin(a)*25),cos(a)*20),2.2);
 st('Шәкен Ниязбеков',72,32,PI,'stand',{arm:'rub'});act('Шота Уәлиханов',[[92,46,6,'stand',VL,{arm:'show'}],[86,40,4,'stand',V0,{arm:'fold'}]],{},8);{const g=sgrp(86,50,18+.6*sin(t),VL-.7);g(0,0,0,12,1.2,12,'#39a9c8',0,0,2,2);g(0,.6,0,9,1.2,9,GOLD,METAL,0,2,2);g(0,1,0,4.4,1.2,4.4,'#39a9c8',0,0,2,2);for(let i=0;i<8;i++){const q=i*PI/4;g(cos(q)*3.6,1,sin(q)*3.6,.7,1,.7,'#fff2c0')}}
 st('Кишо Курокава',70,76,PI,'stand',{arm:(t*.14|0)%2?'show':'sketch',it:(t*.14|0)%2?0:'letter'});st('Шәмші Қалдаяқов',102,26,PI,'sit',{arm:'piano'});act('Жұмекен Нәжімеденов',[[106,46,6,'stand',2.8,{it:'letter'}],[110,62,5,'stand',V0,{it:'letter'}]],{},7);notes(104,14,20,4,['#3a6ab0','#c8503a','#2f8a94'])};
/* ---- ТӘУЕЛСІЗДІК ---- */
STY.taue=['#f0ead8',PANEL,'#b8463c',FELT,{lamp:'#fff0cc'}];
BUILD.taue=(w,d)=>{for(const x of[6,w-12]){cyl(x+3,8,0,3.6,2,'#e6ddc8',MARBLE);cyl(x+3,8,2,2.7,WALLH-4,'#fbf8ef',MARBLE);cyl(x+3,8,WALLH-3,3.8,2.4,'#e6ddc8',MARBLE)}
 onBack(w/2-13,8,26,26,pic(160,160,(c,W,H)=>{c.beginPath();c.arc(W/2,H/2,W*.49,0,7);c.fillStyle='#d9a531';c.fill();c.beginPath();c.arc(W/2,H/2,W*.45,0,7);c.fillStyle='#35a5c6';c.fill();c.strokeStyle='#f2c64a';c.lineWidth=3;for(let i=0;i<36;i++){const a=i/36*6.283;c.beginPath();c.moveTo(W/2+cos(a)*W*.2,H/2+sin(a)*W*.2);c.lineTo(W/2+cos(a)*W*.42,H/2+sin(a)*W*.42);c.stroke()}c.beginPath();c.arc(W/2,H/2,W*.19,0,7);c.fillStyle='#35a5c6';c.fill();c.lineWidth=7;c.stroke();c.lineWidth=3.4;for(const o of[-.07,0,.07]){c.beginPath();c.moveTo(W*(.5+o),H*.33);c.lineTo(W*(.5+o),H*.67);c.moveTo(W*.33,H*(.5+o));c.lineTo(W*.67,H*(.5+o));c.stroke()}}),0,3.2);
 podium(20,6,w-40,26,3,'#c98f56');box(w/2-8,22,3,16,8,13,'#b0703e',WOOD);box(w/2-9,21.4,16,18,9.4,1.2,'#8f5a30',WOOD);onBack(w/2-4.4,7,8.8,7,pic(54,42,(c,W,H)=>{c.beginPath();c.arc(W/2,H/2,18,0,7);c.fillStyle=GOLD;c.fill();horn(c,W/2,H/2,8,'#35a5c6')}),0,30.2);
 for(let r=0;r<2;r++)for(let i=0;i<3;i++)armch(18+i*16+r*0,54+r*18,PI,'#a8413a');for(let i=0;i<2;i++)armch(74+i*16,54,PI,'#a8413a');rug(66,62,34,22,'#b3382f','#f0cf7a','#2b5a66')};
LIVE.taue=(t,w,d)=>{/* the blue flag goes up again and again */const s=beat([7,8,1.5]),h=s[0]===0?mix(13,40,ez(s[1])):s[0]===1?40:mix(40,13,ez(s[1])),X=92,Y=16;cyl(X,Y,3,.7,42,'#d8dce0',METAL);ball(X,Y,46,1.4,GOLD,METAL);cloth(X-.6,Y,h-2,21,11,'#39a9c8',-1);smo(ox+X-11,oy+Y+.8,h-2,0,5.4,.8,5.4,0,GOLD);
 st('Сағадат Нұрмағамбетов',82,38,toward(82,38,X,Y),'stand',{arm:'salute',at:[X,Y,h+8]});st('Салық Зиманов',w/2,20,0,'stand',{arm:s[0]===1?'heart':'open'},3);st('Сұлтан Сартаев',34,54,PI,'sit',{arm:s[0]===1?'clap':0,at:[X,Y,h]});st('Әбіш Кекілбайұлы',50,54,PI,'sit',{arm:s[0]===1?'heart':0,at:[X,Y,h]});
 act('Манаш Қозыбаев',[[74,72,6,'stand',PI+.5,{it:'book'}],[90,70,5,'stand',V0,{it:'book'}]],{},7)};
/* ---- НЕВАДА–СЕМЕЙ ---- */
STY.semey=['#d6e9f2',PLAIN,'#cdcf8e',GRASS,{out:1}];
BUILD.semey=(w,d)=>{backV(w,VW.steppe(31));water(6,8,34,22,'#7ab6cc');for(let i=0;i<9;i++)rockp(5+i*4.6,31+2*sin(i*2),.5,'#b8a68a');
 podium(52,12,40,20,4,'#d9b284');for(const x of[54,90])box(x-.6,13,4,1.2,1.2,27,'#c79258',WOOD);box(53,12.6,23,39,1,9,'#ffffff');onBack(53.6,23.4,38,8,pic(240,50,(c,W,H)=>{c.fillStyle='#fff';c.fillRect(0,0,W,H);F(c,800,28);c.fillStyle='#2f7a5a';c.fillText('НЕВАДА — СЕМЕЙ',W/2,H/2+2)}),0,13.7);micst(70,26,23);
 /* the memorial: a cloud of stone, a mother who shields her child */
 box(14,44,0,16,10,2,'#c9c4b8',MARBLE);smo(ox+22,oy+48,13,0,6,4.6,24,0,'#d8d3c6',ROCK,0,3,8);smo(ox+22,oy+48,27,0,20,7,9,0,'#d8d3c6',ROCK,0,2.4,2.4);smo(ox+22,oy+51.6,8,0,7,2.6,11,0,'#a89f90',ROCK,0,2.2,2.4);ball(22,52.4,14.6,2,'#a89f90',ROCK);
 grass(w,d,20,'#a4b460',6,36);for(let i=0;i<9;i++)tulip(34+i*3.4,58+3*sin(i*1.9),i%2?'#e0403a':'#f6c23a',5)};
LIVE.semey=(t,w,d)=>{const s=beat([8,6]);st('Олжас Сүлейменов',70,21,V0+.5,'stand',{arm:s[0]?'command':'open',it:0},4);act('Бақия Атшабаров',[[52,48,6,'stand',VR,{it:'book'}],[62,54,4,'stand',PI,{it:'book'}]],{},8);act('Саим Балмұханов',[[74,50,5,'stand',VL,{it:'letter'}],[84,64,5,'stand',V0,{it:'letter'}],[80,58,0]],{},8);
 beast(88,42,.9,{kind:'horse',c:'#a86a3c',leg:9,len:16});const g=go(t,'foal',[[50,76,4],[78,80,3],[60,70,2]],12);beast(g.x,g.y,g.yaw,{kind:'horse',c:'#d8b07c',mane:'#8a6a44',leg:7.4,len:10,s:.66});birds(54,40,52,5,26,'#ffffff')};
/* ---- ЖЕЛТОҚСАН ---- */
STY.zhelt=['#cfdbe8',PLAIN,'#eef3f8',SNOW,{out:1,end:1,lamp:'#ffe6bf'}];
BUILD.zhelt=(w,d)=>{backV(w,VW.snow(9));
 /* dawn of freedom: two walls and the figure of hope between them */
 podium(30,10,46,24,3,'#c9cfd6',MARBLE);put(ox+41,oy+18,18,.12,3.4,14,32,.1,'#8a95a4',ROCK);put(ox+65,oy+18,18,-.12,3.4,14,32,.1,'#8a95a4',ROCK);smo(ox+53,oy+20,17,0,7,4,26,0,'#c9a45a',METAL,0,2,2.6,-.1);ball(53,20,32,2.3,'#d8b46a',METAL);for(const m of[-1,1])smo(ox+53+m*5,oy+20,29,0,9,1.4,4,0,'#d8b46a',METAL,0,2,2.4,0,-m*.5);
 for(let i=0;i<12;i++)tulip(34+i*3.4,37+(i%3)*1.4,i%4?'#d8343a':'#ffffff',4);for(const[x,y]of[[12,14],[92,16],[94,70]])spruce(x,y,.74);for(const[x,y,r]of[[16,44,7],[88,50,8],[24,82,9],[70,84,8]])snowm(x,y,r,.34);for(let i=0;i<7;i++){cyl(36+i*5.6,40.4,0,1,1.6,'#c8402f');lite(36+i*5.6,42,16,'#ffb050',.5)}};
LIVE.zhelt=(t,w,d)=>{for(let i=0;i<7;i++)smo(ox+36+i*5.6,oy+40.4,2.5,0,.8,.8,1.6+.4*sin(t*7+i),0,'#ffb43a',0,.9,2,1.8,-.4);
 act('Қайрат Рысқұлбеков',[[40,56,9,'stand',PI,{it:'flower',arm:'mourn'}],[40,48,4,'kneel',PI,{it:0,arm:'scoop'}],[40,56,7,'stand',V0,{it:0,arm:'mourn'}]],{},5);act('Ләззат Асанова',[[54,60,8,'stand',PI,{it:'flower',arm:'mourn'}],[56,49,4,'kneel',PI,{it:0,arm:'scoop'}],[54,60,8,'stand',V0,{it:0,arm:'mourn'}]],{},5,-6);
 st('Ербол Сыпатаев',28,60,PI+.5,'stand',{it:'lantern',arm:'lamp'});st('Сәбира Мұхамеджанова',68,58,PI-.5,'stand',{it:'lantern',arm:'lamp'});act('Жұбан Молдағалиев',[[78,66,9,'stand',V0+.6,{it:'book'}],[66,74,6,'stand',V0,{arm:'heart',it:0}]],{},6);snowf(w,d,46,40)};
