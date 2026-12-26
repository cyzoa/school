// Framework-thin handler: wired from api/xid/session.js (Vercel).
// Kept under api/_lib/ so Vercel does not route it as its own function
// or serve it as a static file.
// Env: XID_TOKEN_SIGNING_SECRET (server-only, >=32 chars, same value
// as STAY). Missing = 503 fail closed; existing site login unaffected.
import {
  verifyHandoffToken, introspect, mintSessionCookie, readSessionCookie,
  cookieName, setCookieHeader, clearCookieHeader,
} from "./xid-session.mjs";

export function makeXidSessionHandler({ site, secret = process.env.XID_TOKEN_SIGNING_SECRET, fetchFn = fetch } = {}) {
  return async function handler(req, res) {
    const json = (status, obj, headers = {}) => {
      res.writeHead(status, { "content-type": "application/json", "cache-control": "no-store", ...headers });
      res.end(JSON.stringify(obj));
    };
    try {
      if (req.method === "POST") {
        let body = "";
        for await (const chunk of req) body += chunk;
        const { token } = JSON.parse(body || "{}");
        const claims = await verifyHandoffToken(token, { secret, site });
        const checked = await introspect({ secret, site, claims, mode: "exchange", fetchFn });
        const cookie = await mintSessionCookie({ secret, site, sub: claims.sub, sv: checked.session_version });
        return json(200, { connected: true, site }, { "set-cookie": setCookieHeader(site, cookie.value) });
      }
      if (req.method === "GET") {
        const raw = (req.headers.cookie ?? "").split(";").map((s) => s.trim())
          .find((s) => s.startsWith(`${cookieName(site)}=`));
        if (!raw) return json(401, { connected: false });
        const claims = await readSessionCookie(raw.slice(cookieName(site).length + 1), { secret, site });
        await introspect({ secret, site, claims: { ...claims, jti: undefined, exp: claims.exp }, mode: "session", fetchFn });
        return json(200, { connected: true, site });
      }
      if (req.method === "DELETE") {
        return json(200, { connected: false, site }, { "set-cookie": clearCookieHeader(site) });
      }
      return json(405, { connected: false, reason: "method_not_allowed" });
    } catch (e) {
      const reason = String(e?.message ?? "xid_failed");
      const status = reason === "xid_signing_secret_unavailable" ? 503 : 401;
      return json(status, { connected: false, reason }, { "set-cookie": clearCookieHeader(site) });
    }
  };
}
