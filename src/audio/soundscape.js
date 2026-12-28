export const audio = { muted: true, volume: 0.55 };
let ctx,
  master,
  activity,
  noise,
  rain,
  voices,
  room,
  breeze,
  beat = 0,
  next = 0,
  key = 0,
  coffee = 0;
function filter(type, hz) {
  const f = ctx.createBiquadFilter();
  f.type = type;
  f.frequency.value = hz;
  return f;
}
function hiss(type, hz, output = master) {
  const src = ctx.createBufferSource(),
    g = ctx.createGain();
  src.buffer = noise;
  src.loop = true;
  g.gain.value = 0;
  src.connect(filter(type, hz)).connect(g).connect(output);
  return { src, g };
}
function bed(type, hz) {
  const { src, g } = hiss(type, hz);
  src.start();
  return g.gain;
}
function init() {
  const Audio = globalThis.AudioContext || globalThis.webkitAudioContext;
  if (!Audio) return;
  ctx = new Audio();
  master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);
  activity = ctx.createGain();
  activity.connect(master);
  noise = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
  const samples = noise.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  rain = bed("lowpass", 2400);
  voices = bed("bandpass", 410);
  breeze = bed("bandpass", 820);
  room = bed("lowpass", 330);
}
export function setVolume(n) {
  audio.volume = Math.max(0, Math.min(1, n));
  if (ctx)
    master.gain.setTargetAtTime(
      audio.muted ? 0 : audio.volume,
      ctx.currentTime,
      0.025,
    );
}
export function mute(value) {
  if (!value) {
    try {
      if (!ctx) init();
      if (!ctx) return;
      ctx.resume().catch(() => mute(true));
    } catch {
      return;
    }
  }
  audio.muted = value;
  setVolume(audio.volume);
}
function envelope(src, g, t, level, len, attack = 0.008) {
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(level, t + attack);
  g.gain.exponentialRampToValueAtTime(0.00001, t + len);
  src.start(t);
  src.stop(t + len + 0.01);
}
function tap(t, hz, level, len, attack, output = activity) {
  const { src, g } = hiss(hz < 200 ? "lowpass" : "bandpass", hz, output);
  envelope(src, g, t, level, len, attack);
}
function tone(t, note, level, len, kick = false) {
  const src = ctx.createOscillator(),
    g = ctx.createGain();
  src.type = note < 48 ? "sine" : "triangle";
  src.frequency.setValueAtTime(kick ? 108 : 440 * 2 ** ((note - 69) / 12), t);
  if (kick) src.frequency.exponentialRampToValueAtTime(42, t + 0.09);
  src
    .connect(filter("lowpass", kick ? 130 : 950))
    .connect(g)
    .connect(activity);
  envelope(src, g, t, level, len, kick ? 0.004 : 0.018);
}
const chords = [
  [41, 57, 60, 64, 65],
  [40, 55, 59, 62, 64],
  [38, 53, 57, 60, 62],
  [36, 52, 55, 59, 64],
  [41, 57, 60, 64, 69],
  [40, 55, 59, 62, 67],
  [38, 57, 60, 62, 65],
  [33, 55, 59, 60, 64],
];
function music(t) {
  const step = beat % 8,
    chord = chords[Math.floor(beat / 8) % 8];
  if (step === 0 || step === 5) {
    chord
      .slice(1)
      .forEach((n, i) =>
        tone(t + i * 0.016, n, step ? 0.033 : 0.055, step ? 1.5 : 3.6),
      );
    tone(t, chord[0], 0.115, step ? 1.2 : 2.7);
  }
  if (step === 0 || step === 4 || (step === 7 && beat % 16 === 7))
    tone(t, 0, 0.135, 0.36, true);
  if (step === 2 || step === 6) tap(t, 1600, 0.07, 0.21);
  tap(t + (step % 2 ? 0.044 : 0), 6900, step % 2 ? 0.031 : 0.015, 0.087);
  beat++;
}
export function thunder() {
  if (ctx && !audio.muted) {
    tap(ctx.currentTime + 0.55, 98, 0.68, 3.9, 0.36, master);
    tap(ctx.currentTime + 1.1, 68, 0.48, 3, 0.5, master);
  }
}
export function soundscape(staff, w, floor, night) {
  if (!ctx || audio.muted || ctx.state !== "running") return;
  const t = ctx.currentTime;
  const cafe = floor === "cafe";
  const home = floor === "villa";
  // Fade already scheduled cafe and office sounds when crossing the doorway.
  activity.gain.setTargetAtTime(home ? 0 : 1, t, 0.025);
  breeze.setTargetAtTime(home ? 0.009 + 0.003 * Math.sin(t * 0.46) : 0, t, 0.5);
  if (home) {
    voices.setTargetAtTime(0, t, 0.04);
    room.setTargetAtTime(0.018, t, 0.4);
    rain.setTargetAtTime(
      w === "storm" ? 0.055 : w === "rain" ? 0.032 : 0,
      t,
      0.8,
    );
    return;
  }
  next = Math.max(t + 0.008, next);
  while (cafe && !night && next < t + 0.2) {
    music(next);
    next += 30 / 72;
  }
  let workers = 0,
    present = 0,
    brewing = false;
  for (const a of night ? [] : staff) {
    if (a.state === "work") workers++;
    if (a.state !== "home") present++;
    if (a.state === "coffee" || a.state === "brew") brewing = true;
  }
  room.setTargetAtTime(night ? 0 : cafe ? 0.035 : 0.022, t, 0.4);
  voices.setTargetAtTime(
    (night ? 0 : cafe ? 0.018 : 0.002 * present) *
      (0.75 + 0.25 * Math.sin(t * 2)),
    t,
    0.35,
  );
  rain.setTargetAtTime(w === "storm" ? 0.15 : w === "rain" ? 0.085 : 0, t, 0.8);
  if (workers && t > key) {
    tap(t, 1300 + Math.random() * 1100, 0.035, 0.047);
    key = t + (0.5 + Math.random() * 3) / workers;
  }
  if (!night && t > coffee && (brewing || cafe)) {
    tap(t, 3100, 0.056, 2, 0.28);
    for (let i = 0; i < 6; i++) tap(t + 0.13 * i, 470, 0.044, 0.16);
    coffee = t + 7;
  }
}
