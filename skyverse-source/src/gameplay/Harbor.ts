import { landmarks } from "./Stations";
import { captions, voice, cast, places } from "./Voices";
import { commissions, jobs } from "./Commissions";
import { crossings, worlds } from "./Crossings";
import { notes, decision } from "./Journal";
import * as T from "three";
import {
  Run,
  V,
  state,
  group,
  part,
  basic,
  add,
  label,
  pi,
  cyan,
  gold,
  clamp,
} from "../runtime";
import { useGameStore as store } from "../store/gameStore";
import { civilian } from "../shaders/EnvironmentAndAtmosphere";
import { mural } from "./Mural";
import { home } from "./Home";
import { circuit } from "./Breakwater";
import "./harbor.css";
const titles = [
  "First Day",
  "City on the Move",
  "Copperlight",
  "A New Frequency",
  "Morning Route",
  "A Line in the Rain",
  "The Breakwater Invitation",
  "Glass Signals",
  "The Relay Choice",
  "Painted Bay Crossing",
  "A City of Echoes",
  "The Harbor Accord",
  "The Night of Open Doors",
  "Last Connection",
  "Infinite Worlds",
];
const ride = typeof location !== "undefined" && location.hash === "#ride";
const sandbox =
  ride || (typeof location !== "undefined" && location.hash === "#free");
const replay = typeof location !== "undefined" && location.hash === "#replay";
const key = replay
  ? "neon.skyverse.replay.1"
  : ride
    ? "neon.skyverse.ride.1"
    : sandbox
      ? "neon.skyverse.free.1"
      : "neon.skyverse.harbor.1";
const fresh = () => ({
  version: 1,
  stage: 0,
  step: 0,
  credits: 0,
  owned: false,
  unlocked: false,
  hero: false,
  shirt: false,
  home: true,
  choice: "",
  best: 0,
  wins: 0,
  pos: [0, 116.1, 23],
  coffee: false,
  studio: false,
  muted: false,
  music: true,
  reduced: false,
  volume: 0.65,
  sens: 1,
  scale: 1,
  weather: 0,
  suit: 0,
  clock: 0,
  jobs: 0,
  job: -1,
  jobStep: 0,
  crossings: 0,
  autoTime: false,
  qualifying: 0,
  champion: 0,
});
function restore() {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fresh();
    const d = JSON.parse(raw);
    if (d && d.version === 1) {
      d.jobs ??= 0;
      d.job ??= -1;
      d.jobStep ??= 0;
      if (
        !Number.isInteger(d.job) ||
        !Number.isInteger(d.jobStep) ||
        d.job < 0 ||
        d.job > 3 ||
        d.jobStep < 0 ||
        d.jobStep >= (d.job === 0 ? 2 : 3)
      ) {
        d.job = -1;
        d.jobStep = 0;
      }
      d.crossings ??= 0;
      d.autoTime ??= false;
      d.qualifying ??= 0;
      d.champion ??= 0;
    }
    if (
      !d ||
      Object.keys(fresh()).some(
        (k) =>
          typeof d[k] !== typeof fresh()[k as keyof ReturnType<typeof fresh>],
      ) ||
      d.version !== 1 ||
      !Number.isInteger(d.stage) ||
      d.stage < 0 ||
      d.stage > 14 ||
      !Number.isInteger(d.step) ||
      d.step < 0 ||
      d.step >= [4, 6, 4, 2, 3, 3, 1, 3, 3, 3, 3, 4, 3, 3, 1][d.stage] ||
      !Array.isArray(d.pos) ||
      d.pos.length !== 3 ||
      !d.pos.every(Number.isFinite) ||
      d.pos[0] < -980 ||
      d.pos[0] > 285 ||
      d.pos[2] > 654 ||
      d.pos[2] < -774 ||
      d.pos[1] < 0 ||
      d.pos[1] > 400 ||
      d.suit < 0 ||
      d.suit > 4 ||
      !Number.isInteger(d.suit) ||
      !["", "Transit", "Homes"].includes(d.choice)
    )
      return fresh();
    d.unlocked = d.stage >= 4 || (d.stage === 3 && d.step === 1);
    return d as ReturnType<typeof fresh>;
  } catch {
    return fresh();
  }
}
export class ScoreGate {
  until = -1;
  tick(now: number, blocked: boolean, active: boolean) {
    if (blocked) this.until = -1;
    else if (active) this.until = now + 0.6;
    return !blocked && now < this.until;
  }
}
type Site = [string, number, number];
const stops: Site[] = [
  ["Copper Row", -40, 68],
  ["Jo’s Garage", -40, 54],
  ["Lumen Institute", -40, -54],
  ["Prism Spires", 0, 55],
  ["Saffron Junction", 40, 15],
  ["Breakwater GP", 80, 60],
  ["Night Quarter", -80, -60],
  ["Foundry", -160, -35],
  ["Painted Bay", 120, 70],
  ["SkyVerse Heights", 40, -120],
  ["Tideglass", 160, 50],
  ["Observatory", 80, -165],
  ["Studio", -80, 43],
  ["Coffee", -40, 82],
  ["Brooklyn • Linden", -560, 95],
  ["Willow station", -633, 105],
  ["Under the El", -640, 123],
  ["Clocktower Park", -580, 148],
  ["West River", -760, 60],
  ["Bridge overlook", -870, 0],
  ["Meridian • North Terminal", 0, -720],
];
const routes: Site[][] = [
  [
    ["Wardrobe", -4, 17.6],
    ["Amara’s message", 4, 17.6],
    ["Leave home", 0, 15.6],
    ["Find Mum on Copper Row", -40, 62],
  ],
  [
    stops[1],
    ["Board the coupe • F", -40, 50],
    ["Drive through 1 / 3", -40, 33],
    ["Drive through 2 / 3", -40, 5],
    ["Drive through 3 / 3", -40, -22],
    ["Stop inside 10 m • S brake, then F", -40, -40],
  ],
  [
    stops[2],
    ["Find Jo’s paint kit", -35, -40],
    ["Paint the mural • E", -29, -44],
    ["Stop the surge", -24, -40],
  ],
  [
    ["Meet Dr. Rook at Jo’s garage", -40, 54],
    ["Transform • T", -40, 54],
  ],
  [
    ["Training • E on the roof", 20, 60],
    ["Link three tethers • jump + hold right mouse", 0, 40],
    ["Climb a wall with W and land on a roof", 20, 78.4],
  ],
  [
    stops[4],
    ["Restore transit kiosk", 40, 5],
    ["Guide the cart north", 40, -20],
  ],
  [stops[5]],
  [stops[6], ["Scan west display", -100, -40], ["Scan station", -120, -60]],
  [
    stops[7],
    ["Isolate drone relay", -160, -50],
    ["Allocate backup power", -160, -65],
  ],
  [
    stops[8],
    ["Collect the light prism", 120, 37],
    ["Return to the crossing", 120, 70],
  ],
  [stops[9], ["Repair relay B", 40, -160], ["Repair relay C", 80, -160]],
  [
    ["Amara", 160, 50],
    ["Rook", 160, 42],
    ["Nira", 160, 34],
    ["Set gate limits", 160, 26],
  ],
  [
    ["Secure the observatory", 80, -165],
    ["Secure the station under the El", -640, 123],
    ["Secure the harbor", 160, 50],
  ],
  [
    stops[11],
    ["Reconnect with a swing", 80, -180],
    ["Route power at Lumen Harbor", 160, -200],
  ],
  [],
];
const weather = [
  "GOLDEN_HOUR",
  "OVERCAST_DAY",
  "CYBER_RAIN_NIGHT",
  "CLEAR_NIGHT_NEON",
] as const;
export function harbor(r: Run) {
  let d = restore(),
    action = "",
    notice = "",
    expire = 0,
    nextSave = 0,
    climbed = false,
    lastSwing = -1,
    links = 0,
    selected = -1,
    prevWeather = 0;
  if (sandbox && d.stage !== 14)
    Object.assign(d, {
      home: false,
      stage: 14,
      step: 0,
      unlocked: true,
      owned: true,
      pos: [-560, 1.15, 95],
    });
  if (ride)
    Object.assign(d, {
      pos: [-600, 1.15, 113],
      weather: 1,
      hero: false,
      home: false,
    });
  // A short playable lead-in. The campaign keeps its own checkpoint.
  let received = false,
    declined = false;
  const radio = document.createElement("button");
  radio.id = "cycleRadio";
  radio.hidden = true;
  if (ride) document.querySelector("main")!.append(radio);
  function answer() {
    if (!received || r.lockedUI || r.paused || declined) return;
    radio.hidden = true;
    declined = true;
    show(
      "WESTBANK   /   07:08",
      "Four seconds ahead",
      "Amara · “Ishan, I picked up your voice on the bridge relay. You said my name four seconds before I called you. I sent the original to your laptop. Listen at home. And don’t let Jo hear it yet.”",
      [
        ["session", "Go home • play or resume story"],
        ["close", "Keep cycling"],
      ],
    );
  }
  radio.onclick = answer;
  const switcher = document.getElementById("transform") as HTMLButtonElement;
  const tag = mural(r);
  const room = home(r),
    gate = new ScoreGate(),
    dom = (id: string) => document.getElementById(id)!,
    chapter = dom("chapter"),
    guide = dom("guide"),
    panel = dom("panel");
  const homeSpot = new V(0, 116.12, 23);
  const pin = group(r.scene),
    ring = part(
      pin,
      basic(gold, 2),
      0,
      0.08,
      0,
      1,
      1,
      1,
      new T.TorusGeometry(1.45, 0.048, 6, 48),
    );
  ring.rotation.x = pi / 2;
  const shard = part(
    pin,
    basic(0xffe5a3, 2),
    0,
    2.4,
    0,
    0.25,
    0.39,
    0.25,
    new T.OctahedronGeometry(),
  );
  const ui = captions(r);
  landmarks(r, stops);
  const castList = [
    "Mum",
    "Jo",
    "Dr. Mae Rook",
    "Echo-Kite",
    "Nira Vale",
    "Amara Sen",
    "Sol Nex",
  ].map((who, idx) => {
    const model = group(r.scene);
    const motion = civilian(
      model,
      [0, 2, 4, 5].includes(idx),
      false,
      [0, 3, 5, 6].includes(idx),
      idx,
    );
    model.scale.setScalar([0.95, 1.025, 1, 0.97, 0.975, 0.94, 1.06][idx]);
    return { who, model, motion };
  });
  const cart = group(r.scene);
  part(cart, basic(0xee713a), 0, 0.68, 0, 1, 0.9, 1.38);
  part(cart, basic(cyan, 2), 0, 0.91, 0.72, 0.9, 0.1, 0.06);
  for (const side of [-1, 1]) {
    for (const z of [-0.42, 0.42])
      part(
        cart,
        basic(0x191c24),
        0.5 * side,
        0.24,
        z,
        0.22,
        0.22,
        0.076,
        new T.CylinderGeometry(1, 1, 1, 14),
      ).rotation.z = pi / 2;
    part(cart, basic(0xffffff), side * 0.509, 0.68, 0, 0.03, 0.13, 0.58);
    part(cart, basic(0xffffff), side * 0.51, 0.68, 0, 0.03, 0.54, 0.13);
    part(cart, basic(0x393635), side * 0.48, 1.24, -0.5, 0.036, 1.54, 0.035);
  }
  part(cart, basic(0xe7a744), 0, 2, -0.13, 1.24, 0.09, 1.54);
  const target = new V(),
    screen = new V();
  const roof = (x: number, z: number) =>
    r.targets.find((v) => v.x === x - 9 && v.z === z + 9)?.y ?? 30;
  const stationMat = basic(0x25313b);
  for (const [name, x, z] of stops) {
    if (x < -780) continue;
    const kiosk = group(r.scene, x + 5.75, 0, z);
    part(kiosk, stationMat, 0, 1.72, 0, 0.17, 3.44, 0.17);
    part(
      kiosk,
      new T.MeshBasicMaterial({
        map: label(name.toUpperCase(), "#fff3c2", "#124a4b"),
        side: T.DoubleSide,
      }),
      0,
      3.28,
      0,
      4,
      0.81,
      0.14,
    );
    part(kiosk, basic(cyan, 2), 0, 2.8, 0, 4, 0.06, 0.12);
    if (name === "Breakwater GP") {
      for (const side of [-1, 1])
        part(kiosk, stationMat, side * 6 - 5.75, 3.6, 0, 0.63, 7.2, 0.87);
      part(
        kiosk,
        new T.MeshBasicMaterial({
          map: label("BREAKWATER   /   GP", "#fff4d5", "#c43c33"),
        }),
        -5.75,
        7,
        0,
        13,
        2,
        0.86,
      );
    }
  }
  const errands = commissions(r);
  const visit = crossings(r);
  let returnSpot = new V(),
    previousStyle = state().visualMode,
    restoreWeather = state().weather;
  function leaveWorld(success = false) {
    const id = visit.index;
    if (id < 0) return;
    visit.close();
    store.setState({ visualMode: previousStyle, weather: restoreWeather });
    arrive(returnSpot.clone());
    if (success) {
      const earned = !(d.crossings & (1 << id));
      if (earned) d.credits += 250;
      d.crossings |= 1 << id;
      save();
      notify(worlds[id] + (earned ? " complete • +250 cr" : " • complete"), 5);
    }
  }
  const race = circuit(r, (mode, time, place) => {
    race.leave();
    if (mode === "Qualifying") d.qualifying = time;
    if (mode === "Grand Prix") d.champion += [0, 25, 18, 15, 12, 10][place];
    const award =
      mode === "Practice"
        ? 0
        : mode === "Grand Prix"
          ? [0, 600, 450, 350, 200, 150][place]
          : 100;
    d.credits += award;
    if (place === 1 && mode === "Grand Prix") d.wins++;
    if (!d.best || d.best > time / (mode === "Grand Prix" ? 3 : 1))
      d.best = time / (mode === "Grand Prix" ? 3 : 1);
    if (d.stage === 6 && mode === "Qualifying") complete();
    save();
    show(
      "RESULTS",
      mode + " • " + time.toFixed(2) + " s",
      (mode === "Grand Prix" ? "Position " + place + " of 5 · " : "") +
        "+" +
        award +
        " credits · best average lap " +
        d.best.toFixed(2) +
        " s",
      [
        ["close", "Return to city"],
        ["races", "Race again"],
      ],
    );
  });
  function notify(text: string, duration = 3) {
    notice = text;
    expire = r.t + duration;
  }
  let replacing = false;
  function save() {
    const s = state();
    if (location.hash === "#replay" && replay && replacing) return;
    d.job = errands.id;
    d.jobStep = errands.step;
    d.hero = s.mode === "RUNNER" && s.unlocked && !r.indoor;
    d.home = r.indoor;
    d.shirt = s.alternate;
    d.suit = s.suit;
    d.music = s.music;
    d.muted = s.muted;
    d.weather = weather.indexOf(visit.active ? restoreWeather : s.weather);
    if (visit.active) d.pos = returnSpot.toArray();
    else if (r.indoor) d.pos = homeSpot.toArray();
    else if (!r.car && r.ground && r.p.y > 0 && !r.wall && r.p.y < 400)
      d.pos = [r.p.x, r.p.y + 0.14, r.p.z];
    try {
      localStorage.setItem(key, JSON.stringify(d));
    } catch {
      notify("Storage unavailable • session only");
    }
  }
  function arrive(p: T.Vector3, inside = false) {
    r.indoor = inside;
    room(inside);
    r.ground = false;
    r.teleport(p);
    if (inside) state().setMode("CIVILIAN");
    d.pos = p.toArray();
    r.keys.clear();
    r.press.clear();
    selected = -1;
  }
  function load() {
    errands.set(d.job, d.jobStep);
    links = 0;
    climbed = false;
    lastSwing = -1;
    cart.position.set(40, 0, 5);
    r.ownsCoupe = d.owned;
    store.setState({
      unlocked: d.unlocked,
      alternate: d.shirt,
      music: d.music,
      muted: d.muted,
      suit: d.suit,
      weather: weather[d.weather] ?? weather[0],
      scan: false,
    });
    r.reduced = d.reduced;
    r.sensitivity = clamp(d.sens, 0.3, 2);
    state().live.volume = clamp(d.volume, 0, 1);
    document.documentElement.style.setProperty(
      "--text",
      String(clamp(d.scale, 0.8, 1.4)),
    );
    r.passenger = false;
    arrive(d.home ? homeSpot : new V().fromArray(d.pos), d.home);
    state().setMode(d.hero && d.unlocked && !d.home ? "RUNNER" : "CIVILIAN");
    if (d.stage === 1 && d.step > 0) d.step = 0;
    if (inBay(d.stage, d.step) && !r.indoor) r.yaw = -1.21;
  }
  function complete() {
    if (d.stage >= 14) return;
    const reward = 100 + d.stage * 25;
    if (d.stage === 1) r.ownsCoupe = d.owned = true;
    notify(titles[d.stage] + " complete  +" + reward + " cr", 4);
    d.stage++;
    d.step = 0;
    d.credits += reward;
    selected = -1;
    links = 0;
    climbed = false;
    if (d.stage === 3) enterBay(-40, 54);
    if (d.stage === 2) r.passenger = false;
    if (d.stage === 5) store.setState({ weather: "CYBER_RAIN_NIGHT" });
    if (d.stage === 6) store.setState({ weather: "OVERCAST_DAY" });
    if (d.stage === 7 || d.stage === 12)
      store.setState({ weather: "CLEAR_NIGHT_NEON" });
    if (d.stage === 10) {
      store.setState({ weather: "GOLDEN_HOUR" });
      notify(
        "The driver slides me a ticket. In Jo’s handwriting, one word. Jump.",
        6,
      );
    }
    if (d.stage === 14) {
      state().setMode("CIVILIAN");
      store.setState({ weather: "GOLDEN_HOUR" });
      arrive(new V(0, 1.16, -716.2));
      show(
        "STORY",
        "The last passenger",
        "I pull Jo across the gap. He smells of engine oil and the tunnel paint. “You got taller,” he says. “You got late,” I say. " +
          notes[14] +
          " " +
          decision(d.choice) +
          " Mum hands me the orange marker. This time we draw the next line together.",
        [
          ["close", "Meet Jo on the platform / E"],
          ["goHome", "Take the tram home"],
        ],
      );
    }
    save();
  }
  function advance() {
    if (++d.step >= routes[d.stage].length) complete();
    else {
      selected = -1;
      save();
    }
  }
  function show(
    id: string,
    title: string,
    body: string,
    buttons: string[][],
    extra = "",
  ) {
    action = id;
    r.lockedUI = true;
    r.keys.clear();
    r.press.clear();
    state().live.scorePlaying = false;
    panel.hidden = false;
    panel.innerHTML =
      "<article><small>LUMEN HARBOR　 /　 " +
      id +
      "</small><h2>" +
      title +
      "</h2><p>" +
      body +
      "</p>" +
      extra +
      "<nav>" +
      buttons
        .map(
          ([value, text]) =>
            '<button data-act="' + value + '">' + text + "</button>",
        )
        .join("") +
      "</nav></article>";
  }
  function close() {
    action = "";
    r.lockedUI = false;
    panel.hidden = true;
    r.keys.clear();
    r.press.clear();
  }
  function raceMenu() {
    show(
      "CIRCUIT",
      "Breakwater GP",
      "Open-wheel • W throttle, S brake, A/D change line. A timed qualifying lap sets your starting row. Avoid barriers. X retires. Grid time " +
        (d.qualifying ? d.qualifying.toFixed(2) + " s" : "unset") +
        " · " +
        d.champion +
        " championship points.",
      [
        ["Practice", "Practice"],
        ["Qualifying", "Qualifying"],
        ["Grand Prix", "3 laps · 4 rivals"],
        ["close", "Leave"],
      ],
    );
  }
  function settings() {
    show(
      "PAUSE",
      "Neon Skyverse",
      "The Thread Between Worlds · " +
        d.credits +
        " credits · " +
        (d.owned ? "Coupe owned" : "Guest vehicles"),
      [
        ["close", "Continue"],
        ...(replay ? [["backStory", "Resume main checkpoint"]] : []),
        ["runLock", r.runLock ? "Run lock on" : "Run lock off"],
        ["save", "Save checkpoint"],
        ["music", state().music ? "Music on" : "Music off"],
        ["reduce", d.reduced ? "Reduced motion" : "Full motion"],
        ["journal", "Field notes"],
        ["cycle", d.autoTime ? "Clock • running" : "Clock • manual"],
        ...(visit.active ? [["return", "Leave crossing"]] : []),
        ["ride", "Ride Westbank"],
        ["session", sandbox ? "Resume story" : "Free play • unlocked"],
        ...(!sandbox ? [["reset", "New Story"]] : []),
      ],
      '<label>Music volume<input id="vol" type="range" min="0" max="1" step=".05" value="' +
        d.volume +
        '"></label><label>Look sensitivity<input id="sens" type="range" min=".3" max="2" step=".1" value="' +
        d.sens +
        '"></label><label>Text size<input id="font" type="range" min=".8" max="1.4" step=".1" value="' +
        d.scale +
        '"></label>',
    );
  }
  function atlas() {
    if (visit.active) {
      show(
        "CROSSING",
        worlds[visit.index],
        "Jump across the gaps. Collect the five rings in order. Falling restarts the run.",
        [
          ["close", "Resume"],
          ["return", "Return to the city"],
        ],
      );
      return;
    }
    if (r.racing || r.indoor || r.car || state().mission) {
      notify("Transit map available outside on foot");
      return;
    }
    show(
      "TRANSIT",
      "Lumen Harbor",
      "Choose a stop to travel. Walk to the gold marker and press E. Travel is optional.",
      [
        ...(d.stage < 14 ? [["route", "◆ Go to story stop"]] : []),
        ["work", "Neighborhood jobs"],
        ...(errands.id >= 0 ? [["jobstop", "Job stop"]] : []),
        ...stops.map(([name], i) => ["to" + i, name]),

        ...(d.stage >= 10
          ? worlds.map((name, i) => [
              "gate" + i,
              "↗ " + name + (d.crossings & (1 << i) ? " ✓" : " · 250 cr"),
            ])
          : []),
        ["close", "Close"],
      ],
      '<canvas width="640" height="210" id="streetmap"></canvas>',
    );
    const g = (dom("streetmap") as HTMLCanvasElement).getContext("2d")!;
    g.fillStyle = "#0b1227";
    g.fillRect(0, 0, 640, 210);
    g.fillStyle = "#263650";
    // Linear downtown, compressed over the long approaches to the north
    // terminal. The same projection is used for the grid and all markers.
    const mapY = (z: number) =>
      110 +
      Math.sign(z) *
        (Math.min(Math.abs(z), 200) * 0.34 +
          Math.max(0, Math.abs(z) - 200) * 0.057);
    for (let j = -24; j <= 7; j++) {
      g.fillRect(495 + j * 19.2, 0, 2, 210);
      for (const sign of [-1, 1])
        if (j < 0 && j >= -19) g.fillRect(0, mapY(sign * j * 40), 640, 1);
    }
    const dot = (x: number, z: number, col: string, name: string) => {
      g.fillStyle = col;
      const px = 495 + x * 0.48,
        py = mapY(z);
      g.fillRect(px - 3, py - 3, 6, 6);
      if (
        [
          "YOU",
          "◆",
          "Prism Spires",
          "Observatory",
          "West River",
          "Meridian • North Terminal",
          "Clocktower Park",
          "Foundry",
          "Breakwater GP",
        ].includes(name)
      )
        g.fillText(name, px + 5, py + (name === "YOU" ? -8 : 11));
    };
    stops.forEach(([name, x, z]) => dot(x, z, "#7cdacf", name));
    dot(target.x, target.z, "#ffa849", "◆");
    dot(r.p.x, r.p.z, "white", "YOU");
  }
  let reply = () => {};
  function prompt(title: string, body: string, next = "accept") {
    const lines = voice(d.stage, d.step, d.choice);
    reply = () =>
      show(
        "STORY",
        lines[0],
        "Ish · “" + lines[2] + "”<br><br>" + lines[0] + " · “" + lines[3] + "”",
        [
          [next, "Continue  /  E"],
          ["close", "Come back later"],
        ],
      );
    show(
      "STORY",
      title,
      body,
      [
        [next, d.stage === 1 ? "Drive the coupe / E" : "Continue  /  E"],
        ...(d.stage === 1 ? [["joDrives", "Let Jo drive"]] : []),
        ["ask", lines[2]],
        ["close", "Later  /  Esc"],
      ],
      '<div class="panelArt scene' +
        (d.stage === 1 ? 3 : d.stage === 2 ? 1 : d.stage >= 3 ? 2 : 0) +
        '" role="img" aria-label="Illustrated story panel"></div>' +
        "<blockquote>" +
        notes[d.stage] +
        "</blockquote>",
    );
  }
  function puzzle() {
    let chain = 0;
    const code = d.stage === 2 ? [2, 1, 3] : [3, 1, 2];
    const refresh = () =>
      show(
        "CIRCUIT LINK",
        d.stage === 2
          ? "The tunnel is splitting"
          : d.stage === 13
            ? "Bring them home"
            : "Route the current",
        (d.stage === 2
          ? "Echo-Kite is holding the tunnel open. My fingers keep sticking to the switches. "
          : d.stage === 13
            ? "The last tram is crossing. Release the gate before the field collapses. "
            : "") +
          "Connect " +
          code.join(" → ") +
          "   ·   " +
          chain +
          " of 3 linked.",
        [
          ["pin1", "1"],
          ["pin2", "2"],
          ["pin3", "3"],
          ["close", "Cancel"],
        ],
      );
    refresh();
    onPin = (pin: number) => {
      chain = pin === code[chain] ? chain + 1 : 0;
      if (chain === 3) {
        close();
        if (d.stage === 13) {
          arrive(new V(0, 1.16, -716.2));
          show(
            "STORY",
            "Meridian • Platform 06",
            "Jo has the last child in his arms. I catch his wrist and pull. The tram doors fold shut behind us. Sol’s voice crackles over the radio. “One circuit left, Ish. We can still change the routing.” Your earlier choice was " +
              (d.choice || "pending") +
              ".",
            [
              ["finalHomes", "Homes • keep the clinic powered"],
              ["finalTransit", "Transit • restart the railway"],
              ["retryGate", "Return to the relay"],
            ],
          );
          return;
        }
        const origin = d.stage === 2;
        advance();
        if (origin)
          notify(
            "Jo vanishes with the tram. Echo-Kite’s mask lies on the platform.",
            6,
          );
        r.sound.play("tension");
      } else refresh();
    };
  }
  let onPin = (n: number) => {};
  function choose(v: string) {
    if (v === "ask") return reply();
    if (v === "retryGate") {
      close();
      arrive(new V(160, 1.2, -198));
      return;
    }
    if (v === "finalHomes" || v === "finalTransit") {
      close();
      d.choice = v === "finalHomes" ? "Homes" : "Transit";
      complete();
      return;
    }
    if (v === "goHome") {
      close();
      arrive(homeSpot, true);
      save();
      return;
    }
    if (v === "runLock") {
      r.runLock = !r.runLock;
      return settings();
    }
    if (v === "backStory") {
      location.hash = "story";
      location.reload();
      return;
    }
    if (v === "codex") {
      const names = new Set<string>();
      return show(
        "FIELD NOTES",
        "People & places",
        decision(d.choice),
        [
          ["journal", "Journal"],
          ["close", "Continue"],
        ],
        places
          .slice(0, d.stage + 1)
          .map((place, k) => {
            const name = cast[k][0];
            const entry = names.has(name)
              ? ""
              : "<p>" + name + " · " + cast[k][1] + "</p>";
            names.add(name);
            return (
              '<section class="entry"><b>' +
              String(k + 1).padStart(2, "0") +
              " / " +
              place +
              "</b>" +
              entry +
              "</section>"
            );
          })
          .join(""),
      );
    }
    if (v === "replays")
      return show(
        "REPLAY",
        "Select chapter",
        "Replay saves separately. Use Esc to resume your main checkpoint.",
        [
          ...titles
            .slice(0, d.stage + 1)
            .map((name, k) => ["replay" + k, name]),
          ["close", "Cancel"],
        ],
      );
    if (v.startsWith("replay")) {
      const stage = Number(v.slice(6));
      if (!Number.isInteger(stage) || stage < 0 || stage > d.stage) return;
      const [, x, z] = routes[stage][0] ?? stops[20];
      const home = stage === 0;
      const pos = inBay(stage, 0)
        ? [x - 4.37, 1.16, z + 0.83]
        : home
          ? homeSpot.toArray()
          : stage === 4
            ? [20, roof(20, 60) + 1.2, 60]
            : [x, 1.2, z + 1.7];
      const checkpoint = {
        ...d,
        stage,
        step: 0,
        unlocked: stage >= 4,
        hero: stage >= 4 && stage < 14,
        job: -1,
        jobStep: 0,
        home,
        pos,
        choice: stage > 8 ? d.choice : "",
        weather: stage === 5 ? 2 : stage === 7 || stage === 12 ? 3 : 0,
      };
      localStorage.setItem(
        "neon.skyverse.replay.1",
        JSON.stringify(checkpoint),
      );
      replacing = true;
      location.hash = "replay";
      location.reload();
      return;
    }
    if (v.startsWith("pin")) return onPin(+v.slice(3));
    if (v === "music") {
      state().toggle("music");
      return settings();
    }
    if (v === "reduce") {
      d.reduced = r.reduced = !d.reduced;
      return settings();
    }
    if (v === "work") {
      return show(
        "COMMISSIONS",
        "Local noticeboard",
        "Choose a request, then visit its teal markers on foot. Press E at each stop. Each pays 120 credits once.",
        [
          ...jobs.map((job, i) => [
            "brief" + i,
            job.name + (d.jobs & (1 << i) ? " ✓" : ""),
          ]),
          ["close", "Leave"],
        ],
      );
    }
    if (v.startsWith("brief")) {
      const i = Number(v.slice(-1)),
        job = jobs[i];
      return show("NEIGHBORHOOD", job.from, job.story, [
        ...(!(d.jobs & (1 << i))
          ? [
              [
                "begin" + i,
                errands.id >= 0 ? "Replace active job" : "Accept job",
              ],
            ]
          : []),
        ["work", "Other jobs"],
        ["close", "Close"],
      ]);
    }
    if (v === "cycle") {
      d.autoTime = !d.autoTime;
      d.clock = 0;
      save();
      return settings();
    }
    if (v === "ride") {
      location.hash = "ride";
      location.reload();
      return;
    }
    if (v === "session") {
      save();
      location.hash = sandbox ? "story" : "free";
      location.reload();
      return;
    }
    if (v === "journal") {
      return show(
        "JOURNAL",
        "Ishan’s field notes",
        decision(d.choice),
        [
          ["codex", "People & places"],
          ["replays", "Chapter select"],
          ["close", "Back to game"],
        ],
        notes
          .slice(0, d.stage + 1)
          .map(
            (note, i) =>
              '<section class="entry"><b>' +
              titles[i] +
              "</b><p>" +
              note +
              "</p></section>",
          )
          .reverse()
          .join(""),
      );
    }
    if (v === "reset")
      return show(
        "RESET",
        "Start over?",
        "Replaces this edition’s story checkpoint.",
        [
          ["close", "Cancel"],
          ["confirm", "Start again"],
        ],
      );
    close();
    if (v.startsWith("begin")) {
      errands.set(Number(v.slice(-1)));
      save();
      return;
    }
    if (v === "jobstop" && errands.id >= 0) {
      arrive(errands.loc);
      return;
    }
    if (v === "return") {
      leaveWorld();
      return;
    }
    if (v.startsWith("gate") && d.stage >= 10) {
      if (state().mode !== "RUNNER") {
        notify("Transform before entering a crossing");
        return;
      }
      const id = Number(v.slice(-1));
      returnSpot.copy(r.ground ? r.p : new V(-40, 1.1, 68));
      previousStyle = state().visualMode;
      restoreWeather = state().weather;
      store.setState({
        weather:
          id === 0
            ? "OVERCAST_DAY"
            : id === 1
              ? "CLEAR_NIGHT_NEON"
              : "GOLDEN_HOUR",
        visualMode: id === 1 ? "SPIDER_VERSE_NPR" : "HYBRID_2099",
      });
      visit.enter(id);
      r.keys.clear();
      return;
    }
    if (v === "confirm") {
      r.runLock = false;
      r.stamina = 1;
      if (visit.active) leaveWorld();
      if (r.racing) race.leave();
      d = fresh();
      load();
      openingPending = !sandbox;
      save();
      return;
    }
    if (v === "save") {
      save();
      notify("Checkpoint saved");
      return;
    }
    if (v === "races") return raceMenu();
    if (["Practice", "Qualifying", "Grand Prix"].includes(v)) {
      r.detach();
      race.start(v, d.qualifying);
      return;
    }
    if (v.startsWith("to") || v === "route") {
      if (d.stage === 1 && d.step > 0 && d.step < 5) d.step = 0;
      const point =
        v === "route" ? routes[d.stage][d.step] : stops[+v.slice(2)];
      if (point) {
        const [, x, z] = point;
        if (v === "route" && inBay(d.stage, d.step)) return enterBay(x, z);
        const training = d.stage === 4 && d.step === 0 && v === "route";
        if (v === "route" && d.stage === 10 && position())
          return arrive(target.clone().add(new V(0, 0.18, 0)));
        if (v === "route" && d.stage === 5 && d.step === 2)
          return arrive(cart.position.clone().add(new V(1.7, 1.15, 0)));
        arrive(
          v === "to15"
            ? new V(-633.35, 11.05, 103)
            : training
              ? new V(20, roof(20, 60) + 1.1, 60)
              : new V(x, 1.2, z + 1.6),
        );
        if (v === "to19") r.yaw = pi / 2;
        if (v === "to18") r.yaw = -0.57;
        if (v === "to15") r.yaw = -0.18;
      }
      return;
    }
    if (v === "coffee") {
      if (!d.coffee && d.credits >= 20) {
        d.credits -= 20;
        d.coffee = true;
        r.hp = 100;
        save();
        notify("Coffee purchased • health restored");
      }
      return;
    }
    if (v === "closet") {
      store.setState({ alternate: !state().alternate });
      if (!d.stage && !d.step) advance();
      save();
      return;
    }
    if (v === "pilot" || v === "joDrives") {
      r.passenger = v === "joDrives";
      const car = r.cars[5];
      car.body.setTranslation(new V(-40, 0.98, 50), true);
      car.body.setLinvel(new V(), true);
      car.body.setAngvel(new V(), true);
      car.body.setRotation(new T.Quaternion(), true);
      car.yaw = car.v = 0;
      advance();
      return;
    }
    if ((v === "copper" || v === "mint") && d.stage === 2 && d.step === 2) {
      store.setState({ suit: v === "copper" ? 0 : 4 });
      r.sound.play("tension");
      r.fx(r.p, "BITE!", gold, true);
      r.shake = r.reduced ? 0 : 0.12;
      advance();
      notify(
        "A bite. My hand sticks to the wall. The whole tunnel starts to shake.",
        5,
      );
      return;
    }
    if (v === "fit") {
      d.unlocked = true;
      store.setState({ unlocked: true });
      advance();
      notify("Threadline online • press T");
      return;
    }
    if (v === "Training") {
      arrive(new V(0, 1.15, 52));
      advance();
      return;
    }
    if (v === "Transit" || v === "Homes") {
      if (v === "Homes") {
        d.coffee = true;
        r.hp = 100;
      } else d.credits += 75;
      d.choice = v;
      advance();
      return;
    }
    if (v === "accept") advance();
  }

  function interact() {
    const n = d.stage,
      i = d.step;
    if (n === 0) {
      if (!i)
        show(
          "WARDROBE",
          "First day",
          "First day at the Institute. Mum wants a photo before I go. I need a clean shirt and a minute alone with that recording on my laptop.",
          [
            ["accept", "Keep outfit / E"],
            ["closet", "Change outfit"],
          ],
        );
      else if (i === 1)
        prompt(
          "Amara Sen",
          "“Headphones on, Ish. Four seconds in, you hear a train and someone calling your name. I think it’s your mum. Ask her before you take Jo’s car.”",
        );
      else if (i === 2) {
        room.open();
        r.sound.play("tension");
      } else
        prompt(
          "Mum",
          "“I called you like that the day we moved in. That train disappeared twelve years ago, Ish. Whatever you hear at school today, call me. Even if it’s embarrassing. Especially then.”",
        );
    } else if (n === 1) {
      if (!i)
        prompt(
          "Jo · Workshop",
          "“Your first day, and I’m already making you late. I’ll drive us to the Institute, unless you want a lesson. My receiver needs three readings on the way. After class, we’ll finish that tunnel piece. Promise.”",
          "pilot",
        );
    } else if (n === 2) {
      if (!i)
        prompt(
          "Dr. Mae Rook",
          "“Suppose another city shares this street. Light from its clocks reaches us four seconds early. Your drawing shows where the two streets touch.” After class, Jo is waiting at Tunnel 06.",
        );
      else if (i === 1) {
        notify(
          "Jo left the cans by the gate. Finish the silver line on the tunnel wall.",
          4,
        );
        advance();
      } else if (i === 2) {
        show(
          "STORY",
          "Sign your name",
          "Jo holds the light. An eight-legged speck crawls out of a crack in the paint. Pick a colour to finish your piece. It will carry through to your suit.",
          [
            ["copper", "Copper / E"],
            ["mint", "Mint"],
            ["close", "Later"],
          ],
          tag.panel(),
        );
      } else puzzle();
    } else if (n === 3 && !i)
      prompt(
        "A new frequency",
        "The gate shuts. Echo-Kite’s radio goes quiet. A silver thread runs from the bite to the ceiling. Rook steadies my wrist. “The suit can guide it. Only you can decide what to catch.”",
        "fit",
      );
    else if (n === 4 && !i)
      prompt(
        "Morning route",
        "A recording from Echo-Kite. “You don’t have to see the whole road. Pick the next anchor.” Jump, hold W and right mouse to link three tethers. Run up a wall and land on a roof.",
        "Training",
      );
    else if (n === 5) {
      if (!i)
        prompt(
          "Saffron Junction",
          "Nira · “The kiosk is dark. Link it and lead the delivery cart to the bay.”",
        );
      else if (i === 1) {
        cart.position.set(40, 0, 5);
        advance();
      }
    } else if (n === 6) raceMenu();
    else if (n === 7) {
      if (state().scan) {
        advance();
        notify("Signal recorded");
      } else notify("Activate Z, then E");
    } else if (n === 8) {
      if (i === 2)
        show(
          "POWER GRID",
          "Choose a priority",
          "Keep the clinic powered for medical aid, or restart the train for a 75-credit transit grant?",
          [
            ["Homes", "Homes"],
            ["Transit", "Transit"],
            ["close", "Later"],
          ],
        );
      else if (i === 1) puzzle();
      else
        prompt(
          "The relay choice",
          "Sol Nex · “A tram full of people is trapped between streets. Every minute I keep that gate open takes power from Copper Row. Find the drone relay and decide who gets the backup supply.”",
        );
    } else if (n === 9) {
      if (!i) {
        prevWeather = weather.indexOf(state().weather);
        store.setState({
          weather: "GOLDEN_HOUR",
          visualMode: "SPIDER_VERSE_NPR",
        });
      }
      if (i === 2)
        store.setState({
          weather: weather[prevWeather],
          visualMode: "HYBRID_2099",
        });
      advance();
    } else if (n === 10) {
      if (state().mode === "RUNNER" && r.p.y > 8) advance();
      else notify("Reach this relay as Threadline");
    } else if (n === 11) {
      if (i === 3) puzzle();
      else
        prompt(
          ["Amara", "Dr. Rook", "Nira"][i],
          [
            "“I isolated the voice behind the signal. It’s Jo. He’s been keeping that tram alive on the other side.”",
            "“I wanted to close the gate. I was afraid of losing another student. I was wrong. Take the key.”",
            "“I heard you practising that leap on our roof every night. Your uncle would be proud. Bring him back.”",
          ][i],
        );
    } else if (n === 12) {
      if (state().scan) advance();
      else notify("Z optics + E to lock down this gate");
    } else if (n === 13) {
      if (i === 2) puzzle();
      else if (!i)
        prompt(
          "Echo-Kite",
          "“I’ve been holding the other end since the tunnel. You get one swing above the observatory, Ish. Catch the line. Then set the circuit before Sol seals the gate.”",
        );
    }
  }
  // Locate conversations in the open-front rooms, not in passing traffic.
  // The arrival point is on the apron looking through the open entrance.
  function inBay(n: number, i: number) {
    return !i && (n === 2 || n === 3 || n === 5 || n === 11);
  }
  function enterBay(x: number, z: number) {
    arrive(new V(x - 4.37, 1.16, z + 0.83));
    r.yaw = -1.21;
  }
  function position() {
    if (d.stage === 14 && !sandbox) {
      target.set(0, 1, -720);
      return false;
    }
    const route = routes[d.stage][d.step];
    if (!route) return false;
    const [, x, z] = route;
    target.set(x - (inBay(d.stage, d.step) ? 5.74 : 0), r.indoor ? 116 : 1, z);
    if (r.indoor && room.isOpen()) target.set(0, 113.52, 4.55);
    if ((d.stage === 4 && !d.step) || d.stage === 10) target.y = roof(x, z) + 1;
    if (d.stage === 10) {
      const baseX = x + 20,
        baseZ = z + 20;
      target.set(baseX, roof(baseX, baseZ) + 1, baseZ);
    }
    return true;
  }
  function step(dt: number) {
    if (r.indoor) {
      room.tick(dt);
      if (room.isOpen() && r.p.z < 6.32 && r.p.y < 114.9) {
        arrive(new V(-40, 1.12, 68));
        if (!d.stage && d.step === 2) advance();
        else save();
        return;
      }
    }
    if (
      ride &&
      !declined &&
      !received &&
      r.car?.root.userData.pedal &&
      Math.abs(r.p.x + 600) < 6 &&
      Math.abs(r.p.z - 48) < 5
    )
      received = true;
    if (
      ride &&
      received &&
      !declined &&
      r.tap("KeyE") &&
      r.car?.root.userData.pedal
    ) {
      answer();
      return;
    }
    const n = d.stage,
      i = d.step,
      has = (!r.indoor || n === 0) && position(),
      near = has && target.distanceToSquared(r.p) < (n === 1 ? 36 : 8);
    if (visit.active) {
      for (const k of [
        "KeyF",
        "KeyB",
        "KeyO",
        "KeyJ",
        "Digit5",
        "Digit6",
        "Digit7",
        "Digit8",
        "Digit9",
      ])
        r.press.delete(k);
      if (visit.tick(dt)) leaveWorld(true);
      return;
    }
    if (errands.id >= 0 && !r.indoor) {
      const old = errands.step,
        completed = errands.tick();
      if (completed >= 0 && !(d.jobs & (1 << completed))) {
        d.jobs |= 1 << completed;
        d.credits += 120;
        notify("Neighborhood job complete +120 cr", 4);
      }
      if (old !== errands.step || errands.id === -1) save();
      return;
    }
    if (d.autoTime && !r.indoor) {
      d.clock += dt;
      if (d.clock >= 120) {
        d.clock %= 120;
        const cycle = [1, 0, 3, 2];
        const at = cycle.indexOf(weather.indexOf(state().weather));
        store.setState({ weather: weather[cycle[(at + 1) % 4]] });
      }
    }
    r.campusDrive = n === 1 && i >= 2 && i <= 5;
    if (r.tap("KeyV")) r.camClose = !r.camClose;
    if (r.indoor) {
      for (const k of [
        "KeyB",
        "KeyF",
        "KeyO",
        "KeyZ",
        "KeyJ",
        "Digit5",
        "Digit6",
        "Digit7",
        "Digit8",
        "Digit9",
      ])
        r.press.delete(k);
    }
    if (
      n === 13 &&
      i === 2 &&
      !r.car &&
      r.p.z < -700 &&
      Math.abs(r.p.x) < 6 &&
      r.tap("KeyE")
    ) {
      puzzle();
      return;
    }
    if (n === 1 && i === 1 && r.car === r.cars[5]) {
      advance();
      notify("Jo · Hear that bell? Turn the dial up, Ish.", 2.2);
    } else if (n === 1 && i >= 2 && i < 5 && r.car === r.cars[5] && near) {
      advance();
      notify(
        [
          "NEWS  /  Tremors reported below the Institute.",
          "RADIO  /  Echo-Kite is at Tunnel 06.",
          "Jo · First day. Go on, make your mum proud.",
        ][i - 2],
        1.85,
      );
    } else if (
      n === 1 &&
      i === 5 &&
      !r.car &&
      target.distanceTo(r.p) < 15 &&
      r.cars[5].root.position.distanceTo(target) < 11
    )
      advance();
    else if (n === 3 && i === 1 && state().mode === "RUNNER") complete();
    else if (
      n === 4 &&
      i === 1 &&
      r.tetherMoving &&
      lastSwing !== r.latchedAt
    ) {
      lastSwing = r.latchedAt;
      if (++links === 3) advance();
    } else if (n === 4 && i === 2) {
      if (r.wall) climbed = true;
      if (climbed && r.ground && r.p.y > 12) complete();
    } else if (n === 5 && i === 2) {
      if (cart.position.distanceTo(r.p) < 11)
        cart.position.z = Math.max(-20, cart.position.z - 3 * dt);
      if (cart.position.z <= -20 && near) complete();
    } else if (
      n === 13 &&
      i === 1 &&
      r.tetherMoving &&
      Math.hypot(r.p.x - 80, r.p.z + 180) < 45
    )
      advance();
    if (r.tap("KeyE") && !r.car) {
      if (
        n === 14 &&
        !sandbox &&
        !r.indoor &&
        Math.hypot(r.p.x, r.p.z + 720) < 6
      ) {
        show(
          "STORY",
          "Jo",
          "“Your mum told me to bring you home by eight. I think we missed it.” " +
            decision(d.choice),
          [
            ["goHome", "Go home with Jo / E"],
            ["close", "Keep exploring"],
          ],
        );
        return;
      }
      if (r.indoor && n > 0 && r.p.z < 17.5 && Math.abs(r.p.x) < 2.5) {
        room.open();
        return;
      }
      if (r.indoor && n > 0 && r.p.x < -2 && r.p.z < 19) {
        choose("closet");
        return;
      }
      if (
        near &&
        !(
          (n === 1 && i > 0) ||
          (n === 3 && i === 1) ||
          (n === 4 && i > 0) ||
          (n === 13 && i === 1)
        )
      ) {
        r.press.delete("KeyE");
        interact();
        return;
      }
      if (!r.indoor) {
        const closeTo = (x: number, z: number) =>
          Math.hypot(r.p.x - x, r.p.z - z) < 3 && r.p.y < 4;
        if (closeTo(80, 60)) {
          raceMenu();
          return;
        }
        if (closeTo(-40, 68) && n > 0) {
          arrive(homeSpot, true);
          save();
          return;
        }
        if (closeTo(-40, 82)) {
          show(
            "CAFÉ",
            "Corner roast",
            d.coffee ? "Already collected" : "20 credits · restore health",
            d.coffee
              ? [["close", "Leave"]]
              : [
                  ["coffee", "Order"],
                  ["close", "Leave"],
                ],
          );
          return;
        }
        if (closeTo(-80, 43)) {
          let taps = 0,
            start = performance.now();
          const beat = () =>
            show(
              "STUDIO",
              "Beat lab",
              "Tap the pulse every 0.5 seconds · " + taps + " / 4",
              [
                ["beat", "Pulse"],
                ["close", "Leave"],
              ],
            );
          studio = () => {
            const now = performance.now();
            taps = Math.abs(now - start - 500) < 165 ? taps + 1 : 1;
            start = now;
            r.sound.play("tension");
            if (taps >= 4) {
              close();
              if (!d.studio) d.credits += 80;
              d.studio = true;
              save();
              notify("Rhythm complete");
            } else beat();
          };
          beat();
          return;
        }
      }
    }
    if (!d.unlocked && r.tap("KeyT")) notify("Prototype locked • mission 04");
    if (r.t > nextSave && r.ground && !r.car) {
      nextSave = r.t + 5;
      save();
    }
  }
  let studio = () => {};
  const events = new AbortController(),
    options = { signal: events.signal };
  panel.addEventListener(
    "click",
    (e) => {
      const v = (e.target as HTMLElement).dataset.act;
      if (v === "beat") studio();
      else if (v) choose(v);
    },
    options,
  );
  panel.addEventListener(
    "input",
    (e) => {
      const input = e.target as HTMLInputElement;
      if (input.id === "sens") r.sensitivity = d.sens = +input.value;
      if (input.id === "font") {
        d.scale = +input.value;
        document.documentElement.style.setProperty("--text", input.value);
      }
      if (input.id === "vol") state().live.volume = d.volume = +input.value;
    },
    options,
  );
  switcher.addEventListener(
    "click",
    () => {
      switcher.blur();
      if (r.lockedUI || r.racing || state().photo) return;
      if (!d.unlocked) {
        show(
          "THREADLINE",
          "Wear the prototype",
          "Story unlocks the suit in chapter 04. Or start free play downtown now. Your story checkpoint stays separate.",
          [
            ["session", "Free play • suit unlocked"],
            ["close", "Continue story"],
          ],
        );
      } else if (r.indoor) notify("Step outside to transform");
      else if (r.car) notify("Leave the vehicle to transform");
      else r.press.add("KeyT");
    },
    options,
  );
  dom("atlas").addEventListener("click", atlas, options);
  dom("pauseHarbor").addEventListener("click", settings, options);
  window.addEventListener(
    "keydown",
    (e) => {
      if (e.repeat || e.ctrlKey || e.altKey || e.metaKey) return;
      if (e.code === "F7" && !r.lockedUI && !r.racing) {
        e.preventDefault();
        const lightingStep = (state().lightingStep + 1) % 8;
        store.setState({ lightingStep });
        notify(
          lightingStep +
            "/7 · " +
            [
              "Base materials",
              "Normal maps",
              "Roughness maps",
              "Soft shadows",
              "Contact occlusion",
              "Volumetric light",
              "Bloom",
              "ACES filmic",
            ][lightingStep],
        );
        return;
      }
      if (r.lockedUI || r.racing || e.code === "Escape" || e.code === "KeyM") {
        if (
          r.racing &&
          !r.lockedUI &&
          ["KeyW", "KeyS", "KeyD", "KeyA", "Space"].includes(e.code)
        )
          return;
        e.stopImmediatePropagation();
        if (e.code === "Escape") {
          if (
            action === "RESET" ||
            action === "RESULTS" ||
            action === "PAUSE" ||
            r.lockedUI
          )
            close();
          else if (!state().photo) settings();
          else store.setState({ photo: false });
        } else if (e.code === "KeyM") {
          if (action === "TRANSIT") close();
          else if (!r.lockedUI && !state().photo) atlas();
        } else if (e.code === "KeyX" && r.racing) {
          race.leave();
          close();
        } else if (
          e.code === "KeyE" &&
          r.lockedUI &&
          ["STORY", "WARDROBE"].includes(action)
        )
          panel.querySelector("button")?.click();
      }
    },
    { ...options, capture: true },
  );
  window.addEventListener("pagehide", save, options);
  document.addEventListener(
    "visibilitychange",
    () => {
      if (document.hidden) {
        save();
        if (!r.lockedUI && !state().photo) settings();
      }
    },
    options,
  );
  load();
  let openingPending = !sandbox && !d.stage && !d.step && r.indoor;
  let lastChapter = "";
  let last = -1;
  function draw() {
    const s = state(),
      has = position(),
      dist = target.distanceTo(r.p),
      n = d.stage,
      i = d.step;
    tag.update(n, i, s.suit);
    const roaming = visit.active || errands.id >= 0 || (n === 4 && i > 0);
    const visible =
      has && !s.photo && !s.mission && !roaming && (!r.indoor || n === 0);
    r.storyTarget = visible ? target : null;
    pin.visible = visible;
    pin.position.copy(target);
    pin.position.y -= 0.92;
    shard.rotation.y = r.t * 2;
    cart.visible = n === 5 && i === 2;
    r.storyChapter = n;
    const reunion = n === 14 && !sandbox;
    const npc =
      !visit.active &&
      errands.id < 0 &&
      !r.indoor &&
      (has || reunion) &&
      dist < 55 &&
      (!i || n === 11 || n === 0 || n === 2 || n === 6);
    const actorId =
      n === 11
        ? [5, 2, 4, 6][i]
        : n === 2 && i > 0
          ? 1
          : [0, 1, 2, 2, 3, 4, 5, 5, 6, 1, 3, 5, 3, 3, 1][n];
    const actor = npc ? castList[actorId].model : undefined;
    castList.forEach(({ model, motion }, id) => {
      if (model !== actor) {
        if (model.visible) {
          model.visible = false;
          motion(false, r.t, 0);
        }
        return;
      }
      model.visible = true;
      model.position.copy(target);
      model.position.x += inBay(n, i) ? -0.52 : 1.29;
      model.position.z -= 0.4 + Math.min(1.75, Math.max(0, dist - 4) * 0.24);
      model.position.y += model.scale.y - 1;
      model.rotation.y = Math.atan2(
        model.position.x - r.p.x,
        model.position.z - r.p.z,
      );
      motion(
        true,
        r.t,
        dist > 4 && dist < 11 ? 0.42 : 0,
        [7, 8, 11, 0, 2, 4, 5][id],
        id === 5 && dist < 5,
        Math.sin(r.t) * 0.12,
      );
    });
    if (r.t - last < 0.055 && !s.photo) return;
    last = r.t;
    ui.update(
      n,
      i,
      titles[n],
      stops,
      actor,
      d.choice,
      target,
      visible,
      sandbox,
    );
    if (ride) {
      radio.hidden =
        declined ||
        s.photo ||
        r.lockedUI ||
        r.paused ||
        !r.car?.root.userData.pedal;
      const distance = Math.round(Math.hypot(r.p.x + 600, r.p.z - 48));
      const copy = received
        ? "AMARA   /   Voice note   ·   E Open"
        : "07:08   /   W Pedal to the relay   ·   " + distance + " m";
      if (radio.textContent !== copy) radio.textContent = copy;
      radio.disabled = !received;
    }
    let text = sandbox
      ? "Free play • Esc to resume story"
      : (routes[n][i]?.[0] ?? "Free roam • story complete");
    if (n === 13 && i === 2 && r.p.z < -700)
      text = "E • reconnect the terminal";
    if (n === 10 && s.mode !== "RUNNER") text += " • T to transform";
    if (n === 14 && reunion && dist < 6) text = "Jo • E to go home together";
    if (n === 1 && r.passenger && i > 1) text = "Jo driving • " + text;
    if (n === 1 && i === 5 && dist < 10 && r.car && Math.abs(r.car.v) < 5)
      text = "Parked • F to step out";
    if (n === 4 && i === 1) text += "  " + links + "/3";
    if (n === 4 && i === 2 && climbed) text = "Land on a rooftop";
    if (r.indoor && n === 14 && !sandbox)
      text = decision(d.choice) + " E at the door to explore";
    else if (r.indoor && n > 0)
      text = "E at the door to leave • wardrobe on left";
    if (r.indoor && room.isOpen()) text = "Walk downstairs • W to Copper Row";
    const ns =
        Math.abs(target.z - r.p.z) < 1 ? "" : target.z < r.p.z ? "N" : "S",
      ew = Math.abs(target.x - r.p.x) < 1 ? "" : target.x > r.p.x ? "E" : "W";
    const near = dist < (n === 1 ? 6 : 2.82);
    switcher.hidden = s.photo || dom("interface").hidden;
    const caption =
      s.mode === "RUNNER"
        ? "Return to Ishan   ·   T"
        : d.unlocked
          ? "Transform   ·   T"
          : "Transform   /   Free play";
    if (switcher.textContent !== caption) switcher.textContent = caption;
    chapter.hidden = s.photo || !!s.mission || dom("interface").hidden;
    guide.hidden = !visible || chapter.hidden;
    if (visit.active) {
      lastChapter = "";
      chapter.innerHTML =
        "<b>" +
        visit.status +
        "</b><br>Hold W · gold pads launch<br><small>M · Leave crossing</small>";
      return;
    }
    if (errands.id >= 0 && !r.indoor) {
      lastChapter = "";
      chapter.innerHTML = errands.text();
      return;
    }
    const chapterContent =
      "<b>" +
      String(n + 1).padStart(2, "0") +
      "　/　" +
      titles[n] +
      "　 ·　" +
      d.credits +
      " CR</b><br>" +
      text +
      "<br><small>" +
      (r.t < expire
        ? notice
        : roaming
          ? "Practice anywhere • M to return"
          : r.car
            ? Math.round(dist) + " m · " + ns + ew + " · S brake"
            : has
              ? (near
                  ? "E  /  Interact"
                  : Math.round(dist) + " m　" + ns + ew) +
                (r.indoor ? "　·　WASD move" : "　·　M transit")
              : "M　/　Explore") +
      "</small>";
    if (chapterContent !== lastChapter) {
      chapter.innerHTML = lastChapter = chapterContent;
    }
    if (visible) {
      screen.copy(target);
      screen.y += 1.5;
      screen.project(r.camera);
      guide.textContent = "◇";
      guide.style.left =
        clamp(50 + (screen.z > 1 ? -1 : 1) * 50 * screen.x, 4, 96) + "%";
      guide.style.top = clamp(50 - 50 * screen.y, 10, 84) + "%";
    }
  }
  return {
    takeOpening() {
      if (!openingPending) return false;
      openingPending = false;
      return true;
    },
    draw,
    step,
    frame(dt: number) {
      const s = state();
      const blocked =
        r.indoor ||
        r.lockedUI ||
        r.racing ||
        s.photo ||
        !s.music ||
        s.muted ||
        s.mode !== "RUNNER" ||
        r.ground ||
        r.wall ||
        r.zip ||
        r.perch ||
        !!r.car ||
        r.diving ||
        s.live.combat ||
        r.t - r.lastCombat < 1 ||
        document.hidden;
      s.live.scorePlaying = gate.tick(
        performance.now() / 1000,
        !!blocked,
        r.tetherMoving && s.live.swinging,
      );
      document.body.classList.toggle("racing", r.racing);
      if (r.racing && r.tap("KeyX")) race.leave();
    },
    drive(dt: number) {
      if (!r.lockedUI) race.draw(Math.min(0.09, dt));
    },
    dispose() {
      ui.destroy();
      tag.dispose();
      radio.remove();
      events.abort();
    },
  };
}
import "./edition.css";
