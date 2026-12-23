import * as T from 'three'
const clamp=T.MathUtils.clamp,grid=n=>Math.round(n/40)*40
const drivable=(x,z)=>Math.max(Math.abs(x),Math.abs(z))<245&&Math.min(Math.abs(x-grid(x)),Math.abs(z-grid(z)))<5.85
function sight(a,b){
 for(let j=1;j<14;j++){let k=j/14;if(!drivable(a.x+(b.x-a.x)*k,a.z+(b.z-a.z)*k))return false}
 return true
}
function waypoint(a,p){
 if(sight(a,p))return p
 let x=grid(a.x),z=grid(a.z),tx=grid(p.x),tz=grid(p.z)
 if(Math.hypot(a.x-x,a.z-z)>3.2){
 if(Math.abs(a.x-x)<Math.abs(a.z-z))z=clamp(Math.round((a.z+Math.sign(p.z-a.z)*19)/40)*40,-240,240)
 else x=clamp(Math.round((a.x+Math.sign(p.x-a.x)*19)/40)*40,-240,240)
 }else if(Math.abs(tx-x)>Math.abs(tz-z))x+=40*Math.sign(tx-x)
 else z+=40*Math.sign(tz-z)
 return {x,z}
}
export function police(vehicle,box,halo){
 let patrol=[],heat=0,lost=0,hold=0,seen=0,channel,siren,volume,next=0,closest=Infinity
 for(let i=0;i<3;i++){
 let g=vehicle(0,0,'#172333',1);g.userData.unit=true
 g.visible=false;let lamps=[]
 box(0,1.36,.12,1.55,.12,.28,'#12152a',false,g)
 for(let s of [-1,1]){
 let color=s<0?'#ff173c':'#178bff'
 let lamp=box(.38*s,1.45,.12,.7,.13,.27,color,true,g)
 let glow=new T.Group();g.add(glow);halo(.38*s,1.57,.12,3.7,2,color,glow)
 lamps.push({lamp,glow})
 box(s*1.006,.64,0,.055,.36,1.69,'#c5d6f0',false,g)
 box(s*1.045,.64,0,.01,.11,1.6,'#193262',true,g)
 }
 patrol.push({g,lamps,v:0,active:false})
 }
 function deploy(c,p,yaw,i){
 let x=p.x,z=p.z
 for(let j=0;j<12;j++){
 let a=yaw+(j%4)*Math.PI/2,d=18+i*8+5*Math.floor(j/4)
 let u=p.x+Math.sin(a)*d,w=p.z+Math.cos(a)*d
 if(drivable(u,w)){x=u;z=w;break}}
 c.g.position.set(x,0,z);c.g.rotation.y=Math.atan2(x-p.x,z-p.z);c.v=6;c.active=true;c.g.visible=true
 }
 function crime(p,yaw,amount,t){
 if(t<next)return
 next=t+1.05;lost=0;heat=Math.min(3,heat+amount)
 for(let i=0;i<heat;i++)if(!patrol[i].active)deploy(patrol[i],p,yaw,i)
 }
 function reset(){
 heat=hold=lost=seen=next=0
 for(let c of patrol)c.active=c.g.visible=false
 if(volume)volume.gain.value=0
 }
 function audio(ac,t,run){
 if(!ac)return
 if(!siren&&heat){
 channel=ac;siren=ac.createOscillator();siren.type='triangle';volume=ac.createGain();volume.gain.value=0
 siren.connect(volume).connect(ac.destination);siren.start()}
 if(siren){siren.frequency.setTargetAtTime(745+239*Math.sin(t*6.4),ac.currentTime,.033)
 volume.gain.setTargetAtTime(run&&heat?.051*clamp(1-closest/58,0,1):0,ac.currentTime,.06)}
 }
 function update(p,yaw,speed,dt,t){
 if(!heat)return
 closest=1e4;seen=0
 for(let [i,c] of patrol.entries()){
 if(!c.active)continue
 let {g,lamps}=c,a=g.position,d=Math.hypot(p.x-a.x,p.z-a.z)
 closest=Math.min(closest,d)
 if(d<38&&sight(a,p)||d<11)seen++
 let w=waypoint(a,p),target=Math.atan2(a.x-w.x,a.z-w.z),diff=target-g.rotation.y
 let turn=clamp(Math.atan2(Math.sin(diff),Math.cos(diff)),-3.1*dt,3.1*dt)
 g.rotation.y+=turn
 let v=Math.min(15+heat*3+i,Math.max(0,(d-3.6-i)*1.62+Math.abs(speed)*.58))
 if(d<4+i*.6)v=0
 if(Math.cos(diff)<.52)v*=.22
 for(let other of patrol)if(other.active&&other!==c){
 let dx=other.g.position.x-a.x,dz=other.g.position.z-a.z
 if(dx*dx+dz*dz<24&&dx*Math.sin(g.rotation.y)+dz*Math.cos(g.rotation.y)<0)v*=.14}
 c.v=T.MathUtils.damp(c.v,v,v<c.v?9:1.85,dt)
 let x=a.x-Math.sin(g.rotation.y)*c.v*dt,z=a.z-Math.cos(g.rotation.y)*c.v*dt
 if(drivable(x,z))a.set(x,0,z)
 else{let u=grid(a.x),b=grid(a.z);a.x=T.MathUtils.damp(a.x,u,3,dt);a.z=T.MathUtils.damp(a.z,b,3,dt)}
 g.userData.roll?.(dt,c.v,turn*4)
 for(let [k,l] of lamps.entries()){
 let on=(Math.floor(t*7+i)%2)===k;l.lamp.visible=on;l.glow.visible=on}
 }
 lost=seen?0:lost+dt
 hold=closest<6.6&&Math.abs(speed)<2.5?hold+dt:Math.max(0,hold-dt*2)
 if(lost>8){reset();return 'escaped'}
 if(hold>4){reset();return 'arrest'}
 }
 return {patrol,crime,update,reset,audio,get heat(){return heat},get closest(){return closest},
 status(){return !heat?'':('★'.repeat(heat)+'   '+(hold>.05?'DETAINING '+Math.round(hold*25)+'%':lost>.25?'SEARCH  '+Math.ceil(8-lost)+'s':'PURSUIT  '+Math.round(closest)+' m'))}}
}

// Shared sparse displacement basis. Only front panel vertices change.
// Precompute the sine/cosine pattern once for each source geometry.
const dents=new WeakMap()
export function prepareDent(geometry){
 if(dents.has(geometry))return dents.get(geometry)
 const pos=geometry.attributes.position.array
 const data=[]
 for(let j=0;j<pos.length;j+=3){
   const x=pos[j],y=pos[j+1],z=pos[j+2]
   if(z<=1.19)continue
   const ripple=Math.sin(27*x+3*y)*Math.cos(21*z)
   const w=.0105*(z-1.19)
   data.push(j,w*ripple*.043,w*(.19+ripple*.095),-w*(.46+ripple*.08))
 }
 const basis=new Float64Array(data)
 dents.set(geometry,basis)
 return basis
}
export function deform(g){
 const damage=g.userData.damage||0,side=g.userData.side||0
 const paint=g.getObjectByName('paint')
 if(!paint)return
 const state=paint.userData
 if((state.applied===damage&&state.side===side)||(!damage&&!state.original))return
 if(!state.original){
   const original=state.original=paint.geometry
   const local=new T.BufferGeometry()
   local.setIndex(original.index)
   for(const [key,attribute] of Object.entries(original.attributes)){
     local.setAttribute(key,key==='position'||key==='normal'?attribute.clone():attribute)
   }
   paint.geometry=local
 }
 const basis=prepareDent(state.original)
 const src=state.original.attributes.position.array
 const pos=paint.geometry.attributes.position
 for(let k=0;k<basis.length;k+=4){
   const j=basis[k],w=damage*(1-.39*Math.abs(src[j]-side))
   pos.array[j]=src[j]+w*basis[k+1]
   pos.array[j+1]=src[j+1]+w*basis[k+2]
   pos.array[j+2]=src[j+2]+w*basis[k+3]
 }
 pos.needsUpdate=true
 if(!damage&&state.original.attributes.normal){
   paint.geometry.attributes.normal.copyArray(state.original.attributes.normal.array)
   paint.geometry.attributes.normal.needsUpdate=true
 }else paint.geometry.computeVertexNormals()
 paint.geometry.computeBoundingSphere()
 state.applied=damage;state.side=side
}
