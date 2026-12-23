const {chromium}=require('playwright-core')
;(async()=>{let b=await chromium.launch({channel:'msedge',headless:false,args:['--use-angle=d3d11','--force_high_performance_gpu','--disable-backgrounding-occluded-windows']});try{
 let p=await b.newPage({viewport:{width:1120,height:630}})
 p.on('pageerror',console.log);p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,900))})
 await p.addInitScript(()=>{window.sample=[]});await p.goto(require('url').pathToFileURL(process.cwd()+'/'+(process.argv[2]||'Neon Eclipse')+'.html').href)
 await p.locator('button').first().click({timeout:90000});await p.waitForTimeout(950);await p.screenshot({path:'midnight.jpg',quality:95,timeout:60000})
}finally{await b.close()}})()