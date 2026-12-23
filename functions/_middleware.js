const BLOCKED = [
  /^\/scripts(?:\/|$)/i,
  /^\/functions(?:\/|$)/i,
  /^\/wrangler\.toml$/i,
  /^\/package(?:-lock)?\.json$/i,
  /^\/node_modules(?:\/|$)/i,
  /^\/\.wrangler(?:\/|$)/i,
  /^\/\.dev\.vars$/i,
  /^\/PUSH\.md$/i
];

export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (BLOCKED.some(function (pattern) { return pattern.test(url.pathname); })) {
    return new Response("Not found", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  }
  return context.next();
}
