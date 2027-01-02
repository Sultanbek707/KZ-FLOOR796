/* runs inside the page in place of start.js: looks for a free place for every thing of the plan */
LOADED();{const OUT={},LOG=[];let sd=7;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
 DYN=false;leave();
 for(const id of RIDS){const o=ROOM[id],w=o.w,d=o.d,plan=DPLAN[id];if(!BUILD[id]||DRL.some(r=>r.id===id))continue;const gw=Math.ceil(w),gd=Math.ceil(d),G=new Uint8Array(gw*gd);
  const mark=(x0,y0,x1,y1)=>{for(let y=Math.max(0,floor(y0));y<Math.min(gd,y1);y++)for(let x=Math.max(0,floor(x0));x<Math.min(gw,x1);x++)G[y*gw+x]=1};
  SA.length=SM.length=DEC.length=GLZ.length=0;enter(id);const T0=[];const th0=THLOG.length;BUILD[id](w,d);
  for(const q of THLOG.slice(th0)){const r=TH[q[0]].w*.3*q[3];mark(q[1]-r,q[2]-r,q[1]+r,q[2]+r);T0.push([q[1],q[2],TH[q[0]].w,TH[q[0]].h*q[3]])}
  const bx=(A,st)=>{for(let i=0;i<A.length;i+=st){const x=A[i]-o.x,y=A[i+1]-o.y,z=A[i+2],c=abs(cos(A[i+3])),s=abs(sin(A[i+3])),a=(A[i+4]*c+A[i+5]*s)/2,b=(A[i+4]*s+A[i+5]*c)/2,h=A[i+6]/2;const wat=floor(A[i+11])===WATER;if((z+h<.7&&!wat)||z-h>26||a*2>w*.96&&b*2>d*.9)continue;mark(x-a,y-b,x+a,y+b)}};bx(SA,12);bx(SM,16);
  /* where people and animals go */
  const P=[];DYN=true;VIEW=[-1e9,-1e9,1e9,1e9];for(let t=0;t<140;t+=3.1){T=t;DT=.08;dn=dm=0;BC=FC=0;CNT={};SPR.begin();HOT.length=0;DLT=[];DHA=[];try{LIVE[id]&&LIVE[id](t,w,d)}catch(e){LOG.push(id+' '+e.message);break}for(const r of FIGQ){const x=r.wx-o.x,y=r.wy-o.y,q=r.beast?9:r.seat?6.5:5;mark(x-q,y-q,x+q,y+q);P.push([x,y,r.beast?15:9])}for(let i=0;i<dn;i++){const k=i*12,h=DA[k+6]/2;if(DA[k+2]-h<16&&DA[k+2]+h>1.2)mark(DA[k]-o.x-3,DA[k+1]-o.y-3,DA[k]-o.x+3,DA[k+1]-o.y+3)}for(let i=0;i<dm;i++){const k=i*16,h=DM[k+6]/2;if(DM[k+2]-h<14&&DM[k+2]+h>1.2&&DM[k+4]>1.6)mark(DM[k]-o.x-2,DM[k+1]-o.y-2,DM[k]-o.x+2,DM[k+1]-o.y+2)}}
  DYN=false;leave();
  const U=[];const S0={};for(const p of P){const k=floor(p[0]/3)+','+floor(p[1]/3);if(!S0[k]){S0[k]=1;U.push(p)}}
  const L=[];for(const t of(plan||'').split(' ')){if(!t)continue;const m=t.match(/^(\w+?)(?:@(\w))?(?:\*(\d))?$/);if(!m||!TH[m[1]]){LOG.push('? '+id+' '+t);continue}for(let i=0;i<(m[3]||1);i++)L.push([m[1],m[2]])}
  L.sort((a,b)=>TH[b[0]].w*TH[b[0]].h-TH[a[0]].w*TH[a[0]].h);const res=[],put=[...T0];
  for(const[n,at]of L){const q=TH[n],r=q.w*.34,small=q.h<9;let best=null,bc=1e9;
   for(let k=0;k<900;k++){let x=5+r+rn()*(w-10-r*2),y=6+r+rn()*(d-12-r*2);if(at==='b')y=5.5+r*.8+rn()*(11+(k>450?14:0));if(at==='f')y=d-7-r-rn()*9;if(at==='s')x=5+r+rn()*9;if(at==='r')x=w-5-r-rn()*9;
    let c=0;const rr=r+.6;for(let yy=floor(y-rr);yy<=y+rr;yy++)for(let xx=floor(x-rr);xx<=x+rr;xx++)if(xx<0||yy<0||xx>=gw||yy>=gd||G[yy*gw+xx])c+=6;if(c>60)continue;
    /* do not hide people, do not hide behind them */
    const hid=(ax,ay,aw,ah,bx,by,bw,bh)=>{const du=abs((ax-ay)-(bx-by))*Q2,dv=((ax+ay)-(bx+by))*Q2*SE;return du<(aw+bw)*.42&&dv>0&&dv<ah?(1-du/((aw+bw)*.5)):0};
    for(const p of U){c+=hid(x,y,q.w,q.h,p[0],p[1],p[2],26)*(small?2.2:9);c+=hid(p[0],p[1],p[2],24,x,y,q.w,q.h)*2.4}
    for(const p of put){c+=hid(x,y,q.w,q.h*.8,p[0],p[1],p[2],p[3])*5+hid(p[0],p[1],p[2],p[3]*.8,x,y,q.w,q.h)*5;const e=Math.hypot(p[0]-x,p[1]-y);if(e<(q.w+p[2])*.36)c+=30;c+=Math.max(0,14-e)*.16}
    if(y>d-9&&q.h>9&&at!=='f')c+=6;c+=Math.min(x,w-x,y,(d-y)*1.2)*.07;if(c<bc){bc=c;best=[x,y]}}
   if(!best||bc>26){LOG.push('- '+id+' '+n+' '+(best?bc.toFixed(0):''));continue}const[x,y]=best.map(v=>Math.round(v*2)/2);res.push([n,x,y]);put.push([x,y,q.w,q.h]);mark(x-r,y-r,x+r,y+r)}
  OUT[id]=res.map(v=>v.join()).join(';')}
 /* streets: along the glass where no bench stands */
 const DS=[];SEAT.length=0;leave();streets();const ST=['urna','pot2','sgTea','pot3','ficus','post1','sgPlay','bike','rose','vend','pot1','sgMus','urna','posterK','pot2','toghyz','ways','pot3','sgFilm','ficus'];let k=0;
 for(const id of RIDS){const o=ROOM[id];if(DRW.BLK[id])continue;const g=o.w-34,y=o.y+o.d,B=SEAT.filter(s=>s[3]===o.st&&s[0]>o.x&&s[0]<o.x+o.w).map(s=>s[0]);const r=plate(id),pw=r[2]*6.8/r[3]+6;for(const x0 of[o.w-30,pw+11,o.w-4]){const X=o.x+x0;if(B.some(b=>abs(b-X)<16)||x0<8||x0>o.w-2)continue;if(x0===pw+11&&B.length&&B[0]-X<14)continue;if(rn()<.18)continue;const n=ST[k++%ST.length];if(ND.some(q=>Math.hypot(q.x-X,q.y-y)<20))continue;DS.push([n,Math.round(X),Math.round(y+5+TH[n].w*.12)])}}
 window.DONE=JSON.stringify({OUT,DS,LOG})}
