/* ==========================================================================
   5th Grade Math & Science — shared top bar
   One file draws the top bar on every page of the site.
   To change a link, edit the LINKS list below. Paths are from the site root.
   The bar's styles live inside a shadow root, so they never change how a
   page, game, or worksheet looks, and a page's styles never change the bar.
   ========================================================================== */
(function () {
  // ── EDIT HERE: the teacher name and subject shown at the top left ──
  var NAME = "Mrs. Tesnar", SUBJECT = "5th Grade";
  // ── EDIT HERE: the links in the top bar (paths are from the site root) ──
  var LINKS = [
    { label: "Math",          href: "math/index.html",    section: "math/" },
    { label: "Science",       href: "science/index.html", section: "science/" },
    { label: "Fluency Lab",   href: "fluency-lab/index.html", section: "fluency-lab/" },
    { label: "Learning Lab",  href: "learning-lab/index.html", section: "learning-lab/" },
    { label: "Arcade",        href: "arcade/index.html",  section: "arcade/" },
    { label: "Science Lab",   href: "lab/index.html",     section: "lab/" },
    { label: "Class Info",    href: "class-information.html" }
  ];

  var me = document.currentScript;
  if (!me || document.getElementById("site-bar")) return;
  var root = me.src.replace(/site-bar\.js(\?.*)?$/, "");          // site root URL
  // Dec 16, 2026: Settings (Español, help me read, Digit helper) on every page; what this device saved is applied at once
  window.__SSV = "20261216a"; (function () { var c = document.createElement("script"); c.src = root + "site-settings.js?v=" + window.__SSV; document.head.appendChild(c); })();
  var here = location.href.split("#")[0].split("?")[0];
  var rel  = here.indexOf(root) === 0 ? here.slice(root.length) : "";
  if (rel === "" || /\/$/.test(rel)) rel += "index.html";

  // Current page: an exact link match wins; otherwise the course section.
  var current = -1;
  LINKS.forEach(function (l, i) { if (rel === l.href) current = i; });
  if (current < 0) LINKS.forEach(function (l, i) {   // longest matching section wins
    if (l.section && rel.indexOf(l.section) === 0 && (current < 0 || l.section.length > LINKS[current].section.length)) current = i;
  });

  // Fonts (shared with the page; harmless if already loaded or blocked)
  if (!document.querySelector('link[data-site-fonts]')) {
    var f = document.createElement("link");
    f.rel = "stylesheet"; f.setAttribute("data-site-fonts", "");
    f.href = root + "fonts/fonts.css";   // self-hosted fonts
    document.head.appendChild(f);
  }

  // The slim row of page-specific links (e.g. "← Unit 5", U1–U9) that some
  // pages keep under the bar. Styled here so it looks the same on every page.
  if (!document.getElementById("sb-local-css")) {
    var st = document.createElement("style");
    st.id = "sb-local-css";
    st.textContent =
      ".sb-local{display:flex;flex-wrap:wrap;align-items:center;gap:4px 20px;margin:0;padding:10px max(20px,calc((100% - 1080px)/2));" +
      "background:#fff;border-bottom:1px solid #D8E4F5;font:500 14px/1.5 Nunito,Inter,system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;position:relative;z-index:999}" +
      ".sb-local a,.sb-local button{color:#1565C0;text-decoration:none;background:none;border:0;padding:4px 0;font:inherit;cursor:pointer;" +
      "border-bottom:2px solid transparent}" +
      ".sb-local a:hover,.sb-local button:hover{border-bottom-color:#F59E0B}" +
      ".sb-local a.active,.sb-local a[aria-current]{border-bottom-color:#F59E0B;font-weight:600}" +
      ".sb-local a:focus-visible,.sb-local button:focus-visible{outline:2px solid #F59E0B;outline-offset:3px}" +
      "@media print{.sb-local{display:none}}";
    document.head.appendChild(st);
  }

  // A gold NEW badge on any card with data-new="YYYY-MM-DD" for 14 days after that date (same as the 8th grade site)
  function newBadges() {
    var now = Date.now(), any = false;
    [].forEach.call(document.querySelectorAll("[data-new]"), function (c) {
      var d = Date.parse(c.getAttribute("data-new") + "T12:00:00"); if (!(now - d >= 0 && now - d < 14 * 864e5) || c.querySelector(".nb-new")) return;
      var b = document.createElement("span"); b.className = "nb-new"; b.textContent = "NEW";
      var t = c.querySelector(".unit-card-title,.ft,h3") || c; t.appendChild(b); any = true;
    });
    if (any && !document.getElementById("nb-new-css")) { var st = document.createElement("style"); st.id = "nb-new-css";
      st.textContent = ".nb-new{display:inline-block;margin-left:8px;vertical-align:middle;font:800 10.5px/1 Nunito,Inter,system-ui,sans-serif;letter-spacing:.08em;color:#1565C0;background:#FFB300;border-radius:999px;padding:4px 8px;box-shadow:0 2px 0 #F59E0B}@media print{.nb-new{display:none}}";
      document.head.appendChild(st); }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", newBadges); else newBadges();
  if (/[?&]mini=1/.test(location.search)) return;                 // the small pop-out music player has no menu
  // Top Students line on the hub pages (ticker.js decides where it shows; needs tracker-config.js ENDPOINT)
  try { var tk = document.createElement("script"); tk.src = root + "ticker.js?v=20261216a"; document.head.appendChild(tk); } catch (e) {}
  // Dec 16, 2026: the side menu (side-nav.js) is the menu on every page, like the 8th grade site.
  // ?nav=top brings the old top bar back on that browser only (for checking); ?nav=side undoes it.
  try {
    var nv = (/[?&]nav=(side|top)\b/.exec(location.search) || [])[1];
    if (nv) localStorage.setItem("nav-style", nv);
    if (localStorage.getItem("nav-style") !== "top") {
      var sn = document.createElement("script"); sn.src = root + "side-nav.js?v=20261217a"; document.head.appendChild(sn); return;
    }
  } catch (e) {}
  var host = document.createElement("div");
  host.id = "site-bar";
  host.setAttribute("role", "banner");
  var sr = host.attachShadow ? host.attachShadow({ mode: "open" }) : host;

  var css =
    ":host{all:initial;display:block;position:relative;z-index:1000}" +
    "*{box-sizing:border-box}" +
    ".bar{background:#1565C0;color:#fff;font-family:Nunito,Inter,system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;-webkit-font-smoothing:antialiased}" +
    ".in{max-width:1120px;margin:0 auto;padding:0 20px;height:56px;display:flex;align-items:center;gap:28px}" +
    ".mark{color:#fff;text-decoration:none;display:flex;align-items:baseline;gap:8px;white-space:nowrap;margin-right:auto}" +
    ".mark b{font-family:Nunito,Nunito,Inter,system-ui,sans-serif,serif;font-weight:600;font-size:19px;letter-spacing:.005em}" +
    ".mark span{font-size:13px;color:#AEB7C8;letter-spacing:.04em}" +
    "nav{display:flex;align-items:center;gap:24px}" +
    "nav a{color:#D9DEE8;text-decoration:none;font-size:14.5px;font-weight:500;padding:18px 0 16px;border-bottom:2px solid transparent;white-space:nowrap}" +
    "nav a:hover{color:#fff}" +
    "nav a[aria-current]{color:#fff;border-bottom-color:#FFB300}" +
    "a:focus-visible,button:focus-visible{outline:2px solid #FFB300;outline-offset:3px;border-radius:2px}" +
    "button{display:none;background:none;border:1px solid rgba(255,255,255,.28);color:#fff;font:500 14px Nunito,Inter,system-ui,sans-serif;border-radius:6px;height:36px;padding:0 14px;cursor:pointer}" +
    "@media (max-width:860px){" +
      ".in{gap:12px}" +
      "button{display:inline-flex;align-items:center;gap:8px}" +
      "nav{display:none;position:absolute;left:0;right:0;top:56px;background:#1565C0;flex-direction:column;align-items:stretch;gap:0;padding:4px 20px 12px;box-shadow:0 10px 24px rgba(15,23,42,.25)}" +
      ".open nav{display:flex}" +
      "nav a{padding:13px 0;border-bottom:1px solid rgba(255,255,255,.1);font-size:16px}" +
      "nav a:last-child{border-bottom:0}" +
      "nav a[aria-current]{border-bottom-color:rgba(255,255,255,.1);box-shadow:inset 3px 0 0 #FFB300;padding-left:12px}" +
    "}" +
    "@media (max-width:380px){.mark span{display:none}}" +
    "@media print{.bar{display:none}}";

  var nav = LINKS.map(function (l, i) {
    return '<a href="' + root + l.href + '"' + (i === current ? ' aria-current="page"' : "") + ">" + l.label + "</a>";
  }).join("");

  sr.innerHTML =
    "<style>" + css + "</style>" +
    '<div class="bar"><div class="in">' +
      '<a class="mark" href="' + root + 'index.html"><b>' + NAME + '</b><span>' + SUBJECT + '</span></a>' +
      '<button type="button" aria-expanded="false" aria-controls="sb-nav">Menu</button>' +
      '<nav id="sb-nav" aria-label="Site">' + nav + "</nav>" +
    "</div></div>";

  var bar = sr.querySelector(".bar"), btn = sr.querySelector("button");
  btn.addEventListener("click", function () {
    var open = bar.classList.toggle("open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.textContent = open ? "Close" : "Menu";
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && bar.classList.contains("open")) btn.click();
  });

  // Some pages pad, center or flex their <body>. Stretch the bar (and the slim
  // row of page links, if any) to the full width of the window and pull it up to
  // the very top, whatever the page's own layout is. The top space the page had
  // (its body padding and margin) is then given back UNDER the bar / slim row,
  // so the page's first line keeps its own breathing room.
  function px(v) { return parseFloat(v) || 0; }
  function fit() {
    var w = document.documentElement.clientWidth;
    var local = document.querySelector("body > .sb-local");
    var last = local || host;
    [host, local].forEach(function (el, i) {
      if (!el) return;
      el.style.alignSelf = "stretch"; el.style.flex = "none"; el.style.boxSizing = "border-box";
      el.style.marginLeft = "0px"; el.style.marginRight = "0px"; el.style.width = w + "px";
      if (i === 0) el.style.marginTop = "0px";
      var r = el.getBoundingClientRect();
      el.style.marginLeft = -(r.left + window.scrollX) + "px";
      if (i === 0) {
        var off = Math.max(0, r.top + window.scrollY);
        el.style.marginTop = -off + "px";
        // What the page itself put above its content (not any centering offset).
        var b = getComputedStyle(document.body), h = getComputedStyle(document.documentElement);
        var pad = px(b.paddingTop) + px(b.borderTopWidth) + px(h.paddingTop) + px(h.borderTopWidth);
        var mar = px(b.marginTop) + px(h.marginTop);
        pad = Math.min(pad, off); mar = Math.min(mar, off - pad);
        host.style.paddingBottom = "0px"; host.style.marginBottom = "0px";
        if (local) local.style.marginBottom = "0px";
        if (last === host) {
          // padding keeps the page's own padding exactly; margin still collapses
          // with the first element's margin, as the body margin used to.
          host.style.paddingBottom = pad + "px";
          host.style.marginBottom = mar + "px";
        } else {
          last.style.marginBottom = (pad + mar) + "px";
        }
      }
    });
  }
  function mount() {
    document.body.insertBefore(host, document.body.firstChild);
    fit();
    window.addEventListener("resize", fit);
    window.addEventListener("load", fit);
    document.addEventListener("DOMContentLoaded", fit);
  }
  if (document.body) mount(); else document.addEventListener("DOMContentLoaded", mount);
})();
