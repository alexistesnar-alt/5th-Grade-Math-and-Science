/* Skill Builders · Science Launch · Thinking Like a Scientist (science and engineering practices) · © 2026 Alexis Tesnar */
(function () {
  var E = SB.E, A5 = SB.A5, P = 'Science practices';
  SB.unit({
    n: 'sci-u0', num: '0', label: 'Science · Launch', title: E('Thinking Like a Scientist', 'Pensar como científico'), std: P, std0: P, sendUnit: 'Science 0',
    lessons: [
      { id: 'S01', from: [1, 2], prac: ['S0p1', 'S0p2'], title: E('Observe and infer', 'Observar e inferir'), std: P,
        anim: A5.sort2('Observation or inference?', 'Observation (senses)', 'Inference (a guess)', [
          { side: 0, e: '👀', t: 'The grass is wet.', cap: E('“The grass is wet.” You can <b>see and feel</b> it: an <b>observation</b>.', '“El pasto está mojado.” Lo puedes <b>ver</b>: una <b>observación</b>.') },
          { side: 1, e: '💭', t: 'It rained last night.', cap: E('“It rained last night.” You did not see it. It is an <b>inference</b>: a reasoned guess.', '“Llovió anoche.” No lo viste: es una <b>inferencia</b>.') },
          { side: 0, e: '👂', t: 'The dog is barking.', cap: E('You can <b>hear</b> it: an <b>observation</b>.', 'Lo puedes <b>oír</b>: <b>observación</b>.') },
          { side: 1, e: '💭', t: 'Someone is at the door.', cap: E('A guess that explains the barking: an <b>inference</b>.', 'Una suposición: <b>inferencia</b>.') }]),
        hook: 'Scientists notice things, then make smart guesses. Let’s learn the difference!',
        big: E('An <b>observation</b> is what you notice with your <b>senses</b> (see, hear, touch, smell) or a tool. An <b>inference</b> is an explanation you make <b>from</b> observations. Scientists use <b>evidence</b> to back up their ideas.', 'Una <b>observación</b> es lo que notas con tus <b>sentidos</b>. Una <b>inferencia</b> es una explicación basada en observaciones.'),
        words: [[E('Observation', 'Observación'), E('something you notice with your senses', 'algo que notas con los sentidos')], [E('Inference', 'Inferencia'), E('an explanation based on what you observed', 'una explicación basada en lo observado')], [E('Evidence', 'Evidencia'), E('facts or data that support an idea', 'datos que apoyan una idea')]],
        watch: E('If you could not see, hear, touch, smell or measure it, it is not an observation.', 'Si no lo puedes percibir o medir, no es observación.'),
        walk: { prob: E('A cookie jar is empty and there are crumbs on Max’s shirt. What can we say?', 'El frasco de galletas está vacío y hay migajas en la camisa de Max. ¿Qué podemos decir?'), steps: [
          { q: E('Which is an observation?', '¿Cuál es una observación?'), ch: [E('There are crumbs on Max’s shirt.', 'Hay migajas en la camisa de Max.'), [E('Max ate the cookies.', 'Max se comió las galletas.'), 'No one saw Max eat them.', 'What can you actually see?']], ln: 'Observe: crumbs, empty jar' },
          { q: E('Which is an inference?', '¿Cuál es una inferencia?'), ch: [E('Max probably ate the cookies.', 'Max probablemente se comió las galletas.'), [E('The jar is empty.', 'El frasco está vacío.'), 'You can see that: it is an observation.', 'Which one is a guess?']], ln: 'Infer: Max ate them' },
          { q: E('What evidence supports the inference?', '¿Qué evidencia apoya la inferencia?'), ch: [E('The crumbs on his shirt', 'Las migajas en su camisa'), [E('Max likes soccer', 'A Max le gusta el fútbol'), 'That has nothing to do with cookies.', 'Which fact connects Max to the cookies?']], ln: 'Evidence: crumbs' }] },
        checks: [
          { id: 'S01c1', std: P, q: E('Which is an observation?', '¿Cuál es una observación?'), ch: [E('The leaf is 6 cm long.', 'La hoja mide 6 cm.'), [E('The tree is sick.', 'El árbol está enfermo.'), 'That is an idea about why.', 'Which can you measure?'], [E('A bird will build a nest here.', 'Un pájaro hará un nido aquí.'), 'That is a prediction.', 'Which can you observe right now?']], hint: E('Senses or tools', 'Sentidos o instrumentos') },
          { id: 'S01c2', std: P, q: E('The sidewalk is wet. Which is an inference?', 'La acera está mojada. ¿Cuál es una inferencia?'), ch: [E('Someone watered the plants.', 'Alguien regó las plantas.'), [E('The sidewalk is wet.', 'La acera está mojada.'), 'You can see that.', 'Which one explains it?'], [E('The sidewalk is gray.', 'La acera es gris.'), 'You can see that.', 'Which one explains the water?']], hint: E('An explanation', 'Una explicación') },
          { id: 'S01c3', std: P, q: E('What makes a scientist’s idea strong?', '¿Qué hace fuerte una idea científica?'), ch: [E('Evidence', 'La evidencia'), [E('Saying it loudly', 'Decirla fuerte'), 'Science needs proof.', 'What backs up an idea?'], [E('Lots of people liking it', 'Que le guste a mucha gente'), 'Popular is not the same as true.', 'What backs up an idea?']], hint: E('Data and observations', 'Datos y observaciones') }],
        can: E('tell observations from inferences and use evidence.', 'distinguir observaciones de inferencias.'),
        recap: [E('Observation: senses or tools', 'Observación: sentidos o instrumentos'), E('Inference: explanation from observations', 'Inferencia: explicación'), E('Back it up with evidence', 'Apóyala con evidencia')] },

      { id: 'S02', from: [3], prac: ['S0p3', 'S0p4'], title: E('A fair test', 'Una prueba justa'), std: P,
        anim: A5.chain('Investigation steps', [
          { e: '❓', t: 'Question', cap: E('Start with a <b>question</b>: How many drops of water fit on a penny?', 'Empieza con una <b>pregunta</b>.') },
          { e: '💡', t: 'Prediction', cap: E('Make a <b>prediction</b>: about 20 drops.', 'Haz una <b>predicción</b>.') },
          { e: '🧪', t: 'Fair test', sub: 'change 1 thing', cap: E('Test it fairly: change <b>only one</b> thing (like soapy vs plain water). Keep everything else the same.', 'Prueba justa: cambia <b>solo una</b> cosa.') },
          { e: '📊', t: 'Data', cap: E('Record the <b>data</b>. Repeat trials.', 'Anota los <b>datos</b>. Repite.') },
          { e: '✅', t: 'Conclusion', cap: E('Make a <b>conclusion</b> from the evidence.', 'Saca una <b>conclusión</b>.') }]),
        hook: 'How do scientists make sure a test is fair? They change just one thing at a time!',
        big: E('In a <b>fair test</b>, you change <b>one variable</b> (the one you test) and keep <b>everything else the same</b> (the controlled variables). You measure what happens. Doing <b>more trials</b> makes results more reliable.', 'En una <b>prueba justa</b> cambias <b>una variable</b> y mantienes <b>todo lo demás igual</b>. Más <b>ensayos</b> dan resultados más confiables.'),
        words: [[E('Variable', 'Variable'), E('something that can change in a test', 'algo que puede cambiar')], [E('Controlled variables', 'Variables controladas'), E('things kept the same', 'lo que se mantiene igual')], [E('Trial', 'Ensayo'), E('one run of a test', 'una vez que haces la prueba')]],
        watch: E('If you change two things at once, you cannot tell which one caused the result.', 'Si cambias dos cosas, no sabes cuál causó el resultado.'),
        walk: { prob: E('Does soap change how many drops fit on a penny?', '¿El jabón cambia cuántas gotas caben en una moneda?'), steps: [
          { q: E('What should you change?', '¿Qué debes cambiar?'), ch: [E('Plain water vs soapy water', 'Agua sola o con jabón'), [E('The kind of coin and the water', 'La moneda y el agua'), 'Change only ONE thing.', 'What is the question about?']], ln: 'Change: soap' },
          { q: E('What should stay the same?', '¿Qué debe quedar igual?'), ch: [E('Same penny, same dropper, same height', 'Misma moneda, mismo gotero, misma altura'), [E('Nothing; change it all', 'Nada; cambiarlo todo'), 'Then the test is not fair.', 'Why keep things the same?']], ln: 'Keep the same: penny, dropper, height' },
          { q: E('How can you make the results more reliable?', '¿Cómo haces los resultados más confiables?'), ch: [E('Do 3 trials of each', 'Haz 3 ensayos de cada uno'), [E('Do 1 trial and stop', 'Haz 1 ensayo y para'), 'One try could be a fluke.', 'What if one drop was too big?']], ln: 'Repeat trials' }] },
        checks: [
          { id: 'S02c1', std: P, q: E('Testing if sunlight helps plants grow. What changes?', 'Prueba: ¿la luz del sol ayuda a crecer? ¿Qué cambia?'), ch: [E('the amount of sunlight', 'la cantidad de luz'), [E('the kind of plant AND the light', 'la planta Y la luz'), 'Only one thing changes.', 'What is the question about?'], [E('the amount of water', 'la cantidad de agua'), 'Water should stay the same.', 'What is being tested?']], hint: E('What is the question about?', '¿De qué trata la pregunta?') },
          { id: 'S02c2', std: P, q: E('Why do scientists repeat trials?', '¿Por qué repiten los ensayos?'), ch: [E('To make the results more reliable', 'Para tener resultados confiables'), [E('Because the first was boring', 'Porque el primero fue aburrido'), 'Repeating checks for mistakes and flukes.', 'What if one trial was off?'], [E('To change the question', 'Para cambiar la pregunta'), 'The question stays the same.', 'What does repeating show?']], hint: E('Flukes', 'Errores al azar') },
          { id: 'S02c3', std: P, q: E('Which test is NOT fair?', '¿Qué prueba NO es justa?'), ch: [E('Two balls dropped from different heights to compare bounce of rubber vs plastic', 'Dos pelotas desde alturas diferentes para comparar hule y plástico'), [E('Two balls dropped from the same height', 'Dos pelotas desde la misma altura'), 'Same height keeps it fair.', 'Which changes two things?'], [E('Three trials for each ball', 'Tres ensayos por pelota'), 'More trials helps.', 'Which changes two things?']], hint: E('Look for two changes.', 'Busca dos cambios.') }],
        can: E('plan a fair test.', 'planear una prueba justa.'),
        recap: [E('Change one variable', 'Cambia una variable'), E('Keep the rest the same', 'Mantén lo demás igual'), E('Repeat and record', 'Repite y anota')] },

      { id: 'S03', from: [4], prac: ['S0p5', 'S0p6'], title: E('Scientific sketches and data', 'Dibujos científicos y datos'), std: P,
        anim: A5.chain('A good science sketch', [
          { e: '✏️', t: 'Draw what you see', cap: E('Draw what you <b>really see</b>, not what you imagine.', 'Dibuja lo que <b>realmente ves</b>.') },
          { e: '🏷️', t: 'Label parts', cap: E('<b>Label</b> the parts with lines.', '<b>Rotula</b> las partes.') },
          { e: '📏', t: 'Add size', cap: E('Add <b>measurements</b> or a scale.', 'Agrega <b>medidas</b>.') },
          { e: '📝', t: 'Title + date', cap: E('Give it a <b>title and date</b>.', 'Ponle <b>título y fecha</b>.') }]),
        hook: 'Scientists draw to record what they see. It is not about art, it is about details!',
        big: E('A <b>scientific sketch</b> shows <b>exactly what you observe</b>, with <b>labels</b>, <b>measurements</b>, a <b>title</b> and the <b>date</b>. Data can also go in a <b>table</b> so it is easy to compare.', 'Un <b>dibujo científico</b> muestra <b>exactamente lo que observas</b>, con <b>rótulos</b>, <b>medidas</b>, <b>título</b> y <b>fecha</b>.'),
        words: [[E('Label', 'Rótulo'), E('a word naming a part', 'una palabra que nombra una parte')], [E('Data table', 'Tabla de datos'), E('rows and columns to organize data', 'filas y columnas para organizar datos')]],
        watch: E('Leave out decorations. Add details that help others understand.', 'No decores: agrega detalles útiles.'),
        walk: { prob: E('You sketch a leaf for science. What belongs in it?', 'Dibujas una hoja para ciencias. ¿Qué incluyes?'), steps: [
          { q: E('Draw:', 'Dibuja:'), ch: [E('the real shape and veins you see', 'la forma real y las venas que ves'), [E('a smiley face on the leaf', 'una carita feliz'), 'Draw only what is really there.', 'Is that on the real leaf?']], ln: 'Real details' },
          { q: E('Add:', 'Agrega:'), ch: [E('labels and the length (7 cm)', 'rótulos y el largo (7 cm)'), [E('glitter', 'brillantina'), 'Decorations do not help.', 'What helps others learn from it?']], ln: 'Labels + size' },
          { q: E('Finish with:', 'Termina con:'), ch: [E('a title and date', 'título y fecha'), [E('nothing', 'nada'), 'Others need to know what and when.', 'How will you know when you drew it?']], ln: 'Title + date' }] },
        checks: [
          { id: 'S03c1', std: P, q: E('Which helps a scientific sketch most?', '¿Qué ayuda más a un dibujo científico?'), ch: [E('Labels and measurements', 'Rótulos y medidas'), [E('Bright colors everywhere', 'Colores por todos lados'), 'Color only helps if it is real.', 'What helps others learn?'], [E('A cool border', 'Un borde bonito'), 'Borders do not add information.', 'What adds information?']], hint: E('Information', 'Información') },
          { id: 'S03c2', std: P, q: E('Why put data in a table?', '¿Por qué poner datos en una tabla?'), ch: [E('It is organized and easy to compare', 'Es organizado y fácil de comparar'), [E('Tables look fancy', 'Las tablas se ven bonitas'), 'The reason is to organize.', 'How does a table help?']], hint: E('Organize', 'Organizar') },
          { id: 'S03c3', std: P, q: E('Trials: 22, 24, 23 drops. About how many drops fit?', 'Ensayos: 22, 24, 23 gotas. ¿Unas cuántas caben?'), ans: 23, miss: [[69, 'That is the total. Find the typical value.', 'Which number is in the middle?']], hint: E('The middle value', 'El valor del medio') }],
        can: E('make a scientific sketch and organize data.', 'hacer un dibujo científico y organizar datos.'),
        recap: [E('Draw what is real', 'Dibuja lo real'), E('Label and measure', 'Rotula y mide'), E('Title, date, table', 'Título, fecha, tabla')] }
    ],
    practice: [
      { id: 'S0p1', std: P, q: E('“The soup smells like garlic.” This is...', '“La sopa huele a ajo.” Esto es...'), ch: [E('an observation', 'una observación'), [E('an inference', 'una inferencia'), 'You use your sense of smell.', 'Which sense is used?']], hint: E('Senses?', '¿Sentidos?') },
      { id: 'S0p2', std: P, q: E('“The soup has garlic in it.” This is...', '“La sopa tiene ajo.” Esto es...'), ch: [E('an inference', 'una inferencia'), [E('an observation', 'una observación'), 'You did not see the garlic; you guessed from the smell.', 'Did you see it?']], hint: E('A guess from the smell', 'Una suposición') },
      { id: 'S0p3', std: P, q: E('Testing which paper towel holds the most water. What stays the same?', '¿Qué toalla de papel absorbe más? ¿Qué queda igual?'), ch: [E('the amount of water', 'la cantidad de agua'), [E('the brand of towel', 'la marca de la toalla'), 'The brand is what you test.', 'What is being compared?']], hint: E('Not the thing you test', 'No lo que pruebas') },
      { id: 'S0p4', std: P, q: E('A good investigation starts with...', 'Una buena investigación empieza con...'), ch: [E('a question', 'una pregunta'), [E('a conclusion', 'una conclusión'), 'Conclusions come at the end.', 'What comes first?']], hint: E('First step', 'Primer paso') },
      { id: 'S0p5', std: P, q: E('Which belongs in a scientific sketch?', '¿Qué va en un dibujo científico?'), ch: [E('the date', 'la fecha'), [E('stickers', 'calcomanías'), 'Decorations do not belong.', 'What gives information?']], hint: E('Information', 'Información') },
      { id: 'S0p6', std: P, q: E('Plant heights: 4 cm, 6 cm, 8 cm. How much taller is the tallest than the shortest (cm)?', 'Alturas: 4, 6, 8 cm. ¿Cuánto más alta es la mayor que la menor (cm)?'), ans: 4, miss: [[18, 'Subtract to compare: 8 − 4.', 'What is 8 − 4?']], hint: '8 − 4' }
    ]
  });
})();
