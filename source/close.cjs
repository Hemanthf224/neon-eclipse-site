const {chromium}=require('playwright-core');(async()=>{let b=await chromium.launch({channel:'msedge',args:['--enable-unsafe-swiftshader']});try{let p=await b.newPage({viewport:{width:1080,height:630}});p.on('pageerror',console.log);p.on('console',m=>{if(m.type()==='error')console.log(m.text())})
await p.goto(require('url').pathToFileURL(process.cwd()+'/Neon Eclipse.html').href)
for(let [name,x,z] of [['close',-5,32.72],['doctor',35,40.84]]){
await p.evaluate(({x,z})=>localStorage.setItem('eclipse.v1',JSON.stringify({stage:1,x,z})),{x,z});await p.reload();await p.getByText('CONTINUE').click();await p.keyboard.press(name==='drive'?'f':'v');await p.waitForTimeout(800);await p.screenshot({path:name+'.jpg',quality:91});console.log(name,await p.locator('#stats').innerText())}
}finally{await b.close()}})()

