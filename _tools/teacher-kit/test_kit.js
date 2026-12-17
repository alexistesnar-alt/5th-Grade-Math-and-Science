/* Runs ClassTracker.gs on a fake Google Sheet (made-up names only).  node _tools/teacher-kit/test_kit.js  → must print "kit OK" */
const fs = require('fs'), vm = require('vm'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, 'ClassTracker.gs'), 'utf8');

function Sheet(name) { this.name = name; this.rows = []; this.frozen = 0; }
Sheet.prototype = {
  getName() { return this.name; }, getLastRow() { return this.rows.length; }, getLastColumn() { return Math.max(1, ...this.rows.map(r => r.length)); },
  appendRow(r) { this.rows.push(r.slice()); return this; },
  getRange(a, b, c, d) {
    const sh = this;
    if (typeof a === 'string') { const any = new Proxy({}, { get: (t, k) => k === 'getValues' ? () => [] : k === 'getValue' ? () => '' : () => any }); return any; }
    const r0 = a, c0 = b, nr = c || 1, nc = d || 1;
    return {
      getValues() { const out = []; for (let i = 0; i < nr; i++) { const row = sh.rows[r0 - 1 + i] || []; const o = []; for (let j = 0; j < nc; j++) o.push(row[c0 - 1 + j] === undefined ? '' : row[c0 - 1 + j]); out.push(o); } return out; },
      setValues(v) { v.forEach((row, i) => { sh.rows[r0 - 1 + i] = sh.rows[r0 - 1 + i] || []; row.forEach((x, j) => { sh.rows[r0 - 1 + i][c0 - 1 + j] = x; }); }); return this; },
      setValue(x) { sh.rows[r0 - 1] = sh.rows[r0 - 1] || []; sh.rows[r0 - 1][c0 - 1] = x; return this; },
      setFormula(f) { return this.setValue(f); }, setFormulas(f) { return this.setValues(f); },
      setFontWeight() { return this; }, setBackground() { return this; }, setFontColor() { return this; }, setNumberFormat() { return this; }, setWrap() { return this; }, setFontSize() { return this; }
    };
  },
  setFrozenRows(n) { this.frozen = n; return this; }, setColumnWidth() { return this; }, setColumnWidths() { return this; }, autoResizeColumns() { return this; },
  clear() { this.rows = []; return this; }, clearContents() { this.rows = []; return this; }, getMaxColumns() { return 30; }, getMaxRows() { return 1000; }, insertColumnsAfter() { return this; }, deleteRows() { return this; },
  setTabColor() { return this; }, hideSheet() { return this; }, getDataRange() { return this.getRange(1, 1, Math.max(1, this.rows.length), this.getLastColumn()); }
};
const book = { id: 'fake', sheets: {}, getId() { return 'fake'; }, setActiveSheet() { return this; }, moveActiveSheet() { return this; }, getActiveSheet() { return Object.values(this.sheets)[0]; }, getSheetByName(n) { return this.sheets[n] || null; }, insertSheet(n) { return this.sheets[n] = new Sheet(n); }, getSheets() { return Object.values(this.sheets); }, getUrl() { return 'https://sheet'; } };
const cache = {}, props = {};
const ctx = {
  SpreadsheetApp: { getActiveSpreadsheet: () => book, openById: () => book, flush() {} },
  PropertiesService: { getScriptProperties: () => ({ getProperty: k => props[k] || null, setProperty: (k, v) => { props[k] = v; } }) },
  CacheService: { getScriptCache: () => ({ get: k => cache[k] || null, put: (k, v) => { cache[k] = v; }, remove: k => { delete cache[k]; } }) },
  LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
  ContentService: { MimeType: { JSON: 'json', JAVASCRIPT: 'js', TEXT: 'text' }, createTextOutput: s => ({ s, mime: 'text', setMimeType(m) { this.mime = m; return this; }, getContent() { return this.s; } }) },
  Session: { getScriptTimeZone: () => 'America/New_York', getActiveUser: () => ({ getEmail: () => '' }) },
  Utilities: { formatDate: (d) => d.toISOString().slice(0, 10), base64Encode: s => Buffer.from(s).toString('base64'), base64Decode: s => Buffer.from(s, 'base64'), newBlob: (b) => ({ getDataAsString: () => Buffer.from(b).toString() }) },
  Logger: { log: () => {} }, console
};
vm.createContext(ctx);
vm.runInContext(src, ctx, { filename: 'ClassTracker.gs' });

function post(o) { return JSON.parse(vm.runInContext('doPost', ctx)({ postData: { contents: JSON.stringify(o) } }).getContent()); }
function get(p) { return vm.runInContext('doGet', ctx)({ parameter: p }).getContent(); }
let fails = 0; const ok = (c, m) => { if (!c) { fails++; console.log('FAIL', m); } };

vm.runInContext('setup', ctx)();
ok(book.getSheetByName('Roster') && book.getSheetByName('Arcade') && book.getSheetByName('Responses'), 'setup makes tabs');
book.getSheetByName('Roster').appendRow(['Pat Example', '1', 'pat ex']);
book.getSheetByName('Roster').appendRow(['Sam Sample', '2', '']);

ok(post({ code: 'wrong', kind: 'practice', name: 'Pat Example', items: [] }).ok === false, 'bad code refused');
const r1 = post({ code: 'tesnar-5th', v: 2, kind: 'practice', unit: 'M3', page: 'Math Unit 3 · Lesson 1: Fractions', url: 'unit3/lesson-1.html', name: 'Pat Example', session: 'a1',
  items: [{ id: 'math-u3-1:practice:1', std: 'NC.5.NF.4', band: 3, label: 'Problem 1', first: 1, final: 1, tries: 1 }, { id: 'math-u3-1:practice:2', std: 'NC.5.NF.4', band: 3, label: 'Problem 2', first: 0, final: 1, tries: 2 }], skipped: [], total: 2, minutes: 4.5 });
ok(r1.ok, 'practice send ok ' + JSON.stringify(r1));
ok(book.getSheetByName('Notes Practice').rows.length === 2, 'summary row written');
ok(book.getSheetByName('Responses').rows.length === 3, 'one row per question');
const r2 = post({ code: 'tesnar-5th', kind: 'arcade', name: 'sam sample', game: 'Fraction Pop', unit: '3', minutes: 7, rounds: 3, level: 'Level 2', score: 420, correct: 10, tries: 12 });
ok(r2.ok, 'arcade send ok');
post({ code: 'tesnar-5th', kind: 'arcade', name: 'Nobody Here', game: 'Fraction Pop', unit: '3', minutes: 7, rounds: 3, score: 999, correct: 1, tries: 1 });
const lead = JSON.parse(get({ leaders: '1' }));
ok(lead.ok && lead.games['Fraction Pop'] && lead.games['Fraction Pop'][0].name === 'Sam S.' && lead.games['Fraction Pop'].length === 1, 'leaders: roster names only, First L. ' + JSON.stringify(lead));
const tk = JSON.parse(get({ ticker: '1' }));
ok(tk.ok && tk.week.time.length === 2 && tk.week.time[0].name === 'Sam S.' && tk.week.time[0].v === 7, 'ticker time ' + JSON.stringify(tk));
ok(tk.week.done.some(x => x.name === 'Pat E.' && x.v === 1) && tk.week.done.some(x => x.name === 'Sam S.' && x.v === 3), 'ticker activities');
const js = get({ ticker: '1', callback: '__topTicker' });
ok(/^__topTicker\(/.test(js), 'jsonp wrapper');
ok(!JSON.stringify(book.sheets).includes('=cmd') , 'no formula injection');
post({ code: 'tesnar-5th', kind: 'practice', unit: 'M3', page: 'x', name: '=HYPERLINK Evil', items: [{ id: 'a', first: 1, final: 1, tries: 1 }] });
ok(!book.getSheetByName('Notes Practice').rows.some(r => String(r[1]).startsWith('=')), 'names starting with = are stripped');
console.log(fails ? fails + ' failures' : 'kit OK');
process.exit(fails ? 1 : 0);
