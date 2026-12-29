/* Ms. Tesnar's 5th Grade Math & Science - website app for Google Classroom and Google Sites.
   (c) 2026 Alexis Tesnar. All rights reserved.

   What it does: shows the class website through Google, so students never need to reach GitHub.
   Google's servers fetch each page from the website, and the app hands it to the student's laptop.
   When the website changes, the app shows the change within a few hours (or right away: open the
   app link with ?flush=1 at the end).

   Settings you may change (only these three lines): */

var HOME = 'index.html';
var TRACKER_URL = '';
var CACHE_HOURS = 6;

/* HOME: the page the app opens on. For an app that opens on one area, use for example
   'math/index.html', 'science/index.html', 'skill-builders/index.html', 'arcade/index.html' or 'lab/index.html'.
   TRACKER_URL: paste your Class Tracker web app URL here to turn on "Send my work" inside this app.
   Nothing below this line needs to change. */

var SL = '/';
var SITE = 'https:' + SL + SL + 'alexistesnar-alt.github.io/5th-Grade-Math-and-Science/';
var FONTS = 'https:' + SL + SL + 'fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900' +
  '&family=Source+Serif+4:ital,opsz,wght@0,8..60,200..900;1,8..60,200..900&family=JetBrains+Mono:ital,wght@0,100..800;1,100..800' +
  '&family=Nunito:ital,wght@0,200..1000;1,200..1000&family=Lexend:wght@100..900&display=swap';
var CHUNK = 24000;

function doGet(e) {
  e = e || {};
  var p = e.parameter || {};
  if (p.flush) { bump_(); return HtmlService.createHtmlOutput('<p style="font:16px sans-serif">Done. The app will now load the newest version of every page.</p>'); }
  if (p.links) return links_();
  /* Links use ?_p=a/page.html. The older /exec/a/page.html links still open, but Google makes visitors sign in for those. */
  var info = String(p._p || e.pathInfo || '').replace(/^\/+/, '');
  var mode = 'a', path = HOME;
  var m = /^(a|g)(\/(.*))?$/.exec(info);
  if (m) { mode = m[1]; path = m[3] || 'index.html'; }
  path = clean_(path);
  if (path === null) return text_('Not found');
  if (/\.js$/i.test(path) || /\.css$/i.test(path)) learn_(p._pg, path);
  if (/\.js$/i.test(path)) return js_(mode, path);
  if (/\.css$/i.test(path)) return cssJs_(mode, path, p.media || '');
  if (/\.html?$/i.test(path)) return page_(mode, path, p);
  return text_('Not found');
}

/* ---------- pages ---------- */

function page_(mode, path, p) {
  var html = get_(path);
  if (html === null) {
    html = '<!DOCTYPE html><html><head><title>Page not found</title></head><body style="font:18px sans-serif;padding:40px">' +
      '<h1>Page not found</h1><p><a href="' + root_(mode) + 'index.html">Go to the home page</a></p></body></html>';
  }
  html = fixJs_(mode, path, html);
  var dir = path.replace(/[^\/]*$/, '');
  var tags = [];
  var re = /<script\b([^>]*)\bsrc="([^"]+)"([^>]*)><\/script>/gi, t;
  while ((t = re.exec(html))) if (!/^(https?:|data:)/i.test(t[2]) && t[2].indexOf(SL + SL) !== 0) tags.push({ full: t[0], src: t[2], a: t[1] + ' ' + t[3] });
  var links = [];
  var lre = /<link\b[^>]*>/gi, l;
  while ((l = lre.exec(html))) {
    var hm = /\bhref="([^"]+)"/i.exec(l[0]);
    if (/stylesheet/i.test(l[0]) && hm && !/^(https?:|data:)/i.test(hm[1]) && hm[1].indexOf(SL + SL) !== 0) links.push({ full: l[0], href: hm[1], media: (/\bmedia="([^"]*)"/i.exec(l[0]) || [])[1] || '' });
  }
  var need = [];
  tags.forEach(function (x) { x.path = resolve_(dir, x.src); if (x.path) need.push(x.path); });
  links.forEach(function (x) { x.path = resolve_(dir, x.href); if (x.path && !/fonts\.css$/.test(x.path)) need.push(x.path); });
  var pg = pageKey_(path, p);
  var deps = learned_(pg);
  var got = getMany_(need.concat(deps));
  var pre = {};
  deps.forEach(function (d) {
    var body = got[d];
    if (body === null || body === undefined) return;
    if (/fonts\.css$/.test(d)) pre[root_(mode) + d] = { f: FONTS };
    else if (/\.css$/i.test(d)) pre[root_(mode) + d] = { c: fixCss_(body) };
    else pre[root_(mode) + d] = { j: fixJs_(mode, d, body) };
  });
  tags.forEach(function (x) {
    var body = x.path ? got[x.path] : null;
    if (body === null || body === undefined) return;
    body = fixJs_(mode, x.path, body).replace(/<\/script/gi, '<\\/script');
    var attrs = x.a.replace(/\s+/g, ' ').replace(/\b(async|defer)\b/gi, '').trim();
    html = html.split(x.full).join('<script data-osrc="' + root_(mode) + x.path + '"' + (attrs ? ' ' + attrs : '') + '>' + body + '\n</script>');
  });
  links.forEach(function (x) {
    var rep;
    if (x.path && /fonts\.css$/.test(x.path)) rep = '<link rel="stylesheet" href="' + FONTS + '">';
    else {
      var css = x.path ? got[x.path] : null;
      if (css === null || css === undefined) return;
      rep = '<style' + (x.media ? ' media="' + x.media + '"' : '') + '>' + fixCss_(css) + '</style>';
    }
    html = html.split(x.full).join(rep);
  });
  var q = [];
  Object.keys(p || {}).forEach(function (k) { if (k !== '_h' && k !== '_p') q.push(encodeURIComponent(k) + '=' + encodeURIComponent(p[k])); });
  var cfg = { EXEC: exec_(), ROOT: root_(mode), PATH: root_(mode) + path, Q: q.length ? '?' + q.join('&') : '', H: p._h || '', PG: pg };
  var head = '<base href="' + root_(mode) + dir + '"><script>window.__PRE=' + JSON.stringify(pre).split('</').join('<\\/') + ';' + shim_(cfg) + '</script>';
  if (/<head[^>]*>/i.test(html)) html = html.replace(/<head[^>]*>/i, function (h) { return h + head; });
  else html = head + html;
  var title = (/<title>([\s\S]*?)<\/title>/i.exec(html) || [])[1] || "Ms. Tesnar's Class";
  return HtmlService.createHtmlOutput(html)
    .setTitle(title.replace(/&amp;/g, '&').replace(/&#39;|&rsquo;/g, "'").replace(/<[^>]*>/g, '').trim())
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/* The helper that runs first on every page: finds files and pages through this app. */
function shim_(cfg) {
  return 'window.__APP=' + JSON.stringify(cfg) + ';window.__Q=__APP.Q;window.__PATH=__APP.PATH;(' + appClient_.toString() + ')();';
}

/* This part runs in the student's browser, not on Google's server. */
function appClient_() {
    var A = window.__APP;
    function abs(u) { try { return new URL(u, A.PATH).href; } catch (e) { return u; } }
    function inApp(u) { return u.indexOf(A.EXEC) === 0; }
    /* Pages are named EXEC/a/page.html inside this helper. real() turns that into the link Google opens without a sign-in. */
    function real(u) {
      if (!inApp(u)) return u;
      var m = /^\/((?:a|g)(?:\/[^?#]*)?)(?:\?([^#]*))?(#.*)?$/.exec(u.slice(A.EXEC.length));
      return m ? A.EXEC + '?_p=' + m[1] + (m[2] ? '&' + m[2] : '') + (m[3] || '') : u;
    }
    function withHash(u) {
      var i = u.indexOf('#');
      if (i < 0 || !inApp(u)) return u;
      var h = u.slice(i + 1), b = u.slice(0, i);
      return h ? b + (b.indexOf('?') < 0 ? '?' : '&') + '_h=' + encodeURIComponent(h) : b;
    }
    window.__NAV = function (u) {
      u = real(withHash(abs(String(u))));
      var act = navigator.userActivation ? navigator.userActivation.isActive : true;
      if (act) { try { window.top.location.href = u; return; } catch (e) {} }
      location.href = u;
    };
    var OPEN = window.open;
    window.open = function (u) { var x = [].slice.call(arguments); if (u) x[0] = real(withHash(abs(String(u)))); return OPEN.apply(window, x); };
    if (A.H) { try { location.hash = A.H; } catch (e) {} }
    var NS = Object.getOwnPropertyDescriptor(Document.prototype, 'currentScript');
    try {
      Object.defineProperty(document, 'currentScript', { configurable: true, get: function () {
        var n = NS.get.call(document);
        if (n && n.getAttribute && n.getAttribute('data-osrc')) {
          return new Proxy(n, { get: function (t, k) { if (k === 'src') return t.getAttribute('data-osrc'); var v = t[k]; return typeof v === 'function' ? v.bind(t) : v; } });
        }
        return n;
      } });
    } catch (e) {}
    var SD = Object.getOwnPropertyDescriptor(HTMLScriptElement.prototype, 'src');
    var PRE = window.__PRE || {};
    function tagged(u) { return inApp(u) ? u + (u.indexOf('?') < 0 ? '?' : '&') + '_pg=' + encodeURIComponent(A.PG) : u; }
    Object.defineProperty(HTMLScriptElement.prototype, 'src', { configurable: true, enumerable: true, get: SD.get, set: function (v) {
      var u = abs(String(v)), k = u.split('?')[0].split('#')[0], hit = PRE[k];
      if (hit && hit.j !== undefined) {
        this.setAttribute('data-osrc', u);
        SD.set.call(this, URL.createObjectURL(new Blob([hit.j + '\n'], { type: 'text/javascript' })));
        return;
      }
      if (inApp(u)) this.setAttribute('data-osrc', u);
      SD.set.call(this, real(tagged(u)));
    } });
    var LD = Object.getOwnPropertyDescriptor(HTMLLinkElement.prototype, 'href');
    Object.defineProperty(HTMLLinkElement.prototype, 'href', { configurable: true, enumerable: true, get: LD.get, set: function (v) {
      var u = abs(String(v));
      if (inApp(u) && /\.css(\?|#|$)/i.test(u)) {
        var hit = PRE[u.split('?')[0].split('#')[0]], st;
        if (hit && hit.f) { LD.set.call(this, hit.f); return; }
        if (hit && hit.c !== undefined) {
          st = document.createElement('style'); if (this.media) st.media = this.media; st.textContent = hit.c;
          (document.head || document.documentElement).appendChild(st); LD.set.call(this, 'data:text/css,'); return;
        }
        var s = document.createElement('script');
        s.src = u + (u.indexOf('?') < 0 ? '?' : '&') + 'media=' + encodeURIComponent(this.media || '');
        (document.head || document.documentElement).appendChild(s);
        LD.set.call(this, 'data:text/css,');
        return;
      }
      LD.set.call(this, u);
    } });
    window.addEventListener('click', function (ev) {
      if (ev.defaultPrevented || ev.button !== 0 || ev.ctrlKey || ev.metaKey) return;
      var a = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
      if (!a) return;
      var raw = a.getAttribute('href') || '';
      if (/^(javascript:|mailto:|tel:|blob:|data:)/i.test(raw) || a.hasAttribute('download')) return;
      ev.preventDefault();
      if (raw.charAt(0) === '#') { location.hash = raw; return; }
      var u = abs(raw);
      if (!inApp(u) || a.target === '_blank') { window.open(u, '_blank'); return; }
      window.__NAV(u);
    });
}

/* ---------- scripts and styles ---------- */

function js_(mode, path) {
  var body = get_(path);
  if (body === null) body = '/* not found: ' + path + ' */';
  body = fixJs_(mode, path, body);
  return ContentService.createTextOutput(body).setMimeType(ContentService.MimeType.JAVASCRIPT);
}

function cssJs_(mode, path, media) {
  var js;
  if (/fonts\.css$/.test(path)) {
    js = '(function(){if(document.getElementById("app-fonts"))return;var l=document.createElement("link");l.id="app-fonts";l.rel="stylesheet";l.setAttribute("href",' + JSON.stringify(FONTS) + ');document.head.appendChild(l);})();';
  } else {
    var css = fixCss_(get_(path) || '');
    js = '(function(){var s=document.createElement("style");' + (media ? 's.media=' + JSON.stringify(media) + ';' : '') + 's.textContent=' + JSON.stringify(css) + ';document.head.appendChild(s);})();';
  }
  return ContentService.createTextOutput(js).setMimeType(ContentService.MimeType.JAVASCRIPT);
}

function fixCss_(css) {
  return String(css).replace(/@import\s+url\(\s*['"]?[^'")]*fonts\.css['"]?\s*\)\s*;?/gi, '@import url("' + FONTS + '");');
}

/* Small changes so page code reads the app's address, not the hidden frame's. */
function fixJs_(mode, path, s) {
  s = s.replace(/\bwindow\.location\.search\b/g, 'location.search').replace(/\bwindow\.location\.pathname\b/g, 'location.pathname');
  s = s.replace(/(^|[^\w.$])location\.search\b/g, '$1(window.__Q||location.search)');
  s = s.replace(/(^|[^\w.$])location\.pathname\b/g, '$1(window.__PATH||location.pathname)');
  s = s.replace(/(^|[^\w.$])location\.replace\(/g, '$1(window.__NAV||location.replace.bind(location))(');
  s = s.replace(/(^|[^\w.$])location\.href\s*=\s*([^;=][^;]*);/g, '$1(window.__NAV||function(u){location.href=u;})($2);');
  s = s.replace(/(^|[^\w.$])location\.reload\(\)/g, '$1(window.__NAV?window.__NAV(window.__PATH+(window.__Q||"")):location.reload())');
  if (/(^|\/)tracker-config\.js$/.test(path)) {
    var ep = mode === 'g' ? '' : TRACKER_URL;
    if (mode === 'g' || ep) s = s.replace(/ENDPOINT\s*:\s*'[^']*'/, 'ENDPOINT: ' + JSON.stringify(ep));
  }
  return s;
}

/* ---------- teacher links page (?links=1) ---------- */

function links_() {
  var a = root_('a'), g = root_('g');
  var rows = [
    ['Home page', a + 'index.html'], ['Math', a + 'math/index.html'], ['Science', a + 'science/index.html'],
    ['Skill Builders', a + 'skill-builders/index.html'], ['Virtual Labs', a + 'lab/index.html'], ['Arcade', a + 'arcade/index.html'],
    ['Squeaky Cheeks (classic)', a + 'arcade/squeaky-cheeks.html'], ['Squeaky Cheeks: The Mansion (new version)', a + 'arcade/squeaky-mansion.html'],
    ['Extra Practice', a + 'practice/index.html'], ['Fluency Lab', a + 'fluency-lab/index.html'], ['Reset Room', a + 'reset/index.html'],
    ['Arcade for other teachers (scores are not sent to your Sheet)', g + 'arcade/index.html']
  ];
  var h = '<div style="font:16px/1.5 Arial,sans-serif;max-width:900px;margin:30px auto;padding:0 16px"><h1>Links for Google Classroom and Google Sites</h1>' +
    '<p>Copy a link and paste it into a Classroom post or a Google Sites page. Each link opens that part of the website.</p><table style="border-collapse:collapse;width:100%">';
  rows.forEach(function (r) {
    h += '<tr><td style="padding:8px;border-bottom:1px solid #ddd;font-weight:bold;white-space:nowrap">' + r[0] + '</td><td style="padding:8px;border-bottom:1px solid #ddd">' +
      '<input readonly style="width:100%;font:13px monospace" onclick="this.select()" value="' + r[1] + '"></td></tr>';
  });
  h += '</table><p>Any page can be linked: open it in the app, then copy the address. To link one lesson, start from that lesson page.</p></div>';
  return HtmlService.createHtmlOutput(h).setTitle('Website links').setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/* ---------- remembering which extra files each page loads ---------- */

function pageKey_(path, p) {
  var q = Object.keys(p || {}).filter(function (k) { return k.charAt(0) !== '_'; }).sort().map(function (k) { return k + '=' + p[k]; }).join('&');
  return path + (q ? '?' + q : '');
}

function learned_(pg) {
  var c = CacheService.getScriptCache().get('d' + ver_() + ':' + pg.slice(0, 200));
  try { return c ? JSON.parse(c) : []; } catch (e) { return []; }
}

function learn_(pg, path) {
  if (!pg) return;
  var key = 'd' + ver_() + ':' + String(pg).slice(0, 200), list = learned_(pg);
  if (list.indexOf(path) >= 0 || list.length >= 25) return;
  list.push(path);
  try { CacheService.getScriptCache().put(key, JSON.stringify(list), Math.min(21600, CACHE_HOURS * 3600)); } catch (e) {}
}

/* ---------- fetching and caching ---------- */

function exec_() {
  /* Google may give the school version of the address (/a/bcsemail.org/macros/ or /a/macros/bcsemail.org/), which only opens for BCS accounts. */
  return ScriptApp.getService().getUrl().replace(/\/a\/macros\/[^\/]+\//, '/macros/').replace(/\/a\/[^\/]+\/macros\//, '/macros/');
}
function root_(mode) { return exec_() + SL + mode + SL; }
/* The link to give people for a page. */
function pageLink_(base, mode, path) { return base + '?_p=' + mode + SL + String(path).replace('?', '&'); }
function text_(s) { return ContentService.createTextOutput(s); }

function clean_(path) {
  path = String(path || '').split('?')[0].split('#')[0].replace(/^\/+/, '');
  if (path === '' || /\/$/.test(path)) path += 'index.html';
  if (!/^[\w\-.\/ %]+$/.test(path) || /(^|\/)\.\.(\/|$)/.test(path)) return null;
  return path;
}

function resolve_(dir, src) {
  src = String(src).split('#')[0].split('?')[0];
  var parts = (src.charAt(0) === SL ? [] : dir.split(SL).filter(String)).concat(src.split(SL));
  var out = [];
  parts.forEach(function (x) { if (x === '..') out.pop(); else if (x !== '.' && x !== '') out.push(x); });
  return clean_(out.join(SL));
}

function ver_() { return PropertiesService.getScriptProperties().getProperty('V') || '1'; }
function bump_() { PropertiesService.getScriptProperties().setProperty('V', String(Number(ver_()) + 1)); }

function cacheGet_(cache, key) {
  var head = cache.get(key);
  if (head === null) return null;
  var n = Number(head);
  if (!(n >= 0)) return null;
  var keys = [];
  for (var i = 0; i < n; i++) keys.push(key + '#' + i);
  var parts = cache.getAll(keys), out = '';
  for (var j = 0; j < n; j++) { if (parts[keys[j]] === undefined || parts[keys[j]] === null) return null; out += parts[keys[j]]; }
  return out;
}

function cachePut_(cache, key, text) {
  var obj = {}, n = Math.ceil(text.length / CHUNK);
  for (var i = 0; i < n; i++) obj[key + '#' + i] = text.substr(i * CHUNK, CHUNK);
  obj[key] = String(n);
  try { cache.putAll(obj, Math.min(21600, CACHE_HOURS * 3600)); } catch (e) {}
}

function getMany_(paths) {
  var cache = CacheService.getScriptCache(), v = ver_(), out = {}, miss = [];
  paths.forEach(function (p) {
    if (out.hasOwnProperty(p)) return;
    var c = cacheGet_(cache, 'v' + v + ':' + p);
    if (c === null) { out[p] = null; miss.push(p); } else out[p] = c === '\u0000' ? null : c;
  });
  if (miss.length) {
    var res = UrlFetchApp.fetchAll(miss.map(function (p) { return { url: SITE + encodeURI(p), muteHttpExceptions: true }; }));
    res.forEach(function (r, i) {
      var ok = r.getResponseCode() === 200, body = ok ? r.getContentText('UTF-8') : null;
      out[miss[i]] = body;
      cachePut_(cache, 'v' + v + ':' + miss[i], body === null ? '\u0000' : body);
    });
  }
  return out;
}

function get_(path) { return getMany_([path])[path]; }
