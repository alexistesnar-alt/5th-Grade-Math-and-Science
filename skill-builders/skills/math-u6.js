/* Skill Builders · Math Unit 6 · Adding, Subtracting and Multiplying Fractions (NC.5.NF.1, NC.5.NF.2, NC.5.NF.4) · © 2026 Alexis Tesnar */
(function () {
  var E = SB.E, A5 = SB.A5, N1 = 'NC.5.NF.1', N2 = 'NC.5.NF.2', N4 = 'NC.5.NF.4';
  SB.unit({
    n: 'math-u6', label: 'Math Unit 6', title: E('Adding, Subtracting and Multiplying Fractions', 'Sumar, restar y multiplicar fracciones'), std: 'NC.5.NF.1 · 2 · 4', std0: N1, sendUnit: 'Math 6',
    lessons: [
      { id: 'H1', from: [1, 2], prac: ['H6p1', 'H6p2'], title: E('Add with unlike denominators', 'Sumar con denominadores distintos'), std: N1, anim: A5.common(1, 2, 1, 3),
        hook: 'Halves and thirds are different sizes. We have to make them the same before we add!',
        big: E('You can only add pieces that are the <b>same size</b>. Find a <b>common denominator</b> (a number both denominators go into). Rename each fraction. Then add the numerators and keep the denominator.', 'Solo puedes sumar pedazos del <b>mismo tamaño</b>. Busca un <b>denominador común</b>, renombra cada fracción y suma los numeradores.'),
        words: [[E('Common denominator', 'Denominador común'), E('a denominator both fractions can share', 'un denominador que comparten las dos fracciones')], [E('Equivalent fractions', 'Fracciones equivalentes'), E('fractions that name the same amount, like 1/2 = 3/6', 'fracciones del mismo valor')]],
        watch: E('Never add the denominators. 1/2 + 1/3 is <b>not</b> 2/5.', 'Nunca sumes los denominadores. 1/2 + 1/3 <b>no</b> es 2/5.'),
        walk: { prob: E('Find 2/3 + 1/4.', 'Encuentra 2/3 + 1/4.'), steps: [
          { q: E('A common denominator for 3 and 4:', 'Un denominador común para 3 y 4:'), ch: ['12', ['7', '3 + 4 = 7. We need a number both go INTO.', 'What is 3 × 4?'], ['4', '3 does not go into 4.', 'Which number do 3 and 4 both divide?']], ln: 'twelfths' },
          { q: E('Rename both fractions:', 'Renombra las dos fracciones:'), ch: ['8/12 and 3/12', ['2/12 and 1/12', 'Multiply the top by the same number as the bottom.', '2/3 = ?/12: 3 × 4 = 12, so 2 × 4 = ?'], ['8/12 and 1/12', '1/4 = 3/12: 4 × 3 = 12, so 1 × 3 = 3.', 'What is 1 × 3?']], ln: '2/3 = 8/12, 1/4 = 3/12' },
          { q: E('Add:', 'Suma:'), ch: ['11/12', ['11/24', 'Keep the denominator 12. Only add the tops.', 'Does the piece size change?'], ['3/7', 'Do not add tops and bottoms.', 'What is 8 + 3?']], ln: '8/12 + 3/12 = 11/12' }] },
        checks: [
          { id: 'H1c1', std: N1, q: E('<b>1/2 + 1/4</b> = ?', '<b>1/2 + 1/4</b> = ?'), ch: ['3/4', ['2/6', 'Do not add denominators. 1/2 = 2/4.', 'What is 2/4 + 1/4?'], ['2/4', '1/2 = 2/4, then add 1/4.', 'What is 2 + 1?']], hint: E('1/2 = 2/4', '1/2 = 2/4') },
          { id: 'H1c2', std: N1, q: E('<b>2/5 + 1/2</b> = ?', '<b>2/5 + 1/2</b> = ?'), ch: ['9/10', ['3/7', 'Use tenths: 4/10 + 5/10.', 'What is 4 + 5?'], ['3/10', '1/2 = 5/10, not 1/10.', 'What is 1/2 in tenths?']], hint: E('4/10 + 5/10', '4/10 + 5/10') },
          { id: 'H1c3', std: N1, q: E('<b>3/4 + 1/6</b> = ?', '<b>3/4 + 1/6</b> = ?'), ch: ['11/12', ['4/10', 'Use twelfths: 9/12 + 2/12.', 'What is 3/4 in twelfths?'], ['4/12', '3/4 = 9/12.', 'What is 3 × 3?']], hint: E('9/12 + 2/12', '9/12 + 2/12') }],
        can: E('add fractions with unlike denominators.', 'sumar fracciones con denominadores distintos.'),
        recap: [E('Find a common denominator', 'Busca un denominador común'), E('Rename each fraction', 'Renombra cada fracción'), E('Add the tops, keep the bottom', 'Suma arriba, mantén abajo')] },

      { id: 'H2', from: [3, 4], prac: ['H6p3', 'H6p4'], title: E('Subtract with unlike denominators', 'Restar con denominadores distintos'), std: N1, anim: A5.common(3, 4, 1, 3, '-'),
        hook: 'Subtracting works the same way: same-size pieces first!',
        big: E('To subtract, find a <b>common denominator</b>, rename both fractions, then <b>subtract the numerators</b>. Keep the denominator. Simplify if you can.', 'Para restar, busca un <b>denominador común</b>, renombra y <b>resta los numeradores</b>.'),
        words: [[E('Difference', 'Diferencia'), E('the answer to a subtraction', 'el resultado de una resta')]],
        watch: E('Check: the difference should be less than the first fraction.', 'La diferencia debe ser menor que la primera fracción.'),
        walk: { prob: E('Find 5/6 − 1/4.', 'Encuentra 5/6 − 1/4.'), steps: [
          { q: E('Smallest common denominator for 6 and 4:', 'El denominador común más pequeño para 6 y 4:'), ch: ['12', ['10', '6 + 4 = 10, but 6 does not go into 10.', 'Which number do both 6 and 4 go into?'], ['2', '2 is smaller than both.', 'It must be a multiple of both.']], ln: 'twelfths' },
          { q: E('Rename:', 'Renombra:'), ch: ['10/12 − 3/12', ['5/12 − 1/12', 'Multiply tops by the same as bottoms.', '6 × 2 = 12, so 5 × 2 = ?'], ['10/12 − 4/12', '1/4 = 3/12.', '4 × 3 = 12, so 1 × 3 = ?']], ln: '10/12 − 3/12' },
          { q: E('Subtract:', 'Resta:'), ch: ['7/12', ['7/0', 'Keep the denominator 12.', 'Does the piece size change?'], ['4/2', 'Do not subtract the denominators.', 'What is 10 − 3?']], ln: '7/12' }] },
        checks: [
          { id: 'H2c1', std: N1, q: E('<b>1/2 − 1/3</b> = ?', '<b>1/2 − 1/3</b> = ?'), ch: ['1/6', ['0/1', 'Use sixths: 3/6 − 2/6.', 'What is 3 − 2?'], ['1/5', 'Sixths, not fifths.', 'What is a common denominator for 2 and 3?']], hint: '3/6 − 2/6' },
          { id: 'H2c2', std: N1, q: E('<b>7/8 − 1/2</b> = ?', '<b>7/8 − 1/2</b> = ?'), ch: ['3/8', ['6/6', 'Use eighths: 1/2 = 4/8.', 'What is 7 − 4?'], ['6/8', '1/2 = 4/8, not 1/8.', 'What is 1/2 in eighths?']], hint: '7/8 − 4/8' },
          { id: 'H2c3', std: N2, q: E('You had 3/4 of a pizza and ate 1/3 of a pizza. How much is left?', 'Tenías 3/4 de pizza y comiste 1/3. ¿Cuánto queda?'), ch: ['5/12', ['2/1', 'Use twelfths: 9/12 − 4/12.', 'What is 9 − 4?'], ['1/12', '1/3 = 4/12.', 'What is 3/4 in twelfths?']], hint: '9/12 − 4/12' }],
        can: E('subtract fractions with unlike denominators.', 'restar fracciones con denominadores distintos.'),
        recap: [E('Common denominator', 'Denominador común'), E('Rename', 'Renombra'), E('Subtract the tops', 'Resta arriba')] },

      { id: 'H3', from: [5, 6], prac: ['H6p5', 'H6p6'], title: E('Mixed numbers and word problems', 'Números mixtos y problemas'), std: N2,
        anim: A5.steps('3 1/2 − 1 3/4', [
          { t: '3 1/2 − 1 3/4', cap: E('Subtract <b>3 1/2 − 1 3/4</b>.', 'Resta <b>3 1/2 − 1 3/4</b>.') },
          { t: '3 2/4 − 1 3/4', cap: E('Common denominator: 1/2 = 2/4.', 'Denominador común: 1/2 = 2/4.') },
          { t: '2 6/4 − 1 3/4', cap: E('2/4 is less than 3/4, so <b>regroup</b>: take 1 whole = 4/4. 3 2/4 = 2 6/4.', 'Reagrupa: 1 entero = 4/4. 3 2/4 = 2 6/4.') },
          { t: '= 1 3/4', cap: E('Subtract wholes and fractions: <b>1 3/4</b>.', 'Resta enteros y fracciones: <b>1 3/4</b>.') }]),
        hook: 'Mixed numbers have wholes and parts. Sometimes we need to borrow a whole!',
        big: E('Rename the fractions with a <b>common denominator</b>. Add or subtract the <b>fractions</b>, then the <b>wholes</b>. If you cannot subtract the fractions, <b>regroup</b> 1 whole into fraction pieces. <b>Estimate</b> with benchmarks (0, 1/2, 1) to check.', 'Renombra con un <b>denominador común</b>. Opera las <b>fracciones</b> y luego los <b>enteros</b>. Si hace falta, <b>reagrupa</b> 1 entero. <b>Estima</b> para comprobar.'),
        words: [[E('Regroup', 'Reagrupar'), E('trade 1 whole for pieces, like 1 = 4/4', 'cambiar 1 entero por pedazos, como 1 = 4/4')], [E('Benchmark', 'Referencia'), E('an easy number to compare with: 0, 1/2, 1', 'un número fácil para comparar')]],
        watch: E('When you regroup, add the whole to the fraction: 3 2/4 becomes 2 <b>6/4</b>, not 2 2/4.', 'Al reagrupar: 3 2/4 = 2 <b>6/4</b>.'),
        walk: { prob: E('A trail is 2 1/3 miles. Maya walks 1 1/2 miles. How far is left?', 'Un sendero mide 2 1/3 millas. Maya camina 1 1/2. ¿Cuánto falta?'), steps: [
          { q: E('Rename with sixths:', 'Renombra en sextos:'), ch: ['2 2/6 − 1 3/6', ['2 1/6 − 1 1/6', 'Multiply tops too: 1/3 = 2/6, 1/2 = 3/6.', 'What is 1/3 in sixths?'], ['2 2/6 − 1 2/6', '1/2 = 3/6.', 'What is 1/2 in sixths?']], ln: '2 2/6 − 1 3/6' },
          { q: E('2/6 < 3/6. Regroup 2 2/6 as:', '2/6 < 3/6. Reagrupa 2 2/6 como:'), ch: ['1 8/6', ['1 2/6', 'Add the 6/6 you borrowed to the 2/6.', 'What is 6/6 + 2/6?'], ['2 8/6', 'Take 1 from the wholes: 2 becomes 1.', 'How many wholes are left?']], ln: '1 8/6 − 1 3/6' },
          { q: E('Subtract:', 'Resta:'), ch: ['5/6 mile', ['1 5/6 miles', '1 − 1 = 0 wholes.', 'What is 1 − 1?'], ['1/6 mile', '8/6 − 3/6 = 5/6.', 'What is 8 − 3?']], ln: '5/6 mile' }] },
        checks: [
          { id: 'H3c1', std: N1, q: E('<b>1 1/4 + 2 1/2</b> = ?', '<b>1 1/4 + 2 1/2</b> = ?'), ch: ['3 3/4', ['3 2/6', 'Do not add denominators. 1/2 = 2/4.', 'What is 1/4 + 2/4?'], ['3 1/4', '1/2 = 2/4, so 1/4 + 2/4 = 3/4.', 'What is 1 + 2?']], hint: E('wholes: 3, fractions: 1/4 + 2/4', 'enteros: 3, fracciones: 1/4 + 2/4') },
          { id: 'H3c2', std: N1, q: E('<b>4 − 1 2/3</b> = ?', '<b>4 − 1 2/3</b> = ?'), ch: ['2 1/3', ['3 2/3', 'Regroup: 4 = 3 3/3.', 'What is 3 3/3 − 1 2/3?'], ['3 1/3', '4 − 1 = 3, then subtract 2/3 more.', 'What is 3 − 2/3?']], hint: E('4 = 3 3/3', '4 = 3 3/3') },
          { id: 'H3c3', std: N2, q: E('Estimate: is 7/8 + 5/12 more or less than 1?', 'Estima: ¿7/8 + 5/12 es más o menos que 1?'), ch: [E('more than 1', 'más que 1'), [E('less than 1', 'menos que 1'), '7/8 is almost 1, and 5/12 is almost 1/2.', 'About 1 + 1/2 is...?']], hint: E('7/8 ≈ 1, 5/12 ≈ 1/2', '7/8 ≈ 1, 5/12 ≈ 1/2') }],
        can: E('add and subtract mixed numbers and check with estimates.', 'sumar y restar números mixtos.'),
        recap: [E('Common denominator', 'Denominador común'), E('Regroup if needed', 'Reagrupa si hace falta'), E('Estimate with 0, 1/2, 1', 'Estima con 0, 1/2, 1')] },

      { id: 'H4', from: [7, 8, 9, 10, 11, 12], prac: ['H6p7', 'H6p8'], title: E('Multiplying fractions review', 'Repaso: multiplicar fracciones'), std: N4, anim: A5.fracGrid(3, 5, 1, 2),
        hook: 'Adding needs common denominators, but multiplying does not! Let’s see the difference.',
        big: E('<b>Add/subtract</b>: common denominator, then add or subtract the tops. <b>Multiply</b>: no common denominator needed; <b>multiply tops and multiply bottoms</b>. Mixed numbers: change to improper fractions first.', '<b>Sumar/restar</b>: denominador común. <b>Multiplicar</b>: no hace falta; <b>multiplica arriba y abajo</b>.'),
        words: [[E('Product', 'Producto'), E('the answer to a multiplication', 'el resultado de multiplicar')]],
        watch: E('Read the sign! The steps for × and + are different.', '¡Lee el signo! × y + se hacen diferente.'),
        walk: { prob: E('Find 3/5 × 1/2, then 3/5 + 1/2.', 'Halla 3/5 × 1/2 y luego 3/5 + 1/2.'), steps: [
          { q: E('3/5 × 1/2 = ?', '3/5 × 1/2 = ?'), ch: ['3/10', ['4/7', 'Multiply, do not add.', 'What is 3 × 1? 5 × 2?'], ['6/10', 'Multiply the tops: 3 × 1 = 3.', 'What is 3 × 1?']], ln: '3/5 × 1/2 = 3/10' },
          { q: E('For 3/5 + 1/2, first rename to tenths:', 'Para 3/5 + 1/2, renombra en décimos:'), ch: ['6/10 + 5/10', ['3/10 + 1/10', 'Multiply tops too.', '3/5 = ?/10'], ['6/10 + 1/10', '1/2 = 5/10.', 'What is 1/2 in tenths?']], ln: '6/10 + 5/10' },
          { q: E('3/5 + 1/2 = ?', '3/5 + 1/2 = ?'), ch: ['1 1/10', ['11/20', 'Keep tenths: 11/10.', 'Do the denominators add?'], ['4/7', 'Do not add tops and bottoms.', 'What is 6 + 5?']], ln: '11/10 = 1 1/10' }] },
        checks: [
          { id: 'H4c1', std: N4, q: E('<b>4/5 × 2/3</b> = ?', '<b>4/5 × 2/3</b> = ?'), ch: ['8/15', ['6/8', 'Multiply, do not add.', 'What is 4 × 2? 5 × 3?'], ['22/15', 'That adds the fractions.', 'Read the sign.']], hint: '(4 × 2)/(5 × 3)' },
          { id: 'H4c2', std: N4, q: E('<b>6 × 3/4</b> = ?', '<b>6 × 3/4</b> = ?'), ch: ['4 1/2', ['18/24', '6 = 6/1. Multiply: 18/4.', 'What is 6 × 3?'], ['6 3/4', 'That adds them.', 'Read the sign.']], hint: E('18/4 = 4 2/4', '18/4 = 4 2/4') },
          { id: 'H4c3', std: N4, q: E('<b>2 1/2 × 2/5</b> = ?', '<b>2 1/2 × 2/5</b> = ?'), ans: 1, miss: [[0.2, 'Change 2 1/2 to 5/2. 5/2 × 2/5 = 10/10.', 'What is 10/10?']], hint: '5/2 × 2/5' }],
        can: E('tell when to multiply and when to find a common denominator.', 'saber cuándo multiplicar y cuándo usar denominador común.'),
        recap: [E('+ and −: common denominator', '+ y −: denominador común'), E('×: tops times tops, bottoms times bottoms', '×: arriba por arriba, abajo por abajo'), E('Simplify the answer', 'Simplifica')] }
    ],
    practice: [
      { id: 'H6p1', std: N1, q: E('<b>1/3 + 1/6</b> = ?', '<b>1/3 + 1/6</b> = ?'), ch: ['1/2', ['2/9', 'Sixths: 2/6 + 1/6 = 3/6.', 'What is 3/6 simplified?'], ['2/6', '1/3 = 2/6.', 'What is 2/6 + 1/6?']], hint: '2/6 + 1/6' },
      { id: 'H6p2', std: N1, q: E('<b>3/8 + 1/3</b> = ?', '<b>3/8 + 1/3</b> = ?'), ch: ['17/24', ['4/11', 'Use 24ths: 9/24 + 8/24.', 'What is 9 + 8?'], ['4/24', 'Multiply tops too.', '3/8 = ?/24']], hint: '9/24 + 8/24' },
      { id: 'H6p3', std: N1, q: E('<b>5/6 − 1/3</b> = ?', '<b>5/6 − 1/3</b> = ?'), ch: ['1/2', ['4/3', 'Sixths: 5/6 − 2/6 = 3/6.', 'What is 3/6 simplified?'], ['4/6', '1/3 = 2/6.', 'What is 5 − 2?']], hint: '5/6 − 2/6' },
      { id: 'H6p4', std: N2, q: E('A jug had 9/10 L of water. 2/5 L was poured out. How much is left?', 'Una jarra tenía 9/10 L. Se sacaron 2/5 L. ¿Cuánto queda?'), ch: ['1/2 L', ['7/5 L', 'Tenths: 9/10 − 4/10 = 5/10.', 'What is 2/5 in tenths?'], ['7/10 L', '2/5 = 4/10.', 'What is 9 − 4?']], hint: '9/10 − 4/10' },
      { id: 'H6p5', std: N1, q: E('<b>2 2/3 + 1 1/2</b> = ?', '<b>2 2/3 + 1 1/2</b> = ?'), ch: ['4 1/6', ['3 3/5', 'Sixths: 4/6 + 3/6 = 7/6 = 1 1/6.', 'What is 3 + 1 1/6?'], ['3 7/6', '7/6 is more than 1: regroup.', 'What is 7/6 as a mixed number?']], hint: '2 4/6 + 1 3/6' },
      { id: 'H6p6', std: N1, q: E('<b>5 1/4 − 2 3/4</b> = ?', '<b>5 1/4 − 2 3/4</b> = ?'), ch: ['2 1/2', ['3 1/2', 'Regroup: 4 5/4 − 2 3/4.', 'What is 4 − 2?'], ['3 2/4', 'Regroup first: 5 1/4 = 4 5/4.', 'How many wholes after regrouping?']], hint: '4 5/4 − 2 3/4' },
      { id: 'H6p7', std: N4, q: E('<b>2/3 × 3/8</b> = ?', '<b>2/3 × 3/8</b> = ?'), ch: ['1/4', ['5/11', 'Multiply: 6/24 = 1/4.', 'What is 6/24 simplified?'], ['6/11', 'Multiply the bottoms: 3 × 8.', 'What is 3 × 8?']], hint: '6/24' },
      { id: 'H6p8', std: N4, q: E('A path is 3/4 mile. Sam runs 2/3 of it. How far does he run?', 'Un camino mide 3/4 de milla. Sam corre 2/3 de él. ¿Cuánto corre?'), ch: ['1/2 mile', ['5/7 mile', '“Of” means multiply: 6/12.', 'What is 6/12 simplified?'], ['1 5/12 miles', 'That adds. “Of” means multiply.', 'What is 2/3 × 3/4?']], hint: '2/3 × 3/4' }
    ]
  });
})();
