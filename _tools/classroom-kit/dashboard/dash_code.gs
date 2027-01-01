
/* ---------- setup ---------- */

var BOOK_ = null;
function one_() { return typeof NO_UNIT_APPS !== 'undefined' && NO_UNIT_APPS; }
function guard_() { if (typeof isOwner_ === 'function' && !isOwner_() && !(typeof KEY_OK_ !== 'undefined' && KEY_OK_)) throw new Error('Only the teacher can do this.'); }
function pageKey__(key) { if (typeof keyOk_ === 'function') keyOk_(key); }
function book_() {
  if (typeof loadUnits_ === 'function') loadUnits_();
  if (BOOK_) return BOOK_;
  if (typeof dashBook_ === 'function') { var b = dashBook_(); if (b) return (BOOK_ = b); }
  return SpreadsheetApp.getActiveSpreadsheet();
}

var LINK_ROWS = [
  ['WEBSITE_APP', 'Class Website app link (Goal 1)', 'Ends in /exec'],
  ['TRACKER_APP', 'Class Tracker app link (Goal 2)', 'Ends in /exec'],
  ['TRACKER_SHEET', 'Class Tracker Sheet (Goal 2)', 'Open the Sheet and copy its address bar'],
  ['QUIZ_SHEET', 'Quiz Links Sheet (Goal 3)', '"5th Grade - Quiz Links" address bar'],
  ['MATH_TRACKER', 'Math Standards Tracker doc (Goal 4)', 'Address bar of the doc'],
  ['SCI_TRACKER', 'Science Standards Tracker doc (Goal 4)', 'Address bar of the doc'],
  ['ARCADE_APP', 'Math Review Arcade link (Goal 5)', 'Only if you use it'],
  ['DASH_PAGE', 'This dashboard\'s page (bookmark it)', 'Deploy, then Web app URL']
];
if (typeof NO_UNIT_APPS !== 'undefined' && NO_UNIT_APPS) LINK_ROWS = LINK_ROWS.filter(function (L) { return L[0] !== 'ARCADE_APP'; });
if (typeof NO_UNIT_APPS !== 'undefined' && NO_UNIT_APPS) LINK_ROWS.push(['TEACHER_KEY', 'Your teacher key (keep it private)', 'Your teacher page = Classroom App link + ?teacher= + this key']);

function onOpen() {
  SpreadsheetApp.getUi().createMenu('Dashboard')
    .addItem('Refresh quizzes', 'refreshQuizzes')
    .addItem('Refresh student work', 'refreshStudentWork')
    .addItem('Open the dashboard page', 'showPageLink')
    .addSeparator().addItem('Set up again (keeps your checkmarks)', 'setup')
    .addToUi();
}

function setup() {
  guard_();
  var ss = book_();
  var keep = savedMarks_(ss);
  start_(ss);
  UNITS.forEach(function (U) { unitTab_(ss, U, keep[U.uid] || {}); });
  tab_(ss, 'Quizzes'); tab_(ss, 'Student Work');
  var s1 = ss.getSheetByName('Sheet1'); if (s1 && ss.getSheets().length > 1) ss.deleteSheet(s1);
  try { ss.setActiveSheet(ss.getSheetByName('Start Here')); } catch (e) {}
  try { onOpen(); } catch (e) {}
  Logger.log('Dashboard is ready. Go back to the Sheet.');
}

function tab_(ss, name) { return ss.getSheetByName(name) || ss.insertSheet(name); }
function tabName_(U) { return U.tab; }

function start_(ss) {
  var sh = tab_(ss, 'Start Here'), old = {};
  if (sh.getLastRow() > 0) sh.getDataRange().getValues().forEach(function (r) { if (r[0]) old[r[0]] = r[2]; });
  sh.clear(); sh.setHiddenGridlines(true);
  sh.getRange('B1').setValue('5th Grade Teacher Dashboard').setFontSize(20).setFontWeight('bold').setFontColor('#1E2D4F');
  sh.getRange('B2').setValue('Paste each link in column C when you have it. Everything else fills in by itself. Dashboard menu (top): Refresh quizzes, Refresh student work, Open the dashboard page.').setFontColor('#5B6475').setWrap(false);
  var rows = [['', 'Setup checklist', 'Link (paste here)', 'Done?', 'Where to find it']];
  LINK_ROWS.forEach(function (L) { var lab = L[1], where = L[2];
    if (one_() && L[0] === 'WEBSITE_APP') { lab = 'Classroom App link'; where = 'Fills in when you open your teacher page'; }
    if (one_() && L[0] === 'DASH_PAGE') { lab = 'Your teacher page (bookmark it)'; where = 'Your Classroom App link with ?teacher=1'; }
    rows.push([L[0], lab, old[L[0]] || '', '', where]); });
  if (!one_()) UNITS.forEach(function (U) { rows.push(['UNIT_' + U.uid.replace(/-/g, '_'), 'Unit app: ' + U.name, old['UNIT_' + U.uid.replace(/-/g, '_')] || '', '', U.file]); });
  sh.getRange(4, 1, rows.length, 5).setValues(rows);
  for (var i = 1; i < rows.length; i++) {
    var r = 4 + i;
    sh.getRange(r, 4).setFormula('=IF(LEN(C' + r + ')>0,"✓ done","—")');
    ss.setNamedRange(rows[i][0], sh.getRange(r, 3));
  }
  sh.getRange(4, 1, 1, 5).setFontWeight('bold').setBackground('#1E2D4F').setFontColor('#FFFFFF');
  sh.getRange(5, 2, LINK_ROWS.length, 1).setFontWeight('bold');
  sh.getRange(5 + LINK_ROWS.length, 1, UNITS.length, 5).setBackground('#F7F7F4');
  sh.getRange(5, 3, rows.length - 1, 1).setBackground('#FFF8E1');
  sh.hideColumns(1);
  sh.setColumnWidth(2, 330).setColumnWidth(3, 420).setColumnWidth(4, 70).setColumnWidth(5, 380);
  sh.setFrozenRows(4);
  var done = 5 + rows.length;
  sh.getRange(done, 2).setValue('Progress').setFontWeight('bold');
  sh.getRange(done, 3).setFormula('=COUNTIF(D5:D' + (3 + rows.length) + ',"✓ done")&" of ' + (rows.length - 1) + ' links pasted"');
}

function savedMarks_(ss) {
  var keep = {};
  UNITS.forEach(function (U) {
    var sh = ss.getSheetByName(U.tab); if (!sh || sh.getLastRow() < 4) return;
    var m = keep[U.uid] = {};
    sh.getRange(4, 1, sh.getLastRow() - 3, 8).getValues().forEach(function (r) { if (r[7]) m[r[7]] = [r[4], r[5], r[6]]; });
  });
  return keep;
}

function linkFormula_(U, pathCell) {
  if (one_()) return '=IF(LEN(WEBSITE_APP)=0,"(open your teacher page once to fill this in)",REGEXREPLACE(REGEXREPLACE(WEBSITE_APP,"[?#].*$",""),"/exec/.*$","/exec")&"?_p=a/"&SUBSTITUTE(' + pathCell + ',"?","&"))';
  var nm = 'UNIT_' + U.uid.replace(/-/g, '_');
  return '=IF(LEN(' + nm + ')+LEN(WEBSITE_APP)=0,"(paste the unit app link on Start Here)",REGEXREPLACE(REGEXREPLACE(IF(LEN(' + nm + ')>0,' + nm + ',WEBSITE_APP),"[?#].*$",""),"/exec/.*$","/exec")&"/a/"&' + pathCell + ')';
}

function unitTab_(ss, U, keep) {
  var sh = tab_(ss, U.tab);
  sh.clear(); sh.setHiddenGridlines(true);
  sh.getRange('A1').setValue(U.name).setFontSize(16).setFontWeight('bold').setFontColor('#1E2D4F');
  sh.getRange('A2').setValue('Copy a student link into Google Classroom. Check "Posted" when students have it (the date fills in).').setFontColor('#5B6475');
  var head = [['Part', 'Type', 'Title', 'Student link', 'Posted', 'Date posted', 'Notes', 'path']];
  var rows = U.items.map(function (it) { var k = keep[it.path] || [false, '', '']; return [it.group, it.type, it.title, '', k[0] === true, k[1], k[2], it.path]; });
  sh.getRange(3, 1, 1, 8).setValues(head).setFontWeight('bold').setBackground('#1E2D4F').setFontColor('#FFFFFF');
  if (rows.length) {
    sh.getRange(4, 1, rows.length, 8).setValues(rows);
    var f = rows.map(function (r, i) { return [linkFormula_(U, 'H' + (4 + i))]; });
    sh.getRange(4, 4, rows.length, 1).setFormulas(f).setFontColor('#1D4ED8');
    sh.getRange(4, 5, rows.length, 1).insertCheckboxes();
    sh.getRange(4, 6, rows.length, 1).setNumberFormat('mmm d, yyyy');
    var last = '';
    rows.forEach(function (r, i) { if (r[0] !== last) { last = r[0]; sh.getRange(4 + i, 1, 1, 7).setBorder(true, null, null, null, null, null, '#FFC107', SpreadsheetApp.BorderStyle.SOLID_MEDIUM); } });
  }
  sh.hideColumns(8);
  sh.setColumnWidth(1, 230).setColumnWidth(2, 100).setColumnWidth(3, 300).setColumnWidth(4, 430).setColumnWidth(5, 60).setColumnWidth(6, 110).setColumnWidth(7, 220);
  sh.setFrozenRows(3);
}

/* Fills in the date when a Posted box is checked. */
function onEdit(e) {
  try {
    var sh = e.range.getSheet(), r = e.range.getRow(), c = e.range.getColumn(), name = sh.getName();
    var col = name === 'Quizzes' ? 4 : (UNITS.some(function (U) { return U.tab === name; }) ? 5 : 0);
    if (!col || r < 4 || c !== col) return;
    sh.getRange(r, col + 1).setValue(e.range.getValue() === true ? new Date() : '');
  } catch (err) {}
}

/* ---------- quizzes ---------- */

function refreshQuizzes() {
  guard_();
  var ss = book_(), url = named_(ss, 'QUIZ_SHEET');
  if (!url) return say_('Paste the Quiz Links Sheet address on Start Here first (Goal 3).');
  var data = [];
  String(url).split(/[\s,]+/).filter(String).forEach(function (u) {
    var src = SpreadsheetApp.openByUrl(u), links = src.getSheetByName('Quiz Links') || src.getSheets()[0];
    data = data.concat(links.getDataRange().getValues().slice(1).filter(function (r) { return r[1]; }));
  });
  var sh = tab_(ss, 'Quizzes'), keep = {};
  if (sh.getLastRow() >= 4) sh.getRange(4, 1, sh.getLastRow() - 3, 6).getValues().forEach(function (r) { if (r[1]) keep[r[1]] = [r[3], r[4], r[5]]; });
  sh.clear(); sh.setHiddenGridlines(true);
  sh.getRange('A1').setValue('Google Form quizzes').setFontSize(16).setFontWeight('bold').setFontColor('#1E2D4F');
  sh.getRange('A2').setValue('Post only the student link. Edit links stay in your Quiz Links Sheet.').setFontColor('#5B6475');
  sh.getRange(3, 1, 1, 6).setValues([['Unit', 'Quiz', 'Student link', 'Posted', 'Date posted', 'Notes']]).setFontWeight('bold').setBackground('#1E2D4F').setFontColor('#FFFFFF');
  if (data.length) {
    var rows = data.map(function (r) { var k = keep[r[1]] || [false, '', '']; return [r[0], r[1], r[2], k[0] === true, k[1], k[2]]; });
    sh.getRange(4, 1, rows.length, 6).setValues(rows);
    sh.getRange(4, 4, rows.length, 1).insertCheckboxes();
    sh.getRange(4, 5, rows.length, 1).setNumberFormat('mmm d, yyyy');
  }
  sh.setColumnWidth(1, 230).setColumnWidth(2, 360).setColumnWidth(3, 430).setColumnWidth(4, 60).setColumnWidth(5, 110).setColumnWidth(6, 220);
  sh.setFrozenRows(3);
  say_('Quizzes updated: ' + data.length + ' quizzes.');
}

/* ---------- student work (from the Class Tracker Sheet) ---------- */

var WORK_TABS = ['Pre-Tests', 'Quizzes', 'Targeted Practice', 'Skill Builders', 'Notes Practice', 'Tutorials'];

function unitKey_(v) {
  var s = String(v || '').toLowerCase().replace(/science|sci/g, 's').replace(/math/g, 'm').replace(/unit|[^a-z0-9]/g, '');
  var m = /^([ms])0*(\d+a?)$/.exec(s);
  return m ? (m[1] === 'm' ? 'math-u' : 'sci-u') + m[2] : '';
}

function workData_() {
  var ss = book_(), url = named_(ss, 'TRACKER_SHEET');
  if (!url) return null;
  var t = SpreadsheetApp.openByUrl(url), out = {};
  UNITS.forEach(function (U) { out[U.uid] = { tabs: {}, students: {}, last: null, arcade: 0 }; });
  WORK_TABS.forEach(function (name) {
    var sh = t.getSheetByName(name); if (!sh || sh.getLastRow() < 2) return;
    sh.getRange(2, 1, sh.getLastRow() - 1, 8).getValues().forEach(function (r) {
      var uid = unitKey_(r[3]); if (!out[uid] || !r[1]) return;
      var u = out[uid], pct = Number(r[7]);
      var tb = u.tabs[name] = u.tabs[name] || { n: 0, sum: 0 }; tb.n++; if (pct >= 0) tb.sum += pct;
      var st = u.students[r[1]] = u.students[r[1]] || { n: 0, sum: 0, last: null };
      st.n++; if (pct >= 0) st.sum += pct;
      var d = r[0] instanceof Date ? r[0] : null;
      if (d && (!st.last || d > st.last)) st.last = d;
      if (d && (!u.last || d > u.last)) u.last = d;
    });
  });
  var ar = t.getSheetByName('Arcade');
  if (ar && ar.getLastRow() > 1) ar.getRange(2, 1, ar.getLastRow() - 1, 6).getValues().forEach(function (r) {
    UNITS.forEach(function (U) { if (U.games.indexOf(String(r[3])) >= 0) out[U.uid].arcade += Number(r[5]) || 0; });
  });
  return out;
}

function refreshStudentWork() {
  guard_();
  var ss = book_(), W = workData_();
  if (!W) return say_('Paste the Class Tracker Sheet address on Start Here first (Goal 2).');
  var sh = tab_(ss, 'Student Work');
  sh.clear(); sh.setHiddenGridlines(true);
  sh.getRange('A1').setValue('Student work by unit').setFontSize(16).setFontWeight('bold').setFontColor('#1E2D4F');
  sh.getRange('A2').setValue('From your Class Tracker Sheet. Average = % right on the first try. Updated ' + Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'MMM d, h:mm a') + '. Dashboard menu → Refresh student work to update.').setFontColor('#5B6475');
  var head = ['Unit', 'Students', 'Pre-tests', 'Pre-test avg', 'Quizzes', 'Quiz avg', 'Targeted practice', 'Skill Builders', 'Lesson practice', 'Game minutes', 'Last activity'];
  var rows = UNITS.map(function (U) {
    var u = W[U.uid], tb = function (n) { return u.tabs[n] || { n: 0, sum: 0 }; }, avg = function (n) { var x = tb(n); return x.n ? x.sum / x.n : ''; };
    return [U.name, Object.keys(u.students).length, tb('Pre-Tests').n, avg('Pre-Tests'), tb('Quizzes').n, avg('Quizzes'), tb('Targeted Practice').n, tb('Skill Builders').n,
      tb('Notes Practice').n + tb('Tutorials').n, Math.round(u.arcade), u.last || ''];
  });
  sh.getRange(3, 1, 1, head.length).setValues([head]).setFontWeight('bold').setBackground('#1E2D4F').setFontColor('#FFFFFF');
  sh.getRange(4, 1, rows.length, head.length).setValues(rows);
  sh.getRange(4, 4, rows.length, 1).setNumberFormat('0%'); sh.getRange(4, 6, rows.length, 1).setNumberFormat('0%');
  sh.getRange(4, 11, rows.length, 1).setNumberFormat('mmm d');
  var r0 = 6 + rows.length;
  sh.getRange(r0, 1).setValue('Students by unit (number of activities sent · average % right · last activity)').setFontWeight('bold').setFontColor('#1E2D4F');
  var r = r0 + 1;
  UNITS.forEach(function (U) {
    var st = W[U.uid].students, names = Object.keys(st).sort();
    if (!names.length) return;
    sh.getRange(r, 1).setValue(U.name).setFontWeight('bold').setBackground('#F1F3F7'); r++;
    var data = names.map(function (n) { var x = st[n]; return ['', n, x.n, x.n ? x.sum / x.n : '', x.last || '']; });
    sh.getRange(r, 1, data.length, 5).setValues(data);
    sh.getRange(r, 4, data.length, 1).setNumberFormat('0%'); sh.getRange(r, 5, data.length, 1).setNumberFormat('mmm d');
    r += data.length + 1;
  });
  sh.setColumnWidth(1, 300); for (var c = 2; c <= 11; c++) sh.setColumnWidth(c, 110);
  sh.setFrozenRows(3);
  say_('Student work updated.');
}

/* ---------- the dashboard page (web app, only you can open it) ---------- */

function doGet() {
  return HtmlService.createHtmlOutput(PAGE_HTML).setTitle('Teacher Dashboard').addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function showPageLink() {
  var u = ''; try { u = ScriptApp.getService().getUrl() || ''; } catch (e) {}
  say_(u ? 'Your dashboard page: ' + u : 'Deploy this script as a web app first (Goal 7, Part D). Then this shows the page link.');
}

/* Called by the page. */
function pageData(key) {
  pageKey__(key);
  guard_();
  var ss = book_(), links = {};
  LINK_ROWS.forEach(function (L) { links[L[0]] = named_(ss, L[0]); });
  var units = UNITS.map(function (U) {
    var base = named_(ss, 'UNIT_' + U.uid.replace(/-/g, '_')), own = !!base;
    base = base || links.WEBSITE_APP || '';
    base = base.replace(/[?#].*$/, '').replace(/(\/exec)\/.*$/, '$1');
    var sh = ss.getSheetByName(U.tab), marks = {};
    if (sh && sh.getLastRow() >= 4) sh.getRange(4, 1, sh.getLastRow() - 3, 8).getValues().forEach(function (r, i) { marks[r[7]] = { row: 4 + i, posted: r[4] === true, date: r[5] ? Utilities.formatDate(new Date(r[5]), Session.getScriptTimeZone(), 'MMM d') : '', notes: r[6] }; });
    return { uid: U.uid, name: U.name, subj: U.subj, tab: U.tab, quizUnit: U.quizUnit, own: own, base: base, dates: U.dates || '', start: U.start || '', end: U.end || '',
      items: U.items.map(function (it) { var m = marks[it.path] || {}; return { g: it.group, t: it.type, title: it.title, when: it.when || '', d1: it.d1 || '', d2: it.d2 || '', w: it['with'] || 0, path: it.path, link: base ? pageLink_(base, 'a', it.path) : '', row: m.row || 0, posted: !!m.posted, date: m.date || '' }; }) };
  });
  var quizzes = [];
  var q = ss.getSheetByName('Quizzes');
  if (q && q.getLastRow() >= 4) q.getRange(4, 1, q.getLastRow() - 3, 5).getValues().forEach(function (r, i) {
    if (r[1]) quizzes.push({ unit: r[0], title: r[1], link: r[2], row: 4 + i, posted: r[3] === true, date: r[4] ? Utilities.formatDate(new Date(r[4]), Session.getScriptTimeZone(), 'MMM d') : '' });
  });
  var work = null;
  try { var W = workData_(); if (W) { work = {}; Object.keys(W).forEach(function (k) { var u = W[k], tb = function (n) { return u.tabs[n] || { n: 0, sum: 0 }; };
    work[k] = { students: Object.keys(u.students).length, pre: tb('Pre-Tests').n, preAvg: tb('Pre-Tests').n ? Math.round(100 * tb('Pre-Tests').sum / tb('Pre-Tests').n) : null,
      quiz: tb('Quizzes').n, quizAvg: tb('Quizzes').n ? Math.round(100 * tb('Quizzes').sum / tb('Quizzes').n) : null, targeted: tb('Targeted Practice').n, skill: tb('Skill Builders').n,
      practice: tb('Notes Practice').n + tb('Tutorials').n, arcade: Math.round(u.arcade), last: u.last ? Utilities.formatDate(u.last, Session.getScriptTimeZone(), 'MMM d') : '',
      list: Object.keys(u.students).sort().map(function (n) { var x = u.students[n]; return [n, x.n, x.n ? Math.round(100 * x.sum / x.n) : null, x.last ? Utilities.formatDate(x.last, Session.getScriptTimeZone(), 'MMM d') : '']; }) }; }); } } catch (e) { work = { error: String(e.message || e) }; }
  var app = String(links.WEBSITE_APP || '').replace(/[?#].*$/, '').replace(/(\/exec)\/.*$/, '$1');
  var P = PropertiesService.getScriptProperties(), nowDef = typeof NOW === 'undefined' ? {} : NOW;
  return { now: { math: P.getProperty('NOW_math') || '', science: P.getProperty('NOW_science') || nowDef.science || '' }, today: Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd'), pass: typeof keyPass_ === 'function' ? keyPass_() : '',
    pages: typeof SITE_PAGES === 'undefined' || !app ? [] : SITE_PAGES.map(function (p) { return { title: p[0], link: pageLink_(app, 'a', p[1]) }; }),
    links: links, units: units, quizzes: quizzes, work: work, sheet: ss.getUrl(), one: one_() };
}

/* Called by the Small Groups page. The scores come from the "Fix Quiz Answers" script, which saves them every 5 minutes on school days. */
function pageGroups(key) {
  pageKey__(key); guard_();
  var it = DriveApp.getFilesByName('Quiz scores for Small Groups (private)');
  while (it.hasNext()) { var f = it.next(); if (!f.isTrashed()) return JSON.parse(f.getBlob().getDataAsString('UTF-8')); }
  return { quizzes: {} };
}

/* Called by the Seating page. Names come from the Roster tab of the Class Tracker Sheet. The saved seats stay in this script, in the teacher's own account. */
function pageSeats(key) {
  pageKey__(key); guard_();
  var url = named_(book_(), 'TRACKER_SHEET'), names = { '1': [], '2': [] }, P = PropertiesService.getScriptProperties();
  var get = function (k) { try { return JSON.parse(P.getProperty('SEATS_' + k) || 'null'); } catch (e) { return null; } };
  var sh = url ? SpreadsheetApp.openByUrl(url).getSheetByName('Roster') : null;
  if (sh && sh.getLastRow() > 1) sh.getRange(2, 1, sh.getLastRow() - 1, 2).getValues().forEach(function (r) {
    var n = String(r[0] || '').replace(/\s+/g, ' ').trim(), c = (String(r[1]).match(/\d+/) || [''])[0];
    if (n && names[c] && names[c].indexOf(n) < 0) names[c].push(n);
  });
  return { names: names, room: get('room'), plans: { '1': get('1'), '2': get('2') } };
}
function pageSeatsSave(key, what, data) {
  pageKey__(key); guard_();
  if (['room', '1', '2'].indexOf(String(what)) < 0) throw new Error('Nothing to save.');
  PropertiesService.getScriptProperties().setProperty('SEATS_' + what, JSON.stringify(data));
  return true;
}

/* Called by the page's Refresh buttons. */
function pageRefresh(key, which) { pageKey__(key); guard_(); if (which === 'quizzes') refreshQuizzes(); else refreshStudentWork(); return pageData(key); }

/* Called by the page when a Posted box is clicked. */
function setPosted(key, tab, row, on) {
  pageKey__(key);
  guard_();
  var ss = book_(), sh = ss.getSheetByName(tab);
  if (!sh || row < 4) return false;
  var col = tab === 'Quizzes' ? 4 : 5;
  sh.getRange(row, col).setValue(!!on);
  sh.getRange(row, col + 1).setValue(on ? new Date() : '');
  return true;
}

function named_(ss, name) { var r = ss.getRangeByName(name); return r ? String(r.getValue() || '').trim() : ''; }
function say_(msg) { try { book_().toast(msg, 'Dashboard', 8); } catch (e) {} Logger.log(msg); }
