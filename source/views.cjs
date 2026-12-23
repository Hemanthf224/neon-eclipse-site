const {chromium}=require('playwright-core');(async()=>{let b=await chromium.launch({channel:'msedge',args:['--enable-unsafe-swiftshader']});try{let p=await b.newPage({viewport:{width:1080,height:630}});p.on('pageerror',console.log);p.on('console',m=>{if(m.type()==='error')console.log(m.text())})
await p.goto(require('url').pathToFileURL(process.cwd()+'/Neon Eclipse.html').href)
for(let [name,x,z] of [['street',0,60],['vex',-5,34.65],['edge',200,215],['drive',3,55]]){
await p.evaluate(({x,z})=>localStorage.setItem('eclipse.v1',JSON.stringify({stage:1,x,z})),{x,z});await p.reload();await p.getByText('CONTINUE').click();await p.keyboard.press(name==='drive'?'f':'v');await p.waitForTimeout(1100);await p.screenshot({path:name+'.jpg',quality:91});console.log(name,await p.locator('#stats').innerText())}
}finally{await b.close()}})()
