// X ID button + token capture for LifeX School.
// Usage (unchanged on all 5 pages): <script src="/assets/xid.js" defer></script>
// The existing tags carry no data-xid-site, so the site defaults to
// "school"; the attribute still overrides if a page ever sets it.
// Captures #xid_token from the STAY return, strips it from the URL
// immediately, exchanges it once at /api/xid/session, then renders
// connected state from the server session (never a local flag; the old
// localStorage display flag is gone).
(function () {
  var script = document.currentScript;
  var site = (script && script.getAttribute("data-xid-site")) || "school";
  var q = new URLSearchParams(location.search).get("lang");
  var lang = ["en", "ko", "ja", "zh"].indexOf(q) >= 0
    ? q
    : (document.documentElement.lang || "en").slice(0, 2);
  var label = { ko: ["X ID로 시작", "X ID 연결됨", "연결 해제"], ja: ["X IDで始める", "X ID接続済み", "接続解除"], zh: ["用 X ID 开始", "X ID 已连接", "断开连接"] }[lang]
    || ["Start with X ID", "X ID connected", "Disconnect"];
  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "xid-button";
  btn.id = "xidBtn";
  btn.textContent = label[0];
  // Same pill look the previous header button had; no stylesheet defines
  // .xid-button on School, so the style rides inline as before.
  btn.style.cssText = "display:inline-flex;align-items:center;gap:6px;padding:10px 16px;min-height:42px;border-radius:999px;font-size:14px;font-weight:800;cursor:pointer;border:1.5px solid #22382c;background:#fffdf7;color:#22382c";
  var host = document.querySelector(".nav-right") || document.body;
  if (host.firstChild) host.insertBefore(btn, host.firstChild);
  else host.appendChild(btn);

  function signInUrl() {
    var ret = location.origin + location.pathname;
    var l = lang === "ko" ? "ko" : "en";
    return "https://stay.staron.life/xid?site=" + encodeURIComponent(site)
      + "&lang=" + l + "&return=" + encodeURIComponent(ret);
  }
  function render(connected) {
    btn.textContent = connected ? label[1] + " · " + label[2] : label[0];
    btn.setAttribute("aria-label", btn.textContent);
    btn.style.background = connected ? "#22382c" : "#fffdf7";
    btn.style.color = connected ? "#f7f3ea" : "#22382c";
    btn.onclick = connected
      ? function () { fetch("/api/xid/session", { method: "DELETE" }).then(function () { render(false); }); }
      : function () { location.assign(signInUrl()); };
  }
  var hash = new URLSearchParams(location.hash.slice(1));
  var token = hash.get("xid_token");
  if (token) {
    history.replaceState(null, "", location.pathname + location.search);
    fetch("/api/xid/session", {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ token: token }),
    }).then(function (r) { render(r.ok); }).catch(function () { render(false); });
  } else {
    fetch("/api/xid/session").then(function (r) { render(r.ok); }).catch(function () { render(false); });
  }
})();
