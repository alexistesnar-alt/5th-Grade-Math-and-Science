/* Unit Math: every 5th grade math unit, in order, for all the arcade games.
   (c) 2026 Alexis Tesnar. All rights reserved.
   Units follow the 26-27 BCS math map. Inside a unit the skills go in lesson order, and each one builds on the last.
   UnitMath.UNITS                       list of units {id, n, name, short, skills:[{id, name}]}
   UnitMath.makeQuestion(unit, level)   any skill in the unit (level 0 easy, 1 middle, 2 and 3 hard)
   UnitMath.skill(unit, skill, level)   one skill
   UnitMath.build(unit, step, level)    mostly the step's skill, plus earlier skills it builds on
   A question: {unit, skill, q, a, d:[3 wrong], e, h, why:{wrong:[why it is wrong]}}
   Test: node _tools/arcade/test_unit_math.js */
(function (root) {
  'use strict';
  function ri(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; }
  function pick(l) { return l[Math.floor(Math.random() * l.length)]; }
  function shuf(l) { l = l.slice(); for (var i = l.length - 1; i > 0; i--) { var j = ri(0, i), t = l[i]; l[i] = l[j]; l[j] = t; } return l; }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function red(n, d) { var g = gcd(n, d); return [n / g, d / g]; }
  function ff(n, d) { var r = red(n, d); n = r[0]; d = r[1]; if (d === 1) return c(n); return n > d ? Math.floor(n / d) + ' ' + (n % d) + '/' + d : n + '/' + d; }
  function c(n) { n = String(n); return n.replace(/^\d+/, function (w) { return w.length > 4 ? w.replace(/\B(?=(\d{3})+$)/g, ',') : w; }); }
  function dec(t) { var w = Math.floor(t / 1000), f = t % 1000; return c(w) + (f ? '.' + String(f).padStart(3, '0').replace(/0+$/, '') : ''); } /* t = thousandths */
  function val(s) {
    s = String(s).replace(/,/g, '').trim(); var m;
    if ((m = /^(\d+) (\d+)\/(\d+)$/.exec(s))) return +m[1] + m[2] / m[3];
    if ((m = /^(\d+)\/(\d+)$/.exec(s))) return m[1] / m[2];
    if (/^\d*\.?\d+$/.test(s)) return +s;
    return null;
  }
  function same(a, b) { var x = val(a), y = val(b); return x !== null && y !== null ? Math.abs(x - y) < 1e-9 : String(a) === String(b); }

  /* Puts a question together. wrong: strings, or [string, why it is wrong]. */
  function mk(o) {
    var out = [], why = {}, full = function () { return out.length >= 3; };
    var add = function (w) {
      var s = Array.isArray(w) ? String(w[0]) : String(w); if (full() || !s || /NaN|undefined|Infinity|^-|^0$|^0\/| 0\/|\/0/.test(s) && s !== o.a && !o.zero) return;
      if (same(s, o.a) || out.some(function (x) { return same(x, s); })) return;
      out.push(s); if (Array.isArray(w) && w[1]) why[s] = [w[1]];
    };
    (o.w || []).forEach(add);
    var v = val(o.a), t = 0, isF = /\//.test(o.a) || o.frac, isD = /\./.test(o.a) || o.deci;
    while (!full() && v !== null && t++ < 200) {
      if (isF) { var D = o.den || ri(2, 12); add(ff(Math.max(1, Math.round(v * D) + pick([-2, -1, 1, 2, 3])), D)); }
      else if (isD) add(dec(Math.max(1, Math.round(v * 1000) + pick([-1, 1]) * pick([10, 100, 1000]) * ri(1, 3))));
      else add(c(Math.max(1, v + pick([-1, 1]) * (t < 12 ? pick([1, 2, 10]) : ri(1, 20)))));
    }
    return { q: o.q, a: String(o.a), d: shuf(out), e: o.e, h: o.h, why: why, pic: o.pic || null };
  }
  function L(level, list) { return list[Math.min(level || 0, list.length - 1)]; }

  /* ===================== Launch: data and graphs ===================== */
  var CAT = ['What is your favorite color?', 'What kind of pet do you have?', 'Which sport do you like best?', 'What month were you born?', 'Which fruit do you like best?', 'How do you get to school?', 'What is your favorite music?'];
  var NUM = ['How many books did you read?', 'How tall are you in inches?', 'How many pets do you have?', 'How many minutes did you practice?', 'How many brothers and sisters do you have?', 'How many miles do you live from school?'];
  var u0 = {
    kind: function () {
      var n = Math.random() < 0.5, A = pick(n ? NUM : CAT), W = shuf(n ? CAT : NUM).slice(0, 3);
      return mk({ q: 'Which question collects ' + (n ? 'NUMERICAL' : 'CATEGORICAL') + ' data?', a: A, w: W,
        h: 'Numerical data are numbers you count or measure. Categorical data are words or groups.', e: 'The answers to that question are ' + (n ? 'numbers.' : 'words, or groups.') });
    },
    bar: function (l) {
      var a = ri(8, L(l, [15, 25, 40])), b = ri(3, a - 2), k = ri(2, a - 1); while (k === b) k = ri(2, a);
      if (Math.random() < 0.5) return mk({ q: 'Bar graph: Dogs ' + a + ', Cats ' + b + ', Fish ' + k + '. How many more votes did Dogs get than Cats?', a: a - b,
        w: [[a + b, '“How many more” means subtract, not add.'], [Math.abs(a - k) || a, 'That compares Dogs and Fish.'], a, b], h: '“How many more” means find the difference. Subtract.', e: a + ' − ' + b + ' = ' + (a - b) + '.' });
      return mk({ q: 'Bar graph: Dogs ' + a + ', Cats ' + b + ', Fish ' + k + '. How many votes in all?', a: a + b + k,
        w: [[a + b, 'Add all three bars.'], [a + k, 'Add all three bars.'], a + b + k + 1], h: 'Add the height of every bar.', e: a + ' + ' + b + ' + ' + k + ' = ' + (a + b + k) + '.' });
    },
    plot: function (l) {
      var s = ri(1, 4), x = [ri(2, 6), ri(2, 6), ri(2, 5)], n = x[0] + x[1] + x[2], books = s * x[0] + (s + 1) * x[1] + (s + 2) * x[2], all = l >= 1 && Math.random() < 0.5;
      var T = 'Line plot: ' + x[0] + ' students read ' + s + (s === 1 ? ' book, ' : ' books, ') + x[1] + ' read ' + (s + 1) + ' books, ' + x[2] + ' read ' + (s + 2) + ' books. ';
      return all ? mk({ q: T + 'How many books did they read in all?', a: books, w: [[n, 'That is how many students there are.'], [3 * s + 3, 'Count each X, not just the numbers on the line.'], books + s], h: 'Multiply students × books for each number. Then add.', e: x[0] + ' × ' + s + ' + ' + x[1] + ' × ' + (s + 1) + ' + ' + x[2] + ' × ' + (s + 2) + ' = ' + books + '.' })
        : mk({ q: T + 'How many students are on the plot?', a: n, w: [[books, 'That is how many books they read.'], [3 * s + 3, 'Count the X marks, not the numbers on the line.'], n + 1], h: 'Each X is one student. Count every X.', e: x[0] + ' + ' + x[1] + ' + ' + x[2] + ' = ' + n + ' students.' });
    },
    line: function (l) {
      var a = ri(40, 60), b = a + ri(3, 9), d = b + ri(3, 9), whole = l === 0 || Math.random() < 0.5, x = whole ? a : b;
      return mk({ q: 'Line graph: 8 am is ' + a + '°, 10 am is ' + b + '°, noon is ' + d + '°. How many degrees did it go up from ' + (whole ? '8 am' : '10 am') + ' to noon?', a: d - x,
        w: [[d, 'That is the noon temperature. Find how much it changed.'], [b - a, 'That is the change from 8 am to 10 am.'], [whole ? d - b : d - a, 'Check the starting time.']], h: 'Change = end − start.', e: d + ' − ' + x + ' = ' + (d - x) + ' degrees.' });
    }
  };

  /* ===================== Unit 1: volume ===================== */
  function dims(l) { var m = L(l, [5, 8, 12]); return [ri(2, m), ri(2, m), ri(2, m)]; }
  var u1 = {
    layers: function (l) {
      var w = ri(2, L(l, [3, 5, 6])), b = w * ri(2, L(l, [4, 6, 8])), h = ri(2, L(l, [5, 8, 10]));
      return mk({ q: 'The bottom layer of a box has ' + b + ' cubes. The box is ' + h + ' layers tall. How many cubes fill the box?', a: b * h,
        w: [[b + h, 'Every layer has ' + b + ' cubes. Multiply, do not add.'], [b * (h - 1), 'You missed one layer.'], b * (h + 1)], h: 'Cubes in one layer × number of layers.', e: b + ' × ' + h + ' = ' + b * h + ' cubes.' });
    },
    lwh: function (l) {
      var d = dims(l), x = d[0], y = d[1], z = d[2], v = x * y * z;
      return mk({ q: 'A box is ' + x + ' long, ' + y + ' wide and ' + z + ' tall. What is its volume in cubic units?', a: v,
        w: [[x + y + z, 'Volume is multiply, not add.'], [x * y, 'That is one layer. Multiply by the height too.'], [2 * (x * y + y * z + x * z), 'That is the outside of the box, not the inside.']], h: 'Volume = length × width × height.', e: x + ' × ' + y + ' × ' + z + ' = ' + v + '.' });
    },
    base: function (l) {
      var B = ri(6, L(l, [15, 25, 40])), h = ri(2, L(l, [5, 9, 12]));
      return mk({ q: 'The base of a prism has an area of ' + B + ' square cm. It is ' + h + ' cm tall. What is its volume in cubic cm?', a: B * h,
        w: [[B + h, 'Multiply the base by the height.'], [B * h * 2, 'Multiply just once.'], B * (h - 1)], h: 'Volume = area of the base × height.', e: B + ' × ' + h + ' = ' + B * h + '.' });
    },
    missing: function (l) {
      var d = dims(l), v = d[0] * d[1] * d[2];
      return mk({ q: 'A box has a volume of ' + v + ' cubic ft. It is ' + d[0] + ' ft long and ' + d[1] + ' ft wide. How tall is it, in feet?', a: d[2],
        w: [[d[0] * d[1], 'That is the area of the base. Now divide the volume by it.'], [d[1] * d[2], 'Divide by the width too.'], d[2] + 1], h: 'Multiply length × width first. What times that makes the volume?', e: d[0] + ' × ' + d[1] + ' = ' + d[0] * d[1] + ', and ' + v + ' ÷ ' + d[0] * d[1] + ' = ' + d[2] + '.' });
    },
    combined: function (l) {
      var m = L(l, [4, 5, 7]), a = [ri(2, m), ri(2, m), ri(2, m)], b = [ri(2, m), ri(2, m), ri(2, m)], A = a[0] * a[1] * a[2], B = b[0] * b[1] * b[2];
      return mk({ q: 'A figure is made of two boxes: ' + a.join(' × ') + ' and ' + b.join(' × ') + '. What is the total volume?', a: A + B,
        w: [[A, 'That is only the first box.'], [B, 'That is only the second box.'], [A * B, 'Add the two volumes. Do not multiply them.']], h: 'Find the volume of each box. Then add.', e: A + ' + ' + B + ' = ' + (A + B) + '.' });
    }
  };

  /* ===================== Mini-unit: order of operations ===================== */
  var u1a = {
    paren: function (l) {
      var m = L(l, [6, 9, 12]), a = ri(2, m), b = ri(2, m), k = ri(2, m), t = ri(0, 2);
      if (t === 0) return mk({ q: '(' + a + ' + ' + b + ') × ' + k + ' = ?', a: (a + b) * k, w: [[a + b * k, 'Do the parentheses first.'], [a * k + b, 'Multiply the whole group by ' + k + '.'], a + b + k], h: 'Parentheses first. Then multiply.', e: '(' + (a + b) + ') × ' + k + ' = ' + (a + b) * k + '.' });
      if (t === 1) { var x = a + b; return mk({ q: k + ' × (' + x + ' − ' + a + ') = ?', a: k * b, w: [[k * x - a, 'Do the parentheses first.'], [k * (x + a), 'That sign means subtract.'], k + b], h: 'Subtract inside the parentheses first.', e: k + ' × ' + b + ' = ' + k * b + '.' }); }
      var s = k * b, p = ri(1, s - 1); return mk({ q: '(' + p + ' + ' + (s - p) + ') ÷ ' + k + ' = ?', a: b, w: [[s, 'Now divide by ' + k + '.'], b + 1, b + k, s - k], h: 'Add inside the parentheses first. Then divide.', e: s + ' ÷ ' + k + ' = ' + b + '.' });
    },
    words: function (l) {
      var m = L(l, [9, 12, 20]), a = ri(4, m), b = ri(2, a - 1), k = ri(2, 9), t = ri(0, 2);
      if (t === 0) return mk({ q: 'Which expression means “' + k + ' times the sum of ' + a + ' and ' + b + '”?', a: k + ' × (' + a + ' + ' + b + ')', w: [['(' + k + ' × ' + a + ') + ' + b, 'The sum goes in parentheses, so it is done first.'], k + ' + (' + a + ' × ' + b + ')', k + ' × (' + a + ' − ' + b + ')'], h: 'Sum means add. Put the sum in parentheses.', e: 'Sum = add first, then multiply by ' + k + '.' });
      if (t === 1) return mk({ q: 'Which expression means “' + k + ' times the difference of ' + a + ' and ' + b + '”?', a: k + ' × (' + a + ' − ' + b + ')', w: [['(' + k + ' × ' + a + ') − ' + b, 'The difference goes in parentheses, so it is done first.'], k + ' × (' + a + ' + ' + b + ')', k + ' − (' + a + ' × ' + b + ')'], h: 'Difference means subtract. Put it in parentheses.', e: 'Difference = subtract first, then multiply by ' + k + '.' });
      return mk({ q: 'Which expression means “subtract ' + k + ' from the product of ' + a + ' and ' + b + '”?', a: '(' + a + ' × ' + b + ') − ' + k, w: [[k + ' − (' + a + ' × ' + b + ')', 'Start with the product. Then take ' + k + ' away.'], '(' + a + ' + ' + b + ') − ' + k, a + ' × (' + b + ' + ' + k + ')'], h: 'Product means multiply. Start with the product.', e: 'Multiply first, then take ' + k + ' away.' });
    },
    noparen: function (l) {
      var m = L(l, [6, 9, 12]), a = ri(3, m + 8), b = ri(2, m), k = ri(2, 9), t = ri(0, 2);
      if (t === 0) return mk({ q: a + ' + ' + b + ' × ' + k + ' = ?', a: a + b * k, w: [[(a + b) * k, 'Multiply before you add.'], a + b + k, [a * b + k, 'Multiply ' + b + ' × ' + k + ' first.']], h: 'No parentheses? Multiply or divide first.', e: a + ' + ' + b * k + ' = ' + (a + b * k) + '.' });
      if (t === 1) { var A = b * k + a; return mk({ q: A + ' − ' + b + ' × ' + k + ' = ?', a: a, w: [[(A - b) * k, 'Multiply before you subtract.'], A - b - k, b * k], h: 'Multiply first. Then subtract.', e: A + ' − ' + b * k + ' = ' + a + '.' }); }
      return mk({ q: b * k + ' ÷ ' + k + ' + ' + a + ' = ?', a: b + a, w: [[b * a, 'After you divide, add.'], b * k + a, b * k - k + a, b], h: 'Divide first. Then add.', e: b + ' + ' + a + ' = ' + (b + a) + '.' });
    },
    equal: function (l) {
      var k = ri(3, L(l, [6, 9, 12])), a = L(l, [10, pick([10, 20, 30]), pick([20, 40, 50])]), b = ri(2, 9); while (k + a * b === k * (a + b)) b = ri(2, 9);
      return mk({ q: 'Which is equal to ' + k + ' × ' + (a + b) + '?', a: '(' + k + ' × ' + a + ') + (' + k + ' × ' + b + ')', w: [['(' + k + ' × ' + a + ') + ' + b, 'Multiply both parts by ' + k + '.'], k + ' + (' + a + ' × ' + b + ')', '(' + k + ' + ' + a + ') × (' + k + ' + ' + b + ')'], h: 'Break ' + (a + b) + ' into ' + a + ' + ' + b + '. Multiply each part by ' + k + '.', e: k * a + ' + ' + k * b + ' = ' + k * (a + b) + '.' });
    }
  };

  /* ===================== Unit 2: fractions as quotients, fraction × ===================== */
  function prop(cap) { var d = ri(2, cap), n = ri(1, d - 1), r = red(n, d); return r; }
  var u2 = {
    equiv: function (l) {
      var f = prop(L(l, [5, 6, 8])), k = ri(2, L(l, [3, 4, 6])), n = f[0], d = f[1];
      return mk({ q: 'Which fraction is equal to ' + n + '/' + d + '?', a: n * k + '/' + d * k, w: [[(n + k) + '/' + (d + k), 'Multiply the top and bottom by the same number. Do not add.'], [n + '/' + d * k, 'Multiply the top too.'], [n * k + '/' + d, 'Multiply the bottom too.']], h: 'Multiply top and bottom by the same number.', e: n + ' × ' + k + ' = ' + n * k + ' and ' + d + ' × ' + k + ' = ' + d * k + '.' });
    },
    mixed: function (l) {
      var f = prop(L(l, [4, 6, 8])), w = ri(1, L(l, [3, 5, 8])), n = f[0], d = f[1], N = w * d + n;
      if (Math.random() < 0.5) return mk({ q: 'Write ' + N + '/' + d + ' as a mixed number.', a: w + ' ' + n + '/' + d, w: [[(w + 1) + ' ' + n + '/' + d, 'Too many wholes. ' + d + '/' + d + ' makes 1.'], n > 0 && d > 2 ? w + ' ' + (n === 1 ? 2 : n - 1) + '/' + d : (w + 2) + ' 1/' + d, n + ' ' + (w < d ? w : 1) + '/' + d], h: 'How many ' + d + 's fit in ' + N + '? What is left?', e: N + ' ÷ ' + d + ' = ' + w + ' with ' + n + ' left, so ' + w + ' ' + n + '/' + d + '.' });
      return mk({ q: 'Write ' + w + ' ' + n + '/' + d + ' as a fraction greater than 1.', a: N + '/' + d, w: [[(w + n) + '/' + d, 'Multiply ' + w + ' × ' + d + ' first. Then add ' + n + '.'], [w * n + '/' + d, 'Multiply the whole by the bottom number.'], (N + 1) + '/' + d], h: 'Whole × bottom, then add the top.', e: w + ' × ' + d + ' + ' + n + ' = ' + N + ', so ' + N + '/' + d + '.' });
    },
    share: function (l) {
      var p = ri(2, L(l, [5, 8, 12])), t = ri(1, L(l, [4, 9, 15])); if (t % p === 0) t++;
      var T = pick([['pizzas', 'friends'], ['sandwiches', 'kids'], ['yards of ribbon', 'students']]);
      if (t === 1) T = ['pizza', 'friends'];
      return mk({ q: p + ' ' + T[1] + ' share ' + t + ' ' + T[0] + ' equally. How much does each one get?', a: ff(t, p), den: p, frac: 1, w: [[ff(p, t), 'Divide what is shared by how many people.'], [ff(1, p), 'That is the share from just 1.'], ff(t, p + 1)], h: 'Things shared ÷ people. The things go on top. The people go on the bottom.', e: t + ' ÷ ' + p + ' = ' + t + '/' + p + (ff(t, p) !== t + '/' + p ? ' = ' + ff(t, p) : '') + '.' });
    },
    quotient: function (l) {
      var b = ri(2, L(l, [6, 9, 12])), a = ri(1, L(l, [6, 10, 15])); if (a === b) a++;
      return mk({ q: 'Which division is the same as ' + a + '/' + b + '?', a: a + ' ÷ ' + b, w: [[b + ' ÷ ' + a, 'The top number is what gets divided.'], a + ' × ' + b, a + ' − ' + b], h: 'The fraction bar means divide: top ÷ bottom.', e: a + '/' + b + ' means ' + a + ' ÷ ' + b + '.' });
    },
    ofnum: function (l) {
      var f = prop(L(l, [5, 6, 9])), k = ri(2, L(l, [5, 8, 12])), n = f[0], d = f[1], W = d * k;
      return mk({ q: 'What is ' + n + '/' + d + ' of ' + W + '?', a: n * k, w: [[k, 'That is 1/' + d + ' of ' + W + '.'], [W - n, 'Split ' + W + ' into ' + d + ' equal groups.'], (n + 1) * k, (d - n) * k], h: 'Split ' + W + ' into ' + d + ' groups. Take ' + n + (n === 1 ? ' group.' : ' groups.'), e: W + ' ÷ ' + d + ' = ' + k + ', and ' + n + ' × ' + k + ' = ' + n * k + '.' });
    },
    fxw: function (l) {
      var f = prop(L(l, [5, 8, 10])), w = ri(2, L(l, [5, 8, 12])), n = f[0], d = f[1];
      return mk({ q: w + ' × ' + n + '/' + d + ' = ?', a: ff(w * n, d), den: d, frac: 1, w: [[ff(n, d * w), 'Multiply the top, not the bottom.'], [ff(w * d + n, d), 'That is ' + w + ' plus ' + n + '/' + d + '. This says times.'], ff(w * n + 1, d), ff(w + n, d)], h: 'Multiply ' + w + ' × ' + n + '. Keep the ' + d + ' on the bottom.', e: w + ' × ' + n + ' = ' + w * n + ', so ' + w * n + '/' + d + (ff(w * n, d) !== w * n + '/' + d ? ' = ' + ff(w * n, d) : '') + '.' });
    },
    area: function (l) { return fxf(l, [4, 5, 6], true); }
  };
  function fxf(l, caps, ctx) {
    var a = prop(L(l, caps)), b = prop(L(l, caps)), n = a[0] * b[0], d = a[1] * b[1], A = a.join('/'), B = b.join('/');
    var T = ctx ? pick(['What is ' + A + ' of ' + B + '?', 'A rectangle is ' + A + ' yard by ' + B + ' yard. What is its area in square yards?']) : A + ' × ' + B + ' = ?';
    return mk({ q: T, a: ff(n, d), den: d, frac: 1, w: [[ff(a[0] + b[0], a[1] + b[1]), 'Multiply the tops and the bottoms. Do not add.'], [ff(a[0] * b[1], a[1] * b[0]), 'Go straight across. Do not flip.'], ff(n + 1, d), ff(n, a[1] + b[1])], h: 'Top × top. Bottom × bottom.', e: a[0] + ' × ' + b[0] + ' = ' + n + ' and ' + a[1] + ' × ' + b[1] + ' = ' + d + ', so ' + n + '/' + d + (ff(n, d) !== n + '/' + d ? ' = ' + ff(n, d) : '') + '.' });
  }

  /* ===================== Unit 3: multiply and divide fractions ===================== */
  var u3 = {
    fxf: function (l) { return fxf(l, [5, 8, 10], false); },
    wxm: function (l) {
      var f = prop(L(l, [3, 5, 8])), w = ri(1, L(l, [3, 4, 6])), k = ri(2, L(l, [4, 6, 8])), n = f[0], d = f[1], N = w * d + n;
      return mk({ q: k + ' × ' + w + ' ' + n + '/' + d + ' = ?', a: ff(k * N, d), den: d, frac: 1, w: [[ff(k * w * d + n, d), 'Multiply the fraction part by ' + k + ' too.'], [ff(w * d + k * n, d), 'Multiply the whole part by ' + k + ' too.'], ff(k * N + 1, d)], h: 'Multiply the whole part. Multiply the fraction part. Add.', e: k + ' × ' + w + ' = ' + k * w + ' and ' + k + ' × ' + n + '/' + d + ' = ' + ff(k * n, d) + '. Together: ' + ff(k * N, d) + '.' });
    },
    size: function (l) {
      var W = ri(4, L(l, [12, 20, 40])), d = ri(3, 9), S = shuf([[ri(d + 1, d + 4) + '/' + d, 1], [ri(1, d - 1) + '/' + d, -1]]), up = Math.random() < 0.5, good = S.filter(function (x) { return (x[1] > 0) === up; })[0][0];
      var others = [], t = 0; while (others.length < 2 && t++ < 60) { var e = ri(3, 9), x = (up ? ri(1, e - 1) : ri(e + 1, e + 4)) + '/' + e; if (!others.concat([good]).some(function (y) { return same(x, y); })) others.push(x); }
      others.push(d + '/' + d);
      return mk({ q: 'Do not multiply! Which product is ' + (up ? 'GREATER' : 'LESS') + ' than ' + W + '?', a: W + ' × ' + good, w: others.map(function (x) { return [W + ' × ' + x, val(x) === 1 ? x + ' equals 1, so the product stays ' + W + '.' : 'Is ' + x + ' more than 1 or less than 1?']; }), h: 'Times more than 1 makes it bigger. Times less than 1 makes it smaller.', e: good + ' is ' + (up ? 'more' : 'less') + ' than 1, so the product is ' + (up ? 'greater' : 'less') + ' than ' + W + '.' });
    },
    wdu: function (l) {
      var w = ri(2, L(l, [5, 9, 12])), n = ri(2, L(l, [5, 8, 12])), ctx = Math.random() < 0.5;
      return mk({ q: ctx ? 'You have ' + w + ' feet of rope. How many 1/' + n + '-foot pieces can you cut?' : w + ' ÷ 1/' + n + ' = ?', a: w * n, w: [[ff(w, n), 'Small pieces means you get MORE of them.'], [ff(1, w * n), 'You are counting pieces, so it is a whole number.'], w + n, w * n - w], h: 'How many 1/' + n + 's are in 1? How many in ' + w + '?', e: 'There are ' + n + ' in each whole: ' + w + ' × ' + n + ' = ' + w * n + '.' });
    },
    udw: function (l) {
      var n = ri(2, L(l, [5, 8, 12])), w = ri(2, L(l, [4, 7, 10])), ctx = Math.random() < 0.5;
      return mk({ q: ctx ? w + ' friends share 1/' + n + ' of a pizza equally. How much of the whole pizza does each one get?' : '1/' + n + ' ÷ ' + w + ' = ?', a: ff(1, n * w), w: [[ff(w, n), 'Sharing makes the piece smaller, not bigger.'], [ff(1, n + w), 'Multiply ' + n + ' × ' + w + '. Do not add.'], c(n * w), ff(1, n)], h: 'Cut 1/' + n + ' into ' + w + ' smaller pieces.', e: 'The bottom number is ' + n + ' × ' + w + ' = ' + n * w + ', so 1/' + n * w + '.' });
    },
    which: function (l) {
      var n = ri(2, 6), w = ri(2, 9), t = ri(0, 2), S = ['1/' + n + ' ÷ ' + w, w + ' ÷ 1/' + n, w + ' × 1/' + n];
      var Q = [['1/' + n + ' pound of nuts is split into ' + w + ' equal bags.', '1/' + n + ' is what gets split.'], [w + ' pounds of clay is cut into 1/' + n + '-pound balls. How many balls?', w + ' is what gets cut up.'], [w + ' bags each hold 1/' + n + ' pound of nuts. How many pounds in all?', 'Equal groups means multiply.']][t];
      return mk({ q: 'Which matches? ' + Q[0], a: S[t], w: S.filter(function (x, i) { return i !== t; }).map(function (x) { return [x, Q[1]]; }).concat([w + ' + 1/' + n]), h: 'What is being split? Or are there equal groups?', e: Q[1] });
    }
  };

  /* ===================== Unit 4: multi-digit × and ÷ ===================== */
  /* easy numbers to divide by: tens and even numbers. Students take out 10 groups at a time. Nothing bigger than 999. */
  var NICE = [null, [20, 30, 40, 50, 20, 30, 12], [20, 30, 40, 12, 14, 16, 18, 22, 24]];
  var u4 = {
    est: function (l) {
      var a = ri(3, 9) * 10 + pick([-2, -1, 1, 2]), k = l ? ri(2, 9) * 10 + pick([-2, -1, 1, 2]) : ri(3, 9), A = Math.round(a / 10) * 10, K = l ? Math.round(k / 10) * 10 : k;
      return mk({ q: 'Best estimate: about how much is ' + a + ' × ' + k + '?', a: c(A * K), w: [[c(A * K * 10), 'Too many zeros.'], [c(A * K / 10), 'Too few zeros.'], [c(A + K), 'Multiply the rounded numbers.']], h: 'Round to the nearest ten. Then multiply.', e: A + ' × ' + K + ' = ' + c(A * K) + '.' });
    },
    mult: function (l) {
      var a = l === 0 ? ri(12, 49) : l === 1 ? ri(23, 99) : ri(112, 689), b = l === 0 ? ri(3, 9) : l === 1 ? ri(12, 49) : ri(12, 59), p = a * b, t = Math.floor(b / 10), o = b % 10;
      return mk({ q: a + ' × ' + b + ' = ?', a: c(p), w: b > 9 ? [[c(a * t + a * o), 'The ' + t + ' in ' + b + ' is worth ' + t * 10 + '.'], [c(a * t * 10), o ? 'You still need ' + a + ' × ' + o + '.' : ''], c(p + 100), c(p - 10)] : [[c(Math.floor(a / 10) * b + (a % 10) * b), 'The ' + Math.floor(a / 10) + ' in ' + a + ' is worth ' + Math.floor(a / 10) * 10 + '.'], c(p + b), c(p - 10), c(p + 10)],
        h: b > 9 ? 'Break ' + b + ' into ' + t * 10 + (o ? ' + ' + o : '') + '. Multiply each part. Add.' : 'Multiply the tens. Multiply the ones. Add.', e: b > 9 ? c(a * t * 10) + ' + ' + c(a * o) + ' = ' + c(p) + '.' : Math.floor(a / 10) * 10 * b + ' + ' + (a % 10) * b + ' = ' + c(p) + '.' });
    },
    div: function (l) {
      var k = l === 0 ? ri(3, 9) : pick(NICE[l === 1 ? 1 : 2]), q = l === 0 ? ri(12, 45) : ri(11, Math.min(l === 1 ? 25 : 34, Math.floor(999 / k))); if (l && k % 10 && q % 10 > 5) q -= 4; var D = k * q;
      return mk({ q: c(D) + ' ÷ ' + k + ' = ?', a: q, w: [[q * 10, 'Check: that times ' + k + ' is too big.'], q + 1, q - 1, q + 10], h: l ? 'Take out 10 groups of ' + k + ' first. Just put a 0 on the end of ' + k + '. Subtract, and keep going.' : 'What times ' + k + ' makes ' + c(D) + '? Try ' + k + ' × ' + (q % 10 ? Math.floor(q / 10) * 10 : q > 10 ? q - 10 : 5) + ' first.', e: k + ' × ' + q + ' = ' + c(D) + '.' });
    },
    rem: function (l) {
      var k = l < 2 ? ri(3, 9) : pick(NICE[2]), q = ri(5, Math.min(L(l, [12, 30, 34]), Math.floor(999 / k) - 1)), r = ri(1, k - 1), D = k * q + r, S = function (a, b) { return a + ' R ' + b; };
      return mk({ q: c(D) + ' ÷ ' + k + ' = ? (quotient and remainder)', a: S(q, r), w: [[S(q - 1, r + k), 'The remainder must be less than ' + k + '. One more group fits.'], [S(q, r === 1 ? 2 : r - 1), 'Check the leftover: ' + k + ' × ' + q + ' + ? = ' + D + '.'], [S(q + 1, r), k + ' × ' + (q + 1) + ' is more than ' + D + '.']], h: 'How many whole groups of ' + k + ' fit? What is left over?', e: k + ' × ' + q + ' = ' + k * q + ', and ' + D + ' − ' + k * q + ' = ' + r + '.' });
    },
    story: function (l) {
      var k = ri(3, 9), q = ri(6, L(l, [12, 20, 30])), r = ri(1, k - 1), D = k * q + r, t = ri(0, 2);
      var Q = [[D + ' students go on a trip. Each van holds ' + k + '. How many vans are needed?', q + 1, 'The ' + r + ' left over still need a van. Add 1.'], [D + ' pencils are packed ' + k + ' to a box. How many boxes are FULL?', q, 'The ' + r + ' left over do not fill a box.'], [D + ' stickers are shared equally by ' + k + ' kids. How many are LEFT OVER?', r, 'The question asks for the remainder.']][t];
      return mk({ q: Q[0], a: Q[1], w: [q, q + 1, r].filter(function (x) { return x !== Q[1]; }).map(function (x) { return [x, Q[2]]; }).concat([q + 2, q + 3]), h: 'Divide first. Then think: what does the remainder mean here?', e: D + ' ÷ ' + k + ' = ' + q + ' R ' + r + '. ' + Q[2] });
    },
    two: function (l) {
      var a = ri(4, L(l, [9, 15, 25])), b = ri(5, L(l, [12, 25, 40])), k = ri(3, a * b - 5 > 30 ? 30 : a * b - 5), p = a * b;
      if (Math.random() < 0.5) return mk({ q: 'You buy ' + a + ' boxes of apples with ' + b + ' in each box. You give away ' + k + '. How many are left?', a: c(p - k), w: [[c(p), 'Now take away the ' + k + '.'], [c(p + k), '“Give away” means subtract.'], c(p - k + 10)], h: 'Step 1: multiply. Step 2: subtract.', e: c(p) + ' − ' + k + ' = ' + c(p - k) + '.' });
      return mk({ q: 'You save $' + b + ' a week for ' + a + ' weeks. Then you get $' + k + ' more. How many dollars do you have?', a: c(p + k), w: [[c(p), 'Now add the $' + k + '.'], [a + b + k, 'Multiply for the weeks first.'], c(p + k + 10), c(p - k)], h: 'Step 1: multiply. Step 2: add.', e: c(p) + ' + ' + k + ' = ' + c(p + k) + '.' });
    }
  };

  /* ===================== Unit 5: place value and decimals ===================== */
  function P10(p) { return String(p).length - 1; }
  var u5 = {
    tenx: function (l) {
      var d = ri(2, 9), up = Math.random() < 0.5, N = l === 0 ? ['tens', 'ones', d * 11] : pick([['tenths', 'hundredths', dec(d * 110)], ['ones', 'tenths', dec(d * 1100)], ['hundreds', 'tens', d * 110]]);
      return mk({ q: 'In ' + N[2] + ', the ' + d + ' in the ' + (up ? N[0] : N[1]) + ' place is ___ the ' + d + ' in the ' + (up ? N[1] : N[0]) + ' place.', a: up ? '10 times' : '1/10 of', w: [[up ? '1/10 of' : '10 times', up ? 'Which place is worth more? Moving left makes a digit worth more.' : 'Which place is worth less? Moving right makes a digit worth less.'], '100 times', 'the same as'], h: 'Write what each ' + d + ' is worth. Is the first one worth more or less?', e: 'The ' + N[0] + ' place is 10 times the ' + N[1] + ' place.' });
    },
    expand: function (l) {
      var w = ri(2, L(l, [9, 40, 90])), t = ri(1, 9), h = l === 0 ? 0 : ri(1, 9), m = l >= 2 ? ri(1, 9) : 0, z = l >= 1 && Math.random() < 0.35; if (z) t = 0;
      var v = w * 1000 + t * 100 + h * 10 + m, parts = [w + ' × 1']; if (t) parts.push(t + ' × 0.1'); if (h) parts.push(h + ' × 0.01'); if (m) parts.push(m + ' × 0.001');
      return mk({ q: 'Write as a decimal: ' + parts.join(' + '), a: dec(v), deci: 1, w: [z ? [dec(w * 1000 + h * 100 + m * 10), 'There are no tenths. Put a 0 there.'] : [dec(w * 1000 + t * 10 + h), 'Tenths go right after the point.'], h && t && h !== t ? dec(w * 1000 + h * 100 + t * 10 + m) : dec(v + 100), dec(w * 100 + t * 10 + h)], h: '0.1 is tenths, 0.01 is hundredths, 0.001 is thousandths.', e: 'The number is ' + dec(v) + '.' });
    },
    compare: function (l) {
      var w = ri(0, 9) * 1000, s = [], t = 0; if (!w && l === 0) w = 1000;
      while (s.length < 4 && t++ < 200) { var x = w + [ri(1, 9) * 100, ri(10, 99) * 10, ri(100, 999)][s.length % (l === 0 ? 2 : 3)]; if (s.indexOf(x) < 0) s.push(x); }
      var big = Math.random() < 0.5, A = big ? Math.max.apply(null, s) : Math.min.apply(null, s);
      return mk({ q: 'Which decimal is the ' + (big ? 'GREATEST' : 'LEAST') + '?', a: dec(A), deci: 1, w: s.filter(function (x) { return x !== A; }).map(function (x) { return [dec(x), 'More digits does not mean bigger. Look at the tenths first.']; }), h: 'Compare the tenths first. Then the hundredths.', e: dec(A) + ' is the ' + (big ? 'greatest' : 'least') + '. Compare place by place from the left.' });
    },
    round: function (l) {
      var v = ri(1100, 9899), to = L(l, [1000, pick([1000, 100]), pick([1000, 100, 10])]), nm = { 1000: 'whole number', 100: 'tenth', 10: 'hundredth' }[to]; if (v % to === 0) v += ri(1, 9);
      if (v % 10 === 0) v += ri(1, 9);
      var dn = Math.floor(v / to) * to, r = v - dn >= to / 2 ? dn + to : dn;
      return mk({ q: 'Round ' + dec(v) + ' to the nearest ' + nm + '.', a: dec(r), deci: 1, w: [[dec(r === dn ? dn + to : dn), 'Look at the next digit. 5 or more goes up.'], dec(r + to), r > to ? dec(r - to) : dec(r + 2 * to)], h: 'Look at the digit just to the right. 5 or more: go up. 4 or less: stay.', e: dec(v) + ' is closer to ' + dec(r) + '.' });
    },
    powers: function (l) {
      var p = pick(L(l, [[10, 100], [10, 100, 1000], [10, 100, 1000]])), m = Math.random() < 0.5, v, r;
      if (m) { v = ri(11, 999) * 10; r = v * p; } else { r = ri(2, l === 0 ? 99 : 999); while (r * p > 9999999) r = ri(2, 99); if (l === 0) r *= 10; v = r * p; }
      return mk({ q: dec(v) + (m ? ' × ' : ' ÷ ') + c(p) + ' = ?', a: dec(r), deci: 1, w: [[dec(m ? r / 10 : r * 10), 'Count the zeros in ' + c(p) + '.'], m ? [dec(r * 10), 'Count the zeros in ' + c(p) + '.'] : [dec(v * 10), 'Divide makes it smaller.'], m ? dec(v + p * 1000) : dec(v)], h: 'Digits move ' + P10(p) + (P10(p) === 1 ? ' place ' : ' places ') + (m ? 'left. The number gets bigger.' : 'right. The number gets smaller.'), e: 'Move ' + P10(p) + (P10(p) === 1 ? ' place' : ' places') + ': ' + dec(r) + '.' });
    },
    add: function (l) { return addsub(l, false); },
    sub: function (l) { return addsub(l, true); },
    dxw: function (l) {
      var u = l === 0 ? 100 : 10, a = l === 0 ? ri(2, 29) * 100 : ri(12, 199) * 10, w = ri(2, 9), r = a * w; if (a % 1000 === 0) a += u, r = a * w;
      return mk({ q: dec(a) + ' × ' + w + ' = ?', a: dec(r), deci: 1, w: [[dec(r * 10), 'Check the point: about ' + Math.round(a / 1000) + ' × ' + w + '.'], [dec(r / 10), 'Check the point: about ' + Math.round(a / 1000) + ' × ' + w + '.'], [dec(a + w * 1000), 'This says times, not plus.']], h: 'Multiply like whole numbers. Then place the point.', e: a / u + ' × ' + w + ' = ' + (a / u) * w + (u === 100 ? ' tenths' : ' hundredths') + ' = ' + dec(r) + '.' });
    },
    dxd: function (l) {
      var a = l < 2 ? ri(2, 9) : ri(11, 49), b = ri(2, 9), r = a * b * 10; if (a % 10 === 0) a++, r = a * b * 10;
      return mk({ q: dec(a * 100) + ' × ' + dec(b * 100) + ' = ?', a: dec(r), deci: 1, w: [[dec(r * 10), 'Tenths × tenths = hundredths.'], [dec(r * 100), 'Where does the point go?'], dec(a * 100 + b * 100)], h: 'Tenths × tenths makes hundredths.', e: a + ' × ' + b + ' = ' + a * b + ' hundredths = ' + dec(r) + '.' });
    },
    ddw: function (l) {
      var w = ri(2, L(l, [5, 9, 12])), u = l === 0 ? 100 : 10, r = l === 0 ? ri(2, 29) * 100 : ri(11, 149) * 10, v = r * w; if (v % 1000 === 0) r += u, v = r * w;
      return mk({ q: dec(v) + ' ÷ ' + w + ' = ?', a: dec(r), deci: 1, w: [[dec(r * 10), 'Check: multiply it by ' + w + '.'], [r >= 100 ? dec(r / 10) : dec(r + 100), 'Check: multiply it by ' + w + '.'], dec(r + u), dec(v)], h: 'Divide like whole numbers. Line up the point.', e: dec(r) + ' × ' + w + ' = ' + dec(v) + '.' });
    },
    wdd: function (l) {
      var w = ri(2, L(l, [9, 15, 30])), h = l > 0 && Math.random() < 0.5, k = h ? 100 : 10;
      return mk({ q: w + ' ÷ ' + (h ? '0.01' : '0.1') + ' = ?', a: c(w * k), w: [[dec(w * 1000 / k), 'How many ' + (h ? 'hundredths' : 'tenths') + ' fit in ' + w + '? It is a lot!'], [c(w * (h ? 10 : 100)), 'One whole has ' + k + ' ' + (h ? 'hundredths' : 'tenths') + '.'], w], h: 'There are ' + k + (h ? ' hundredths' : ' tenths') + ' in 1. How many in ' + w + '?', e: w + ' × ' + k + ' = ' + c(w * k) + '.' });
    }
  };
  function addsub(l, sub) {
    var a = l === 0 ? ri(11, 99) * 100 : ri(101, 1999) * 10, b = l === 0 ? ri(2, 89) * 100 : pick([ri(2, 99) * 100, ri(11, 999) * 10]); if (sub && b > a) { var t = a; a = b; b = t; } if (sub && a === b) a += 300;
    var r = sub ? a - b : a + b, bad = function () { var A = dec(a).replace('.', ''), B = dec(b).replace('.', ''), dA = (dec(a).split('.')[1] || '').length, dB = (dec(b).split('.')[1] || '').length; if (dA === dB) return null; var m = Math.max(dA, dB), x = sub ? +A - +B : +A + +B; return x > 0 ? dec(x * Math.pow(10, 3 - m)) : null; }();
    return mk({ q: dec(a) + (sub ? ' − ' : ' + ') + dec(b) + ' = ?', a: dec(r), deci: 1, w: [bad ? [bad, 'Line up the decimal points, not the last digits.'] : dec(r + 1000), [dec(sub ? r + 1000 : Math.max(100, r - 1000)), sub ? 'Did you regroup?' : 'Did you carry the 1?'], dec(r + 100), r > 100 ? dec(r - 100) : dec(r + 200)], h: 'Line up the decimal points. Fill empty places with 0.', e: dec(a) + (sub ? ' − ' : ' + ') + dec(b) + ' = ' + dec(r) + '. ' + (sub ? 'Check: ' + dec(r) + ' + ' + dec(b) + ' = ' + dec(a) + '.' : 'The points line up.') });
  }

  /* ===================== Unit 6: add and subtract fractions (related denominators) ===================== */
  var FAM = [[[2, 4], [3, 6], [5, 10], [4, 8]], [[2, 4], [2, 8], [4, 8], [3, 6], [6, 12], [5, 10], [4, 12]], [[2, 8], [4, 8], [3, 12], [4, 12], [6, 12], [5, 10], [2, 10], [3, 6]]];
  function fr(d) { var n = ri(1, d - 1); while (gcd(n, d) > 1) n = ri(1, d - 1); return n; }
  function addf(l, sub, story) {
    var f = pick(L(l, FAM)), D = f[1], s = Math.random() < 0.5, a = [fr(f[0]), f[0]], b = [fr(f[1]), f[1]]; if (s) { var t = a; a = b; b = t; }
    var x = a[0] * D / a[1], y = b[0] * D / b[1]; if (sub && x === y) return addf(l, sub, story); if (sub && y > x) { t = a; a = b; b = t; t = x; x = y; y = t; }
    var r = sub ? x - y : x + y, A = a.join('/'), B = b.join('/'), op = sub ? ' − ' : ' + ', small = a[1] < D ? [A, x + '/' + D] : [B, y + '/' + D];
    var Q = story ? (sub ? ['You had ' + A + ' pound of clay and used ' + B + ' pound. How much is left?'] : ['You walked ' + A + ' mile, then ' + B + ' mile more. How many miles in all?']) : [A + op + B + ' = ?'];
    return mk({ q: Q[0], a: ff(r, D), den: D, frac: 1, w: [[sub ? (a[0] > b[0] && a[1] > b[1] ? ff(a[0] - b[0], a[1] - b[1]) : ff(x + y, D)) : ff(a[0] + b[0], a[1] + b[1]), sub ? 'Make the bottom numbers the same first.' : 'Do not add the bottom numbers. Make them the same first.'], [ff(sub ? Math.abs(a[0] - b[0]) || 1 : a[0] + b[0], D), 'Change ' + small[0] + ' to ' + small[1] + ' first.'], ff(r + 1, D)], h: small[0] + ' = ' + small[1] + '. Now the bottoms match.', e: x + '/' + D + op + y + '/' + D + ' = ' + r + '/' + D + (ff(r, D) !== r + '/' + D ? ' = ' + ff(r, D) : '') + '.' });
  }
  var u6 = {
    add: function (l) { return addf(l, false); },
    sub: function (l) { return addf(l, true); },
    toone: function (l) {
      var d = pick(L(l, [[3, 4, 5, 6], [5, 6, 8, 10], [8, 10, 12]])), n = ri(1, d - 1);
      return mk({ q: n + '/' + d + ' + ? = 1', a: (d - n) + '/' + d, den: d, frac: 1, w: [[n + '/' + d, '1 whole is ' + d + '/' + d + '.'], (d - n + 1 < d ? d - n + 1 : d - n - 1 || 1) + '/' + d, '1/' + (d + 1), '1/2'], h: '1 whole is ' + d + '/' + d + '.', e: d + ' − ' + n + ' = ' + (d - n) + ', so ' + (d - n) + '/' + d + '.' });
    },
    mixed: function (l) {
      var f = pick(L(l, FAM)), D = f[1], a = [ri(2, L(l, [4, 6, 9])), fr(f[0]), f[0]], b = [ri(1, a[0] - 1), fr(f[1]), f[1]], sub = Math.random() < 0.5;
      var x = a[0] * D + a[1] * D / a[2], y = b[0] * D + b[1], r = sub ? x - y : x + y, S = function (m) { return m[0] + ' ' + m[1] + '/' + m[2]; }, op = sub ? ' − ' : ' + ';
      if (sub && a[1] * D / a[2] < b[1] && l < 1) return u6.mixed(l);
      return mk({ q: S(a) + op + S(b) + ' = ?', a: ff(r, D), den: D, frac: 1, w: [[ff(r + D, D), 'Check the whole numbers.'], [ff((sub ? a[0] - b[0] : a[0] + b[0]) * D + (sub ? Math.abs(a[1] - b[1]) || 1 : a[1] + b[1]), D), 'Change ' + a[1] + '/' + a[2] + ' to ' + a[1] * D / a[2] + '/' + D + ' first.'], ff(r + 1, D)], h: a[1] + '/' + a[2] + ' = ' + a[1] * D / a[2] + '/' + D + '. Work with the fractions, then the wholes.', e: a[0] + ' ' + a[1] * D / a[2] + '/' + D + op + S(b) + ' = ' + ff(r, D) + '.' });
    },
    story: function (l) { return addf(l, Math.random() < 0.5, true); },
    times: function (l) { return Math.random() < 0.5 ? u3.fxf(l) : u2.fxw(l); }
  };

  /* ===================== Unit 7: coordinate plane, shapes, patterns ===================== */
  function pt(x, y) { return '(' + x + ', ' + y + ')'; }
  var SHAPES = [
    ['Which shape has 4 equal sides AND 4 right angles?', 'Square', ['Rhombus', 'Rectangle', 'Trapezoid'], 'A square has both.'],
    ['Which shape has exactly ONE pair of parallel sides?', 'Trapezoid', ['Parallelogram', 'Rectangle', 'Rhombus'], 'The others have two pairs of parallel sides.'],
    ['Which shape has 4 equal sides but does NOT need right angles?', 'Rhombus', ['Rectangle', 'Trapezoid', 'Square'], 'A square needs right angles. A rhombus does not.'],
    ['Which shape has 4 right angles but does NOT need 4 equal sides?', 'Rectangle', ['Square', 'Rhombus', 'Trapezoid'], 'A square needs equal sides. A rectangle does not.'],
    ['Which one is always TRUE?', 'A square is a rectangle.', ['A rectangle is a square.', 'A trapezoid is a parallelogram.', 'A rhombus is a square.'], 'A square has 4 right angles, so it is a rectangle too.'],
    ['Which one is always TRUE?', 'A rectangle is a parallelogram.', ['A parallelogram is a rectangle.', 'A trapezoid is a rectangle.', 'A rectangle is a square.'], 'A rectangle has two pairs of parallel sides.'],
    ['Which one is always TRUE?', 'A square is a rhombus.', ['A rhombus is a square.', 'A rectangle is a rhombus.', 'A trapezoid is a square.'], 'A square has 4 equal sides, so it is a rhombus too.']
  ];
  var u7 = {
    point: function (l) {
      var m = L(l, [8, 10, 12]), x = ri(0, m), y = ri(0, m); while (x === y) y = ri(0, m);
      return mk({ zero: 1, q: 'Start at (0, 0). Go ' + x + ' right and ' + y + ' up. Where are you?', a: pt(x, y), w: [[pt(y, x), 'Right comes first, then up.'], pt(x + 1, y), pt(x, y + 1)], h: '(right, up)', e: 'Right ' + x + ' is x. Up ' + y + ' is y.' });
    },
    dist: function (l) {
      var m = L(l, [8, 10, 12]), s = ri(1, m), p = ri(0, m - 3), q = ri(p + 2, m), hz = Math.random() < 0.5;
      return mk({ q: 'How many units from ' + (hz ? pt(p, s) + ' to ' + pt(q, s) : pt(s, p) + ' to ' + pt(s, q)) + '?', a: q - p, w: [[q + p, 'Subtract to find how far.'], [q, 'Start from ' + p + ', not from 0.'], q - p + 1], h: 'One number stays the same. Subtract the other two.', e: q + ' − ' + p + ' = ' + (q - p) + '.' });
    },
    shapes: function () { var s = pick(SHAPES); return mk({ q: s[0], a: s[1], w: s[2].map(function (x) { return [x, s[3]]; }), h: 'Think: how many equal sides, right angles, and pairs of parallel sides?', e: s[3] }); },
    corner: function (l) {
      var m = L(l, [8, 10, 12]), x1 = ri(0, m - 3), x2 = ri(x1 + 2, m), y1 = ri(0, m - 3), y2 = ri(y1 + 2, m);
      return mk({ zero: 1, q: 'Three corners of a rectangle are ' + pt(x1, y1) + ', ' + pt(x2, y1) + ' and ' + pt(x2, y2) + '. Where is the fourth corner?', a: pt(x1, y2), w: [[pt(y2, x1), 'x comes first.'], [pt(x1, y2 + 1), 'It must be straight across from ' + pt(x2, y2) + '.'], pt(x1 + 1, y2), pt(x2 + 1, y2)], h: 'It is straight above ' + pt(x1, y1) + ' and even with ' + pt(x2, y2) + '.', e: 'Use x from ' + pt(x1, y1) + ' and y from ' + pt(x2, y2) + '.' });
    },
    rules: function (l) {
      var a = ri(1, 5), k = ri(2, L(l, [3, 4, 5])), n = ri(3, 7);
      if (Math.random() < 0.5) return mk({ q: 'Rule A: start at 0, add ' + a + '. Rule B: start at 0, add ' + a * k + '. Each B number is how many times the A number?', a: k, w: [[a * k - a, 'That is how much bigger the step is. Find how many TIMES.'], a * k, a + 1, k + 1], h: a + ' times what is ' + a * k + '?', e: a + ' × ' + k + ' = ' + a * k + '.' });
      return mk({ q: 'Start at 0 and add ' + a * k + ' each time. What number do you get after ' + n + ' jumps?', a: a * k * n, w: [[a * k * (n - 1), 'Count all ' + n + ' jumps.'], a * k + n, a * k * (n + 1)], h: 'Jumps × size of each jump.', e: n + ' × ' + a * k + ' = ' + a * k * n + '.' });
    },
    graph: function (l) { return u0.line(l); }
  };

  /* ===================== Mini-unit: measurement ===================== */
  var CUS = [['yard', 'yards', 'feet', 3], ['foot', 'feet', 'inches', 12], ['gallon', 'gallons', 'quarts', 4], ['pound', 'pounds', 'ounces', 16], ['hour', 'hours', 'minutes', 60], ['quart', 'quarts', 'cups', 4]];
  var MET = [['meter', 'meters', 'centimeters', 100], ['kilometer', 'kilometers', 'meters', 1000], ['kilogram', 'kilograms', 'grams', 1000], ['liter', 'liters', 'milliliters', 1000], ['centimeter', 'centimeters', 'millimeters', 10]];
  function conv(l, set, met) {
    var u = pick(set), k = u[3], down = Math.random() < 0.5, n = ri(2, L(l, [6, 9, 12])), t = met && l > 0 ? n * 1000 + ri(1, 9) * 100 : n * 1000, big = dec(t), small = c(Math.round(t * k / 1000));
    var F = '1 ' + u[0] + ' = ' + c(k) + ' ' + u[2] + '. ';
    return mk({ q: F + 'How many ' + (down ? u[2] + ' are in ' + big + ' ' + u[1] : u[1] + ' are in ' + small + ' ' + u[2]) + '?', a: down ? small : big,
      w: down ? [[dec(Math.round(t / k)) !== '0' && t % k === 0 ? dec(t / k) : c(Math.round(t / 1000) + k), 'Going to a smaller unit, you need MORE of them. Multiply.'], c(Math.round(t * k / 1000) + k), met ? c(Math.round(t * k / 100)) : c(Math.round(t * k / 1000) - n)] : [[c(Math.round(t * k / 1000) * k), 'Going to a bigger unit, you need FEWER of them. Divide.'], met ? dec(t * 10) : c(n + k), dec(t + 1000)],
      h: down ? 'Smaller units: you need more. Multiply by ' + c(k) + '.' : 'Bigger units: you need fewer. Divide by ' + c(k) + '.', e: down ? big + ' × ' + c(k) + ' = ' + small + '.' : small + ' ÷ ' + c(k) + ' = ' + big + '.' });
  }
  var u7a = { cus: function (l) { return conv(l, CUS, false); }, met: function (l) { return conv(l, MET, true); } };

  /* ===================== Units in order ===================== */
  var S = function (id, name) { return { id: id, name: name }; };
  var UNITS = [
    { id: 'u0', n: 'Launch', name: 'Data and Graphs', short: 'Launch: Data', gen: u0, from: [], skills: [S('kind', 'Kinds of data'), S('bar', 'Bar graphs'), S('plot', 'Line plots'), S('line', 'Line graphs')] },
    { id: 'u1', n: 'Unit 1', name: 'Finding Volume', short: 'U1 Volume', gen: u1, from: [], skills: [S('layers', 'Layers of cubes'), S('lwh', 'Length × width × height'), S('base', 'Base × height'), S('missing', 'Missing side'), S('combined', 'Two boxes together')] },
    { id: 'u1a', n: 'Mini-Unit', name: 'Order of Operations', short: 'Mini: Order of Ops', gen: u1a, from: [['u1', 'lwh']], skills: [S('paren', 'Parentheses first'), S('words', 'Words to expressions'), S('noparen', '× and ÷ before + and −'), S('equal', 'Break apart to multiply')] },
    { id: 'u2', n: 'Unit 2', name: 'Fractions as Division, and Fraction ×', short: 'U2 Fractions', gen: u2, from: [['u1a', 'noparen']], skills: [S('equiv', 'Equal fractions'), S('mixed', 'Mixed numbers'), S('share', 'Fair shares'), S('quotient', 'A fraction is division'), S('ofnum', 'Fraction of a number'), S('fxw', 'Whole number × fraction'), S('area', 'Area with fractions')] },
    { id: 'u3', n: 'Unit 3', name: 'Multiply and Divide Fractions', short: 'U3 × ÷ Fractions', gen: u3, from: [['u2', 'fxw'], ['u2', 'area']], skills: [S('fxf', 'Fraction × fraction'), S('wxm', 'Whole × mixed number'), S('size', 'Bigger or smaller?'), S('wdu', 'Whole ÷ unit fraction'), S('udw', 'Unit fraction ÷ whole'), S('which', 'Multiply or divide?')] },
    { id: 'u4', n: 'Unit 4', name: 'Multi-Digit × and ÷', short: 'U4 Multi-Digit × ÷', gen: u4, from: [['u1a', 'equal'], ['u3', 'fxf']], skills: [S('est', 'Estimate'), S('mult', 'Multi-digit ×'), S('div', 'Long division'), S('rem', 'Remainders'), S('story', 'What does the remainder mean?'), S('two', 'Two-step problems')] },
    { id: 'u5', n: 'Unit 5', name: 'Place Value and Decimals', short: 'U5 Decimals', gen: u5, from: [['u4', 'mult'], ['u4', 'div']], skills: [S('tenx', '10 times as much'), S('expand', 'Expanded form'), S('compare', 'Compare decimals'), S('round', 'Round decimals'), S('powers', '× and ÷ by 10, 100, 1000'), S('add', 'Add decimals'), S('sub', 'Subtract decimals'), S('dxw', 'Decimal × whole'), S('dxd', 'Decimal × decimal'), S('ddw', 'Decimal ÷ whole'), S('wdd', 'Whole ÷ 0.1 and 0.01')] },
    { id: 'u6', n: 'Unit 6', name: 'Add and Subtract Fractions', short: 'U6 + − Fractions', gen: u6, from: [['u2', 'equiv'], ['u2', 'mixed']], skills: [S('add', 'Add fractions'), S('sub', 'Subtract fractions'), S('toone', 'Make 1 whole'), S('mixed', '+ and − mixed numbers'), S('story', 'Fraction stories'), S('times', 'Multiply fractions again')] },
    { id: 'u7', n: 'Unit 7', name: 'Coordinate Plane and Shapes', short: 'U7 Coordinates, Shapes', gen: u7, from: [['u6', 'add'], ['u5', 'sub']], skills: [S('point', 'Find the point'), S('dist', 'Distance on the grid'), S('shapes', 'Sort shapes'), S('corner', 'Missing corner'), S('rules', 'Number patterns'), S('graph', 'Line graphs')] },
    { id: 'u7a', n: 'Mini-Unit', name: 'Measurement', short: 'Mini: Measurement', gen: u7a, from: [['u5', 'powers'], ['u4', 'mult']], skills: [S('cus', 'Feet, pounds, gallons'), S('met', 'Metric units')] },
    { id: 'u8', n: 'Unit 8', name: 'EOG Review', short: 'U8 EOG Review', from: [], skills: [S('fractions', 'All fractions'), S('whole', 'Multi-digit × and ÷'), S('decimals', 'All decimals'), S('measure', 'Volume and measurement'), S('algebra', 'Operations, shapes, graphs')] }
  ];
  var MIX = { fractions: ['u2', 'u3', 'u6'], whole: ['u4'], decimals: ['u5'], measure: ['u1', 'u7a'], algebra: ['u1a', 'u7', 'u0'] };
  var BY = {}; UNITS.forEach(function (u) { BY[u.id] = u; });
  var last = {};
  function skill(uid, sid, level) {
    if (uid === 'u8') { var from = pick(MIX[sid]), q8 = makeQuestion(from, level); q8.from = from; q8.unit = 'u8'; q8.skill = sid; return q8; }
    var U = BY[uid], q, t = 0; do { q = U.gen[sid](Math.max(0, Math.min(3, level || 0))); } while ((q.q === last.q || q.d.length < 3) && t++ < 30);
    last = q; q.unit = uid; q.skill = sid; q.src = [uid, sid, level]; return q;
  }
  function makeQuestion(uid, level) { var U = BY[uid] || BY.u1; return skill(U.id, pick(U.skills).id, level); }
  /* A new problem on the same skill. Games use it after a problem's answer has been explained, so nobody can copy the answer. */
  function again(q, ok) { var n, t = 0; do { n = skill(q.src[0], q.src[1], q.src[2]); } while ((n.q === q.q || same(n.a, q.a) || ok && !ok(n)) && t++ < 300); if (q.from) { n.from = q.from; n.unit = q.unit; n.skill = q.skill; } return n; }
  /* step 0, 1, 2...: about 6 of 10 questions are this step's skill, 2 of 10 are earlier skills in the unit, 2 of 10 are the older skills it stands on. */
  function build(uid, step, level) {
    var U = BY[uid], s = Math.max(0, Math.min(U.skills.length - 1, step || 0)), r = Math.random();
    if (r > 0.8 && U.from.length) { var f = pick(U.from), q = skill(f[0], f[1], Math.max(0, (level || 0) - 1)); q.review = true; return q; }
    if (r > 0.6 && s > 0) return skill(uid, U.skills[ri(0, s - 1)].id, level);
    return skill(uid, U.skills[s].id, level);
  }
  /* Mixes the choices. The right answer is never in the same spot 3 times in a row, and every spot is used evenly. */
  var spots = [];
  function choices(q, n) {
    n = Math.min(n || 4, q.d.length + 1); var use = [0, 0, 0, 0, 0]; spots.slice(-n * 2).forEach(function (x) { use[x]++; });
    var ok = [], i, L2 = spots.slice(-2); for (i = 0; i < n; i++) if (!(L2.length === 2 && L2[0] === i && L2[1] === i)) ok.push(i);
    var min = Math.min.apply(null, ok.map(function (x) { return use[x]; })), pool = ok.filter(function (x) { return use[x] <= min + 1; }), at = pick(pool), w = shuf(q.d).slice(0, n - 1); spots.push(at); if (spots.length > 40) spots.shift();
    w.splice(at, 0, q.a); return w;
  }
  /* Fractions written up and down, for games that draw with HTML. */
  function html(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/(\d+) (\d+)\/(\d+)/g, '$1<span class="fr"><i>$2</i><i>$3</i></span>').replace(/(^|[^\d<\/>])(\d+)\/(\d+)/g, '$1<span class="fr"><i>$2</i><i>$3</i></span>');
  }

  /* ===================== Typed questions ===================== */
  /* Turns a question that has choices into one with an answer to type. The rest come back the same.
     form = which boxes to show. word = typed in words (arcade/words.js), with ok (other right ways) and no (close but wrong).
     two = there are only a few possible answers, so students need two different ones right in a row and a miss brings a new one. */
  function typed(q) {
    var m, o = null, t = q.q, ev = function (x) { return Function('return ' + String(x).replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-'))(); }, one = function (l) { return l[Math.floor(Math.random() * l.length)]; }, why = {}, put = function (k, v) { if (v) why[k] = [v]; }, w = function (d) { return q.why && q.why[d] ? q.why[d][0] : ''; };
    if ((m = /^Which question collects (\w+) data/.exec(t))) { var it = one([q.a, one(q.d)]), num = (m[1] === 'NUMERICAL') === (it === q.a); o = { q: 'You ask, “' + it + '” Is the data CATEGORICAL or NUMERICAL?', a: num ? 'numerical' : 'categorical', ok: num ? ['numbers', 'number', 'numeric', 'numerical data'] : ['categories', 'category', 'words', 'categorical data'], no: num ? ['categorical', 'words'] : ['numerical', 'numbers'], d: [], e: num ? 'The answers are numbers.' : 'The answers are words, or groups.', form: 'word', two: 1 }; }
    else if ((m = /^Which expression means “(.+)”\?$/.exec(t))) { q.d.forEach(function (d) { var v = ev(d); if (v !== ev(q.a)) put(String(v), w(d) || 'Read it again. What do you do first?'); }); o = { q: (/^(subtract|add|multiply|divide)/.test(m[1]) ? 'You ' : 'What is ') + m[1] + (/^(subtract|add|multiply|divide)/.test(m[1]) ? '. What do you get?' : '?'), a: String(ev(q.a)), d: Object.keys(why).slice(0, 3), why: why, h: q.h + ' Write the expression first, then solve it.', e: 'Write it as ' + q.a + '. ' + q.e + ' You get ' + ev(q.a) + '.', form: 'whole' }; }
    else if ((m = /^Which is equal to (\d+) × (\d+)\?$/.exec(t))) { var tens = Math.floor(m[2] / 10) * 10, on = m[2] - tens; put(m[2], 'You already used the tens. What part is left?'); o = { q: 'Fill in the blank. ' + m[1] + ' × ' + m[2] + ' = (' + m[1] + ' × ' + tens + ') + (' + m[1] + ' × ___)', a: String(on), d: [m[2], String(on * m[1])], why: why, h: 'Break ' + m[2] + ' into tens and ones. The tens are done. What is left?', e: m[2] + ' = ' + tens + ' + ' + on + '. ' + q.e, form: 'whole' }; }
    else if ((m = /^Which division is the same as (\d+)\/(\d+)\?$/.exec(t))) { why[m[2] + '/' + m[1]] = ['The first number is what gets divided. It goes on top.']; o = { q: 'Write ' + m[1] + ' ÷ ' + m[2] + ' as a fraction.', a: m[1] + '/' + m[2], d: [m[2] + '/' + m[1]], why: why, h: 'The fraction bar means divide. The number that gets divided goes on top.', e: m[1] + ' ÷ ' + m[2] + ' = ' + m[1] + '/' + m[2] + '.', form: 'top' }; }
    else if ((m = /^Do not multiply! Which product is (?:GREATER|LESS) than (\d+)\?$/.exec(t))) { var ex = one([q.a].concat(q.d)), f = / × (\d+)\/(\d+)$/.exec(ex), c = +f[1] - +f[2], fr = f[1] + '/' + f[2]; o = { q: 'Do not multiply. Is ' + ex + ' GREATER than, LESS than, or EQUAL to ' + m[1] + '?', a: c > 0 ? 'greater' : c < 0 ? 'less' : 'equal', ok: c > 0 ? ['greater than', 'more', 'bigger', 'larger'] : c < 0 ? ['less than', 'smaller', 'fewer', 'lesser'] : ['equal to', 'same', 'the same'], no: (c > 0 ? [] : ['greater', 'more', 'bigger', 'larger']).concat(c < 0 ? [] : ['less', 'smaller', 'fewer'], c ? ['equal', 'same'] : []), d: [], h: q.h + ' Times 1 stays the same.', e: fr + (c > 0 ? ' is more than 1, so the product is greater than ' : c < 0 ? ' is less than 1, so the product is less than ' : ' equals 1, so the product is equal to ') + m[1] + '.', form: 'word', two: 1 }; }
    else if (/^Which matches\? /.test(t)) { var X = q.a.split(/ ([×÷]) /), F = function (x) { x = x.split('/'); return [+x[0], +(x[1] || 1)]; }, calc = function (p, op, r) { var a = F(p), b = F(r), n = op === '×' ? a[0] * b[0] : a[0] * b[1], d = op === '×' ? a[1] * b[1] : a[1] * b[0], g = (function g(u, v) { return v ? g(v, u % v) : u; })(n, d); return d / g === 1 ? String(n / g) : n / g + '/' + d / g; }, V = calc(X[0], X[1], X[2]); q.d.forEach(function (d) { var y = d.split(/ ([×÷]) /); if (y.length === 3) { var z = calc(y[0], y[1], y[2]); if (!same(z, V)) put(z, w(d) || 'What is being split? Or are there equal groups?'); } }); t = t.replace('Which matches? ', ''); o = { q: /\?$/.test(t) ? t : t + (/bags/.test(t) ? ' How many pounds are in each bag?' : ' How much is in each part?'), a: V, d: Object.keys(why).slice(0, 3), why: why, h: q.h + ' Write × or ÷, then solve.', e: q.e + ' ' + q.a + ' = ' + V + '.', form: 'frac' }; }
    else if ((m = /^Best estimate: about how much is (\d+) × (\d+)\?$/.exec(t))) { o = { q: 'Round ' + (m[1] < 10 || m[2] < 10 ? 'the 2-digit number' : 'each number') + ' to the nearest ten. Then multiply. About how much is ' + m[1] + ' × ' + m[2] + '?', form: 'whole' }; }
    else if ((m = /^In ([\d.]+), the (\d) in the (\w+) place is ___ the \d in the (\w+) place\.$/.exec(t))) { var P = { thousands: 1000, hundreds: 100, tens: 10, ones: 1, tenths: .1, hundredths: .01, thousandths: .001 }, val1 = function (p) { return String(+(m[2] * P[p]).toFixed(3)); }, A = val1(m[3]), B2 = val1(m[4]), up = P[m[3]] > P[m[4]]; put(B2, 'The two ' + m[2] + 's are in different places, so they are not worth the same.'); put(String(+(up ? B2 / 10 : B2 * 10).toFixed(4)), 'Which place is worth more? Moving left makes a digit worth more.'); o = { q: 'Look at ' + m[1] + '. The ' + m[2] + ' in the ' + m[4] + ' place is worth ' + B2 + '. How much is the ' + m[2] + ' in the ' + m[3] + ' place worth?', a: A, d: Object.keys(why), why: why, h: 'One place to the left is worth 10 times as much. One place to the right is worth 1/10 as much.', e: 'The ' + m[3] + ' place is ' + (up ? '10 times' : '1/10 of') + ' the ' + m[4] + ' place. ' + B2 + (up ? ' × 10 = ' : ' ÷ 10 = ') + A + '.', form: 'dec' }; }
    else if ((m = /^Which decimal is the (GREATEST|LEAST)\?$/.exec(t))) { o = { q: 'Type the ' + m[1] + ' decimal: ' + choices(q, 4).join(',  '), form: 'dec', two: 1 }; }
    else if ((m = /^A (\w+) is a (\w+)\.$/.exec(q.a))) { var all = ['square', 'rectangle', 'rhombus', 'trapezoid', 'parallelogram'], good = m[2] === 'parallelogram' ? ['square', 'rectangle', 'rhombus'] : ['square']; o = { q: 'Fill in the blank with a different shape so it is always true: “A ___ is always a ' + m[2] + '.”', a: m[1], ok: good, no: all.filter(function (z) { return good.indexOf(z) < 0; }), d: [], why: {}, form: 'word', two: 1 }; }
    else if (/^Which shape has /.test(t)) { o = { q: 'Name the shape. It has ' + t.replace(/^Which shape has /, '').replace(/\?$/, '.'), a: q.a.toLowerCase(), ok: q.a === 'Rhombus' ? ['diamond'] : q.a === 'Trapezoid' ? ['trapezium'] : [], no: ['square', 'rectangle', 'rhombus', 'trapezoid', 'parallelogram'].filter(function (z) { return z !== q.a.toLowerCase(); }), d: [], form: 'word', two: 1, h: q.h + ' It is a square, rectangle, rhombus or trapezoid.' }; if (q.why) for (m in q.why) why[m.toLowerCase()] = ['Check the sides and the corners again.']; o.why = why; }
    if (!o) return q; var r = {}, k; for (k in q) r[k] = q[k]; for (k in o) r[k] = o[k]; return r;
  }

  /* ===================== Helpers the games share ===================== */
  /* The unit the class is on (site-config.js), so "everything so far" matches the pacing guide. */
  function nowId() { var c0 = root.SITE_CONFIG || {}, id = 'u' + (c0.thisMathUnit === undefined ? 4 : c0.thisMathUnit); return BY[id] ? id : 'u4'; }
  function soFar() { var i = UNITS.map(function (u) { return u.id; }).indexOf(nowId()); return UNITS.slice(0, i + 1).map(function (u) { return u.id; }); }
  /* A link can open a game on one unit: game.html?unit=u4 */
  function asked() { try { var m = /[?&]unit=(\w+)/.exec(location.search); return m && (BY[m[1]] || m[1] === 'all' || m[1] === 'sofar') ? m[1] : null; } catch (e) { return null; } }
  /* Choices for a "Which math?" menu, in unit order. */
  function menu() {
    return [{ id: 'sofar', en: 'Everything so far', u: soFar() }].concat(UNITS.map(function (u) { return { id: u.id, en: u.n + ': ' + u.name, u: [u.id], now: u.id === nowId() }; })).concat([{ id: 'all', en: 'All units', u: UNITS.map(function (u) { return u.id; }) }]);
  }
  /* The next problem. n = how many are right so far. One unit: starts with the first skill and builds up. A mix: units in order, then mixed. */
  function next(ids, n, level) {
    if (ids.length === 1) { var len = BY[ids[0]].skills.length, st = Math.floor((n || 0) / 3); return st < len ? build(ids[0], st, level) : makeQuestion(ids[0], level); }
    return makeQuestion(n < ids.length ? ids[n] : pick(ids), level);
  }
  /* next(), but only problems that pass a test (for example, a typed number). */
  function nextWhere(ids, n, level, ok) { var q, t = 0; do { q = next(ids, t > 60 ? 99 : n, level); } while (!ok(q) && t++ < 400); if (ok(q)) return q; t = 0; do { q = makeQuestion(pick(ids), level); } while (!ok(q) && t++ < 2000); return q; }
  /* A short form for cards and signs, or null when the problem needs its words. */
  function short(q) {
    var s = q.q, m, T = function (a) { return [a]; };
    if (/ = \?$/.test(s)) return T(s.replace(/ = \?$/, ''));
    if (/^\d+\/\d+ \+ \? = 1$/.test(s)) return T(s);
    if ((m = /^Bar graph: Dogs (\d+), Cats (\d+), Fish (\d+)\. How many (more|votes)/.exec(s))) return m[4] === 'more' ? T('Dogs ' + m[1] + ', Cats ' + m[2] + '. How many more dogs?') : T('Votes: ' + m[1] + ', ' + m[2] + ', ' + m[3] + '. In all?');
    if ((m = /8 am is (\d+)°, 10 am is (\d+)°, noon is (\d+)°.*from (8|10) am/.exec(s))) { m[1] = m[4] === '8' ? m[1] : m[2]; return T('From ' + m[1] + '° up to ' + m[3] + '°. Change?'); }
    if ((m = /has (\d+) cubes\. The box is (\d+) layers/.exec(s))) return T(m[2] + ' layers of ' + m[1] + ' cubes');
    if ((m = /^A box is (\d+) long, (\d+) wide and (\d+) tall/.exec(s))) return T('Volume: ' + m[1] + ' by ' + m[2] + ' by ' + m[3]);
    if ((m = /area of (\d+) square cm\. It is (\d+) cm/.exec(s))) return T('Volume: base ' + m[1] + ', height ' + m[2]);
    if ((m = /volume of (\d+) cubic ft\. It is (\d+) ft long and (\d+) ft/.exec(s))) return T('Volume ' + m[1] + ' = ' + m[2] + ' × ' + m[3] + ' × ?');
    if ((m = /two boxes: (.*?) and (.*?)\./.exec(s))) return T('Boxes ' + m[1].replace(/ /g, '') + ' and ' + m[2].replace(/ /g, ''));
    if ((m = /means “(.*)”\?$/.exec(s))) return T(m[1]);
    if ((m = /^Which is equal to (.*)\?$/.exec(s))) return T(m[1] + ' broken apart');
    if ((m = /^Which fraction is equal to (.*)\?$/.exec(s))) return T('Same as ' + m[1]);
    if ((m = /^Which division is the same as (.*)\?$/.exec(s))) return T(m[1] + ' as division');
    if ((m = /^Write (.*) as a mixed number/.exec(s))) return T(m[1] + ' as a mixed number');
    if ((m = /^Write (.*) as a fraction greater/.exec(s))) return T(m[1] + ' as one fraction');
    if ((m = /^(\d+) (\w+) share (\d+) (.*) equally\./.exec(s))) return T(m[3] + ' shared by ' + m[1]);
    if ((m = /^What is (.*) of (.*)\?$/.exec(s))) return T(m[1] + ' of ' + m[2]);
    if ((m = /^A rectangle is (\S+) yard by (\S+) yard/.exec(s))) return T('Area: ' + m[1] + ' by ' + m[2]);
    if ((m = /^You have (\d+) feet of rope\. How many (1\/\d+)-/.exec(s))) return T(m[1] + ' ÷ ' + m[2]);
    if ((m = /^(\d+) friends share (1\/\d+) of a pizza/.exec(s))) return T(m[2] + ' ÷ ' + m[1]);
    if ((m = /about how much is (.*)\?$/.exec(s))) return T('About ' + m[1]);
    if ((m = /^(.* ÷ .*) = \? \(quot/.exec(s))) return T(m[1] + ' with remainder');
    if ((m = /^(\d+) students go on a trip\. Each van holds (\d+)/.exec(s))) return T(m[1] + ' kids, ' + m[2] + ' per van. Vans?');
    if ((m = /^(\d+) pencils are packed (\d+)/.exec(s))) return T(m[1] + ' pencils, ' + m[2] + ' per box. Full boxes?');
    if ((m = /^(\d+) stickers are shared equally by (\d+)/.exec(s))) return T(m[1] + ' ÷ ' + m[2] + ': left over?');
    if ((m = /^You buy (\d+) boxes of apples with (\d+) in each box\. You give away (\d+)/.exec(s))) return T(m[1] + ' boxes of ' + m[2] + ', minus ' + m[3]);
    if ((m = /^You save \$(\d+) a week for (\d+) weeks\. Then you get \$(\d+)/.exec(s))) return T('$' + m[1] + ' for ' + m[2] + ' weeks, plus $' + m[3]);
    if ((m = /^Write as a decimal: (.*)$/.exec(s))) return T(m[1]);
    if ((m = /^Round (.*) to the nearest (.*)\.$/.exec(s))) return T(m[1] + ' to the nearest ' + m[2]);
    if ((m = /^You had (\S+) pound of clay and used (\S+) pound/.exec(s))) return T(m[1] + ' − ' + m[2]);
    if ((m = /^You walked (\S+) mile, then (\S+) mile/.exec(s))) return T(m[1] + ' + ' + m[2]);
    if ((m = /^Start at \(0, 0\)\. Go (\d+) right and (\d+) up/.exec(s))) return T(m[1] + ' right, ' + m[2] + ' up');
    if ((m = /^How many units from (\(.*?\)) to (\(.*?\))\?/.exec(s))) return T(m[1] + ' to ' + m[2] + ': how far?');
    if ((m = /^Start at 0 and add (\d+) each time\. What number do you get after (\d+)/.exec(s))) return T('Add ' + m[1] + ', ' + m[2] + ' times');
    if ((m = /^1 \w+ = ([\d,]+) \w+\. How many (\w+) are in ([\d.,]+) (\w+)\?/.exec(s))) return T(m[3] + ' ' + m[4] + ' = ? ' + m[2]);
    return null;
  }
  root.UnitMath = { typed: typed, menu: menu, asked: asked, next: next, nextWhere: nextWhere, short: short, nowId: nowId, soFar: soFar, UNITS: UNITS, unit: function (id) { return BY[id]; }, makeQuestion: makeQuestion, skill: skill, again: again, build: build, choices: choices, same: same, val: val, html: html, ff: ff, red: red,
    label: function (id) { var u = BY[id]; return u.n + ': ' + u.name; } };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.UnitMath;
})(typeof window !== 'undefined' ? window : globalThis);
