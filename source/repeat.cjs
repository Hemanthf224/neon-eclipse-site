const {chromium}=require('playwright-core')
;(async()=>{let b=await chromium.launch({channel:'msedge',headless:false,args:['--use-angle=d3d11','--force_high_performance_gpu','--disable-backgrounding-occluded-windows']});try{
 let p=await b.newPage({viewport:{width:1920,height:1080}})
 p.on('pageerror',console.log);p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,200))})
 await p.addInitScript(()=>{window.sample=[]});await p.goto(require('url').pathToFileURL(process.cwd()+'/'+(process.argv[2]||'Neon Eclipse')+'.html').href)
 for(const [x,z] of [[3,55],[3,55],[0,-177]]){
 await p.evaluate(([x,z])=>localStorage.setItem('eclipse.v1',JSON.stringify({stage:1,x,z,car:[x,0,z]})),[x,z])
 await p.reload()
 await p.getByText('CONTINUE',{exact:true}).click();await p.keyboard.press('f');await p.waitForTimeout(1600);console.log(await p.evaluate(()=>{let c=[...document.querySelectorAll('canvas')].find(x=>x.getContext('webgl2')),gl=c.getContext('webgl2');return [gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL),c.width]}));await p.keyboard.press('F3');await p.keyboard.press('l');await p.keyboard.down('w')
 console.log(await p.evaluate(()=>new Promise(resolve=>{
 let times=[],lastHull=100,crashes=[],t0,prev,d=[],moving=0,heat=0
 function frame(t){
 let hull=Number(document.querySelector('#alerts').textContent.match(/HULL (\d+)/)?.[1]??100)
 if(hull<lastHull)crashes.push([d.length,hull]);lastHull=hull
 if(/ [1-9]\d* KM/.test(document.querySelector("#stats").textContent))moving++;
 if(prev)times.push(t-prev);if(document.querySelector("#alerts").textContent.includes("★"))heat++;if(prev)d.push(t-prev);else t0=t
 prev=t
 if(t-t0>=8500){
 d.sort((a,b)=>a-b)
 resolve({impacts:crashes.map(([i,h])=>[h,Math.round(Math.max(...times.slice(i,i+12)))]),moving,heat,meter:document.querySelector("output").textContent,width:[...document.querySelectorAll('canvas')].find(x=>x.getContext('webgl2')).width,fps:d.length*1000/(t-t0),p95:d[Math.floor(.95*d.length)],long:d.filter(n=>n>=50).length,stats:document.querySelector('#stats').innerText,police:document.querySelector('#alerts').innerText})
 }else requestAnimationFrame(frame)}
 requestAnimationFrame(frame)
 })))
 await p.keyboard.up('w')
 if(process.env.SNAPSHOTS)await p.screenshot({path:'impact-'+z+'.jpg',quality:90,timeout:60000})
 }
 }finally{await b.close()}})()





