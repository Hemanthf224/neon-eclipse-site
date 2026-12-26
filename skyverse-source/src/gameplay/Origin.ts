import { Run } from "../runtime";
import "./origin.css";

// Two in-engine shots. Only the renderer samples the street position.
// The Rapier body, campaign checkpoint and input state stay in the bedroom.
export function origin(r: Run, renderView: (dt: number) => void) {
  const plate = document.createElement("section");
  plate.id = "origin";
  // Keep an immediately skippable cover over the city until its detailed cars
  // have had a render pass. Never block play on a missing asset.
  plate.classList.add("pending");
  const deadline = performance.now() + 5500;
  const sedan = r.cars.find(
    (c) => c.kind === "COUPE" && !c.root.userData.sport,
  );
  const sports = r.cars.find((c) => c.root.userData.sport);
  let preparing = true,
    warm = false;

  plate.innerHTML = `<div class="folio">NEON SKYVERSE <b>01</b></div>
 <div class="where">WESTBANK &nbsp; / &nbsp; 07:08</div>
 <div class="storytext" aria-live="polite"><small>ACT I &nbsp; / &nbsp; ISHAN VALE</small>
 <h1>A BITE AND<br/>A <em>BURDEN</em></h1>
 <p>Every morning I watch the cars head downtown. Twelve years ago, a tram vanished on this street. Today, Amara sent me a recording of its bell.</p></div>
 <button type="button">Start story &amp; music &nbsp; ↵</button><nav class="more"><button data-mode="story">Continue</button><button data-mode="free">Free Play</button><button data-mode="ride">Ride Westbank</button></nav>`;
  document.querySelector("main")!.append(plate);
  const ac = new AbortController();
  let elapsed = 0,
    done = false,
    studio = false;
  const eye = r.camera,
    home = r.p.clone(),
    originalFov = eye.fov;
  function close() {
    if (done) return;
    done = true;
    plate.remove();
    ac.abort();
    eye.fov = originalFov;
    eye.updateProjectionMatrix();
    r.keys.clear();
    r.press.clear();
  }
  plate.querySelector("button")!.addEventListener("click", close);
  plate.querySelectorAll<HTMLButtonElement>("[data-mode]").forEach(
    (b) =>
      (b.onclick = () => {
        if (b.dataset.mode === "story") {
          close();
          return;
        }
        location.hash = b.dataset.mode!;
        location.reload();
      }),
  );
  window.addEventListener(
    "keydown",
    (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.repeat || e.code === "Tab")
        return;
      e.preventDefault();
      e.stopImmediatePropagation();
      close();
    },
    { signal: ac.signal, capture: true },
  );
  return {
    close,
    frame(dt: number) {
      if (done) return false;
      if (preparing) {
        if (warm || performance.now() >= deadline) {
          preparing = false;
          plate.classList.remove("pending");
        }
        warm = !!(sedan?.root.userData.detail && sports?.root.userData.detail);
      }
      if (!preparing) elapsed += Math.min(dt, 0.065);
      if (elapsed >= 10) {
        close();
        return false;
      }
      if (elapsed >= 5 && !studio) {
        studio = true;
        plate.classList.add("studio");
        plate.querySelector(".where")!.textContent = "COPPER ROW  /  07:12";
        plate.querySelector("small")!.textContent = "AMARA  /  VOICE NOTE";
        plate.querySelector("h1")!.innerHTML =
          "FOUR SECONDS<br/><em>EARLY</em>";
        plate.querySelector("p")!.textContent =
          "“Ish, play the file on your laptop. Four seconds in, someone calls your name. I think it’s your mum.”";
      }
      const t = r.reduced ? 0 : studio ? elapsed - 5 : elapsed;
      if (studio) {
        eye.position.set(2.6 + t * 0.21, 117.35, 18.82 - t * 0.31);
        eye.lookAt(4, 117, 15.2);
        eye.fov = 48;
      } else {
        eye.position.set(-601.35 + t * 0.26, 3.95 - t * 0.44, 114 - t * 1.75);
        eye.lookAt(-600.6, 3.52, 74);
        eye.fov = 60;
      }
      eye.updateProjectionMatrix();
      eye.updateMatrixWorld();
      if (!studio) {
        r.p.copy(eye.position);
        r.indoor = false;
      }
      try {
        renderView(dt);
      } finally {
        r.p.copy(home);
        r.indoor = true;
      }
      return true;
    },
  };
}
