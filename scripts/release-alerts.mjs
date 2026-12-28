#!/usr/bin/env node
/* Auto-send browser alerts when catalogue books or boxsets become live. */
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import {
  getRemoteValue,
  kvConfigFromEnv,
  listRemoteKeys,
  putRemoteValue,
  sendPush
} from "./push-send.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://novathalen.com";
const LIVE = { live: true, published: true };
const WAIT_MS = 120000;
const POLL_MS = 5000;

function usage() {
  return [
    "Usage: node scripts/release-alerts.mjs [--dry-run] [--seed] [--before <sha>] [--before-catalogue <path>] [--after-catalogue <path>] [--kv-file <path>] [--sent-file <path>] [--skip-wait]",
    "Detects catalogue books and boxsets that became live and alerts every subscriber."
  ].join("\n");
}

function parseArgs(argv) {
  const out = {
    dryRun: false,
    seed: false,
    skipWait: false,
    before: "",
    beforeCatalogue: "",
    afterCatalogue: "",
    kvFile: "",
    sentFile: ""
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--dry-run") out.dryRun = true;
    else if (arg === "--seed") out.seed = true;
    else if (arg === "--skip-wait") out.skipWait = true;
    else if (arg === "--before") out.before = argv[++i] || "";
    else if (arg === "--before-catalogue") out.beforeCatalogue = argv[++i] || "";
    else if (arg === "--after-catalogue") out.afterCatalogue = argv[++i] || "";
    else if (arg === "--kv-file") out.kvFile = argv[++i] || "";
    else if (arg === "--sent-file") out.sentFile = argv[++i] || "";
    else if (arg === "--help" || arg === "-h") out.help = true;
    else throw new Error("Unknown argument: " + arg);
  }
  return out;
}

function slugify(title) {
  return String(title || "")
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function itemSlug(item) {
  if (item && typeof item.slug === "string" && /^[a-z0-9-]+$/.test(item.slug)) return item.slug;
  return slugify(item && item.title);
}

function hasAmazonUrl(item) {
  return typeof item.amazon_uk === "string" && item.amazon_uk.indexOf("https://") === 0
    || typeof item.amazon_us === "string" && item.amazon_us.indexOf("https://") === 0;
}

function isReleased(item) {
  return !!(item && LIVE[item.status] && hasAmazonUrl(item));
}

export function catalogueItems(catalogue) {
  const items = [];
  (catalogue && catalogue.series || []).forEach(function (series) {
    (series.books || []).forEach(function (book) {
      if (book) items.push(book);
    });
    if (series && series.boxset) items.push(series.boxset);
  });
  return items;
}

function indexBySlug(catalogue) {
  const map = new Map();
  catalogueItems(catalogue).forEach(function (item) {
    const slug = itemSlug(item);
    if (slug) map.set(slug, item);
  });
  return map;
}

export function findNewReleases(beforeCatalogue, afterCatalogue) {
  const before = indexBySlug(beforeCatalogue || { series: [] });
  const releases = [];
  indexBySlug(afterCatalogue || { series: [] }).forEach(function (item, slug) {
    if (!isReleased(item)) return;
    const previous = before.get(slug);
    if (!previous || !isReleased(previous)) {
      releases.push({
        slug: slug,
        title: item.title || slug,
        url: SITE + "/books/" + slug + "/"
      });
    }
  });
  return releases;
}

export function liveItems(catalogue) {
  return catalogueItems(catalogue).filter(isReleased).map(function (item) {
    const slug = itemSlug(item);
    return { slug: slug, title: item.title || slug, url: SITE + "/books/" + slug + "/" };
  }).filter(function (item) { return item.slug; });
}

function readJson(path) {
  return JSON.parse(readFileSync(path, "utf8"));
}

function loadAfterCatalogue(args) {
  return readJson(args.afterCatalogue || join(root, "data", "catalogue.json"));
}

function loadBeforeCatalogue(args) {
  if (args.beforeCatalogue) return readJson(args.beforeCatalogue);
  const sha = args.before || process.env.GITHUB_EVENT_BEFORE || "";
  if (!sha || /^0+$/.test(sha)) return { series: [] };
  const text = execFileSync("git", ["show", sha + ":data/catalogue.json"], { cwd: root, encoding: "utf8" });
  return JSON.parse(text);
}

function loadSentFile(path) {
  if (!path || !existsSync(path)) return new Set();
  const raw = JSON.parse(readFileSync(path, "utf8"));
  const keys = Array.isArray(raw) ? raw : raw.keys || [];
  return new Set(keys.map(String));
}

function saveSentFile(path, sent) {
  if (!path) return;
  writeFileSync(path, JSON.stringify({ keys: Array.from(sent).sort() }, null, 2) + "\n");
}

async function listSentKeys(store) {
  if (store.sentFile) return loadSentFile(store.sentFile);
  if (store.kvFile) {
    const raw = readJson(store.kvFile);
    const keys = Array.isArray(raw) ? raw : raw.sent || raw.keys || [];
    return new Set(keys.map(function (item) {
      return typeof item === "string" ? item : item && item.name;
    }).filter(function (name) { return name && name.indexOf("sent:") === 0; }));
  }
  const names = await listRemoteKeys(store.remote, "sent:");
  return new Set(names);
}

async function hasSent(store, slug) {
  const key = "sent:" + slug;
  if (store.sent) return store.sent.has(key);
  const value = await getRemoteValue(store.remote, key);
  return value != null;
}

export async function markSent(store, slug) {
  const key = "sent:" + slug;
  if (store.sent) {
    store.sent.add(key);
    saveSentFile(store.sentFile, store.sent);
  }
  if (!store.remote) return;
  await putRemoteValue(store.remote, key, JSON.stringify({ slug: slug, sentAt: new Date().toISOString() }));
}

async function waitForPage(url) {
  const deadline = Date.now() + WAIT_MS;
  let last = 0;
  while (Date.now() < deadline) {
    try {
      const response = await fetch(url, { method: "GET", redirect: "follow" });
      last = response.status;
      if (response.status === 200) return true;
    } catch (error) {
      last = 0;
    }
    await new Promise(function (resolve) { setTimeout(resolve, POLL_MS); });
  }
  throw new Error("Timed out waiting for " + url + " (last status " + last + ")");
}

function alertCopy(releases) {
  if (releases.length === 1) {
    return {
      title: "New Nova Thalen release",
      body: releases[0].title + " is out now. High-heat alien romance for adult readers (18+).",
      url: releases[0].url
    };
  }
  return {
    title: "New Nova Thalen release",
    body: releases.length + " new Nova Thalen books are out now",
    url: SITE + "/"
  };
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    console.log(usage());
    return;
  }

  const after = loadAfterCatalogue(args);
  const store = {
    kvFile: args.kvFile || "",
    sentFile: args.sentFile || "",
    remote: null,
    sent: null
  };
  if (!args.dryRun && !store.kvFile && !store.sentFile) store.remote = kvConfigFromEnv();
  if (store.sentFile || store.kvFile || args.dryRun) {
    store.sent = await listSentKeys(store);
  } else {
    store.sent = await listSentKeys(store);
  }

  const alreadySeeded = Array.from(store.sent).some(function (key) { return String(key).indexOf("sent:") === 0; });
  const shouldSeed = args.seed || !alreadySeeded;

  if (shouldSeed) {
    const live = liveItems(after);
    if (!args.dryRun) {
      for (const item of live) await markSent(store, item.slug);
    }
    console.log(JSON.stringify({
      seed: true,
      dryRun: args.dryRun,
      marked: live.map(function (item) { return item.slug; }),
      alerted: []
    }));
    return;
  }

  const before = loadBeforeCatalogue(args);
  const detected = findNewReleases(before, after);
  const pending = [];
  for (const item of detected) {
    if (await hasSent(store, item.slug)) continue;
    pending.push(item);
  }

  if (!pending.length) {
    console.log(JSON.stringify({ seed: false, dryRun: args.dryRun, detected: detected.map(function (item) { return item.slug; }), alerted: [] }));
    return;
  }

  if (!args.skipWait && !args.dryRun) {
    for (const item of pending) await waitForPage(item.url);
  }

  const copy = alertCopy(pending);
  const sendResult = await sendPush({
    title: copy.title,
    body: copy.body,
    url: copy.url,
    dryRun: args.dryRun,
    kvFile: args.kvFile
  });

  if (!args.dryRun) {
    for (const item of pending) await markSent(store, item.slug);
  }

  console.log(JSON.stringify({
    seed: false,
    dryRun: args.dryRun,
    detected: detected.map(function (item) { return item.slug; }),
    alerted: pending.map(function (item) { return item.slug; }),
    alert: copy,
    send: sendResult
  }));
}

const invokedDirectly = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (invokedDirectly) {
  main().catch(function (error) {
    console.error(error && error.message ? error.message : "release-alerts failed");
    process.exitCode = 1;
  });
}
