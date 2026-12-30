/* © 2026 Alexis Tesnar. All rights reserved. Nightfall Golf: math gives you shots, then you aim for real.
   The holes and the ball are in nightfall-golf-course.js. The math is in unit-math.js. */
(function () {
'use strict';
const $ = s => document.querySelector(s), UM = window.UnitMath, GC = window.GolfCourse, W = 1120, HH = 640, TAU = Math.PI * 2;
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches, TEST = /[?&]test=1/.test(location.search), SEC = TEST ? 15 : 1000;
const rf = (a, b) => a + Math.random() * (b - a), pick = l => l[Math.floor(Math.random() * l.length)], cl = (v, a, b) => Math.max(a, Math.min(b, v)), hyp = Math.hypot;
(function () { const s = document.createElement('script'); s.src = '../arcade-send.js?v=20261216a'; s.setAttribute('data-game', 'Nightfall Golf'); s.setAttribute('data-unit', 'mix'); document.head.appendChild(s); })();
const send = (k, v) => { try { if (window.ArcadeSend) ArcadeSend[k](v); } catch (e) {} };

/* ---------- saved on this device ---------- */
const KEY = 'math5-nightfall-golf'; let sv = {}; try { sv = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) {}
sv.gems = sv.gems || 0; sv.own = sv.own || { moon: 1 }; sv.ball = sv.ball || 'moon'; sv.best = sv.best || {}; sv.unit = UM.asked() || sv.unit || UM.nowId(); sv.found = sv.found || {};
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(sv)); } catch (e) {} };

/* ---------- looks ---------- */
const COURSE = [
  { n: 'The Old Graveyard', d: 'Open graves, a windmill and grumpy pumpkins.', sky: ['#1c1838', '#0c0b1c'], a: '#3c7a4b', b: '#357044', edge: '#8b90a8', top: '#aeb3c9', side: '#50556e', glow: '#b9c6ff', pit: ['#120c0c', '#4b3323'] },
  { n: 'Lava Castle', d: 'Swinging blades, secret doors and hot lava.', sky: ['#36131b', '#12060c'], a: '#6d5561', b: '#645058', edge: '#4a3a44', top: '#8d7683', side: '#33262f', glow: '#ff9a52', pit: ['#ff7a1f', '#7c1d10'] },
  { n: 'The Frozen Cave', d: 'Slippery ice, snow and portals. The hardest one.', sky: ['#12304a', '#07131f'], a: '#a7cbdc', b: '#9dc2d4', edge: '#5f8fae', top: '#d9f0fa', side: '#3f6c89', glow: '#a9ecff', pit: ['#0f4d73', '#0a2c46'] }
];
const BALLS = [['moon', 'Moon Ball', 0], ['pumpkin', 'Pumpkin', 9], ['eye', 'Eyeball', 15], ['slime', 'Slime', 20], ['skull', 'Skull', 25], ['disco', 'Disco Ball', 30], ['fire', 'Fireball', 35], ['ice', 'Ice Ball', 35], ['planet', 'Planet', 40], ['gold', 'Solid Gold', 60]];
const TRAIL = { moon: '#dfe6ff', pumpkin: '#ff9a3c', eye: '#ff6b7a', slime: '#8ef06a', skull: '#ffffff', disco: '#ff7bf0', fire: '#ff7a1f', ice: '#8fe6ff', planet: '#c79bff', gold: '#ffd24d' };
function drawBall(c, k, x, y, r, sp) {
  c.save(); c.translate(x, y); const g = c.createRadialGradient(-r * .35, -r * .4, r * .1, 0, 0, r * 1.05), F = { moon: ['#fff', '#b9c0dc'], pumpkin: ['#ffb24d', '#c4570e'], eye: ['#fff', '#d9d3cf'], slime: ['#c9ff9a', '#3f9a35'], skull: ['#fff', '#c8c3b4'], disco: ['#ffd7fb', '#7b5bd1'], fire: ['#fff1a8', '#e2370c'], ice: ['#fff', '#5fbbe6'], planet: ['#ffd9a0', '#8652c9'], gold: ['#fff6c4', '#c98a10'] }[k];
  g.addColorStop(0, F[0]); g.addColorStop(1, F[1]); c.fillStyle = g; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill(); c.save(); c.clip(); c.rotate(sp || 0); c.lineWidth = r * .12;
  if (k === 'moon') { c.fillStyle = 'rgba(120,130,170,.4)';[[.3, .2, .24], [-.35, .35, .17], [-.1, -.45, .14]].forEach(q => { c.beginPath(); c.arc(q[0] * r, q[1] * r, q[2] * r, 0, TAU); c.fill(); }); }
  if (k === 'pumpkin') { c.strokeStyle = 'rgba(120,45,5,.55)';[-.5, 0, .5].forEach(q => { c.beginPath(); c.ellipse(q * r, 0, r * .28, r, 0, 0, TAU); c.stroke(); }); c.fillStyle = '#ffe46b';[[-.35], [.35]].forEach(q => { c.beginPath(); c.moveTo((q[0] - .18) * r, 0); c.lineTo((q[0] + .18) * r, 0); c.lineTo(q[0] * r, -.32 * r); c.fill(); }); }
  if (k === 'eye') { c.fillStyle = '#3fa564'; c.beginPath(); c.arc(0, 0, r * .52, 0, TAU); c.fill(); c.fillStyle = '#111'; c.beginPath(); c.arc(0, 0, r * .27, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(-r * .15, -r * .17, r * .1, 0, TAU); c.fill(); }
  if (k === 'slime') { c.fillStyle = 'rgba(255,255,255,.5)';[[-.3, -.2, .16], [.3, .3, .2], [.25, -.4, .1]].forEach(q => { c.beginPath(); c.arc(q[0] * r, q[1] * r, q[2] * r, 0, TAU); c.fill(); }); }
  if (k === 'skull') { c.fillStyle = '#26222b';[[-.34, -.1, .24], [.34, -.1, .24]].forEach(q => { c.beginPath(); c.arc(q[0] * r, q[1] * r, q[2] * r, 0, TAU); c.fill(); }); c.fillRect(-.08 * r, .22 * r, .16 * r, .16 * r); c.fillRect(-.4 * r, .55 * r, .8 * r, .08 * r); }
  if (k === 'disco') { for (let i = -3; i < 4; i++) for (let j = -3; j < 4; j++) { c.fillStyle = ['#fff', '#8ff', '#f8f', '#ff9', '#a9f'][(i * 3 + j * 5 + 40) % 5]; c.fillRect((i * .3 - .12) * r, (j * .3 - .12) * r, r * .23, r * .23); } }
  if (k === 'fire') { c.fillStyle = 'rgba(255,240,150,.8)'; c.beginPath(); c.arc(-r * .1, r * .1, r * .4, 0, TAU); c.fill(); }
  if (k === 'ice') { c.strokeStyle = '#fff'; for (let i = 0; i < 3; i++) { c.rotate(TAU / 6); c.beginPath(); c.moveTo(-r * .8, 0); c.lineTo(r * .8, 0); c.stroke(); } }
  if (k === 'planet') { c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = r * .2;[-.5, 0, .45].forEach(q => { c.beginPath(); c.moveTo(-r, q * r); c.lineTo(r, (q + .12) * r); c.stroke(); }); }
  if (k === 'gold') { c.fillStyle = '#8a5a00'; c.font = '900 ' + r * 1.2 + 'px Georgia'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('★', 0, r * .06); }
  c.restore(); c.strokeStyle = 'rgba(10,8,20,.6)'; c.lineWidth = Math.max(1, r * .1); c.beginPath(); c.arc(0, 0, r, 0, TAU); c.stroke(); c.restore();
}

/* ---------- sound ---------- */
let ac = null, snd = sv.snd !== 0;
function tone(f, d, type, v, at, to) { if (!snd) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + (at || 0); o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d); g.gain.setValueAtTime(v || .12, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + d + .02); } catch (e) {} }
const FX = { hit: p => { tone(180 + p * 120, .09, 'triangle', .2); tone(900, .03, 'square', .03); }, wall: v => tone(320 + Math.min(v, 700) * .3, .05, 'triangle', cl(v / 4000, .02, .13)), pop: () => tone(280, .16, 'square', .06, 0, 760), gate: () => { tone(300, .25, 'sine', .12, 0, 1200); }, gem: () => { tone(988, .08, 'sine', .1); tone(1319, .16, 'sine', .1, .07); }, pit: () => tone(260, .5, 'sawtooth', .07, 0, 60), sink: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, .16, 'triangle', .12, i * .09)), ok: () => { tone(660, .1, 'sine', .11); tone(880, .16, 'sine', .11, .09); }, no: () => tone(210, .22, 'triangle', .11) };

/* ---------- the game ---------- */
const cv = $('#cv'), X = cv.getContext('2d'); let G = null, bg = null, last = 0;
const POW = {
  eye: ['Owl Eyes', 'See the whole path of your next 2 shots.', '<circle cx="8" cy="12" r="5"/><circle cx="17" cy="12" r="5"/><circle cx="8" cy="12" r="1.500"/><circle cx="17" cy="12" r="1.500"/>'],
  magnet: ['Magnet Hole', 'The hole pulls your ball in for 2 shots.', '<path d="M5 4v8a7 7 0 0 0 14 0V4h-4v8a3 3 0 0 1-6 0V4z"/>'],
  ghost: ['Ghost Ball', 'Your next shot goes through walls and blades.', '<path d="M5 21V10a7 7 0 0 1 14 0v11l-3-2-2 2-2-2-2 2-2-2z"/><circle cx="9.500" cy="10" r="1"/><circle cx="14.500" cy="10" r="1"/>'],
  slow: ['Slow Time', 'Moving things go very slowly for 2 shots.', '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>'],
  extra: ['Two More Shots', 'You get 4 shots this time.', '<circle cx="12" cy="12" r="9"/><path d="M12 7v10M7 12h10"/>']
};
const ids = () => { const m = UM.menu().find(x => x.id === sv.unit); return m ? m.u : [UM.nowId()]; };
const P = () => G.pl[G.who], H = () => GC.HOLES[G.c * 5 + G.h];
function start(c, two) {
  const mk = () => ({ s: [], gems: 0, right: 0, tries: 0 });
  G = { c, h: 0, two, who: 0, pl: two ? [mk(), mk()] : [mk()], n: 0, t: 0, q: null, st: 'ask', b: null, parts: [], fog: Array.from({ length: 9 }, () => [rf(0, W), rf(0, HH), rf(90, 190), rf(6, 16)]), shake: 0 };
  $('#ov').hidden = true; hole();
}
function hole() {
  const h = H(); G.b = { x: h.tee[0], y: h.tee[1], vx: 0, vy: 0, spin: 0 }; G.back = [h.tee[0], h.tee[1]]; G.shots = 0; G.used = 0; G.pow = null; G.powN = 0; G.got = [0, 0, 0]; G.trail = []; G.parts = []; G.aim = null; G.key = { a: Math.atan2(h.cup[1] - h.tee[1], h.cup[0] - h.tee[0]), p: .5, on: false }; G.sink = 0; bg = paint(h);
  hud(); shout((G.two ? 'Player ' + (G.who + 1) + '<br>' : '') + '<span style="font-size:.5em">Hole ' + (G.h + 1) + '</span><br>' + h.n, 1500); ask();
}
function hud() {
  const h = H(), p = P(), tot = p.s.reduce((a, b) => a + b, 0);
  $('#hHole').textContent = (G.two ? 'Player ' + (G.who + 1) + ' · ' : '') + 'Hole ' + (G.h + 1) + ' of 5 · Par ' + h.par; let d = ''; for (let i = 0; i < Math.max(2, G.shots); i++) d += '<i class="' + (i < G.shots ? '' : 'off') + '"></i>';
  $('#hShots').innerHTML = 'Shots ' + d; $('#hScore').textContent = 'This hole ' + G.used + ' · Total ' + (tot + G.used); $('#hGems').textContent = '◆ ' + sv.gems; $('#hGems').style.color = '#8fe6ff';
  const w = $('#hPow'); w.hidden = !G.pow; if (G.pow) w.textContent = POW[G.pow][0] + ' × ' + G.powN;
}
let shT = 0; function shout(t, ms) { const s = $('#shout'); s.hidden = true; void s.offsetWidth; s.innerHTML = t; s.hidden = false; clearTimeout(shT); shT = setTimeout(() => { s.hidden = true; }, ms || 1200); }
function tip(t) { const e = $('#tip'); e.hidden = !t; e.textContent = t || ''; }

/* ---------- math: every set of shots needs a right answer ---------- */
function ask(same) {
  G.st = 'ask'; tip(''); if (!same) { G.q = UM.next(ids(), G.n, Math.min(3, Math.floor(G.n / 8))); G.miss = 0; }
  const q = G.q, box = $('#ask'), sk = (UM.unit(q.unit).skills.find(s => s.id === q.skill) || {}), ch = UM.choices(q, 4);
  $('#stage').classList.add('asking'); box.hidden = false; box.scrollTop = 0;
  box.innerHTML = '<div><div class="unit">' + UM.label(q.unit) + '</div><div class="skill">' + (sk.en || sk.name || sk.n || '') + '</div></div><div class="why">' + (G.miss ? 'Try it again. The choices moved.' : G.used ? 'You need more shots. Answer to get them.' : 'Right on the first try: 2 shots and a power.') + '</div><div class="q' + (q.q.length > 70 ? ' long' : '') + '" aria-live="polite">' + UM.html(q.q) + '</div><div class="ch' + (ch.some(c => c.length > 17) ? ' one' : '') + '"></div><div class="row"><button class="btn" type="button" id="say">Read it to me</button></div><div id="fb"></div>';
  const C = box.querySelector('.ch'); ch.forEach(t => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = UM.html(t); b.dataset.v = t; b.onclick = () => answer(b, t); C.appendChild(b); });
  $('#say').onclick = () => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance((q.q + '. ').replace(/(\d+)\/(\d+)/g, '$1 over $2').replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/−/g, ' minus ')); u.rate = .92; speechSynthesis.speak(u); } catch (e) {} };
}
function wait(b, n, label, fn) { b.disabled = true; let k = n; (function f() { if (!b.isConnected) return; if (k > 0) { b.textContent = 'Read it… ' + k; k--; setTimeout(f, SEC); } else { b.disabled = false; b.textContent = label; b.onclick = fn; b.focus({ preventScroll: true }); } })(); }
function answer(b, t) {
  const q = G.q, ok = UM.same(t, q.a), all = $('#ask').querySelectorAll('.ch button'), fb = $('#fb'), p = P(); all.forEach(x => { x.disabled = true; }); p.tries++; send('answer', ok);
  if (ok) {
    b.className = 'yes'; FX.ok(); p.right++; G.n++; const first = !G.miss; G.shots = first ? 2 : 1; hud(); fb.className = 'fb ok'; fb.innerHTML = '<b>' + pick(['Yes!', 'Right!', 'You got it!', 'Nice!']) + '</b> ' + (first ? 'You get 2 shots and a power.' : 'You get 1 shot.');
    setTimeout(first ? powers : play, TEST ? 30 : 900); return;
  }
  b.className = 'no'; FX.no(); G.miss++; const w = q.why[t] ? q.why[t][0] : ''; fb.className = 'fb no'; const go = document.createElement('button'); go.className = 'btn go'; go.type = 'button'; go.id = 'again';
  if (G.miss < 2) { fb.innerHTML = '<b>Not that one.</b> ' + UM.html(w) + '<p><b>Hint:</b> ' + UM.html(q.h) + '</p>'; fb.appendChild(go); wait(go, 5, 'Try again', () => ask(true)); }
  else { fb.innerHTML = '<b>Let’s look at it.</b><p>' + UM.html(q.e) + '</p><p>Now try a new one like it.</p>'; fb.appendChild(go); wait(go, 8, 'New problem', () => { G.q = UM.again(q); G.miss = 1; ask(true); }); }
  go.style.marginTop = '8px'; fb.scrollIntoView({ block: 'nearest' });
}
function powers() {
  const h = H(), can = Object.keys(POW).filter(k => k !== 'slow' || h.slide || h.spin).sort(() => Math.random() - .5).slice(0, 3), box = $('#ask');
  box.innerHTML = '<div class="skill">Pick a power</div><div class="why">First try! Choose one.</div><div class="g3 pw" style="grid-template-columns:1fr"></div>'; const g = box.querySelector('.pw');
  can.forEach(k => { const b = document.createElement('button'); b.type = 'button'; b.dataset.p = k; b.style.minHeight = '96px'; b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="#ffcf5a" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">' + POW[k][2] + '</svg><b>' + POW[k][0] + '</b><span>' + POW[k][1] + '</span>'; b.onclick = () => { if (k === 'extra') G.shots = 4; else { G.pow = k; G.powN = k === 'ghost' ? 1 : 2; } FX.gem(); play(); }; g.appendChild(b); });
}
function play() { $('#ask').hidden = true; $('#stage').classList.remove('asking'); G.st = 'aim'; hud(); tip(G.used || G.h ? '' : 'Drag back from the ball, aim, and let go.'); cv.focus({ preventScroll: true }); }

/* ---------- aiming and hitting ---------- */
function at(e) { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * HH / r.height]; }
cv.addEventListener('pointerdown', e => { if (!G || G.st !== 'aim') return; e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (x) {} const p = at(e); G.aim = { x0: p[0], y0: p[1], x: p[0], y: p[1] }; G.key.on = false; });
cv.addEventListener('pointermove', e => { if (!G || !G.aim) return; const p = at(e); G.aim.x = p[0]; G.aim.y = p[1]; });
const drop = e => { if (!G || !G.aim) return; const s = shot(); G.aim = null; if (s && e.type === 'pointerup') hit(s.a, s.p); };
cv.addEventListener('pointerup', drop); cv.addEventListener('pointercancel', drop);
addEventListener('keydown', e => {
  if (!G || G.st !== 'aim' || !$('#ov').hidden) return; const k = G.key, s = e.shiftKey ? .01 : .045;
  if (e.key === 'ArrowLeft') k.a -= s; else if (e.key === 'ArrowRight') k.a += s; else if (e.key === 'ArrowUp') k.p = Math.min(1, k.p + .04); else if (e.key === 'ArrowDown') k.p = Math.max(.08, k.p - .04); else if (e.key === ' ' && k.on) { e.preventDefault(); if (!e.repeat) hit(k.a, k.p); return; } else return;
  e.preventDefault(); k.on = true;
});
function shot() { if (G.aim) { const x = G.aim.x0 - G.aim.x, y = G.aim.y0 - G.aim.y, l = hyp(x, y); return l < 16 ? null : { a: Math.atan2(y, x), p: cl((l - 10) / 220, .05, 1) }; } return G.key.on ? { a: G.key.a, p: G.key.p } : null; }
function hit(a, p) {
  if (G.st !== 'aim' || G.shots < 1) return; tip(''); const b = G.b; G.back = [b.x, b.y]; b.vx = Math.cos(a) * p * 900; b.vy = Math.sin(a) * p * 900; b.gate = (H().gates || []).some(g => g.some(e => hyp(b.x - e[0], b.y - e[1]) < 24)); G.shots--; G.used++; G.st = 'roll'; G.rt = 0; G.key.on = false; G.trail = []; FX.hit(p); dust(b.x, b.y, 8, '#fff'); hud();
}
function dust(x, y, n, col) { if (RM) return; for (let i = 0; i < n; i++) { const a = rf(0, TAU), s = rf(30, 170); G.parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, l: rf(.25, .6), m: .6, c: col, r: rf(2, 4.500) }); } }
function rolled(end) {
  const b = G.b, h = H(); b.vx = b.vy = 0;
  if (G.pow && end !== 'cup' && --G.powN <= 0) G.pow = null;
  if (end === 'cup') return sunk();
  if (end === 'pit' || end === 'out') { if (end === 'pit') { FX.pit(); dust(b.x, b.y, 22, COURSE[h.w].pit[0]); shout(['Fell in!', 'Too hot!', 'Splash!'][h.w], 900); } G.st = 'fall'; setTimeout(() => { if (!G) return; b.x = G.back[0]; b.y = G.back[1]; next(); }, TEST ? 20 : 750); return; }
  next();
}
function next() { if (G.used >= 12 && !G.pow) { G.pow = 'magnet'; G.powN = 9; } hud(); if (G.shots > 0) { G.st = 'aim'; G.key.a = Math.atan2(H().cup[1] - G.b.y, H().cup[0] - G.b.x); } else ask(); }
function sunk() {
  G.st = 'sunk'; G.sink = 1; const h = H(), p = P(), d = G.used - h.par; FX.sink(); for (let i = 0; i < 3; i++) dust(h.cup[0], h.cup[1], 16, pick(['#ffcf5a', '#7be38f', '#8fe6ff', '#ff7bf0'])); p.s.push(G.used); if (G.used === 1) { sv.gems += 5; sv.aces = (sv.aces || 0) + 1; } keep(); hud();
  shout(G.used === 1 ? 'Hole in one!<br><span style="font-size:.4em">+5 gems</span>' : d < 0 ? 'Under par!' : d === 0 ? 'Par!' : pick(['In the hole!', 'Got it!']), 1700); setTimeout(after, TEST ? 40 : 1900);
}
function after() { if (!G) return; if (G.two && G.who === 0) { G.who = 1; return hole(); } G.who = 0; if (++G.h < 5) return hole(); done(); }
function stars(c, n) { const par = GC.HOLES.slice(c * 5, c * 5 + 5).reduce((a, h) => a + h.par, 0); return n <= par + 1 ? 3 : n <= par + 7 ? 2 : 1; }
function done() {
  const c = G.c, tot = G.pl.map(p => p.s.reduce((a, b) => a + b, 0)), hs = GC.HOLES.slice(c * 5, c * 5 + 5), p = G.pl[0], st = stars(c, tot[0]), old = sv.best[c]; tot.forEach(n => { if (!sv.best[c] || n < sv.best[c]) sv.best[c] = n; }); keep();
  send('round', { level: COURSE[c].n, score: tot[0], details: p.right + ' of ' + p.tries + ' right' });
  $('#card').innerHTML = '<h1>' + (G.two ? (tot[0] === tot[1] ? 'It’s a tie!' : 'Player ' + (tot[0] < tot[1] ? 1 : 2) + ' wins!') : 'Course <b>finished</b>') + '</h1><p style="font-size:34px;color:var(--gold);margin:0" aria-label="' + st + ' of 3 stars">' + (G.two ? '' : '★★★☆☆☆'.slice(3 - st, 6 - st)) + '</p><table><tr><th>Hole</th>' + hs.map((h, i) => '<th>' + (i + 1) + '</th>').join('') + '<th>Total</th></tr><tr><td>Par</td>' + hs.map(h => '<td>' + h.par + '</td>').join('') + '<td>' + hs.reduce((a, h) => a + h.par, 0) + '</td></tr>' + G.pl.map((q, i) => '<tr><td>' + (G.two ? 'Player ' + (i + 1) : 'You') + '</td>' + q.s.map(n => '<td>' + n + '</td>').join('') + '<td>' + tot[i] + '</td></tr>').join('') + '</table><p>' + (G.two ? '' : (old && tot[0] < old ? '<b>New best score!</b> ' : 'Best score: ' + sv.best[c] + '. ') + 'Fewer shots is better. ') + 'Math: ' + G.pl.map(q => q.right + ' right in ' + q.tries + (q.tries === 1 ? ' try' : ' tries')).join(' and ') + '.</p><div class="row"><button class="btn go" id="nx" type="button">' + (c < 2 ? 'Next course: ' + COURSE[c + 1].n : 'Play this course again') + '</button><button class="btn" id="ag" type="button">Play again</button><button class="btn" id="mn" type="button">Courses and balls</button></div>';
  const two = G.two; G = null; $('#ov').hidden = false; tip(''); $('#nx').onclick = () => start(c < 2 ? c + 1 : c, two); $('#ag').onclick = () => start(c, two); $('#mn').onclick = menu;
}

/* ---------- menu, shop, help ---------- */
let two = false;
function menu() {
  if (G && G.st === 'roll') return; const c = $('#card'), M = UM.menu(); $('#ov').hidden = false;
  c.innerHTML = '<h1>Nightfall <b>Golf</b></h1><p>The course only opens after dark. Answer a problem to get shots. Then pull back, aim, and sink the ball in as few shots as you can.</p><div class="row"><label for="un" style="font-weight:800">Which math?</label><select id="un">' + M.map(m => '<option value="' + m.id + '"' + (m.id === sv.unit ? ' selected' : '') + '>' + m.en + (m.now ? ' (now)' : '') + '</option>').join('') + '</select><button class="btn" type="button" id="tw">' + (two ? '2 players: take turns' : '1 player') + '</button>' + (G ? '<button class="btn go" type="button" id="bk">Back to my hole</button>' : '') + '</div><h2>Pick a course</h2><div class="g3" id="co"></div><h2>Your balls <span style="color:#8fe6ff;font-size:19px">◆ ' + sv.gems + ' gems</span></h2><div class="shop" id="sh"></div><div class="foot">© 2026 Alexis Tesnar. All rights reserved.</div>';
  $('#un').onchange = e => { sv.unit = e.target.value; keep(); if (G) { G.n = 0; if (G.st === 'ask') ask(); } }; $('#tw').onclick = () => { two = !two; $('#tw').textContent = two ? '2 players: take turns' : '1 player'; }; if (G) $('#bk').onclick = () => { $('#ov').hidden = true; };
  COURSE.forEach((k, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'tile'; b.dataset.c = i; const m = document.createElement('canvas'); m.width = 448; m.height = 256; const g = m.getContext('2d'); g.scale(.4, .4); const h = GC.HOLES[[3, 7, 14][i]]; g.drawImage(paint(h), 0, 0, W, HH); movers(g, h, 1.1); b.appendChild(m); b.insertAdjacentHTML('beforeend', '<b>' + k.n + '</b><span>' + k.d + '</span><span class="st">' + (sv.best[i] ? '★★★☆☆☆'.slice(3 - stars(i, sv.best[i]), 6 - stars(i, sv.best[i])) + ' Best ' + sv.best[i] : '5 holes') + '</span>'); b.onclick = () => start(i, two); $('#co').appendChild(b); });
  shop();
}
function shop() {
  const s = $('#sh'); s.innerHTML = ''; BALLS.forEach(b => { const d = document.createElement('button'); d.type = 'button'; const own = sv.own[b[0]]; d.className = 'ball' + (sv.ball === b[0] ? ' on' : ''); const m = document.createElement('canvas'); m.width = m.height = 128; const g = m.getContext('2d'); drawBall(g, b[0], 64, 64, 46, .3); d.appendChild(m); d.insertAdjacentHTML('beforeend', b[1] + '<span>' + (sv.ball === b[0] ? 'Using it' : own ? 'Tap to use' : '◆ ' + b[2]) + '</span>'); d.disabled = !own && sv.gems < b[2]; d.style.opacity = d.disabled ? .55 : 1; d.onclick = () => { if (!own) { sv.gems -= b[2]; sv.own[b[0]] = 1; FX.gem(); } sv.ball = b[0]; keep(); if (G) hud(); const h = $('#card h2 span'); if (h) h.textContent = '◆ ' + sv.gems + ' gems'; shop(); }; s.appendChild(d); });
}
function how() { $('#ov').hidden = false; $('#card').innerHTML = '<h1>How to <b>play</b></h1><div class="g3">' + [['1. Answer', 'Right on the first try gives you 2 shots and a power. Take your time. Everything waits for you.'], ['2. Aim', 'Touch the screen, pull back, and let go. A longer pull is a harder hit. Pull back only a little to cancel.'], ['3. Sink it', 'Fewer shots is better. Par is a good score for the hole. Hit it too hard and it jumps over the hole.'], ['4. Watch out', 'Mud and snow are slow. Ice is slippery. Arrows push you. If you fall in, you go back.'], ['5. Gems', 'Roll over the blue gems. Use them to get new balls.'], ['6. Keys', 'Left and right turn. Up and down change power. The space bar hits.']].map(x => '<div class="tile" style="padding:12px 0"><b>' + x[0] + '</b><span>' + x[1] + '</span></div>').join('') + '</div><div class="row" style="margin-top:14px"><button class="btn go" type="button" id="ok">OK</button></div>'; $('#ok').onclick = () => { if (G) $('#ov').hidden = true; else menu(); }; }
$('#bMenu').onclick = menu; $('#bHow').onclick = how; const sb = $('#bSound'), sl = () => { sb.textContent = snd ? 'Sound on' : 'Sound off'; }; sb.onclick = () => { snd = !snd; sv.snd = snd ? 1 : 0; keep(); sl(); if (snd) FX.ok(); }; sl();

/* ---------- drawing ---------- */
const trace = (c, p) => { c.beginPath(); p.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.closePath(); };
function rng(s) { return () => (s = (s * 16807) % 2147483647) / 2147483647; }
function paint(h) {
  const o = document.createElement('canvas'), K = COURSE[h.w], r = rng(h.tee[0] * 7 + h.cup[1] * 13 + 5); o.width = W * 1.500; o.height = HH * 1.500; const c = o.getContext('2d'); c.scale(1.500, 1.500);
  const g = c.createRadialGradient(W / 2, HH / 2, 80, W / 2, HH / 2, 760); g.addColorStop(0, K.sky[0]); g.addColorStop(1, K.sky[1]); c.fillStyle = g; c.fillRect(0, 0, W, HH);
  const free = (x, y, m) => ![[-m, -m], [m, -m], [m, m], [-m, m], [0, 0], [0, -m], [0, m], [m, 0], [-m, 0]].some(d => GC.inPoly(h.floor, x + d[0], y + d[1]));
  for (let i = 0; i < 160; i++) { const x = r() * W, y = r() * HH, k = r(); if (!free(x, y, 34)) continue; c.save(); c.translate(x, y); c.globalAlpha = .9; const s = .7 + r() * .5; c.scale(s, s);
    if (h.w === 0) { if (k < .34) { c.fillStyle = '#4a4f69'; c.beginPath(); c.moveTo(-11, 16); c.lineTo(-11, -6); c.arc(0, -6, 11, Math.PI, 0); c.lineTo(11, 16); c.fill(); c.strokeStyle = '#2b2e44'; c.lineWidth = 2; c.beginPath(); c.moveTo(-6, -6); c.lineTo(6, -6); c.moveTo(-6, 0); c.lineTo(6, 0); c.moveTo(-4, 6); c.lineTo(4, 6); c.stroke(); } else if (k < .5) { c.strokeStyle = '#2a2238'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 20); c.lineTo(0, -8); c.lineTo(-13, -22); c.moveTo(0, -4); c.lineTo(14, -18); c.moveTo(0, 4); c.lineTo(-10, -4); c.stroke(); } else { c.strokeStyle = '#2d3f4a'; c.lineWidth = 2; c.beginPath(); c.moveTo(-5, 5); c.lineTo(-7, -4); c.moveTo(0, 5); c.lineTo(0, -7); c.moveTo(5, 5); c.lineTo(8, -3); c.stroke(); } }
    else if (h.w === 1) { if (k < .4) { c.fillStyle = 'rgba(255,110,30,.5)'; c.shadowColor = '#ff6a1a'; c.shadowBlur = 16; c.beginPath(); c.ellipse(0, 0, 14 + k * 22, 6 + k * 9, k * 3, 0, TAU); c.fill(); } else { c.fillStyle = '#2a1118'; c.beginPath(); c.moveTo(-14, 10); c.lineTo(-7, -9); c.lineTo(5, -12); c.lineTo(15, 9); c.fill(); } }
    else { if (k < .4) { const G2 = c.createLinearGradient(0, -24, 0, 12); G2.addColorStop(0, '#b9f3ff'); G2.addColorStop(1, '#2c6f92'); c.fillStyle = G2;[[-9, -10, 6], [0, -25, 8], [10, -13, 6]].forEach(q => { c.beginPath(); c.moveTo(q[0] - q[2], 12); c.lineTo(q[0], q[1]); c.lineTo(q[0] + q[2], 12); c.fill(); }); } else { c.fillStyle = 'rgba(190,230,245,.13)'; c.beginPath(); c.arc(0, 0, 5 + k * 9, 0, TAU); c.fill(); } } c.restore(); }
  // outer wall, then the floor
  c.save(); c.translate(0, 9); trace(c, h.floor); c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = 34; c.lineJoin = 'round'; c.stroke(); c.restore();
  trace(c, h.floor); c.strokeStyle = K.side; c.lineWidth = 30; c.lineJoin = 'round'; c.stroke(); c.strokeStyle = K.edge; c.lineWidth = 22; c.stroke(); c.strokeStyle = K.top; c.lineWidth = 6; c.stroke();
  c.save(); trace(c, h.floor); c.fillStyle = K.a; c.fill(); c.clip(); c.fillStyle = K.b;
  if (h.w === 1) { c.strokeStyle = 'rgba(30,15,22,.28)'; c.lineWidth = 2; for (let y = 60, n = 0; y < 600; y += 40, n++) for (let x = 40 - (n % 2) * 40; x < W; x += 80) c.strokeRect(x, y, 80, 40); } else for (let x = -HH; x < W; x += 92) { c.beginPath(); c.moveTo(x, HH); c.lineTo(x + 46, HH); c.lineTo(x + 46 + 220, 0); c.lineTo(x + 220, 0); c.fill(); }
  for (let i = 0; i < 260; i++) { c.fillStyle = r() < .5 ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.07)'; c.fillRect(r() * W, r() * HH, 2 + r() * 5, 2); }
  (h.fast || []).forEach(p => { trace(c, p); const q = c.createLinearGradient(p[0][0], p[0][1], p[2][0], p[2][1]); q.addColorStop(0, '#d8f7ff'); q.addColorStop(.5, '#8ed4ee'); q.addColorStop(1, '#c8f0ff'); c.fillStyle = q; c.fill(); c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 2; for (let i = 0; i < 26; i++) { const x = p[0][0] + r() * (p[2][0] - p[0][0]), y = p[0][1] + r() * (p[2][1] - p[0][1]); c.beginPath(); c.moveTo(x, y); c.lineTo(x + 16 + r() * 22, y - 12 - r() * 12); c.stroke(); } });
  (h.slow || []).forEach(s => { c.fillStyle = h.w === 2 ? '#f6fcff' : '#5b4632'; c.beginPath(); for (let a = 0; a <= 20; a++) { const R = s[2] * (.93 + .1 * Math.sin(a * 2.1)); c.lineTo(s[0] + Math.cos(a / 20 * TAU) * R, s[1] + Math.sin(a / 20 * TAU) * R); } c.fill(); for (let i = 0; i < 16; i++) { c.fillStyle = h.w === 2 ? 'rgba(120,170,200,.35)' : 'rgba(30,18,8,.35)'; const a = r() * TAU, d = r() * s[2] * .75; c.beginPath(); c.arc(s[0] + Math.cos(a) * d, s[1] + Math.sin(a) * d, 2 + r() * 5, 0, TAU); c.fill(); } });
  (h.push || []).forEach(z => { trace(c, z.p); c.fillStyle = 'rgba(255,170,60,.26)'; c.fill(); });
  c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 16; c.shadowOffsetY = 8; c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 12; trace(c, h.floor); c.stroke(); c.restore();
  (h.blocks || []).forEach(p => { c.save(); c.translate(0, 9); trace(c, p); c.fillStyle = 'rgba(0,0,0,.4)'; c.fill(); c.restore(); trace(c, p); c.fillStyle = K.edge; c.fill(); c.lineJoin = 'round'; c.strokeStyle = K.side; c.lineWidth = 6; c.stroke(); c.strokeStyle = K.top; c.lineWidth = 2.500; c.stroke(); });
  // tee and cup
  c.fillStyle = 'rgba(255,255,255,.22)'; c.beginPath(); c.arc(h.tee[0], h.tee[1], 19, 0, TAU); c.fill(); const u = h.cup; c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.arc(u[0], u[1], 25, 0, TAU); c.fill(); c.fillStyle = '#07060d'; c.beginPath(); c.arc(u[0], u[1], GC.CUP, 0, TAU); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 3; c.stroke();
  return o;
}
function movers(c, h, t) {
  const K = COURSE[h.w];
  (h.pits || []).forEach((p, n) => { const x = p[0][0], y = p[0][1], w = p[2][0] - x, q = p[2][1] - y; c.save(); trace(c, p); c.fillStyle = K.pit[0]; c.fill(); c.clip();
    if (h.w === 1) { for (let i = 0; i < 7; i++) { c.fillStyle = i % 2 ? '#ffc23d' : '#d83a10'; c.beginPath(); c.ellipse(x + w * ((i * .37 + t * .05 + n * .2) % 1), y + q * ((i * .53 + Math.sin(t * .7 + i) * .06 + 1) % 1), 20, 9, i, 0, TAU); c.fill(); } } else if (h.w === 2) { c.strokeStyle = 'rgba(170,230,255,.45)'; c.lineWidth = 3; for (let i = 0; i < 5; i++) { c.beginPath(); for (let k = 0; k <= 8; k++) c.lineTo(x + w * k / 8, y + q * (i + .5) / 5 + Math.sin(k + t * 1.600 + i) * 4); c.stroke(); } } else { c.fillStyle = 'rgba(0,0,0,.6)'; c.fillRect(x + 9, y + 12, w - 18, q - 18); }
    c.restore(); trace(c, p); c.strokeStyle = K.pit[1]; c.lineWidth = 6; c.lineJoin = 'round'; c.stroke(); });
  (h.push || []).forEach(z => { const x = (z.p[0][0] + z.p[2][0]) / 2, y = (z.p[0][1] + z.p[2][1]) / 2; c.save(); trace(c, z.p); c.clip(); c.translate(x, y); c.rotate(z.a); c.strokeStyle = 'rgba(255,215,110,.85)'; c.lineWidth = 7; c.lineCap = 'round'; const o = (t * 60) % 46; for (let i = -5; i < 5; i++) for (const j of [-34, 34]) { c.beginPath(); c.moveTo(i * 46 + o - 9, j - 13); c.lineTo(i * 46 + o + 6, j); c.lineTo(i * 46 + o - 9, j + 13); c.stroke(); } c.restore(); });
  (h.gates || []).forEach(g => g.forEach((e, k) => { for (let i = 3; i > 0; i--) { c.strokeStyle = ['#c79bff', '#8fe6ff', '#fff'][i - 1]; c.lineWidth = 4; c.beginPath(); c.ellipse(e[0], e[1], 8 * i, 8 * i, 0, t * 2 * (k ? -1 : 1) + i, t * 2 * (k ? -1 : 1) + i + 4.600); c.stroke(); } }));
  (h.pops || []).forEach(p => { c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.arc(p[0], p[1] + 7, p[2], 0, TAU); c.fill(); if (h.w === 0) drawBall(c, 'pumpkin', p[0], p[1], p[2], 0); else drawBall(c, h.w === 1 ? 'fire' : 'ice', p[0], p[1], p[2], h.w === 1 ? 0 : t * .4); });
  (h.slide || []).forEach(s => { const p = GC.slideAt(s, t), x = p[0] - s.w / 2, y = p[1] - s.h / 2; c.fillStyle = 'rgba(0,0,0,.4)'; c.fillRect(x + 2, y + 9, s.w, s.h); c.fillStyle = ['#6b4527', '#4a4550', '#e9f8ff'][h.w]; c.strokeStyle = ['#2f1c0e', '#17131b', '#6fa9c8'][h.w]; c.lineWidth = 4; c.beginPath(); if (h.w === 0) { const q = s.h > s.w; const a = q ? [[.25, 0], [.75, 0], [1, .3], [.8, 1], [.2, 1], [0, .3]] : [[0, 0], [1, 0], [1, 1], [0, 1]]; a.forEach((v, i) => i ? c.lineTo(x + v[0] * s.w, y + v[1] * s.h) : c.moveTo(x + v[0] * s.w, y + v[1] * s.h)); c.closePath(); } else c.rect(x, y, s.w, s.h); c.fill(); c.stroke(); if (h.w === 0) { c.strokeStyle = '#c9a15a'; c.lineWidth = 4; c.beginPath(); c.moveTo(p[0] - 7, y + s.h * .5); c.lineTo(p[0] - 7, y + s.h * .85); c.moveTo(p[0] + 7, y + s.h * .5); c.lineTo(p[0] + 7, y + s.h * .85); c.stroke(); drawBall(c, 'skull', p[0], y + s.h * .28, 9, 0); } if (h.w === 1) { c.fillStyle = '#c9c4d2'; for (let i = 12; i < s.h; i += 22) { c.beginPath(); c.arc(p[0], y + i, 5, 0, TAU); c.fill(); } } if (h.w === 2) { c.fillStyle = 'rgba(120,180,210,.5)'; c.fillRect(x + 6, y + s.h * .6, s.w - 12, 6); } });
  (h.spin || []).forEach(s => { c.save(); c.translate(s.x, s.y); for (let k = 0; k < s.n; k++) { c.save(); c.rotate(s.s * t + k * TAU / s.n); c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(0, 4, s.r, 14); c.fillStyle = ['#8a6238', '#cfd3de', '#bdf0ff'][h.w]; c.strokeStyle = ['#3a2410', '#41434f', '#4d9ab9'][h.w]; c.lineWidth = 3; c.beginPath(); if (h.w === 1) { c.moveTo(0, -7); c.lineTo(s.r - 16, -8); c.lineTo(s.r, 0); c.lineTo(s.r - 16, 8); c.lineTo(0, 7); } else c.rect(0, -7, s.r, 14); c.closePath(); c.fill(); c.stroke(); if (h.w === 0) { c.fillStyle = 'rgba(240,235,215,.85)'; c.fillRect(s.r * .35, -7, s.r * .6, 14); c.strokeRect(s.r * .35, -7, s.r * .6, 14); } c.restore(); } c.fillStyle = '#2a2333'; c.beginPath(); c.arc(0, 0, 13, 0, TAU); c.fill(); c.fillStyle = K.glow; c.beginPath(); c.arc(0, 0, 6, 0, TAU); c.fill(); c.restore(); });
}
function draw() {
  const h = H(), K = COURSE[h.w], b = G.b, t = G.t; X.setTransform(cv.width / W, 0, 0, cv.height / HH, 0, 0); X.save(); if (G.shake > 0 && !RM) X.translate(rf(-1, 1) * G.shake, rf(-1, 1) * G.shake); X.drawImage(bg, 0, 0, W, HH); movers(X, h, t);
  h.gems.forEach((g, i) => { if (G.got[i]) return; const y = g[1] + Math.sin(t * 3 + i) * 3; X.fillStyle = 'rgba(0,0,0,.3)'; X.beginPath(); X.ellipse(g[0], g[1] + 14, 9, 4, 0, 0, TAU); X.fill(); X.fillStyle = '#58d6ff'; X.strokeStyle = '#0c3a57'; X.lineWidth = 2; X.beginPath(); X.moveTo(g[0], y - 12); X.lineTo(g[0] + 10, y - 2); X.lineTo(g[0], y + 12); X.lineTo(g[0] - 10, y - 2); X.closePath(); X.fill(); X.stroke(); X.fillStyle = 'rgba(255,255,255,.75)'; X.beginPath(); X.moveTo(g[0] - 1, y - 9); X.lineTo(g[0] - 1, y - 2); X.lineTo(g[0] - 7, y - 2); X.fill(); });
  // flag
  const u = h.cup, far = hyp(b.x - u[0], b.y - u[1]) > 70; X.globalAlpha = far ? 1 : .35; X.strokeStyle = '#e8e8f4'; X.lineWidth = 4; X.beginPath(); X.moveTo(u[0], u[1]); X.lineTo(u[0], u[1] - 62); X.stroke(); X.fillStyle = '#ff5964'; X.beginPath(); X.moveTo(u[0] + 2, u[1] - 62); X.quadraticCurveTo(u[0] + 20, u[1] - 62 + Math.sin(t * 4) * 5, u[0] + 38, u[1] - 50); X.lineTo(u[0] + 2, u[1] - 38); X.fill(); X.globalAlpha = 1;
  if (G.pow === 'magnet') { X.strokeStyle = 'rgba(143,230,255,.55)'; X.lineWidth = 3; for (let i = 0; i < 3; i++) { X.beginPath(); X.arc(u[0], u[1], 24 + ((i * 36 - t * 40) % 108 + 108) % 108, 0, TAU); X.stroke(); } }
  // aim
  const s = G.st === 'aim' ? shot() : null;
  if (s) { const e = G.pow === 'eye', r = GC.shoot(h, b.x, b.y, s.a, s.p, t, { magnet: G.pow === 'magnet', ghost: G.pow === 'ghost' }, e ? 1500 : 72); X.fillStyle = e ? '#ffe28a' : '#fff'; r.path.forEach((q, i) => { if (i % (e ? 3 : 2)) return; X.globalAlpha = e ? .85 : Math.max(.15, 1 - i / 13); X.beginPath(); X.arc(q[0], q[1], e ? 3 : 4, 0, TAU); X.fill(); }); X.globalAlpha = 1;
    X.save(); X.translate(b.x, b.y); X.rotate(s.a); X.fillStyle = s.p > .8 ? '#ff6b5a' : s.p > .5 ? '#ffcf5a' : '#7be38f'; const L = 26 + s.p * 74; X.beginPath(); X.moveTo(-18, 0); X.lineTo(-18 - L * .9, -9); X.lineTo(-18 - L * .9, 9); X.fill(); X.restore(); }
  else if (G.st === 'aim') { X.strokeStyle = 'rgba(255,255,255,' + (.45 + .35 * Math.sin(t * 5)) + ')'; X.lineWidth = 3; X.beginPath(); X.arc(b.x, b.y, 20, 0, TAU); X.stroke(); }
  G.trail.forEach((q, i) => { X.globalAlpha = i / G.trail.length * .5; X.fillStyle = TRAIL[sv.ball]; X.beginPath(); X.arc(q[0], q[1], 8 * i / G.trail.length, 0, TAU); X.fill(); }); X.globalAlpha = 1;
  if (G.st !== 'fall') { const z = G.sink ? Math.max(0, G.sink) : 1; if (z > 0) { X.fillStyle = 'rgba(0,0,0,.4)'; X.beginPath(); X.ellipse(b.x + 2, b.y + 6, 10 * z, 7 * z, 0, 0, TAU); X.fill(); X.globalAlpha = G.pow === 'ghost' ? .6 : 1; drawBall(X, G.two && G.who ? (sv.ball === 'slime' ? 'gold' : 'slime') : sv.ball, b.x, b.y, 11 * z, b.spin); X.globalAlpha = 1; } }
  G.parts.forEach(p => { X.globalAlpha = Math.max(0, p.l / p.m); X.fillStyle = p.c; X.beginPath(); X.arc(p.x, p.y, p.r, 0, TAU); X.fill(); }); X.globalAlpha = 1;
  if (!RM) G.fog.forEach(f => { const g = X.createRadialGradient(f[0], f[1], 0, f[0], f[1], f[2]); g.addColorStop(0, ['rgba(190,200,255,.09)', 'rgba(255,130,60,.06)', 'rgba(210,245,255,.09)'][h.w]); g.addColorStop(1, 'rgba(0,0,0,0)'); X.fillStyle = g; X.fillRect(f[0] - f[2], f[1] - f[2], f[2] * 2, f[2] * 2); });
  const v = X.createRadialGradient(W / 2, HH / 2, 330, W / 2, HH / 2, 720); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(4,3,14,.55)'); X.fillStyle = v; X.fillRect(0, 0, W, HH); X.restore();
}
let acc = 0;
function tick(dt) {
  const h = H(), b = G.b, rate = G.pow === 'slow' ? .3 : 1; G.shake = Math.max(0, G.shake - dt * 22);
  if (G.st === 'roll') { acc += dt; let end = ''; while (acc >= 1 / 240 && !end) { acc -= 1 / 240; end = GC.step(h, b, G.t, 1 / 240, { magnet: G.pow === 'magnet', ghost: G.pow === 'ghost' }, (w, x, y, v) => { FX[w === 'wall' ? 'wall' : w](v); if (w === 'pop') G.shake = 5; if (v > 200) dust(x, y, 5, COURSE[h.w].glow); }); G.t += rate / 240; G.rt += 1 / 240; h.gems.forEach((g, i) => { if (!G.got[i] && hyp(b.x - g[0], b.y - g[1]) < 25) { G.got[i] = 1; sv.gems++; P().gems++; keep(); FX.gem(); dust(g[0], g[1], 12, '#58d6ff'); hud(); } }); if (G.rt > 16 && !end) end = 'stop'; }
    b.spin += hyp(b.vx, b.vy) * dt * .06; G.trail.push([b.x, b.y]); if (G.trail.length > 22) G.trail.shift(); if (end) rolled(end); }
  else { acc = 0; G.t += dt * rate; if (G.trail.length) G.trail.shift(); if (G.sink) G.sink = Math.max(.001, G.sink - dt * 3); }
  if (!G) return; G.parts.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= .96; p.vy *= .96; p.l -= dt; }); G.parts = G.parts.filter(p => p.l > 0); G.fog.forEach(f => { f[0] += f[3] * dt; if (f[0] - f[2] > W) f[0] = -f[2]; });
}
function size() { const r = cv.getBoundingClientRect(), k = Math.min(2, devicePixelRatio || 1); cv.width = Math.max(480, Math.round(r.width * k)); cv.height = Math.round(cv.width * HH / W); }
addEventListener('resize', size); size();
function frame(n) { const dt = Math.min(.05, (n - last) / 1000 || 0); last = n; if (G && $('#ov').hidden) { tick(dt); if (G) draw(); } requestAnimationFrame(frame); }
requestAnimationFrame(frame); menu();
if (TEST) window.__GOLF = { get G() { return G; }, H, start, hit, tick, sv, POW, hole };
})();
