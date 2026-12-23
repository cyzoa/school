/* LifeX School X ID (pilot) — same pattern as PRIME-X.
   Header button -> STAY gateway stay.staron.life/xid?site=school&lang=<lang>&return=<this page>.
   STAY is the account of record; School keeps no account DB.
   Connected state is a local display flag only (set when STAY returns
   with ?xid=connected); it is not proof of a STAY session.
   Memory proposal design (not wired): a finished lesson / discovery may
   later be proposed to STAY as a memory candidate for the user to
   approve there. No automatic sending exists yet, so nothing here
   claims it. Copy-paste into STAY remains the honest path today. */
(function () {
  var LABELS = {
    en: ['Start with X ID', 'X ID connected'],
    ko: ['X ID로 시작', 'X ID 연결됨'],
    ja: ['X IDで始める', 'X ID接続済み'],
    zh: ['用 X ID 开始', 'X ID 已连接']
  };
  function lang() {
    var q = new URLSearchParams(location.search).get('lang');
    if (LABELS[q]) return q;
    var h = (document.documentElement.lang || 'en').slice(0, 2);
    return LABELS[h] ? h : 'en';
  }
  var params = new URLSearchParams(location.search);
  if (params.get('xid') === 'connected' || params.get('connected') === '1') {
    try { localStorage.setItem('school_xid_connected', '1'); } catch (e) {}
    params.delete('xid'); params.delete('connected');
    history.replaceState(null, '', location.pathname + (params.toString() ? '?' + params : ''));
  }
  var connected = false;
  try { connected = localStorage.getItem('school_xid_connected') === '1'; } catch (e) {}
  function render() {
    var host = document.querySelector('.nav-right');
    if (!host || document.getElementById('xidBtn')) return;
    var l = lang();
    var ret = location.origin + location.pathname;
    var a = document.createElement('a');
    a.id = 'xidBtn';
    a.href = 'https://stay.staron.life/xid?site=school&lang=' + l + '&return=' + encodeURIComponent(ret);
    a.textContent = LABELS[l][connected ? 1 : 0];
    a.setAttribute('aria-label', a.textContent);
    a.style.cssText = 'display:inline-flex;align-items:center;gap:6px;padding:10px 16px;min-height:42px;border-radius:999px;font-size:14px;font-weight:800;text-decoration:none;border:1.5px solid #22382c;' +
      (connected ? 'background:#22382c;color:#f7f3ea' : 'background:#fffdf7;color:#22382c');
    if (connected) {
      var dot = document.createElement('span');
      dot.style.cssText = 'width:8px;height:8px;border-radius:50%;background:#7bc47f;display:inline-block';
      a.prepend(dot);
    }
    host.prepend(a);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
  else render();
})();
