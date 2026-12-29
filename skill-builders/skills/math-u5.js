/* Skill Builders · Math Unit 5 · Place Value and Decimals (NC.5.NBT.1, NC.5.NBT.3, NC.5.NBT.7) · © 2026 Alexis Tesnar */
(function () {
  var E = SB.E, A5 = SB.A5, B1 = 'NC.5.NBT.1', B2 = 'NC.5.NBT.1', B3 = 'NC.5.NBT.3', B4 = 'NC.5.NBT.3', B7 = 'NC.5.NBT.7';
  SB.unit({
    n: 'math-u5', label: 'Math Unit 5', title: E('Place Value and Decimals', 'Valor posicional y decimales'), std: 'NC.5.NBT.1 · NC.5.NBT.3 · NC.5.NBT.7', std0: B7, sendUnit: 'Math 5',
    lessons: [
      { id: 'P1', from: [1, 7, 8], prac: ['P5p1', 'P5p2'], title: E('Multiply and divide by 10, 100, 1,000', 'Multiplicar y dividir entre 10, 100, 1,000'), std: B2, anim: A5.placeValue(3.6, 2, true),
        hook: 'Times 10 makes digits jump! Let’s watch them move on the place value chart.',
        big: E('Each place is <b>10 times</b> the place to its right. Multiply by 10, 100 or 1,000: digits move <b>1, 2 or 3 places left</b>. Divide: they move <b>right</b>. The number of zeros tells how many places.', 'Cada lugar vale <b>10 veces</b> el de su derecha. Al multiplicar por 10, 100, 1,000 los dígitos se mueven <b>1, 2 o 3 lugares a la izquierda</b>. Al dividir, a la <b>derecha</b>.'),
        words: [[E('Power of 10', 'Potencia de 10'), E('10, 100, 1,000 ... written 10¹, 10², 10³', '10, 100, 1,000 ... = 10¹, 10², 10³')], [E('Exponent', 'Exponente'), E('in 10³, the 3 tells how many 10s are multiplied', 'en 10³, el 3 dice cuántos 10 se multiplican')]],
        watch: E('With decimals, do not just “add a zero.” 3.6 × 10 is 36, not 3.60.', 'Con decimales no solo “agregues un cero”: 3.6 × 10 = 36.'),
        walk: { prob: E('Find 45.2 ÷ 100.', 'Encuentra 45.2 ÷ 100.'), steps: [
          { q: E('Dividing by 100 moves digits which way?', 'Dividir entre 100 mueve los dígitos hacia...'), ch: [E('2 places right', '2 lugares a la derecha'), [E('2 places left', '2 lugares a la izquierda'), 'Left is for multiplying (bigger).', 'Will the answer be bigger or smaller?'], [E('1 place right', '1 lugar a la derecha'), '100 has two zeros.', 'How many zeros in 100?']], ln: '÷ 100 → 2 places right' },
          { q: E('So 45.2 ÷ 100 = ?', 'Entonces 45.2 ÷ 100 = ?'), ch: ['0.452', ['4.52', 'That is only 1 place (÷ 10).', 'Move one more place.'], ['4,520', 'That multiplied by 100.', 'Should it get smaller?']], ln: '45.2 ÷ 100 = 0.452' },
          { q: E('100 written as a power of 10:', '100 como potencia de 10:'), ch: ['10²', ['10¹⁰⁰', 'The exponent counts the zeros.', 'How many zeros in 100?'], ['2¹⁰', 'The base is 10.', 'Which number is multiplied?']], ln: '100 = 10²' }] },
        checks: [
          { id: 'P1c1', std: B2, q: E('<b>0.7 × 1,000</b> = ?', '<b>0.7 × 1,000</b> = ?'), ans: 700, miss: [[70, 'That is × 100. 1,000 has three zeros.', 'How many places left?'], [0.0007, 'Multiplying makes it bigger.', 'Which way do digits move when you multiply?']], hint: E('3 places left', '3 lugares a la izquierda') },
          { id: 'P1c2', std: B2, q: E('<b>82 ÷ 10</b> = ?', '<b>82 ÷ 10</b> = ?'), ans: 8.2, miss: [[820, 'That multiplies. Divide makes it smaller.', 'Which way do digits move?'], [0.82, 'That is ÷ 100.', 'How many zeros in 10?']], hint: E('1 place right', '1 lugar a la derecha') },
          { id: 'P1c3', std: B1, q: E('In 5.55, the first 5 is worth how many times the second 5?', 'En 5.55, el primer 5 vale cuántas veces el segundo 5?'), ans: 10, miss: [[1, 'They are in different places: ones and tenths.', 'What is 5 ÷ 0.5?']], hint: E('Ones vs tenths', 'Unidades y décimos') }],
        can: E('multiply and divide by powers of 10.', 'multiplicar y dividir entre potencias de 10.'),
        recap: [E('Count the zeros', 'Cuenta los ceros'), E('× moves digits left', '× mueve los dígitos a la izquierda'), E('÷ moves digits right', '÷ los mueve a la derecha')] },

      { id: 'P2', from: [2, 3, 4, 5, 6], prac: ['P5p3', 'P5p4'], title: E('Read, compare and round decimals', 'Leer, comparar y redondear decimales'), std: B3,
        anim: A5.steps('Compare 0.4 and 0.38', [
          { t: '0.4  ?  0.38', cap: E('Which is greater, <b>0.4</b> or <b>0.38</b>? 38 looks bigger than 4... careful!', '¿Cuál es mayor, <b>0.4</b> o <b>0.38</b>? ¡Cuidado!') },
          { t: '0.40  ?  0.38', cap: E('Line up the places. Add a zero so both have hundredths: 0.4 = <b>0.40</b>.', 'Alinea los lugares: 0.4 = <b>0.40</b>.') },
          { t: 'tenths: 4 > 3', cap: E('Compare from the <b>left</b>. Tenths: 4 tenths is more than 3 tenths.', 'Compara desde la <b>izquierda</b>: 4 décimos > 3 décimos.') },
          { t: '0.4 > 0.38', cap: E('So <b>0.4 > 0.38</b>.', 'Entonces <b>0.4 > 0.38</b>.') }]),
        hook: 'Is 0.4 bigger than 0.38? Many people get this wrong. Let’s find out the right way!',
        big: E('To <b>compare</b> decimals, line up the decimal points and compare place by place from the <b>left</b>. To <b>round</b>, look at the digit just to the right of the place: <b>5 or more, round up</b>; less than 5, keep it.', 'Para <b>comparar</b>, alinea los puntos y compara desde la <b>izquierda</b>. Para <b>redondear</b>, mira el dígito a la derecha: <b>5 o más, sube</b>.'),
        words: [[E('Expanded form', 'Forma desarrollada'), E('3.25 = 3 + 0.2 + 0.05', '3.25 = 3 + 0.2 + 0.05')], [E('Thousandths', 'Milésimos'), E('the third place after the decimal point', 'el tercer lugar después del punto')]],
        watch: E('More digits does <b>not</b> mean bigger. 0.5 > 0.125.', 'Más dígitos <b>no</b> significa mayor.'),
        walk: { prob: E('Round 6.473 to the nearest tenth.', 'Redondea 6.473 al décimo más cercano.'), steps: [
          { q: E('Which digit is in the tenths place?', '¿Qué dígito está en los décimos?'), ch: ['4', ['7', '7 is in the hundredths place.', 'Which digit is right after the point?'], ['6', '6 is in the ones place.', 'Which digit is right after the point?']], ln: '6.4|73' },
          { q: E('Look at the next digit. Round up or keep?', 'Mira el siguiente dígito. ¿Subir o mantener?'), ch: [E('Round up: 7 is 5 or more', 'Sube: 7 es 5 o más'), [E('Keep: 7 is less than 5', 'Mantén: 7 es menor que 5'), '7 is greater than 5.', 'Is 7 at least 5?']], ln: '7 ≥ 5 → round up' },
          { q: E('Answer:', 'Resultado:'), ch: ['6.5', ['6.4', 'We round up, so 4 becomes 5.', 'What happens to the 4?'], ['6.47', 'Nearest TENTH means one digit after the point.', 'How many decimal places?']], ln: '6.473 ≈ 6.5' }] },
        checks: [
          { id: 'P2c1', std: B3, q: E('Which is greater?', '¿Cuál es mayor?'), ch: ['0.6', ['0.59', 'Compare tenths: 6 > 5.', 'Which has more tenths?'], ['0.509', 'Compare tenths first.', 'Which has 6 tenths?']], hint: E('Line up the points.', 'Alinea los puntos.') },
          { id: 'P2c2', std: B3, q: E('Round <b>12.86</b> to the nearest whole number.', 'Redondea <b>12.86</b> al entero más cercano.'), ans: 13, miss: [[12, 'The tenths digit is 8, so round up.', 'Is 8 at least 5?'], [12.9, 'Nearest WHOLE number: no decimals.', 'Round to ones.']], hint: E('Look at the 8.', 'Mira el 8.') },
          { id: 'P2c3', std: B3, q: E('Which is <b>4 + 0.3 + 0.007</b> in standard form?', '¿Cuál es <b>4 + 0.3 + 0.007</b> en forma estándar?'), ch: ['4.307', ['4.37', '0.007 is 7 thousandths: third place.', 'What goes in the hundredths place?'], ['4.037', '0.3 is 3 tenths: first place after the point.', 'Where does the 3 go?']], hint: E('Hundredths place is 0.', 'Los centésimos son 0.') }],
        can: E('read, compare and round decimals.', 'leer, comparar y redondear decimales.'),
        recap: [E('Line up decimal points', 'Alinea los puntos'), E('Compare from the left', 'Compara desde la izquierda'), E('Round: 5 or more goes up', 'Redondea: 5 o más sube')] },

      { id: 'P3', from: [9, 10, 11], prac: ['P5p5', 'P5p6'], title: E('Add and subtract decimals', 'Sumar y restar decimales'), std: B7,
        anim: A5.steps('4.5 + 2.37', [
          { t: '4.5 + 2.37', cap: E('Add <b>4.5 + 2.37</b>.', 'Suma <b>4.5 + 2.37</b>.') },
          { t: '4.50 + 2.37  (points lined up)', cap: E('Line up the <b>decimal points</b>. Write 4.5 as 4.50 so both have hundredths.', 'Alinea los <b>puntos</b>. 4.5 = 4.50.') },
          { t: '4.50 + 2.37 = 6.87', cap: E('Add each place like whole numbers: <b>6.87</b>.', 'Suma cada lugar: <b>6.87</b>.') },
          { t: 'Estimate: 4 + 2 = 6 ✓', cap: E('Check with an estimate: about 4 + 2 = 6. Close!', 'Estima: 4 + 2 = 6.') }]),
        hook: 'Adding decimals is just like adding whole numbers, if you line them up right!',
        big: E('<b>Line up the decimal points</b>. Fill empty places with <b>zeros</b>. Add or subtract like whole numbers. Bring the decimal point straight down. <b>Estimate</b> to check.', '<b>Alinea los puntos decimales</b>. Llena los lugares vacíos con <b>ceros</b>. Suma o resta como números enteros.'),
        words: [[E('Estimate', 'Estimar'), E('a close guess using rounded numbers', 'un cálculo aproximado con números redondeados')]],
        watch: E('5 − 1.25: write 5 as <b>5.00</b> first, then regroup.', '5 − 1.25: escribe 5 como <b>5.00</b>.'),
        walk: { prob: E('Find 7 − 2.45.', 'Encuentra 7 − 2.45.'), steps: [
          { q: E('Rewrite 7 so it lines up:', 'Reescribe 7 para alinearlo:'), ch: ['7.00', ['0.07', 'Seven wholes is 7.00.', 'Where does the 7 go?'], ['7.45', 'Only add zeros, do not copy digits.', 'What is 7 with two decimal places?']], ln: '7.00 − 2.45' },
          { q: E('Subtract:', 'Resta:'), ch: ['4.55', ['5.45', 'You need to regroup. 7.00 − 2.45 is less than 5.', 'Check: 2.45 + 4.55 = 7?'], ['5.65', 'Regroup from the ones into tenths and hundredths.', 'What is 100 − 45?']], ln: '7.00 − 2.45 = 4.55' },
          { q: E('Check by adding:', 'Comprueba sumando:'), ch: ['4.55 + 2.45 = 7.00 ✓', ['4.55 − 2.45 = 2.10', 'To check subtraction, add.', 'What undoes subtraction?']], ln: '✓' }] },
        checks: [
          { id: 'P3c1', std: B7, q: E('<b>3.6 + 1.25</b> = ?', '<b>3.6 + 1.25</b> = ?'), ans: 4.85, miss: [[1.61, 'Line up the points: 3.60 + 1.25.', 'Is 3.6 tenths or hundredths?'], [4.31, 'Line up the decimal points.', 'Write 3.6 as 3.60.']], hint: '3.60 + 1.25' },
          { id: 'P3c2', std: B7, q: E('<b>10 − 4.3</b> = ?', '<b>10 − 4.3</b> = ?'), ans: 5.7, miss: [[6.3, 'Regroup: 10.0 − 4.3.', 'Check: 4.3 + 6.3 = 10?']], hint: '10.0 − 4.3' },
          { id: 'P3c3', std: B7, q: E('A bag has $8.75. You spend $3.99. How much is left?', 'Tienes $8.75. Gastas $3.99. ¿Cuánto queda?'), ans: 4.76, miss: [[12.74, 'Spending means subtract.', 'What is 8.75 − 3.99?'], [5.76, 'Regroup carefully.', 'Check: 3.99 + 5.76 = 9.75.']], hint: '8.75 − 3.99' }],
        can: E('add and subtract decimals.', 'sumar y restar decimales.'),
        recap: [E('Line up decimal points', 'Alinea los puntos'), E('Fill in zeros', 'Llena con ceros'), E('Estimate to check', 'Estima para comprobar')] },

      { id: 'P4', from: [12, 13, 14], prac: ['P5p7', 'P5p8'], title: E('Multiply decimals', 'Multiplicar decimales'), std: B7,
        anim: A5.steps('0.3 × 0.4', [
          { t: '0.3 × 0.4', cap: E('Multiply <b>0.3 × 0.4</b>.', 'Multiplica <b>0.3 × 0.4</b>.') },
          { t: '3 × 4 = 12', cap: E('Ignore the decimal points for now: 3 × 4 = 12.', 'Sin los puntos: 3 × 4 = 12.') },
          { t: '1 + 1 = 2 decimal places', cap: E('Count decimal places in the factors: 0.3 has 1, 0.4 has 1. <b>2 in all</b>.', 'Cuenta lugares decimales: <b>2 en total</b>.') },
          { t: '0.3 × 0.4 = 0.12', cap: E('Give the answer 2 places: <b>0.12</b>. (3 tenths of 4 tenths is small!)', 'El resultado tiene 2 lugares: <b>0.12</b>.') }]),
        hook: 'Multiply like whole numbers, then put the decimal point in the right spot!',
        big: E('Multiply as if there were <b>no decimal points</b>. Then <b>count the decimal places</b> in both factors. The product has <b>that many</b> decimal places. Estimate to check.', 'Multiplica <b>sin los puntos</b>. Luego <b>cuenta los lugares decimales</b> de los factores. El producto tiene <b>esa cantidad</b>.'),
        words: [[E('Factor', 'Factor'), E('a number being multiplied', 'un número que se multiplica')], [E('Decimal place', 'Lugar decimal'), E('a digit after the decimal point', 'un dígito después del punto')]],
        watch: E('You do <b>not</b> line up decimal points to multiply. Only to add and subtract.', 'Para multiplicar <b>no</b> se alinean los puntos.'),
        walk: { prob: E('Find 2.5 × 1.4.', 'Encuentra 2.5 × 1.4.'), steps: [
          { q: E('25 × 14 = ?', '25 × 14 = ?'), ch: ['350', ['250', '25 × 10 = 250, plus 25 × 4 = 100.', 'What is 25 × 4?'], ['39', 'That adds them. Multiply.', 'What is 25 × 14?']], ln: '25 × 14 = 350' },
          { q: E('How many decimal places in all?', '¿Cuántos lugares decimales en total?'), ch: ['2', ['1', '2.5 has 1 AND 1.4 has 1.', 'Count both factors.'], ['3', '2.5 → 1, 1.4 → 1. 1 + 1.', 'What is 1 + 1?']], ln: '1 + 1 = 2' },
          { q: E('So 2.5 × 1.4 = ?', 'Entonces 2.5 × 1.4 = ?'), ch: ['3.50', ['35.0', 'That has only 1 decimal place.', 'Estimate: about 2.5 × 1 = 2.5. Is 35 close?'], ['0.350', 'That has 3 places.', 'How many places did we count?']], ln: '3.50 = 3.5' }] },
        checks: [
          { id: 'P4c1', std: B7, q: E('<b>0.6 × 7</b> = ?', '<b>0.6 × 7</b> = ?'), ans: 4.2, miss: [[42, '0.6 has 1 decimal place, so the answer does too.', 'Is 6 tenths × 7 about 4 or about 40?'], [0.42, 'Only 1 decimal place in all.', 'How many decimal places in 0.6 and 7?']], hint: E('6 × 7 = 42, 1 place', '6 × 7 = 42, 1 lugar') },
          { id: 'P4c2', std: B7, q: E('<b>0.5 × 0.8</b> = ?', '<b>0.5 × 0.8</b> = ?'), ans: 0.4, miss: [[4, 'Two decimal places: 0.40.', 'How many places in all?'], [0.04, '5 × 8 = 40, so 0.40.', 'What is 5 × 8?']], hint: E('5 × 8 = 40, 2 places → 0.40', '5 × 8 = 40, 2 lugares') },
          { id: 'P4c3', std: B7, q: E('Apples cost $1.20 a pound. How much for 3.5 pounds?', 'Las manzanas cuestan $1.20 la libra. ¿Cuánto por 3.5 libras?'), ans: 4.2, miss: [[42, 'Place the decimal: 3 decimal places → 4.200.', 'Estimate: about $1 × 3.5.'], [4.7, 'Multiply, do not add.', 'What is 120 × 35?']], hint: E('120 × 35 = 4,200, 3 places', '120 × 35 = 4,200, 3 lugares') }],
        can: E('multiply decimals.', 'multiplicar decimales.'),
        recap: [E('Multiply without decimal points', 'Multiplica sin los puntos'), E('Count decimal places in both factors', 'Cuenta los lugares decimales'), E('Place the point and estimate', 'Pon el punto y estima')] },

      { id: 'P5', from: [15, 16, 17, 18, 19], prac: ['P5p9', 'P5p10'], title: E('Divide decimals', 'Dividir decimales'), std: B7,
        anim: A5.steps('6 ÷ 0.3', [
          { t: '6 ÷ 0.3', cap: E('Divide <b>6 ÷ 0.3</b>: how many 0.3s fit in 6?', 'Divide <b>6 ÷ 0.3</b>: ¿cuántos 0.3 caben en 6?') },
          { t: '(6 × 10) ÷ (0.3 × 10)', cap: E('Make the divisor a whole number: <b>multiply both by 10</b>.', 'Haz el divisor entero: <b>multiplica los dos por 10</b>.') },
          { t: '60 ÷ 3', cap: E('Now it is easy: 60 ÷ 3.', 'Ahora es fácil: 60 ÷ 3.') },
          { t: '= 20', cap: E('<b>6 ÷ 0.3 = 20</b>. Check: 20 × 0.3 = 6 ✓', '<b>6 ÷ 0.3 = 20</b>.') }]),
        hook: 'Dividing by a decimal? Make it a whole number first, then it is easy!',
        big: E('Dividing a decimal by a <b>whole number</b>: divide as usual and keep the point in the same place. Dividing a whole number <b>by a decimal</b>: multiply <b>both</b> numbers by 10 or 100 until the divisor is a whole number.', 'Un decimal entre un <b>entero</b>: divide y deja el punto en su lugar. Un entero entre un <b>decimal</b>: multiplica <b>los dos</b> por 10 o 100 hasta que el divisor sea entero.'),
        words: [[E('Divisor', 'Divisor'), E('the number you divide by', 'el número entre el que divides')], [E('Dividend', 'Dividendo'), E('the number being divided', 'el número que se divide')]],
        watch: E('Multiply <b>both</b> numbers by the same number (10 or 100), or the answer changes.', 'Multiplica <b>los dos</b> números por lo mismo.'),
        walk: { prob: E('Find 3 ÷ 0.06.', 'Encuentra 3 ÷ 0.06.'), steps: [
          { q: E('Multiply both by what to make 0.06 whole?', '¿Por cuánto multiplicas para que 0.06 sea entero?'), ch: ['100', ['10', '0.06 × 10 = 0.6, still a decimal.', 'How many places is 0.06?'], ['6', 'Use 10 or 100.', 'What turns 0.06 into 6?']], ln: '× 100' },
          { q: E('The new problem:', 'El nuevo problema:'), ch: ['300 ÷ 6', ['30 ÷ 6', '3 × 100 = 300, not 30.', 'What is 3 × 100?'], ['3 ÷ 6', 'Multiply the dividend too.', 'Did both numbers change?']], ln: '300 ÷ 6' },
          { q: E('Answer:', 'Resultado:'), ch: ['50', ['5', '300 ÷ 6 = 50.', 'What is 6 × 50?'], ['0.5', 'Dividing by a small decimal gives a big answer.', 'Is 0.06 small?']], ln: '50' }] },
        checks: [
          { id: 'P5c1', std: B7, q: E('<b>9.6 ÷ 3</b> = ?', '<b>9.6 ÷ 3</b> = ?'), ans: 3.2, miss: [[32, 'Keep the decimal point in place.', 'Is 9.6 ÷ 3 about 3 or about 30?']], hint: E('96 ÷ 3 = 32 → 3.2', '96 ÷ 3 = 32 → 3.2') },
          { id: 'P5c2', std: B7, q: E('<b>3 ÷ 0.5</b> = ?', '<b>3 ÷ 0.5</b> = ?'), ans: 6, miss: [[1.5, 'You multiplied. Ask how many 0.5s fit in 3. Multiply both by 10: 30 ÷ 5.', 'How many halves are in 1?'], [0.6, 'Multiply both by 10: 30 ÷ 5 = 6.', 'What is 30 ÷ 5?']], hint: '30 ÷ 5' },
          { id: 'P5c3', std: B7, q: E('A 2-meter board is cut into 0.4-meter pieces. How many pieces are there?', 'Una tabla de 2 m se corta en pedazos de 0.4 m. ¿Cuántos pedazos hay?'), ans: 5, miss: [[0.5, 'Multiply both by 10: 20 ÷ 4.', 'Will there be more or fewer than 1 piece?'], [50, '20 ÷ 4 = 5.', 'Did you multiply both by 10?']], hint: '20 ÷ 4' }],
        can: E('divide decimals.', 'dividir decimales.'),
        recap: [E('Make the divisor a whole number', 'Haz el divisor entero'), E('Multiply both by the same power of 10', 'Multiplica los dos por lo mismo'), E('Divide and check by multiplying', 'Divide y comprueba')] }
    ],
    practice: [
      { id: 'P5p1', std: B2, q: E('<b>5.03 × 100</b> = ?', '<b>5.03 × 100</b> = ?'), ans: 503, miss: [[50.3, 'That is × 10.', 'How many zeros in 100?']], hint: E('2 places left', '2 lugares a la izquierda') },
      { id: 'P5p2', std: B2, q: E('<b>67 ÷ 1,000</b> = ?', '<b>67 ÷ 1,000</b> = ?'), ans: 0.067, miss: [[0.67, 'That is ÷ 100.', 'How many zeros in 1,000?']], hint: E('3 places right', '3 lugares a la derecha') },
      { id: 'P5p3', std: B3, q: E('Which is the least?', '¿Cuál es el menor?'), ch: ['0.099', ['0.1', '0.1 = 0.100, which is more than 0.099.', 'Compare tenths first.'], ['0.11', 'It has 1 tenth. 0.099 has 0 tenths.', 'Which has the fewest tenths?']], hint: E('Compare tenths.', 'Compara los décimos.') },
      { id: 'P5p4', std: B4, q: E('Round <b>3.149</b> to the nearest hundredth.', 'Redondea <b>3.149</b> al centésimo.'), ans: 3.15, miss: [[3.14, 'The next digit is 9: round up.', 'Is 9 at least 5?']], hint: E('Look at the 9.', 'Mira el 9.') },
      { id: 'P5p5', std: B7, q: E('<b>12.4 + 0.86</b> = ?', '<b>12.4 + 0.86</b> = ?'), ans: 13.26, miss: [[12.9, 'Line up: 12.40 + 0.86.', 'Write 12.4 as 12.40.']], hint: '12.40 + 0.86' },
      { id: 'P5p6', std: B7, q: E('<b>6 − 0.75</b> = ?', '<b>6 − 0.75</b> = ?'), ans: 5.25, miss: [[5.35, 'Regroup: 6.00 − 0.75.', 'What is 100 − 75?']], hint: '6.00 − 0.75' },
      { id: 'P5p7', std: B7, q: E('<b>1.3 × 0.2</b> = ?', '<b>1.3 × 0.2</b> = ?'), ans: 0.26, miss: [[2.6, 'Two decimal places in all.', 'Count the places in 1.3 and 0.2.']], hint: E('13 × 2 = 26, 2 places', '13 × 2 = 26, 2 lugares') },
      { id: 'P5p8', std: B7, q: E('A pen costs $0.45. How much for 8 pens?', 'Un bolígrafo cuesta $0.45. ¿Cuánto por 8?'), ans: 3.6, miss: [[36, '2 decimal places: 3.60.', 'Is 8 pens about $3 or $36?']], hint: E('45 × 8 = 360 → 3.60', '45 × 8 = 360 → 3.60') },
      { id: 'P5p9', std: B7, q: E('<b>4 ÷ 0.8</b> = ?', '<b>4 ÷ 0.8</b> = ?'), ans: 5, miss: [[0.5, 'Multiply both by 10: 40 ÷ 8.', 'What is 40 ÷ 8?'], [3.2, 'You multiplied. Ask how many 0.8s fit in 4.', 'What is 40 ÷ 8?']], hint: '40 ÷ 8' },
      { id: 'P5p10', std: B7, q: E('$13.50 is shared equally by 6 friends. How much each?', '$13.50 entre 6 amigos. ¿Cuánto cada uno?'), ans: 2.25, miss: [[22.5, 'Keep the point in place.', 'Is it about $2 or $22?']], hint: '13.50 ÷ 6' }
    ]
  });
})();
