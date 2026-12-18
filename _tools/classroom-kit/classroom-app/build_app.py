import re
src=open('./_tools/classroom-kit/WebsiteApp.gs').read()
core=src[src.index('function doGet(e)'):src.index('function ver_()')]
def rep(a,b):
    global core
    assert a in core, a[:70]; core=core.replace(a,b,1)
rep("  if (p.links) return links_();","  if (p.teacher) return teacherPage_(p.teacher);\n  if (p.links) return links_();")
rep("""  var html = get_(path);
  if (html === null) {
    html = '<!DOCTYPE html><html><head><title>Page not found</title></head><body style="font:18px sans-serif;padding:40px">' +
      '<h1>Page not found</h1><p><a href="' + root_(mode) + 'index.html">Go to the home page</a></p></body></html>';
  }""","""  var html = get_(path);
  if (html === null) return missing_(mode, path);""")
rep("  if (/\\.html?$/i.test(path)) return page_(mode, path, p);\n  return text_('Not found');","  if (/\\.html?$/i.test(path)) return page_(mode, path, p);\n  return missing_(mode, path);")
a=core.index('function links_()'); b=core.index('/* ---------- remembering')
core=core[:a]+open('links2.gs').read()+core[b:]
core=core.replace('/* ---------- fetching and caching ---------- */','/* ---------- addresses ---------- */')
dash=open('../build/dash/Teacher Dashboard.gs').read()
dash=dash[dash.index('var UNITS = '):]
# the app has its own doGet: drop the dashboard's
i=dash.index('function doGet() {'); j=dash.index('\n}\n',i)+3
dash=dash[:i]+dash[j:]
head='''/* 5th Grade Classroom App: the whole class website for Google Classroom, plus your Teacher Dashboard.
   (c) 2026 Alexis Tesnar. All rights reserved.

   For students: every page of the class website (every unit, lesson, quiz, practice, Skill Builder,
   lab, activity and game), each with its own link. The pages are kept in your Google Drive, so the
   app works even when the class website or GitHub is blocked.
   For you: open your app link with ?teacher=1 at the end. Only your account can open that page.

   Setup steps are in "Classroom App - Step by Step.pdf". In short: paste this file, paste your
   Class Tracker link below, Save, Deploy as a web app (Anyone), then choose install and click Run.
   Later, to get website updates: choose install and click Run again. Your links stay the same.

   Settings you may change: */

var TRACKER_URL = '';
var TRACKER_SHEET_URL = '';

/* TRACKER_URL: your Class Tracker web app link (ends in /exec), so "Send my work" saves to your Sheet.
   TRACKER_SHEET_URL: optional. Your Class Tracker Sheet's address, if install cannot find it by name.
   Nothing below this line needs to change. */

var HOME = 'index.html';
var NO_UNIT_APPS = true;
var SL = '/';
var FILES_URL = 'https:' + SL + SL + 'raw.githubusercontent.com/alexistesnar-alt/5th-Grade-Math-and-Science/main/_tools/classroom-kit/classroom-app/site-files.json';
var FONTS = 'https:' + SL + SL + 'fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900' +
  '&family=Source+Serif+4:ital,opsz,wght@0,8..60,200..900;1,8..60,200..900&family=JetBrains+Mono:ital,wght@0,100..800;1,100..800' +
  '&family=Nunito:ital,wght@0,200..1000;1,200..1000&family=Lexend:wght@100..900&display=swap';
var CHUNK = 24000;
var CACHE_HOURS = 6;

'''
out=head+core+open('storage.gs').read()+'\n/* ---------- Teacher Dashboard ---------- */\n'+dash
open('Classroom App - Code.gs','w').write(out)
fn=re.findall(r'^function (\w+)\s*\(',out,re.M)
dup=sorted(set(f for f in fn if fn.count(f)>1))
print(len(out),'functions',len(fn),'duplicates',dup)
