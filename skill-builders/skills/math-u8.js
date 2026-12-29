/* Skill Builders · Math Unit 8 · EOG Review (all 5th grade standards) · © 2026 Alexis Tesnar */
(function () {
  var E = SB.E, A5 = SB.A5;
  SB.unit({
    n: 'math-u8', label: 'Math Unit 8', title: E('EOG Review'), std: 'NC.5 review', std0: 'NC.5.NF.1', sendUnit: 'Math 8',
    lessons: [
      { id: 'R1', from: [1], prac: ['R8p1', 'R8p2'], title: E('Fractions review'), std: 'NC.5.NF.1 · 4 · 7',
        anim: A5.steps('Which fraction move?', [
          { t: '+  or  −   →  common denominator', cap: E('Adding or subtracting? Make <b>same-size pieces</b> first.') },
          { t: '×   →  tops × tops, bottoms × bottoms', cap: E('Multiplying? <b>Multiply straight across</b>.') },
          { t: 'whole ÷ 1/n  →  how many fit? (× n)', cap: E('Whole ÷ unit fraction: how many pieces fit? It gets <b>bigger</b>.') },
          { t: '1/n ÷ whole  →  share it (smaller)', cap: E('Unit fraction ÷ whole: sharing makes it <b>smaller</b>.') }]),
        hook: 'Let’s line up every fraction skill and pick the right move for each!',
        big: E('Read the <b>sign</b> first. <b>+ / −</b>: common denominator. <b>×</b>: multiply across. <b>÷</b>: ask “how many fit?” or “how much in each share?”. Always ask if the answer should be bigger or smaller.'),
        words: [[E('Unit fraction'), E('1 on top: 1/2, 1/5 ...')]],
        watch: E('Only + and − need a common denominator.'),
        walk: { prob: E('Find 2/3 + 1/6 and 2/3 × 1/6.'), steps: [
          { q: E('2/3 + 1/6 = ?'), ch: ['5/6', ['3/9', 'Common denominator: 4/6 + 1/6.', 'What is 2/3 in sixths?'], ['3/6', '2/3 = 4/6.', 'What is 4 + 1?']], ln: '4/6 + 1/6 = 5/6' },
          { q: E('2/3 × 1/6 = ?'), ch: ['1/9', ['5/6', 'That is the sum. Multiply across.', 'What is 2 × 1? 3 × 6?'], ['2/9', 'Multiply the bottoms: 3 × 6 = 18.', 'What is 2/18 simplified?']], ln: '2/18 = 1/9' },
          { q: E('Which is bigger?'), ch: [E('the sum'), [E('the product'), '× 1/6 shrinks 2/3. Adding grows it.', 'Is 1/9 or 5/6 bigger?']], ln: '5/6 > 1/9' }] },
        checks: [
          { id: 'R1c1', std: 'NC.5.NF.1', q: E('<b>3/4 − 1/8</b> = ?'), ch: ['5/8', ['2/4', 'Eighths: 6/8 − 1/8.', 'What is 3/4 in eighths?'], ['2/8', '3/4 = 6/8.', 'What is 6 − 1?']], hint: '6/8 − 1/8' },
          { id: 'R1c2', std: 'NC.5.NF.7', q: E('<b>4 ÷ 1/5</b> = ?'), ans: 20, miss: [[0.8, 'How many fifths fit in 4?', 'What is 4 × 5?']], hint: '4 × 5' },
          { id: 'R1c3', std: 'NC.5.NF.4', q: E('<b>3/4 of 24</b> = ?'), ans: 18, miss: [[6, 'That is 1/4. Take 3 groups.', 'What is 6 × 3?']], hint: E('24 ÷ 4 × 3') }],
        can: E('pick the right step for any fraction problem.'),
        recap: [E('Read the sign'), E('Bigger or smaller?'), E('Simplify')] },

      { id: 'R2', from: [2, 6], prac: ['R8p3', 'R8p4'], title: E('Whole numbers and multi-step problems'), std: 'NC.5.NBT.5 · 6',
        anim: A5.steps('Multi-step plan', [
          { t: '12 boxes × 24 pencils, shared by 9 classes', cap: E('Read: 12 boxes of 24 pencils are shared by 9 classes.') },
          { t: 'Step 1: 12 × 24 = 288', cap: E('Step 1: how many pencils in all?') },
          { t: 'Step 2: 288 ÷ 9 = 32', cap: E('Step 2: share them equally.') },
          { t: 'Each class gets 32 pencils', cap: E('Answer the question with a sentence: <b>32 pencils</b> each.') }]),
        hook: 'Big word problems are just small steps in a row. Make a plan!',
        big: E('Make a <b>plan</b>: What do I know? What do I need? Which step first? Solve one step at a time. <b>Estimate</b> to check that the answer makes sense.'),
        words: [[E('Estimate'), E('round to check if an answer is reasonable')]],
        watch: E('Answer the question that was asked, not just the first step.'),
        walk: { prob: E('Tickets cost $14. A class of 23 students goes, and the class has $400. How much is left?'), steps: [
          { q: E('Step 1: cost of the tickets:'), ch: ['$322', ['$37', 'Multiply: 23 × 14.', 'Is it + or ×?'], ['$312', '23 × 14 = 230 + 92 = 322.', 'What is 23 × 4?']], ln: '23 × 14 = 322' },
          { q: E('Step 2:'), ch: ['400 − 322', ['400 + 322', 'Money left means subtract.', 'Do they spend or earn?'], ['322 ÷ 23', 'We already used the 23.', 'What does “left” mean?']], ln: '400 − 322' },
          { q: E('Answer:'), ch: ['$78', ['$88', 'Regroup: 400 − 322 = 78.', 'Check: 322 + 78 = 400?'], ['$122', 'Check: 322 + 122 = 444.', 'What is 400 − 322?']], ln: '$78 left' }] },
        checks: [
          { id: 'R2c1', std: 'NC.5.NBT.5', q: E('<b>307 × 24</b> = ?'), ans: 7368, miss: [[1842, 'Add both rows: 1,228 + 6,140.', 'Did you add 307 × 20?']], hint: '1,228 + 6,140' },
          { id: 'R2c2', std: 'NC.5.NBT.6', q: E('<b>2,880 ÷ 32</b> = ?'), ans: 90, miss: [[9, 'Check: 32 × 9 = 288, not 2,880.', 'How many zeros should your answer have?']], hint: 'What is 288 ÷ 32? Then think about the 0.' },
          { id: 'R2c3', std: 'NC.5.NBT.6', q: E('6 rows of 15 chairs. 100 people come. How many must stand?'), ans: 10, miss: [[90, '90 is the number of chairs.', 'What is 100 − 90?']], hint: '100 − 6 × 15' }],
        can: E('plan and solve multi-step problems.'),
        recap: [E('Know / need'), E('One step at a time'), E('Estimate and answer the question')] },

      { id: 'R3', from: [3], prac: ['R8p5', 'R8p6'], title: E('Decimals review'), std: 'NC.5.NBT.1 · 3 · 7', anim: A5.placeValue(0.42, 1, true),
        hook: 'Decimals: line them up to add, count places to multiply, and move the digits for powers of 10!',
        big: E('<b>+ / −</b>: line up the points. <b>×</b>: multiply, then count decimal places. <b>÷ by a decimal</b>: make the divisor whole. <b>× or ÷ 10, 100, 1,000</b>: move the digits.'),
        words: [[E('Decimal point'), E('separates wholes from parts')]],
        watch: E('Estimate first: 3.9 × 2.1 is about 4 × 2 = 8.'),
        walk: { prob: E('Find 3.9 × 2.1.'), steps: [
          { q: E('Estimate:'), ch: [E('about 8'), [E('about 80'), '4 × 2 = 8.', 'Round each to the nearest whole.'], [E('about 0.8'), 'Both factors are more than 1.', 'What is 4 × 2?']], ln: '≈ 8' },
          { q: E('39 × 21 = ?'), ch: ['819', ['780', 'Add 39 × 1 = 39 too.', 'What is 780 + 39?'], ['60', 'Multiply.', 'What is 39 × 21?']], ln: '819' },
          { q: E('Place the point (2 places):'), ch: ['8.19', ['81.9', 'That is 1 place.', 'Our estimate was about 8.'], ['0.819', 'That is 3 places.', 'Count again.']], ln: '8.19 ✓' }] },
        checks: [
          { id: 'R3c1', std: 'NC.5.NBT.7', q: E('<b>5.07 − 2.3</b> = ?'), ans: 2.77, miss: [[4.84, 'Line up: 5.07 − 2.30.', 'Is 2.3 tenths or hundredths?']], hint: '5.07 − 2.30' },
          { id: 'R3c2', std: 'NC.5.NBT.1', q: E('<b>0.08 × 1,000</b> = ?'), ans: 80, miss: [[8, 'That is × 100.', 'Move 3 places.']], hint: E('3 places left') },
          { id: 'R3c3', std: 'NC.5.NBT.7', q: E('<b>2 ÷ 0.4</b> = ?'), ans: 5, miss: [[0.5, 'Multiply both by 10: 20 ÷ 4.', 'What is 20 ÷ 4?'], [0.8, 'You multiplied. Ask how many 0.4s fit in 2.', 'What is 20 ÷ 4?']], hint: '20 ÷ 4' }],
        can: E('add, subtract, multiply and divide decimals.'),
        recap: [E('Estimate first'), E('Use the right rule for the sign'), E('Check the point')] },

      { id: 'R4', from: [4, 5, 7], prac: ['R8p7', 'R8p8'], title: E('Volume, measurement and graphs'), std: 'NC.5.MD.1 · 5 · NC.5.G.1', anim: A5.cubes(3, 2, 4),
        hook: 'Last stop: volume, units and the coordinate grid. You have got this!',
        big: E('<b>Volume</b> = l × w × h or B × h (cubic units). <b>Convert</b>: big → small multiply, small → big divide. <b>Graph</b>: (across, up) from the origin.'),
        words: [[E('Cubic unit'), E('a cube used to measure volume')]],
        watch: E('Volume uses cubic units (cm³), area uses square units (cm²).'),
        walk: { prob: E('A box is 3 ft by 2 ft by 4 ft. What is its volume in cubic feet?'), steps: [
          { q: E('B = ?'), ch: ['6 ft²', ['5 ft²', 'Area multiplies: 3 × 2.', 'What is 3 × 2?']], ln: 'B = 3 × 2 = 6' },
          { q: E('V = B × h = ?'), ch: ['24 ft³', ['10 ft³', 'Multiply by 4.', 'What is 6 × 4?'], ['24 ft²', 'Volume uses cubic units.', 'Which units?']], ln: '6 × 4 = 24 ft³' },
          { q: E('How many cubic inches is 1 cubic foot? (12 in on each side)'), ch: ['1,728', ['12', 'A cube has 3 dimensions: 12 × 12 × 12.', 'What is 12 × 12?'], ['144', 'That is a square foot. Multiply by 12 again.', 'What is 144 × 12?']], ln: '12 × 12 × 12 = 1,728' }] },
        checks: [
          { id: 'R4c1', std: 'NC.5.MD.5', q: E('V = 120 cm³, B = 20 cm². h = ?'), ans: 6, miss: [[100, 'Divide: 120 ÷ 20.', 'Is it − or ÷?']], hint: '120 ÷ 20' },
          { id: 'R4c2', std: 'NC.5.MD.1', q: E('<b>5 yd = ? in</b>'), ans: 180, miss: [[15, 'That is feet. Now × 12.', 'How many inches in 15 ft?']], hint: E('5 × 3 × 12') },
          { id: 'R4c3', std: 'NC.5.G.1', q: E('Which point is on the x-axis?'), ch: ['(7, 0)', ['(0, 7)', 'That is on the y-axis.', 'On the x-axis, how high are you?'], ['(7, 7)', 'That is not on an axis.', 'What is y on the x-axis?']], hint: E('y = 0') }],
        can: E('solve volume, conversion and graphing problems.'),
        recap: [E('V = B × h'), E('Big → small: ×'), E('(across, up)')] }
    ],
    practice: [
      { id: 'R8p1', std: 'NC.5.NF.1', q: E('<b>1 2/3 + 2 1/6</b> = ?'), ch: ['3 5/6', ['3 3/9', 'Sixths: 4/6 + 1/6.', 'What is 4 + 1?'], ['4 5/6', '1 + 2 = 3 wholes.', 'How many wholes?']], hint: '4/6 + 1/6' },
      { id: 'R8p2', std: 'NC.5.NF.7', q: E('<b>1/4 ÷ 3</b> = ?'), ch: ['1/12', ['3/4', 'Sharing makes it smaller.', 'What is 4 × 3?'], ['12', 'The answer is a small piece.', 'Is it less than 1/4?']], hint: '1/(4 × 3)' },
      { id: 'R8p3', std: 'NC.5.NBT.5', q: E('<b>415 × 36</b> = ?'), ans: 14940, miss: [[3735, 'Add both rows: 2,490 + 12,450.', 'Did you add 415 × 30?']], hint: '2,490 + 12,450' },
      { id: 'R8p4', std: 'NC.5.NBT.6', q: E('<b>1,560 ÷ 24</b> = ?'), ans: 65, miss: [[60, '24 × 60 = 1,440. 120 is left.', 'How many 24s in 120?']], hint: E('24 × 60 = 1,440; 120 left') },
      { id: 'R8p5', std: 'NC.5.NBT.7', q: E('<b>4.5 × 0.6</b> = ?'), ans: 2.7, miss: [[27, 'Two decimal places: 2.70.', 'Estimate: 4.5 × 0.6 is less than 4.5.']], hint: E('45 × 6 = 270 → 2.70') },
      { id: 'R8p6', std: 'NC.5.NBT.3', q: E('Which is greatest?'), ch: ['2.4', ['2.39', 'Compare tenths: 4 > 3.', 'Write each one with the same number of places.'], ['2.099', 'Compare tenths: 4 > 0.', 'Which has the most tenths?']], hint: E('Compare tenths.') },
      { id: 'R8p7', std: 'NC.5.MD.5', q: E('Two boxes: 5 × 2 × 2 and 3 × 3 × 2. Total volume?'), ans: 38, miss: [[20, 'Add the second box: 18.', 'What is 3 × 3 × 2?']], hint: '20 + 18' },
      { id: 'R8p8', std: 'NC.5.MD.1', q: E('<b>2.5 L = ? mL</b>'), ans: 2500, miss: [[250, 'Milli = 1,000: move 3 places.', 'How many mL in 1 L?']], hint: '2.5 × 1,000' }
    ]
  });
})();
