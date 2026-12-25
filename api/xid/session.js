/* LifeX School X ID session endpoint (Vercel serverless function).
 *
 * POST   { token }  exchange the 5-minute single-use STAY handoff token
 *                   (#xid_token fragment) for a 12h httpOnly School cookie
 * GET               recheck the cookie against STAY introspection
 * DELETE            clear the local cookie
 *
 * Identity + age status only; no email, memory, or relationship data.
 * Required Vercel env (Production + Preview), value identical to STAY:
 *   XID_TOKEN_SIGNING_SECRET
 * Missing/short secret = 503 fail-closed; existing School login and
 * lesson unlock are unaffected.
 *
 * This repo has no package.json "type": "module" (api/unlock.js is
 * CommonJS), so this entry stays CommonJS and dynamic-imports the ESM
 * handler factory from api/_lib/. */
let handlerPromise = null;

module.exports = async (req, res) => {
  if (!handlerPromise) {
    handlerPromise = import("../_lib/xid-session-handler.mjs").then((m) =>
      m.makeXidSessionHandler({ site: "school" })
    );
  }
  const handler = await handlerPromise;
  return handler(req, res);
};
