/* Skill Builders · Math Unit 2 · Fractions as Division and Multiplying Fractions (NC.5.NF.3, NC.5.NF.4) · © 2026 Alexis Tesnar */
(function () {
  var E = SB.E, A5 = SB.A5, N3 = 'NC.5.NF.3', N4 = 'NC.5.NF.4';
  SB.unit({
    n: 'math-u2', label: 'Math Unit 2', title: E('Fractions as Division and Multiplying Fractions'), std: 'NC.5.NF.3 · NC.5.NF.4', std0: N3, sendUnit: 'Math 2',
    lessons: [
      { id: 'F1', from: [1, 2, 3, 4, 5, 6, 7, 8, 13], prac: ['F2p1', 'F2p2'], title: E('A fraction is division'), std: N3, anim: A5.share(3, 4),
        hook: 'Three sandwiches, four friends. How much does each friend get? A fraction tells us!',
        big: E('<b>a ÷ b = a/b</b>. Sharing <b>a</b> things equally among <b>b</b> people gives each person <b>a/b</b>. The top number is what is shared. The bottom number is how many share.'),
        words: [[E('Numerator'), E('top number: what is being shared')], [E('Denominator'), E('bottom number: how many equal shares')], [E('Mixed number'), E('a whole number and a fraction, like 1 1/2')]],
        watch: E('5 ÷ 2 is 5/2 = 2 1/2, not 2/5. The number being shared goes on <b>top</b>.'),
        walk: { prob: E('7 pizzas are shared equally by 3 friends. How much pizza does each get?'), steps: [
          { q: E('Which division matches?'), ch: ['7 ÷ 3', ['3 ÷ 7', 'The pizzas (7) are being shared.', 'What is being shared?']], ln: '7 ÷ 3' },
          { q: E('Write it as a fraction.'), ch: ['7/3', ['3/7', 'Each friend gets MORE than one pizza, and 3/7 is less than 1.', 'Does each friend get more or less than 1 pizza?']], ln: '7 ÷ 3 = 7/3' },
          { q: E('As a mixed number?'), ch: ['2 1/3', ['2 1/7', '7 ÷ 3 = 2 with 1 left over, and the 1 is shared by 3.', 'What is left over, and how many share it?'], ['3 1/3', '3 × 3 = 9, more than 7.', 'How many whole 3s fit in 7?']], ln: '2 1/3 pizzas each' }] },
        checks: [
          { id: 'F1c1', std: N3, q: E('Write <b>5 ÷ 8</b> as a fraction.'), ch: ['5/8', ['8/5', 'The first number goes on top.', 'What is being shared?']], hint: E('a ÷ b = a/b') },
          { id: 'F1c2', std: N3, q: E('4 friends share 3 granola bars equally. How much does each get?'), ch: ['3/4 bar', ['4/3 bar', '3 bars for 4 people: each gets less than 1.', 'What is 3 ÷ 4?'], ['1 bar', 'There are fewer bars than people.', 'Can everyone get a whole bar?']], hint: E('3 ÷ 4') },
          { id: 'F1c3', std: N3, q: E('11 ÷ 4 is between which two whole numbers?'), ch: [E('2 and 3'), [E('3 and 4'), '4 × 3 = 12, which is more than 11.', 'What is 4 × 2? 4 × 3?'], [E('11 and 12'), 'Dividing by 4 makes it much smaller.', 'How many 4s fit in 11?']], hint: E('11/4 = 2 3/4') }],
        can: E('see a fraction as division and solve sharing problems.'),
        recap: [E('What is shared goes on top'), E('How many share goes on the bottom'), E('Change to a mixed number if it is more than 1')] },

      { id: 'F2', from: [9, 10, 11, 12], prac: ['F2p3', 'F2p4'], title: E('A fraction of a whole number'), std: N4,
        anim: A5.steps('2/3 of 12', [
          { t: '● ● ● ● ● ● ● ● ● ● ● ●', cap: E('Find <b>2/3 of 12</b> stickers.') },
          { t: '●●●●  |  ●●●●  |  ●●●●', cap: E('The 3 means: make <b>3 equal groups</b>. 12 ÷ 3 = 4 in each.') },
          { t: '●●●●  |  ●●●●', cap: E('The 2 means: take <b>2 of the groups</b>.') },
          { t: '2/3 × 12 = 8', cap: E('2 groups of 4 = <b>8</b>. So 2/3 of 12 is 8.') }]),
        hook: 'What is two-thirds of 12 stickers? Let’s split them into groups!',
        big: E('To find <b>a/b of a number</b>: divide the number into <b>b</b> equal groups, then take <b>a</b> of the groups. It is the same as <b>a/b × n = (a × n) ÷ b</b>.'),
        words: [[E('“of”'), E('in math, “of” means multiply')]],
        watch: E('2/3 of 12 is less than 12. Taking part of something makes it <b>smaller</b>.'),
        walk: { prob: E('Find 3/4 of 20.'), steps: [
          { q: E('Split 20 into 4 equal groups. How many in each?'), ch: ['5', ['4', 'There are 4 groups. Each has 20 ÷ 4.', 'What is 20 ÷ 4?'], ['80', 'That is 20 × 4. We need 4 equal groups.', 'Should you multiply or divide?']], ln: '20 ÷ 4 = 5' },
          { q: E('Take 3 of the groups.'), ch: ['15', ['8', 'That is 5 + 3. Three groups of 5 is 3 × 5.', 'What is 3 × 5?'], ['5', 'That is one group. We need 3.', 'How many groups do we take?']], ln: '3 × 5 = 15' },
          { q: E('Check: 3/4 × 20 = (3 × 20) ÷ 4 = ?'), ch: ['15', ['60', 'Divide 60 by 4.', 'What is 60 ÷ 4?']], ln: '60 ÷ 4 = 15 ✓' }] },
        checks: [
          { id: 'F2c1', std: N4, q: E('What is <b>1/5 of 30</b>?'), ans: 6, miss: [[150, 'That is 30 × 5. Find ONE of 5 equal groups.', 'What is 30 ÷ 5?']], hint: '30 ÷ 5' },
          { id: 'F2c2', std: N4, q: E('What is <b>2/3 × 9</b>?'), ans: 6, miss: [[3, 'That is one third. Take TWO thirds.', 'What is 2 × 3?'], [18, 'That is 2 × 9. Still divide by 3.', 'What is 18 ÷ 3?']], hint: E('9 ÷ 3 = 3, then × 2') },
          { id: 'F2c3', std: N4, q: E('A class has 24 students. 5/6 ride the bus. How many ride the bus?'), ans: 20, miss: [[4, 'That is 1/6. We need 5/6.', 'What is 4 × 5?']], hint: E('24 ÷ 6 = 4, 4 × 5') }],
        can: E('find a fraction of a whole number.'),
        recap: [E('Divide by the denominator (equal groups)'), E('Multiply by the numerator (groups you take)'), E('Check: the answer is smaller than the whole')] },

      { id: 'F3', from: [14, 15, 16], prac: ['F2p5', 'F2p6'], title: E('A fraction of a fraction'), std: N4, anim: A5.fracGrid(2, 3, 1, 2),
        hook: 'Half of two-thirds of a pan of brownies. How much is that? Let’s draw it!',
        big: E('To multiply fractions, <b>multiply the numerators</b> and <b>multiply the denominators</b>: a/b × c/d = (a × c)/(b × d). The area model shows why: the overlap is the answer.'),
        words: [[E('Area model'), E('a square cut both ways to show a product')], [E('Simplest form'), E('divide top and bottom by the same number')]],
        watch: E('Do <b>not</b> find a common denominator to multiply. Just multiply straight across.'),
        walk: { prob: E('Find 3/4 × 2/5.'), steps: [
          { q: E('Multiply the numerators:'), ch: ['3 × 2 = 6', ['3 + 2 = 5', 'Multiply, do not add.', 'What is 3 × 2?']], ln: 'top: 6' },
          { q: E('Multiply the denominators:'), ch: ['4 × 5 = 20', ['20 and then add', 'There is no adding here. Just multiply.', 'What is 4 × 5?'], ['4 + 5 = 9', 'Multiply the denominators too.', 'What is 4 × 5?']], ln: 'bottom: 20' },
          { q: E('Simplify 6/20.'), ch: ['3/10', ['6/20', 'Both 6 and 20 can be divided by 2.', 'What is 6 ÷ 2 and 20 ÷ 2?'], ['1/3', 'Divide top and bottom by the SAME number.', 'What is 20 ÷ 2?']], ln: '6/20 = 3/10' }] },
        checks: [
          { id: 'F3c1', std: N4, q: E('<b>1/2 × 1/3</b> = ?'), ch: ['1/6', ['2/5', 'Do not add. Multiply across.', 'What is 2 × 3?'], ['1/5', 'Multiply the bottoms: 2 × 3.', 'What is 2 × 3?']], hint: E('1 × 1 over 2 × 3') },
          { id: 'F3c2', std: N4, q: E('<b>2/3 × 4/5</b> = ?'), ch: ['8/15', ['6/8', 'Multiply, do not add.', 'What is 2 × 4? 3 × 5?'], ['8/8', 'Multiply the bottoms: 3 × 5.', 'What is 3 × 5?']], hint: E('(2 × 4)/(3 × 5)') },
          { id: 'F3c3', std: N4, q: E('Half of a pan is left. You eat 1/4 of what is left. What part of the whole pan did you eat?'), ch: ['1/8', ['1/6', 'Multiply 1/4 × 1/2: the bottoms make 8.', 'What is 4 × 2?'], ['3/4', 'You ate a part OF a half, so it is less than a half.', 'What is 1/4 of 1/2?']], hint: E('1/4 × 1/2') }],
        can: E('multiply a fraction by a fraction.'),
        recap: [E('Multiply the tops'), E('Multiply the bottoms'), E('Simplify if you can')] },

      { id: 'F4', from: [17, 18, 19, 20], prac: ['F2p7', 'F2p8'], title: E('Area with fraction sides'), std: N4, anim: A5.fracGrid(3, 4, 2, 3),
        hook: 'A garden is 3/4 of a meter by 2/3 of a meter. What is its area?',
        big: E('Area of a rectangle = <b>length × width</b>, even when the sides are fractions. With mixed numbers, change them to <b>improper fractions</b> first, or use partial products.'),
        words: [[E('Improper fraction'), E('top is bigger than the bottom, like 5/2')], [E('Square units'), E('units for area')]],
        watch: E('Area uses <b>square</b> units: m², ft², in².'),
        walk: { prob: E('A rug is 2 1/2 ft by 3 ft. What is its area?'), steps: [
          { q: E('Change 2 1/2 to an improper fraction.'), ch: ['5/2', ['3/2', '2 wholes = 4 halves, plus 1 half = 5 halves.', 'How many halves are in 2 wholes?'], ['2/5', 'The bottom stays 2 (halves).', 'What size are the pieces?']], ln: '2 1/2 = 5/2' },
          { q: E('Multiply 5/2 × 3.'), ch: ['15/2', ['15/6', 'Only multiply the top by 3. 3 = 3/1.', 'What is 2 × 1?'], ['8/2', 'Multiply, do not add.', 'What is 5 × 3?']], ln: '5/2 × 3/1 = 15/2' },
          { q: E('As a mixed number:'), ch: ['7 1/2 ft²', ['7 ft²', '15 ÷ 2 = 7 with 1 half left.', 'What is left over?'], ['6 1/2 ft²', 'Check: 2 × 7 = 14, 15 − 14 = 1.', 'How many 2s in 15?']], ln: '15/2 = 7 1/2 ft²' }] },
        checks: [
          { id: 'F4c1', std: N4, q: E('A tile is 1/2 ft by 3/4 ft. Area?'), ch: ['3/8 ft²', ['4/6 ft²', 'Multiply, do not add.', 'What is 1 × 3? 2 × 4?'], ['3/6 ft²', 'Multiply the bottoms: 2 × 4 = 8.', 'What is 2 × 4?']], hint: '1/2 × 3/4' },
          { id: 'F4c2', std: N4, q: E('What is <b>1 1/2 × 4</b>?'), ans: 6, miss: [[4.5, 'Multiply the 1/2 by 4 too: 1 × 4 + 1/2 × 4.', 'What is 1/2 × 4?']], hint: E('4 + 2') },
          { id: 'F4c3', std: N4, q: E('A poster is 2/3 m by 3/5 m. Area?'), ch: ['2/5 m²', ['5/8 m²', 'Multiply across: 6/15, then simplify.', 'What is 6/15 in simplest form?'], ['6/8 m²', 'Multiply the bottoms: 3 × 5.', 'What is 3 × 5?']], hint: E('6/15 = 2/5') }],
        can: E('find the area of a rectangle with fraction sides.'),
        recap: [E('Area = length × width'), E('Mixed numbers → improper fractions'), E('Multiply, simplify, write square units')] }
    ],
    practice: [
      { id: 'F2p1', std: N3, q: E('<b>9 ÷ 4</b> as a mixed number:'), ch: ['2 1/4', ['4 1/9', '9 ÷ 4 = 2 with 1 left, shared by 4.', 'How many 4s in 9?'], ['2 1/9', 'The leftover 1 is shared by 4.', 'What is the bottom number?']], hint: '9/4' },
      { id: 'F2p2', std: N3, q: E('5 people share 2 pies. How much does each person get?'), ch: ['2/5 pie', ['5/2 pie', '2 pies for 5 people: less than 1 each.', 'What is 2 ÷ 5?'], ['3 pies', 'There are fewer pies than people.', 'Is each share more or less than 1?']], hint: '2 ÷ 5' },
      { id: 'F2p3', std: N4, q: E('<b>3/8 of 16</b> = ?'), ans: 6, miss: [[2, 'That is 1/8. Take 3 groups.', 'What is 2 × 3?']], hint: E('16 ÷ 8 = 2, × 3') },
      { id: 'F2p4', std: N4, q: E('<b>4 × 2/3</b> = ?'), ch: ['8/3', ['8/12', 'Only the top is multiplied by 4.', '4 = 4/1. What is 3 × 1?'], ['6/3', 'Multiply, do not add.', 'What is 4 × 2?']], hint: E('(4 × 2)/3') },
      { id: 'F2p5', std: N4, q: E('<b>3/5 × 1/2</b> = ?'), ch: ['3/10', ['4/7', 'Multiply, do not add.', 'What is 3 × 1? 5 × 2?'], ['3/7', 'Multiply the bottoms.', 'What is 5 × 2?']], hint: '(3 × 1)/(5 × 2)' },
      { id: 'F2p6', std: N4, q: E('<b>5/6 × 3/4</b> in simplest form:'), ch: ['5/8', ['15/24', 'Simplify: divide top and bottom by 3.', 'What is 15 ÷ 3 and 24 ÷ 3?'], ['8/10', 'Multiply, do not add.', 'What is 5 × 3?']], hint: E('15/24 ÷ 3/3') },
      { id: 'F2p7', std: N4, q: E('A rectangle is 1/3 yd by 6 yd. Area in square yards?'), ans: 2, miss: [[18, 'That is 3 × 6. Take 1/3 of 6.', 'What is 6 ÷ 3?']], hint: '6 ÷ 3' },
      { id: 'F2p8', std: N4, q: E('A table is 1 1/2 m by 2 m. Area in square meters?'), ans: 3, miss: [[2.5, 'Multiply both parts by 2: 1 × 2 + 1/2 × 2.', 'What is 1/2 × 2?']], hint: '2 + 1' }
    ]
  });
})();
