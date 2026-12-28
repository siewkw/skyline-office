import * as T from "three";
import { scene, skyLight, sun, windowsMat, box, dark } from "./world";
export const climate = {
  hour: 9.5,
  weather: "clear",
  autoTime: true,
  autoWeather: true,
};
export const weathers = ["clear", "clouds", "rain", "storm"];
const fast = new URLSearchParams(globalThis.location?.search).has("fast");
const hours = { Morning: 9.5, Afternoon: 14, Sunset: 18.5, Night: 22 };
export function phase() {
  const h = climate.hour;
  return h < 6 || h >= 20
    ? "Night"
    : h < 12
      ? "Morning"
      : h < 17
        ? "Afternoon"
        : "Sunset";
}
export function setAutoCycle(on) {
  climate.autoTime = on;
}
export function setTimeOfDay(value) {
  const hour = hours[value] ?? value;
  if (!Number.isFinite(hour)) return;
  climate.hour = ((hour % 24) + 24) % 24;
  setAutoCycle(false);
  updateAtmosphere(0);
}
let weatherTimer = 90 + Math.random() * 60,
  flashTimer = 15,
  flash = 0;
export function setWeather(type) {
  if (type === "auto") {
    climate.autoWeather = true;
    return;
  }
  if (!weathers.includes(type)) return;
  climate.weather = type;
  climate.autoWeather = false;
  flash = 0;
  flashTimer = 12 + Math.random() * 10;
  updateAtmosphere(0);
}
const shade = new T.MeshStandardMaterial({
  color: 0xffdc95,
  emissive: 0xffaa44,
});
const pixels = new Uint8Array(32 * 32 * 4).fill(255);
for (let i = 0; i < 1024; i++) {
  const distance = Math.hypot((i % 32) - 15.5, Math.floor(i / 32) - 15.5) / 16;
  pixels[i * 4 + 3] = 255 * Math.max(0, 1 - distance) ** 2;
}
const halo = new T.DataTexture(pixels, 32, 32);
halo.magFilter = T.LinearFilter;
halo.needsUpdate = true;
const warmth = new T.SpriteMaterial({
  map: halo,
  color: 0xffb257,
  depthWrite: false,
  blending: T.AdditiveBlending,
});
const bulbShape = new T.CylinderGeometry(0.18, 0.34, 0.36, 12);
export const lamps = [
  [-13, 1.6, -12, 0.91],
  [9, 2.2, 2, 0.67],
  [0, 2.1, -9.5, 1],
  [-9, 2.4, 2, 0],
].map(([x, y, z, b]) => {
  const light = new T.Sprite(warmth);
  light.scale.setScalar(2.7);
  light.position.set(x, y, z);
  const bulb = new T.Mesh(bulbShape, shade);
  bulb.position.copy(light.position);
  box(x, (y + b) / 2, z, 0.055, y - b, 0.055, dark);
  box(x, b + 0.03, z, 0.41, 0.06, 0.41, dark);
  scene.add(light, bulb);
  return light;
});
const cloudMat = new T.MeshBasicMaterial({
  transparent: true,
  depthWrite: false,
});
const clouds = new T.InstancedMesh(
  new T.IcosahedronGeometry(1, 1),
  cloudMat,
  27,
);
const puff = new T.Object3D();
for (let i = 0; i < 27; i++) {
  const center = i % 3 === 1;
  puff.position.set(
    Math.floor(i / 3) * 10 - 42 + (i % 3) * 2,
    5 + ((i * 7) % 5) * 0.43,
    -23 - (Math.floor(i / 3) % 3) * 4,
  );
  puff.scale.set(2.6, center ? 1.8 : 1, 1.6);
  puff.updateMatrix();
  clouds.setMatrixAt(i, puff.matrix);
}
clouds.userData.shared = true;
scene.add(clouds);
function rainLayer(glass) {
  const count = glass ? 360 : 800;
  const geo = new T.BufferGeometry();
  const coords = new T.BufferAttribute(new Float32Array(count * 6), 3);
  geo.setAttribute("position", coords);
  const lines = new T.LineSegments(
    geo,
    new T.LineBasicMaterial({
      color: glass ? 0xffffff : 0xcceeff,
      transparent: true,
      depthWrite: false,
    }),
  );
  // Draw surface streaks after transparent panes, retaining opaque depth tests.
  if (glass) lines.renderOrder = 1;
  lines.frustumCulled = false;
  lines.userData.shared = true;
  scene.add(lines);
  const height = glass ? 3.35 : 30;
  const drops = Array.from({ length: count }, (_, i) => {
    let x = Math.random() * 34 - 17,
      z = x < -5 ? -16 : -11;
    if (i % 3 === 0) {
      x = -17;
      z = Math.random() * 27 - 16;
    }
    if (!glass) {
      if (i % 3 === 0) x -= Math.random() * 15;
      else z -= Math.random() * 16;
    } else if (i % 3 === 0) x += 0.06;
    else z += 0.06;
    return [
      x,
      z,
      height * Math.random(),
      (0.5 + Math.random()) * (glass ? 0.63 : 12),
    ];
  });
  return (dt, wet) => {
    lines.visible = wet > 0.01;
    if (!lines.visible) return;
    lines.material.opacity = glass ? Math.min(1, wet * 1.75) : wet * 0.95;
    const n = Math.floor(count * rainScale * (0.35 + 0.65 * wet));
    geo.setDrawRange(0, n * 2);
    for (let i = 0; i < n; i++) {
      const d = drops[i],
        [x, z, , speed] = d;
      d[2] = (d[2] + height - speed * dt) % height;
      const y = d[2] + (glass ? 0.05 : -15);
      coords.setXYZ(i * 2, x, y, z);
      coords.setXYZ(
        i * 2 + 1,
        x + (glass ? 0.09 : 0.16),
        y + speed * 0.03 + (glass ? 0.4 + speed * 0.25 : 0),
        z,
      );
    }
    coords.needsUpdate = true;
  };
}
export let rainScale = 1;
export function scaleRain(scale) {
  rainScale = scale;
}
const outside = rainLayer(false),
  glass = rainLayer(true);
const smooth = T.MathUtils.smoothstep;
let wet = 0,
  cover = 0,
  elapsed = 0;
const tint = new T.Color();
export function syncClimate() {
  wet = climate.weather === "storm" ? 1 : climate.weather === "rain" ? 0.55 : 0;
  cover = climate.weather === "clear" ? 0 : 1;
  flash = 0;
  flashTimer = 12 + Math.random() * 10;
  weatherTimer = 90 + Math.random() * 60;
  updateAtmosphere(0);
}
export function updateAtmosphere(dt, thunder = () => {}) {
  if (climate.autoTime)
    climate.hour = (climate.hour + (24 * dt) / (fast ? 28 : 1440)) % 24;
  if (climate.autoWeather && (weatherTimer -= dt * (fast ? 1440 / 28 : 1)) <= 0) {
    const afternoon = climate.hour >= 12 && climate.hour < 17;
    const roll = Math.random();
    let forecast = roll > 0.76 ? "clouds" : "clear";
    if (afternoon && roll < 0.38) forecast = roll < 0.07 ? "storm" : "rain";
    setWeather(forecast);
    climate.autoWeather = true;
    weatherTimer = 90 + Math.random() * 60;
  }
  const { hour: h, weather: w } = climate;
  elapsed += dt;
  const night = 1 - smooth(h, 5, 6) + smooth(h, 18.6, 20.3);
  const sunset = smooth(h, 16.5, 18.4) * (1 - night);
  const glow = night + 0.92 * sunset + wet * 0.55;
  const blend = 1 - Math.exp(-dt * 0.9);
  cover += ((w === "clear" ? 0 : 1) - cover) * blend;
  wet += ((w === "rain" ? 0.55 : w === "storm" ? 1 : 0) - wet) * blend;
  clouds.visible = cover > 0.01;
  clouds.position.x = 6 * Math.sin(elapsed * 0.035);
  cloudMat.opacity = cover * 0.88;
  cloudMat.color.set(0xf7faff).lerp(tint.set(0x516183), Math.max(night, wet));
  outside(dt, wet);
  glass(dt, wet);
  flash *= Math.exp(-dt * 9);
  if (w === "storm" && (flashTimer -= dt) <= 0) {
    flash = 0.48;
    flashTimer = 12 + Math.random() * 10;
    thunder();
  }
  scene.background
    .set(0xc5eaff)
    .lerp(tint.set(0xbfe2f5), smooth(h, 10, 14))
    .lerp(tint.set(0xff9e80), sunset)
    .lerp(tint.set(0x202448), night)
    .lerp(tint.set(0x394863), wet * 0.8)
    .addScalar(flash);

  skyLight.color.set(0xfffaff).lerp(tint.set(0xd4dfff), night).lerp(tint.set(0xffcf94), wet * 0.95);
  skyLight.intensity = 1.46 - 0.12 * night - 0.08 * wet + 0.24 * sunset;
  sun.position.set(
    -12 + 31 * (smooth(h, 10, 18) - smooth(h, 20, 24)),
    22 - 16 * sunset,
    -8,
  );
  sun.color
    .set(0xffedd1)
    .lerp(tint.set(0xffd5ae), sunset)
    .lerp(tint.set(0xc1d3ff), night);
  sun.intensity =
    2.55 * (1 - 0.42 * night) * (1 - 0.08 * cover - 0.12 * wet) + flash * 0.3;
  windowsMat.color
    .set(0xffffff)
    .lerp(tint.set(0x7885b0), night)
    .lerp(tint.set(0xffbc99), sunset);
  windowsMat.emissiveIntensity = glow * 2;
  warmth.opacity = glow * 0.74;
  shade.emissiveIntensity = glow * 1.7;
  for (const light of lamps) {
    light.intensity = warmth.opacity;
    light.visible = glow > 0;
  }
}
updateAtmosphere(0);
