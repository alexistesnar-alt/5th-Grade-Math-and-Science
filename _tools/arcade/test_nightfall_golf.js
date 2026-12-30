/* A robot plays every hole of Nightfall Golf thousands of ways and finds the fewest shots it can be done in.
   node _tools/arcade/test_nightfall_golf.js */
const G = require('../../arcade/nightfall-golf-course.js'); let bad = 0; const out = [];
G.HOLES.forEach((H, i) => {
  const inside = (p, w) => { const ok = G.inPoly(H.floor, p[0], p[1]) && !(H.blocks || []).some(b => G.inPoly(b, p[0], p[1])) && !(H.pits || []).some(b => G.inPoly(b, p[0], p[1])); if (!ok) { bad++; console.log('FAIL', H.n, w, 'is in a wall', p); } };
  inside(H.tee, 'tee'); inside(H.cup, 'cup'); H.gems.forEach(g => inside(g, 'gem')); (H.gates || []).flat().forEach(g => inside(g, 'gate'));
  let L = [{ x: H.tee[0], y: H.tee[1] }], best = 0, lucky = 0, stuck = 0, all = 0;
  for (let s = 1; s <= 5 && !best; s++) { const N = new Map();
    for (const p of L) for (let a = 0; a < 120; a++) for (const w of [.25, .4, .55, .7, .85, 1]) for (const t of [0, .9, 1.9]) { const r = G.shoot(H, p.x, p.y, a / 120 * 2 * Math.PI, w, t); all++; if (r.end === 'cup') { best = best || s; lucky++; } else if (r.end === 'out' || r.end === '') stuck++; else if (r.end === 'stop') { const k = Math.round(r.x / 45) + ',' + Math.round(r.y / 45); if (!N.has(k)) N.set(k, r); } }
    L = [...N.values()].sort((p, q) => Math.hypot(p.x - H.cup[0], p.y - H.cup[1]) - Math.hypot(q.x - H.cup[0], q.y - H.cup[1])).slice(0, 26); }
  if (!best) bad++; if (stuck / all > .002) { bad++; } out.push([i + 1, H.n, 'fewest', best || 'NONE', 'ways', lucky, 'left the course', stuck, 'of', all].join(' '));
});
console.log(out.join('\n')); console.log(bad ? bad + ' problems' : 'all ok'); process.exitCode = bad ? 1 : 0;
