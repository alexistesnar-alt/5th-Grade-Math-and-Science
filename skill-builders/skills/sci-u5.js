/* Skill Builders · Science Unit 5 · Changes in Matter (NC PS.5.1.1, PS.5.1.2) · © 2026 Alexis Tesnar */
(function () {
  var E = SB.E, A5 = SB.A5, M2 = 'PS.5.1.1', M3 = 'PS.5.1.2';
  SB.unit({
    n: 'sci-u5', label: 'Science Unit 5', title: E('Changes in Matter'), std: 'PS.5.1.1 · PS.5.1.2', std0: M3, sendUnit: 'Science 5',
    lessons: [
      { id: 'X1', from: [1, 2], prac: ['X5p1', 'X5p2'], title: E('Qualitative and quantitative data'), std: M3,
        anim: A5.sort2('Two kinds of data', 'Qualitative (words)', 'Quantitative (numbers)', [
          { side: 0, e: '🟢', t: 'The statue is green.', cap: E('Color is described with words: <b>qualitative</b>.') },
          { side: 1, e: '📏', t: 'It is 46 m tall.', cap: E('A measurement with a number: <b>quantitative</b>.') },
          { side: 0, e: '✋', t: 'The metal feels rough.', cap: E('Texture: <b>qualitative</b>.') },
          { side: 1, e: '⚖️', t: 'Mass: 25 g', cap: E('Mass in grams: <b>quantitative</b>.') }]),
        hook: 'Why is the Statue of Liberty green? To solve it, we need good data!',
        big: E('<b>Qualitative</b> data describe <b>qualities</b> with words (color, smell, texture). <b>Quantitative</b> data use <b>numbers</b> and units (mass, temperature, length). Scientists collect both to describe matter and its changes.'),
        words: [[E('Qualitative'), E('described with words')], [E('Quantitative'), E('measured with numbers')], [E('Property'), E('a feature of matter: color, mass, hardness')]],
        watch: E('Quantity = number. If there is a number with a unit, it is quantitative.'),
        walk: { prob: E('Describe a penny with both kinds of data.'), steps: [
          { q: E('Which is qualitative?'), ch: [E('It is shiny and copper-colored.'), [E('It has a mass of 2.5 g.'), 'That has a number.', 'Which uses only words?']], ln: 'Qualitative: shiny, copper' },
          { q: E('Which is quantitative?'), ch: [E('It is 19 mm across.'), [E('It is round.'), 'Round is a word description.', 'Which has a number and unit?']], ln: 'Quantitative: 19 mm' },
          { q: E('Which tool gives quantitative data about mass?'), ch: [E('a balance'), [E('your eyes'), 'Eyes give qualitative data.', 'Which tool measures grams?']], ln: 'Balance → grams' }] },
        checks: [
          { id: 'X1c1', std: M3, q: E('“The liquid smells sour.” This is...'), ch: [E('qualitative'), [E('quantitative'), 'No number is used.', 'Is there a number?']], hint: E('Words') },
          { id: 'X1c2', std: M3, q: E('“The water is 22°C.” This is...'), ch: [E('quantitative'), [E('qualitative'), 'It has a number and unit.', 'Is there a number?']], hint: E('Number') },
          { id: 'X1c3', std: M3, q: E('Which tool gives quantitative data?'), ch: [E('a thermometer'), [E('a sketch'), 'A sketch shows qualities.', 'Which gives a number?']], hint: E('Gives a number') }],
        can: E('collect qualitative and quantitative data.'),
        recap: [E('Qualitative: words'), E('Quantitative: numbers + units'), E('Use both')] },

      { id: 'X2', from: [3, 5], prac: ['X5p3', 'X5p4'], title: E('Physical or chemical change?'), std: M3,
        anim: A5.sort2('Kinds of change', 'Physical (same stuff)', 'Chemical (new stuff)', [
          { side: 0, e: '🧊', t: 'ice melting', cap: E('Melting ice is still water: <b>physical</b>.') },
          { side: 1, e: '🔥', t: 'wood burning', cap: E('Burning makes ash and smoke, new substances: <b>chemical</b>.') },
          { side: 0, e: '✂️', t: 'cutting paper', cap: E('Cut paper is still paper: <b>physical</b>.') },
          { side: 1, e: '🍳', t: 'cooking an egg', cap: E('A cooked egg cannot become raw again: <b>chemical</b>.') },
          { side: 1, e: '🟫', t: 'iron rusting', cap: E('Rust is a new substance: <b>chemical</b>.') }]),
        hook: 'Melting ice and burning wood are both changes. But they are very different kinds!',
        big: E('In a <b>physical change</b>, the shape, size or state changes, but it is <b>still the same substance</b> (melting, freezing, cutting, dissolving). In a <b>chemical change</b>, a <b>new substance</b> forms (burning, rusting, cooking, baking).'),
        words: [[E('Physical change'), E('looks different but is the same substance')], [E('Chemical change'), E('a new substance forms')], [E('Dissolve'), E('mix into a liquid until you cannot see it')]],
        watch: E('Dissolving sugar in water is <b>physical</b>: if the water evaporates, the sugar is still there.'),
        walk: { prob: E('Baking a cake: is it physical or chemical?'), steps: [
          { q: E('Can you get the raw eggs and flour back?'), ch: [E('no'), [E('yes'), 'Once baked, they cannot be separated.', 'Can you un-bake a cake?']], ln: 'Cannot undo' },
          { q: E('Is there a new substance?'), ch: [E('yes: cake'), [E('no'), 'Cake is different from batter.', 'Is cake the same as batter?']], ln: 'New substance' },
          { q: E('So it is a...'), ch: [E('chemical change'), [E('physical change'), 'A new substance formed.', 'What makes a change chemical?']], ln: 'Chemical' }] },
        checks: [
          { id: 'X2c1', std: M3, q: E('Which is a chemical change?'), ch: [E('a match burning'), [E('water boiling'), 'Steam is still water.', 'Which makes new substances?'], [E('breaking a glass'), 'Broken glass is still glass.', 'Which makes new substances?']], hint: E('New substance') },
          { id: 'X2c2', std: M3, q: E('Freezing juice into a popsicle is...'), ch: [E('physical'), [E('chemical'), 'It is still juice, just solid.', 'Is it a new substance?']], hint: E('Same substance') },
          { id: 'X2c3', std: M3, q: E('Salt dissolves in water. Then the water evaporates and salt is left. The dissolving was...'), ch: [E('physical'), [E('chemical'), 'The salt came back unchanged.', 'Was a new substance made?']], hint: E('Salt came back') }],
        can: E('tell physical changes from chemical changes.'),
        recap: [E('Physical: same substance'), E('Chemical: new substance'), E('Ask: can I get it back?')] },

      { id: 'X3', from: [4, 6, 7], prac: ['X5p5', 'X5p6'], title: E('Signs of a chemical change'), std: M3,
        anim: A5.chain('Signs of chemical change', [
          { e: '🎨', t: 'Color change', sub: 'copper → green', cap: E('An unexpected <b>color change</b>: copper turns green over time.') },
          { e: '🫧', t: 'Gas / bubbles', sub: 'fizzing', cap: E('<b>Bubbles</b> of a new gas: baking soda + vinegar.') },
          { e: '🔥', t: 'Heat or light', sub: 'burning', cap: E('Giving off <b>heat or light</b>: burning.') },
          { e: '🧱', t: 'Solid forms', sub: 'precipitate', cap: E('A <b>new solid</b> forms when two liquids mix.') },
          { e: '👃', t: 'New smell', sub: 'rotting', cap: E('A <b>new smell</b>: food rotting.') }]),
        hook: 'The Statue of Liberty used to be shiny copper! What happened?',
        big: E('Clues to a <b>chemical change</b>: an unexpected <b>color change</b>, <b>gas</b> (bubbles), <b>heat or light</b>, a new <b>solid</b>, or a new <b>smell</b>. The Statue of Liberty’s copper reacted with air and water to form a green coating called a <b>patina</b>.'),
        words: [[E('Reaction'), E('a chemical change')], [E('Patina'), E('the green coating on old copper')]],
        watch: E('Bubbles in boiling water are <b>not</b> a chemical sign. They are water vapor (physical).'),
        walk: { prob: E('You mix baking soda and vinegar. It fizzes and gets cold. What happened?'), steps: [
          { q: E('Fizzing means...'), ch: [E('a gas was made'), [E('it is boiling'), 'It got cold, not hot.', 'Was it heated?']], ln: 'Gas formed' },
          { q: E('A temperature change is...'), ch: [E('another sign of a chemical change'), [E('not important'), 'Heat given off or taken in is a clue.', 'Did anything heat or cool it?']], ln: 'Temperature change' },
          { q: E('Conclusion:'), ch: [E('a chemical change'), [E('a physical change'), 'New gas formed.', 'Is there a new substance?']], ln: 'Chemical change' }] },
        checks: [
          { id: 'X3c1', std: M3, q: E('Which is a sign of a chemical change?'), ch: [E('a new gas forms'), [E('the shape changes'), 'Shape changes are physical.', 'Which makes something new?'], [E('it melts'), 'Melting is physical.', 'Which makes something new?']], hint: E('Something new') },
          { id: 'X3c2', std: M3, q: E('Why did the Statue of Liberty turn green?'), ch: [E('Copper reacted with air and water'), [E('It was painted green'), 'It was never painted.', 'What did the copper react with?']], hint: E('Patina') },
          { id: 'X3c3', std: M3, q: E('A glow stick gives off light after you bend it. This shows...'), ch: [E('a chemical change'), [E('a physical change only'), 'Giving off light is a chemical clue.', 'What does light tell you?']], hint: E('Light given off') }],
        can: E('identify signs of a chemical change.'),
        recap: [E('Color, gas, heat/light'), E('New solid, new smell'), E('A new substance forms')] },

      { id: 'X4', from: [8, 9, 10, 11, 12, 13], prac: ['X5p7', 'X5p8'], title: E('Mass before and after'), std: M2,
        anim: A5.balance('Mass is conserved', { e: '🧊', t: 'ice: 50 g', cap: E('A cup of ice has a mass of <b>50 g</b>.') }, { e: '💧', t: 'water: 50 g', cap: E('It melts. The water has a mass of <b>50 g</b>.') }, '50 g = 50 g'),
        hook: 'When steel wool burns, it gets HEAVIER. How can that be?',
        big: E('In any change, <b>matter is not created or destroyed</b>: the total mass stays the same. If a <b>gas escapes</b>, the mass seems to go down; if a <b>gas from the air joins</b> (like oxygen when steel wool burns), the mass goes up. In a <b>closed container</b>, the mass stays exactly the same.'),
        words: [[E('Mass'), E('the amount of matter in something (grams)')], [E('Weight'), E('the pull of gravity on mass')], [E('Closed system'), E('nothing can get in or out')]],
        watch: E('Missing mass usually means a <b>gas got away</b>, not that matter vanished.'),
        walk: { prob: E('Steel wool (10 g) burns. Afterward its mass is 10.5 g. Why?'), steps: [
          { q: E('Burning steel wool is a...'), ch: [E('chemical change'), [E('physical change'), 'It forms a new substance (iron oxide).', 'Is a new substance made?']], ln: 'Chemical change' },
          { q: E('Where did the extra 0.5 g come from?'), ch: [E('oxygen from the air joined the iron'), [E('matter was created'), 'Matter cannot be created.', 'What in the air could join?']], ln: 'Oxygen joined' },
          { q: E('In a closed jar, the total mass would...'), ch: [E('stay the same'), [E('go up'), 'The oxygen was already in the jar.', 'Can anything get in?']], ln: 'Mass is conserved' }] },
        checks: [
          { id: 'X4c1', std: M2, q: E('100 g of water freezes. The ice has a mass of...'), ans: 100, miss: [[90, 'Freezing does not change mass.', 'Is any matter lost?']], hint: E('Physical change: same mass') },
          { id: 'X4c2', std: M2, q: E('Baking soda and vinegar fizz in an OPEN cup. The mass after is less because...'), ch: [E('the gas escaped into the air'), [E('matter was destroyed'), 'Matter cannot be destroyed.', 'Where did the bubbles go?']], hint: E('Bubbles left') },
          { id: 'X4c3', std: M2, q: E('20 g of salt dissolves in 200 g of water. Total mass (g)?'), ans: 220, miss: [[200, 'The salt is still there, just dissolved.', 'Did the salt disappear?']], hint: '200 + 20' }],
        can: E('explain why mass is conserved.'),
        recap: [E('Matter is not created or destroyed'), E('Escaping gas lowers measured mass'), E('Closed container: same mass')] }
    ],
    practice: [
      { id: 'X5p1', std: M3, q: E('“The rock is bumpy.” This is...'), ch: [E('qualitative'), [E('quantitative'), 'No number.', 'Is there a number?']], hint: E('Words') },
      { id: 'X5p2', std: M3, q: E('Which is quantitative?'), ch: [E('The plant is 12 cm tall.'), [E('The leaf is dark green.'), 'That is a color.', 'Which has a number?']], hint: E('Number + unit') },
      { id: 'X5p3', std: M3, q: E('Crushing a can is...'), ch: [E('physical'), [E('chemical'), 'It is still the same metal.', 'Is there a new substance?']], hint: E('Same metal') },
      { id: 'X5p4', std: M3, q: E('Toast getting burnt and black is...'), ch: [E('chemical'), [E('physical'), 'Burning makes new substances.', 'Can it become bread again?']], hint: E('Cannot undo') },
      { id: 'X5p5', std: M3, q: E('Which is NOT a sign of a chemical change?'), ch: [E('cutting a paper'), [E('bubbles forming when two liquids mix'), 'That is a gas forming.', 'Which only changes shape?'], [E('a new smell'), 'A new smell is a clue.', 'Which only changes shape?']], hint: E('Shape only') },
      { id: 'X5p6', std: M3, q: E('Silver spoons get dark over time. This is...'), ch: [E('a chemical change (tarnish)'), [E('a physical change'), 'A new substance coats the silver.', 'Is the dark layer new?']], hint: E('Like the patina') },
      { id: 'X5p7', std: M2, q: E('A sealed bag with ice (30 g) is left to melt. Mass after (g)?'), ans: 30, miss: [[0, 'The water is still in the bag.', 'Can it escape a sealed bag?']], hint: E('Sealed: same mass') },
      { id: 'X5p8', std: M2, q: E('Why does a burning candle seem to lose mass?'), ch: [E('gases from burning go into the air'), [E('matter is destroyed'), 'Matter is not destroyed.', 'Where does the smoke go?']], hint: E('Gases leave') }
    ]
  });
})();
