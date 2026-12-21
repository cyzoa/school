/* STARON UNIVERSE menu — Gate A (2026-12-21).
   One identical copy lives at each host root (/, /x/, /prime-x/, /bridge/,
   /signal/) because each host rewrites its own root; tests assert the copies
   stay byte-identical. English label on every language variant. */
(function () {
  'use strict';
  var SITES = [
    { id: 'home',   name: 'STARON',          url: 'https://www.staron.life/',    light: 'green' },
    { id: 'stay',   name: 'STAY AURA WISE',  url: 'https://stay.staron.life/',   light: 'green' },
    { id: 'x',      name: 'X Card',          url: 'https://x.staron.life/',      light: 'green' },
    { id: 'decide', name: 'DECIDE',          url: 'https://decide.staron.life/', light: 'green' },
    { id: 'primex', name: 'PRIME-X',         url: 'https://primex.staron.life/', light: 'green' },
    { id: 'school', name: 'LIFEX SCHOOL',    url: 'https://school.staron.life/', light: 'green' },
    { id: 'bridge', name: 'Bridge',          url: 'https://bridge.staron.life/', light: 'green' },
    { id: 'signal', name: 'Signal',          url: 'https://signal.staron.life/', light: 'green' },
    { id: 'simm',   name: 'SIMM',            url: 'https://simm.staron.life/',   light: 'yellow', note: 'In preparation' }
  ];
  var PLANNED = ['Bruce', 'RIA', 'Meet', 'One Space'];
  var HOST_ID = {
    'www.staron.life': 'home', 'staron.life': 'home',
    'stay.staron.life': 'stay', 'x.staron.life': 'x',
    'decide.staron.life': 'decide', 'primex.staron.life': 'primex',
    'school.staron.life': 'school', 'bridge.staron.life': 'bridge',
    'signal.staron.life': 'signal', 'simm.staron.life': 'simm'
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { SITES: SITES, PLANNED: PLANNED, HOST_ID: HOST_ID };
  }
  if (typeof document === 'undefined') return;
  if (document.querySelector('.su-root')) return;

  var script = document.currentScript;
  var current = (script && script.getAttribute('data-current')) ||
    HOST_ID[(location.hostname || '').toLowerCase()] || '';

  var style = document.createElement('style');
  style.textContent = [
    '.su-root{position:relative;display:inline-flex;margin-left:auto;font-family:inherit;z-index:9999}',
    '.su-btn{display:inline-flex;align-items:center;gap:7px;background:transparent;color:inherit;border:1px solid currentColor;border-radius:999px;padding:7px 13px;font:inherit;font-size:12px;font-weight:700;letter-spacing:.08em;cursor:pointer;opacity:.92}',
    '.su-btn:hover{opacity:1}',
    '.su-ring{flex:none}',
    '.su-panel{position:absolute;top:calc(100% + 10px);right:0;width:min(320px,92vw);background:#fffdf6;color:#26221a;border:1px solid rgba(38,34,26,.18);border-radius:16px;box-shadow:0 18px 48px rgba(0,0,0,.28);padding:10px;text-align:left}',
    '.su-panel[hidden]{display:none}',
    '.su-title{font-size:11px;font-weight:800;letter-spacing:.14em;opacity:.55;padding:6px 10px 8px}',
    '.su-item{display:flex;align-items:center;gap:10px;padding:9px 10px;border-radius:10px;color:inherit;text-decoration:none;font-size:14px;font-weight:600}',
    'a.su-item:hover{background:rgba(38,34,26,.07)}',
    '.su-item[aria-current="page"]{background:rgba(38,34,26,.08)}',
    '.su-dot{flex:none;width:10px;height:10px;border-radius:50%}',
    '.su-dot.green{background:#2e9e5b;box-shadow:0 0 0 3px rgba(46,158,91,.18)}',
    '.su-dot.yellow{background:#e0a81c;box-shadow:0 0 0 3px rgba(224,168,28,.2)}',
    '.su-dot.gray{background:#9a958a;box-shadow:0 0 0 3px rgba(154,149,138,.18)}',
    '.su-note{margin-left:auto;font-size:11px;font-weight:600;opacity:.6;white-space:nowrap}',
    '.su-planned{opacity:.55}',
    '.su-ring-link{display:block;margin-top:8px;padding:10px;border-top:1px solid rgba(38,34,26,.12);color:inherit;text-decoration:none;font-size:13px;font-weight:700}',
    '.su-ring-link:hover{text-decoration:underline}',
    '@media(max-width:640px){.su-label{display:none}.su-btn{padding:8px}.su-panel{position:fixed;top:64px;right:12px;left:12px;width:auto}}'
  ].join('\n');
  document.head.appendChild(style);

  var root = document.createElement('div');
  root.className = 'su-root';
  var items = SITES.map(function (s) {
    var note = s.note ? '<span class="su-note">' + s.note + '</span>' : '';
    var inner = '<span class="su-dot ' + s.light + '" aria-hidden="true"></span>' +
      '<span>' + s.name + '</span>' + note;
    if (s.id === current) {
      return '<span class="su-item" aria-current="page">' + inner +
        '<span class="su-note">You are here</span></span>';
    }
    return '<a class="su-item" href="' + s.url + '">' + inner + '</a>';
  }).join('');
  var planned = PLANNED.map(function (name) {
    return '<span class="su-item su-planned"><span class="su-dot gray" aria-hidden="true"></span>' +
      '<span>' + name + '</span><span class="su-note">Planned</span></span>';
  }).join('');
  root.innerHTML =
    '<button type="button" class="su-btn" aria-haspopup="true" aria-expanded="false" aria-label="STARON UNIVERSE menu">' +
    '<svg class="su-ring" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
    '<circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="1.6"/>' +
    '<circle cx="12" cy="12" r="6" stroke="currentColor" stroke-width="1.6" opacity=".65"/>' +
    '<circle cx="12" cy="12" r="2" fill="currentColor"/></svg>' +
    '<span class="su-label">STARON UNIVERSE</span></button>' +
    '<div class="su-panel" hidden role="menu" aria-label="STARON UNIVERSE">' +
    '<div class="su-title">STARON UNIVERSE</div>' + items + planned +
    '<a class="su-ring-link" href="https://www.staron.life/#now">Open the ring &rarr;</a></div>';

  var btn = root.querySelector('.su-btn');
  var panel = root.querySelector('.su-panel');
  function setOpen(open) {
    panel.hidden = !open;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    setOpen(panel.hidden);
  });
  document.addEventListener('click', function (e) {
    if (!root.contains(e.target)) setOpen(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setOpen(false);
  });

  // Top-right of the existing header on every host; fixed fallback only if a
  // page has no header at all, so the menu never floats over page content
  // on pages that do have one.
  var slot = document.querySelector('[data-universe-slot]') ||
    document.querySelector('header .nav-right') ||
    document.querySelector('header .topnav') ||
    document.querySelector('header.topbar') ||
    document.querySelector('header.hero-nav') ||
    document.querySelector('header.nav') ||
    document.querySelector('header');
  if (slot) {
    var lang = slot.querySelector('.lang, .lang-switch, #lang-switch');
    if (lang && lang.parentNode === slot) slot.insertBefore(root, lang);
    else slot.appendChild(root);
  } else {
    root.style.position = 'fixed';
    root.style.top = '14px';
    root.style.right = '14px';
    document.body.appendChild(root);
  }
})();
