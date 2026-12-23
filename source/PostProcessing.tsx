import * as T from 'three'
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js'
import { time } from './CyberShaders'
const vertexShader =
  'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}'
function target(depth = false) {
  const t = new T.WebGLRenderTarget(1, 1, {
    samples: 0,
    type: T.HalfFloatType,
    depthBuffer: depth,
  })
  if (depth) t.depthTexture = new T.DepthTexture(1, 1, T.UnsignedIntType)
  return t
}
// Linear HDR scene, thresholded mip pyramid, then one fused lens and SSAO pass.
export function postProcessing(r: T.WebGLRenderer) {
  const hdr = target(true),
    mip = [target(), target(), target(), target()]
  const size = new T.Vector2(),
    stepUV = new T.Vector2()
  const blur = new T.ShaderMaterial({
    vertexShader,
    depthWrite: false,
    depthTest: false,
    uniforms: {
      src: { value: hdr.texture },
      first: { value: true },
      stepUV: { value: stepUV },
    },
    fragmentShader: `varying vec2 v;uniform sampler2D src;uniform vec2 stepUV;uniform bool first;
 vec3 tap(vec2 uv){
 vec3 c=texture2D(src,uv).rgb;
 float y=dot(c,vec3(.2126,.7152,.0722));
 return first?c*max(0.,y-1.)/max(y,.001):c;}
 void main(){
 vec2 a=stepUV,b=a*vec2(-1.,1.);
 gl_FragColor=vec4((tap(v+a)+tap(v-a)+tap(v+b)+tap(v-b))*.25,1.);
 }`,
  })
  const finish = new T.ShaderMaterial({
    vertexShader,
    depthWrite: false,
    depthTest: false,
    uniforms: {
      image: { value: hdr.texture },
      zmap: { value: hdr.depthTexture },
      time,
      glow: { value: mip.map((t) => t.texture) },
      size: { value: size },
      nearFar: { value: new T.Vector2() },
    },
    fragmentShader: `varying vec2 v; uniform sampler2D image,zmap,glow[4];uniform vec2 size,nearFar;uniform float time;
 float depthAt(vec2 p){float z=texture2D(zmap,p).x;return nearFar.x/(1.-z*(1.-nearFar.x/nearFar.y));}
 float occlusion(){
 float z=depthAt(v);if(z>46.)return 1.;
 vec2 delta=vec2(clamp(.16*size.y/z,2.,24.))/size;float ao=0.;
 for(int i=0;i<4;i++){
 float angle=float(i)*.785398;
 vec2 d=delta*vec2(cos(angle),sin(angle));
 vec2 gap=z-vec2(depthAt(v+d),depthAt(v-d));
 vec2 occ=smoothstep(vec2(.012),vec2(.16),gap)*(1.-smoothstep(vec2(.25),vec2(.72),gap));
 ao+=max(occ.x,occ.y)*smoothstep(.01,.18,gap.x+gap.y);
 }
 return 1.-.085*ao;}
 void main(){
 vec2 p=v-.5;float r=dot(p,p);
 vec2 offset=.0008*p*4.*r;
 vec3 c=vec3(texture2D(image,v+offset).r,texture2D(image,v).g,texture2D(image,v-offset).b);
 vec3 bloom=texture2D(glow[0],v).rgb*.11+texture2D(glow[1],v).rgb*.17+texture2D(glow[2],v).rgb*.28+texture2D(glow[3],v).rgb*.44;
 c=c*occlusion()+1.32*bloom;
 c*=1.-.65*smoothstep(.10,.7,r);
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 gl_FragColor.rgb+=.021*(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))+time))-.5);
 }`,
  })
  const quad = new FullScreenQuad(blur)
  r.toneMapping = T.ACESFilmicToneMapping
  r.toneMappingExposure = 1.1
  const supported = r.extensions.has('EXT_color_buffer_float')
  return (scene: T.Scene, camera: T.PerspectiveCamera) => {
    if (!supported) {
      r.render(scene, camera)
      return
    }
    r.getDrawingBufferSize(size)
    if (hdr.width !== size.x || hdr.height !== size.y) {
      hdr.setSize(size.x, size.y)
      mip.forEach((m, i) =>
        m.setSize(
          Math.max(1, size.x >> (i + 1)),
          Math.max(1, size.y >> (i + 1)),
        ),
      )
    }
    r.setRenderTarget(hdr)
    r.render(scene, camera)
    r.autoClear = false
    quad.material = blur
    let prev = hdr
    for (const m of mip) {
      blur.uniforms.src.value = prev.texture
      blur.uniforms.first.value = prev === hdr
      stepUV.set(0.89 / prev.width, 0.89 / prev.height)
      blur.uniformsNeedUpdate = true
      r.setRenderTarget(m)
      quad.render(r)
      prev = m
    }
    finish.uniforms.nearFar.value.set(camera.near, camera.far)
    quad.material = finish
    r.setRenderTarget(null)
    quad.render(r)
    r.autoClear = true
  }
}
