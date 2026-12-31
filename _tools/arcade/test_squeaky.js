/* The four Squeaky Cheeks games: every math choice, a full game of 5 rooms, misses and guessing.
   node _tools/arcade/test_squeaky.js [picture folder|-] [game]   (needs a local server on 8765) */
const { chromium } = require('playwright'), dir = process.argv[2] && process.argv[2] !== '-' ? process.argv[2] : null;
const GAMES = ['squeaky-cheeks', 'squeaky-mansion', 'squeaky-cartoon', 'first-person-pooter'].filter(g => !process.argv[3] || g === process.argv[3]);
let bad = 0; const F = (...a) => { bad++; if (bad < 40) console.log('FAIL', ...a); };
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'] });
  for (const n of GAMES) {
    const p = await b.newPage({ viewport: { width: 1366, height: 768 } }); p.on('pageerror', e => F(n, 'error', e.message));
    p.on('response', r => { if (r.status() >= 400 && r.url().includes('localhost')) F(n, r.status(), r.url()); });
    await p.goto('http://localhost:8765/arcade/' + n + '.html?debug'); await p.waitForTimeout(900);
    const first = /pooter|mansion/.test(n);
    /* 1. the math: every choice in the menu, every room, worked out again */
    const m = await p.evaluate(first => {
      const T = first ? __SM : { gen: __gen, save: __T ? __T.save : null }, S = document.querySelector('#mathSel'), out = { n: 0, bad: [], neg: 0 };
      for (const o of [...S.options].map(o => o.value)) {
        S.value = o; S.dispatchEvent(new Event('change', { bubbles: true }));
        for (let lv = 1; lv <= 5; lv++) for (let i = 0; i < 250; i++) {
          const q = T.gen(lv); out.n++; const say = w => { if (out.bad.length < 8) out.bad.push(w + ' | ' + o + ' room ' + lv + ' | ' + (q.text || q.key) + ' | ' + q.ans); };
          if (q.kind === 'int') { const [a, op, c] = q.text.replace(/,/g, '').split(' '), v = op === '×' ? a * c : op === '÷' ? a / c : NaN; if (v !== q.ans || !Number.isInteger(v)) say('wrong'); }
          else if (q.kind === 'frac') { const z = q.text.split(' '), f = s => { const k = s.split('/'); return [+k[0], +(k[1] || 1)]; }, [a, c] = f(z[0]), [d, e] = f(z[2]);
            const N = z[1] === '×' ? a * d : z[1] === '+' ? a * e + d * c : a * e - d * c, D = c * e; if (N * q.ans[1] !== q.ans[0] * D) say('wrong'); if (N <= 0) say('not above 0'); if (z[1] !== '×' && c % e && e % c) say('bottoms not related'); }
          else { if (UnitMath.val(q.ans) === null) say('can not be typed'); if (String(q.ans).length > 12) say('too long for the box'); if (/^(Which|Best|Is |Are |Compare)/.test(q.key)) say('needs choices'); if (/undefined|NaN/.test(q.html + q.showHTML)) say('broken text'); }
          if (/[−-]\d/.test(String(q.ans))) say('below 0');
        }
      }
      S.value = 'classic'; S.dispatchEvent(new Event('change', { bubbles: true })); return out;
    }, first);
    m.bad.forEach(x => F(n, x)); console.log(n, m.n, 'problems worked out again');
    if (dir) await p.screenshot({ path: dir + '/' + n + '-start.png' });
    /* 2. misses: a hint first with no answer in it, then how to do it, then a new problem */
    await p.evaluate(f => (f ? __SM.startRoom : __start)(1), first); await p.waitForTimeout(500);
    const S = () => p.evaluate(f => { const G = f ? __SM.G() : __G(), q = G.q.p; return { q: q.text || q.key, a: q.ans, kind: q.kind, busy: G.q.busy, stage: G.q.stage, right: G.right, gas: G.gas, won: G.won, n: G.n, fb: (document.querySelector('#fb') || {}).textContent || '', all: document.querySelector('.panel,aside,main').innerText }; }, first);
    let s = await S(); const q0 = s.q; await p.fill('#a0', String(s.a + 1)); await p.keyboard.press('Enter'); await p.waitForTimeout(250); s = await S();
    if (s.q !== q0 || !s.busy) F(n, 'first miss should wait on the same problem', JSON.stringify(s).slice(0, 300));
    if (new RegExp('= ?' + s.a + '\\b').test(s.all)) F(n, 'answer shown after the first miss');
    await p.waitForTimeout(5100); await p.fill('#a0', String(s.a + 2)); await p.keyboard.press('Enter'); await p.waitForTimeout(3000); s = await S(); if (s.q === q0) F(n, 'same problem after the second miss');
    /* 3. clicking and typing junk gets nowhere */
    for (let i = 0; i < 12; i++) { await p.keyboard.type(String(i)); await p.keyboard.press('Enter'); await p.waitForTimeout(60); } s = await S(); if (s.right > 1 || s.gas) F(n, 'guessing gave gas');
    await p.waitForTimeout(5200);
    /* 4. a whole game with right answers */
    const t0 = Date.now(); let solved = 0, rooms = [];
    for (let r = 1; r <= 5; r++) {
      let k = 0, shot = 0, toots = 0;
      while (!(s = await S()).won && s.n === r && k++ < 400) {
        if (first && toots >= 4) { await p.evaluate(() => __SM.clear()); await p.waitForTimeout(700); }   /* the 3D games draw slowly here, so help after 4 real toots */
        if (s.gas > 0) { toots++; await p.evaluate(f => { const G = f ? __SM.G() : __G(), L = G.npcs.filter(o => o.state !== 'gone' && o.state !== 'enter' && o.state !== 'flee'); if (L.length && G.player) { const o = L[0]; if (f && __SM.P) { __SM.P.way = null; } G.player.x = G.player.tx = o.x; G.player.y = G.player.ty = o.y; } (f ? __SM : __T).toot && (f ? __SM : __T).toot(); }, first); if (!('toot' in (await p.evaluate(f => { const o = {}; for (const k in (f ? __SM : __T)) o[k] = 1; return o; }, first)))) await p.evaluate(() => document.activeElement.blur()), await p.keyboard.press('t'); await p.waitForTimeout(500); if (dir && !shot++) { await p.waitForTimeout(500); await p.screenshot({ path: dir + '/' + n + '-r' + r + '.png' }); } await p.waitForTimeout(first ? 2500 : 900); }
        if (s.stage === 'bonus') { await p.keyboard.press('Escape'); await p.waitForTimeout(350); continue; }
        if (s.busy) { await p.waitForTimeout(120); continue; }
        if (s.kind === 'frac') { await p.fill('#an', String(s.a[0])); await p.fill('#ad', String(s.a[1])); } else await p.fill('#a0', String(s.a));
        await p.keyboard.press('Enter'); solved++; await p.waitForTimeout(330);
      }
      if (!s.won && s.n === r) { F(n, 'room', r, 'never cleared', JSON.stringify(s).slice(0, 200)); break; } rooms.push(solved);
      /* the robot's own Enter can press the button on the win card; then it is already walking */
      const moved = s.n > r || (first && await p.evaluate(() => !!__SM.G().walking)); if (!moved) await p.waitForFunction(() => !document.querySelector('#won').hidden, null, { timeout: 15000 }).catch(() => F(n, 'no win card in room ' + r)); await p.waitForTimeout(300);
      if (dir) await p.screenshot({ path: dir + '/' + n + '-win' + r + '.png' });
      const c = await p.evaluate(f => Object.keys((f ? __SM : __T).save ? (f ? __SM : __T).save.cleared : {}).join(), first).catch(() => ''); if (c && c !== [1, 2, 3, 4, 5].slice(0, r).join()) F(n, 'rooms marked cleared', c, 'after room', r);
      if (r < 5) { if (!moved) await p.click('#bNextRoom'); await p.waitForFunction(([f, k]) => { const G = f ? __SM.G() : __G(); return G.n === k && !G.won; }, [first, r + 1], { timeout: 25000 }).catch(() => F(n, 'did not reach room ' + (r + 1))); await p.waitForTimeout(500); }
    }
    console.log(n, 'rooms cleared', rooms.length, '| right answers so far after each room', rooms.join(' '), '|', Math.round((Date.now() - t0) / 1000), 'seconds of robot play'); await p.close();
  }
  await b.close(); console.log(bad ? bad + ' problems' : 'all ok');
})();
