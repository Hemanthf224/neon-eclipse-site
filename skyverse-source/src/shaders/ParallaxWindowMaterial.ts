import { useGameStore } from "../store/gameStore";
import { ShaderMaterial, Vector2 } from "three";
import { vertex } from "./SpiderVerseMaterial";
export class ParallaxWindowMaterial extends ShaderMaterial {
  constructor(columns = 8, floors = 14, seed = 1) {
    super({
      vertexShader:
        "varying float floors;varying float styleKey;\n" +
        vertex.replace(
          "coord=uv;",
          "coord=uv; styleKey=fract(dot(floor(instanceMatrix[3].xz/40.),vec2(.317,.643))+.13); floors=floor(length(instanceMatrix[1].xyz)/3.65);",
        ),
      uniforms: {
        realism: { value: 1 },
        grid: { value: new Vector2(columns, floors) },
        seed: { value: seed },
      },
      fragmentShader: `varying float floors;varying float styleKey;
 varying vec2 coord;varying vec3 localView,p;
 uniform float realism;uniform vec2 grid;uniform float seed;
 float hash(vec2 uv){vec3 a=fract(uv.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 float rect(vec2 p,vec2 h){return step(max(abs(p.x)-h.x,abs(p.y)-h.y),0.);}
 void main(){
 // Storey height is independent of tower height. Adjacent parcels use
 // different bay spacing, cladding and glazing ratios.
 float historic=max(step(5.,seed),step(.73,styleKey)*step(floors,29.));
 float stone=max(historic,step(.69,styleKey));
 float residential=step(.36,styleKey)*(1.-stone);
 vec2 cell=coord*vec2(mix(11.,7.,stone)-residential*3.,max(4.,floors));

 vec2 id=floor(cell)+seed+floor(styleKey*91.);
 float r=hash(id),s=hash(id+17.);
 vec2 face=fract(cell)-.5;
 vec3 ray=normalize(vec3(-localView.xy,max(.0001,abs(localView.z))));
 vec2 side=(.5-sign(ray.xy)*face)/max(abs(ray.xy),vec2(.0001));
 float farZ=.74/ray.z;
 float t=min(min(side.x,side.y),farZ);
 vec3 hit=vec3(face,0.)+ray*t;
 vec3 tint=s<.32?vec3(1.,.44,.13):s<.72?vec3(.32,.62,.89):vec3(.96,.54,.29);
 float lit=step(.41,r);
 vec3 room=mix(vec3(.008,.014,.05),tint*(.18+.5*r),lit);
 if(t<farZ)room*=side.x<side.y?.46:(ray.y>0.?.79:.26);
 room+=tint*lit*rect(hit.xy-vec2(0,.36),vec2(.24,.013))*1.6;
 vec2 desk=face+ray.xy*.38/ray.z;
 float furniture=max(rect(desk+vec2(0,.21),vec2(.36,.031)),rect(desk+vec2(.07,.09),vec2(.14,.095)));
 furniture=max(furniture,rect(vec2(abs(desk.x)-.32,desk.y+.36),vec2(.021,.15)));
 room*=1.-.87*furniture*step(.38,hit.z);
 float slats=step(.78,fract(face.y*13.))*step(.28-s*.6,face.y);
 room*=1.-slats*.65;
 vec2 span=mix(vec2(.471,.409),vec2(.327,.326),stone)-residential*vec2(.05,.055);
 vec2 edge=span-abs(face);
 float inset=min(edge.x,edge.y);
 float frame=step(0.,inset)*step(.012,abs(face.x));
 // Deep stone reveals and bevelled metal mullions catch a grazing key light.
 float lintel=step(.0,face.y)*step(-.026,inset);
 float shade=smoothstep(.0,.092,inset);
 room*=mix(.48,1.,shade);
 float course=floor(cell.y*39.);
 vec2 joint=fract(vec2(cell.x*14.+mod(course,2.)*.5,cell.y*39.));
 float mortar=step(.93,max(joint.x,joint.y));
 float brick=hash(vec2(floor(cell.x*14.+mod(course,2.)*.5),course));
 float grain=1.-smoothstep(.16,.49,fwidth(cell.y)*39.);
 float stonework=mix(.94,.68+.37*brick+.28*mortar,grain);
 vec3 cladding=mix(vec3(.019,.03,.055),vec3(.08,.103,.14),styleKey);
 cladding=mix(cladding,mix(vec3(.145,.048,.027),vec3(.29,.132,.061),styleKey)*stonework*(.86+.22*r),historic);
 // Double-hung sash windows, cast stone sills and lintel shadows.
 if(stone>.5){
  frame*=step(.014,abs(face.y));
  float sill=rect(face+vec2(0.,.35),vec2(.39,.028));
  float header=rect(face-vec2(0.,.36),vec2(.38,.034));
  cladding=mix(cladding,vec3(.33,.245,.17),max(sill,header));
  cladding*=1.-.54*rect(face+vec2(0.,.409),vec2(.39,.028));
  if(abs(face.x)<.014||abs(face.y)<.014)cladding*=.34;
 }
 cladding*=.52+.48*smoothstep(0.,.19,fract(cell.y));
 cladding+=vec3(.10,.126,.153)*lintel*step(inset,0.);
 cladding+=vec3(.045,.061,.095)*step(.47,face.y);
 cladding*=mix(.57,1.,smoothstep(.0,.085,min(coord.x,1.-coord.x)));

 vec3 glass=room+vec3(.025,.054,.12)*pow(1.-ray.z,2.);
 float soft=1.-smoothstep(.24,.49,max(abs(face.x),abs(face.y)));
 vec3 litRoom=mix(vec3(.005,.010,.023),room*.48,step(.63,r))*(.65+soft*.45);
 vec3 reflection=vec3(.013,.029,.058)+vec3(.028,.058,.096)*pow(1.-ray.z,1.5);
 reflection+=vec3(.012,.12,.17)*pow(max(0.,cos(ray.x*13.+seed)),20.);
 reflection+=vec3(.17,.012,.046)*pow(max(0.,cos(ray.x*16.+seed*3.)),26.);
 float bank=fract(styleKey*.64+seed*.17+floor(id.y*.25)*.37);
 vec3 ink=mix(vec3(.007,.019,.085),vec3(.09,.014,.13),bank);
 float stripe=step(.86,fract(coord.y*4.+.24*coord.x));
 vec3 sheen=mix(vec3(.02,.2,.37),vec3(.39,.018,.14),step(.51,bank));
 vec3 plate=ink+reflection*.6+room*.64+sheen*stripe*.37;
 // Approximate the opposite skyline in the glazing with a view-dependent horizon.
 float az=ray.x*8.+styleKey*21.;
 float roof=.11+hash(vec2(floor(az),styleKey))*.37;
 float sky=smoothstep(roof-.022,roof+.022,ray.y);
 vec3 reflected=mix(vec3(.008,.012,.028),vec3(.15,.17,.235),sky);
 reflected+=vec3(.05,.16,.22)*step(.94,fract(az))*step(ray.y,roof);
 vec3 finish=mix(plate,litRoom+reflection,realism)+reflected*(.24+.72*(1.-ray.z));
 finish*=.85+.15*shade;

 gl_FragColor=vec4(mix(cladding,finish,frame),1.);
 gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.19,.037,.20),smoothstep(48.,195.,length(p))*.82);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`,
    });
    this.onBeforeRender = () => {
      const v = useGameStore.getState().visualMode;
      this.uniforms.realism.value =
        v === "CINEMATIC_REALISM" ? 1 : v === "HYBRID_2099" ? 0.56 : 0;
    };
  }
}
