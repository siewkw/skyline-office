import { clearTerrace } from "../characters/life";
import { day, restoreDay } from "./day";
import { cozy } from "./cozy";
import { roomCount, restoreRooms } from "../furniture/rooms";
import { pending, tasks } from "./assignments";
import { seasonal } from "../scene/seasonal";
import { quality, setQuality } from "../scene/quality";
import { serializeDecor, restoreDecor, revision } from "./decor";
import {
  score,
  done,
  bonusGranted,
  decisionCount,
  signedCount,
  restoreRewards,
  goals,
  notices,
} from "./rewards";
import { used, restoreDeck, resetRequests } from "./decisions";
import { rootScenarios } from "../scenarios";
import { climate, weathers, syncClimate } from "../scene/atmosphere";
import { audio, mute, setVolume } from "../audio/soundscape";
export const preferences = { showAllNames: false };
export const key = "skyline-office-save-v1";
export let status = "Saving…";
export function serialize() {
  return {
    day: structuredClone(day),
    roomCount,
    chill: cozy.chill,
    score: { ...score },
    decor: serializeDecor(),
    done: [...done],
    bonusGranted,
    ...preferences,
    pending: pending.map((job) => ({ ...job })),
    decisionCount,
    signedCount,
    used: [...used],
    atmosphere: { ...climate },
    volume: audio.volume,
    quality,
    ...seasonal,
  };
}
const defaults = serialize();
let elapsed = 0,
  last = "";
function valid(d) {
  const c = d.atmosphere;
  return (
    Object.keys(d.score).length === 4 &&
    Object.keys(score).every(
      (k) =>
        Number.isFinite(d.score[k]) &&
        d.score[k] >= 0 &&
        (k === "budget" || d.score[k] <= 100),
    ) &&
    [d.signedCount, d.decisionCount].every(
      (n) => Number.isSafeInteger(n) && n >= 0,
    ) &&
    d.signedCount <= d.decisionCount &&
    Array.isArray(d.done) &&
    d.done.every((i) => Number.isInteger(i) && goals[i]) &&
    Array.isArray(d.used) &&
    d.used.every((id) => rootScenarios.some((s) => s.id === id)) &&
    Number.isFinite(c.hour) &&
    c.hour >= 0 &&
    c.hour < 24 &&
    weathers.includes(c.weather) &&
    typeof c.autoTime === "boolean" &&
    typeof c.autoWeather === "boolean" &&
    Number.isFinite(d.volume) &&
    d.volume >= 0 &&
    d.volume <= 1
  );
}
function apply(d) {
  restoreRewards(d);
  preferences.showAllNames = d.showAllNames === true;
  pending.length = 0;
  if (Array.isArray(d.pending))
    for (const job of d.pending) {
      if (
        typeof job?.name === "string" &&
        tasks.includes(job.task) &&
        Number.isFinite(job.remaining)
      )
        pending.push({ ...job });
    }
  restoreDecor(d.decor);
  restoreDeck(d.used);
  for (const k of Object.keys(climate)) climate[k] = d.atmosphere[k];
  setQuality(d.quality);
  seasonal.christmas = d.christmas !== false;
  seasonal.snow = d.snow !== false;
  cozy.chill = d.chill === true;
  restoreRooms(d.roomCount);
  restoreDay(d.day);
  syncClimate();
  mute(true);
  setVolume(d.volume);
}
export function restore(storage) {
  try {
    const d = JSON.parse((storage ?? localStorage).getItem(key));
    if (!d || !valid(d)) return false;
    apply(d);
    status = "Autosaved";
    return true;
  } catch {
    return false;
  }
}
function fingerprint() {
  return [
    revision,
    roomCount,
    cozy.chill,
    day.ended,
    JSON.stringify(day.desk),
    !!day.pending,
    decisionCount,
    done.size,
    bonusGranted,
    preferences.showAllNames,
    pending.length,
    used.size,
    climate.autoTime,
    climate.autoWeather,
    climate.weather,
    climate.autoTime ? "" : climate.hour,
    audio.volume,
    quality,
    seasonal.christmas,
    seasonal.snow,
  ].join("/");
}
export function save(storage) {
  elapsed = 0;
  last = fingerprint();
  try {
    (storage ?? localStorage).setItem(key, JSON.stringify(serialize()));
    status = "Autosaved";
  } catch {
    status = "Storage unavailable";
  }
}
export function autosave(dt) {
  elapsed += dt;
  if (elapsed >= 5 || last !== fingerprint()) save();
}
export function reset(storage) {
  clearTerrace();
  resetRequests();
  apply(defaults);
  elapsed = 0;
  last = fingerprint();
  try {
    (storage ?? localStorage).removeItem(key);
    status = "Save cleared";
  } catch {
    status = "Storage unavailable";
  }
  notices.push("Progress reset · Welcome back, Adrian!");
}
