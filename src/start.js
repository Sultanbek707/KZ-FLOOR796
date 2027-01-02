/*@start*/
/* ======================= start ======================= */
for(const r of RELICS)r.p=RPOS[r.id];
try{speechSynthesis.getVoices()}catch(e){}
buildWorld();resize();fit();counters();gfxSync();sndSync();GLR.init();drawnWarm();/* first the whole yurt, then into the crowd */
let INTRO=1,opened;{cam.x=W/2;cam.y=H/2;cam.z=minZ();clamp();const go=()=>{if(!INTRO)return;INTRO=0;if(openHash())return;{const[u,v]=iso(HX,HY,26);flyTo(u,v,Math.max(1.5,Math.min(3.1,vw/620)),3.6)}},off=()=>{INTRO=0};opened=()=>{LOADED();for(const e of['pointerdown','wheel','keydown'])addEventListener(e,off,{capture:true,once:true});reduce||location.hash.length>1?setTimeout(go,60):setTimeout(go,2400)}}
addEventListener('resize',()=>{resize();thumb=-1});
requestAnimationFrame(render);if(/dbg/.test(location.search))window.DBG={look:(id,m=1.04)=>{const[x,y,w,h]=sceneRect(id);fly=null;INTRO=0;cam.x=x+w/2;cam.y=y+h/2;cam.z=Math.min(vw/(w*m),vh/(h*m))},RIDS,SHF,ay:()=>ay,SPR,cam,GFX,GLR,man,PEN,FIGQ,FST};
