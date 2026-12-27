import test from "node:test";
import assert from "node:assert/strict";
import { classify, summarize } from "./summarize-crashes.mjs";

test("require the complete package signature, including the chute", () => {
  const stack = "Description: Ticking block entity\r\nSlot 9 not in valid range - [0,9)\nPackageItem.getContents\nPackagerBlockEntity.unwrapBox";
  assert.equal(classify(stack), "other");
  assert.equal(classify(stack + "\nChuteBlockEntity.handleDownwardOutput"), "chute-package");
});

test("distinguish startup, mixin and watchdog reports", () => {
  assert.equal(classify("Mod createthrusters only supports create_connected 1.2.0 or above"), "thrusters-connected");
  assert.equal(classify("carryonaerocompat.mixins.json:PickupHandlerMixin from mod carryonaerocompat failed injection check"), "carry-on-aero");
  assert.equal(classify("java.lang.IllegalStateException: Failed to initialize server"), "init-unknown");
  assert.equal(classify("Description: Watching Server\nServerHangWatchdog"), "watchdog");
});

test("sort across midnight and annotate only the next watchdog within 90 seconds", () => {
  const input = [
    ["2026-12-26T23:59:59", "other"], ["2026-12-27T00:01:00", "watchdog"],
    ["2026-12-27T00:01:01", "watchdog"], ["2026-12-27T00:01:02", "other"],
    ["2026-12-27T00:02:33", "watchdog"]
  ].map(([time, kind]) => ({ time, kind }));
  const { counts, timeline } = summarize(input.reverse());
  assert.deepEqual(counts, { other: 2, watchdog: 3 });
  assert.deepEqual(timeline.map(e => e.secondsAfterPrevious), [undefined, 61, undefined, undefined, undefined]);
});
