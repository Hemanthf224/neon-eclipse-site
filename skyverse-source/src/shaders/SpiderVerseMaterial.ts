import { ShaderMaterial, Color, Vector3, BackSide } from "three";
import { useGameStore, type District, type Weather } from "../store/gameStore";
const accents: Record<District, number> = {
  DOWNTOWN: 0x00f0ff,
  BROOKLYN: 0xffb466,
  OLD_QUARTER: 0xff5029,
  APEX: 0xb184ff,
  HARBOR: 0x3bffbd,
};
const rims: Record<Weather, number> = {
  OVERCAST_DAY: 0xd9eeff,
  GOLDEN_HOUR: 0xffae30,
  CYBER_RAIN_NIGHT: 0x28bcff,
  CLEAR_NIGHT_NEON: 0xf642ff,
};
export const vertex = `
varying vec3 n,p;varying vec2 coord;varying vec3 localView;
void main(){
 vec4 obj=vec4(position,1.);
 vec3 norm=normal;
 #ifdef USE_INSTANCING
 obj=instanceMatrix*obj;
 mat3 a=mat3(instanceMatrix);
 norm=a*(norm/vec3(dot(a[0],a[0]),dot(a[1],a[1]),dot(a[2],a[2])));
 #endif
 vec4 mv=modelViewMatrix*obj;
 n=normalMatrix*norm;
 p=-mv.xyz;
 coord=uv;
 vec3 u=normalize(cross(abs(normal.y)>.97?vec3(0,0,1):vec3(0,1,0),normal));
 vec3 v=cross(normal,u);
 mat3 basis=mat3(modelViewMatrix);
 #ifdef USE_INSTANCING
 basis=basis*mat3(instanceMatrix);
 #endif
 localView=vec3(dot(p,normalize(basis*u)),dot(p,normalize(basis*v)),dot(p,normalize(n)));
 #ifdef OUTLINE
 mv.xyz+=normalize(n)*thickness;
 #endif
 gl_Position=projectionMatrix*mv;
}`;
export class SpiderVerseMaterial extends ShaderMaterial {
  private release: () => void;
  constructor(color = 0x1268ff) {
    const rim = new Color();
    super({
      uniforms: {
        base: { value: new Color(color) },
        light: { value: new Vector3(0.65, 0.77, 0.34).normalize() },
        rim: { value: rim },
        dotOpacity: { value: 0.17 },
      },
      vertexShader: vertex,
      fragmentShader: `
 varying vec3 n,p;uniform vec3 base,light,rim;uniform float dotOpacity,graphic;
 float ink(float d){return smoothstep(.36,.5,abs(fract(d)-.5));}
 void main(){
 vec3 N=normalize(n),V=normalize(p);
 float d=dot(N,mat3(viewMatrix)*light);
 vec3 deep=vec3(.007,.0052,.0395),purple=vec3(.0262,.006,.0742);
 vec3 c=d<.18?deep+base*.075:(d<.59?purple+base*.43:base);
 vec2 px=gl_FragCoord.xy;
 if(d<.18)c*=1.-.53*max(ink((px.x+px.y)/8.),ink((px.x-px.y)/11.));
 if(d>=.59){
 vec2 tile=fract(mat2(.8,.6,-.6,.8)*px/6.)-.5;
 float r=length(tile);
 c*=1.-dotOpacity*(1.-smoothstep(.15,.31,r));
 }
 float edge=step(.72,1.-abs(dot(N,V)));
 vec3 smoothCol=base*(.19+max(d,0.)*.96)+rim*pow(1.-abs(dot(N,V)),3.)*.68;gl_FragColor=vec4(mix(smoothCol,mix(c,rim*2.25,edge),graphic),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`,
    });
    const update = (s: ReturnType<typeof useGameStore.getState>) => {
      this.uniforms.graphic = {
        value:
          s.visualMode === "CINEMATIC_REALISM"
            ? 0
            : s.visualMode === "HYBRID_2099"
              ? 0.74
              : 1,
      };
      rim
        .set(rims[s.weather])
        .lerp(
          new Color(accents[s.district]),
          s.weather === "GOLDEN_HOUR" ? 0.18 : 0.48,
        );
      this.uniforms.light.value
        .set(0.65, s.weather === "GOLDEN_HOUR" ? 0.27 : 0.77, 0.34)
        .normalize();
    };
    update(useGameStore.getState());
    this.release = useGameStore.subscribe(update);
  }
  override dispose() {
    this.release();
    super.dispose();
  }
}
export function inkHull(thickness = 0.026) {
  return new ShaderMaterial({
    side: BackSide,
    defines: { OUTLINE: 1 },
    uniforms: { thickness: { value: thickness } },
    vertexShader: "uniform float thickness;\n" + vertex,
    fragmentShader: "void main(){gl_FragColor=vec4(.002,.001,.008,1.);}",
  });
}
