/* Skill Builders · Science Unit 6 · Heat and Materials (NC PS.5.1.3) · © 2026 Alexis Tesnar */
(function () {
  var E = SB.E, A5 = SB.A5, H1 = 'PS.5.1.3', H2 = 'PS.5.1.3';
  SB.unit({
    n: 'sci-u6', label: 'Science Unit 6', title: E('Heat and Materials'), std: 'PS.5.1.3', std0: H1, sendUnit: 'Science 6',
    lessons: [
      { id: 'Q1', from: [1, 2, 3], prac: ['Q6p1', 'Q6p2'], title: E('Heat moves from hot to cold'), std: H1,
        anim: A5.chain('Three ways heat moves', [
          { e: '🍳', t: 'Conduction', sub: 'touching', cap: E('<b>Conduction</b>: heat moves through things that <b>touch</b>, like a pan on a stove.') },
          { e: '♨️', t: 'Convection', sub: 'moving liquid or air', cap: E('<b>Convection</b>: warm liquid or air <b>rises</b> and cool sinks, carrying heat around.') },
          { e: '☀️', t: 'Radiation', sub: 'through space', cap: E('<b>Radiation</b>: heat travels as waves, even through empty space, like sunlight.') }]),
        hook: 'Can you fry an egg on a sidewalk? It depends on how heat moves!',
        big: E('<b>Heat</b> is energy that moves from <b>warmer</b> things to <b>cooler</b> things until they are the same temperature. It moves by <b>conduction</b> (touching), <b>convection</b> (moving liquids or gases) and <b>radiation</b> (waves, like from the sun).'),
        words: [[E('Heat'), E('energy that moves because of a temperature difference')], [E('Temperature'), E('how hot or cold something is')], [E('Conduction'), E('heat moving by touch')]],
        watch: E('Cold does not move into your hand. <b>Heat moves out</b> of your hand into the ice.'),
        walk: { prob: E('A metal spoon sits in hot soup. Soon the handle is hot. Why?'), steps: [
          { q: E('Heat moves from...'), ch: [E('the soup to the spoon'), [E('the spoon to the soup'), 'Heat flows from hot to cold.', 'Which is hotter at first?']], ln: 'Hot soup → cooler spoon' },
          { q: E('It travels up the spoon by...'), ch: [E('conduction'), [E('radiation'), 'The spoon is touching, so heat passes through it.', 'Is the heat moving through a solid?'], [E('convection'), 'Convection needs moving liquid or gas.', 'Is the spoon moving?']], ln: 'Conduction through metal' },
          { q: E('It stops when...'), ch: [E('both are the same temperature'), [E('the spoon melts'), 'The soup is not hot enough to melt metal.', 'When does heat stop flowing?']], ln: 'Equal temperatures' }] },
        checks: [
          { id: 'Q1c1', std: H1, q: E('The sun warms your face. This is...'), ch: [E('radiation'), [E('conduction'), 'You are not touching the sun.', 'How does heat cross space?'], [E('convection'), 'There is no moving air carrying it from the sun.', 'How does heat cross space?']], hint: E('Through space') },
          { id: 'Q1c2', std: H1, q: E('Warm air rising from a heater and circling the room is...'), ch: [E('convection'), [E('conduction'), 'The air is moving and carrying heat.', 'Is a fluid moving?']], hint: E('Moving air') },
          { id: 'Q1c3', std: H1, q: E('You hold an ice cube. Which is true?'), ch: [E('Heat moves from your hand into the ice.'), [E('Cold moves from the ice into your hand.'), 'Only heat moves, from warm to cool.', 'Which is warmer?']], hint: E('Warm → cool') }],
        can: E('explain how heat moves.'),
        recap: [E('Hot → cold'), E('Conduction, convection, radiation'), E('Stops at equal temperature')] },

      { id: 'Q2', from: [4, 5], prac: ['Q6p3', 'Q6p4'], title: E('Conductors and insulators'), std: H2,
        anim: A5.sort2('Heat moves...', 'Conductors (easily)', 'Insulators (slowly)', [
          { side: 0, e: '🥄', t: 'metal spoon', cap: E('Metal lets heat pass easily: a <b>conductor</b>.') },
          { side: 1, e: '🧤', t: 'wool mitten', cap: E('Wool slows heat: an <b>insulator</b>.') },
          { side: 0, e: '🍳', t: 'aluminum pan', cap: E('Pans are metal so heat reaches the food.') },
          { side: 1, e: '🥤', t: 'foam cup', cap: E('Foam keeps drinks hot or cold: <b>insulator</b>.') },
          { side: 1, e: '🪵', t: 'wooden handle', cap: E('Wood and plastic handles protect your hand.') }]),
        hook: 'Does a mitten make your hand warm? Or does it just keep your heat in?',
        big: E('A <b>conductor</b> lets heat move through it <b>easily</b> (metals). An <b>insulator</b> <b>slows</b> heat down (wood, plastic, foam, wool, air). Insulators do not make heat; they keep heat <b>in</b> or <b>out</b>.'),
        words: [[E('Conductor'), E('lets heat move easily')], [E('Insulator'), E('slows the movement of heat')]],
        watch: E('A mitten does not create heat. It <b>traps your body heat</b>.'),
        walk: { prob: E('A thermometer in a mitten reads the same as the room. Why?'), steps: [
          { q: E('Does a mitten make heat?'), ch: [E('no'), [E('yes'), 'If it did, the thermometer would go up.', 'Did the temperature rise?']], ln: 'No heat source' },
          { q: E('Where does the warmth come from when you wear it?'), ch: [E('your body'), [E('the wool'), 'Wool has no heat of its own.', 'What is warm?']], ln: 'Body heat' },
          { q: E('The mitten is an...'), ch: [E('insulator: it slows heat leaving'), [E('conductor: it adds heat'), 'Conductors let heat escape fast.', 'Does it slow or speed heat?']], ln: 'Insulator' }] },
        checks: [
          { id: 'Q2c1', std: H2, q: E('Which is the best conductor?'), ch: [E('copper'), [E('rubber'), 'Rubber is an insulator.', 'Which is a metal?'], [E('cotton'), 'Cotton is an insulator.', 'Which is a metal?']], hint: E('Metal') },
          { id: 'Q2c2', std: H2, q: E('Why do pot handles often have plastic or wood?'), ch: [E('They are insulators that protect your hand'), [E('They are good conductors'), 'Good conductors would burn you.', 'Do you want heat in your hand?']], hint: E('Protection') },
          { id: 'Q2c3', std: H2, q: E('To keep ice from melting longest, wrap it in...'), ch: [E('foam'), [E('aluminum foil'), 'Metal lets heat in quickly.', 'Which slows heat?']], hint: E('Insulator') }],
        can: E('compare conductors and insulators.'),
        recap: [E('Conductors: heat moves easily (metal)'), E('Insulators slow heat'), E('Insulators keep heat in or out')] },

      { id: 'Q3', from: [6, 7, 8, 9], prac: ['Q6p5', 'Q6p6'], title: E('Heating and cooling change materials'), std: H2,
        anim: A5.steps('Heat changes materials', [
          { t: 'Heat → particles move faster', cap: E('When something is heated, its tiny particles move <b>faster</b> and spread out.') },
          { t: 'Most things expand when heated', cap: E('Most materials <b>expand</b> (get bigger) when heated. That is why bridges have gaps.') },
          { t: 'Most things contract when cooled', cap: E('They <b>contract</b> (get smaller) when cooled.') },
          { t: 'Enough heat → melt; enough cooling → freeze', cap: E('Enough heating can <b>melt</b> a solid. Enough cooling can <b>freeze</b> a liquid.') }]),
        hook: 'Why do sidewalks have cracks on purpose? Heat is the answer!',
        big: E('Heating makes particles move faster, so most materials <b>expand</b>; cooling makes them <b>contract</b>. Enough heat or cooling changes the <b>state</b> (melting, freezing, boiling). Engineers choose materials by how they react to heat: a cooler needs good insulators.'),
        words: [[E('Expand'), E('get bigger')], [E('Contract'), E('get smaller')], [E('State of matter'), E('solid, liquid or gas')]],
        watch: E('Water is special: it <b>expands</b> when it freezes. That is why ice floats.'),
        walk: { prob: E('A tight metal jar lid will not open. You run hot water over it. Why does that help?'), steps: [
          { q: E('Heating the metal lid makes it...'), ch: [E('expand'), [E('contract'), 'Heating makes particles spread out.', 'Bigger or smaller?']], ln: 'Lid expands' },
          { q: E('Metal is a good...'), ch: [E('conductor, so it heats fast'), [E('insulator'), 'Metal lets heat in quickly.', 'Does metal heat fast?']], ln: 'Heats quickly' },
          { q: E('So the lid...'), ch: [E('gets a little looser and opens'), [E('gets tighter'), 'It got a bit bigger.', 'What happens when the lid gets bigger?']], ln: 'Looser lid' }] },
        checks: [
          { id: 'Q3c1', std: H2, q: E('Most materials do what when heated?'), ch: [E('expand'), [E('contract'), 'Contracting happens when cooled.', 'Do particles spread out or squeeze in?']], hint: E('Get bigger') },
          { id: 'Q3c2', std: H2, q: E('Why do bridges have small gaps?'), ch: [E('so they can expand in hot weather without cracking'), [E('to let water through'), 'The gaps are about size changes.', 'What happens to metal on hot days?']], hint: E('Expansion') },
          { id: 'Q3c3', std: H2, q: E('Which would make the best cooler walls?'), ch: [E('foam with air pockets'), [E('thin metal'), 'Metal is a conductor.', 'Which slows heat?']], hint: E('Insulator') }],
        can: E('explain how heating and cooling change materials.'),
        recap: [E('Heat: expand'), E('Cool: contract'), E('Choose materials for the job')] }
    ],
    practice: [
      { id: 'Q6p1', std: H1, q: E('A pan on a stove gets hot by...'), ch: [E('conduction'), [E('radiation'), 'The pan is touching the burner.', 'Is it touching?']], hint: E('Touching') },
      { id: 'Q6p2', std: H1, q: E('Heat always moves from...'), ch: [E('warmer to cooler'), [E('cooler to warmer'), 'Heat flows downhill in temperature.', 'Which way?']], hint: E('Hot → cold') },
      { id: 'Q6p3', std: H2, q: E('Which is an insulator?'), ch: [E('plastic'), [E('iron'), 'Iron is a metal conductor.', 'Which slows heat?'], [E('aluminum'), 'Aluminum is a metal conductor.', 'Which slows heat?']], hint: E('Not metal') },
      { id: 'Q6p4', std: H2, q: E('A wool blanket keeps you warm because it...'), ch: [E('slows heat leaving your body'), [E('makes its own heat'), 'Blankets do not make heat.', 'Where does the heat come from?']], hint: E('Traps heat') },
      { id: 'Q6p5', std: H2, q: E('Power lines sag more on hot days because metal...'), ch: [E('expands'), [E('contracts'), 'Heat makes it longer.', 'Does heat make it longer or shorter?']], hint: E('Gets longer') },
      { id: 'Q6p6', std: H2, q: E('A balloon put in the freezer gets smaller because the air...'), ch: [E('contracts when cooled'), [E('escapes through the balloon'), 'It grows again when warmed.', 'What does cold do to air?']], hint: E('Cooling') }
    ]
  });
})();
