#!/usr/bin/env node
import { mkdtempSync, writeFileSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { markSent } from "./release-alerts.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const fixtures = join(root, "scripts", "fixtures");
const require = createRequire(import.meta.url);

function run(args, options) {
  const result = spawnSync(process.execPath, ((options && options.execArgs) || []).concat(["scripts/release-alerts.mjs"], args), {
    cwd: root,
    encoding: "utf8",
    env: (options && options.env) || process.env
  });
  if (result.status !== 0) {
    throw new Error((result.stderr || result.stdout || "release-alerts failed").trim());
  }
  return JSON.parse(result.stdout.trim().split("\n").pop());
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function readJson(path) {
  return JSON.parse(readFileSync(path, "utf8"));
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

const liveSentFile = join(dir, "live-sent.json");
writeFileSync(liveSentFile, JSON.stringify({ keys: [] }) + "\n");
const liveLocalSeed = run([
  "--seed",
  "--after-catalogue", join(fixtures, "catalogue-before.json"),
  "--kv-file", join(fixtures, "push-subs-mock.json"),
  "--sent-file", liveSentFile,
  "--skip-wait"
]);
assert(liveLocalSeed.seed === true, "local live seed should seed");
assert(liveLocalSeed.alerted.length === 0, "local live seed must not alert");
assert(readJson(liveSentFile).keys.indexOf("sent:already-live-book") !== -1, "local live seed should persist sent:<slug> in the sent file");

const remotePuts = [];
const originalFetch = globalThis.fetch;
globalThis.fetch = async function (url, options) {
  const href = String(url);
  if (href.indexOf("https://api.cloudflare.com/") !== 0) {
    throw new Error("unexpected fetch in markSent unit test: " + href);
  }
  const method = (options && options.method) || "GET";
  const match = href.match(/\/values\/([^?]+)/);
  const key = match ? decodeURIComponent(match[1]) : "";
  if (method === "PUT") {
    remotePuts.push({ key: key, body: String((options && options.body) || "") });
    return new Response("{}", { status: 200 });
  }
  throw new Error("unexpected Cloudflare KV call in markSent unit test: " + method + " " + href);
};

const remoteStore = {
  kvFile: "",
  sentFile: "",
  remote: { accountId: "acct", token: "token", namespaceId: "ns" },
  sent: new Set(["sent:already-live-book"])
};
await markSent(remoteStore, "soon-to-be-live");
globalThis.fetch = originalFetch;
assert(remoteStore.sent.has("sent:soon-to-be-live"), "markSent should keep store.sent in sync in memory");
assert(remotePuts.length === 1 && remotePuts[0].key === "sent:soon-to-be-live", "markSent should call putRemoteValue when store.remote is active and store.sent is populated");
assert(remotePuts[0].body.indexOf("soon-to-be-live") !== -1, "remote sent marker should include the slug");

const mockKvFile = join(dir, "remote-kv.json");
writeFileSync(mockKvFile, JSON.stringify({ keys: {}, puts: [] }) + "\n");
const mockModule = join(dir, "mock-cloudflare-kv.mjs");
writeFileSync(mockModule, [
  "import { readFileSync, writeFileSync } from \"node:fs\";",
  "const kvPath = process.env.MOCK_KV_FILE;",
  "function load() { return JSON.parse(readFileSync(kvPath, \"utf8\")); }",
  "function save(data) { writeFileSync(kvPath, JSON.stringify(data)); }",
  "const originalFetch = globalThis.fetch;",
  "globalThis.fetch = async function (url, options) {",
  "  const href = String(url);",
  "  if (href.indexOf(\"https://api.cloudflare.com/\") !== 0) return originalFetch(url, options);",
  "  const data = load();",
  "  const method = (options && options.method) || \"GET\";",
  "  if (href.indexOf(\"/keys?\") !== -1) {",
  "    const prefix = new URL(href).searchParams.get(\"prefix\") || \"\";",
  "    const result = Object.keys(data.keys).filter(function (name) { return name.indexOf(prefix) === 0; }).map(function (name) { return { name: name }; });",
  "    return new Response(JSON.stringify({ success: true, result: result, result_info: { cursor: \"\" } }), { status: 200, headers: { \"Content-Type\": \"application/json\" } });",
  "  }",
  "  const match = href.match(/\\/values\\/([^?]+)/);",
  "  const key = match ? decodeURIComponent(match[1]) : \"\";",
  "  if (method === \"PUT\") {",
  "    data.keys[key] = String((options && options.body) || \"\");",
  "    data.puts = (data.puts || []).concat([key]);",
  "    save(data);",
  "    return new Response(\"{}\", { status: 200 });",
  "  }",
  "  if (!(key in data.keys)) return new Response(\"not found\", { status: 404 });",
  "  return new Response(data.keys[key], { status: 200 });",
  "};",
  ""
].join("\n"));

const webpush = require("web-push");
const vapid = webpush.generateVAPIDKeys();
const remoteEnv = Object.assign({}, process.env, {
  MOCK_KV_FILE: mockKvFile,
  CF_ACCOUNT_ID: "acct",
  CF_API_TOKEN: "token",
  PUSH_SUBS_NAMESPACE_ID: "ns",
  VAPID_PUBLIC_KEY: vapid.publicKey,
  VAPID_PRIVATE_KEY: vapid.privateKey,
  VAPID_SUBJECT: "mailto:test@example.com"
});
const remoteRun = {
  execArgs: ["--import", pathToFileURL(mockModule).href],
  env: remoteEnv
};

const remoteSeed = run([
  "--after-catalogue", join(fixtures, "catalogue-before.json"),
  "--skip-wait"
], remoteRun);
assert(remoteSeed.seed === true, "empty remote KV should seed");
assert(remoteSeed.marked.indexOf("already-live-book") !== -1, "remote seed should mark the already live book");
assert(remoteSeed.alerted.length === 0, "remote seed must not alert");
const afterSeedKv = readJson(mockKvFile);
assert(afterSeedKv.puts.indexOf("sent:already-live-book") !== -1, "remote seed should write sent:<slug> through putRemoteValue");
assert(typeof afterSeedKv.keys["sent:already-live-book"] === "string", "remote seed should persist the sent marker in KV");

const remoteSend = run([
  "--before-catalogue", join(fixtures, "catalogue-before.json"),
  "--after-catalogue", join(fixtures, "catalogue-after-single.json"),
  "--skip-wait"
], remoteRun);
assert(remoteSend.seed === false, "remote KV with sent markers should leave seed mode");
assert(remoteSend.alerted.length === 1 && remoteSend.alerted[0] === "soon-to-be-live", "remote send should alert the newly live book");
assert(remoteSend.send.matched === 0, "remote send test must not target real subscribers");
const afterSendKv = readJson(mockKvFile);
assert(afterSendKv.puts.indexOf("sent:soon-to-be-live") !== -1, "remote send should write sent:<slug> through putRemoteValue");
assert(typeof afterSendKv.keys["sent:soon-to-be-live"] === "string", "remote send should persist the new sent marker in KV");

const remoteAlready = run([
  "--before-catalogue", join(fixtures, "catalogue-before.json"),
  "--after-catalogue", join(fixtures, "catalogue-after-single.json"),
  "--skip-wait"
], remoteRun);
assert(remoteAlready.alerted.length === 0, "remote already-sent books must not alert again");

console.log(JSON.stringify({
  ok: true,
  seed: seed,
  single: { alerted: single.alerted, body: single.alert.body, matched: single.send.matched },
  multi: { alerted: multi.alerted, body: multi.alert.body },
  alreadySent: already.alerted,
  autoSeed: autoSeed.seed,
  localLiveSeed: readJson(liveSentFile).keys,
  remoteMarkSentPuts: remotePuts.map(function (item) { return item.key; }),
  remoteSeed: { marked: remoteSeed.marked, puts: afterSeedKv.puts },
  remoteSend: { alerted: remoteSend.alerted, puts: afterSendKv.puts },
  remoteAlreadySent: remoteAlready.alerted
}, null, 2));
