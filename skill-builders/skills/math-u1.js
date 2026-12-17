/* Skill Builders · Math Unit 1 · Volume (NC.5.MD.3, NC.5.MD.4, NC.5.MD.5) · © 2026 Alexis Tesnar */
(function () {
  var E = SB.E, A5 = SB.A5, M3 = 'NC.5.MD.3', M4 = 'NC.5.MD.4', M5 = 'NC.5.MD.5';
  SB.unit({
    n: 'math-u1', label: 'Math Unit 1', title: E('Volume', 'Volumen'), std: 'NC.5.MD.3 · 4 · 5', std0: M5, sendUnit: 'Math 1',
    lessons: [
      { id: 'V1', from: [1, 2, 3, 4], prac: ['V1p1', 'V1p2'], title: E('Counting cubes', 'Contar cubos'), std: M3, anim: A5.cubes(4, 3, 2),
        hook: 'How much space is inside a box? We can fill it with little cubes and count them!',
        big: E('<b>Volume</b> is how much space something takes up. We measure it in <b>cubic units</b>: how many unit cubes fill it, with no gaps and no overlaps. Count <b>one layer</b>, then count the <b>layers</b>.', 'El <b>volumen</b> es cuánto espacio ocupa algo. Se mide en <b>unidades cúbicas</b>: cuántos cubos lo llenan sin huecos. Cuenta <b>una capa</b> y luego las <b>capas</b>.'),
        words: [[E('Volume', 'Volumen'), E('the space inside a 3-D shape', 'el espacio dentro de una figura 3-D')], [E('Unit cube', 'Cubo unitario'), E('a cube 1 unit long, 1 wide, 1 tall', 'un cubo de 1 unidad por lado')], [E('Layer', 'Capa'), E('one flat level of cubes', 'un nivel plano de cubos')]],
        watch: E('Count the hidden cubes too. A box is full inside, not just the cubes you can see.', 'Cuenta también los cubos escondidos.'),
        walk: { prob: E('A box is 5 cubes long, 2 cubes wide and 3 layers tall. How many cubes fill it?', 'Una caja mide 5 cubos de largo, 2 de ancho y 3 capas de alto. ¿Cuántos cubos la llenan?'), steps: [
          { q: E('How many cubes are in one layer?', '¿Cuántos cubos hay en una capa?'), ch: ['10', ['7', 'That is 5 + 2. A layer is 5 rows of 2, so multiply.', 'What is 5 × 2?'], ['30', 'That is the whole box. We want just ONE layer first.', 'How many cubes are on the bottom only?']], ln: 'One layer: 5 × 2 = 10 cubes' },
          { q: E('How many layers are there?', '¿Cuántas capas hay?'), ch: ['3', ['2', '2 is the width. The box is 3 layers tall.', 'How tall is the box?'], ['10', '10 is the cubes in one layer.', 'How many layers are stacked?']], ln: '3 layers' },
          { q: E('How many cubes fill the box?', '¿Cuántos cubos llenan la caja?'), ch: ['30', ['13', 'That is 10 + 3. Each layer has 10 cubes, so multiply.', 'What is 10 × 3?'], ['10', 'That is only one layer.', 'How many layers of 10?']], ln: '10 × 3 = 30 cubic units' }] },
        checks: [
          { id: 'V1c1', std: M3, q: E('One layer has 12 cubes. There are 4 layers. What is the volume?', 'Una capa tiene 12 cubos. Hay 4 capas. ¿Cuál es el volumen?'), ans: 48, miss: [[16, 'That is 12 + 4. Multiply the layers.', 'What is 12 × 4?']], hint: E('12 × 4', '12 × 4') },
          { id: 'V1c2', std: M3, q: E('Which unit measures volume?', '¿Qué unidad mide el volumen?'), ch: [E('cubic centimeters (cm³)', 'centímetros cúbicos (cm³)'), [E('centimeters (cm)', 'centímetros (cm)'), 'Centimeters measure length, a line.', 'Volume fills space. What shape fills space?'], [E('square centimeters (cm²)', 'centímetros cuadrados (cm²)'), 'Square units measure area, a flat surface.', 'Is volume flat or 3-D?']], hint: E('Volume is counted in cubes.', 'El volumen se cuenta en cubos.') },
          { id: 'V1c3', std: M3, q: E('A box is 3 long, 3 wide and 2 tall. How many unit cubes fill it?', 'Una caja mide 3 de largo, 3 de ancho y 2 de alto. ¿Cuántos cubos la llenan?'), ans: 18, miss: [[8, 'That is 3 + 3 + 2. Multiply instead.', 'One layer is 3 × 3. How many layers?']], hint: E('3 × 3 = 9 in a layer. 2 layers.', '3 × 3 = 9 por capa. 2 capas.') }],
        can: E('find volume by counting layers of unit cubes.', 'encontrar el volumen contando capas de cubos.'),
        recap: [E('Count the cubes in one layer', 'Cuenta los cubos de una capa'), E('Count the layers', 'Cuenta las capas'), E('Multiply: cubes per layer × layers', 'Multiplica: cubos por capa × capas')] },

      { id: 'V2', from: [5, 6], prac: ['V1p3', 'V1p4'], title: E('V = l × w × h and V = B × h', 'V = l × a × h y V = B × h'), std: M5,
        anim: A5.steps('Two volume formulas', [
          { t: 'l = 6, w = 4, h = 5', cap: E('A box is 6 cm long, 4 cm wide and 5 cm tall.', 'Una caja mide 6 cm de largo, 4 de ancho y 5 de alto.') },
          { t: 'V = l × w × h = 6 × 4 × 5', cap: E('Formula 1: multiply <b>length × width × height</b>.', 'Fórmula 1: <b>largo × ancho × alto</b>.') },
          { t: 'B = 6 × 4 = 24', cap: E('Formula 2: <b>B</b> is the area of the base. 6 × 4 = 24 square cm.', 'Fórmula 2: <b>B</b> es el área de la base: 24.') },
          { t: 'V = B × h = 24 × 5 = 120 cm³', cap: E('Base × height: 24 × 5 = <b>120 cubic cm</b>. Both formulas give the same answer.', 'Base × altura = <b>120 cm³</b>. Las dos fórmulas dan lo mismo.') }]),
        hook: 'Counting cubes is slow. Here are two quick formulas that do the counting for you!',
        big: E('<b>V = l × w × h</b>: multiply length, width and height. <b>V = B × h</b>: B is the <b>area of the base</b> (one layer), times the height (the number of layers). They are the same idea.', '<b>V = l × a × h</b>. <b>V = B × h</b>: B es el <b>área de la base</b> (una capa) por la altura (las capas).'),
        words: [[E('Base (B)', 'Base (B)'), E('the area of the bottom face: l × w', 'el área de la cara de abajo: l × a')], [E('Height (h)', 'Altura (h)'), E('how tall: the number of layers', 'qué tan alto: el número de capas')]],
        watch: E('You can multiply in any order: 6 × 4 × 5 = 4 × 5 × 6. Pick the easy order!', 'Puedes multiplicar en cualquier orden.'),
        walk: { prob: E('A fish tank is 10 in long, 5 in wide and 8 in tall. Find its volume.', 'Una pecera mide 10 pulg de largo, 5 de ancho y 8 de alto. Halla su volumen.'), steps: [
          { q: E('What is the area of the base, B?', '¿Cuál es el área de la base, B?'), ch: ['50 square inches', ['15 square inches', '10 + 5 = 15. Area is length TIMES width.', 'What is 10 × 5?'], ['80 square inches', 'That is 10 × 8, the front face. The base is the bottom.', 'Which two numbers make the bottom?']], ln: 'B = 10 × 5 = 50' },
          { q: E('Multiply B by the height.', 'Multiplica B por la altura.'), ch: ['400 cubic inches', ['58 cubic inches', 'That is 50 + 8. Multiply the base by the height.', 'What is 50 × 8?'], ['40 cubic inches', '50 × 8 = 400. Check the zero.', 'What is 5 × 8? Then add the zero.']], ln: 'V = 50 × 8 = 400 in³' },
          { q: E('Check with l × w × h. Which order is easiest?', 'Comprueba con l × a × h. ¿Qué orden es más fácil?'), ch: ['10 × (5 × 8) = 10 × 40', ['10 + 5 + 8', 'Volume multiplies. It does not add.', 'Is the sign + or ×?'], ['10 × 5 + 8', 'Multiply all three numbers.', 'What should you do with the 8?']], ln: '10 × 40 = 400 ✓' }] },
        checks: [
          { id: 'V2c1', std: M5, q: E('l = 7 m, w = 2 m, h = 3 m. What is V?', 'l = 7 m, a = 2 m, h = 3 m. ¿Cuánto es V?'), ans: 42, miss: [[12, 'That is 7 + 2 + 3. Multiply.', 'What is 7 × 2 × 3?']], hint: E('7 × 2 = 14, then 14 × 3', '7 × 2 = 14, luego 14 × 3') },
          { id: 'V2c2', std: M5, q: E('The base area is 30 cm². The height is 9 cm. What is V?', 'El área de la base es 30 cm². La altura es 9 cm. ¿Cuánto es V?'), ans: 270, miss: [[39, 'That is 30 + 9. Multiply B × h.', 'What is 30 × 9?']], hint: E('V = B × h', 'V = B × h') },
          { id: 'V2c3', std: M5, q: E('Which expression gives the volume of a box 4 by 5 by 6?', '¿Qué expresión da el volumen de una caja de 4 por 5 por 6?'), ch: ['(4 × 5) × 6', ['4 + 5 + 6', 'Volume is found by multiplying.', 'Should we add or multiply?'], ['4 × 5 + 6', 'The 6 must be multiplied too.', 'What happens to the height?']], hint: E('B × h, where B = 4 × 5', 'B × h, con B = 4 × 5') }],
        can: E('use V = l × w × h and V = B × h.', 'usar V = l × a × h y V = B × h.'),
        recap: [E('Find B = l × w (one layer)', 'Halla B = l × a (una capa)'), E('Multiply by h (the layers)', 'Multiplica por h (las capas)'), E('Write cubic units', 'Escribe unidades cúbicas')] },

      { id: 'V3', from: [7, 9, 10], prac: ['V1p5', 'V1p6'], title: E('Find the missing dimension', 'Halla la medida que falta'), std: M5,
        anim: A5.steps('Missing height', [
          { t: 'V = 60, l = 5, w = 3, h = ?', cap: E('A box holds 60 cubic units. It is 5 long and 3 wide. How tall is it?', 'Una caja tiene 60 unidades cúbicas, 5 de largo y 3 de ancho. ¿Qué altura tiene?') },
          { t: 'B = 5 × 3 = 15', cap: E('Find the base first: <b>15</b> cubes in one layer.', 'Halla la base: <b>15</b> cubos por capa.') },
          { t: '15 × h = 60', cap: E('How many layers of 15 make 60?', '¿Cuántas capas de 15 hacen 60?') },
          { t: 'h = 60 ÷ 15 = 4', cap: E('Divide: <b>h = 4</b>. Check: 5 × 3 × 4 = 60 ✓', 'Divide: <b>h = 4</b>.') }]),
        hook: 'If we know the volume, we can work backwards to find a missing side!',
        big: E('If you know the volume and two dimensions, <b>multiply the two you know</b>, then <b>divide the volume</b> by that number. Division undoes multiplication.', 'Si sabes el volumen y dos medidas, <b>multiplica las dos que sabes</b> y <b>divide el volumen</b> entre ese número.'),
        words: [[E('Dimension', 'Dimensión'), E('a length, width or height', 'un largo, ancho o alto')]],
        watch: E('Divide the volume by the <b>product</b> of the other two, not by just one of them.', 'Divide entre el <b>producto</b> de las otras dos.'),
        walk: { prob: E('V = 96 cm³. The base is 4 cm by 6 cm. Find the height.', 'V = 96 cm³. La base mide 4 por 6 cm. Halla la altura.'), steps: [
          { q: E('What is B?', '¿Cuánto es B?'), ch: ['24', ['10', '4 + 6 = 10. The base area is 4 × 6.', 'What is 4 × 6?'], ['96', '96 is the whole volume.', 'What is the area of the bottom?']], ln: 'B = 4 × 6 = 24' },
          { q: E('Which equation fits?', '¿Qué ecuación sirve?'), ch: ['24 × h = 96', ['24 + h = 96', 'Volume is B TIMES h.', 'Is it plus or times?'], ['96 × 24 = h', 'The height is smaller than the volume. Divide.', 'What undoes × 24?']], ln: '24 × h = 96' },
          { q: E('Solve. h = ?', 'Resuelve. h = ?'), ch: ['4 cm', ['72 cm', 'That is 96 − 24. Divide instead.', 'What is 96 ÷ 24?'], ['6 cm', '6 is the width. 24 × 6 = 144.', 'What is 24 × 4?']], ln: 'h = 96 ÷ 24 = 4 cm' }] },
        checks: [
          { id: 'V3c1', std: M5, q: E('V = 80. l = 4, w = 5. What is h?', 'V = 80. l = 4, a = 5. ¿Cuánto es h?'), ans: 4, miss: [[71, 'That is 80 − 9. Divide by 4 × 5 = 20.', 'What is 80 ÷ 20?']], hint: E('80 ÷ (4 × 5)', '80 ÷ (4 × 5)') },
          { id: 'V3c2', std: M5, q: E('A box has B = 18 ft² and V = 126 ft³. How tall is it?', 'Una caja tiene B = 18 pies² y V = 126 pies³. ¿Qué altura tiene?'), ans: 7, miss: [[108, 'That is 126 − 18. Divide.', 'What is 126 ÷ 18?']], hint: E('126 ÷ 18', '126 ÷ 18') },
          { id: 'V3c3', std: M5, q: E('V = 72, h = 3, w = 4. What is l?', 'V = 72, h = 3, a = 4. ¿Cuánto es l?'), ans: 6, miss: [[18, 'That is 72 ÷ 4. Divide by 3 × 4 = 12.', 'What is 3 × 4?'], [24, 'That is 72 ÷ 3. Divide by 3 × 4 = 12.', 'What is 3 × 4?']], hint: E('72 ÷ 12', '72 ÷ 12') }],
        can: E('find a missing length, width or height.', 'hallar un largo, ancho o alto que falta.'),
        recap: [E('Multiply the two known dimensions', 'Multiplica las dos medidas conocidas'), E('Divide the volume by that product', 'Divide el volumen entre ese producto'), E('Check by multiplying all three', 'Comprueba multiplicando las tres')] },

      { id: 'V4', from: [8, 11], prac: ['V1p7', 'V1p8'], title: E('Two boxes put together', 'Dos cajas juntas'), std: M5,
        anim: A5.steps('Composite figure', [
          { t: 'Box A: 4 × 3 × 2', cap: E('This shape is made of two boxes. Box A is 4 by 3 by 2.', 'Esta figura tiene dos cajas. La caja A mide 4 × 3 × 2.') },
          { t: 'A = 24', cap: E('Volume of A: 4 × 3 × 2 = <b>24</b>.', 'Volumen de A: <b>24</b>.') },
          { t: 'Box B: 2 × 3 × 5 = 30', cap: E('Box B is 2 by 3 by 5. Its volume is <b>30</b>.', 'La caja B mide 2 × 3 × 5: <b>30</b>.') },
          { t: '24 + 30 = 54 cubic units', cap: E('Add the two volumes: <b>54 cubic units</b>.', 'Suma los dos volúmenes: <b>54</b>.') }]),
        hook: 'Some shapes look tricky, but they are just two boxes stuck together.',
        big: E('Split the shape into <b>two boxes</b> that do not overlap. Find each <b>volume</b>. Then <b>add</b> them.', 'Divide la figura en <b>dos cajas</b> sin encimarse. Halla cada <b>volumen</b> y luego <b>súmalos</b>.'),
        words: [[E('Composite figure', 'Figura compuesta'), E('a shape made of two or more simpler shapes', 'una figura hecha de figuras más simples')]],
        watch: E('Do not count the same part twice. The two boxes must not overlap.', 'No cuentes la misma parte dos veces.'),
        walk: { prob: E('An L-shaped planter is a 6 × 2 × 2 box next to a 2 × 2 × 4 box. Find the volume.', 'Una maceta en forma de L es una caja de 6 × 2 × 2 junto a otra de 2 × 2 × 4. Halla el volumen.'), steps: [
          { q: E('Volume of the first box?', '¿Volumen de la primera caja?'), ch: ['24', ['10', '6 + 2 + 2 = 10. Multiply.', 'What is 6 × 2 × 2?'], ['12', '6 × 2 = 12 is one layer. There are 2 layers.', 'What is 12 × 2?']], ln: '6 × 2 × 2 = 24' },
          { q: E('Volume of the second box?', '¿Volumen de la segunda caja?'), ch: ['16', ['8', '2 + 2 + 4 = 8. Multiply.', 'What is 2 × 2 × 4?'], ['4', 'That is one layer.', 'How many layers?']], ln: '2 × 2 × 4 = 16' },
          { q: E('Total volume?', '¿Volumen total?'), ch: ['40 cubic units', ['384 cubic units', 'Do not multiply the two volumes. Add them.', 'What is 24 + 16?'], ['24 cubic units', 'Include both boxes.', 'What is 24 + 16?']], ln: '24 + 16 = 40' }] },
        checks: [
          { id: 'V4c1', std: M5, q: E('Box A has V = 45. Box B has V = 20. What is the total?', 'La caja A tiene V = 45 y la B, V = 20. ¿Total?'), ans: 65, miss: [[900, 'Add the volumes, do not multiply.', 'What is 45 + 20?']], hint: E('45 + 20', '45 + 20') },
          { id: 'V4c2', std: M5, q: E('A figure is a 5 × 2 × 3 box on top of a 5 × 4 × 1 box. Total volume?', 'Una figura es una caja de 5 × 2 × 3 sobre otra de 5 × 4 × 1. ¿Volumen total?'), ans: 50, miss: [[30, 'That is only the top box. Add the bottom box: 20.', 'What is 5 × 4 × 1?']], hint: E('30 + 20', '30 + 20') },
          { id: 'V4c3', std: M5, q: E('Which is the best first step for an L-shaped solid?', '¿Cuál es el mejor primer paso para un sólido en forma de L?'), ch: [E('Split it into two boxes', 'Dividirlo en dos cajas'), [E('Multiply every number you see', 'Multiplicar todos los números'), 'Some numbers belong to different boxes.', 'How can you make it into simple boxes?'], [E('Add all the side lengths', 'Sumar todos los lados'), 'Adding lengths does not give volume.', 'What two shapes make the L?']], hint: E('Two boxes, two volumes, then add.', 'Dos cajas, dos volúmenes, luego suma.') }],
        can: E('find the volume of a figure made of two boxes.', 'hallar el volumen de una figura de dos cajas.'),
        recap: [E('Split into two boxes', 'Divide en dos cajas'), E('Find each volume', 'Halla cada volumen'), E('Add them', 'Súmalos')] }
    ],
    practice: [
      { id: 'V1p1', std: M3, q: E('One layer has 8 cubes. There are 5 layers. Volume?', 'Una capa tiene 8 cubos. Hay 5 capas. ¿Volumen?'), ans: 40, miss: [[13, 'Multiply 8 × 5.', 'Is it + or ×?']], hint: '8 × 5' },
      { id: 'V1p2', std: M3, q: E('A box is 6 cubes long, 2 wide and 2 tall. How many cubes?', 'Una caja mide 6 cubos de largo, 2 de ancho y 2 de alto. ¿Cuántos cubos?'), ans: 24, miss: [[10, 'Multiply 6 × 2 × 2.', 'One layer is 6 × 2.']], hint: E('6 × 2 = 12 per layer', '6 × 2 = 12 por capa') },
      { id: 'V1p3', std: M5, q: E('l = 9 cm, w = 2 cm, h = 5 cm. V = ?', 'l = 9 cm, a = 2 cm, h = 5 cm. V = ?'), ans: 90, miss: [[16, 'Multiply all three.', 'What is 2 × 5? Then × 9.']], hint: E('2 × 5 = 10, then 10 × 9', '2 × 5 = 10, luego × 9') },
      { id: 'V1p4', std: M5, q: E('B = 35 in², h = 4 in. V = ?', 'B = 35 pulg², h = 4 pulg. V = ?'), ans: 140, miss: [[39, 'V = B × h. Multiply.', 'What is 35 × 4?']], hint: '35 × 4' },
      { id: 'V1p5', std: M5, q: E('V = 150, l = 5, w = 5. h = ?', 'V = 150, l = 5, a = 5. h = ?'), ans: 6, miss: [[30, 'That is 150 ÷ 5. Divide by 25.', 'What is 5 × 5?']], hint: '150 ÷ 25' },
      { id: 'V1p6', std: M5, q: E('A cube has sides of 4 cm. V = ?', 'Un cubo tiene lados de 4 cm. V = ?'), ans: 64, miss: [[12, 'Multiply 4 × 4 × 4.', 'What is 4 × 4?'], [16, 'That is one layer. There are 4 layers.', 'What is 16 × 4?']], hint: '4 × 4 × 4' },
      { id: 'V1p7', std: M5, q: E('Two boxes: 3 × 3 × 3 and 4 × 2 × 1. Total volume?', 'Dos cajas: 3 × 3 × 3 y 4 × 2 × 1. ¿Volumen total?'), ans: 35, miss: [[27, 'Add the second box: 8.', 'What is 4 × 2 × 1?']], hint: '27 + 8' },
      { id: 'V1p8', std: M5, q: E('A toy box is 3 ft long, 2 ft wide, 2 ft tall. A second one is the same. Total volume?', 'Un baúl mide 3 × 2 × 2 pies. Hay otro igual. ¿Volumen total?'), ans: 24, miss: [[12, 'That is one box. There are two.', 'What is 12 + 12?']], hint: E('12 + 12', '12 + 12') }
    ]
  });
})();
