import { concrete } from "./SurfaceDetail";
import { TextureLoader, RepeatWrapping, SRGBColorSpace } from "three";
import type { MeshStandardMaterial } from "three";

let asphalt: ReturnType<TextureLoader["load"]> | undefined;
function aggregate() {
  if (!asphalt) {
    asphalt = new TextureLoader().load(
      new URL("../art/road.jpg", import.meta.url).href,
    );
    asphalt.wrapS = asphalt.wrapT = RepeatWrapping;
    asphalt.anisotropy = 8;
    asphalt.colorSpace = SRGBColorSpace;
  }
  return asphalt;
}
// World metres, shared by the dry street grid. Keep the original asphalt normal map.
export const roadLayer = { value: 7 };
export const streetSurface: MeshStandardMaterial["onBeforeCompile"] = (
  shader,
) => {
  shader.uniforms.roadLayer = roadLayer;
  shader.uniforms.tarMap = { value: aggregate() };
  shader.uniforms.patinaMap = { value: concrete() };
  shader.vertexShader =
    "varying vec2 street;\n" +
    shader.vertexShader.replace(
      "#include <begin_vertex>",
      "#include <begin_vertex>\nstreet=(modelMatrix*vec4(position,1.)).xz;",
    );
  shader.fragmentShader = shader.fragmentShader.replace(
    "#include <roughnessmap_fragment>",
    `#include <roughnessmap_fragment>
    if(roadLayer>=2.){
    roughnessFactor=mix(clamp(.86+.26*(chips-.5)-traffic*.22-junction*runoff*.3,.29,.97),.095,water);
    }`,
  );
  shader.fragmentShader =
    "varying vec2 street;uniform float roadLayer;uniform sampler2D patinaMap,tarMap;\n" +
    shader.fragmentShader.replace(
      "#include <map_fragment>",
      `
    #include <map_fragment>
    vec2 cell=mod(street+20.,40.)-20.;
    vec2 lane=abs(cell.x)<abs(cell.y)?vec2(cell.x,street.y):vec2(cell.y,street.x);
    float x=abs(lane.x), z=lane.y;
    float closeUp=1.-smoothstep(15.,52.,length(cameraPosition.xz-street));
    float track=abs(abs(x-1.94)-.79);
    float wear=1.-.13*(1.-smoothstep(.05,.46,track));
    float junction=smoothstep(5.,9.,max(abs(cell.x),abs(cell.y)));
    wear*=1.-junction*.45*smoothstep(4.36,5.42,x);
    vec3 aggregate=texture2D(tarMap,street*.181).rgb;
    vec3 binder=texture2D(tarMap,mat2(.061,-.039,.039,.061)*street).rgb;
    float grain=aggregate.r-0.12;
    float seam=abs(lane.x+.86+.027*sin(z*3.4)+.018*sin(z*12.)+grain*.12);
    float pavingRepair=max(abs(lane.x-1.45)-.67,abs(mod(z+5.,27.)-13.)-.95);
    float segment=floor(z/40.);
    float offset=fract(sin(segment*15.13)*131.45);
    float lid=length(vec2(lane.x+.36-1.26*offset,mod(z,40.)-12.-offset*13.));
    float aa=max(.004,fwidth(lid));
    float r=1.-smoothstep(.34-aa,.34+aa,lid);
    float grooves=step(.48,fract(37.*lid))*.15+step(.6,fract(lane.x*27.))*.13;
    wear*=1.-closeUp*(.36*(1.-smoothstep(.004,.024,seam))+.31*(1.-smoothstep(-.015,.016,pavingRepair+.05*grain)));
    vec3 base=diffuseColor.rgb;
    base=mix(base,vec3(dot(base,vec3(.26,.62,.12))),.72);
    vec3 patina=texture2D(patinaMap, street*.103).rgb;
    float chips=texture2D(patinaMap, street*1.36).r;
    base=vec3(.008,.009,.012)+base*.26+.71*aggregate+.26*binder;
    base*=mix(.69,1.05,smoothstep(.12,.76,patina.r));
    // Uneven repairs, bevelled edges, old tar and oil where vehicles stop.
    float repair=max(abs(lane.x+.76)-1.08,abs(mod(z+7.,53.)-21.)-2.96)+.21*(chips-.5);
    base*=1.-.23*(1.-smoothstep(-.08,.01,repair));
    base*=1.-.29*(1.-smoothstep(.0,.031,abs(repair)))*closeUp;
    float traffic=1.-smoothstep(.14,.61,track+.32*(patina.g-.4));
    base*=1.-.11*traffic*junction;
    float runoff=1.-smoothstep(.0,.32,abs(x-4.84)+.28*(patina.b-.41));
    base+=junction*runoff*vec3(.017,.012,.008);
    base*=clamp(.7+patina.r*.39+chips*.26,.62,1.22);
    float gutter=smoothstep(4.75,5.29,x)*junction;
    base*=1.-gutter*(.24+.39*patina.g);
    vec2 drain=abs(vec2(x-4.98,mod(z+40.,40.)-9.3));
    float grate=(1.-smoothstep(.18,.2,drain.x))*(1.-smoothstep(.39,.41,drain.y))*closeUp;
    float slots=step(.5,fract(z*11.))*step(drain.x,.136)*step(drain.y,.352);
    base=mix(base,vec3(.062,.055,.047)*(1.-slots*.84),grate);
    float split=abs(lane.x-2.7+.4*sin(z*.31)+.08*sin(z*2.1)+.21*(patina.r-.5)+.046*chips);
    wear*=1.-.56*closeUp*(1.-smoothstep(.002,.023,split))*smoothstep(.37,.53,patina.r);
    base=mix(base,vec3(.084,.077,.065)*(1.-grooves),r*closeUp);
    float water=0.;
    if(roadLayer>=2.){
      // Shallow depressions collect water at curb edges and in wheel ruts.
      float grade=patina.g*.54+chips*.16+binder.r*.30+sin(street.y*.49+patina.b*3.)*.051;
      water=(1.-smoothstep(.156,.217,grade))*junction*max(runoff,.73*traffic);
      base=mix(base,base*.43+vec3(.013,.017,.024),water);
      float fresnel=pow(1.-clamp(cameraPosition.y/max(.05,length(cameraPosition.xz-street)),0.,1.),4.);
      base+=water*fresnel*vec3(.048,.077,.103);
    }
    // Recessed service covers and a narrow highlight on the steel rim.
    base+=vec3(.092,.084,.065)*closeUp*(1.-smoothstep(.001,.015,abs(lid-.325)));
    base*=1.-.39*closeUp*(1.-smoothstep(.004,.033,abs(lid-.353)));
    diffuseColor.rgb=base*wear;
  `,
    );
};
