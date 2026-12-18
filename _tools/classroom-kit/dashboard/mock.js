const fs = require('fs'), vm = require('vm');
function Sheet(name) { this.name = name; this.cells = {}; this.f = {}; this.hiddenCols = []; }
Sheet.prototype = {
  getName() { return this.name; }, clear() { this.cells = {}; this.f = {}; return this; }, setHiddenGridlines() { return this; },
  getLastRow() { let m = 0; for (const k in this.cells) { const r = +k.split(',')[0]; if (this.cells[k] !== '' && this.cells[k] !== undefined && r > m) m = r; } for (const k in this.f) { const r = +k.split(',')[0]; if (r > m) m = r; } return m; },
  getLastColumn() { return 26; },
  getRange(a, b, c, d) { if (typeof a === 'string') { const m = /^([A-Z]+)(\d+)?/.exec(a); const col = m[1].charCodeAt(0) - 64; return new Range(this, +(m[2] || 1), col, 1, 1); } return new Range(this, a, b, c || 1, d || 1); },
  getDataRange() { return new Range(this, 1, 1, Math.max(1, this.getLastRow()), 12); },
  hideColumns(c) { this.hiddenCols.push(c); }, setColumnWidth() { return this; }, setFrozenRows() { return this; }, setName(n) { this.name = n; return this; }
};
function Range(sh, r, c, nr, nc) { Object.assign(this, { sh, r, c, nr, nc }); }
const chain = ['setFontSize', 'setFontWeight', 'setFontColor', 'setWrap', 'setBackground', 'setBorder', 'setNumberFormat'];
chain.forEach(k => Range.prototype[k] = function () { return this; });
Object.assign(Range.prototype, {
  setValue(v) { this.sh.cells[this.r + ',' + this.c] = v; delete this.sh.f[this.r + ',' + this.c]; return this; },
  setValues(vs) { if (vs.length !== this.nr || vs[0].length !== this.nc) throw new Error('size mismatch ' + this.sh.name + ' ' + vs.length + 'x' + vs[0].length + ' vs ' + this.nr + 'x' + this.nc); vs.forEach((row, i) => row.forEach((v, j) => { this.sh.cells[(this.r + i) + ',' + (this.c + j)] = v; })); return this; },
  setFormula(f) { this.sh.f[this.r + ',' + this.c] = f; return this; },
  setFormulas(fs) { if (fs.length !== this.nr) throw new Error('formula rows'); fs.forEach((row, i) => { this.sh.f[(this.r + i) + ',' + this.c] = row[0]; }); return this; },
  insertCheckboxes() { for (let i = 0; i < this.nr; i++) { const k = (this.r + i) + ',' + this.c; if (this.sh.cells[k] !== true) this.sh.cells[k] = false; } this.sh.cb = true; return this; },
  getValue() { return this.sh.cells[this.r + ',' + this.c] === undefined ? '' : this.sh.cells[this.r + ',' + this.c]; },
  getValues() { const o = []; for (let i = 0; i < this.nr; i++) { const row = []; for (let j = 0; j < this.nc; j++) { const v = this.sh.cells[(this.r + i) + ',' + (this.c + j)]; row.push(v === undefined ? '' : v); } o.push(row); } return o; },
  getSheet() { return this.sh; }, getRow() { return this.r; }, getColumn() { return this.c; }
});
function Book(name) { this.sheets = [new Sheet('Sheet1')]; this.named = {}; this.url = 'https://docs.google.com/spreadsheets/d/' + name; }
Book.prototype = {
  getSheetByName(n) { return this.sheets.find(s => s.name === n) || null; }, insertSheet(n) { const s = new Sheet(n); this.sheets.push(s); return s; },
  getSheets() { return this.sheets; }, deleteSheet(s) { this.sheets = this.sheets.filter(x => x !== s); }, setActiveSheet() {},
  setNamedRange(n, r) { this.named[n] = r; }, getRangeByName(n) { return this.named[n] || null; }, getUrl() { return this.url; }, toast(m) { LOG.push('TOAST ' + m); }
};
const LOG = [];
const dash = new Book('DASH'), tracker = new Book('TRACK'), quiz = new Book('QUIZ');
const ctx = { console, JSON, Math, Date, Object, Array, String, Number, RegExp,
  SpreadsheetApp: { getActiveSpreadsheet: () => dash, openByUrl: u => u.includes('TRACK') ? tracker : quiz, getUi: () => ({ createMenu: () => { const m = { addItem: () => m, addSeparator: () => m, addToUi: () => m }; return m; } }), BorderStyle: {} },
  Logger: { log: m => LOG.push(m) }, Utilities: { formatDate: (d, tz, f) => d.toISOString().slice(5, 10) }, Session: { getScriptTimeZone: () => 'America/New_York' },
  ScriptApp: { getService: () => ({ getUrl: () => 'https://script.google.com/macros/s/DASH/exec' }) },
  HtmlService: { createHtmlOutput: h => ({ h, setTitle() { return this; }, addMetaTag() { return this; } }) } };
vm.createContext(ctx); vm.runInContext(fs.readFileSync(__dirname + '/Teacher Dashboard.gs', 'utf8'), ctx);
module.exports = { ctx, dash, tracker, quiz, LOG, Sheet, Book };
if (require.main === module) {
  const ok = (c, m) => { if (!c) { console.log('FAIL', m); process.exitCode = 1; } else console.log('ok  ', m); };
  ctx.setup();
  const U = ctx.UNITS; const sh = dash.getSheetByName('Start Here');
  ok(dash.sheets.length === 1 + 20 + 2 && !dash.getSheetByName('Sheet1'), 'tabs: Start Here + 20 units + Quizzes + Student Work (' + dash.sheets.map(s => s.name).join(', ') + ')');
  ok(Object.keys(dash.named).length === 8 + 20, 'named link cells: ' + Object.keys(dash.named).length);
  const m4 = dash.getSheetByName('Math U4'); const rows = m4.getRange(4, 1, m4.getLastRow() - 3, 8).getValues();
  ok(rows.length === U[5].items.length, 'Math U4 rows ' + rows.length);
  ok(/UNIT_math_u4/.test(m4.f['4,4']) && /WEBSITE_APP/.test(m4.f['4,4']), 'link formula uses unit + website app');
  // paste links
  const named = n => dash.named[n];
  named('WEBSITE_APP').setValue('https://script.google.com/macros/s/WEB/exec');
  named('UNIT_math_u4').setValue('https://script.google.com/a/macros/k12bcs.org/s/U4/exec');
  named('TRACKER_SHEET').setValue('https://docs.google.com/spreadsheets/d/TRACK/edit');
  named('QUIZ_SHEET').setValue('https://docs.google.com/spreadsheets/d/QUIZ/edit');
  // a posted mark via onEdit
  m4.getRange(6, 5).setValue(true); ctx.onEdit({ range: m4.getRange(6, 5) });
  ok(m4.getRange(6, 6).getValue() instanceof Date, 'onEdit fills the date');
  m4.getRange(6, 7).setValue('posted for period 2');
  // setup again keeps marks
  ctx.setup();
  const m4b = dash.getSheetByName('Math U4');
  ok(m4b.getRange(6, 5).getValue() === true && m4b.getRange(6, 7).getValue() === 'posted for period 2', 'setup again keeps checkmarks and notes');
  ok(dash.named['UNIT_math_u4'].getValue().includes('U4'), 'setup again keeps pasted links');
  // quizzes
  const ql = quiz.insertSheet('Quiz Links');
  ql.getRange(1, 1, 1, 5).setValues([['Unit', 'Quiz', 'STUDENT', 'EDIT', 'Made']]);
  ql.getRange(2, 1, 3, 5).setValues([['Math Unit 4', 'Math Unit 4 Pre-Test', 'https://forms/s1', 'https://forms/e1', new Date()], ['Math Unit 4', 'Math Unit 4 Lesson 1 Quiz', 'https://forms/s2', 'https://forms/e2', new Date()], ['Science Unit 3', 'Science Unit 3 Pre-Test', 'https://forms/s3', 'https://forms/e3', new Date()]]);
  ctx.refreshQuizzes();
  const qz = dash.getSheetByName('Quizzes');
  ok(qz.getLastRow() === 6 && qz.getRange(4, 3).getValue() === 'https://forms/s1', 'quizzes copied (student links only)');
  ok(!JSON.stringify(qz.cells).includes('forms/e1'), 'no edit links on the dashboard');
  qz.getRange(5, 4).setValue(true); ctx.onEdit({ range: qz.getRange(5, 4) });
  ok(qz.getRange(5, 5).getValue() instanceof Date, 'quiz Posted date');
  ctx.refreshQuizzes(); ok(qz.getRange(5, 4).getValue() === true, 'refresh keeps quiz checkmarks');
  // student work
  const hd = ['Time', 'Student', 'Period', 'Unit', 'Page', 'Questions', 'Right', '% right'];
  const add = (tab, rowsIn) => { const s = tracker.insertSheet(tab); s.getRange(1, 1, 1, 8).setValues([hd]); s.getRange(2, 1, rowsIn.length, 8).setValues(rowsIn); };
  const d = new Date('2027-01-10T15:00:00Z');
  add('Quizzes', [[d, 'Pat Rivera', '2', 'M4', 'Math Unit 4 · Lesson 1 Quiz', 5, 4, 0.8], [d, 'Sam Lee', '2', 'M4', 'q', 5, 3, 0.6], [d, 'Sam Lee', '2', 'S3', 'q', 5, 5, 1]]);
  add('Skill Builders', [[d, 'Pat Rivera', '2', 'Math 4', 'Skill Builders · Math Unit 4', 6, 6, 1], [d, 'Ana Cruz', '3', 'Math 1a', 'x', 6, 3, 0.5]]);
  add('Pre-Tests', [[d, 'Pat Rivera', '2', 'M4', 'pre', 10, 5, 0.5]]);
  const ar = tracker.insertSheet('Arcade'); ar.getRange(1, 1, 1, 6).setValues([['Time', 'Student', 'Period', 'Game', 'Unit', 'Minutes played']]); ar.getRange(2, 1, 2, 6).setValues([[d, 'Pat Rivera', '2', 'Math Blaster', 'mix', 12], [d, 'Pat Rivera', '2', 'Volume Builder', 'mix', 5]]);
  ctx.refreshStudentWork();
  const sw = dash.getSheetByName('Student Work'); const r4 = sw.getRange(4, 1, 20, 11).getValues();
  const u4 = r4.find(r => /Unit 4/.test(r[0])), u1a = r4.find(r => /Order of Operations/.test(r[0])), s3 = r4.find(r => /Science Unit 3/.test(r[0]));
  ok(u4[1] === 2 && u4[4] === 2 && Math.abs(u4[5] - 0.7) < 1e-9 && u4[2] === 1 && u4[7] === 1 && u4[9] === 12, 'Math U4 summary ' + JSON.stringify(u4.slice(1, 10)));
  ok(u1a[7] === 1 && s3[4] === 1, 'Math 1a and S3 matched');
  // page data
  const P = ctx.pageData(); const pu4 = P.units.find(u => u.uid === 'math-u4');
  ok(pu4.own && pu4.items[0].link === 'https://script.google.com/a/macros/k12bcs.org/s/U4/exec/a/' + pu4.items[0].link.split('/exec/a/')[1], 'unit link uses unit app: ' + pu4.items[0].link);
  const pu5 = P.units.find(u => u.uid === 'math-u5'); ok(!pu5.own && pu5.items[0].link.startsWith('https://script.google.com/macros/s/WEB/exec/a/math/unit5.html'), 'falls back to the website app: ' + pu5.items[0].link);
  ok(pu4.items[2].posted === true, 'page sees posted mark');
  ok(P.quizzes.length === 3 && P.work['math-u4'].quizAvg === 70, 'page quizzes + work');
  ok(ctx.setPosted('', 'Math U4', 7, true) && dash.getSheetByName('Math U4').getRange(7, 5).getValue() === true, 'setPosted from page');
  const kitItem = pu4.items.find(i => i.t === 'Quiz'); ok(/kits\/kit\.html\?k=quiz&u=math-u4&n=\d+$/.test(kitItem.link), 'kit link ok ' + kitItem.link);
  fs.writeFileSync('pagedata.json', JSON.stringify(P));
  console.log(LOG.filter(x => /TOAST/.test(x)).join(' | '));
}
