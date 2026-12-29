"""Builds classroom-app.gs (the code of the "5th Grade Classroom App" script). Run from the repo root:
   python3 _tools/classroom-kit/classroom-app/build_app.py
Sources: WebsiteApp.gs (page server), links2.gs, storage.gs (install, updates, files), units_base.json,
../dashboard/dash_code.gs and ../dashboard/page.html (teacher dashboard)."""
import re, json
K = '_tools/classroom-kit/'
src = open(K + 'WebsiteApp.gs').read()
core = src[src.index('function doGet(e)'):src.index('function ver_()')]
def rep(a, b):
    global core
    assert a in core, a[:70]; core = core.replace(a, b, 1)
rep("  if (p.links) return links_();", "  if (p.teacher) return teacherPage_(p.teacher);\n  if (p.links) return links_();")
rep("""  var html = get_(path);
  if (html === null) {
    html = '<!DOCTYPE html><html><head><title>Page not found</title></head><body style="font:18px sans-serif;padding:40px">' +
      '<h1>Page not found</h1><p><a href="' + root_(mode) + 'index.html">Go to the home page</a></p></body></html>';
  }""", """  var html = get_(path), answers = !!(p && p._ak);
  if (html === null) return missing_(mode, path);
  if (answers && !keyPassOk_(p._ak)) return HtmlService.createHtmlOutput('<p style="font:18px Arial,sans-serif;padding:40px;max-width:640px">This answer key link has expired. Open your teacher page and click Answer key again.</p>').setTitle('Link expired');""")
rep("if (k !== '_h' && k !== '_p') q.push", "if (k !== '_h' && k !== '_p' && k !== '_ak') q.push")
rep("""'"><script>window.__PRE='""", """'"><script>' + (answers ? 'window.__KEY=true;' : '') + 'window.__PRE='""")
rep("  if (/\\.html?$/i.test(path)) return page_(mode, path, p);\n  return text_('Not found');", "  if (/\\.html?$/i.test(path)) return page_(mode, path, p);\n  return missing_(mode, path);")
a = core.index('function links_()'); b = core.index('/* ---------- remembering')
core = core[:a] + open(K + 'classroom-app/links2.gs').read() + core[b:]
core = core.replace('/* ---------- fetching and caching ---------- */', '/* ---------- addresses ---------- */')
code = open(K + 'dashboard/dash_code.gs').read()
i = code.index('function doGet() {'); j = code.index('\n}\n', i) + 3
code = code[:i] + code[j:]
units = json.load(open(K + 'classroom-app/units_base.json'))
dash = 'var UNITS = ' + json.dumps(units, ensure_ascii=False) + ';\n' + code + '\nvar PAGE_HTML = ' + json.dumps(open(K + 'dashboard/page.html').read(), ensure_ascii=False) + ';\n'
tracker = re.search(r"ENDPOINT:\s*'([^']+)'", open('tracker-config.js').read()).group(1)
head = '''/* 5th Grade Classroom App: the whole class website for Google Classroom, plus your Teacher Dashboard.
   (c) 2026 Alexis Tesnar. All rights reserved.

   For students: every page of the class website, each with its own link. The pages are kept in your
   Google Drive, so the app works even when the class website or GitHub is blocked.
   For you: your teacher page. From there you copy links, print, open answer keys, see your files,
   and update everything with one button.

   To put in this version: paste it over the old code, Save, choose install and click Run.
   Then Deploy, Manage deployments, the pencil, Version: New version, Deploy. Your links stay the same.

   Settings you may change: */

var TRACKER_URL = '%s';
var TRACKER_SHEET_URL = '';

/* TRACKER_URL: your Class Tracker web app link (ends in /exec), so "Send my work" saves to your Sheet.
   TRACKER_SHEET_URL: optional. Your Class Tracker Sheet's address, if install cannot find it by name.
   Nothing below this line needs to change. */

var HOME = 'index.html';
var NO_UNIT_APPS = true;
var SL = '/';
var REPO_URL = 'https:' + SL + SL + 'raw.githubusercontent.com/alexistesnar-alt/5th-Grade-Math-and-Science/main/_tools/classroom-kit/classroom-app/';
var FILES_URL = REPO_URL + 'site-files.json';
var VERSION_URL = REPO_URL + 'app-version.json';
var FONTS = 'https:' + SL + SL + 'fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900' +
  '&family=Source+Serif+4:ital,opsz,wght@0,8..60,200..900;1,8..60,200..900&family=JetBrains+Mono:ital,wght@0,100..800;1,100..800' +
  '&family=Nunito:ital,wght@0,200..1000;1,200..1000&family=Lexend:wght@100..900&display=swap';
var CHUNK = 24000;
var CACHE_HOURS = 6;

''' % tracker
out = head + core + open(K + 'classroom-app/storage.gs').read() + '\n/* ---------- Teacher Dashboard ---------- */\n' + dash
open(K + 'classroom-app/classroom-app.gs', 'w').write(out)
fn = re.findall(r'^function (\w+)\s*\(', out, re.M)
print(len(out), 'characters,', len(fn), 'functions, duplicates', sorted(set(f for f in fn if fn.count(f) > 1)))
