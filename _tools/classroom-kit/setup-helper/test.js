const fs = require('fs'), vm = require('vm');
const M = require('../build/dash/mock.js');   // reuse Sheet/Book stand-ins (its own tests do not run on require)
let clock = 1e12;
function mkCtx(opts) {
  const books = {}, projects = {}, deps = {}; let n = 0; const LOG = [];
  const Book = M.Book;
  const props = {};
  const files = opts.files || [];
  const ctx = { console, JSON, Math, Object, Array, String, Number, RegExp,
    Date: class extends Date { constructor(...a) { super(...(a.length ? a : [clock])); } static now() { return clock; } },
    Logger: { log: m => LOG.push(String(m)) }, Session: { getScriptTimeZone: () => 'America/New_York' },
    Utilities: { formatDate: d => new Date(d).toISOString().slice(5, 10), sleep() {} },
    PropertiesService: { getUserProperties: () => ({ getProperty: k => props[k] || null, setProperty: (k, v) => { props[k] = v; }, deleteProperty: k => { delete props[k]; } }) },
    ScriptApp: { getScriptId: () => 'HELPER', getOAuthToken: () => 'TOKEN' },
    DriveApp: { getFilesByName: name => { const l = files.filter(f => f.name === name); let i = 0; return { hasNext: () => i < l.length, next: () => { const f = l[i++]; return { isTrashed: () => !!f.trashed, getMimeType: () => f.mime, getLastUpdated: () => new Date(f.t), getUrl: () => f.url }; } }; } },
    SpreadsheetApp: { create: t => { const id = 'SHEET' + (++n); const b = new Book(id); b.title = t; books[id] = b; return Object.assign(b, { getId: () => id }); },
      openById: id => books[id], openByUrl: u => { for (const id in books) if (u.includes(id)) return books[id]; return M.tracker.url.includes(u.split('/d/')[1].split('/')[0]) ? M.tracker : M.quiz; },
      getActiveSpreadsheet: () => null, getUi: () => { throw new Error('no ui'); }, BorderStyle: {} },
    HtmlService: { createHtmlOutput: h => ({ setTitle() { return this; }, addMetaTag() { return this; } }) },
    UrlFetchApp: { fetch: (url, o) => {
      clock += opts.callMs || 2000; o = o || {};
      const res = (code, obj) => ({ getResponseCode: () => code, getContentText: () => typeof obj === 'string' ? obj : JSON.stringify(obj) });
      if (url.startsWith('https://raw.githubusercontent.com/')) { const p = url.split('/_tools/classroom-kit/')[1]; const f = __dirname + '/src/' + p; return fs.existsSync(f) ? res(200, fs.readFileSync(f, 'utf8')) : res(404, 'nf'); }
      if (!url.startsWith('https://script.googleapis.com/v1/projects')) return res(404, 'bad host ' + url);
      if (o.headers.Authorization !== 'Bearer TOKEN') return res(401, 'no auth');
      if (opts.apiOff) return res(403, '{"error":{"message":"User has not enabled the Apps Script API. Enable it by visiting https://script.google.com/home/usersettings then retry."}}');
      const rest = url.slice('https://script.googleapis.com/v1/projects'.length).split('/').filter(Boolean); const m = (o.method || 'get').toLowerCase(); const body = o.payload ? JSON.parse(o.payload) : null;
      if (rest[0] === 'HELPER' && m === 'get') return res(200, { scriptId: 'HELPER' });
      if (!rest.length && m === 'post') { const id = 'S' + (++n); projects[id] = { title: body.title, parentId: body.parentId || null, versions: 0, files: null }; return res(200, { scriptId: id }); }
      const P = projects[rest[0]]; if (!P) return res(404, 'no project');
      if (rest[1] === 'content' && m === 'put') { P.files = body.files; return res(200, body); }
      if (rest[1] === 'versions' && m === 'post') { P.versions++; return res(200, { versionNumber: P.versions }); }
      if (rest[1] === 'deployments' && m === 'post' && rest.length === 2) { const id = 'D' + (++n); deps[id] = { script: rest[0], v: body.versionNumber }; return res(200, { deploymentId: id, entryPoints: [{ entryPointType: 'WEB_APP', webApp: { url: 'https://script.google.com/a/macros/k12bcs.org/s/' + id + '/exec' } }] }); }
      if (rest[1] === 'deployments' && m === 'put') { const D = deps[rest[2]]; if (!D || D.script !== rest[0] || body.deploymentConfig.scriptId !== rest[0]) return res(400, 'bad update'); D.v = body.deploymentConfig.versionNumber; return res(200, { deploymentId: rest[2] }); }
      return res(400, 'unexpected ' + m + ' ' + url);
    } } };
  let code = fs.readFileSync(__dirname + '/Setup Helper - Code.gs', 'utf8');
  if (opts.links) code = code.replace("var WEBSITE_APP_URL = '';", "var WEBSITE_APP_URL = 'https://script.google.com/macros/s/WEBAPP/exec';").replace("var TRACKER_APP_URL = '';", "var TRACKER_APP_URL = 'https://script.google.com/macros/s/TRKAPP/exec';");
  vm.createContext(ctx); vm.runInContext(code, ctx);
  return { ctx, books, projects, deps, LOG, props };
}
{ const ql = M.quiz.insertSheet('Quiz Links'); ql.getRange(1, 1, 1, 5).setValues([['Unit', 'Quiz', 'STUDENT', 'EDIT', 'Made']]);
  ql.getRange(2, 1, 2, 5).setValues([['Math Unit 4', 'Math Unit 4 Pre-Test', 'https://forms/s1', 'https://forms/e1', 1], ['Science Unit 3', 'Science Unit 3 Pre-Test', 'https://forms/s3', 'https://forms/e3', 1]]); }
const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) process.exitCode = 1; };
const err = f => { try { f(); return ''; } catch (e) { return e.message; } };
// 1. links missing
let T = mkCtx({}); ok(/WEBSITE_APP_URL.*TRACKER_APP_URL/.test(err(() => T.ctx.runSetup())), 'asks for both links when blank');
// 2. API off
T = mkCtx({ links: 1, apiOff: 1 }); ok(/usersettings/.test(err(() => T.ctx.runSetup())), 'explains how to turn on the Apps Script API');
// 3. full run with slow calls: needs Run again
const files = [{ name: '5th Grade Class Tracker', mime: 'application/vnd.google-apps.spreadsheet', url: 'https://docs.google.com/spreadsheets/d/TRACK/edit', t: 1 },
  { name: '5th Grade - Quiz Links', mime: 'application/vnd.google-apps.spreadsheet', url: 'https://docs.google.com/spreadsheets/d/QUIZ/edit', t: 1 },
  { name: '5th Grade - Quiz Links', mime: 'application/vnd.google-apps.spreadsheet', url: 'https://docs.google.com/spreadsheets/d/OLDQUIZ/edit', t: 0, trashed: true },
  { name: '2627 My Math Standards and Targets Tracker: Student Template', mime: 'application/vnd.google-apps.document', url: 'https://docs.google.com/document/d/MT/edit', t: 1 }];
T = mkCtx({ links: 1, files, callMs: 3000 });
let runs = 0; do { runs++; T.ctx.runSetup(); } while (!T.LOG.some(l => /ALL DONE/.test(l)) && runs < 10);
const P = Object.values(T.projects);
ok(runs > 1 && runs < 6, 'finished after ' + runs + ' runs (Run again works): ' + T.LOG.filter(l => /Run again/.test(l)).slice(0, 1));
ok(P.filter(p => !p.parentId).length === 20, '20 unit app projects, no duplicates (' + P.length + ' projects total)');
const u4 = P.find(p => /Math Unit 4/.test(p.title)); const code4 = u4.files.find(f => f.name === 'Code').source; const man4 = JSON.parse(u4.files.find(f => f.name === 'appsscript').source);
ok(code4.includes("var TRACKER_URL = \"https://script.google.com/macros/s/TRKAPP/exec\";") && code4.includes("var FULL_SITE_URL = \"https://script.google.com/macros/s/WEBAPP/exec\";"), 'unit code has both links filled in');
ok(man4.webapp.access === 'ANYONE_ANONYMOUS' && man4.webapp.executeAs === 'USER_DEPLOYING' && man4.runtimeVersion === 'V8', 'unit app published for Anyone, runs as her');
ok(code4.length > 300000 && /var FILES = \{/.test(code4), 'full unit file uploaded (' + Math.round(code4.length / 1000) + ' KB)');
const dashP = P.find(p => p.parentId); const dman = JSON.parse(dashP.files.find(f => f.name === 'appsscript').source);
ok(dashP && /^SHEET/.test(dashP.parentId) && dman.webapp.access === 'MYSELF', 'dashboard script bound to the new Sheet, page only for her');
const ss = T.books[dashP.parentId]; const nm = k => ss.named[k] ? ss.named[k].getValue() : '(none)';
ok(nm('WEBSITE_APP').includes('WEBAPP') && nm('TRACKER_APP').includes('TRKAPP') && nm('TRACKER_SHEET').includes('TRACK') && nm('QUIZ_SHEET').includes('/QUIZ/') && nm('MATH_TRACKER').includes('MT') && nm('SCI_TRACKER') === '', 'Start Here filled (newest non-trashed file; missing science tracker left blank)');
ok(/^https:\/\/script\.google\.com\/a\/macros\/k12bcs\.org\/s\/D\d+\/exec$/.test(nm('UNIT_math_u4')) && /\/exec$/.test(nm('DASH_PAGE')), 'unit app links and dashboard page link on Start Here');
const unitsFilled = T.ctx.H_UNITS.filter(U => /\/exec$/.test(nm('UNIT_' + U.uid.replace(/-/g, '_')))).length; ok(unitsFilled === 20, 'all 20 unit links on Start Here');
const m4 = ss.getSheetByName('Math U4'); ok(m4 && /UNIT_math_u4/.test(m4.f['4,4']), 'unit tabs built');
ok(ss.getSheetByName('Quizzes').getLastRow() === 5 && !JSON.stringify(ss.getSheetByName('Quizzes').cells).includes('forms/e1'), 'quizzes pulled in (student links only)');
ok(T.LOG.some(l => /Not found in your Drive.*SCI_TRACKER/.test(l)), 'tells her what it could not find');
// 4. rerun after done: nothing new
const before = Object.keys(T.projects).length; T.LOG.length = 0; T.ctx.runSetup(); ok(Object.keys(T.projects).length === before, 'running again makes nothing new');
// 5. posted mark survives an update
m4.getRange(6, 5).setValue(true); m4.getRange(6, 7).setValue('note');
const depBefore = JSON.stringify(Object.keys(T.deps)); const v4 = u4.versions;
let ur = 0; T.LOG.length = 0; do { ur++; T.ctx.updateEverything(); } while (!T.LOG.some(l => /ALL DONE/.test(l)) && ur < 10);
ok(JSON.stringify(Object.keys(T.deps)) === depBefore && u4.versions === v4 + 1 && T.deps[Object.keys(T.deps).find(k => T.deps[k].script === Object.keys(T.projects).find(id => T.projects[id] === u4))].v === v4 + 1, 'update: same links, new version live (' + ur + ' runs)');
const m4b = ss.getSheetByName('Math U4'); ok(m4b.getRange(6, 5).getValue() === true && m4b.getRange(6, 7).getValue() === 'note', 'update keeps her checkmarks and notes');
T.LOG.length = 0; T.ctx.showLinks(); ok(T.LOG.length === 22 && T.LOG.every(l => /exec|Sheet: https/.test(l)), 'showLinks lists 20 apps + dashboard');
