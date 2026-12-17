/* ───────────────────────────────────────────────────────────────
   student-fx.js — the student look & feel (Dec 16, 2026, same design as the 8th grade site).
   Loaded by lessons/lesson.js, practice/practice.js, notes/notes.js and the Fluency Lab.
     FX.flash(el, 'ok' | 'warn' | 'no')   green / yellow / red border flash + a soft sound
     FX.play(kind)                          just the sound ('ok', 'warn', 'no', 'cheer')
     FX.readButton(box)                     adds a 🔊 Read button to a question box (device voice)
     FX.text(box) / FX.speakText(s)         what the voice says: math in words (3/4 = "3 over 4", × = "times")
     FX.streak(kind)                        the small streak chip at the bottom (5 dots + "3 in a row")
     FX.toast(text)                         a short note at the bottom ("Nice — 5 done!")
     FX.help(box, {hint, notes})            after a miss: "Stuck? Pick one: Hint · Review the notes"
     FX.finish(text)                        the plain "✓ Finished" card
   Sound on/off is remembered on the device (localStorage fx-sound). Off on ?paper=1 and in print.
   ─────────────────────────────────────────────────────────────── */
(function () {
  if (window.FX) return;
  var FX = window.FX = {}, OFF = /[?&](paper|key)=1\b/.test(location.search);
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; }

  var css =
    '.fx-ok,.fx-warn,.fx-no{animation:fxflash 1.1s ease-out}' +
    '.fx-ok{box-shadow:0 0 0 3px #22A06B!important}.fx-warn{box-shadow:0 0 0 3px #F59E0B!important}.fx-no{box-shadow:0 0 0 3px #D14343!important}' +
    '@keyframes fxflash{0%{box-shadow:0 0 0 0 transparent}15%{opacity:1}100%{box-shadow:0 0 0 3px transparent}}' +
    '.fx-read{float:right;margin:0 0 6px 10px;background:#fff;border:1px solid #C9D1E3;border-radius:999px;color:#1565C0;font:600 12.5px/1 Nunito,Inter,system-ui,sans-serif;padding:7px 11px;cursor:pointer}' +
    '.fx-read:hover,.fx-read.on{border-color:#F59E0B;background:#FFF3D6}' +
    '.fx-chip{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);display:flex;align-items:center;gap:8px;background:#1565C0;color:#fff;border-radius:999px;padding:8px 14px;font:600 13px Nunito,Inter,system-ui,sans-serif;z-index:2147482000;box-shadow:0 6px 18px rgba(30,45,79,.3);opacity:0;transition:opacity .3s;pointer-events:none}' +
    '.fx-chip.show{opacity:1}.fx-chip i{width:10px;height:10px;border-radius:50%;background:rgba(255,255,255,.25);display:inline-block}.fx-chip i.on{background:#FFB300}' +
    '.fx-toast{position:fixed;left:50%;bottom:60px;transform:translateX(-50%);background:#fff;color:#1565C0;border:2px solid #FFB300;border-radius:12px;padding:10px 16px;font:600 15px Nunito,Inter,system-ui,sans-serif;z-index:2147482001;box-shadow:0 8px 24px rgba(30,45,79,.25);animation:fxtoast 2.6s forwards}' +
    '@keyframes fxtoast{0%{opacity:0;transform:translate(-50%,10px)}12%,80%{opacity:1;transform:translate(-50%,0)}100%{opacity:0}}' +
    '.fx-help{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:10px 0 0;font:600 14px Nunito,Inter,system-ui,sans-serif;color:#1565C0}' +
    '.fx-help button,.fx-help a{font:600 13.5px Nunito,Inter,system-ui,sans-serif;color:#1565C0;background:#fff;border:1.5px solid #1565C0;border-radius:8px;padding:7px 12px;cursor:pointer;text-decoration:none}' +
    '.fx-help button:hover,.fx-help a:hover{background:#FFF3D6;border-color:#F59E0B}' +
    '.fx-finish{border:2px solid #22A06B;background:#EAF7EF;border-radius:12px;padding:14px 18px;margin:16px 0;font:600 16px Nunito,Inter,system-ui,sans-serif;color:#14532D}' +
    '.fx-foot{display:flex;gap:10px;align-items:center;justify-content:center;margin:26px 0 8px;font:500 13px Nunito,Inter,system-ui,sans-serif;color:#5B6475}' +
    '.fx-foot button{font:600 13px Nunito,Inter,system-ui,sans-serif;background:#fff;border:1px solid #C9D1E3;border-radius:999px;padding:6px 12px;cursor:pointer;color:#1565C0}' +
    '@media (prefers-reduced-motion:reduce){.fx-ok,.fx-warn,.fx-no{animation:none}}' +
    '@media print{.fx-read,.fx-chip,.fx-toast,.fx-help,.fx-foot{display:none!important}}';
  var st = document.createElement('style'); st.id = 'fx-css'; st.textContent = css; document.head.appendChild(st);

  /* ---------- sound (Web Audio, made on the first tap) ---------- */
  var AC = null;
  FX.soundOn = function () { return ls('fx-sound') !== 'off'; };
  function tone(f, t0, dur, type, vol, f2) {
    var o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + t0;
    o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + dur + 0.02);
  }
  FX.play = function (kind) {
    if (!FX.soundOn() || OFF) return;
    try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch (e) { return; }
    if (kind === 'ok') { tone(784, 0, 0.12, 'sine', 0.07); tone(1175, 0.09, 0.18, 'sine', 0.06); }
    else if (kind === 'warn') { tone(587, 0, 0.16, 'triangle', 0.05); }
    else if (kind === 'no') { tone(262, 0, 0.2, 'sine', 0.07, 196); }
    else if (kind === 'cheer') { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, i * 0.07, 0.16, 'sine', 0.05); }); }
  };

  /* ---------- flash ---------- */
  FX.flash = function (el, kind, quiet) {
    if (!el || OFF) return;
    el.classList.remove('fx-ok', 'fx-warn', 'fx-no'); void el.offsetWidth; el.classList.add('fx-' + kind);
    clearTimeout(el._fxT); el._fxT = setTimeout(function () { el.classList.remove('fx-' + kind); }, 1100);
    if (!quiet) FX.play(kind);
    if (kind !== 'warn') FX.streak(kind);
  };

  /* ---------- speech: math in words ---------- */
  var SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-' };
  function pw(e) { e = String(e).trim(); return e === '2' ? ' squared ' : e === '3' ? ' cubed ' : ' to the power of ' + e + ' '; }
  var RSKIP = '.fx-read,.fx-help,.fb,.btnrow,button.btn,.score,script,style';
  function walk(n, root) {
    if (n.nodeType === 3) return n.nodeValue;
    if (n.nodeType !== 1) return '';
    if (n !== root && (n.matches(RSKIP) || n.hidden)) return '';
    var tag = n.tagName, cls = typeof n.className === 'string' ? n.className : '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return ' blank ';
    if (tag === 'svg' || tag === 'SVG') { var al = n.getAttribute('aria-label'); return al ? ' Picture: ' + al + '. ' : ''; }
    if (tag === 'IMG') return n.alt ? ' Picture: ' + n.alt + '. ' : '';
    if (tag === 'SUP') return pw(n.textContent);
    if (tag === 'BR') return '. ';
    if (/(^|\s)fx(\s|$)/.test(cls) && n.children.length === 2) return ' ' + n.children[0].textContent.trim() + ' over ' + n.children[1].textContent.trim() + ' ';
    if (tag === 'TR') return [].map.call(n.children, function (c) { return walk(c, c).trim(); }).filter(Boolean).join(', ') + '. ';
    if (/(^|\s)mk(\s|$)/.test(cls)) return '';
    var out = ''; for (var c = n.firstChild; c; c = c.nextSibling) out += walk(c, root);
    if (tag === 'BUTTON' && /(^|\s)(opt|card)(\s|$)/.test(cls)) return ' Choice: ' + out.trim() + '. ';
    if (/^(P|DIV|LI|H\d|TABLE|SECTION|LABEL|FIGCAPTION)$/.test(tag) && out.trim() && !/[.?!:]\s*$/.test(out)) out += '. ';
    return ' ' + out + ' ';
  }
  FX.speakText = function (s) {
    s = String(s || '');
    s = s.replace(/([^\s])([⁻]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, function (m, b, e) { return b + pw(e.replace(/./g, function (c) { return SUP[c]; })); });
    s = s.replace(/(\d)\s*\/\s*(\d)/g, '$1 over $2').replace(/_{2,}/g, ' blank ');
    s = s.replace(/(\d),(\d{3})/g, '$1$2');
    var MAP = { '×': ' times ', '÷': ' divided by ', '·': ' times ', '•': ' times ', '=': ' equals ', '≠': ' does not equal ', '≤': ' is less than or equal to ', '≥': ' is greater than or equal to ',
      '<': ' is less than ', '>': ' is greater than ', '≈': ' is about ', '°': ' degrees ', '%': ' percent ', '→': ' to ', '✓': ' ', '✗': ' ', '…': ' ', '✏': ' ', '★': ' ', '−': ' minus ', '–': ' to ' };
    s = s.replace(/[×÷·•=≠≤≥<>≈°%→✓✗…✏★−–]/g, function (c) { return MAP[c]; });
    return s.replace(/\s+([.,?!])/g, '$1').replace(/([.,?!])(\s*[.,])+/g, '$1').replace(/\s+/g, ' ').trim();
  };
  FX.text = function (box) { return FX.speakText(walk(box, box)); };
  var talking = null;
  function stop() { try { speechSynthesis.cancel(); } catch (e) {} if (talking) { talking.classList.remove('on'); talking.textContent = '🔊 Read'; talking = null; } }
  FX.read = function (box, btn) {
    var was = talking; stop(); if (was === btn) return;
    var u = new SpeechSynthesisUtterance(FX.text(box)); u.rate = 0.9; u.lang = 'en-US';
    try { var v = speechSynthesis.getVoices().filter(function (x) { return /^en(-|_)US/i.test(x.lang); }); if (v.length) u.voice = v.filter(function (x) { return /Google|Natural|Samantha|Aria|Jenny/i.test(x.name); })[0] || v[0]; } catch (e) {}
    u.onend = u.onerror = function () { if (talking === btn) stop(); };
    talking = btn; btn.classList.add('on'); btn.textContent = '■ Stop'; speechSynthesis.speak(u);
  };
  FX.readButton = function (box, where) {
    if (!('speechSynthesis' in window) || OFF || !box || box._fxr) return null; box._fxr = 1;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'fx-read'; b.textContent = '🔊 Read'; b.setAttribute('aria-label', 'Read this out loud');
    b.onclick = function (e) { e.stopPropagation(); FX.read(box, b); };
    (where || box).insertBefore(b, (where || box).firstChild); return b;
  };

  /* ---------- streak chip ---------- */
  var chip = null, run = 0, best = 0, total = 0, hideT = null;
  FX.streak = function (kind) {
    if (OFF) return;
    if (kind === 'ok') { run++; total++; if (run > best) best = run; if (total % 5 === 0) FX.toast('Nice — ' + total + ' done!'); }
    else if (kind === 'no') { run = 0; }
    if (!chip) { chip = document.createElement('div'); chip.className = 'fx-chip'; chip.setAttribute('aria-live', 'polite'); document.documentElement.appendChild(chip); }
    var dots = ''; for (var i = 0; i < 5; i++) dots += '<i class="' + (i < Math.min(run, 5) ? 'on' : '') + '"></i>';
    chip.innerHTML = dots + '<span>' + (run >= 2 ? run + ' in a row' : run === 1 ? '1 right' : 'Keep going') + '</span>';
    chip.classList.add('show'); clearTimeout(hideT); hideT = setTimeout(function () { chip.classList.remove('show'); }, 3500);
  };
  FX.best = function () { return best; };
  FX.toast = function (t) {
    if (OFF) return; var d = document.createElement('div'); d.className = 'fx-toast'; d.textContent = t; d.setAttribute('role', 'status');
    document.documentElement.appendChild(d); setTimeout(function () { d.remove(); }, 2700);
  };

  /* ---------- help row after a miss ---------- */
  FX.help = function (box, o) {
    if (!box || OFF) return; o = o || {};
    var old = box.querySelector('.fx-help'); if (old) old.remove();
    var row = document.createElement('div'); row.className = 'fx-help';
    row.innerHTML = '<span>Stuck? Pick one:</span>';
    if (o.onHint) { var hb = document.createElement('button'); hb.type = 'button'; hb.textContent = '💡 Hint'; hb.onclick = function () { o.onHint(); }; row.appendChild(hb); }
    if (o.notes) { var a = document.createElement('a'); a.href = o.notes; a.textContent = 'Review the notes ↗'; row.appendChild(a); }
    if (o.onTry) { var tb = document.createElement('button'); tb.type = 'button'; tb.textContent = 'Try again'; tb.onclick = function () { row.remove(); o.onTry(); }; row.appendChild(tb); }
    box.appendChild(row);
  };
  FX.finish = function (host, text) {
    if (!host) return; var old = host.querySelector('.fx-finish'); if (old) old.remove();
    var d = document.createElement('div'); d.className = 'fx-finish'; d.textContent = text; host.appendChild(d); FX.play('cheer');
  };

  /* ---------- Sound on/off at the bottom of the page ---------- */
  FX.foot = function (host) {
    if (OFF) return; var d = document.createElement('div'); d.className = 'fx-foot';
    var b = document.createElement('button'); b.type = 'button';
    function lab() { b.textContent = 'Sound: ' + (FX.soundOn() ? 'on' : 'off'); }
    b.onclick = function () { ls('fx-sound', FX.soundOn() ? 'off' : 'on'); lab(); if (FX.soundOn()) FX.play('ok'); }; lab();
    d.appendChild(b); (host || document.body).appendChild(d);
  };
})();
