#!/usr/bin/env node
import { mkdtempSync, writeFileSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const fixtures = join(root, "scripts", "fixtures");

function run(args) {
  const result = spawnSync(process.execPath, ["scripts/release-alerts.mjs"].concat(args), {
    cwd: root,
    encoding: "utf8"
  });
  if (result.status !== 0) {
    throw new Error((result.stderr || result.stdout || "release-alerts failed").trim());
  }
  return JSON.parse(result.stdout.trim().split("\n").pop());
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

const dir = mkdtempSync(join(tmpdir(), "nova-release-"));
const sentFile = join(dir, "sent.json");
writeFileSync(sentFile, JSON.stringify({ keys: [] }) + "\n");

const seed = run([
  "--dry-run",
  "--seed",
  "--after-catalogue", join(fixtures, "catalogue-before.json"),
  "--kv-file", join(fixtures, "push-subs-mock.json"),
  "--sent-file", sentFile,
  "--skip-wait"
]);
assert(seed.seed === true, "seed mode should seed");
assert(seed.marked.indexOf("already-live-book") !== -1, "seed should mark the already live book");
assert(seed.alerted.length === 0, "seed must not alert");

writeFileSync(sentFile, JSON.stringify({ keys: ["sent:already-live-book"] }) + "\n");

const single = run([
  "--dry-run",
  "--before-catalogue", join(fixtures, "catalogue-before.json"),
  "--after-catalogue", join(fixtures, "catalogue-after-single.json"),
  "--kv-file", join(fixtures, "push-subs-mock.json"),
  "--sent-file", sentFile,
  "--skip-wait"
]);
assert(single.alerted.length === 1 && single.alerted[0] === "soon-to-be-live", "single release should alert the newly live book");
assert(single.alert.url === "https://novathalen.com/books/soon-to-be-live/", "single release should open the book page");
assert(single.send.matched === 3, "single release dry-run should count every subscriber");

const multi = run([
  "--dry-run",
  "--before-catalogue", join(fixtures, "catalogue-before.json"),
  "--after-catalogue", join(fixtures, "catalogue-after-multi.json"),
  "--kv-file", join(fixtures, "push-subs-mock.json"),
  "--sent-file", sentFile,
  "--skip-wait"
]);
assert(multi.alerted.length === 4, "multi release should include books, a future series title and the boxset");
assert(multi.alert.body === "4 new Nova Thalen books are out now", "multi release should send one combined alert");
assert(multi.alert.url === "https://novathalen.com/", "combined alert should open the homepage");

writeFileSync(sentFile, JSON.stringify({ keys: ["sent:already-live-book", "sent:soon-to-be-live"] }) + "\n");
const already = run([
  "--dry-run",
  "--before-catalogue", join(fixtures, "catalogue-before.json"),
  "--after-catalogue", join(fixtures, "catalogue-after-single.json"),
  "--kv-file", join(fixtures, "push-subs-mock.json"),
  "--sent-file", sentFile,
  "--skip-wait"
]);
assert(already.alerted.length === 0, "already-sent books must not alert again");

const autoSeedFile = join(dir, "auto-seed.json");
writeFileSync(autoSeedFile, JSON.stringify({ keys: [] }) + "\n");
const autoSeed = run([
  "--dry-run",
  "--after-catalogue", join(fixtures, "catalogue-after-single.json"),
  "--kv-file", join(fixtures, "push-subs-mock.json"),
  "--sent-file", autoSeedFile,
  "--skip-wait"
]);
assert(autoSeed.seed === true, "first run with no sent keys should seed automatically");
assert(autoSeed.alerted.length === 0, "automatic seed must not alert");

console.log(JSON.stringify({
  ok: true,
  seed: seed,
  single: { alerted: single.alerted, body: single.alert.body, matched: single.send.matched },
  multi: { alerted: multi.alerted, body: multi.alert.body },
  alreadySent: already.alerted,
  autoSeed: autoSeed.seed
}, null, 2));
