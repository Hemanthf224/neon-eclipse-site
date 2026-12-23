import * as T from 'three'
export const time = { value: 0 }
const surface = `
 varying vec2 v; varying vec3 world; varying vec3 eye;
 void main(){
 v=uv;world=(modelMatrix*vec4(position,1.)).xyz;
 vec4 p=modelViewMatrix*vec4(position,1.);
 eye=normalize(-p.xyz)*mat3(modelViewMatrix);
 gl_Position=projectionMatrix*p;
 }`
export const hash = `
 float hash(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
`
export function hologram(map: T.Texture) {
  return new T.ShaderMaterial({
    uniforms: { poster: { value: map }, time },
    vertexShader: surface,
    transparent: true,
    depthWrite: false,
    toneMapped: false,
    blending: T.AdditiveBlending,
    fragmentShader: `uniform sampler2D poster;uniform float time;
 varying vec2 v;varying vec3 eye,world;
 ${hash}
 void main(){
 float glitch=step(.965,hash(vec2(floor(time*9.),floor(v.y*19.))));
 vec2 offset=vec2(.00045+glitch*.002,0.);
 vec3 rgb=vec3(texture2D(poster,v+offset).r,texture2D(poster,v).g,texture2D(poster,v-offset).b);
 float edge=pow(1.-abs(normalize(eye).z),3.);
 float scan=.88+.12*sin(623.*v.y-time*6.);
 float fade=exp(-.00021*dot(world-cameraPosition,world-cameraPosition));
 gl_FragColor=vec4((rgb*2.5+edge*vec3(.07,.26,.35))*scan,fade*(.91-.22*glitch));
 }`,
  })
}
export function windows(map: T.Texture, columns: number) {
  return new T.ShaderMaterial({
    vertexShader: surface,
    uniforms: { atlas: { value: map }, cols: { value: columns } },
    fragmentShader: `uniform sampler2D atlas;uniform float cols;varying vec2 v;varying vec3 eye,world;
 ${hash}
 void main(){
 vec2 tiles=vec2(cols,8.),cell=fract(v*tiles);
 vec2 id=floor(v*tiles)+floor(world.xz*.01)*91.;
 float seed=hash(id);
 vec2 margin=min(cell,1.-cell);
 float pane=smoothstep(.055,.11,min(margin.x,margin.y))*(1.-smoothstep(.68,.82,cell.y));
 vec2 shift=clamp(eye.xy/max(abs(eye.z),.3),-1.,1.)*.069*pane;
 vec3 glass=texture2D(atlas,v-shift/tiles).rgb;
 vec3 room=mix(vec3(.22,.6,1.),vec3(1.,.55,.22),step(.58,hash(id+27.)));
 glass=glass*(.47+seed*.61)+room*pane*step(.73,seed)*(.07+.22*cell.y);
 float d=distance(world,cameraPosition);
 gl_FragColor=vec4(mix(glass,vec3(.009,.023,.055),1.-exp(-.00024*d*d)),1.);
 }`,
  })
}
// Wet dielectric with a 4% normal-incidence Fresnel response.
export const wetGLSL =
  hash +
  `
 uniform float seconds;
 float rings(vec2 p){
 vec2 grid=p*2.1;vec2 id=floor(grid);
 float age=fract(seconds*1.52+hash(id));
 float r=length(fract(grid)-.5)-.46*age;
 return (1.-smoothstep(.001,.034,abs(r)))*(1.-age)*step(.63,hash(id+1.));
 }
 float puddleMask(vec2 p){
 vec2 f=fract(p),i=floor(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
 }
`
export function wetRoad(src: string) {
  return (
    wetGLSL +
    src
      .replace(
        'vec2 uv=vUv.xy',
        `
 slick=smoothstep(.24,.81,.53*slick+.59*puddleMask(road*.83));
 float roughness=mix(.82,.05,slick);
 float ring=rings(road)*slick*(1.-smoothstep(7.,24.,vUv.w));
 ripple+=vec2(.24,-.16)*ring;
 vec2 uv=vUv.xy`,
      )
      .replace('(.065-.045*slick)', '(.002+.071*roughness)')
      .replaceAll('vec2(0.,.003)', 'vec2(0.,.010*roughness)')
      .replace(
        '(.12+.55*slick)',
        '(.16+.58*slick)*(.64+.7*pow(1.-clamp(cameraPosition.y/max(.1,vUv.w),.0,1.),5.))',
      )
      .replace(
        'gl_FragColor=vec4(mix(lit',
        'lit+=ring*vec3(.055,.106,.14);gl_FragColor=vec4(mix(lit',
      )
      .replace('vec3(.018,.037,.098)', 'vec3(.006,.016,.036)')
  )
}
export function metal(env: T.Texture, base: number) {
  const m = new T.MeshStandardMaterial({
    color: base,
    envMap: env,
    metalness: 0.88,
    roughness: 0.34,
    envMapIntensity: 1.35,
  })
  m.onBeforeCompile = (s) => {
    s.vertexShader =
      'varying vec3 part;\n' +
      s.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\n part=position;',
      )
    s.fragmentShader =
      'varying vec3 part;\n' +
      s.fragmentShader.replace(
        '#include <roughnessmap_fragment>',
        `
 #include <roughnessmap_fragment>
 float scratch=fract(52.982*fract(dot(part,vec3(1.12,72.8,3.1))));
 roughnessFactor+=.21*smoothstep(.94,.99,scratch);
 `,
      )
  }
  return m
}
