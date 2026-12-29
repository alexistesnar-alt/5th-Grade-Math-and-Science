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
  try { cache.putAll(obj, 21600); } catch (e) {}
}

/* The site's files live in one file in your Drive (made by install). */
var BUNDLE_ = null, MEM_ = {};
function bundle_() {
  if (BUNDLE_) return BUNDLE_;
  var id = PropertiesService.getScriptProperties().getProperty('BUNDLE_ID');
  if (!id) throw new Error('The Classroom App is not installed yet. Open the script, choose install, and click Run.');
  BUNDLE_ = JSON.parse(DriveApp.getFileById(id).getBlob().getDataAsString('UTF-8')).files;
  return BUNDLE_;
}
function unpack_(z) { return Utilities.ungzip(Utilities.newBlob(Utilities.base64Decode(z), 'application/x-gzip')).getDataAsString('UTF-8'); }

function getMany_(paths) {
  var cache = CacheService.getScriptCache(), v = ver_(), out = {}, miss = [];
  paths.forEach(function (p) {
    if (out.hasOwnProperty(p)) return;
    if (MEM_.hasOwnProperty(p)) { out[p] = MEM_[p]; return; }
    var c = cacheGet_(cache, 'z' + v + ':' + p);
    if (c === null) miss.push(p);
    else out[p] = MEM_[p] = (c === '\u0000' ? null : unpack_(c));
  });
  if (miss.length) {
    var B = bundle_();
    miss.forEach(function (p) {
      var z = B.hasOwnProperty(p) ? B[p] : null;
      cachePut_(cache, 'z' + v + ':' + p, z === null ? '\u0000' : z);
      out[p] = MEM_[p] = (z === null ? null : unpack_(z));
    });
  }
  return out;
}
function get_(path) { return getMany_([path])[path]; }

/* A page or file that is not in the app. */
function missing_(mode, path) {
  var home = root_(mode) + 'index.html', isFile = !/\.html?$/i.test(path);
  var h = '<!DOCTYPE html><html><head><meta charset="utf-8"><title>Not here</title></head><body style="font:18px/1.5 Inter,Arial,sans-serif;max-width:640px;margin:60px auto;padding:0 20px;color:#1E2D4F">' +
    (isFile ? '<h1 style="font-size:26px">This is a file your teacher shares in Google Classroom.</h1><p>Este es un archivo que tu maestra comparte en Google Classroom.</p>'
            : '<h1 style="font-size:26px">This page is not here.</h1><p>Esta p&aacute;gina no est&aacute; aqu&iacute;.</p>') +
    '<p><a target="_top" href="' + home + '">&larr; Home page / P&aacute;gina principal</a></p></body></html>';
  return HtmlService.createHtmlOutput(h).setTitle('Not here').setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/* ---------- only you (the owner) ---------- */

function isOwner_() {
  try {
    var me = Session.getEffectiveUser().getEmail(), who = Session.getActiveUser().getEmail();
    return !!me && who === me;
  } catch (e) { return false; }
}
function ownerOnly_() { if (!isOwner_()) throw new Error('Only the teacher can do this.'); }

/* Your private teacher key (made once by install). With "Anyone" access Google does not say who is
   visiting, so the teacher page and your student data need this key. */
var KEY_OK_ = false;
function teacherKey_() {
  var props = PropertiesService.getScriptProperties(), k = props.getProperty('TEACHER_KEY');
  if (!k) { k = Utilities.getUuid().replace(/-/g, '').slice(0, 12).replace(/(.{4})(.{4})(.{4})/, '$1-$2-$3'); props.setProperty('TEACHER_KEY', k); }
  return k;
}
function keyOk_(key) {
  var k = PropertiesService.getScriptProperties().getProperty('TEACHER_KEY');
  KEY_OK_ = !!k && String(key || '').trim().toLowerCase() === k;
  if (!KEY_OK_ && !isOwner_()) throw new Error('Only the teacher can do this.');
}

function teacherPage_(key) {
  try { keyOk_(key); } catch (e) {
    return HtmlService.createHtmlOutput('<p style="font:18px Arial,sans-serif;padding:40px;max-width:640px">This page is only for the teacher. Check that the link ends with ?teacher= and your teacher key (it is on the Start Here tab of your Teacher Dashboard Sheet).</p>').setTitle('Teacher only');
  }
  rememberUrl_();
  var html = PAGE_HTML.replace("var KEY = '';", 'var KEY = ' + JSON.stringify(String(key).trim().toLowerCase()) + ';');
  return HtmlService.createHtmlOutput(html).setTitle('Teacher Dashboard').addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/* Saves this app's link and writes it into your dashboard Sheet (first time you open the teacher page). */
function rememberUrl_() {
  var props = PropertiesService.getScriptProperties(), url = exec_();
  if (!/\/exec$/.test(url) || props.getProperty('APP_URL') === url) return;
  props.setProperty('APP_URL', url);
  var sid = props.getProperty('DASH_ID');
  if (!sid) return;
  try {
    var ss = SpreadsheetApp.openById(sid);
    var a = ss.getRangeByName('WEBSITE_APP'), d = ss.getRangeByName('DASH_PAGE');
    if (a) a.setValue(url);
    if (d) d.setValue(url + '?teacher=' + teacherKey_());
  } catch (e) {}
}

/* ---------- install and update ---------- */

/* Run this once from the editor. After that, the Update button on the teacher page does the same thing. */
function install() { ownerOnly_(); return doInstall_(); }

function doInstall_() {
  var props = PropertiesService.getScriptProperties(), key = teacherKey_();
  Logger.log('Downloading the class website files (about 2.5 MB)...');
  var r = UrlFetchApp.fetch(FILES_URL, { muteHttpExceptions: true });
  if (r.getResponseCode() !== 200) throw new Error('Could not download the website files (' + r.getResponseCode() + '). Wait a minute and click Run again.');
  var text = r.getContentText('UTF-8'), info = JSON.parse(text);
  if (!info.files || !info.files['index.html'] || !info.files['app-units.json']) throw new Error('The download was not complete. Nothing was changed. Try again in a few minutes.');
  var folder = folder_();
  var id = props.getProperty('BUNDLE_ID'), f = null;
  if (id) { try { f = DriveApp.getFileById(id); if (f.isTrashed()) f = null; } catch (e) { f = null; } }
  if (f) f.setContent(text);
  else { f = folder.createFile('Classroom App files - do not delete.json', text, 'application/json'); props.setProperty('BUNDLE_ID', f.getId()); }
  bump_();
  props.setProperty('BUNDLE_VERSION', String(info.version));
  props.setProperty('UPDATED_AT', String(new Date().getTime()));
  BUNDLE_ = info.files; MEM_ = {}; UNITS_READY_ = false; loadUnits_();
  Logger.log('Website files saved in your Drive: ' + info.count + ' pages and scripts (version ' + info.version + ').');

  var sid = props.getProperty('DASH_ID'), ss = null;
  if (sid) { try { ss = SpreadsheetApp.openById(sid); if (DriveApp.getFileById(sid).isTrashed()) ss = null; } catch (e) { ss = null; } }
  if (!ss) {
    ss = SpreadsheetApp.create('5th Grade Teacher Dashboard');
    try { DriveApp.getFileById(ss.getId()).moveTo(folder); } catch (e) {}
    props.setProperty('DASH_ID', ss.getId());
  }
  var appUrl = props.getProperty('APP_URL') || '';
  var sheetMime = 'application/vnd.google-apps.spreadsheet', docMime = 'application/vnd.google-apps.document';
  var links = {
    WEBSITE_APP: appUrl, TRACKER_APP: TRACKER_URL,
    TRACKER_SHEET: TRACKER_SHEET_URL || find_('5th Grade Class Tracker', sheetMime) || find_('Student Tracker', sheetMime),
    QUIZ_SHEET: find_('5th Grade - Quiz Links', sheetMime) || quizSheets_(),
    MATH_TRACKER: find_('2627 My Math Standards and Targets Tracker: Student Template', docMime),
    SCI_TRACKER: find_('2627 My Science Standards and Targets Tracker: Student Template', docMime),
    DASH_PAGE: appUrl ? appUrl + '?teacher=' + key : '',
    TEACHER_KEY: key
  };
  var sh = ss.getSheetByName('Start Here'), old = {};
  if (sh && sh.getLastRow() > 0) sh.getDataRange().getValues().forEach(function (row) { if (row[0] && row[2]) old[row[0]] = row[2]; });
  if (!sh) sh = ss.insertSheet('Start Here');
  var rows = Object.keys(links).map(function (k) { return [k, '', links[k] || old[k] || '']; });
  Object.keys(old).forEach(function (k) { if (!links.hasOwnProperty(k)) rows.push([k, '', old[k]]); });
  sh.clear();
  sh.getRange(1, 1, rows.length, 3).setValues(rows);
  BOOK_ = ss;
  setup();
  if (named_(ss, 'QUIZ_SHEET')) { try { refreshQuizzes(); } catch (e) { Logger.log('Quizzes: ' + e.message); } }
  if (named_(ss, 'TRACKER_SHEET')) { try { refreshStudentWork(); } catch (e) { Logger.log('Student work: ' + e.message); } }
  var trig = ScriptApp.getProjectTriggers().map(function (t) { return t.getHandlerFunction(); });
  if (trig.indexOf('dashEdit') < 0) ScriptApp.newTrigger('dashEdit').forSpreadsheet(ss).onEdit().create();
  if (trig.indexOf('warmCache') < 0) ScriptApp.newTrigger('warmCache').timeBased().everyHours(4).create();
  warmCache();
  ['TRACKER_SHEET', 'QUIZ_SHEET', 'MATH_TRACKER', 'SCI_TRACKER'].forEach(function (k) { if (!named_(ss, k)) Logger.log('Not found in your Drive (paste it on the Start Here tab later): ' + k); });
  Logger.log('ALL DONE. Your Teacher Dashboard Sheet: ' + ss.getUrl());
  Logger.log('YOUR TEACHER KEY: ' + key + '   (write it down; it is also on the Start Here tab of your dashboard Sheet)');
  Logger.log(appUrl ? 'Your teacher page: ' + appUrl + '?teacher=' + key : 'Your teacher page will be your Classroom App link + ?teacher=' + key);
  return String(info.version);
}

/* The dashboard's Update button. */
function pageUpdate(key) {
  pageKey__(key); guard_();
  var props = PropertiesService.getScriptProperties(), now = new Date().getTime(), busy = Number(props.getProperty('UPDATING') || 0);
  if (now - busy < 5 * 60 * 1000) throw new Error('An update is already running. Wait a few minutes, then reload this page.');
  props.setProperty('UPDATING', String(now));
  try { doInstall_(); } finally { props.setProperty('UPDATING', '0'); }
  return { data: pageData(key), status: pageStatus(key) };
}

/* Which website version this app has, and whether a newer one is waiting. */
function pageStatus(key) {
  pageKey__(key); guard_();
  var props = PropertiesService.getScriptProperties(), have = props.getProperty('BUNDLE_VERSION') || '', at = Number(props.getProperty('UPDATED_AT') || 0);
  var out = { have: have, latest: '', changes: [], error: '', updated: at ? Utilities.formatDate(new Date(at), Session.getScriptTimeZone(), 'MMM d, h:mm a') : '' };
  try {
    var r = UrlFetchApp.fetch(VERSION_URL + '?t=' + new Date().getTime(), { muteHttpExceptions: true });
    if (r.getResponseCode() !== 200) throw new Error('code ' + r.getResponseCode());
    var j = JSON.parse(r.getContentText('UTF-8'));
    out.latest = String(j.version || ''); out.changes = j.changes || [];
  } catch (e) { out.error = 'Could not check for updates right now. Student pages still work.'; }
  return out;
}

/* Remembers which lesson the Today page shows. val = unit|lesson number, or blank to follow the calendar. */
function pageNow(key, subj, val) {
  pageKey__(key); guard_();
  if (!/^(math|science)$/.test(subj) || !/^([\w\-]+\|\d+)?$/.test(val)) return false;
  PropertiesService.getScriptProperties().setProperty('NOW_' + subj, val);
  return true;
}

/* Every script and folder that belongs to the website, for the My Files tab. */
function pageFiles(key) {
  pageKey__(key); guard_(); loadUnits_();
  var day = function (f) { return Utilities.formatDate(f.getLastUpdated(), Session.getScriptTimeZone(), 'MMM d, yyyy'); };
  var tag = function (list, name) {
    for (var i = 0; i < list.length; i++) if (new RegExp(list[i].m, 'i').test(name)) return list[i];
    return { s: 'other', t: '', d: '' };
  };
  var scripts = [], folders = [], n = 0, it = DriveApp.getFilesByType('application/vnd.google-apps.script'), me = Session.getEffectiveUser().getEmail();
  while (it.hasNext() && n++ < 150) {
    var f = it.next(), who = null;
    if (f.isTrashed()) continue;
    try { who = f.getOwner(); } catch (e) {}
    if (who && me && who.getEmail() !== me) continue;
    var g = tag(GUIDE.scripts || [], f.getName().trim());
    scripts.push({ name: f.getName(), url: f.getUrl(), date: day(f), s: g.s, t: g.t || '', d: g.d || '' });
  }
  var fs = DriveApp.getFoldersByName('5th Grade Class Website - Everything'), top = null;
  while (fs.hasNext()) { var x = fs.next(); if (!x.isTrashed()) { top = x; break; } }
  if (top) {
    var add = function (e, kind) { var g = tag(GUIDE.folders || [], e.getName()); folders.push({ name: e.getName(), url: e.getUrl(), date: day(e), kind: kind, s: g.s, t: g.t || '' }); };
    var a = top.getFolders(); while (a.hasNext()) add(a.next(), 'Folder');
    var b = top.getFiles(); while (b.hasNext()) add(b.next(), 'File');
    folders.sort(function (p, q) { return p.name < q.name ? -1 : 1; });
  }
  scripts.sort(function (p, q) { return p.name.toLowerCase() < q.name.toLowerCase() ? -1 : 1; });
  return { scripts: scripts, folders: folders, top: top ? top.getUrl() : '', app: folder_().getUrl() };
}

/* Answer keys open only from the teacher page. The pass in the link stops working after 6 hours. */
function keyPass_() {
  var c = CacheService.getScriptCache(), p = c.get('keypass');
  if (!p) p = Utilities.getUuid().replace(/-/g, '').slice(0, 20);
  c.put('keypass', p, 21600);
  return p;
}
function keyPassOk_(p) { var c = CacheService.getScriptCache().get('keypass'); return !!c && String(p) === c; }

/* Your Teacher Dashboard Sheet (made by install). */
function dashBook_() {
  var id = PropertiesService.getScriptProperties().getProperty('DASH_ID');
  return id ? SpreadsheetApp.openById(id) : null;
}

/* Shows your teacher key and teacher page link again. */
function showTeacherLink() {
  ownerOnly_();
  var key = teacherKey_(), url = PropertiesService.getScriptProperties().getProperty('APP_URL');
  Logger.log('YOUR TEACHER KEY: ' + key);
  Logger.log(url ? 'Your teacher page: ' + url + '?teacher=' + key : 'Your teacher page: your Classroom App link + ?teacher=' + key);
}

/* Unit names, dates, links and the file guide come with the website files, so the dashboard always matches the website. */
var UNITS_READY_ = false, SITE_PAGES = [], GUIDE = {}, NOW = {};
function loadUnits_() {
  if (UNITS_READY_) return;
  UNITS_READY_ = true;
  try {
    var t = get_('app-units.json'); if (!t) return;
    var d = JSON.parse(t);
    if (d.units && d.units.length) UNITS = d.units;
    SITE_PAGES = d.pages || []; GUIDE = d.guide || {}; NOW = d.now || {};
  } catch (e) {}
}

/* Fills in the Posted date on the dashboard Sheet. */
function dashEdit(e) { if (e && e.range) { loadUnits_(); onEdit(e); } }

/* Keeps every page in Google's fast memory, so students' pages open quickly (runs every 4 hours). */
function warmCache() {
  var B = bundle_(), cache = CacheService.getScriptCache(), v = ver_(), obj = {}, n = 0;
  var flush = function () { if (n) { try { cache.putAll(obj, 21600); } catch (e) {} obj = {}; n = 0; } };
  Object.keys(B).forEach(function (p) {
    var key = 'z' + v + ':' + p, text = B[p], parts = Math.ceil(text.length / CHUNK);
    for (var i = 0; i < parts; i++) { obj[key + '#' + i] = text.substr(i * CHUNK, CHUNK); n++; }
    obj[key] = String(parts); n++;
    if (n > 150) flush();
  });
  flush();
}

/* Quiz Links Sheets made one unit at a time (if there is no "5th Grade - Quiz Links"). */
function quizSheets_() {
  var out = [], it = DriveApp.searchFiles("title contains 'Quiz Links' and trashed = false and mimeType = 'application/vnd.google-apps.spreadsheet'");
  while (it.hasNext()) out.push(it.next().getUrl());
  return out.join(' ');
}

function find_(name, mime) {
  var it = DriveApp.getFilesByName(name), best = null;
  while (it.hasNext()) {
    var f = it.next();
    if (f.isTrashed() || (mime && f.getMimeType() !== mime)) continue;
    if (!best || f.getLastUpdated() > best.getLastUpdated()) best = f;
  }
  return best ? best.getUrl() : '';
}
function folder_() {
  var it = DriveApp.getFoldersByName('5th Grade Classroom App');
  return it.hasNext() ? it.next() : DriveApp.createFolder('5th Grade Classroom App');
}

/* ---------- open the quizzes to students ---------- */

/* Google first locks a new quiz to BCS accounts, so students see "request access".
   openQuizzes lets anyone with the student link answer. It does not open the edit page or the answers to anyone.
   openOneQuiz does the same for one quiz only, as a test. Run them from the editor. */
var ONE_QUIZ = 'Science Unit 4 \u00b7 Task 10 Quiz';
function openOneQuiz() { ownerOnly_(); openQuizzes_(ONE_QUIZ); }
function openQuizzes() { ownerOnly_(); openQuizzes_(''); }
function openQuizzes_(only) {
  var top = DriveApp.getFoldersByName('5th Grade Quizzes'), list = [], start = new Date().getTime();
  if (!top.hasNext()) throw new Error('Could not find the folder "5th Grade Quizzes" in your Drive.');
  var units = top.next().getFolders();
  while (units.hasNext()) {
    var files = units.next().getFilesByType('application/vnd.google-apps.form');
    while (files.hasNext()) { var f = files.next(); if (!f.isTrashed() && (!only || f.getName().indexOf(only) === 0)) list.push({ id: f.getId(), name: f.getName() }); }
  }
  var api = 'https:' + SL + SL + 'www.googleapis.com/drive/v3/files/', head = { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() };
  var opened = 0, already = 0, bad = [], i = 0;
  for (; i < list.length; i += 20) {
    if (new Date().getTime() - start > 5 * 60 * 1000) break;
    var part = list.slice(i, i + 20);
    var have = UrlFetchApp.fetchAll(part.map(function (x) { return { url: api + x.id + '/permissions?fields=permissions(type,role,view)&includePermissionsForView=published', headers: head, muteHttpExceptions: true }; }));
    var todo = part.filter(function (x, k) {
      if (have[k].getResponseCode() !== 200) { bad.push(x.name + ': ' + have[k].getContentText().slice(0, 300)); return false; }
      var on = (JSON.parse(have[k].getContentText()).permissions || []).some(function (q) { return q.type === 'anyone' && q.view === 'published'; });
      if (on) already++;
      return !on;
    });
    if (!todo.length) continue;
    UrlFetchApp.fetchAll(todo.map(function (x) { return { url: api + x.id + '/permissions', method: 'post', contentType: 'application/json', headers: head, muteHttpExceptions: true, payload: JSON.stringify({ type: 'anyone', role: 'reader', view: 'published' }) }; }))
      .forEach(function (r, k) { if (r.getResponseCode() === 200) opened++; else bad.push(todo[k].name + ': ' + r.getContentText().slice(0, 300)); });
    Utilities.sleep(400);
  }
  bad.slice(0, 10).forEach(function (b) { Logger.log('NEEDS A LOOK: ' + b); });
  Logger.log((i < list.length ? 'Not finished yet. Click Run again. ' : 'ALL DONE. ') + 'Quizzes: ' + list.length + '. Opened now: ' + opened + '. Already open: ' + already + '. Problems: ' + bad.length + '.');
}
