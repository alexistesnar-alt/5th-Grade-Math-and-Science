/* 5th grade Skill Builders: animation builders (Dec 17, 2026). Each returns { w, h, svg, title, frames:[{cap, set}] }
   for the Skill Builders player (sb.js). Captions may carry a Spanish line: E('English', 'Español').
   © 2026 Alexis Tesnar. All rights reserved. */
(function () {
  'use strict';
  var SB = window.SB, D = SB.D, C = SB.C, A5 = SB.A5 = {};
  var E = SB.E = function (en, es) { return es && es !== en ? en + '<span class="es">' + es + '</span>' : en; };
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function on(ids) { var s = {}; ids.forEach(function (i) { s[i] = { o: 1 }; }); return s; }
  SB.fx = function (a, b) { return '<span class="frac"><span>' + a + '</span><span>' + b + '</span></span>'; };

  /* ---- partial products: a × b as an area model (2-digit × 2-digit or 3-digit × 1/2-digit) ---- */
  A5.areaModel = function (a, b) {
    function parts(n) { var s = String(n), o = []; for (var i = 0; i < s.length; i++) { var v = +s[i] * Math.pow(10, s.length - 1 - i); if (v) o.push(v); } return o; }
    var A = parts(a), B = parts(b), x0 = 110, y0 = 60, W = 440, H = 190, tA = A.reduce(function (s, v) { return s + Math.sqrt(v); }, 0), tB = B.reduce(function (s, v) { return s + Math.sqrt(v); }, 0);
    var s = '', xs = [x0], ys = [y0], fills = ['#FFF3C4', '#DCEBFB', '#E3F2DE', '#F3E5F5', '#FFE4D6', '#E0F2F1'];
    A.forEach(function (v) { xs.push(xs[xs.length - 1] + Math.max(70, W * Math.sqrt(v) / tA)); });
    B.forEach(function (v) { ys.push(ys[ys.length - 1] + Math.max(54, H * Math.sqrt(v) / tB)); });
    var X1 = xs[xs.length - 1], Y1 = ys[ys.length - 1];
    s += D.txt(330, 30, fmt(a) + ' × ' + fmt(b), { s: 22, mono: true });
    A.forEach(function (v, i) { s += D.txt((xs[i] + xs[i + 1]) / 2, y0 - 10, fmt(v), { s: 17, c: C.orange, mono: true, id: 'ta' + i, hide: true }); });
    B.forEach(function (v, j) { s += D.txt(x0 - 12, (ys[j] + ys[j + 1]) / 2 + 6, fmt(v), { s: 17, c: C.blue, a: 'end', mono: true, id: 'tb' + j, hide: true }); });
    var k = 0, frames = [{ cap: E('We want <b>' + fmt(a) + ' × ' + fmt(b) + '</b>. Draw a rectangle.', 'Queremos <b>' + fmt(a) + ' × ' + fmt(b) + '</b>. Dibuja un rectángulo.'), set: { box: { o: 1 } } }];
    s += D.rect(x0, y0, X1 - x0, Y1 - y0, { c: C.navy, w: 2.5, id: 'box', hide: true });
    var split = {}; A.forEach(function (v, i) { split['ta' + i] = { o: 1 }; }); B.forEach(function (v, j) { split['tb' + j] = { o: 1 }; });
    frames.push({ cap: E('Break each number into <b>place-value parts</b>: ' + A.map(fmt).join(' + ') + ' and ' + B.map(fmt).join(' + ') + '.', 'Separa cada número en <b>partes de valor posicional</b>.'), set: split });
    var sum = [];
    B.forEach(function (bv, j) { A.forEach(function (av, i) {
      var id = 'c' + k, p = av * bv; sum.push(p);
      s += D.g(D.rect(xs[i], ys[j], xs[i + 1] - xs[i], ys[j + 1] - ys[j], { fill: fills[k % fills.length], c: C.navy, w: 2 }) +
        D.txt((xs[i] + xs[i + 1]) / 2, (ys[j] + ys[j + 1]) / 2 - 2, fmt(av) + ' × ' + fmt(bv), { s: 12, w: 500, c: C.gray, mono: true }) +
        D.txt((xs[i] + xs[i + 1]) / 2, (ys[j] + ys[j + 1]) / 2 + 18, fmt(p), { s: 17, mono: true }), { id: id, hide: true });
      frames.push({ cap: E('<b>' + fmt(av) + ' × ' + fmt(bv) + ' = ' + fmt(p) + '</b>', ''), set: on([id]) }); k++;
    }); });
    s += D.txt(330, Y1 + 34, sum.map(fmt).join(' + ') + ' = ' + fmt(a * b), { s: 19, mono: true, c: C.green, id: 'tot', hide: true });
    frames.push({ cap: E('Add all the parts: <b>' + fmt(a * b) + '</b>.', 'Suma todas las partes: <b>' + fmt(a * b) + '</b>.'), set: { tot: { o: 1 } } });
    return { w: 660, h: Y1 + 52, svg: s, title: 'Area model', frames: frames };
  };

  /* ---- volume: l × w × h unit cubes, one layer at a time ---- */
  A5.cubes = function (l, w, h) {
    var e = 30, dx = 14, dy = 12, ox = 120, oy = 250, s = '', frames = [];
    function cube(x, y) { return D.poly([[x, y], [x + e, y], [x + e, y - e], [x, y - e]], { fill: '#FFD98A', c: C.navy, w: 1.2 }) +
      D.poly([[x + e, y], [x + e + dx, y - dy], [x + e + dx, y - e - dy], [x + e, y - e]], { fill: '#E3A82C', c: C.navy, w: 1.2 }) +
      D.poly([[x, y - e], [x + e, y - e], [x + e + dx, y - e - dy], [x + dx, y - e - dy]], { fill: '#FFEBB8', c: C.navy, w: 1.2 }); }
    for (var z = 0; z < h; z++) { var layer = ''; for (var r = w - 1; r >= 0; r--) for (var c = 0; c < l; c++) layer += cube(ox + c * e + r * dx, oy - z * e - r * dy); s += D.g(layer, { id: 'z' + z, hide: true }); }
    s += D.txt(500, 70, l + ' × ' + w + ' = ' + (l * w) + ' cubes in one layer', { s: 16, a: 'middle', id: 'base', hide: true });
    s += D.txt(500, 110, (l * w) + ' × ' + h + ' layers', { s: 16, id: 'lay', hide: true });
    s += D.txt(500, 150, 'V = ' + l + ' × ' + w + ' × ' + h + ' = ' + (l * w * h), { s: 20, mono: true, c: C.green, id: 'v', hide: true });
    frames.push({ cap: E('One layer: <b>' + l + ' rows of ' + w + '</b>... ' + l + ' × ' + w + ' = <b>' + (l * w) + '</b> cubes.', 'Una capa: ' + l + ' × ' + w + ' = <b>' + (l * w) + '</b> cubos.'), set: { z0: { o: 1 }, base: { o: 1 } } });
    var st = {}; for (z = 1; z < h; z++) st['z' + z] = { o: 1 }; st.lay = { o: 1 };
    frames.push({ cap: E('Stack <b>' + h + ' layers</b>.', 'Apila <b>' + h + ' capas</b>.'), set: st });
    frames.push({ cap: E('Volume = length × width × height = <b>' + (l * w * h) + ' cubic units</b>.', 'Volumen = largo × ancho × alto = <b>' + (l * w * h) + ' unidades cúbicas</b>.'), set: { v: { o: 1 } } });
    return { w: 660, h: 280, svg: s, title: 'Volume', frames: frames };
  };

  /* ---- fraction bar: shade a/b, optionally several wholes ---- */
  A5.fracBar = function (a, b, cap0) {
    var wholes = Math.max(1, Math.ceil(a / b)), W = 520, x0 = 70, y0 = 40, hh = 46, gap = 18, s = '', frames = [], ids = [];
    for (var k = 0; k < wholes; k++) for (var i = 0; i < b; i++) {
      var id = 'p' + (k * b + i), x = x0 + i * W / b, y = y0 + k * (hh + gap);
      s += D.rect(x, y, W / b, hh, { fill: '#fff', c: C.navy, w: 2 });
      if (k * b + i < a) { s += D.rect(x, y, W / b, hh, { fill: '#F6B26B', c: C.navy, w: 2, id: id, hide: true }); ids.push(id); }
    }
    s += D.txt(330, y0 + wholes * (hh + gap) + 20, SB.fx ? a + '/' + b : '', { s: 22, mono: true, c: C.orange, id: 'lab', hide: true });
    frames.push({ cap: cap0 || E('Cut each whole into <b>' + b + ' equal parts</b>.', 'Corta cada entero en <b>' + b + ' partes iguales</b>.'), set: {} });
    frames.push({ cap: E('Shade <b>' + a + '</b> of the parts. That is <b>' + a + '/' + b + '</b>.', 'Colorea <b>' + a + '</b> partes. Eso es <b>' + a + '/' + b + '</b>.'), set: (function () { var o = on(ids); o.lab = { o: 1 }; return o; })() });
    return { w: 660, h: y0 + wholes * (hh + gap) + 40, svg: s, title: 'Fraction bar', frames: frames };
  };

  /* ---- sharing: n items shared by p people = n/p each ---- */
  A5.share = function (n, p) {
    var s = '', frames = [], W = 90, gap = 14, x0 = (660 - (n * W + (n - 1) * gap)) / 2, y0 = 50, cols = ['#F6B26B', '#93C5FD', '#86EFAC', '#F9A8D4', '#FDE68A', '#C4B5FD'];
    for (var i = 0; i < n; i++) { var x = x0 + i * (W + gap); s += D.rect(x, y0, W, 70, { fill: '#FFF8E7', c: C.navy, w: 2, r: 8 });
      for (var j = 0; j < p; j++) s += D.rect(x, y0 + j * 70 / p, W, 70 / p, { fill: cols[j % cols.length], c: C.navy, w: 1.2, id: 's' + i + '_' + j, hide: true }); }
    frames.push({ cap: E('<b>' + n + '</b> items shared equally by <b>' + p + '</b> people.', '<b>' + n + '</b> cosas repartidas entre <b>' + p + '</b> personas.'), set: {} });
    var cut = {}; for (i = 0; i < n; i++) for (j = 0; j < p; j++) cut['s' + i + '_' + j] = { o: .35 };
    frames.push({ cap: E('Cut each one into <b>' + p + ' equal pieces</b>.', 'Corta cada una en <b>' + p + ' pedazos iguales</b>.'), set: cut });
    var me = {}; for (i = 0; i < n; i++) me['s' + i + '_0'] = { o: 1 };
    s += D.txt(330, 160, n + ' ÷ ' + p + ' = ' + n + '/' + p, { s: 24, mono: true, c: C.green, id: 'eq', hide: true });
    me.eq = { o: 1 };
    frames.push({ cap: E('Each person gets one piece of every item: <b>' + n + ' pieces of 1/' + p + ' = ' + n + '/' + p + '</b>.', 'Cada persona recibe <b>' + n + '/' + p + '</b>.'), set: me });
    return { w: 660, h: 190, svg: s, title: 'Fair shares', frames: frames };
  };

  /* ---- fraction × fraction as an area model (a/b × c/d) ---- */
  A5.fracGrid = function (a, b, c, d) {
    var x0 = 130, y0 = 30, S = 220, s = '', frames = [];
    s += D.rect(x0, y0, S, S, { fill: '#fff', c: C.navy, w: 2.5 });
    for (var i = 1; i < b; i++) s += D.line(x0 + i * S / b, y0, x0 + i * S / b, y0 + S, { c: C.navy, w: 1.2, id: 'vb' + i, hide: true });
    for (var j = 1; j < d; j++) s += D.line(x0, y0 + j * S / d, x0 + S, y0 + j * S / d, { c: C.navy, w: 1.2, id: 'hd' + j, hide: true });
    s += D.rect(x0, y0, S * a / b, S, { fill: 'rgba(246,178,107,.55)', c: 'none', id: 'col', hide: true });
    s += D.rect(x0, y0, S * a / b, S * c / d, { fill: 'rgba(29,78,216,.45)', c: C.blue, w: 2.5, id: 'both', hide: true });
    s += D.txt(x0 + S * a / b / 2, y0 + S + 22, a + '/' + b, { s: 18, c: C.orange, mono: true, id: 'la', hide: true });
    s += D.txt(x0 - 10, y0 + S * c / d / 2 + 6, c + '/' + d, { s: 18, c: C.blue, mono: true, a: 'end', id: 'lc', hide: true });
    s += D.txt(500, 120, a + '/' + b + ' × ' + c + '/' + d, { s: 20, mono: true, id: 'q', hide: true });
    s += D.txt(500, 160, '= ' + (a * c) + '/' + (b * d), { s: 24, mono: true, c: C.green, id: 'ans', hide: true });
    var v = { la: { o: 1 }, col: { o: 1 } }; for (i = 1; i < b; i++) v['vb' + i] = { o: 1 };
    frames.push({ cap: E('Start with 1 whole square. Shade <b>' + a + '/' + b + '</b> of it.', 'Empieza con 1 cuadrado entero. Colorea <b>' + a + '/' + b + '</b>.'), set: v });
    var h = { lc: { o: 1 }, both: { o: 1 }, q: { o: 1 } }; for (j = 1; j < d; j++) h['hd' + j] = { o: 1 };
    frames.push({ cap: E('Now take <b>' + c + '/' + d + '</b> of that part. The dark part is <b>' + c + '/' + d + ' of ' + a + '/' + b + '</b>.', 'Ahora toma <b>' + c + '/' + d + '</b> de esa parte.'), set: h });
    frames.push({ cap: E('Count: <b>' + (a * c) + '</b> dark pieces out of <b>' + (b * d) + '</b>. Multiply tops, multiply bottoms.', 'Cuenta: <b>' + (a * c) + '</b> de <b>' + (b * d) + '</b>. Multiplica arriba y abajo.'), set: { ans: { o: 1 } } });
    return { w: 660, h: 280, svg: s, title: 'Fraction of a fraction', frames: frames };
  };

  /* ---- how many 1/n fit in w (whole ÷ unit fraction) on a number line ---- */
  A5.jumps = function (w, n) {
    var nl = D.nl({ x0: 60, x1: 600, y: 140, lo: 0, hi: w, step: 1, minor: 1 / n, fs: 16 }), X = nl.X, s = D.arrowDefs() + nl.svg, frames = [], k = 0;
    frames.push({ cap: E('<b>' + w + ' ÷ 1/' + n + '</b> asks: how many <b>1/' + n + 's</b> fit in ' + w + '?', '¿Cuántos <b>1/' + n + '</b> caben en ' + w + '?'), set: {} });
    var all = {};
    for (var i = 0; i < w * n; i++) { var a = X(i / n), b = X((i + 1) / n), id = 'j' + i;
      s += D.path('M' + a + ',138 Q' + ((a + b) / 2) + ',' + (100 - 10 * (i % 2)) + ' ' + b + ',138', { c: C.orange, w: 2.2, id: id, hide: true }); all[id] = { o: 1 }; }
    s += D.txt(330, 50, w + ' ÷ 1/' + n + ' = ' + (w * n), { s: 24, mono: true, c: C.green, id: 'eq', hide: true });
    var one = {}; for (i = 0; i < n; i++) one['j' + i] = { o: 1 };
    frames.push({ cap: E('There are <b>' + n + '</b> jumps of 1/' + n + ' in each whole.', 'Hay <b>' + n + '</b> saltos de 1/' + n + ' en cada entero.'), set: one });
    all.eq = { o: 1 };
    frames.push({ cap: E(w + ' wholes × ' + n + ' jumps each = <b>' + (w * n) + '</b>.', w + ' enteros × ' + n + ' = <b>' + (w * n) + '</b>.'), set: all });
    return { w: 660, h: 190, svg: s, title: 'Jumps on a number line', frames: frames };
  };

  /* ---- place value chart: × or ÷ by 10, 100, 1000 moves the digits ---- */
  A5.placeValue = function (num, pow, mult) {
    var names = ['thousands', 'hundreds', 'tens', 'ones', 'tenths', 'hundredths', 'thousandths'], cw = 82, x0 = 40, y0 = 40, s = '', frames = [];
    names.forEach(function (n, i) { s += D.rect(x0 + i * cw, y0, cw, 34, { fill: i === 3 ? '#FFF3C4' : '#EEF1F7', c: C.navy, w: 1.5 }) + D.txt(x0 + i * cw + cw / 2, y0 + 22, n, { s: 11.5, w: 600 }) + D.rect(x0 + i * cw, y0 + 34, cw, 60, { fill: '#fff', c: C.navy, w: 1.5 }); });
    s += D.circ(x0 + 4 * cw, y0 + 86, 5, { fill: C.red });
    function digits(str) { var p = str.split('.'), ip = p[0], fp = p[1] || '', out = []; for (var i = 0; i < ip.length; i++) out.push([3 - (ip.length - 1 - i), ip[i]]); for (var j = 0; j < fp.length; j++) out.push([4 + j, fp[j]]); return out; }
    var shift = mult ? -pow : pow, d0 = digits(String(num));
    d0.forEach(function (d, i) { s += D.txt(x0 + d[0] * cw + cw / 2, y0 + 76, d[1], { s: 30, mono: true, id: 'd' + i }); });
    frames.push({ cap: E('<b>' + num + '</b> in the place value chart. The red dot is the decimal point.', '<b>' + num + '</b> en la tabla de valor posicional.'), set: {} });
    var mv = {}; d0.forEach(function (d, i) { mv['d' + i] = { t: 'translateX(' + (shift * cw) + 'px)' }; });
    var occ = d0.map(function (d) { return d[0] + shift; }), lo = Math.min.apply(null, occ.concat([3])), hi = Math.max.apply(null, occ.concat([3]));
    for (var p = lo; p <= hi; p++) if (occ.indexOf(p) < 0) { s += D.txt(x0 + p * cw + cw / 2, y0 + 76, '0', { s: 30, mono: true, c: C.orange, id: 'z' + p, hide: true }); mv['z' + p] = { o: 1 }; }
    var res = (function () { var f = Math.pow(10, pow); var v = mult ? num * f : num / f; return +v.toFixed(6); })();
    s += D.txt(330, y0 + 140, num + (mult ? ' × ' : ' ÷ ') + Math.pow(10, pow) + ' = ' + res, { s: 22, mono: true, c: C.green, id: 'eq', hide: true });
    mv.eq = { o: 1 };
    frames.push({ cap: E((mult ? 'Multiply' : 'Divide') + ' by ' + Math.pow(10, pow) + ': every digit moves <b>' + pow + ' place' + (pow > 1 ? 's' : '') + ' to the ' + (mult ? 'left' : 'right') + '</b>.', 'Cada dígito se mueve <b>' + pow + ' lugar' + (pow > 1 ? 'es' : '') + ' a la ' + (mult ? 'izquierda' : 'derecha') + '</b>.'), set: mv });
    return { w: 660, h: y0 + 160, svg: s, title: 'Place value', frames: frames };
  };

  /* ---- unlike denominators: a/b + c/d → common pieces ---- */
  A5.common = function (a, b, c, d, op) {
    var sub = op === '-', sg = sub ? ' − ' : ' + ';
    function g(x, y) { return y ? g(y, x % y) : x; } var L = b * d / g(b, d), W = 480, x0 = 120, s = '', frames = [];
    function bar(y, num, den, col, id) { var o = ''; for (var i = 0; i < den; i++) o += D.rect(x0 + i * W / den, y, W / den, 36, { fill: i < num ? col : '#fff', c: C.navy, w: 1.6 }); return D.g(o, { id: id }); }
    s += D.txt(x0 - 12, 64, a + '/' + b, { s: 18, a: 'end', mono: true, c: C.orange }) + bar(40, a, b, '#F6B26B', 'b1');
    s += D.txt(x0 - 12, 124, c + '/' + d, { s: 18, a: 'end', mono: true, c: C.blue }) + bar(100, c, d, '#93C5FD', 'b2');
    s += D.g(D.txt(x0 - 12, 64, (a * L / b) + '/' + L, { s: 18, a: 'end', mono: true, c: C.orange }) + bar(40, a * L / b, L, '#F6B26B', ''), { id: 'n1', hide: true });
    s += D.g(D.txt(x0 - 12, 124, (c * L / d) + '/' + L, { s: 18, a: 'end', mono: true, c: C.blue }) + bar(100, c * L / d, L, '#93C5FD', ''), { id: 'n2', hide: true });
    s += D.txt(360, 190, (a * L / b) + '/' + L + sg + (c * L / d) + '/' + L + ' = ' + (sub ? a * L / b - c * L / d : a * L / b + c * L / d) + '/' + L, { s: 22, mono: true, c: C.green, id: 'eq', hide: true });
    frames.push({ cap: E('The pieces are different sizes, so we cannot ' + (sub ? 'subtract' : 'add') + ' them yet.', 'Los pedazos son de tamaños diferentes.'), set: {} });
    frames.push({ cap: E('Cut both into <b>' + L + 'ths</b>: the same size pieces.', 'Corta los dos en pedazos del mismo tamaño: <b>' + L + '</b>.'), set: { b1: { o: 0 }, b2: { o: 0 }, n1: { o: 1 }, n2: { o: 1 } } });
    frames.push({ cap: E('Now ' + (sub ? 'subtract' : 'add') + ' the pieces: <b>' + (sub ? a * L / b - c * L / d : a * L / b + c * L / d) + '/' + L + '</b>.', sub ? 'Ahora resta los pedazos.' : 'Ahora suma los pedazos.'), set: { eq: { o: 1 } } });
    return { w: 660, h: 210, svg: s, title: 'Common denominators', frames: frames };
  };

  /* ---- plot (x, y): across, then up ---- */
  A5.plot = function (x, y) {
    var G = D.grid({ min: 0, max: 10, size: 260, x: 60, y: 20 }), P = G.P, s = D.arrowDefs() + G.svg, o = P(0, 0), ax = P(x, 0), pt = P(x, y), frames = [];
    s += D.line(o[0], o[1], ax[0], ax[1], { c: C.orange, w: 4, id: 'a1', hide: true, arrow: 'ah' });
    s += D.line(ax[0], ax[1], pt[0], pt[1], { c: C.blue, w: 4, id: 'a2', hide: true, arrow: 'ahb' });
    s += D.circ(pt[0], pt[1], 7, { fill: C.green, id: 'pt', hide: true }) + D.txt(pt[0] + 12, pt[1] - 10, '(' + x + ', ' + y + ')', { s: 16, a: 'start', id: 'lab', hide: true });
    s += D.txt(480, 100, 'x first: across', { s: 16, c: C.orange, id: 't1', hide: true }) + D.txt(480, 130, 'y second: up', { s: 16, c: C.blue, id: 't2', hide: true });
    frames.push({ cap: E('Start at the <b>origin</b>, (0, 0).', 'Empieza en el <b>origen</b>, (0, 0).'), set: {} });
    frames.push({ cap: E('The first number, <b>' + x + '</b>, tells how far <b>across</b>.', 'El primer número, <b>' + x + '</b>, dice cuánto ir <b>a la derecha</b>.'), set: { a1: { o: 1 }, t1: { o: 1 } } });
    frames.push({ cap: E('The second number, <b>' + y + '</b>, tells how far <b>up</b>.', 'El segundo número, <b>' + y + '</b>, dice cuánto <b>subir</b>.'), set: { a2: { o: 1 }, t2: { o: 1 } } });
    frames.push({ cap: E('Mark the point <b>(' + x + ', ' + y + ')</b>.', 'Marca el punto <b>(' + x + ', ' + y + ')</b>.'), set: { pt: { o: 1 }, lab: { o: 1 } } });
    return { w: 660, h: 310, svg: s, title: 'Plotting a point', frames: frames };
  };

  /* ---- steps shown one at a time (order of operations, conversions, any worked process) ---- */
  A5.steps = function (title, lines) {
    var s = '', frames = [];
    lines.forEach(function (l, i) { s += D.txt(330, 50 + i * 46, l.t, { s: l.s || Math.min(22, Math.floor(620 / (String(l.t).length * 0.62))), mono: l.mono !== false, c: i === lines.length - 1 ? C.green : C.navy, id: 'l' + i, hide: i > 0 }); frames.push({ cap: l.cap, set: i ? on(['l' + i]) : {} }); });
    return { w: 660, h: 40 + lines.length * 46, svg: s, title: title, frames: frames };
  };

  /* ---- science: a cycle of stages with arrows (water cycle, life cycle, food chain loop) ---- */
  A5.cycle = function (title, items) {
    var n = items.length, cx = 330, cy = 165, R = 120, s = D.arrowDefs(), frames = [];
    items.forEach(function (it, i) { var a = -Math.PI / 2 + i * 2 * Math.PI / n, x = cx + R * 1.55 * Math.cos(a), y = cy + R * Math.sin(a);
      s += D.g(D.rect(x - 78, y - 28, 156, 56, { fill: '#fff', c: it.c || C.blue, w: 2.5, r: 14 }) + D.txt(x, y - 4, it.e || '', { s: 20 }) + D.txt(x, y + 18, it.t, { s: 14 }), { id: 'n' + i, hide: i > 0 });
      var b = -Math.PI / 2 + (i + .5) * 2 * Math.PI / n, x1 = cx + R * 1.55 * Math.cos(b - .22), y1 = cy + R * Math.sin(b - .22), x2 = cx + R * 1.55 * Math.cos(b + .22), y2 = cy + R * Math.sin(b + .22);
      s += D.line(x1, y1, x2, y2, { c: C.gold, w: 3, arrow: 'ahg', id: 'a' + i, hide: true });
      var st = {}; st['n' + i] = { o: 1 }; if (i) st['a' + (i - 1)] = { o: 1 }; if (i === n - 1) st['a' + i] = { o: 1 };
      frames.push({ cap: it.cap, set: st }); });
    return { w: 660, h: 340, svg: s, title: title, frames: frames };
  };

  /* ---- science: a chain left → right (food chain, energy flow, a process) ---- */
  A5.chain = function (title, items) {
    var n = items.length, gap = 640 / n, s = D.arrowDefs(), frames = [];
    items.forEach(function (it, i) { var x = 10 + gap * i + gap / 2;
      s += D.g(D.txt(x, 80, it.e || '', { s: 40 }) + D.txt(x, 120, it.t, { s: 14 }) + (it.sub ? D.txt(x, 140, it.sub, { s: 12, w: 500, c: C.gray }) : ''), { id: 'n' + i, hide: i > 0 });
      if (i < n - 1) s += D.line(x + 38, 70, x + gap - 38, 70, { c: C.gold, w: 3, arrow: 'ahg', id: 'a' + i, hide: true });
      var st = {}; st['n' + i] = { o: 1 }; if (i) st['a' + (i - 1)] = { o: 1 }; frames.push({ cap: it.cap, set: st }); });
    return { w: 660, h: 170, svg: s, title: title, frames: frames };
  };

  /* ---- science: levels, smallest to biggest (cells → organism; organism → ecosystem) ---- */
  A5.levels = function (title, items) {
    var n = items.length, s = '', frames = [];
    items.forEach(function (it, i) { var w = 380 + i * (240 / Math.max(1, n - 1)), y = 270 - i * 50;
      s += D.g(D.rect(330 - w / 2, y - 40, w, 42, { fill: ['#FDE68A', '#BBF7D0', '#BFDBFE', '#FBCFE8', '#DDD6FE', '#FED7AA'][i % 6], c: C.navy, w: 2, r: 10 }) + D.txt(330, y - 13, (it.e || '') + '  ' + it.t, { s: 15 }), { id: 'n' + i, hide: i > 0 });
      frames.push({ cap: it.cap, set: on(['n' + i]) }); });
    return { w: 660, h: 290, svg: s, title: title, frames: frames };
  };

  /* ---- science: sort into two groups ---- */
  A5.sort2 = function (title, left, right, items) {
    var s = '', frames = [], li = 0, ri = 0;
    s += D.rect(20, 20, 300, 240, { fill: '#EEF6FF', c: C.blue, w: 2, r: 14 }) + D.txt(170, 48, left, { s: 17, c: C.blue });
    s += D.rect(340, 20, 300, 240, { fill: '#FFF4E5', c: C.orange, w: 2, r: 14 }) + D.txt(490, 48, right, { s: 17, c: C.orange });
    frames.push({ cap: E('Two groups: <b>' + left + '</b> and <b>' + right + '</b>.', ''), set: {} });
    items.forEach(function (it, i) { var L = it.side === 0, x = L ? 170 : 490, y = 84 + (L ? li++ : ri++) * 38;
      s += D.txt(x, y, (it.e || '') + ' ' + it.t, { s: 14.5, id: 'i' + i, hide: true }); frames.push({ cap: it.cap, set: on(['i' + i]) }); });
    return { w: 660, h: 280, svg: s, title: title, frames: frames };
  };

  /* ---- science: a balance scale (mass before = mass after) ---- */
  A5.balance = function (title, before, after, total) {
    var s = D.arrowDefs(), frames = [];
    s += D.poly([[330, 230], [300, 270], [360, 270]], { fill: C.gray, c: C.navy }) + D.line(330, 230, 330, 140, { w: 4 });
    s += D.g(D.line(170, 140, 490, 140, { w: 5 }) + D.line(200, 140, 200, 180, { w: 1.5 }) + D.line(460, 140, 460, 180, { w: 1.5 }) + D.rect(140, 180, 120, 14, { fill: C.navy }) + D.rect(400, 180, 120, 14, { fill: C.navy }), { id: 'beam' });
    s += D.txt(200, 170, before.e, { s: 34, id: 'l' }) + D.txt(200, 222, before.t, { s: 14 });
    s += D.txt(460, 170, after.e, { s: 34, id: 'r', hide: true }) + D.txt(460, 222, after.t, { s: 14, id: 'rt', hide: true });
    s += D.txt(330, 40, total, { s: 20, c: C.green, id: 'tot', hide: true });
    frames.push({ cap: before.cap, set: {} });
    frames.push({ cap: after.cap, set: on(['r', 'rt']) });
    frames.push({ cap: E('The scale stays level: <b>the mass is the same</b>. Matter is not lost or made.', 'La balanza queda nivelada: <b>la masa es la misma</b>.'), set: on(['tot']) });
    return { w: 660, h: 290, svg: s, title: title, frames: frames };
  };

  /* ---- science: forces as arrows on a box ---- */
  A5.forces = function (title, L, R) {
    var s = D.arrowDefs(), frames = [], net = R - L;
    s += D.rect(280, 110, 100, 80, { fill: '#FFD98A', c: C.navy, w: 2.5, r: 6 }) + D.line(40, 190, 620, 190, { w: 3, c: C.gray });
    s += D.line(280, 150, 280 - L * 2, 150, { c: C.blue, w: 6, arrow: 'ahb', id: 'fl', hide: true }) + D.txt(280 - L, 112, L + ' N', { s: 16, c: C.blue, id: 'tl', hide: true });
    s += D.line(380, 150, 380 + R * 2, 150, { c: C.red, w: 6, arrow: 'ahr', id: 'fr', hide: true }) + D.txt(380 + R, 112, R + ' N', { s: 16, c: C.red, id: 'tr', hide: true });
    s += D.txt(330, 60, net === 0 ? 'Balanced: net force 0 N' : 'Unbalanced: net ' + Math.abs(net) + ' N ' + (net > 0 ? '→' : '←'), { s: 20, c: net ? C.red : C.green, id: 'net', hide: true });
    frames.push({ cap: E('A box sits on the floor.', 'Una caja está en el piso.'), set: {} });
    frames.push({ cap: E('A push of <b>' + L + ' N</b> to the left and <b>' + R + ' N</b> to the right.', 'Un empuje de <b>' + L + ' N</b> a la izquierda y <b>' + R + ' N</b> a la derecha.'), set: on(['fl', 'tl', 'fr', 'tr']) });
    frames.push({ cap: net === 0 ? E('Equal and opposite: the forces are <b>balanced</b>. The box does not start moving.', 'Las fuerzas están <b>equilibradas</b>. La caja no se mueve.') : E('Not equal: the forces are <b>unbalanced</b>. The box moves toward the bigger force.', 'Las fuerzas <b>no están equilibradas</b>. La caja se mueve hacia la fuerza mayor.'), set: on(['net']) });
    return { w: 660, h: 220, svg: s, title: title, frames: frames };
  };
})();
