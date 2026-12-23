const {chromium}=require('playwright-core')
;(async()=>{let b=await chromium.launch({channel:'msedge',headless:false,args:['--use-angle=d3d11','--force_high_performance_gpu','--disable-backgrounding-occluded-windows']});try{
 let p=await b.newPage({viewport:{width:1920,height:1080}})
 p.on('pageerror',console.log)
 await p.addInitScript(()=>{window.sample=[]});await p.goto(require('url').pathToFileURL(process.cwd()+'/'+(process.argv[2]||'Neon Eclipse')+'.html').href)
 await p.evaluate(()=>localStorage.setItem('eclipse.v1',JSON.stringify({stage:1,x:3,z:55})))
 await p.reload()
 await p.getByText('CONTINUE',{exact:true}).click();await p.keyboard.press('f');await p.waitForTimeout(1600);console.log(await p.evaluate(()=>{let c=[...document.querySelectorAll('canvas')].find(x=>x.getContext('webgl2')),gl=c.getContext('webgl2');return [gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL),c.width]}));await p.keyboard.press('F3');await p.keyboard.press('l');await p.keyboard.down('w')
 console.log(await p.evaluate(()=>new Promise(resolve=>{
 let t0,prev,d=[],moving=0,heat=0
 function frame(t){
 if(!document.querySelector("#stats").textContent.includes("• 0 KM/H"))moving++;if(document.querySelector("#alerts").textContent.includes("★"))heat++;if(prev)d.push(t-prev);else t0=t
 prev=t
 if(t-t0>=9000){
 d.sort((a,b)=>a-b)
 resolve({moving,heat,meter:document.querySelector("output").textContent,width:[...document.querySelectorAll('canvas')].find(x=>x.getContext('webgl2')).width,fps:d.length*1000/(t-t0),p95:d[Math.floor(.95*d.length)],long:d.filter(n=>n>=50).length,stats:document.querySelector('#stats').innerText,police:document.querySelector('#alerts').innerText})
 }else requestAnimationFrame(frame)}
 requestAnimationFrame(frame)
 })))
 await p.keyboard.up('w')
 }finally{await b.close()}})()





