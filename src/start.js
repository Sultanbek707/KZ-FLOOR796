/* ======================= start ======================= */
for(const r of RELICS)r.p=RPOS[r.id];CCCP=badge(c=>{c.clearRect(0,0,128,128);F(c,800,40);c.fillStyle='#c8202a';c.save();c.translate(64,66);c.scale(.72,1.25);c.fillText('СССР',0,0);c.restore()});
try{speechSynthesis.getVoices()}catch(e){}
buildWorld();resize();fit();counters();gfxSync();sndSync();GLR.init();drawnWarm();/* first the whole yurt, then into the crowd */
let INTRO=1;{cam.x=W/2;cam.y=H/2;cam.z=minZ();clamp();const go=()=>{if(!INTRO)return;INTRO=0;if(openHash())return;{const[u,v]=iso(HX,HY,26);flyTo(u,v,Math.max(1.1,Math.min(2.2,vw/900)),3.6)}},off=()=>{INTRO=0};for(const e of['pointerdown','wheel','keydown'])addEventListener(e,off,{capture:true,once:true});reduce||location.hash.length>1?setTimeout(go,60):setTimeout(go,2200)}
addEventListener('resize',()=>{resize();thumb=-1});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{REDRAW.forEach(f=>f());TILES.forEach(f=>f());for(let i=0;i<99;i++)DIRTY.push(0);GLR.atlas();thumb=-1});
requestAnimationFrame(render);
