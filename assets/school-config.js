/* LifeX School — Polar checkout configuration.
   Fill these in AFTER the Polar products are created in the STARON
   organization (dashboard or API). Until a checkout URL is set, the
   purchase button honestly shows "in preparation" instead of a fake link.
   Server-side values (organization id, benefit ids, private content URL)
   live in Vercel environment variables — see api/unlock.js. */
window.SCHOOL_POLAR = {
  checkout: {
    discovery: '', // $49 · ₩69,000 — Polar checkout link
    create: '',    // $49 · ₩69,000
    build: '',     // $59 · ₩79,000
    bundle: ''     // $119 · ₩159,000 — all three steps
  }
};
