/* BCS 5th Grade Science materials on the class website.
   Shows the district slideshows as pictures (no PowerPoint needed), the student pages,
   and the videos and websites for each unit and lesson.
   Data: bcs-data.js (made by _tools/bcs-science/build.py).
   Note: this file is ASCII only and uses no double slashes, on purpose. */
(function () {
  var SL = String.fromCharCode(47), D = window.BCS_DATA || { decks: {}, lessons: {}, files: {}, links: {} };
  var me = document.currentScript ? document.currentScript.src : '';
  var PAGE = me ? me.slice(0, me.lastIndexOf(SL) + 1) : '';
  var SITE = 'https:' + SL + SL + 'alexistesnar-alt.github.io' + SL + '5th-Grade-Math-and-Science' + SL + 'science' + SL + 'bcs' + SL;
  var CDN = 'https:' + SL + SL + 'cdn.jsdelivr.net' + SL + 'gh' + SL + 'alexistesnar-alt' + SL + '5th-Grade-Math-and-Science@main' + SL + 'science' + SL + 'bcs' + SL;
  /* Math slides (Dec 29, 2026) are in the math-slides branch, so they load at school too. '@' = picture, '#' = PowerPoint file. */
  var GH = 'alexistesnar-alt' + SL + '5th-Grade-Math-and-Science';
  var MPIC = 'https:' + SL + SL + 'cdn.jsdelivr.net' + SL + 'gh' + SL + GH + '@math-slides' + SL + 'math-slides' + SL;
  var MRAW = 'https:' + SL + SL + 'raw.githubusercontent.com' + SL + GH + SL + 'math-slides' + SL + 'math-slides' + SL;
  var onSite = /github\.io$/.test(location.hostname) || location.protocol === 'file:' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  var ASSET = onSite ? PAGE : SITE;

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function pad(n) { return ('00' + n).slice(-3); }
  function src(p) { return p.charAt(0) === '@' ? MPIC + p.slice(1) : p.charAt(0) === '#' ? MRAW + p.slice(1) : ASSET + p; }
  function dir(did) { return (D.decks[did] || {}).im ? '@' + did + SL : 'slides' + SL + did + SL; }
  function fixImg(im) { im.onerror = function () { if (im.dataset.tried) return; im.dataset.tried = '1'; im.src = im.dataset.p.charAt(0) === '@' ? MRAW + im.dataset.p.slice(1) : CDN + im.dataset.p; }; }
  function mkImg(p, alt, lazy) {
    var im = document.createElement('img'); im.dataset.p = p; im.alt = alt || ''; if (lazy) im.loading = 'lazy'; fixImg(im); im.src = src(p); return im;
  }
  function el(h) { var d = document.createElement('div'); d.innerHTML = h.trim(); return d.firstChild; }

  /* ---------- slide viewer ---------- */
  function viewer(host, did, a, b, opt) {
    opt = opt || {};
    var dk = D.decks[did]; if (!dk) return;
    a = a || 1; b = b || dk.n;
    var cur = a, v = el('<div class="bx-viewer" tabindex="0" aria-roledescription="slideshow"></div>'); if (dk.im) v.classList.add('bx-43');
    var title = opt.title || dk.t;
    v.innerHTML = '<h3>' + esc(title) + '<small>' + (b - a + 1) + ' slides</small></h3>' +
      '<div class="bx-stage"><button class="bx-nav bx-prev" type="button" aria-label="Previous slide">\u2039</button><button class="bx-nav bx-next" type="button" aria-label="Next slide">\u203A</button></div>' +
      '<div class="bx-bar"><span class="bx-count"></span><span class="bx-tools"></span></div>' +
      (b > a ? '<div class="bx-thumbs" aria-label="All slides"></div>' : '');
    var stage = v.querySelector('.bx-stage'), main = mkImg(dir(did) + pad(a) + '.webp', title + ', slide ' + a);
    stage.insertBefore(main, stage.firstChild);
    var tools = v.querySelector('.bx-tools'), count = v.querySelector('.bx-count'), th = v.querySelector('.bx-thumbs');
    var fs = el('<button class="bx-btn" type="button">\u26F6 Full screen</button>');
    fs.onclick = function () { if (document.fullscreenElement) document.exitFullscreen(); else if (v.requestFullscreen) v.requestFullscreen(); else location.href = PAGE + 'slides.html?d=' + did + '&a=' + a + '&b=' + b; };
    tools.appendChild(fs);
    if (!opt.noOpen) tools.appendChild(el('<a class="bx-btn" href="' + PAGE + 'slides.html?d=' + did + '&a=' + a + '&b=' + b + '">Open big</a>'));
    if (opt.downloads !== false) (dk.dl || []).forEach(function (d) { tools.appendChild(el('<a class="bx-btn" href="' + src(d[1]) + '" download>\u2B07 ' + d[0] + '</a>')); });
    var tbtns = [];
    if (th) for (var i = a; i <= b; i++) (function (i) {
      var bt = document.createElement('button'); bt.type = 'button'; bt.setAttribute('aria-label', 'Slide ' + i);
      bt.appendChild(mkImg(dir(did) + 't' + pad(i) + '.webp', '', true));
      bt.appendChild(el('<span>' + (i - a + 1) + '</span>'));
      bt.onclick = function () { go(i); };
      th.appendChild(bt); tbtns.push(bt);
    })(i);
    function go(i) {
      cur = Math.max(a, Math.min(b, i));
      main.dataset.tried = ''; main.dataset.p = dir(did) + pad(cur) + '.webp'; main.src = src(main.dataset.p);
      main.alt = title + ', slide ' + (cur - a + 1);
      count.textContent = 'Slide ' + (cur - a + 1) + ' of ' + (b - a + 1);
      v.querySelector('.bx-prev').disabled = cur === a; v.querySelector('.bx-next').disabled = cur === b;
      tbtns.forEach(function (t, k) { t.classList.toggle('on', k + a === cur); });
      var on = tbtns[cur - a]; if (on && th) th.scrollLeft = on.offsetLeft - th.clientWidth / 2 + on.clientWidth / 2;
      if (cur < b) { var pre = new Image(); pre.src = src(dir(did) + pad(cur + 1) + '.webp'); }
    }
    v.querySelector('.bx-prev').onclick = function () { go(cur - 1); };
    v.querySelector('.bx-next').onclick = function () { go(cur + 1); };
    v.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { go(cur + 1); e.preventDefault(); }
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { go(cur - 1); e.preventDefault(); }
      else if (e.key === 'Home') go(a); else if (e.key === 'End') go(b);
    });
    var sx = null;
    stage.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener('touchend', function (e) { if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1)); sx = null; });
    host.appendChild(v); go(opt.start || a);
    return v;
  }

  /* ---------- student pages and links ---------- */
  function fileCards(list, uid) {
    var g = el('<div class="bx-files"></div>');
    list.forEach(function (f) {
      var a = el('<a class="bx-file" target="_blank" rel="noopener"></a>'); a.href = src(f.href);
      a.appendChild(mkImg(f.th, '', true));
      a.appendChild(el('<b>' + esc(f.t) + '</b>'));
      if (uid) a.appendChild(el('<small class="bx-task">' + wd(uid) + ' ' + f.l[0] + (lessonTitle(uid, f.l[0]) ? ': ' + esc(lessonTitle(uid, f.l[0])) : '') + '</small>'));
      a.appendChild(el('<small>' + (f.k === 'pdf' ? 'PDF \u00B7 ' + f.p + (f.p > 1 ? ' pages' : ' page') : 'Picture') + '</small>'));
      g.appendChild(a);
    });
    return g;
  }
  function icon(u) { return /youtu|pbs|video/i.test(u) ? '\u25B6\uFE0F' : /gizmo|explorelearning|simulation|weatherstem|wordwall|quizizz/i.test(u) ? '\uD83E\uDDEA' : '\uD83D\uDCD6'; }
  function linkList(list) {
    var ul = el('<ul class="bx-links"></ul>');
    list.forEach(function (l) {
      var site = l[1].indexOf('site:') === 0, href = site ? PAGE + '..' + SL + '..' + SL + l[1].slice(5) : l[1];
      ul.appendChild(el('<li><a href="' + esc(href) + '"' + (site ? ' class="bx-ours"' : ' target="_blank" rel="noopener"') + '><i>' + (site ? '\uD83E\uDDEA' : icon(l[1] + ' ' + l[0])) + '</i>' + esc(l[0]) + '</a></li>'));
    });
    return ul;
  }
  var CREDIT = '<p class="bx-credit">Slides and student pages: BCS 5th Grade Science Curriculum (Buncombe County Schools).</p>';
  var MCREDIT = '<p class="bx-credit">Slides: IM K\u20135 Math, \u00A9 2021 Illustrative Mathematics (CC BY 4.0). Slide decks \u00A9 2021 Kendall Hunt Publishing, <a href="https:' + SL + SL + 'im.kendallhunt.com" target="_blank" rel="noopener">im.kendallhunt.com</a> (CC BY-NC 4.0). Some slides were removed or changed for our class.</p>';
  var HELP = '<p class="bx-help">Tap \u203A or swipe to see the next slide.</p>';

  function has(uid, n) {
    var L = D.lessons[uid] || {};
    return !!(L[n] || (D.files[uid] || []).some(function (f) { return f.l.indexOf(n) >= 0; }) || (D.links[uid] || []).some(function (l) { return l[2] === n; }));
  }
  function renderLesson(sec, uid, n) {
    var L = (D.lessons[uid] || {})[n] || [];
    var math = /^math/.test(uid);
    if (math && L.length) {
      var box = el('<div></div>'), tabs = el('<div class="bx-tabs" role="group" aria-label="Which slides"></div>'), bs = [];
      var show = function (k) { box.innerHTML = ''; viewer(box, L[k][0], L[k][1], L[k][2], {}); bs.forEach(function (b, i) { b.classList.toggle('on', i === k); b.setAttribute('aria-pressed', i === k); }); };
      if (L.length > 1) { L.forEach(function (r, k) { var b = el('<button type="button" class="bx-tab">' + esc(D.decks[r[0]].s) + '</button>'); b.onclick = function () { show(k); }; tabs.appendChild(b); bs.push(b); }); sec.appendChild(tabs); }
      sec.appendChild(box); show(0);
    } else L.forEach(function (r, k) {
      var dk = D.decks[r[0]];
      viewer(sec, r[0], r[1], r[2], { title: k === 0 && /main$/.test(r[0]) ? 'Today\u2019s slides' : dk.t });
    });
    if (L.length) { sec.appendChild(el(HELP)); }
    var fl = (D.files[uid] || []).filter(function (f) { return f.l.indexOf(n) >= 0; });
    if (fl.length) { sec.appendChild(el('<h3>Student pages</h3>')); sec.appendChild(fileCards(fl)); }
    var ll = (D.links[uid] || []).filter(function (l) { return l[2] === n; });
    if (ll.length) { sec.appendChild(el('<h3>Labs, videos and websites</h3>')); sec.appendChild(linkList(ll)); }
    sec.appendChild(el(math ? MCREDIT : CREDIT));
  }

  function lessonTitle(uid, n) {
    var U = window.LessonKit && LessonKit._units && LessonKit._units[uid];
    var L = U && U.lessons && U.lessons.filter(function (x) { return x.n === n; })[0];
    return L ? L.title : '';
  }
  function wd(uid) { var U = window.LessonKit && LessonKit._units && LessonKit._units[uid]; return (U && U.word) || 'Task'; }
  function renderUnit(host, uid) {
    var decks = Object.keys(D.decks).filter(function (k) { return D.decks[k].u === uid; });
    var mains = decks.filter(function (k) { return /main$/.test(k); }), others = decks.filter(function (k) { return !/main$/.test(k); });
    host.innerHTML = '';
    var s = el('<div class="bx-sec"><h2>Unit Slideshow</h2><p>All of our class slides for this unit. Each lesson page shows just that day\u2019s slides.</p></div>');
    host.appendChild(s);
    mains.forEach(function (k) { viewer(s, k, 1, D.decks[k].n); });
    s.appendChild(el(HELP));
    if (others.length) {
      s.appendChild(el('<h3 class="bx-grp">More slides</h3>'));
      var g = el('<div class="bx-decks"></div>');
      others.forEach(function (k) {
        var dk = D.decks[k], a = el('<a class="bx-deck" href="' + PAGE + 'slides.html?d=' + k + '"></a>');
        a.appendChild(mkImg(dir(k) + 't001.webp', '', true));
        a.appendChild(el('<b>' + esc(dk.t) + '</b>')); a.appendChild(el('<small>' + dk.n + ' slide' + (dk.n > 1 ? 's' : '') + '</small>'));
        g.appendChild(a);
      });
      s.appendChild(g);
    }
    var fl = D.files[uid] || [];
    if (fl.length) {
      var f = el('<div class="bx-sec"><h2>Student Pages</h2><p>Handouts, notes and task cards. Tap one to open or print it.</p></div>');
      host.appendChild(f);
      f.appendChild(fileCards(fl.slice().sort(function (p, q) { return p.l[0] - q.l[0]; }), uid));
    }
    var ll = D.links[uid] || [];
    if (ll.length) {
      var w = el('<div class="bx-sec"><h2>Labs, Videos and Websites</h2><p>Gold buttons are our own labs. They work at school even when other science websites are blocked.</p></div>');
      host.appendChild(w);
      var by2 = {};
      ll.forEach(function (x) { (by2[x[2]] = by2[x[2]] || []).push(x); });
      Object.keys(by2).map(Number).sort(function (p, q) { return p - q; }).forEach(function (n) {
        var t = lessonTitle(uid, n);
        w.appendChild(el('<div class="bx-grp">' + wd(uid) + ' ' + n + (t ? ': ' + t : '') + '</div>')); w.appendChild(linkList(by2[n]));
      });
    }
    host.appendChild(el(CREDIT));
  }

  function boot() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-bcs-unit]'), function (h) { renderUnit(h, h.getAttribute('data-bcs-unit')); });
    var sv = document.querySelector('[data-bcs-slides]');
    if (sv) {
      var q = {}; location.search.slice(1).split('&').forEach(function (p) { var kv = p.split('='); if (kv[0]) q[kv[0]] = decodeURIComponent(kv[1] || ''); });
      var dk = D.decks[q.d];
      if (dk) {
        document.title = dk.t + ' \u2014 Ms. Tesnar\u2019s 5th Grade';
        var hd = document.getElementById('bxTitle'); if (hd) hd.textContent = dk.t;
        var back = document.getElementById('bxBack'); if (back) { back.href = dk.im ? '..' + SL + '..' + SL + 'math' + SL + 'unit' + dk.u.replace('math-u', '') + '.html' : '..' + SL + 'unit' + dk.u.replace('sci-u', '') + '.html'; back.textContent = '\u2190 ' + (dk.im ? 'Math unit' : 'Science unit'); }
        viewer(sv, q.d, +q.a || 1, +q.b || dk.n, { noOpen: true }).focus();
        sv.appendChild(el(HELP)); sv.appendChild(el(dk.im ? MCREDIT : CREDIT));
      } else {
        var units = {};
        Object.keys(D.decks).forEach(function (k) { (units[D.decks[k].u] = units[D.decks[k].u] || []).push(k); });
        Object.keys(units).sort().forEach(function (u) {
          sv.appendChild(el('<div class="bx-grp">' + (/^math/.test(u) ? ({ 'math-u7a': 'Math: Measurement' }[u] || 'Math Unit ' + u.replace('math-u', '')) : 'Science Unit ' + u.replace('sci-u', '')) + '</div>'));
          var g = el('<div class="bx-decks"></div>');
          units[u].forEach(function (k) {
            var a = el('<a class="bx-deck" href="slides.html?d=' + k + '"></a>');
            a.appendChild(mkImg(dir(k) + 't001.webp', '', true));
            a.appendChild(el('<b>' + esc(D.decks[k].t) + '</b>')); a.appendChild(el('<small>' + D.decks[k].n + ' slides</small>'));
            g.appendChild(a);
          });
          sv.appendChild(g);
        });
        sv.appendChild(el(CREDIT)); sv.appendChild(el(MCREDIT));
      }
    }
  }
  function names(uid, n) { return ((D.lessons[uid] || {})[n] || []).map(function (r) { return D.decks[r[0]].t; }); }
  window.BCSKit = { has: has, names: names, renderLesson: renderLesson, renderUnit: renderUnit, viewer: viewer };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
