/* Skill Builders · Math Mini-Unit · Measurement Conversions (NC.5.MD.1) · © 2026 Alexis Tesnar */
(function () {
  var E = SB.E, A5 = SB.A5, M = 'NC.5.MD.1';
  SB.unit({
    n: 'math-u7a', label: 'Math Mini-Unit', title: E('Measurement Conversions', 'Conversiones de medidas'), std: M, std0: M, sendUnit: 'Math 7a',
    lessons: [
      { id: 'K1', from: [1], prac: ['K7p1', 'K7p2'], title: E('Customary units', 'Unidades del sistema inglés'), std: M,
        anim: A5.steps('Big unit to small unit', [
          { t: '1 ft = 12 in · 1 yd = 3 ft · 1 lb = 16 oz · 1 gal = 4 qt', cap: E('Know the facts: feet, inches, yards, pounds, ounces, gallons, quarts.', 'Aprende los datos: pies, pulgadas, yardas, libras, onzas, galones, cuartos.') },
          { t: '4 ft = ? in', cap: E('Big unit → small unit: you will get <b>more</b> of them, so <b>multiply</b>.', 'Unidad grande → pequeña: <b>multiplica</b>.') },
          { t: '4 × 12 = 48 in', cap: E('4 feet = <b>48 inches</b>.', '4 pies = <b>48 pulgadas</b>.') },
          { t: '48 oz = ? lb → 48 ÷ 16 = 3 lb', cap: E('Small unit → big unit: you get <b>fewer</b>, so <b>divide</b>. 48 oz = <b>3 lb</b>.', 'Pequeña → grande: <b>divide</b>.') }]),
        hook: 'Feet or inches? Pounds or ounces? Here is one rule that always works!',
        big: E('Changing a <b>bigger unit to a smaller unit</b>? <b>Multiply</b> (you need more of the small ones). <b>Smaller to bigger</b>? <b>Divide</b>. Facts: 1 ft = 12 in, 1 yd = 3 ft, 1 lb = 16 oz, 1 gal = 4 qt, 1 qt = 2 pt, 1 pt = 2 c.', '<b>Grande a pequeña</b>: <b>multiplica</b>. <b>Pequeña a grande</b>: <b>divide</b>.'),
        words: [[E('Convert', 'Convertir'), E('change to a different unit', 'cambiar a otra unidad')], [E('Customary', 'Sistema inglés'), E('inches, feet, pounds, gallons ...', 'pulgadas, pies, libras, galones ...')]],
        watch: E('Ask: should the number get bigger or smaller? Then choose × or ÷.', 'Pregunta: ¿el número debe crecer o achicarse?'),
        walk: { prob: E('A rope is 5 yards. How many feet?', 'Una cuerda mide 5 yardas. ¿Cuántos pies?'), steps: [
          { q: E('Yards to feet is...', 'Yardas a pies es...'), ch: [E('big to small: multiply', 'grande a pequeña: multiplica'), [E('small to big: divide', 'pequeña a grande: divide'), 'A yard is bigger than a foot.', 'Which is longer, a yard or a foot?']], ln: 'multiply' },
          { q: E('By what number?', '¿Por qué número?'), ch: ['3', ['12', '12 is inches in a foot.', 'How many feet in a yard?'], ['36', '36 is inches in a yard.', 'How many FEET in a yard?']], ln: '1 yd = 3 ft' },
          { q: E('5 yd = ? ft', '5 yd = ? pies'), ch: ['15 ft', ['8 ft', 'Multiply, do not add.', 'What is 5 × 3?'], ['60 ft', 'That uses 12.', 'What is 5 × 3?']], ln: '5 × 3 = 15 ft' }] },
        checks: [
          { id: 'K1c1', std: M, q: E('<b>3 lb = ? oz</b>', '<b>3 lb = ? oz</b>'), ans: 48, miss: [[19, 'Multiply: 3 × 16.', 'Is it + or ×?']], hint: '1 lb = 16 oz' },
          { id: 'K1c2', std: M, q: E('<b>36 in = ? ft</b>', '<b>36 in = ? pies</b>'), ans: 3, miss: [[432, 'Inches to feet is small to big: divide.', 'Should the number get smaller?']], hint: '36 ÷ 12' },
          { id: 'K1c3', std: M, q: E('<b>2 gal = ? qt</b>', '<b>2 gal = ? cuartos</b>'), ans: 8, miss: [[6, 'Multiply 2 × 4.', 'How many quarts in a gallon?']], hint: '1 gal = 4 qt' }],
        can: E('convert customary units.', 'convertir unidades del sistema inglés.'),
        recap: [E('Big → small: multiply', 'Grande → pequeña: multiplica'), E('Small → big: divide', 'Pequeña → grande: divide'), E('Use the right fact', 'Usa el dato correcto')] },

      { id: 'K2', from: [2], prac: ['K7p3', 'K7p4'], title: E('Metric units', 'Unidades métricas'), std: M,
        anim: A5.steps('Metric = powers of 10', [
          { t: '1 m = 100 cm · 1 km = 1,000 m · 1 kg = 1,000 g · 1 L = 1,000 mL', cap: E('Metric units go by <b>10s, 100s and 1,000s</b>.', 'Las unidades métricas van de <b>10, 100 y 1,000</b>.') },
          { t: '2.5 m = ? cm', cap: E('Big to small: multiply by 100.', 'Grande a pequeña: multiplica por 100.') },
          { t: '2.5 × 100 = 250 cm', cap: E('Move the digits 2 places left: <b>250 cm</b>.', 'Mueve 2 lugares a la izquierda: <b>250 cm</b>.') },
          { t: '750 g = 750 ÷ 1,000 = 0.75 kg', cap: E('Small to big: divide. 750 g = <b>0.75 kg</b>.', 'Pequeña a grande: divide. <b>0.75 kg</b>.') }]),
        hook: 'Metric is easy because it is all about 10s. You already know how to move digits!',
        big: E('Metric prefixes: <b>kilo</b> = 1,000, <b>centi</b> = 1/100, <b>milli</b> = 1/1,000. Converting is multiplying or dividing by a <b>power of 10</b>: just move the digits.', '<b>kilo</b> = 1,000, <b>centi</b> = 1/100, <b>mili</b> = 1/1,000. Convertir es multiplicar o dividir por una <b>potencia de 10</b>.'),
        words: [[E('Kilo-', 'Kilo-'), E('1,000 of the base unit', '1,000 de la unidad')], [E('Centi- / milli-', 'Centi- / mili-'), E('1 hundredth / 1 thousandth', 'un centésimo / un milésimo')]],
        watch: E('1 m = 100 cm but 1 m = 1,000 mm. Check which prefix!', '1 m = 100 cm pero 1 m = 1,000 mm.'),
        walk: { prob: E('A jug holds 3.2 L. How many mL?', 'Una jarra tiene 3.2 L. ¿Cuántos mL?'), steps: [
          { q: E('1 L = ? mL', '1 L = ? mL'), ch: ['1,000', ['100', 'Milli means thousandth.', 'How many mL in 1 L?'], ['10', 'Milli = 1/1,000.', 'What does milli mean?']], ln: '1 L = 1,000 mL' },
          { q: E('L to mL is...', 'L a mL es...'), ch: [E('multiply by 1,000', 'multiplicar por 1,000'), [E('divide by 1,000', 'dividir entre 1,000'), 'A liter is bigger, so you get more mL.', 'Should the number grow?']], ln: '× 1,000' },
          { q: E('3.2 L = ? mL', '3.2 L = ? mL'), ch: ['3,200 mL', ['320 mL', 'That is × 100.', 'Move 3 places.'], ['0.0032 mL', 'That divided.', 'Should it grow?']], ln: '3,200 mL' }] },
        checks: [
          { id: 'K2c1', std: M, q: E('<b>4 km = ? m</b>', '<b>4 km = ? m</b>'), ans: 4000, miss: [[400, 'Kilo = 1,000.', 'How many m in 1 km?']], hint: '4 × 1,000' },
          { id: 'K2c2', std: M, q: E('<b>350 cm = ? m</b>', '<b>350 cm = ? m</b>'), ans: 3.5, miss: [[35000, 'cm to m is small to big: divide.', 'Should the number shrink?'], [35, 'That is ÷ 10. Use 100.', 'How many cm in 1 m?']], hint: '350 ÷ 100' },
          { id: 'K2c3', std: M, q: E('<b>0.6 kg = ? g</b>', '<b>0.6 kg = ? g</b>'), ans: 600, miss: [[60, 'Kilo = 1,000: move 3 places.', 'How many g in 1 kg?']], hint: '0.6 × 1,000' }],
        can: E('convert metric units.', 'convertir unidades métricas.'),
        recap: [E('Know kilo, centi, milli', 'Conoce kilo, centi, mili'), E('Big → small: ×; small → big: ÷', 'Grande → pequeña: ×; pequeña → grande: ÷'), E('Move the digits', 'Mueve los dígitos')] },

      { id: 'K3', from: [2], prac: ['K7p5', 'K7p6'], title: E('Multi-step measurement problems', 'Problemas de varios pasos'), std: M,
        anim: A5.steps('Two steps', [
          { t: '3 boards, each 2 ft 6 in. Total in inches?', cap: E('Read the problem: 3 boards, each 2 feet 6 inches long.', 'Lee: 3 tablas de 2 pies 6 pulgadas cada una.') },
          { t: '2 ft 6 in = 24 + 6 = 30 in', cap: E('Step 1: convert one board to inches.', 'Paso 1: convierte una tabla a pulgadas.') },
          { t: '3 × 30 = 90 in', cap: E('Step 2: three boards.', 'Paso 2: tres tablas.') },
          { t: '90 in = 7 ft 6 in', cap: E('You can change back: 90 ÷ 12 = 7 R 6 → <b>7 ft 6 in</b>.', '90 ÷ 12 = 7 R 6 → <b>7 pies 6 pulg</b>.') }]),
        hook: 'Real problems often need two steps: convert, then solve!',
        big: E('First <b>change everything to the same unit</b>. Then <b>solve</b> (add, subtract, multiply or divide). Last, check that your answer has the <b>unit the question asks for</b>.', 'Primero <b>cambia todo a la misma unidad</b>. Luego <b>resuelve</b>. Al final, revisa la <b>unidad</b>.'),
        words: [[E('Unit', 'Unidad'), E('what you measure in: in, ft, g, L ...', 'en qué mides: pulg, pies, g, L ...')]],
        watch: E('You cannot add 2 ft + 6 in as 8. Same units first!', 'No sumes 2 pies + 6 pulg como 8.'),
        walk: { prob: E('A recipe needs 3 cups of milk. You have 1 quart. Is it enough? (1 qt = 4 c)', 'Una receta pide 3 tazas de leche. Tienes 1 cuarto. ¿Alcanza? (1 cuarto = 4 tazas)'), steps: [
          { q: E('1 quart is how many cups?', '¿1 cuarto son cuántas tazas?'), ch: ['4', ['2', '1 qt = 2 pt = 4 c.', 'How many cups in a quart?'], ['1', 'A quart is bigger than a cup.', 'How many cups fit in a quart?']], ln: '1 qt = 4 c' },
          { q: E('Compare 4 cups with 3 cups:', 'Compara 4 tazas con 3:'), ch: [E('4 > 3, enough', '4 > 3, alcanza'), [E('4 < 3, not enough', '4 < 3, no alcanza'), '4 is more than 3.', 'Which is bigger?']], ln: '4 c > 3 c' },
          { q: E('How much is left over?', '¿Cuánto sobra?'), ch: ['1 cup', ['7 cups', 'Subtract: 4 − 3.', 'What is 4 − 3?'], ['1 quart', '1 CUP is left.', 'What unit?']], ln: '1 cup left' }] },
        checks: [
          { id: 'K3c1', std: M, q: E('Each of 4 bags weighs 8 oz. How many pounds in all?', '4 bolsas de 8 oz. ¿Cuántas libras en total?'), ans: 2, miss: [[32, '32 oz is right, now change to pounds: ÷ 16.', 'What is 32 ÷ 16?']], hint: E('4 × 8 = 32 oz', '4 × 8 = 32 oz') },
          { id: 'K3c2', std: M, q: E('A ribbon is 2 m. You cut off 45 cm. How many cm are left?', 'Un listón mide 2 m. Cortas 45 cm. ¿Cuántos cm quedan?'), ans: 155, miss: [[43, '2 m is 200 cm. Change first.', 'How many cm in 2 m?']], hint: '200 − 45' },
          { id: 'K3c3', std: M, q: E('Kai runs 1,500 m a day for 4 days. How many km?', 'Kai corre 1,500 m al día por 4 días. ¿Cuántos km?'), ans: 6, miss: [[6000, '6,000 m is right; change to km: ÷ 1,000.', 'How many m in 1 km?']], hint: '6,000 ÷ 1,000' }],
        can: E('solve multi-step measurement problems.', 'resolver problemas de medida de varios pasos.'),
        recap: [E('Same units first', 'Misma unidad primero'), E('Then solve', 'Luego resuelve'), E('Answer in the unit asked for', 'Contesta en la unidad pedida')] }
    ],
    practice: [
      { id: 'K7p1', std: M, q: E('<b>6 ft = ? in</b>', '<b>6 pies = ? pulg</b>'), ans: 72, miss: [[18, 'Use 12, not 3.', 'How many inches in a foot?']], hint: '6 × 12' },
      { id: 'K7p2', std: M, q: E('<b>12 pt = ? qt</b>', '<b>12 pintas = ? cuartos</b>'), ans: 6, miss: [[24, 'Pints to quarts is small to big: divide.', 'Should it shrink?']], hint: '12 ÷ 2' },
      { id: 'K7p3', std: M, q: E('<b>5.4 kg = ? g</b>', '<b>5.4 kg = ? g</b>'), ans: 5400, miss: [[540, 'Move 3 places.', 'How many g in a kg?']], hint: '5.4 × 1,000' },
      { id: 'K7p4', std: M, q: E('<b>80 mm = ? cm</b>', '<b>80 mm = ? cm</b>'), ans: 8, miss: [[800, 'mm to cm: divide by 10.', 'Which unit is bigger?']], hint: '1 cm = 10 mm' },
      { id: 'K7p5', std: M, q: E('3 ft 4 in = ? in', '3 pies 4 pulg = ? pulg'), ans: 40, miss: [[7, 'Change feet to inches first: 36.', 'What is 3 × 12?']], hint: '36 + 4' },
      { id: 'K7p6', std: M, q: E('A 2 L bottle fills cups of 250 mL. How many cups?', 'Una botella de 2 L llena vasos de 250 mL. ¿Cuántos?'), ans: 8, miss: [[125, '2 L = 2,000 mL. Then 2,000 ÷ 250.', 'How many mL in 2 L?']], hint: '2,000 ÷ 250' }
    ]
  });
})();
