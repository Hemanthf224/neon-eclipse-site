import * as T from 'three'
import { time, hash } from './CyberShaders'
const additive = {
  transparent: true,
  depthWrite: false,
  toneMapped: false,
  blending: T.AdditiveBlending,
}
export function cityProps(scene: T.Scene, lamps: number[][]) {
  const temp = new T.Object3D()
  function batch(g: T.BufferGeometry, m: T.Material, points: number[][]) {
    const b = new T.InstancedMesh(g, m, points.length)
    points.forEach(([x, y, z, ry = 0], i) => {
      temp.position.set(x, y, z)
      temp.rotation.y = ry
      temp.updateMatrix()
      b.setMatrixAt(i, temp.matrix)
    })
    b.computeBoundingSphere()
    scene.add(b)
    return b
  }
  const shaft = new T.ShaderMaterial({
    ...additive,
    side: T.BackSide,
    vertexShader: `varying float weight;void main(){
 vec4 pos=modelViewMatrix*instanceMatrix*vec4(position,1.);
 if(pos.z< -49.){gl_Position=vec4(2.,2.,2.,1.);return;}
 float fresnel=pow(1.-abs(dot(normalize(normalMatrix*normal),normalize(-pos.xyz))),2.);
 weight=(1.-fresnel)*pow(uv.y,2.)*(1.-smoothstep(12.,48.,-pos.z));
 gl_Position=projectionMatrix*pos;}`,
    fragmentShader: `varying float weight;void main(){gl_FragColor=vec4(1.,.62,.28,.061*weight);}`,
  })
  batch(new T.CylinderGeometry(0.12, 1.92, 5.47, 10, 1, true), shaft, lamps)
  const cables: number[][] = [],
    vents: number[][] = [],
    peaks: number[][] = [],
    towers: number[][] = []
  for (let i = -6; i <= 6; i++)
    for (let j = -6; j < 6; j++) {
      const x = i * 40,
        z = j * 40 + 17
      cables.push([x, 8, z], [x, 8.23, z + 0.31], [z, 8, x, Math.PI / 2])
      vents.push([x + 5.94, 0.21, z], [z, 0.21, x - 5.94])
    }
  const curve = new T.QuadraticBezierCurve3(
    new T.Vector3(-7.54, 0, 0),
    new T.Vector3(0, -2.8, 0.3),
    new T.Vector3(7.54, 0, 0),
  )
  batch(
    new T.TubeGeometry(curve, 10, 0.035, 3),
    new T.MeshBasicMaterial({ color: 0x090913 }),
    cables,
  )
  batch(
    new T.BoxGeometry(0.8, 0.06, 0.78),
    new T.MeshStandardMaterial({
      metalness: 0.88,
      roughness: 0.42,
      color: 0x4d6174,
    }),
    vents,
  )
  for (let i = 0; i < 58; i++) {
    const x = Math.sin(2.4 * i) * 314,
      z = Math.cos(2.4 * i) * 314,
      y = 83 + 37 * Math.sin(i * 3.6)
    towers.push([x, y, z])
    peaks.push([x, y + 89, z])
  }
  batch(
    new T.CylinderGeometry(1, 14, 178, 6),
    new T.MeshBasicMaterial({ color: 0x11182a, fog: false }),
    towers,
  )
  const beacon = new T.MeshBasicMaterial({ toneMapped: false, fog: false })
  batch(new T.SphereGeometry(0.68, 6, 4), beacon, peaks)
  function particles(points: number[][], rain: boolean) {
    const m = new T.ShaderMaterial({
      ...additive,
      uniforms: { time },
      defines: rain ? { RAIN: 1 } : {},
      vertexShader: `varying vec2 v;varying float fade;uniform float time;
 ${hash}
 void main(){
 vec3 p=instanceMatrix[3].xyz;v=uv;
 #ifdef RAIN
 p.y=mod(p.y-time*12.,22.)-11.;
 p.x=mod(p.x+time*1.8,42.)-21.;
 vec4 pos=modelViewMatrix*vec4(p,1.);
 pos.xy+=vec2(position.x*.012-position.y*.059,position.y*.39);
 fade=.36*smoothstep(.6,2.,-pos.z);
 #else
 if(distance(p,cameraPosition)>42.){gl_Position=vec4(2.,2.,2.,1.);return;}
 float age=fract(time*.44+hash(p.xz+vec2(float(gl_InstanceID))));
 p.y+=age*2.;p.x+=age*.24*sin(time+p.z);
 vec4 pos=modelViewMatrix*vec4(p,1.);
 pos.xy+=position.xy*(.56+age*1.57);
 fade=.12*(1.-age)*(1.-smoothstep(10.,38.,-pos.z));
 #endif
 gl_Position=projectionMatrix*pos;}`,
      fragmentShader: `varying vec2 v;varying float fade;
 void main(){gl_FragColor=vec4(.44,.7,1.,fade*(1.-smoothstep(.0,.5,length(v-.5))));}`,
    })
    return batch(new T.PlaneGeometry(), m, points)
  }
  particles(
    vents.flatMap((v) => [v, v, v, v, v]),
    false,
  )
  const rain = particles(
    Array.from({ length: 2100 }, () => [
      Math.random() * 42,
      Math.random() * 22,
      Math.random() * 42 - 21,
    ]),
    true,
  )
  rain.frustumCulled = false
  return (cam: T.Camera, t: number) => {
    time.value = t
    rain.position.copy(cam.position)
    beacon.color.setRGB(Math.sin(t * 4.5) > 0.57 ? 6 : 0.35, 0.008, 0.018)
  }
}
// Share a single glyph atlas and batch by city block so existing block culling still works.
export function streetBatches(
  blocks: T.Group[],
  signs: Map<T.Texture, T.Material>,
  glow: T.Texture,
) {
  const canvas = document.createElement('canvas'),
    cols = 5,
    rows = Math.ceil(signs.size / cols)
  canvas.width = 768 * cols
  canvas.height = 192 * rows
  const ctx = canvas.getContext('2d')!
  const indices = new Map<T.Material, number>()
  signs.forEach((m, map) => {
    const i = indices.size
    indices.set(m, i)
    ctx.drawImage(map.image, (i % cols) * 768, Math.floor(i / cols) * 192)
  })
  const atlas = new T.CanvasTexture(canvas)
  atlas.colorSpace = T.SRGBColorSpace
  atlas.anisotropy = 4
  const sign = new T.ShaderMaterial({
    toneMapped: false,
    uniforms: { atlas: { value: atlas }, time },
    vertexShader: `attribute vec2 tile;varying vec2 v;varying float depth;
 void main(){v=(tile+clamp(uv,vec2(.002,.006),vec2(.998,.994)))/vec2(${cols}.,${rows}.);
 vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);depth=-p.z;gl_Position=projectionMatrix*p;}`,
    fragmentShader: `uniform sampler2D atlas;uniform float time;varying vec2 v;varying float depth;
 void main(){float pulse=3.95+.09*sin(time*31.+v.x*22.);
 if(v.x<.2&&sin(time*2.37)>.997)pulse*=.6;
 gl_FragColor=vec4(mix(vec3(.007,.018,.04),texture2D(atlas,v).rgb*pulse,exp(-.000256*depth*depth)),1.);}`,
  })
  const halos = new T.ShaderMaterial({
    ...additive,
    uniforms: { map: { value: glow } },
    vertexShader: `varying vec2 v;varying vec3 tint;
 void main(){
 v=uv;vec4 p=modelViewMatrix*instanceMatrix[3];
 p.xy+=position.xy*vec2(instanceMatrix[0].x,instanceMatrix[1].y);
 tint=instanceColor*.58*exp(-.000256*p.z*p.z);
 gl_Position=projectionMatrix*p;}`,
    fragmentShader: `uniform sampler2D map;varying vec2 v;varying vec3 tint;
 void main(){gl_FragColor=vec4(tint,texture2D(map,v).a);}`,
  })
  const plane = new T.PlaneGeometry()
  for (const block of blocks) {
    const panels = block.children.filter((o) =>
      indices.has((o as T.Mesh).material as T.Material),
    )
    const lights = block.children.filter(
      (o) => o instanceof T.Sprite,
    ) as T.Sprite[]
    if (panels.length) {
      const geo = plane.clone(),
        coords = new Float32Array(panels.length * 2)
      const batch = new T.InstancedMesh(geo, sign, panels.length)
      panels.forEach((o, k) => {
        const m = o as T.Mesh<T.PlaneGeometry, T.Material>,
          i = indices.get(m.material)!
        coords[2 * k] = i % cols
        coords[2 * k + 1] = rows - 1 - Math.floor(i / cols)
        m.scale.set(
          m.geometry.parameters.width,
          m.geometry.parameters.height,
          1,
        )
        m.updateMatrix()
        batch.setMatrixAt(k, m.matrix)
        block.remove(m)
        m.geometry.dispose()
      })
      geo.setAttribute('tile', new T.InstancedBufferAttribute(coords, 2))
      block.add(batch)
    }
    if (lights.length) {
      const b = new T.InstancedMesh(plane, halos, lights.length)
      lights.forEach((m, k) => {
        m.updateMatrix()
        b.setMatrixAt(k, m.matrix)
        b.setColorAt(k, m.material.color)
        block.remove(m)
      })
      block.add(b)
    }
  }
}
