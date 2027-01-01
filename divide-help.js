/* "How to take out groups": the reminder students can open on any division problem with a 2-digit number. (c) 2026 Alexis Tesnar. All rights reserved.
   Used by the games (arcade/solve.js), morning work (escape/escape.js), lesson and practice pages (lessons/lesson.js, practice/practice.js). Never on a quiz. */
(function (root) {
  'use strict';
  var plain = function (t) { return String(t || '').replace(/<[^>]+>/g, '').replace(/(\d),(?=\d{3})/g, '$1'); };
  /* only whole-number division by 11 or more (÷ 10 and ÷ 100 are place value) */
  function need(t) { var m = /(\d+) ÷ (\d+)(?!\d|\/|\.\d)/.exec(plain(t)); return !!m && +m[2] > 10 && +m[2] < 100 && +m[1] > +m[2]; }
  /* the example never uses the numbers in the problem */
  function html(t) {
    var s = plain(t), other = /\b(276|12)\b/.test(s), d = other ? 20 : 12, n = other ? 460 : 276, a = n - 10 * d, b = a - 10 * d;
    return '<ol><li><b>Start with 10 groups.</b> Put a 0 on the end of the number you divide by.</li><li><b>Subtract.</b> Write what is left.</li><li><b>Can you take out 10 more?</b> Do it again.</li><li><b>Not enough for 10?</b> Take out 5 groups, 2 groups or 1 group.</li><li><b>Stop</b> when what is left is smaller than the number you divide by. That is the remainder.</li><li><b>Add up your groups.</b> That is your answer.</li></ol>' +
      '<div class="dvh-ex"><b>Example: ' + n + ' ÷ ' + d + '</b><br>10 groups of ' + d + ' = ' + 10 * d + '. &nbsp;' + n + ' − ' + 10 * d + ' = ' + a + '<br>10 more groups = ' + 10 * d + '. &nbsp;' + a + ' − ' + 10 * d + ' = ' + b + '<br>3 more groups = ' + 3 * d + '. &nbsp;' + b + ' − ' + 3 * d + ' = 0<br>10 + 10 + 3 = <b>23 groups</b></div>';
  }
  var css = '.dvh{margin:8px 0}.dvh>button{font:inherit;font-weight:700;font-size:15px;min-height:44px;padding:8px 14px;border-radius:10px;border:2px solid #C98A00;background:#FFF4D1;color:#3A2A00;cursor:pointer}.dvh-b{background:#FFFBEC;color:#1F2937;border:2px solid #E6B93A;border-radius:12px;padding:10px 14px;margin-top:8px;font-size:16px;font-weight:500;line-height:1.45;text-align:left}.dvh-b ol{margin:0;padding-left:22px}.dvh-b li{margin:0 0 5px}.dvh-ex{margin-top:9px;padding:9px 12px;background:#fff;border-radius:9px;border:1px solid #E6D9A8}@media print{.dvh>button{display:none}}';
  function style() { if (document.getElementById('dvh-css')) return; var s = document.createElement('style'); s.id = 'dvh-css'; s.textContent = css; document.head.appendChild(s); }
  function box(t) {
    style(); var w = document.createElement('div'), b = document.createElement('button'), p = document.createElement('div'); w.className = 'dvh'; b.type = 'button'; b.textContent = 'How do I take out groups?'; b.setAttribute('aria-expanded', 'false'); p.className = 'dvh-b'; p.hidden = true; p.innerHTML = html(t);
    b.onclick = function (e) { e.stopPropagation(); p.hidden = !p.hidden; b.setAttribute('aria-expanded', String(!p.hidden)); b.textContent = p.hidden ? 'How do I take out groups?' : 'Hide the reminder'; }; w.appendChild(b); w.appendChild(p); return w;
  }
  root.DivideHelp = { need: need, html: html, box: box, style: style };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.DivideHelp;
})(typeof window !== 'undefined' ? window : globalThis);
