function links_() {
  loadUnits_();
  var a = exec_();
  var h = '<div style="font:15px/1.5 Arial,sans-serif;max-width:980px;margin:24px auto;padding:0 16px"><h1 style="font-size:24px">Links for Google Classroom</h1>' +
    '<p>Click a box, then press Ctrl+C. Paste the link into a Classroom post. Each link opens just that page. (Your teacher page has the same links with Copy buttons.)</p><table style="border-collapse:collapse;width:100%">';
  var row = function (t, title, path) { return '<tr><td style="padding:6px 8px;border-bottom:1px solid #eee;color:#5B6475;white-space:nowrap">' + t + '</td><td style="padding:6px 8px;border-bottom:1px solid #eee">' + String(title).replace(/</g, '&lt;') + '</td><td style="padding:6px 8px;border-bottom:1px solid #eee;width:44%"><input readonly style="width:100%;font:12px monospace" onclick="this.select()" value="' + pageLink_(a, 'a', path).replace(/&/g, '&amp;') + '"></td></tr>'; };
  var head = function (t) { return '<tr><td colspan="3" style="padding:14px 8px 4px;font-weight:bold;font-size:17px;color:#1E2D4F;border-bottom:2px solid #FFC107">' + t + '</td></tr>'; };
  h += head('Whole website');
  [['Home page', 'index.html'], ['Math', 'math/index.html'], ['Science', 'science/index.html'], ['Skill Builders', 'skill-builders/index.html'], ['Virtual Labs', 'lab/index.html'], ['Arcade', 'arcade/index.html'], ['Extra Practice', 'practice/index.html'], ['Fluency Lab', 'fluency-lab/index.html'], ['Reset Room', 'reset/index.html']]
    .forEach(function (r) { h += row('Page', r[0], r[1]); });
  UNITS.forEach(function (U) { h += head(U.name); U.items.forEach(function (it) { h += row(it.type, it.title, it.path); }); });
  h += '</table></div>';
  return HtmlService.createHtmlOutput(h).setTitle('Links').setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

