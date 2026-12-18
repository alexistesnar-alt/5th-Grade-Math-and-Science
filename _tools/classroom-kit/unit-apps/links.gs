function links_() {
  var a = root_('a');
  var h = '<div style="font:15px/1.5 Arial,sans-serif;max-width:980px;margin:24px auto;padding:0 16px"><h1 style="font-size:24px">' + UNIT.name.replace(/</g, '&lt;') + ': links for Google Classroom</h1>' +
    '<p>Click a box, then press Ctrl+C. Paste the link into a Classroom post. Each link opens just that page.</p><table style="border-collapse:collapse;width:100%">';
  var last = '';
  UNIT.items.forEach(function (it) {
    if (it.group !== last) { last = it.group; h += '<tr><td colspan="3" style="padding:14px 8px 4px;font-weight:bold;font-size:17px;color:#1E2D4F;border-bottom:2px solid #FFC107">' + it.group + '</td></tr>'; }
    h += '<tr><td style="padding:6px 8px;border-bottom:1px solid #eee;color:#5B6475;white-space:nowrap">' + it.type + '</td><td style="padding:6px 8px;border-bottom:1px solid #eee">' + it.title.replace(/</g, '&lt;') + '</td><td style="padding:6px 8px;border-bottom:1px solid #eee;width:44%">' +
      '<input readonly style="width:100%;font:12px monospace" onclick="this.select()" value="' + a + it.path + '"></td></tr>';
  });
  h += '</table></div>';
  return HtmlService.createHtmlOutput(h).setTitle('Unit links').setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

