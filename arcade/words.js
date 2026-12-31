/* Checks an answer typed in words. (c) 2026 Alexis Tesnar. All rights reserved. Used by the morning work and the science projects.
   Words.check(typed, q) -> 1 right, 0 wrong, or a string (what to fix).   q = {a: the answer, ok: [other right ways to say it], no: [words that are close but wrong]}
   Fair to students: capitals, spaces, a/an/the, plurals and small spelling mistakes do not matter. "It is ..." and extra words are fine. */
(function (root) {
  'use strict';
  function clean(s) { return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, '').replace(/[^a-z0-9%.]+/g, ' ').replace(/\.(?!\d)/g, ' ').replace(/\s+/g, ' ').trim(); }
  var SKIP = /^(a|an|the|it|is|its|are|they|theyre|i|think|because|to|of|in|by|some|get|gets|will|be|called|we|call|this|that)$/;
  function core(s) { return clean(s).split(' ').filter(function (w) { return !SKIP.test(w); }).join(' '); }
  function one(w) { return w.replace(/ies$/, 'y').replace(/(ss|sh|ch|x)es$/, '$1').replace(/([^su])s$/, '$1'); }
  function dist(a, b) { var m = [], i, j; for (i = 0; i <= a.length; i++) { m[i] = [i]; for (j = 1; j <= b.length; j++) { m[i][j] = i ? Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)) : j; if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) m[i][j] = Math.min(m[i][j], m[i - 2][j - 2] + 1); } } return m[a.length][b.length]; }
  function room(n) { return n < 5 ? 0 : n < 7 ? 1 : n < 10 ? 2 : 3; }
  function norm(s) { return core(s).split(' ').map(one).join(' '); }
  function near(t, w) { var W = norm(w); return t === W ? 0 : dist(t.replace(/ /g, ''), W.replace(/ /g, '')); }
  function check(typed, q) {
    if (!clean(typed)) return 'Type your answer first.'; var t = norm(typed), ok = [q.a].concat(q.ok || []), no = q.no || []; if (!t) return 'Type the word that answers the question.';
    var best = Math.min.apply(0, ok.map(function (w) { return near(t, w); })), bad = no.length ? Math.min.apply(0, no.map(function (w) { return near(t, w); })) : 99; if (best === 0) return 1; if (bad === 0) return 0;
    var NOT = /\b(not|no|dont|never|isnt|doesnt|cant)\b/; if (NOT.test(clean(typed))) return ok.some(function (w) { return NOT.test(clean(w)) && near(t, w) < 3; }) ? 1 : 0;
    var L = Math.max.apply(0, ok.filter(function (w) { return near(t, w) === best; }).map(function (w) { return norm(w).replace(/ /g, '').length; })); if (best <= room(L) && best < bad) return 1;
    /* extra words around a right answer */
    var ws = t.split(' '); if (ws.length > 1 && ws.length < 13) { var has = function (w) { var W = norm(w).split(' '), i; for (i = 0; i + W.length <= ws.length; i++) if (W.every(function (x, k) { var d = dist(ws[i + k], x); return d === 0 || d <= room(x.length) - (x.length > 9 ? 1 : 0); })) return true; return false; }; if (ok.some(has) && !no.some(function (w) { return has(w) && !ok.some(function (o) { return norm(o).indexOf(norm(w)) >= 0; }); })) return 1; }
    return 0;
  }
  root.Words = { check: check, clean: clean, norm: norm }; if (typeof module !== 'undefined' && module.exports) module.exports = root.Words;
})(typeof window !== 'undefined' ? window : {});
