import {MeshoptSimplifier as opt} from 'meshoptimizer'
import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import pistol from './plasma-pistol.glb'
import smg from './pulse-smg.glb'
import rail from './railgun.glb'
import blade from './energy-blade.glb'
import quad from './quadcopter-drone.glb'
import moto from './sport-motorcycle.glb'
import cafe from './cafe-racer.glb'
import suit from './soldier.glb'
import towerA from './glass-office-tower.glb'
import towerB from './residential-tower.glb'
import towerC from './hotel-tower.glb'
const V=T.Vector3,pi=Math.PI,clamp=T.MathUtils.clamp,lerp=T.MathUtils.lerp
const group=(g,x=0,y=0,z=0)=>{let m=new T.Group;g.add(m);m.position.set(x,y,z);return m}
const box=new RoundedBoxGeometry(1,1,1,2,.22),ball=new T.SphereGeometry(.5,14,10)
const mat=(color,shine=24)=>new T.MeshPhongMaterial({color,shininess:shine,specular:0x44475a})
const rubber=mat(0x151827,9),webbing=mat(0x303643),armor=mat(0x424965,72),strip=new T.MeshBasicMaterial({color:0x3aefee})
function part(g,geo,material,x,y,z,w,h,d){
 let m=new T.Mesh(geo,material);m.scale.set(w,h,d);m.position.set(x,y,z);g.add(m);return m}
function collapse(g){
 g.updateMatrix()
 let groups=new Map
 for(let m of [...g.children]){
 if(!m.isMesh)continue
 m.updateMatrix();let b=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();b.applyMatrix4(m.matrix)
 if(!groups.has(m.material))groups.set(m.material,[])
 groups.get(m.material).push(b);g.remove(m)}
 for(let [material,list] of groups)g.add(new T.Mesh(mergeGeometries(list),material))
}
function glove(hand,side){
 // Right and left gloves in grip space. Four curled fingers, back plates and thumb.
 const s=side
 part(hand,ball,rubber,.029*s,0,.018,.059,.104,.103)
 part(hand,box,webbing,.034*s,-.006,.021,.041,.087,.086)
 for(let i=0;i<4;i++){
 let y=.034-i*.022,z=-.025+i*.002
 part(hand,ball,rubber,s*.026,y,z,.034,.024,.062).rotation.y=s*.28
 part(hand,ball,rubber,s*.002,y,z-.023,.056,.023,.027).rotation.z=.035
 part(hand,ball,webbing,-s*.02,y,z-.01,.022,.021,.037)
 part(hand,box,armor,.045*s,y,z+.015,.018,.018,.028)
 }
 part(hand,ball,rubber,-s*.021,.026,.019,.031,.038,.085).rotation.x=.41
 part(hand,ball,webbing,-s*.022,.041,-.015,.027,.026,.052).rotation.x=.15
 part(hand,box,armor,s*.056,0,.031,.016,.073,.056).rotation.z=.08*s
 part(hand,box,strip,s*.064,.002,.037,.004,.042,.005)
 part(hand,ball,rubber,.021*s,-.016,.061,.088,.092,.089)
 collapse(hand)
}
function sleeve(parent){
 let g=group(parent)
 let tube=(radius1,radius2,lo,hi,m)=>part(g,new T.CylinderGeometry(radius1,radius2,hi-lo,16),m,0,(hi+lo)/2,0,1,1,1)
 tube(.068,.038,0,1,webbing);tube(.046,.045,.025,.15,rubber);tube(.048,.047,.15,.168,strip)
 tube(.061,.049,.17,.55,armor)
 for(let s of [-1,1]){
 part(g,box,rubber,.052*s,.39,0,.014,.31,.055)
 part(g,box,strip,.061*s,.42,0,.004,.095,.007)
 }
 part(g,box,webbing,0,.35,.052,.057,.27,.019)
 for(let j=0;j<5;j++)part(g,box,rubber,0,.24+j*.048,.064,.048,.017,.006)
 for(let i=0;i<4;i++)tube(.06+i*.003,.059+i*.003,.58+i*.09,.62+i*.09,rubber)
 collapse(g);return g
}
function connect(g,from,to){
 let v=to.clone().sub(from)
 g.position.copy(from);g.scale.y=v.length();g.quaternion.setFromUnitVectors(new V(0,1,0),v.normalize())
}
function tune(root){
 root.traverse(m=>{
 if(!m.isMesh)return
 let a=m.material
 if(/Energy|Light_|LED/.test(a.name))m.material=new T.MeshBasicMaterial({color:a.name.includes('Orange')?0xff873d:a.name.includes('Violet')?0xae7aff:a.name.includes('Red')?0xff1641:0x60fbff})
 else if(!m.isSkinnedMesh)m.material=new T.MeshPhongMaterial({color:/Tyre|Tread|Sidewall/.test(a.name)?0x15151b:/Engine_Black|Cast_Black|Carbon|Seat_Black/.test(a.name)?0x262630:a.name==='Seat_Brown'?0x7f4432:a.name==="SciFi_White"?0x52637a:a.name==="SciFi_Grey"?0x303948:a.name==="Paint_White"?0x758699:a.color,map:a.map,side:a.side,shininess:48,specular:0x50546a,transparent:a.transparent,opacity:a.opacity})
 })
 return root
}
const loader=new GLTFLoader()
// Flatten small mechanical details per articulated node, keeping hinges independent.
function compact(root,ratio){
 function visit(node){
 let list=[]
 for(let child of [...node.children]){
 if(!child.isMesh){visit(child);continue}
 child.updateMatrix()
 let src=child.geometry.clone().applyMatrix4(child.matrix),geo=new T.BufferGeometry()
 for(let k of ['position','normal']){
 let v=src.attributes[k],arr=new Float32Array(v.count*3)
 for(let i=0;i<v.count;i++)arr.set([v.getX(i),v.getY(i),v.getZ(i)],i*3)
 geo.setAttribute(k,new T.BufferAttribute(arr,3))}
 let col=child.material.color,n=geo.attributes.position.count,colors=new Float32Array(n*3)
 for(let i=0;i<n;i++)col.toArray(colors,i*3)
 geo.setAttribute('color',new T.BufferAttribute(colors,3));geo.setIndex(src.index)
 list.push(geo);node.remove(child)
 }
 if(list.length){
 let g=mergeGeometries(list)
 let [idx]=opt.simplify(new Uint32Array(g.index.array),g.attributes.position.array,3,Math.max(3,3*Math.round(g.index.count*ratio/3)),.012)
 g.setIndex(new T.BufferAttribute(idx,1))
 node.add(new T.Mesh(g,new T.MeshPhongMaterial({vertexColors:true,specular:0x424762,shininess:44})))}
 }
 visit(root)
}
export async function loadGear(){
 await opt.ready
 const models=await Promise.all([pistol,smg,rail,blade,quad,moto,cafe,suit,towerA,towerB,towerC].map(bytes=>(typeof bytes==='string'?loader.loadAsync(bytes):loader.parseAsync(bytes.buffer,''))))
 const roots=models.map(a=>tune(a.scene))
 for(let i of [5,6])compact(roots[i],.26)
 for(let i of [8,9,10])roots[i].traverse(m=>{
 if(!m.isMesh)return
 let a=m.material
 m.material=new T.MeshLambertMaterial({color:a.color,map:a.map})
 })
 return {patrol:await (typeof suit==='string'?loader.loadAsync(suit):loader.parseAsync(suit.buffer,'')),arms:makeArms(roots.slice(0,4)),quad:roots[4],bikes:roots.slice(5,7),rider:roots[7],towers:roots.slice(8)}
}
function makeArms(weapons){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(58,1,.018,4)
 scene.add(new T.HemisphereLight(0x363778,0x171139,.14))
 for(let [c,x,y,z] of [[0x80eaff,-2,2,-1],[0xff4276,2,.5,-1],[0xffead1,-1,3,4]]){
 let l=new T.DirectionalLight(c,2.4);l.position.set(x,y,z);scene.add(l)}
 const root=group(scene),palm=group(root),support=group(root),armL=sleeve(scene),armR=sleeve(scene)
 glove(palm,1);glove(support,-1)
 const holders=[],cells=[],muzzles=[]
 for(let [i,g] of weapons.entries()){
 let h=group(root);holders.push(h);h.add(g)
 let scale=[1.29,1,.82,1][i]
 h.scale.setScalar(scale)
 g.rotation.y=pi;g.position.set(0,[-.072,-.065,-.056,-.13][i],[-.077,-.074,-.037,0][i])
 let cell=g.getObjectByName(i===0?'Power_Cell':'Drum_Cell')
 if(i===2){
 cell=group(g,0,.08,.07);part(cell,box,armor,0,-.028,0,.055,.115,.06);part(cell,box,strip,0,-.067,0,.056,.009,.061)}
 cells.push(cell?{cell,base:cell.position.clone()}:null)
 let muzzle=group(h,0,[.071,.089,.126,0][i],[-.258,-.335,-.725,0][i]);muzzles.push(muzzle)
 }
 // Luminous rear sights and recessed breech detailing
 for(let [i,h] of holders.slice(0,3).entries()){
 let z=[.027,.18,.28][i],y=[.103,.133,.167][i]
 for(let s of [-1,1]){
 part(h,box,rubber,s*.014,y,z,.009,.016,.026)
 part(h,box,strip,s*.014,y+.004,z+.014,.006,.004,.001)
 }
 }
 let slide=group(holders[0])
 part(slide,box,rubber,0,.065,.027,.042,.045,.011)
 part(slide,box,armor,0,.067,.034,.034,.033,.006)
 part(slide,box,strip,0,.062,.038,.018,.002,.002)
 for(let s of [-1,1]){
 for(let i=0;i<7;i++)part(slide,box,rubber,s*.0205,.067,.016-i*.005,.003,.033,.0023).rotation.x=-.27
 part(slide,box,armor,s*.020,.087,-.09,.004,.007,.14)
 part(slide,box,rubber,s*.021,.055,-.153,.004,.031,.051)
 for(let j=0;j<4;j++)part(slide,box,webbing,s*.024,.055,-.14-j*.01,.004,.02,.006)
 }
 for(let j=0;j<10;j++)part(slide,box,rubber,0,.095,-.035-j*.01,.03,.005,.006)
 collapse(slide)
 let flame=group(root)
 let hot=new T.MeshBasicMaterial({color:0xffefb5,transparent:true,blending:T.AdditiveBlending,depthWrite:false})
 for(let i=0;i<7;i++){let f=part(flame,ball,hot,0,0,-.04,.018,.018,.18);f.rotation.set(Math.sin(i*2)*.42,Math.cos(i*2)*.42,0)}
 let burst=new T.PointLight(0xff7428,0,1.5);root.add(burst)
 let since=2,aim=0,previous=0,swap=0,step=0,lastReload=0
 const handHome=[new V(-.029,-.019,.012),new V(-.012,.038,-.22),new V(-.012,.032,-.32),new V(-.028,-.096,0)]
 function shoot(){since=0}
 function update(dt,t,index,moving,zoom,reload,sound){
 if(index!==previous){swap=1;since=2;previous=index}
 let sword=index===3
 aim=T.MathUtils.damp(aim,zoom&&!reload&&!sword?1:0,16,dt)
 step+=dt*(moving?10:2)
 let kick=Math.exp(-since*18)*[1,.63,1.4,0][index],slash=sword?Math.sin(pi*clamp(since/.35,0,1)):0
 let q=reload>0?1-reload/1.52:0
 const smooth=(a,b)=>T.MathUtils.smoothstep(q,a,b)
 let lift=smooth(0,.22)-smooth(.78,1),pull=smooth(.24,.43)-smooth(.53,.73),reach=smooth(.04,.23)-smooth(.73,.92)
 if(lastReload>0&&q>0){for(let [u,f] of [[.25,380],[.69,620],[.84,870]])if(lastReload<u&&q>=u)sound(f,.079,92)}
 lastReload=q
 let wave=(moving?.009:.0015)*(1-aim),drift=Math.sin(step)*wave
 let z=[-.438,-.52,-.674,-.415][index],y=[-.17,-.202,-.247,-.154][index]
 root.position.set(lerp([.142,.159,.185,.185][index],0,aim)+drift+.016*lift-.39*slash,
 lerp(y,[-.116,-.204,-.209,-.13][index],aim)+Math.sin(step*2)*wave*.53+.089*lift-.19*Math.sin(swap*pi*.5)+kick*.015+.052*slash,
 z+.053*kick+.027*lift-.015*aim)
 root.rotation.order='YXZ'
 root.rotation.set((sword?-.54:.082)*(1-aim)+kick*.166+.31*lift+.43*slash,
 (sword?0:.19)*(1-aim)+.69*lift,-.045*(1-aim)-.63*lift+.035*kick+1.56*slash)
 holders.forEach((h,i)=>h.visible=i===index)
 slide.position.z=kick*.018+Math.sin(Math.PI*smooth(.79,.94))*.028;let cell=cells[index]
 if(cell){
 cell.cell.position.copy(cell.base);cell.cell.position.y-=pull*.28
 cell.cell.position.x+=pull*.105
 cell.cell.visible=q<.45||q>.5}
 let base=handHome[index],dest=new V(-.014,[-.098,-.06,-.039,0][index],[-.006,-.1,-.086,0][index])
 support.position.copy(base).lerp(dest,reach)
 support.position.y-=pull*.264;support.position.x-=pull*.11
 support.rotation.set(lerp(index===0?-.35:-.82,.12,reach),-.12,.12)
 root.updateMatrixWorld(true)
 connect(armR,palm.localToWorld(new V(.024,-.024,.064)),new V(.36,-.36,.025))
 connect(armL,support.localToWorld(new V(-.03,-.02,.055)),new V(-.26,-.36,.04))
 let point=muzzles[index].position.clone().multiplyScalar(holders[index].scale.x)
 flame.position.copy(point);burst.position.copy(point)
 flame.visible=since<.052&&!sword;flame.rotation.z=t*103;flame.scale.setScalar(.85+.38*Math.sin(t*194))
 hot.color.set([0xffda84,0x6dffff,0xb67dff,0xffffff][index]);burst.color.copy(hot.color);burst.intensity=flame.visible?.54:0
 since+=dt;swap=Math.max(0,swap-dt*5)
 return aim
 }
 function render(R,aspect){
 camera.aspect=aspect;camera.fov=58-aim*8;camera.updateProjectionMatrix()
 R.autoClear=false;R.clearDepth();R.render(scene,camera);R.autoClear=true
 }
 return {update,render,shoot}
}
export function drone(g,model){
 let unit=model.clone();g.add(unit);unit.scale.setScalar(3);unit.position.y=-.52
 let rotors=[];unit.traverse(m=>{if(m.name.startsWith('Rotor_'))rotors.push(m)})
 let eye=part(unit,ball,new T.MeshBasicMaterial({color:0xff163c}),0,.111,.15,.064,.052,.034)
 g.userData.run=(dt,t,player)=>{
 g.rotation.order='YXZ';g.rotation.y=Math.atan2(player.x-g.position.x,player.z-g.position.z)
 unit.rotation.z=.095*Math.sin(t*3+g.id);unit.rotation.x=.06*Math.cos(t*4)
 rotors.forEach((m,i)=>m.rotation.y+=(i%2?1:-1)*dt*76)
 eye.material.color.set(g.delay>3?0x55ffff:g.delay<.35?0xffffac:0xff1338)}
}
export function mountRider(root){
 root.rotation.y=pi;root.position.set(0,-.093,.32);root.scale.setScalar(.94)
 const bone=n=>root.getObjectByName(n)
 bone('Spine').rotation.x=.46;bone('Chest').rotation.x=.34;bone('Neck').rotation.x=-.53;bone('Head').rotation.x=-.25
 for(let side of ['L','R']){
 let s=side==='L'?1:-1
 bone('UpperLeg_'+side).rotation.set(-1.31,0,.29*s)
 bone('LowerLeg_'+side).rotation.x=1.72
 bone('Foot_'+side).rotation.x=-.23
 bone('UpperArm_'+side).rotation.set(-1.74,.04*s,-.4*s)
 bone('LowerArm_'+side).rotation.set(-.68,.12*s,-.23*s)
 }
}
export function bike(g,asset){
 let body=group(g);body.add(asset);asset.rotation.y=pi
 let wheels=['Wheel_Front','Wheel_Rear'].map(name=>asset.getObjectByName(name))
 let stand=asset.getObjectByName('Side_Stand')
 let fork=asset.getObjectByName('Fork'),lean=0
 g.userData.body=body
 g.userData.move=(dt,speed,r)=>{
 lean=T.MathUtils.damp(lean,r*clamp(speed/25,-.4,1)*.45,7,dt)
 body.rotation.z=-lean;fork.rotation.y=-r*.19;stand.visible=false
 wheels.forEach(m=>m.rotation.x+=speed*dt/.315)}
 g.userData.stop=()=>{body.rotation.z=0;fork.rotation.y=0;stand.visible=true;lean=0}
}



// Separate near-field camera keeps the cabin from clipping through the street.
export function cabin(radar){
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(68,1,.016,6)
 const car=group(scene),motor=group(scene),wheel=group(car,0,-.355,-.61),bars=group(motor,0,-.231,-.64)
 const violet=new T.MeshBasicMaterial({color:0xff3267}),white=new T.MeshBasicMaterial({color:0xe7fbff})
 const dark=mat(0x0c111c,18),metal=mat(0x777f8b,80),leather=mat(0x191e2e,16),red=mat(0x9e1a35,68)
 let warm=new T.DirectionalLight(0xffbd97,2.5);warm.position.set(-1,2,3)
 let neon=new T.DirectionalLight(0x45dfff,2.3);neon.position.set(1,2,-3)
 let pink=new T.DirectionalLight(0xff3666,1.6);pink.position.set(-3,1,-2)
 scene.add(new T.HemisphereLight(0x363778,0x171139,.14),warm,neon,pink)
 const block=(g,m,...v)=>part(g,box,m,...v)
 function rod(g,m,r,a,b){
 let v=new V(...a),d=new V(...b).sub(v),mid=v.addScaledVector(d,.5)
 let obj=part(g,new T.CylinderGeometry(r,r,d.length(),12),m,...mid.toArray(),1,1,1)
 obj.quaternion.setFromUnitVectors(new V(0,1,0),d.normalize());return obj}
 const ring=(g,m,x,y,z,r,w,arc=2*pi)=>part(g,new T.TorusGeometry(r,w,12,64,arc),m,x,y,z,1,1,1)
 // Windshield surround, instrument binnacle, vents and inset trim.
 block(car,dark,0,-.504,-1.14,3.6,.42,.52)
 block(car,leather,0,-.415,-.96,3.34,.147,.205)
 block(car,armor,0,-.414,-.854,3.3,.024,.029)
 block(car,strip,0,-.393,-.856,3.3,.006,.022)
 block(car,leather,0,.746,-.986,3.65,.31,.3)
 block(car,rubber,0,.598,-.976,3.5,.025,.089)
 block(car,dark,0,-.343,-.994,.598,.245,.21)
 block(car,armor,0,-.226,-.973,.579,.024,.142)
 block(car,rubber,0,-.216,-.976,.596,.018,.146)
 for(let side of [-1,1]){
 let s=side
 rod(car,dark,.075,[s*1.53,.73,-1.21],[s*.94,-.38,-1.02])
 rod(car,armor,.017,[s*1.45,.72,-1.21],[s*.878,-.38,-1.02])
 block(car,rubber,s*.594,-.35,-.87,.415,.1,.099)
 for(let j=0;j<5;j++)block(car,armor,s*.594,-.382+j*.015,-.816,.385,.005,.017)
 for(let x of [-1,1])block(car,metal,s*.594+x*.148,-.351,-.804,.006,.065,.009)
 for(let j=0;j<12;j++)block(car,j%4?webbing:armor,s*(.344+j*.043),-.292,-1.13,.016,.006,.13)
 }
 // Dash switch bank, engine start bezel, fine leather seam and wheel stitching
 for(let i=-2;i<=2;i++){
 block(car,dark,i*.061,-.439,-.75,.055,.031,.018)
 block(car,i===0?violet:strip,i*.061,-.439,-.739,.02,.003,.003)
 }
 for(let i=0;i<58;i++){
 let a=i*2*pi/58
 block(wheel,webbing,Math.cos(a)*.17,Math.sin(a)*.17,.021,.008,.0016,.001).rotation.z=a+1
 }
 ring(car,metal,-.341,-.383,-.802,.032,.004)
 ring(car,violet,-.341,-.383,-.801,.025,.002)
 ring(wheel,rubber,0,0,0,.179,.023)
 ring(wheel,armor,0,0,.021,.179,.0016)
 ring(wheel,violet,0,0,.001,.179,.024,.116).rotation.z=1.513
 for(let s of [-1,1]){
 block(wheel,armor,s*.102,0,0,.164,.043,.024).rotation.z=s*.21
 block(wheel,dark,s*.107,.004,.014,.074,.03,.01)
 for(let j=0;j<3;j++)block(wheel,j===1?strip:webbing,s*(.083+j*.018),.006,.02,.014,.008,.004)
 rod(wheel,metal,.009,[s*.045,-.035,0],[s*.075,-.158,0])
 block(wheel,metal,s*.129,.02,-.047,.038,.146,.009)
 }
 block(wheel,leather,0,0,.014,.162,.115,.052)
 block(wheel,armor,0,0,.044,.078,.044,.009)
 for(let j=-1;j<=1;j++)block(wheel,strip,j*.014,0,.05,.008,.02,.003).rotation.z=-.45
 // Exposed handlebars with clamp bolts, switches, levers and cables.
 part(motor,ball,red,0,-.396,-.41,.478,.361,.57)
 part(motor,ball,leather,0,-.388,-.414,.146,.365,.552)
 part(motor,new T.CylinderGeometry(.055,.055,.021,32),rubber,0,-.205,-.42,1,1,1)
 ring(motor,metal,0,-.194,-.42,.049,.006).rotation.x=-pi/2
 block(motor,armor,0,-.19,-.42,.047,.007,.02)
 for(let s of [-1,1]){
 rod(bars,metal,.018,[0,-.045,0],[s*.197,.007,0])
 rod(bars,armor,.019,[s*.19,.007,0],[s*.431,.027,.058])
 rod(bars,rubber,.025,[s*.285,.015,.03],[s*.452,.026,.069])
 rod(bars,metal,.014,[s*.245,.004,0],[s*.27,-.26,-.075])
 rod(bars,metal,.006,[s*.26,.025,.01],[s*.42,.061,-.015])
 block(bars,rubber,s*.254,.012,.025,.065,.075,.066)
 block(bars,s===1?violet:strip,s*.254,.031,.06,.033,.016,.008)
 block(bars,webbing,s*.25,.005,.06,.042,.014,.009)
 for(let j=0;j<3;j++)rod(bars,metal,.007,[s*(.135+.019*j),-.013,-.016],[s*(.135+.019*j),-.013,.025])
 let cable=new T.QuadraticBezierCurve3(new V(s*.28,.013,.011),new V(s*.21,.133,-.105),new V(s*.068,-.09,-.11))
 part(bars,new T.TubeGeometry(cable,14,.006,7,false),dark,0,0,0,1,1,1)
 }
 block(bars,armor,0,-.052,.011,.294,.064,.043)
 block(bars,dark,0,.015,-.067,.277,.14,.046)
 block(bars,metal,0,.081,-.063,.245,.009,.049)
 for(let g of [bars,wheel,motor,car])collapse(g)
 const canvas=document.createElement('canvas');canvas.width=640;canvas.height=240
 let ctx=canvas.getContext('2d'),map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.minFilter=T.LinearFilter;map.generateMipmaps=false
 let display=new T.MeshBasicMaterial({map})
 part(car,new T.PlaneGeometry(.31,.117),display,0,-.298,-.84,1,1,1)
 part(bars,new T.PlaneGeometry(.252,.109),display,0,.016,-.042,1,1,1)
 let hands=[-1,1].map(s=>{let hand=group(scene);glove(hand,s);return {s,hand,arm:sleeve(scene)}})
 let gps=new T.CanvasTexture(radar);gps.colorSpace=T.SRGBColorSpace;gps.minFilter=T.LinearFilter;gps.generateMipmaps=false
 let bezel=block(car,rubber,.529,-.328,-.787,.297,.269,.052)
 bezel.rotation.y=-.28
 let nav=part(car,new T.PlaneGeometry(.222,.222),new T.MeshBasicMaterial({map:gps}),.519,-.33,-.75,1,1,1);nav.rotation.y=-.28
 let timer=0,refreshGPS=false
 function update(dt,t,idx,v,steer,acc,gear,rpm,brake,boost){
 let bike=idx>=2;motor.visible=bike;car.visible=!bike
 let parent=bike?bars:wheel
 wheel.rotation.z=-steer*1.36
 bars.rotation.y=-steer*.157;bars.rotation.z=-steer*.064
 red.color.setHex(idx===2?0xa91d32:0x17584e)
 violet.color.setHex(idx===1?0x14effa:0xff355d)
 let bob=.0012*Math.sin(t*38)*Math.min(1,Math.abs(v)/14)
 scene.position.y=bob
 scene.updateMatrixWorld(true)
 for(let {s,hand,arm} of hands){
 if(hand.parent!==parent)parent.add(hand)
 hand.position.set(s*(bike?.35:.16),bike?.014:.042,bike?.05:.001)
 hand.rotation.set(bike?-.47:0,bike?-.19*s:.15*s,bike?s*1.57:-s*.13)
 hand.scale.setScalar(bike?1.15:1.14)
 let wrist=hand.localToWorld(new V(.027*s,-.019,.058))
 wrist.y-=bob
 connect(arm,wrist,new V(s*(bike?.485:.35),-.52,.07))
 }
 timer-=dt;refreshGPS=timer<=0
 if(timer<=0){
 timer=.075;gps.needsUpdate=true;ctx.fillStyle='#060d16';ctx.fillRect(0,0,640,240)
 let hue=brake?'#ff4a57':boost?'#ffb43e':'#41fbfa'
 ctx.fillStyle='#162d45';ctx.fillRect(0,0,640,10)
 for(let i=0;i<38;i++){ctx.fillStyle=i>rpm*38?'#1d334b':i>31?'#ff4169':hue;ctx.fillRect(18+i*16,20,12,25)}
 ctx.textAlign='center';ctx.font='italic 900 119px Arial';ctx.fillStyle='white';ctx.fillText(String(Math.round(Math.abs(v)*3.6)).padStart(3,'0'),318,169)
 ctx.fillStyle=hue;ctx.font='bold 29px monospace';ctx.fillText('KM/H',319,214)
 ctx.font='bold 67px monospace';ctx.fillText(gear,106,150)
 ctx.font='bold 28px monospace';ctx.fillText('GEAR',106,184);ctx.fillText(brake?'BRAKE':boost?'BOOST':['AERO','GT-12','R / 9','CAFE'][idx],545,99)
 ctx.fillText(String(Math.round(rpm*85)*100),530,146);ctx.fillText('RPM',530,181)
 map.needsUpdate=true}
 }
 function render(R,aspect){
 cam.aspect=aspect;cam.fov=aspect<1.45?75:68;cam.updateProjectionMatrix()
 R.autoClear=false;R.clearDepth();R.render(scene,cam);R.autoClear=true}
 return {render,update,car,get refreshGPS(){return refreshGPS}}
}
