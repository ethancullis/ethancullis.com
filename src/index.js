// Password lock: every request needs HTTP Basic Auth before any page is served.
// Password lives in the SITE_PASSWORD secret (Cloudflare dashboard > Worker > Settings > Variables and Secrets).
// To unlock the site publicly, set LOCKED to false (or remove this file and "main" from wrangler.jsonc).
const LOCKED = false;
const USER = "ethan";

function unauthorized() {
  return new Response("This site is private for now.", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="ethancullis.com", charset="UTF-8"',
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

function safeEqual(a, b) {
  const ea = new TextEncoder().encode(a);
  const eb = new TextEncoder().encode(b);
  if (ea.length !== eb.length) return false;
  let diff = 0;
  for (let i = 0; i < ea.length; i++) diff |= ea[i] ^ eb[i];
  return diff === 0;
}

export default {
  async fetch(request, env) {
    if (LOCKED) {
      if (!env.SITE_PASSWORD) return unauthorized(); // fail closed if the secret is missing
      const header = request.headers.get("Authorization") || "";
      if (!header.startsWith("Basic ")) return unauthorized();
      let decoded = "";
      try { decoded = atob(header.slice(6)); } catch { return unauthorized(); }
      const i = decoded.indexOf(":");
      const user = decoded.slice(0, i);
      const pass = decoded.slice(i + 1);
      if (i < 0 || !safeEqual(user, USER) || !safeEqual(pass, env.SITE_PASSWORD)) return unauthorized();
    }
    const res = await env.ASSETS.fetch(request);
    if (!LOCKED) return res;
    const out = new Response(res.body, res);
    out.headers.set("X-Robots-Tag", "noindex, nofollow");
    out.headers.set("Cache-Control", "private, no-store");
    return out;
  },
};
