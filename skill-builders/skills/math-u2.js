/* Skill Builders · Math Unit 2 · Fractions as Division and Multiplying Fractions (NC.5.NF.3, NC.5.NF.4) · © 2026 Alexis Tesnar */
(function () {
  var E = SB.E, A5 = SB.A5, N3 = 'NC.5.NF.3', N4 = 'NC.5.NF.4';
  SB.unit({
    n: 'math-u2', label: 'Math Unit 2', title: E('Fractions as Division and Multiplying Fractions', 'Fracciones como división y multiplicar fracciones'), std: 'NC.5.NF.3 · NC.5.NF.4', std0: N3, sendUnit: 'Math 2',
    lessons: [
      { id: 'F1', from: [1, 2, 3, 4, 5, 6, 7, 8, 13], prac: ['F2p1', 'F2p2'], title: E('A fraction is division', 'Una fracción es una división'), std: N3, anim: A5.share(3, 4),
        hook: 'Three sandwiches, four friends. How much does each friend get? A fraction tells us!',
        big: E('<b>a ÷ b = a/b</b>. Sharing <b>a</b> things equally among <b>b</b> people gives each person <b>a/b</b>. The top number is what is shared. The bottom number is how many share.', '<b>a ÷ b = a/b</b>. Repartir <b>a</b> cosas entre <b>b</b> personas da <b>a/b</b> a cada una.'),
        words: [[E('Numerator', 'Numerador'), E('top number: what is being shared', 'número de arriba: lo que se reparte')], [E('Denominator', 'Denominador'), E('bottom number: how many equal shares', 'número de abajo: cuántas partes iguales')], [E('Mixed number', 'Número mixto'), E('a whole number and a fraction, like 1 1/2', 'un entero y una fracción, como 1 1/2')]],
        watch: E('5 ÷ 2 is 5/2 = 2 1/2, not 2/5. The number being shared goes on <b>top</b>.', '5 ÷ 2 es 5/2, no 2/5. Lo que se reparte va <b>arriba</b>.'),
        walk: { prob: E('7 pizzas are shared equally by 3 friends. How much pizza does each get?', '7 pizzas se reparten entre 3 amigos. ¿Cuánto recibe cada uno?'), steps: [
          { q: E('Which division matches?', '¿Qué división corresponde?'), ch: ['7 ÷ 3', ['3 ÷ 7', 'The pizzas (7) are being shared.', 'What is being shared?']], ln: '7 ÷ 3' },
          { q: E('Write it as a fraction.', 'Escríbela como fracción.'), ch: ['7/3', ['3/7', 'Each friend gets MORE than one pizza, and 3/7 is less than 1.', 'Does each friend get more or less than 1 pizza?']], ln: '7 ÷ 3 = 7/3' },
          { q: E('As a mixed number?', '¿Como número mixto?'), ch: ['2 1/3', ['2 1/7', '7 ÷ 3 = 2 with 1 left over, and the 1 is shared by 3.', 'What is left over, and how many share it?'], ['3 1/3', '3 × 3 = 9, more than 7.', 'How many whole 3s fit in 7?']], ln: '2 1/3 pizzas each' }] },
        checks: [
          { id: 'F1c1', std: N3, q: E('Write <b>5 ÷ 8</b> as a fraction.', 'Escribe <b>5 ÷ 8</b> como fracción.'), ch: ['5/8', ['8/5', 'The first number goes on top.', 'What is being shared?']], hint: E('a ÷ b = a/b', 'a ÷ b = a/b') },
          { id: 'F1c2', std: N3, q: E('4 friends share 3 granola bars equally. How much does each get?', '4 amigos comparten 3 barras. ¿Cuánto recibe cada uno?'), ch: ['3/4 bar', ['4/3 bar', '3 bars for 4 people: each gets less than 1.', 'What is 3 ÷ 4?'], ['1 bar', 'There are fewer bars than people.', 'Can everyone get a whole bar?']], hint: E('3 ÷ 4', '3 ÷ 4') },
          { id: 'F1c3', std: N3, q: E('11 ÷ 4 is between which two whole numbers?', '¿11 ÷ 4 está entre qué dos números enteros?'), ch: [E('2 and 3', '2 y 3'), [E('3 and 4', '3 y 4'), '4 × 3 = 12, which is more than 11.', 'What is 4 × 2? 4 × 3?'], [E('11 and 12', '11 y 12'), 'Dividing by 4 makes it much smaller.', 'How many 4s fit in 11?']], hint: E('11/4 = 2 3/4', '11/4 = 2 3/4') }],
        can: E('see a fraction as division and solve sharing problems.', 'ver una fracción como división.'),
        recap: [E('What is shared goes on top', 'Lo que se reparte va arriba'), E('How many share goes on the bottom', 'Cuántos comparten va abajo'), E('Change to a mixed number if it is more than 1', 'Cambia a número mixto si es más de 1')] },

      { id: 'F2', from: [9, 10, 11, 12], prac: ['F2p3', 'F2p4'], title: E('A fraction of a whole number', 'Una fracción de un número entero'), std: N4,
        anim: A5.steps('2/3 of 12', [
          { t: '● ● ● ● ● ● ● ● ● ● ● ●', cap: E('Find <b>2/3 of 12</b> stickers.', 'Halla <b>2/3 de 12</b> calcomanías.') },
          { t: '●●●●  |  ●●●●  |  ●●●●', cap: E('The 3 means: make <b>3 equal groups</b>. 12 ÷ 3 = 4 in each.', 'El 3: haz <b>3 grupos iguales</b>. 12 ÷ 3 = 4.') },
          { t: '●●●●  |  ●●●●', cap: E('The 2 means: take <b>2 of the groups</b>.', 'El 2: toma <b>2 grupos</b>.') },
          { t: '2/3 × 12 = 8', cap: E('2 groups of 4 = <b>8</b>. So 2/3 of 12 is 8.', '2 grupos de 4 = <b>8</b>.') }]),
        hook: 'What is two-thirds of 12 stickers? Let’s split them into groups!',
        big: E('To find <b>a/b of a number</b>: divide the number into <b>b</b> equal groups, then take <b>a</b> of the groups. It is the same as <b>a/b × n = (a × n) ÷ b</b>.', 'Para hallar <b>a/b de un número</b>: divídelo en <b>b</b> grupos iguales y toma <b>a</b> grupos. Es <b>(a × n) ÷ b</b>.'),
        words: [[E('“of”', '“de”'), E('in math, “of” means multiply', 'en matemáticas, “de” significa multiplicar')]],
        watch: E('2/3 of 12 is less than 12. Taking part of something makes it <b>smaller</b>.', '2/3 de 12 es menos que 12.'),
        walk: { prob: E('Find 3/4 of 20.', 'Halla 3/4 de 20.'), steps: [
          { q: E('Split 20 into 4 equal groups. How many in each?', 'Divide 20 en 4 grupos. ¿Cuántos en cada uno?'), ch: ['5', ['4', 'There are 4 groups. Each has 20 ÷ 4.', 'What is 20 ÷ 4?'], ['80', 'That is 20 × 4. We need 4 equal groups.', 'Should you multiply or divide?']], ln: '20 ÷ 4 = 5' },
          { q: E('Take 3 of the groups.', 'Toma 3 de los grupos.'), ch: ['15', ['8', 'That is 5 + 3. Three groups of 5 is 3 × 5.', 'What is 3 × 5?'], ['5', 'That is one group. We need 3.', 'How many groups do we take?']], ln: '3 × 5 = 15' },
          { q: E('Check: 3/4 × 20 = (3 × 20) ÷ 4 = ?', 'Comprueba: (3 × 20) ÷ 4 = ?'), ch: ['15', ['60', 'Divide 60 by 4.', 'What is 60 ÷ 4?']], ln: '60 ÷ 4 = 15 ✓' }] },
        checks: [
          { id: 'F2c1', std: N4, q: E('What is <b>1/5 of 30</b>?', '¿Cuánto es <b>1/5 de 30</b>?'), ans: 6, miss: [[150, 'That is 30 × 5. Find ONE of 5 equal groups.', 'What is 30 ÷ 5?']], hint: '30 ÷ 5' },
          { id: 'F2c2', std: N4, q: E('What is <b>2/3 × 9</b>?', '¿Cuánto es <b>2/3 × 9</b>?'), ans: 6, miss: [[3, 'That is one third. Take TWO thirds.', 'What is 2 × 3?'], [18, 'That is 2 × 9. Still divide by 3.', 'What is 18 ÷ 3?']], hint: E('9 ÷ 3 = 3, then × 2', '9 ÷ 3 = 3, luego × 2') },
          { id: 'F2c3', std: N4, q: E('A class has 24 students. 5/6 ride the bus. How many ride the bus?', 'Hay 24 estudiantes. 5/6 van en autobús. ¿Cuántos?'), ans: 20, miss: [[4, 'That is 1/6. We need 5/6.', 'What is 4 × 5?']], hint: E('24 ÷ 6 = 4, 4 × 5', '24 ÷ 6 = 4, 4 × 5') }],
        can: E('find a fraction of a whole number.', 'hallar una fracción de un número entero.'),
        recap: [E('Divide by the denominator (equal groups)', 'Divide entre el denominador'), E('Multiply by the numerator (groups you take)', 'Multiplica por el numerador'), E('Check: the answer is smaller than the whole', 'Comprueba: el resultado es menor')] },

      { id: 'F3', from: [14, 15, 16], prac: ['F2p5', 'F2p6'], title: E('A fraction of a fraction', 'Una fracción de una fracción'), std: N4, anim: A5.fracGrid(2, 3, 1, 2),
        hook: 'Half of two-thirds of a pan of brownies. How much is that? Let’s draw it!',
        big: E('To multiply fractions, <b>multiply the numerators</b> and <b>multiply the denominators</b>: a/b × c/d = (a × c)/(b × d). The area model shows why: the overlap is the answer.', 'Para multiplicar fracciones: <b>multiplica los numeradores</b> y <b>multiplica los denominadores</b>.'),
        words: [[E('Area model', 'Modelo de área'), E('a square cut both ways to show a product', 'un cuadrado cortado en dos sentidos')], [E('Simplest form', 'Forma simplificada'), E('divide top and bottom by the same number', 'divide arriba y abajo entre el mismo número')]],
        watch: E('Do <b>not</b> find a common denominator to multiply. Just multiply straight across.', '<b>No</b> busques denominador común para multiplicar.'),
        walk: { prob: E('Find 3/4 × 2/5.', 'Halla 3/4 × 2/5.'), steps: [
          { q: E('Multiply the numerators:', 'Multiplica los numeradores:'), ch: ['3 × 2 = 6', ['3 + 2 = 5', 'Multiply, do not add.', 'What is 3 × 2?']], ln: 'top: 6' },
          { q: E('Multiply the denominators:', 'Multiplica los denominadores:'), ch: ['4 × 5 = 20', ['20 and then add', 'Just multiply: 4 × 5 = 20.', 'What is 4 × 5?'], ['4 + 5 = 9', 'Multiply the denominators too.', 'What is 4 × 5?']], ln: 'bottom: 20' },
          { q: E('Simplify 6/20.', 'Simplifica 6/20.'), ch: ['3/10', ['6/20', 'Both 6 and 20 can be divided by 2.', 'What is 6 ÷ 2 and 20 ÷ 2?'], ['1/3', 'Divide top and bottom by the SAME number.', 'What is 20 ÷ 2?']], ln: '6/20 = 3/10' }] },
        checks: [
          { id: 'F3c1', std: N4, q: E('<b>1/2 × 1/3</b> = ?', '<b>1/2 × 1/3</b> = ?'), ch: ['1/6', ['2/5', 'Do not add. Multiply across.', 'What is 2 × 3?'], ['1/5', 'Multiply the bottoms: 2 × 3.', 'What is 2 × 3?']], hint: E('1 × 1 over 2 × 3', '1 × 1 sobre 2 × 3') },
          { id: 'F3c2', std: N4, q: E('<b>2/3 × 4/5</b> = ?', '<b>2/3 × 4/5</b> = ?'), ch: ['8/15', ['6/8', 'Multiply, do not add.', 'What is 2 × 4? 3 × 5?'], ['8/8', 'Multiply the bottoms: 3 × 5.', 'What is 3 × 5?']], hint: E('(2 × 4)/(3 × 5)', '(2 × 4)/(3 × 5)') },
          { id: 'F3c3', std: N4, q: E('Half of a pan is left. You eat 1/4 of what is left. What part of the whole pan did you eat?', 'Queda la mitad. Comes 1/4 de lo que queda. ¿Qué parte del total comiste?'), ch: ['1/8', ['1/6', 'Multiply 1/4 × 1/2: the bottoms make 8.', 'What is 4 × 2?'], ['3/4', 'You ate a part OF a half, so it is less than a half.', 'What is 1/4 of 1/2?']], hint: E('1/4 × 1/2', '1/4 × 1/2') }],
        can: E('multiply a fraction by a fraction.', 'multiplicar una fracción por una fracción.'),
        recap: [E('Multiply the tops', 'Multiplica arriba'), E('Multiply the bottoms', 'Multiplica abajo'), E('Simplify if you can', 'Simplifica si puedes')] },

      { id: 'F4', from: [17, 18, 19, 20], prac: ['F2p7', 'F2p8'], title: E('Area with fraction sides', 'Área con lados fraccionarios'), std: N4, anim: A5.fracGrid(3, 4, 2, 3),
        hook: 'A garden is 3/4 of a meter by 2/3 of a meter. What is its area?',
        big: E('Area of a rectangle = <b>length × width</b>, even when the sides are fractions. With mixed numbers, change them to <b>improper fractions</b> first, or use partial products.', 'Área = <b>largo × ancho</b>, aun con fracciones. Con números mixtos, cámbialos a <b>fracciones impropias</b> primero.'),
        words: [[E('Improper fraction', 'Fracción impropia'), E('top is bigger than the bottom, like 5/2', 'el numerador es mayor, como 5/2')], [E('Square units', 'Unidades cuadradas'), E('units for area', 'unidades de área')]],
        watch: E('Area uses <b>square</b> units: m², ft², in².', 'El área usa unidades <b>cuadradas</b>.'),
        walk: { prob: E('A rug is 2 1/2 ft by 3 ft. What is its area?', 'Una alfombra mide 2 1/2 pies por 3 pies. ¿Cuál es su área?'), steps: [
          { q: E('Change 2 1/2 to an improper fraction.', 'Cambia 2 1/2 a fracción impropia.'), ch: ['5/2', ['3/2', '2 wholes = 4 halves, plus 1 half = 5 halves.', 'How many halves are in 2 wholes?'], ['2/5', 'The bottom stays 2 (halves).', 'What size are the pieces?']], ln: '2 1/2 = 5/2' },
          { q: E('Multiply 5/2 × 3.', 'Multiplica 5/2 × 3.'), ch: ['15/2', ['15/6', 'Only multiply the top by 3. 3 = 3/1.', 'What is 2 × 1?'], ['8/2', 'Multiply, do not add.', 'What is 5 × 3?']], ln: '5/2 × 3/1 = 15/2' },
          { q: E('As a mixed number:', 'Como número mixto:'), ch: ['7 1/2 ft²', ['7 ft²', '15 ÷ 2 = 7 with 1 half left.', 'What is left over?'], ['6 1/2 ft²', 'Check: 2 × 7 = 14, 15 − 14 = 1.', 'How many 2s in 15?']], ln: '15/2 = 7 1/2 ft²' }] },
        checks: [
          { id: 'F4c1', std: N4, q: E('A tile is 1/2 ft by 3/4 ft. Area?', 'Una losa mide 1/2 por 3/4 pie. ¿Área?'), ch: ['3/8 ft²', ['4/6 ft²', 'Multiply, do not add.', 'What is 1 × 3? 2 × 4?'], ['3/6 ft²', 'Multiply the bottoms: 2 × 4 = 8.', 'What is 2 × 4?']], hint: '1/2 × 3/4' },
          { id: 'F4c2', std: N4, q: E('What is <b>1 1/2 × 4</b>?', '¿Cuánto es <b>1 1/2 × 4</b>?'), ans: 6, miss: [[4.5, 'Multiply the 1/2 by 4 too: 1 × 4 + 1/2 × 4.', 'What is 1/2 × 4?']], hint: E('4 + 2', '4 + 2') },
          { id: 'F4c3', std: N4, q: E('A poster is 2/3 m by 3/5 m. Area?', 'Un cartel mide 2/3 m por 3/5 m. ¿Área?'), ch: ['2/5 m²', ['5/8 m²', 'Multiply across: 6/15, then simplify.', 'What is 6/15 in simplest form?'], ['6/8 m²', 'Multiply the bottoms: 3 × 5.', 'What is 3 × 5?']], hint: E('6/15 = 2/5', '6/15 = 2/5') }],
        can: E('find the area of a rectangle with fraction sides.', 'hallar el área con lados fraccionarios.'),
        recap: [E('Area = length × width', 'Área = largo × ancho'), E('Mixed numbers → improper fractions', 'Mixtos → fracciones impropias'), E('Multiply, simplify, write square units', 'Multiplica, simplifica, escribe unidades cuadradas')] }
    ],
    practice: [
      { id: 'F2p1', std: N3, q: E('<b>9 ÷ 4</b> as a mixed number:', '<b>9 ÷ 4</b> como número mixto:'), ch: ['2 1/4', ['4 1/9', '9 ÷ 4 = 2 with 1 left, shared by 4.', 'How many 4s in 9?'], ['2 1/9', 'The leftover 1 is shared by 4.', 'What is the bottom number?']], hint: '9/4' },
      { id: 'F2p2', std: N3, q: E('5 people share 2 pies. How much does each person get?', '5 personas comparten 2 pasteles. ¿Cuánto recibe cada una?'), ch: ['2/5 pie', ['5/2 pie', '2 pies for 5 people: less than 1 each.', 'What is 2 ÷ 5?'], ['3 pies', 'There are fewer pies than people.', 'Is each share more or less than 1?']], hint: '2 ÷ 5' },
      { id: 'F2p3', std: N4, q: E('<b>3/8 of 16</b> = ?', '<b>3/8 de 16</b> = ?'), ans: 6, miss: [[2, 'That is 1/8. Take 3 groups.', 'What is 2 × 3?']], hint: E('16 ÷ 8 = 2, × 3', '16 ÷ 8 = 2, × 3') },
      { id: 'F2p4', std: N4, q: E('<b>4 × 2/3</b> = ?', '<b>4 × 2/3</b> = ?'), ch: ['8/3', ['8/12', 'Only the top is multiplied by 4.', '4 = 4/1. What is 3 × 1?'], ['6/3', 'Multiply, do not add.', 'What is 4 × 2?']], hint: E('(4 × 2)/3', '(4 × 2)/3') },
      { id: 'F2p5', std: N4, q: E('<b>3/5 × 1/2</b> = ?', '<b>3/5 × 1/2</b> = ?'), ch: ['3/10', ['4/7', 'Multiply, do not add.', 'What is 3 × 1? 5 × 2?'], ['3/7', 'Multiply the bottoms.', 'What is 5 × 2?']], hint: '(3 × 1)/(5 × 2)' },
      { id: 'F2p6', std: N4, q: E('<b>5/6 × 3/4</b> in simplest form:', '<b>5/6 × 3/4</b> simplificado:'), ch: ['5/8', ['15/24', 'Simplify: divide top and bottom by 3.', 'What is 15 ÷ 3 and 24 ÷ 3?'], ['8/10', 'Multiply, do not add.', 'What is 5 × 3?']], hint: E('15/24 ÷ 3/3', '15/24 ÷ 3/3') },
      { id: 'F2p7', std: N4, q: E('A rectangle is 1/3 yd by 6 yd. Area in square yards?', 'Un rectángulo mide 1/3 yd por 6 yd. ¿Área?'), ans: 2, miss: [[18, 'That is 3 × 6. Take 1/3 of 6.', 'What is 6 ÷ 3?']], hint: '6 ÷ 3' },
      { id: 'F2p8', std: N4, q: E('A table is 1 1/2 m by 2 m. Area in square meters?', 'Una mesa mide 1 1/2 m por 2 m. ¿Área?'), ans: 3, miss: [[2.5, 'Multiply both parts by 2: 1 × 2 + 1/2 × 2.', 'What is 1/2 × 2?']], hint: '2 + 1' }
    ]
  });
})();
