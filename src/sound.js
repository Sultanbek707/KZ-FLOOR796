/* ======================= sound =======================
   Plucked strings are simulated (Karplus-Strong), the bowed qobyz, flute, jaw harp, drums and pads are synthesized.
   Seven original pieces follow the part of the floor that is in view.                                   */
const SND={on:1,mus:.75,amb:.6,voice:.55};try{Object.assign(SND,JSON.parse(localStorage.getItem('sh796-snd')||'{}'))}catch(e){}
const sndSave=()=>{try{localStorage.setItem('sh796-snd',JSON.stringify(SND))}catch(e){}};
let AC=null,MX=null;const mtof=m=>440*Math.pow(2,(m-69)/12);
let sr2=12345;const nz=()=>(sr2=(sr2*16807)%2147483647)/1073741823.5-1;
const mkbuf=(ctx,len,ch,fn)=>{const b=ctx.createBuffer(ch,len,ctx.sampleRate);for(let c=0;c<ch;c++)fn(b.getChannelData(c),c);return b};
function mixer(ctx){const g=v=>{const n=ctx.createGain();n.gain.value=v;return n},cp=ctx.createDynamicsCompressor();cp.threshold.value=-14;cp.ratio.value=3;cp.attack.value=.004;cp.release.value=.2;const out=g(.9);cp.connect(out).connect(ctx.destination);
  const SR=ctx.sampleRate,rv=ctx.createConvolver();rv.buffer=mkbuf(ctx,SR*2.6|0,2,d=>{let l=0;for(let i=0;i<d.length;i++){const t=i/SR;l+=(nz()-l)*(.55-.18*t);d[i]=l*Math.exp(-t*2.3)*(i<SR*.012?i/(SR*.012):1)*.5}});
  const mus=g(1),fx=g(1),amb=g(1),wet=g(.34),send=g(1);mus.connect(cp);fx.connect(cp);amb.connect(cp);send.connect(rv).connect(wet).connect(mus);
  /* wooden body of the dombra */
  const body=g(1),hp=ctx.createBiquadFilter();hp.type='highpass';hp.frequency.value=85;let n=hp;for(const[f,q,a]of[[215,1.6,5],[430,2,3.5],[2600,.8,2.5]]){const p=ctx.createBiquadFilter();p.type='peaking';p.frequency.value=f;p.Q.value=q;p.gain.value=a;n.connect(p);n=p}body.connect(hp);n.connect(mus);const bs=g(.42);n.connect(bs).connect(send);
  const noise=mkbuf(ctx,SR*2,1,d=>{for(let i=0;i<d.length;i++)d[i]=nz()});
  return{ctx,mus,fx,amb,send,body,noise,ks:{},g}}
/* one plucked string */
function string(M,m,br,dec){const k=m+'|'+br+'|'+dec;if(M.ks[k])return M.ks[k];const SR=M.ctx.sampleRate,f=mtof(m),D=SR/f-.5,N=Math.floor(D),fr=D-N,C=(1-fr)/(1+fr),len=SR*Math.min(2.6,dec*2.2)|0,line=new Float32Array(N);let lp=0;for(let i=0;i<N;i++){lp+=(nz()-lp)*br;line[i]=lp}const pk=Math.max(1,N*.17|0),ex=line.slice();for(let i=0;i<N;i++)line[i]=ex[i]-ex[(i-pk+N)%N]*.9;let mx=0;for(const v of line)mx=Math.max(mx,abs(v));
  const damp=Math.pow(.001,1/(f*dec));return M.ks[k]=mkbuf(M.ctx,len,1,d=>{let p=0,last=0,ax=0,ay=0;for(let i=0;i<len;i++){const x=line[p]/mx;d[i]=x*Math.min(1,(len-i)/(SR*.05));const a=(x+last)*.5*damp;last=x;const y=C*a+ax-C*ay;ax=a;ay=y;line[p]=y*mx;p=(p+1)%N}})}
const env=(M,t,a,v,d,to)=>{const g=M.ctx.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setValueAtTime(v,t+a+Math.max(0,d-a));g.gain.exponentialRampToValueAtTime(.0001,t+Math.max(a,d)+to);return g};
const out=(M,n,pan,snd,dst)=>{const p=M.ctx.createStereoPanner?M.ctx.createStereoPanner():M.ctx.createGain();if(p.pan)p.pan.value=pan;n.connect(p);p.connect(dst||M.mus);if(snd){const s=M.g(snd);p.connect(s).connect(M.send)}};
const buf=(M,b,t,v,rate=1)=>{const s=M.ctx.createBufferSource(),g=M.ctx.createGain();s.buffer=b;s.playbackRate.value=rate;g.gain.value=v;s.connect(g);s.start(t);return g};
const INS={
 dombra(M,m,t,d,v,p){const g=buf(M,string(M,m,.62,m>66?.75:1.15),t,v*.62,1+nz()*.0012),n=M.ctx.createStereoPanner?M.ctx.createStereoPanner():M.ctx.createGain();if(n.pan)n.pan.value=p;g.connect(n).connect(M.body)},
 oud(M,m,t,d,v,p){const g=buf(M,string(M,m,.3,1.3),t,v*.75);out(M,g,p,.4)},
 harp(M,m,t,d,v,p){const g=buf(M,string(M,m,.42,2.2),t,v*.5);out(M,g,p,.7)},
 qobyz(M,m,t,d,v,p,pv){const c=M.ctx,f=mtof(m),g=env(M,t,Math.min(.16,d*.3),v*.16,d,.22),bp=c.createBiquadFilter(),b2=c.createBiquadFilter(),lp=c.createBiquadFilter(),lfo=c.createOscillator(),lg=c.createGain();bp.type='peaking';bp.frequency.value=520;bp.gain.value=9;bp.Q.value=1.6;b2.type='peaking';b2.frequency.value=1150;b2.gain.value=7;b2.Q.value=2.4;lp.type='lowpass';lp.frequency.value=2300;lfo.frequency.value=5.1;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f*.011,t+Math.min(.7,d*.7));lfo.connect(lg);
   for(const q of[0,1]){const o=c.createOscillator();o.type='sawtooth';o.detune.value=q?5:-5;if(pv){o.frequency.setValueAtTime(mtof(pv),t);o.frequency.exponentialRampToValueAtTime(f,t+.09)}else o.frequency.value=f;lg.connect(o.frequency);o.connect(bp);o.start(t);o.stop(t+d+.3)}
   const n=c.createBufferSource(),ng=c.createGain(),nf=c.createBiquadFilter();n.buffer=M.noise;n.loop=true;nf.type='bandpass';nf.frequency.value=f*3;nf.Q.value=3;ng.gain.value=.35;n.connect(nf).connect(ng).connect(bp);n.start(t,(t*.37)%1);n.stop(t+d+.3);bp.connect(b2).connect(lp).connect(g);lfo.start(t);lfo.stop(t+d+.3);out(M,g,p,.7)},
 flute(M,m,t,d,v,p,pv){const c=M.ctx,f=mtof(m),g=env(M,t,.07,v*.2,d,.16),lfo=c.createOscillator(),lg=c.createGain();lfo.frequency.value=4.6;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f*.009,t+Math.min(.8,d*.8));lfo.connect(lg);for(const[k,a]of[[1,1],[2,.22],[3,.09]]){const o=c.createOscillator(),q=c.createGain();o.frequency.setValueAtTime((pv?mtof(pv):f*.985)*k,t);o.frequency.exponentialRampToValueAtTime(f*k,t+.06);q.gain.value=a;lg.connect(o.frequency);o.connect(q).connect(g);o.start(t);o.stop(t+d+.25)}
   const n=c.createBufferSource(),nf=c.createBiquadFilter(),ng=c.createGain();n.buffer=M.noise;n.loop=true;nf.type='bandpass';nf.frequency.value=f*2.1;nf.Q.value=1.2;ng.gain.value=.16;n.connect(nf).connect(ng).connect(g);n.start(t,(t*.71)%1);n.stop(t+d+.25);lfo.start(t);lfo.stop(t+d+.25);out(M,g,p,.9)},
 strings(M,m,t,d,v,p){const c=M.ctx,f=mtof(m),g=env(M,t,Math.min(.35,d*.4),v*.075,d,.55),lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(700,t);lp.frequency.linearRampToValueAtTime(1900,t+Math.min(1,d*.6));for(const q of[-9,-3,4,10]){const o=c.createOscillator();o.type='sawtooth';o.frequency.value=f;o.detune.value=q;o.connect(lp);o.start(t);o.stop(t+d+.6)}lp.connect(g);out(M,g,p,.8)},
 pad(M,m,t,d,v,p){const c=M.ctx,g=env(M,t,Math.min(1.4,d*.4),v*.07,d,1.6),lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(420,t);lp.frequency.linearRampToValueAtTime(1300,t+d*.6);lp.frequency.linearRampToValueAtTime(500,t+d+1);for(const[k,q]of[[1,-7],[1,7],[2,3],[.5,0]]){const o=c.createOscillator();o.type=k===.5?'sine':'triangle';o.frequency.value=mtof(m)*k;o.detune.value=q;o.connect(lp);o.start(t);o.stop(t+d+1.7)}lp.connect(g);out(M,g,p,1)},
 bell(M,m,t,d,v,p){const c=M.ctx,f=mtof(m),g=c.createGain();g.gain.setValueAtTime(v*.11,t);g.gain.exponentialRampToValueAtTime(.0001,t+2.4);const o=c.createOscillator(),q=c.createOscillator(),qg=c.createGain();o.frequency.value=f;q.frequency.value=f*2.76;qg.gain.setValueAtTime(f*1.3,t);qg.gain.exponentialRampToValueAtTime(.01,t+.9);q.connect(qg).connect(o.frequency);o.connect(g);for(const x of[o,q]){x.start(t);x.stop(t+2.5)}out(M,g,p,1.2)},
 bass(M,m,t,d,v,p){const c=M.ctx,g=env(M,t,.012,v*.3,d*.8,.2),o=c.createOscillator(),o2=c.createOscillator(),q=c.createGain();o.frequency.value=mtof(m);o2.type='triangle';o2.frequency.value=mtof(m)*2;q.gain.value=.25;o.connect(g);o2.connect(q).connect(g);for(const x of[o,o2]){x.start(t);x.stop(t+d+.3)}out(M,g,0,0)},
 jaw(M,m,t,d,v,p){const c=M.ctx,o=c.createOscillator(),g=c.createGain(),b=c.createBiquadFilter();o.type='sawtooth';o.frequency.value=mtof(m);b.type='bandpass';b.Q.value=9;b.frequency.setValueAtTime(500+400*abs(nz()),t);b.frequency.exponentialRampToValueAtTime(1500+700*nz(),t+.12);b.frequency.exponentialRampToValueAtTime(700,t+.28);g.gain.setValueAtTime(v*.55,t);g.gain.exponentialRampToValueAtTime(.0001,t+.34);o.connect(b).connect(g);o.start(t);o.stop(t+.36);out(M,g,p,.3)},
 drum(M,ch,t,d,v,p){const c=M.ctx;const hit=(f0,f1,dc,a)=>{const o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dc*.35);g.gain.setValueAtTime(a*v,t);g.gain.exponentialRampToValueAtTime(.0001,t+dc);o.connect(g);o.start(t);o.stop(t+dc+.02);out(M,g,p,.3)},ns=(ty,f,q,dc,a,s)=>{const n=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain();n.buffer=M.noise;b.type=ty;b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(a*v,t);g.gain.exponentialRampToValueAtTime(.0001,t+dc);n.connect(b).connect(g);n.start(t,abs(nz())*1.6);n.stop(t+dc+.02);out(M,g,p,s)};
   if(ch==='D'){hit(118,52,.42,.62);ns('lowpass',420,.7,.06,.3,.2)}else if(ch==='d'){hit(150,78,.26,.4)}else if(ch==='T'){hit(260,190,.12,.18);ns('bandpass',1500,1.2,.09,.42,.4)}else if(ch==='k')ns('bandpass',3000,1.6,.045,.22,.2);else if(ch==='s')ns('highpass',6200,.6,.05,.09,.1);else if(ch==='C'){ns('bandpass',1250,1.4,.12,.55,.5);ns('bandpass',1700,2,.05,.4,.4)}}
};
/* scales; notes are single characters = degrees of the scale, "." holds, "_" is a rest */
const SC={dor:[0,2,3,5,7,9,10],min:[0,2,3,5,7,8,10],pen:[0,3,5,7,10],maj:[0,2,4,7,9],mix:[0,2,4,5,7,9,10],hij:[0,1,4,5,7,8,10]};
const GAL=['0.000.000.000.00'],rp=(a,n)=>Array.from({length:n},()=>a).flat();
const PIECES0=[
 {n:'Ғарыш сарыны',bpm:66,st:16,root:45,sc:'pen',tr:[
  {i:'pad',o:12,v:1,p:['0...............','................','3...............','................','2...............','................','4...............','................']},{i:'pad',o:19,v:.7,p:['0...............','................','3...............','................','2...............','................','1...............','................']},
  {i:'bell',o:36,v:.8,pan:.4,p:['0...3...1.....4.','..5...3.....2...','3...5...4.....7.','..6...5.....3...']},{i:'flute',o:24,v:.9,pan:-.2,p:['4.......3...2...','3...........____','5.......4...3...','2...........____','7.......6...5...','4.......5.......','3...2...1.......','0...........____']},{i:'bass',o:0,v:.7,p:['0...............','................','3...............','................']},{i:'harp',o:24,v:.5,pan:-.5,p:['0.2.4.5.7.5.4.2.','0.2.4.5.7.9.7.5.']}],
  fm:[[4,[0,2]],[8,[0,1,2,4]],[8,[0,1,2,3,4]],[8,[0,1,3,4,5]],[4,[0,1,5]]]},
 {n:'Экран вальсі',bpm:92,st:12,root:45,sc:'min',tr:[
  {i:'harp',o:12,v:.8,pan:-.25,p:['0.4.7.9.7.4.','5.7.9.c.9.7.','3.5.7.a.7.5.','4.6.8.b.8.6.']},{i:'bass',o:0,v:.8,p:['0...........','5...........','3...........','4...........']},{i:'strings',o:24,v:1.2,pan:.15,p:['4.......5...','4...3.......','2.......3...','4...........','7.......8...','7...5.......','4...3...2...','1.......____']},{i:'flute',o:24,v:.7,pan:.35,p:['7.....8.9...','7...........','5.....7.8...','6...........','9.....a.b...','9...7.......','8...7...6...','4...........']},{i:'dombra',o:12,v:.55,pan:-.1,p:['7.......7.7.','7.......7.7.','7.......7.7.','8.......8.8.']},{i:'strings',o:12,v:.8,p:['0...........','5...........','3...........','4...........']},{i:'drum',v:.35,p:['D...s.s.s.s.','D...s.s.s.k.']}],
  fm:[[4,[0,1]],[8,[0,1,2,5]],[8,[0,1,2,4,5,6]],[8,[0,1,3,5,6]],[8,[0,1,2,3,4,5,6]],[4,[0,5]]]},
 {n:'Дала шабысы',bpm:128,st:16,root:45,sc:'dor',tr:[
  {i:'dombra',o:0,v:.62,pan:-.08,p:GAL},{i:'dombra',o:12,v:.95,pan:.08,h:1,p:['4.444.3.4.644.3.','4.343.2.3.432.0.','0.000.2.3.343.4.','6.644.3.4.432.3.','4.444.3.4.644.3.','4.343.2.3.432.0.','0.022.3.4.643.2.','0.000.0.0.000.0.']},
  {i:'dombra',o:12,v:.95,pan:.08,h:1,p:['7.777.6.7.987.6.','7.676.4.6.764.3.','4.446.7.9.987.7.','6.644.3.2.320.0.']},{i:'dombra',o:12,v:1,pan:.08,h:1,p:['b.bbb.a.b.dcb.a.','b.aba.9.a.987.9.','7.79b.a.9.987.6.','7.764.3.2.320.0.']},
  {i:'drum',v:.75,p:['D..kd.k.D..kd.kk','D..kd.k.D.kkd.T.']},{i:'qobyz',o:12,v:.9,pan:-.4,p:['4...............','3.......2.......','0.......2...3...','4...............']},{i:'bass',o:-12,v:.7,p:['0.......0.......','0.......3.......','0.......0.......','4.......4.......']},{i:'flute',o:24,v:.75,pan:.45,p:['7.......6...4...','6...........____','4.......6...7...','9.......7.......']}],
  fm:[[2,[0,4]],[8,[0,1,4]],[4,[0,2,4,6]],[8,[0,1,4,5,6]],[4,[0,2,4,6]],[8,[0,3,4,5,6]],[8,[0,1,4,6,7]],[4,[0,3,4,6]],[4,[0,1,5]]]},
 {n:'Алаш аманаты',bpm:74,st:16,root:43,sc:'min',tr:[
  {i:'strings',o:12,v:1.1,p:['0...............','5...............','3...............','4...............']},{i:'strings',o:12,v:.9,pan:.2,p:['4...............','7...............','5...............','6...............']},{i:'qobyz',o:12,v:1.25,pan:-.15,p:['4.......3...2...','3.......0.......','2.......3...4...','1...............','7.......6...5...','4.......3.......','2...1...0...1...','0...........____']},{i:'dombra',o:12,v:.75,pan:.2,p:['0...4...7...4...','5...7...9...7...','3...5...7...5...','4...6...8...6...']},{i:'drum',v:.5,p:['D.......d.....kk','D.......d...k.k.']},{i:'bass',o:0,v:.7,p:['0...............','5...............','3...............','4...............']}],
  fm:[[4,[0,3]],[8,[0,2,3,5]],[8,[0,1,2,3,4,5]],[4,[0,1,3,5]],[8,[0,1,2,3,4,5]],[4,[0,3]]]},
 {n:'Екі домбыра',bpm:138,st:16,root:50,sc:'mix',tr:[
  {i:'dombra',o:0,v:.6,pan:-.35,p:['0.00.00.0.00.00.']},{i:'dombra',o:12,v:.95,pan:-.3,h:1,p:['4.44.34.5.44.32.','3.33.23.4.33.21.','2.22.12.3.45.43.','2.21.02.1.00.00.']},{i:'dombra',o:12,v:.95,pan:.35,h:1,p:['7.77.67.8.77.65.','6.66.56.7.66.54.','5.54.35.4.56.54.','4.43.22.1.00.00.']},{i:'dombra',o:12,v:1,pan:.1,h:1,p:['b.bb.ab.9.89.7..','9.99.89.7.67.5..','7.89.ab.9.87.6..','5.43.21.1.00.00.']},{i:'drum',v:.55,p:['D.k.d.k.D.kkd.k.']},{i:'bass',o:-12,v:.75,p:['0.....0.0.......','3.....3.3.......','0.....0.4.......','4.....4.0.......']},{i:'flute',o:24,v:.6,pan:0,p:['4...5...4.......','3...4...3.......','2...3...4...5...','4...............']},{i:'jaw',o:0,v:.8,pan:.5,p:['0..00..00..00.0.']}],
  fm:[[4,[0,1]],[4,[0,1,4,5]],[4,[0,2,4,5]],[4,[0,1,2,4,5]],[4,[0,3,4,5]],[8,[0,1,4,5,6]],[4,[0,2,7,4]],[4,[0,3,4,5,7]],[4,[0,1]]]},
 {n:'Жібек жолы',bpm:98,st:16,root:45,sc:'hij',tr:[
  {i:'oud',o:0,v:.85,pan:-.2,p:['0...0.0.4...0.4.','0...0.0.3...1.0.']},{i:'oud',o:12,v:.95,pan:.15,p:['0.1.2...3.2.1.0.','1...0.......____','2.3.4...5.4.3.2.','3...2...1...0...','4.5.4.3.2...3...','4...........____','5.4.3.2.1.2.1.0.','0...........____']},{i:'drum',v:.75,p:['D..T..TkD.T..kTk','D..T..TkD.TTk.T.']},{i:'flute',o:24,v:.85,pan:.35,p:['4.......5...4...','3...2.......____','2...3...4...3...','2.1.0.......____','7.......8...7...','5...4.......____','4...3...2...1...','0...........____']},{i:'pad',o:12,v:.7,p:['0...............','................','1...............','0...............']},{i:'bass',o:-12,v:.7,p:['0.......4.......','0.......1.......']},{i:'qobyz',o:12,v:.8,pan:-.4,p:['4...............','5.......4.......','3...............','2.......1.......']}],
  fm:[[2,[2,4]],[8,[0,1,2,4]],[8,[0,2,3,4,5]],[8,[0,1,2,5,6]],[8,[0,2,3,4,5,6]],[4,[0,2,4]]]},
 {n:'Наурыз тойы',bpm:120,st:16,root:48,sc:'maj',tr:[
  {i:'dombra',o:0,v:.6,pan:-.2,p:['0.00.00.0.00.00.','3.33.33.0.00.00.']},{i:'dombra',o:12,v:.95,pan:.1,h:1,p:['4.45.4.3.2.23.4.','3.34.3.2.0.02.3.','2.23.4.5.7.75.4.','3.32.1.2.0.00.0.']},{i:'dombra',o:12,v:.95,pan:.25,h:1,p:['7.78.7.5.4.45.7.','5.57.5.4.3.34.5.','7.79.8.7.5.57.8.','7.75.4.2.0.00.0.']},{i:'drum',v:.65,p:['D.s.C.sDD.s.C.s.','D.s.C.sDD.skC.kk']},{i:'jaw',o:0,v:1,pan:-.5,p:['0.0.00.00.0.00.0']},{i:'flute',o:24,v:.75,pan:.4,p:['7.......5...4...','5.......3.......','4...5...7...8...','7...........____']},{i:'bass',o:-12,v:.8,p:['0...0...3...3...','2...2...0...0...']},{i:'strings',o:12,v:.8,p:['0...............','3...............','2...............','0...............']}],
  fm:[[4,[0,4]],[8,[0,1,3,6]],[8,[0,2,3,4,6]],[4,[4,3,7]],[8,[0,1,3,5,6,7]],[8,[0,2,3,4,5,6,7]],[4,[0,1]]]},
 {n:'Екінші кинозал',bpm:104,st:16,root:43,sc:'dor',tr:[
  {i:'harp',o:12,v:.75,pan:-.3,p:['0.2.4.7.4.2.4.7.','3.5.7.a.7.5.7.a.','5.7.9.c.9.7.9.c.','4.6.8.b.8.6.4.2.']},{i:'bass',o:0,v:.8,p:['0.....0.0...4...','3.....3.3...5...','5.....5.5...4...','4.....4.2...1...']},{i:'flute',o:24,v:.85,pan:.3,p:['4...4.5.7.......','9...7.5.4.......','5...5.7.9...b...','8...7.6.4.......','7...7.9.b.......','a...9.7.5.......','9.7.5.4.3.2.1.2.','0...........____']},{i:'dombra',o:12,v:.8,pan:-.1,h:1,p:['4..44.4.7..77.5.','3..33.5.4..44.3.','5..55.7.9..99.7.','4..43.2.1..11.0.']},{i:'strings',o:12,v:1,p:['0...............','3...............','5...............','4.......1.......']},{i:'drum',v:.5,p:['D..k..s.D.k.s..k','D..k..s.D.k.sskk']},{i:'qobyz',o:12,v:.9,pan:.4,p:['7...............','a.......9.......','9.......7...5...','4...............']}],
  fm:[[4,[0,1]],[8,[0,1,2,5]],[8,[0,1,3,4,5]],[8,[0,1,2,4,5]],[8,[0,1,2,3,4,5,6]],[4,[0,4,6]]]},
 {n:'Үшінші кинозал',bpm:116,st:16,root:45,sc:'dor',tr:[
  {i:'dombra',o:0,v:.6,pan:-.3,p:['0.00.0.40.00.04.','3.33.3.03.33.30.','5.55.5.25.55.52.','4.44.4.14.44.41.']},{i:'bass',o:-12,v:.85,p:['0..0..0.7..7..4.','3..3..3.a..a..7.','5..5..5.9..9..5.','4..4..4.8..8..6.']},{i:'dombra',o:12,v:.95,pan:.1,h:1,p:['7..7.8.9.8.7.5..','7.5.4.5.7.......','9..9.a.b.a.9.7..','8.7.6.7.8.......','7..7.8.9.b.a.9..','a.9.7.8.9.......','9.8.7.5.4.5.7.4.','2.3.1.2.0.......']},{i:'flute',o:24,v:.8,pan:.35,p:['4.......7...5...','4.......3.......','5.......9...7...','8.......6.......']},{i:'strings',o:12,v:.95,p:['0...............','3...............','5...............','4.......6.......']},{i:'drum',v:.62,p:['D.s.C.sDD.sDC.s.','D.s.C.sDD.skC.kk']},{i:'qobyz',o:12,v:.85,pan:-.35,p:['7.......9.......','a.......7.......','9.......b.......','8.......6...4...']}],
  fm:[[4,[0,1]],[8,[0,1,2,5]],[8,[0,1,3,4,5]],[4,[1,4,6]],[8,[0,1,2,4,5,6]],[8,[0,1,2,3,4,5]],[4,[0,1,5]]]},
 {n:'Аңыз бен экран',bpm:86,st:16,root:47,sc:'min',tr:[
  {i:'harp',o:12,v:.7,pan:-.3,p:['0..4..7.4..7..4.','5..7..9.7..9..7.','3..5..7.5..7..5.','4..6..8.6..8..6.']},{i:'bass',o:0,v:.8,p:['0.......4.......','5.......3.......','3.......5.......','4.......2...1...']},
  {i:'qobyz',o:12,v:1.15,pan:-.1,p:['4.......5...4...','3.....2.0.......','2.......3...5...','4...........____','7.......8...7...','5.....4.3.......','2...3...1.......','0...........____']},
  {i:'flute',o:24,v:.8,pan:.3,p:['____4...5...7...','9.......7.......','____5...4...3...','4...........____']},
  {i:'dombra',o:12,v:.8,pan:.2,h:1,p:['4.44.3.44.44.5.4','3.33.2.33.33.4.3','2.22.1.22.22.3.5','4.44.3.22.11.0.0']},{i:'drum',v:.55,p:['D.....k.D...k...','D.....k.D.k.k.T.']},
  {i:'strings',o:12,v:.95,p:['0...............','5...............','3...............','4...............']}],
  fm:[[4,[0,1]],[8,[0,1,2]],[8,[0,1,2,6]],[8,[0,1,3,4,5]],[8,[0,1,2,4,5,6]],[4,[0,3,6]],[8,[0,1,2,3,4,5,6]],[4,[0,2]]]},
 /* a fast dombra piece in the western manner: the whole hand on both strings */
 {n:'Төкпе',bpm:142,st:16,root:43,sc:'dor',tr:[
  {i:'dombra',o:0,v:0.51,pan:-.1,p:['0.000.0.0.000.0.','0.000.0.3.333.3.']},
  {i:'dombra',o:12,v:0.78,pan:.08,h:1,p:['7.7787.7.6764.4.','4.4454.4.3432.2.','2.2343.4.4643.2.','0.0020.0.0.00.0.']},
  {i:'dombra',o:12,v:0.78,pan:.12,h:1,p:['9.9ba9.9.7987.7.','7.7987.6.6764.4.','4.4676.4.3432.2.','2.2343.2.0.00.0.']},
  {i:'dombra',o:12,v:0.82,pan:.05,h:1,p:['b.bbdb.b.a9a7.7.','9.9ba9.7.6764.6.','7.7787.6.4643.2.','0.0232.0.0.00.0.']},
  {i:'drum',v:0.57,p:['D.kkd.kkD.kkd.kk','D.kkd.kkDDkkd.T.']},{i:'bass',o:-12,v:0.61,p:['0...0.0.0...0...','0...0.0.3...3...','2...2.2.4...4...','0...0.0.0...4...']},
  {i:'qobyz',o:12,v:0.7,pan:-.4,p:['7...............','4.......6.......','7.......4.......','2.......0.......']},{i:'jaw',o:0,v:0.74,pan:.5,p:['0.0.00.00.0.00.0']},{i:'flute',o:24,v:0.53,pan:.4,p:['4...7...9.......','7...6...4.......','4...3...2...4...','0...........____']}],
  fm:[[2,[0,4]],[4,[0,1]],[4,[0,1,4,5]],[4,[0,2,4,5]],[4,[0,1,4,5,6]],[8,[0,3,4,5,6]],[4,[0,7,4]],[8,[0,2,4,5,6,8]],[4,[0,3,4,5]],[4,[0,1,5]]]},
 /* by the hearth, under the shanyraq */
 {n:'Ошақ басы',bpm:72,st:12,root:45,sc:'pen',tr:[
  {i:'dombra',o:12,v:.72,pan:-.15,p:['0..2..4..2..','1..3..5..3..','0..2..4..5..','1..2..3..1..']},
  {i:'flute',o:24,v:.9,pan:.25,p:['4.....5..4..','3........___','2..3..4.....','3........___','5.....7..5..','4........___','3..2..1.....','0........___']},
  {i:'qobyz',o:12,v:.95,pan:-.3,p:['0...........','2.....3.....','4...........','2.....1.....']},
  {i:'pad',o:12,v:.75,p:['0...........','1...........','2...........','0...........']},{i:'bass',o:0,v:.65,p:['0.....0.....','1.....1.....','2.....2.....','0.....0.....']},
  {i:'bell',o:36,v:.55,pan:.45,p:['____4.......','_______2....','____5.......','_______3....']},{i:'jaw',o:0,v:.55,pan:.5,p:['0.....0..0..']}],
  fm:[[4,[0,3]],[8,[0,1,3]],[8,[0,1,2,3,4]],[4,[0,5,3]],[8,[0,2,3,4,5]],[8,[0,1,2,3,4,6]],[4,[0,3,5]]]},
 /* the late films */
 {n:'Соңғы сеанс',bpm:94,st:16,root:50,sc:'min',tr:[
  {i:'harp',o:12,v:.72,pan:-.3,p:['0.4.7.9.7.4.7.4.','5.7.9.c.9.7.9.7.','2.4.6.9.6.4.6.4.','4.6.8.b.8.6.4.3.']},{i:'bass',o:-12,v:.9,p:['0.....0.4.......','5.....5.2.......','2.....2.6.......','4.....4.3...1...']},
  {i:'strings',o:12,v:1.15,pan:.15,p:['7.......8...9...','7...5...4.......','6.......7...8...','6...........____','9.......a...b...','9...7...5.......','4...5...6...4...','7...........____']},
  {i:'flute',o:12,v:.85,pan:.35,p:['4...7...b.......','9...7...5.......','6...9...d.......','b...8...6.......']},{i:'dombra',o:0,v:.72,pan:.1,h:1,p:['7.7.77.7.7.77.5.','7.7.77.7.7.77.9.','6.6.66.6.6.66.4.','6.6.66.6.8.86.4.']},
  {i:'drum',v:.5,p:['D...k.s.D.k.C.s.','D...k.s.D.kkC.sk']},{i:'strings',o:0,v:.85,p:['7...............','5...............','9...............','8...............']}],
  fm:[[4,[0,1]],[8,[0,1,2]],[8,[0,1,3,5]],[8,[0,1,2,4,5,6]],[4,[0,6]],[8,[0,1,2,3,4,5,6]],[4,[0,2]]]}
];
/* one tune for each row of rooms */
/* which tune belongs to which row of rooms (left and right wings in turn) */
const RMUS=[0,4,2,10,7,7,1,4,5,4,5,2,3,1,6,12,9,12,3,8,10];
const nearRow=()=>{const[x,y]=ground(cam.x,cam.y+10);let b=0,bd=1e9;for(const id of RIDS){const o=ROOM[id],q=Math.hypot(x-Math.max(o.x,Math.min(o.x+o.w,x)),y-Math.max(o.y,Math.min(o.y+o.d,y)));if(q<bd){bd=q;b=o.row}}return b};
const PIECES=[0,1,2,7,3,4,8,5,6,9,10,11,12].map(i=>PIECES0[i]);
for(const p of PIECES)for(const tr of p.tr){const s=tr.p.join(''),ev=tr.ev=[];tr.len=s.length;for(let i=0;i<s.length;i++){const c=s[i];if(c==='.'||c==='_')continue;let d=1;while(i+d<s.length&&s[i+d]==='.')d++;ev[i]={c,d}}}
/* schedule one step of a piece; n = steps since it began */
function stepPiece(M,pc,n,t){const sd=60/pc.bpm/(pc.st===12?2:4),bar=n/pc.st|0,tot=pc.fm.reduce((a,f)=>a+f[0],0);let b=bar%tot,sec=pc.fm[0];for(const f of pc.fm){if(b<f[0]){sec=f;break}b-=f[0]}const sc=SC[pc.sc],left=1;
  for(const k of sec[1]){const tr=pc.tr[k],e=tr.ev[(b*pc.st+n%pc.st)%tr.len];if(!e)continue;const s=n%pc.st,acc=s===0?1.12:s%4===0?1:s%2===0?.86:.74,v=tr.v*acc*(.92+.08*nz()),tt=t+(tr.i==='pad'?0:.004+.005*nz());
    if(tr.i==='drum'){INS.drum(M,e.c,tt,0,v,tr.pan||0);continue}
    const dg=parseInt(e.c,36),m=pc.root+(tr.o||0)+12*Math.floor(dg/sc.length)+sc[dg%sc.length];INS[tr.i](M,m,tt,e.d*sd*.96,v,tr.pan||0,tr.pv&&abs(tr.pv-m)<8?tr.pv:0);tr.pv=m;
    if(tr.h&&s%4===0&&dg>=7)INS.dombra(M,m-12,tt+.012,0,v*.4,tr.pan||0)}
  return sd}
/* ---- live playback ---- */
let PC=null,pn=0,pt=0,area=-1,want=-1,mTimer=0,hold=-1,lastRow=-1;
function ac(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return null}MX=mixer(AC);MX.mus.gain.value=SND.on?SND.mus:0;MX.fx.gain.value=SND.on?SND.voice:0;MX.amb.gain.value=0;mTimer=setInterval(sched,60);ambInit()}if(AC.state==='suspended')AC.resume();return AC}
function sched(){if(!AC||AC.state!=='running'||document.hidden)return;if(!SND.on||SND.mus<.01){PC=null;return}const now=AC.currentTime;if(!PC){if(want<0)want=2;PC=PIECES[want];area=want;pn=0;pt=now+.12;nowPlaying()}if(pt<now-.3)pt=now+.05;
  while(pt<now+.22){if(want!==area&&pn%(PC.st*2)===0){PC=PIECES[want];area=want;pn=0;pt+=.35;for(const tr of PC.tr)tr.pv=0;nowPlaying()}pt+=stepPiece(MX,PC,pn,pt);pn++}}
const nowPlaying=()=>{const e=document.getElementById('np');if(e)e.textContent=PC?PC.n:'—'};
/* short sounds for the interface */
function pluck(f,when=0,vol=.13){if(!ac()||!SND.on)return;const m=69+12*Math.log2(f/440),g=buf(MX,string(MX,Math.round(m),.5,1.2),AC.currentTime+when,vol*4.4,Math.pow(2,(m-Math.round(m))/12));out(MX,g,0,.6,MX.fx)}
const PENTA=[196,220,262,294,330,392,440,523,587,659];
function motif(){[0,2,4,7].forEach((k,i)=>pluck(PENTA[k+2],i*.09,.07))}
const chime=()=>[784,988,1175,1568].forEach((f,i)=>pluck(f,i*.08,.09));
/* soft syllables under the speech bubbles */
const VOW=[[730,1200],[420,1900],[520,900],[380,2200],[460,1300]];
function syllable(hz,pan){if(!AC||AC.state!=='running'||!SND.on)return;const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain(),v=VOW[Math.random()*5|0];o.type='sawtooth';o.frequency.setValueAtTime(hz*(1+Math.random()*.16),t);o.frequency.linearRampToValueAtTime(hz*(.92+Math.random()*.1),t+.09);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.34,t+.014);g.gain.exponentialRampToValueAtTime(.0001,t+.1);for(const f of v){const b=AC.createBiquadFilter();b.type='bandpass';b.frequency.value=f*(hz>200?1.15:1);b.Q.value=7;o.connect(b).connect(g)}o.start(t);o.stop(t+.12);out(MX,g,pan,.16,MX.fx)}
/* surroundings: wind, water, fire, voices; louder the closer you look */
const AMB={};
function ambInit(){const SR=AC.sampleRate,n=SR*6|0,loop=(d,x)=>{const k=SR*.4|0;for(let i=0;i<k;i++){const a=i/k;d[i]=d[i]*a+x[n+i]*(1-a)}},mk=fn=>mkbuf(AC,n,2,d=>{const x=new Float32Array(n+SR);fn(x);d.set(x.subarray(0,n));loop(d,x)});
  const B={wind:mk(x=>{let a=0,b=0;for(let i=0;i<x.length;i++){const t=i/SR,c=.02+.018*sin(t*1.1)+.01*sin(t*2.7+1);a+=(nz()-a)*c;b+=(a-b)*.25;x[i]=b*2.6*(.7+.3*sin(t*.9))}}),water:mk(x=>{let a=0,b=0;for(let i=0;i<x.length;i++){const t=i/SR,w=nz();a+=(w-a)*.25;b+=(a-b)*.02;x[i]=(a-b)*.32*(.6+.4*sin(t*2.1)*sin(t*.7+2))}}),fire:mk(x=>{let a=0,c=0;for(let i=0;i<x.length;i++){a+=(nz()-a)*.03;if(nz()>.99985)c=.9;c*=.9965;x[i]=a*.8+c*nz()*.55}}),
   crowd:mk(x=>{for(let v=0;v<16;v++){let ph=0,y1=0,y2=0,f0=100+v*11,on=0,F=600;const r=2*.0;for(let i=0;i<x.length;i++){if(i%(SR*.13|0)===(v*397)%(SR*.13|0)){on=nz()>-.25?.5+.5*abs(nz()):0;F=420+500*abs(nz());f0=(95+v*12)*(1+.12*nz())}ph+=f0/SR;ph-=ph|0;const s=(ph*2-1)*on,w=2*PI*F/SR,q=.985;const y=s*.03+2*q*cos(w)*y1-q*q*y2;y2=y1;y1=y;x[i]+=y*.16}}})};
  for(const k in B){const s=AC.createBufferSource(),g=AC.createGain();s.buffer=B[k];s.loop=true;g.gain.value=0;s.connect(g).connect(MX.amb);s.start();AMB[k]=g}}
const SRC={wind:['aldar','tulpan','isatai','shal','burkit','igla','kultegin','botai','kenesary','qugyn','mode','anyraqai','kelin','wildeast','kokpar'],water:['takiya','atlah','zhibek','korkyt','qozy','asan','qanter','birzhan'],fire:['zhelt','tamgaly','gauhar','amangeldi','mynbala','heroines','tomiris','nauryz','botai','botagoz','shal','mongol','abaiandr'],crowd:['taue','semey','medeu','biler','betashar','koshpendi','dimash','ggg','khanate','aitys','otrar','nauryz','amire','qazhymuqan','qoyandy','dosmuk']};
let aT0=0;
function soundTick(now){if(!AC||now-aT0<200)return;aT0=now;const z=Math.min(1,Math.max(0,(cam.z-.8)/1.4)),[gx,gy]=ground(cam.x,cam.y+10),row=Math.hypot(gx-HX,gy-HY)<165?11:RMUS[nearRow()]||0;if(row!==lastRow&&cam.z>1.15){lastRow=row;hold=-1}want=hold>=0?hold:cam.z>1.15?row:(want<0?2:want);
  const tt=AC.currentTime,set=(p,v)=>p.setTargetAtTime(v,tt,.35);set(MX.mus.gain,SND.on?SND.mus:0);set(MX.fx.gain,SND.on?SND.voice:0);set(MX.amb.gain,SND.on?SND.amb:0);for(const k in AMB){let v=k==='crowd'?.16*z:0;for(const id of SRC[k]){const o=ROOM[id];if(!o)continue;const d=Math.hypot(gx-o.x-o.w/2,gy-o.y-o.d/2);v=Math.max(v,Math.max(0,1-d/170)*z)}set(AMB[k].gain,v*(k==='crowd'?.55:k==='wind'?.9:.6))}}
