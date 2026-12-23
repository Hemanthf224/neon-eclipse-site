const assert=require('node:assert/strict')
const T=require('three')
const {buildSync}=require('esbuild')
const m=new Function('require','module',buildSync({entryPoints:['pursuit.js'],platform:'node',external:['three'],bundle:true,write:false,format:'cjs'}).outputFiles[0].text+';return module.exports')(require,{exports:{}})
let p=new T.Vector3(0,0,60)
let patrol=m.police(()=>new T.Group(),()=>new T.Group(),()=>{})
patrol.crime(p,0,1,0);assert.equal(patrol.heat,1)
patrol.crime(p,0,2,2);assert.equal(patrol.heat,3)
let result
for(let i=0;i<900&&!result;i++){
 p.z-=.55
 result=patrol.update(p,0,33,1/60,i/60)
}
assert.equal(result,'escaped');assert.equal(patrol.heat,0)
let a=new T.Mesh(new T.BoxGeometry(1,1,4)),b=a.clone()
a.name='paint';a.userData.damage=67
let old=b.geometry.attributes.position.getZ(0)
m.deform(a);assert.notEqual(a.geometry,b.geometry)
assert.equal(old,b.geometry.attributes.position.getZ(0))
assert.notDeepEqual(a.geometry.attributes.position.array,b.geometry.attributes.position.array)
a.userData.damage=0;m.deform(a)
assert.deepEqual(a.geometry.attributes.position.array,b.geometry.attributes.position.array)
console.log('Three-star escalation, escape, isolated body deformation and repair passed.')
