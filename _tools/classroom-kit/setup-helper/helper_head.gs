/* 5th Grade Classroom Kit: Setup Helper.
   (c) 2026 Alexis Tesnar. All rights reserved.

   What it does (one click): makes all 20 Unit Apps in your Google account and publishes each one,
   then makes your Teacher Dashboard Sheet with every link already filled in.
   Later, when the website gets updates, choose  updateEverything  and click Run: every Unit App
   and the dashboard get the new pages, and every link stays the same.

   Paste your two links between the quote marks below, then follow the steps in Goal 6.
*/

var WEBSITE_APP_URL = '';
var TRACKER_APP_URL = '';

/* Optional: leave blank and the helper finds these in your Drive by name. */
var TRACKER_SHEET_URL = '';
var QUIZ_SHEET_URL = '';

/* Nothing below this line needs to change. */

var H_SL = '/';
var H_SRC = 'https:' + H_SL + H_SL + 'raw.githubusercontent.com/alexistesnar-alt/5th-Grade-Math-and-Science/main/_tools/classroom-kit/';
var H_API = 'https:' + H_SL + H_SL + 'script.googleapis.com/v1/projects';
var H_UNITS = [{"uid": "math-u0", "title": "Math Launch: Data and Graphs"}, {"uid": "math-u1", "title": "Math Unit 1: Finding Volume"}, {"uid": "math-u1a", "title": "Math Mini-Unit: Order of Operations"}, {"uid": "math-u2", "title": "Math Unit 2: Fractions as Quotients and Fraction Multiplication"}, {"uid": "math-u3", "title": "Math Unit 3: Multiplying and Dividing Fractions"}, {"uid": "math-u4", "title": "Math Unit 4: Multi-Digit Multiplication and Division"}, {"uid": "math-u5", "title": "Math Unit 5: Place Value Patterns and Decimal Operations"}, {"uid": "math-u6", "title": "Math Unit 6: More Decimal and Fraction Operations"}, {"uid": "math-u7", "title": "Math Unit 7: Shapes on the Coordinate Plane"}, {"uid": "math-u7a", "title": "Math Mini-Unit: Measurement Conversions"}, {"uid": "math-u8", "title": "Math Unit 8: Putting It All Together and EOG Review"}, {"uid": "sci-u0", "title": "Science Unit 0: Building a Community of Scientists"}, {"uid": "sci-u1", "title": "Science Unit 1: Fueling Athletes (Human Body)"}, {"uid": "sci-u2", "title": "Science Unit 2: Paws, Patterns and Pedigrees (Traits)"}, {"uid": "sci-u3", "title": "Science Unit 3: The Gray Ghosts (Ecosystems)"}, {"uid": "sci-u4", "title": "Science Unit 4: The Great Smoky Mountains (Weather and Water)"}, {"uid": "sci-u5", "title": "Science Unit 5: The Green Lady (Changes in Matter)"}, {"uid": "sci-u6", "title": "Science Unit 6: An EGGcellent Material (Heat)"}, {"uid": "sci-u7", "title": "Science Unit 7: Skateology (Forces and Motion)"}, {"uid": "sci-u8", "title": "Science Unit 8: End of the Year Review"}];
var H_LIMIT_MS = 270000;

function runSetup() {
  var started = Date.now(), props = PropertiesService.getUserProperties();
  h_checkSettings_();
  h_checkApi_();
  var made = 0;
  for (var i = 0; i < H_UNITS.length; i++) {
    var U = H_UNITS[i], key = 'unit|' + U.uid;
    if (props.getProperty(key)) continue;
    if (Date.now() - started > H_LIMIT_MS) return h_more_(i);
    var rec = h_makeApp_(U.title + ' App', null, h_unitCode_(U.uid), 'ANYONE_ANONYMOUS');
    props.setProperty(key, JSON.stringify(rec));
    made++;
    Logger.log('Made: ' + U.title + '  ' + rec.url);
  }
  if (Date.now() - started > H_LIMIT_MS) return h_more_(H_UNITS.length);
  var dash = h_dashboard_();
  Logger.log('');
  Logger.log('ALL DONE. Your Teacher Dashboard: ' + dash.sheetUrl);
  Logger.log('Your dashboard page (open it once and click Allow if asked, then bookmark it): ' + dash.url);
  Logger.log('Next: open the dashboard Sheet. On the Start Here tab, open each Unit App link once. If Google asks, click Allow.');
}

function updateEverything() {
  var started = Date.now(), props = PropertiesService.getUserProperties();
  h_checkSettings_();
  h_checkApi_();
  var start = Number(props.getProperty('updateNext') || 0);
  for (var i = start; i < H_UNITS.length; i++) {
    var U = H_UNITS[i], rec = props.getProperty('unit|' + U.uid);
    if (Date.now() - started > H_LIMIT_MS) { props.setProperty('updateNext', String(i)); return h_more_(i); }
    if (!rec) { Logger.log('Not made yet (run runSetup first): ' + U.title); continue; }
    h_updateApp_(JSON.parse(rec), h_unitCode_(U.uid), 'ANYONE_ANONYMOUS');
    Logger.log('Updated: ' + U.title);
  }
  props.deleteProperty('updateNext');
  var d = props.getProperty('dash');
  if (d) {
    d = JSON.parse(d);
    if (d.scriptId) h_updateApp_(d, h_get_(H_SRC + 'dashboard/teacher-dashboard.gs'), 'MYSELF');
    BOOK_ = SpreadsheetApp.openById(d.sheetId);
    setup();
    Logger.log('Updated the Teacher Dashboard. Your checkmarks and notes are kept.');
  }
  Logger.log('ALL DONE. Every link stays the same.');
}

/* Lists every link the helper made. */
function showLinks() {
  var props = PropertiesService.getUserProperties();
  H_UNITS.forEach(function (U) { var r = props.getProperty('unit|' + U.uid); Logger.log(U.title + ': ' + (r ? JSON.parse(r).url : '(not made yet)')); });
  var d = props.getProperty('dash'); if (d) { d = JSON.parse(d); Logger.log('Dashboard Sheet: ' + d.sheetUrl); Logger.log('Dashboard page: ' + d.url); }
}

/* ---------- helpers ---------- */

function h_more_(i) {
  Logger.log('Made ' + i + ' of ' + H_UNITS.length + ' Unit Apps so far. Google stops scripts after a few minutes. Click Run again to finish (it skips what is done).');
}

function h_checkSettings_() {
  var bad = [];
  if (!/^https:\/\/script\.google\.com\/.+\/exec/.test(String(WEBSITE_APP_URL).trim())) bad.push('WEBSITE_APP_URL (your Website App link, Goal 1)');
  if (!/^https:\/\/script\.google\.com\/.+\/exec/.test(String(TRACKER_APP_URL).trim())) bad.push('TRACKER_APP_URL (your Class Tracker link, Goal 2)');
  if (bad.length) throw new Error('Please paste ' + bad.join(' and ') + ' between the quote marks near the top, click Save, then Run again. Each link ends in /exec.');
}

function h_checkApi_() {
  var r = UrlFetchApp.fetch(H_API + H_SL + ScriptApp.getScriptId(), { headers: h_auth_(), muteHttpExceptions: true });
  if (r.getResponseCode() === 200) return;
  var t = r.getContentText();
  if (/has not enabled|not been used|disabled/i.test(t)) throw new Error('Turn on the Google Apps Script API first: go to script.google.com/home/usersettings, switch "Google Apps Script API" to On, wait 5 minutes, then Run again. (Google said: ' + t.slice(0, 300) + ')');
  throw new Error('Google said: ' + r.getResponseCode() + ' ' + t.slice(0, 300));
}

function h_auth_() { return { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() }; }

function h_call_(method, url, body) {
  var o = { method: method, headers: h_auth_(), muteHttpExceptions: true };
  if (body) { o.contentType = 'application/json'; o.payload = JSON.stringify(body); }
  for (var tries = 0; tries < 4; tries++) {
    var r = UrlFetchApp.fetch(url, o), code = r.getResponseCode();
    if (code >= 200 && code < 300) return JSON.parse(r.getContentText() || '{}');
    if (code === 429 || code >= 500) { Utilities.sleep(3000 * (tries + 1)); continue; }
    var t = r.getContentText();
    if (/ANYONE_ANONYMOUS|access/i.test(t) && /webapp|web app|access/i.test(t)) throw new Error('Your school account may not allow "Anyone" web apps. Ask BCS IT to allow it, then Run again. Google said: ' + t.slice(0, 300));
    throw new Error('Google said: ' + code + ' ' + t.slice(0, 400));
  }
  throw new Error('Google is busy. Wait a minute and click Run again.');
}

function h_get_(url) {
  var r = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
  if (r.getResponseCode() !== 200) throw new Error('Could not download ' + url + ' (' + r.getResponseCode() + '). Try again in a minute.');
  return r.getContentText('UTF-8');
}

function h_unitCode_(uid) {
  var code = h_get_(H_SRC + 'unit-apps/out/' + uid + '.gs');
  return h_set_(h_set_(code, 'TRACKER_URL', TRACKER_APP_URL), 'FULL_SITE_URL', WEBSITE_APP_URL);
}

function h_set_(code, name, value) {
  var line = 'var ' + name + " = '';";
  if (code.indexOf(line) < 0) throw new Error('The downloaded file is missing its ' + name + ' line.');
  return code.replace(line, 'var ' + name + ' = ' + JSON.stringify(String(value || '').trim()) + ';');
}

function h_manifest_(access) {
  return JSON.stringify({ timeZone: Session.getScriptTimeZone() || 'America/New_York', runtimeVersion: 'V8', exceptionLogging: 'STACKDRIVER',
    webapp: { executeAs: 'USER_DEPLOYING', access: access } }, null, 2);
}

function h_upload_(scriptId, code, access, label) {
  h_call_('put', H_API + H_SL + scriptId + H_SL + 'content', { files: [
    { name: 'appsscript', type: 'JSON', source: h_manifest_(access) },
    { name: 'Code', type: 'SERVER_JS', source: code } ] });
  return h_call_('post', H_API + H_SL + scriptId + H_SL + 'versions', { description: label }).versionNumber;
}

function h_url_(dep) {
  var url = '';
  (dep.entryPoints || []).forEach(function (e) { if (e.webApp && e.webApp.url) url = e.webApp.url; });
  return url;
}

function h_makeApp_(title, parentId, code, access) {
  var body = { title: title }; if (parentId) body.parentId = parentId;
  var p = h_call_('post', H_API, body);
  var v = h_upload_(p.scriptId, code, access, 'Classroom Kit');
  var dep = h_call_('post', H_API + H_SL + p.scriptId + H_SL + 'deployments', { versionNumber: v, manifestFileName: 'appsscript', description: 'Classroom Kit' });
  var url = h_url_(dep);
  if (!url) throw new Error('Google made ' + title + ' but did not give a web app link. Run again in a minute.');
  return { scriptId: p.scriptId, deploymentId: dep.deploymentId, url: url };
}

function h_updateApp_(rec, code, access) {
  var v = h_upload_(rec.scriptId, code, access, 'Classroom Kit update');
  h_call_('put', H_API + H_SL + rec.scriptId + H_SL + 'deployments' + H_SL + rec.deploymentId,
    { deploymentConfig: { scriptId: rec.scriptId, versionNumber: v, manifestFileName: 'appsscript', description: 'Classroom Kit update' } });
}

function h_find_(name, mime) {
  var it = DriveApp.getFilesByName(name), best = null;
  while (it.hasNext()) {
    var f = it.next();
    if (f.isTrashed() || (mime && f.getMimeType() !== mime)) continue;
    if (!best || f.getLastUpdated() > best.getLastUpdated()) best = f;
  }
  return best ? best.getUrl() : '';
}

function h_dashboard_() {
  var props = PropertiesService.getUserProperties(), d = props.getProperty('dash');
  d = d ? JSON.parse(d) : {};
  if (!d.sheetId) {
    var ss0 = SpreadsheetApp.create('5th Grade Teacher Dashboard');
    d.sheetId = ss0.getId(); d.sheetUrl = ss0.getUrl();
    props.setProperty('dash', JSON.stringify(d));
  }
  if (!d.scriptId) {
    var rec = h_makeApp_('5th Grade Teacher Dashboard', d.sheetId, h_get_(H_SRC + 'dashboard/teacher-dashboard.gs'), 'MYSELF');
    d.scriptId = rec.scriptId; d.deploymentId = rec.deploymentId; d.url = rec.url;
    props.setProperty('dash', JSON.stringify(d));
  }
  var ss = SpreadsheetApp.openById(d.sheetId);
  var sheet = 'application/vnd.google-apps.spreadsheet', doc = 'application/vnd.google-apps.document';
  var links = {
    WEBSITE_APP: WEBSITE_APP_URL, TRACKER_APP: TRACKER_APP_URL,
    TRACKER_SHEET: TRACKER_SHEET_URL || h_find_('5th Grade Class Tracker', sheet),
    QUIZ_SHEET: QUIZ_SHEET_URL || h_find_('5th Grade - Quiz Links', sheet),
    MATH_TRACKER: h_find_('2627 My Math Standards and Targets Tracker: Student Template', doc),
    SCI_TRACKER: h_find_('2627 My Science Standards and Targets Tracker: Student Template', doc),
    DASH_PAGE: d.url
  };
  H_UNITS.forEach(function (U) { var r = props.getProperty('unit|' + U.uid); if (r) links['UNIT_' + U.uid.replace(/-/g, '_')] = JSON.parse(r).url; });
  var sh = ss.getSheetByName('Start Here');
  var old = {};
  if (sh && sh.getLastRow() > 0) sh.getDataRange().getValues().forEach(function (r) { if (r[0] && r[2]) old[r[0]] = r[2]; });
  if (!sh) sh = ss.insertSheet('Start Here');
  var rows = Object.keys(links).map(function (k) { return [k, '', links[k] || old[k] || '']; });
  Object.keys(old).forEach(function (k) { if (!links.hasOwnProperty(k)) rows.push([k, '', old[k]]); });
  sh.clear();
  sh.getRange(1, 1, rows.length, 3).setValues(rows);
  BOOK_ = ss;
  setup();
  if (links.QUIZ_SHEET) { try { refreshQuizzes(); } catch (e) { Logger.log('Quizzes: ' + e.message); } }
  if (links.TRACKER_SHEET) { try { refreshStudentWork(); } catch (e) { Logger.log('Student work: ' + e.message); } }
  ['TRACKER_SHEET', 'QUIZ_SHEET', 'MATH_TRACKER', 'SCI_TRACKER'].forEach(function (k) { if (!links[k]) Logger.log('Not found in your Drive (paste it on Start Here later): ' + k); });
  return d;
}

/* ---------- the Teacher Dashboard code (the helper uses it to fill in your dashboard Sheet) ---------- */
