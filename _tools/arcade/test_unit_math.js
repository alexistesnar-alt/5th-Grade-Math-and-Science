/* node _tools/arcade/test_unit_math.js [how many per skill and level]
   Reads each question the way a student would and works it out again with exact fractions, without using the game's own answer. */
const U = require('../../arcade/unit-math.js'), N = +process.argv[2] || 3000;
const g = (a, b) => { while (b) [a, b] = [b, a % b]; return a < 0n ? -a : a; };
class F { constructor(n, d = 1n) { if (d < 0n) { n = -n; d = -d; } const k = g(n, d) || 1n; this.n = n / k; this.d = d / k; } add(o) { return new F(this.n * o.d + o.n * this.d, this.d * o.d); } sub(o) { return new F(this.n * o.d - o.n * this.d, this.d * o.d); } mul(o) { return new F(this.n * o.n, this.d * o.d); } div(o) { return new F(this.n * o.d, this.d * o.n); } eq(o) { return this.n === o.n && this.d === o.d; } lt(o) { return this.n * o.d < o.n * this.d; } toString() { return this.n + '/' + this.d; } }
const P = s => { s = String(s).replace(/,/g, '').trim(); let m; if ((m = /^(\d+) (\d+)\/(\d+)$/.exec(s))) return new F(BigInt(m[1]) * BigInt(m[3]) + BigInt(m[2]), BigInt(m[3])); if ((m = /^(\d+)\/(\d+)$/.exec(s))) return new F(BigInt(m[1]), BigInt(m[2])); if ((m = /^(\d+)(?:\.(\d+))?$/.exec(s))) { const f = m[2] || ''; return new F(BigInt(m[1] + f), 10n ** BigInt(f.length)); } return null; };
const I = n => new F(BigInt(n));
/* evaluates + − × ÷ ( ) with mixed numbers and decimals */
function ev(s) { const T = []; const re = /\s*(\d[\d,]* \d+\/\d+|\d+\/\d+|\d[\d,]*(?:\.\d+)?|[()+−×÷])/y; let m, i = 0; s = s.trim(); while (i < s.length) { re.lastIndex = i; m = re.exec(s); if (!m) throw new Error('cannot read ' + s); T.push(m[1]); i = re.lastIndex; } let k = 0; const atom = () => { if (T[k] === '(') { k++; const v = sum(); k++; return v; } return P(T[k++]); }, prod = () => { let v = atom(); while (T[k] === '×' || T[k] === '÷') { const o = T[k++], w = atom(); v = o === '×' ? v.mul(w) : v.div(w); } return v; }, sum = () => { let v = prod(); while (T[k] === '+' || T[k] === '−') { const o = T[k++], w = prod(); v = o === '+' ? v.add(w) : v.sub(w); } return v; }; const v = sum(); if (k !== T.length) throw new Error('left over in ' + s); return v; }
const nums = s => (s.match(/\d+ \d+\/\d+|\d+\/\d+|\d[\d,]*(?:\.\d+)?/g) || []).map(P), pts = s => [...s.matchAll(/\((\d+), (\d+)\)/g)].map(m => [+m[1], +m[2]]);
const CAT = /favorite|kind of|Which sport|month|Which fruit|get to school/, one = I(1);
/* returns a test for one choice: is it right? */
function key(q) {
  const s = q.q, n = nums(s), is = v => x => { const p = P(x); return !!p && p.eq(v); }; let m;
  switch (q.skill) {
    case 'kind': return x => /NUMERICAL/.test(s) ? !CAT.test(x) : CAT.test(x);
    case 'bar': return is(/more votes/.test(s) ? n[0].sub(n[1]) : n[0].add(n[1]).add(n[2]));
    case 'plot': return is(/How many books/.test(s) ? n[0].mul(n[1]).add(n[2].mul(n[3])).add(n[4].mul(n[5])) : n[0].add(n[2]).add(n[4]));
    case 'line': case 'graph': m = /8 am is (\d+)°, 10 am is (\d+)°, noon is (\d+)°.*from (8|10) am to noon/.exec(s); return is(I(m[3] - (m[4] === '8' ? m[1] : m[2])));
    case 'layers': case 'base': return is(n[0].mul(n[1]));
    case 'lwh': return is(n[0].mul(n[1]).mul(n[2]));
    case 'missing': return is(n[0].div(n[1]).div(n[2]));
    case 'combined': return is(n[0].mul(n[1]).mul(n[2]).add(n[3].mul(n[4]).mul(n[5])));
    case 'paren': case 'noparen': case 'fxw': case 'fxf': case 'wxm': case 'mult': case 'div': case 'powers': case 'dxw': case 'dxd': case 'ddw': case 'wdd': return is(ev(s.replace(' = ?', '')));
    case 'add': case 'sub': return is(ev(s.replace(' = ?', '')));
    case 'words': { const v = /times the sum/.test(s) ? n[0].mul(n[1].add(n[2])) : /times the diff/.test(s) ? n[0].mul(n[1].sub(n[2])) : n[1].mul(n[2]).sub(n[0]); return x => { const e = ev(x); if (/times the/.test(s)) return e.eq(v) && /^\d+ × \(/.test(x) && x.includes(/sum/.test(s) ? '+' : '−'); return e.eq(v) && /^\(\d+ × \d+\) − /.test(x); }; }
    case 'equal': { const v = ev(/equal to (.*)\?/.exec(s)[1]); return x => ev(x).eq(v); }
    case 'equiv': return x => P(x).eq(n[0]);
    case 'share': return is(n[1].div(n[0]));
    case 'quotient': return x => ev(x).eq(n[0]) && /÷/.test(x);
    case 'ofnum': return is(n[0].mul(n[1]));
    case 'area': return is(n[0].mul(n[1]));
    case 'size': { const W = n[0], up = /GREATER/.test(s); return x => { const e = ev(x); return up ? W.lt(e) : e.lt(W); }; }
    case 'wdu': return is(/rope/.test(s) ? n[0].div(new F(1n, BigInt(/1\/(\d+)-foot/.exec(s)[1]))) : ev(s.replace(' = ?', '')));
    case 'udw': return is(/pizza/.test(s) ? n[1].div(n[0]) : ev(s.replace(' = ?', '')));
    case 'which': return x => /split/.test(s) ? /^1\/\d+ ÷ \d+$/.test(x) : /balls/.test(s) ? /^\d+ ÷ 1\/\d+$/.test(x) : /^\d+ × 1\/\d+$/.test(x);
    case 'est': { const r = v => Math.round(Number(v.n) / 10) * 10; const b = Number(n[1].n); return is(I(r(n[0]) * (b < 10 ? b : r(n[1])))); }
    case 'rem': return x => { const p = /^(\d+) R (\d+)$/.exec(x), D = Number(n[0].n), k = Number(n[1].n); return +p[1] * k + +p[2] === D && +p[2] < k; };
    case 'story': if (/clay|mile/.test(s)) return is(/left/.test(s) ? n[0].sub(n[1]) : n[0].add(n[1])); { const D = Number(n[0].n), k = Number(n[1].n); return is(I(/vans are/.test(s) ? Math.ceil(D / k) : /FULL/.test(s) ? Math.floor(D / k) : D % k)); }
    case 'two': return is(/apples/.test(s) ? n[0].mul(n[1]).sub(n[2]) : n[0].mul(n[1]).add(n[2]));
    case 'tenx': { m = /In ([\d.,]+), the (\d) in the (\w+) place is ___ the \d in the (\w+) place/.exec(s); const O = ['hundreds', 'tens', 'ones', 'tenths', 'hundredths']; const at = (w) => { const [a, b = ''] = m[1].split('.'); const i = O.indexOf(w); return i < 3 ? a[a.length - 3 + i] : b[i - 3]; }; if (at(m[3]) !== m[2] || at(m[4]) !== m[2]) return () => 'BAD'; return x => x === (O.indexOf(m[3]) < O.indexOf(m[4]) ? '10 times' : '1/10 of'); }
    case 'expand': return is(ev(s.replace('Write as a decimal: ', '')));
    case 'compare': { const all = [q.a, ...q.d].map(P); return x => all.every(o => o.eq(P(x)) || (/GREATEST/.test(s) ? o.lt(P(x)) : P(x).lt(o))); }
    case 'round': { const to = /whole/.test(s) ? 1000n : /tenth\./.test(s) ? 100n : 10n, v = n[0].mul(I(1000)).n; return is(new F(((v + to / 2n) / to) * to, 1000n)); }
    case 'toone': return x => P(x).add(n[0]).eq(one);
    case 'mixed': if (/^Write/.test(s)) return x => P(x).eq(n[0]) && (/mixed/.test(s) ? / /.test(x) : !/ /.test(x)); return is(ev(s.replace(' = ?', '')));
    case 'times': return is(ev(s.replace(' = ?', '')));
    case 'point': m = /Go (\d+) right and (\d+) up/.exec(s); return x => x === `(${m[1]}, ${m[2]})`;
    case 'dist': { const [a, b] = pts(s); return is(I(Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]))); }
    case 'corner': { const c = pts(s), odd = i => c.map(p => p[i]).find((v, _, l) => l.filter(z => z === v).length === 1); return x => x === `(${odd(0)}, ${odd(1)})`; }
    case 'shapes': return x => ({ 'Which shape has 4 equal sides AND 4 right angles?': ['Square'], 'Which shape has exactly ONE pair of parallel sides?': ['Trapezoid'], 'Which shape has 4 equal sides but does NOT need right angles?': ['Rhombus'], 'Which shape has 4 right angles but does NOT need 4 equal sides?': ['Rectangle'], 'Which one is always TRUE?': ['A square is a rectangle.', 'A rectangle is a parallelogram.', 'A square is a rhombus.'] })[s].includes(x);
    case 'rules': if (/Rule A/.test(s)) { m = /add (\d+)\. .*add (\d+)\./.exec(s); return is(I(m[2] / m[1])); } m = /add (\d+) each.*after (\d+) jumps/.exec(s); return is(I(m[1] * m[2]));
    case 'cus': case 'met': { m = /^1 (\w+) = ([\d,]+) (\w+)\. How many (\w+) are in ([\d.,]+) (\w+)\?/.exec(s); return is(m[4] === m[3] ? P(m[5]).mul(P(m[2])) : P(m[5]).div(P(m[2]))); }
  } throw new Error('no key for ' + q.skill);
}
let total = 0, bad = 0, seen = {}, ex = {}; const say = (w, q) => { bad++; const k = w + q.skill; if ((seen[k] = (seen[k] || 0) + 1) < 3) console.log('BAD', w, JSON.stringify(q)); };
for (const u of U.UNITS) for (const s of u.skills) for (let l = 0; l < 4; l++) for (let i = 0; i < (u.id === 'u8' ? N * 3 : N); i++) {
  const q = U.skill(u.id, s.id, l), kq = q.from ? { ...q, skill: null } : q; total++;
  if (q.from) continue;
  let k; try { k = key(kq); if (k(q.a) !== true) say('answer', q); q.d.forEach(x => { if (k(x) !== false) say('wrong choice is right', q); }); } catch (e) { say(e.message, q); }
  if (q.d.length !== 3) say('choices', q); if (new Set([q.a, ...q.d]).size !== 4) say('repeat', q);
  const all = JSON.stringify(q); if (/NaN|undefined|Infinity|null \w/.test(all.replace('"pic":null', ''))) say('text', q); if (!q.q || !q.es || !q.h || !q.hes || !q.e || !q.ees) say('missing words', q);
  if (/\b(\d+)\/(\d+)\b/.test(q.a) && !/equal to|\?=|= 1$/.test(q.q)) { const m = /(\d+)\/(\d+)$/.exec(q.a); if (m && +m[1] >= +m[2] && !/greater than 1/.test(q.q) && !/÷|×/.test(q.a)) say('improper', q); }
  if (!ex[u.id + s.id] && l === 1) ex[u.id + s.id] = q;
}
const at = [0, 0, 0, 0]; let run = 0, p = -1, three = 0; for (let i = 0; i < 40000; i++) { const q = U.build(U.UNITS[i % 11].id, i % 6, i % 3), c = U.choices(q, 4), j = c.indexOf(q.a); at[j]++; run = j === p ? run + 1 : 1; p = j; if (run > 2) three++; if (c.length !== 4 || j < 0) bad++; }
console.log(total + ' questions, ' + bad + ' problems. Answer spots:', at.join(' '), ' 3 in a row:', three);
if (process.argv[3]) for (const k in ex) { const q = ex[k]; console.log(k.padEnd(12), q.q, '|', q.a, '|', q.d.join(' ; '), '|', q.e, '\n             ', q.es, '|', q.ees); }
process.exitCode = bad ? 1 : 0;
