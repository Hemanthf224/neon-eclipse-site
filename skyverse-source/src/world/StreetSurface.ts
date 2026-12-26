import type { MeshStandardMaterial } from "three";

// World metres, shared by the dry street grid. Keep the original asphalt normal map.
export const streetSurface: MeshStandardMaterial["onBeforeCompile"] = (
  shader,
) => {
  shader.vertexShader =
    "varying vec2 street;\n" +
    shader.vertexShader.replace(
      "#include <begin_vertex>",
      "#include <begin_vertex>\nstreet=(modelMatrix*vec4(position,1.)).xz;",
    );
  shader.fragmentShader =
    "varying vec2 street;\n" +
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
    float lid=length(vec2(lane.x+.36,mod(z,40.)-12.));
    float aa=max(.004,fwidth(lid));
    float r=1.-smoothstep(.34-aa,.34+aa,lid);
    float grooves=step(.48,fract(37.*lid))*.15+step(.6,fract(lane.x*27.))*.13;
    wear*=1.-closeUp*(.36*(1.-smoothstep(.004,.024,seam))+.31*(1.-smoothstep(-.015,.016,pavingRepair+.05*grain)));
    vec3 base=diffuseColor.rgb;
    base=mix(base,vec3(dot(base,vec3(.26,.62,.12))),.72);
    base=base*1.55+vec3(.049,.044,.038)+.095*aggregate;
    base=mix(base,vec3(.084,.077,.065)*(1.-grooves),r*closeUp);
    diffuseColor.rgb=base*wear;
  `,
    );
};
