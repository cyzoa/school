/* LifeX School paid-step unlock.
   The locked lesson bodies are NOT in this page or in the public repo.
   A license key is sent to /api/unlock, which validates it against Polar
   server-side and only then returns that step's lessons. The key is kept
   in this browser's localStorage so returning readers stay unlocked. */
(function () {
  'use strict';
  var mount = document.querySelector('[data-unlock-step]');
  if (!mount) return;
  var step = mount.getAttribute('data-unlock-step');
  var price = mount.getAttribute('data-unlock-price') || '';
  var cfg = (window.SCHOOL_POLAR && window.SCHOOL_POLAR.checkout) || {};
  var storeKey = 'school-license-' + step;

  var style = document.createElement('style');
  style.textContent = [
    '.unlock-panel{border:1.5px solid var(--line,#ddd);border-radius:16px;padding:26px 24px;margin:28px 0;background:#fffdf7}',
    '.unlock-panel h2{margin:0 0 8px}',
    '.unlock-row{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}',
    '.unlock-row input{flex:1 1 260px;padding:12px 14px;border:1.5px solid var(--line,#ccc);border-radius:10px;font:inherit;background:#fff}',
    '.unlock-status{margin-top:12px;font-size:14px;min-height:1.4em}',
    '.unlock-status.err{color:#b3261e}',
    '.unlock-body p{margin:12px 0;white-space:pre-wrap}',
    '.unlock-body .practice{background:var(--paper-2,#f3eee2);border-radius:12px;padding:16px 18px}'
  ].join('\n');
  document.head.appendChild(style);

  function isKo() { return document.body.classList.contains('ko'); }
  function t(en, ko) { return isKo() ? ko : en; }

  function render() {
    var checkout = cfg[step] || '';
    var bundle = cfg.bundle || '';
    var buy = checkout
      ? '<a class="btn btn-primary" href="' + checkout + '" target="_blank" rel="noopener">' +
        t('Buy this step — ' + price, '이 단계 구매 — ' + price) + '</a>'
      : '<span class="btn btn-primary" aria-disabled="true" style="opacity:.55;pointer-events:none">' +
        t('Purchases opening soon — ' + price, '구매 곧 열립니다 — ' + price) + '</span>';
    var buyBundle = bundle
      ? '<a class="btn" href="' + bundle + '" target="_blank" rel="noopener">' +
        t('Or the $119 bundle (all steps)', '또는 $119 묶음 (전 단계)') + '</a>'
      : '';
    mount.innerHTML =
      '<div class="unlock-panel">' +
      '<h2>' + t('Open the full step', '전체 단계 열기') + '</h2>' +
      '<p>' + t(
        'Buy once and Polar emails you a license key. Paste the key here and lessons 2–6 open on this device. A bundle key opens every step.',
        '한 번 구매하면 Polar가 라이선스 키를 이메일로 보내줍니다. 키를 여기에 붙여넣으면 이 기기에서 레슨 2–6이 열립니다. 묶음 키는 전 단계를 엽니다.') + '</p>' +
      '<div class="unlock-row">' + buy + buyBundle + '</div>' +
      '<form class="unlock-row" id="unlockForm">' +
      '<input id="unlockKey" type="text" autocomplete="off" spellcheck="false" placeholder="' +
        t('Paste your license key', '라이선스 키를 붙여넣으세요') + '" aria-label="License key">' +
      '<button class="btn btn-terra" type="submit">' + t('Unlock', '열기') + '</button></form>' +
      '<div class="unlock-status" id="unlockStatus" role="status"></div></div>';
    document.getElementById('unlockForm').addEventListener('submit', function (e) {
      e.preventDefault();
      unlock(document.getElementById('unlockKey').value.trim(), true);
    });
  }

  function setStatus(msg, isErr) {
    var el = document.getElementById('unlockStatus');
    if (!el) return;
    el.textContent = msg;
    el.className = 'unlock-status' + (isErr ? ' err' : '');
  }

  function showLessons(lessons) {
    lessons.forEach(function (lesson) {
      var section = document.getElementById('lesson-' + lesson.no);
      if (!section) return;
      ['en', 'ko'].forEach(function (lang) {
        var block = section.querySelector('[data-lang-block="' + lang + '"]');
        var data = lesson[lang];
        if (!block || !data) return;
        var locked = block.querySelector('.locked');
        if (locked) locked.remove();
        var badge = block.querySelector('.lock-badge');
        if (badge) badge.textContent = lang === 'ko' ? '열림' : 'OPEN';
        var body = document.createElement('div');
        body.className = 'unlock-body';
        (data.paragraphs || []).forEach(function (p) {
          var el = document.createElement('p');
          el.textContent = p;
          body.appendChild(el);
        });
        if (data.practice) {
          var pr = document.createElement('p');
          pr.className = 'practice';
          pr.textContent = data.practice;
          body.appendChild(pr);
        }
        block.appendChild(body);
      });
    });
    var toc = document.querySelectorAll('.toc .no');
    toc.forEach(function (el) { el.textContent = el.textContent.replace('LOCKED', 'OPEN'); });
  }

  function unlock(key, announce) {
    if (!key) { setStatus(t('Paste your license key first.', '먼저 라이선스 키를 붙여넣으세요.'), true); return; }
    setStatus(t('Checking your key…', '키를 확인하고 있습니다…'), false);
    fetch('/api/unlock', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ step: step, key: key })
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        return { ok: res.ok, status: res.status, data: data };
      });
    }).then(function (r) {
      if (r.ok && r.data.lessons) {
        try { localStorage.setItem(storeKey, key); } catch (e) {}
        showLessons(r.data.lessons);
        setStatus(t('Unlocked. Lessons 2–6 are open below.', '열렸습니다. 아래 레슨 2–6을 읽으세요.'), false);
        if (window.staronAnalytics) window.staronAnalytics.track('school_unlock', { step: step });
      } else if (r.status === 403) {
        try { localStorage.removeItem(storeKey); } catch (e) {}
        setStatus(t('That key does not open this step. Check the key, or use the bundle key.',
                    '이 키로는 이 단계가 열리지 않습니다. 키를 확인하거나 묶음 키를 사용하세요.'), true);
      } else if (r.status === 503) {
        setStatus(t('Unlocking is not switched on yet. Purchases open soon.',
                    '잠금 해제가 아직 켜지지 않았습니다. 구매가 곧 열립니다.'), true);
      } else {
        setStatus(t('Could not check the key. Try again in a moment.',
                    '키를 확인하지 못했습니다. 잠시 후 다시 시도하세요.'), true);
      }
    }).catch(function () {
      setStatus(t('Network error. Try again in a moment.', '네트워크 오류입니다. 잠시 후 다시 시도하세요.'), true);
    });
  }

  render();
  new MutationObserver(render).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  var saved = null;
  try { saved = localStorage.getItem(storeKey); } catch (e) {}
  if (saved) unlock(saved, false);
})();
