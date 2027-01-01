/* Runs the real classroom-app.gs in a stand-in for Google and serves it on http://127.0.0.1:8899/exec
   From the repo root:  node _tools/classroom-kit/classroom-app/test_dashboard.js        (add "serve" to keep it running) */
const fs = require('fs'), vm = require('vm'), http = require('http'), url = require('url'), zlib = require('zlib'), crypto = require('crypto');
const D = '_tools/classroom-kit/classroom-app/';
let src = fs.readFileSync('_tools/classroom-kit/dashboard/mock.js', 'utf8'); src = src.slice(src.indexOf('function Sheet('), src.indexOf('const dash = new Book'));
const { Sheet, Book } = new Function('LOGX', src + ';return {Sheet, Book};')();
const LOG = [], props = {}, cache = {}, drive = {}, books = {}, triggers = []; let n = 0, active = 'teacher@example.org';
const S = { latest: null, net: true };
const SHEET = 'application/vnd.google-apps.spreadsheet', DOC = 'application/vnd.google-apps.document', GS = 'application/vnd.google-apps.script';
const api = id => { const f = drive[id]; return { getId: () => id, getName: () => f.name, isTrashed: () => !!f.trashed, getUrl: () => f.url || 'https://drive.google.com/file/d/' + id, getMimeType: () => f.mime, getLastUpdated: () => new Date(f.t),
  getOwner: () => ({ getEmail: () => f.owner || 'teacher@example.org' }), setContent: c => { f.content = c; }, getBlob: () => ({ getDataAsString: () => f.content }), moveTo() {} }; };
const add = (name, mime, o) => { const id = 'F' + (++n); drive[id] = Object.assign({ name, mime, t: Date.parse('2026-12-22T15:00:00Z') }, o || {}); return api(id); };
const iter = l => { let i = 0; return { hasNext: () => i < l.length, next: () => l[i++] }; };
add('5th Grade Class Tracker', SHEET, { url: 'https://docs.google.com/spreadsheets/d/TRACK/edit' }); add('5th Grade - Quiz Links', SHEET, { url: 'https://docs.google.com/spreadsheets/d/QUIZ/edit' });
add('2627 My Math Standards and Targets Tracker: Student Template', DOC, { url: 'https://docs.google.com/document/d/M/edit' });
['5th Grade Classroom App', 'Class Website', 'Water & Air Pressure Day 3', 'Weather & Climate Day 2', 'Water Cycle Day 1', 'Ecosystem Test Review', 'Ecosystems', 'Ecosystems Review Quiz', 'Food Chains and Food Webs', 'Arcade', 'Math Dash', 'Math Blaster-Laser', 'Aquatic Ecosystems', 'Ecosystems quiz', 'Saltwater Explorer', 'Fraction Review Quest', 'Biome Explorer', 'Cafeteria Food Fight', 'Fix Quiz Answes', 'Unit Quizzes', 'Tracker Builder', 'Untitled project', 'Water & Air Pressure Quiz', 'The Grey Ghost Practice Test', 'Biome quiz'].forEach(x => add(x, GS));
const who = {}; [['Ana One', 1, [1, 2, 4]], ['Ben Two', 1, [2, 4]], ['Cal Three', 1, [1, 4]], ['Dee Four', 1, [3, 4]], ['Eli Five', 1, [4]], ['Fay Six', 1, []], ['Gus Seven', 1, [2, 3]], ['Hal Eight', 0, [1, 2]], ['Ivy Nine', 0, []]].forEach(x => { who[x[0]] = { n: x[0], day: '2027-01-05', am: !!x[1], miss: x[2] }; });
add('Quiz scores for Small Groups (private)', 'application/json', { content: JSON.stringify({ day: '2027-01-05', time: 'Jan 5, 9:10 AM', quizzes: { q13: { unit: 'Math Unit 4', title: 'Math Unit 4 · Lesson 13 Quiz', last: 2, qs: ['1. First question?', '2. Second question?', '3. Third question?', '4. Fourth question?'], who } } }) });
add('Someone else', GS, { owner: 'other@example.org' });
const folderFiles = ['1 START HERE - Master Guide.pdf', '1b How to Update (December 22).pdf', '2 Your Class Website - Quick Intro (video).mp4'].map(x => add(x, 'application/pdf'));
const folderDirs = ['3 Classroom App', '4 Class Tracker', '5 Google Form Quizzes', '6 Printables - Student Copies', '7 Standards and Targets Trackers', '8 Website App (older, still used)', '9 Activity Files', 'Reference', 'Teacher Only - Answer Keys (never share)'].map(x => add(x, 'folder'));
const mkFolder = (name, files, dirs) => ({ isTrashed: () => false, getUrl: () => 'https://drive.google.com/drive/folders/' + name.length, getFiles: () => iter(files), getFolders: () => iter(dirs), createFile: (a, c, m) => { const f = add(a, m); f.setContent(c); return f; } });
const folders = { '5th Grade Classroom App': mkFolder('5th Grade Classroom App', [], []), '5th Grade Class Website - Everything': mkFolder('5th Grade Class Website - Everything', folderFiles, folderDirs) };
const quiz = new Book('QUIZ'), tracker = new Book('TRACK');
{ const q = quiz.insertSheet('Quiz Links'); q.getRange(1, 1, 3, 5).setValues([['Unit', 'Quiz', 'S', 'E', 'M'], ['Math Unit 4', 'Math Unit 4 Pre-Test', 'https://docs.google.com/forms/s1', 'https://docs.google.com/forms/edit1', 1], ['Math Unit 4', 'Math Unit 4 Lesson 13 Quiz', 'https://docs.google.com/forms/s2', 'https://docs.google.com/forms/edit2', 1]]);
  const w = tracker.insertSheet('Quizzes'); w.getRange(1, 1, 2, 8).setValues([['Time', 'Student', 'Period', 'Unit', 'Page', 'Q', 'Right', '%'], [new Date('2027-01-05T15:00:00Z'), 'Sample Student', '1', 'M4', 'q', 5, 4, 0.8]]); }
/* made-up class lists: 28 and 25 */
{ const A = ['Ana', 'Ben', 'Cal', 'Dee', 'Eli', 'Fay', 'Gus', 'Hal', 'Ivy', 'Jon', 'Kay', 'Leo', 'Mia', 'Ned', 'Ora', 'Pam', 'Quinn', 'Rex', 'Sue', 'Tom', 'Una', 'Vic', 'Wes', 'Xia', 'Yul', 'Zoe'], rows = [];
  for (let i = 0; i < 28; i++) rows.push([(A[i] || A[i - 26]) + ' ' + (i < 26 ? 'Sample' : 'Other'), 1]); for (let i = 0; i < 25; i++) rows.push([A[i] + ' Second', '2']);
  const w = tracker.insertSheet('Roster'); w.getRange(1, 1, 54, 2).setValues([['Student (first and last)', 'Period']].concat(rows)); }
const ctx = { console, JSON, Math, Date, Object, Array, String, Number, RegExp, encodeURI, encodeURIComponent, decodeURIComponent,
  Logger: { log: m => LOG.push(String(m)) }, Session: { getEffectiveUser: () => ({ getEmail: () => 'teacher@example.org' }), getActiveUser: () => ({ getEmail: () => active }), getScriptTimeZone: () => 'America/New_York' },
  Utilities: { getUuid: () => crypto.randomUUID(), base64Decode: s => Buffer.from(s, 'base64'), newBlob: b => ({ b }), ungzip: o => ({ getDataAsString: () => zlib.gunzipSync(o.b).toString('utf8') }),
    formatDate: (d, z, f) => f === 'yyyy-MM-dd' ? (S.today || '2026-12-28') : d.toLocaleString('en-US', { timeZone: z, month: 'short', day: 'numeric', ...(/yyyy/.test(f) ? { year: 'numeric' } : {}), ...(/h:mm/.test(f) ? { hour: 'numeric', minute: '2-digit' } : {}) }) },
  PropertiesService: { getScriptProperties: () => ({ getProperty: k => k in props ? props[k] : null, setProperty: (k, v) => { props[k] = String(v); } }) },
  CacheService: { getScriptCache: () => ({ get: k => k in cache ? cache[k] : null, put: (k, v) => { cache[k] = v; }, getAll: ks => { const o = {}; ks.forEach(k => { if (k in cache) o[k] = cache[k]; }); return o; }, putAll: o => { for (const k in o) { if (Buffer.byteLength(o[k]) > 102400) throw new Error('too big'); cache[k] = o[k]; } } }) },
  UrlFetchApp: { fetch: u => { const f = u.split('?')[0].split('/').pop(); if (!S.net) return { getResponseCode: () => 503, getContentText: () => '' }; let t = fs.readFileSync(D + f, 'utf8'); if (S.latest) t = t.replace(/("version":\s*")[^"]*/, '$1' + S.latest); if (S.cut && f === 'site-files.json') t = '{"version":"x","files":{}}'; return { getResponseCode: () => 200, getContentText: () => t }; } },
  DriveApp: { getFileById: id => { if (drive[id]) return api(id); if (books[id]) return { isTrashed: () => false, moveTo() {} }; throw new Error('no file'); }, searchFiles: () => iter([]),
    getFilesByName: x => iter(Object.keys(drive).filter(i => drive[i].name === x).map(api)), getFilesByType: m => iter(Object.keys(drive).filter(i => drive[i].mime === m).map(api)), getFoldersByName: x => iter(folders[x] ? [folders[x]] : []), createFolder: x => folders[x] },
  SpreadsheetApp: { create: t => { const id = 'SHEET' + (++n), b = new Book(id); b.getId = () => id; b.toast = () => {}; books[id] = b; return b; }, openById: id => books[id], openByUrl: u => u.includes('TRACK') ? tracker : quiz, getActiveSpreadsheet: () => null, getUi: () => { throw new Error('no ui'); }, BorderStyle: {} },
  ScriptApp: { getProjectTriggers: () => triggers.slice(), newTrigger: h => ({ timeBased: () => ({ everyHours: () => ({ create: () => triggers.push({ getHandlerFunction: () => h }) }) }), forSpreadsheet: () => ({ onEdit: () => ({ create: () => triggers.push({ getHandlerFunction: () => h }) }) }) }), getService: () => ({ getUrl: () => 'http://127.0.0.1:8899/exec' }) },
  HtmlService: { createHtmlOutput: h => ({ h, setTitle(t) { this.t = t; return this; }, addMetaTag() { return this; }, setXFrameOptionsMode() { return this; } }), XFrameOptionsMode: {} },
  ContentService: { createTextOutput: t => ({ t, setMimeType() { return this; } }), MimeType: {} } };
vm.createContext(ctx); const CODE = fs.readFileSync(D + 'classroom-app.gs', 'utf8');
/* Google starts the script fresh on every call. */
const call = (fn, ...a) => { vm.runInContext(CODE, ctx, { filename: 'Code.gs' }); return ctx[fn](...a); };
const err = f => { try { f(); return ''; } catch (e) { return e.message; } };
const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) process.exitCode = 1; };
module.exports = { call, props, cache, books, S, LOG };

ok(/not installed/.test(err(() => call('bundle_'))), 'before install: clear message');
call('install'); const KEY = props.TEACHER_KEY, app = 'http://127.0.0.1:8899/exec';
const V = JSON.parse(fs.readFileSync(D + 'app-version.json', 'utf8')).version;
ok(props.BUNDLE_VERSION === V, 'install saves the version ' + V);
active = '';
ok(/only for the teacher/.test(call('doGet', { parameter: { teacher: 'nope' } }).h), 'wrong key refused');
['pageData', 'pageStatus', 'pageFiles', 'pageGroups', 'pageSeats', 'pageSeatsSave', 'pageUpdate'].forEach(f => ok(/Only the teacher/.test(err(() => call(f, 'nope'))), f + ' refuses a wrong key'));
ok(/Only the teacher/.test(err(() => call('install'))), 'a visitor cannot run install');
call('doGet', { parameter: { teacher: KEY } });
let P = call('pageData', KEY); const u = id => P.units.find(x => x.uid === id);
ok(P.units.length === 20 && P.units.reduce((a, x) => a + x.items.length, 0) > 1160 && P.units.filter(u => u.uid[0] === 'm').every(u => u.items.filter(i => i.t === 'Game' && /unit=/.test(i.link)).length === 11), 'all 20 units, ' + P.units.reduce((a, x) => a + x.items.length, 0) + ' links, 11 all-unit games in every math unit');
ok(u('math-u5').dates.includes('Part 1 Jan 20') && u('math-u4').items.find(i => /Lesson 13/.test(i.title)).when === 'Jan 5', 'dates come from the website');
ok(new Set(u('sci-u4').items.map(i => i.title)).size === u('sci-u4').items.length, 'Science Unit 4: every link has its own name');
ok(P.pages.length === 23 && P.pages[0].link === app + '?_p=a/escape/midnight-museum.html' && P.pages[5].link === app + '?_p=a/index.html', 'whole website pages');
ok(P.quizzes.length === 2 && P.work['math-u4'].students === 1, 'quizzes and student work');
ok(Object.keys(call('pageGroups', KEY).quizzes.q13.who).length === 9, 'small groups: scores are read');
{ const s = call('pageSeats', KEY); ok(s.names['1'].length === 28 && s.names['2'].length === 25 && !s.plans['1'], 'seating: both class lists are read');
  call('pageSeatsSave', KEY, '1', { s: { r0c0: 'Ana Sample' }, apart: [] }); ok(call('pageSeats', KEY).plans['1'].s.r0c0 === 'Ana Sample' && /Nothing/.test(err(() => call('pageSeatsSave', KEY, 'TEACHER_KEY', 'x'))), 'seating: seats are saved, nothing else can be written'); delete props.SEATS_1; }
let bad = 0; P.units.forEach(x => x.items.forEach(i => { const m = i.link.split('?_p=a/')[1].split('&')[0]; if (!fs.existsSync(m) || i.link.split('?').length !== 2) bad++; })); ok(!bad, 'every link has a page');
let st = call('pageStatus', KEY); ok(st.latest === V && st.have === V && st.changes.length, 'status: up to date');
S.latest = '2027-01-09 08:00'; st = call('pageStatus', KEY); ok(st.latest !== st.have, 'status: sees a new version');
call('setPosted', KEY, 'Math U4', u('math-u4').items[5].row, true);
let r = call('pageUpdate', KEY); ok(props.BUNDLE_VERSION === S.latest && r.status.have === r.status.latest, 'Update button installs the new version');
ok(r.data.units.find(x => x.uid === 'math-u4').items[5].posted && props.TEACHER_KEY === KEY && Object.keys(books).length === 1 && triggers.length === 2, 'Posted marks, key, Sheet and triggers are kept');
S.cut = true; const before = props.BUNDLE_VERSION; ok(/not complete/.test(err(() => call('pageUpdate', KEY))) && props.BUNDLE_VERSION === before && props.UPDATING === '0', 'a broken download changes nothing'); S.cut = false;
props.UPDATING = String(Date.now()); ok(/already running/.test(err(() => call('pageUpdate', KEY))), 'two updates at once are blocked'); props.UPDATING = '0';
S.net = false; ok(call('pageStatus', KEY).error && call('pageData', KEY).units.length === 20, 'no internet to GitHub: dashboard still works'); S.net = true;
const F = call('pageFiles', KEY); const f = x => F.scripts.find(y => y.name === x);
ok(F.scripts.length === 25 && !f('Someone else') && f('Unit Quizzes').s === 'done' && f('Water Cycle Day 1').s === 'old' && f('Math Dash').s === 'game' && f('Ecosystems quiz').s === 'done' && f('Ecosystems Review Quiz').s === 'old' && f('Untitled project').s === 'other', 'script files sorted');
ok(F.folders.length === 12 && F.folders.every(x => x.t), 'website folder explained');
const packet = { pathInfo: 'a/kits/kit.html', parameter: { k: 'packet', u: 'math-u4', n: '13', paper: '1' } };
ok(!/__KEY=true/.test(call('doGet', packet).h), 'student packet has no answers');
ok(/expired/.test(call('doGet', { pathInfo: packet.pathInfo, parameter: { ...packet.parameter, _ak: 'guess' } }).h), 'a guessed answer key link is refused');
const kh = call('doGet', { pathInfo: packet.pathInfo, parameter: { ...packet.parameter, _ak: P.pass } }).h; ok(/__KEY=true/.test(kh) && !kh.includes(P.pass), 'answer key opens from the teacher page');
delete cache.keypass; ok(/expired/.test(call('doGet', { pathInfo: packet.pathInfo, parameter: { ...packet.parameter, _ak: P.pass } }).h), 'answer key link stops working later');
S.latest = null; props.BUNDLE_VERSION = V;

if (process.argv.includes('serve')) {
  const SHIM = '<script>window.google={script:{run:(function mk(s,f){return new Proxy({},{get:function(t,k){if(k==="withSuccessHandler")return function(x){return mk(x,f)};if(k==="withFailureHandler")return function(x){return mk(s,x)};return function(){fetch("/rpc/"+k,{method:"POST",body:JSON.stringify([].slice.call(arguments))}).then(function(r){return r.json()}).then(function(j){j.e?f&&f(new Error(j.e)):s&&s(j.v)})}}})})()}};</scr' + 'ipt>';
  http.createServer((q, a) => { const x = url.parse(q.url, true);
    if (x.pathname.startsWith('/rpc/')) { let b = ''; q.on('data', d => b += d); q.on('end', () => { let o; try { o = { v: call(x.pathname.slice(5), ...JSON.parse(b)) }; } catch (e) { o = { e: e.message }; } a.end(JSON.stringify(o)); }); return; }
    if (x.pathname === '/set') { Object.assign(S, JSON.parse(x.query.s)); return a.end('ok'); }
    const m = /^\/exec(\/(.*))?$/.exec(x.pathname); if (!m) { a.writeHead(404); return a.end(); }
    let o; try { o = call('doGet', { pathInfo: m[2] ? decodeURIComponent(m[2]) : '', parameter: { ...x.query } }); } catch (e) { console.log(q.url, e.stack); a.writeHead(500); return a.end(); }
    if (o.h !== undefined) { a.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); a.end(x.query.teacher ? o.h.replace('<head>', '<head>' + SHIM) : o.h); } else { a.writeHead(200, { 'content-type': /\.(js|css)$/.test(x.query._p || x.pathname) ? 'application/javascript; charset=utf-8' : 'text/plain' }); a.end(o.t); } }).listen(8899);
  console.log('KEY ' + KEY);
}
