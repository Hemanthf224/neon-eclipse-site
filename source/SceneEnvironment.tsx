import * as T from 'three'
import { Reflector } from 'three/examples/jsm/objects/Reflector.js'
export function environment(
  scene: T.Scene,
  camera: T.PerspectiveCamera,
  renderer: T.WebGLRenderer,
) {
  scene.background = new T.Color(0x05070e)
  scene.fog = new T.FogExp2(0x142438, 0.016)
  scene.add(new T.HemisphereLight(0x363778, 0x171139, 0.14))
  // Attenuate the fog above the street-level rain layer.
  T.ShaderChunk.fog_vertex = T.ShaderChunk.fog_vertex.replace(
    'vFogDepth = - mvPosition.z;',
    `
 float altitude=dot(mvPosition.xyz,vec3(viewMatrix[1]))+cameraPosition.y;
 vFogDepth=-mvPosition.z*mix(1.12,.44,smoothstep(3.,86.,altitude));
 `,
  )
  const sky = new T.Mesh(
    new T.SphereGeometry(395, 32, 16),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      vertexShader: `varying float elevation;void main(){
 elevation=position.y/395.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying float elevation;void main(){
 vec3 haze=mix(vec3(.009,.028,.049),vec3(.022,.014,.047),smoothstep(.0,.34,elevation));
 gl_FragColor=vec4(mix(haze,vec3(.00152,.00212,.00439),smoothstep(.08,.74,elevation)),1.);}`,
    }),
  )
  sky.renderOrder = 100
  scene.add(sky)
  const moon = new T.DirectionalLight(0x98b8ff, 1.46)
  moon.position.set(4, 8, 6)
  scene.add(moon)
  const points = [
    new T.PointLight(0xff0055, 68, 16, 2),
    new T.PointLight(0x00f0ff, 79, 16, 2),
  ]
  scene.add(...points)
  const lamp = new T.SpotLight(0xffaa00, 108, 15, 0.72, 0.58, 2)
  scene.add(lamp, lamp.target)
  lamp.castShadow = true
  lamp.shadow.mapSize.set(2048, 2048)
  lamp.shadow.camera.near = 0.35
  lamp.shadow.bias = -0.00028
  lamp.shadow.normalBias = 0.024
  renderer.shadowMap.enabled = true
  renderer.shadowMap.autoUpdate = false
  renderer.shadowMap.type = T.PCFShadowMap
  let last = -1
  const update = (t: number) => {
    sky.position.copy(camera.position)
    const { x, z } = camera.position
    const gx = Math.round(x / 40) * 40,
      gz = Math.round(z / 40) * 40
    const vertical = Math.abs(x - gx) < Math.abs(z - gz)
    const a = Math.round(((vertical ? z : x) - 10) / 20) * 20 + 10
    const side = (vertical ? x - gx : z - gz) < 0 ? -1 : 1
    lamp.position.set(
      vertical ? gx + 4 * side : a,
      5.72,
      vertical ? a : gz + 4 * side,
    )
    lamp.target.position.copy(lamp.position)
    lamp.target.position.y = 0
    if (t - last > 0.095) {
      renderer.shadowMap.needsUpdate = true
      last = t
    }
  }
  return { points, update }
}
export const reflection = () =>
  new Reflector(new T.PlaneGeometry(510, 510), {
    textureWidth: 768,
    textureHeight: 512,
    multisample: 0,
  })
