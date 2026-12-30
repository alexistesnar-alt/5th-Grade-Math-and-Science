/* Skill Builders · Math Unit 7 · The Coordinate Plane and Shapes (NC.5.G.1, NC.5.G.3, NC.5.OA.3) · © 2026 Alexis Tesnar */
(function () {
  var E = SB.E, A5 = SB.A5, D = SB.D, C = SB.C, G1 = 'NC.5.G.1', G2 = 'NC.5.G.1', G3 = 'NC.5.G.3', O3 = 'NC.5.OA.3';
  function pairsGraph() {
    var G = D.grid({ min: 0, max: 10, size: 250, x: 70, y: 20 }), P = G.P, s = G.svg, frames = [], pts = [[0, 0], [1, 2], [2, 4], [3, 6], [4, 8]];
    s += D.txt(500, 50, 'Rule A: add 1  →  0, 1, 2, 3, 4', { s: 13 }) + D.txt(500, 75, 'Rule B: add 2  →  0, 2, 4, 6, 8', { s: 13 });
    pts.forEach(function (p, i) { var q = P(p[0], p[1]); s += D.circ(q[0], q[1], 6, { fill: C.blue, id: 'p' + i, hide: true }) + D.txt(q[0] + 30, q[1] + 4, '(' + p[0] + ', ' + p[1] + ')', { s: 11, w: 600, id: 'l' + i, hide: true }); });
    s += D.txt(500, 150, 'B is always 2 × A', { s: 17, c: C.green, id: 'r', hide: true });
    frames.push({ cap: E('Two patterns start at 0. A adds 1 each time. B adds 2 each time.'), set: {} });
    var a = {}; pts.forEach(function (p, i) { a['p' + i] = { o: 1 }; a['l' + i] = { o: 1 }; });
    frames.push({ cap: E('Make ordered pairs (A, B) and plot them.'), set: a });
    frames.push({ cap: E('Each B term is <b>2 times</b> the A term. The points make a straight line.'), set: { r: { o: 1 } } });
    return { w: 660, h: 300, svg: s, title: 'Two patterns', frames: frames };
  }
  SB.unit({
    n: 'math-u7', label: 'Math Unit 7', title: E('The Coordinate Plane and Shapes'), std: 'NC.5.G.1 · NC.5.G.3 · NC.5.OA.3', std0: G1, sendUnit: 'Math 7',
    lessons: [
      { id: 'C1', from: [1, 2, 5], prac: ['C7p1', 'C7p2'], title: E('Plot points'), std: G1, anim: A5.plot(4, 6),
        hook: 'A coordinate grid is like a map. Two numbers tell us exactly where to go!',
        big: E('An <b>ordered pair (x, y)</b> gives a location. Start at the <b>origin (0, 0)</b>. Go <b>across</b> x on the x-axis, then <b>up</b> y. Order matters: (2, 5) and (5, 2) are different points.'),
        words: [[E('Origin'), E('the point (0, 0) where the axes meet')], [E('x-axis / y-axis'), E('the across line / the up line')], [E('Coordinates'), E('the two numbers in an ordered pair')]],
        watch: E('Across first, then up. Think “walk before you climb.”'),
        walk: { prob: E('Plot (3, 7). Then find the point 4 units right of it.'), steps: [
          { q: E('From the origin, first move:'), ch: [E('3 across'), [E('7 across'), 'The FIRST number is across: 3.', 'Which number is x?'], [E('3 up'), 'x goes across, not up.', 'Which direction is x?']], ln: '3 across' },
          { q: E('Then:'), ch: [E('7 up'), [E('7 across'), 'y goes up.', 'Which direction is y?']], ln: '7 up → (3, 7)' },
          { q: E('4 units to the right of (3, 7) is:'), ch: ['(7, 7)', ['(3, 11)', 'Right changes x, not y.', 'Which number changes when you move across?'], ['(7, 3)', 'y stays 7.', 'Does moving right change the height?']], ln: '(7, 7)' }] },
        checks: [
          { id: 'C1c1', std: G1, q: E('To plot (6, 2), you go...'), ch: [E('6 across, 2 up'), [E('2 across, 6 up'), 'The first number is across.', 'Which number comes first?'], [E('6 up, 2 across'), 'x is across, y is up.', 'Which is across?']], hint: E('(across, up)') },
          { id: 'C1c2', std: G1, q: E('A point is on the y-axis, 5 units up. What are its coordinates?'), ch: ['(0, 5)', ['(5, 0)', 'On the y-axis, you do not move across.', 'What is x on the y-axis?'], ['(5, 5)', 'It is ON the y-axis, so x = 0.', 'How far across?']], hint: E('x = 0 on the y-axis') },
          { id: 'C1c3', std: G2, q: E('A map: school (2, 3), park (2, 8). How many units apart?'), ans: 5, miss: [[11, 'Subtract the y values: 8 − 3.', 'Which numbers are different?']], hint: '8 − 3' }],
        can: E('plot and read points on a coordinate grid.'),
        recap: [E('Start at (0, 0)'), E('Across x, then up y'), E('Order matters')] },

      { id: 'C2', from: [3, 4], prac: ['C7p3', 'C7p4'], title: E('The quadrilateral family'), std: G3,
        anim: A5.levels('Quadrilateral family', [
          { t: 'Square: 4 equal sides AND 4 right angles', e: '■', cap: E('A <b>square</b> has everything: 4 equal sides and 4 right angles.') },
          { t: 'Rectangle (4 right angles) · Rhombus (4 equal sides)', e: '▭', cap: E('So a square is a <b>rectangle</b> AND a <b>rhombus</b>.') },
          { t: 'Parallelogram: 2 pairs of parallel sides', e: '▱', cap: E('Rectangles and rhombuses are <b>parallelograms</b>.') },
          { t: 'Trapezoid: exactly 1 pair of parallel sides', e: '⏢', cap: E('A parallelogram has 2 pairs, so it is <b>not</b> a trapezoid.') },
          { t: 'Quadrilateral: any polygon with 4 sides', e: '◇', cap: E('And they are all <b>quadrilaterals</b>: 4 sides.') }]),
        hook: 'Shapes have families! A square belongs to lots of groups at the same time.',
        big: E('Shapes are sorted by their <b>properties</b>. A shape belongs to <b>every group</b> whose rules it follows. A square is also a rectangle, a rhombus, a parallelogram and a quadrilateral.'),
        words: [[E('Parallel'), E('lines that never meet')], [E('Right angle'), E('a square corner, 90°')], [E('Property'), E('a rule a shape follows')]],
        watch: E('Every square is a rectangle, but <b>not</b> every rectangle is a square.'),
        walk: { prob: E('Is a rectangle a parallelogram?'), steps: [
          { q: E('A parallelogram needs:'), ch: [E('2 pairs of parallel sides'), [E('4 sides that are all equal'), 'That is a rhombus.', 'What makes a parallelogram?'], [E('4 angles that are all right angles'), 'That is a rectangle.', 'What makes a parallelogram?']], ln: 'Rule: 2 pairs of parallel sides' },
          { q: E('Does a rectangle have 2 pairs of parallel sides?'), ch: [E('yes'), [E('no'), 'Top and bottom are parallel; left and right are too.', 'Look at opposite sides.']], ln: 'Yes' },
          { q: E('So...'), ch: [E('every rectangle is a parallelogram'), [E('no rectangle is a parallelogram'), 'It follows the rule.', 'Does it follow the rule?']], ln: '✓' }] },
        checks: [
          { id: 'C2c1', std: G3, q: E('Which is ALWAYS true?'), ch: [E('A square is a rhombus.'), [E('A rhombus is a square.'), 'A rhombus may not have right angles.', 'Does every rhombus have 4 right angles?'], [E('A trapezoid is a rectangle.'), 'Most trapezoids have no right angles.', 'Does every trapezoid have 4 right angles?']], hint: E('A square has 4 equal sides.') },
          { id: 'C2c2', std: G3, q: E('A shape has 4 sides and exactly 1 pair of parallel sides. It is a...'), ch: [E('trapezoid'), [E('parallelogram'), 'A parallelogram needs 2 pairs.', 'How many pairs are parallel?'], [E('rectangle'), 'A rectangle has 2 pairs of parallel sides.', 'How many pairs are parallel?']], hint: E('At least 1 pair') },
          { id: 'C2c3', std: G3, q: E('Which property do ALL rectangles have?'), ch: [E('4 right angles'), [E('4 equal sides'), 'Only some rectangles (squares) do.', 'Is a long rectangle a square?'], [E('no parallel sides'), 'Rectangles have 2 pairs of parallel sides.', 'Look at opposite sides.']], hint: E('Think of the corners.') }],
        can: E('classify quadrilaterals by their properties.'),
        recap: [E('Check the rules of each group'), E('A shape can be in many groups'), E('Square → rectangle, rhombus → parallelogram → quadrilateral')] },

      { id: 'C3', from: [6, 7, 8, 9], prac: ['C7p5', 'C7p6'], title: E('Two patterns, one graph'), std: O3, anim: pairsGraph(),
        hook: 'Two patterns can be partners! Let’s compare them and graph them.',
        big: E('Make each pattern with its <b>rule</b>. Line up the terms. Write <b>ordered pairs</b> (first pattern, second pattern) and graph them. Look for a <b>relationship</b>: is one always 2 times, 3 times... the other?'),
        words: [[E('Rule'), E('what you do to get the next term')], [E('Term'), E('one number in a pattern')]],
        watch: E('Both patterns must use the same number of steps for each pair.'),
        walk: { prob: E('Pattern A: start 0, add 3. Pattern B: start 0, add 6. Compare.'), steps: [
          { q: E('First four terms of A:'), ch: ['0, 3, 6, 9', ['3, 6, 9, 12', 'The pattern STARTS at 0.', 'What is the first term?'], ['0, 6, 12, 18', 'That is pattern B.', 'What does A add?']], ln: 'A: 0, 3, 6, 9' },
          { q: E('First four terms of B:'), ch: ['0, 6, 12, 18', ['0, 3, 6, 9', 'That is A.', 'What does B add?']], ln: 'B: 0, 6, 12, 18' },
          { q: E('How do they compare?'), ch: [E('B is 2 times A'), [E('B is 3 more than A'), 'Check: 9 + 3 = 12, not 18.', 'What times 9 is 18?'], [E('A is 2 times B'), 'A is the smaller one.', 'Which pattern is bigger?']], ln: '(0,0), (3,6), (6,12), (9,18): B = 2 × A' }] },
        checks: [
          { id: 'C3c1', std: O3, q: E('Start at 0, add 4. What is the 5th term?'), ans: 16, miss: [[20, 'The 1st term is 0, not 4.', 'Did you start at 0?']], hint: '0, 4, 8, 12, ?' },
          { id: 'C3c2', std: O3, q: E('A: 0, 2, 4, 6. B: 0, 8, 16, 24. B is how many times A?'), ans: 4, miss: [[6, 'Compare one pair: 8 ÷ 2.', 'What is 8 ÷ 2?']], hint: '8 ÷ 2' },
          { id: 'C3c3', std: O3, q: E('Which ordered pair comes from A: 0, 1, 2 and B: 0, 5, 10?'), ch: ['(2, 10)', ['(10, 2)', 'A goes first.', 'Which pattern is x?'], ['(2, 5)', 'Match terms in the same position.', 'What is the 3rd term of B?']], hint: E('Match the 3rd terms.') }],
        can: E('compare two patterns and graph them.'),
        recap: [E('Make each pattern from its rule'), E('Pair the terms'), E('Find the relationship')] }
    ],
    practice: [
      { id: 'C7p1', std: G1, q: E('Which point is 5 across and 0 up?'), ch: ['(5, 0)', ['(0, 5)', 'Across is first.', 'Which number is x?']], hint: '(x, y)' },
      { id: 'C7p2', std: G2, q: E('A bug moves from (1, 4) to (6, 4). How far did it move?'), ans: 5, miss: [[7, 'Subtract the x values: 6 − 1.', 'Which numbers changed?']], hint: '6 − 1' },
      { id: 'C7p3', std: G3, q: E('A rhombus always has...'), ch: [E('4 equal sides'), [E('4 right angles'), 'Only some rhombuses do (squares).', 'What defines a rhombus?'], [E('only 1 pair of parallel sides'), 'A rhombus has 2 pairs.', 'Is a rhombus a parallelogram?']], hint: E('Think of a diamond.') },
      { id: 'C7p4', std: G3, q: E('True or false: every parallelogram is a trapezoid.'), ch: [E('false'), [E('true'), 'A trapezoid has EXACTLY 1 pair of parallel sides. Parallelograms have 2, so they are not trapezoids.', 'How many pairs of parallel sides does a parallelogram have?']], hint: E('Exactly 1 pair') },
      { id: 'C7p5', std: O3, q: E('Start at 0, add 5. What is the 4th term?'), ans: 15, miss: [[20, 'The 1st term is 0, not 5.', 'Did you start at 0?']], hint: '0, 5, 10, ?' },
      { id: 'C7p6', std: O3, q: E('A: 0, 3, 6, 9. B: 0, 9, 18, 27. Which is true?'), ch: [E('B is 3 times A'), [E('B is 6 more than A'), 'Check: 9 + 6 = 15, not 27.', 'What is 27 ÷ 9?'], [E('A is 3 times B'), 'A is smaller.', 'Which is bigger?']], hint: '27 ÷ 9' }
    ]
  });
})();
