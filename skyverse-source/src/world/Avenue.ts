import { concrete } from "./SurfaceDetail";
import { frontages } from "./Parcels";
import * as T from "three";
import { Batch, Run, pi, V, fixed } from "../runtime";

// A shop occupies one eight-metre bay. The canvas is a painted interior behind
// the metalwork and cloth canopies, with separate signs for adjacent tenants.
function shopAtlas() {
  const c = document.createElement("canvas");
  c.width = 2048;
  c.height = 2048;
  const g = c.getContext("2d")!;
  const names = [
    "MERCER BOOKS",
    "ORBIT COFFEE",
    "NIGHT OWL DELI",
    "ELM PHARMACY",
    "GRAND OPTICAL",
    "EAST END PIZZA",
    "LOWER LINE",
    "UNION MARKET",
    "RIVER FLORAL",
    "HOURGLASS",
    "CIVIC BANK",
    "LOFT RECORDS",
    "BRIDGE BAKERY",
    "CANAL PRINT",
    "8TH AVE NEWS",
    "PARK CLEANERS",
  ];
  const inks = ["#113e38", "#593131", "#2b3243", "#3a352b"];
  for (let n = 0; n < 16; n++) {
    g.save();
    g.translate((n % 4) * 512, Math.floor(n / 4) * 512);
    g.fillStyle = "#252231";
    g.fillRect(0, 0, 512, 512);
    g.fillStyle = inks[n % 4];
    g.fillRect(0, 4, 512, 89);
    g.fillStyle = "#efcc90";
    g.fillRect(0, 7, 512, 3);
    g.fillRect(0, 86, 512, 2);
    g.font = n % 2 ? "bold 38px Georgia" : "bold 39px Arial";
    g.textAlign = "center";
    g.fillStyle = "#fff1bd";
    g.fillText(names[n], 256, 62, 457);
    for (let i = 0; i < 5; i++) {
      const x = 11 + i * 99;
      const pane = g.createLinearGradient(0, 94, 0, 486);
      pane.addColorStop(0, "#241e29");
      pane.addColorStop(0.28, n % 3 ? "#99623d" : "#53677b");
      pane.addColorStop(0.7, "#392c30");
      pane.addColorStop(1, "#141726");
      g.fillStyle = pane;
      g.fillRect(x, 105, 92, 375);
      // Reflected transoms, recessed pendant lights and shop-specific displays.
      const glow = g.createRadialGradient(x + 45, 176, 1, x + 45, 176, 67);
      glow.addColorStop(0, "#ffd699b0");
      glow.addColorStop(1, "#d8863600");
      g.fillStyle = glow;
      g.fillRect(x, 105, 92, 145);
      g.fillStyle = "#211c19";
      g.fillRect(x + 44, 106, 2, 63);
      g.fillStyle = "#ffdfa7";
      if (n % 2) {
        g.beginPath();
        g.ellipse(x + 45, 173, 13, 10, 0, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = "#30292a";
        g.fillRect(x + 31, 159, 28, 11);
      } else g.fillRect(x + 12, 172, 69, 4);
      for (let slat = 0; slat < (n % 4) * 4; slat++) {
        g.fillStyle = "#241e23c9";
        g.fillRect(x, 107 + slat * 7, 92, 6);
      }
      for (let y = 0; y < 3; y++) {
        g.fillStyle = "#130f1e";
        g.fillRect(x, 297 + 56 * y, 92, 8);
        for (let j = 0; j < 6; j++) {
          const h = 10 + ((j * 39 + n * 7 + y * 11 + i * 23) % 34);
          g.fillStyle = [
            "#997045",
            "#b29368",
            "#544643",
            "#6b4733",
            "#343048",
            "#937861",
          ][(j + n * i + y) % 6];
          const left = x + 3 + j * 15,
            top = 297 + 56 * y - h;
          if (n % 3 === 0) {
            g.fillRect(left, top, 12, h);
            g.fillStyle = "#eed6ac";
            g.fillRect(left + 2, top + 4, 7, 2);
            g.fillStyle = "#0004";
            g.fillRect(left + 7, top, 4, h);
          } else {
            g.fillRect(left + 1, top, 10, h);
            g.fillRect(left + 4, top - 5, 4, 6);
            g.fillStyle = "#ffdaab82";
            g.fillRect(left + 1, top + h * 0.24, 10, h * 0.4);
            g.fillStyle = "#ffe6bc93";
            g.fillRect(left + 2, top, 1, h);
          }
        }
      }
      if (i === 0 || i === 4) {
        const open = i === 0 && n % 3 === 1;
        g.fillStyle = open ? "#2a1422" : inks[n % 4];
        g.fillRect(x + 9, 229, 74, 32);
        g.strokeStyle = open ? "#f68075" : "#f6e2ba";
        g.strokeRect(x + 11, 231, 70, 28);
        g.fillStyle = open ? "#ffa092" : "#f6e2ba";
        g.font = "bold 14px Arial";
        g.fillText(
          open ? "OPEN" : i === 4 ? "LOCAL" : "EST. " + (1924 + n * 4),
          x + 46,
          250,
          65,
        );
      }
      const shadow = g.createLinearGradient(x, 0, x + 92, 0);
      shadow.addColorStop(0, "#0a0911da");
      shadow.addColorStop(0.23, "#19162020");
      shadow.addColorStop(0.86, "#23243824");
      shadow.addColorStop(1, "#0a091189");
      g.fillStyle = shadow;
      g.fillRect(x, 104, 92, 374);
      g.fillStyle = "#73cfed16";
      g.beginPath();
      g.moveTo(x, 388);
      g.lineTo(x + 92, 158);
      g.lineTo(x + 92, 249);
      g.lineTo(x, 479);
      g.fill();
      g.fillStyle = "#bda58f74";
      g.fillRect(x + 2, 220, 2, 240);
      g.fillStyle = "#171722";
      g.fillRect(x, 444, 92, 36);
      g.strokeStyle = "#756555";
      g.strokeRect(x + 5, 451, 82, 21);
      g.fillStyle = "#282431";
      g.fillRect(x, 213, 92, 8);
      g.fillStyle = "#ac9267";
      g.fillRect(x, 104, 2, 371);
    }
    g.fillStyle = "#111727";
    g.fillRect(210, 218, 90, 279);
    g.fillStyle = "#46505b";
    g.fillRect(216, 222, 78, 230);
    g.fillStyle = "#ffe19d";
    g.fillRect(282, 325, 4, 58);
    g.font = "bold 15px Arial";
    g.fillText(String(107 + n * 19), 255, 247);
    g.restore();
  }
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  const material = new T.MeshBasicMaterial({ map, toneMapped: false });
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader.replace(
      "#include <uv_vertex>",
      `#include <uv_vertex>
 float index=floor(instanceColor.r*255.+.5);
 vMapUv=(clamp(vMapUv,.006,.994)+vec2(mod(index,4.),3.-floor(index*.25)))*.25;`,
    );
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <color_fragment>",
      "diffuseColor.rgb*=1.32;",
    );
  };
  return material;
}
function masonry() {
  return new T.ShaderMaterial({
    uniforms: { patinaMap: { value: concrete() } },
    vertexShader: `varying vec2 bay;varying vec3 wall;varying vec3 sight;varying float address;
 void main(){
 vec4 p=instanceMatrix*vec4(position,1.);
 vec3 delta=cameraPosition-p.xyz;
 vec3 tangent=normalize(instanceMatrix[0].xyz);
 sight=vec3(dot(delta,tangent),delta.y,abs(dot(delta,cross(tangent,vec3(0,1,0)))));
 bay=uv*vec2(round(length(instanceMatrix[0].xyz)/2.66),max(2.,round(length(instanceMatrix[1].xyz)/3.28)));
 wall=instanceColor;address=dot(instanceMatrix[3].xz,vec2(1.73,3.61));
 gl_Position=projectionMatrix*viewMatrix*p;}`,
    fragmentShader: `uniform sampler2D patinaMap;varying vec2 bay;varying vec3 wall;varying vec3 sight;varying float address;
 float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711,.005837))));}
 void main(){
 vec2 f=fract(bay)-.5,id=floor(bay);
 float seed=hash(id+address);
 float orientation=.77+.23*step(0.,sin(address));
 float bounce=.63+.37*smoothstep(.0,9.,bay.y);
 vec2 absF=abs(f);
 bool stone=wall.b>.125;
 vec2 course=bay*(stone?vec2(3.,7.):vec2(11.,35.));
 course.x+=.5*mod(floor(course.y),2.);
 vec2 mortar=abs(fract(course)-.5);
 float lines=smoothstep(.422,.49,max(mortar.x,mortar.y));
 float nearBrick=1.-smoothstep(.38,1.18,fwidth(course.y));
 float fleck=hash(floor(bay*vec2(197.,213.))+address);
 float rain=hash(vec2(floor(bay.x*41.),address));
 float soot=1.-smoothstep(.36,.52,absF.x);
 vec2 stoneUV=bay*vec2(.71,1.08)+fract(address)*11.;
 vec3 stains=texture2D(patinaMap,stoneUV*.22).rgb;
 float rough=texture2D(patinaMap,stoneUV).g;
 float ageing=(.58+.48*rough+.1*fleck+.067*rain)*(.65+.57*stains.g);
 float patina=hash(floor(course)+address);
 vec3 brick=mix(wall,vec3(dot(wall,vec3(.26,.62,.12))),.22);
 vec3 rgb=brick*(.68+.39*patina)*ageing;
 rgb=mix(rgb,stone?brick*.52:vec3(.204,.163,.13),lines*.74);
 rgb*=.69+.31*smoothstep(0.,.072,fract(course.y));
 rgb=mix(.86*brick*ageing,rgb,nearBrick)*orientation*bounce;
 rgb*=mix(.69,1.,smoothstep(0.,.08,.5-absF.x));
 // Faint streaks and recessed window heads below each projecting sill.
 rgb*=1.-.25*smoothstep(.34,.43,f.y)*(1.-smoothstep(.31,.38,absF.x));
 rgb*=1.-.26*(1.-soot)*rain-.21*smoothstep(.34,.49,f.y);
 rgb*=.84+.16*smoothstep(.0,.042,fract(bay.y));
 rgb*=.84+.16*smoothstep(.0,.16,.5-absF.x);
 // Alternating limestone reveals and cast-iron trims.
 float strip=step(.424,absF.x);
 float panel=step(.5,fract(address*.025));
 rgb+=panel*vec3(.08,.052,.026)*step(.446,f.x);
 rgb*=1.-.28*step(.443,-f.x);
 if(stone && mod(id.y,4.)==1. && f.y<-.393)rgb*=.55;
 rgb*=1.-strip*.22;
 float reveal=stone?.055:panel*.03;
 absF.x*=1.+reveal;
 if(absF.x<.36 && absF.y<.422){
   if(absF.y>.355){
     rgb=mix(brick,vec3(.37,.299,.225),.62)*(.83+.17*fleck);
     rgb*=f.y<0.?1.14:.78;
     if(absF.y>.399)rgb*=.41;
   }
   else if(absF.x<.292){
     vec2 ray=sight.xy/max(1.,sight.z);
     vec2 pane=f-ray*.063;
     vec3 light=seed>.72?vec3(1.,.58,.235):vec3(.24,.43,.66);
     float shade=step(.32,seed);
     vec3 glass=mix(vec3(.01,.018,.043),light*.38*seed,shade);
     if(abs(pane.x)>.289||abs(pane.y)>.35)glass*=.24;
     if(abs(pane.x)<.185&&abs(pane.y-.232)<.016)glass+=light*shade*.84;
     if(pane.y>.29-.54*seed)glass*=.54+.21*step(.5,fract(pane.y*18.));
     if(pane.y<-.18&&abs(pane.x-.08)<.14)glass*=.27;
     glass+=vec3(.034,.055,.106)*(.52+min(2.,length(ray)))*(.8+.2*cos(ray.x*9.+address));
     glass*=.57+.43*smoothstep(.0,.10,min(.29-absF.x,.354-absF.y));
     float horizon=smoothstep(-.2,.7,-ray.y+.15*f.y);
     vec3 reflection=mix(vec3(.047,.052,.054),vec3(.31,.39,.46),horizon);
     float opposite=step(.5,fract(ray.x*1.9+address+f.x*.13));
     vec2 building=fract(vec2(ray.x*1.26,ray.y*1.52)+f*.093+vec2(address,.3));
     float opening=step(.17,building.x)*step(building.x,.83)*step(.12,building.y)*step(building.y,.82);
     reflection=mix(reflection,vec3(.071,.084,.094),opening*.74);
     reflection*=.78+.36*rough;
     reflection*=.58+.42*opposite;
     glass=mix(glass,reflection,.22+.52*smoothstep(.1,1.8,length(ray)));
     if(seed>.65 && abs(pane.x)>.133+seed*.051)glass+=vec3(.092,.086,.075)*(.61+.39*sin(pane.x*121.));
     rgb=glass*(.38+.62*smoothstep(.0,.051,min(.29-absF.x,.35-absF.y)));
     if(absF.x>.267||absF.y>.328||abs(f.y-.024)<.016||(panel>.5&&absF.x<.009))rgb=vec3(.017,.021,.027);
   }else rgb*=.55;
 }
 if(f.y<-.424)rgb*=.61;
 float haze=smoothstep(47.,227.,length(sight));
 gl_FragColor=vec4(mix(rgb,vec3(.255,.293,.346),haze*.9),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`,
  });
}
type Lot = {
  x: number;
  z: number;
  h: number;
  w: number;
  id: number;
};
export function avenues(r: Run, blocks: Batch) {
  const fronts = new Batch(r.scene, 1800, new T.PlaneGeometry(), masonry());
  const stores = new Batch(r.scene, 1600, new T.PlaneGeometry(), shopAtlas());
  const trimMaterial = new T.MeshLambertMaterial();
  // Project the ground-floor coursing in metres, independently of bay width.
  trimMaterial.onBeforeCompile = (shader) => {
    shader.uniforms.patinaMap = { value: concrete() };
    shader.vertexShader =
      "varying vec3 brickPoint;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
      vec3 extent=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
      brickPoint=vec3(position.xy*extent.xy,extent.y>4.35&&extent.y<4.4&&extent.x>6.?1.:abs(extent.y-1.95)<.001&&abs(extent.x-1.26)<.001?2.:0.);`,
      );
    shader.fragmentShader =
      "uniform sampler2D patinaMap; varying vec3 brickPoint;\n" +
      shader.fragmentShader.replace(
        "#include <color_fragment>",
        `#include <color_fragment>
      if(brickPoint.z>1.5){
        vec2 uv=brickPoint.xy;
        vec2 facing=normalize(vViewPosition).xy;
        vec2 reflected=fract(facing*vec2(6.,10.)+uv*.091);
        float pane=step(.22,reflected.x)*step(.19,reflected.y);
        float interior=.54+.31*step(.49,fract(uv.y*21.));
        vec3 sky=mix(vec3(.042,.055,.066),vec3(.26,.29,.31),smoothstep(-.28,.83,uv.y));
        diffuseColor.rgb=sky*(1.-pane*.42)*interior;
        diffuseColor.rgb*=.42+.58*smoothstep(.0,.12,min(.63-abs(uv.x),.98-abs(uv.y)));
      }else if(brickPoint.z>.5){
        vec2 course=brickPoint.xy*vec2(4.3,13.);
        course.x+=.5*mod(floor(course.y),2.);
        vec2 edges=abs(fract(course)-.5);
        float tone=fract(52.982*fract(dot(floor(course),vec2(.06711,.005837))));
        float pore=fract(dot(floor(brickPoint.xy*160.),vec2(.718,.573)));
        float grout=smoothstep(.434,.497,max(edges.x,edges.y));
        float nearWall=1.-smoothstep(.46,1.1,fwidth(course.y));
        vec2 uv=brickPoint.xy*.38;
        vec3 weather=texture2D(patinaMap,uv*.27).rgb;
        vec3 fired=diffuseColor.rgb*(.68+.48*tone+.08*pore);
        fired*=.57+.75*texture2D(patinaMap,uv).rgb;
        diffuseColor.rgb*=.52+.8*weather;
        fired*=.52+.8*weather;
        diffuseColor.rgb=mix(diffuseColor.rgb,mix(fired,vec3(.245,.21,.17),.62*grout),nearWall);
        float windowDist=abs(abs(brickPoint.x)-2.46);
        float ambient=smoothstep(.57,1.,windowDist)+smoothstep(.86,1.33,abs(brickPoint.y-.29));
        diffuseColor.rgb*=.62+.38*min(1.,ambient);
        diffuseColor.rgb*=.44+.56*smoothstep(-2.18,-1.15,brickPoint.y);
        diffuseColor.rgb*=1.-.38*smoothstep(1.74,2.19,brickPoint.y);
      }else{
        diffuseColor.rgb*=.59+.69*texture2D(patinaMap,brickPoint.xy*.66).g;
      }`,
      );
  };
  const ornament = new Batch(r.scene, 82000, undefined, trimMaterial);
  ornament.mesh.receiveShadow = true;
  const roofs = new Batch(r.scene, 33000);
  const lots: Lot[] = [];
  // Cache repeated ironwork and storefront hardware. A bounded working set
  // keeps streaming independent of total world size.
  const cache = new Map<number, { m: Float32Array; c: Float32Array }>();
  const stone = [
    0x854c3d, 0x693e34, 0xae9581, 0x885248, 0x67443b, 0xb6a999, 0x8c5945,
    0xa35339,
  ];
  const canopy = [0x234437, 0x653234, 0x293441, 0x665240];
  function build(x: number, z: number, h: number, id: number) {
    for (const lot of frontages(x, z, h, id)) {
      lots.push(lot);
      const { z: center, h: height, w, id: n } = lot;
      // Rapier indexes static geometry once. Streaming only affects visuals so a
      // camera jump can never retire a contact under a moving body.
      if (x < -440 && (n % 3 !== 1 || Math.abs(x + 600) === 20))
        for (const side of [-1, 1])
          for (let j = 0; j < 5; j++)
            fixed(
              r,
              x + side * (13.45 - j * 0.21),
              0.095 + j * 0.176,
              center,
              2.46 - j * 0.42,
              0.18,
              2.25,
            );
      fixed(r, x, height / 2, center, 24, height, w);
      fixed(r, x + (n % 2 ? 6 : -6), height + 0.63, center, 4.2, 1.26, 2.17);
      blocks.put(x, height / 2, center, 24, height, w, stone[n % 8]);
      roofs.put(x, height + 0.025, center, 23.94, 0.05, w - 0.04, 0x474051);
      for (const side of [-1, 1]) {
        roofs.put(
          x + side * 11.88,
          height + 0.19,
          center,
          0.28,
          0.41,
          w,
          0xbe9c78,
        );
        roofs.put(
          x,
          height + 0.19,
          center + side * (w * 0.5 - 0.13),
          23.9,
          0.41,
          0.25,
          0x947862,
        );
      }
      if (x < -440 && n % 3 === 0) {
        for (const k of [-1, 1])
          for (const m of [-1, 1])
            roofs.put(
              x + 2 * k,
              height + 1.42,
              center + 1.5 * m,
              0.16,
              2.9,
              0.16,
              0x302627,
            );
        roofs.put(x, height + 2.8, center, 4.75, 0.18, 4.75, 0x3b2927);
        for (let j = 0; j < 16; j++) {
          const yaw = (j * Math.PI) / 8;
          roofs.put(
            x + 1.92 * Math.sin(yaw),
            height + 4.9,
            center + 1.92 * Math.cos(yaw),
            0.8,
            4.13,
            0.19,
            j % 3 === 0 ? 0x673e2b : 0x856042,
            yaw,
          );
        }
        for (let j = 0; j < 5; j++)
          roofs.put(
            x,
            height + 7 + j * 0.26,
            center,
            4.4 - 0.8 * j,
            0.3,
            4.4 - 0.8 * j,
            0x403635,
            Math.PI / 4,
          );
        fixed(r, x, height + 5.26, center, 3.84, 5.1, 3.84);
      }
      const a = x + (n % 2 ? 6 : -6);
      roofs.put(a, height + 0.63, center, 4.2, 1.26, 2.17, 0x675f61);
      for (let k = 0; k < 4; k++)
        roofs.put(
          a - 1.47 + k * 0.97,
          height + 1.28,
          center,
          0.72,
          0.06,
          1.55,
          0x252836,
        );
      if (n % 3 === 1) {
        roofs.put(a, height + 1.12, center - 1.34, 1, 2.24, 0.63, 0x8c4733);
        roofs.put(a, height + 2.26, center - 1.34, 1.2, 0.16, 0.82, 0x302935);
      }
    }
  }
  // All slabs share their visual bounds with the static physics shapes.
  function stream(cx: number, cz: number) {
    for (const b of lots) {
      const { x, z, h, w, id } = b;
      const d = (x - cx) ** 2 + (z - cz) ** 2;
      if (d > 182 ** 2) continue;
      const index = id % 7;
      for (let k = 0; k < 4; k++) {
        const a = (k * pi) / 2,
          s = Math.round(Math.sin(a)),
          c = Math.round(Math.cos(a));
        const across = k % 2 !== 0,
          span = across ? w : 24;
        const end =
          (index === 0 && k === 2) || (index === (w === 8 ? 2 : 1) && k === 0);
        if (!across && !end && !(index === 1 && k === 2)) continue;
        if ((cx - x) * s + (cz - z) * c < -54) continue;
        const X = x + s * (across ? 12 : w * 0.5),
          Z = z + c * (across ? 12 : w * 0.5);
        const face = (
          y: number,
          u: number,
          l: number,
          dy: number,
          dz: number,
          col: number,
          out: number,
          roll = 0,
        ) =>
          ornament.put(
            X + s * out + c * u,
            y,
            Z + c * out - s * u,
            l,
            dy,
            dz,
            col,
            a,
            0,
            roll,
          );
        const base = across || end ? 4.4 : 0;
        fronts.put(
          X + s * 0.033,
          (h + base) / 2,
          Z + c * 0.033,
          span - 0.025,
          h - base,
          1,
          stone[id % 8],
          a,
        );
        if (!across && !end) continue;
        if (d > 113 ** 2) continue;
        const key = id * 4 + k,
          start = ornament.n,
          packed = cache.get(key);
        const bays = across ? 1 : 3;
        for (let q = 0; q < bays; q++) {
          const u = span * ((q + 0.5) / bays - 0.5),
            l = span / bays;
          const address = (id * 3 + q + k) % 16;
          stores.put(
            X + s * 0.065 + c * u,
            2.2,
            Z + c * 0.065 - s * u,
            l - 0.08,
            4.4,
            1,
            0xffffff,
            a,
          );
          stores.mesh.instanceColor!.setX(stores.n - 1, address / 255);
          if (packed) continue;
          if (
            x < -440 &&
            across &&
            (id % 3 !== 1 || Math.abs(x + 600) === 20)
          ) {
            // Timber door panels, brass lock, stone surrounds and divided sash.
            for (const side of [-1, 1]) {
              for (const y of [1.46, 2.53]) {
                face(y, u + side * 0.4, 0.66, 0.92, 0.06, 0x55382b, 0.622);
                face(
                  y,
                  u + side * 0.4,
                  0.53,
                  0.78,
                  0.035,
                  y > 2 ? 0x25343c : 0x36231b,
                  0.665,
                );
              }
              face(2.48, u + side * 2.46, 0.052, 1.91, 0.045, 0x13191d, 0.639);
              for (const edge of [-1, 1])
                face(
                  2.48,
                  u + side * 2.46 + edge * 0.67,
                  0.096,
                  2.14,
                  0.17,
                  0x70584b,
                  0.61,
                );
              for (const row of [1.44, 3.51])
                face(row, u + side * 2.46, 1.56, 0.128, 0.3, 0x978473, 0.63);
              face(2.65, u + side * 1.37, 0.19, 0.38, 0.26, 0x181e23, 0.61);
              face(2.65, u + side * 1.37, 0.13, 0.27, 0.08, 0xffdda4, 0.77);
            }
            face(1.92, u + 0.14, 0.065, 0.24, 0.085, 0xcf995a, 0.71);
            face(3.24, u, 1.71, 0.22, 0.1, 0x31434c, 0.6);
            face(2.19, u, l - 0.06, 4.38, 0.19, stone[id % 8], 0.28);
            face(
              2.21,
              u,
              1.96,
              2.72,
              0.25,
              [0x382324, 0x263a32, 0x283640, 0x68382b][id % 4],
              0.48,
            );
            for (const sign of [-1, 1]) {
              face(2.48, u + sign * 2.46, 1.26, 1.95, 0.23, 0x495760, 0.48);
              for (let post = -3; post <= 3; post++)
                face(
                  1.77,
                  u + sign * 2.46 + post * 0.174,
                  0.022,
                  0.65,
                  0.027,
                  0x191e21,
                  0.766,
                );
              face(2.09, u + sign * 2.46, 1.31, 0.04, 0.052, 0x20211f, 0.765);
              face(0.55, u + sign * 2.45, 1.12, 0.51, 0.12, 0x21272b, 0.429);
              for (let vent = -2; vent <= 2; vent++)
                face(
                  0.55 + vent * 0.092,
                  u + sign * 2.45,
                  1.06,
                  0.035,
                  0.07,
                  0x494440,
                  0.503,
                );
              face(2.52, u + sign * 2.46, 1.28, 0.06, 0.28, 0xbda58a, 0.54);
              face(2.24, u + sign * 1.06, 0.21, 2.94, 0.27, 0xc49977, 0.56);
              face(1.36, u + sign * 1.12, 0.061, 0.08, 2.32, 0x151b21, 1.52);
              for (let v = 0; v < 8; v++)
                face(
                  0.85,
                  u + sign * 1.12,
                  0.04,
                  1.07,
                  0.05,
                  0x151b21,
                  0.62 + v * 0.29,
                );
            }
            face(3.64, u, 2.62, 0.27, 0.51, 0xbe9779, 0.66);
            for (let v = 0; v < 5; v++)
              face(
                0.095 + v * 0.176,
                u,
                2.25,
                0.18,
                2.46 - v * 0.42,
                0x9f8069,
                1.45 - v * 0.21,
              );
            continue;
          }
          const fabric = canopy[(id + q + k) % 4];
          ornament.put(
            X + s * 0.83 + c * u,
            3.44,
            Z + c * 0.83 - s * u,
            l - 0.38,
            0.135,
            1.65,
            fabric,
            a,
            0.29,
          );
          face(3.07, u, l - 0.4, 0.31, 0.09, fabric, 1.57);
          face(2.955, u, l - 0.4, 0.042, 0.115, 0xf7c277, 1.58);
          for (let m = -2; m <= 2; m++)
            if (m !== 0)
              face(1.59, u + m * l * 0.194, 0.055, 3.17, 0.15, 0x282531, 0.14);
          face(2.88, u, l * 0.84, 0.048, 0.13, 0xffda91, 1.39);
        }
        if (packed) {
          ornament.mesh.instanceMatrix.array.set(packed.m, start * 16);
          ornament.mesh.instanceColor!.array.set(packed.c, start * 3);
          ornament.n += packed.m.length / 16;
          continue;
        }
        const baysUp = Math.round(span / 2.66);
        for (let i = 0; i <= baysUp; i++) {
          const u = (i / baysUp - 0.5) * span;
          face(h / 2 + 2.2, u, 0.25, h - 4.4, 0.27, stone[id % 8], 0.135);
          face(h / 2 + 2.2, u - 0.081, 0.046, h - 4.4, 0.08, 0x987258, 0.288);
        }
        for (const y of [4.4, h - 0.72, h - 0.22]) {
          face(y, 0, span + 0.12, 0.24, 0.68, 0xb99171, 0.29);
          face(y - 0.16, 0, span, 0.082, 0.55, 0x362126, 0.245);
        }
        if (across && Math.abs(x + 600) === 20) {
          const floors = Math.round((h - 4.4) / 3.28),
            story = (h - 4.4) / floors;
          const lintel = [0xb2a18c, 0x897263, 0xbcb099, 0x805845][id % 4];
          for (let j = 0; j < Math.min(6, floors); j++) {
            for (let bay = 0; bay < baysUp; bay++) {
              const u = span * ((bay + 0.5) / baysUp - 0.5),
                cy = 4.4 + story * (j + 0.5);
              face(cy - 0.36 * story, u, 1.93, 0.108, 0.34, lintel, 0.18);
              face(cy + 0.36 * story, u, 1.86, 0.146, 0.23, lintel, 0.13);
              if (id % 3 !== 0)
                for (const sign of [-1, 1])
                  face(
                    cy,
                    u + 0.786 * sign,
                    0.089,
                    0.703 * story,
                    0.17,
                    lintel,
                    0.095,
                  );
            }
          }
          if (id % 2)
            for (let n = 0; n < 16; n++)
              face(h - 0.468, (n - 7.5) * 0.48, 0.14, 0.33, 0.51, lintel, 0.35);
        }
        if (across && (id + k) % 3 === 0) {
          const floors = Math.round((h - 4.4) / 3.28),
            step = (h - 4.4) / floors;
          for (let j = 1; j < Math.min(10, floors); j++) {
            const y = 4.4 + j * step;
            face(y, 0, 4.88, 0.11, 1.24, 0x141322, 0.81);
            face(y + 0.95, 0, 4.88, 0.072, 0.08, 0x110f1c, 1.41);
            for (let n = -5; n <= 5; n++)
              face(y + 0.48, n * 0.48, 0.043, 0.97, 0.048, 0x111321, 1.41);
            if (j > 1) {
              const sign = j % 2 ? 1 : -1;
              face(
                y - step * 0.5,
                0,
                0.095,
                Math.hypot(2.86, step),
                0.1,
                0x121222,
                1.14,
                sign * Math.atan2(2.86, step),
              );
              for (let m = 1; m < 11; m++)
                face(
                  y - (m * step) / 11,
                  sign * 2.86 * (m / 11 - 0.5),
                  0.31,
                  0.06,
                  0.69,
                  0x121222,
                  0.85,
                );
            }
          }
        }
        if (cache.size >= 512) cache.delete(cache.keys().next().value!);
        cache.set(key, {
          m: ornament.mesh.instanceMatrix.array.slice(
            start * 16,
            ornament.n * 16,
          ) as Float32Array,
          c: ornament.mesh.instanceColor!.array.slice(
            start * 3,
            ornament.n * 3,
          ) as Float32Array,
        });
      }
    }
    fronts.finish();
    stores.finish();
    ornament.finish();
  }
  return { build, stream, ornament, finish: () => roofs.sealCity() };
}
