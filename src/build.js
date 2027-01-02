/* node src/build.js : joins the parts into one self-contained index.html */
const fs=require('fs'),path=require('path'),R=f=>fs.readFileSync(path.join(__dirname,f),'utf8').replace(/\r/g,'').trimEnd()+'\n';
const PARTS=['core','figures','portrait','data','more','talk','state','plan','sound','text3','text4','chars','cast','cast6','text5','text6','text7','people','world','kit','r1','r2','r3','r4','r5','r6','r7','r8','r9','r10','yurt','crowd','speech','drawn','gl','camera','ui','bio','folk','games','start'];
/* the drawing engine lives in its own scope: both parts use short names such as S, L, D and box */
const DR=f=>fs.readFileSync(path.join(__dirname,'..','draw',f+'.js'),'utf8').replace(/\r/g,'').trimEnd()+'\n',DRAW=require('../draw/parts.js');
/* the browser first paints the opening screen, then the work begins */
const js='const BOOT=()=>{try{\nconst DRW=(()=>{\n'+[...DRAW,'world'].map(DR).join('')+'})();\nmain:{\n'+PARTS.filter(f=>fs.existsSync(path.join(__dirname,f+'.js'))).map(f=>R(f+'.js')).join('\n')+'}\n}catch(e){LOADED(e);throw e}};\nrequestAnimationFrame(()=>setTimeout(BOOT,0));\n';
new Function(js);fs.writeFileSync(path.join(__dirname,'..','index.html'),R('shell.html')+js+'</script>\n</body>\n</html>\n');console.log('index.html',(js.length/1024|0)+' KB script');
