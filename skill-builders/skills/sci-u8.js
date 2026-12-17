/* Skill Builders · Science Unit 8 · End-of-Year Review (all 5th grade science) · © 2026 Alexis Tesnar */
(function () {
  var E = SB.E, A5 = SB.A5;
  SB.unit({
    n: 'sci-u8', label: 'Science Unit 8', title: E('End-of-Year Review', 'Repaso de fin de año'), std: '5th grade science review', std0: 'LS.5.1.2', sendUnit: 'Science 8',
    lessons: [
      { id: 'Z1', from: [1, 2], prac: ['Z8p1', 'Z8p2'], title: E('Body systems and traits', 'Sistemas del cuerpo y rasgos'), std: 'LS.5.1.2 · LS.5.3.2',
        anim: A5.levels('Living things review', [
          { e: '🔬', t: 'Cells', cap: E('All living things are made of <b>cells</b>.', 'Todo ser vivo está hecho de <b>células</b>.') },
          { e: '🫀', t: 'Organs', cap: E('Cells → tissues → <b>organs</b>.', 'Células → tejidos → <b>órganos</b>.') },
          { e: '🔁', t: 'Systems working together', cap: E('Organ systems <b>work together</b>: lungs + heart deliver oxygen; digestion + blood deliver nutrients.', 'Los sistemas <b>trabajan juntos</b>.') },
          { e: '🧬', t: 'Traits from parents', cap: E('Offspring <b>inherit</b> traits from parents. Learned and acquired traits are not inherited.', 'Los hijos <b>heredan</b> rasgos de los padres.') }]),
        hook: 'Could a person live on Planet Zorion? First, what does a body need?',
        big: E('Organ systems <b>work together</b> to keep an organism alive: respiratory + circulatory (oxygen), digestive + circulatory (nutrients), nervous + muscular + skeletal (movement). Traits can be <b>inherited</b> (from parents) or <b>acquired/learned</b> (from life).', 'Los sistemas <b>trabajan juntos</b>. Los rasgos pueden ser <b>heredados</b> o <b>adquiridos/aprendidos</b>.'),
        words: [[E('Organ system', 'Sistema de órganos'), E('organs working together', 'órganos que trabajan juntos')], [E('Inherited', 'Heredado'), E('from parents', 'de los padres')]],
        watch: E('A behavior can be inherited too: instincts!', 'Los instintos también se heredan.'),
        walk: { prob: E('On Zorion the air has less oxygen. Which systems would work harder?', 'En Zorion hay menos oxígeno. ¿Qué sistemas trabajarían más?'), steps: [
          { q: E('Which system takes in oxygen?', '¿Qué sistema toma oxígeno?'), ch: [E('respiratory', 'respiratorio'), [E('digestive', 'digestivo'), 'Digestion handles food.', 'Which uses the lungs?']], ln: 'Respiratory: breathe faster' },
          { q: E('Which system carries oxygen to cells?', '¿Cuál lleva el oxígeno a las células?'), ch: [E('circulatory', 'circulatorio'), [E('skeletal', 'óseo'), 'Bones do not carry oxygen.', 'What moves blood?']], ln: 'Circulatory: heart beats faster' },
          { q: E('This shows that systems...', 'Esto muestra que los sistemas...'), ch: [E('depend on each other', 'dependen unos de otros'), [E('work alone', 'trabajan solos'), 'Both had to change together.', 'Did one system change alone?']], ln: 'Systems work together' }] },
        checks: [
          { id: 'Z1c1', std: 'LS.5.1.2', q: E('Which system sends messages through the body?', '¿Qué sistema manda mensajes?'), ch: [E('nervous', 'nervioso'), [E('digestive', 'digestivo'), 'Digestion breaks down food.', 'Which uses the brain?'], [E('skeletal', 'óseo'), 'The skeleton supports.', 'Which uses the brain?']], hint: E('Brain and nerves', 'Cerebro y nervios') },
          { id: 'Z1c2', std: 'LS.5.3.2', q: E('A Zorion creature learns to find water by watching others. This is...', 'Una criatura aprende a hallar agua mirando a otros. Esto es...'), ch: [E('learned', 'aprendido'), [E('inherited', 'heredado'), 'It watched and learned.', 'Was it born knowing?']], hint: E('Watching others', 'Mirando a otros') },
          { id: 'Z1c3', std: 'LS.5.3.2', q: E('Zorion babies have purple spots like both parents. Spots are...', 'Los bebés tienen manchas moradas como sus padres. Las manchas son...'), ch: [E('inherited', 'heredadas'), [E('acquired', 'adquiridas'), 'They came from the parents.', 'Were they born with them?']], hint: E('From parents', 'De los padres') }],
        can: E('connect body systems and traits.', 'relacionar sistemas del cuerpo y rasgos.'),
        recap: [E('Systems work together', 'Los sistemas trabajan juntos'), E('Inherited vs acquired/learned', 'Heredado vs adquirido/aprendido')] },

      { id: 'Z2', from: [3], prac: ['Z8p3', 'Z8p4'], title: E('Ecosystems review', 'Repaso de ecosistemas'), std: 'LS.5.2.2 · LS.5.2.3',
        anim: A5.chain('A Zorion food chain', [
          { e: '☀️', t: 'Sun', cap: E('Energy starts with the star of Zorion.', 'La energía empieza con la estrella.') },
          { e: '🌿', t: 'Glow-moss', sub: 'producer', cap: E('Glow-moss makes its own food: <b>producer</b>.', 'El musgo hace su alimento: <b>productor</b>.') },
          { e: '🐛', t: 'Zip-bug', sub: 'consumer', cap: E('Zip-bugs eat the moss: <b>consumer</b>.', 'Los insectos lo comen: <b>consumidor</b>.') },
          { e: '🦎', t: 'Tri-lizard', sub: 'consumer', cap: E('Tri-lizards eat zip-bugs.', 'Los lagartos comen insectos.') },
          { e: '🍄', t: 'Decomposers', cap: E('Decomposers recycle nutrients.', 'Los descomponedores reciclan.') }]),
        hook: 'Every ecosystem, even on another planet, follows the same energy rules!',
        big: E('Energy flows <b>sun → producers → consumers</b>; <b>decomposers</b> recycle. Organisms are <b>interdependent</b>: a change in one population affects others. Living things also depend on <b>abiotic</b> factors like water, light and temperature.', 'La energía va <b>sol → productores → consumidores</b>. Un cambio en una población afecta a otras.'),
        words: [[E('Interdependent', 'Interdependiente'), E('depending on each other', 'que dependen entre sí')]],
        watch: E('Arrows show where energy goes: to the eater.', 'Las flechas van al que come.'),
        walk: { prob: E('A disease kills most zip-bugs. Predict the effects.', 'Una enfermedad mata casi todos los insectos. Predice.'), steps: [
          { q: E('Glow-moss will...', 'El musgo...'), ch: [E('increase', 'aumentará'), [E('decrease', 'disminuirá'), 'Fewer bugs eat it.', 'Who eats the moss?']], ln: 'Moss increases' },
          { q: E('Tri-lizards will...', 'Los lagartos...'), ch: [E('decrease', 'disminuirán'), [E('increase', 'aumentarán'), 'They lose their food.', 'What do lizards eat?']], ln: 'Lizards decrease' },
          { q: E('This shows organisms are...', 'Esto muestra que los organismos son...'), ch: [E('interdependent', 'interdependientes'), [E('independent', 'independientes'), 'One change spread to others.', 'Did the change stay in one place?']], ln: 'Interdependent' }] },
        checks: [
          { id: 'Z2c1', std: 'LS.5.2.2', q: E('Glow-moss is a producer because it...', 'El musgo es productor porque...'), ch: [E('makes its own food from light', 'hace su alimento con la luz'), [E('eats bugs', 'come insectos'), 'Producers do not eat other organisms.', 'How do producers get food?']], hint: E('Uses light', 'Usa la luz') },
          { id: 'Z2c2', std: 'LS.5.2.1', q: E('Which is an abiotic factor on Zorion?', '¿Cuál es abiótico en Zorion?'), ch: [E('purple rocks', 'rocas moradas'), [E('tri-lizards', 'lagartos'), 'Lizards are alive.', 'Which was never alive?'], [E('glow-moss', 'musgo'), 'Moss is alive.', 'Which was never alive?']], hint: E('Never alive', 'Nunca vivo') },
          { id: 'Z2c3', std: 'LS.5.2.2', q: E('What returns nutrients to Zorion’s soil?', '¿Qué devuelve nutrientes al suelo?'), ch: [E('decomposers', 'descomponedores'), [E('producers', 'productores'), 'Producers use nutrients.', 'What breaks down dead things?']], hint: E('Recyclers', 'Recicladores') }],
        can: E('apply ecosystem ideas to a new place.', 'aplicar ideas de ecosistemas a un lugar nuevo.'),
        recap: [E('Sun → producers → consumers', 'Sol → productores → consumidores'), E('Decomposers recycle', 'Descomponedores reciclan'), E('Changes spread', 'Los cambios se extienden')] },

      { id: 'Z3', from: [4, 5], prac: ['Z8p5', 'Z8p6'], title: E('Weather and water review', 'Repaso de tiempo y agua'), std: 'ESS.5.1.4 · ESS.5.1.2',
        anim: A5.cycle('Water cycle review', [
          { e: '☀️', t: 'Evaporation', c: '#C2410C', cap: E('Heat → <b>evaporation</b>.', 'Calor → <b>evaporación</b>.') },
          { e: '☁️', t: 'Condensation', c: '#1D4ED8', cap: E('Cooling → <b>condensation</b> (clouds).', 'Enfriar → <b>condensación</b>.') },
          { e: '🌧️', t: 'Precipitation', c: '#0F766E', cap: E('<b>Precipitation</b> falls.', 'Cae la <b>precipitación</b>.') },
          { e: '🏞️', t: 'Collection', c: '#15803D', cap: E('Water <b>collects</b> and the cycle repeats.', 'El agua se <b>acumula</b>.') }]),
        hook: 'Does Zorion have weather? If it has water and a sun, it does!',
        big: E('The sun drives the <b>water cycle</b>. <b>Falling pressure</b> and thick clouds often mean rain; <b>rising pressure</b> means clear skies. <b>Weather</b> is short-term; <b>climate</b> is the long-term average.', 'El sol mueve el <b>ciclo del agua</b>. <b>Presión baja</b>: lluvia. <b>Alta</b>: despejado. <b>Tiempo</b>: corto plazo; <b>clima</b>: largo plazo.'),
        words: [[E('Barometer', 'Barómetro'), E('measures air pressure', 'mide la presión del aire')]],
        watch: E('Weather is today; climate is the pattern over years.', 'Tiempo: hoy. Clima: años.'),
        walk: { prob: E('Zorion’s barometer is falling and clouds are building. Forecast?', 'El barómetro de Zorion baja y se forman nubes. ¿Pronóstico?'), steps: [
          { q: E('Falling pressure suggests...', 'La presión que baja sugiere...'), ch: [E('stormy weather', 'tormenta'), [E('clear skies', 'cielo despejado'), 'Clear skies come with rising pressure.', 'Which way is it moving?']], ln: 'Storms likely' },
          { q: E('Clouds form by...', 'Las nubes se forman por...'), ch: [E('condensation', 'condensación'), [E('evaporation', 'evaporación'), 'Evaporation makes vapor; cooling makes clouds.', 'What makes droplets?']], ln: 'Condensation' },
          { q: E('Forecast:', 'Pronóstico:'), ch: [E('rain likely', 'probable lluvia'), [E('sunny and dry', 'soleado y seco'), 'Both clues point to rain.', 'What do the clues say?']], ln: 'Rain likely' }] },
        checks: [
          { id: 'Z3c1', std: 'ESS.5.1.4', q: E('Water vapor turning into cloud droplets is...', 'El vapor que se vuelve gotitas es...'), ch: [E('condensation', 'condensación'), [E('precipitation', 'precipitación'), 'Precipitation is falling water.', 'Gas → liquid is...?']], hint: E('Gas → liquid', 'Gas → líquido') },
          { id: 'Z3c2', std: 'ESS.5.1.1', q: E('“Zorion is cold most of the year.” This is...', '“Zorion es frío casi todo el año.” Esto es...'), ch: [E('climate', 'clima'), [E('weather', 'tiempo'), 'It is a long pattern.', 'One day or most of the year?']], hint: E('Pattern', 'Patrón') },
          { id: 'Z3c3', std: 'ESS.5.1.2', q: E('Which tool measures rainfall?', '¿Qué mide la lluvia?'), ch: [E('rain gauge', 'pluviómetro'), [E('anemometer', 'anemómetro'), 'That measures wind.', 'Which collects rain?']], hint: E('Collects rain', 'Junta la lluvia') }],
        can: E('apply water cycle and weather ideas.', 'aplicar ideas del ciclo del agua y el tiempo.'),
        recap: [E('Sun drives the water cycle', 'El sol mueve el ciclo'), E('Pressure and clouds predict weather', 'Presión y nubes predicen'), E('Weather ≠ climate', 'Tiempo ≠ clima')] },

      { id: 'Z4', from: [6, 7, 8, 9], prac: ['Z8p7', 'Z8p8'], title: E('Matter, heat and motion review', 'Repaso de materia, calor y movimiento'), std: 'PS.5.1.1 · PS.5.1.3 · PS.5.2.1',
        anim: A5.steps('Physical science review', [
          { t: 'Chemical change → new substance', cap: E('A chemical change makes a <b>new substance</b>; mass is <b>conserved</b>.', 'Un cambio químico forma algo <b>nuevo</b>; la masa se <b>conserva</b>.') },
          { t: 'Heat flows hot → cold', cap: E('Heat moves by conduction, convection and radiation. Metals conduct; foam insulates.', 'El calor va de caliente a frío.') },
          { t: 'Unbalanced force → motion changes', cap: E('Unbalanced forces change motion; friction slows; more mass needs more force.', 'Fuerzas no equilibradas cambian el movimiento.') },
          { t: 'Speed = distance ÷ time', cap: E('<b>Speed = distance ÷ time</b>.', '<b>Rapidez = distancia ÷ tiempo</b>.') }]),
        hook: 'Can we build and move on Zorion? Matter, heat and forces work the same there!',
        big: E('<b>Physical</b> changes keep the same substance; <b>chemical</b> changes make new ones; <b>mass is conserved</b>. Heat moves from <b>hot to cold</b>; <b>insulators</b> slow it. <b>Unbalanced forces</b> change motion; <b>speed = distance ÷ time</b>.', 'Cambio <b>físico</b>: misma sustancia; <b>químico</b>: nueva. El calor va de caliente a frío. <b>Rapidez = distancia ÷ tiempo</b>.'),
        words: [[E('Conserved', 'Conservado'), E('stays the same in total', 'se mantiene igual')]],
        watch: E('A lighter result after a reaction usually means a gas escaped.', 'Si pesa menos, escapó un gas.'),
        walk: { prob: E('A Zorion rover goes 90 m in 30 s on smooth rock, then hits sand and slows. Explain.', 'Un robot recorre 90 m en 30 s y luego llega a arena y frena. Explica.'), steps: [
          { q: E('Speed on smooth rock:', 'Rapidez en la roca:'), ch: ['3 m/s', ['2,700 m/s', 'Divide distance by time.', 'What is 90 ÷ 30?'], ['60 m/s', 'Divide, do not subtract.', 'What is 90 ÷ 30?']], ln: '90 ÷ 30 = 3 m/s' },
          { q: E('Why does sand slow it?', '¿Por qué frena en la arena?'), ch: [E('more friction', 'más fricción'), [E('less gravity', 'menos gravedad'), 'Gravity does not change on sand.', 'What force acts between surfaces?']], ln: 'More friction' },
          { q: E('Slowing down means the forces are...', 'Frenar significa que las fuerzas están...'), ch: [E('unbalanced', 'no equilibradas'), [E('balanced', 'equilibradas'), 'Its motion is changing.', 'Is the motion changing?']], ln: 'Unbalanced' }] },
        checks: [
          { id: 'Z4c1', std: 'PS.5.1.1', q: E('Zorion metal turns black and flaky in the air. This is...', 'Un metal se pone negro y escamoso. Esto es...'), ch: [E('a chemical change', 'un cambio químico'), [E('a physical change', 'un cambio físico'), 'A new substance formed.', 'Like rust?']], hint: E('Like rust', 'Como el óxido') },
          { id: 'Z4c2', std: 'PS.5.1.3', q: E('To keep astronauts warm on cold Zorion, suits should be made of...', 'Para mantener calientes a los astronautas, los trajes deben ser de...'), ch: [E('good insulators', 'buenos aislantes'), [E('good conductors', 'buenos conductores'), 'Conductors let body heat escape.', 'What keeps heat in?']], hint: E('Keep heat in', 'Mantener el calor') },
          { id: 'Z4c3', std: 'PS.5.2.2', q: E('A rock rolls 15 m in 5 s. Speed (m/s)?', 'Una roca rueda 15 m en 5 s. ¿Rapidez (m/s)?'), ans: 3, miss: [[75, 'Divide.', 'What is 15 ÷ 5?']], hint: '15 ÷ 5' }],
        can: E('apply matter, heat and motion ideas.', 'aplicar ideas de materia, calor y movimiento.'),
        recap: [E('Physical vs chemical; mass conserved', 'Físico vs químico; masa conservada'), E('Heat: hot → cold', 'Calor: caliente → frío'), E('Forces change motion', 'Las fuerzas cambian el movimiento')] }
    ],
    practice: [
      { id: 'Z8p1', std: 'LS.5.1.1', q: E('Order: which is between tissue and organ system?', '¿Qué va entre tejido y sistema?'), ch: [E('organ', 'órgano'), [E('cell', 'célula'), 'Cells are smaller than tissues.', 'What are tissues part of?']], hint: E('cell → tissue → ? → system', 'célula → tejido → ? → sistema') },
      { id: 'Z8p2', std: 'LS.5.3.2', q: E('A scar from a fall is...', 'Una cicatriz por una caída es...'), ch: [E('acquired', 'adquirida'), [E('inherited', 'heredada'), 'It came from an injury.', 'Born with it?']], hint: E('From life', 'De la vida') },
      { id: 'Z8p3', std: 'LS.5.2.2', q: E('A mushroom is a...', 'Un hongo es un...'), ch: [E('decomposer', 'descomponedor'), [E('producer', 'productor'), 'Mushrooms do not use sunlight to make food.', 'What do they break down?']], hint: E('Breaks down dead things', 'Descompone lo muerto') },
      { id: 'Z8p4', std: 'LS.5.2.3', q: E('If wolves are removed, deer will likely...', 'Si se quitan los lobos, los venados...'), ch: [E('increase', 'aumentarán'), [E('decrease', 'disminuirán'), 'Fewer predators.', 'Who eats deer?']], hint: E('Fewer predators', 'Menos depredadores') },
      { id: 'Z8p5', std: 'ESS.5.1.4', q: E('Wet clothes dry on a line by...', 'La ropa se seca por...'), ch: [E('evaporation', 'evaporación'), [E('condensation', 'condensación'), 'Water is leaving the clothes.', 'Liquid → gas?']], hint: E('Liquid → gas', 'Líquido → gas') },
      { id: 'Z8p6', std: 'ESS.5.1.3', q: E('The Gulf Stream makes the NC coast...', 'La Corriente del Golfo hace la costa...'), ch: [E('milder in winter', 'más templada en invierno'), [E('colder in winter', 'más fría en invierno'), 'It carries warm water.', 'Is the current warm or cold?']], hint: E('Warm current', 'Corriente cálida') },
      { id: 'Z8p7', std: 'PS.5.1.1', q: E('50 g of sugar dissolves in 100 g of water. Total mass (g)?', '50 g de azúcar en 100 g de agua. ¿Masa total (g)?'), ans: 150, miss: [[100, 'The sugar is still there.', 'Did the sugar disappear?']], hint: '100 + 50' },
      { id: 'Z8p8', std: 'PS.5.2.1', q: E('Forces of 25 N left and 25 N right. The object...', 'Fuerzas de 25 N a cada lado. El objeto...'), ch: [E('does not change its motion', 'no cambia su movimiento'), [E('speeds up to the right', 'acelera a la derecha'), 'The forces are equal.', 'Balanced or unbalanced?']], hint: E('Balanced', 'Equilibradas') }
    ]
  });
})();
