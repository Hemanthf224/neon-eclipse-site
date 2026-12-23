const {chromium}=require('playwright-core')
;(async()=>{
 const b=await chromium.launch({channel:'msedge',args:['--enable-unsafe-swiftshader']})
 try{
  const p=await b.newPage({viewport:{width:1152,height:648}})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  await p.goto(require('url').pathToFileURL(process.cwd()+'/Neon Eclipse.html').href)
  for(let [x,z,key,file] of [[3,55,'a','Cockpit'],[0,60,'d','Handlebars']]){
   await p.evaluate(({x,z})=>localStorage.setItem('eclipse.v1',JSON.stringify({stage:1,x,z})),{x,z})
   await p.reload();await p.getByText('CONTINUE',{exact:true}).click()
   await p.keyboard.press('f');await p.waitForTimeout(1850);await p.keyboard.down('w')
   await p.waitForTimeout(670);await p.keyboard.press('h')
   await p.keyboard.down(key);await p.waitForTimeout(160);await p.keyboard.up(key)
   await p.screenshot({path:file+'.jpg',quality:95})
   await p.keyboard.up('w');await p.keyboard.down('Space')
   await p.waitForFunction(()=>document.querySelector('#stats').textContent.includes('• 0 KM/H'),null,{timeout:10000})
   await p.keyboard.up('Space');await p.keyboard.press('f');await p.keyboard.press('j');await p.waitForTimeout(200)
   console.log(file,await p.locator('#stats').innerText())
  }
  if(errors.length)throw Error(errors.join(', '))
 }finally{await b.close()}
})()
