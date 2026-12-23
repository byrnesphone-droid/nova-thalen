const ALLOWED_ORIGINS = {
  "https://novathalen.com": true,
  "https://www.novathalen.com": true
};

const MAX_BODY = 4096;

export function json(data, status) {
  return new Response(JSON.stringify(data), {
    status: status || 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}

export function allowedOrigin(request) {
  const origin = request.headers.get("Origin") || "";
  if (ALLOWED_ORIGINS[origin]) return true;
  try {
    const url = new URL(origin);
    const local = url.hostname === "localhost" || url.hostname === "127.0.0.1";
    return local && (url.protocol === "http:" || url.protocol === "https:");
  } catch (error) {
    return false;
  }
}

export function methodNotAllowed() {
  return json({ ok: false, error: "POST only" }, 405);
}

export async function readJsonBody(request) {
  const length = Number(request.headers.get("Content-Length") || "0");
  if (length > MAX_BODY) return { error: json({ ok: false, error: "Payload too large" }, 413) };
  const buffer = await request.arrayBuffer();
  if (buffer.byteLength > MAX_BODY) return { error: json({ ok: false, error: "Payload too large" }, 413) };
  if (!buffer.byteLength) return { error: json({ ok: false, error: "Invalid JSON" }, 400) };
  try {
    const text = new TextDecoder().decode(buffer);
    const data = JSON.parse(text);
    if (!data || typeof data !== "object" || Array.isArray(data)) {
      return { error: json({ ok: false, error: "Invalid JSON" }, 400) };
    }
    return { data: data };
  } catch (error) {
    return { error: json({ ok: false, error: "Invalid JSON" }, 400) };
  }
}

export function validEndpoint(endpoint) {
  if (typeof endpoint !== "string" || endpoint.length < 12 || endpoint.length > 2048) return false;
  try {
    const url = new URL(endpoint);
    return url.protocol === "https:";
  } catch (error) {
    return false;
  }
}

export function validKeys(keys) {
  if (!keys || typeof keys !== "object") return false;
  const p256dh = keys.p256dh;
  const auth = keys.auth;
  return typeof p256dh === "string" && p256dh.length >= 16 && p256dh.length <= 256
    && typeof auth === "string" && auth.length >= 8 && auth.length <= 128;
}

export async function subscriptionKey(endpoint) {
  const bytes = new TextEncoder().encode(endpoint);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  const hex = Array.from(new Uint8Array(digest)).map(function (byte) {
    return byte.toString(16).padStart(2, "0");
  }).join("");
  return "sub:" + hex;
}

export function requireStore(env) {
  if (!env || !env.PUSH_SUBS) return json({ ok: false, error: "Subscription store unavailable" }, 500);
  return null;
}
