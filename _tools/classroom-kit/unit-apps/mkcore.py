src=open('./_tools/classroom-kit/WebsiteApp.gs').read()
core=src[src.index('function doGet(e)'):]
def rep(a,b):
    global core
    assert a in core, a[:70]; core=core.replace(a,b,1)
rep("""  if (p.links) return links_();""","""  if (p.links) return links_();
  if (p.list) return ContentService.createTextOutput(JSON.stringify({ unit: UNIT.name, uid: UNIT.uid, exec: exec_(), items: UNIT.items })).setMimeType(ContentService.MimeType.JSON);""")
rep("""  if (m) { mode = m[1]; path = m[3] || 'index.html'; }
  path = clean_(path);""","""  if (m) { mode = m[1]; path = m[3] || HOME; }
  path = clean_(path);
  if (path === 'index.html') path = HOME;""")
rep("""  var html = get_(path);
  if (html === null) {
    html = '<!DOCTYPE html><html><head><title>Page not found</title></head><body style="font:18px sans-serif;padding:40px">' +
      '<h1>Page not found</h1><p><a href="' + root_(mode) + 'index.html">Go to the home page</a></p></body></html>';
  }""","""  var html = get_(path);
  if (html === null) return away_(mode, path);""")
rep("var cfg = { EXEC: exec_(), ROOT: root_(mode), PATH: root_(mode) + path, Q: q.length ? '?' + q.join('&') : '', H: p._h || '', PG: pg };",
    "var cfg = { EXEC: exec_(), ROOT: root_(mode), PATH: root_(mode) + path, Q: q.length ? '?' + q.join('&') : '', H: p._h || '', PG: pg, FULL: fullRoot_(), HAS: htmlList_() };")
rep("""      if (!inApp(u) || a.target === '_blank') { window.open(withHash(u), '_blank'); return; }""","""      if (inApp(u) && A.FULL && u.indexOf(A.ROOT) === 0) {
        var rel = u.slice(A.ROOT.length).split('?')[0].split('#')[0] || 'index.html';
        if (/\\.html?$/i.test(rel) && rel !== 'index.html' && A.HAS.indexOf(rel) < 0) { window.open(A.FULL + u.slice(A.ROOT.length), '_blank'); return; }
      }
      if (!inApp(u) || a.target === '_blank') { window.open(withHash(u), '_blank'); return; }""")
rep("  if (/\\.html?$/i.test(path)) return page_(mode, path, p);\n  return text_('Not found');","  if (/\\.html?$/i.test(path)) return page_(mode, path, p);\n  return away_(mode, path);")
a=core.index('function ver_()'); core=core[:a]+open('tail.gs').read()
a=core.index('function links_()'); b=core.index('/* ---------- remembering')
core=core[:a]+open('links.gs').read()+core[b:]
open('core.gs','w').write(core)
print(len(core), core.count('UrlFetchApp'))
