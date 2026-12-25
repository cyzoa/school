// X ID session consumer for a STARON site with an account
// (School / X Card / SIMM). Same contract as PRIME:
//  - STAY redirects back with a 5-minute single-use token in the URL
//    fragment (#xid_token=...). The page script strips it immediately
//    and POSTs it here exactly once.
//  - This server verifies signature/issuer/audience/expiry, then asks
//    STAY introspection (HMAC-signed, secret never travels) to consume
//    the jti once and recheck age gate + connection + session_version.
//  - It then sets its own 12h httpOnly cookie. GET rechecks
//    introspection every time, so disconnecting in STAY revokes here
//    immediately. DELETE clears the local cookie only.
// Identity + age status only. No email, memory, or relationship data.
// Missing/short XID_TOKEN_SIGNING_SECRET = fail closed (503).
const ISSUER = "https://stay.staron.life/xid";
const INTROSPECT_URL = "https://stay.staron.life/api/public/xid/introspect";
const COOKIE_TTL_SECONDS = 12 * 60 * 60;
const enc = new TextEncoder();
const b64url = (buf) => Buffer.from(buf).toString("base64url");
const fromB64url = (s) => Buffer.from(s, "base64url");

function requireSecret(secret) {
  if (typeof secret !== "string" || secret.length < 32) throw Error("xid_signing_secret_unavailable");
  return secret;
}
async function hmac(secret, data) {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(data)));
}
function timingSafeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

export async function verifyHandoffToken(token, { secret, site, now = Date.now() } = {}) {
  requireSecret(secret);
  const parts = String(token ?? "").split(".");
  if (parts.length !== 3) throw Error("xid_token_malformed");
  let header, claims;
  try {
    header = JSON.parse(fromB64url(parts[0]).toString("utf8"));
    claims = JSON.parse(fromB64url(parts[1]).toString("utf8"));
  } catch { throw Error("xid_token_malformed"); }
  if (header.alg !== "HS256" || header.typ !== "XID") throw Error("xid_token_alg_rejected");
  const sig = await hmac(secret, `${parts[0]}.${parts[1]}`);
  if (!timingSafeEqual(sig, new Uint8Array(fromB64url(parts[2])))) throw Error("xid_token_signature_invalid");
  const nowSec = Math.floor(now / 1000);
  if (claims.iss !== ISSUER) throw Error("xid_token_issuer_invalid");
  if (claims.aud !== site || claims.site !== site) throw Error("xid_token_wrong_audience");
  if (!claims.exp || claims.exp <= nowSec) throw Error("xid_token_expired");
  if (!claims.iat || claims.iat > nowSec + 60 || claims.exp - claims.iat > 600) throw Error("xid_token_ttl_invalid");
  if (claims.age_status !== "active" || claims.connected !== true) throw Error("xid_blocked:age_gate");
  if (!claims.sub || !claims.jti) throw Error("xid_token_subject_missing");
  return claims;
}

export async function introspect({ secret, site, claims, mode, fetchFn = fetch, now = Date.now() }) {
  requireSecret(secret);
  const body = JSON.stringify({
    sub: claims.sub, site, mode,
    jti: claims.jti, exp: claims.exp, sv: claims.sv ?? 1,
  });
  const ts = Math.floor(now / 1000);
  const sig = [...(await hmac(secret, `xid-introspect-v1.${ts}.${body}`))]
    .map((b) => b.toString(16).padStart(2, "0")).join("");
  const res = await fetchFn(INTROSPECT_URL, {
    method: "POST",
    headers: { "content-type": "application/json", "x-xid-timestamp": String(ts), "x-xid-signature": sig },
    body,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.active !== true) throw Error(data.reason ?? "xid_introspection_failed");
  return data;
}

export async function mintSessionCookie({ secret, site, sub, sv, now = Date.now() }) {
  requireSecret(secret);
  const exp = Math.floor(now / 1000) + COOKIE_TTL_SECONDS;
  const body = b64url(enc.encode(JSON.stringify({ sub, site, sv: sv ?? 1, exp })));
  const sig = b64url(await hmac(secret, `xid-session-v1.${body}`));
  return { value: `${body}.${sig}`, exp };
}
export async function readSessionCookie(value, { secret, site, now = Date.now() } = {}) {
  requireSecret(secret);
  const parts = String(value ?? "").split(".");
  if (parts.length !== 2) throw Error("xid_session_malformed");
  const sig = await hmac(secret, `xid-session-v1.${parts[0]}`);
  if (!timingSafeEqual(sig, new Uint8Array(fromB64url(parts[1])))) throw Error("xid_session_signature_invalid");
  let claims;
  try { claims = JSON.parse(fromB64url(parts[0]).toString("utf8")); } catch { throw Error("xid_session_malformed"); }
  if (claims.site !== site) throw Error("xid_session_wrong_site");
  if (!claims.exp || claims.exp <= Math.floor(now / 1000)) throw Error("xid_session_expired");
  return claims;
}
export function cookieName(site) { return `xid_session_${site.replace(/-/g, "_")}`; }
export function setCookieHeader(site, value) {
  return `${cookieName(site)}=${value}; Path=/; Max-Age=${COOKIE_TTL_SECONDS}; HttpOnly; Secure; SameSite=Lax`;
}
export function clearCookieHeader(site) {
  return `${cookieName(site)}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax`;
}
