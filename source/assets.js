import {prepareDent} from './pursuit.js'
import {metal} from './CyberShaders'
import {portrait} from './materials.js'
import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {clone} from 'three/examples/jsm/utils/SkeletonUtils.js'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {MeshoptSimplifier as opt} from 'meshoptimizer'
import coupe from './v12-grand-coupe.glb'
import hyper from './hypercar.glb'
import a from './casual-man.glb'
import b from './casual-woman.glb'
import c from './business-man.glb'
import d from './business-woman.glb'
import e from './doctor.glb'

const finishes=new Map(),cars=[],actors=[],crew=[],vehicleList=[],extras=[],pools=new Map()
export function motor(g,color,type){vehicleList.push({g,color,type})}
export function human(g,n,npc){let o={g,n:n===11&&npc?4:!npc&&n===13?5:n%4,npc};if(npc)crew.push(o);else g.userData.person=o}
function reduce(geo,ratio){
 let {position}=geo.attributes
 let [ix]=opt.simplify(new Uint32Array(geo.index.array),position.array,3,Math.max(3,Math.floor(geo.index.count*ratio/3)*3),.08)
 geo.setIndex(new T.BufferAttribute(ix,1))
 return geo
}
function environment(){
 let canvas=document.createElement('canvas');canvas.width=512;canvas.height=256
 let ctx=canvas.getContext('2d'),grad=ctx.createLinearGradient(0,0,0,256)
 ;['#101730','#22213a','#7d99af','#18243b','#070816'].forEach((c,i)=>grad.addColorStop(i*.25,c))
 ctx.fillStyle=grad;ctx.fillRect(0,0,512,256)
 for(let i=0;i<50;i++){ctx.fillStyle=['#e5faff','#ef2178','#18c8ff','#151424'][i%4];ctx.fillRect(i*73%512,70+i*17%56,2+i%6,i%3?32:7)}
 let m=new T.CanvasTexture(canvas);m.mapping=T.EquirectangularReflectionMapping;m.colorSpace=T.SRGBColorSpace;return m
}
function carTemplate(asset,far,env){
 let groups=new Map(),root=new T.Group()
 asset.scene.updateMatrixWorld(true)
 asset.scene.traverse(m=>{
 if(!m.isMesh)return
 let mat=m.material,name=mat.name
 if(/^(Seat|Skin|Carpet|Speaker|Belt|Pedal|Damper|Spring|Steering|Headliner|Screens|Trim|Lens$|Lamp_Wall|Bolt|Wiper|Pad|Chassis)/.test(name))return
 if(far&&/Steel|Caliper|Under|Seal|Tread|Sidewall|Arch|Frit|Mirror|Gap|Cast|Exhaust/.test(name))return
 let geo=m.geometry.clone().applyMatrix4(m.matrixWorld)
 for(let [k,v] of Object.entries(geo.attributes))if(v.isInterleavedBufferAttribute){let a=new Float32Array(v.count*v.itemSize);for(let i=0;i<v.count;i++)for(let j=0;j<v.itemSize;j++)a[i*v.itemSize+j]=v.getComponent(i,j);geo.setAttribute(k,new T.BufferAttribute(a,v.itemSize))}
 let paint=name.startsWith('Paint_')&&name!=='Paint_Black'
 let tag=paint?'paint':name==='Glass'?'window':/LED|Lens_Red/.test(name)?(name.includes('Red')?'brake':'head'):!far&&mat.map?name:'base'
 let axle=!far&&m.parent.name.startsWith('Wheel_')?m.parent:null
 if(axle){tag=axle.name;geo.translate(-axle.position.x,-axle.position.y,-axle.position.z)}
 let color=/Tyre|Tread|Sidewall/.test(name)?new T.Color(0x13141c):tag==='base'||axle?mat.color:new T.Color(0xffffff)
 let count=geo.attributes.position.count,colors=new Float32Array(count*3)
 for(let i=0;i<count;i++)color.toArray(colors,i*3)
 for(let k of Object.keys(geo.attributes))if(!['position','normal','uv'].includes(k))geo.deleteAttribute(k)
 if(!geo.attributes.uv)geo.setAttribute('uv',new T.BufferAttribute(new Float32Array(count*2),2))
 geo.setAttribute('color',new T.BufferAttribute(colors,3))
 if(!groups.has(tag))groups.set(tag,{parts:[],mat,axle})
 groups.get(tag).parts.push(geo)})
 for(let [tag,{parts,mat,axle}] of groups){
 let geo=reduce(mergeGeometries(parts),far?.055:tag==='paint'?.72:.29)
 let material=tag==='paint'?metal(env,0xffffff):tag==='window'?new T.MeshPhongMaterial({color:tag==='window'?0x0b1729:0xffffff,envMap:env,reflectivity:tag==='window'?.48:.24,combine:T.MixOperation,shininess:84,specular:0x8888aa}):tag==='base'||axle?new T.MeshPhongMaterial({vertexColors:true,shininess:22}):['head','brake'].includes(tag)?new T.MeshBasicMaterial({color:tag==='head'?0xeaffff:0xff1939}):new T.MeshLambertMaterial({map:mat.map,color:mat.color})
 if(tag==='head'||tag==='brake'){material.toneMapped=false;material.color.multiplyScalar(5)}
 if(tag==='paint')prepareDent(geo)
 let mesh=new T.Mesh(geo,material);mesh.castShadow=tag==='paint';mesh.name=tag;if(axle)mesh.position.copy(axle.position);root.add(mesh)}
 root.rotation.y=Math.PI
 return root
}
function actorTemplate(asset,i){
 asset.scene.traverse(m=>{if(!m.isMesh)return
 let mat=m.material
 if(mat.name.startsWith('Face_')){
  let geo=m.geometry=m.geometry.clone(),pos=geo.attributes.position
  geo.computeBoundingBox()
  let bottom=geo.boundingBox.min.y,h=geo.boundingBox.max.y-bottom
  for(let k=0;k<pos.count;k++){
   let t=(pos.getY(k)-bottom)/h
   let width=1+.21*Math.exp(-Math.pow((t-.19)/.155,2))
   pos.setX(k,pos.getX(k)*width)
  }
  geo.computeVertexNormals()
 }
 m.material=mat.name.startsWith('Face_')?new T.MeshPhongMaterial({map:portrait(mat.map,i),specular:0x231813,shininess:17,emissive:0x120907}):new T.MeshLambertMaterial({map:mat.map,color:mat.color,side:mat.side});m.material.userData.fabric=/Suit_|Knit_|Tee_|Camo/.test(mat.name)
 m.frustumCulled=false})
 return asset
}
function actor(o){
 let source=actors[o.n],model=clone(source.scene),mixer=new T.AnimationMixer(model)
 let cloth=['#4b75a0','#972e4a','#ffb047','#459888','#625c8c','#ee7443']
 let tint=cloth[(extras.length*7+o.n)%cloth.length]
 model.traverse(m=>{if(m.isMesh&&m.material.userData.fabric){
 m.material=m.material.clone();m.material.color.set(tint)}})
 let clip=source.animations.find(a=>a.name===(o.npc?'Idle':'Walk'))
 mixer.clipAction(clip).play()
 let obj={model,mixer,period:clip.duration,clips:source.animations,state:clip.name};extras.push(obj);return obj
}
export function walk(g,time,dist,mode="Walk"){
 let o=g.userData.person
 if(!o)return
 let key=o.n+(o.npc?10:0)
 if(!o.unit){let pool=pools.get(key)||[];pools.set(key,pool);o.unit=pool.pop()||actor(o);g.add(o.unit.model)}
 if(!o.npc&&o.unit.state!==mode){
 let a=o.unit,clip=a.clips.find(c=>c.name===mode)||a.clips.find(c=>c.name==='Walk')
 a.mixer.stopAllAction();a.mixer.clipAction(clip).play();a.state=mode;o.last=null}
 if(dist>18)time=Math.floor(time*10)/10
 if(time!==o.last)o.unit.mixer.setTime(time)
 o.last=time
}
export function recycle(g){
 let o=g.userData.person
 if(o?.unit){g.remove(o.unit.model);pools.get(o.n).push(o.unit);o.unit=null;o.last=null}
}
export function prepareCamera(camera,time){
 for(let o of crew){o.g.visible=o.g.position.distanceToSquared(camera.position)<38**2
 if(o.g.visible){o.g.userData.person=o;walk(o.g,time+o.n,0)}}
 for(let v of vehicleList){
 if(!v.g.visible)continue
 let dist=v.g.position.distanceToSquared(camera.position)
 if(dist>95**2)continue
 let idx=v.type*2+(dist>(v.g.userData.unit?7:11)**2?1:0)
 if(v.lamp)v.lamp.material.color.setHex(v.g.userData.braking?0xff633e:0xc80a28).multiplyScalar(v.g.userData.braking?7:3)
 if(v.idx===idx)continue
 if(v.model)v.g.remove(v.model)
 v.idx=idx;v.lods??=[];v.model=v.lods[idx]??=cars[idx].clone()
 let paint=v.model.getObjectByName('paint')
 if(paint){if(!finishes.has(v.color)){let m=paint.material.clone();m.color.set(v.color);finishes.set(v.color,m)}paint.material=finishes.get(v.color)}
 v.g.add(v.model)
 v.lamp=v.model.getObjectByName('brake')
 if(v.lamp&&!v.lamp.userData.unique){v.lamp.material=v.lamp.material.clone();v.lamp.userData.unique=true}
 let wheels=v.model.children.filter(m=>m.name.startsWith('Wheel_'))
 v.g.userData.roll=(dt,speed,turn)=>{for(let m of wheels){
 m.rotation.order='YXZ';m.rotation.x+=speed*dt/.33;m.rotation.y=m.name.startsWith('Wheel_F')?-turn*.33:0}}
 }}
export async function loadModels(patrol){
 await opt.ready
 let loader=new GLTFLoader(),env=environment()
 let result=await Promise.all([hyper,coupe,a,b,c,d,e].map(bytes=>(typeof bytes==='string'?loader.loadAsync(bytes):loader.parseAsync(bytes.buffer,''))))
 for(let item of result.slice(0,2))for(let far of [false,true])cars.push(carTemplate(item,far,env))
 actors.push(...result.slice(2).map(actorTemplate),actorTemplate(patrol,0))
}



