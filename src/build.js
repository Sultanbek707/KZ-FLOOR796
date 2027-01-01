/* node src/build.js : joins the parts into one self-contained index.html */
const fs=require('fs'),path=require('path'),R=f=>fs.readFileSync(path.join(__dirname,f),'utf8').replace(/\r/g,'').trimEnd()+'\n';
const js='main:{\n'+['core','figures','portrait','data','more','talk','state','sound','world','yurt','rooms2','rooms3','text3','rooms4','text4','cast','rooms5','text5','crowd','speech','gl','camera','ui'].map(f=>R(f+'.js')).join('\n')+'}\n';
new Function(js);fs.writeFileSync(path.join(__dirname,'..','index.html'),R('shell.html')+js+'</script>\n</body>\n</html>\n');console.log('index.html',(js.length/1024|0)+' KB script');
