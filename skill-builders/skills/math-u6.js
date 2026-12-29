/* Skill Builders · Math Unit 6 · Adding, Subtracting and Multiplying Fractions (NC.5.NF.1, NC.5.NF.4) · © 2026 Alexis Tesnar */
(function () {
  var E = SB.E, A5 = SB.A5, N1 = 'NC.5.NF.1', N2 = 'NC.5.NF.1', N4 = 'NC.5.NF.4';
  SB.unit({
    n: 'math-u6', label: 'Math Unit 6', title: E('Adding, Subtracting and Multiplying Fractions', 'Sumar, restar y multiplicar fracciones'), std: 'NC.5.NF.1 · NC.5.NF.4', std0: N1, sendUnit: 'Math 6',
    lessons: [
      { id: 'H1', from: [1, 2], prac: ['H6p1', 'H6p2'], title: E('Add with unlike denominators', 'Sumar con denominadores distintos'), std: N1, anim: A5.common(1, 2, 1, 4),
        hook: 'Halves and fourths are different sizes. We have to make them the same before we add!',
        big: E('You can only add pieces that are the <b>same size</b>. Find a <b>common denominator</b> (a number both denominators go into). Rename each fraction. Then add the numerators and keep the denominator.', 'Solo puedes sumar pedazos del <b>mismo tamaño</b>. Busca un <b>denominador común</b>, renombra cada fracción y suma los numeradores.'),
        words: [[E('Common denominator', 'Denominador común'), E('a denominator both fractions can share', 'un denominador que comparten las dos fracciones')], [E('Equivalent fractions', 'Fracciones equivalentes'), E('fractions that name the same amount, like 1/2 = 3/6', 'fracciones del mismo valor')]],
        watch: E('Never add the denominators. 1/2 + 1/4 is <b>not</b> 2/6.', 'Nunca sumes los denominadores. 1/2 + 1/4 <b>no</b> es 2/6.'),
        walk: { prob: E('Find 2/3 + 1/6.', 'Encuentra 2/3 + 1/6.'), steps: [
          { q: E('A common denominator for 3 and 6:', 'Un denominador común para 3 y 6:'), ch: ['6', ['9', '3 + 6 = 9. We need a number both go INTO.', 'Does 3 go into 6?'], ['3', '6 does not go into 3.', 'Which number do 3 and 6 both go into?']], ln: 'sixths' },
          { q: E('Rename 2/3 in sixths:', 'Renombra 2/3 en sextos:'), ch: ['4/6', ['2/6', 'Multiply the top by the same number as the bottom.', '3 × 2 = 6, so 2 × 2 = ?'], ['3/6', '3 × 2 = 6, so multiply the top by 2 also.', 'What is 2 × 2?']], ln: '2/3 = 4/6' },
          { q: E('Add:', 'Suma:'), ch: ['5/6', ['5/12', 'Keep the denominator 6. Only add the tops.', 'Does the piece size change?'], ['3/9', 'Do not add tops and bottoms.', 'What is 4 + 1?']], ln: '4/6 + 1/6 = 5/6' }] },
        checks: [
          { id: 'H1c1', std: N1, q: E('<b>1/2 + 1/4</b> = ?', '<b>1/2 + 1/4</b> = ?'), ch: ['3/4', ['2/6', 'Do not add denominators. 1/2 = 2/4.', 'What is 2/4 + 1/4?'], ['2/4', '1/2 = 2/4, then add 1/4.', 'What is 2 + 1?']], hint: E('1/2 = 2/4', '1/2 = 2/4') },
          { id: 'H1c2', std: N1, q: E('<b>2/5 + 3/10</b> = ?', '<b>2/5 + 3/10</b> = ?'), ch: ['7/10', ['5/15', 'Use tenths: 4/10 + 3/10.', 'What is 4 + 3?'], ['5/10', '2/5 = 4/10, not 2/10.', 'What is 2/5 in tenths?']], hint: E('4/10 + 3/10', '4/10 + 3/10') },
          { id: 'H1c3', std: N1, q: E('<b>1/3 + 5/12</b> = ?', '<b>1/3 + 5/12</b> = ?'), ch: ['3/4', ['6/15', 'Use twelfths: 4/12 + 5/12 = 9/12.', 'What is 1/3 in twelfths?'], ['6/12', '1/3 = 4/12.', 'What is 4 + 5?']], hint: E('4/12 + 5/12 = 9/12', '4/12 + 5/12 = 9/12') }],
        can: E('add fractions with unlike denominators.', 'sumar fracciones con denominadores distintos.'),
        recap: [E('Find a common denominator', 'Busca un denominador común'), E('Rename each fraction', 'Renombra cada fracción'), E('Add the tops, keep the bottom', 'Suma arriba, mantén abajo')] },

      { id: 'H2', from: [3, 4], prac: ['H6p3', 'H6p4'], title: E('Subtract with unlike denominators', 'Restar con denominadores distintos'), std: N1, anim: A5.common(3, 4, 1, 2, '-'),
        hook: 'Subtracting works the same way: same-size pieces first!',
        big: E('To subtract, find a <b>common denominator</b>, rename both fractions, then <b>subtract the numerators</b>. Keep the denominator. Simplify if you can.', 'Para restar, busca un <b>denominador común</b>, renombra y <b>resta los numeradores</b>.'),
        words: [[E('Difference', 'Diferencia'), E('the answer to a subtraction', 'el resultado de una resta')]],
        watch: E('Check: the difference should be less than the first fraction.', 'La diferencia debe ser menor que la primera fracción.'),
        walk: { prob: E('Find 5/6 − 1/3.', 'Encuentra 5/6 − 1/3.'), steps: [
          { q: E('Smallest common denominator for 6 and 3:', 'El denominador común más pequeño para 6 y 3:'), ch: ['6', ['9', '6 + 3 = 9, but 6 does not go into 9.', 'Which number do both 6 and 3 go into?'], ['3', '6 does not go into 3.', 'It must be a multiple of both.']], ln: 'sixths' },
          { q: E('Rename:', 'Renombra:'), ch: ['5/6 − 2/6', ['5/6 − 1/6', 'Multiply the top by the same number as the bottom.', '3 × 2 = 6, so 1 × 2 = ?'], ['10/6 − 2/6', '5/6 is already in sixths. It stays 5/6.', 'Does 5/6 need to change?']], ln: '5/6 − 2/6' },
          { q: E('Subtract:', 'Resta:'), ch: ['3/6 = 1/2', ['3/0', 'Keep the denominator 6.', 'Does the piece size change?'], ['4/3', 'Do not subtract the denominators.', 'What is 5 − 2?']], ln: '3/6 = 1/2' }] },
        checks: [
          { id: 'H2c1', std: N1, q: E('<b>1/2 − 1/8</b> = ?', '<b>1/2 − 1/8</b> = ?'), ch: ['3/8', ['0/6', 'Use eighths: 4/8 − 1/8.', 'What is 4 − 1?'], ['1/6', 'Use eighths, not sixths.', 'What is 1/2 in eighths?']], hint: '4/8 − 1/8' },
          { id: 'H2c2', std: N1, q: E('<b>7/8 − 1/2</b> = ?', '<b>7/8 − 1/2</b> = ?'), ch: ['3/8', ['6/6', 'Use eighths: 1/2 = 4/8.', 'What is 7 − 4?'], ['6/8', '1/2 = 4/8, not 1/8.', 'What is 1/2 in eighths?']], hint: '7/8 − 4/8' },
          { id: 'H2c3', std: N2, q: E('You had 3/4 of a pizza. You ate 3/8 of a pizza. How much is left?', 'Tenías 3/4 de pizza. Comiste 3/8 de pizza. ¿Cuánto queda?'), ch: ['3/8', ['0/4', 'Use eighths: 6/8 − 3/8.', 'What is 6 − 3?'], ['1/8', '3/4 = 6/8.', 'What is 3/4 in eighths?']], hint: '6/8 − 3/8' }],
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
        walk: { prob: E('A trail is 2 1/3 miles long. Maya walks 1 5/6 miles. How far is left?', 'Un sendero mide 2 1/3 millas. Maya camina 1 5/6 millas. ¿Cuánto falta?'), steps: [
          { q: E('Rename with sixths:', 'Renombra en sextos:'), ch: ['2 2/6 − 1 5/6', ['2 1/6 − 1 5/6', 'Multiply the top too: 1/3 = 2/6.', 'What is 1/3 in sixths?'], ['2 3/6 − 1 5/6', '1/3 = 2/6.', 'What is 1 × 2?']], ln: '2 2/6 − 1 5/6' },
          { q: E('2/6 is less than 5/6. Regroup 2 2/6 as:', '2/6 es menos que 5/6. Reagrupa 2 2/6 como:'), ch: ['1 8/6', ['1 2/6', 'Add the 6/6 you borrowed to the 2/6.', 'What is 6/6 + 2/6?'], ['2 8/6', 'Take 1 from the wholes: 2 becomes 1.', 'How many wholes are left?']], ln: '1 8/6 − 1 5/6' },
          { q: E('Subtract:', 'Resta:'), ch: ['3/6 = 1/2 mile', ['1 3/6 miles', '1 − 1 = 0 wholes.', 'What is 1 − 1?'], ['2/6 mile', '8/6 − 5/6 = 3/6.', 'What is 8 − 5?']], ln: '1/2 mile' }] },
        checks: [
          { id: 'H3c1', std: N1, q: E('<b>1 1/4 + 2 1/2</b> = ?', '<b>1 1/4 + 2 1/2</b> = ?'), ch: ['3 3/4', ['3 2/6', 'Do not add denominators. 1/2 = 2/4.', 'What is 1/4 + 2/4?'], ['3 1/4', '1/2 = 2/4, so 1/4 + 2/4 = 3/4.', 'What is 1 + 2?']], hint: E('wholes: 3, fractions: 1/4 + 2/4', 'enteros: 3, fracciones: 1/4 + 2/4') },
          { id: 'H3c2', std: N1, q: E('<b>4 − 1 2/3</b> = ?', '<b>4 − 1 2/3</b> = ?'), ch: ['2 1/3', ['3 2/3', 'Regroup: 4 = 3 3/3.', 'What is 3 3/3 − 1 2/3?'], ['3 1/3', '4 − 1 = 3, then subtract 2/3 more.', 'What is 3 − 2/3?']], hint: E('4 = 3 3/3', '4 = 3 3/3') },
          { id: 'H3c3', std: N2, q: E('Estimate: is 7/8 + 3/4 more than 1 or less than 1?', 'Estima: ¿7/8 + 3/4 es más que 1 o menos que 1?'), ch: [E('more than 1', 'más que 1'), [E('less than 1', 'menos que 1'), '7/8 is almost 1, and 3/4 is more than 1/2.', 'About 1 plus more than 1/2 is...?']], hint: E('7/8 is close to 1', '7/8 está cerca de 1') }],
        can: E('add and subtract mixed numbers and check with estimates.', 'sumar y restar números mixtos.'),
        recap: [E('Common denominator', 'Denominador común'), E('Regroup if needed', 'Reagrupa si hace falta'), E('Estimate with 0, 1/2, 1', 'Estima con 0, 1/2, 1')] },

      { id: 'H4', from: [7, 8, 9, 10, 11, 12], prac: ['H6p7', 'H6p8'], title: E('Multiplying fractions review', 'Repaso: multiplicar fracciones'), std: N4, anim: A5.fracGrid(3, 5, 1, 2),
        hook: 'Adding needs common denominators, but multiplying does not! Let’s see the difference.',
        big: E('<b>Add/subtract</b>: common denominator, then add or subtract the tops. <b>Multiply</b>: no common denominator needed; <b>multiply tops and multiply bottoms</b>. Mixed numbers: change to improper fractions first.', '<b>Sumar/restar</b>: denominador común. <b>Multiplicar</b>: no hace falta; <b>multiplica arriba y abajo</b>.'),
        words: [[E('Product', 'Producto'), E('the answer to a multiplication', 'el resultado de multiplicar')]],
        watch: E('Read the sign! The steps for × and + are different.', '¡Lee el signo! × y + se hacen diferente.'),
        walk: { prob: E('Find 3/4 × 1/2. Then find 3/4 + 1/2.', 'Halla 3/4 × 1/2. Luego halla 3/4 + 1/2.'), steps: [
          { q: E('3/4 × 1/2 = ?', '3/4 × 1/2 = ?'), ch: ['3/8', ['4/6', 'Multiply, do not add.', 'What is 3 × 1? 4 × 2?'], ['6/8', 'Multiply the tops: 3 × 1 = 3.', 'What is 3 × 1?']], ln: '3/4 × 1/2 = 3/8' },
          { q: E('For 3/4 + 1/2, first rename to fourths:', 'Para 3/4 + 1/2, renombra en cuartos:'), ch: ['3/4 + 2/4', ['3/4 + 1/4', 'Multiply the top too.', '1/2 = ?/4'], ['6/4 + 2/4', '3/4 is already in fourths.', 'Does 3/4 need to change?']], ln: '3/4 + 2/4' },
          { q: E('3/4 + 1/2 = ?', '3/4 + 1/2 = ?'), ch: ['1 1/4', ['5/8', 'Keep fourths: 5/4.', 'Do the denominators add?'], ['4/6', 'Do not add tops and bottoms.', 'What is 3 + 2?']], ln: '5/4 = 1 1/4' }] },
        checks: [
          { id: 'H4c1', std: N4, q: E('<b>4/5 × 2/3</b> = ?', '<b>4/5 × 2/3</b> = ?'), ch: ['8/15', ['6/8', 'Multiply, do not add.', 'What is 4 × 2? 5 × 3?'], ['22/15', 'That adds the fractions.', 'Read the sign.']], hint: '(4 × 2)/(5 × 3)' },
          { id: 'H4c2', std: N4, q: E('<b>6 × 3/4</b> = ?', '<b>6 × 3/4</b> = ?'), ch: ['4 1/2', ['18/24', '6 = 6/1. Multiply: 18/4.', 'What is 6 × 3?'], ['6 3/4', 'That adds them.', 'Read the sign.']], hint: E('18/4 = 4 2/4', '18/4 = 4 2/4') },
          { id: 'H4c3', std: N4, q: E('<b>2 1/2 × 2/5</b> = ?', '<b>2 1/2 × 2/5</b> = ?'), ans: 1, miss: [[0.2, 'Change 2 1/2 to 5/2. 5/2 × 2/5 = 10/10.', 'What is 10/10?']], hint: '5/2 × 2/5' }],
        can: E('tell when to multiply and when to find a common denominator.', 'saber cuándo multiplicar y cuándo usar denominador común.'),
        recap: [E('+ and −: common denominator', '+ y −: denominador común'), E('×: tops times tops, bottoms times bottoms', '×: arriba por arriba, abajo por abajo'), E('Simplify the answer', 'Simplifica')] }
    ],
    practice: [
      { id: 'H6p1', std: N1, q: E('<b>1/3 + 1/6</b> = ?', '<b>1/3 + 1/6</b> = ?'), ch: ['1/2', ['2/9', 'Sixths: 2/6 + 1/6 = 3/6.', 'What is 3/6 simplified?'], ['2/6', '1/3 = 2/6.', 'What is 2/6 + 1/6?']], hint: '2/6 + 1/6' },
      { id: 'H6p2', std: N1, q: E('<b>3/8 + 1/4</b> = ?', '<b>3/8 + 1/4</b> = ?'), ch: ['5/8', ['4/12', 'Use eighths: 3/8 + 2/8.', 'What is 3 + 2?'], ['4/8', '1/4 = 2/8.', 'What is 1/4 in eighths?']], hint: '3/8 + 2/8' },
      { id: 'H6p3', std: N1, q: E('<b>5/6 − 1/3</b> = ?', '<b>5/6 − 1/3</b> = ?'), ch: ['1/2', ['4/3', 'Sixths: 5/6 − 2/6 = 3/6.', 'What is 3/6 simplified?'], ['4/6', '1/3 = 2/6.', 'What is 5 − 2?']], hint: '5/6 − 2/6' },
      { id: 'H6p4', std: N2, q: E('A jug had 9/10 L of water. 2/5 L was poured out. How much is left?', 'Una jarra tenía 9/10 L. Se sacaron 2/5 L. ¿Cuánto queda?'), ch: ['1/2 L', ['7/5 L', 'Tenths: 9/10 − 4/10 = 5/10.', 'What is 2/5 in tenths?'], ['7/10 L', '2/5 = 4/10.', 'What is 9 − 4?']], hint: '9/10 − 4/10' },
      { id: 'H6p5', std: N1, q: E('<b>2 2/3 + 1 5/6</b> = ?', '<b>2 2/3 + 1 5/6</b> = ?'), ch: ['4 1/2', ['3 7/9', 'Sixths: 4/6 + 5/6 = 9/6 = 1 3/6.', 'What is 3 + 1 3/6?'], ['3 9/6', '9/6 is more than 1: regroup.', 'What is 9/6 as a mixed number?']], hint: '2 4/6 + 1 5/6' },
      { id: 'H6p6', std: N1, q: E('<b>5 1/4 − 2 3/4</b> = ?', '<b>5 1/4 − 2 3/4</b> = ?'), ch: ['2 1/2', ['3 1/2', 'Regroup: 4 5/4 − 2 3/4.', 'What is 4 − 2?'], ['3 2/4', 'Regroup first: 5 1/4 = 4 5/4.', 'How many wholes after regrouping?']], hint: '4 5/4 − 2 3/4' },
      { id: 'H6p7', std: N4, q: E('<b>2/3 × 3/8</b> = ?', '<b>2/3 × 3/8</b> = ?'), ch: ['1/4', ['5/11', 'Multiply: 6/24 = 1/4.', 'What is 6/24 simplified?'], ['6/11', 'Multiply the bottoms: 3 × 8.', 'What is 3 × 8?']], hint: '6/24' },
      { id: 'H6p8', std: N4, q: E('A path is 3/4 mile. Sam runs 2/3 of it. How far does he run?', 'Un camino mide 3/4 de milla. Sam corre 2/3 de él. ¿Cuánto corre?'), ch: ['1/2 mile', ['5/7 mile', '“Of” means multiply: 6/12.', 'What is 6/12 simplified?'], ['1 5/12 miles', 'That adds. “Of” means multiply.', 'What is 2/3 × 3/4?']], hint: '2/3 × 3/4' }
    ]
  });
})();
