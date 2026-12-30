/* Plays the three Morning Escapes in a real browser: right answers, wrong answers, and tries to skip.
   Start a server in the repo root (python3 -m http.server 8765), then: NODE_PATH=$(npm root -g) node _tools/escape/test_escape.js [screens folder] */
const { chromium } = require('playwright'), assert = require('assert'), shots = process.argv[2];
const U = require('../../arcade/unit-math.js'), D = require('../../escape/escape-data.js');
const files = { museum: 'midnight-museum', sub: 'station-13', train: 'last-train' };
/* the question bank: 4 different choices, the right one is not the longest, hints and questions do not say the answer */
for (const id in D.list) for (const r of D.list[id].rooms) for (const q of r.sci || []) {
  const all = [q.a, ...q.d].map(x => x.toLowerCase()); assert.strictEqual(new Set(all).size, 4, q.q);
  assert(q.a.length <= Math.max(...q.d.map(x => x.length)) * 1.12 + 2, 'longest: ' + q.q); assert(!q.h.toLowerCase().includes(q.a.toLowerCase()), 'hint: ' + q.q); assert(!q.q.toLowerCase().includes(q.a.toLowerCase()), 'question: ' + q.q); }
(async () => {
  const b = await chromium.launch(), spots = [], bad = [];
  for (const id in files) for (const mode of ['right', 'wrong']) {
    const pg = await b.newPage({ viewport: mode === 'right' ? { width: 1366, height: 650 } : { width: 1024, height: 700 } }); pg.on('pageerror', e => bad.push(id + ' ' + e.message)); pg.on('console', m => { if (m.type() === 'error' && !/Failed to load|ERR_/.test(m.text())) bad.push(id + ' ' + m.text()); });
    await pg.goto(`http://127.0.0.1:8765/escape/${files[id]}.html?test=1`); const st = () => pg.evaluate(() => JSON.parse(JSON.stringify(__E.S)));
    const go = async sel => { await pg.waitForSelector(sel + ':not([disabled])', { timeout: 9000 }); await pg.click(sel); };
    const snap = async n => { if (shots && mode === 'right') await pg.screenshot({ path: `${shots}/${id}-${n}.png` }); };
    await snap('0'); await go('#ok'); await go('#ok'); let kinds = 0;
    for (let room = 0; room < 5; room++) {
      assert.strictEqual((await st()).room.n, room); await snap('room' + (room + 1));
      /* the door will not open early, and keys do nothing */
      await pg.evaluate(() => document.querySelector('#door').dispatchEvent(new MouseEvent('click', { bubbles: true }))); for (const k of ['ArrowRight', 'Enter', 'PageDown', 'Space']) await pg.keyboard.press(k); if (!(await pg.isHidden('#over'))) { const n = (await st()).room; assert(!n.got.some(Boolean)); if (await pg.isVisible('#back').catch(() => 0)) await pg.click('#back'); else if (await pg.isVisible('#rvGo').catch(() => 0)) { await go('#rvGo'); await pg.click('#back'); } } assert.strictEqual((await st()).room.n, room);
      for (let i = 0; i < 4; i++) {
        await pg.evaluate(i => document.querySelector(`.hot[data-i="${i}"]`).dispatchEvent(new MouseEvent('click', { bubbles: true })), i);
        const card1 = await pg.isVisible('#rvGo'); if (card1) { assert(await pg.isDisabled('#rvGo'), 'the review card waits'); if (room === 0 && i === 0) await snap('review'); await go('#rvGo'); }
        const answer = async right => { const q = await pg.evaluate(i => __E.S.room.q[i], i), body = await pg.evaluate(() => document.querySelector('.card').innerText); kinds++;
          if (q.mode === 'type') { let v = q.a; if (!right) { v = q.d.find(x => U.val(x) !== null && !U.same(x, q.a)) || '997'; } await pg.fill('#ans', v.replace(/,/g, '')); await pg.click('#chk'); }
          else { const ks = await pg.$$eval('#ch button', x => x.map(y => y.textContent)), f = q.t === 'm' ? await pg.evaluate(a => { const d = document.createElement('div'); d.innerHTML = UnitMath.html(a); return d.textContent; }, q.a) : q.a, at = ks.indexOf(f); assert(at >= 0, 'right choice is there'); spots.push(at + ':' + ks.length); await pg.click(`#ch button:nth-child(${(right ? at : (at + 1) % ks.length) + 1})`); }
          return q; };
        if (i === 0) await snap('ask' + (room + 1)); if (mode === 'right' && i === 2 && room < 2) await snap('ask' + (room + 1) + 'b');
        if (mode === 'wrong') { const q1 = await answer(false); assert(await pg.isDisabled('#re'), 'waits after a miss'); const t1 = await pg.innerText('#fb'), low = String(q1.a).toLowerCase();
          if (q1.t === 's' && t1.toLowerCase().includes(low)) bad.push('shows answer: ' + q1.q); if (q1.mode === 'type' && new RegExp('(^|[^0-9/.,])' + low.replace(/[/.]/g, '\\$&') + '(?![0-9/]|[.,]\\d)').test(t1.replace(/\n/g, '/')) && !q1.q.includes(low)) bad.push('shows answer: ' + q1.q + ' | ' + t1 + ' | ' + low); if (await pg.$('.ch .yes')) bad.push('marks right choice');
          await go('#re'); assert.strictEqual((await pg.evaluate(i => __E.S.room.q[i].q, i)), q1.q); await answer(false); await go('#re'); assert(await pg.isDisabled('#rvGo')); await go('#rvGo'); const q2 = await pg.evaluate(i => __E.S.room.q[i], i); assert.notStrictEqual(q2.q, q1.q, 'new problem'); assert.strictEqual(String(q2.k), String(q1.k), 'same kind'); }
        await answer(true); await pg.waitForSelector('.lock .d'); await go('#ok'); }
      if (room === 0) { await pg.reload(); await go('#ok'); if (!(await pg.isHidden('#over'))) await go('#ok'); assert.strictEqual((await st()).room.got.filter(Boolean).length, 4, 'saved'); }
      await pg.evaluate(() => document.querySelector('#door').dispatchEvent(new MouseEvent('click', { bubbles: true }))); await pg.waitForSelector('#lk'); await snap('door' + (room + 1)); const c = await pg.evaluate(() => __E.code());
      /* the clue, worked out a second way */
      const s = (await st()).room, lock = D.list[id].rooms[room].lock, seq = s.ord.map(i => s.dg[i]); const want = lock === 'match' ? seq : lock === 'mirror' ? [...seq].reverse() : lock === 'up' ? seq.map(x => x + 1) : lock === 'sort' ? [...s.dg].sort((a, b) => b - a) : [1, 3, 5, 7, 2, 4, 6, 8].filter(x => s.dg.includes(x)); assert.deepStrictEqual(c, want, lock); assert(c.every(x => x >= 1 && x <= 9));
      const wrong = [...c]; wrong[0] = wrong[0] % 9 + 1; for (const x of wrong) await pg.keyboard.press(String(x)); await go('#un'); assert(await pg.isDisabled('#un')); assert.strictEqual((await st()).room.n, room); await go('#re'); for (const x of c) await pg.click(`.keys [data-k="${x}"]`); await go('#un');
      if (room < 4) { await go('#ok'); await go('#ok'); } }
    await pg.waitForSelector('#bo'); await snap('win'); const S = await st(); console.log(id, mode, 'right', S.right, 'first', S.first, 'misses', S.again); assert.strictEqual(S.right, 20); if (mode === 'right') assert.strictEqual(S.first, 20); else assert.strictEqual(S.first, 0);
    await pg.click('#bo'); for (let k = 0; k < 3; k++) { await pg.waitForSelector('#sayQ'); break; } const sw = await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth); assert(sw <= 0, 'sideways scroll'); await pg.close(); }
  const four = spots.filter(x => /:4/.test(x)).map(x => +x[0]), cnt = [0, 0, 0, 0]; four.forEach(x => cnt[x]++); console.log('answer spots', cnt.join(' '), 'of', four.length); if (Math.max(...cnt) / four.length > .4) bad.push('spots uneven');
  console.log(bad.length ? [...new Set(bad)].slice(0, 20).join('\n') : 'all ok'); await b.close(); if (bad.length) process.exit(1);
})();
