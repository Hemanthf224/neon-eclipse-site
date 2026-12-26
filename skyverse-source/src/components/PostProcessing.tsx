import { useContext, useMemo, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import {
  Bloom,
  EffectComposer,
  EffectComposerContext,
  ToneMapping,
} from "@react-three/postprocessing";
import {
  BlendFunction,
  Effect,
  EffectAttribute,
  ToneMappingMode,
} from "postprocessing";
import { HalfFloatType, Uniform, type Texture } from "three";
import { useGameStore, presets, nextFlash } from "../store/gameStore";
import { lens } from "./PhotoMode";
const ink = `
uniform sampler2D normalsMap;
uniform float flashPhase;
uniform float shaft;uniform float velocity;uniform vec4 optics;uniform float scanMode;
uniform float clockStep;
uniform float enabledInk;
uniform float useLines;
float keyHash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711,.005837))));}
float zEye(vec2 uv){
 float z=readDepth(uv);
 return cameraNear*cameraFar/max(.0001,cameraFar-z*(cameraFar-cameraNear));
}
vec4 infoAt(vec2 uv){
 return vec4(texture2D(normalsMap,uv).rgb,log2(max(.001,zEye(uv))));
}
float boundary(vec2 uv){
 float depth=zEye(uv);
 if(depth>150.)return 0.;
 vec2 offset=texelSize*(keyHash(floor(uv*resolution/4.)+clockStep)-.5)*.42;
 vec2 p=uv+offset;
 vec2 x=vec2(texelSize.x,0.),y=vec2(0.,texelSize.y);
 vec4 a=infoAt(p-x-y),b=infoAt(p-y),c=infoAt(p+x-y);
 vec4 d=infoAt(p-x),f=infoAt(p+x);
 vec4 g=infoAt(p-x+y),h=infoAt(p+y),j=infoAt(p+x+y);
 vec4 dx=c+2.*f+j-a-2.*d-g;
 vec4 dy=g+2.*h+j-a-2.*b-c;
 float edge=dot(dx,dx)+dot(dy,dy);
 return smoothstep(.17,.85,edge)*(1.-smoothstep(18.,150.,depth));
}
void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){
 vec3 col=inputColor.rgb;
 if(enabledInk>.5){
 vec2 x=vec2(texelSize.x,0.),y=vec2(0.,texelSize.y);
 vec3 left=texture2D(inputBuffer,uv-x).rgb,right=texture2D(inputBuffer,uv+x).rgb;
 vec3 avg=(left+right+texture2D(inputBuffer,uv-y).rgb+texture2D(inputBuffer,uv+y).rgb)*.25;
 col=max(vec3(0.),col+.23*(col-avg));
 vec2 p=uv*2.-1.;
 float radius=length(p);
 float margin=smoothstep(.57,1.24,radius);
 float lum=dot(col,vec3(.22,.65,.13));
 vec2 tile=fract(mat2(.866,.5,-.5,.866)*gl_FragCoord.xy/6.)-.5;
 float dots=1.-smoothstep(.12,.30,length(tile));
 float hatch=1.-smoothstep(.035,.14,abs(fract((gl_FragCoord.x+gl_FragCoord.y*.6)/9.)-.5));
 col*=1.-hatch*.21*(1.-smoothstep(.035,.16,lum));
 col=mix(vec3(lum),col,1.17);
 col=max(vec3(0.),col*(1.-.22*dots*(1.-smoothstep(.12,.58,lum)))+vec3(.012,.001,.026)*(1.-lum));
 float k=0.;
 #ifdef SOBEL_INK
 if(enabledInk>1.5)k=boundary(uv);
 #endif
 float registration=margin*smoothstep(.035,.17,length(right-left)+k);
 col.rb=mix(col.rb,vec2(left.r,right.b),registration*.7);
 col=mix(col,vec3(.004,.001,.015),k*.86);
 if(useLines>.0&&velocity>.01){
 float angle=atan(p.y,p.x);
 float streak=keyHash(vec2(floor(angle*164.),clockStep));
 col+=vec3(.36,.69,.88)*smoothstep(.882,.995,streak)*smoothstep(.49+streak*.31,1.27,radius)*velocity;
 }
 }
 if(flashPhase>.5){
 float monochrome=step(.17,dot(col,vec3(.2126,.7152,.0722)));
 col=vec3(flashPhase>1.5?1.-monochrome:monochrome);
 }
 float blur=optics.z*min(1.,abs(zEye(uv)-optics.y)/max(1.,optics.y));
 if(optics.w>.5){
 vec2 delta=texelSize*2.;
 float z=zEye(uv),radius=min(1.2,z*.045);
 float shade=0.;
 for(int i=0;i<6;i++){float a=float(i)*1.0472;float dz=z-zEye(uv+vec2(cos(a),sin(a))*delta*2.);shade+=smoothstep(.02,.09,dz)*(1.-smoothstep(radius,radius+.3,dz));}
 col*=1.-.063*shade;
 }
 // Depth-limited four-tap scattering. The sky visibility test breaks the
 // beam where a building interrupts it, and leaves nearby silhouettes clear.
 if(shaft>0. && uv.y>.24){
   float dist=zEye(uv);
   if(dist>8.){
     vec2 light=vec2(.69,1.13)-uv;
     vec2 ray=light*.076;
     vec2 u=uv+ray*(keyHash(gl_FragCoord.xy)-.5);
     float scatter=0.;
     for(int j=0;j<4;j++){
       u+=ray;
       scatter+=smoothstep(79.,236.,zEye(clamp(u,vec2(.002),vec2(.998))))*(1.-.2*float(j));
     }
     col+=vec3(1.,.74,.43)*scatter*.041*shaft*smoothstep(8.,72.,dist)*max(.0,1.-dot(light,light));
   }
 }
 if(blur>.01){vec3 acc=vec3(0.);for(int i=0;i<12;i++){float a=float(i)*2.4;acc+=texture2D(inputBuffer,uv+vec2(cos(a),sin(a))*texelSize*blur*sqrt(float(i))*2.).rgb;}col=mix(col,acc/12.,.88);}
 vec2 pos=uv-.5;col*=optics.x*(1.-.39*dot(pos,pos));
 col=mix(col,vec3(.02,.86,.81)*(.24+dot(col,vec3(.3,.6,.1))),.53*scanMode)+scanMode*.04*sin(gl_FragCoord.y*1.8);
 outputColor=vec4(col,inputColor.a);
}`;
class InkPass extends Effect {
  constructor(normal: Texture | null) {
    super("SkywireInk", ink, {
      blendFunction: BlendFunction.NORMAL,
      attributes: EffectAttribute.CONVOLUTION | EffectAttribute.DEPTH,
      defines: new Map(normal ? [["SOBEL_INK", "1"]] : []),
      uniforms: new Map<string, Uniform>([
        ["normalsMap", new Uniform(normal)],
        ["optics", new Uniform(new Float32Array([1, 9, 0, 0]))],
        ["scanMode", new Uniform(0)],
        ["flashPhase", new Uniform(0)],
        ["shaft", new Uniform(0)],
        ["velocity", new Uniform(0)],
        ["clockStep", new Uniform(0)],
        ["enabledInk", new Uniform(1)],
        ["useLines", new Uniform(1)],
      ]),
    });
  }
  override update() {
    const s = useGameStore.getState(),
      l = s.live;
    this.uniforms.get("flashPhase")!.value = nextFlash(l);
    this.uniforms.get("velocity")!.value = Math.min(
      1,
      Math.max(0, (Math.abs(l.speed) - 12) / 35),
    );
    this.uniforms.get("clockStep")!.value = Math.floor(l.elapsed * 12);
    this.uniforms.get("enabledInk")!.value = Number(
      s.filters && s.visualMode !== "CINEMATIC_REALISM"
        ? s.visualMode === "SPIDER_VERSE_NPR"
          ? 2
          : 1
        : 0,
    );
    const o = this.uniforms.get("optics")!.value;
    o[3] = presets[s.preset].ssao && s.lightingStep >= 4 ? 1 : 0;
    this.uniforms.get("shaft")!.value =
      s.lightingStep >= 5 && s.weather === "GOLDEN_HOUR" ? 1 : 0;
    o[0] = s.photo ? lens.exposure : 1;
    o[1] = lens.focus;
    o[2] = s.photo ? lens.blur : 0;
    this.uniforms.get("scanMode")!.value = Number(s.scan && !s.photo);
    this.uniforms.get("useLines")!.value = Number(!s.photo);
  }
}
function Ink() {
  const { normalPass } = useContext(EffectComposerContext);
  // Retain the composer and framebuffers across style changes. Warm the normal
  // shader once, then skip its draw pass unless ink edges need it.
  useFrame(() => {
    const s = useGameStore.getState();
    if (normalPass)
      normalPass.enabled =
        s.live.elapsed < 0.28 ||
        (presets[s.preset].sobel &&
          s.filters &&
          s.visualMode === "SPIDER_VERSE_NPR");
  });
  const effect = useMemo(
    () => new InkPass(normalPass?.texture ?? null),
    [normalPass],
  );
  useEffect(() => () => effect.dispose(), [effect]);
  return <primitive object={effect} dispose={null} />;
}
export function PostProcessing() {
  const key = useGameStore((s) => s.preset),
    filters = useGameStore((s) => s.filters);
  const setDpr = useThree((s) => s.setDpr);
  const step = useGameStore((s) => s.lightingStep);
  const config = presets[key];
  useEffect(() => {
    setDpr(Math.max(1, Math.min(config.dpr, window.devicePixelRatio)));
  }, [config, setDpr]);
  useFrame((_, dt) => {
    const s = useGameStore.getState();
    if (!s.photo) s.live.elapsed += Math.min(dt, 0.1);
  });
  return (
    <EffectComposer
      multisampling={0}
      frameBufferType={HalfFloatType}
      enableNormalPass
      depthBuffer
      mergeMode="none"
    >
      <Bloom
        luminanceThreshold={1.0}
        luminanceSmoothing={0.035}
        intensity={filters && step >= 6 ? 1.26 : 0}
        mipmapBlur
      />
      {step >= 7 ? (
        <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
      ) : (
        <ToneMapping mode={ToneMappingMode.LINEAR} />
      )}
      <Ink />
    </EffectComposer>
  );
}
