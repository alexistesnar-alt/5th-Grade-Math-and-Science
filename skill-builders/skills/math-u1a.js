/* Skill Builders · Math Mini-Unit · Order of Operations (NC.5.OA.2) · © 2026 Alexis Tesnar */
(function () {
  var E = SB.E, A5 = SB.A5, O1 = 'NC.5.OA.2', O2 = 'NC.5.OA.2';
  SB.unit({
    n: 'math-u1a', label: 'Math Mini-Unit', title: E('Order of Operations'), std: 'NC.5.OA.2', std0: O1, sendUnit: 'Math 1a',
    lessons: [
      { id: 'O1', from: [1], prac: ['O1p1', 'O1p2'], title: E('Which step comes first?'), std: O1,
        anim: A5.steps('Order of operations', [
          { t: '3 + 4 × 5', cap: E('Two people get different answers to <b>3 + 4 × 5</b>. Who is right?') },
          { t: '4 × 5 = 20', cap: E('Math has one rule: <b>multiply and divide before you add and subtract</b>.') },
          { t: '3 + 20 = 23', cap: E('Then add: <b>23</b>. (Going left to right without the rule gives 35, which is wrong.)') },
          { t: '(3 + 4) × 5 = 35', cap: E('<b>Parentheses</b> change the order. Do what is inside them first.') }]),
        hook: 'Everyone needs to get the same answer. So math has a rule for what to do first!',
        big: E('Do the steps in this order: <b>1. Parentheses</b> ( ). <b>2. Multiply and divide</b>, left to right. <b>3. Add and subtract</b>, left to right.'),
        words: [[E('Parentheses ( )'), E('group a part to do first')]],
        watch: E('Multiply and divide are a team: do whichever comes first from the <b>left</b>. Same for add and subtract.'),
        walk: { prob: E('Find 20 − 6 ÷ 2 + 1.'), steps: [
          { q: E('Which step is first?'), ch: ['6 ÷ 2 = 3', ['20 − 6 = 14', 'Division comes before subtraction.', 'Is there a × or ÷ in the problem?'], ['2 + 1 = 3', 'Division first. Then add and subtract left to right.', 'Which operation comes first in the rule?']], ln: '20 − 3 + 1' },
          { q: E('Now subtract and add, left to right. First?'), ch: ['20 − 3 = 17', ['3 + 1 = 4', 'Go left to right: the − comes first.', 'Which sign is farther left?']], ln: '17 + 1' },
          { q: E('Answer?'), ch: ['18', ['16', 'That is 20 − 4. Left to right gives 17 + 1.', 'What is 17 + 1?'], ['8', 'That subtracts 6 first. Divide first.', 'What is 6 ÷ 2?']], ln: '18' }] },
        checks: [
          { id: 'O1c1', std: O1, q: E('What is <b>5 + 3 × 2</b>?'), ans: 11, miss: [[16, 'You added first. Multiply first: 3 × 2 = 6.', 'What is 3 × 2?']], hint: E('Multiply first.') },
          { id: 'O1c2', std: O1, q: E('What is <b>(5 + 3) × 2</b>?'), ans: 16, miss: [[11, 'Parentheses come first: 5 + 3 = 8.', 'What is inside the parentheses?']], hint: E('Parentheses first.') },
          { id: 'O1c3', std: O1, q: E('What is <b>24 ÷ 4 × 2</b>?'), ans: 12, miss: [[3, 'Go left to right: divide first (24 ÷ 4 = 6), then × 2.', 'Which sign is farther left?']], hint: E('Left to right: 24 ÷ 4 first.') }],
        can: E('use the order of operations.'),
        recap: [E('Grouping symbols first'), E('× and ÷ left to right'), E('+ and − left to right')] },

      { id: 'O2', from: [1, 3], prac: ['O1p3', 'O1p4'], title: E('Parentheses change the answer'), std: O1,
        anim: A5.steps('Parentheses first', [
          { t: '20 − 4 × 3', cap: E('No parentheses: multiply first. 4 × 3 = 12, then 20 − 12 = <b>8</b>.') },
          { t: '(20 − 4) × 3', cap: E('Same numbers, but now there are <b>parentheses</b>. Do the part inside first.') },
          { t: '16 × 3', cap: E('( 20 − 4 ) = 16.') },
          { t: '= 48', cap: E('Then multiply: <b>48</b>. The parentheses changed the answer.') }]),
        hook: 'Same numbers, different answers. The parentheses decide!',
        big: E('Do the part inside the <b>parentheses ( )</b> first. Then finish with the other operation. Moving the parentheses can change the value.'),
        words: [[E('Evaluate'), E('find the value of an expression')], [E('Parentheses ( )'), E('group a part to do first')]],
        watch: E('With no parentheses, multiply or divide before you add or subtract: 2 + 3 × 4 = 14, not 20.'),
        walk: { prob: E('Evaluate 40 ÷ (3 + 5).'), steps: [
          { q: E('What do you do first?'), ch: ['(3 + 5) = 8', ['40 ÷ 3', 'The 3 is inside ( ) with the 5. Do that part first.', 'What is in the ( )?'], ['40 ÷ 5 = 8', 'The 5 is inside ( ) with the 3. Do that part first.', 'What is in the ( )?']], ln: '40 ÷ 8' },
          { q: E('Now divide. What is the value?'), ch: ['5', ['32', 'The sign is ÷, not −.', 'Look at the sign.'], ['8', 'That is the value of the parentheses. Now divide 40 by 8.', 'What is 40 ÷ 8?']], ln: '5' }] },
        checks: [
          { id: 'O2c1', std: O1, q: E('Evaluate <b>(12 − 6) × 3</b>.'), ans: 18, miss: [[-6, 'Parentheses first: 12 − 6 = 6. Then 6 × 3.', 'What is 12 − 6?'], [30, 'Parentheses first: 12 − 6 = 6. Then 6 × 3.', 'What is 12 − 6?']], hint: E('(12 − 6) = 6, then 6 × 3') },
          { id: 'O2c2', std: O1, q: E('Evaluate <b>40 ÷ (2 × 5)</b>.'), ans: 4, miss: [[100, 'Parentheses first: 2 × 5 = 10. Then 40 ÷ 10.', 'What is 2 × 5?']], hint: E('40 ÷ 10') },
          { id: 'O2c3', std: O1, q: E('Evaluate <b>5 × (6 + 4)</b>.'), ans: 50, miss: [[34, 'That is 5 × 6 + 4. Do the parentheses first: 6 + 4 = 10.', 'What is 6 + 4?']], hint: E('(6 + 4) = 10') }],
        can: E('evaluate expressions with parentheses.'),
        recap: [E('Find the parentheses'), E('Do the inside part first'), E('Finish with the other operation')] },

      { id: 'O3', from: [2, 3], prac: ['O1p5', 'O1p6'], title: E('Words to expressions'), std: O2,
        anim: A5.steps('Writing an expression', [
          { t: '“add 8 and 7, then multiply by 2”', cap: E('Read the words carefully.') },
          { t: '8 + 7', cap: E('“Add 8 and 7” is <b>8 + 7</b>.') },
          { t: '(8 + 7) × 2', cap: E('“Then multiply by 2”: the sum must happen first, so put it in <b>parentheses</b>.') },
          { t: '= 30', cap: E('Value: 15 × 2 = <b>30</b>. Without parentheses, 8 + 7 × 2 = 22. Different!') }]),
        hook: 'Can we turn a sentence into math? Yes! And parentheses help a lot.',
        big: E('Turn words into an <b>expression</b>: sum = +, difference = −, product = ×, quotient = ÷. If one step must happen <b>first</b>, put it in <b>parentheses</b>. You can also compare: 3 × (18 + 9) is <b>3 times as large</b> as 18 + 9.'),
        words: [[E('Expression'), E('numbers and operations with no equal sign')], [E('Sum / product'), E('the answer to + / the answer to ×')]],
        watch: E('“Twice the sum of 4 and 5” is 2 × (4 + 5), not 2 × 4 + 5.'),
        walk: { prob: E('Write and find: “subtract 3 from 10, then divide by 7.”'), steps: [
          { q: E('“Subtract 3 from 10” is:'), ch: ['10 − 3', ['3 − 10', '“From 10” means start with 10.', 'What number do you start with?']], ln: '10 − 3' },
          { q: E('The whole expression:'), ch: ['(10 − 3) ÷ 7', ['10 − 3 ÷ 7', 'Without parentheses you would divide first.', 'Which step must happen first?'], ['7 ÷ (10 − 3)', 'We divide the difference BY 7.', 'What is being divided?']], ln: '(10 − 3) ÷ 7' },
          { q: E('Its value:'), ch: ['1', ['7', '10 − 3 = 7, then 7 ÷ 7.', 'What is 7 ÷ 7?'], ['0', '7 ÷ 7 = 1.', 'How many 7s in 7?']], ln: '7 ÷ 7 = 1' }] },
        checks: [
          { id: 'O3c1', std: O2, q: E('Which expression means “multiply 6 by the sum of 2 and 5”?'), ch: ['6 × (2 + 5)', ['6 × 2 + 5', 'The sum must be done first: use parentheses.', 'What does “the sum of 2 and 5” need?'], ['6 + 2 × 5', 'We multiply 6 by the whole sum.', 'Where does the 6 go?']], hint: E('Put the sum in parentheses.') },
          { id: 'O3c2', std: O2, q: E('Find the value of “twice the sum of 9 and 6.”'), ans: 30, miss: [[24, 'That is 2 × 9 + 6. Add first: 9 + 6 = 15.', 'What is the sum?']], hint: E('2 × (9 + 6)') },
          { id: 'O3c3', std: O2, q: E('How does 4 × (125 + 80) compare with 125 + 80?'), ch: [E('It is 4 times as large'), [E('It is 4 more than that'), 'Multiplying by 4 makes it 4 TIMES as big.', 'Is the 4 added or multiplied?'], [E('They are equal (the same)'), 'Multiplying by 4 changes the value.', 'What does × 4 do?']], hint: E('No need to compute!') }],
        can: E('write expressions from words and compare them.'),
        recap: [E('Match words to operations'), E('Use parentheses for the step that comes first'), E('Compare without computing when you can')] }
    ],
    practice: [
      { id: 'O1p1', std: O1, q: E('<b>18 − 2 × 5</b> = ?'), ans: 8, miss: [[80, 'Multiply first: 2 × 5 = 10.', 'Which comes first, − or ×?']], hint: '18 − 10' },
      { id: 'O1p2', std: O1, q: E('<b>36 ÷ 6 + 3</b> = ?'), ans: 9, miss: [[4, 'Divide first: 36 ÷ 6 = 6.', 'Which comes first?']], hint: '6 + 3' },
      { id: 'O1p3', std: O1, q: E('<b>2 × (15 − 5)</b> = ?'), ans: 20, miss: [[25, 'Parentheses first: 15 − 5 = 10. Then 2 × 10.', 'What is 15 − 5?']], hint: '2 × 10' },
      { id: 'O1p4', std: O1, q: E('<b>30 − (4 × 5)</b> = ?'), ans: 10, miss: [[130, 'Parentheses first: 4 × 5 = 20. Then 30 − 20.', 'What is 4 × 5?']], hint: '30 − 20' },
      { id: 'O1p5', std: O2, q: E('Which is “add 4 and 8, then divide by 3”?'), ch: ['(4 + 8) ÷ 3', ['4 + 8 ÷ 3', 'Parentheses make the adding happen first.', 'Which step comes first in the words?'], ['3 ÷ (4 + 8)', 'We divide the sum BY 3.', 'What is being divided?']], hint: E('Sum first, in parentheses') },
      { id: 'O1p6', std: O2, q: E('Value of “the product of 7 and 3, minus 1”?'), ans: 20, miss: [[14, 'That is 7 × (3 − 1). The product comes first.', 'What is 7 × 3?']], hint: '7 × 3 − 1' }
    ]
  });
})();
