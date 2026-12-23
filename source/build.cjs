const fs=require('fs')
const code=require('esbuild').buildSync({entryPoints:['game.js'],loader:{".png":"dataurl",".jpg":"dataurl",".glb":"binary"},bundle:true,minify:true,write:false,legalComments:'inline'}).outputFiles[0].text
fs.writeFileSync('Neon Eclipse.html',fs.readFileSync('shell.html','utf8').replace('/*GAME*/',()=>code))
for(const f of ['THREE-LICENSE.txt','MESHOPT-LICENSE.md','node_modules/zzfx/LICENSE'])fs.appendFileSync('Neon Eclipse.html','<!--'+fs.readFileSync(f,'utf8')+'-->')
