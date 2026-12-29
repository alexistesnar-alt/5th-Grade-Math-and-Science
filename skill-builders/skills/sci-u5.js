/* Skill Builders · Science Unit 5 · Changes in Matter (NC PS.5.1.1, PS.5.1.2) · © 2026 Alexis Tesnar */
(function () {
  var E = SB.E, A5 = SB.A5, M2 = 'PS.5.1.1', M3 = 'PS.5.1.2';
  SB.unit({
    n: 'sci-u5', label: 'Science Unit 5', title: E('Changes in Matter', 'Cambios en la materia'), std: 'PS.5.1.1 · PS.5.1.2', std0: M3, sendUnit: 'Science 5',
    lessons: [
      { id: 'X1', from: [1, 2], prac: ['X5p1', 'X5p2'], title: E('Qualitative and quantitative data', 'Datos cualitativos y cuantitativos'), std: M3,
        anim: A5.sort2('Two kinds of data', 'Qualitative (words)', 'Quantitative (numbers)', [
          { side: 0, e: '🟢', t: 'The statue is green.', cap: E('Color is described with words: <b>qualitative</b>.', 'El color se describe con palabras: <b>cualitativo</b>.') },
          { side: 1, e: '📏', t: 'It is 46 m tall.', cap: E('A measurement with a number: <b>quantitative</b>.', 'Una medida con número: <b>cuantitativo</b>.') },
          { side: 0, e: '✋', t: 'The metal feels rough.', cap: E('Texture: <b>qualitative</b>.', 'Textura: <b>cualitativo</b>.') },
          { side: 1, e: '⚖️', t: 'Mass: 25 g', cap: E('Mass in grams: <b>quantitative</b>.', 'Masa en gramos: <b>cuantitativo</b>.') }]),
        hook: 'Why is the Statue of Liberty green? To solve it, we need good data!',
        big: E('<b>Qualitative</b> data describe <b>qualities</b> with words (color, smell, texture). <b>Quantitative</b> data use <b>numbers</b> and units (mass, temperature, length). Scientists collect both to describe matter and its changes.', 'Datos <b>cualitativos</b>: palabras (color, olor). Datos <b>cuantitativos</b>: <b>números</b> (masa, temperatura).'),
        words: [[E('Qualitative', 'Cualitativo'), E('described with words', 'descrito con palabras')], [E('Quantitative', 'Cuantitativo'), E('measured with numbers', 'medido con números')], [E('Property', 'Propiedad'), E('a feature of matter: color, mass, hardness', 'una característica de la materia')]],
        watch: E('Quantity = number. If there is a number with a unit, it is quantitative.', 'Cantidad = número.'),
        walk: { prob: E('Describe a penny with both kinds of data.', 'Describe una moneda con los dos tipos de datos.'), steps: [
          { q: E('Which is qualitative?', '¿Cuál es cualitativo?'), ch: [E('It is shiny and copper-colored.', 'Es brillante y color cobre.'), [E('It has a mass of 2.5 g.', 'Su masa es 2.5 g.'), 'That has a number.', 'Which uses only words?']], ln: 'Qualitative: shiny, copper' },
          { q: E('Which is quantitative?', '¿Cuál es cuantitativo?'), ch: [E('It is 19 mm across.', 'Mide 19 mm.'), [E('It is round.', 'Es redonda.'), 'Round is a word description.', 'Which has a number and unit?']], ln: 'Quantitative: 19 mm' },
          { q: E('Which tool gives quantitative data about mass?', '¿Qué da datos de masa?'), ch: [E('a balance', 'una balanza'), [E('your eyes', 'tus ojos'), 'Eyes give qualitative data.', 'Which tool measures grams?']], ln: 'Balance → grams' }] },
        checks: [
          { id: 'X1c1', std: M3, q: E('“The liquid smells sour.” This is...', '“El líquido huele agrio.” Esto es...'), ch: [E('qualitative', 'cualitativo'), [E('quantitative', 'cuantitativo'), 'No number is used.', 'Is there a number?']], hint: E('Words', 'Palabras') },
          { id: 'X1c2', std: M3, q: E('“The water is 22°C.” This is...', '“El agua está a 22°C.” Esto es...'), ch: [E('quantitative', 'cuantitativo'), [E('qualitative', 'cualitativo'), 'It has a number and unit.', 'Is there a number?']], hint: E('Number', 'Número') },
          { id: 'X1c3', std: M3, q: E('Which tool gives quantitative data?', '¿Qué instrumento da datos cuantitativos?'), ch: [E('a thermometer', 'un termómetro'), [E('a sketch', 'un dibujo'), 'A sketch shows qualities.', 'Which gives a number?']], hint: E('Gives a number', 'Da un número') }],
        can: E('collect qualitative and quantitative data.', 'recoger datos cualitativos y cuantitativos.'),
        recap: [E('Qualitative: words', 'Cualitativo: palabras'), E('Quantitative: numbers + units', 'Cuantitativo: números'), E('Use both', 'Usa los dos')] },

      { id: 'X2', from: [3, 5], prac: ['X5p3', 'X5p4'], title: E('Physical or chemical change?', '¿Cambio físico o químico?'), std: M3,
        anim: A5.sort2('Kinds of change', 'Physical (same stuff)', 'Chemical (new stuff)', [
          { side: 0, e: '🧊', t: 'ice melting', cap: E('Melting ice is still water: <b>physical</b>.', 'El hielo derretido sigue siendo agua: <b>físico</b>.') },
          { side: 1, e: '🔥', t: 'wood burning', cap: E('Burning makes ash and smoke, new substances: <b>chemical</b>.', 'Quemar forma sustancias nuevas: <b>químico</b>.') },
          { side: 0, e: '✂️', t: 'cutting paper', cap: E('Cut paper is still paper: <b>physical</b>.', 'Papel cortado sigue siendo papel: <b>físico</b>.') },
          { side: 1, e: '🍳', t: 'cooking an egg', cap: E('A cooked egg cannot become raw again: <b>chemical</b>.', 'Un huevo cocido no vuelve a crudo: <b>químico</b>.') },
          { side: 1, e: '🟫', t: 'iron rusting', cap: E('Rust is a new substance: <b>chemical</b>.', 'El óxido es nuevo: <b>químico</b>.') }]),
        hook: 'Melting ice and burning wood are both changes. But they are very different kinds!',
        big: E('In a <b>physical change</b>, the shape, size or state changes, but it is <b>still the same substance</b> (melting, freezing, cutting, dissolving). In a <b>chemical change</b>, a <b>new substance</b> forms (burning, rusting, cooking, baking).', 'En un <b>cambio físico</b> sigue siendo <b>la misma sustancia</b>. En un <b>cambio químico</b> se forma una <b>sustancia nueva</b>.'),
        words: [[E('Physical change', 'Cambio físico'), E('looks different but is the same substance', 'se ve diferente, misma sustancia')], [E('Chemical change', 'Cambio químico'), E('a new substance forms', 'se forma una sustancia nueva')], [E('Dissolve', 'Disolver'), E('mix into a liquid until you cannot see it', 'mezclar hasta que no se ve')]],
        watch: E('Dissolving sugar in water is <b>physical</b>: if the water evaporates, the sugar is still there.', 'Disolver azúcar es <b>físico</b>.'),
        walk: { prob: E('Baking a cake: is it physical or chemical?', 'Hornear un pastel: ¿físico o químico?'), steps: [
          { q: E('Can you get the raw eggs and flour back?', '¿Puedes recuperar los huevos y la harina?'), ch: [E('no', 'no'), [E('yes', 'sí'), 'Once baked, they cannot be separated.', 'Can you un-bake a cake?']], ln: 'Cannot undo' },
          { q: E('Is there a new substance?', '¿Hay una sustancia nueva?'), ch: [E('yes: cake', 'sí: pastel'), [E('no', 'no'), 'Cake is different from batter.', 'Is cake the same as batter?']], ln: 'New substance' },
          { q: E('So it is a...', 'Entonces es un...'), ch: [E('chemical change', 'cambio químico'), [E('physical change', 'cambio físico'), 'A new substance formed.', 'What makes a change chemical?']], ln: 'Chemical' }] },
        checks: [
          { id: 'X2c1', std: M3, q: E('Which is a chemical change?', '¿Cuál es un cambio químico?'), ch: [E('a match burning', 'un cerillo que se quema'), [E('water boiling', 'agua hirviendo'), 'Steam is still water.', 'Which makes new substances?'], [E('breaking a glass', 'romper un vaso'), 'Broken glass is still glass.', 'Which makes new substances?']], hint: E('New substance', 'Sustancia nueva') },
          { id: 'X2c2', std: M3, q: E('Freezing juice into a popsicle is...', 'Congelar jugo es...'), ch: [E('physical', 'físico'), [E('chemical', 'químico'), 'It is still juice, just solid.', 'Is it a new substance?']], hint: E('Same substance', 'Misma sustancia') },
          { id: 'X2c3', std: M3, q: E('Salt dissolves in water. Then the water evaporates and salt is left. The dissolving was...', 'La sal se disuelve. Al evaporarse el agua queda la sal. Disolver fue...'), ch: [E('physical', 'físico'), [E('chemical', 'químico'), 'The salt came back unchanged.', 'Was a new substance made?']], hint: E('Salt came back', 'La sal regresó') }],
        can: E('tell physical changes from chemical changes.', 'distinguir cambios físicos y químicos.'),
        recap: [E('Physical: same substance', 'Físico: misma sustancia'), E('Chemical: new substance', 'Químico: sustancia nueva'), E('Ask: can I get it back?', 'Pregunta: ¿se puede recuperar?')] },

      { id: 'X3', from: [4, 6, 7], prac: ['X5p5', 'X5p6'], title: E('Signs of a chemical change', 'Señales de un cambio químico'), std: M3,
        anim: A5.chain('Signs of chemical change', [
          { e: '🎨', t: 'Color change', sub: 'copper → green', cap: E('An unexpected <b>color change</b>: copper turns green over time.', 'Un <b>cambio de color</b>: el cobre se pone verde.') },
          { e: '🫧', t: 'Gas / bubbles', sub: 'fizzing', cap: E('<b>Bubbles</b> of a new gas: baking soda + vinegar.', '<b>Burbujas</b> de gas.') },
          { e: '🔥', t: 'Heat or light', sub: 'burning', cap: E('Giving off <b>heat or light</b>: burning.', 'Da <b>calor o luz</b>.') },
          { e: '🧱', t: 'Solid forms', sub: 'precipitate', cap: E('A <b>new solid</b> forms when two liquids mix.', 'Se forma un <b>sólido nuevo</b>.') },
          { e: '👃', t: 'New smell', sub: 'rotting', cap: E('A <b>new smell</b>: food rotting.', 'Un <b>olor nuevo</b>.') }]),
        hook: 'The Statue of Liberty used to be shiny copper! What happened?',
        big: E('Clues to a <b>chemical change</b>: an unexpected <b>color change</b>, <b>gas</b> (bubbles), <b>heat or light</b>, a new <b>solid</b>, or a new <b>smell</b>. The Statue of Liberty’s copper reacted with air and water to form a green coating called a <b>patina</b>.', 'Señales: <b>color</b>, <b>gas</b>, <b>calor o luz</b>, un <b>sólido nuevo</b>, un <b>olor</b> nuevo. El cobre de la Estatua formó una capa verde llamada <b>pátina</b>.'),
        words: [[E('Reaction', 'Reacción'), E('a chemical change', 'un cambio químico')], [E('Patina', 'Pátina'), E('the green coating on old copper', 'la capa verde del cobre viejo')]],
        watch: E('Bubbles in boiling water are <b>not</b> a chemical sign. They are water vapor (physical).', 'Las burbujas al hervir agua <b>no</b> son señal química.'),
        walk: { prob: E('You mix baking soda and vinegar. It fizzes and gets cold. What happened?', 'Mezclas bicarbonato y vinagre. Burbujea y se enfría. ¿Qué pasó?'), steps: [
          { q: E('Fizzing means...', 'Burbujear significa...'), ch: [E('a gas was made', 'se hizo un gas'), [E('it is boiling', 'está hirviendo'), 'It got cold, not hot.', 'Was it heated?']], ln: 'Gas formed' },
          { q: E('A temperature change is...', 'Un cambio de temperatura es...'), ch: [E('another sign of a chemical change', 'otra señal de cambio químico'), [E('not important', 'no importa'), 'Heat given off or taken in is a clue.', 'Did anything heat or cool it?']], ln: 'Temperature change' },
          { q: E('Conclusion:', 'Conclusión:'), ch: [E('a chemical change', 'un cambio químico'), [E('a physical change', 'un cambio físico'), 'New gas formed.', 'Is there a new substance?']], ln: 'Chemical change' }] },
        checks: [
          { id: 'X3c1', std: M3, q: E('Which is a sign of a chemical change?', '¿Cuál es una señal de cambio químico?'), ch: [E('a new gas forms', 'se forma un gas nuevo'), [E('the shape changes', 'cambia la forma'), 'Shape changes are physical.', 'Which makes something new?'], [E('it melts', 'se derrite'), 'Melting is physical.', 'Which makes something new?']], hint: E('Something new', 'Algo nuevo') },
          { id: 'X3c2', std: M3, q: E('Why did the Statue of Liberty turn green?', '¿Por qué la Estatua se puso verde?'), ch: [E('Copper reacted with air and water', 'El cobre reaccionó con aire y agua'), [E('It was painted green', 'La pintaron de verde'), 'It was never painted.', 'What did the copper react with?']], hint: E('Patina', 'Pátina') },
          { id: 'X3c3', std: M3, q: E('A glow stick gives off light after you bend it. This shows...', 'Una barra luminosa brilla. Esto muestra...'), ch: [E('a chemical change', 'un cambio químico'), [E('a physical change only', 'solo un cambio físico'), 'Giving off light is a chemical clue.', 'What does light tell you?']], hint: E('Light given off', 'Da luz') }],
        can: E('identify signs of a chemical change.', 'identificar señales de un cambio químico.'),
        recap: [E('Color, gas, heat/light', 'Color, gas, calor/luz'), E('New solid, new smell', 'Sólido nuevo, olor nuevo'), E('A new substance forms', 'Se forma algo nuevo')] },

      { id: 'X4', from: [8, 9, 10, 11, 12, 13], prac: ['X5p7', 'X5p8'], title: E('Mass before and after', 'La masa antes y después'), std: M2,
        anim: A5.balance('Mass is conserved', { e: '🧊', t: 'ice: 50 g', cap: E('A cup of ice has a mass of <b>50 g</b>.', 'Un vaso de hielo: <b>50 g</b>.') }, { e: '💧', t: 'water: 50 g', cap: E('It melts. The water has a mass of <b>50 g</b>.', 'Se derrite: <b>50 g</b> de agua.') }, '50 g = 50 g'),
        hook: 'When steel wool burns, it gets HEAVIER. How can that be?',
        big: E('In any change, <b>matter is not created or destroyed</b>: the total mass stays the same. If a <b>gas escapes</b>, the mass seems to go down; if a <b>gas from the air joins</b> (like oxygen when steel wool burns), the mass goes up. In a <b>closed container</b>, the mass stays exactly the same.', 'La <b>materia no se crea ni se destruye</b>: la masa total es igual. Si <b>escapa un gas</b>, parece bajar; si <b>se une un gas</b> del aire, sube.'),
        words: [[E('Mass', 'Masa'), E('the amount of matter in something (grams)', 'la cantidad de materia (gramos)')], [E('Weight', 'Peso'), E('the pull of gravity on mass', 'la fuerza de gravedad sobre la masa')], [E('Closed system', 'Sistema cerrado'), E('nothing can get in or out', 'nada entra ni sale')]],
        watch: E('Missing mass usually means a <b>gas got away</b>, not that matter vanished.', 'La masa que “falta” es un <b>gas que escapó</b>.'),
        walk: { prob: E('Steel wool (10 g) burns. Afterward its mass is 10.5 g. Why?', 'La lana de acero (10 g) se quema. Después pesa 10.5 g. ¿Por qué?'), steps: [
          { q: E('Burning steel wool is a...', 'Quemar lana de acero es un...'), ch: [E('chemical change', 'cambio químico'), [E('physical change', 'cambio físico'), 'It forms a new substance (iron oxide).', 'Is a new substance made?']], ln: 'Chemical change' },
          { q: E('Where did the extra 0.5 g come from?', '¿De dónde vienen los 0.5 g extra?'), ch: [E('oxygen from the air joined the iron', 'el oxígeno del aire se unió al hierro'), [E('matter was created', 'se creó materia'), 'Matter cannot be created.', 'What in the air could join?']], ln: 'Oxygen joined' },
          { q: E('In a closed jar, the total mass would...', 'En un frasco cerrado, la masa total...'), ch: [E('stay the same', 'quedaría igual'), [E('go up', 'subiría'), 'The oxygen was already in the jar.', 'Can anything get in?']], ln: 'Mass is conserved' }] },
        checks: [
          { id: 'X4c1', std: M2, q: E('100 g of water freezes. The ice has a mass of...', '100 g de agua se congelan. El hielo tiene una masa de...'), ans: 100, miss: [[90, 'Freezing does not change mass.', 'Is any matter lost?']], hint: E('Physical change: same mass', 'Cambio físico: misma masa') },
          { id: 'X4c2', std: M2, q: E('Baking soda and vinegar fizz in an OPEN cup. The mass after is less because...', 'En un vaso ABIERTO burbujean. La masa baja porque...'), ch: [E('the gas escaped into the air', 'el gas escapó al aire'), [E('matter was destroyed', 'se destruyó materia'), 'Matter cannot be destroyed.', 'Where did the bubbles go?']], hint: E('Bubbles left', 'Las burbujas se fueron') },
          { id: 'X4c3', std: M2, q: E('20 g of salt dissolves in 200 g of water. Total mass (g)?', '20 g de sal en 200 g de agua. ¿Masa total (g)?'), ans: 220, miss: [[200, 'The salt is still there, just dissolved.', 'Did the salt disappear?']], hint: '200 + 20' }],
        can: E('explain why mass is conserved.', 'explicar por qué se conserva la masa.'),
        recap: [E('Matter is not created or destroyed', 'La materia no se crea ni se destruye'), E('Escaping gas lowers measured mass', 'Si escapa gas, baja'), E('Closed container: same mass', 'Recipiente cerrado: igual')] }
    ],
    practice: [
      { id: 'X5p1', std: M3, q: E('“The rock is bumpy.” This is...', '“La roca es rugosa.” Esto es...'), ch: [E('qualitative', 'cualitativo'), [E('quantitative', 'cuantitativo'), 'No number.', 'Is there a number?']], hint: E('Words', 'Palabras') },
      { id: 'X5p2', std: M3, q: E('Which is quantitative?', '¿Cuál es cuantitativo?'), ch: [E('The plant is 12 cm tall.', 'La planta mide 12 cm.'), [E('The leaf is dark green.', 'La hoja es verde oscuro.'), 'That is a color.', 'Which has a number?']], hint: E('Number + unit', 'Número + unidad') },
      { id: 'X5p3', std: M3, q: E('Crushing a can is...', 'Aplastar una lata es...'), ch: [E('physical', 'físico'), [E('chemical', 'químico'), 'It is still the same metal.', 'Is there a new substance?']], hint: E('Same metal', 'Mismo metal') },
      { id: 'X5p4', std: M3, q: E('Toast getting burnt and black is...', 'El pan tostado que se quema es...'), ch: [E('chemical', 'químico'), [E('physical', 'físico'), 'Burning makes new substances.', 'Can it become bread again?']], hint: E('Cannot undo', 'No se deshace') },
      { id: 'X5p5', std: M3, q: E('Which is NOT a sign of a chemical change?', '¿Cuál NO es señal de cambio químico?'), ch: [E('cutting a paper', 'cortar papel'), [E('bubbles forming when two liquids mix', 'burbujas al mezclar dos líquidos'), 'That is a gas forming.', 'Which only changes shape?'], [E('a new smell', 'un olor nuevo'), 'A new smell is a clue.', 'Which only changes shape?']], hint: E('Shape only', 'Solo forma') },
      { id: 'X5p6', std: M3, q: E('Silver spoons get dark over time. This is...', 'Las cucharas de plata se oscurecen. Esto es...'), ch: [E('a chemical change (tarnish)', 'un cambio químico'), [E('a physical change', 'un cambio físico'), 'A new substance coats the silver.', 'Is the dark layer new?']], hint: E('Like the patina', 'Como la pátina') },
      { id: 'X5p7', std: M2, q: E('A sealed bag with ice (30 g) is left to melt. Mass after (g)?', 'Una bolsa cerrada con hielo (30 g) se derrite. ¿Masa después (g)?'), ans: 30, miss: [[0, 'The water is still in the bag.', 'Can it escape a sealed bag?']], hint: E('Sealed: same mass', 'Cerrada: misma masa') },
      { id: 'X5p8', std: M2, q: E('Why does a burning candle seem to lose mass?', '¿Por qué una vela parece perder masa?'), ch: [E('gases from burning go into the air', 'los gases van al aire'), [E('matter is destroyed', 'se destruye materia'), 'Matter is not destroyed.', 'Where does the smoke go?']], hint: E('Gases leave', 'Los gases se van') }
    ]
  });
})();
