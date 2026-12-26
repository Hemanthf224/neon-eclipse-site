import test from "node:test";
import assert from "node:assert/strict";
import {
  useGameStore as store,
  nextFlash,
  steppedPose,
} from "../src/store/gameStore.ts";
test("impacts and pause", () => {
  const s = store.getState();
  for (const kind of ["slam", "finisher", "dodge"]) {
    s.impact(kind);
    assert.deepEqual(
      [nextFlash(s.live), nextFlash(s.live), nextFlash(s.live)],
      [2, 1, 0],
    );
  }
  s.toggle("photo");
  s.impact("slam");
  assert.equal(nextFlash(s.live), 0);
  s.toggle("photo");
  s.toggle("flashes");
  s.impact("slam");
  assert.equal(nextFlash(s.live), 0);
});
test("collection, cycling and pose sampling", () => {
  const s = store.getState();
  assert.equal(s.weather, "GOLDEN_HOUR");
  for (let i = -1; i < 14; i++) s.collect(i);
  assert.equal(store.getState().bots, 4095);
  for (let i = 0; i < 3; i++) {
    s.cyclePreset();
    s.cycleWeather();
    s.cycleStyle();
  }
  s.cycleWeather();
  assert.equal(store.getState().visualMode, "CINEMATIC_REALISM");
  assert.equal(store.getState().activity, "FREE_ROAM");
  s.setMission("TEST");
  assert.equal(store.getState().activity, "MISSION");
  s.setMission(null);
  assert.equal(store.getState().activity, "FREE_ROAM");
  assert.equal(store.getState().preset, "HIGH");
  assert.equal(store.getState().weather, "GOLDEN_HOUR");
  assert.equal(steppedPose(0.08), 0);
  assert.equal(steppedPose(1.04), 1);
});


