import { concrete } from "./SurfaceDetail";
import type { MeshStandardMaterial } from "three";

// World metres, shared by the dry street grid. Keep the original asphalt normal map.
export const streetSurface: MeshStandardMaterial["onBeforeCompile"] = (
  shader,
) => {
  shader.uniforms.patinaMap = { value: concrete() };
  shader.vertexShader =
    "varying vec2 street;\n" +
    shader.vertexShader.replace(
      "#include <begin_vertex>",
      "#include <begin_vertex>\nstreet=(modelMatrix*vec4(position,1.)).xz;",
    );
  shader.fragmentShader =
    "varying vec2 street;uniform sampler2D patinaMap;\n" +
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
    vec3 aggregate=texture2D(map,vMapUv*3.17).rgb;
    float grain=aggregate.r-0.18;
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
    base=base*1.24+vec3(.037,.038,.041)+.108*aggregate;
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
    diffuseColor.rgb=base*wear;
  `,
    );
};
