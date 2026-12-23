const {chromium}=require('playwright-core')
;(async()=>{const b=await chromium.launch({channel:'msedge',args:['--enable-unsafe-swiftshader']})
try{
 const p=await b.newPage({viewport:{width:1152,height:648}})
 p.on('pageerror',console.log);p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,150))})
 await p.goto(require('url').pathToFileURL(process.cwd()+'/Neon Eclipse.html').href)
 let key=k=>p.keyboard.press(k),snap=async n=>{await p.screenshot({path:n+'.jpg',quality:93});console.log(n,await p.locator('#alerts').innerText())}
 async function play(z){
 await p.evaluate(z=>localStorage.setItem('eclipse.v1',JSON.stringify({stage:1,x:3,z,car:[3,0,z]})),z)
 await p.reload();await p.getByText('CONTINUE',{exact:true}).click();await key('f')}
 await play(55);await p.waitForTimeout(1600);await key('l');await key('b')
 await p.waitForTimeout(900);await snap('pursuit')
 await p.waitForTimeout(800);await snap('mirror')
 await p.getByText('DETAINED',{exact:true}).waitFor({timeout:18000});console.log('arrest ok')
 await play(-222);await p.keyboard.down('w')
 await p.waitForFunction(()=>document.querySelector('#alerts').textContent.includes('HULL')&&!document.querySelector('#alerts').textContent.includes('100%'),null,{timeout:15000})
 await p.keyboard.up('w');await snap('wreck');await key('p');await p.getByText('SAVE & QUIT').click()
 await p.getByText('CONTINUE',{exact:true}).click();await key('f');await p.waitForTimeout(350)
 await snap('restored');await key('x');await p.waitForTimeout(300)
 if(!(await p.locator('#alerts').innerText()).includes('100%'))throw Error('repair failed')
 console.log('repair ok')
}finally{await b.close()}})()
