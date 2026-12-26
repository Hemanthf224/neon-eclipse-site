import { create } from "zustand";
export const weather = [
  "GOLDEN_HOUR",
  "CYBER_RAIN_NIGHT",
  "CLEAR_NIGHT_NEON",
  "OVERCAST_DAY",
] as const;
export const districts = [
  "DOWNTOWN",
  "OLD_QUARTER",
  "APEX",
  "HARBOR",
  "BROOKLYN",
] as const;
export const suits = [
  "Threadline",
  "Afterhours",
  "Carbon Echo",
  "Signal Flare",
  "Pulse Weaver",
] as const;
export const presets = {
  ULTRA: {
    dpr: 2,
    shadow: 4096,
    ssao: true,
    reflection: 1024,
    sobel: true,
    distantTraffic: 1,
  },
  HIGH: {
    dpr: 1.5,
    shadow: 2048,
    ssao: true,
    reflection: 512,
    sobel: true,
    distantTraffic: 0.76,
  },
  BALANCED: {
    dpr: 1,
    shadow: 1024,
    ssao: false,
    reflection: 256,
    sobel: false,
    distantTraffic: 0.5,
  },
} as const;
export type Weather = (typeof weather)[number];
export type District = (typeof districts)[number];
export type Preset = keyof typeof presets;
export type Vehicle = "BIKE" | "COUPE" | "INTERCEPTOR" | "HAULER";
export type Impact = "slam" | "dodge" | "finisher";
export type Mode = "CIVILIAN" | "RUNNER" | "VEHICLE";
export const steppedPose = (seconds: number) => Math.floor(seconds * 12) / 12;
export function createTelemetry() {
  return {
    scorePlaying: false,
    volume: 0.65,
    speed: 0,
    combo: 0,
    style: 0,
    boost: 1,
    charge: 0,
    swinging: false,
    boosting: false,
    combat: false,
    hover: false,
    sense: false,
    wind: 0,
    flashFrames: 0,
    elapsed: 0,
  };
}
export const styles = [
  "CINEMATIC_REALISM",
  "HYBRID_2099",
  "SPIDER_VERSE_NPR",
] as const;
type State = {
  deck: number;
  scan: boolean;
  activity: "FREE_ROAM" | "MISSION";
  visualMode: (typeof styles)[number];
  cycleStyle: () => void;
  live: ReturnType<typeof createTelemetry>;
  mode: Mode;
  vehicle: Vehicle | null;
  district: District;
  weather: Weather;
  preset: Preset;
  suit: number;
  alternate: boolean;
  muted: boolean;
  unlocked: boolean;
  music: boolean;
  photo: boolean;
  lightingStep: number;
  filters: boolean;
  flashes: boolean;
  bots: number;
  mission: string | null;
  setMode: (mode: Exclude<Mode, "VEHICLE"> | Vehicle) => void;
  setDistrict: (district: District) => void;
  cycleWeather: () => void;
  cyclePreset: () => void;
  cycleSuit: () => void;
  toggle: (key: "music" | "muted" | "photo" | "filters" | "flashes") => void;
  impact: (event: Impact) => void;
  collect: (id: number) => void;
  setMission: (id: string | null) => void;
};
export const useGameStore = create<State>((set, get) => ({
  activity: "FREE_ROAM",
  visualMode: styles[0],
  cycleStyle: () =>
    set((s) => ({
      visualMode: styles[(styles.indexOf(s.visualMode) + 1) % styles.length],
    })),
  deck: 0,
  scan: false,
  live: createTelemetry(),
  mode: "CIVILIAN",
  vehicle: null,
  district: "DOWNTOWN",
  weather: "GOLDEN_HOUR",
  preset: "HIGH",
  suit: 0,
  alternate: false,
  muted: false,
  unlocked: false,
  music: true,
  photo: false,
  lightingStep: 7,
  filters: true,
  flashes: true,
  bots: 0,
  mission: null,
  setMode: (value) => {
    const vehicle = value === "CIVILIAN" || value === "RUNNER" ? null : value;
    const l = get().live;
    l.swinging = l.boosting = l.hover = false;
    set({
      mode: vehicle
        ? "VEHICLE"
        : value === "RUNNER" && !get().unlocked
          ? "CIVILIAN"
          : (value as Mode),
      vehicle,
    });
  },
  setDistrict: (district) => set({ district }),
  cycleWeather: () =>
    set((s) => ({
      weather: weather[(weather.indexOf(s.weather) + 1) % weather.length],
    })),
  cyclePreset: () =>
    set((s) => ({
      preset:
        s.preset === "ULTRA"
          ? "HIGH"
          : s.preset === "HIGH"
            ? "BALANCED"
            : "ULTRA",
    })),
  cycleSuit: () => set((s) => ({ suit: (s.suit + 1) % suits.length })),
  toggle: (key) => {
    const s = get();
    if (key === "flashes") s.live.flashFrames = 0;
    set({ [key]: !s[key] });
  },
  impact: () => {
    const s = get();
    if (s.flashes && !s.photo) s.live.flashFrames = 2;
  },
  collect: (id) => {
    if (Number.isInteger(id) && id >= 0 && id < 12)
      set((s) => ({ bots: s.bots | (1 << id) }));
  },
  setMission: (mission) =>
    set({ mission, activity: mission ? "MISSION" : "FREE_ROAM" }),
}));
// Consume exactly once per presented frame. Never use wall time for ink flashes.
export function nextFlash(live: ReturnType<typeof createTelemetry>) {
  const n = live.flashFrames;
  if (n > 0) live.flashFrames--;
  return n;
}
export function installControls() {
  function key(e: KeyboardEvent) {
    if (
      e.repeat ||
      e.ctrlKey ||
      e.metaKey ||
      e.altKey ||
      (e.target as HTMLElement)?.matches("input,textarea,[contenteditable]")
    )
      return;
    const s = useGameStore.getState();
    switch (e.code) {
      case "KeyK":
        s.cycleStyle();
        break;
      case "KeyX":
        if (!s.photo) s.setMission(null);
        break;
      case "KeyY":
        s.cycleWeather();
        break;
      case "KeyU":
        s.cycleSuit();
        break;
      case "KeyH":
        s.toggle("muted");
        break;
      case "KeyN":
        s.toggle("music");
        break;
      case "KeyP":
        s.toggle("photo");
        break;
      case "KeyF":
        if (s.photo) s.toggle("filters");
        break;
      case "KeyI":
        s.toggle("flashes");
        break;
      case "KeyG":
        if (!s.vehicle) s.cyclePreset();
        break;
    }
  }
  window.addEventListener("keydown", key);
  return () => window.removeEventListener("keydown", key);
}
