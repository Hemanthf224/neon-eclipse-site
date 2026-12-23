const {chromium}=require('playwright-core');(async()=>{let b=await chromium.launch({channel:'msedge',args:['--enable-unsafe-swiftshader']});try{let p=await b.newPage({viewport:{width:960,height:540}});p.on('pageerror',console.log);p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,450))})
await p.goto(require('url').pathToFileURL(process.cwd()+'/Neon Eclipse.html').href)
const snap=async(name,ms=500)=>{await p.waitForTimeout(ms);await p.screenshot({path:name+'.jpg',quality:90})}
await p.getByText('NEW RUN',{exact:false}).click({timeout:45000});await snap('first',750);await p.keyboard.down('j');await p.waitForTimeout(1400);await p.keyboard.up('j');await p.keyboard.press('r');await snap('loading',420);await snap('ready',1200)
for(let i=2;i<=4;i++){await p.keyboard.press(''+i);await snap('item'+i)}
await p.keyboard.press('f');await snap('bike');await p.keyboard.down('w');await snap('moving',1600);await p.keyboard.press('c');await snap('closecam');await p.keyboard.up('w')
console.log(await p.locator('body').innerText())
}finally{await b.close()}})()
