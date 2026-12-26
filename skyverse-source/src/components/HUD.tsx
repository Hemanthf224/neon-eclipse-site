import { useEffect, useState } from "react";
import { Run, state, pi, type Vec } from "../runtime";
import { useGameStore, suits } from "../store/gameStore";
import { routes, beacons } from "../gameplay/OptionalBeacons";
import { PhotoMode } from "./PhotoMode";
export function HUD({ ready }: { ready: boolean }) {
  const running = ready,
    [legend, show] = useState(false),
    [clean, hide] = useState(false);
  const s = useGameStore();
  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if (e.code === "KeyL") hide((v) => !v);
      if (e.code === "Slash") show((v) => !v);
    };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, []);
  return (
    <>
      {!ready && (
        <div className="cover">
          <section>
            <div className="eyebrow">LUMEN HARBOR　/　BUILDING CITY</div>
            <h1>
              NEON<span> SKYVERSE</span>
              <b>INFINITE WORLDS</b>
            </h1>
          </section>
        </div>
      )}
      <div
        id="scan"
        aria-hidden={!s.scan || s.photo || clean}
        className={ready && s.scan && !s.photo && !clean ? "active" : ""}
      />
      <div id="bracket" hidden={!s.scan || s.photo || clean} />
      <div
        id="interface"
        className={s.visualMode === "SPIDER_VERSE_NPR" ? "comic" : "glass"}
        hidden={!running || s.photo || clean}
      >
        <div className="card stats">
          <strong id="driveBadge">
            {(s.vehicle === "INTERCEPTOR" && s.live.hover
              ? "HOVER"
              : s.vehicle) ??
              (s.mode === "RUNNER" ? suits[s.suit] : "Civilian")}
          </strong>
          <div id="speed" />
          <div className="track">
            <div id="meter" />
          </div>
          <div id="score" />
        </div>
        <div className="location">
          {
            (
              {
                BROOKLYN: "Brooklyn • Westbank",
                OLD_QUARTER: "Copper Row",
                DOWNTOWN: "Prism Spires",
                HARBOR: "Tideglass",
                APEX: "SkyVerse",
              } as const
            )[s.district]
          }
          <small id="fps" />
        </div>
        <div className="nav">
          <canvas id="radar" width="180" height="180" />
          <div>◆　{s.bots.toString(2).split("1").length - 1}/12</div>
        </div>
        <div id="lock">◇</div>
        <div id="message" />
        <div id="chain" />
        <div className="bottom">
          <button id="atlas">M　MAP</button>
          <button id="pauseHarbor">ESC　MENU</button>
          <button onClick={() => show(!legend)}>
            /　{legend ? "Close" : "Controls"}
          </button>
          <button onClick={s.cycleWeather}>
            Y　{s.weather.replaceAll("_", " ")}
          </button>
          <button onClick={s.cycleStyle}>
            K{"　"}
            {s.visualMode === "SPIDER_VERSE_NPR"
              ? "INK"
              : s.visualMode.split("_")[0]}
          </button>
          <button onClick={s.cyclePreset}>{s.preset}</button>
          {legend && (
            <article>
              <b>MOVE</b>　WASD · Drag to look · Space jump · Shift sprint ·
              Closet at home changes clothes
              <br />
              <b>RUNNER</b>　T transform after mission 04 · U suit · Hold E /
              right click in air to swing · Release to fly · Shift zip · Space
              launch · Hold Shift + Space to charge · W at wall to climb · W +
              A/D alongside walls to run · Space to kick off · Freefall Space
              flips, S backflips, A/D corkscrew · S + A/D helix · W + A/D layout
              spin · Ctrl dive / slam · C slow time
              <br />
              <b>COMBAT</b>　Click attack · Q strike · Shift dodge a warning
              <br />
              <b>RIDE</b>　O select · B summon · F enter / exit · W/S throttle &
              brake · A/D steer · Space drift · Shift boost · G hover · B summon
              · Space + Tab eject
              <br />
              <b>OPTIONS</b>　P photo · N music · H mute · I flashes · Backspace
              reset · 0 free roam
              <br />
              <b>ROUTES</b>　E at mint diamonds · X exit · Z scan + 1–4 · [ deck
              · L hide · J rooftop drop
              <br />
              <b>TRAVEL</b>　5 Downtown · 6 Old Quarter · 7 Apex · 8 Harbor · 9
              North Spire
            </article>
          )}
        </div>
        <div className="route" hidden={!s.mission}>
          <small>{s.mission}　 X / EXIT</small>
          <div id="progress" />
        </div>
      </div>
      {s.photo && running && <PhotoMode />}
      <div
        id="droplets"
        hidden={!running || s.weather !== "CYBER_RAIN_NIGHT" || s.photo}
      />
      <div id="border" hidden />
      <div id="glitch" hidden />
    </>
  );
}
export function hud(r: Run) {
  const el = (id: string) => document.getElementById(id)!;
  const canvas = el("radar") as HTMLCanvasElement,
    a = canvas.getContext("2d")!;
  const write = (id: string, v: string) => {
    const n = el(id);
    if (n.textContent !== v) n.textContent = v;
  };
  let last = 0;
  function map() {
    a.fillStyle = "#090b25";
    a.fillRect(0, 0, 180, 180);
    a.save();
    a.translate(90, 90);
    a.fillStyle = "#323761";
    // Only draw grid lines crossing this 180-unit viewport.
    const col = Math.round(r.p.x / 40),
      row = Math.round(r.p.z / 40);
    for (let i = -3; i <= 3; i++) {
      if (col + i >= -19 && col + i <= 5)
        a.fillRect((col + i) * 40 - r.p.x - 4, -100, 8, 210);
      if (row + i >= -19 && row + i < 16)
        a.fillRect(-100, (row + i) * 40 - r.p.z - 4, 210, 8);
    }
    function dot(p: { x: number; z: number }, c: string, k: number) {
      const x = p.x - r.p.x,
        z = p.z - r.p.z;
      if (Math.abs(x) > 94 || Math.abs(z) > 94) return;
      a.fillStyle = c;
      a.fillRect(x - k, z - k, k * 2, k * 2);
    }
    for (const p of beacons) dot(p, "#30ffe1", 4);
    for (const car of r.cars)
      dot(
        car.root.position,
        car.kind === "BIKE" ? "#ffa122" : "#55fbfc",
        car.auto ? 1.8 : 3,
      );
    for (const d of r.drones) if (d.dead <= r.t) dot(d.pos, "#ff214f", 3);
    r.bots.forEach((b, i) => {
      if (!(state().bots & (1 << i))) dot(b, "#ffe32a", 2.8);
    });
    const target = (
      state().mission === routes[1]
        ? r.rings
        : state().mission === routes[2]
          ? r.gates
          : []
    )[r.activeIndex];
    if (target) dot(target, "#fff438", 5);
    else if (r.storyTarget && !state().mission) {
      const dx = r.storyTarget.x - r.p.x,
        dz = r.storyTarget.z - r.p.z;
      const k = Math.min(1, 81 / Math.max(1, Math.hypot(dx, dz)));
      dot({ x: r.p.x + k * dx, z: r.p.z + k * dz }, "#ffbf55", 5);
    }
    a.rotate(r.yaw);
    a.beginPath();
    a.moveTo(0, -10);
    a.lineTo(6, 6);
    a.lineTo(0, 3);
    a.lineTo(-6, 6);
    a.closePath();
    a.fillStyle = "white";
    a.fill();
    a.restore();
  }
  return (now: number) => {
    const s = state(),
      l = s.live;
    el("border").hidden = !s.photo || !r.photoFrame;
    el("glitch").hidden = r.t - r.transform > 0.25 || s.photo;
    if (s.photo || !r.playing) return;
    const lock = el("lock");
    r.reticle.copy(r.anchor).project(r.camera);
    lock.hidden = !r.anchorValid || s.mode !== "RUNNER" || r.reticle.z > 1;
    lock.style.left = 50 + 48 * clamp1(r.reticle.x) + "%";
    lock.style.top = 50 - 45 * clamp1(r.reticle.y) + "%";
    if (now - last < 0.068) return;
    last = now;
    write("speed", Math.round(l.speed * 3.6) + " KM/H   /   ♥ " + r.hp);
    if (s.vehicle === "BIKE")
      write(
        "driveBadge",
        r.car?.root.userData.pedal ? "Bicycle" : "Motorcycle",
      );
    if (s.vehicle === "INTERCEPTOR")
      el("driveBadge").textContent = l.hover ? "Hover" : "Interceptor";
    write(
      "score",
      "×" +
        l.combo +
        "   " +
        l.style +
        " STYLE   ·   " +
        (r.car
          ? r.car.root.userData.pedal
            ? r.down("KeyW")
              ? "PEDAL"
              : "COAST"
            : "TURBO"
          : r.charge
            ? "CHARGE"
            : r.perch
              ? "PERCH"
              : r.wall
                ? "WALL RUN"
                : l.swinging
                  ? "SWING"
                  : r.ground
                    ? "STREET"
                    : "AIR"),
    );
    el("meter").style.transform =
      "scaleX(" +
      (r.car ? l.boost : r.charge || Math.min(1, l.speed / 38)) +
      ")";
    write(
      "fps",
      r.fps +
        " FPS  /  " +
        (s.muted ? "MUTED" : l.scorePlaying ? "THREAD ♫" : "N • MUSIC"),
    );
    write("progress", r.status);
    write(
      "chain",
      r.trick
        ? r.trick
        : r.trickUntil > r.t && r.trickChain
          ? "AIR ×" + r.trickChain + "  +" + 200 * r.trickChain
          : r.t - r.wallKick < 0.52
            ? "WALL KICK"
            : r.releaseBonusUntil > r.t && !l.swinging
              ? "CLEAN RELEASE   +100"
              : r.flowUntil > r.t
                ? "CLEAN CATCH   +150"
                : l.swinging && r.arcChain > 1
                  ? "↗  " + r.arcChain + "  LINKED"
                  : r.t - r.releasedAt < 0.75
                    ? "↗  LAUNCH  /  " + Math.round(l.speed * 3.6) + " KM/H"
                    : "",
    );
    write(
      "message",
      r.trick
        ? ""
        : r.wall
          ? "SPACE  /  WALL KICK"
          : r.beacon
            ? "E  /  " + routes[r.beacon]
            : r.alert > r.t
              ? "⚡  SHIFT  •  DODGE"
              : r.until > r.t
                ? r.tip
                : r.charge > 0
                  ? "RELEASE  /  LAUNCH"
                  : r.near && r.ground
                    ? "F  /  DRIVE " + r.near.kind
                    : r.car
                      ? "SPACE + TAB  /  EJECT"
                      : s.mode === "CIVILIAN"
                        ? s.unlocked
                          ? "T  /  THREADLINE"
                          : r.indoor
                            ? "E  /  INTERACT"
                            : "M  /  TRANSIT"
                        : r.perch
                          ? "SPACE  /  LAUNCH"
                          : r.ground
                            ? "SPACE  /  JUMP     E  /  SWING"
                            : l.swinging
                              ? "RELEASE TO FLY   /   SPACE TRICK"
                              : "E  /  SWING    SPACE  /  FLIP",
    );
    map();
  };
}
const clamp1 = (v: number) => Math.max(-1, Math.min(1, v));
