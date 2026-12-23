#!/usr/bin/env node
/* Send Nova Thalen browser release alerts. Never logs keys or full endpoints. */
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const require = createRequire(import.meta.url);
const CONCURRENCY = 8;

export function usage() {
  return [
    "Usage: node scripts/push-send.mjs --title <text> --body <text> --url <https://novathalen.com/...> [--dry-run] [--kv-file <path>]",
    "Env: CF_ACCOUNT_ID, CF_API_TOKEN, PUSH_SUBS_NAMESPACE_ID, VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, VAPID_SUBJECT"
  ].join("\n");
}

function parseArgs(argv) {
  const out = { title: "", body: "", url: "https://novathalen.com/", dryRun: false, kvFile: "" };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--dry-run") out.dryRun = true;
    else if (arg === "--title") out.title = argv[++i] || "";
    else if (arg === "--body") out.body = argv[++i] || "";
    else if (arg === "--url") out.url = argv[++i] || "";
    else if (arg === "--kv-file") out.kvFile = argv[++i] || "";
    else if (arg === "--help" || arg === "-h") out.help = true;
    else throw new Error("Unknown argument: " + arg);
  }
  return out;
}

export function redact(value) {
  const text = String(value || "");
  if (text.length <= 12) return "[redacted]";
  return text.slice(0, 8) + "…" + text.slice(-4);
}

export function requireEnv(name, needed) {
  const value = process.env[name];
  if (needed && !value) throw new Error("Missing env " + name);
  return value || "";
}

export function sameSiteUrl(candidate) {
  try {
    const url = new URL(candidate);
    if (url.origin !== "https://novathalen.com" && url.origin !== "https://www.novathalen.com") {
      return "https://novathalen.com/";
    }
    return url.href;
  } catch (error) {
    return "https://novathalen.com/";
  }
}

export function kvConfigFromEnv() {
  return {
    accountId: requireEnv("CF_ACCOUNT_ID", true),
    token: requireEnv("CF_API_TOKEN", true),
    namespaceId: requireEnv("PUSH_SUBS_NAMESPACE_ID", true)
  };
}

async function cfFetch(path, token, options) {
  const response = await fetch("https://api.cloudflare.com/client/v4" + path, Object.assign({
    headers: { Authorization: "Bearer " + token }
  }, options || {}));
  if (options && options.raw) return response;
  const data = await response.json().catch(function () { return {}; });
  if (!response.ok || data.success === false) {
    throw new Error("Cloudflare KV request failed (" + response.status + ")");
  }
  return data;
}

export async function listRemoteKeys(remote, prefix) {
  const names = [];
  let cursor = "";
  do {
    const query = new URLSearchParams({ limit: "1000" });
    if (cursor) query.set("cursor", cursor);
    if (prefix) query.set("prefix", prefix);
    const listed = await cfFetch(
      "/accounts/" + remote.accountId + "/storage/kv/namespaces/" + remote.namespaceId + "/keys?" + query.toString(),
      remote.token
    );
    const keys = Array.isArray(listed.result) ? listed.result : [];
    keys.forEach(function (item) {
      if (item && item.name) names.push(item.name);
    });
    cursor = listed.result_info && listed.result_info.cursor ? listed.result_info.cursor : "";
  } while (cursor);
  return names;
}

export async function getRemoteValue(remote, key) {
  const response = await fetch(
    "https://api.cloudflare.com/client/v4/accounts/" + remote.accountId + "/storage/kv/namespaces/" + remote.namespaceId + "/values/" + encodeURIComponent(key),
    { headers: { Authorization: "Bearer " + remote.token } }
  );
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("Cloudflare KV value read failed (" + response.status + ")");
  return response.text();
}

export async function putRemoteValue(remote, key, value) {
  const response = await fetch(
    "https://api.cloudflare.com/client/v4/accounts/" + remote.accountId + "/storage/kv/namespaces/" + remote.namespaceId + "/values/" + encodeURIComponent(key),
    {
      method: "PUT",
      headers: {
        Authorization: "Bearer " + remote.token,
        "Content-Type": "text/plain"
      },
      body: value
    }
  );
  if (!response.ok) throw new Error("Cloudflare KV write failed (" + response.status + ")");
}

export async function deleteRemoteValue(remote, key) {
  const response = await fetch(
    "https://api.cloudflare.com/client/v4/accounts/" + remote.accountId + "/storage/kv/namespaces/" + remote.namespaceId + "/values/" + encodeURIComponent(key),
    { method: "DELETE", headers: { Authorization: "Bearer " + remote.token } }
  );
  if (!response.ok && response.status !== 404) {
    throw new Error("Cloudflare KV delete failed (" + response.status + ")");
  }
}

export async function listRemoteRecords(remote) {
  const records = [];
  const names = await listRemoteKeys(remote, "sub:");
  for (const name of names) {
    const text = await getRemoteValue(remote, name);
    if (text == null) continue;
    try {
      records.push({ key: name, value: JSON.parse(text) });
    } catch (error) {
      records.push({ key: name, value: null });
    }
  }
  return records;
}

export function loadFileRecords(path) {
  const raw = JSON.parse(readFileSync(path, "utf8"));
  const rows = Array.isArray(raw) ? raw : raw.keys || raw.records || [];
  return rows.map(function (row, index) {
    if (row && row.value) return { key: row.key || row.name || "sub:file-" + index, value: row.value };
    return { key: (row && row.key) || "sub:file-" + index, value: row };
  }).filter(function (row) {
    return String(row.key || "").indexOf("sub:") === 0 || !row.key;
  });
}

async function mapPool(items, limit, worker) {
  const results = [];
  let next = 0;
  async function run() {
    while (next < items.length) {
      const index = next;
      next += 1;
      results[index] = await worker(items[index], index);
    }
  }
  const runners = [];
  for (let i = 0; i < Math.min(limit, items.length); i += 1) runners.push(run());
  await Promise.all(runners);
  return results;
}

function loadWebPush() {
  try {
    return require("web-push");
  } catch (error) {
    return require(join(dirname(fileURLToPath(import.meta.url)), "node_modules", "web-push"));
  }
}

export async function sendPush(options) {
  const kvFile = options.kvFile || process.env.PUSH_KV_FILE || "";
  let records;
  let remote = null;
  if (kvFile) {
    records = loadFileRecords(kvFile);
  } else {
    remote = kvConfigFromEnv();
    records = await listRemoteRecords(remote);
  }

  const matched = records.filter(function (row) {
    return row.value && row.value.endpoint && row.value.keys;
  });

  if (options.dryRun) {
    return { dryRun: true, listed: records.length, matched: matched.length };
  }

  const publicKey = requireEnv("VAPID_PUBLIC_KEY", true);
  const privateKey = requireEnv("VAPID_PRIVATE_KEY", true);
  const subject = requireEnv("VAPID_SUBJECT", true);
  const webpush = loadWebPush();
  webpush.setVapidDetails(subject, publicKey, privateKey);

  const payload = JSON.stringify({
    title: options.title,
    body: options.body,
    url: sameSiteUrl(options.url)
  });

  let sent = 0;
  let failed = 0;
  let removed = 0;

  await mapPool(matched, CONCURRENCY, async function (row) {
    const subscription = {
      endpoint: row.value.endpoint,
      keys: row.value.keys
    };
    try {
      await webpush.sendNotification(subscription, payload);
      sent += 1;
    } catch (error) {
      const status = error && error.statusCode;
      if (status === 404 || status === 410) {
        if (remote) await deleteRemoteValue(remote, row.key);
        removed += 1;
      } else {
        failed += 1;
        console.error("Send failed for " + redact(row.key) + (status ? " status " + status : ""));
      }
    }
  });

  return { sent: sent, failed: failed, removed: removed, matched: matched.length };
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    console.log(usage());
    return;
  }
  if (!args.dryRun && (!args.title || !args.body)) throw new Error("--title and --body are required unless --dry-run");
  const result = await sendPush(args);
  console.log(JSON.stringify(result));
}

const invokedDirectly = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (invokedDirectly) {
  main().catch(function (error) {
    console.error(error && error.message ? error.message : "push-send failed");
    process.exitCode = 1;
  });
}
