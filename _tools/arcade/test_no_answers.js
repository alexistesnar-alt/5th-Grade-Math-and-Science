/* A hint or a "not quite" note must not say the answer.  node _tools/arcade/test_no_answers.js */
const U = require('../../arcade/unit-math.js'), hit = {}, tot = {};
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
for (let i = 0; i < 120000; i++) {
  const u = U.UNITS[i % 11], q = U.build(u.id, i % 7, i % 3), k = q.src[0] + '.' + q.src[1]; tot[k] = (tot[k] || 0) + 1;
  const re = new RegExp('(^|[^\\d./,A-Za-z])' + esc(q.a) + '(?![\\d/A-Za-z]|[.,]\\d)');
  const inQ = re.test(q.q); [['hint', q.h]].concat(Object.keys(q.why).map(w => ['note', q.why[w][0]])).forEach(x => {
    if (!inQ && re.test(x[1])) { const z = k + ' ' + x[0]; hit[z] = hit[z] || { n: 0, ex: [] }; hit[z].n++; if (hit[z].ex.length < 2) hit[z].ex.push(q.q + ' => ' + q.a + ' :: ' + x[1]); } });
}
/* these only match by chance (the 2 in "keep the 2 on the bottom", the 5 in "5 or more") */
const chance = /^(u6\.times|u2\.fxw|u2\.ofnum|u5\.round|u4\.story) /; let bad = 0;
for (const z in hit) if (!chance.test(z) && ++bad) console.log((100 * hit[z].n / tot[z.split(' ')[0]]).toFixed(1).padStart(5) + '%', z, '\n        ', hit[z].ex.join('\n         '));
console.log(bad ? 'FIX ' + bad : 'ok: no hint or note says the answer');
