/* Skill Builders · Math Mini-Unit · Order of Operations (NC.5.OA.1, NC.5.OA.2) · © 2026 Alexis Tesnar */
(function () {
  var E = SB.E, A5 = SB.A5, O1 = 'NC.5.OA.1', O2 = 'NC.5.OA.2';
  SB.unit({
    n: 'math-u1a', label: 'Math Mini-Unit', title: E('Order of Operations', 'Orden de las operaciones'), std: 'NC.5.OA.1 · NC.5.OA.2', std0: O1, sendUnit: 'Math 1a',
    lessons: [
      { id: 'O1', from: [1], prac: ['O1p1', 'O1p2'], title: E('Which step comes first?', '¿Qué paso va primero?'), std: O1,
        anim: A5.steps('Order of operations', [
          { t: '3 + 4 × 5', cap: E('Two people get different answers to <b>3 + 4 × 5</b>. Who is right?', 'Dos personas obtienen respuestas diferentes. ¿Quién tiene razón?') },
          { t: '4 × 5 = 20', cap: E('Math has one rule: <b>multiply and divide before you add and subtract</b>.', 'Regla: <b>multiplica y divide antes de sumar y restar</b>.') },
          { t: '3 + 20 = 23', cap: E('Then add: <b>23</b>. (Going left to right without the rule gives 35, which is wrong.)', 'Luego suma: <b>23</b>.') },
          { t: '(3 + 4) × 5 = 35', cap: E('<b>Parentheses</b> change the order. Do what is inside them first.', 'Los <b>paréntesis</b> cambian el orden. Hazlos primero.') }]),
        hook: 'Everyone needs to get the same answer. So math has a rule for what to do first!',
        big: E('Do the steps in this order: <b>1. Parentheses</b> ( ), brackets [ ] and braces { }. <b>2. Multiply and divide</b>, left to right. <b>3. Add and subtract</b>, left to right.', 'Orden: <b>1. Paréntesis</b>, corchetes y llaves. <b>2. Multiplica y divide</b>, de izquierda a derecha. <b>3. Suma y resta</b>, de izquierda a derecha.'),
        words: [[E('Parentheses ( )', 'Paréntesis ( )'), E('group a part to do first', 'agrupan una parte para hacerla primero')], [E('Brackets [ ] and braces { }', 'Corchetes [ ] y llaves { }'), E('more grouping symbols, used around parentheses', 'otros símbolos de agrupación')]],
        watch: E('Multiply and divide are a team: do whichever comes first from the <b>left</b>. Same for add and subtract.', 'Multiplicar y dividir van juntos: lo que esté primero a la <b>izquierda</b>.'),
        walk: { prob: E('Find 20 − 6 ÷ 2 + 1.', 'Encuentra 20 − 6 ÷ 2 + 1.'), steps: [
          { q: E('Which step is first?', '¿Qué paso va primero?'), ch: ['6 ÷ 2 = 3', ['20 − 6 = 14', 'Division comes before subtraction.', 'Is there a × or ÷ in the problem?'], ['2 + 1 = 3', 'Division first. Then add and subtract left to right.', 'Which operation comes first in the rule?']], ln: '20 − 3 + 1' },
          { q: E('Now subtract and add, left to right. First?', 'Ahora resta y suma, de izquierda a derecha. ¿Primero?'), ch: ['20 − 3 = 17', ['3 + 1 = 4', 'Go left to right: the − comes first.', 'Which sign is farther left?']], ln: '17 + 1' },
          { q: E('Answer?', '¿Resultado?'), ch: ['18', ['16', 'That is 20 − 4. Left to right gives 17 + 1.', 'What is 17 + 1?'], ['8', 'That subtracts 6 first. Divide first.', 'What is 6 ÷ 2?']], ln: '18' }] },
        checks: [
          { id: 'O1c1', std: O1, q: E('What is <b>5 + 3 × 2</b>?', '¿Cuánto es <b>5 + 3 × 2</b>?'), ans: 11, miss: [[16, 'You added first. Multiply first: 3 × 2 = 6.', 'What is 3 × 2?']], hint: E('Multiply first.', 'Multiplica primero.') },
          { id: 'O1c2', std: O1, q: E('What is <b>(5 + 3) × 2</b>?', '¿Cuánto es <b>(5 + 3) × 2</b>?'), ans: 16, miss: [[11, 'Parentheses come first: 5 + 3 = 8.', 'What is inside the parentheses?']], hint: E('Parentheses first.', 'Paréntesis primero.') },
          { id: 'O1c3', std: O1, q: E('What is <b>24 ÷ 4 × 2</b>?', '¿Cuánto es <b>24 ÷ 4 × 2</b>?'), ans: 12, miss: [[3, 'Go left to right: divide first (24 ÷ 4 = 6), then × 2.', 'Which sign is farther left?']], hint: E('Left to right: 24 ÷ 4 first.', 'De izquierda a derecha.') }],
        can: E('use the order of operations.', 'usar el orden de las operaciones.'),
        recap: [E('Grouping symbols first', 'Símbolos de agrupación primero'), E('× and ÷ left to right', '× y ÷ de izquierda a derecha'), E('+ and − left to right', '+ y − de izquierda a derecha')] },

      { id: 'O2', from: [1, 3], prac: ['O1p3', 'O1p4'], title: E('Brackets and braces', 'Corchetes y llaves'), std: O1,
        anim: A5.steps('Inside out', [
          { t: '2 × [10 − (3 + 1)]', cap: E('Grouping symbols inside grouping symbols: work from the <b>inside out</b>.', 'Símbolos dentro de símbolos: trabaja <b>de adentro hacia afuera</b>.') },
          { t: '2 × [10 − 4]', cap: E('Innermost first: ( 3 + 1 ) = 4.', 'Lo de más adentro: ( 3 + 1 ) = 4.') },
          { t: '2 × 6', cap: E('Then the brackets: [ 10 − 4 ] = 6.', 'Luego los corchetes: [ 10 − 4 ] = 6.') },
          { t: '= 12', cap: E('Then multiply: <b>12</b>.', 'Luego multiplica: <b>12</b>.') }]),
        hook: 'Sometimes there are groups inside groups. Start in the middle and work out!',
        big: E('When grouping symbols are inside each other, start with the <b>innermost</b> ( ), then the [ ], then the { }. Inside each group, still follow the order of operations.', 'Empieza con los ( ) de <b>más adentro</b>, luego [ ], luego { }.'),
        words: [[E('Evaluate', 'Evaluar'), E('find the value of an expression', 'hallar el valor de una expresión')]],
        watch: E('Inside a group, multiply before you add: [2 + 3 × 4] = 14, not 20.', 'Dentro de un grupo, multiplica antes de sumar.'),
        walk: { prob: E('Evaluate {3 + [8 × (5 − 3)]}.', 'Evalúa {3 + [8 × (5 − 3)]}.'), steps: [
          { q: E('Innermost group first:', 'Primero el grupo de más adentro:'), ch: ['(5 − 3) = 2', ['3 + 8 = 11', 'Start in the middle, not at the left.', 'Which group is inside all the others?'], ['8 × 5 = 40', 'The 5 is inside ( ) with the 3. Do that group first.', 'What is in the ( )?']], ln: '{3 + [8 × 2]}' },
          { q: E('Next, the brackets:', 'Luego los corchetes:'), ch: ['[8 × 2] = 16', ['[8 + 2] = 10', 'The sign is ×.', 'Look at the sign in the brackets.']], ln: '{3 + 16}' },
          { q: E('Answer?', '¿Resultado?'), ch: ['19', ['22', '3 + 16 = 19.', 'What is 3 + 16?'], ['16', 'Do not forget the 3.', 'What is left in the braces?']], ln: '19' }] },
        checks: [
          { id: 'O2c1', std: O1, q: E('Evaluate <b>[12 − (2 + 4)] × 3</b>.', 'Evalúa <b>[12 − (2 + 4)] × 3</b>.'), ans: 18, miss: [[30, 'Check the brackets: 12 − 6 = 6.', 'What is 2 + 4?']], hint: E('(2 + 4) = 6, then [12 − 6]', '(2 + 4) = 6, luego [12 − 6]') },
          { id: 'O2c2', std: O1, q: E('Evaluate <b>40 ÷ [2 × (3 + 2)]</b>.', 'Evalúa <b>40 ÷ [2 × (3 + 2)]</b>.'), ans: 4, miss: [[100, 'Work inside out: (3 + 2) = 5, [2 × 5] = 10, then 40 ÷ 10.', 'What is 2 × 5?']], hint: E('40 ÷ 10', '40 ÷ 10') },
          { id: 'O2c3', std: O1, q: E('Evaluate <b>{5 × [6 + 2 × 2]}</b>.', 'Evalúa <b>{5 × [6 + 2 × 2]}</b>.'), ans: 50, miss: [[80, 'Inside the brackets multiply first: 2 × 2 = 4, then 6 + 4.', 'What is 6 + 2 × 2?']], hint: E('[6 + 4] = 10', '[6 + 4] = 10') }],
        can: E('evaluate expressions with ( ), [ ] and { }.', 'evaluar expresiones con ( ), [ ] y { }.'),
        recap: [E('Find the innermost group', 'Busca el grupo de más adentro'), E('Work outward', 'Trabaja hacia afuera'), E('Use the order of operations inside each group', 'Usa el orden dentro de cada grupo')] },

      { id: 'O3', from: [2, 3], prac: ['O1p5', 'O1p6'], title: E('Words to expressions', 'De palabras a expresiones'), std: O2,
        anim: A5.steps('Writing an expression', [
          { t: '“add 8 and 7, then multiply by 2”', cap: E('Read the words carefully.', 'Lee las palabras con cuidado.') },
          { t: '8 + 7', cap: E('“Add 8 and 7” is <b>8 + 7</b>.', '“Suma 8 y 7” es <b>8 + 7</b>.') },
          { t: '(8 + 7) × 2', cap: E('“Then multiply by 2”: the sum must happen first, so put it in <b>parentheses</b>.', 'La suma va primero, así que va en <b>paréntesis</b>.') },
          { t: '= 30', cap: E('Value: 15 × 2 = <b>30</b>. Without parentheses, 8 + 7 × 2 = 22. Different!', 'Valor: <b>30</b>. Sin paréntesis da 22.') }]),
        hook: 'Can we turn a sentence into math? Yes! And parentheses help a lot.',
        big: E('Turn words into an <b>expression</b>: sum = +, difference = −, product = ×, quotient = ÷. If one step must happen <b>first</b>, put it in <b>parentheses</b>. You can also compare: 3 × (18 + 9) is <b>3 times as large</b> as 18 + 9.', 'Suma = +, diferencia = −, producto = ×, cociente = ÷. Si un paso va <b>primero</b>, ponlo en <b>paréntesis</b>.'),
        words: [[E('Expression', 'Expresión'), E('numbers and operations with no equal sign', 'números y operaciones sin signo igual')], [E('Sum / product', 'Suma / producto'), E('the answer to + / the answer to ×', 'el resultado de + / de ×')]],
        watch: E('“Twice the sum of 4 and 5” is 2 × (4 + 5), not 2 × 4 + 5.', '“El doble de la suma de 4 y 5” es 2 × (4 + 5).'),
        walk: { prob: E('Write and find: “subtract 3 from 10, then divide by 7.”', 'Escribe y resuelve: “resta 3 de 10 y luego divide entre 7”.'), steps: [
          { q: E('“Subtract 3 from 10” is:', '“Resta 3 de 10” es:'), ch: ['10 − 3', ['3 − 10', '“From 10” means start with 10.', 'What number do you start with?']], ln: '10 − 3' },
          { q: E('The whole expression:', 'La expresión completa:'), ch: ['(10 − 3) ÷ 7', ['10 − 3 ÷ 7', 'Without parentheses you would divide first.', 'Which step must happen first?'], ['7 ÷ (10 − 3)', 'We divide the difference BY 7.', 'What is being divided?']], ln: '(10 − 3) ÷ 7' },
          { q: E('Its value:', 'Su valor:'), ch: ['1', ['7', '10 − 3 = 7, then 7 ÷ 7.', 'What is 7 ÷ 7?'], ['0', '7 ÷ 7 = 1.', 'How many 7s in 7?']], ln: '7 ÷ 7 = 1' }] },
        checks: [
          { id: 'O3c1', std: O2, q: E('Which expression means “multiply 6 by the sum of 2 and 5”?', '¿Qué expresión significa “multiplica 6 por la suma de 2 y 5”?'), ch: ['6 × (2 + 5)', ['6 × 2 + 5', 'The sum must be done first: use parentheses.', 'What does “the sum of 2 and 5” need?'], ['6 + 2 × 5', 'We multiply 6 by the whole sum.', 'Where does the 6 go?']], hint: E('Put the sum in parentheses.', 'Pon la suma en paréntesis.') },
          { id: 'O3c2', std: O2, q: E('Find the value of “twice the sum of 9 and 6.”', 'Halla el valor de “el doble de la suma de 9 y 6”.'), ans: 30, miss: [[24, 'That is 2 × 9 + 6. Add first: 9 + 6 = 15.', 'What is the sum?']], hint: E('2 × (9 + 6)', '2 × (9 + 6)') },
          { id: 'O3c3', std: O2, q: E('How does 4 × (125 + 80) compare with 125 + 80?', '¿Cómo se compara 4 × (125 + 80) con 125 + 80?'), ch: [E('It is 4 times as large', 'Es 4 veces más grande'), [E('It is 4 more', 'Es 4 más'), 'Multiplying by 4 makes it 4 TIMES as big.', 'Is the 4 added or multiplied?'], [E('They are equal', 'Son iguales'), 'Multiplying by 4 changes the value.', 'What does × 4 do?']], hint: E('No need to compute!', '¡No hace falta calcular!') }],
        can: E('write expressions from words and compare them.', 'escribir expresiones a partir de palabras.'),
        recap: [E('Match words to operations', 'Une palabras con operaciones'), E('Use parentheses for the step that comes first', 'Usa paréntesis para lo que va primero'), E('Compare without computing when you can', 'Compara sin calcular cuando puedas')] }
    ],
    practice: [
      { id: 'O1p1', std: O1, q: E('<b>18 − 2 × 5</b> = ?', '<b>18 − 2 × 5</b> = ?'), ans: 8, miss: [[80, 'Multiply first: 2 × 5 = 10.', 'Which comes first, − or ×?']], hint: '18 − 10' },
      { id: 'O1p2', std: O1, q: E('<b>36 ÷ 6 + 3</b> = ?', '<b>36 ÷ 6 + 3</b> = ?'), ans: 9, miss: [[4, 'Divide first: 36 ÷ 6 = 6.', 'Which comes first?']], hint: '6 + 3' },
      { id: 'O1p3', std: O1, q: E('<b>2 × [15 − (4 + 1)]</b> = ?', '<b>2 × [15 − (4 + 1)]</b> = ?'), ans: 20, miss: [[26, 'Inside out: (4 + 1) = 5, [15 − 5] = 10.', 'What is 15 − 5?']], hint: '2 × 10' },
      { id: 'O1p4', std: O1, q: E('<b>{30 − [4 × (2 + 3)]}</b> = ?', '<b>{30 − [4 × (2 + 3)]}</b> = ?'), ans: 10, miss: [[25, 'Inside out: (2 + 3) = 5, [4 × 5] = 20.', 'What is 30 − 20?']], hint: '30 − 20' },
      { id: 'O1p5', std: O2, q: E('Which is “add 4 and 8, then divide by 3”?', '¿Cuál es “suma 4 y 8, luego divide entre 3”?'), ch: ['(4 + 8) ÷ 3', ['4 + 8 ÷ 3', 'Parentheses make the adding happen first.', 'Which step comes first in the words?'], ['3 ÷ (4 + 8)', 'We divide the sum BY 3.', 'What is being divided?']], hint: E('Sum first, in parentheses', 'Suma primero, en paréntesis') },
      { id: 'O1p6', std: O2, q: E('Value of “the product of 7 and 3, minus 1”?', 'Valor de “el producto de 7 y 3, menos 1”.'), ans: 20, miss: [[14, 'That is 7 × (3 − 1). The product comes first.', 'What is 7 × 3?']], hint: '7 × 3 − 1' }
    ]
  });
})();
