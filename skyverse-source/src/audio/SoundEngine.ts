import { useGameStore } from "../store/gameStore";
export const cues = [
  "step",
  "thwip",
  "tension",
  "hydrant",
  "subway",
  "thunder",
  "scrape",
  "skid",
  "flap",
  "turbo",
  "horn",
  "transform",
  "slam",
  "punch",
  "explosion",
  "sense",
  "dodge",
  "finisher",
] as const;
export type Cue = (typeof cues)[number];
type Bus = "fx" | "music" | "beat";
class Synth {
  activated = false;
  ctx: AudioContext;
  master: GainNode;
  buses: Record<Bus, GainNode>;
  noise: AudioBuffer;
  timer: number;
  private radio = false;
  private cursor = 0;
  private tick = 0;
  private wind: GainNode;
  private motor: OscillatorNode;
  private engine: GainNode;
  private hover: GainNode;
  private rush: BiquadFilterNode;
  private low: BiquadFilterNode;
  private rain: GainNode;
  private nextThunder = 6;
  private nextFlap = 0;
  constructor() {
    const c = (this.ctx = new AudioContext());
    const guard = c.createDynamicsCompressor();
    guard.threshold.value = -10;
    guard.ratio.value = 9;
    guard.connect(c.destination);
    this.master = c.createGain();
    this.master.gain.value = 0;
    this.low = c.createBiquadFilter();
    this.low.frequency.value = 20000;
    this.master.connect(this.low).connect(guard);
    this.buses = {
      fx: c.createGain(),
      music: c.createGain(),
      beat: c.createGain(),
    };
    for (const b of Object.values(this.buses)) {
      b.gain.value = 0;
      b.connect(this.master);
    }
    // Decode once. The existing generated score still works on browsers without MP3 support.
    fetch(new URL("./sunflower.mp3", import.meta.url))
      .then((res) => res.arrayBuffer())
      .then((bytes) => c.decodeAudioData(bytes))
      .then((buffer) => {
        if (c.state === "closed") return;
        const source = c.createBufferSource();
        source.buffer = buffer;
        source.loop = true;
        source.connect(this.buses.music);
        source.start();
        this.radio = true;
      })
      .catch(() => {
        this.radio = false;
      });
    this.noise = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
    const samples = this.noise.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
    const air = c.createBufferSource();
    air.buffer = this.noise;
    air.loop = true;
    this.wind = this.loopGain();
    this.rush = c.createBiquadFilter();
    this.rush.type = "bandpass";
    this.rush.Q.value = 0.62;
    air.connect(this.rush).connect(this.wind);
    this.rain = this.loopGain();
    const drops = c.createBiquadFilter();
    drops.type = "highpass";
    drops.frequency.value = 3000;
    air.connect(drops).connect(this.rain);
    air.start();
    this.engine = this.loopGain();
    this.motor = c.createOscillator();
    this.motor.type = "triangle";
    this.motor.connect(this.engine);
    this.motor.start();
    this.hover = this.loopGain();
    for (const f of [52, 53.4, 105]) {
      const o = c.createOscillator();
      o.frequency.value = f;
      o.connect(this.hover);
      o.start();
    }
    this.timer = window.setInterval(() => this.update(), 25);
    this.update();
  }
  private loopGain() {
    const g = this.ctx.createGain();
    g.gain.value = 0;
    g.connect(this.buses.fx);
    return g;
  }
  private envelope(t: number, d: number, v: number, b: Bus) {
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(v, t + Math.min(0.008, d * 0.15));
    gain.gain.exponentialRampToValueAtTime(0.0001, t + d);
    gain.connect(this.buses[b]);
    return gain;
  }
  tone(
    f: number,
    end: number,
    d: number,
    v: number,
    type: OscillatorType = "sine",
    t = this.ctx.currentTime,
    b: Bus = "fx",
  ) {
    const o = this.ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    o.frequency.exponentialRampToValueAtTime(end, t + d);
    o.connect(this.envelope(t, d, v, b));
    o.start(t);
    o.stop(t + d + 0.01);
  }
  hiss(
    f: number,
    end: number,
    d: number,
    v: number,
    t = this.ctx.currentTime,
    b: Bus = "fx",
    position?: readonly [number, number, number],
  ) {
    const c = this.ctx,
      o = c.createBufferSource(),
      a = c.createBiquadFilter();
    o.buffer = this.noise;
    a.type = "bandpass";
    a.frequency.setValueAtTime(f, t);
    a.frequency.exponentialRampToValueAtTime(end, t + d);
    const env = this.envelope(t, d, v, b);
    o.connect(a);
    if (position) {
      const pan = c.createPanner();
      pan.refDistance = 4;
      pan.rolloffFactor = 1;
      pan.positionX.value = position[0];
      pan.positionY.value = position[1];
      pan.positionZ.value = position[2];
      a.connect(pan).connect(env);
    } else a.connect(env);
    o.loop = true;
    o.start(t, Math.random() * 0.6);
    o.stop(t + d);
  }
  play(cue: Cue, position?: readonly [number, number, number]) {
    const t = this.ctx.currentTime;
    switch (cue) {
      case "step":
        this.hiss(420, 126, 0.073, 0.12);
        this.tone(115, 49, 0.084, 0.081, "sine");
        break;
      case "tension":
        this.tone(235, 98, 0.44, 0.08, "triangle");
        this.hiss(890, 310, 0.26, 0.12);
        break;
      case "flap":
        this.hiss(470, 105, 0.1, 0.3);
        this.hiss(720, 230, 0.08, 0.24, t + 0.09);
        break;
      case "thunder":
        this.hiss(115, 34, 4, 0.85);
        this.tone(58, 26, 3, 0.23);
        this.hiss(170, 65, 2, 0.47, t + 0.42);
        break;
      case "subway":
        this.tone(44, 32, 3, 0.38, "triangle");
        this.hiss(190, 60, 3, 0.6, t, "fx", position);
        for (let i = 0; i < 10; i++)
          this.hiss(550, 110, 0.12, 0.26, t + i * 0.23);
        break;
      case "skid":
        this.tone(1370, 550, 0.65, 0.09, "triangle");
        this.hiss(2900, 340, 0.7, 0.48);
        break;
      case "scrape":
        this.hiss(5600, 980, 0.68, 0.56);
        for (const f of [746, 1125, 2700])
          this.tone(f, f * 0.7, 0.38, 0.043, "sawtooth");
        break;
      case "hydrant":
        this.hiss(1450, 4100, 2, 0.55, t, "fx", position);
        this.hiss(610, 290, 2.6, 0.61, t, "fx", position);
        break;
      case "thwip":
        this.tone(285, 105, 0.25, 0.08, "triangle", t + 0.09);
        this.hiss(6500, 600, 0.19, 0.46);
        this.tone(320, 1840, 0.092, 0.24, "triangle");
        break;
      case "turbo":
        this.hiss(170, 5300, 0.79, 0.58);
        this.tone(85, 650, 0.56, 0.2);
        break;
      case "horn":
        for (const f of [349, 440])
          this.tone(f, f * 0.98, 0.48, 0.18, "sawtooth");
        break;
      case "transform":
        this.tone(420, 32, 0.77, 0.72);
        this.hiss(260, 7200, 0.45, 0.26);
        this.tone(125, 43, 0.51, 0.52, "triangle", t + 0.12);
        break;
      case "slam":
        this.tone(161, 27, 0.86, 0.92);
        this.hiss(1800, 72, 0.56, 0.77);
        break;
      case "punch":
        this.tone(258, 42, 0.17, 0.65);
        this.hiss(3100, 140, 0.135, 0.83);
        break;
      case "finisher":
        this.tone(800, 52, 0.29, 0.34, "square");
      case "explosion":
        this.hiss(4700, 84, 1.15, 0.91);
        this.tone(93, 29, 1, 0.75, "triangle");
        this.hiss(1900, 128, 0.63, 0.45, t + 0.11);
        break;
      case "dodge":
        this.hiss(3400, 310, 0.23, 0.34);
      case "sense":
        for (let i = 0; i < 3; i++)
          this.tone(
            740 * 1.5 ** i,
            755 * 1.5 ** i,
            0.35,
            0.15,
            "sine",
            t + i * 0.043,
          );
        break;
    }
  }
  private update() {
    const s = useGameStore.getState(),
      l = s.live,
      c = this.ctx,
      t = c.currentTime;
    const speed = Math.min(1, Math.abs(l.speed) / 45);
    if (!this.activated) return;
    this.master.gain.setTargetAtTime(s.muted ? 0 : 0.67, t, 0.018);
    this.buses.fx.gain.setTargetAtTime(s.photo || s.muted ? 0 : 1, t, 0.03);
    this.low.frequency.setTargetAtTime(l.sense ? 750 : 20000, t, 0.095);
    const storm = s.weather === "CYBER_RAIN_NIGHT";
    this.rain.gain.setTargetAtTime(storm ? 0.053 : 0, t, 0.45);
    if (storm && t > this.nextThunder) {
      this.play("thunder");
      this.nextThunder = t + 12 + Math.random() * 18;
    }
    if (l.swinging && speed > 0.55 && t > this.nextFlap) {
      this.play("flap");
      this.nextFlap = t + 0.24 + Math.random() * 0.2;
    }
    this.wind.gain.setTargetAtTime(0.28 * speed * speed, t, 0.09);
    this.rush.frequency.setTargetAtTime(180 + speed * 1700, t, 0.08);
    this.engine.gain.setTargetAtTime(
      s.vehicle && !l.hover ? 0.115 : 0,
      t,
      0.055,
    );
    this.motor.frequency.setTargetAtTime(82 + speed * 640, t, 0.05);
    this.hover.gain.setTargetAtTime(l.hover ? 0.082 : 0, t, 0.06);
    const intense = l.boosting || l.combat || (l.swinging && speed > 0.42);
    this.buses.music.gain.setTargetAtTime(
      s.music && !s.photo
        ? l.volume *
            (this.radio
              ? l.scorePlaying
                ? 0.81
                : 0.51
              : l.scorePlaying
                ? 1
                : 0)
        : 0,
      t,
      0.1,
    );
    this.buses.beat.gain.setTargetAtTime(
      s.music && !this.radio && l.scorePlaying ? l.volume : 0,
      t,
      0.13,
    );
    if (this.radio || !s.music || !l.scorePlaying || c.state !== "running")
      return;
    if (this.cursor < t) this.cursor = t + 0.01;
    while (this.cursor < t + 0.11) {
      const k = this.tick++ % 16,
        at = this.cursor,
        root = [55, 65.406, 49, 41.203][k >> 2];
      if (k % 4 === 0)
        this.tone(root, root * 0.99, 0.68, 0.37, "triangle", at, "music");
      this.hiss(8200, 2700, 0.025, 0.026, at, "music");
      if ([0, 3, 7, 10, 14].includes(k))
        this.tone(136, 40, 0.26, 0.66, "sine", at, "beat");
      if (k % 8 === 4) this.hiss(2900, 440, 0.16, 0.57, at, "beat");
      if (k % 2) this.hiss(9200, 6100, 0.064, 0.2, at, "beat");
      const n = root * [4, 6, 8, 9][k % 4];
      this.tone(n, n, 0.16, 0.1, "triangle", at, "beat");
      this.cursor += 60 / 102 / 4;
    }
  }
  dispose() {
    clearInterval(this.timer);
    void this.ctx.close();
  }
}
export class SoundEngine {
  private synth?: Synth;
  async unlock() {
    const s = (this.synth ??= new Synth());
    s.activated = true;
    if (s.ctx.state !== "running") await s.ctx.resume();
  }
  play(cue: Cue, position?: readonly [number, number, number]) {
    this.synth?.play(cue, position);
  }
  attach() {
    // Prepare the graph and noise table during loading. Only a user gesture
    // may activate playback, including on browsers that allow autoplay.
    try {
      this.synth = new Synth();
      // The master stays silent until unlock, even on autoplay-enabled browsers.
    } catch {}

    const resume = () => {
      void this.unlock().catch(console.error);
    };
    window.addEventListener("pointerdown", resume);
    window.addEventListener("keydown", resume);
    return () => {
      window.removeEventListener("pointerdown", resume);
      window.removeEventListener("keydown", resume);
      this.synth?.dispose();
      this.synth = undefined;
    };
  }
}
