/* ======================= ыдыстар ======================= */
const POT=['#d9cbb0','#9fc2c4','#c98a6a','#e8e2d2','#7f9c78','#b06a5a','#8a86b0','#d8b25a'];
function jar(x,y,t,c,s=1){/* x,y: түбінің ортасы */G.lineWidth=1;const l=ln(c),q=(p,f,o)=>S(p.map(v=>[x+v[0]*s,y+v[1]*s,v[2]]),f,{l,...o});
 if(t===0){q([[-5,0],[-5.6,-9],[-4,-12],[4,-12],[5.6,-9],[5,0],[0,1.6]],c,{sh:[[[2,-13].map((v,i)=>i?y+v*s:x+v*s),[x+7*s,y-13*s],[x+7*s,y+2*s],[x+2.4*s,y+2*s]]]});q([[-4.4,-12,1],[4.4,-12,1],[4.4,-14.6,1],[-4.4,-14.6,1]],sh(c,-.3));G.fillStyle='#fbf6e8';G.fillRect(x-3.4*s,y-8*s,6.8*s,4.4*s);G.fillStyle=l;G.fillRect(x-2.2*s,y-6.4*s,4.4*s,1)}
 if(t===1){q([[-3,0],[-4.6,-3],[-4,-7],[-1.6,-9],[-1.6,-13],[1.6,-13],[1.6,-9],[4,-7],[4.6,-3],[3,0]],c,{hi:[[[x-3.4*s,y-6*s],[x-1.4*s,y-7*s],[x-2*s,y-2*s]]]});q([[-1.8,-13,1],[1.8,-13,1],[1.5,-15.6,1],[-1.5,-15.6,1]],'#b98a58')}
 if(t===2){q([[-4,0,1],[-4,-10,1],[4,-10,1],[4,0,1]],c,{sh:[[[x+1.4*s,y-11*s],[x+5*s,y-11*s],[x+5*s,y+s],[x+1.4*s,y+s]]]});G.fillStyle='#fff';G.fillRect(x-2.6*s,y-7.4*s,4*s,3*s);G.fillStyle='#c8404a';G.fillRect(x-1.1*s,y-7*s,1,2.2*s);G.fillRect(x-1.8*s,y-6.3*s,2.2*s,1)}}
function bundle(u,v,c,s=1){G.strokeStyle='#8a6a4a';G.lineWidth=1;G.beginPath();G.moveTo(u,v-9*s);G.lineTo(u,v);G.stroke();for(let i=0;i<9;i++){const a=(i-4)*.17,l=(17+rnd()*6)*s;G.strokeStyle=i%2?sh(c,-.28):c;G.lineWidth=1.5;G.beginPath();G.moveTo(u,v);G.quadraticCurveTo(u+sin(a)*l*.4,v+l*.5,u+sin(a)*l,v+cos(a)*l);G.stroke();D(u+sin(a)*l,v+cos(a)*l,1.9*s,2.4*s,i%3?c:sh(c,.3))}R(u-2*s,v-1,4*s,3,'#b4462f')}
/* ======================= қозғалмайтын қабаттар ======================= */
let RW=560,RD=380,RIM=24;const WH=168,WD='#8a5640';
function layer(fn){const c=document.createElement('canvas');c.width=SW*RES;c.height=SH*RES;const g=G;G=c.getContext('2d');G.scale(RES,RES);const s=ST;ST=3;G.lineJoin='round';fn();ST=s;G=g;return c}
function room(){sd=77;
 /* тақтай еден мен қалың жиек */
 rim('#d8cdb8','#c0b49d',()=>{R(0,0,RW,24,'#d8cdb8','#8d806a');for(let i=0;i<14;i++){R(i*40,5,40,14,i%2?'#cfc2aa':'#e4dac6','#b0a38c');horn(i*40+20,13,4,'#b4462f')}},()=>{R(0,0,RD,24,'#c0b49d','#82765f');for(let i=0;i<9;i++){R(i*42.2,5,42.2,14,i%2?'#b7aa92':'#cabea8','#9a8d76');horn(i*42.2+21,13,4,'#96392a')}});
 onF(0,0,0,()=>{R(0,0,RW,RD,'#ece5d8');for(let y=0;y<RD;y+=19)for(let x=-((y/19)%3)*34;x<RW;x+=102){const a=max(0,x),b=min(RW,x+102);R(a,y,b-a,19,['#eee7da','#e8dfd0','#f1ebdf','#e5dccc'][floor(rnd()*4)],'#d3c9b6')}R(0,0,RW,7,'rgba(80,60,50,.14)');R(0,0,7,RD,'rgba(80,60,50,.14)');
  /* сырмақ */
  const X=196,Y=176,w=214,h=78;R(X,Y,w,h,'#8d3527','#5a2018');R(X+3,Y+3,w-6,h-6,'#f1e6cb');for(let i=0;i<26;i++){diam(X+9+i*7.84,Y+8,3.2,3.6,'#3f7f8e');diam(X+9+i*7.84,Y+h-8,3.2,3.6,'#3f7f8e')}R(X+12,Y+14,w-24,h-28,'#b9483a','#7a2a20');for(let i=0;i<4;i++){const c=X+35+i*48;horn(c,Y+30,9.5,'#f1e6cb');G.save();G.translate(c,Y+48);G.scale(1,-1);horn(0,0,9.5,'#f1e6cb');G.restore();if(i<3)diam(c+24,Y+39,4.4,9,'#e2a848')}});
 /* сол қабырға: кереге, басқұр, терезе, тұскиіз */
 onL(0,RD,0,()=>{R(0,-WH,RD,WH,'#f4eee0','#a89878');G.save();G.beginPath();G.rect(0,-78,RD,78);G.clip();for(let i=-6;i<26;i++)for(const m of[1,-1]){G.strokeStyle='#8f4a34';G.lineWidth=4;G.beginPath();G.moveTo(i*19,m>0?0:-78);G.lineTo(i*19+78,m>0?-78:0);G.stroke();G.strokeStyle='#c9795a';G.lineWidth=2.4;G.stroke()}for(let i=0;i<22;i++)for(let j=0;j<5;j++){G.fillStyle='#6a3222';G.fillRect(i*19-1+(j%2)*9.5-7,-j*19-11,2,2)}G.restore();
  R(0,-94,RD,16,'#b4462f','#6a2418');for(let i=0;i<19;i++){horn(i*20+10,-85.4,4.6,'#f4e4bd');diam(i*20+20,-86,2,4,'#e2a848')}R(0,-96,RD,2,'#e2a848');R(0,-79,RD,2,'#e2a848');R(0,-5,RD,5,'#b98a62','#7c5638');
  /* терезе: дала мен тау */
  R(38,-156,70,54,'#8a5640','#4f2c20');G.save();G.beginPath();G.rect(43,-151,60,44);G.clip();R(43,-151,60,44,'#bfe0ec');G.fillStyle='#8fa6c0';G.beginPath();G.moveTo(43,-120);G.lineTo(58,-142);G.lineTo(70,-126);G.lineTo(84,-146);G.lineTo(103,-118);G.lineTo(103,-107);G.lineTo(43,-107);G.fill();G.fillStyle='#fff';for(const[a,b]of[[58,-142],[84,-146]]){G.beginPath();G.moveTo(a,b);G.lineTo(a+6,b+8);G.lineTo(a+1,b+6);G.lineTo(a-5,b+8);G.fill()}R(43,-118,60,12,'#a8c66c');D(56,-114,5,3,'#fff','#8a8a80');D(56,-117,1.4,1,'#b4462f');G.restore();R(71,-151,3,44,'#8a5640');R(43,-131,60,2.6,'#8a5640');
  /* тұскиіз */
  R(196,-160,92,62,'#23505c','#122e36');R(200,-156,84,54,'#b9483a','#e2a848',1.6);horn(242,-136,14,'#f4e4bd');G.save();G.translate(242,-118);G.scale(1,-1);horn(0,0,11,'#f4e4bd');G.restore();for(const x of[212,272]){diam(x,-129,6,14,'#e2a848');diam(x,-129,3,8,'#23505c')}for(let i=0;i<14;i++)R(198+i*6.6,-98,3,6,i%2?'#b4462f':'#e2a848')});
 /* кептірілген шөптер */
 for(const[y,c]of[[268,'#8fa65a'],[252,'#a88ab0'],[240,'#c9a24a'],[72,'#b06a5a'],[56,'#8fa65a'],[42,'#d8b25a'],[26,'#8a86b0']])bundle(U(3,y),V(3,y,148),c,.95);
 onL(5,288,150,()=>R(0,-1,84,2.4,'#8f4a34','#54281a'));onL(5,84,150,()=>R(0,-1,74,2.4,'#8f4a34','#54281a'));
 /* оң қабырға */
 onR(0,0,0,()=>{R(0,-WH,RW,WH,'#ece4d3','#a89878');R(0,-94,RW,16,'#a23c28','#6a2418');for(let i=0;i<28;i++){horn(i*20+10,-85.4,4.6,'#ecd9ae');diam(i*20+20,-86,2,4,'#d29a3e')}R(0,-5,RW,5,'#a87a54','#7c5638');
  for(let i=0;i<8;i++)R(i*18,-76,18,70,i%2?'#e2d8c3':'#e8dfcc','#cdbfa4');
  /* шипагердің суреті: адам тамырлары мен жұлдыз */
  R(34,-158,62,58,'#f3e7c6','#8a6a40');for(let i=0;i<5;i++)R(40,-152+i*3,14+(i*7)%9,1,'#9a7a50');S([[62,-146],[68,-146],[70,-141],[66,-136],[76,-131],[78,-116],[74,-116],[72,-126],[70,-106],[66,-106],[65,-117],[63,-106],[59,-106],[59,-126],[56,-116],[52,-116],[55,-131],[64,-136],[60,-141]],'#e6b88e');L([[65,-134],[65,-118]],'#c8404a');L([[65,-128],[58,-122]],'#c8404a');L([[65,-128],[73,-121]],'#3f6fb0');D(65,-127,2,2,'#c8404a')});
 cabinet();
 /* қабырға төбесі */
 const cap='#d9a56f';onF(-11,-11,WH,()=>{R(0,0,RW+11,11,sh(cap,.18),ln(cap));R(0,0,11,RD+11,sh(cap,.18),ln(cap));for(let i=0;i<14;i++)R(20+i*40,2.4,24,6,sh(cap,.05),'#b98250');for(let i=0;i<9;i++)R(2.4,22+i*41,6,24,sh(cap,.05),'#b98250')});
 onR(-11,RD,WH,()=>R(0,0,11,WH+RIM,'#e8dcc4','#8d806a'));onL(RW,0,WH,()=>R(0,0,11,WH+RIM,'#cbbfa6','#82765f'));
}
function cabinet(){const X=150,W0=366,D0=34,H0=150;box(X,0,0,W0,D0,H0,WD);
 onR(X,D0,0,()=>{R(0,-9,W0,9,sh(WD,-.2),ln(WD));
  for(let i=0;i<12;i++)for(let j=0;j<3;j++){const x=5+i*29.7,y=-27-j*18;R(x,y,27.6,16,sh(WD,j%2?.02:.08),ln(WD));R(x+2.4,y+2.4,22.8,11.2,null,sh(WD,-.24));R(x+8,y+4,11.6,5,'#efe2c0','#5a3626');R(x+10,y+6,7,1,'#8a6a4a');D(x+13.8,y+12,1.6,1.3,'#e2b65a','#6a4418')}
  R(-3,-70,W0+6,7,sh(WD,.14),ln(WD));
  for(let b=0;b<3;b++){const x=6+b*120;R(x,-126,114,55,sh(WD,-.44),ln(WD));R(x,-126,114,6,sh(WD,-.56));R(x,-100,114,4,sh(WD,.04),ln(WD))}
  for(let b=0;b<4;b++){const x=b*120;R(x-1,-130,9,61,sh(WD,.1),ln(WD));R(x+1.6,-124,3.8,48,sh(WD,-.1),sh(WD,-.34));diam(x+3.5,-100,2.6,6,'#e2b65a')}});
 sd=41;for(let b=0;b<3;b++)for(const[z,n]of[[100,8],[71,8]])for(let i=0;i<n;i++){const x=X+17+b*120+i*13.2;if(rnd()<.06)continue;const t=b===1?2:rnd()<.55?0:1;jar(U(x,D0-3),V(x,D0-3,z+1),t,t===2?['#f2c7cf','#bfe0ec','#cfe6b8','#f6e2a8','#d9cdee'][floor(rnd()*5)]:t?['#3f7f8e','#7a3a2a','#4f7a45','#8a5a9a','#c9862e'][floor(rnd()*5)]:POT[floor(rnd()*8)],.82+rnd()*.14)}
 onR(X-5,D0+5,0,()=>{R(0,-164,W0+10,36,'#2f1d1a','#1a0e0c');R(4,-160,W0+2,28,null,'#d2a24c',1.4);G.fillStyle='#f0d9a0';G.font='700 24px Georgia,"Times New Roman",serif';G.textAlign='center';G.textBaseline='middle';const t='ДӘРІХАНА';let x=188-7*13;for(const q of t){G.fillText(q,x,-145);x+=26}for(const m of[40,336]){horn(m,-144,8,'#d2a24c');diam(m+(m<99?26:-26),-146,3,7,'#d2a24c')}});
 onF(X-7,-2,164,()=>R(0,0,W0+14,D0+9,sh(WD,.12),ln(WD)));onL(X+W0+5,D0+5,0,()=>R(0,-164,D0+5,36,'#24140f','#1a0e0c'))}
/* сөре үстелі */
const CX=180,CY=104,CW=250,CD=42,CH=56;
function counter(){sd=9;box(CX,CY,0,CW,CD,CH,WD,{t:'#b97f58'});onF(CX,CY,CH,()=>{for(let i=1;i<4;i++){G.strokeStyle='rgba(90,48,32,.28)';G.lineWidth=1;G.beginPath();G.moveTo(4,i*10+rnd()*3);G.bezierCurveTo(70,i*10-3,160,i*10+5,CW-4,i*10);G.stroke()}R(0,CD-4,CW,4,'#d19a70',ln(WD))});
 onR(CX,CY+CD,0,()=>{R(0,-8,CW,8,sh(WD,-.3),ln(WD));for(const x of[4,168]){R(x,-50,x<9?158:78,40,x<9?'#dff1f5':sh(WD,.06),ln(WD));if(x>9){R(x+5,-45,68,30,sh(WD,-.06),sh(WD,-.3));horn(x+39,-29,10,'#d9a070')}}
  /* әйнек артындағы қораптар */
  for(let j=0;j<2;j++){R(4,-31+j*19,158,2,'#9cc4ce');for(let i=0;i<15;i++){const c=['#f2b8c4','#a8d8c8','#f6dc92','#b8c8ee','#ffffff','#e8a88a','#cbb6e2'][floor(rnd()*7)],h=8+rnd()*6;R(7+i*10.2,-31+j*19-h,8.6,h,c,ln(c));R(8.6+i*10.2,-31+j*19-h+2.4,5,2,sh(c,-.3))}}
  G.fillStyle='rgba(255,255,255,.4)';for(const x of[20,92]){G.beginPath();G.moveTo(x,-50);G.lineTo(x+16,-50);G.lineTo(x-6,-10);G.lineTo(x-20,-10);G.fill()}R(4,-50,158,40,null,'#5f98a6')});
 const P=(x,y)=>[U(x,y),V(x,y,CH)];
 /* келі, таразы, касса, тостаған */
 let[a,b]=P(243,113);S([[a-8,b-11],[a+8,b-11],[a+6,b-3],[a+4,b],[a+6,b+2],[a-6,b+2],[a-4,b],[a-6,b-3]],'#c9c4b8',{sh:[[[a+1,b-12],[a+9,b-12],[a+9,b+3],[a+2,b+3]]]});G.lineWidth=1;D(a,b-11,8,3,'#8f8a7c','#5a564c');
 [a,b]=P(300,124);R(a-7,b-2,14,3,'#c99a3e','#6a4818');L([[a,b-2],[a,b-30]],'#a8782a',2);L([[a-15,b-25],[a,b-29],[a+15,b-27]],'#8a5f1e',1.6);for(const[m,q]of[[-15,-25],[15,-27]]){L([[a+m-5,b+q+13,1],[a+m,b+q,1],[a+m+5,b+q+13,1]],'#8a5f1e',.8);S([[a+m-7,b+q+12.5],[a+m+7,b+q+12.5],[a+m+4,b+q+16],[a+m-4,b+q+16]],'#e2b65a')}S([[a-18,b-13],[a-14,b-17],[a-11,b-13]],'#7f9c58');
 [a,b]=P(206,126);S([[a-16,b-3,1],[a,b-6],[a+15,b+5,1],[a+1,b+11,1],[a-3,b+7],[a-17,b+3,1]],'#f6edd2');L([[a-1,b-4],[a-1,b+8]],'#8a7048');for(let i=0;i<4;i++){L([[a-13+i*.8,b-1+i*1.6],[a-4,b-2+i*2.2]],'#a89468',.8);L([[a+2,b-2+i*2.4],[a+10,b+2+i*1.6]],'#a89468',.8)}
 [a,b]=P(398,122);S([[a-13,b-1,1],[a-13,b-15,1],[a-9,b-26,1],[a+8,b-17,1],[a+13,b-3,1],[a+13,b+10,1]],'#4f8a86',{sh:[[[a-14,b-12],[a+14,b+2],[a+14,b+12],[a-14,b]]]});for(let i=0;i<3;i++)for(let j=0;j<3;j++)D(a-7+i*5.4+j*1,b-16+i*3+j*4.4,1.5,1.3,'#fbf6e8','#2c4f4c');S([[a-9,b-27,1],[a+8,b-18,1],[a+8,b-29,1],[a-9,b-38,1]],'#e9dcb4');G.fillStyle='#7a2a20';G.font='700 8px Tahoma';G.save();G.transform(1,.53,0,1,a-.5,b-25);G.textAlign='center';G.fillText('796',0,0);G.restore();
 [a,b]=P(418,132);jar(a,b,0,'#9fc2c4',.9);[a,b]=P(355,134);jar(a,b,1,'#c9862e',.9);[a,b]=P(343,137);jar(a,b,1,'#4f7a45',.8)}
/* алдыңғы сөре: бал мен құрт */
function stand(){sd=5;const x=222,y=268,w=96,d=42;box(x,y,0,w,d,16,WD);onR(x,y+d,0,()=>horn(48,-8,5,'#e0aa7c'));
 const g='#8fc3d0';onF(x,y,16,()=>R(0,0,w,d,'#eef7f8',g));for(let j=0;j<2;j++)for(let i=0;i<7;i++){const a=x+9+i*13,b=y+12+j*20;jar(U(a,b),V(a,b,18),j?0:1,j?['#e0a030','#f0c860','#c98a2e'][i%3]:['#8a5a9a','#7a3a2a','#3f7f8e'][i%3],.85)}
 onR(x,y+d,16,()=>{R(0,-32,w,32,'rgba(205,235,242,.34)',g);G.fillStyle='rgba(255,255,255,.45)';G.beginPath();G.moveTo(24,-32);G.lineTo(38,-32);G.lineTo(22,0);G.lineTo(8,0);G.fill()});onL(x+w,y+d,16,()=>R(0,-32,d,32,'rgba(170,212,224,.38)',g));onF(x,y,48,()=>R(0,0,w,d,'rgba(226,244,248,.72)',g));onF(x,y,48,()=>R(0,d-3,w,3,'#fff',g));
 for(const[a,b,t,c]of[[x+40,y+26,0,'#e0a030'],[x+56,y+28,0,'#f0c860'],[x+74,y+24,2,'#cfe6b8']])jar(U(a,b),V(a,b,48),t,c,.95)}
/* шөп салған себет */
function basket(){const a=U(424,262),b=V(424,262);G.fillStyle='rgba(60,46,40,.2)';G.beginPath();G.ellipse(a,b,24,10,0,0,7);G.fill();sd=3;for(let i=0;i<26;i++){const x=a-17+rnd()*34,q=rnd()*11;L([[x*.6+a*.4,b-16],[x,b-26-q],[x+(rnd()-.5)*9,b-32-q]],['#7f9c58','#9dbb66','#5f7f45'][i%3],1.5);if(i%4===0)D(x,b-31-q,2,2,['#d98aa8','#f0d060','#fff'][i%3],1)}
 S([[a-20,b-19],[a,b-15],[a+20,b-19],[a+16,b-1],[a,b+3],[a-16,b-1]],'#c9995c',{sh:[[[a+4,b-20],[a+22,b-20],[a+20,b+4],[a+5,b+4]]]});for(let j=0;j<3;j++)for(let i=0;i<7;i++)L([[a-16+i*5.2,b-14+j*5],[a-13+i*5.2,b-12.6+j*5]],'#8a6434',1.2);L([[a-20,b-19],[a,b-14.6],[a+20,b-19]],'#e2b87c',2.4)}
/* алдыңғы әйнек қоршау */
function glass(){const g='#8fbecb',pane=w=>{R(0,-52,w,52,'rgba(196,230,240,.2)');G.fillStyle='rgba(255,255,255,.3)';G.beginPath();G.moveTo(w*.3,-52);G.lineTo(w*.5,-52);G.lineTo(w*.28,0);G.lineTo(w*.08,0);G.fill();R(0,-52,w,52,null,g)};
 const post=(x,y)=>box(x-2.5,y-2.5,0,5,5,58,'#eee6d6'),rail=(x,y,w,d)=>box(x,y,54,w,d,5,'#eee6d6');
 onL(RW-2,RD-4,0,()=>{for(let i=0;i<4;i++){G.save();G.translate(i*93,0);pane(93);G.restore()}});for(const y of[6,98,191,284,376])post(RW-3,y);rail(RW-5,4,5,RD-8);
 for(const[a,b]of[[4,206],[346,206]]){onR(a,RD-2,0,()=>{for(let i=0;i<2;i++){G.save();G.translate(i*b/2,0);pane(b/2);G.restore()}});for(const i of[0,1,2])post(a+i*b/2,RD-3);rail(a,RD-5,b,5)}}
