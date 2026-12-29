/* Arcade pals: a running cartoon at the top of the smaller games. (c) 2026 Alexis Tesnar. All rights reserved.
   Right answer: your pal jumps, does something silly and earns coins. Wrong answer: your pal trips and a pigeon laughs.
   Coins buy new pals, hats and shoes. They are saved on this device and work in every game that uses this file.
   ArcadeScene.mount(host, theme) -> {start, right(streak), wrong, end(good)}     ArcadeScene.shop(host) */
(function () {
  'use strict';
  var W = 880, H = 132, GY = 106, INK = '#1b1d33';
  var RM = false; try { RM = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { }
  var sv = {}; try { sv = JSON.parse(localStorage.getItem('math5-arcade-pal') || '{}') || {}; } catch (e) { }
  sv.coins = sv.coins || 0; sv.own = sv.own || { frog: 1, none: 1, feet: 1 }; sv.pal = sv.pal || 'frog'; sv.hat = sv.hat || 'none'; sv.ride = sv.ride || 'feet';
  function keep() { try { localStorage.setItem('math5-arcade-pal', JSON.stringify(sv)); } catch (e) { } }
  function rf(a, b) { return a + Math.random() * (b - a); } function pick(l) { return l[Math.floor(Math.random() * l.length)]; }

  var PALS = [['frog', 'Hop the Frog', 'Hop la rana', 0], ['duck', 'Waddles', 'Patas', 30], ['ham', 'Nugget the Hamster', 'Nugget el hámster', 60], ['cat', 'Mochi the Cat', 'Mochi el gato', 90], ['bot', 'Bolt the Robot', 'Bolt el robot', 140], ['taco', 'Señor Taco', 'Señor Taco', 200]];
  var HATS = [['none', 'No hat', 'Sin sombrero', 0], ['party', 'Party hat', 'Gorro de fiesta', 15], ['chef', 'Chef hat', 'Gorro de chef', 25], ['wizard', 'Wizard hat', 'Gorro de mago', 40], ['prop', 'Propeller cap', 'Gorra con hélice', 60], ['pirate', 'Pirate hat', 'Sombrero pirata', 80], ['pan', 'Pancakes', 'Panqueques', 110]];
  var RIDES = [['feet', 'Two feet', 'A pie', 0], ['skate', 'Skateboard', 'Patineta', 50], ['roll', 'Pizza wheel', 'Rueda de pizza', 90], ['rocket', 'Rocket shoes', 'Zapatos cohete', 150]];

  /* one look for each game: sky, hills, ground, and the thing your pal jumps over */
  var THEMES = {
    box: ['#ffe9c7', '#f3cf97', '#c99a63', '#a97b48', 'crate'], race: ['#2b2d63', '#40418a', '#4a4d6e', '#33354f', 'cone'], candy: ['#ffd9ee', '#ffb3da', '#ff8ac2', '#e96aa6', 'gum'], isle: ['#aee8ff', '#6fd0f2', '#f4dca0', '#dcbf78', 'chest'],
    desert: ['#ffd59a', '#f5a962', '#e9c07c', '#cf9f59', 'cactus'], moon: ['#14153a', '#2a2b5e', '#9a9cb8', '#7b7d9c', 'alien'], sea: ['#c6f0ff', '#7ccdf0', '#3d9fd1', '#2b80b0', 'fish'], pizza: ['#fff0c9', '#ffd27d', '#e8b35c', '#c98d3c', 'slice']
  };

  /* ---------- sounds ---------- */
  var AC = null; function on() { try { return localStorage.getItem('math5-arcade:sound') !== 'off'; } catch (e) { return true; } }
  function ac() { if (!on()) return null; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch (e) { AC = null; } return AC; }
  function tone(ty, f, dt, du, g, to, vib) { var A = ac(); if (!A) return; var t = A.currentTime + dt, o = A.createOscillator(), a = A.createGain(); o.type = ty; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + du); if (vib) { var l = A.createOscillator(), m = A.createGain(); l.frequency.value = vib; m.gain.value = f * .1; l.connect(m); m.connect(o.frequency); l.start(t); l.stop(t + du); } a.gain.setValueAtTime(.0001, t); a.gain.exponentialRampToValueAtTime(g, t + .012); a.gain.exponentialRampToValueAtTime(.0001, t + du); o.connect(a); a.connect(A.destination); o.start(t); o.stop(t + du + .03); }
  var FX = {
    boing: function () { tone('triangle', 180, 0, .35, .14, 720, 14); }, coin: function (n) { for (var i = 0; i < Math.min(4, n); i++) { tone('square', 988, .1 + i * .08, .06, .03); tone('square', 1319, .15 + i * .08, .1, .03); } },
    slip: function () { tone('sine', 1100, 0, .5, .12, 160); tone('triangle', 90, .5, .22, .22, 45); }, coo: function () { for (var i = 0; i < 4; i++) tone('square', 520 + (i % 2) * 90, .65 + i * .11, .08, .03); },
    zoom: function () { tone('sawtooth', 160, 0, .4, .05, 800); }, win: function () { [392, 523, 659, 784, 1047].forEach(function (f, i) { tone('square', f, i * .1, .18, .04); }); }, sad: function () { tone('sawtooth', 220, 0, .3, .06, 200); tone('sawtooth', 185, .3, .3, .06, 170); tone('sawtooth', 156, .6, .6, .06, 120, 6); }
  };

  /* ---------- drawing ---------- */
  function mk(c) {
    var D = {
      e: function (x, y, a, b, f, lw) { c.beginPath(); c.ellipse(x, y, a, b, 0, 0, 6.283); c.fillStyle = f; c.fill(); if (lw !== 0) { c.lineWidth = lw || 2.5; c.strokeStyle = INK; c.stroke(); } },
      p: function (f, pts, lw) { c.beginPath(); for (var i = 0; i < pts.length; i += 2) c[i ? 'lineTo' : 'moveTo'](pts[i], pts[i + 1]); c.closePath(); c.fillStyle = f; c.fill(); if (lw !== 0) { c.lineWidth = lw || 2.5; c.lineJoin = 'round'; c.strokeStyle = INK; c.stroke(); } },
      l: function (col, w, pts) { c.beginPath(); c.moveTo(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.lineCap = 'round'; c.lineJoin = 'round'; c.lineWidth = w; c.strokeStyle = col; c.stroke(); },
      eyes: function (x, y, s, mood) { [-1, 1].forEach(function (d) { var X = x + d * s; if (mood === 'dizzy') { D.l(INK, 2.5, [X - 4, y - 4, X + 4, y + 4]); D.l(INK, 2.5, [X + 4, y - 4, X - 4, y + 4]); } else if (mood === 'happy') { c.beginPath(); c.arc(X, y + 2, 4.5, 3.3, 6.12); c.lineWidth = 3; c.strokeStyle = INK; c.stroke(); } else { D.e(X, y, 5, 5.5, '#fff', 2); D.e(X + 1.8, y + .6, 2.4, 2.8, INK, 0); } }); }
    }; return D;
  }
  /* a pal stands with its feet at 0,0 and looks right */
  function pal(c, id, hat, ride, t, mood) {
    var D = mk(c), run = mood === 'run', s = Math.sin(t * 14), top = -46, lift = 0;
    if (ride === 'skate') { D.l('#ff7a59', 6, [-24, -9, 24, -9]); D.e(-15, -4, 4.5, 4.5, '#fff'); D.e(15, -4, 4.5, 4.5, '#fff'); lift = -11; }
    else if (ride === 'roll') { c.save(); c.translate(0, -15); c.rotate(t * 7); D.e(0, 0, 16, 16, '#ffcf5c'); D.e(-5, -4, 3.5, 3.5, '#d9483b', 0); D.e(6, 2, 3.5, 3.5, '#d9483b', 0); D.e(-3, 8, 3, 3, '#d9483b', 0); c.restore(); lift = -30; }
    else if (ride === 'rocket') { [-9, 9].forEach(function (x) { D.p('#ff9d3c', [x - 5, -6, x + 5, -6, x - 9 - rf(0, 7), 4 + rf(0, 5)], 0); D.p('#e2574c', [x - 7, -14, x + 9, -11, x + 9, -5, x - 7, -5]); }); lift = -11; }
    c.save(); c.translate(0, lift);
    if (ride === 'feet') { D.l(INK, 6, [-7, -8, -7 + (run ? s * 9 : 0), 0]); D.l(INK, 6, [7, -8, 7 - (run ? s * 9 : 0), 0]); } else { D.l(INK, 6, [-7, -8, -7, 0]); D.l(INK, 6, [7, -8, 7, 0]); }
    if (id === 'frog') { D.e(0, -24, 21, 18, '#6ecb63'); D.e(2, -18, 13, 10, '#d6f5c4', 0); D.e(-9, -42, 8, 8, '#6ecb63'); D.e(9, -42, 8, 8, '#6ecb63'); D.eyes(1, -42, 8.500, mood); c.beginPath(); c.arc(4, -24, 9, .2, 2.7); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke(); top = -50; }
    else if (id === 'duck') { D.e(-3, -20, 21, 15, '#ffe066'); D.p('#f5c93d', [-22, -24, -34, -32, -20, -13]); D.e(9, -40, 13, 13, '#ffe066'); D.p('#ff9d3c', [19, -42, 34, -38, 19, -34]); D.eyes(11, -43, 5.5, mood); top = -52; }
    else if (id === 'ham') { D.e(0, -23, 22, 20, '#e8a45c'); D.e(5, -18, 13, 12, '#fff1dc', 0); D.e(-11, -42, 6, 6, '#e8a45c'); D.e(11, -42, 6, 6, '#e8a45c'); D.eyes(6, -31, 7, mood); D.e(7, -24, 3, 2.200, '#ff8fa3', 0); D.e(-3, -23, 6, 5, '#ffb7a8', 0); D.e(17, -22, 6, 5, '#ffb7a8', 0); top = -44; }
    else if (id === 'cat') { D.l(INK, 9, [-18, -18, -30, -28 + s * 4, -27, -42]); D.l('#b9b3d9', 5, [-18, -18, -30, -28 + s * 4, -27, -42]); D.e(0, -21, 20, 17, '#b9b3d9'); D.p('#b9b3d9', [-9, -44, -6, -60, 3, -48]); D.p('#b9b3d9', [8, -48, 18, -60, 21, -44]); D.e(6, -39, 16, 13, '#b9b3d9'); D.eyes(8, -41, 6.5, mood); D.e(9, -35, 2.5, 2, '#ff8fa3', 0); D.l(INK, 1.5, [16, -35, 27, -37]); D.l(INK, 1.5, [16, -33, 27, -31]); top = -52; }
    else if (id === 'bot') { D.p('#9fb7cf', [-18, -36, 18, -36, 18, -7, -18, -7]); D.p('#ffd34d', [-8, -26, 8, -26, 8, -16, -8, -16], 2); D.p('#c8d8e8', [-15, -58, 17, -58, 17, -38, -15, -38]); D.l(INK, 3, [1, -58, 1, -66]); D.e(1, -68, 4, 4, Math.sin(t * 8) > 0 ? '#ff5d5d' : '#7be08a'); D.eyes(3, -48, 7, mood); top = -58; }
    else { D.p('#ffcf6b', [-26, -8, -24, -28, -10, -42, 8, -43, 22, -32, 27, -8]); D.p('#7bc95f', [-20, -30, -12, -46, -4, -40, 4, -49, 12, -41, 20, -38, 24, -27, 8, -37, -9, -36]); D.e(0, -42, 4, 3, '#e2574c', 0); D.eyes(4, -24, 8, mood); D.l(INK, 5, [-8, -14, 2, -16, 4, -15, 8, -16, 18, -14]); top = -46; }
    c.translate(id === 'duck' ? 9 : id === 'cat' ? 6 : 1, top);
    if (hat === 'party') { D.p('#ff6fa5', [-10, 4, 0, -22, 10, 4]); D.e(0, -23, 4, 4, '#ffe066'); D.l('#fff', 2, [-6, -4, 5, -7]); }
    else if (hat === 'chef') { D.e(-7, -10, 8, 8, '#fff'); D.e(7, -10, 8, 8, '#fff'); D.e(0, -15, 9, 8, '#fff'); D.p('#fff', [-10, 4, -10, -7, 10, -7, 10, 4]); }
    else if (hat === 'wizard') { D.p('#5b4bc4', [-9, 2, 4, -32, 10, 2]); D.e(0, 3, 17, 4, '#5b4bc4'); D.e(2, -9, 2.5, 2.5, '#ffe066', 0); D.e(-3, -2, 1.8, 1.8, '#ffe066', 0); }
    else if (hat === 'prop') { c.beginPath(); c.arc(0, 4, 11, 3.14, 6.283); c.closePath(); c.fillStyle = '#e2574c'; c.fill(); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke(); D.l(INK, 2.5, [0, -7, 0, -13]); D.e(0, -14, 13 * Math.abs(Math.cos(t * 20)) + 2, 2.5, '#ffe066', 2); }
    else if (hat === 'pirate') { D.p('#2b2d42', [-18, 3, -10, -10, 0, -17, 10, -10, 18, 3, 0, -2]); D.e(0, -8, 3.5, 3.5, '#fff', 0); }
    else if (hat === 'pan') { [0, -6, -12].forEach(function (y) { D.e(0, y, 15, 4.5, '#e6a95c'); }); D.p('#fff3a8', [-4, -17, 4, -17, 4, -13, -4, -13], 2); }
    c.restore();
  }
  function thing(D, k, x, y, t) {
    if (k === 'crate') { D.p('#d8a566', [x - 16, y - 30, x + 16, y - 30, x + 16, y, x - 16, y]); D.l(INK, 2, [x - 16, y - 30, x + 16, y]); D.l(INK, 2, [x + 16, y - 30, x - 16, y]); }
    else if (k === 'cone') { D.p('#ff7a3c', [x - 11, y, x, y - 32, x + 11, y]); D.p('#fff', [x - 7, y - 11, x - 4, y - 19, x + 4, y - 19, x + 7, y - 11], 0); D.l(INK, 4, [x - 15, y, x + 15, y]); }
    else if (k === 'gum') { D.e(x, y - 12, 16, 14, '#8f7bff'); D.e(x - 5, y - 17, 4, 3, '#fff', 0); D.p('#8f7bff', [x - 16, y, x - 16, y - 12, x + 16, y - 12, x + 16, y], 0); D.l(INK, 2.5, [x - 16, y - 12, x - 16, y, x + 16, y, x + 16, y - 12]); }
    else if (k === 'chest') { D.p('#a4682f', [x - 18, y - 16, x + 18, y - 16, x + 18, y, x - 18, y]); D.p('#c4843f', [x - 18, y - 16, x - 13, y - 28, x + 13, y - 28, x + 18, y - 16]); D.p('#ffd34d', [x - 4, y - 20, x + 4, y - 20, x + 4, y - 11, x - 4, y - 11], 2); }
    else if (k === 'cactus') { D.l(INK, 17, [x, y - 6, x, y - 36]); D.l('#5da84f', 12, [x, y - 6, x, y - 36]); D.l(INK, 12, [x, y - 16, x + 15, y - 18, x + 15, y - 30]); D.l('#5da84f', 7, [x, y - 16, x + 15, y - 18, x + 15, y - 30]); D.e(x, y - 42, 5, 4, '#ff6fa5', 2); }
    else if (k === 'alien') { D.e(x, y - 12, 14, 12, '#9ee86a'); D.l(INK, 2.5, [x, y - 24, x, y - 33]); D.e(x, y - 35, 3.500, 3.500, '#ff6fa5', 2); D.e(x, y - 14, 6, 6, '#fff', 2); D.e(x - 2, y - 14, 2.5, 3, INK, 0); }
    else if (k === 'fish') { var q = Math.sin(t * 4) * 4; D.e(x, y - 14 + q, 16, 11, '#ff9d3c'); D.p('#ff9d3c', [x + 14, y - 14 + q, x + 27, y - 24 + q, x + 27, y - 4 + q]); D.e(x - 7, y - 17 + q, 3.5, 3.5, '#fff', 2); D.e(x - 8, y - 17 + q, 1.5, 1.5, INK, 0); }
    else { D.p('#ffcf5c', [x - 17, y - 30, x + 17, y - 30, x, y]); D.l('#c9813a', 7, [x - 17, y - 31, x + 17, y - 31]); D.e(x - 4, y - 21, 4, 4, '#d9483b', 0); D.e(x + 4, y - 14, 3, 3, '#d9483b', 0); }
  }
  function pigeon(D, x, y, t, laugh) { var b = laugh ? Math.abs(Math.sin(t * 18)) * 5 : 0; D.l('#e08a3a', 2.5, [x - 3, y, x - 3, y - 6]); D.l('#e08a3a', 2.5, [x + 4, y, x + 4, y - 6]); D.e(x, y - 14 - b, 14, 10, '#9aa3b8'); D.e(x - 9, y - 26 - b, 7, 7, '#7d88a3'); D.p('#ffb44d', laugh ? [x - 15, y - 29 - b, x - 26, y - 32 - b, x - 15, y - 25 - b, x - 24, y - 19 - b] : [x - 15, y - 28, x - 23, y - 25, x - 15, y - 23], 1.5); D.e(x - 10, y - 27 - b, 2, 2, laugh ? INK : '#fff', 0); }

  function mount(host, theme) {
    var th = THEMES[theme] || THEMES.box, cv = document.createElement('canvas'); cv.width = W; cv.height = H; cv.className = 'pal-scene'; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'Your pal runs along. Right answers earn coins.');
    cv.style.cssText = 'display:block;width:100%;height:auto;border-radius:14px;margin:0 0 12px;border:2px solid rgba(255,255,255,.18)'; host.appendChild(cv);
    var c = cv.getContext('2d'), D = mk(c), S = { x: 0, t: 0, y: 0, vy: 0, mood: 'run', mt: 0, spin: 0, next: 520, parts: [], say: null, streak: 0, bird: 0, run: false, speed: 60, got: 0, zoom: 0 }, last = 0, raf = 0, hills = [], i;
    for (i = 0; i < 9; i++) hills.push([i * 130 + rf(-20, 20), rf(24, 50), rf(70, 120)]);
    function say(a) { S.say = [a, 1.5]; }
    function coins(n) { sv.coins += n; keep(); for (var k = 0; k < n; k++) S.parts.push({ x: 210 + rf(-10, 10), y: GY - 60, vx: rf(-60, 90), vy: rf(-220, -120), t: 0, c: '$' }); }
    function draw() {
      c.fillStyle = th[0]; c.fillRect(0, 0, W, H);
      if (theme === 'race' || theme === 'moon') { c.fillStyle = '#fff'; for (i = 0; i < 26; i++) c.fillRect((i * 137 - S.x * .05 % W + W * 4) % W, (i * 53) % 70, 2, 2); } else { D.e(760, 34, 18, 18, '#fff6c9', 0); }
      hills.forEach(function (h) { var x = ((h[0] - S.x * .25) % 1170 + 1170) % 1170 - 140; c.fillStyle = th[1]; c.beginPath(); c.ellipse(x, GY + 8, h[2], h[1], 0, 3.14, 6.283); c.fill(); });
      c.fillStyle = th[2]; c.fillRect(0, GY, W, H - GY); c.fillStyle = th[3]; for (i = 0; i < 12; i++) c.fillRect(((i * 84 - S.x) % 1008 + 1008) % 1008 - 60, GY + 9 + (i % 3) * 6, 34, 4); c.fillStyle = INK; c.fillRect(0, GY, W, 2.5);
      var ox = 200 + S.next; if (ox < W + 60) thing(D, th[4], ox, GY, S.t);
      if (S.bird > 0) pigeon(D, 330, GY, S.t, S.bird > .4);
      if (S.zoom > 0 && !RM) for (i = 0; i < 7; i++) { c.fillStyle = 'rgba(255,255,255,.6)'; c.fillRect(rf(20, 170), rf(50, GY - 6), rf(20, 60), 2.5); }
      c.fillStyle = 'rgba(0,0,0,.2)'; c.beginPath(); c.ellipse(200, GY + 5, 24 * (1 + S.y / 260), 5, 0, 0, 7); c.fill();
      c.save(); c.translate(200, GY + 2 + S.y); if (S.spin) { c.translate(0, -24); c.rotate(S.spin); c.translate(0, 24); } pal(c, sv.pal, sv.hat, sv.ride, S.t, S.mood); c.restore();
      if (S.mood === 'dizzy') for (i = 0; i < 3; i++) { var a = S.t * 5 + i * 2.1; c.font = '16px sans-serif'; c.fillStyle = '#ffd34d'; c.fillText('★', 200 + Math.cos(a) * 26 - 7, GY - 58 + Math.sin(a) * 6); }
      S.parts.forEach(function (p) { if (p.c === '$') D.e(p.x, p.y, 7 * Math.abs(Math.cos(p.t * 9)) + 1, 7, '#ffd34d', 2); else { c.fillStyle = p.c; c.fillRect(p.x, p.y, 6, 6); } });
      if (S.say) { c.font = '800 17px Nunito,Inter,sans-serif'; var w = c.measureText(S.say[0]).width + 20; c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 2.5; c.beginPath(); if (c.roundRect) c.roundRect(238, 14, w, 30, 11); else c.rect(238, 14, w, 30); c.fill(); c.stroke(); c.fillStyle = INK; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(S.say[0], 248, 30); }
      c.font = '800 16px Inter,sans-serif'; c.textAlign = 'right'; c.textBaseline = 'middle'; c.fillStyle = 'rgba(27,29,51,.75)'; var ct = String(sv.coins), cw = c.measureText(ct).width; c.beginPath(); if (c.roundRect) c.roundRect(W - cw - 52, 10, cw + 42, 28, 14); else c.rect(W - cw - 52, 10, cw + 42, 28); c.fill(); D.e(W - cw - 34, 24, 8, 8, '#ffd34d', 2); c.fillStyle = '#fff'; c.fillText(ct, W - 20, 25);
    }
    function step(ts) {
      var dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts; S.t += dt; S.mt -= dt; S.bird -= dt; S.zoom -= dt; if (S.say && (S.say[1] -= dt) <= 0) S.say = null;
      if (S.mood !== 'run' && S.mt <= 0 && S.y >= 0 && !S.done) { S.mood = 'run'; S.spin = 0; }
      var v = S.mood === 'dizzy' || S.done ? 0 : S.zoom > 0 ? 520 : RM ? 0 : S.speed + Math.min(60, S.streak * 8);
      if (S.leap && S.next < 125) { S.vy = -300; S.y = -1; S.leap = 0; FX.boing(); }
      if (v && !S.leap && S.zoom <= 0 && S.next < 150 && S.y >= 0) v = Math.min(v, Math.max(0, (S.next - 62) * 1.6));     /* waits at the thing until the next answer */
      S.x += v * dt; S.next -= v * dt; if (S.next < -260) S.next = rf(560, 720);
      if (S.y < 0 || S.vy < 0) { S.vy += 850 * dt; S.y += S.vy * dt; if (S.flip) S.spin += dt * 7.4; if (S.y >= 0) { S.y = 0; S.vy = 0; S.spin = 0; S.flip = 0; } }
      if (S.done && S.good && S.y >= 0) { S.vy = -170; S.y = -.1; }
      S.parts = S.parts.filter(function (p) { p.t += dt; p.vy += 520 * dt; p.x += p.vx * dt; p.y += p.vy * dt; return p.t < 1.1; });
      draw(); if (S.run) raf = requestAnimationFrame(step);
    }
    function go() { if (!S.run) { S.run = true; last = performance.now(); raf = requestAnimationFrame(step); } }
    draw();
    return {
      canvas: cv, state: S,
      start: function () { S.done = S.good = 0; S.streak = 0; S.mood = 'run'; S.spin = 0; S.next = 480; S.got = 0; go(); say(pick(['Let’s go! ¡Vamos!', 'I am ready! ¡Listo!', 'Do we have snacks? ¿Hay botana?'])); },
      stop: function () { S.run = false; cancelAnimationFrame(raf); },
      right: function (streak) { go(); S.streak = streak || S.streak + 1; S.got++; var n = 1 + Math.min(3, Math.floor(S.streak / 3)); S.mood = 'happy'; S.mt = 1; S.bird = 0; S.leap = 1; S.zoom = .55; if (S.next > 560) S.next = 400; S.flip = S.streak >= 3; FX.coin(n); if (S.streak >= 6) FX.zoom(); coins(n);
        say(S.got % 10 === 0 ? 'TEN! Bonus coins! ¡Diez!' : S.streak >= 6 ? pick(['I AM A LEGEND! ¡Leyenda!', 'Too fast! ¡Qué rápido!', 'WHEEEEE!']) : pick(['Boing!', 'Yes! ¡Sí!', 'Ta-da!', 'Easy cheesy!', 'Nice! ¡Bien!', 'Woo!', 'Big brain! ¡Cerebrito!'])); if (S.got % 10 === 0) coins(10); },
      wrong: function () { go(); S.streak = 0; S.mood = 'dizzy'; S.mt = 2.6; S.leap = 0; S.zoom = 0; S.y = 0; S.vy = 0; S.spin = -1.45; S.next = 46; S.bird = 2.6; FX.slip(); FX.coo(); say(pick(['Ow. My dignity. ¡Ay!', 'Who put that there? ¿Quién puso eso?', 'I meant to do that.', 'Pigeon, stop laughing! ¡No te rías!', 'Let me nap here. Zzz'])); },
      end: function (good) { go(); S.done = 1; S.good = good; S.mood = good ? 'happy' : 'dizzy'; S.spin = 0; S.zoom = 0; if (good) { FX.win(); for (var k = 0; k < 40; k++) S.parts.push({ x: rf(80, 340), y: rf(-40, 40), vx: rf(-40, 40), vy: rf(-20, 60), t: rf(-.6, .2), c: pick(['#ff6fa5', '#ffd34d', '#7be08a', '#7cc8ff']) }); } else FX.sad(); say(good ? pick(['Dance party! ¡A bailar!', 'We did it! ¡Lo logramos!']) : pick(['Again! Again! ¡Otra vez!', 'I believe in us. ¡Sí se puede!'])); }
    };
  }

  function shop(host) {
    var box = document.createElement('div'); box.className = 'pal-shop'; host.appendChild(box);
    if (!document.getElementById('pal-css')) { var s = document.createElement('style'); s.id = 'pal-css'; s.textContent = '.pal-shop{margin:18px 0 0;padding:14px;border-radius:14px;background:rgba(255,255,255,.07);color:#fff;text-align:left;font-family:var(--sans,Inter,sans-serif)}.pal-shop h3{margin:0 0 8px;font-size:17px;color:#fff}.pal-shop h3 b{color:#FFC107}.pal-row{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:8px;margin:0 0 10px}.pal-row button{background:rgba(0,0,0,.25);border:2px solid rgba(255,255,255,.18);border-radius:12px;color:#fff;font:700 12px/1.2 inherit;font-family:inherit;font-size:12px;padding:6px 4px;min-height:104px;cursor:pointer;touch-action:manipulation}.pal-row button.on{border-color:#FFC107;background:rgba(255,193,7,.16)}.pal-row button.no{opacity:.8}.pal-row canvas{display:block;margin:0 auto;width:72px;height:62px}.pal-row span{display:block;font-weight:500;opacity:.75}'; document.head.appendChild(s); }
    function draw(msg) {
      box.innerHTML = '<h3>Your pal · Tu amigo &nbsp; <b>' + sv.coins + ' coins</b> <span style="font-weight:500;font-size:14px;opacity:.8">' + (msg || 'Right answers earn coins. · Las respuestas correctas ganan monedas.') + '</span></h3>';
      [['pal', PALS], ['hat', HATS], ['ride', RIDES]].forEach(function (g) {
        var row = document.createElement('div'); row.className = 'pal-row';
        g[1].forEach(function (it) {
          var own = sv.own[it[0]], b = document.createElement('button'), cv = document.createElement('canvas'); b.type = 'button'; b.className = sv[g[0]] === it[0] ? 'on' : own ? '' : 'no'; cv.width = 108; cv.height = 93; b.appendChild(cv);
          var x = cv.getContext('2d'); x.scale(.95, .95); x.translate(54, 92); pal(x, g[0] === 'pal' ? it[0] : sv.pal, g[0] === 'hat' ? it[0] : g[0] === 'pal' ? 'none' : sv.hat, g[0] === 'ride' ? it[0] : 'feet', 0, 'look');
          b.insertAdjacentHTML('beforeend', it[1] + '<span>' + it[2] + '</span>' + (own ? '' : '<span style="color:#FFC107;opacity:1">' + it[3] + ' coins</span>'));
          b.onclick = function () { if (own) { sv[g[0]] = it[0]; FX.boing(); keep(); draw(); } else if (sv.coins >= it[3]) { sv.coins -= it[3]; sv.own[it[0]] = 1; sv[g[0]] = it[0]; keep(); FX.win(); draw('New! ¡Nuevo!'); } else { FX.slip(); draw('You need ' + (it[3] - sv.coins) + ' more coins. · Te faltan ' + (it[3] - sv.coins) + '.'); } };
          row.appendChild(b);
        }); box.appendChild(row);
      });
    }
    draw(); return { refresh: draw };
  }
  window.ArcadeScene = { mount: mount, shop: shop, save: sv };
})();
