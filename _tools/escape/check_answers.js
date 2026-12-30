/* A second, separate check of every kind of math problem in the Morning Escapes: works the answer out again from the words on the screen.
   node _tools/escape/check_answers.js */
const U = require('../../arcade/unit-math.js'), D = require('../../escape/escape-data.js');
const g = (a, b) => b ? g(b, a % b) : a, F = (n, d) => { const k = g(n, d); return [n / k, d / k]; }, fr = s => { let m; s = s.trim().replace(/,/g, ''); if ((m = /^(\d+) (\d+)\/(\d+)$/.exec(s))) return F(+m[1] * m[3] + +m[2], +m[3]); if ((m = /^(\d+)\/(\d+)$/.exec(s))) return F(+m[1], +m[2]); return [+s, 1]; };
const N = '(\\d+ \\d+\\/\\d+|\\d+\\/\\d+|\\d+)', ar = s => { const js = s.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-'); if (!/^[\d\s+\-*/().]+$/.test(js)) throw new Error('cannot read ' + s); return [Function('return ' + js)(), 1]; };
function solve(id, q) { let m; const n = (q.match(/\d+/g) || []).map(Number);
  switch (id) {
    case 'u1.layers': case 'u1.base': return [n[0] * n[1], 1]; case 'u1.lwh': return [n[0] * n[1] * n[2], 1]; case 'u1.missing': return F(n[0], n[1] * n[2]); case 'u1.combined': return [n[0] * n[1] * n[2] + n[3] * n[4] * n[5], 1];
    case 'u1a.paren': case 'u1a.noparen': return ar(q.replace(/ = \?$/, ''));
    case 'u2.mixed': m = new RegExp('^Write ' + N + ' as').exec(q); return fr(m[1]);
    case 'u2.share': if ((m = /(\d+) (\w+) share (\d+) /.exec(q))) return F(+m[3], +m[1]); break;
    case 'u2.ofnum': m = /(\d+)\/(\d+) of (\d+)/.exec(q); return F(m[1] * m[3], +m[2]);
    case 'u2.fxw': case 'u3.fxf': case 'u3.wxm': if ((m = new RegExp('^' + N + ' × ' + N + ' = \\?$').exec(q))) { const a = fr(m[1]), b = fr(m[2]); return F(a[0] * b[0], a[1] * b[1]); } break;
    case 'u3.wdu': case 'u3.udw': if ((m = new RegExp('^' + N + ' ÷ ' + N + ' = \\?$').exec(q))) { const a = fr(m[1]), b = fr(m[2]); return F(a[0] * b[1], a[1] * b[0]); } if ((m = /You have (\d+) feet of rope.*?1\/(\d+)-/.exec(q))) return [m[1] * m[2], 1]; if ((m = /^(\d+) friends share 1\/(\d+) /.exec(q))) return [1, m[1] * m[2]]; break;
    case 'u4.mult': case 'u4.div': return ar(q.replace(/ = \?$/, ''));
    case 'u4.est': { m = /is (\d+) × (\d+)\?/.exec(q); const r = x => x < 10 ? +x : Math.round(x / 10) * 10; return [r(m[1]) * r(m[2]), 1]; }
    case 'u4.story': { const [a, b] = n; if (/van/.test(q)) return [Math.ceil(a / b), 1]; if (/FULL/.test(q)) return [Math.floor(a / b), 1]; if (/LEFT OVER/.test(q)) return [a % b, 1]; break; }
    case 'u4.two': if (/give away/.test(q)) return [n[0] * n[1] - n[2], 1]; if (/save/.test(q)) return [n[0] * n[1] + n[2], 1];
  } throw new Error('no rule for ' + id + ': ' + q); }
let c = 0, bad = 0; const kinds = new Set(); for (const k in D.list) for (const r of D.list[k].rooms) for (const m of r.math || []) for (const lv of [0, m[2]]) kinds.add([m[0], m[1], lv].join('.'));
for (const k of kinds) { const [u, s, lv] = k.split('.'); for (let i = 0; i < 4000; i++) { const q = U.skill(u, s, +lv); c++; let w; try { w = solve(u + '.' + s, q.q); } catch (e) { if (bad++ < 9) console.log(e.message); continue; } const a = fr(q.a); if (w[0] !== a[0] || w[1] !== a[1]) { if (bad++ < 9) console.log('WRONG', k, q.q, q.a, w); } if (q.d.some(x => U.val(x) !== null && U.same(x, q.a))) { bad++; console.log('two right choices', q.q); } if (!U.short(q)) { bad++; if (bad < 9) console.log('no wire label', q.q); } } }
console.log(kinds.size + ' kinds, ' + c + ' problems worked out again, ' + bad + ' problems found'); process.exit(bad ? 1 : 0);
