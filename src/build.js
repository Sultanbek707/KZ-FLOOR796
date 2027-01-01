/* node src/build.js : joins the parts into one self-contained index.html */
const fs=require('fs'),path=require('path'),R=f=>fs.readFileSync(path.join(__dirname,f),'utf8').replace(/\r/g,'').trimEnd()+'\n';
const PARTS=['core','figures','portrait','data','more','talk','state','plan','sound','text3','text4','chars','cast','cast6','text5','text6','people','world','kit','r1','r2','r3','r4','r5','r6','r7','r8','r9','r10','yurt','crowd','speech','gl','camera','ui','bio','folk','games','start'];
const js='main:{\n'+PARTS.filter(f=>fs.existsSync(path.join(__dirname,f+'.js'))).map(f=>R(f+'.js')).join('\n')+'}\n';
new Function(js);fs.writeFileSync(path.join(__dirname,'..','index.html'),R('shell.html')+js+'</script>\n</body>\n</html>\n');console.log('index.html',(js.length/1024|0)+' KB script');
