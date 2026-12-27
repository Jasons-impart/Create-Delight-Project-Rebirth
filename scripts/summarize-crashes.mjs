import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

// Only emit known categories, never player lists, paths or arbitrary exception text.
export function classify(text) {
  if (/^Description: Watching Server$/m.test(text) && text.includes("ServerHangWatchdog")) return "watchdog";
  if (/^Description: Ticking block entity$/m.test(text) &&
      ["Slot 9 not in valid range - [0,9)", "PackageItem.getContents",
       "PackagerBlockEntity.unwrapBox", "ChuteBlockEntity.handleDownwardOutput"]
        .every(fragment => text.includes(fragment))) return "chute-package";
  if (text.includes("carryonaerocompat.mixins.json:PickupHandlerMixin") &&
      text.includes("failed injection check")) return "carry-on-aero";
  if (text.includes("Mod createthrusters only supports create_connected")) return "thrusters-connected";
  if (text.includes("java.lang.IllegalStateException: Failed to initialize server")) return "init-unknown";
  return "other";
}

export function summarize(reports) {
  const counts = {};
  const timeline = [];
  for (const { time, kind } of [...reports].sort((a, b) => a.time.localeCompare(b.time))) {
    counts[kind] = (counts[kind] ?? 0) + 1;
    const entry = { time, kind };
    const prev = timeline.at(-1);
    if (kind === "watchdog" && prev && prev.kind !== "watchdog") {
      // Treat server wall times as a single clock, independent of the reader's zone.
      const gap = (Date.parse(time + "Z") - Date.parse(prev.time + "Z")) / 1000;
      if (gap > 0 && gap <= 90) entry.secondsAfterPrevious = gap;
    }
    timeline.push(entry);
  }
  return { counts, timeline };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const dir = process.argv[2];
  if (!dir) throw new Error("Usage: node scripts/summarize-crashes.mjs <crash-reports>");
  const reports = [];
  for (const file of await readdir(dir, { withFileTypes: true })) {
    const match = /^crash-(\d{4}-\d\d-\d\d)_(\d\d\.\d\d\.\d\d)-(?:server|fml)\.txt$/.exec(file.name);
    if (!file.isFile() || !match) continue;
    const time = match[1] + "T" + match[2].replaceAll(".", ":");
    const kind = classify(await readFile(join(dir, file.name), "utf8"));
    reports.push({ time, kind });
  }
  console.log(JSON.stringify(summarize(reports), null, 2));
}
