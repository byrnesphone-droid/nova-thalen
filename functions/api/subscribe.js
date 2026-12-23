import {
  allowedOrigin,
  json,
  methodNotAllowed,
  readJsonBody,
  requireStore,
  subscriptionKey,
  validEndpoint,
  validKeys
} from "./_lib.js";

export async function onRequest(context) {
  const { request, env } = context;
  if (request.method !== "POST") return methodNotAllowed();
  if (!allowedOrigin(request)) return json({ ok: false, error: "Forbidden" }, 403);
  const missing = requireStore(env);
  if (missing) return missing;

  const parsed = await readJsonBody(request);
  if (parsed.error) return parsed.error;
  const body = parsed.data;
  if (!validEndpoint(body.endpoint) || !validKeys(body.keys)) {
    return json({ ok: false, error: "Invalid subscription" }, 400);
  }

  const key = await subscriptionKey(body.endpoint);
  const now = new Date().toISOString();
  let createdAt = now;
  try {
    const existing = await env.PUSH_SUBS.get(key, "json");
    if (existing && existing.createdAt) createdAt = existing.createdAt;
  } catch (error) {
    createdAt = now;
  }

  const record = {
    endpoint: body.endpoint,
    keys: { p256dh: body.keys.p256dh, auth: body.keys.auth },
    createdAt: createdAt,
    updatedAt: now
  };

  try {
    await env.PUSH_SUBS.put(key, JSON.stringify(record));
  } catch (error) {
    return json({ ok: false, error: "Could not store subscription" }, 500);
  }
  return json({ ok: true }, 201);
}

export async function onRequestPost(context) {
  return onRequest(context);
}
