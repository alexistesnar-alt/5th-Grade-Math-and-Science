const fs = require('fs'), vm = require('vm');
const M = require('../build/dash/mock.js');
const fresh = () => { ctx.BOOK_ = null; vm.runInContext('BOOK_ = null; KEY_OK_ = false; MEM_ = {}; BUNDLE_ = null;', ctx); };
const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) process.exitCode = 1; };
const err = f => { try { f(); return ''; } catch (e) { return e.message; } };
const BUNDLE = fs.readFileSync('./_tools/classroom-kit/classroom-app/site-files.json', 'utf8');
const CACHE = {}; let driveReads = 0;
const props = {}, LOG = [], drive = {}, books = {}, triggers = []; let n = 0, active = 'teacher@k12bcs.org', fetches = 0;
const mkFile = (name, mime, content, extra) => { const id = 'F' + (++n); drive[id] = Object.assign({ id, name, mime, content, trashed: false, t: n }, extra || {}); return fileApi(id); };
const fileApi = id => { const f = drive[id]; return { getId: () => id, isTrashed: () => f.trashed, setContent: c => { f.content = c; }, getBlob: () => ({ getDataAsString: () => { driveReads++; return f.content; } }), getMimeType: () => f.mime, getLastUpdated: () => new Date(f.t), getUrl: () => f.url || ('https://docs.google.com/x/d/' + id + '/edit') }; };
mkFile('Student Tracker', 'application/vnd.google-apps.spreadsheet', '', { url: 'https://docs.google.com/spreadsheets/d/TRACK/edit' });
mkFile('5th Grade - Quiz Links', 'application/vnd.google-apps.spreadsheet', '', { url: 'https://docs.google.com/spreadsheets/d/QUIZ/edit' });
{ const ql = M.quiz.insertSheet('Quiz Links'); ql.getRange(1, 1, 1, 5).setValues([['Unit', 'Quiz', 'S', 'E', 'M']]); ql.getRange(2, 1, 1, 5).setValues([['Math Unit 4', 'Math Unit 4 Pre-Test', 'https://forms/s1', 'https://forms/e1', 1]]); }
const ctx = { console, JSON, Math, Date, Object, Array, String, Number, RegExp, encodeURI, encodeURIComponent, decodeURIComponent,
  Logger: { log: m => LOG.push(String(m)) }, Session: { getEffectiveUser: () => ({ getEmail: () => 'teacher@k12bcs.org' }), getActiveUser: () => ({ getEmail: () => active }), getScriptTimeZone: () => 'America/New_York' },
  Utilities: { getUuid: () => require('crypto').randomUUID(), formatDate: d => new Date(d).toISOString().slice(5, 10), base64Decode: s => Buffer.from(s, 'base64'), newBlob: b => ({ b }), ungzip: o => ({ getDataAsString: () => require('zlib').gunzipSync(o.b).toString('utf8') }) },
  PropertiesService: { getScriptProperties: () => ({ getProperty: k => props[k] || null, setProperty: (k, v) => { props[k] = v; } }) },
  CacheService: { getScriptCache: () => ({ get: k => (k in CACHE ? CACHE[k] : null), getAll: ks => { const o = {}; ks.forEach(k => { if (k in CACHE) o[k] = CACHE[k]; }); return o; }, putAll: o => { if (Object.keys(o).length > 1000) throw new Error('too many'); Object.values(o).forEach(v => { if (v.length > 100000) throw new Error('too big'); }); Object.assign(CACHE, o); } }) },
  UrlFetchApp: { fetch: u => { fetches++; return { getResponseCode: () => /site-files\.json$/.test(u) ? 200 : 404, getContentText: () => BUNDLE }; } },
  DriveApp: { getFileById: id => { if (!drive[id]) { if (books[id]) return { isTrashed: () => false }; throw new Error('no file'); } return fileApi(id); },
    searchFiles: q => { const l = Object.values(drive).filter(f => / - Quiz Links$/.test(f.name) && !f.trashed); let i = 0; return { hasNext: () => i < l.length, next: () => fileApi(l[i++].id) }; },
    getFilesByName: name => { const l = Object.values(drive).filter(f => f.name === name); let i = 0; return { hasNext: () => i < l.length, next: () => fileApi(l[i++].id) }; },
    getFoldersByName: () => { let used = !!props.__folder; return { hasNext: () => used, next: () => { used = false; return folder; } }; },
    createFolder: () => { props.__folder = '1'; return folder; }, getRootFolder: () => ({ removeFile() {} }) },
  SpreadsheetApp: { create: t => { const id = 'SHEET' + (++n); const b = new M.Book(id); b.getId = () => id; books[id] = b; return b; }, openById: id => books[id], openByUrl: u => u.includes('TRACK') ? M.tracker : M.quiz, getActiveSpreadsheet: () => null, getUi: () => { throw new Error('no ui'); }, BorderStyle: {} },
  ScriptApp: { getProjectTriggers: () => triggers.slice(), newTrigger: h => ({ timeBased: () => ({ everyHours: n => ({ create: () => triggers.push({ getHandlerFunction: () => h, hours: n }) }) }), forSpreadsheet: ss => ({ onEdit: () => ({ create: () => triggers.push({ getHandlerFunction: () => h, ss }) }) }) }),
    getService: () => ({ getUrl: () => 'https://script.google.com/a/macros/k12bcs.org/s/APP/exec' }) },
  HtmlService: { createHtmlOutput: h => ({ h, setTitle() { return this; }, addMetaTag() { return this; }, setXFrameOptionsMode() { return this; } }), XFrameOptionsMode: {} },
  ContentService: { createTextOutput: t => ({ t, setMimeType() { return this; } }), MimeType: {} } };
const folder = { createFile: (name, c, mime) => mkFile(name, mime, c), addFile() {} };
let code = fs.readFileSync('Classroom App - Code.gs', 'utf8').replace("var TRACKER_URL = '';", "var TRACKER_URL = 'https://script.google.com/macros/s/TRK/exec';");
vm.createContext(ctx); vm.runInContext(code, ctx);
// owner lock
active = 'student@k12bcs.org';
ok(/Only the teacher/.test(err(() => ctx.install())), 'a student cannot run install');
ok(/Only the teacher/.test(err(() => ctx.pageData('guess'))) && /Only the teacher/.test(err(() => ctx.setPosted('guess', 'Math U4', 5, true))) && /Only the teacher/.test(err(() => ctx.refreshStudentWork())) && /Only the teacher/.test(err(() => ctx.pageRefresh('', 'work'))), 'a student cannot read dashboard data or change it');
ok(/only for the teacher/.test(ctx.doGet({ parameter: { teacher: '1' } }).h), 'teacher page refuses a wrong key');
active = ''; ok(/only for the teacher/.test(ctx.doGet({ parameter: { teacher: '1' } }).h), 'teacher page refuses people who are not signed in');
// install as teacher (in the editor Google knows who she is)
active = 'teacher@k12bcs.org';
ctx.install();
const KEY = props.TEACHER_KEY;
ok(/^[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}$/.test(KEY) && LOG.some(l => l.includes('YOUR TEACHER KEY: ' + KEY)), 'install makes a teacher key and shows it: ' + KEY);
// on the web with Anyone access Google does not say who is visiting
active = '';
const sid = props.DASH_ID, ss = books[sid]; const nm = k => ss.named[k] ? ss.named[k].getValue() : '(none)';
ok(props.BUNDLE_ID && drive[props.BUNDLE_ID].content.length > 2e6, 'website files saved to Drive');
ok(ss && ss.getSheetByName('Math U4') && !Object.keys(ss.named).some(k => /^UNIT_/.test(k)), 'dashboard Sheet built, one app (no unit app rows)');
ok(nm('TRACKER_SHEET').includes('TRACK') && nm('QUIZ_SHEET').includes('QUIZ') && nm('TRACKER_APP').includes('TRK'), 'found "Student Tracker" and Quiz Links by name');
ok(nm('WEBSITE_APP') === '' && LOG.some(l => /Your teacher page will be your Classroom App link \+ \?teacher=/.test(l)), 'before the teacher page is opened, it says to open it');
ok(triggers.length === 2 && triggers.some(t => t.getHandlerFunction() === 'dashEdit') && triggers.some(t => t.getHandlerFunction() === 'warmCache' && t.hours === 4), 'Posted-date trigger and 4-hour fast-memory refresh made');
{ const v = props.V; const heads = Object.keys(CACHE).filter(k => k.startsWith('z' + v + ':') && !k.includes('#')); ok(heads.length === 491, 'every page put in fast memory (' + heads.length + ' files)'); }
fresh(); { const d0 = driveReads; const pg = ctx.doGet({ parameter: {}, pathInfo: 'a/math/unit4/lesson-3.html' }); ok(driveReads === d0 && /Lesson/.test(pg.h || ''), 'a student page opens from fast memory without reading Drive'); }
ok(/WEBSITE_APP/.test(ss.getSheetByName('Math U4').f['4,4']) && !/UNIT_/.test(ss.getSheetByName('Math U4').f['4,4']), 'unit links use the app link');
// teacher opens ?teacher=1
fresh(); ok(/only for the teacher/.test(ctx.doGet({ parameter: { teacher: '1' } }).h), 'teacher page still refuses without the key');
fresh(); const tp = ctx.doGet({ parameter: { teacher: KEY.toUpperCase() } });
ok(/Teacher Dashboard/.test(tp.h) && tp.h.includes('var KEY = "' + KEY + '";'), 'teacher page opens with the key (any capitals), key passed to the page');
ok(nm('WEBSITE_APP') === 'https://script.google.com/macros/s/APP/exec' && nm('DASH_PAGE') === 'https://script.google.com/macros/s/APP/exec?teacher=' + KEY && nm('TEACHER_KEY') === KEY, 'app link + teacher page filled in (school /a/ part removed)');
fresh(); const P = ctx.pageData(KEY); const u4 = P.units.find(u => u.uid === 'math-u4');
ok(P.one && u4.items[0].link === 'https://script.google.com/macros/s/APP/exec/a/math/unit4.html', 'page links: ' + u4.items[0].link);
ok(P.quizzes.length === 1 && P.links.TRACKER_SHEET.includes('TRACK'), 'quizzes and tracker on the page');
// posted + update keeps marks
fresh(); ctx.setPosted(KEY, 'Math U4', 6, true); ss.getSheetByName('Math U4').getRange(6, 7).setValue('note');
active = 'teacher@k12bcs.org'; const f0 = fetches; ctx.install(); active = ''; 
ok(fetches === f0 + 1 && Object.keys(books).length === 1 && triggers.length === 2 && props.TEACHER_KEY === KEY, 'install again: re-downloads files, same Sheet, same key, no extra trigger');
const m4 = books[sid].getSheetByName('Math U4'); ok(m4.getRange(6, 5).getValue() === true && m4.getRange(6, 7).getValue() === 'note' && nm('WEBSITE_APP').includes('/APP/exec'), 'install again keeps checkmarks, notes and links');
// dashEdit from the trigger
fresh(); m4.getRange(8, 5).setValue(true); ctx.dashEdit({ range: m4.getRange(8, 5) }); ok(m4.getRange(8, 6).getValue() instanceof Date, 'Posted box fills in the date');
fresh(); ok(ctx.pageRefresh(KEY, 'quizzes').quizzes.length === 1, 'page Refresh button works with the key');

// quizzes made one unit at a time (no "5th Grade - Quiz Links"): install finds all of them
{ for (const id in drive) if (drive[id].name === '5th Grade - Quiz Links') drive[id].trashed = true;
  mkFile('Math Unit 4 - Quiz Links', 'application/vnd.google-apps.spreadsheet', '', { url: 'https://docs.google.com/spreadsheets/d/QUIZ/edit' });
  mkFile('Science Unit 3 - Quiz Links', 'application/vnd.google-apps.spreadsheet', '', { url: 'https://docs.google.com/spreadsheets/d/QUIZ2/edit' });
  active = 'teacher@k12bcs.org'; ctx.install(); active = '';
  const q = books[sid].named['QUIZ_SHEET'].getValue();
  ok(q.split(' ').length === 2 && books[sid].getSheetByName('Quizzes').getLastRow() === 5, 'per-unit Quiz Links Sheets are all found and read (' + q.split(' ').length + ' Sheets)'); }
