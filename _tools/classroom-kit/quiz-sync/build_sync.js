/* Builds quiz-sync.gs. Run from the repo root: node _tools/classroom-kit/quiz-sync/build_sync.js
   CHECKED holds a fingerprint of every quiz that was compared with its live Form. NOT_YET lists the ones that were different. */
const fs = require('fs'), vm = require('vm'), D = '_tools/classroom-kit/quiz-sync/';
const NOT_YET = ['math-u2|pre', 'math-u7a|pre', 'math-u7a|1', 'math-u7a|2', 'math-u8|4', 'math-u6|3'];
const src = fs.readFileSync(D + 'quiz-sync.src.gs', 'utf8'), ctx = {}; vm.createContext(ctx); vm.runInContext(src, ctx);
const map = {};
for (const uid of Object.values(ctx.UNIT_FILES)) {
  const s = fs.readFileSync('kits/data/' + uid + '.js', 'utf8'), b = s.indexOf('] = ', s.indexOf('window.KitData["')), K = JSON.parse(s.slice(b + 4).trim().replace(/;\s*$/, ''));
  map[uid + '|pre'] = ctx.hash_(K.pretest); for (const n in K.quiz) map[uid + '|' + n] = ctx.hash_(K.quiz[n]);
}
NOT_YET.forEach(k => { if (!map[k]) throw new Error(k); delete map[k]; });
const out = src.replace('/*CHECKED*/{}', JSON.stringify(map).replace(/((?:"[^"]*":"[^"]*",){6})/g, '$1\n  '));
if (/[^\x00-\x7f]/.test(out)) throw new Error('not ASCII');
fs.writeFileSync(D + 'quiz-sync.gs', out); console.log(Object.keys(map).length, 'quizzes already checked,', out.length, 'characters');
