/* LifeX School — paid lesson unlock (Vercel serverless function).
 *
 * Why a server function: cyzoa/school is a PUBLIC repository and the site
 * is static, so locked lesson bodies must never be committed or shipped
 * in a public file. They live in private storage and are returned only
 * after Polar validates the buyer's license key.
 *
 * Required Vercel environment variables (Production + Preview):
 *   POLAR_ORGANIZATION_ID        STARON organization id (Polar Settings)
 *   POLAR_BENEFIT_DISCOVERY      license-key benefit id on DISCOVERY product
 *   POLAR_BENEFIT_CREATE         license-key benefit id on CREATE product
 *   POLAR_BENEFIT_BUILD          license-key benefit id on BUILD product
 *   POLAR_BENEFIT_BUNDLE         license-key benefit id on bundle product
 *   LESSONS_CONTENT_URL          private URL of lessons-content.json
 *   LESSONS_CONTENT_TOKEN        bearer token for that URL (optional;
 *                                LESSON_CONTENT_TOKEN is also accepted)
 *
 * Until these are set the endpoint answers 503 (fail-closed) and the page
 * honestly shows purchases as opening soon.
 *
 * Honest limit: once a valid key unlocks lessons in a browser, that reader
 * can copy the text. This stops casual access without paying; it cannot
 * stop a paying reader from sharing what they read. */

const STEPS = ['discovery', 'create', 'build'];

async function validateKey(key, organizationId, benefitId) {
  const res = await fetch('https://api.polar.sh/v1/customer-portal/license-keys/validate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ key, organization_id: organizationId, benefit_id: benefitId })
  });
  if (!res.ok) return false;
  const data = await res.json().catch(() => null);
  return Boolean(data && data.status === 'granted' && data.benefit_id === benefitId);
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'method_not_allowed' });
    return;
  }
  const { step, key } = req.body || {};
  if (!STEPS.includes(step) || typeof key !== 'string' || !key.trim() || key.length > 200) {
    res.status(400).json({ error: 'bad_request' });
    return;
  }

  const orgId = process.env.POLAR_ORGANIZATION_ID;
  const benefitId = process.env['POLAR_BENEFIT_' + step.toUpperCase()];
  const bundleBenefitId = process.env.POLAR_BENEFIT_BUNDLE;
  const contentUrl = process.env.LESSONS_CONTENT_URL;
  if (!orgId || !benefitId || !contentUrl) {
    res.status(503).json({ error: 'not_configured' });
    return;
  }

  let granted = false;
  try {
    granted = await validateKey(key.trim(), orgId, benefitId);
    if (!granted && bundleBenefitId) {
      granted = await validateKey(key.trim(), orgId, bundleBenefitId);
    }
  } catch (e) {
    res.status(502).json({ error: 'polar_unreachable' });
    return;
  }
  if (!granted) {
    res.status(403).json({ error: 'key_not_valid_for_step' });
    return;
  }

  try {
    const headers = {};
    const contentToken = process.env.LESSONS_CONTENT_TOKEN || process.env.LESSON_CONTENT_TOKEN;
    if (contentToken) {
      headers.Authorization = 'Bearer ' + contentToken;
    }
    const contentRes = await fetch(contentUrl, { headers });
    if (!contentRes.ok) throw new Error('content fetch failed');
    const content = await contentRes.json();
    const lessons = content[step];
    if (!Array.isArray(lessons)) throw new Error('step missing in content');
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({ step, lessons });
  } catch (e) {
    res.status(502).json({ error: 'content_unavailable' });
  }
};
