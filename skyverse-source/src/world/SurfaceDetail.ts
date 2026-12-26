import * as T from "three";
import { Batch, Run, pi } from "../runtime";

// A neutral, linear data source shared by the masonry, kerb and street paint.
let relief: T.Texture | undefined;
export function concrete() {
  if (!relief) {
    relief = new T.TextureLoader().load(
      new URL("../art/concrete_wall_004Diffuse.jpg", import.meta.url).href,
    );
    relief.wrapS = relief.wrapT = T.RepeatWrapping;
    relief.anisotropy = 4;
  }
  return relief;
}

// Sample the scanned surface in world units so the texture crosses slab boundaries.
export function paving(paint = false) {
  const mat = new T.MeshLambertMaterial();
  mat.customProgramCacheKey = () => (paint ? "traffic-paint" : "pavement");
  mat.onBeforeCompile = (s) => {
    s.uniforms.weathered = { value: concrete() };
    s.vertexShader =
      "varying vec3 pavement;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\npavement=(instanceMatrix*vec4(position,1.)).xyz;",
      );
    s.fragmentShader =
      "varying vec3 pavement;uniform sampler2D weathered;\n" +
      s.fragmentShader.replace(
        "#include <color_fragment>",
        `
   #include <color_fragment>
   vec2 p=pavement.xz;
   vec2 uvBlock=abs(mod(p+20.,40.)-20.);
   float closeUp=1.-smoothstep(27.,65.,distance(cameraPosition.xz,p));
   float grunge=texture2D(weathered,p*.37).r;
   float grit=texture2D(weathered,p*1.76).g;
   ${
     paint
       ? `
   float pits=grunge*.56+grit*.44;
   diffuseColor.rgb*=mix(.94,clamp(.2+1.16*pits,.45,1.13),closeUp);
   if(pits<.29*closeUp)discard;
   `
       : `
   float kerb=min(uvBlock.x,uvBlock.y);
   float edge=abs(kerb-5.33);
   float wall=1.-smoothstep(6.48,8.,kerb);
   float shade=.58+.42*wall;
   vec3 stains=texture2D(weathered,p*.14).rgb;
   float dirt=clamp(grunge+grit*.46+stains.g*.75,.45,1.34);
   shade*=.67+.33*smoothstep(0.,.11,edge);
   diffuseColor.rgb*=mix(vec3(.88),shade*dirt*vec3(.95,.96,.99),closeUp);
   `
   }
   `,
      );
  };
  return mat;
}

// Instanced short-range contact shadows, independent of the moving sun map.
export function contacts(r: Run, capacity: number) {
  const material = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
    vertexShader: `varying vec2 v;varying float alpha;
  void main(){v=uv*2.-1.;alpha=instanceColor.r;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec2 v;varying float alpha;
  void main(){vec2 a=v*v;gl_FragColor=vec4(.006,.007,.009,alpha*(1.-smoothstep(.018,1.,dot(a,a))));}`,
  });
  const b = new Batch(r.scene, capacity, new T.PlaneGeometry(), material);
  // Three compiles the shader even when the opening shot has an empty batch.
  b.mesh.setColorAt(0, b.c.set(0xffffff));
  return {
    put(
      x: number,
      z: number,
      w: number,
      d: number,
      y = 0.014,
      angle = 0,
      strength = 0.64,
    ) {
      b.put(x, y, z, w, d, 1, 0xffffff, angle, -pi / 2, 0, strength);
    },
    finish: () => b.finish(),
  };
}
