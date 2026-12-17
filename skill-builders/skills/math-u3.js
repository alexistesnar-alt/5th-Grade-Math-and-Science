/* Skill Builders · Math Unit 3 · Multiplying and Dividing Fractions (NC.5.NF.4, NC.5.NF.5, NC.5.NF.7) · © 2026 Alexis Tesnar */
(function () {
  var E = SB.E, A5 = SB.A5, N4 = 'NC.5.NF.4', N5 = 'NC.5.NF.5', N7 = 'NC.5.NF.7';
  SB.unit({
    n: 'math-u3', label: 'Math Unit 3', title: E('Multiplying and Dividing Fractions', 'Multiplicar y dividir fracciones'), std: 'NC.5.NF.4 · 5 · 7', std0: N7, sendUnit: 'Math 3',
    lessons: [
      { id: 'G1', from: [1, 2, 3, 4, 5, 6, 7], prac: ['G3p1', 'G3p2'], title: E('Multiplying with mixed numbers', 'Multiplicar con números mixtos'), std: N4,
        anim: A5.steps('2 1/2 × 1 1/3', [
          { t: '2 1/2 × 1 1/3', cap: E('Multiply two mixed numbers.', 'Multiplica dos números mixtos.') },
          { t: '5/2 × 4/3', cap: E('Change each to an improper fraction: 2 1/2 = 5/2 and 1 1/3 = 4/3.', 'Cambia a fracciones impropias: 5/2 y 4/3.') },
          { t: '20/6', cap: E('Multiply across: 5 × 4 = 20 and 2 × 3 = 6.', 'Multiplica: 20/6.') },
          { t: '20/6 = 10/3 = 3 1/3', cap: E('Simplify and write it as a mixed number: <b>3 1/3</b>.', 'Simplifica: <b>3 1/3</b>.') }]),
        hook: 'Mixed numbers look tricky to multiply. Here is a trick that always works!',
        big: E('To multiply mixed numbers: <b>1.</b> change each to an <b>improper fraction</b> (whole × bottom + top, over the bottom). <b>2.</b> Multiply tops and bottoms. <b>3.</b> Simplify and change back to a mixed number.', '<b>1.</b> Cambia a <b>fracción impropia</b>. <b>2.</b> Multiplica arriba y abajo. <b>3.</b> Simplifica y vuelve a número mixto.'),
        words: [[E('Improper fraction', 'Fracción impropia'), E('the top is greater than or equal to the bottom', 'el numerador es mayor o igual al denominador')]],
        watch: E('2 1/2 × 1 1/3 is <b>not</b> 2 × 1 and 1/2 × 1/3. That misses two of the parts.', '2 1/2 × 1 1/3 <b>no</b> es 2 × 1 y 1/2 × 1/3.'),
        walk: { prob: E('Find 1 3/4 × 2.', 'Halla 1 3/4 × 2.'), steps: [
          { q: E('1 3/4 as an improper fraction:', '1 3/4 como fracción impropia:'), ch: ['7/4', ['4/4', 'Add the 3 fourths to the 4 fourths in the whole.', 'What is 4 + 3?'], ['13/4', 'That reads 1 and 3 as 13. Use 1 × 4 + 3.', 'What is 1 × 4 + 3?']], ln: '1 3/4 = 7/4' },
          { q: E('7/4 × 2 = ?', '7/4 × 2 = ?'), ch: ['14/4', ['14/8', 'Only the top is multiplied by 2.', '2 = 2/1. What is 4 × 1?'], ['9/4', 'Multiply, do not add.', 'What is 7 × 2?']], ln: '14/4' },
          { q: E('Simplify:', 'Simplifica:'), ch: ['3 1/2', ['3 1/4', '14/4 = 3 with 2/4 left, and 2/4 = 1/2.', 'What is 2/4 in simplest form?'], ['14 1/4', '14 ÷ 4 = 3 with 2 left.', 'How many 4s are in 14?']], ln: '14/4 = 3 2/4 = 3 1/2' }] },
        checks: [
          { id: 'G1c1', std: N4, q: E('2 2/3 as an improper fraction:', '2 2/3 como fracción impropia:'), ch: ['8/3', ['4/3', '2 wholes are 6 thirds. 6 + 2 = 8.', 'What is 2 × 3 + 2?'], ['22/3', 'Use whole × bottom + top.', 'What is 2 × 3 + 2?']], hint: E('2 × 3 + 2', '2 × 3 + 2') },
          { id: 'G1c2', std: N4, q: E('<b>1 1/2 × 1 1/2</b> = ?', '<b>1 1/2 × 1 1/2</b> = ?'), ch: ['2 1/4', ['1 1/4', 'Do not just multiply the parts separately. 3/2 × 3/2 = 9/4.', 'What is 9/4 as a mixed number?'], ['2 1/2', '9/4 = 2 with 1/4 left.', 'What is 9 ÷ 4?']], hint: E('3/2 × 3/2', '3/2 × 3/2') },
          { id: 'G1c3', std: N4, q: E('A recipe needs 2 1/4 cups of flour. You make 3 batches. How many cups?', 'Una receta usa 2 1/4 tazas. Haces 3 tandas. ¿Cuántas tazas?'), ch: ['6 3/4', ['6 1/4', 'Multiply the 1/4 by 3 too: 3/4.', 'What is 3 × 1/4?'], ['5 1/4', '2 × 3 = 6 wholes.', 'What is 2 × 3?']], hint: E('6 + 3/4', '6 + 3/4') }],
        can: E('multiply mixed numbers.', 'multiplicar números mixtos.'),
        recap: [E('Change to improper fractions', 'Cambia a fracciones impropias'), E('Multiply across', 'Multiplica'), E('Simplify, then mixed number', 'Simplifica y escribe número mixto')] },

      { id: 'G2', from: [8], prac: ['G3p3', 'G3p4'], title: E('Bigger or smaller?', '¿Más grande o más pequeño?'), std: N5,
        anim: A5.steps('Scaling', [
          { t: '12 × 1 = 12', cap: E('Multiply 12 by exactly <b>1</b>: it stays the same.', 'Por <b>1</b>: igual.') },
          { t: '12 × 3/4 = 9   (smaller)', cap: E('Multiply by a fraction <b>less than 1</b>: the answer gets <b>smaller</b>.', 'Por una fracción <b>menor que 1</b>: más <b>pequeño</b>.') },
          { t: '12 × 5/4 = 15   (bigger)', cap: E('Multiply by a fraction <b>greater than 1</b>: the answer gets <b>bigger</b>.', 'Por una fracción <b>mayor que 1</b>: más <b>grande</b>.') },
          { t: '< 1 shrinks,  > 1 grows', cap: E('You can tell <b>without computing</b>!', '¡Lo sabes <b>sin calcular</b>!') }]),
        hook: 'Can you guess if an answer gets bigger or smaller, without doing any math? You can!',
        big: E('Multiplying by a number <b>less than 1</b> makes the answer <b>smaller</b>. By a number <b>greater than 1</b>, <b>bigger</b>. By exactly <b>1</b>, the <b>same</b>. This is called <b>scaling</b>.', 'Por un número <b>menor que 1</b>: más <b>pequeño</b>. <b>Mayor que 1</b>: más <b>grande</b>. Exactamente <b>1</b>: <b>igual</b>.'),
        words: [[E('Scaling', 'Escalar'), E('making something bigger or smaller by multiplying', 'agrandar o achicar al multiplicar')]],
        watch: E('Multiplying does <b>not</b> always make bigger! × 1/2 makes it smaller.', '¡Multiplicar <b>no</b> siempre agranda!'),
        walk: { prob: E('Without computing: is 3/5 × 40 more or less than 40?', 'Sin calcular: ¿3/5 × 40 es más o menos que 40?'), steps: [
          { q: E('Is 3/5 less than 1 or greater than 1?', '¿3/5 es menor o mayor que 1?'), ch: [E('less than 1', 'menor que 1'), [E('greater than 1', 'mayor que 1'), 'The top (3) is smaller than the bottom (5).', 'Is 3/5 a whole yet?']], ln: '3/5 < 1' },
          { q: E('So 3/5 × 40 is...', 'Entonces 3/5 × 40 es...'), ch: [E('less than 40', 'menos que 40'), [E('more than 40', 'más que 40'), 'Multiplying by less than 1 shrinks.', 'What does a factor less than 1 do?'], [E('equal to 40', 'igual a 40'), 'Only × 1 keeps it the same.', 'Is 3/5 equal to 1?']], ln: '3/5 × 40 < 40' },
          { q: E('Check: 3/5 × 40 = ?', 'Comprueba: 3/5 × 40 = ?'), ch: ['24', ['120', 'That is 3 × 40. Still divide by 5.', 'What is 120 ÷ 5?'], ['8', 'That is 1/5. We need 3/5.', 'What is 8 × 3?']], ln: '40 ÷ 5 × 3 = 24 < 40 ✓' }] },
        checks: [
          { id: 'G2c1', std: N5, q: E('Is <b>7/8 × 50</b> more or less than 50?', '¿<b>7/8 × 50</b> es más o menos que 50?'), ch: [E('less', 'menos'), [E('more', 'más'), '7/8 is less than 1, so it shrinks.', 'Is 7/8 less than 1?']], hint: E('Compare 7/8 to 1.', 'Compara 7/8 con 1.') },
          { id: 'G2c2', std: N5, q: E('Is <b>1 1/3 × 9</b> more or less than 9?', '¿<b>1 1/3 × 9</b> es más o menos que 9?'), ch: [E('more', 'más'), [E('less', 'menos'), '1 1/3 is greater than 1, so it grows.', 'Is 1 1/3 more than 1?']], hint: E('Compare 1 1/3 to 1.', 'Compara 1 1/3 con 1.') },
          { id: 'G2c3', std: N5, q: E('Which product is greatest?', '¿Qué producto es el mayor?'), ch: ['6/5 × 20', ['5/6 × 20', '5/6 is less than 1.', 'Which factor is greater than 1?'], ['1 × 20', '1 keeps it at 20. Something greater than 1 makes it bigger.', 'Which factor is more than 1?']], hint: E('Look for a factor greater than 1.', 'Busca un factor mayor que 1.') }],
        can: E('predict if a product is bigger or smaller.', 'predecir si un producto es mayor o menor.'),
        recap: [E('Less than 1 → smaller', 'Menor que 1 → menor'), E('Greater than 1 → bigger', 'Mayor que 1 → mayor'), E('Equal to 1 → same', 'Igual a 1 → igual')] },

      { id: 'G3', from: [9, 11, 12, 14], prac: ['G3p5', 'G3p6'], title: E('Whole ÷ unit fraction', 'Entero ÷ fracción unitaria'), std: N7, anim: A5.jumps(3, 4),
        hook: 'How many quarter-cup scoops fit in 3 cups? Let’s count the jumps!',
        big: E('<b>3 ÷ 1/4</b> asks: <b>how many 1/4s fit in 3?</b> There are 4 fourths in each whole, so 3 × 4 = <b>12</b>. Dividing by a unit fraction 1/n is the same as <b>multiplying by n</b>.', '<b>3 ÷ 1/4</b> pregunta: <b>¿cuántos 1/4 caben en 3?</b> Es lo mismo que <b>multiplicar por 4</b>.'),
        words: [[E('Unit fraction', 'Fracción unitaria'), E('a fraction with 1 on top, like 1/4', 'una fracción con 1 arriba')]],
        watch: E('Dividing by a fraction less than 1 gives a <b>bigger</b> answer. That is OK!', 'Dividir entre una fracción menor que 1 da un resultado <b>mayor</b>.'),
        walk: { prob: E('A ribbon is 4 m long. Cut it into pieces 1/3 m long. How many pieces?', 'Un listón mide 4 m. Córtalo en pedazos de 1/3 m. ¿Cuántos pedazos?'), steps: [
          { q: E('Which division?', '¿Qué división?'), ch: ['4 ÷ 1/3', ['1/3 ÷ 4', 'We are cutting the 4 m ribbon INTO 1/3 m pieces.', 'What is being cut up?']], ln: '4 ÷ 1/3' },
          { q: E('How many thirds are in 1 meter?', '¿Cuántos tercios hay en 1 metro?'), ch: ['3', ['1', 'One third is only part of a meter.', 'How many 1/3 pieces make 1 whole?'], ['4', '4 is the number of meters.', 'How many thirds make a whole?']], ln: '3 thirds in each meter' },
          { q: E('How many pieces from 4 m?', '¿Cuántos pedazos de 4 m?'), ch: ['12', ['7', '3 thirds in EACH of 4 meters: multiply.', 'What is 4 × 3?'], ['4/3', 'You get MORE pieces than meters.', 'What is 4 × 3?']], ln: '4 × 3 = 12 pieces' }] },
        checks: [
          { id: 'G3c1', std: N7, q: E('<b>5 ÷ 1/2</b> = ?', '<b>5 ÷ 1/2</b> = ?'), ans: 10, miss: [[2.5, 'That is 5 ÷ 2. How many halves fit in 5?', 'How many halves in 1 whole?']], hint: E('2 halves in each whole', '2 mitades en cada entero') },
          { id: 'G3c2', std: N7, q: E('<b>2 ÷ 1/6</b> = ?', '<b>2 ÷ 1/6</b> = ?'), ans: 12, miss: [[3, 'How many sixths fit in 2? 6 in each whole.', 'What is 2 × 6?']], hint: '2 × 6' },
          { id: 'G3c3', std: N7, q: E('How many 1/4-cup scoops fill a 3-cup bowl?', '¿Cuántas cucharadas de 1/4 de taza llenan un tazón de 3 tazas?'), ans: 12, miss: [[7, 'Multiply: 4 scoops in each cup.', 'What is 3 × 4?']], hint: '3 ÷ 1/4' }],
        can: E('divide a whole number by a unit fraction.', 'dividir un entero entre una fracción unitaria.'),
        recap: [E('Ask: how many fit?', 'Pregunta: ¿cuántos caben?'), E('Count unit fractions in one whole', 'Cuenta cuántos hay en un entero'), E('Multiply by the number of wholes', 'Multiplica por los enteros')] },

      { id: 'G4', from: [10, 13, 15, 16, 17, 18, 19], prac: ['G3p7', 'G3p8'], title: E('Unit fraction ÷ whole', 'Fracción unitaria ÷ entero'), std: N7, anim: A5.fracGrid(1, 2, 1, 3),
        hook: 'Half a pizza shared by 3 people. How much of the whole pizza does each get?',
        big: E('<b>1/2 ÷ 3</b> means: share 1/2 into <b>3 equal parts</b>. Each part is <b>1/6</b> of the whole. Dividing a unit fraction 1/n by a whole number w gives <b>1/(n × w)</b>, a smaller piece.', '<b>1/2 ÷ 3</b>: reparte 1/2 en <b>3 partes iguales</b>. Cada parte es <b>1/6</b>.'),
        words: [[E('Quotient', 'Cociente'), E('the answer to a division', 'el resultado de una división')]],
        watch: E('Sharing a piece makes it <b>smaller</b>. 1/2 ÷ 3 is less than 1/2.', 'Repartir un pedazo lo hace <b>más pequeño</b>.'),
        walk: { prob: E('1/4 of a pan of brownies is shared by 2 friends. What part of the pan does each get?', '1/4 de un molde de brownies se reparte entre 2 amigos. ¿Qué parte del molde recibe cada uno?'), steps: [
          { q: E('Which division?', '¿Qué división?'), ch: ['1/4 ÷ 2', ['2 ÷ 1/4', 'We share the 1/4 between 2 people.', 'What is being shared?']], ln: '1/4 ÷ 2' },
          { q: E('Cut each fourth into 2 parts. How many parts in the whole pan?', 'Corta cada cuarto en 2. ¿Cuántas partes tiene el molde?'), ch: ['8', ['6', '4 fourths, each cut in 2: 4 × 2.', 'What is 4 × 2?'], ['2', 'The whole pan has 4 fourths, each cut in 2.', 'What is 4 × 2?']], ln: '4 × 2 = 8 parts' },
          { q: E('Each friend gets:', 'Cada amigo recibe:'), ch: ['1/8 of the pan', ['8 pans', 'Sharing makes it smaller, not bigger.', 'Is each share bigger or smaller than 1/4?'], ['1/2 of the pan', 'They share only 1/4 of the pan.', 'What is half of 1/4?']], ln: '1/4 ÷ 2 = 1/8' }] },
        checks: [
          { id: 'G4c1', std: N7, q: E('<b>1/3 ÷ 4</b> = ?', '<b>1/3 ÷ 4</b> = ?'), ch: ['1/12', ['12', 'Sharing 1/3 makes it smaller.', 'Is the answer less than 1/3?'], ['4/3', 'That multiplies by 4.', 'What is 3 × 4 on the bottom?']], hint: E('1/(3 × 4)', '1/(3 × 4)') },
          { id: 'G4c2', std: N7, q: E('<b>1/5 ÷ 2</b> = ?', '<b>1/5 ÷ 2</b> = ?'), ch: ['1/10', ['2/5', 'That is 1/5 × 2. We are sharing.', 'Should the answer be smaller?'], ['1/7', 'Multiply the bottom: 5 × 2.', 'What is 5 × 2?']], hint: '1/(5 × 2)' },
          { id: 'G4c3', std: N7, q: E('Multiply or divide? “3 friends share 1/2 of a pie.”', '¿Multiplicar o dividir? “3 amigos comparten 1/2 pastel.”'), ch: [E('divide: 1/2 ÷ 3', 'dividir: 1/2 ÷ 3'), [E('multiply: 1/2 × 3', 'multiplicar: 1/2 × 3'), 'Sharing means dividing.', 'What do you do when you share?'], [E('divide: 3 ÷ 1/2', 'dividir: 3 ÷ 1/2'), 'The 1/2 pie is what is shared, so it goes first.', 'What is being shared?']], hint: E('Share = divide', 'Repartir = dividir') }],
        can: E('divide a unit fraction by a whole number.', 'dividir una fracción unitaria entre un entero.'),
        recap: [E('Share the fraction into equal parts', 'Reparte la fracción en partes iguales'), E('Find the size of one part of the whole', 'Halla el tamaño de una parte'), E('1/n ÷ w = 1/(n × w)', '1/n ÷ w = 1/(n × w)')] }
    ],
    practice: [
      { id: 'G3p1', std: N4, q: E('<b>2 1/3 × 3</b> = ?', '<b>2 1/3 × 3</b> = ?'), ans: 7, miss: [[6, 'Multiply the 1/3 too: 1/3 × 3 = 1.', 'What is 1/3 × 3?']], hint: '7/3 × 3' },
      { id: 'G3p2', std: N4, q: E('<b>1 1/4 × 1 1/2</b> = ?', '<b>1 1/4 × 1 1/2</b> = ?'), ch: ['1 7/8', ['1 1/8', '5/4 × 3/2 = 15/8.', 'What is 15/8 as a mixed number?'], ['2 1/8', '15 ÷ 8 = 1 with 7 left.', 'How many 8s in 15?']], hint: '5/4 × 3/2 = 15/8' },
      { id: 'G3p3', std: N5, q: E('Is <b>9/10 × 300</b> more or less than 300?', '¿<b>9/10 × 300</b> es más o menos que 300?'), ch: [E('less', 'menos'), [E('more', 'más'), '9/10 is less than 1.', 'Compare 9/10 with 1.']], hint: E('9/10 < 1', '9/10 < 1') },
      { id: 'G3p4', std: N5, q: E('Which makes 16 bigger?', '¿Cuál agranda 16?'), ch: ['16 × 3/2', ['16 × 2/3', '2/3 is less than 1.', 'Which fraction is greater than 1?'], ['16 × 1', '× 1 keeps it the same.', 'Which fraction is more than 1?']], hint: E('Factor > 1', 'Factor > 1') },
      { id: 'G3p5', std: N7, q: E('<b>6 ÷ 1/3</b> = ?', '<b>6 ÷ 1/3</b> = ?'), ans: 18, miss: [[2, 'That is 6 ÷ 3. How many thirds fit in 6?', 'What is 6 × 3?']], hint: '6 × 3' },
      { id: 'G3p6', std: N7, q: E('A 2-pound bag of nuts is put into 1/8-pound bags. How many bags?', 'Una bolsa de 2 libras se divide en bolsitas de 1/8 libra. ¿Cuántas?'), ans: 16, miss: [[10, 'Multiply: 8 bags in each pound.', 'What is 2 × 8?']], hint: '2 ÷ 1/8' },
      { id: 'G3p7', std: N7, q: E('<b>1/6 ÷ 2</b> = ?', '<b>1/6 ÷ 2</b> = ?'), ch: ['1/12', ['1/3', 'Sharing makes it smaller than 1/6.', 'What is 6 × 2?'], ['12', 'The answer is a small part, not 12 wholes.', 'Is it more or less than 1/6?']], hint: '1/(6 × 2)' },
      { id: 'G3p8', std: N7, q: E('4 kids share 1/2 gallon of juice. What part of a gallon does each get?', '4 niños comparten 1/2 galón. ¿Qué parte recibe cada uno?'), ch: ['1/8', ['2', 'Sharing makes it smaller.', 'What is 1/2 ÷ 4?'], ['1/6', 'Multiply the bottom: 2 × 4.', 'What is 2 × 4?']], hint: '1/2 ÷ 4' }
    ]
  });
})();
