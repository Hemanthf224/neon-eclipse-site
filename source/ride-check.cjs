const {chromium}=require('playwright-core')
;(async()=>{let b=await chromium.launch({channel:'msedge',args:['--enable-unsafe-swiftshader']});try{
let p=await b.newPage({viewport:{width:960,height:540}})
p.on('pageerror',console.log);p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,180))})
await p.goto(require('url').pathToFileURL(process.cwd()+'/Neon Eclipse.html').href)
for(let [title,x,z] of [['Hypercar',3,55],['Grand Coupe',-4,70],['Sport Bike',0,60],['Café Racer',4.55,47]]){
await p.evaluate(({x,z})=>localStorage.setItem('eclipse.v1',JSON.stringify({stage:1,x,z})),{x,z});await p.reload()
await p.getByText('CONTINUE',{exact:true}).click();await p.keyboard.press('f')
await p.keyboard.down('w');await p.waitForTimeout(800)
let info=await p.locator('#stats').innerText();console.log(title,info);if(!info.includes(title))throw Error('Wrong vehicle')
await p.screenshot({path:title+'.jpg',quality:93});await p.keyboard.press('c');await p.keyboard.up('w');await p.keyboard.down('Space');await p.waitForFunction(()=>document.querySelector('#stats').textContent.includes('• 0 KM/H'),null,{timeout:8000});await p.keyboard.up('Space');await p.keyboard.press('f');await p.waitForTimeout(200);console.log('exit',await p.locator('#stats').innerText());if((await p.locator('#stats').innerText()).includes('KM/H'))throw Error('Failed exit')
}
}finally{await b.close()}})()
