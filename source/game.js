import {vehicleEffects,viewCulling,facadePlanes} from './frame-budget.js'
import {environment,reflection} from './SceneEnvironment'
import {cityProps,streetBatches} from './CityProps'
import {postProcessing} from './PostProcessing'
import {time,windows,wetRoad,hologram,metal} from './CyberShaders'
import {ZZFX} from 'zzfx'
import {police,deform} from './pursuit.js'
import {windshield} from './glass.js'
import {street} from './street.js'
import {cabin} from './gear.js'
import posters from './ads.png'
import {loadGear,drone,mountRider,bike} from './gear.js'
import {surfaces} from './materials.js'
import {Reflector} from 'three/examples/jsm/objects/Reflector.js'
import {motor,human,loadModels,prepareCamera,walk,recycle} from './assets.js'
import * as T from 'three'
const $=id=>document.getElementById(id),menu=$('menu'),hud=$('hud'),R=new T.WebGLRenderer({antialias:false,powerPreference:"high-performance"}),S=new T.Scene,C=new T.PerspectiveCamera(65,1,.04,420),V=T.Vector3
async function run(){
menu.innerHTML="<small>LOADING CITY LIGHTS</small>"
document.body.append(R.domElement);S.add(C)
let clearView=false,quality=1,scale=1
function resize(){C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix();R.setPixelRatio(Math.min(1.5,Math.max(1,devicePixelRatio))*quality);R.setSize(innerWidth,innerHeight)}
window.onresize=()=>{resize();lastPaused=0};resize()
const sky=environment(S,C,R),compose=postProcessing(R),lampSites=[]
let seed=97
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
const cyan='#24fffa',pink='#ff1975',gold='#ffba47',blue='#848aff',dark='#111526',colors=[cyan,pink,gold,blue],cube=new T.BoxGeometry(),batch=[[],[]]
function group(x=0,y=0,z=0,parent=S){let g=new T.Group;parent.add(g);g.position.set(x,y,z);return g}
function box(x,y,z,w,h,d,c,lit=false,g=null){
if(!g){batch[+lit].push([x,y,z,w,h,d,c]);return}
let m=new T.Mesh(cube,new (lit?T.MeshBasicMaterial:T.MeshLambertMaterial)({color:c}));if(lit){m.material.toneMapped=false;m.material.color.multiplyScalar(4)}g.add(m);m.position.set(x,y,z);m.scale.set(w,h,d);return m}
function texture(w,h,draw){let a=document.createElement('canvas');a.width=w;a.height=h;draw(a.getContext('2d'));let t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace;return t}
const glow=texture(128,128,a=>{let g=a.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'white');g.addColorStop(.27,'#ffffff60');g.addColorStop(1,'#ffffff00');a.fillStyle=g;a.fillRect(0,0,128,128)})
function halo(x,y,z,w,h,c,g=sector){let m=new T.Sprite(new T.SpriteMaterial({map:glow,color:c,transparent:true,opacity:.58,depthWrite:false,blending:T.AdditiveBlending}));m.scale.set(w,h,1);m.position.set(x,y,z);g.add(m)}
function plane(x,y,z,w,h,mat,ry=0,flat=false){let m=new T.Mesh(new T.PlaneGeometry(w,h),mat);sector.add(m);m.position.set(x,y,z);m.rotation.y=ry;if(flat)m.rotation.x=-Math.PI/2;return m}

const signage=new Map()
function litSign(map){
 if(!signage.has(map))signage.set(map,new T.MeshBasicMaterial({map,color:new T.Color(4,4,4),toneMapped:false}))
 return signage.get(map)
}
let signs={}
function sign(x,y,z,label,c,angle=0,w=10,h=2.4){
let key=label+c
let map=signs[key]??=texture(768,192,a=>{a.fillStyle='#090a20';a.fillRect(0,0,768,192);a.strokeStyle=a.fillStyle=c;a.lineWidth=7;a.strokeRect(6,6,756,180);a.shadowBlur=22;a.shadowColor=c;a.font='900 italic 113px Arial';a.textAlign='center';a.fillText(label,384,136,710)})
plane(x,y,z,w,h,litSign(map),angle);halo(x+Math.sin(angle),y,z+Math.cos(angle),w*1.7,h*2,c)}
let [{asphalt,normal,shops,facades,sidewalk,cladding},gear]=await Promise.all([surfaces(),loadGear()])
let adMap=await new T.TextureLoader().loadAsync(posters);adMap.colorSpace=T.SRGBColorSpace;adMap.anisotropy=4
let adMaterial=hologram(adMap)
facades=facades.map((m,i)=>windows(m.map,[4,8,4,6][i]))
sidewalk=new T.MeshStandardMaterial({map:sidewalk.map,roughness:.27,metalness:.19,roughnessMap:asphalt,normalMap:normal,normalScale:new T.Vector2(.16,.16)})

function billboard(x,y,z,ry,id,w){
 let ad=plane(x,y,z,w,w*2.66,adMaterial,ry)
 let uv=ad.geometry.attributes.uv
 for(let i=0;i<uv.count;i++)uv.setX(i,(id+.007+uv.getX(i)*.986)*.25)
}
const {arms,rider}=gear;mountRider(rider)
for(let tower of gear.towers)tower.traverse(m=>{if(m.isMesh&&m.material.map){let a=m.material;a.emissiveMap=a.map;a.emissive.setHex(0x385388);a.color.multiplyScalar(.66)}})
const wet=reflection()
wet.rotation.x=-Math.PI/2;wet.position.y=.003;S.add(wet)
let shader=wet.material
const strobes=Array.from({length:3},()=>new T.Vector4())
shader.uniforms.patrolLights={value:strobes}
shader.uniforms.asphalt={value:asphalt};shader.uniforms.normals={value:normal}

shader.vertexShader='varying vec2 road;\n'+shader.vertexShader.replace('vUv =','road=position.xy; vUv =')
shader.fragmentShader=`varying vec2 road;
uniform vec4 patrolLights[3];uniform sampler2D asphalt;uniform sampler2D normals;
`+shader.fragmentShader.replace(/vec4 base =[^;]+;\s*gl_FragColor =[^;]+;/,`
vec2 pos=road/5.7;
vec3 albedo=texture2D(asphalt,pos).rgb;
vec2 ripple=texture2D(normals,pos).xy-.5;
float rough=texture2D(asphalt,road.yx*.044).r;
vec2 g=abs(mod(road+20.,40.)-20.);
float across=min(g.x,g.y),along=max(g.x,g.y);
float wear=clamp(albedo.r*7.,0.,1.);
float slick=smoothstep(.02,.27,rough+.04-albedo.r*.3);
vec2 uv=vUv.xy/vUv.w+ripple*(.065-.045*slick);
vec3 ref=texture2D(tDiffuse,uv).rgb;
ref=(ref*2.+texture2D(tDiffuse,uv+vec2(0.,.003)).rgb+texture2D(tDiffuse,uv-vec2(0.,.003)).rgb)*.25;
vec3 base=albedo*vec3(.25,.32,.44);
float track=1.-.32*exp(-12.*pow(abs(abs(across-2.55)-.83),2.));
base*=track;
float dash=(1.-smoothstep(.045,.061,abs(across-.16)))*step(6.7,along)*step(mod(along,4.),2.6);
float crossing=step(5.,along)*step(along,6.8)*step(across,5.5)*step(.75,mod(across,2.));
float edge=1.-smoothstep(.042,.06,abs(across-5.13));
base=mix(base,vec3(.87,.38,.067),dash*(.3+.63*wear));
base=mix(base,vec3(.4,.48,.57),max(crossing,edge*step(7.,along))*(.18+.66*wear));
float lamps=exp(-.14*dot(g-vec2(4.,10.),g-vec2(4.,10.)));
float pool=lamps+exp(-.14*dot(g-vec2(10.,4.),g-vec2(10.,4.)));
vec3 streetLight=vec3(1.)+vec3(2.3,1.35,.55)*pool+vec3(.18,.28,.7)*smoothstep(3.,5.,across);
float ao=1.-.69*smoothstep(4.77,5.65,across);
vec3 lit=(base*streetLight+ref*step(.9,color.r)*(.12+.55*slick)*(.88+.12*wear)+vec3(.051,.027,.008)*pool)*ao;
for(int i=0;i<3;i++){
 vec4 lamp=patrolLights[i];
 if(lamp.w>0.){
 vec2 delta=road-lamp.xy;
 float d=dot(delta,delta);
 vec3 tint=mix(vec3(1.,.012,.047),vec3(.016,.22,1.),lamp.z);
 lit+=tint*lamp.w*(.28+slick*.85)*max(0.,1.-d*.007)/(1.+d*.19);
 }}
gl_FragColor=vec4(mix(lit,vec3(.018,.037,.098),smoothstep(38.,106.,vUv.w)),1.);
`)
shader.uniforms.seconds=time;shader.fragmentShader=wetRoad(shader.fragmentShader)
const sectors=[]
let sector=S
function streetSide(x,z,s,rot,l){
 let angle=rot?s*Math.PI/2:s===1?0:Math.PI
 function pos(u,v){return rot?[x+s*v,z+u]:[x+u,z+s*v]}
 function block(u,y,v,w,h,d,c,b=false){let [X,Z]=pos(u,v);box(X,y,Z,rot?d:w,h,rot?w:d,c,b)}
 let [X,Z]=pos(0,12.72)
 plane(X,1.85,Z,24.8,3.32,shops[Math.abs(Math.floor((x+z*2)/40)+(rot?1:0)+s)%3],angle)
 let [u,v]=pos(0,12.55);plane(u,5.75,v,25,4.45,cladding,angle)
 if(!rot&&s>0){
 block(-3,1.32,13.2,1.48,2.28,.81,'#333852')
 block(-3,1.54,13.63,1.28,1.48,.04,'#0b121e')
 for(let row=0;row<3;row++){
 block(-3,1.09+row*.42,13.67,1.2,.036,.07,l,true)
 for(let i=0;i<5;i++)block(-3.46+.23*i,1.24+row*.42,13.65,.126,.23,.09,colors[(i+row)%4],true)}
 block(-3,2.34,13.66,1.32,.115,.06,cyan,true)}
 block(0,3.59,13.03,25,.36,1.28,'#1e2732')
 block(0,3.43,13.65,24,.055,.04,l,true)
 block(0,.143,14.55,28,.16,.17,'#84909a')
 for(let k of [-12,-6,0,6,12]){block(k,1.86,12.95,.23,3.45,.38,'#182234');block(k,5.77,12.81,.13,4.25,.24,'#586374')}
 for(let k of [-10,10]){
 block(k,2.95,14.25,.095,5.9,.095,'#384557');block(k,5.9,15.22,.14,.16,2.1,'#5f6678')
 block(k,5.81,16,.32,.09,1.35,'#ffdfab',true)
 let [a,b]=pos(k,16);lampSites.push([a,3,b]);halo(a,5.73,b,3.4,2.2,'#ffc790')
 block(k,.53,14.25,.25,1,.25,'#283045');block(k,.89,14.25,.26,.1,.26,gold,true)
 }
 for(let k=0;k<4;k++){block(9,4.7+k*.66,12.97,3,.54,.7,'#424b60');block(9,4.7+k*.66,13.34,2.78,.32,.03,'#141b2b')}
 for(let k=0;k<3;k++)block(-10+k*.39,6.3,12.98,.23,6.45,.23,'#626272')
 if(rand()>.48){for(let k=0;k<9;k++)block(-4,8.2+k*.31,12.9,9,.15,.6,'#303544')}
 if(rand()>.38){
 let [a,b]=pos(-6,14.3)
 block(-6,9.38,14.3,.27,9,2.2,'#171322')
 for(let k of [-1,1])for(let j=0;j<3;j++)sign(a+(rot?0:k*.16),12-j*2.55,b+(rot?k*.16:0),['電','脳','社','光','夢','夜'][j+(s>0?0:3)],l,rot?(k>0?0:Math.PI):k*Math.PI/2,2,2.42)
 }
}



for(let i=-6;i<6;i++)for(let j=-6;j<6;j++){
sector=group();sectors.push([sector,i*40+20,j*40+20]);let x=i*40+20,z=j*40+20,c=colors[(i>=0?1:0)+(j<0?2:0)]
plane(x,.181,z,29,29,sidewalk,0,true).receiveShadow=true;box(x,.09,z,29,.18,29,'#343049');box(x,4,z,25,8,25,dark)
let landmark=(i*13+j*5+73)%5!==0&&Math.abs(i+j)%5!==3
if(landmark){
 let kind=Math.abs(i*7+j*13)%3
 let tower=gear.towers[kind].clone()
 tower.position.set(x,7.73,z)
 tower.scale.set([.72,.8,.56][kind],.33+Math.abs(Math.sin(i*8+j*3))*.47,[.68,.95,.94][kind])
 if((i+j)%2)tower.rotation.y=Math.PI/2
 sector.add(tower)
 for(let k=0;k<4;k++){rand();rand()}
}else for(let a of [-1,1])for(let b of [-1,1]){
let h=20+rand()*79,X=x+a*6,Z=z+b*6
box(X,8+h/2,Z,11,h,11,'#161733')
let mat=facades[Math.floor(rand()*4)]
let repeats=Math.max(1,Math.round(h/22))
for(let f of [plane(X,8+h/2,Z+b*5.51,10.95,h-.1,mat,b===1?0:Math.PI),
plane(X+a*5.51,8+h/2,Z,10.95,h-.1,mat,a*Math.PI/2)]){
 let uv=f.geometry.attributes.uv;for(let r=0;r<4;r++)uv.setY(r,uv.getY(r)*repeats)}
box(X+a*5.55,h/2+8,Z+b*5.55,.16,h,.16,c,true)
box(X,h+12,Z,.22,9,.22,dark);box(X,h+16.6,Z,.3,.3,.3,pink,true)
}
for(let s of [-1,1]){
let Z=z+s*12.6,X=x+s*12.6,l=colors[Math.floor(rand()*4)]
let id=(i*7+j*5+(s<0?3:0)+128)%4
if((i+j)%2===0||i===0||i===-1){
 let u=X+s*1.15
 
 billboard(u,9.95,z+9,0,id,3.82)
 box(u,9.95,z+8.88,3.98,10.32,.18,'#161927')
 billboard(u,9.95,z+8.76,Math.PI,id,3.82)
 box(u,15.13,z+8.88,4,.08,.27,colors[id],true)
}
if((i+j)%2!==0)billboard(x-4,13,z+s*12.86,s>0?0:Math.PI,(id+1)%4,3.6)
streetSide(x,z,s,false,l);streetSide(x,z,s,true,c);for(let y of [7.8]){
box(x,y,Z,25,.12,1,l,true);box(X,y,z,1,.12,25,c,true)}
sign(x,5.6,Z+s*.2,['NOVA // 9','KAIRO','夜 市','SYNTH','HELIOS'][Math.floor(rand()*5)],l,s>0?0:Math.PI,16,3)
sign(X+s*.2,5.6,z,['ATLAS','SORA  •  99','夜 行','ORBIT','K-TECH'][Math.floor(rand()*5)],c,s*Math.PI/2,15,3)

}}
sector=S
// Crash barriers at the limits of the road grid.
for(let x=-240;x<=240;x+=40)for(let side of [-1,1])for(let z of [false,true]){
 let d=side*247.7
 function wall(u,y,w,h,col,lit=false){box(z?d:x+u,y,z?x+u:d,z?.44:w,h,z?w:.44,col,lit)}
 wall(0,.66,14,1.32,'#4d5661');wall(0,1.37,14,.13,gold,true)
 for(let j=-6;j<=6;j+=2)box(z?d-side*.24:x+j,.82,z?x+j:d-side*.24,z?.045:1,.32,z?1:.045,pink,true)
}
for(let i=0;i<82;i++){let a=i*2.4,h=30+rand()*110;box(368*Math.cos(a),h/2,368*Math.sin(a),16,h,16,dark)}
for(let z of [12,52,-28,-68,92]){
box(0,10,z,16,2,3,dark);box(0,9,z,16,.15,3,cyan,true);sign(0,10,z+1.55,'KOWLOON  //  九龍',pink,0,14,2);}
sign(-5,4,30,'CHROME LOTUS',pink,0,7,1.5)
box(-7,2,30,.22,4,.22,dark)
streetBatches(sectors.map(row=>row[0]),signage,glow)
const props=cityProps(S,lampSites)
const iron=metal(null,0xffffff);iron.envMapIntensity=.78
for(let [i,all] of batch.entries()){
let cells=new Map()
for(let row of all){let id=(!i&&row[4]<7&&row[3]<6&&row[5]<6?'metal':'')+Math.floor(row[0]/40)+','+Math.floor(row[2]/40);if(!cells.has(id))cells.set(id,[]);cells.get(id).push(row)}
for(let [id,list] of cells){let m=new T.InstancedMesh(cube,i?new T.MeshBasicMaterial({toneMapped:false,color:new T.Color(4,4,4)}):id.startsWith("metal")?iron:new T.MeshLambertMaterial(),list.length);m.receiveShadow=!i;m.castShadow=!i&&id.startsWith("metal");list.forEach(([x,y,z,w,h,d,c],k)=>{m.setMatrixAt(k,new T.Matrix4().makeScale(w,h,d).setPosition(x,y,z));m.setColorAt(k,new T.Color(c))});S.add(m);m.computeBoundingSphere();if(m.boundingSphere.radius<100)sectors.push([m,m.boundingSphere.center.x,m.boundingSphere.center.z])}}
// The city blocks are static. Keep their precomputed transforms across all passes.
for(let [m] of sectors){
 m.updateMatrixWorld(true)
 m.traverse(child=>{child.matrixAutoUpdate=false})
 m.updateMatrixWorld=()=>{}
}
const shadowMat=new T.MeshBasicMaterial({map:glow,color:0x010107,transparent:true,opacity:.93,depthWrite:false})
function shadow(g,w,h){let m=new T.Mesh(new T.PlaneGeometry(1,1),shadowMat);m.rotation.x=-Math.PI/2;m.position.y=.026;g.add(m);m.scale.set(w,h,1)
if(w<2){let cast=m.clone();cast.position.z=-.48;cast.position.x=.28;cast.scale.set(.91,2.42,1);cast.rotation.order='YXZ';cast.rotation.y=-.45;g.add(cast);g.userData.shade=cast}} 
const beamMap=texture(128,256,a=>{
 for(let y=0;y<256;y++){
 let w=15+(255-y)*.19,bright=Math.sin(Math.PI*y/256)**.65*(y/256)
 let l=a.createLinearGradient(64-w,0,64+w,0)
 l.addColorStop(0,'#00000000');l.addColorStop(.5,'#abcdff');l.addColorStop(1,'#00000000')
 a.globalAlpha=bright;a.fillStyle=l;a.fillRect(0,y,128,1)
 }})
const beamMat=new T.MeshBasicMaterial({map:beamMap,transparent:true,opacity:.47,blending:T.AdditiveBlending,depthWrite:false})
const beamGeo=new T.PlaneGeometry(5,8)
const fxCars=vehicleEffects(S,glow,shadowMat,beamMat)
const characters=[]
viewCulling(S,characters,facadePlanes(sectors))
function vehicle(x,z,c,type=0){let g=group(x,0,z);motor(g,c,type);fxCars.add(g,type);return g}
function person(x,z,c,n=8){let g=group(x,0,z);characters.push(g);human(g,n,!!c);shadow(g,1.66,1.4);return g}
let car=vehicle(3,54,'#cb324b'),traffic=[],people=[]
const paintwork=['#4d626c','#91403e','#25425c','#313443','#c5c3b2','#df9e44','#326362','#6e556c']
for(let i=-6;i<=6;i++)for(let axis=0;axis<2;axis++)for(let side of [-1,1]){
 for(let k=0;k<6;k++){
 let g=vehicle(0,0,paintwork[Math.floor(rand()*8)],rand()>.62?1:0)
 g.rotation.y=axis?-side*Math.PI/2:side>0?Math.PI:0
 traffic.push({g,axis,lane:i*40+(axis?side:-side)*2.57,u:-240+80*k+rand()*45,rate:side*(axis?10:12)})}
 for(let k=0;k<13;k++){
 let g=person(0,0,null,Math.floor(rand()*16)),dir=rand()>.5?1:-1
 g.rotation.y=axis?dir*Math.PI/2:dir>0?0:Math.PI
 people.push({g,axis,lane:i*40+side*(5.68+rand()*1.22),u:-240+rand()*480,rate:dir*(.85+rand()*.8)})}
}
for(let side of [-1,1])for(let j=0;j<7;j++){
 let g=person(0,0,null,j+5),dir=j%2?1:-1;g.rotation.y=dir===1?0:Math.PI
 people.push({g,axis:0,lane:side*(j%2?5.77:6.56),u:52-j*6+side*1.7,rate:dir*1.18})}


const fillLights=sky.points

const viewDir=new V()
function cityLife(dt){
 let x0=C.position.x,z0=C.position.z,streetX=Math.round(x0/40)*40,streetZ=Math.round(z0/40)*40,alongZ=Math.abs(x0-streetX)<Math.abs(z0-streetZ)
 fillLights.forEach((l,i)=>{
 const side=i?1:-1, lane=alongZ?z0:x0, sign=Math.round(lane/20)*20
 l.position.set(alongZ?streetX+6*side:sign,3.4,alongZ?sign:streetZ+6*side)
 l.intensity=(i?79:68)*(1-T.MathUtils.smoothstep(Math.abs(lane-sign),6,10))
 })
 flow.think(p,drive?ride:null,speed||0,yaw||0,clock);let mirrors=drive&&rideCam&&!ride.userData.body
 let busy=!!(drive&&(cops.heat>0||scale<.91))
 let forward=C.getWorldDirection(viewDir)
 for(let g of rides)g.visible=g===ride&&drive?!rideCam:g.position.distanceToSquared(C.position)<(busy?25:36)**2
 for(let [m,x,z] of sectors){
 let dx=x-C.position.x,dz=z-C.position.z
 let behind=dx*forward.x+dz*forward.z< -26
 m.visible=dx*dx+dz*dz<(behind?(mirrors?45:0):68)**2
 }
 for(let list of [traffic,people])for(let o of list){
 let {g,lane,axis,rate}=o
 if(Math.abs((axis?z0:x0)-lane)>(list===traffic?68:32)||Math.abs((axis?x0:z0)-o.u)>(list===traffic?68:32)){
 if(g.visible){g.visible=false;recycle(g)}
 o.u+=o.rate*dt;o.v=o.rate;o.offset=0
 if(o.u>242)o.u-=484;if(o.u< -242)o.u+=484
 continue}
 flow.step(o,dt,list===people);lane+=o.offset
 let x=axis?o.u:lane,z=axis?lane:o.u
 g.visible=(x-C.position.x)**2+(z-C.position.z)**2<(list===traffic?65:29)**2
 let front=(x-C.position.x)*forward.x+(z-C.position.z)*forward.z
 if(g.visible&&front< -5&&(!mirrors||front< -32||list===people))g.visible=false
 if(g.visible){
 let ox=x-C.position.x,oz=z-C.position.z
 if(Math.abs(ox*forward.z-oz*forward.x)>(mirrors?Math.abs(ox*forward.x+oz*forward.z):Math.max(0,ox*forward.x+oz*forward.z))*1.45+7)g.visible=false
 }
 if(!g.visible){recycle(g);continue}
 if(list===people&&drive&&(x-C.position.x)**2+(z-C.position.z)**2>(busy?16:22)**2){g.visible=false;recycle(g);continue}
 if(busy&&list===traffic&&Math.hypot(x-x0,z-z0)>43){g.visible=false;continue}
 let far=(x-C.position.x)**2+(z-C.position.z)**2>(list===traffic?33:21)**2
 
 let curb=Math.min(Math.abs(x-40*Math.round(x/40)),Math.abs(z-40*Math.round(z/40)))>5.5
 g.position.set(x,curb?.197:0,z)
 if(list===people){
 if(!far){
 let shade=g.userData.shade
 let dx=x-(Math.round((x-10)/20)*20+10),dz=z-(Math.round((z-10)/20)*20+10)
 if(axis)dz=z-(Math.round(z/40)*40+Math.sign(lane-40*Math.round(lane/40))*4)
 else dx=x-(Math.round(x/40)*40+Math.sign(lane-40*Math.round(lane/40))*4)
 let angle=Math.atan2(dx,dz)-g.rotation.y,len=Math.min(2.5,.28*Math.hypot(dx,dz))
 shade.rotation.y=angle;shade.scale.y=len*2.25;shade.position.set(Math.sin(angle)*len*.42,.028,Math.cos(angle)*len*.42)
 }
 walk(g,o.phase,far?25:0,o.mode)}
 }}
let gun={visible:false},steering=0,ride=null,rideCam=1,cameraYaw=0,engine=null,volume=null
let rides=[car,vehicle(-4,70,'#24aabb',1)]
const spawnPoints=[[3,54],[-4,70],[-3.95,58.7],[4.55,46]]
for(let [i,model] of gear.bikes.entries()){
 let [x,z]=spawnPoints[i+2],g=group(x,0,z)
 bike(g,model);shadow(g,1.8,4);rides.push(g)
 halo(0,.76,1,1,.58,pink,g);halo(0,.79,-.92,1,.6,cyan,g)
 let beam=new T.Mesh(beamGeo,beamMat);beam.position.set(0,.023,-4.7);beam.rotation.x=-Math.PI/2;g.add(beam)}
const cops=police(vehicle,box,halo)
const dashboard=document.createElement('div');dashboard.id='alerts';hud.append(dashboard)
let shake=0,reckless=0
const exhaust=[]
for(let i=0;i<8;i++){
 let m=new T.Sprite(new T.SpriteMaterial({color:0x8c96ae,map:glow,transparent:true,depthWrite:false}));m.visible=false;S.add(m);exhaust.push(m)}
function vapor(){
 for(let [i,m] of exhaust.entries()){
 m.visible=!!(active&&drive&&!ride.userData.body&&ride.userData.damage>48)
 if(!m.visible)continue
 let a=(clock*.67+i/8)%1
 m.position.copy(ride.position);m.position.x-=1.78*Math.sin(yaw)+Math.cos(yaw)*(.59+.24*Math.sin(i*9+a*3))
 m.position.z-=1.78*Math.cos(yaw)-Math.sin(yaw)*.59;m.position.y=.8+a*1.85
 m.scale.setScalar(.46+a*1.68);m.material.opacity=.49*(1-a)*ride.userData.damage/100
 }
}
let lean=0,dive=0
const cockpit=cabin($('radar')),flow=street(traffic,people,rides)
const glass=windshield(S,cockpit.car,wet,asphalt)
let rpm=.12,transmission=1,shiftTime=0,accel=0,hornTime=-1,impactTime=-1
const names=['Hypercar','Grand Coupe','Sport Bike','Café Racer']
function park(data={}){
 cops.reset();shake=reckless=0;impactTime=-1

 rider.removeFromParent()
 for(let [i,g] of rides.entries()){
 let [x,z]=spawnPoints[i]
 g.position.fromArray(data.rides?.[i]?.pos||(i===0&&data.car)||[x,0,z])
 g.userData.damage=data.rides?.[i]?.damage||0;g.userData.side=data.rides?.[i]?.side||0
 g.rotation.y=data.rides?.[i]?.angle||0;g.userData.stop?.()}
 ride=null;steering=0;rideCam=1}
function nearest(){
 let min=5.2,found=null
 for(let g of rides){let d=dist(g.position);if(d<min){min=d;found=g}}return found}
function mount(){
 if(drive){
 if(Math.abs(speed)>3)return tell('Brake with Space to dismount')
 ride.userData.stop?.();ride.userData.braking=false;rider.removeFromParent()
 drive=false;speed=0;pitch=0
 for(let a of [0,Math.PI,Math.PI/2,-Math.PI/2]){
 let x=p.x+1.7*Math.cos(yaw+a),z=p.z-1.7*Math.sin(yaw+a)
 if(free(x,z)){p.x=x;p.z=z;break}}
 ride=null;steering=0;keys.KeyJ=false;return}
 ride=nearest()
 if(!ride)return tell('Cars • cyan squares   Bikes • orange squares')
 drive=true;lean=dive=0;transmission=1;shiftTime=0;accel=0;rpm=.12;reload=0;keys.KeyJ=false;keys.zoom=false
 jump=height=0;p.copy(ride.position);yaw=cameraYaw=ride.rotation.y;pitch=height=jump=0
 if(ride.userData.body)ride.userData.body.add(rider)
 if(!engine){engine=ac.createOscillator();volume=ac.createGain();volume.gain.value=0;engine.type='triangle';engine.connect(volume).connect(ac.destination);engine.start()}
 tell(names[rides.indexOf(ride)]+'   /   C view   H horn   Space brake',2)}
// Fixed-size, single-draw debris pool. Orient fragments along their velocity.
const sparks=Array.from({length:96},()=>({pos:new V,v:new V,t:0,color:new T.Color()}))
const debris=new T.InstancedMesh(cube,new T.MeshBasicMaterial(),sparks.length)
debris.instanceMatrix.setUsage(T.DynamicDrawUsage)
// Warm the instanced color shader and both GPU buffers on the loading frame.
debris.frustumCulled=false;debris.count=1
debris.setColorAt(0,new T.Color(0))
debris.setMatrixAt(0,new T.Matrix4().makeTranslation(0,-1000,0))
S.add(debris)
let cursor=0
const fragment=new T.Object3D(),endPoint=new V
function impact(pos,col){
 for(let i=0;i<12;i++){
 let fx=sparks[cursor++%sparks.length]
 fx.pos.copy(pos);fx.color.set(col)
 fx.t=.17+rand()*.26;fx.v.set(rand()-.5,rand()-.18,rand()-.5).multiplyScalar(9)
 }}
function fragments(dt){
 let count=0
 for(let fx of sparks){
 if(fx.t<=0||(fx.t-=dt)<=0)continue
 fx.v.y-=dt*12;fx.pos.addScaledVector(fx.v,dt)
 if(fx.pos.y<.05){fx.pos.y=.05;fx.v.y=Math.abs(fx.v.y)*.38;fx.v.x*=.76;fx.v.z*=.76}
 fragment.position.copy(fx.pos);fragment.lookAt(endPoint.copy(fx.pos).add(fx.v))
 fragment.scale.set(.026,.026,.045+.031*fx.v.length())
 fragment.updateMatrix();debris.setMatrixAt(count,fragment.matrix);debris.setColorAt(count++,fx.color)
 }
 debris.count=count;debris.visible=count>0
 if(count){debris.instanceMatrix.needsUpdate=true;debris.instanceColor.needsUpdate=true}
}
const impactPCM=ZZFX.buildSamples(.29,0,102,.002,.034,.41,1,1,-.18,0,0,0,0,.38)
const impactBuffer=ZZFX.audioContext.createBuffer(1,impactPCM.length,ZZFX.sampleRate)
impactBuffer.getChannelData(0).set(impactPCM)
function playImpact(){
 if(!ac)return
 const src=ac.createBufferSource();src.buffer=impactBuffer;src.connect(ac.destination);src.start()
}
const rateHz=ZZFX.audioContext.sampleRate
const noise=ZZFX.audioContext.createBuffer(1,Math.floor(rateHz*.145),rateHz)
const samples=noise.getChannelData(0)
for(let i=0;i<samples.length;i++)samples[i]=(Math.random()*2-1)*Math.exp(-i/samples.length*6)
function blast(){
 if(!ac)return
 let node=ac.createBufferSource(),filter=ac.createBiquadFilter(),gain=ac.createGain()
 node.buffer=noise;filter.frequency.value=[2700,3400,1600,550][weapon];gain.gain.value=.29;node.connect(filter).connect(gain).connect(ac.destination);node.start()}
const missions=[
[0,43,'Survive the ambush','ECLIPSE-0  /  Kael, they tracked your implant. Destroy both drones.'],
[-5,32,'Meet Vex at Chrome Lotus','VEX  /  Helios left you for dead. Sato can stop the seizures. Tell him I sent you.'],
[35,40,'Find Dr. Sato','SATO  /  Stabilized. Those voices are memories stolen from patients. The Dragons have the list.'],
[40,5,'Trace the Neon Dragons','DRAGON RELAY  /  Patient transfers routed to the Rust Pit. Break into the archive.',1],
[-35,0,'Breach the archive','ECLIPSE-0  /  I remember every name. Their consent forms were forged. Stop the courier.',1],
[-40,0,'Intercept the courier','NYX  /  You have the signing key. Meet me under the overpass.'],
[-40,-35,'Meet Nyx','NYX  /  Give us the key and we’ll disable the Spire guards. Or keep control yourself.'],
[0,-75,'Enter Aether Spire','HELIOS  /  Those minds keep the grid alive. Delete the network and the city goes dark.',1],
[5,-80,'Decide the fate of ECLIPSE-0','ECLIPSE-0  /  The grid is ours. What happens to the people inside it?']]
for(let [x,z,name,msg,h] of missions.slice(1)){if(name.includes('courier'))continue
if(h){let g=group(x,0,z);box(0,1,0,1,2,.75,dark,false,g);box(0,1.5,0,1.08,.7,.8,cyan,true,g)}else person(x,z,gold,missions.findIndex(m=>m[0]===x&&m[1]===z)+9)
halo(x,2.5,z,2,3,gold)}
let courier=vehicle(-40,0,gold),bots=[],keys={},active=false,p,stage,hp,xp,perk,ally,drive,speed,yaw,pitch,jump,height,weapon,ammo,reload,cool,flash,clock=0,ac,notice='',until=0,saveKey='eclipse.v1'
const weapons=[['SMART PISTOL',12,.29,2],['PLASMA SMG',32,.085,1],['RAILGUN',4,.85,6],['KATANA',Infinity,.38,6]]
function sound(f,d=.13,end=40){if(!ac)return;let o=ac.createOscillator(),v=ac.createGain();o.type='triangle';o.frequency.value=f;o.frequency.exponentialRampToValueAtTime(end,ac.currentTime+d);v.gain.value=.13;v.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(v).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}
function panel(title,body,actions){active=false;keys={};document.exitPointerLock?.();hud.style.display='none';menu.style.display='flex';menu.innerHTML='<small>◈ &nbsp; NEON ECLIPSE &nbsp; / &nbsp; 2099</small><h1>'+title+'</h1><p>'+body+'</p><div></div>';for(let [label,fn] of actions){let b=document.createElement('button');b.textContent=label;b.onclick=fn;menu.lastChild.append(b)}}
function resume(){ac??=ZZFX.audioContext;ac.resume();active=true;menu.style.display='none';hud.style.display='block';R.domElement.requestPointerLock?.()?.catch(()=>{});sound(220,.22,880)}
function save(){try{localStorage.setItem(saveKey,JSON.stringify({stage,xp,perk,ally,x:p.x,z:p.z,car:car.position.toArray(),rides:rides.map(g=>({pos:g.position.toArray(),angle:g.rotation.y,damage:g.userData.damage,side:g.userData.side}))}))}catch{}}
function spawn(){for(let b of bots)S.remove(b);bots=[]
let n=stage===0?2:stage===4?2:stage===7&&!ally?3:0
for(let i=0;i<n;i++){let [x,z]=missions[stage],g=group(x+i*3-1.5,2,z+i*3)
drone(g,gear.quad);halo(0,-.16,.48,1.48,1.12,pink,g);g.userData.index=i;g.life=6;g.delay=2+i;bots.push(g)}}
function start(data={}){stage=data.stage||0;xp=data.xp||0;perk=data.perk||'';ally=data.ally||false;p=new V(data.x??0,0,data.z??60);park(data);clearView=false;hp=100;drive=false;speed=yaw=pitch=jump=height=weapon=reload=cool=flash=0;ammo=weapons.map(w=>w[1]);spawn();resume();tell(missions[0][3],stage?0:5)}
function load(){try{return JSON.parse(localStorage.getItem(saveKey))}catch{return null}}
const help='WASD move or drive · Mouse or arrows aim · Shift sprint · Space jump · F enter / exit nearest car or bike · Space brake · Shift boost · C cockpit/chase · H horn · B wipers · X repair while stopped and clear · L provoke police · Right mouse aim · E interact · Q disrupt drone · Click or hold J attack · 1–4 weapons · R reload · V hide weapon · P pause'
function home(){park();drive=false;p=null;gun.visible=false;let actions=[['NEW RUN  ↗',()=>{start();save()}],['CREDITS',()=>panel('CREDITS','Sci-Fi Weapons (Plasma Pistol, Pulse SMG, Railgun, Energy Blade), Quadcopter Drone, Sport Motorcycle, Cafe Racer, Soldier, Hotel, Glass Office and Residential Towers, Hypercar, V12 Grand Coupe, Casual Man and Woman, Business Man and Woman, Doctor by <a style=color:cyan href=https://vinish.dev/free-3d-models/ target=_blank>Vinish.Dev</a> · <a style=color:cyan href=https://creativecommons.org/licenses/by/4.0/ target=_blank>CC BY 4.0</a>. Adapted geometry, materials and animations. Original generated face textures. Street and wall textures from <a style=color:cyan href=https://polyhaven.com/ target=_blank>Poly Haven</a> (CC0).',[['BACK',home]])],['CONTROLS',()=>panel('INPUT',help,[['BACK',home]])]];if(load())actions.unshift(['CONTINUE',()=>start(load())]);panel('NEON<br><b>ECLIPSE</b>','KOWLOON NEON &nbsp; // &nbsp; 02:17 AM<br>A stolen intelligence is waking up inside your head.',actions)}
function tell(s,d=3){notice=s;until=clock+d}
function pause(){panel('PAUSED',help,[['RESUME',resume],['RENDER '+Math.round(quality*100)+'%',()=>{quality=quality===1?.7:1;resize();pause()}],['SAVE & QUIT',()=>{save();home()}]])}
function advance(){until=0;stage++;xp+=100;hp=100;spawn();save();if(stage===3){panel('UPGRADE','Select an implant for the rest of this run.',[['SOLO +1 DAMAGE','Solo'],['NETRUNNER • FAST HACK','Net'],['GHOST • LOW DETECTION','Ghost']].map(([l,v])=>[l,()=>{perk=v;save();resume()}]))}else resume()}
function dialogue(){let m=missions[stage],actions=[['CONTINUE',advance]]
if(stage===6)actions=[['SHARE KEY',()=>{ally=true;advance()}],['KEEP KEY',advance]]
if(stage===8)actions=[['FREE THEM','The patients wake in their own bodies. '+(ally?'Nyx keeps the clinics running through the blackout.':'Kowloon goes dark. You guide the first survivors home.')],['TAKE CONTROL','You inherit Helios. The lights stay on. Every night another voice asks to leave.'],['ERASE AI','The voices fall silent. The city rebuilds without them. You keep their names.']].map(([l,v])=>[l,()=>panel('DAWN',v+'<br>RUN COMPLETE  /  '+(xp+100)+' XP',[['TITLE',home]])])
panel(stage===8?'ECLIPSE':'SIGNAL',m[3],actions)}
function hack(seq=Array.from({length:perk==='Net'?2:4},()=>1+Math.floor(rand()*4))){panel('BREACH','Repeat the signal in order<br><b>'+seq.join('  •  ')+'</b>',[1,2,3,4].map(n=>['0'+n,()=>{if(n!==seq[0]){tell('Access denied • retry with E');resume()}else if(seq.length===1)dialogue();else hack(seq.slice(1))}]))}
function dist(v){return Math.hypot(v.x-p.x,v.z-p.z)}
function target(){let [x,z]=missions[stage];return stage===5?courier.position:new V(x,0,z)}
function interact(){if(bots.length)return tell('Eliminate the red drones first');if(dist(target())>6)return tell('Move within 6 m of the yellow beacon');missions[stage][4]?hack():dialogue()}
function refill(){if(!reload&&ammo[weapon]<weapons[weapon][1]){reload=1.52;sound(420)}}
let disrupt=0
onkeydown=e=>{if(!active)return;keys[e.code]=true;if(e.repeat)return
if(e.code==='KeyP'||e.code==='Escape')pause()
if(e.code==='KeyV'){clearView=!clearView;tell(clearView?'Weapon hidden':'Weapon visible',1.3)}
if(e.code==='KeyE')interact()
if(e.code==='KeyQ'&&clock>=disrupt){let b=bots.find(b=>dist(b.position)<20);if(b){b.delay=7;disrupt=clock+10;tell('Drone jammed • 7 s');sound(800)}}
if(e.code==='KeyR'&&!drive)refill()
if(/^Digit[1-4]$/.test(e.code)){weapon=+e.key-1;reload=0}
if(e.code==='Space'&&!height&&!drive)jump=6
if(e.code==='KeyF'){mount();if(drive)until=clock+1.2}
if(e.code==='KeyH'&&drive&&clock-hornTime>.5){hornTime=clock;flow.signal('horn',p,clock);sound(394,.33,384);sound(492,.32,488)}
if(e.code==='KeyB'&&drive&&!ride.userData.body)tell('WIPERS   /   '+glass.toggle(),1.2)
if(e.code==='KeyL'&&drive){cops.crime(p,yaw,1,clock);tell('Helios patrol alerted • lose sight for 8 seconds',2)}
if(e.code==='KeyX'&&drive){
 if(cops.heat||Math.abs(speed)>.4)tell('Repair only when stopped and clear of patrols')
 else{ride.userData.damage=0;shake=0;deform(ride);sound(260,.28,880);tell('Repairs complete',1.7)}}
if(e.code==='KeyC'&&drive){rideCam=1-rideCam;until=0}}
onkeyup=e=>keys[e.code]=false
onblur=()=>{if(active)pause()}
R.domElement.oncontextmenu=e=>e.preventDefault()
R.domElement.onmousedown=e=>{if(active){if(e.button===2)keys.zoom=true;else if(e.button===0)keys.KeyJ=true;if(!document.pointerLockElement)R.domElement.requestPointerLock?.()?.catch(()=>{})}}
onmouseup=e=>{if(e.button===2)keys.zoom=false;else keys.KeyJ=false}
onmousemove=e=>{if(active&&!drive&&(document.pointerLockElement||e.buttons)){yaw-=e.movementX*.0025;pitch-=e.movementY*.0025}}
function free(x,z){return Math.max(Math.abs(x),Math.abs(z))<246&&Math.min(Math.abs(x-Math.round(x/40)*40),Math.abs(z-Math.round(z/40)*40))<(drive?6:7)}
function attack(){if(!ammo[weapon])return refill()
let [, ,rate,damage]=weapons[weapon];ammo[weapon]--;cool=rate;arms.shoot();blast();if(weapon!==3){flow.signal('shot',p,clock);if(!bots.length)cops.crime(p,yaw,1,clock)}sound([190,130,700,350][weapon],rate*.65)
let b=bots.filter(b=>{let v=b.position.clone().project(C);return v.z<1&&v.z>0&&Math.hypot(v.x,v.y)<(weapon===0?.275:.15)&&(weapon!==3||dist(b.position)<4)}).sort((a,b)=>dist(a.position)-dist(b.position))[0]
if(b){impact(b.position,weapon===2?blue:gold);b.life-=damage+(perk==='Solo'?1:0);$('aim').textContent='✕';if(b.life<=0){impact(b.position,pink);S.remove(b);bots.splice(bots.indexOf(b),1);xp+=25;if(!bots.length){keys.KeyJ=false;if(stage===0)advance()}}}}
function display(el,value){
 if(el._shown!==value){el.innerHTML=value;el._shown=value}
}
function radar(t){let a=$('radar').getContext('2d');a.fillStyle='#050a21';a.fillRect(0,0,154,154);a.save();a.translate(77,77);a.rotate(yaw);a.translate(-p.x,-p.z);a.fillStyle='#273554';for(let i=-6;i<=6;i++){a.fillRect(i*40-6,-260,12,520);a.fillRect(-260,i*40-6,520,12)}
if(drive){
 a.fillStyle='#98afcb'
 for(let o of traffic){let x=o.axis?o.u:o.lane+o.offset,z=o.axis?o.lane+o.offset:o.u
 if(Math.abs(x-p.x)+Math.abs(z-p.z)<76)a.fillRect(x-1.4,z-1.4,2.8,2.8)}
}
for(let c of cops.patrol)if(c.active){a.fillStyle=clock% .4<.2?'#ff2156':'#3c91ff';a.fillRect(c.g.position.x-4,c.g.position.z-4,8,8)}
for(let [v,c] of [...rides.map((a,i)=>[a.position,i<2?cyan:'#ff8040']),[t,gold],...bots.map(b=>[b.position,pink])]){a.fillStyle=c;a.fillRect(v.x-3,v.z-3,6,6)}a.restore();a.fillStyle='white';a.fillText('▲',72,81)}

function crash(force,side,other,report=true){
 if(force<2.3||clock-impactTime<.45)return
 impactTime=clock
 let loss=Math.max(1,Math.round(Math.min(76,force*force*.125+force*.47)))
 ride.userData.damage=Math.min(100,ride.userData.damage+loss)
 ride.userData.side=side
 if(other){other.userData.damage=Math.min(100,(other.userData.damage||0)+loss);deform(other)}
 shake=Math.min(.095,.005*force);yaw+=Math.sign(speed)*side*Math.min(.33,.009*force);speed*=.76
 let point=p.clone().add(new V(-Math.sin(yaw),0,-Math.cos(yaw)).multiplyScalar((ride.userData.body?1:1.94)*Math.sign(speed)))
 point.y=.72;impact(point,gold);if(force>9)impact(point,cyan)
 playImpact();blast()
 if(report&&force>6)cops.crime(p,yaw,force>18?2:1,clock)
 tell('IMPACT   /   −'+loss+' integrity'+(ride.userData.damage>65?'   ENGINE LIMITED':''),1.6)
}
function play(dt){
 shake*=Math.exp(-6.4*dt)
 let outcome=cops.update(p,yaw,drive?speed:0,dt,clock)
 if(outcome==='escaped')tell('Pursuit ended • patrol lost contact')
 if(outcome==='arrest'){
 xp=Math.max(0,xp-50);speed=0
 if(drive)mount()
 p.set(0,0,60);yaw=0;hp=100
 return panel('DETAINED','Patrol seized up to 50 XP. You have been released in Kowloon.',[['RETURN',resume]])}
 
let k=s=>+!!keys[s],f=k('KeyW')-k('KeyS'),r=k('KeyD')-k('KeyA')
if(drive){r+=k('ArrowRight')-k('ArrowLeft');f+=k('ArrowUp')-k('ArrowDown');f=Math.sign(f);r=Math.sign(r)}else yaw+=(k('ArrowLeft')-k('ArrowRight'))*dt*2
if(!drive)pitch=T.MathUtils.clamp(pitch+(k('ArrowUp')-k('ArrowDown'))*dt,-1.2,1.2)
let onBike=!!ride?.userData.body
if(drive){
 let top=[31,28,36,29][rides.indexOf(ride)]*(keys.ShiftLeft?1.25:1)
 top*=1-.56*(ride.userData.damage/100)
 reckless=Math.abs(speed)>26?reckless+dt:0
 if(reckless>1.7&&cops.heat<1){cops.crime(p,yaw,1,clock);tell('Speed camera • patrol dispatched',2)}
 let old=speed,abs=Math.abs(speed),brake=keys.Space||speed*f<0
 let idx=rides.indexOf(ride),ratio=abs/[31,28,36,29][idx]
 shiftTime=Math.max(0,shiftTime-dt)
 if(shiftTime===0){
 if(transmission<6&&ratio>.21*transmission){transmission++;shiftTime=.18}
 else if(transmission>1&&ratio<.21*(transmission-1)-.05){transmission--;shiftTime=.1}}
 rpm=T.MathUtils.damp(rpm,Math.min(1,.105+.84*ratio/(transmission*.22)+.06*Math.abs(f)),16,dt)
 let thrust=(1-.57*ride.userData.damage/100)*[10.8,8.6,13.1,10.4][idx]*(1-.59*Math.min(abs/top,1))*(shiftTime>.075?.35:1)*(keys.ShiftLeft?1.18:1)
 if(brake||!f||speed>top)speed=Math.sign(speed)*Math.max(0,abs-dt*(brake?(keys.Space?15:11):1.12+.003*abs*abs))
 else speed=T.MathUtils.clamp(speed+f*dt*(f>0?thrust:4.4),-7,top)
 accel=T.MathUtils.damp(accel,(speed-old)/dt,8,dt)
 steering=T.MathUtils.damp(steering,r,r?6.8:10,dt)
 let lock=(onBike?.52:.57)/(1+.012*abs*abs)
 let yawRate=speed*Math.tan(steering*lock)/(onBike?1.48:2.65)
 let grip=(onBike?11.4:10.7)/Math.max(6,abs)
 yaw-=T.MathUtils.clamp(yawRate,-grip,grip)*dt
 lean=T.MathUtils.damp(lean,T.MathUtils.clamp(yawRate*speed,-grip*abs,grip*abs)*.003,6,dt)
 dive=T.MathUtils.damp(dive,accel*.0022,7,dt)
 ride.userData.braking=!!brake
 cockpit.update(dt,clock,idx,speed,steering,accel,speed<-.1?'R':abs<.1?'N':transmission,rpm,brake,!!keys.ShiftLeft)
 cameraYaw=T.MathUtils.damp(cameraYaw,yaw,9,dt)
 ride.userData.move?.(dt,speed,steering);ride.userData.roll?.(dt,speed,steering)
 r=0;f=speed*dt}else{let v=dt*(keys.ShiftLeft?10:5);f*=v;r*=v}
let x=p.x+r*Math.cos(yaw)-f*Math.sin(yaw),z=p.z-r*Math.sin(yaw)-f*Math.cos(yaw)
if(drive){
 for(let parked of rides){
 if(parked===ride)continue
 let dx=parked.position.x-x,dz=parked.position.z-z,h=parked.rotation.y
 let lat=Math.abs(dx*Math.cos(h)-dz*Math.sin(h)),long=Math.abs(dx*Math.sin(h)+dz*Math.cos(h))
 let margin=(onBike?.36:.9)+(parked.userData.body?.35:.92)
 if(lat<margin&&long<margin*2.1&&dx*(x-p.x)+dz*(z-p.z)>0){
 crash(Math.abs(speed),Math.sign(dx*Math.cos(yaw)-dz*Math.sin(yaw)),parked);x=p.x;z=p.z;speed*=-.12;break}}
 for(let c of cops.patrol)if(c.active){
 let dx=c.g.position.x-x,dz=c.g.position.z-z
 if(dx*dx+dz*dz<12&&dx*(x-p.x)+dz*(z-p.z)>0){
 crash(Math.abs(speed),0,c.g);speed*=-.24;x=p.x;z=p.z;c.v=0}}
 let hit=flow.contact(x,z,ride)
 if(hit){
 let hx=hit.axis?hit.u:hit.lane+hit.offset,hz=hit.axis?hit.lane+hit.offset:hit.u
 if((x-p.x)*(hx-p.x)+(z-p.z)*(hz-p.z)>0){
 x=p.x;z=p.z;hit.goal=0
 let relative=Math.abs(speed+hit.v*(hit.axis?Math.sin(yaw):Math.cos(yaw)))
 if(Math.abs(speed)>2.1&&clock-impactTime>.5){
 crash(Math.max(relative,.43*Math.abs(speed)),Math.sign(hx-p.x),hit.g);hit.v*=.24;hit.offset+=Math.sign((hit.axis?hz-p.z:hx-p.x)||1)*Math.min(.82,relative*.034)
 }
 speed*=-.1
 }}
}
if(free(x,p.z))p.x=x;else if(drive){crash(Math.abs(speed*Math.sin(yaw)),Math.sign(Math.sin(yaw)),null);speed*=Math.abs(Math.sin(yaw))>.54?-.17:.88}
if(free(p.x,z))p.z=z;else if(drive){crash(Math.abs(speed*Math.cos(yaw)),0,null);speed*=Math.abs(Math.cos(yaw))>.54?-.17:.88}
height=Math.max(0,height+(jump-=16*dt)*dt);if(!height)jump=0
C.position.copy(p);C.position.y=1.67+height;C.rotation.set(pitch,yaw,0,'YXZ');gun.visible=!drive&&!clearView;$('aim').style.display=drive||clearView?'none':'block'
if(drive){ride.position.copy(p);ride.rotation.y=yaw;C.rotation.y=cameraYaw;let follow=onBike?4.5:6.9
for(let step=1;step<follow;step+=.2){let a=p.x+Math.sin(yaw)*step,b=p.z+Math.cos(yaw)*step;if(Math.min(Math.abs(a-40*Math.round(a/40)),Math.abs(b-40*Math.round(b/40)))>6.7){follow=step-.25;break}}
if(rideCam){C.rotation.y=yaw;C.translateZ(onBike?-.26:.07);C.translateX(onBike?0:-.31)
 C.position.y=(onBike?1.45:1.14)+.005*Math.sin(clock*31)*Math.min(1,Math.abs(speed)*.07)
 C.rotation.x=-.09+dive;C.translateX(-lean*1.5);C.translateZ(dive*1.65)}
else {C.translateZ(follow);C.position.y=onBike?2.14:3.19;C.rotation.x=onBike?-.167:-.225}
C.rotation.z=onBike?steering*.115*Math.min(1,Math.abs(speed)/9):lean}
let ads=drive?0:arms.update(dt,clock,weapon,!!(f||r),keys.zoom&&!drive,reload,sound)
let desired=drive?(rideCam?69:72)+Math.abs(speed)*.25:keys.ShiftLeft?74:68-ads*16
if(drive){C.rotation.x+=shake*Math.sin(clock*89);C.rotation.z+=shake*Math.cos(clock*99)}
 let status=cops.status()
 if(drive)status+=(status?'   /   ':'')+'HULL '+(100-ride.userData.damage)+'%'+(ride.userData.damage&&!cops.heat?'   X REPAIR':'')
 if(dashboard.textContent!==status)dashboard.textContent=status
 dashboard.className=cops.heat?'hot':''
 C.fov=T.MathUtils.damp(C.fov,desired,5,dt);C.updateProjectionMatrix();C.updateMatrixWorld()
fragments(dt)
if(reload>0&&(reload-=dt)<=0)ammo[weapon]=weapons[weapon][1]
cool-=dt;if(cool<=0){if($('aim').textContent!=='+')$('aim').textContent='+';if(keys.KeyJ&&!drive&&reload<=0)attack()}
flash=Math.max(0,flash-dt)
for(let b of bots){b.userData.run(dt,clock,p);let d=dist(b.position);b.position.y=2.06+.29*Math.sin(clock*2+b.userData.index*1.7);if(d<(perk==='Ghost'?16:28)){
if(d>6.7){let v=p.clone().sub(b.position).setY(0)
 let side=b.userData.index===0?-1.55:b.userData.index===1?1.55:0
 v.add(new V(v.z,0,-v.x).normalize().multiplyScalar(side));v.normalize().multiplyScalar(dt*2);if(free(b.position.x+v.x,b.position.z+v.z))b.position.add(v)}
if((b.delay-=dt)<=0){hp-=drive?3:7;b.delay=2;flash=.35;sound(75);if(hp<=0)return panel('OFFLINE','Neural link severed.',[['RETRY',()=>start(load()||{})]])}}}
hud.style.boxShadow='inset 0 0 110px rgba(255,0,55,'+flash*2+')'
let t=target(),d=dist(t),v=t.clone().setY(2.9).project(C)
let m=$('mark');m.style.left=(50+50*T.MathUtils.clamp(v.x*(v.z>1?-1:1),-.89,.89))+'%';m.style.top=(v.z>1?(drive&&rideCam?31:16):50-50*T.MathUtils.clamp(v.y,-.8,.8))+'%';display(m,stage===0?'':(v.z>1?'↶ TURN':'◇')+'<br>'+Math.round(d)+' m')
display($('task'),'<b>'+['RUST PIT','KOWLOON NEON','OVERPASS','AETHER SPIRE'][(p.x>=0?1:0)+(p.z<0?2:0)]+' &nbsp; / &nbsp; 0'+(stage+1)+'</b><br>'+missions[stage][2]+(bots.length?' • '+bots.length+' hostile':''))
display($('stats'),'<b>♥ '+hp+' &nbsp; '+xp+' XP &nbsp; '+perk+'</b><br>'+(drive?names[rides.indexOf(ride)]+' • '+Math.round(Math.abs(speed)*3.6)+' KM/H':weapons[weapon][0]+' / '+(reload>0?'RELOADING':ammo[weapon]))+' &nbsp; P • MENU')
let tipText=clock<until?notice:!bots.length&&d<6?'E • '+missions[stage][2]:drive?'H • Horn   Space • Brake   C • View   F • Exit':bots.length?'Click • Fire   Q • Jam   R • Reload':nearest()?'F • '+names[rides.indexOf(nearest())]:bots.length?'J • Fire   Q • Jam   R • Reload':'WASD • Move   Shift • Sprint'
if($('tip').textContent!==tipText)$('tip').textContent=tipText
$('tip').style.visibility=drive&&rideCam&&clock>=until&&d>=6?'hidden':'visible'
$('stats').style.display=drive&&rideCam?'none':'block'
$('radar').style.visibility=drive&&rideCam&&!onBike?'hidden':'visible'
hud.classList.toggle('seated',!!(drive&&rideCam))
if(!drive||!rideCam||onBike||cockpit.refreshGPS)radar(t)}
let mirrorPass=false,pass=wet.onBeforeRender,reflectionFrame=0
wet.onBeforeRender=function(...args){if(quality===1&&!mirrorPass&&(reflectionFrame++%(scale<.9?7:4)===0||(!active&&p)))pass.apply(this,args)}
S.matrixWorldAutoUpdate=false
let lastPaused=0,last=performance.now()
const perf=document.createElement('output')
perf.style.cssText='position:fixed;z-index:100;top:6px;left:50%;transform:translateX(-50%);background:#050a1dee;color:#76ffef;font: bold 13px monospace;padding:5px 9px;pointer-events:none'
perf.hidden=true;document.body.append(perf)
let ticks=0,epoch=0
addEventListener('keydown',e=>{if(e.code==='F3'){e.preventDefault();if(!e.repeat){perf.hidden=!perf.hidden;ticks=0;epoch=performance.now();perf.textContent='Measuring…'}}})
function frame(now){
if(!perf.hidden){ticks++;if(now-epoch>=1000){perf.textContent=Math.round(ticks*1000/(now-epoch))+' FPS · '+R.domElement.width+' × '+R.domElement.height;ticks=0;epoch=now}}
let dt=Math.min(.06,(now-last)/1000);last=now
if(active||!p){clock+=dt
courier.visible=stage===5;if(courier.visible){courier.position.z+=dt*3;if(courier.position.z>38)courier.position.z=-38}
if(active)play(dt);else{C.position.set(-.45+Math.sin(clock*.18)*.43,1.29,60.6);C.lookAt(1.2,3.07,46)}
props(C,clock);sky.update(clock);if(signage.size)signage.values().next().value.color.setScalar(3.94+.11*Math.sin(clock*31)-1.8*(Math.sin(clock*2.37)>.997))}
cops.audio(ac,clock,active);if(engine){volume.gain.setTargetAtTime(active&&drive?.051:0,ac.currentTime,.08);engine.frequency.setTargetAtTime((ride?.userData.body?54:34)+rpm*(ride?.userData.body?184:108),ac.currentTime,.06)}
cityLife(active||!p?dt:0);prepareCamera(C,clock);for(let car of rides)if(car.visible)deform(car)
 vapor();mirrorPass=false
 for(let i=0;i<3;i++){
 const u=cops.patrol[i],q=u.g.position
 strobes[i].set(q.x,-q.z,u.lamps[1].lamp.visible?1:0,u.active?.74:0)
 }
 // One world update for main, reflected and rear views, including newly visible roots.
 for(let root of S.children)if(root.visible)root.updateMatrixWorld()
 fxCars.update()

 if(active&&drive&&rideCam&&!ride.userData.body)mirrorPass=glass.update(R,C,p,yaw,speed,dt,clock,ride.userData.damage,Math.min(scale,quality,cops.heat?.85:1))
 shader.uniforms.color.value.setScalar(quality);if(active||!p||lastPaused!==quality){compose(S,C);if(active&&gun.visible)arms.render(R,C.aspect);if(active&&drive&&rideCam)cockpit.render(R,C.aspect);lastPaused=active||!p?0:quality}requestAnimationFrame(frame)}
menu.innerHTML='<small>NEON ECLIPSE / LOADING CITY</small>'
loadModels(gear.patrol).then(()=>{home();last=performance.now();frame(last)}).catch(e=>{menu.textContent=e.message;console.error(e)})




}
run().catch(e=>{console.error(e);menu.textContent=e.message})

