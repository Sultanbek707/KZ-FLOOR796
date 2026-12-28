/* ======================= speaking: turns, bubbles, voices ======================= */
const TK={},CHATS={};let talkOn=1,sylT=0;const RATE=26;
const lineOf=(spk,name,text,want)=>Object.assign(spk,{on:true,name,text,t:0,rev:text.length/RATE,dur:1.5+text.length*.062,key:undefined,want,x:undefined,fr:-9,tl:true});
function chatStart(a,b){const kid=a.kid&&b.kid,L=AP(kid?KIDS:SMALL),c={a,b,L,i:-1,w:.6};CHATS[a.pid]=c;SPK[a.pid]={on:false,want:0}}
function pokeAgent(i){const a=AG[i];if(!a||SPK["~k"+i])return;if(a.pid){const q=a.pid;delete CHATS[q];delete SPK[q];for(const b of AG)if(b.pid===q)b.pid=null}if(a.mate){const b=a.mate;b.mate=null;aim(b)}a.mate=null;a.go='pass';a.m='idle';a.sp=0;a.poke=3.4;a.tm=3.6;a.fy=a.yaw;const p='~k'+i;SPK[p]=lineOf({},a.nm,AP(a.kid?POKEK:a.nm==='Әже'||a.nm==='Ата'?POKEO:POKE),'~#a'+i);CHATS[p]={poke:1}}
/* move every conversation forward */
function speech(dt){
 const adv=s=>{if(!s.on)return false;s.t+=dt;s.tl=s.t<s.rev;if(s.t>s.dur){s.on=false;return false}return true};
 for(const id in D){let s=SPK[id];if(!s){s=SPK[id]={on:false};TK[id]={i:-1,w:.4+Math.random()*2.5}}const k=TK[id];if(!seenRoom(id)){s.on=false;k.i=-1;k.w=.4+Math.random()*1.5;continue}if(adv(s))continue;k.w-=dt;if(k.w>0)continue;k.i++;if(k.i>=D[id].length){k.i=-1;k.w=3.5+Math.random()*4;continue}const[n,tx]=D[id][k.i];lineOf(s,n,tx);k.w=.55}
 for(const p in CHATS){const c=CHATS[p],s=SPK[p];if(c.poke){if(!adv(s)){delete CHATS[p];delete SPK[p]}continue}if(adv(s))continue;c.w-=dt;if(c.w>0)continue;c.i++;if(c.i>=c.L.length||c.a.mate!==c.b){delete CHATS[p];delete SPK[p];continue}const w=c.i%2?c.b:c.a;lineOf(s,w.nm,c.L[c.i],'~#a'+w.i);c.w=.5}
}
/* small marks over speakers when the bubbles are not readable */
function sayMarks(){if(!talkOn||cam.z>=BZ())return;for(const p in SPK){const s=SPK[p];if(!s.on||s.x===undefined||T-s.fr>.3)continue;const g=sgrp(s.x,s.y,s.z+4,-PI/4);g(0,0,0,8.4,1.6,5.4,'#ffffff',0,.35,4,4);g(-2,0,-3,2,1.4,2.4,'#ffffff',0,.35,2,2,.6);for(let i=0;i<3;i++)if((floor(T*4)+i)%4)g(-2.2+i*2.2,1,0,1.1,.8,1.1,'#28324c')}}
const BZ=()=>vw>700?1.55:2.1;
const BUB=[];for(let i=0;i<6;i++){const d=document.createElement('div');d.className='bub';d.hidden=true;d.innerHTML='<b></b><span></span><i></i>';document.body.appendChild(d);BUB.push({d,b:d.firstChild,s:d.children[1],g:d.children[2],txt:'',n:-1,w:0,h:0})}
function bubbles(now){
 const L=[],mx=vw>700?5:2,ok=talkOn&&cam.z>=BZ();if(ok)for(const p in SPK){const s=SPK[p];if(!s.on||s.u===undefined||T-s.fr>.25)continue;const[x,y]=toS(s.u,s.v);if(x<30||x>vw-30||y<70||y>vh+20)continue;L.push({s,x,y,q:Math.hypot(x-vw/2,y-vh/2)-(p[1]==='k'?1e4:0)})}
 L.sort((a,b)=>a.q-b.q);L.length=Math.min(L.length,mx);const used=new Set();
 for(const l of L){let b=BUB.find(b=>b.own===l.s&&!used.has(b));if(!b)b=BUB.find(b=>!used.has(b)&&!L.some(o=>o.s===b.own));if(!b)continue;used.add(b);l.b=b;if(b.own!==l.s||b.txt!==l.s.text){b.own=l.s;b.txt=l.s.text;b.b.textContent=l.s.name;b.s.textContent='';b.g.textContent=b.txt;b.n=0;b.d.hidden=false;b.w=b.d.offsetWidth;b.h=b.d.offsetHeight}
  const n=Math.min(b.txt.length,l.s.t*RATE|0);if(n!==b.n){b.n=n;b.s.textContent=b.txt.slice(0,n);b.g.textContent=b.txt.slice(n)}}
 for(const b of BUB)if(!used.has(b)&&!b.d.hidden){b.d.hidden=true;b.own=null}
 /* keep bubbles from covering each other */
 const R=[];L.sort((a,b)=>b.y-a.y);for(const l of L){const b=l.b;if(!b)continue;let x=Math.max(8,Math.min(vw-b.w-8,l.x-b.w/2)),y=l.y-b.h-8;for(const r of R)if(x<r[0]+r[2]+6&&x+b.w+6>r[0]&&y<r[1]+r[3]+6&&y+b.h+6>r[1])y=r[1]-b.h-8;y=Math.max(62,y);R.push([x,y,b.w,b.h]);b.d.style.transform=`translate(${x|0}px,${y|0}px)`;b.d.style.setProperty('--t',Math.max(12,Math.min(b.w-12,l.x-x))+'px');b.d.style.opacity=Math.min(1,l.s.t*7,(l.s.dur-l.s.t)*5)}
 /* soft syllables of the nearest speaker */
 if(L.length&&now-sylT>118){let q=null;for(const l of L)if(l.s.tl&&(!q||l.q<q.q))q=l;if(q){sylT=now+Math.random()*40;const c=q.s.text[q.s.t*RATE|0];if(c&&c!==' '&&c!=='.')syllable(q.s.hz||140,Math.max(-.7,Math.min(.7,(q.x-vw/2)/vw*1.6)))}}
}
