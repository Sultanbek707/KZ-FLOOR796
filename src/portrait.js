/* ======================= portraits =======================
   The card shows the same drawing as the world: the figure is put in front of
   the viewer, the pen draws it large and only the head and chest are framed  */
const CAST={};
function bust(cv,name,o){const c=cv.getContext('2d'),W=160,H=184,k=cv.width/W;c.setTransform(k,0,0,k,0,0);c.clearRect(0,0,W,H);
 {const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#f3e8cf');g.addColorStop(1,'#dcc79b');c.fillStyle=g;c.fillRect(0,0,W,H);c.globalAlpha=.5;for(const x of[24,136])horn(c,x,30,12,'#c39a5c');c.globalAlpha=1}
 if(DRP[name]){DRW.bustTo(c,DRP[name],W,H);c.setTransform(1,0,0,1,0,0);return}
 /* stand the person in front of the viewer, a little turned, and keep the world as it was */
 const v=[VIEW,SID,T,DT,ox,oy,PXS],n=FIGQ.length,h=HOT.length;let r;
 VIEW=[-1e9,-1e9,1e9,1e9];SID=null;T=1.9;DT=.02;ox=oy=0;PXS=12;
 try{for(let i=0;i<2;i++){FIGQ.length=n;man(0,0,-PI/4+.34,{...o,it:0,arm:0,at:0,ln:0,hp:.16,sing:0,cst:1,id:'card:'+name},'plain',name)}r=FIGQ[n]}finally{FIGQ.length=n;HOT.length=h;[VIEW,SID,T,DT,ox,oy,PXS]=v}
 if(!r)return;r.ex=0;r.it=0;r.hy=0;r.hpi=.09;r.hr=((r.l.n||name.length)%3-1)*.025;const l=r.l,hm=l.hm/.655*r.s*Math.max(l.hd[0],.94),tall=({bud:.85,kal:1.05,mur:1.15,fed:.5,ush:.5,sauk:1.5,gold:1.5,uki:1.15,bor:1,bork:.8,tym:.55,tur:.5,turb:.5,eva:.6,cosm:.4,crown:.5,crownm:.5,pap:.4,kim:.4})[l.hat]||0,q=(31-4.6*tall)/(1.87*hm),[hx,hy]=PEN.headAt(r);
 c.save();c.beginPath();c.rect(0,0,W,H);c.clip();c.translate(W/2-hx*q,(83+8*tall)-hy*q);c.scale(q,q);PEN.set(c,q*k);PEN.LW=Math.max(.1,1.5/q);
 try{PEN.bust(r)}catch(e){console.error('card '+name+' '+e.stack)}c.restore();c.setTransform(1,0,0,1,0,0)}
/* who can be met in a room; the first call looks at every room once */
let cast0=0;const castOf=id=>{if(!cast0){cast0=1;const v=VIEW,z=PXS;VIEW=[-1e9,-1e9,1e9,1e9];live(T,0);VIEW=v;PXS=z}return Object.entries(CAST[id]||{})};
