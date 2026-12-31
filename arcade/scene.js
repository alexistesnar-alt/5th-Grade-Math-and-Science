/* Arcade battles: the fight at the top of the smaller games. (c) 2026 Alexis Tesnar. All rights reserved.
   Right answer: the fox knight smashes the monster. Tap the fight right after to keep hitting it. Three in a row = fury. Every 8th monster is a boss.
   Wrong answer: the monster hits back. Coins buy real weapons. They are saved on this device and work in every game that uses this file.
   Needs order-of-the-fox-art.js.   ArcadeScene.mount(host, theme) -> {start, stop, right(streak), wrong, end(good)}     ArcadeScene.shop(host) */
(function () {
  'use strict';
  var A = window.FoxArt, W = 880, H = 210, GY = 178, HX = 250, TAU = Math.PI * 2;
  var RM = false; try { RM = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { }
  var sv = {}; try { sv = JSON.parse(localStorage.getItem('math5-arcade-pal') || '{}') || {}; } catch (e) { }
  sv.coins = sv.coins || 0; sv.arms = sv.arms || { sword: 1 }; sv.arm = sv.arm || 'sword'; sv.smashed = sv.smashed || 0;
  function keep() { try { localStorage.setItem('math5-arcade-pal', JSON.stringify(sv)); } catch (e) { } }
  function rf(a, b) { return a + Math.random() * (b - a); } function pick(l) { return l[Math.floor(Math.random() * l.length)]; } function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }

  /* name, coins, damage, seconds for one swing */
  var ARMS = [['sword', 'Sword', 0, 1, .3], ['daggers', 'Twin Daggers', 30, 1, .18], ['axe', 'Battle Axe', 60, 2, .42], ['spear', 'Spear', 90, 2, .32], ['flail', 'Spiked Flail', 130, 2, .4], ['hammer', 'War Hammer', 180, 3, .5], ['flame', 'Flame Sword', 250, 3, .3]];
  function arm() { for (var i = 0; i < ARMS.length; i++) if (ARMS[i][0] === sv.arm) return ARMS[i]; return ARMS[0]; }
  var BLOOD = { r: ['#a50f1b', '#7d0812', '#c81c2a'], b: ['#e9e2d0', '#8d1018', '#cfc5aa'], g: ['#58c95f', '#2f8f43', '#9bf08a'] };
  /* kind, size, blood */
  var FOES = [['goblin', 27, 'r'], ['bones', 27, 'b'], ['bat', 25, 'r'], ['slime', 30, 'g'], ['spider', 28, 'r'], ['bomber', 27, 'r'], ['ogre', 30, 'r']], BOSS = [['ogre', 40, 'r', 'Grimgut'], ['dragon', 38, 'r', 'Cinderwing'], ['bones', 40, 'b', 'The Bone King'], ['spider', 40, 'r', 'The Widow']];
  /* sky top, sky bottom, far shapes, ground, ground line, what stands far away */
  var THEMES = {
    box: ['#241c30', '#5a3a34', '#1c1622', '#4a372c', '#7a5a41', 'crate'], race: ['#12142e', '#3b2a5c', '#191a38', '#2c2e48', '#55598a', 'tower'], candy: ['#2c1030', '#7a2450', '#260c26', '#4c1f3a', '#8f3f68', 'tree'], isle: ['#0f2636', '#2c6a78', '#0d2230', '#57492f', '#8f7a4a', 'ship'],
    desert: ['#331a1c', '#b0552a', '#2a1416', '#6b4327', '#a0703c', 'cactus'], moon: ['#0a0b1e', '#2a2350', '#15142c', '#3a3a55', '#6b6c92', 'tower'], sea: ['#08202e', '#1f5a6e', '#0a1c28', '#2f4450', '#5b8494', 'ship'], pizza: ['#1a1026', '#5c1f2c', '#150c1c', '#40242a', '#7a4648', 'tower']
  };

  /* ---------- sounds ---------- */
  var AC = null, NZ = null, OUT = null; function on() { try { return localStorage.getItem('math5-arcade:sound') !== 'off' && localStorage.getItem('fq_sound') !== 'off'; } catch (e) { return true; } }
  function ac() { if (!on()) return null; try { if (!AC) { AC = new (window.AudioContext || window.webkitAudioContext)(); var hp = AC.createBiquadFilter(), lm = AC.createDynamicsCompressor(); hp.type = 'highpass'; hp.frequency.value = 95; lm.threshold.value = -12; lm.ratio.value = 8; OUT = AC.createGain(); OUT.gain.value = .4; OUT.connect(hp); hp.connect(lm); lm.connect(AC.destination); NZ = AC.createBuffer(1, AC.sampleRate, AC.sampleRate); var d = NZ.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } if (AC.state === 'suspended') AC.resume(); } catch (e) { AC = null; } return AC; }
  function tone(ty, f, dt, du, g, to) { var C = ac(); if (!C) return; var t = C.currentTime + dt, o = C.createOscillator(), a = C.createGain(); o.type = ty; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + du); a.gain.setValueAtTime(.0001, t); a.gain.exponentialRampToValueAtTime(g, t + .01); a.gain.exponentialRampToValueAtTime(.0001, t + du); o.connect(a); a.connect(OUT); o.start(t); o.stop(t + du + .03); }
  function hiss(dt, du, g, ty, f, to) { var C = ac(); if (!C) return; var t = C.currentTime + dt, s = C.createBufferSource(), q = C.createBiquadFilter(), a = C.createGain(); s.buffer = NZ; q.type = ty; q.frequency.setValueAtTime(f, t); if (to) q.frequency.exponentialRampToValueAtTime(to, t + du); a.gain.setValueAtTime(g, t); a.gain.exponentialRampToValueAtTime(.0001, t + du); s.connect(q); q.connect(a); a.connect(OUT); s.start(t, Math.random() * .5); s.stop(t + du); }
  var FX = {
    swing: function () { hiss(0, .13, .3, 'bandpass', 900, 3200); }, cut: function () { hiss(0, .07, .45, 'highpass', 2600); tone('triangle', 240, 0, .1, .28, 120); }, splat: function () { hiss(0, .18, .5, 'lowpass', 1300, 200); tone('triangle', 200, 0, .16, .4, 95); hiss(.03, .12, .3, 'bandpass', 900, 300); }, crack: function () { hiss(0, .05, .4, 'highpass', 3000); tone('triangle', 900, 0, .06, .2, 380); hiss(.03, .16, .3, 'bandpass', 1600, 500); },
    hurt: function () { hiss(0, .08, .45, 'bandpass', 900, 400); tone('triangle', 300, .02, .26, .32, 130); }, coin: function () { tone('triangle', 1175, .16, .06, .12); tone('triangle', 1568, .21, .12, .12); }, fury: function () { [523, 659, 784, 1047].forEach(function (f, i) { tone('triangle', f, i * .05, .13, .15); }); },
    roar: function () { tone('triangle', 250, 0, .9, .4, 115); tone('sine', 190, .04, .9, .3, 105); for (var i = 0; i < 4; i++) hiss(i * .15, .24, .38 - .05 * i, 'bandpass', 760 - i * 90, 300); }, win: function () { [392, 523, 659, 784, 1047].forEach(function (f, i) { tone('triangle', f, i * .1, .26, .2); }); }, sad: function () { [330, 262, 196].forEach(function (f, i) { tone('triangle', f, i * .2, .32, .2); }); }, no: function () { tone('triangle', 200, 0, .16, .2, 140); }
  };

  /* ---------- one fight ---------- */
  function mount(host, theme) {
    var th = THEMES[theme] || THEMES.box, cv = document.createElement('canvas'); cv.width = W * 1.5; cv.height = H * 1.5; cv.className = 'pal-scene'; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'A fox knight fights monsters. Right answers smash them.');
    cv.style.cssText = 'display:block;width:100%;height:auto;border-radius:14px;margin:0 0 12px;border:2px solid rgba(255,255,255,.2);touch-action:manipulation;cursor:pointer'; host.appendChild(cv);
    var c = cv.getContext('2d'), gore = document.createElement('canvas'), Y = gore.getContext('2d'); gore.width = W; gore.height = H;
    var S = { t: 0, run: false, streak: 0, got: 0, down: 0, parts: [], words: [], shake: 0, stop: 0, open: 0, q: 0, done: 0, red: 0, n: 0 }, last = 0, raf = 0, far = [], i;
    var P = { x: HX, y: GY - 6, t: 0, face: 1, atk: null, roll: 0, down: 0, hurt: 0, squash: 0 }, F = null;
    for (i = 0; i < 15; i++) far.push([i * 64 + rf(-18, 18), rf(.6, 1.25), Math.random()]);
    function foe() { var b = S.n > 0 && S.n % 8 === 7, k = b ? BOSS[Math.floor(S.n / 8) % BOSS.length] : pick(FOES), hp = b ? 8 : k[0] === 'ogre' ? 4 : 2 + (S.n > 10 ? 1 : 0); F = { k: k[0], r: k[1], bl: k[2], name: k[3], boss: b ? 1 : 0, x: W + 70, y: GY - 6, hp: hp, max: hp, st: 'move', mt: 0, t: rf(0, 9), sp: 100, face: -1, vx: 0, z: k[0] === 'bat' ? 26 : 0, hit: 0, to: HX + (b ? 158 : 118), hue: 0 }; if (b) { FX.roar(); word(W - 170, 96, k[3] + '!', '#ff6a5a', 36, 1.5); } }
    function word(x, y, t, col, z, l) { S.words.push({ x: x, y: y, t: t, c: col || '#ffcf5a', z: z || 24, l: l || .9 }); }
    function splat(x, big) { var B = BLOOD[F.bl], n = big ? 34 : 12, i; for (i = 0; i < n; i++) { var d = Math.pow(Math.random(), 1.6) * (big ? 170 : 90), r = (big ? 12 : 8) * (1 - d / 200) * rf(.4, 1.2); Y.globalAlpha = .85; Y.fillStyle = pick(B); Y.beginPath(); Y.ellipse(x + d - 16, GY + rf(-9, 26), Math.max(1.5, r * 1.7), Math.max(1, r * .55), 0, 0, TAU); Y.fill(); }
      for (i = 0; i < (big ? 30 : 9); i++) { var a = rf(-1.3, .35), s = rf(120, big ? 560 : 330); S.parts.push({ x: x, y: GY - 6 - F.r * 1.3 - (F.z || 0), vx: Math.cos(a) * s, vy: Math.sin(a) * s, l: rf(.6, 1.2), c: pick(B), r: rf(3, big ? 8 : 5), b: F.bl === 'b' || i % 5 === 0 && big, a: rf(0, 6), s: rf(-14, 14) }); } }
    function swing() { var w = arm(); P.atk = { k: w[0], t: 0, dur: w[4] + .06, at: .1, ang: 0, dir: S.sd = -(S.sd || 1), arc: 1.5, reach: 104, w: w }; S.landed = false; FX.swing(); }
    function land() {
      S.landed = true; if (!F || F.st === 'dead' || F.x > F.to + 70) return; var w = P.atk.w, d = w[3] + (S.streak >= 3 ? 1 : 0); F.hp -= d; F.hit = .12; F.vx = F.boss ? 60 : 170; S.shake = 7; S.stop = .05; splat(F.x, F.hp <= 0); word(F.x + rf(-20, 20), F.y - F.r * 3 - (F.z || 0), String(d * 10), '#fff', 26);
      if (F.hp <= 0) { var n = F.boss ? 12 : 2 + Math.min(4, Math.floor(S.streak / 3)); (F.bl === 'b' ? FX.crack : FX.splat)(); FX.coin(); S.shake = F.boss ? 20 : 12; S.stop = F.boss ? .14 : .08; sv.coins += n; sv.smashed++; keep(); word(F.x, F.y - F.r * 3 - 30, '+' + n + ' coins', '#ffd34d', 22, 1.2); word(F.x + 30, F.y - 60, F.boss ? 'BOSS SMASHED!' : pick(['SMASHED!', 'SPLAT!', 'CRUNCH!', 'WHACK!', 'DESTROYED!']), '#ff6a5a', F.boss ? 40 : 30, 1.1); F = null; S.n++; S.wait = .7; S.open = 0; S.q = 0; } else FX.cut();
    }
    cv.addEventListener('pointerdown', function () { if (S.open > 0 && F && (!P.atk || S.landed)) { swing(); S.open = Math.max(S.open, .5); } });
    function back() {
      var g = c.createLinearGradient(0, 0, 0, GY); g.addColorStop(0, th[0]); g.addColorStop(1, th[1]); c.fillStyle = g; c.fillRect(0, 0, W, H); c.fillStyle = 'rgba(255,244,214,.9)'; c.beginPath(); c.arc(742, 44, 21, 0, TAU); c.fill(); c.fillStyle = th[2];
      far.forEach(function (f) { var x = f[0], s = f[1] * 46; c.save(); c.translate(x, GY); if (th[5] === 'tower') { c.fillRect(-13, -s * 1.5, 26, s * 1.5); c.fillRect(-17, -s * 1.5, 8, -8); c.fillRect(-4, -s * 1.5, 8, -8); c.fillRect(9, -s * 1.5, 8, -8); } else if (th[5] === 'cactus') { c.fillRect(-6, -s, 12, s); c.fillRect(-20, -s * .7, 8, s * .35); c.fillRect(-20, -s * .4, 20, 8); c.fillRect(12, -s * .8, 8, s * .35); c.fillRect(0, -s * .5, 20, 8); } else if (th[5] === 'ship') { c.beginPath(); c.moveTo(-34, -14); c.lineTo(34, -14); c.lineTo(22, 4); c.lineTo(-22, 4); c.fill(); c.fillRect(-2, -s * 1.3, 4, s * 1.3); if (f[2] > .4) { c.beginPath(); c.moveTo(3, -s * 1.25); c.lineTo(24, -s * .6); c.lineTo(3, -s * .45); c.fill(); } } else if (th[5] === 'crate') { c.fillRect(-20, -s * .8, 40, s * .8); if (f[2] > .5) c.fillRect(-10, -s * 1.3, 30, s * .6); } else { c.fillRect(-4, -s, 8, s); c.lineWidth = 5; c.strokeStyle = th[2]; c.beginPath(); c.moveTo(0, -s * .6); c.lineTo(-18, -s * 1.1); c.moveTo(0, -s * .75); c.lineTo(17, -s * 1.3); c.stroke(); } c.restore(); });
      c.fillStyle = th[3]; c.fillRect(0, GY - 14, W, H - GY + 14); c.fillStyle = th[4]; c.fillRect(0, GY - 14, W, 3); c.globalAlpha = .35; for (i = 0; i < 14; i++) c.fillRect((i * 67) % W, GY - 2 + (i % 4) * 8, 30, 3); c.globalAlpha = 1;
    }
    function draw() {
      c.setTransform(1.5, 0, 0, 1.5, 0, 0); c.save(); if (S.shake > 0 && !RM) c.translate(rf(-1, 1) * S.shake, rf(-1, 1) * S.shake * .6); back(); c.drawImage(gore, 0, 0); var old = A.cx; A.use(c); var ob = { t: S.t, k: sv.arm, fury: S.streak >= 3 && !P.down };
      if (F) { A.monster(F, { t: S.t, stitch: 1 }); if (F.boss) { c.fillStyle = 'rgba(10,6,16,.85)'; c.fillRect(W / 2 - 124, 10, 248, 14); c.fillStyle = '#ff3b4e'; c.fillRect(W / 2 - 122, 12, 244 * cl(F.hp / F.max, 0, 1), 10); } }
      c.save(); if (P.hurt > 0 && Math.sin(S.t * 50) > 0) c.globalAlpha = .55; P.rage = ob.fury; c.translate(P.x, P.y); c.scale(1.25, 1.25); c.translate(-P.x, -P.y); A.hero(P, ob); A.trail(P, ob); c.restore(); A.use(old);
      S.parts.forEach(function (p) { c.globalAlpha = cl(p.l * 2, 0, 1); c.save(); c.translate(p.x, p.y); c.rotate(p.a); c.fillStyle = p.b ? '#efe6d2' : p.c; if (p.b) { c.fillRect(-p.r * 1.5, -p.r * .3, p.r * 3, p.r * .6); c.beginPath(); c.arc(-p.r * 1.5, 0, p.r * .6, 0, TAU); c.arc(p.r * 1.5, 0, p.r * .6, 0, TAU); c.fill(); } else { c.beginPath(); c.ellipse(0, 0, p.r * 1.3, p.r * .8, 0, 0, TAU); c.fill(); } c.restore(); }); c.globalAlpha = 1;
      c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; S.words.forEach(function (w) { c.globalAlpha = Math.min(1, w.l * 2.5); c.font = '900 ' + w.z + 'px Nunito,Inter,sans-serif'; c.lineWidth = 6; c.strokeStyle = '#1b0a10'; var x = cl(w.x, 110, W - 110), y = Math.max(20, w.y); c.strokeText(w.t, x, y); c.fillStyle = w.c; c.fillText(w.t, x, y); }); c.globalAlpha = 1;
      if (S.red > 0) { c.fillStyle = 'rgba(160,0,14,' + S.red * .8 + ')'; c.fillRect(0, 0, W, H); }
      if (S.open > 0 && F && F.x < F.to + 60) { c.font = '900 22px Nunito,Inter,sans-serif'; c.lineWidth = 6; c.strokeStyle = '#1b0a10'; c.strokeText('Tap to hit again!', W / 2, H - 14); c.fillStyle = '#fff'; c.fillText('Tap to hit again!', W / 2, H - 14); }
      c.restore(); c.font = '900 17px Nunito,Inter,sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle'; var ct = sv.coins + ' coins   ' + S.n + ' smashed', cw = c.measureText(ct).width; c.fillStyle = 'rgba(12,8,20,.78)'; c.fillRect(12, 10, cw + 24, 28); c.fillStyle = '#ffd34d'; c.fillText(ct, 24, 25);
      if (S.streak >= 3 && !S.done) { c.font = '900 20px Nunito,Inter,sans-serif'; c.fillStyle = '#ff8a4a'; c.strokeStyle = '#1b0a10'; c.lineWidth = 5; c.strokeText('FURY ×' + S.streak, 14, 56); c.fillText('FURY ×' + S.streak, 14, 56); }
    }
    function step(ts) {
      var dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts; S.shake = Math.max(0, S.shake - dt * 40); if (S.stop > 0) { S.stop -= dt; draw(); if (S.run) raf = requestAnimationFrame(step); return; }
      S.t += dt; S.red = Math.max(0, S.red - dt * 1.6); P.hurt -= dt; if (P.hurt < 0) P.hurt = 0; S.open -= dt; if (S.wait > 0 && (S.wait -= dt) <= 0 && !S.done) foe();
      if (P.down === 1 && !S.done && (S.up -= dt) <= 0) P.down = 0; P.t = 0;
      if (P.atk) { P.atk.t += dt; if (!S.landed && P.atk.t > P.atk.dur * .4) land(); if (P.atk && P.atk.t >= P.atk.dur) { P.atk = null; if (S.q > 0) { S.q--; swing(); } } } P.x += ((P.atk ? HX + 26 : HX) - P.x) * Math.min(1, dt * 14);
      if (F) { F.t += dt; F.mt += dt; F.hit -= dt; F.x += F.vx * dt; F.vx *= Math.exp(-7 * dt);
        if (F.st === 'move') { if (F.x > F.to + 2) F.x -= Math.min(F.x - F.to, (F.x > F.to + 130 ? 420 : 190) * dt); else F.st = 'idle'; if (F.x <= F.to + 60 && S.q > 0 && !P.atk) { S.q--; swing(); } } else if (F.st === 'idle' && F.x > F.to + 6) F.st = 'move';
        else if (F.st === 'wind' && F.mt > .32) { F.st = 'act'; F.mt = 0; F.vx = -330; P.hurt = .8; P.down = 1; S.up = 1.2; S.red = .5; S.shake = 14; FX.hurt(); word(P.x, P.y - 104, pick(['OUCH!', 'HE GOT YOU!', 'BITE!']), '#ff4d5e', 30, 1.1); } else if (F.st === 'act' && F.mt > .35) { F.st = 'move'; F.mt = 0; F.x = Math.max(F.x, F.to - 20); if (F.x < F.to) F.vx = 160; } }
      S.parts = S.parts.filter(function (p) { p.l -= dt; p.vy += 900 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.s * dt; if (p.y > GY + 12) { if (!p.b) { Y.globalAlpha = .85; Y.fillStyle = p.c; Y.beginPath(); Y.ellipse(p.x, p.y, p.r * 1.8, p.r * .6, 0, 0, TAU); Y.fill(); return false; } p.y = GY + 12; p.vy = 0; p.vx *= .7; p.s = 0; } return p.l > 0; });
      S.words = S.words.filter(function (w) { w.y -= 30 * dt; return (w.l -= dt) > 0; }); draw(); if (S.run) raf = requestAnimationFrame(step);
    }
    function go() { if (!S.run) { S.run = true; last = performance.now(); raf = requestAnimationFrame(step); } }
    draw();
    return {
      canvas: cv, state: S,
      start: function () { S.done = 0; S.streak = 0; S.got = 0; S.n = 0; S.q = 0; S.open = 0; S.red = 0; P.down = 0; P.hurt = 0; P.atk = null; S.parts = []; S.words = []; Y.clearRect(0, 0, W, H); S.wait = 0; foe(); go(); },
      stop: function () { S.run = false; cancelAnimationFrame(raf); },
      right: function (streak) { go(); S.streak = streak == null ? S.streak + 1 : streak; S.got++; P.down = 0; P.hurt = 0; if (S.got % 6 === 0) { Y.globalAlpha = 1; Y.globalCompositeOperation = 'destination-out'; Y.fillStyle = 'rgba(0,0,0,.4)'; Y.fillRect(0, 0, W, H); Y.globalCompositeOperation = 'source-over'; } if (S.streak === 3) { FX.fury(); word(P.x, 40, 'FURY!', '#ff8a4a', 36, 1.2); } if (!F) { S.wait = 0; foe(); } S.open = 2; S.q = S.streak >= 6 ? 2 : S.streak >= 3 ? 1 : 0; if (F.x <= F.to + 60) swing(); else { F.x = Math.min(F.x, F.to + 200); S.q++; } },
      wrong: function () { go(); S.streak = 0; S.open = 0; S.q = 0; P.atk = null; if (!F) { S.wait = 0; foe(); } F.x = Math.min(F.x, F.to + 30); F.st = 'wind'; F.mt = 0; },
      end: function (good) { go(); S.done = 1; S.open = 0; S.q = 0; P.atk = null; if (good) { if (F) { splat(F.x, true); F = null; } P.down = 0; S.streak = 0; S.shake = 14; FX.splat(); FX.win(); word(W / 2, 74, S.n + 1 + ' monsters smashed!', '#ffcf5a', 36, 4); sv.coins += 5; keep(); } else { P.down = 1; S.red = .4; FX.sad(); word(W / 2, 74, 'They won this time. Get up and fight!', '#ff8a7a', 30, 4); } }
    };
  }

  function shop(host) {
    var box = document.createElement('div'); box.className = 'pal-shop'; host.appendChild(box);
    if (!document.getElementById('pal-css')) { var s = document.createElement('style'); s.id = 'pal-css'; s.textContent = '.pal-shop{margin:18px 0 0;padding:14px;border-radius:14px;background:#1c1628;color:#fff;text-align:left;font-family:var(--sans,Inter,sans-serif)}.pal-shop h3{margin:0 0 8px;font-size:17px;color:#fff}.pal-shop h3 b{color:#FFC107;margin-left:8px}.pal-row{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px}.pal-row button{background:#2a2238;border:2px solid rgba(255,255,255,.18);border-radius:12px;color:#fff;font-family:inherit;font-weight:700;font-size:13px;line-height:1.25;padding:6px 4px 8px;min-height:104px;cursor:pointer;touch-action:manipulation}.pal-row button.on{border-color:#FFC107;background:#43351a}.pal-row button.no img{opacity:.8}.pal-row img{display:block;margin:0 auto 2px;width:64px;height:64px}.pal-row span{display:block;font-weight:600;color:#cfc8dc;font-size:12.5px}'; document.head.appendChild(s); }
    function draw(msg) {
      box.innerHTML = '<h3>Your weapons<b>' + sv.coins + ' coins</b> <span style="font-weight:500;font-size:14px;opacity:.85">' + (msg || 'Smash monsters to earn coins.') + '</span></h3>'; var row = document.createElement('div'); row.className = 'pal-row';
      ARMS.forEach(function (it) {
        var own = sv.arms[it[0]], b = document.createElement('button'); b.type = 'button'; b.className = sv.arm === it[0] ? 'on' : own ? '' : 'no'; b.innerHTML = '<img alt="" src="' + A.icon(it[0]) + '">' + it[1] + '<span' + (own ? '' : ' style="color:#FFC107"') + '>' + (sv.arm === it[0] ? 'Using it' : own ? 'Tap to use' : it[2] + ' coins') + '</span>';
        b.onclick = function () { if (own) { sv.arm = it[0]; FX.swing(); keep(); draw(); } else if (sv.coins >= it[2]) { sv.coins -= it[2]; sv.arms[it[0]] = 1; sv.arm = it[0]; keep(); FX.win(); draw('New weapon!'); } else { FX.no(); draw('You need ' + (it[2] - sv.coins) + ' more coins.'); } }; row.appendChild(b);
      }); box.appendChild(row);
    }
    draw(); return { refresh: draw };
  }
  window.ArcadeScene = { mount: mount, shop: shop, save: sv };
})();
