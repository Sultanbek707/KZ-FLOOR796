/* ======================= animals =======================
   One outline around the body, the neck and the head; legs, tail, mane,
   wool and saddle are drawn over and under it in the order of depth      */
function beastP(rec){q=rec;s=q.s;cr=cos(q.r);sr=sin(q.r);seat=0;zp=0;const k=q.k,L=q.L,B=q.B,c=k.c,kd=k.kind,t=q.t,W2=q.w,front=cos(q.r)>-.12,mn=k.mane||'#1d1410',side=abs(sr);q.sd=-q.bob*s;
 g.lineJoin='round';g.lineCap='round';
 const at=(x,y,z,r)=>{const p=pr(x,y+0,z+(q.pit?-y*sin(q.pit):0));return[p[0],p[1],(r||0)*s,p[3]]},near=sr>0?1:-1;/* the flank that is turned to us */
 const nearX=cr>=0?(sr>0?1:-1):(sr>0?1:-1),tone=mixc(c,sh(c),.75);
 const leg=(i,far)=>{const[h,kn,a]=q.leg[i],A=at(...h),K2=at(...kn),E2=at(...a),col=far?tone:c,f=i<2,big=kd==='horse'||kd==='camel'||kd==='cow',lo=kd==='sheep'?(k.face||'#2a2320'):kd==='camel'?mixc(c,'#5a3a20',.25):k.sock?'#f4efe6':col;
  const w0=(big?(f?1.75:2.15):kd==='wolf'?1.35:1.1)*s,w1=(big?.98:kd==='wolf'?.72:.62)*s,w2=(big?.66:kd==='wolf'?.55:.5)*s;
  cel(limb(A,K2,E2,w0,w1,w2),kd==='sheep'?mixc(lo,'#000000',0):col,.4);
  if(k.sock&&R>2){const m=[E2[0]+(K2[0]-E2[0])*.34,E2[1]+(K2[1]-E2[1])*.34];cel(limb(m,[(m[0]+E2[0])/2,(m[1]+E2[1])/2],E2,w2*1.12,w2*1.06,w2,0),'#f4efe6',.2)}
  if(kd==='camel'&&f&&R>1.6)cel(balls([[K2[0],K2[1]-.5*s,1.25*s],[A[0]*.35+K2[0]*.65,A[1]*.35+K2[1]*.65,1.7*s]]),mn,.3);
  /* hoof, foot */const fy=at(a[0],a[1]+(kd==='wolf'||kd==='camel'?1.1:.5),.45-q.bob);if(kd==='wolf')cel(balls([[E2[0],E2[1]+.15*s,.62*s],[fy[0],fy[1],.66*s]]),col,.2);else if(kd==='camel')cel(balls([[E2[0],E2[1]+.2*s,.72*s],[fy[0],fy[1],.95*s]]),mixc(c,'#4a3424',.45),.2);else{const u=w2*1.12,v=w2*1.5;cel(ply([[E2[0]-u,E2[1]-.35*s],[E2[0]+u,E2[1]-.35*s],[E2[0]+v,E2[1]+.95*s],[E2[0]-v,E2[1]+.95*s]]),k.hoof||'#2a1f1a',.2)}};
 const ord=[0,1,2,3].sort((a,b)=>at(...q.leg[a][0])[3]-at(...q.leg[b][0])[3]),mid=ord.map(i=>i);
 const wool=(P,col,kk=.6)=>{celU(P.map(p=>balls([p])),col,kk);if(R>2.6)for(const p of P)line([[p[0]-p[2]*.5,p[1]-p[2]*.1],[p[0]-p[2]*.1,p[1]+p[2]*.42],[p[0]+p[2]*.45,p[1]+p[2]*.15]],sh(col),1)};
 const hair=(P,col,lines=1)=>{cel(spl(P),col,.3);if(R>3&&lines){const n=P.length>>1;for(let i=1;i<n;i++){const a=P[i],b=P[P.length-1-i];line([[a[0]*.8+b[0]*.2,a[1]*.8+b[1]*.2],[a[0]*.3+b[0]*.7,a[1]*.3+b[1]*.7]],hi(col),.7)}}};
 const tail=()=>{const y0=-L*.5,sw=q.tf||0;if(kd==='horse'){const u=q.run?1.1+.14*sw:.24+.16*abs(sw),A=at(0,y0,B+2.6),M=at(sw*.4,y0-1.6-sin(u)*4,B+2-cos(u)*3.4),E2=at(sw*1.4,y0-2-sin(u)*8.5,B-cos(u)*7.6),n=[-(E2[1]-A[1]),E2[0]-A[0]],l2=hyp(...n)||1,ux=n[0]/l2*s,uy=n[1]/l2*s;hair([[A[0]+ux*.7,A[1]+uy*.7],[M[0]+ux*1.35,M[1]+uy*1.35],[E2[0]+ux*.7,E2[1]+uy*.7],[E2[0],E2[1]],[E2[0]-ux*.6,E2[1]-uy*.6],[M[0]-ux*1.25,M[1]-uy*1.25],[A[0]-ux*.7,A[1]-uy*.7]],mn)}
  else if(kd==='wolf'){const u=q.run?1.3:.75,A=at(0,y0+.4,B+1.2),M=at(sw*.5,y0-3*sin(u),B+1.2-3*cos(u)),E2=at(sw*1.2,y0-7.4*sin(u),B+.6-7*cos(u));cel(balls([[A[0],A[1],.8*s],[M[0],M[1],1.35*s]]),c,.3);cel(limb(A,M,E2,.8*s,1.5*s,.35*s),c,.4)}
  else if(kd==='cow'||kd==='camel'){const A=at(0,y0,B+2.4),M=at(sw*.5,y0-1.2,B-1.6),E2=at(sw*.9,y0-1.2,B-5.4);g.strokeStyle=ln(c);g.lineWidth=.95*s;g.beginPath();g.moveTo(A[0],A[1]);g.quadraticCurveTo(M[0],M[1]-2*s,M[0],M[1]);g.lineTo(E2[0],E2[1]);g.stroke();g.strokeStyle=c;g.lineWidth=.95*s-LW*1.7;if(g.lineWidth>0)g.stroke();cel(balls([[E2[0],E2[1],.75*s],[E2[0]+.2*s,E2[1]+1.3*s,.5*s]]),mn,.2)}
  else{const A=at(0,-L*.56,B-.2,1.5);wool([A,[A[0],A[1]+1.1*s,1.1*s]],c,.3)}};
 /* ---- forms of the body ---- */
 const r0=W2*.56,bd=kd==='horse'?[at(0,L*.33,B+.3,r0),at(0,0,B-.1,r0*.97),at(0,-L*.33,B+.6,r0*1.04)]:kd==='camel'?[at(0,L*.36,B+.2,r0*1.02),at(0,0,B+.2,r0*1.08),at(0,-L*.34,B+.4,r0)]:kd==='cow'?[at(0,L*.34,B+.5,r0*1.1),at(0,-.5,B-.1,r0*1.24),at(0,-L*.36,B+.7,r0*1.12)]:kd==='wolf'?[at(0,L*.32,B,2.5),at(0,-.5,B-.2,2.05),at(0,-L*.36,B-.1,2.2)]:[at(0,L*.34,B+.3,3.5),at(0,0,B+.3,3.9),at(0,-L*.34,B+.3,3.6)];
 const thigh=ord.slice(1).filter(i=>i>1).map(i=>{const[h,kn]=q.leg[i],a=at(...h),b=at(...kn);return balls([[a[0],a[1],r0*.72*s],[a[0]+(b[0]-a[0])*.6,a[1]+(b[1]-a[1])*.6,r0*.42*s]])});
 /* ---- neck and head of a horse ---- */
 const n=q.nod,H={};
 if(kd==='horse'){const gz=q.graze||0,y1=L*.42+4.2+2.4*gz+(q.run?1.2:0),z1=B+9.6+n*3-14.6*gz-(q.run?1.6:0);H.nk=[at(0,L*.36,B+1.2,3.1),at(0,L*.42+1.6+2.2*gz,B+5-7.4*gz,2.15),at(0,y1,z1,1.62)];H.po=at(0,y1-.3,z1+.5,1.7);H.mz=at(0,y1+5.3,z1-3.4-n,1.02);H.ck=at(0,y1+1.5,z1-.5,1.66);H.y1=y1;H.z1=z1}
 if(kd==='camel'){const m=n*2,y2=L*.46+6.4,z2=B+9.6+m;H.nk=[at(0,L*.40,B+.8,2.7),at(0,L*.46+3.8,B-.6,2.2),at(0,L*.46+6.2,B+2.6+m*.4,1.8),at(0,y2+.3,z2-1,1.45)];H.po=at(0,y2,z2+.3,1.6);H.mz=at(0,y2+4.9,z2-1.3,1.2);H.ck=at(0,y2+2,z2-.3,1.5);H.y1=y2;H.z1=z2}
 if(kd==='cow'){const d=q.graze*3.4;H.nk=[at(0,L*.38,B+1.6,3.2),at(0,L*.5+1.8,B+2.2-d*.6,2.3)];H.po=at(0,L*.5+3.6,B+2.9-d,2);H.mz=at(0,L*.5+7.6,B+.2-d,1.55);H.ck=at(0,L*.5+5.2,B+1.6-d,1.8);H.y1=L*.5+3.6;H.z1=B+2.9-d}
 if(kd==='wolf'){H.nk=[at(0,L*.34,B+1,2.3),at(0,L*.42+2.4,B+3.4,2)];H.po=at(0,L*.42+3.8,B+4.9,2);H.mz=at(0,L*.42+8.1,B+3.5,.82);H.ck=at(0,L*.42+5.6,B+4.1,1.3);H.y1=L*.42+3.8;H.z1=B+4.9}
 if(kd==='sheep'){const d=q.graze*3.2;H.nk=[at(0,L*.42,B+2,2),at(0,L*.5+.4,B+2.6-d*.7,1.7)];H.po=at(0,L*.5+1.4,B+3.1-d,1.55);H.mz=at(0,L*.5+4.5,B+1-d*1.2,.95);H.ck=at(0,L*.5+2.8,B+2.2-d,1.3);H.y1=L*.5+1.4;H.z1=B+3.1-d}
 const neckF=()=>{const o=[];for(let i=0;i+1<H.nk.length;i++)o.push(balls([H.nk[i],H.nk[i+1]]));return o},headF=()=>balls([H.po,H.ck,H.mz]);
 const ears=()=>{const e=kd==='horse'?[1,1.9,.5]:kd==='camel'?[1.1,1.1,.5]:kd==='wolf'?[1.25,2,.85]:kd==='cow'?[2.4,-.2,.75]:[1.9,-.5,.6];for(const m of cr>0?[-near,near]:[-near,near]){const A=at(m*(kd==='cow'||kd==='sheep'?1.1:.85),H.y1-.5,H.z1+(kd==='cow'||kd==='sheep'?.9:1.4)),T2=at(m*e[0]*(kd==='cow'||kd==='sheep'?1.15:1),H.y1-.5,H.z1+1.4+e[1]),dx=T2[0]-A[0],dy=T2[1]-A[1],l2=hyp(dx,dy)||1,nx=-dy/l2*e[2]*s,ny=dx/l2*e[2]*s;cel(spl([[A[0]+nx,A[1]+ny],[A[0]+dx*.6+nx*.9,A[1]+dy*.6+ny*.9],[T2[0],T2[1],1],[A[0]+dx*.6-nx*.9,A[1]+dy*.6-ny*.9],[A[0]-nx,A[1]-ny]]),kd==='sheep'?(k.face||'#2a2320'):c,.12)}};
 const eyes=()=>{for(const m of[-1,1]){const y=kd==='wolf'?H.y1+1.9:kd==='sheep'?H.y1+1:H.y1+1.7,z=H.z1+(kd==='cow'?.2:kd==='sheep'?.1:.35),x=m*(kd==='wolf'?1:1.3),vis=x*sr+cr*(kd==='wolf'?.9:.35);if(vis<.15)continue;const p=at(x,y,z);if(R<2.2){g.fillStyle='#120c0a';g.fillRect(p[0]-.3*s,p[1]-.3*s,.6*s,.6*s);continue}if(kd==='wolf'){dot(p[0],p[1],.42*s,.3*s,k.eye?'#e0b84a':'#ffd23a',R>5?1:0);dot(p[0],p[1],.17*s,.22*s,'#140c08')}else{dot(p[0],p[1],.46*s,.42*s,'#1a100c');if(R>3.4)dot(p[0]-.14*s,p[1]-.16*s,.13*s,.13*s,'#ffffff')}}};
 const muzzle=()=>{const M=H.mz;if(kd==='horse'){const d=mixc(c,'#241814',.55);g.save();g.clip(headF());g.fillStyle=d;g.beginPath();g.ellipse(M[0]+(M[0]-H.po[0])*.10,M[1]+(M[1]-H.po[1])*.10,M[2]*1.05,M[2]*1.0,0,0,7);g.fill();if(k.blaze){const a=at(0,H.y1+1.3,H.z1+1.5),b=at(0,H.y1+5.4,H.z1-2.1);g.strokeStyle='#f6f1e8';g.lineWidth=.8*s;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}g.restore();if(R>3)for(const m of[-1,1])if(m*sr+cr*.8>.1){const p=at(m*.62,H.y1+5.9,H.z1-3.3-n);dot(p[0],p[1],.2*s,.24*s,'#120b09')}}
  else if(kd==='cow'){cel(balls([[M[0],M[1],1.35*s],[M[0]+(M[0]-H.po[0])*.08,M[1]+(M[1]-H.po[1])*.08,1.25*s]]),'#e8c0a8',.25);if(R>3)for(const m of[-1,1])if(m*sr+cr*.8>.05){const p=at(m*.7,H.y1+4.9,H.z1-2.4);dot(p[0],p[1],.22*s,.26*s,'#6a3a30')}}
  else if(kd==='wolf'){const p=at(0,H.y1+4.9,H.z1-1.1);dot(p[0],p[1],.5*s,.42*s,'#14100f');if(R>3){const a=at(near*.5,H.y1+3.9,H.z1-1.9),b=at(near*.9,H.y1+1.9,H.z1-1.9);line([p,a,b],ln(c),.9)}}
  else if(R>3){for(const m of[-1,1])if(m*sr+cr*.8>.05){const p=at(m*.42,H.y1+3.6,H.z1-2.1);dot(p[0],p[1],.14*s,.18*s,'#0c0806')}if(kd==='camel'){const a=at(near*.9,H.y1+5.2,H.z1-1.8),b=at(near*1.1,H.y1+3.2,H.z1-1.9);line([a,b],ln(c),1)}}};
 const mane=()=>{if(kd==='horse'){const P2=[],Q=[];for(let i=0;i<=5;i++){const u=i/5,y=L*.30+(H.y1-L*.30)*u,z=B+4.2+(H.z1+2.2-B-4.2)*u,w=q.run?[.5,.2,-.4,-.1][(floor(t*12+.01)+i)%4]:(q.nod||0)*.5;P2.push(at(w*.4,y-1.1+.4*u,z+.5));Q.unshift(at(near*(1.5+w),y-.4+.5*u,z-3.2+.8*u))}hair([...P2,...Q],mn);if(cr>.1){const a=at(0,H.y1+.2,H.z1+2),b=at(0,H.y1+1.9,H.z1+.3);cel(spl([[a[0]-.8*s,a[1]],[a[0]+.8*s,a[1]],[b[0]+.3*s,b[1]],[b[0]-.3*s,b[1]]]),mn,.1)}}
  if(kd==='camel'){const A=H.nk;wool([[A[0][0],A[0][1]+1.4*s,1.5*s],[A[1][0],A[1][1]+1.5*s,1.35*s],[A[2][0],A[2][1]+1*s,1.15*s]].map(p=>p),mn,.3);const a=H.po;wool([[a[0],a[1]-1.3*s,1.1*s],[a[0]-.7*s*cr,a[1]-1*s,.85*s]],mn,.2)}
  if(kd==='wolf'){const a=H.nk[0],b=H.nk[1];if(R>2)for(let i=0;i<4;i++){const u=i/3,x=a[0]+(b[0]-a[0])*u,y=a[1]+(b[1]-a[1])*u;line([[x-.9*s,y+.2*s],[x-.2*s,y+1.1*s],[x+.5*s,y+.3*s]],sh(c),1)}}};
 const headAll=()=>{ears();cel(headF(),kd==='sheep'?(k.face||'#2a2320'):c,.35);if(kd==='wolf'){g.save();g.clip(headF());g.fillStyle=mixc(c,'#f4f0ea',.6);g.beginPath();g.ellipse(H.mz[0],H.mz[1]+.5*s,2*s,1*s,0,0,7);g.fill();g.restore()}muzzle();eyes();if(kd==='cow'){for(const m of[-1,1]){const a=at(m*1.2,H.y1-.2,H.z1+1.4),b=at(m*2.9,H.y1+.4,H.z1+2.2),e=at(m*3,H.y1+.8,H.z1+4.2);cel(limb(a,b,e,.55*s,.45*s,.12*s),'#f0e6d0',.15)}}
  if(kd==='sheep'&&k.horn!==0&&(k.horn||q.n%3===0))for(const m of[-near,near]){const o=at(m*1.3,H.y1-.3,H.z1+.9);g.lineWidth=.9*s;for(const[col,w]of[[ln('#d8c49a'),.95*s],['#d8c49a',.95*s-LW*1.8]]){g.strokeStyle=col;g.lineWidth=max(.1,w);g.beginPath();g.moveTo(o[0],o[1]);g.bezierCurveTo(o[0]+m*1*s,o[1]-1.8*s,o[0]+m*3*s,o[1]-.6*s,o[0]+m*2.2*s,o[1]+1.2*s);g.stroke()}}
  if(kd==='sheep')wool([[H.po[0],H.po[1]-.9*s,1.15*s]],c,.2);
  if((k.saddle||k.rein)&&kd==='horse'&&R>1.7){const b='#5a2f1a',a=at(near*1.5,H.y1+.6,H.z1+.6),d=at(near*1.25,H.y1+3.7,H.z1-2.1),e=at(-near*.2,H.y1+4.1,H.z1-.9),f=at(-near*.1,H.y1+.9,H.z1+1.8);line([f,a,d],b,1.5);line([e,d,at(near*.4,H.y1+3.6,H.z1-3)],b,1.5);dot(d[0],d[1],.28*s,.28*s,G0);if(k.saddle){const h=at(near*.9,4.4,B+6.4);line([d,[(d[0]+h[0])/2,(d[1]+h[1])/2+.9*s],h],b,1.2)}}};
 /* ---- humps, patches, saddle ---- */
 const top=()=>{
  if(kd==='camel')for(const m of cr>0?[-1,1]:[1,-1]){const a=at(0,m*3.9,B+3,2.6),b=at(0,m*3.9-.2,B+7.3,1.15);cel(balls([a,[a[0],a[1]-2.2*s,2.15*s],b]),c,.5);wool([[b[0],b[1]-.1*s,1.35*s],[b[0]-.9*s,b[1]+.9*s,1*s],[b[0]+.9*s,b[1]+.9*s,1*s]],mn,.2)}
  if(k.saddle){const y=kd==='camel'?1.7:3.4,zz=kd==='camel'?B+4.2:B+r0*.98,P2=[];for(const[u,v]of[[-1,-1],[-1,1],[1,1],[1,-1]])P2.push(at(u*r0*.55,v*y,zz+.3),at(u*r0*1.03,v*y,B+.4),at(u*r0*.98,v*y*.94,B-2.6));const hl=hull(P2.map(p=>[p[0],p[1]])),o=ply(hl);cel(o,k.saddle,.5);
   if(R>1.8){const f=[at(near*r0*1.02,-y*.86,B-1.9),at(near*r0*1.02,y*.86,B-1.9)],e=[at(near*r0*1.04,-y*.86,B+1.6),at(near*r0*1.04,y*.86,B+1.6)];if(side>.2){line([e[0],f[0],f[1],e[1]].map(p=>[p[0],p[1],1]),G0,1.8);const m=at(near*r0*1.03,0,B-.2);orn(m[0],m[1],1.25*s*(.35+.65*side),G0)}}
   if(kd==='horse'){const a=at(0,2.9,zz+1.9,.9),b=at(0,-2.9,zz+1.6,1),m=at(0,0,zz+.5,1.5);cel(balls([a,[a[0],a[1]+1.2*s,.9*s]]),'#8a4a22',.2);cel(balls([b,[b[0],b[1]+1*s,1.1*s]]),'#8a4a22',.2);cel(balls([m,[(a[0]+m[0])/2,(a[1]+m[1])/2+.9*s,1.1*s],[(b[0]+m[0])/2,(b[1]+m[1])/2+.9*s,1.1*s]]),'#7a2a24',.3)}}
  if(kd==='cow'&&R>1.4){g.save();const o=new Path2D();for(const f of[balls(bd)])o.addPath(f);g.clip(o);for(const[x,y,z,w,h]of[[near*2,-2.4,B+1.6,3.2,2.4],[near*2,4.2,B-.4,2.2,2.6],[near*1.4,-6,B+2.2,2,2]]){const p=at(x,y,z);flat([[p[0]-w*s,p[1]],[p[0]-w*.3*s,p[1]-h*s],[p[0]+w*.8*s,p[1]-h*.7*s],[p[0]+w*s,p[1]+h*.3*s],[p[0]+w*.1*s,p[1]+h*s]],k.patch||'#f6f0e6')}g.restore()}};
 const wings=(m)=>{for(let i=4;i>=0;i--){const a=at(m*(2.6),2.6-i*.6,B+4+i*.5),u=[.3,.36,.44,.36][floor(t*6+.01)%4]+i*.17,len=(9.5+i*1.5)*s,dx=(cr*m*.35-sr*.9*(1))*cos(u),e=[a[0]+dx*len-sr*i*.5*s,a[1]-sin(u)*len*1.05-1.5*s],nx=-(e[1]-a[1])/len*1.5*s,ny=(e[0]-a[0])/len*1.5*s;cel(spl([[a[0]+nx*.5,a[1]+ny*.5],[(a[0]+e[0])/2+nx,(a[1]+e[1])/2+ny],[e[0],e[1],1],[(a[0]+e[0])/2-nx*.7,(a[1]+e[1])/2-ny*.7],[a[0]-nx*.5,a[1]-ny*.5]]),i%2?'#fff2c0':'#f2c95a',.3)}};
 /* ---- put together, from far to near ---- */
 const far=mid.slice(0,2),nr=mid.slice(2);
 /* only what stands before the rider: chest, neck and head of an animal that looks at us */
 if(q.part){if(cr>.86)for(const i of mid.filter(i=>i<2))leg(i,0);celU(cr>.86?[balls([bd[0],[bd[0][0],bd[0][1]+.6*s,bd[0][2]*.9]]),...neckF()]:neckF(),c,.9);mane();headAll();return 0}
 if(k.wing)wings(-near);
 for(const i of far)leg(i,1);
 if(front)tail();else if(H.nk){if(kd!=='sheep'){celU([...neckF()],c,.5)}headAll();if(kd==='camel'||kd==='wolf')mane()}
 for(const i of nr)leg(i,0);
 if(kd==='sheep'){const P2=[];for(const[x,y,z,r]of[[0,-L*.42,B+.6,2.3],[0,-L*.3,B+2.6,2.2],[0,-L*.3,B-1.4,2.2],[0,0,B+3.1,2.4],[0,0,B-1.9,2.4],[0,L*.3,B+2.8,2.3],[0,L*.3,B-1.5,2.2],[0,L*.46,B+.6,2.3],[near*2,-L*.18,B+.4,2.6],[near*2,L*.18,B+.4,2.6],[0,-L*.14,B+.4,2.8],[0,L*.14,B+.4,2.8]])P2.push(at(x,y,z,r));wool(P2,c,.7);tailSheep()}
 else{const f=[balls(bd),...thigh];if(front&&H.nk)f.push(...neckF());else if(H.nk)f.push(balls([H.nk[0],[bd[0][0],bd[0][1],bd[0][2]*.8]]));
  if(kd==='cow'&&k.udder!==0){const p=at(near*.6,-L*.26,B-r0*1.2,1.5);cel(balls([p,[p[0],p[1]+.5*s,1.1*s]]),'#f0c0b0',.2)}
  celU(f,c,.9);if(R>2.4&&side>.3){/* shoulder and haunch */const a=at(near*r0*.9,L*.24,B+1.6),b=at(near*r0*.9,L*.20,B-2),d=at(near*r0*.9,-L*.20,B+1.4),e=at(near*r0*.9,-L*.2,B-2.4);line([a,[(a[0]+b[0])/2-.6*s*sr,(a[1]+b[1])/2],b],sh(c),1.4);line([d,[(d[0]+e[0])/2+.7*s*sr,(d[1]+e[1])/2],e],sh(c),1.4)}
  if(k.dap&&R>2)for(let i=0;i<9;i++){const p=at(near*r0*.9,-L*.42+i*1.3,B+1.6-(i*7%4)*.9);if(side>.25)dot(p[0],p[1],.34*s,.3*s,hi(c))}}
 top();if(kd==='horse')mane();
 if(!front)tail();
 if(front&&H.nk){if(kd==='sheep')void 0;if(kd==='camel'||kd==='wolf')mane();headAll()}
 if(k.wing)wings(near);
 function tailSheep(){if(!front){const a=at(0,-L*.54,B+.6,1.5),b=at(0,-L*.56,B-1.6,1.25);wool([a,b],c,.3)}}
 return H.po?[H.po[0],H.po[1]-3*s]:[0,-(B+8)*s]}
