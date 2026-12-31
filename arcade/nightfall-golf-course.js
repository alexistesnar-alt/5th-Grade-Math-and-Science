/* © 2026 Alexis Tesnar. All rights reserved. Nightfall Golf: the holes and the way the ball moves.
   Used by nightfall-golf.js and by the test robot (_tools/arcade/test_nightfall_golf.js), so it draws nothing.
   floor = the outline of the hole. blocks = walls you bounce off. pits = water, lava or an open grave (the ball goes back).
   slow = mud or snow. fast = ice. push = arrows that shove the ball. pops = bouncy posts. slide / spin = things that move. gates = two linked portals. */
(function (root) {
  'use strict';
  var R = 10, CUP = 17;
  function box(x, y, w, h) { return [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]; }
  var HOLES = [
    /* ---- The Old Graveyard ---- */
    { par: 2, w: 0, n: 'First Steps', floor: box(80, 210, 960, 220), tee: [150, 320], cup: [960, 320], blocks: [box(520, 270, 46, 100)], gems: [[540, 235], [540, 405], [800, 320]] },
    { par: 3, w: 0, n: 'Around the Corner', floor: [[80, 80], [300, 80], [300, 380], [1040, 380], [1040, 570], [80, 570]], tee: [190, 140], cup: [960, 475], blocks: [[[80, 570], [80, 440], [210, 570]]], slow: [[690, 475, 62]], gems: [[190, 400], [480, 420], [830, 540]] },
    { par: 3, w: 0, n: 'Open Graves', floor: box(80, 110, 960, 420), tee: [150, 320], cup: [965, 320], pits: [box(300, 240, 90, 160), box(500, 110, 90, 150), box(500, 380, 90, 150)], slide: [{ w: 34, h: 130, a: [780, 202], b: [780, 438], t: 3.4 }], gems: [[345, 175], [545, 320], [880, 480]] },
    { par: 3, w: 0, n: 'The Windmill', floor: box(80, 110, 960, 420), tee: [150, 320], cup: [950, 180], blocks: [box(560, 110, 34, 160), box(560, 370, 34, 160)], spin: [{ x: 470, y: 320, r: 95, n: 2, s: 1.25 }], pops: [[800, 340, 26]], gems: [[470, 170], [680, 320], [950, 460]] },
    { par: 4, w: 0, n: 'Crypt Run', floor: box(80, 80, 960, 490), tee: [180, 150], cup: [930, 490], blocks: [box(340, 80, 34, 330), box(690, 240, 34, 330)], pops: [[530, 200, 28], [530, 440, 28], [870, 300, 28]], gems: [[355, 490], [530, 320], [707, 160]] },
    /* ---- Lava Castle ---- */
    { par: 3, w: 1, n: 'The Drawbridge', floor: box(80, 90, 960, 460), tee: [170, 440], cup: [940, 200], pits: [box(440, 90, 110, 170), box(440, 380, 110, 170)], slide: [{ w: 30, h: 110, a: [700, 172], b: [700, 468], t: 3 }], gems: [[495, 320], [300, 170], [900, 480]] },
    { par: 3, w: 1, n: 'Secret Doors', floor: box(80, 90, 960, 460), tee: [170, 180], cup: [950, 460], blocks: [box(540, 90, 40, 460)], gates: [[[430, 450], [690, 180]]], pops: [[300, 330, 26], [830, 300, 26]], gems: [[180, 470], [430, 170], [700, 460]] },
    { par: 3, w: 1, n: 'Twin Blades', floor: box(80, 190, 960, 260), tee: [150, 320], cup: [970, 320], pits: [box(540, 190, 70, 65), box(540, 385, 70, 65)], spin: [{ x: 390, y: 320, r: 95, n: 3, s: 1.1 }, { x: 770, y: 320, r: 95, n: 3, s: -1.1 }], gems: [[390, 215], [575, 320], [770, 425]] },
    { par: 3, w: 1, n: 'Hot Feet', floor: [[80, 80], [1040, 80], [1040, 570], [660, 570], [660, 270], [460, 270], [460, 570], [80, 570]], tee: [180, 490], cup: [930, 490], push: [{ p: box(250, 110, 150, 130), a: 0 }, { p: box(850, 260, 150, 110), a: Math.PI / 2 }], pits: [box(520, 80, 80, 60), box(200, 300, 110, 60)], gems: [[180, 160], [560, 215], [760, 490]] },
    { par: 3, w: 1, n: 'The Throne', floor: box(80, 90, 960, 460), tee: [170, 320], cup: [790, 320], blocks: [box(690, 220, 28, 200), box(690, 220, 170, 26), box(690, 394, 170, 26)], pits: [box(330, 90, 90, 140), box(330, 410, 90, 140)], pops: [[540, 320, 30]], gems: [[375, 320], [600, 140], [985, 320]] },
    /* ---- The Frozen Cave ---- */
    { par: 2, w: 2, n: 'Thin Ice', floor: box(80, 130, 960, 380), tee: [150, 420], cup: [960, 220], fast: [box(300, 130, 520, 380)], pits: [box(430, 130, 110, 120), box(620, 390, 110, 120)], gems: [[485, 320], [675, 200], [960, 440]] },
    { par: 3, w: 2, n: 'Snowdrifts', floor: [[80, 80], [1040, 80], [1040, 300], [640, 300], [640, 570], [80, 570]], tee: [180, 480], cup: [950, 190], slow: [[330, 300, 70], [560, 180, 58], [780, 230, 58]], blocks: [box(400, 400, 34, 170), box(210, 80, 34, 180)], slide: [{ w: 100, h: 30, a: [330, 160], b: [560, 330], t: 4 }], gems: [[530, 490], [130, 130], [780, 120]] },
    { par: 4, w: 2, n: 'Mirror Cave', floor: box(80, 80, 960, 490), tee: [170, 160], cup: [940, 160], blocks: [box(400, 80, 34, 490), box(700, 80, 34, 490)], gates: [[[320, 490], [500, 160]], [[620, 490], [800, 490]]], fast: [box(434, 80, 266, 490)], pops: [[560, 330, 26]], gems: [[170, 490], [560, 180], [880, 330]] },
    { par: 3, w: 2, n: 'Avalanche', floor: box(80, 130, 960, 380), tee: [140, 320], cup: [980, 320], slide: [{ w: 60, h: 90, a: [340, 202], b: [340, 438], t: 2.6 }, { w: 60, h: 90, a: [560, 438], b: [560, 202], t: 3.1 }, { w: 60, h: 90, a: [780, 202], b: [780, 438], t: 2.3 }], slow: [[450, 200, 45], [670, 440, 45]], gems: [[340, 320], [560, 320], [780, 320]] },
    { par: 4, w: 2, n: 'The Frost King', floor: box(80, 70, 960, 500), tee: [160, 490], cup: [900, 320], blocks: [box(300, 240, 34, 330), box(560, 70, 34, 300)], spin: [{ x: 440, y: 240, r: 90, n: 2, s: 1.4 }], slide: [{ w: 30, h: 120, a: [740, 157], b: [740, 483], t: 2.8 }], fast: [box(594, 70, 446, 500)], pits: [box(960, 70, 80, 110), box(960, 460, 80, 110)], pops: [[830, 210, 22], [830, 430, 22]], gems: [[160, 130], [577, 470], [1000, 320]] }
  ];
  function inPoly(p, x, y) { var c = false; for (var i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; }
  function segs(p) { return p.map(function (a, i) { var b = p[(i + 1) % p.length]; return [a[0], a[1], b[0], b[1]]; }); }
  function slideAt(s, t) { var k = (1 - Math.cos(2 * Math.PI * t / s.t)) / 2; return [s.a[0] + (s.b[0] - s.a[0]) * k, s.a[1] + (s.b[1] - s.a[1]) * k]; }
  function solid(H) { return H.segs || (H.segs = segs(H.floor).concat.apply(segs(H.floor), (H.blocks || []).map(segs))); }

  /* Moves the ball b {x, y, vx, vy} for dt seconds. t = the hole's clock. o = {magnet, ghost}. on(what, x, y) hears about bounces. */
  function step(H, b, t, dt, o, on) {
    o = o || {}; var sp = Math.hypot(b.vx, b.vy), dec = o.dec || 175, drag = o.drag || 0.32, i;
    (H.slow || []).forEach(function (c) { if (Math.hypot(b.x - c[0], b.y - c[1]) < c[2]) { dec = 620; drag = 1.6; } });
    (H.fast || []).forEach(function (p) { if (inPoly(p, b.x, b.y)) { dec = 50; drag = 0.12; } });
    var pushed = false; (H.push || []).forEach(function (z) { if (inPoly(z.p, b.x, b.y)) { b.vx += Math.cos(z.a) * 560 * dt; b.vy += Math.sin(z.a) * 560 * dt; pushed = true; } });
    sp = Math.hypot(b.vx, b.vy); var dx = H.cup[0] - b.x, dy = H.cup[1] - b.y, d = Math.hypot(dx, dy) || 1;
    if (o.magnet && d < 130 && sp > 5) { b.vx += dx / d * 900 * dt; b.vy += dy / d * 900 * dt; if (sp > 330) { b.vx *= 1 - 2.2 * dt; b.vy *= 1 - 2.2 * dt; } }
    if (!o.noCup && d < CUP && sp < (o.magnet ? 640 : 470)) { b.x = H.cup[0]; b.y = H.cup[1]; b.vx = b.vy = 0; return 'cup'; }
    if (sp > 0) { var n = Math.max(0, sp - (dec + drag * sp) * dt); if (!pushed && n < 7) n = 0; b.vx *= n / sp; b.vy *= n / sp; }
    b.x += b.vx * dt; b.y += b.vy * dt;
    var S = solid(H), hitw = function (nx, ny, pen, e, wx, wy) {
      b.x += nx * pen; b.y += ny * pen; var rx = b.vx - (wx || 0), ry = b.vy - (wy || 0), vn = rx * nx + ry * ny;
      if (vn < 0) { b.vx -= (1 + e) * vn * nx; b.vy -= (1 + e) * vn * ny; if (on && vn < -25) on('wall', b.x, b.y, -vn); }
    };
    var one = function (a, e, wx, wy) {
      var lx = a[2] - a[0], ly = a[3] - a[1], L2 = lx * lx + ly * ly || 1, k = Math.max(0, Math.min(1, ((b.x - a[0]) * lx + (b.y - a[1]) * ly) / L2)), px = b.x - a[0] - lx * k, py = b.y - a[1] - ly * k, q = Math.hypot(px, py);
      if (q < R && q > 0.0001) hitw(px / q, py / q, R - q, e, wx, wy);
    };
    var F = H.floor.length; for (i = 0; i < S.length; i++) if (!(o.ghost && i >= F)) one(S[i], 0.78);
    if (!o.ghost) {
      (H.slide || []).forEach(function (s) {
        var p = slideAt(s, t), q = slideAt(s, t - 0.01), vx = (p[0] - q[0]) / 0.01, vy = (p[1] - q[1]) / 0.01, hx = s.w / 2, hy = s.h / 2, rx = b.x - p[0], ry = b.y - p[1], cx = Math.max(-hx, Math.min(hx, rx)), cy = Math.max(-hy, Math.min(hy, ry)), ex = rx - cx, ey = ry - cy, m = Math.hypot(ex, ey);
        if (m >= R) return;
        if (m > 0.0001) hitw(ex / m, ey / m, R - m, 0.7, vx, vy);
        else { var ox = hx - Math.abs(rx), oy = hy - Math.abs(ry); if (ox < oy) hitw(rx < 0 ? -1 : 1, 0, ox + R, 0.7, vx, vy); else hitw(0, ry < 0 ? -1 : 1, oy + R, 0.7, vx, vy); }
      });
      (H.spin || []).forEach(function (s) {
        for (var k = 0; k < s.n; k++) {
          var A = s.s * t + k * 2 * Math.PI / s.n, ux = Math.cos(A), uy = Math.sin(A), rx = b.x - s.x, ry = b.y - s.y, al = Math.max(0, Math.min(s.r, rx * ux + ry * uy)), ex = rx - ux * al, ey = ry - uy * al, m = Math.hypot(ex, ey);
          if (m < R + 7 && m > 0.0001) hitw(ex / m, ey / m, R + 7 - m, 0.7, -uy * al * s.s, ux * al * s.s);
        }
      });
      (H.pops || []).forEach(function (c) { var x = b.x - c[0], y = b.y - c[1], m = Math.hypot(x, y) || 1; if (m < R + c[2]) { var v = b.vx * x / m + b.vy * y / m; hitw(x / m, y / m, R + c[2] - m, 1.05); if (v < -25) { b.vx += x / m * 70; b.vy += y / m * 70; if (on) on('pop', c[0], c[1], 300); } } });
    }
    sp = Math.hypot(b.vx, b.vy); var top = o.max || 1050; if (sp > top) { b.vx *= top / sp; b.vy *= top / sp; }
    if (!inPoly(H.floor, b.x, b.y)) return 'out';
    for (i = 0; i < (H.pits || []).length; i++) if (inPoly(H.pits[i], b.x, b.y)) return 'pit';
    var near = false; (H.gates || []).forEach(function (g) {
      [0, 1].forEach(function (e) { if (Math.hypot(b.x - g[e][0], b.y - g[e][1]) < 24) { near = true; if (!b.gate) { b.x = g[1 - e][0]; b.y = g[1 - e][1]; b.gate = true; if (on) on('gate', b.x, b.y, 300); } } });
    });
    if (!near) b.gate = false;
    return Math.hypot(b.vx, b.vy) < 1 && !pushed ? 'stop' : '';
  }
  /* Plays one whole shot without drawing. Returns where the ball ends: {end, x, y, t, path}. */
  function shoot(H, x, y, ang, pow, t, o, keep) {
    var b = { x: x, y: y, vx: Math.cos(ang) * pow * 900, vy: Math.sin(ang) * pow * 900, gate: (H.gates || []).some(function (g) { return g.some(function (e) { return Math.hypot(x - e[0], y - e[1]) < 24; }); }) }, dt = 1 / 240, path = keep ? [[x, y]] : null, r = '', k = 0;
    while (k++ < 240 * 14) { r = step(H, b, t, dt, o); t += dt; if (keep && k % 6 === 0) path.push([b.x, b.y]); if (r && k > 2) break; if (keep && k > keep) break; }
    return { end: r, x: b.x, y: b.y, t: t, path: path };
  }
  root.GolfCourse = { HOLES: HOLES, R: R, CUP: CUP, step: step, shoot: shoot, inPoly: inPoly, slideAt: slideAt, box: box };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.GolfCourse;
})(typeof window !== 'undefined' ? window : globalThis);
