/* Skill Builders · Math Unit 7 · The Coordinate Plane and Shapes (NC.5.G.1, NC.5.G.3, NC.5.OA.3) · © 2026 Alexis Tesnar */
(function () {
  var E = SB.E, A5 = SB.A5, D = SB.D, C = SB.C, G1 = 'NC.5.G.1', G2 = 'NC.5.G.1', G3 = 'NC.5.G.3', O3 = 'NC.5.OA.3';
  function pairsGraph() {
    var G = D.grid({ min: 0, max: 10, size: 250, x: 70, y: 20 }), P = G.P, s = G.svg, frames = [], pts = [[0, 0], [1, 2], [2, 4], [3, 6], [4, 8]];
    s += D.txt(500, 50, 'Rule A: add 1  →  0, 1, 2, 3, 4', { s: 13 }) + D.txt(500, 75, 'Rule B: add 2  →  0, 2, 4, 6, 8', { s: 13 });
    pts.forEach(function (p, i) { var q = P(p[0], p[1]); s += D.circ(q[0], q[1], 6, { fill: C.blue, id: 'p' + i, hide: true }) + D.txt(q[0] + 30, q[1] + 4, '(' + p[0] + ', ' + p[1] + ')', { s: 11, w: 600, id: 'l' + i, hide: true }); });
    s += D.txt(500, 150, 'B is always 2 × A', { s: 17, c: C.green, id: 'r', hide: true });
    frames.push({ cap: E('Two patterns start at 0. A adds 1 each time. B adds 2 each time.', 'Dos patrones empiezan en 0. A suma 1. B suma 2.'), set: {} });
    var a = {}; pts.forEach(function (p, i) { a['p' + i] = { o: 1 }; a['l' + i] = { o: 1 }; });
    frames.push({ cap: E('Make ordered pairs (A, B) and plot them.', 'Forma pares (A, B) y márcalos.'), set: a });
    frames.push({ cap: E('Each B term is <b>2 times</b> the A term. The points make a straight line.', 'Cada término de B es <b>el doble</b> del de A.'), set: { r: { o: 1 } } });
    return { w: 660, h: 300, svg: s, title: 'Two patterns', frames: frames };
  }
  SB.unit({
    n: 'math-u7', label: 'Math Unit 7', title: E('The Coordinate Plane and Shapes', 'El plano de coordenadas y las figuras'), std: 'NC.5.G.1 · NC.5.G.3 · NC.5.OA.3', std0: G1, sendUnit: 'Math 7',
    lessons: [
      { id: 'C1', from: [1, 2, 5], prac: ['C7p1', 'C7p2'], title: E('Plot points', 'Marcar puntos'), std: G1, anim: A5.plot(4, 6),
        hook: 'A coordinate grid is like a map. Two numbers tell us exactly where to go!',
        big: E('An <b>ordered pair (x, y)</b> gives a location. Start at the <b>origin (0, 0)</b>. Go <b>across</b> x on the x-axis, then <b>up</b> y. Order matters: (2, 5) and (5, 2) are different points.', 'Un <b>par ordenado (x, y)</b> da un lugar. Desde el <b>origen</b>, ve <b>a la derecha</b> x y <b>sube</b> y.'),
        words: [[E('Origin', 'Origen'), E('the point (0, 0) where the axes meet', 'el punto (0, 0)')], [E('x-axis / y-axis', 'Eje x / eje y'), E('the across line / the up line', 'la recta horizontal / la vertical')], [E('Coordinates', 'Coordenadas'), E('the two numbers in an ordered pair', 'los dos números del par')]],
        watch: E('Across first, then up. Think “walk before you climb.”', 'Primero a la derecha, luego arriba.'),
        walk: { prob: E('Plot (3, 7). Then find the point 4 units right of it.', 'Marca (3, 7). Luego el punto 4 unidades a la derecha.'), steps: [
          { q: E('From the origin, first move:', 'Desde el origen, primero:'), ch: [E('3 across', '3 a la derecha'), [E('7 across', '7 a la derecha'), 'The FIRST number is across: 3.', 'Which number is x?'], [E('3 up', '3 arriba'), 'x goes across, not up.', 'Which direction is x?']], ln: '3 across' },
          { q: E('Then:', 'Luego:'), ch: [E('7 up', '7 arriba'), [E('7 across', '7 a la derecha'), 'y goes up.', 'Which direction is y?']], ln: '7 up → (3, 7)' },
          { q: E('4 units to the right of (3, 7) is:', '4 unidades a la derecha de (3, 7) es:'), ch: ['(7, 7)', ['(3, 11)', 'Right changes x, not y.', 'Which number changes when you move across?'], ['(7, 3)', 'y stays 7.', 'Does moving right change the height?']], ln: '(7, 7)' }] },
        checks: [
          { id: 'C1c1', std: G1, q: E('To plot (6, 2), you go...', 'Para marcar (6, 2) vas...'), ch: [E('6 across, 2 up', '6 a la derecha, 2 arriba'), [E('2 across, 6 up', '2 a la derecha, 6 arriba'), 'The first number is across.', 'Which number comes first?'], [E('6 up, 2 across', '6 arriba, 2 a la derecha'), 'x is across, y is up.', 'Which is across?']], hint: E('(across, up)', '(derecha, arriba)') },
          { id: 'C1c2', std: G1, q: E('A point is on the y-axis, 5 units up. What are its coordinates?', 'Un punto está en el eje y, 5 arriba. ¿Coordenadas?'), ch: ['(0, 5)', ['(5, 0)', 'On the y-axis, you do not move across.', 'What is x on the y-axis?'], ['(5, 5)', 'It is ON the y-axis, so x = 0.', 'How far across?']], hint: E('x = 0 on the y-axis', 'x = 0 en el eje y') },
          { id: 'C1c3', std: G2, q: E('A map: school (2, 3), park (2, 8). How many units apart?', 'Mapa: escuela (2, 3), parque (2, 8). ¿Cuántas unidades de distancia?'), ans: 5, miss: [[11, 'Subtract the y values: 8 − 3.', 'Which numbers are different?']], hint: '8 − 3' }],
        can: E('plot and read points on a coordinate grid.', 'marcar y leer puntos.'),
        recap: [E('Start at (0, 0)', 'Empieza en (0, 0)'), E('Across x, then up y', 'Derecha x, luego arriba y'), E('Order matters', 'El orden importa')] },

      { id: 'C2', from: [3, 4], prac: ['C7p3', 'C7p4'], title: E('The quadrilateral family', 'La familia de los cuadriláteros'), std: G3,
        anim: A5.levels('Quadrilateral family', [
          { t: 'Square: 4 equal sides AND 4 right angles', e: '■', cap: E('A <b>square</b> has everything: 4 equal sides and 4 right angles.', 'Un <b>cuadrado</b>: 4 lados iguales y 4 ángulos rectos.') },
          { t: 'Rectangle (4 right angles) · Rhombus (4 equal sides)', e: '▭', cap: E('So a square is a <b>rectangle</b> AND a <b>rhombus</b>.', 'Un cuadrado es un <b>rectángulo</b> y un <b>rombo</b>.') },
          { t: 'Parallelogram: 2 pairs of parallel sides', e: '▱', cap: E('Rectangles and rhombuses are <b>parallelograms</b>.', 'Son <b>paralelogramos</b>.') },
          { t: 'Trapezoid: exactly 1 pair of parallel sides', e: '⏢', cap: E('A parallelogram has 2 pairs, so it is <b>not</b> a trapezoid.', 'Un paralelogramo tiene 2 pares, así que <b>no</b> es un trapecio.') },
          { t: 'Quadrilateral: any polygon with 4 sides', e: '◇', cap: E('And they are all <b>quadrilaterals</b>: 4 sides.', 'Todos son <b>cuadriláteros</b>: 4 lados.') }]),
        hook: 'Shapes have families! A square belongs to lots of groups at the same time.',
        big: E('Shapes are sorted by their <b>properties</b>. A shape belongs to <b>every group</b> whose rules it follows. A square is also a rectangle, a rhombus, a parallelogram and a quadrilateral.', 'Las figuras se ordenan por sus <b>propiedades</b>. Una figura pertenece a <b>cada grupo</b> cuyas reglas cumple.'),
        words: [[E('Parallel', 'Paralelo'), E('lines that never meet', 'rectas que nunca se cruzan')], [E('Right angle', 'Ángulo recto'), E('a square corner, 90°', 'una esquina cuadrada, 90°')], [E('Property', 'Propiedad'), E('a rule a shape follows', 'una regla que cumple la figura')]],
        watch: E('Every square is a rectangle, but <b>not</b> every rectangle is a square.', 'Todo cuadrado es rectángulo, pero <b>no</b> todo rectángulo es cuadrado.'),
        walk: { prob: E('Is a rectangle a parallelogram?', '¿Un rectángulo es un paralelogramo?'), steps: [
          { q: E('A parallelogram needs:', 'Un paralelogramo necesita:'), ch: [E('2 pairs of parallel sides', '2 pares de lados paralelos'), [E('4 equal sides', '4 lados iguales'), 'That is a rhombus.', 'What makes a parallelogram?'], [E('4 right angles', '4 ángulos rectos'), 'That is a rectangle.', 'What makes a parallelogram?']], ln: 'Rule: 2 pairs of parallel sides' },
          { q: E('Does a rectangle have 2 pairs of parallel sides?', '¿Un rectángulo tiene 2 pares de lados paralelos?'), ch: [E('yes', 'sí'), [E('no', 'no'), 'Top and bottom are parallel; left and right are too.', 'Look at opposite sides.']], ln: 'Yes' },
          { q: E('So...', 'Entonces...'), ch: [E('every rectangle is a parallelogram', 'todo rectángulo es paralelogramo'), [E('no rectangle is a parallelogram', 'ningún rectángulo es paralelogramo'), 'It follows the rule.', 'Does it follow the rule?']], ln: '✓' }] },
        checks: [
          { id: 'C2c1', std: G3, q: E('Which is ALWAYS true?', '¿Qué es SIEMPRE cierto?'), ch: [E('A square is a rhombus.', 'Un cuadrado es un rombo.'), [E('A rhombus is a square.', 'Un rombo es un cuadrado.'), 'A rhombus may not have right angles.', 'Does every rhombus have 4 right angles?'], [E('A trapezoid is a rectangle.', 'Un trapecio es un rectángulo.'), 'Most trapezoids have no right angles.', 'Does every trapezoid have 4 right angles?']], hint: E('A square has 4 equal sides.', 'Un cuadrado tiene 4 lados iguales.') },
          { id: 'C2c2', std: G3, q: E('A shape has 4 sides and exactly 1 pair of parallel sides. It is a...', 'Una figura de 4 lados con exactamente 1 par de lados paralelos es...'), ch: [E('trapezoid', 'trapecio'), [E('parallelogram', 'paralelogramo'), 'A parallelogram needs 2 pairs.', 'How many pairs are parallel?'], [E('rectangle', 'rectángulo'), 'A rectangle has 2 pairs of parallel sides.', 'How many pairs are parallel?']], hint: E('At least 1 pair', 'Al menos 1 par') },
          { id: 'C2c3', std: G3, q: E('Which property do ALL rectangles have?', '¿Qué propiedad tienen TODOS los rectángulos?'), ch: [E('4 right angles', '4 ángulos rectos'), [E('4 equal sides', '4 lados iguales'), 'Only some rectangles (squares) do.', 'Is a long rectangle a square?'], [E('no parallel sides', 'ningún lado paralelo'), 'Rectangles have 2 pairs of parallel sides.', 'Look at opposite sides.']], hint: E('Think of the corners.', 'Piensa en las esquinas.') }],
        can: E('classify quadrilaterals by their properties.', 'clasificar cuadriláteros por sus propiedades.'),
        recap: [E('Check the rules of each group', 'Revisa las reglas de cada grupo'), E('A shape can be in many groups', 'Una figura puede estar en muchos grupos'), E('Square → rectangle, rhombus → parallelogram → quadrilateral', 'Cuadrado → rectángulo, rombo → paralelogramo → cuadrilátero')] },

      { id: 'C3', from: [6, 7, 8, 9], prac: ['C7p5', 'C7p6'], title: E('Two patterns, one graph', 'Dos patrones, una gráfica'), std: O3, anim: pairsGraph(),
        hook: 'Two patterns can be partners! Let’s compare them and graph them.',
        big: E('Make each pattern with its <b>rule</b>. Line up the terms. Write <b>ordered pairs</b> (first pattern, second pattern) and graph them. Look for a <b>relationship</b>: is one always 2 times, 3 times... the other?', 'Haz cada patrón con su <b>regla</b>. Forma <b>pares ordenados</b> y grafícalos. Busca una <b>relación</b>.'),
        words: [[E('Rule', 'Regla'), E('what you do to get the next term', 'lo que haces para obtener el siguiente término')], [E('Term', 'Término'), E('one number in a pattern', 'un número del patrón')]],
        watch: E('Both patterns must use the same number of steps for each pair.', 'Los dos patrones deben usar el mismo número de pasos.'),
        walk: { prob: E('Pattern A: start 0, add 3. Pattern B: start 0, add 6. Compare.', 'A: empieza en 0, suma 3. B: empieza en 0, suma 6. Compara.'), steps: [
          { q: E('First four terms of A:', 'Primeros cuatro términos de A:'), ch: ['0, 3, 6, 9', ['3, 6, 9, 12', 'The pattern STARTS at 0.', 'What is the first term?'], ['0, 6, 12, 18', 'That is pattern B.', 'What does A add?']], ln: 'A: 0, 3, 6, 9' },
          { q: E('First four terms of B:', 'Primeros cuatro de B:'), ch: ['0, 6, 12, 18', ['0, 3, 6, 9', 'That is A.', 'What does B add?']], ln: 'B: 0, 6, 12, 18' },
          { q: E('How do they compare?', '¿Cómo se comparan?'), ch: [E('B is 2 times A', 'B es el doble de A'), [E('B is 3 more than A', 'B es 3 más que A'), 'Check: 9 + 3 = 12, not 18.', 'What times 9 is 18?'], [E('A is 2 times B', 'A es el doble de B'), 'A is the smaller one.', 'Which pattern is bigger?']], ln: '(0,0), (3,6), (6,12), (9,18): B = 2 × A' }] },
        checks: [
          { id: 'C3c1', std: O3, q: E('Start at 0, add 4. What is the 5th term?', 'Empieza en 0, suma 4. ¿Quinto término?'), ans: 16, miss: [[20, 'The 1st term is 0: 0, 4, 8, 12, 16.', 'Did you start at 0?']], hint: '0, 4, 8, 12, ?' },
          { id: 'C3c2', std: O3, q: E('A: 0, 2, 4, 6. B: 0, 8, 16, 24. B is how many times A?', 'A: 0, 2, 4, 6. B: 0, 8, 16, 24. ¿B es cuántas veces A?'), ans: 4, miss: [[6, 'Compare one pair: 8 ÷ 2.', 'What is 8 ÷ 2?']], hint: '8 ÷ 2' },
          { id: 'C3c3', std: O3, q: E('Which ordered pair comes from A: 0, 1, 2 and B: 0, 5, 10?', '¿Qué par sale de A: 0, 1, 2 y B: 0, 5, 10?'), ch: ['(2, 10)', ['(10, 2)', 'A goes first.', 'Which pattern is x?'], ['(2, 5)', 'Match terms in the same position.', 'What is the 3rd term of B?']], hint: E('Match the 3rd terms.', 'Une los terceros términos.') }],
        can: E('compare two patterns and graph them.', 'comparar dos patrones y graficarlos.'),
        recap: [E('Make each pattern from its rule', 'Haz cada patrón'), E('Pair the terms', 'Forma pares'), E('Find the relationship', 'Busca la relación')] }
    ],
    practice: [
      { id: 'C7p1', std: G1, q: E('Which point is 5 across and 0 up?', '¿Qué punto está 5 a la derecha y 0 arriba?'), ch: ['(5, 0)', ['(0, 5)', 'Across is first.', 'Which number is x?']], hint: '(x, y)' },
      { id: 'C7p2', std: G2, q: E('A bug moves from (1, 4) to (6, 4). How far did it move?', 'Un insecto va de (1, 4) a (6, 4). ¿Cuánto se movió?'), ans: 5, miss: [[7, 'Subtract the x values: 6 − 1.', 'Which numbers changed?']], hint: '6 − 1' },
      { id: 'C7p3', std: G3, q: E('A rhombus always has...', 'Un rombo siempre tiene...'), ch: [E('4 equal sides', '4 lados iguales'), [E('4 right angles', '4 ángulos rectos'), 'Only some rhombuses do (squares).', 'What defines a rhombus?'], [E('only 1 pair of parallel sides', 'solo 1 par de lados paralelos'), 'A rhombus has 2 pairs.', 'Is a rhombus a parallelogram?']], hint: E('Think of a diamond.', 'Piensa en un diamante.') },
      { id: 'C7p4', std: G3, q: E('True or false: every parallelogram is a trapezoid.', 'Verdadero o falso: todo paralelogramo es un trapecio.'), ch: [E('false', 'falso'), [E('true', 'verdadero'), 'A trapezoid has EXACTLY 1 pair of parallel sides. Parallelograms have 2, so they are not trapezoids.', 'How many pairs of parallel sides does a parallelogram have?']], hint: E('Exactly 1 pair', 'Exactamente 1 par') },
      { id: 'C7p5', std: O3, q: E('Start at 0, add 5. What is the 4th term?', 'Empieza en 0, suma 5. ¿Cuarto término?'), ans: 15, miss: [[20, 'The 1st term is 0: 0, 5, 10, 15.', 'Did you start at 0?']], hint: '0, 5, 10, ?' },
      { id: 'C7p6', std: O3, q: E('A: 0, 3, 6, 9. B: 0, 9, 18, 27. Which is true?', 'A: 0, 3, 6, 9. B: 0, 9, 18, 27. ¿Qué es cierto?'), ch: [E('B is 3 times A', 'B es el triple de A'), [E('B is 6 more than A', 'B es 6 más que A'), 'Check: 9 + 6 = 15, not 27.', 'What is 27 ÷ 9?'], [E('A is 3 times B', 'A es el triple de B'), 'A is smaller.', 'Which is bigger?']], hint: '27 ÷ 9' }
    ]
  });
})();
