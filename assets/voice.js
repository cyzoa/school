/* LifeX School voice reading — Web Speech API (browser built-in, no cost).
   Adds a Listen / Pause / Stop control to every lesson card and to any
   element marked [data-voice]. Reads only the currently visible language
   block (EN or KO) and picks a matching voice when the browser has one. */
(function () {
  'use strict';
  if (!('speechSynthesis' in window)) return;

  var style = document.createElement('style');
  style.textContent = [
    '.voice-bar{display:flex;gap:8px;align-items:center;margin:14px 0 4px;flex-wrap:wrap}',
    '.voice-btn{display:inline-flex;align-items:center;gap:7px;border:1.5px solid currentColor;background:transparent;color:inherit;border-radius:999px;padding:8px 16px;font:inherit;font-size:14px;font-weight:700;cursor:pointer}',
    '.voice-btn:hover{opacity:.85}',
    '.voice-btn[hidden]{display:none}',
    '.voice-note{font-size:12px;opacity:.6}'
  ].join('\n');
  document.head.appendChild(style);

  function isKo() { return document.body.classList.contains('ko'); }
  function labels() {
    return isKo()
      ? { play: '🔊 듣기', pause: '⏸ 일시정지', resume: '▶ 이어 듣기', stop: '⏹ 정지', note: '브라우저 음성으로 읽어줍니다' }
      : { play: '🔊 Listen', pause: '⏸ Pause', resume: '▶ Resume', stop: '⏹ Stop', note: 'Read aloud by your browser voice' };
  }

  var current = null; // { bar, playBtn, stopBtn, chunks, index, paused }

  function pickVoice(lang) {
    var voices = speechSynthesis.getVoices() || [];
    var prefix = lang.slice(0, 2).toLowerCase();
    return voices.filter(function (v) { return (v.lang || '').toLowerCase().indexOf(prefix) === 0; })[0] || null;
  }

  function visibleText(container) {
    var lang = isKo() ? 'ko' : 'en';
    var blocks = container.querySelectorAll('[data-lang-block="' + lang + '"]');
    var text = '';
    if (blocks.length) {
      blocks.forEach(function (b) { text += ' ' + (b.innerText || b.textContent || ''); });
    } else {
      text = container.innerText || container.textContent || '';
    }
    return text.replace(/🔒|🔊|⏸|▶|⏹/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function chunk(text) {
    // Sentence-ish chunks keep long lessons from hitting browser TTS limits.
    var parts = text.match(/[^.!?。…]+[.!?。…]+["'”’)]?\s*|[^.!?。…]+$/g) || [text];
    var out = [], buf = '';
    parts.forEach(function (p) {
      if ((buf + p).length > 220 && buf) { out.push(buf); buf = p; }
      else buf += p;
    });
    if (buf.trim()) out.push(buf);
    return out;
  }

  function reset(state) {
    if (!state) return;
    var L = labels();
    state.playBtn.textContent = L.play;
    state.stopBtn.hidden = true;
    state.playing = false;
    state.paused = false;
    if (current === state) current = null;
  }

  function speakNext(state) {
    if (current !== state) return;
    if (state.index >= state.chunks.length) { reset(state); return; }
    var lang = isKo() ? 'ko-KR' : 'en-US';
    var u = new SpeechSynthesisUtterance(state.chunks[state.index]);
    u.lang = lang;
    var v = pickVoice(lang);
    if (v) u.voice = v;
    u.rate = 0.98;
    u.onend = function () { state.index += 1; speakNext(state); };
    u.onerror = function () { reset(state); };
    speechSynthesis.speak(u);
  }

  function attach(container) {
    if (container.querySelector(':scope > .voice-bar')) return;
    var bar = document.createElement('div');
    bar.className = 'voice-bar';
    var playBtn = document.createElement('button');
    playBtn.type = 'button';
    playBtn.className = 'voice-btn';
    var stopBtn = document.createElement('button');
    stopBtn.type = 'button';
    stopBtn.className = 'voice-btn';
    stopBtn.hidden = true;
    var note = document.createElement('span');
    note.className = 'voice-note';
    bar.appendChild(playBtn);
    bar.appendChild(stopBtn);
    bar.appendChild(note);
    container.insertBefore(bar, container.firstChild);

    var state = { bar: bar, playBtn: playBtn, stopBtn: stopBtn, chunks: [], index: 0, playing: false, paused: false };
    function paint() {
      var L = labels();
      playBtn.textContent = state.paused ? L.resume : (state.playing ? L.pause : L.play);
      stopBtn.textContent = L.stop;
      stopBtn.hidden = !state.playing && !state.paused;
      note.textContent = L.note;
    }
    state.paint = paint;
    paint();

    playBtn.addEventListener('click', function () {
      if (state.playing && !state.paused) {
        speechSynthesis.pause();
        state.paused = true;
        paint();
        return;
      }
      if (state.paused) {
        speechSynthesis.resume();
        state.paused = false;
        paint();
        return;
      }
      if (current && current !== state) { speechSynthesis.cancel(); reset(current); if (current) current.paint(); }
      speechSynthesis.cancel();
      state.chunks = chunk(visibleText(container));
      state.index = 0;
      state.playing = true;
      state.paused = false;
      current = state;
      paint();
      speakNext(state);
    });
    stopBtn.addEventListener('click', function () {
      speechSynthesis.cancel();
      reset(state);
      paint();
    });
    return state;
  }

  var states = [];
  document.querySelectorAll('.lesson-card, [data-voice]').forEach(function (el) {
    var s = attach(el);
    if (s) states.push(s);
  });

  // Language switch: stop reading (the visible text changed) and relabel.
  new MutationObserver(function () {
    if (current) { speechSynthesis.cancel(); reset(current); }
    states.forEach(function (s) { s.paint(); });
  }).observe(document.body, { attributes: true, attributeFilter: ['class'] });

  if (speechSynthesis.onvoiceschanged !== undefined) {
    speechSynthesis.onvoiceschanged = function () {};
  }
})();
