/**
 * Ms. Tesnar's Math Review Arcade — Google Apps Script web app (inside a Google Sheet).
 * © 2026 Alexis Tesnar. All rights reserved. Do not copy, reuse, or put into AI tools.
 *
 * Pages (one link, ?p= picks the page): Home (Top Students line + games + Reset Room),
 * FoodFight, Squeaky, Mansion, Ripples, Music. Each page is an HTML file in this project with that exact name.
 *
 * Top Students line = the same counting as the class website:
 *   Most time        = active minutes in the games (60 max per student, per game, per day)
 *   Most activities  = rounds finished: a Food Fight lunch period or a Squeaky Cheeks room, classic or The Mansion (20 max per game per day)
 *   This week = since Monday 12:00 am. This year = since Aug 1. Top 5 of each.
 * Only FIRST names leave this Sheet (or the "Show as" name on the Roster). Only students on the Roster are shown.
 * The Reset Room pages (Ripples, Music) never send anything.
 *
 * Setup: TEACHER_SETUP.md. After pasting, choose setup in the menu above and press Run once.
 */
var PAGES = {
  home:      ['Home',      "Ms. Tesnar's Math Review Arcade"],
  foodfight: ['FoodFight', 'Cafeteria Food Fight'],
  squeaky:   ['Squeaky',   'Squeaky Cheeks'],
  mansion:   ['Mansion',   'Squeaky Cheeks: The Mansion'],
  ripples:   ['Ripples',   'Ripples · Reset Room'],
  music:     ['Music',     'Chill Music']
};
var GAMES = { 'Cafeteria Food Fight': 1, 'Squeaky Cheeks': 1, 'Squeaky Cheeks: The Mansion': 1 };
var HEAD = {
  'Roster': ['Student (first and last)', 'Show as (optional)', 'Also typed as (commas)'],
  'Plays': ['Time', 'Typed name', 'Student (from Roster)', 'Game', 'Minutes', 'Rounds', 'Right', 'Tries'],
  'Hide from ticker': ['Student (first and last)', 'Students typed here never show on the Top Students line.']
};

function doGet(e) {
  var p = (e && e.parameter && e.parameter.p) || 'home', f = PAGES[p] || PAGES.home;
  var url = ScriptApp.getService().getUrl().replace(/\/a\/macros\/[^\/]+\//, '/macros/');
  var html = HtmlService.createHtmlOutputFromFile(f[0]).getContent().split('%%APP_URL%%').join(url);
  return HtmlService.createHtmlOutput(html)
    .setTitle(f[1])
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.DEFAULT);
}

/* ── run once from the editor ── */
function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error('Open this script from your Google Sheet (Extensions → Apps Script), then run setup again.');
  PropertiesService.getScriptProperties().setProperty('SHEET_ID', ss.getId());
  Object.keys(HEAD).forEach(function (n) { tab_(ss, n); });
  var rm = ss.getSheetByName('Read Me') || ss.insertSheet('Read Me', 0);
  rm.clear();
  var lines = [
    ["Ms. Tesnar's Math Review Arcade — Read Me"],
    ['Roster: type each student (first and last). "Show as" is optional: leave it blank to show the first name, or type what to show (for two students named Maya, type "Maya B" and "Maya T"). "Also typed as": other spellings the student types, with commas.'],
    ['Only students on the Roster ever show on the Top Students line, and only their first name (or "Show as").'],
    ['Plays: one row each time a game sends time or a finished round. A row with an empty "Student" column means the typed name is not on the Roster: add that spelling to "Also typed as".'],
    ['Hide from ticker: type a student here to keep them off the Top Students line.'],
    ['To see what the website will show: in Extensions → Apps Script, choose checkTopStudents and press Run, then open the Execution log.'],
    ['© 2026 Alexis Tesnar. All rights reserved.']
  ];
  rm.getRange(1, 1, lines.length, 1).setValues(lines);
  rm.getRange('A1').setFontWeight('bold').setFontSize(14);
  rm.setColumnWidth(1, 900);
  var blank = ss.getSheetByName('Sheet1');
  if (blank && blank.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(blank);
  ss.setActiveSheet(ss.getSheetByName('Roster'));
}
function book_() {
  var id = PropertiesService.getScriptProperties().getProperty('SHEET_ID');
  return id ? SpreadsheetApp.openById(id) : SpreadsheetApp.getActiveSpreadsheet();
}
function tab_(ss, name) {
  var sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    var h = HEAD[name];
    if (h) { sh.getRange(1, 1, 1, h.length).setValues([h]).setFontWeight('bold'); sh.setFrozenRows(1); }
  }
  return sh;
}

/* ── the games send here (google.script.run.logPlay) ── */
function logPlay(d) {
  d = d || {};
  var typed = String(d.name || '').replace(/[^A-Za-z' \-]/g, '').replace(/\s+/g, ' ').trim().slice(0, 40);
  var game = String(d.game || '');
  if (!typed || !GAMES[game]) return { ok: false };
  var num = function (v, max) { v = Number(v); return isFinite(v) && v > 0 ? Math.min(max, Math.round(v * 10) / 10) : 0; };
  var minutes = num(d.minutes, 15), rounds = Math.floor(num(d.rounds, 5)), right = Math.floor(num(d.right, 200)), tries = Math.floor(num(d.tries, 200));
  if (!minutes && !rounds && !tries) return { ok: true };
  var st = student_(typed);
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    tab_(book_(), 'Plays').appendRow([new Date(), typed, st ? st.real : '', game, minutes, rounds, right, tries]);
  } finally { lock.releaseLock(); }
  return { ok: true };
}

/* ── names ── */
function norm_(s) { return String(s || '').toLowerCase().replace(/[^a-z]/g, ''); }
var ROSTER_ = null;
function roster_() {
  if (ROSTER_) return ROSTER_;
  ROSTER_ = { n: 0, map: {} };
  var sh = book_().getSheetByName('Roster'), n = sh ? sh.getLastRow() : 0;
  if (n > 1) sh.getRange(2, 1, n - 1, 3).getValues().forEach(function (r) {
    var real = String(r[0] || '').replace(/\s+/g, ' ').trim(); if (!real) return;
    var show = String(r[1] || '').trim() || real.split(' ')[0];
    var s = { real: real, show: show.replace(/[<>&"]/g, '').slice(0, 20), key: norm_(real) };
    ROSTER_.n++;
    [real].concat(String(r[2] || '').split(',')).forEach(function (a) { var k = norm_(a); if (k.length >= 3) ROSTER_.map[k] = s; });
  });
  return ROSTER_;
}
function student_(typed) { return roster_().map[norm_(typed)] || null; }
function hideList_() {
  var sh = tab_(book_(), 'Hide from ticker'), n = sh.getLastRow(), out = {};
  if (n > 1) sh.getRange(2, 1, n - 1, 1).getValues().forEach(function (r) { var s = student_(r[0]); out[s ? s.key : norm_(r[0])] = 1; });
  return out;
}

/* ── Top Students line (the Home page asks with google.script.run.getTopStudents) ── */
function topData_() {
  var now = new Date(), wk = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  wk.setDate(wk.getDate() - ((wk.getDay() + 6) % 7));                                          // Monday 12:00 am
  var yr = new Date(now.getMonth() >= 7 ? now.getFullYear() : now.getFullYear() - 1, 7, 1);    // Aug 1
  var R = roster_(), hide = hideList_(), P = {}, day = {};
  var sh = book_().getSheetByName('Plays'), n = sh ? sh.getLastRow() : 0;
  if (R.n && n > 1) sh.getRange(2, 1, n - 1, 6).getValues().forEach(function (r) {
    var when = r[0] instanceof Date ? r[0] : new Date(r[0]); if (isNaN(when) || when < yr) return;
    var s = student_(r[2]) || student_(r[1]); if (!s || hide[s.key]) return;
    var dk = s.key + '|' + r[3] + '|' + when.toDateString(), d = day[dk] || (day[dk] = { m: 0, r: 0 });
    var mins = Math.max(0, Math.min(Number(r[4]) || 0, 60 - d.m)), rounds = Math.max(0, Math.min(Number(r[5]) || 0, 20 - d.r));
    d.m += mins; d.r += rounds;
    var p = P[s.key] || (P[s.key] = { show: s.show, wt: 0, wd: 0, yt: 0, yd: 0 });
    p.yt += mins; p.yd += rounds; if (when >= wk) { p.wt += mins; p.wd += rounds; }
  });
  function top(f) {
    return Object.keys(P).map(function (k) { return P[k]; }).filter(function (p) { return p[f] >= 1; })
      .sort(function (a, b) { return b[f] - a[f]; }).slice(0, 5)
      .map(function (p) { return { name: p.show, v: Math.round(p[f]) }; });
  }
  return { ok: true, updated: now.toISOString(), week: { time: top('wt'), done: top('wd') }, year: { time: top('yt'), done: top('yd') } };
}
function getTopStudents() {
  var cache = CacheService.getScriptCache(), hit = cache.get('top');
  if (hit) return JSON.parse(hit);
  var d = topData_();
  try { cache.put('top', JSON.stringify(d), 300); } catch (e) {}
  return d;
}
/* Run from the editor: shows what the website will show (and clears the 5-minute saved copy). */
function checkTopStudents() {
  CacheService.getScriptCache().remove('top');
  var d = topData_();
  Logger.log(roster_().n ? JSON.stringify(d) : 'The Roster tab is empty, so no names will show. Type your students on the Roster tab.');
  return d;
}
