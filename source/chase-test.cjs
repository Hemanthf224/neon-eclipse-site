const {chromium}=require('playwright-core')
;(async()=>{let b=await chromium.launch({channel:'msedge',args:['--enable-unsafe-swiftshader']});try{
 let p=await b.newPage({viewport:{width:960,height:540}})
 p.on('pageerror',console.log)
 await p.goto(require('url').pathToFileURL(process.cwd()+'/'+(process.argv[2]||'Neon Eclipse')+'.html').href)
 await p.evaluate(()=>localStorage.setItem('eclipse.v1',JSON.stringify({stage:1,x:3,z:55})))
 await p.reload()
 await p.getByText('CONTINUE',{exact:true}).click();await p.keyboard.press('f');await p.waitForTimeout(1600);await p.keyboard.press('l');await p.keyboard.down('w')
 console.log(await p.evaluate(()=>new Promise(resolve=>{
 let t0,prev,d=[]
 function frame(t){
 if(prev)d.push(t-prev);else t0=t
 prev=t
 if(t-t0>=6500){
 d.sort((a,b)=>a-b)
 resolve({fps:d.length*1000/(t-t0),p95:d[Math.floor(.95*d.length)],long:d.filter(n=>n>=50).length,stats:document.querySelector('#stats').innerText,police:document.querySelector('#alerts').innerText})
 }else requestAnimationFrame(frame)}
 requestAnimationFrame(frame)
 })))
 await p.keyboard.up('w')
 }finally{await b.close()}})()

