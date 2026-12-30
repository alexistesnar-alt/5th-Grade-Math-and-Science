/* Looks through every lesson, quiz, practice page, lab, notebook and Skill Builder for places that give an answer away.
   node _tools/content/test_no_answers.js        (add a word to see only the files with it) */
const fs = require('fs'), path = require('path'), vm = require('vm'), R = path.resolve(__dirname, '../..'), only = process.argv[2] || '';
const strip = h => String(h == null ? '' : h).replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), low = s => strip(s).toLowerCase().replace(/[.!?]+$/, '');
const has = (t, a) => { t = low(t); a = low(a); return a.length > 0 && new RegExp('(^|[^a-z0-9./,])' + esc(a) + '(?![a-z0-9/]|[.,]\\d)').test(t); };
const out = { picture: [], question: [], hint: [], note: [], longest: [], repeat: [] }, stat = {}; let count = 0;
function ctx() { const w = { console: { log() {}, error() {}, warn() {} }, setTimeout() {}, location: { search: '', hash: '', pathname: '/x.html', href: '' }, addEventListener() {}, localStorage: { getItem() { return null; }, setItem() {} } };
  const el = () => new Proxy(function () {}, { get: (t, k) => k === 'length' ? 0 : k === Symbol.toPrimitive ? () => '' : k === Symbol.iterator ? undefined : el(), apply: () => el(), set: () => true }); w.document = el(); w.window = w; w.self = w; w.URLSearchParams = URLSearchParams; w.__lk = []; w.LessonKit = new Proxy({}, { get: (t, k) => k === 'unit' ? u => { w.__lk.push(u); } : k === 'extend' ? (i, u) => { w.__lk.push(u); } : new Proxy(function () { return { svg: '' }; }, { get: () => () => ({ svg: '' }) }) }); return vm.createContext(w); }
function check(f, q, text, right, wrong, hint, notes) {
  if (only && !f.includes(only)) return; count++; const at = f + ' :: ' + strip(text).slice(0, 150) + ' => ' + strip(right);
  const s = stat[f] = stat[f] || { n: 0, long: 0, seen: {} }, others = wrong.map(low);
  const listed = others.some(o => has(text, o)); // “Is it hot or cold?” names every choice, so it is fair
  if (wrong.length || low(right).length > 2) if (has(text, right) && !listed && !/^(true|false|yes|no|\d+)$/.test(low(right))) out.question.push(at);
  if (q.fig) { const words = [], js = typeof q.fig === 'string' ? q.fig : JSON.stringify(q.fig); // words printed in the picture, its caption, and what the Read button says about it
    for (const m of js.matchAll(/"(?:label|caption|cap|alt)":\s*"((?:[^"\\]|\\.)*)"/g)) words.push(m[1]); for (const m of js.matchAll(/<text[^>]*>(.*?)<\/text>/g)) words.push(m[1]); for (const m of js.matchAll(/aria-label=\\?"(.*?)\\?"/g)) words.push(m[1]);
    const w = words.join(' | '); if (has(w, right) && !has(text, right) && !others.some(o => has(w, o))) out.picture.push(at + ' :: PICTURE ' + strip(w).slice(0, 200)); }
  if (hint && has(hint, right) && !has(text, right) && !others.some(o => has(hint, o))) out.hint.push(at + ' :: HINT ' + strip(hint));
  (notes || []).forEach(n => { if (n && has(n, right) && !has(text, right) && !others.some(o => has(n, o))) out.note.push(at + ' :: NOTE ' + strip(n)); });
  if (wrong.length > 1 && low(right).length > 14) { s.n++; if (others.every(o => low(right).length > o.length * 1.25 + 3)) { s.long++; out.longest.push(at + '   (others: ' + wrong.map(strip).join(' | ') + ')'); } }
  const k = low(text) + '|' + low(right); if (s.seen[k] && low(text).length > 25) out.repeat.push(at); s.seen[k] = 1;
}
function walk(f, o, d, seen) { if (!o || typeof o !== 'object' || d > 14 || seen.has(o)) return; seen.add(o);
  if (!Array.isArray(o) && typeof o.q === 'string') {
    const ch = o.choices || o.opts;
    if (Array.isArray(o.ch) && o.ch.length > 1) { const t = o.ch.map(c => Array.isArray(c) ? c[0] : c); check(f, o, o.q, t[0], t.slice(1), o.hint, o.ch.slice(1).map(c => Array.isArray(c) ? c[1] + ' ' + (c[2] || '') : '')); }
    else if (Array.isArray(ch) && typeof ch[0] === 'string') { let a = o.answer !== undefined ? o.answer : o.ans !== undefined ? o.ans : o.a; if (typeof a === 'number' && ch[a] !== undefined) check(f, o, o.q, ch[a], ch.filter((_, i) => i !== a), o.hint, Object.entries(o.wrong || o.miss || o.why && typeof o.why === 'object' && o.why || {}).filter(e => +e[0] !== a).map(e => e[1])); }
    else { let a = o.accept ? o.accept[0] : o.answer !== undefined ? o.answer : o.ans; if (Array.isArray(a)) a = Array.isArray(a[0]) ? a[0].join('/') : a.length === 2 && a.every(Number.isFinite) ? a.join('/') : null; if (a !== undefined && a !== null && typeof a !== 'object') check(f, o, o.q, String(a), [], o.hint, [].concat(Array.isArray(o.miss) ? o.miss.map(m => m[1] + ' ' + (m[2] || '')) : o.miss && typeof o.miss === 'object' ? Object.values(o.miss) : o.miss ? [o.miss] : [], o.hints || [])); }
  }
  for (const k of Object.keys(o)) { let v; try { v = o[k]; } catch (e) { continue; } if (v && typeof v === 'object') walk(f, v, d + 1, seen); } }
const src = f => fs.readFileSync(path.join(R, f), 'utf8'), ls = (d, re) => fs.readdirSync(path.join(R, d)).filter(x => re.test(x)).map(x => d + '/' + x);
for (const f of ls('kits/data', /\.js$/)) { const c = ctx(); vm.runInContext(src(f), c); walk(f, c.KitData, 0, new Set()); }
for (const f of ls('lessons/data', /\.js$/)) { const c = ctx(); try { vm.runInContext(src(f), c); } catch (e) { console.log('skip', f, e.message); } walk(f, c.__lk, 0, new Set()); }
for (const f of ls('skill-builders/skills', /^(math|sci)-/)) { const c = ctx(); vm.runInContext('var SB={units:{},E:function(e){return e}};var D=new Proxy({},{get:function(){return function(){return ""}}});', c); try { ['sb.js', 'sbfig.js', 'sb5.js'].forEach(x => vm.runInContext(src('skill-builders/skills/' + x), c)); vm.runInContext(src(f), c); } catch (e) { console.log('skip', f, e.message); } walk(f, c.SB && c.SB.units, 0, new Set()); }
/* pages with the questions written inside: take each {q: ..., opts|choices|ch|...} object literal */
for (const f of [].concat(ls('lab', /\.html$/), ls('notes', /\.html$/), ls('practice', /\.html$/))) {
  const s = src(f), c = ctx(); vm.runInContext('var __got=[];var Lab=new Proxy({},{get:function(t,k){return k==="check"?function(r,q){__got.push(q)}:function(){return document}}});var Notebook=new Proxy({},{get:function(){return function(x){__got.push(x)}}});var Practice=Notebook, NB=Notebook;', c);
  for (const m of s.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)) try { vm.runInContext(m[1], c); } catch (e) { }
  walk(f, c.__got, 0, new Set()); Object.keys(c).forEach(k => { if (!['window', 'self', 'document', 'console', 'location', 'localStorage'].includes(k)) walk(f, c[k], 0, new Set()); }); }
for (const f of ls('science/interactive', /\.html$/)) { const s = src(f), m = [...s.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].map(x => x[1]).join('\n'), c = ctx(); try { vm.runInContext(m + ';window.__c=typeof CASES!=="undefined"?CASES:[];window.__p=typeof PRACTICE_EXTRA!=="undefined"?PRACTICE_EXTRA:[];', c); } catch (e) { console.log('skip', f, e.message); continue; }
  [].concat(...c.__c.map(k => k.qs || []), c.__p).forEach(q => { const r = q.opts.filter(o => o.c)[0]; check(f, q, q.en, r.en, q.opts.filter(o => !o.c).map(o => o.en)); }); }
console.log(count + ' questions in ' + Object.keys(stat).length + ' files');
if (process.argv[5]) for (const f in stat) console.log(String(Object.values(stat[f].seen).length).padStart(5), String(stat[f].long).padStart(4) + '/' + stat[f].n, f);
const list = process.argv[3] || 'picture,question,hint,note,repeat,longest'; for (const k in out) { console.log('\n== ' + k + ': ' + out[k].length); if (list.includes(k)) out[k].slice(0, +process.argv[4] || 400).forEach(x => console.log('  ' + x)); }
