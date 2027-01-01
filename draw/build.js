/* node draw/build.js : бөліктерді бір файлға (bloktar.html) жинайды */
const fs=require('fs'),path=require('path'),R=f=>fs.readFileSync(path.join(__dirname,f),'utf8').replace(/\r/g,'').trimEnd()+'\n';
const js=[...require('./parts.js'),'app'].map(f=>R(f+'.js')).join('');
new Function(js);fs.writeFileSync(path.join(__dirname,'..','bloktar.html'),R('shell.html')+js+'</script>\n</body>\n</html>\n');console.log('bloktar.html',(js.length/1024|0)+' KB');
