import * as T from 'three'

// All vehicles use identical beam, lamp and contact-shadow geometry.
// Preserve the original local transforms and submit only visible vehicles.
export function vehicleEffects(scene, glow, shadow, beams) {
 const vehicles=[]
 const quad=new T.PlaneGeometry()
 const make=(material,capacity)=>{
   const batch=new T.InstancedMesh(quad,material,capacity)
   batch.instanceMatrix.setUsage(T.DynamicDrawUsage)
   batch.frustumCulled=false
   batch.count=0
   scene.add(batch)
   return batch
 }
 const shade=make(shadow,384),beam=make(beams,768)
 const halo=make(new T.ShaderMaterial({
   uniforms:{map:{value:glow},fogTint:{value:scene.fog.color},density:{value:scene.fog.density}},
   transparent:true,depthWrite:false,blending:T.AdditiveBlending,
   vertexShader:`
     varying vec2 v;
     varying vec3 tint;
     uniform float density;
     uniform vec3 fogTint;
     void main(){
       v=uv;
       vec4 p=modelViewMatrix*instanceMatrix[3];
       p.xy+=position.xy*vec2(instanceMatrix[0].x,instanceMatrix[1].y);
       float a=density*p.z*1.12;
       tint=mix(fogTint,instanceColor,exp(-a*a));
       gl_Position=projectionMatrix*p;
     }`,
   fragmentShader:`
     uniform sampler2D map;varying vec2 v;varying vec3 tint;
     void main(){gl_FragColor=vec4(tint,.58*texture2D(map,v).a);}
   `
 }),1536)
 const matrix=new T.Matrix4(), point=new T.Vector3()
 const red=new T.Color(0xff162d), white=new T.Color(0xc9f9ff)
 const ground=(x,y,z,w,h)=>new T.Matrix4().makeRotationX(-Math.PI/2).scale(new T.Vector3(w,h,1)).setPosition(x,y,z)
 const footprint=ground(0,.026,0,5.6,9)
 const rays=[ground(-.83,.023,-6,5,8),ground(.83,.023,-6,5,8)]
 for(let k=0;k<1536;k++)halo.setColorAt(k,k%2?white:red)
 function bulb(g,x,y,z,w,h){
   point.set(x,y,z).applyMatrix4(g.matrixWorld)
   halo.setMatrixAt(halo.count++,matrix.makeScale(w,h,1).setPosition(point))
 }
 return {
   add(g,type){vehicles.push({g,type})},
   update(){
     shade.count=beam.count=halo.count=0
     for(const {g,type} of vehicles){
       if(!g.visible)continue
       shade.setMatrixAt(shade.count++,matrix.multiplyMatrices(g.matrixWorld,footprint))
       for(let i=0;i<2;i++){
         beam.setMatrixAt(beam.count++,matrix.multiplyMatrices(g.matrixWorld,rays[i]))
         const side=i?1:-1
         bulb(g,side*.72,type?.73:.62,2.28,1.35,.66)
         bulb(g,side*.72,type?.66:.55,-2.29,1.52,.89)
       }
     }
     for(const b of [shade,beam,halo]){
       b.visible=b.count>0
       if(b.visible){
         b.instanceMatrix.clearUpdateRanges()
         b.instanceMatrix.addUpdateRange(0,b.count*16)
         b.instanceMatrix.needsUpdate=true
       }
     }
   }
 }
}

// The same person can be offscreen in one camera and visible in another.
// Cull an enclosing sphere per pass, never individual animated limbs.
export function viewCulling(scene,characters,planes){
 const projection=new T.Matrix4(),frustum=new T.Frustum(),sphere=new T.Sphere(new T.Vector3(),2.15)
 const stack=[]
 // Reflection rendering nests inside the main pass. Restore the original
 // visibility before evaluating each new camera, then unwind in order.
 const hidden=[]
 function restore(){for(const obj of hidden)obj.visible=true;hidden.length=0}
 const eye=new T.Vector3()
 scene.onBeforeRender=(_r,_s,camera)=>{
   stack.push(hidden.slice())
   restore()
   eye.setFromMatrixPosition(camera.matrixWorld)
   for(const block of planes){
     if(!block.root.visible)continue
     for(const {mesh,normal,offset} of block.faces){
       if(mesh.visible&&normal.dot(eye)<offset-.001){
         mesh.visible=false;hidden.push(mesh)
       }
     }
   }
   frustum.setFromProjectionMatrix(projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
   for(const g of characters){
     if(!g.visible)continue
     sphere.center.copy(g.position);sphere.center.y+=.94
     if(!frustum.intersectsSphere(sphere)){hidden.push(g);g.visible=false}
   }
 }
 scene.onAfterRender=()=>{
   restore()
   for(const g of stack.pop()){g.visible=false;hidden.push(g)}
 }
}

// The walls never move. Cache their half-spaces once after matrix baking.
export function facadePlanes(sectors){
 const blocks=[]
 for(const [root] of sectors){
   if(!root.isGroup)continue
   const faces=[]
   for(const mesh of root.children){
     if(mesh.isInstancedMesh||!mesh.isMesh||mesh.geometry.type!=='PlaneGeometry'||
        mesh.material.side!==T.FrontSide||mesh.castShadow)continue
     const normal=new T.Vector3(0,0,1).transformDirection(mesh.matrixWorld)
     faces.push({mesh,normal,offset:normal.dot(new T.Vector3().setFromMatrixPosition(mesh.matrixWorld))})
   }
   if(faces.length)blocks.push({root,faces})
 }
 return blocks
}
