const fs = require('fs'), path = require('path');
process.chdir(__dirname);
const out = path.resolve('..');
require('esbuild').buildSync({entryPoints:['game.js'], bundle:true, minify:true, outdir:out, entryNames:'game', assetNames:'assets/[name]-[hash]', loader:{'.png':'file','.jpg':'file','.glb':'file'}, legalComments:'inline'});
let html = fs.readFileSync('shell.html','utf8');
html = html.replace('<div id=menu></div>','<div id=menu><h1>NEON<br>ECLIPSE</h1><p>Loading game assets...</p></div>');
html = html.replace('<script>/*GAME*/</script>','<script defer src="game.js"></script>');
for (const f of ['THREE-LICENSE.txt','MESHOPT-LICENSE.md','node_modules/zzfx/LICENSE']) html += '<!--'+fs.readFileSync(f,'utf8')+'-->';
fs.writeFileSync(path.join(out,'index.html'),html);
