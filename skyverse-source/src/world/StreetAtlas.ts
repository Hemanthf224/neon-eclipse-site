import * as T from "three";
import { state } from "../runtime";

// Both sides of each street use the same two maps. Pick windows by address,
// keeping the UV derivatives continuous when a bay changes its atlas cell.
let walls: T.Texture | undefined;
export function windows() {
  if (!walls) {
    walls = new T.TextureLoader().load(
      new URL("../art/facade.jpg", import.meta.url).href,
    );
    walls.colorSpace = T.SRGBColorSpace;
    walls.anisotropy = 4;
  }
  return walls;
}

function afterDark() {
  const w = state().weather;
  return w === "CLEAR_NIGHT_NEON" || w === "CYBER_RAIN_NIGHT" ? 1 : 0;
}
export function masonry() {
  const night = { value: 0 },
    relief = { value: 7 };
  const mat = new T.ShaderMaterial({
    uniforms: { relief, elevation: { value: windows() }, night },
    vertexShader: `
    varying vec2 bay;
    varying vec3 sight, tint;
    varying float address, exposure;
    void main(){
      vec4 p=instanceMatrix*vec4(position,1.);
      vec3 tangent=normalize(instanceMatrix[0].xyz);
      vec3 normal=cross(tangent,vec3(0,1,0));
      vec3 delta=cameraPosition-p.xyz;
      sight=vec3(dot(delta,tangent),delta.y,abs(dot(delta,normal)));
      address=dot(instanceMatrix[3].xz,vec2(1.73,3.61));
      tint=instanceColor;
      exposure=.82+.42*max(0.,dot(normal,normalize(vec3(32.,54.,18.))));
      bay=uv*vec2(round(length(instanceMatrix[0].xyz)/2.66),max(2.,round(length(instanceMatrix[1].xyz)/3.28)));
      gl_Position=projectionMatrix*viewMatrix*p;
    }`,
    fragmentShader: `
    uniform sampler2D elevation;
    uniform float relief,night;
    varying vec2 bay;
    varying vec3 sight,tint;
    varying float address,exposure;
    float hash(vec2 q){return fract(52.982*fract(dot(q,vec2(.06711,.005837))));}
    void main(){
      vec2 id=floor(bay), f=fract(bay);
      float seed=hash(id+address);
      float stone=step(.125,tint.b);
      float column=mod(id.x+floor(hash(vec2(address,id.y))*3.),3.)+stone*3.;
      // Trim the incomplete bottom row and allow for uneven course heights.
      float row=mod(floor(5.*seed)+id.y,5.);
      vec2 band=row<1.?vec2(.804,.995):row<2.?vec2(.621,.801):
                  row<3.?vec2(.437,.618):row<4.?vec2(.268,.435):vec2(.121,.266);
      vec2 tile=vec2(.162,band.y-band.x);
      vec2 coord=vec2((column+.5)/6.,(band.x+band.y)*.5)+(f-.5)*tile;
      vec2 ray=clamp(sight.xy/max(1.,sight.z),vec2(-3.),vec2(3.));
      vec2 a=abs(f-.5);
      vec2 mask=1.-smoothstep(vec2(.173,.263),vec2(.213,.333),a);
      float pane=mask.x*mask.y;
      coord-=ray*vec2(.0026,.0018)*pane;
      vec2 dx=dFdx(bay)*tile,dy=dFdy(bay)*tile;
      vec3 tex=textureGrad(elevation,coord,dx,dy).rgb;
      vec3 brickTint=mix(tint/vec3(.225,.073,.044),tint/vec3(.43,.35,.27),stone);
      vec3 rgb=tex*mix(vec3(1.),clamp(brickTint,vec3(.47),vec3(1.4)),.58*(1.-pane));
      float courtyard=.63+.37*smoothstep(.0,5.,bay.y);
      float edge=1.-.12*smoothstep(.426,.50,a.x);
      if(relief>=1.&&length(sight)<52.){
        // Recover small-scale relief from the photographic masonry, filtering
        // the sample taps with the original derivatives at window boundaries.
        vec2 pixel=1./vec2(textureSize(elevation,0));
        float h=dot(tex,vec3(.21,.71,.08));
        vec2 slope=h-vec2(dot(textureGrad(elevation,coord+vec2(pixel.x,0.),dx,dy).rgb,vec3(.21,.71,.08)),
                           dot(textureGrad(elevation,coord+vec2(0.,pixel.y),dx,dy).rgb,vec3(.21,.71,.08)));
        vec3 n=normalize(vec3(slope*3.,1.));
        float daylight=dot(n,normalize(vec3(.59,.73,.28)));
        rgb*=1.+(daylight-.285)*.64*(1.-pane)*(1.-smoothstep(30.,52.,length(sight)));
      }
      float lintel=smoothstep(.67,.81,f.y)*mask.x;
      float jamb=smoothstep(.14,.21,a.x)*mask.y;
      rgb*=1.-.47*pane*max(lintel,jamb);
      // Necking, drip stains, blinds and curtains vary independently by address.
      float soot=.42+.58*hash(vec2(id.x,address));
      rgb*=1.-.23*soot*(1.-smoothstep(.06,.193,f.y))*mask.x;
      float slats=.5+.5*cos(f.y*94.);
      rgb+=pane*step(.78,seed)*step(.63,f.y)*slats*.042*(1.-smoothstep(15.,36.,length(sight)));
      rgb*=exposure*courtyard*edge*(1.-night*.82);
      // The opposite facade drifts across the glass as the view angle changes.
      vec2 reflection=vec2(.11,.32)+fract(vec2(-ray.x,ray.y)*.31+id*.2+f*.094)*vec2(.36,.59);
      vec3 across=textureGrad(elevation,reflection,dx*1.8,dy*1.8).rgb;
      vec3 sky=mix(vec3(.025,.037,.048),vec3(.275,.345,.405),smoothstep(-.12,.86,-ray.y));
      rgb+=pane*(1.-night)*(across*.25+sky*(.23+.14*min(length(ray),2.)));
      rgb+=night*pane*step(.51,seed)*mix(vec3(.29,.38,.56),vec3(.95,.53,.21),step(.67,seed))*(.18+tex.g*2.);
      float haze=smoothstep(55.,243.,length(sight));
      gl_FragColor=vec4(mix(rgb,mix(vec3(.29,.322,.355),vec3(.033,.042,.088),night),haze*.84),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
  });
  mat.onBeforeRender = () => {
    relief.value = state().lightingStep;
    night.value = afterDark();
  };
  return mat;
}

// Keep the tenant lettering separate so it remains legible at oblique angles.
export function shopAtlas() {
  const photo = new T.TextureLoader().load(
    new URL("../art/store.jpg", import.meta.url).href,
  );
  photo.colorSpace = T.SRGBColorSpace;
  photo.anisotropy = 8;
  const signs = document.createElement("canvas");
  signs.width = 1024;
  signs.height = 1024;
  const ctx = signs.getContext("2d")!;
  ctx.fillStyle = "#090907";
  ctx.fillRect(0, 0, 1024, 1024);
  const labels = [
    "MERCER BOOKS",
    "ORBIT COFFEE",
    "NIGHT OWL DELI",
    "UNION MARKET",
    "BRIDGE BAKERY",
    "LOWER LINE",
    "RIVER FLORAL",
    "LOFT RECORDS",
    "TUNNEL   06",
    "LINEN & OAK",
    "EAST END DELI",
    "JARDIN GROCER",
    "ELM PATISSERIE",
    "EAST HARBOR",
    "IVY & FERN",
    "THE NEEDLE",
  ];
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#fff1cc";
  labels.forEach((name, i) => {
    ctx.font = i % 3 ? "bold 65px Georgia" : "600 63px Segoe UI";
    ctx.fillText(name, 512, 32 + i * 64, 952);
  });
  const lettering = new T.CanvasTexture(signs);
  lettering.anisotropy = 4;
  lettering.colorSpace = T.SRGBColorSpace;
  const night = { value: 0 };
  const mat = new T.ShaderMaterial({
    uniforms: {
      tenants: { value: photo },
      lettering: { value: lettering },
      night,
    },
    vertexShader: `
   varying vec2 local;varying float shop;
   void main(){
     local=uv;shop=floor(instanceColor.r*255.+.5);
     gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);
   }`,
    fragmentShader: `
   varying vec2 local;varying float shop;
   uniform sampler2D tenants,lettering;
   uniform float night;
   void main(){
    float index=floor(shop+.5);
    vec2 tile=vec2(mod(index,2.),3.-floor(mod(index,8.)*.5));
    vec2 uv=(tile+clamp(local,.006,.994))*vec2(.5,.25);
    vec3 rgb=texture2D(tenants,uv).rgb;
    float shade=.54+.46*smoothstep(.0,.19,local.y);
    rgb*=shade*mix(1.05,1.39,night)*(.92+.16*step(8.,index));
    vec2 q=vec2((local.x-.5)*1.24+.5,(local.y-.875)*7.75+.5);
    if(min(q.x,q.y)>.015&&max(q.x,q.y)<.985){
       rgb+=texture2D(lettering,vec2(q.x,(15.-index+q.y)/16.)).rgb*(1.12+.53*night);
    }
    gl_FragColor=vec4(rgb,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`,
  });
  mat.onBeforeRender = () => {
    night.value = afterDark();
  };
  return mat;
}
