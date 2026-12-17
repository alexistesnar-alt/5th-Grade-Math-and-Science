/* Skill Builders · Science Unit 6 · Heat and Materials (NC 5.P.3.1, 5.P.3.2) · © 2026 Alexis Tesnar */
(function () {
  var E = SB.E, A5 = SB.A5, H1 = '5.P.3.1', H2 = '5.P.3.2';
  SB.unit({
    n: 'sci-u6', label: 'Science Unit 6', title: E('Heat and Materials', 'Calor y materiales'), std: '5.P.3.1 · 5.P.3.2', std0: H1, sendUnit: 'Science 6',
    lessons: [
      { id: 'Q1', from: [1, 2, 3], prac: ['Q6p1', 'Q6p2'], title: E('Heat moves from hot to cold', 'El calor va de lo caliente a lo frío'), std: H1,
        anim: A5.chain('Three ways heat moves', [
          { e: '🍳', t: 'Conduction', sub: 'touching', cap: E('<b>Conduction</b>: heat moves through things that <b>touch</b>, like a pan on a stove.', '<b>Conducción</b>: el calor pasa por <b>contacto</b>.') },
          { e: '♨️', t: 'Convection', sub: 'moving liquid or air', cap: E('<b>Convection</b>: warm liquid or air <b>rises</b> and cool sinks, carrying heat around.', '<b>Convección</b>: el aire o agua caliente <b>sube</b>.') },
          { e: '☀️', t: 'Radiation', sub: 'through space', cap: E('<b>Radiation</b>: heat travels as waves, even through empty space, like sunlight.', '<b>Radiación</b>: el calor viaja en ondas, como la luz del sol.') }]),
        hook: 'Can you fry an egg on a sidewalk? It depends on how heat moves!',
        big: E('<b>Heat</b> is energy that moves from <b>warmer</b> things to <b>cooler</b> things until they are the same temperature. It moves by <b>conduction</b> (touching), <b>convection</b> (moving liquids or gases) and <b>radiation</b> (waves, like from the sun).', 'El <b>calor</b> es energía que va de lo <b>caliente</b> a lo <b>frío</b>. Se mueve por <b>conducción</b>, <b>convección</b> y <b>radiación</b>.'),
        words: [[E('Heat', 'Calor'), E('energy that moves because of a temperature difference', 'energía que se mueve por diferencia de temperatura')], [E('Temperature', 'Temperatura'), E('how hot or cold something is', 'qué tan caliente o frío está')], [E('Conduction', 'Conducción'), E('heat moving by touch', 'calor por contacto')]],
        watch: E('Cold does not move into your hand. <b>Heat moves out</b> of your hand into the ice.', 'El frío no entra: el <b>calor sale</b> de tu mano.'),
        walk: { prob: E('A metal spoon sits in hot soup. Soon the handle is hot. Why?', 'Una cuchara de metal en sopa caliente. El mango se calienta. ¿Por qué?'), steps: [
          { q: E('Heat moves from...', 'El calor va de...'), ch: [E('the soup to the spoon', 'la sopa a la cuchara'), [E('the spoon to the soup', 'la cuchara a la sopa'), 'Heat flows from hot to cold.', 'Which is hotter at first?']], ln: 'Hot soup → cooler spoon' },
          { q: E('It travels up the spoon by...', 'Sube por la cuchara por...'), ch: [E('conduction', 'conducción'), [E('radiation', 'radiación'), 'The spoon is touching, so heat passes through it.', 'Is the heat moving through a solid?'], [E('convection', 'convección'), 'Convection needs moving liquid or gas.', 'Is the spoon moving?']], ln: 'Conduction through metal' },
          { q: E('It stops when...', 'Se detiene cuando...'), ch: [E('both are the same temperature', 'los dos tienen la misma temperatura'), [E('the spoon melts', 'la cuchara se derrite'), 'The soup is not hot enough to melt metal.', 'When does heat stop flowing?']], ln: 'Equal temperatures' }] },
        checks: [
          { id: 'Q1c1', std: H1, q: E('The sun warms your face. This is...', 'El sol calienta tu cara. Esto es...'), ch: [E('radiation', 'radiación'), [E('conduction', 'conducción'), 'You are not touching the sun.', 'How does heat cross space?'], [E('convection', 'convección'), 'There is no moving air carrying it from the sun.', 'How does heat cross space?']], hint: E('Through space', 'Por el espacio') },
          { id: 'Q1c2', std: H1, q: E('Warm air rising from a heater and circling the room is...', 'El aire caliente que sube y circula es...'), ch: [E('convection', 'convección'), [E('conduction', 'conducción'), 'The air is moving and carrying heat.', 'Is a fluid moving?']], hint: E('Moving air', 'Aire en movimiento') },
          { id: 'Q1c3', std: H1, q: E('You hold an ice cube. Which is true?', 'Sostienes hielo. ¿Qué es cierto?'), ch: [E('Heat moves from your hand into the ice.', 'El calor va de tu mano al hielo.'), [E('Cold moves from the ice into your hand.', 'El frío va del hielo a tu mano.'), 'Only heat moves, from warm to cool.', 'Which is warmer?']], hint: E('Warm → cool', 'Caliente → frío') }],
        can: E('explain how heat moves.', 'explicar cómo se mueve el calor.'),
        recap: [E('Hot → cold', 'Caliente → frío'), E('Conduction, convection, radiation', 'Conducción, convección, radiación'), E('Stops at equal temperature', 'Para cuando se igualan')] },

      { id: 'Q2', from: [4, 5], prac: ['Q6p3', 'Q6p4'], title: E('Conductors and insulators', 'Conductores y aislantes'), std: H2,
        anim: A5.sort2('Heat moves...', 'Conductors (easily)', 'Insulators (slowly)', [
          { side: 0, e: '🥄', t: 'metal spoon', cap: E('Metal lets heat pass easily: a <b>conductor</b>.', 'El metal: <b>conductor</b>.') },
          { side: 1, e: '🧤', t: 'wool mitten', cap: E('Wool slows heat: an <b>insulator</b>.', 'La lana: <b>aislante</b>.') },
          { side: 0, e: '🍳', t: 'aluminum pan', cap: E('Pans are metal so heat reaches the food.', 'Las sartenes son de metal.') },
          { side: 1, e: '🥤', t: 'foam cup', cap: E('Foam keeps drinks hot or cold: <b>insulator</b>.', 'El unicel: <b>aislante</b>.') },
          { side: 1, e: '🪵', t: 'wooden handle', cap: E('Wood and plastic handles protect your hand.', 'Mangos de madera o plástico.') }]),
        hook: 'Does a mitten make your hand warm? Or does it just keep your heat in?',
        big: E('A <b>conductor</b> lets heat move through it <b>easily</b> (metals). An <b>insulator</b> <b>slows</b> heat down (wood, plastic, foam, wool, air). Insulators do not make heat; they keep heat <b>in</b> or <b>out</b>.', 'Un <b>conductor</b> deja pasar el calor <b>fácilmente</b> (metales). Un <b>aislante</b> lo <b>frena</b> (madera, plástico, lana).'),
        words: [[E('Conductor', 'Conductor'), E('lets heat move easily', 'deja pasar el calor fácilmente')], [E('Insulator', 'Aislante'), E('slows the movement of heat', 'frena el paso del calor')]],
        watch: E('A mitten does not create heat. It <b>traps your body heat</b>.', 'El guante no crea calor: <b>atrapa tu calor</b>.'),
        walk: { prob: E('A thermometer in a mitten reads the same as the room. Why?', 'Un termómetro dentro de un guante marca lo mismo que el cuarto. ¿Por qué?'), steps: [
          { q: E('Does a mitten make heat?', '¿El guante produce calor?'), ch: [E('no', 'no'), [E('yes', 'sí'), 'If it did, the thermometer would go up.', 'Did the temperature rise?']], ln: 'No heat source' },
          { q: E('Where does the warmth come from when you wear it?', '¿De dónde viene el calor cuando lo usas?'), ch: [E('your body', 'tu cuerpo'), [E('the wool', 'la lana'), 'Wool has no heat of its own.', 'What is warm?']], ln: 'Body heat' },
          { q: E('The mitten is an...', 'El guante es un...'), ch: [E('insulator: it slows heat leaving', 'aislante: frena la salida del calor'), [E('conductor: it adds heat', 'conductor: agrega calor'), 'Conductors let heat escape fast.', 'Does it slow or speed heat?']], ln: 'Insulator' }] },
        checks: [
          { id: 'Q2c1', std: H2, q: E('Which is the best conductor?', '¿Cuál es el mejor conductor?'), ch: [E('copper', 'cobre'), [E('rubber', 'hule'), 'Rubber is an insulator.', 'Which is a metal?'], [E('cotton', 'algodón'), 'Cotton is an insulator.', 'Which is a metal?']], hint: E('Metal', 'Metal') },
          { id: 'Q2c2', std: H2, q: E('Why do pot handles often have plastic or wood?', '¿Por qué los mangos son de plástico o madera?'), ch: [E('They are insulators that protect your hand', 'Son aislantes que protegen la mano'), [E('They are good conductors', 'Son buenos conductores'), 'Good conductors would burn you.', 'Do you want heat in your hand?']], hint: E('Protection', 'Protección') },
          { id: 'Q2c3', std: H2, q: E('To keep ice from melting longest, wrap it in...', 'Para que el hielo dure más, envuélvelo en...'), ch: [E('foam', 'unicel'), [E('aluminum foil', 'papel aluminio'), 'Metal lets heat in quickly.', 'Which slows heat?']], hint: E('Insulator', 'Aislante') }],
        can: E('compare conductors and insulators.', 'comparar conductores y aislantes.'),
        recap: [E('Conductors: heat moves easily (metal)', 'Conductores: metal'), E('Insulators slow heat', 'Aislantes frenan el calor'), E('Insulators keep heat in or out', 'Mantienen el calor dentro o fuera')] },

      { id: 'Q3', from: [6, 7, 8, 9], prac: ['Q6p5', 'Q6p6'], title: E('Heating and cooling change materials', 'Calentar y enfriar cambia los materiales'), std: H2,
        anim: A5.steps('Heat changes materials', [
          { t: 'Heat → particles move faster', cap: E('When something is heated, its tiny particles move <b>faster</b> and spread out.', 'Al calentar, las partículas se mueven <b>más rápido</b>.') },
          { t: 'Most things expand when heated', cap: E('Most materials <b>expand</b> (get bigger) when heated. That is why bridges have gaps.', 'Los materiales se <b>dilatan</b>. Por eso los puentes tienen juntas.') },
          { t: 'Most things contract when cooled', cap: E('They <b>contract</b> (get smaller) when cooled.', 'Se <b>contraen</b> al enfriarse.') },
          { t: 'Enough heat → melt; enough cooling → freeze', cap: E('Enough heating can <b>melt</b> a solid. Enough cooling can <b>freeze</b> a liquid.', 'El calor <b>derrite</b>; el frío <b>congela</b>.') }]),
        hook: 'Why do sidewalks have cracks on purpose? Heat is the answer!',
        big: E('Heating makes particles move faster, so most materials <b>expand</b>; cooling makes them <b>contract</b>. Enough heat or cooling changes the <b>state</b> (melting, freezing, boiling). Engineers choose materials by how they react to heat: a cooler needs good insulators.', 'Calentar <b>dilata</b> la mayoría de los materiales; enfriar los <b>contrae</b>. Los ingenieros eligen materiales según el calor.'),
        words: [[E('Expand', 'Dilatarse'), E('get bigger', 'agrandarse')], [E('Contract', 'Contraerse'), E('get smaller', 'achicarse')], [E('State of matter', 'Estado de la materia'), E('solid, liquid or gas', 'sólido, líquido o gas')]],
        watch: E('Water is special: it <b>expands</b> when it freezes. That is why ice floats.', 'El agua se <b>expande</b> al congelarse.'),
        walk: { prob: E('A tight metal jar lid will not open. You run hot water over it. Why does that help?', 'Una tapa de metal no abre. Le echas agua caliente. ¿Por qué ayuda?'), steps: [
          { q: E('Heating the metal lid makes it...', 'Calentar la tapa la hace...'), ch: [E('expand', 'dilatarse'), [E('contract', 'contraerse'), 'Heating makes particles spread out.', 'Bigger or smaller?']], ln: 'Lid expands' },
          { q: E('Metal is a good...', 'El metal es un buen...'), ch: [E('conductor, so it heats fast', 'conductor, se calienta rápido'), [E('insulator', 'aislante'), 'Metal lets heat in quickly.', 'Does metal heat fast?']], ln: 'Heats quickly' },
          { q: E('So the lid...', 'Entonces la tapa...'), ch: [E('gets a little looser and opens', 'se afloja y abre'), [E('gets tighter', 'se aprieta más'), 'It got a bit bigger.', 'What happens when the lid gets bigger?']], ln: 'Looser lid' }] },
        checks: [
          { id: 'Q3c1', std: H2, q: E('Most materials do what when heated?', '¿Qué hacen los materiales al calentarse?'), ch: [E('expand', 'se dilatan'), [E('contract', 'se contraen'), 'Contracting happens when cooled.', 'Do particles spread out or squeeze in?']], hint: E('Get bigger', 'Se agrandan') },
          { id: 'Q3c2', std: H2, q: E('Why do bridges have small gaps?', '¿Por qué los puentes tienen juntas?'), ch: [E('so they can expand in hot weather without cracking', 'para dilatarse con el calor sin romperse'), [E('to let water through', 'para que pase el agua'), 'The gaps are about size changes.', 'What happens to metal on hot days?']], hint: E('Expansion', 'Dilatación') },
          { id: 'Q3c3', std: H2, q: E('Which would make the best cooler walls?', '¿Qué haría las mejores paredes de una hielera?'), ch: [E('foam with air pockets', 'unicel con aire'), [E('thin metal', 'metal delgado'), 'Metal is a conductor.', 'Which slows heat?']], hint: E('Insulator', 'Aislante') }],
        can: E('explain how heating and cooling change materials.', 'explicar cómo el calor cambia los materiales.'),
        recap: [E('Heat: expand', 'Calor: dilata'), E('Cool: contract', 'Frío: contrae'), E('Choose materials for the job', 'Elige el material correcto')] }
    ],
    practice: [
      { id: 'Q6p1', std: H1, q: E('A pan on a stove gets hot by...', 'Una sartén se calienta por...'), ch: [E('conduction', 'conducción'), [E('radiation', 'radiación'), 'The pan is touching the burner.', 'Is it touching?']], hint: E('Touching', 'Contacto') },
      { id: 'Q6p2', std: H1, q: E('Heat always moves from...', 'El calor siempre va de...'), ch: [E('warmer to cooler', 'lo más caliente a lo más frío'), [E('cooler to warmer', 'lo frío a lo caliente'), 'Heat flows downhill in temperature.', 'Which way?']], hint: E('Hot → cold', 'Caliente → frío') },
      { id: 'Q6p3', std: H2, q: E('Which is an insulator?', '¿Cuál es aislante?'), ch: [E('plastic', 'plástico'), [E('iron', 'hierro'), 'Iron is a metal conductor.', 'Which slows heat?'], [E('aluminum', 'aluminio'), 'Aluminum is a metal conductor.', 'Which slows heat?']], hint: E('Not metal', 'No es metal') },
      { id: 'Q6p4', std: H2, q: E('A wool blanket keeps you warm because it...', 'Una cobija de lana te calienta porque...'), ch: [E('slows heat leaving your body', 'frena la salida de tu calor'), [E('makes its own heat', 'produce calor'), 'Blankets do not make heat.', 'Where does the heat come from?']], hint: E('Traps heat', 'Atrapa el calor') },
      { id: 'Q6p5', std: H2, q: E('Power lines sag more on hot days because metal...', 'Los cables cuelgan más en días calientes porque el metal...'), ch: [E('expands', 'se dilata'), [E('contracts', 'se contrae'), 'Heat makes it longer.', 'Does heat make it longer or shorter?']], hint: E('Gets longer', 'Se alarga') },
      { id: 'Q6p6', std: H2, q: E('A balloon put in the freezer gets smaller because the air...', 'Un globo en el congelador se achica porque el aire...'), ch: [E('contracts when cooled', 'se contrae al enfriarse'), [E('escapes through the balloon', 'escapa del globo'), 'It grows again when warmed.', 'What does cold do to air?']], hint: E('Cooling', 'Enfriar') }
    ]
  });
})();
