/* ======================= state ======================= */
let ST={seen:{},quiz:{},rel:{},q2:{},met:{},best:{}};
try{const s=JSON.parse(localStorage.getItem('sh796')||'null');if(s&&s.seen)ST={seen:s.seen||{},quiz:s.quiz||{},rel:s.rel||{},q2:s.q2||{},met:s.met||{},best:s.best||{}}}catch(e){}
const save=()=>{try{localStorage.setItem('sh796',JSON.stringify(ST))}catch(e){}};
const NS=()=>S.length,nSeen=()=>S.filter(s=>ST.seen[s.id]).length,nRel=()=>RELICS.filter(r=>ST.rel[r.id]).length,nQ=()=>S.filter(s=>ST.quiz[s.id]).length+S.filter(s=>ST.q2[s.id]).length;
function counters(){document.getElementById('cs').textContent=nSeen();document.getElementById('cr').textContent=nRel()}
