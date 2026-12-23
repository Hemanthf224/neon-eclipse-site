import * as T from 'three'
const W=1024,H=576,pi=Math.PI
function layer(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d')}
export function windshield(scene,car,wet,asphalt){
 const edge=layer(W,H),drop=layer(32,40)
 const tex=new T.CanvasTexture(edge.canvas);tex.colorSpace=T.SRGBColorSpace;tex.generateMipmaps=false;tex.minFilter=T.LinearFilter
 // Glass sits behind the dashboard and the A pillars, in front of the street.
 const pane=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}))
 pane.position.z=-2;car.add(pane)
 const tint=edge.createLinearGradient(0,0,0,H)
 tint.addColorStop(0,'#101b36d0');tint.addColorStop(.34,'#2266790c');tint.addColorStop(.75,'#19376026');tint.addColorStop(1,'#00000070')
 edge.fillStyle=tint;edge.fillRect(0,0,W,H)
 const grad=drop.createRadialGradient(12,10,1,16,20,15)
 for(let [v,c] of [[0,'#eeffffad'],[.21,'#acc8e225'],[.67,'#11182b82'],[.91,'#acdbffbd'],[1,'#ffffff00']])grad.addColorStop(v,c)
 drop.fillStyle=grad;drop.scale(1,1.16);drop.beginPath();drop.arc(16,17,15,0,pi*2);drop.fill()
 // Keep droplets and wipers on the GPU. Only a change in damage needs
 // a new full-pane texture upload. The windshield stays behind the dashboard.
 const dropMap=new T.CanvasTexture(drop.canvas)
 dropMap.colorSpace=T.SRGBColorSpace
 const mat=(map)=>new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,toneMapped:false})
 const beads=new T.InstancedMesh(new T.PlaneGeometry(),mat(dropMap),801)
 beads.frustumCulled=false
 beads.instanceMatrix.setUsage(T.DynamicDrawUsage)
 beads.count=0;pane.add(beads)
 const matrix=new T.Matrix4()
 const blade=layer(864,64)
 blade.scale(2,2);blade.translate(6,16);blade.lineCap='round'
 for(const [a,b,y,w,c] of [[0,256,0,9,'#080e18'],[0,246,-2,2,'#465165'],[76,421,0,7,'#090c15'],[78,419,-2,1,'#8693a8'],[193,282,0,10,'#191e29']]){
   blade.strokeStyle=c;blade.lineWidth=w;blade.beginPath();blade.moveTo(a,y);blade.lineTo(b,y);blade.stroke()
 }
 const bladeMap=new T.CanvasTexture(blade.canvas)
 bladeMap.colorSpace=T.SRGBColorSpace
 const wipers=[477,907].map(x=>{
   const pivot=new T.Group()
   pane.add(pivot);pivot.position.set(x/W-.5,.5-389/H,0)
   pivot.scale.set(1/W,1/H,1)
   const arm=new T.Mesh(new T.PlaneGeometry(432,32),mat(bladeMap))
   arm.position.x=210;pivot.add(arm);arm.renderOrder=4
   return arm
 })
 pane.renderOrder=1;beads.renderOrder=2
 let state=1,phase=0,wait=.85,elapsed=0,nextMirror=0,damage=0
 const drops=[],pivots=[477,907]
 function rain(n){for(let i=0;i<n;i++){
 let r=2.4+Math.random()**3*7.8
 drops.push({x:Math.random()*W,y:Math.random()*377,r,v:r*r*.39+Math.random()*1.8})}}
 rain(695)
 // Build each crack once, then scale the first fracture with impact damage.
 let cachedDamage=-1,initialized=false
 function crack(seed,x,y,r,threshold){
 const cracks=layer(384,384)
 cracks.translate(192,192);cracks.translate(-x,-y)
 const fracture=new T.Mesh(new T.PlaneGeometry(),mat(new T.CanvasTexture(cracks.canvas)))
 fracture.material.map.colorSpace=T.SRGBColorSpace
 fracture.renderOrder=3;fracture.visible=false;pane.add(fracture)
 fracture.position.set(x/W-.5,.5-y/H,0)
 let random=()=>{seed=seed*16807%2147483647;return seed/2147483647}
 let path=new Path2D(),last=[]
 for(let j=0;j<11;j++){
 let a=j*.571+random()*.25,d=r*(.3+random()*.88),u=x,v=y
 path.moveTo(u,v)
 for(let k=1;k<=7;k++){
 let angle=a+(random()-.5)*.84
 u+=Math.cos(angle)*d/7;v+=Math.sin(angle)*d/7;path.lineTo(u,v)
 if(k===2){last.push([u,v]);if(j&&random()>.4){path.lineTo(...last[j-1]);path.moveTo(u,v)}}
 if(random()<.31){path.lineTo(u+Math.cos(a+.67)*d*.23,v+Math.sin(a+.67)*d*.23);path.moveTo(u,v)}
 }}
 cracks.lineWidth=2;cracks.strokeStyle='#04112e83';cracks.stroke(path)
 cracks.lineWidth=.9;cracks.strokeStyle='#e1ffffde';cracks.stroke(path);return {fracture,threshold}
 }
 const breaks=[crack(13,813,143,135,16),crack(11,204,303,121,43),crack(19,679,306,85,78)]
 function draw(dt,speed){
 if(wait>0)wait-=dt
 if((state&&wait<=0)||phase>0){phase+=dt*(state===2?1.34:1.04)
 if(phase>=1){phase=0;wait=state===2?.05:Math.max(.19,1.67-speed*.045)}}
 let angle=pi+.058+1.45*(1-Math.cos(phase*2*pi))*.5

 rain(Math.floor((135+speed*6)*dt))
 let left=0
 for(let d of drops){
 d.y+=d.v*dt;d.x+=speed*.033*dt*(d.x-512)/26
 if(d.y>388||d.x<0||d.x>W)continue
 let wipe=false
 if(phase)for(let x of pivots){
 let dx=d.x-x,dy=d.y-389,len=Math.hypot(dx,dy)
 if(len>66&&len<423&&Math.abs(Math.atan2(-dy,-dx)-angle+pi)<.205){wipe=true;break}}
 if(wipe)continue
 if(left>800)continue
 matrix.makeScale(d.r/W,d.r*1.21/H,1)
 matrix.setPosition((d.x+d.r*.5)/W-.5,.5-(d.y+d.r*.605)/H,0)
 beads.setMatrixAt(left,matrix)
 drops[left++]=d
 }
 drops.length=left;beads.count=left
 if(left){
   beads.instanceMatrix.clearUpdateRanges()
   beads.instanceMatrix.addUpdateRange(0,left*16)
   beads.instanceMatrix.needsUpdate=true
 }
 if(cachedDamage!==damage){
   cachedDamage=damage
   for(const {fracture,threshold} of breaks){
     fracture.visible=damage>=threshold
     const size=384*(threshold===16?(51+damage*.84)/135:1)
     fracture.scale.set(size/W,size/H,1)
   }
 }
 for(const arm of wipers){
   arm.rotation.z=-angle
   arm.position.set(210*Math.cos(angle),-210*Math.sin(angle),0)
 }
 }
 // Share one horizontally flipped rear render between the three mirror apertures.
 const camera=new T.PerspectiveCamera(33,4.15,.18,85)
 const target=new T.WebGLRenderTarget(400,98,{minFilter:T.LinearFilter,magFilter:T.LinearFilter})
 const roadMap=asphalt.clone();roadMap.repeat.set(90,90)
 const road=new T.Mesh(new T.PlaneGeometry(510,510),new T.MeshBasicMaterial({map:roadMap,color:0x546382}))
 road.rotation.x=-pi/2;road.visible=false;scene.add(road);road.updateMatrixWorld(true)
 const surround=new T.Group();car.add(surround)
 const frames=[]
 for(let [side,from,to] of [[0,.245,.755],[-1,0,.32],[1,.68,1]]){
 let group=new T.Group();surround.add(group);frames.push({side,group})
 const w=side?.274:.523,h=side?.151:.137
 const face=new T.PlaneGeometry(w,h),uv=face.attributes.uv
 for(let i=0;i<4;i++)uv.setX(i,1-from-uv.getX(i)*(to-from))
 const mirror=new T.Mesh(face,new T.MeshBasicMaterial({map:target.texture,color:0xe2edff}))
 let housing=new T.Mesh(new T.BoxGeometry(w+.034,h+.033,.035),new T.MeshPhongMaterial({color:0x0c111d,shininess:42}))
 housing.position.z=-.019;group.add(housing,mirror)
 if(side){
 let stalk=new T.Mesh(new T.BoxGeometry(.04,.13,.035),new T.MeshPhongMaterial({color:0x273142}))
 stalk.position.set(side*.09,-.127,-.04);stalk.rotation.z=.42*side;group.add(stalk)
 }else{
 let stem=new T.Mesh(new T.BoxGeometry(.044,.11,.06),new T.MeshPhongMaterial({color:0x12161d}))
 stem.position.set(0,.11,-.03);group.add(stem)
 }
 let trim=new T.Mesh(new T.BoxGeometry(w,.002,.002),new T.MeshBasicMaterial({color:0x7788a1}));trim.position.set(0,-h/2,.001);group.add(trim)
 }
 function update(R,view,p,yaw,v,dt,t,harm,quality){
 if(!initialized){for(const {fracture} of breaks)R.initTexture(fracture.material.map);initialized=true}
 let height=2*Math.tan((view.aspect<1.45?75:68)*pi/360)
 pane.scale.set(height*2*view.aspect,height*2,1)
 for(let {side,group} of frames){
 group.position.set(side?side*(height*view.aspect*.5-.215):0,side?-.104:height*.338,-1)
 if(side){group.position.multiplyScalar(.73);group.scale.setScalar(.73)}
 group.rotation.y=-side*.12}
 elapsed+=dt;damage=harm
 if(elapsed>=(phase?.034:.102)||cachedDamage!==damage){draw(elapsed,Math.abs(v));elapsed=0}
 if(t<nextMirror)return false
 nextMirror=t+(quality<.9?.18:.107)
 camera.position.copy(p);camera.position.y=1.34
 camera.rotation.set(-.047,yaw+pi,0,'YXZ');camera.translateZ(-1.8)
 const old=R.getRenderTarget()
 wet.visible=false;road.visible=true
 R.setRenderTarget(target);R.render(scene,camera);R.setRenderTarget(old)
 wet.visible=true;road.visible=false;return true
 }
 return {update,toggle(){state=(state+1)%3;wait=0;return ['OFF','AUTO','FAST'][state]}}
}

