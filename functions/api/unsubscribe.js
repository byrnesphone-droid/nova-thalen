import {
  allowedOrigin,
  json,
  methodNotAllowed,
  readJsonBody,
  requireStore,
  subscriptionKey,
  validEndpoint
} from "./_lib.js";

export async function onRequest(context) {
  const { request, env } = context;
  if (request.method !== "POST") return methodNotAllowed();
  if (!allowedOrigin(request)) return json({ ok: false, error: "Forbidden" }, 403);
  const missing = requireStore(env);
  if (missing) return missing;

  const parsed = await readJsonBody(request);
  if (parsed.error) return parsed.error;
  if (!validEndpoint(parsed.data.endpoint)) {
    return json({ ok: false, error: "Invalid subscription" }, 400);
  }

  const key = await subscriptionKey(parsed.data.endpoint);
  try {
    await env.PUSH_SUBS.delete(key);
  } catch (error) {
    return json({ ok: false, error: "Could not remove subscription" }, 500);
  }
  return json({ ok: true }, 200);
}

export async function onRequestPost(context) {
  return onRequest(context);
}
