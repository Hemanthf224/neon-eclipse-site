import { westbank } from "./world/Westbank";
import { origin } from "./gameplay/Origin";
import { harbor } from "./gameplay/Harbor";
import { Suspense, useEffect, useRef, useState } from "react";
import { scanner } from "./gameplay/CyberScanner";
import { atmosphere } from "./shaders/EnvironmentAndAtmosphere";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Physics, useRapier } from "@react-three/rapier";
import * as T from "three";
import { Run, clamp, district, state } from "./runtime";
import { installControls, useGameStore } from "./store/gameStore";
import { city, StreetObjects, WetRoad } from "./world/CityDistricts";
import { neighborhood } from "./world/SmartNPCsAndTraffic";
import { missions } from "./gameplay/OptionalBeacons";
import { vehicles, cameraRig } from "./entities/DrivableVehicles";
import { player } from "./entities/PlayerController";
import { HUD, hud } from "./components/HUD";
import { comicFX } from "./components/ComicVFX";
import { PostProcessing } from "./components/PostProcessing";
import "./index.css";
function controls(r: Run, canvas: HTMLCanvasElement) {
  const ac = new AbortController(),
    opts = { signal: ac.signal },
    stopAudio = r.sound.attach(),
    stopKeys = installControls();
  const down = (code: string) => {
    if (!r.keys.has(code)) r.press.add(code);
    r.keys.add(code);
  };
  window.addEventListener(
    "keydown",
    (e) => {
      if (
        [
          "Tab",
          "Space",
          "Backspace",
          "AltLeft",
          "ArrowUp",
          "ArrowDown",
          "ArrowLeft",
          "ArrowRight",
        ].includes(e.code)
      )
        e.preventDefault();
      if (e.repeat || !r.playing) return;
      if (e.code === "KeyP") {
        r.photoYaw = r.yaw;
        r.photoPitch = r.pitch;
        r.press.clear();
        r.keys.clear();
        return;
      }
      if (state().photo) {
        if (e.code === "KeyB") r.photoFrame = !r.photoFrame;
        return;
      }
      down(e.code);
    },
    opts,
  );
  window.addEventListener("keyup", (e) => r.keys.delete(e.code), opts);
  canvas.addEventListener("contextmenu", (e) => e.preventDefault(), opts);
  canvas.addEventListener(
    "pointerdown",
    (e) => {
      canvas.setPointerCapture(e.pointerId);
      if (r.playing && !state().photo) down("Mouse" + e.button);
    },
    opts,
  );
  window.addEventListener(
    "pointerup",
    (e) => r.keys.delete("Mouse" + e.button),
    opts,
  );
  canvas.addEventListener(
    "pointermove",
    (e) => {
      if (!e.buttons || !r.playing || !canvas.hasPointerCapture(e.pointerId))
        return;
      if (state().photo) {
        r.photoYaw += e.movementX * 0.006;
        r.photoPitch = clamp(r.photoPitch + e.movementY * 0.006, -0.75, 1.44);
      } else if (!r.car) {
        r.yaw += e.movementX * 0.005 * r.sensitivity;
        r.pitch = clamp(
          r.pitch + e.movementY * 0.005 * r.sensitivity,
          -0.8,
          1.2,
        );
      }
    },
    opts,
  );
  canvas.addEventListener(
    "wheel",
    (e) => {
      if (state().photo) r.zoom = clamp(r.zoom + e.deltaY * 0.015, 2, 52);
    },
    opts,
  );
  window.addEventListener(
    "blur",
    () => {
      r.keys.clear();
      r.press.clear();
    },
    opts,
  );
  document.addEventListener(
    "click",
    (e) => {
      const { route: id, shift } = (e.target as HTMLElement).dataset;
      if (
        shift === "street" &&
        r.playing &&
        !r.car &&
        state().mode === "RUNNER"
      )
        r.press.add("KeyQ");
      if (shift === "weaver" && r.playing && !r.car) r.press.add("Weaver");
      if (id && r.playing) r.press.add("Digit" + id);
    },
    opts,
  );
  return () => {
    ac.abort();
    stopKeys();
    stopAudio();
  };
}
type Ready = { loaded: (r: Run) => void };
function Game({ loaded }: Ready) {
  const { scene, camera, gl } = useThree(),
    { world, rapier, step } = useRapier();
  const render = useRef<(dt: number, now: number) => void>(() => {});
  useEffect(() => {
    const r = new Run(rapier, world, scene, camera as T.PerspectiveCamera);
    r.gl = gl;
    const map = city(r),
      west = westbank(r),
      env = atmosphere(r),
      scan = scanner(r),
      fx = comicFX(r),
      hero = player(r),
      cars = vehicles(r),
      traffic = neighborhood(r),
      activities = missions(r),
      rig = cameraRig(r),
      ui = hud(r),
      harborGame = harbor(r);
    const startIntro = () =>
      origin(r, (dt) => {
        if (!r.indoor) {
          const tick = Math.min(dt, 1 / 24);
          r.t += tick;
          traffic.walk(tick);
        }
        map();
        west.draw();
        cars.draw();
        traffic.draw();
        map.cull();
        env(dt);
      });
    let intro: ReturnType<typeof origin> | undefined;
    const cleanup = controls(r, gl.domElement);
    try {
      useGameStore.setState({
        bots: Number(localStorage.getItem("lumen.v1.relays") || 0) & 4095,
      });
    } catch {}
    let carry = 0,
      frames = 0,
      last = 0,
      scale = 1;
    const fixed = 1 / 60;
    map();
    step(fixed);
    // Exercise the chase view under the cover, including its shader variants
    // and instanced buffers, before exposing the handlebar view.
    let warmFrames = location.hash === "#ride" ? 6 : 0;
    if (!warmFrames) loaded(r);
    // Share one world-matrix traversal between the reflection, normal and final passes.
    scene.matrixWorldAutoUpdate = false;
    const simulate = (dt: number, now: number) => {
      const s = state(),
        l = s.live;
      frames++;
      if (now - last >= 1) {
        r.fps = Math.round(frames / (now - last));
        frames = 0;
        last = now;
      }
      if (!r.playing) {
        camera.position.set(Math.sin(now * 0.23) * 3, 3.42, 59);
        camera.lookAt(0, 4, 26);
        r.t += dt;
        map();
        hero.draw();
        cars.draw();
        traffic.draw();
        activities.draw();
        fx();
        return;
      }
      harborGame.frame(dt);
      if (r.paused || r.racing || r.lockedUI) {
        if (r.racing && !r.paused) harborGame.drive(dt);
        r.press.clear();
        return;
      }
      if (!s.photo) {
        r.hitstop = Math.max(0, r.hitstop - dt);
        r.slow = Math.max(0, r.slow - dt);
        l.sense = s.mode === "RUNNER" && (r.down("KeyC") || r.down("AltLeft"));
        scale = T.MathUtils.damp(
          scale,
          s.scan
            ? 0.35
            : l.sense || r.slow > 0
              ? s.deck === 3
                ? 0.16
                : 0.25
              : 1,
          16,
          dt,
        );
        if (!r.hitstop) carry += Math.min(5 / 60, dt) * scale;
        while (carry >= fixed) {
          carry -= fixed;
          r.t += fixed;
          r.shake *= 0.85;
          if (r.tap("Backspace")) r.reset();
          if (!r.car)
            r.yaw +=
              (Number(r.down("ArrowRight")) - Number(r.down("ArrowLeft"))) *
              fixed *
              2.2;
          r.forward.set(Math.sin(r.yaw), 0, -Math.cos(r.yaw));
          r.aim.copy(r.forward);
          r.aim.y = -Math.tan(r.pitch);
          r.aim.normalize();
          harborGame.step(fixed);
          if (r.racing || r.lockedUI) {
            r.press.clear();
            carry = 0;
            break;
          }
          if (!r.indoor) scan.step(fixed);
          cars.step(fixed);
          hero.step(fixed);
          traffic.step(fixed);
          activities.step(fixed);
          west.step();
          step(fixed);
          r.press.clear();
        }
        if (warmFrames && r.car?.root.userData.pedal) {
          r.camClose = warmFrames <= 2;
          if (--warmFrames === 0) loaded(r);
        } else if (warmFrames && r.t > 1) {
          warmFrames = 0;
          loaded(r);
        }
        cars.draw();
        hero.draw();
        map();
        west.draw();
        traffic.draw();
        activities.draw();
        fx();
        l.speed = r.vel.length();
        const name = district(r.p.x, r.p.z);
        if (name !== s.district) {
          s.setDistrict(name);
          if (r.t >= r.until) r.tell(name.replace("_", " "), 1.5);
        }
      }
      rig(dt);
      camera.updateMatrixWorld();
      map.cull();
      env(dt);
      scan.draw();
      ui(now);
      harborGame.draw();
    };
    render.current = (dt, now) => {
      if (harborGame.takeOpening()) intro = startIntro();
      if (!intro?.frame(dt)) {
        intro = undefined;
        simulate(dt, now);
      }
      scene.updateMatrixWorld();
    };
    return () => {
      scene.matrixWorldAutoUpdate = true;
      intro?.close();
      harborGame.dispose();
      cleanup();
    };
  }, []);
  useFrame((s, dt) => render.current(dt, s.clock.elapsedTime), -1);
  return null;
}
export function App() {
  const run = useRef<Run | null>(null),
    [ready, setReady] = useState(false);
  return (
    <main>
      <Canvas
        dpr={[1, 1.5]}
        gl={{ antialias: false, powerPreference: "high-performance" }}
        camera={{ position: [0, 3, 59], near: 0.12, far: 710, fov: 61 }}
      >
        <Suspense fallback={null}>
          <Physics
            paused
            gravity={[0, -22, 0]}
            timeStep={1 / 60}
            interpolate={false}
          >
            <StreetObjects />
            <WetRoad />
            <Game
              loaded={(r) => {
                run.current = r;
                setReady(true);
              }}
            />
          </Physics>
          <PostProcessing />
        </Suspense>
      </Canvas>
      <HUD ready={ready} />
      <button id="transform" hidden type="button">
        Transform
      </button>
      <aside id="chapter"></aside>
      <div id="guide"></div>
      <div id="racehud"></div>
      <section id="panel" hidden></section>
    </main>
  );
}
