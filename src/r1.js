/* ======================= rooms, part 1 ======================= */
/* ---- ВОСТОК-1 ---- */
STY.gagarin=['#eef3f6',PANEL,'#e3e7e8',TILE,{lamp:'#eaf4ff'}];
BUILD.gagarin=(w,d)=>{backV(w,VW.cosmo(3));
 podium(70,6,50,44,2.4,'#b9c0c4',CONC);
 /* the rocket on its pad */
 const X=98,Y=27,G='#dfe3e0';cyl(X,Y,2.4,13,2,'#8a9298',METAL);for(let i=0;i<4;i++){const a=i*PI/2+PI/4,x=X+cos(a)*7.4,y=Y+sin(a)*7.4;smo(ox+x,oy+y,23,a,7.6,7.6,36,-.07*0,i%2?'#d3d8d4':G,METAL,0,2,8,-.34);cyl(x,y,4.4,3.3,2.6,'#6a7078',METAL,0,-.2);box(x-.4,y-.4,9,.8,.8,2,'#c8402f')}
 cyl(X,Y,5,5,52,G,METAL);for(const z of[20,34,50])cyl(X,Y,z,5.25,1.1,'#9aa4a6',METAL);cyl(X,Y,57,5.9,13,'#eceeea',METAL);smo(ox+X,oy+Y,72,0,11.8,11.8,16,0,'#eceeea',METAL,0,2,2.2,-.2);onBack(X-4.6,60,9.2,5,pic(60,32,(c,W,H)=>{F(c,800,25);c.fillStyle='#c8402f';c.fillText('СССР',W/2,H/2+2)}),0,Y+6.05);
 /* the service tower */
 for(const[a,b]of[[114,16],[122,16],[114,24],[122,24]])box(a-.8,b-.8,2.4,1.6,1.6,66,'#c8503a',METAL);for(let z=10;z<68;z+=9.4){box(113.4,15.4,z,9.4,9.4,1,'#d96a50',METAL);put(ox+118,oy+24.6,z+5,0,1,.8,12,.0,'#c8503a',METAL)}box(103,18,46,11,4,1.2,'#d96a50',METAL);box(103,18,22,11,4,1.2,'#d96a50',METAL);
 for(let i=0;i<4;i++)box(82+i*0,50-i*2.6,0,12,2.8,1+i*.6,'#cfd4d6',CONC);
 /* mission control */
 box(6,10,0,46,9,8.6,'#dfe6ea',METAL);box(6,9.4,8.6,46,10,1,'#8fa0ac',METAL);put(ox+29,oy+13,13,0,46,1.6,9,.28,'#c9d3d9',METAL);for(let i=0;i<5;i++)for(let j=0;j<2;j++)put(ox+10.5+i*9.2,oy+14.1+j*.8,11+j*3.6,0,i%2?6:3,.5,2.4,.28,['#8fe0b0','#f6c84a','#8fd0f0','#f08a70','#cfe8f2'][(i+j*2)%5],0,.35);
 for(let i=0;i<9;i++)box(9+i*4.6,15,9.6,2.2,1.6,.7,i%3?'#e8ecee':'#d8503a');
 chair(40,28,PI,'#5a7a96');flamp(59,12,'#e6eef2')};
LIVE.gagarin=(t,w,d)=>{
 act('Юрий Гагарин',[[16,70,2,'stand',VR],[54,66,4.5,'stand',V0,{arm:'hail'}],[88,58,1,'stand',PI],[88,40,1.6,'stand',V0,{arm:'hail',z:2.4}],[88,40,5,'stand',-2.2,{arm:'eyes',z:2.4}],[88,58,2,'stand',V0,{arm:'both'}],[54,74,3,'stand',V0,{arm:'salute'}]]);
 act('Герман Титов',[[30,76,5,'stand',VR],[66,72,7,'stand',PI+.6,{arm:'hail'}],[66,72,4,'stand',V0,{arm:'fold'}]],{},11);
 const s=beat([5,4,6]);st('Сергей Королёв',s[0]===2?28:20,27,s[0]===1?V0-.3:PI,'stand',{arm:s[0]===0?'type':s[0]===1?'show':'tap'});
 act('Константин Циолковский',[[60,24,6,'stand',V0+.2,{arm:'chin'}],[62,30,5,'stand',VR,{arm:'show'}],[60,24,2,'stand',V0]],{},6);
 /* two dogs who have been up there before everybody */
 {const g=go(t,'belka',[[20,52,1.5],[50,48,0],[62,62,1],[36,80,0]],20),h=go(t-.7,'belka',[[20,52,1.5],[50,48,0],[62,62,1],[36,80,0]],20);tazy(g.x,g.y,g.yaw,'#f6f2ea',0,{s:.5,len:12,leg:6.5});tazy(h.x,h.y,h.yaw,'#e9dcc6',0,{s:.5,len:12,leg:6.5})}
 puff(90,20,6,4,16,2);puff(106,34,6,4,14,2);if((t*2|0)%2)ball(118,20,70.5,1.3,'#ff5a3a',0,.9)};
/* ---- МЕНІҢ АТЫМ ҚОЖА ---- */
STY.kozha=['#e9efe2',PANEL,'#dcb684',WOOD];
BUILD.kozha=(w,d)=>{boardB(12,11,44,18,chalk(['Сабақ: Туған өлке','5 + 7 = 12','Қожа — тыныш отыр!'],.17));wnd(68,11,17,17,VW.vill(4),'#f4e8c8');wnd(92,11,17,17,VW.vill(5),'#f4e8c8');
 desk(10,14,24,9);tlamp(14,18,9.4);for(let i=0;i<3;i++)box(24,15.5+i*.2,9.4+i*1.3,6,4.6,1.2,['#a8402f','#3f7a8a','#d8a83a'][i]);ball(20,18,11.4,2.3,'#5aa0c8');
 for(const[x,y]of[[24,46],[58,46],[92,46],[41,68],[75,68]]){table(x-9,y-8,19,8.5,9.6,'#c79258');box(x-6,y+4,0,13,5,5,'#b07a44',WOOD);box(x-5,y-5.4,9.6,4.4,3.4,.5,'#ffffff');box(x+2,y-5,9.6,3.6,3,.7,pick(['#c8503a','#3f8a96','#7fae4a']))}
 cabin(98,6,15,14,'#c08a54',1);ball(105,10,18.4,3.4,'#6ab0d4',MARBLE);plant(63,9,.9)};
LIVE.kozha=(t,w,d)=>{const s=beat([6.5,.8,7,.8]),back=s[0]===0||s[0]===3&&s[1]>.5;
 /* while the teacher writes, Kozha dances on his desk; when she turns round, he is an angel */
 st('Майқанова апай',58,12,s[0]===0?PI:s[0]===1?mix(PI,V0+.3+2*PI,ez(s[1])):s[0]===2?V0+.3:mix(V0+.3,-PI,ez(s[1])),'stand',{arm:s[0]===0?'paint':s[0]===2?(s[2]<3?'hips':'show'):0,it:0});
 const up=s[0]===0?ez(s[2]/.5)*ez((6.5-s[2])/.4):0;if(s[0]===0&&s[2]>.2)st('Қожа',58,mix(54,42,up),V0+.35*sin(t*2),'dance',{},10*up);else st('Қожа',58,54,PI,'write',{});
 st('Жанар',24,54,s[0]===0?-1.9:PI,s[0]===0?'sit':'write',{arm:s[0]===0?'chin':0,at:s[0]===0?[58,42,30]:undefined});st('Жантас',92,54,s[0]===0?1.9:PI,s[0]===0?'sitwave':'write',{});
 const q=act('Сұлтан',[[w-6,80,2,'stand',VL],[88,80,3,'squat',PI,{arm:'eyes'}],[75,80,5,'stand',PI,{arm:'hail'}],[88,80,1,'stand',VR]],{},14);
 /* the frog that lives in the teacher's bag */
 {const k=(t*.9)%4,u=k%1,i=k|0,P=[[36,30],[44,34],[38,38],[31,33]],a=P[i],b=P[(i+1)%4],x=mix(a[0],b[0],ez(u*1.6)),y=mix(a[1],b[1],ez(u*1.6)),z=1.4+5*Math.max(0,sin(Math.min(1,u*1.6)*PI));const g=sgrp(x,y,z,toward(...a,...b));g(0,0,0,3,3.6,2.4,'#6fb04a');for(const m of[-1,1]){g(m*.8,1.1,1.4,1,1,1,'#9fd06a');g(m*1.5,-1,-.5,1.3,2.4,1,'#5a9a3c')}}};
/* ---- АБАЙ ---- */
STY.abai=['#f3e6cc',PANEL,'#c99d68',WOOD,{solid:1,sc:'#eddcbc',lamp:'#ffd79a'}];
BUILD.abai=(w,d)=>{wnd(30,11,20,17,VW.steppe(7),'#a8413a');shelf(56,4,22,30,4);tusk(82,9,32,21,'#a8322d');onSide(70,9,40,21,pic(160,84,(c,W,H)=>{c.fillStyle='#23555f';c.fillRect(0,0,W,H);c.fillStyle='#c8863a';c.fillRect(6,6,W-12,H-12);for(let i=0;i<3;i++){horn(c,W*(i+.5)/3,H*.36,15,'#f6ecd4');c.save();c.translate(W*(i+.5)/3,H*.66);c.rotate(PI);horn(c,0,0,15,'#f6ecd4');c.restore()}}),0,3.3);
 rug(26,34,72,42,'#b3382f','#f0cf7a','#2b5a66');desk(12,16,28,11,9.4,'#b87a42');candle(16,20,9.4);for(let i=0;i<4;i++)box(32,18.5+(i%2)*.4,9.4+i*1.2,6,4.4,1.1,books[i]);box(22,19,9.4,7,5,.4,'#fffdf4');sandyk(94,7,18,'#a8402f');dast(62,54,11.5);korp(38,48,11,13,'#c8403a');korp(76,47,11,13,'#2f8a94');korp(55,68,14,9,'#f0c24e','#c8403a');cyl(112,40,0,3,3,'#8a5a36',WOOD);jug(112,40,3,.9)};
LIVE.abai=(t,w,d)=>{const s=beat([9,4]);st('Абай Құнанбайұлы',26,13,0,s[0]?'sit':'write',{arm:s[0]?'chin':0});
 st('Әйгерім',43,54,VR,'floorplay',{});st('Шәкәрім Құдайбердіұлы',82,54,VL,'floor',{it:'book'});st('Көкбай Жанатайұлы',62,72,PI,'floor',{arm:'drink'});
 act('Ділдә',[[w-8,82,1.5,'stand',V0,{it:'tray'}],[84,76,0,0,0,{it:'tray'}],[74,66,2.4,'stoop',2.3,{it:0}],[90,78,1,'stand',V0,{it:0,arm:'heart'}]],{},9);
 act('Мұхтар Әуезов',[[50,32,5,'stand',2.2,{it:'book'}],[78,30,4,'stand',V0,{it:'book'}],[92,32,4,'stand',1.2,{arm:'chin',it:0}]],{},8)};
/* ---- БОТАЙ ---- */
STY.botai=['#d6e9f2',PLAIN,'#d3cf92',GRASS,{out:1,nowall:0}];
BUILD.botai=(w,d)=>{backV(w,VW.steppe(11));
 /* clay houses with log roofs */
 for(const[x,y,s]of[[20,22,1],[52,18,.86]]){smo(ox+x,oy+y,6*s,0,32*s,28*s,14*s,0,'#cdb083',ROCK,0,2,3);for(let i=0;i<4;i++){const r=(13.5-i*3)*s;for(let j=0;j<8;j++){const a=(j+(i%2)*.5)*PI/4;put(ox+x+cos(a)*r*.92,oy+y+sin(a)*r*.84,(13.2+i*1.9)*s,a+PI/2,r*.84,2*s,2*s,0,j%2?'#a8794a':'#b98a58',WOOD)}}cyl(x,y,20*s,3*s,1,'#4a3a2e');box(x-4*s,y+12.6*s,0,8*s,3*s,9*s,'#6a4a30')}
 fence(74,10,122,10,5);fence(122,10,122,50,4);fence(74,10,74,34,3);
 /* the dig with its squares */
 box(78,62,-.8,40,20,1,'#c79d6a',SAND);for(let i=0;i<=2;i++){box(78+i*20-.3,62,.3,.6,20,.4,'#ffffff');}for(let i=0;i<=1;i++)box(78,62+i*20-.3,.3,40,.6,.4,'#ffffff');for(const[x,y]of[[78,62],[118,62],[78,82],[118,82],[98,62],[98,82]])cyl(x,y,0,.7,4,'#d8503a');for(let i=0;i<7;i++)smo(ox+84+i*4.6,oy+68+(i*7%9),.8,i,4.6,1.2,1.1,0,'#f6efdc');smo(ox+108,oy+70,1,.6,6,3,2.4,0,'#f6efdc');jug(88,77,0,.7,'#b07a4a');
 cyl(40,62,0,6,.6,'#8a8278',ROCK);for(let i=0;i<8;i++)rockp(40+cos(i*.785)*7,62+sin(i*.785)*7,.34);put(ox+33,oy+62,7,0,1,1,14,0,'#8a5a36',WOOD);put(ox+47,oy+62,7,0,1,1,14,0,'#8a5a36',WOOD);put(ox+40,oy+62,14,0,16,1,1,0,'#8a5a36',WOOD);smo(ox+40,oy+62,8.6,0,7.4,7.4,6.6,0,'#9a5a34',0,0,2,2.4);grass(w,d,26,'#a9b964')};
LIVE.botai=(t,w,d)=>{fire(40,62,0,.7);puff(40,62,14,3,14,1.2);
 /* a young stallion circles on the rope */
 const a=-t*.75,cx=98,cy=33,x=cx+cos(a)*15,y=cy+sin(a)*13.5;beast(x,y,Math.atan2(-(-sin(a)*-1*15),cos(a)*-1*13.5),{kind:'horse',c:'#c98a4a',mane:'#3a2416',leg:9,len:16},1);
 st('Қамбар ата',cx,cy,toward(cx,cy,x,y),'stand',{arm:'ropes',it:0});tube([ox+cx,oy+cy,15],[ox+mix(cx,x,.9),oy+mix(cy,y,.9),17],.5,'#8a5a32');
 beast(114,20,1.2+.05*sin(t*.3),{kind:'horse',c:'#8a5a3a',leg:9,len:17});beast(84,18,-.6,{kind:'horse',c:'#e8dcc4',mane:'#8a7a66',leg:6.4,len:11,s:.72});
 const s=beat([6,4]);st('Виктор Зайберт',98,76,s[0]?V0:2.6,s[0]?'kneel':'squat',{it:s[0]?'lens':'brush',arm:s[0]?0:'rub'})};
