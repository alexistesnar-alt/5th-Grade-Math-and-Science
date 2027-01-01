/* Skill Builders · Math Unit 4 · Multi-Digit Multiplication and Division (NC.5.NBT.5, NC.5.NBT.6) · © 2026 Alexis Tesnar */
(function () {
  var E = SB.E, A5 = SB.A5, M = 'NC.5.NBT.5', DV = 'NC.5.NBT.6';
  SB.unit({
    n: 'math-u4', label: 'Math Unit 4', title: E('Multiplication and Division'), std: 'NC.5.NBT.5 · NC.5.NBT.6', std0: M, sendUnit: 'Math 4',
    lessons: [
      { id: 'M4a', from: [1, 2, 3], prac: ['M4p1', 'M4p2'], title: E('Partial products'), std: M, anim: A5.areaModel(34, 26),
        hook: 'Big multiplication feels hard. Let’s break it into small, easy pieces!',
        big: E('Break each number into <b>place-value parts</b>. Multiply <b>every part by every part</b>. Then <b>add</b> all the partial products.'),
        words: [[E('Partial product'), E('the answer to one small multiplication, like 30 × 20 = 600')], [E('Place value'), E('what a digit is worth: in 34, the 3 is worth 30')]],
        watch: E('Do not forget the zeros. 30 × 20 is <b>600</b>, not 60.'),
        walk: { prob: E('Find 23 × 14 with partial products.'), steps: [
          { q: E('Break the numbers apart. Which is right?'), ch: ['23 = 20 + 3 and 14 = 10 + 4', ['23 = 2 + 3 and 14 = 1 + 4', 'The 2 in 23 is in the tens place. It is worth 20.', 'What is the 2 in 23 really worth?'], ['23 = 20 + 30', '20 + 30 = 50, not 23.', 'What are the tens and the ones in 23?']], ln: '23 = 20 + 3,  14 = 10 + 4' },
          { q: E('What are the four partial products?'), ch: ['200, 30, 80, 12', ['20, 3, 8, 12', 'Keep the zeros: 20 × 10 = 200.', 'What is 20 × 10?'], ['200, 12', 'There are FOUR parts: tens×tens, ones×tens, tens×ones, ones×ones.', 'How many boxes does the area model have?']], ln: '20×10 = 200, 3×10 = 30, 20×4 = 80, 3×4 = 12' },
          { q: E('Add them. What is 23 × 14?'), ch: ['322', ['312', 'Check the adding: 200 + 30 + 80 + 12.', 'What is 200 + 30 + 80?'], ['212', 'You left out the 80 + 30 part.', 'Did you add all four parts?']], ln: '200 + 30 + 80 + 12 = 322' }] },
        checks: [
          { id: 'M4c1', std: M, q: E('What is 40 × 30?'), ans: 1200, miss: [[120, 'You dropped a zero. 4 × 3 = 12, then add BOTH zeros.', 'How many zeros are in 40 and 30 together?'], [70, 'That is 40 + 30. We need to multiply.', 'Is the sign + or ×?']], hint: E('4 × 3 = 12. Then add the zeros from 40 and 30.') },
          { id: 'M4c2', std: M, q: E('Which partial products do you add for <b>32 × 15</b>?'), ch: ['300 + 20 + 150 + 10', ['30 + 2 + 10 + 5', 'Those are the parts of the numbers. Multiply each pair.', 'What is 30 × 10?'], ['300 + 10', 'There are four parts, not two.', 'How many boxes are in the area model?']], hint: E('Multiply 30 and 2 by 10 and by 5.') },
          { id: 'M4c3', std: M, q: E('What is <b>26 × 13</b>?'), ans: 338, miss: [[328, 'Check your adding: 200 + 60 + 60 + 18.', 'What is 60 + 18?'], [218, 'You left out a part. There are four.', 'Did you include 20 × 3 = 60?']], hint: E('200 + 60 + 60 + 18') }],
        can: E('multiply two-digit numbers with partial products.'),
        recap: [E('Break each number into tens and ones'), E('Multiply every part by every part'), E('Add the partial products')] },

      { id: 'M4b', from: [4, 5, 6, 7], prac: ['M4p3', 'M4p4'], title: E('The standard algorithm'), std: M,
        anim: A5.steps('Standard algorithm: 47 × 6', [
          { t: '   47', cap: E('Write the numbers in columns: <b>47 × 6</b>.') },
          { t: ' ×  6', cap: E('Multiply the ones first.') },
          { t: '6 × 7 = 42 → write 2, carry 4', cap: E('6 × 7 = 42. Write the <b>2</b>. Carry the <b>4</b> tens.') },
          { t: '6 × 4 = 24, + 4 = 28', cap: E('6 × 4 tens = 24 tens. Add the 4 you carried: <b>28</b>.') },
          { t: '47 × 6 = 282', cap: E('So <b>47 × 6 = 282</b>.') }]),
        hook: 'The standard algorithm is partial products, written in a short way. Let’s try it!',
        big: E('Multiply from the <b>ones</b> to the left. When a product is 10 or more, <b>write the ones digit</b> and <b>carry</b> the tens. For a 2-digit bottom number, make <b>two rows</b> and add them. The second row starts with a <b>0</b>.'),
        words: [[E('Carry (regroup)'), E('move the extra tens to the next column')], [E('Product'), E('the answer to a multiplication')]],
        watch: E('Add the carried number <b>after</b> you multiply, not before.'),
        walk: { prob: E('Find 53 × 24.'), steps: [
          { q: E('First row: 53 × 4 = ?'), ch: ['212', ['202', '4 × 3 = 12: write 2, carry 1. Then 4 × 5 = 20, plus 1 = 21.', 'Did you add the 1 you carried?'], ['2012', '20 is 20 tens. Carry instead of writing 20 and 12 side by side.', 'What do you do with the 1 ten from 12?']], ln: '53 × 4 = 212' },
          { q: E('Second row: 53 × 20 = ?'), ch: ['1,060', ['106', 'The 2 in 24 means 20. Put a 0 first.', 'What is the 2 in 24 worth?'], ['1,600', '53 × 2 = 106. Then what is 10 times that?', 'What is 53 × 2?']], ln: '53 × 20 = 1,060' },
          { q: E('Add the rows: 212 + 1,060 = ?'), ch: ['1,272', ['1,262', 'Add carefully: 2 + 0 = 2, 1 + 6 = 7, 2 + 0 = 2, 0 + 1 = 1.', 'What is 1 + 6 in the tens column?'], ['318', 'Line up the place values before you add.', 'Is 1,060 lined up under 212 by place?']], ln: '212 + 1,060 = 1,272' }] },
        checks: [
          { id: 'M4c4', std: M, q: E('What is <b>38 × 7</b>?'), ans: 266, miss: [[216, 'You forgot to add the 5 you carried: 7 × 3 = 21, plus 5 = 26.', 'What did you carry from 7 × 8?'], [2156, 'Carry the tens instead of writing 21 and 56 side by side.', 'What is 7 × 8? Write the ones, carry the tens.']], hint: E('7 × 8 = 56: write 6, carry 5. Then 7 × 3 + 5.') },
          { id: 'M4c5', std: M, q: E('In <b>64 × 35</b>, the second row is 64 × 30. What is it?'), ans: 1920, miss: [[192, 'The 3 in 35 means 30, so the row ends in 0.', 'What is the 3 in 35 worth?']], hint: E('64 × 3 = 192, then put a 0 at the end.') },
          { id: 'M4c6', std: M, q: E('What is <b>64 × 35</b>?'), ans: 2240, miss: [[2120, 'Check 64 × 5: it is 320.', 'What is 64 × 5?'], [512, 'Add BOTH rows: 320 + 1,920.', 'Did you add the second row?']], hint: E('320 + 1,920') }],
        can: E('multiply multi-digit numbers with the standard algorithm.'),
        recap: [E('Multiply the ones digit first'), E('Write the ones, carry the tens'), E('Second row starts with 0, then add the rows')] },

      { id: 'M4c', from: [8, 9, 10], prac: ['M4p5', 'M4p6'], title: E('Dividing with partial quotients'), std: DV,
        anim: A5.steps('Partial quotients: 672 ÷ 6', [
          { t: '672 ÷ 6', cap: E('How many groups of 6 are in 672?') },
          { t: '6 × 100 = 600 → 672 − 600 = 72', cap: E('Take out an easy chunk: <b>100 groups</b> of 6 = 600. 72 is left.') },
          { t: '6 × 12 = 72 → 72 − 72 = 0', cap: E('Then <b>12 groups</b> of 6 = 72. Nothing is left.') },
          { t: '100 + 12 = 112', cap: E('Add the groups: <b>672 ÷ 6 = 112</b>.') }]),
        hook: 'Division asks how many groups. Take out big, easy chunks until nothing is left!',
        big: E('Division asks <b>how many groups</b>. Subtract <b>easy chunks</b> of the divisor (10 groups, 100 groups, ...). Keep going until what is left is smaller than the divisor. <b>Add up all the groups</b>.'),
        words: [[E('Dividend'), E('the number being shared: in 672 ÷ 6, it is 672')], [E('Divisor'), E('the size of each group: 6')], [E('Quotient'), E('the answer: 112')]],
        watch: E('Add the <b>groups</b> (100 + 12), not the amounts you subtracted.'),
        walk: { prob: E('Find 276 ÷ 12.'), steps: [
          { q: E('Take out 10 groups of 12. Put a 0 on the end of 12. How much is that?'), ch: ['120', ['22', 'That is 10 + 12. We need 10 × 12.', 'Put a 0 on the end of 12.'], ['1,200', 'That is 100 groups. We need 10 groups.', 'Put only one 0 on the end of 12.']], ln: '12 × 10 = 120, 276 − 120 = 156' },
          { q: E('156 is left. Take out 10 more groups of 12. How much is left now?'), ch: ['36', ['146', 'You took away 10. We need to take away 10 groups of 12.', 'What is 156 − 120?'], ['120', 'That is how much you take out. How much is left?', 'What is 156 − 120?']], ln: '156 − 120 = 36' },
          { q: E('36 is left. That is not enough for 10 groups. How many 12s are in 36?'), ch: ['3', ['30', '30 groups of 12 would be 360.', 'What is 12 × 3?'], ['4', '12 × 4 = 48, which is more than 36.', 'What is 12 × 3?']], ln: '12 × 3 = 36, 36 − 36 = 0' },
          { q: E('So 276 ÷ 12 = ?'), ch: ['23', ['240', 'That is how much you took away. Add the GROUPS.', 'Add the groups: 10 + 10 + 3.'], ['13', 'You took out 10 groups two times.', 'Add the groups: 10 + 10 + 3.']], ln: '10 + 10 + 3 = 23' }] },
        checks: [
          { id: 'M4c7', std: DV, q: E('What is <b>480 ÷ 4</b>?'), ans: 120, miss: [[12, 'Check: 4 × 12 = 48, not 480.', 'What is 4 × 100?'], [1920, 'That is 480 × 4. We need to divide.', 'Is the sign × or ÷?']], hint: E('4 × 100 = 400, and 4 × 20 = 80.') },
          { id: 'M4c8', std: DV, q: E('What is <b>756 ÷ 7</b>?'), ans: 108, miss: [[18, 'Check: 7 × 18 = 126, not 756.', 'Take out 100 groups first: what is 7 × 100?'], [180, 'Check: 7 × 180 = 1,260. Too big.', 'After 700, how much is left?']], hint: E('7 × 100 = 700. 56 is left. 7 × 8 = 56.') },
          { id: 'M4c9', std: DV, q: E('What is <b>480 ÷ 20</b>?'), ans: 24, miss: [[14, 'Check: 20 × 14 = 280. More is left.', 'Did you take out 10 groups two times?'], [240, 'That is 10 times too big.', 'How many groups of 20 did you take out?']], hint: E('10 groups of 20 is 200. Take that out two times. 80 is left. How many 20s are in 80?') }],
        can: E('divide with partial quotients.'),
        recap: [E('Take out easy chunks of the divisor'), E('Subtract until less than the divisor is left'), E('Add the groups')] },

      { id: 'M4d', from: [11, 12, 13, 14, 15, 16, 17], prac: ['M4p7', 'M4p8'], title: E('Remainders and checking'), std: DV, anim: A5.share(3, 4),
        hook: 'Sometimes things do not share evenly. What do we do with the leftovers?',
        big: E('When groups do not come out even, the <b>remainder</b> is what is left over. Check a division with multiplication: <b>quotient × divisor + remainder = dividend</b>. In a word problem, decide what the remainder <b>means</b>.'),
        words: [[E('Remainder'), E('what is left over after making equal groups')]],
        watch: E('The remainder must be <b>smaller</b> than the divisor. If it is not, make another group.'),
        walk: { prob: E('130 students ride buses. Each bus holds 40. How many buses are needed?'), steps: [
          { q: E('130 ÷ 40 = ?'), ch: ['3 R 10', ['3', '40 × 3 = 120. 10 students are still left.', 'What is 130 − 120?'], ['4 R 10', '40 × 4 = 160, which is more than 130.', 'What is 40 × 4?']], ln: '40 × 3 = 120, 130 − 120 = 10 → 3 R 10' },
          { q: E('What does the remainder 10 mean?'), ch: [E('10 students still need a seat'), [E('10 extra buses are needed'), 'The 10 is students, not buses.', 'What did we divide: students or buses?'], [E('10 can be ignored'), 'Those 10 students cannot stay behind!', 'Where will the 10 students ride?']], ln: '10 students are left' },
          { q: E('How many buses are needed?'), ch: ['4', ['3', '3 buses carry only 120 students.', 'Where do the other 10 ride?'], ['3 R 10', 'A bus count must be a whole number.', 'Do we need one more bus?']], ln: 'Round up: 4 buses' }] },
        checks: [
          { id: 'M4c10', std: DV, q: E('<b>59 ÷ 6</b> = 9 R ?'), ans: 5, miss: [[6, 'The remainder cannot be 6: that would make another group.', 'What is 6 × 9?']], hint: E('6 × 9 = 54. 59 − 54 = ?') },
          { id: 'M4c11', std: DV, q: E('Which checks <b>59 ÷ 6 = 9 R 5</b>?'), ch: ['9 × 6 + 5 = 59', ['9 × 5 + 6 = 59', 'Multiply the quotient by the DIVISOR (6), then add the remainder.', 'Which number is the divisor?'], ['59 × 6 = 354', 'To check division, multiply the quotient, not the dividend.', 'What is 9 × 6?']], hint: E('quotient × divisor + remainder') },
          { id: 'M4c12', std: DV, q: E('50 cookies go in boxes of 8. How many <b>full</b> boxes?'), ans: 6, miss: [[7, 'The 7th box would only have 2 cookies. It is not full.', 'What is 8 × 7? Is that too many?']], hint: E('Count by 8s. Stop before you pass 50.') }],
        can: E('find remainders, check division, and decide what a remainder means.'),
        recap: [E('Divide; the leftover is the remainder'), E('Check: quotient × divisor + remainder'), E('Decide: round up, drop it, or share it')] }
    ],
    practice: [
      { id: 'M4p1', std: M, q: E('What is <b>50 × 60</b>?'), ans: 3000, miss: [[300, '5 × 6 = 30, then add BOTH zeros: 3,000.', 'How many zeros in all?']], hint: E('5 × 6, then the zeros') },
      { id: 'M4p2', std: M, q: E('Use partial products: <b>45 × 12</b>'), ans: 540, miss: [[440, 'Check: 400 + 80 + 50 + 10.', 'What is 5 × 10?']], hint: '400 + 80 + 50 + 10' },
      { id: 'M4p3', std: M, q: E('Standard algorithm: <b>59 × 8</b>'), ans: 472, miss: [[402, 'Add the 7 you carried: 8 × 5 = 40, + 7 = 47.', 'What did you carry from 8 × 9?']], hint: E('8 × 9 = 72: write 2, carry 7.') },
      { id: 'M4p4', std: M, q: E('Standard algorithm: <b>126 × 32</b>'), ans: 4032, miss: [[630, 'Add BOTH rows: 252 + 3,780.', 'Did you add the second row?'], [3906, 'Check 126 × 30 = 3,780.', 'What is 126 × 3?']], hint: '252 + 3,780' },
      { id: 'M4p5', std: DV, q: E('<b>936 ÷ 9</b> = ?'), ans: 104, miss: [[14, 'Check: 9 × 14 = 126.', 'Take out 100 groups of 9 first.']], hint: E('9 × 100 = 900; 36 is left.') },
      { id: 'M4p6', std: DV, q: E('<b>750 ÷ 30</b> = ?'), ans: 25, miss: [[15, 'Check: 30 × 15 = 450. 300 more is left.', 'Did you take out 10 groups two times?']], hint: E('10 groups of 30 is 300. Take that out two times. 150 is left. How many 30s are in 150?') },
      { id: 'M4p7', std: DV, q: E('<b>85 ÷ 4</b> = 21 R ?'), ans: 1, miss: [[5, 'Subtract 4 × 21 from 85.', 'What is 4 × 21?']], hint: '4 × 21 = 84' },
      { id: 'M4p8', std: DV, q: E('100 juice boxes, 6 in a pack. How many packs are needed to hold them all?'), ans: 17, miss: [[16, '16 packs hold 96. 4 juice boxes still need a pack.', 'Where do the last 4 go?']], hint: E('100 ÷ 6 = 16 R 4. Round up.') }
    ]
  });
})();
