/* Skill Builders · Science Unit 8 · End-of-Year Review (all 5th grade science) · © 2026 Alexis Tesnar */
(function () {
  var E = SB.E, A5 = SB.A5;
  SB.unit({
    n: 'sci-u8', label: 'Science Unit 8', title: E('End-of-Year Review'), std: '5th grade science review', std0: 'LS.5.1.2', sendUnit: 'Science 8',
    lessons: [
      { id: 'Z1', from: [1, 2], prac: ['Z8p1', 'Z8p2'], title: E('Body systems and traits'), std: 'LS.5.1.2 · LS.5.3.2',
        anim: A5.levels('Living things review', [
          { e: '🔬', t: 'Cells', cap: E('All living things are made of <b>cells</b>.') },
          { e: '🫀', t: 'Organs', cap: E('Cells → tissues → <b>organs</b>.') },
          { e: '🔁', t: 'Systems working together', cap: E('Organ systems <b>work together</b>: lungs + heart deliver oxygen; digestion + blood deliver nutrients.') },
          { e: '🧬', t: 'Traits from parents', cap: E('Offspring <b>inherit</b> traits from parents. Learned and acquired traits are not inherited.') }]),
        hook: 'Could a person live on Planet Zorion? First, what does a body need?',
        big: E('Organ systems <b>work together</b> to keep an organism alive: respiratory + circulatory (oxygen), digestive + circulatory (nutrients), nervous + muscular + skeletal (movement). Traits can be <b>inherited</b> (from parents) or <b>acquired/learned</b> (from life).'),
        words: [[E('Organ system'), E('organs working together')], [E('Inherited'), E('from parents')]],
        watch: E('A behavior can be inherited too: instincts!'),
        walk: { prob: E('On Zorion the air has less oxygen. Which systems would work harder?'), steps: [
          { q: E('Which system takes in oxygen?'), ch: [E('respiratory'), [E('digestive'), 'Digestion handles food.', 'Which uses the lungs?']], ln: 'Respiratory: breathe faster' },
          { q: E('Which system carries oxygen to cells?'), ch: [E('circulatory'), [E('skeletal'), 'Bones do not carry oxygen.', 'What moves blood?']], ln: 'Circulatory: heart beats faster' },
          { q: E('This shows that systems...'), ch: [E('depend on each other'), [E('work alone'), 'Both had to change together.', 'Did one system change alone?']], ln: 'Systems work together' }] },
        checks: [
          { id: 'Z1c1', std: 'LS.5.1.2', q: E('Which system sends messages through the body?'), ch: [E('nervous'), [E('digestive'), 'Digestion breaks down food.', 'Which uses the brain?'], [E('skeletal'), 'The skeleton supports.', 'Which uses the brain?']], hint: E('Brain and nerves') },
          { id: 'Z1c2', std: 'LS.5.3.2', q: E('A Zorion creature learns to find water by watching others. This is...'), ch: [E('learned'), [E('inherited'), 'It had to watch others first.', 'Was it born knowing?']], hint: E('Watching others') },
          { id: 'Z1c3', std: 'LS.5.3.2', q: E('Zorion babies have purple spots like both parents. Spots are...'), ch: [E('inherited'), [E('acquired'), 'They came from the parents.', 'Were they born with them?']], hint: E('From parents') }],
        can: E('connect body systems and traits.'),
        recap: [E('Systems work together'), E('Inherited vs acquired/learned')] },

      { id: 'Z2', from: [3], prac: ['Z8p3', 'Z8p4'], title: E('Ecosystems review'), std: 'LS.5.2.2 · LS.5.2.3',
        anim: A5.chain('A Zorion food chain', [
          { e: '☀️', t: 'Sun', cap: E('Energy starts with the star of Zorion.') },
          { e: '🌿', t: 'Glow-moss', sub: 'producer', cap: E('Glow-moss makes its own food: <b>producer</b>.') },
          { e: '🐛', t: 'Zip-bug', sub: 'consumer', cap: E('Zip-bugs eat the moss: <b>consumer</b>.') },
          { e: '🦎', t: 'Tri-lizard', sub: 'consumer', cap: E('Tri-lizards eat zip-bugs.') },
          { e: '🍄', t: 'Decomposers', cap: E('Decomposers recycle nutrients.') }]),
        hook: 'Every ecosystem, even on another planet, follows the same energy rules!',
        big: E('Energy flows <b>sun → producers → consumers</b>; <b>decomposers</b> recycle. Organisms are <b>interdependent</b>: a change in one population affects others. Living things also depend on <b>abiotic</b> factors like water, light and temperature.'),
        words: [[E('Interdependent'), E('depending on each other')]],
        watch: E('Arrows show where energy goes: to the eater.'),
        walk: { prob: E('A disease kills most zip-bugs. Predict the effects.'), steps: [
          { q: E('Glow-moss will...'), ch: [E('increase'), [E('decrease'), 'Fewer bugs eat it.', 'Who eats the moss?']], ln: 'Moss increases' },
          { q: E('Tri-lizards will...'), ch: [E('decrease'), [E('increase'), 'They lose their food.', 'What do lizards eat?']], ln: 'Lizards decrease' },
          { q: E('This shows organisms are...'), ch: [E('interdependent'), [E('independent'), 'One change spread to others.', 'Did the change stay in one place?']], ln: 'Interdependent' }] },
        checks: [
          { id: 'Z2c1', std: 'LS.5.2.2', q: E('Glow-moss is a producer because it...'), ch: [E('makes its own food from light'), [E('eats bugs'), 'Producers do not eat other organisms.', 'How do producers get food?']], hint: E('Uses light') },
          { id: 'Z2c2', std: 'LS.5.2.1', q: E('Which is an abiotic factor on Zorion?'), ch: [E('purple rocks'), [E('tri-lizards'), 'Lizards are alive.', 'Which was never alive?'], [E('glow-moss'), 'Moss is alive.', 'Which was never alive?']], hint: E('Never alive') },
          { id: 'Z2c3', std: 'LS.5.2.2', q: E('What returns nutrients to Zorion’s soil?'), ch: [E('decomposers'), [E('producers'), 'Producers use nutrients.', 'What breaks down dead things?']], hint: E('Recyclers') }],
        can: E('apply ecosystem ideas to a new place.'),
        recap: [E('Sun → producers → consumers'), E('Decomposers recycle'), E('Changes spread')] },

      { id: 'Z3', from: [4, 5], prac: ['Z8p5', 'Z8p6'], title: E('Weather and water review'), std: 'ESS.5.1.4 · ESS.5.1.2',
        anim: A5.cycle('Water cycle review', [
          { e: '☀️', t: 'Evaporation', c: '#C2410C', cap: E('Heat → <b>evaporation</b>.') },
          { e: '☁️', t: 'Condensation', c: '#1D4ED8', cap: E('Cooling → <b>condensation</b> (clouds).') },
          { e: '🌧️', t: 'Precipitation', c: '#0F766E', cap: E('<b>Precipitation</b> falls.') },
          { e: '🏞️', t: 'Collection', c: '#15803D', cap: E('Water <b>collects</b> and the cycle repeats.') }]),
        hook: 'Does Zorion have weather? If it has water and a sun, it does!',
        big: E('The sun drives the <b>water cycle</b>. <b>Falling pressure</b> and thick clouds often mean rain; <b>rising pressure</b> means clear skies. <b>Weather</b> is short-term; <b>climate</b> is the long-term average.'),
        words: [[E('Barometer'), E('measures air pressure')]],
        watch: E('Weather is today; climate is the pattern over years.'),
        walk: { prob: E('Zorion’s barometer is falling and clouds are building. Forecast?'), steps: [
          { q: E('Falling pressure suggests...'), ch: [E('stormy weather'), [E('clear skies'), 'Clear skies come with rising pressure.', 'Which way is it moving?']], ln: 'Storms likely' },
          { q: E('Clouds form by...'), ch: [E('condensation'), [E('evaporation'), 'Evaporation makes vapor; cooling makes clouds.', 'What makes droplets?']], ln: 'Condensation' },
          { q: E('Forecast:'), ch: [E('rain likely'), [E('sunny and dry'), 'Both clues point to rain.', 'What do the clues say?']], ln: 'Rain likely' }] },
        checks: [
          { id: 'Z3c1', std: 'ESS.5.1.4', q: E('Water vapor turning into cloud droplets is...'), ch: [E('condensation'), [E('precipitation'), 'Precipitation is falling water.', 'Gas → liquid is...?']], hint: E('Gas → liquid') },
          { id: 'Z3c2', std: 'ESS.5.1.1', q: E('“Zorion is cold most of the year.” This is...'), ch: [E('climate'), [E('weather'), 'It is a long pattern.', 'One day or most of the year?']], hint: E('Pattern') },
          { id: 'Z3c3', std: 'ESS.5.1.2', q: E('Which tool measures rainfall?'), ch: [E('rain gauge'), [E('anemometer'), 'That measures wind.', 'Which collects rain?']], hint: E('Collects rain') }],
        can: E('apply water cycle and weather ideas.'),
        recap: [E('Sun drives the water cycle'), E('Pressure and clouds predict weather'), E('Weather ≠ climate')] },

      { id: 'Z4', from: [6, 7, 8, 9], prac: ['Z8p7', 'Z8p8'], title: E('Matter, heat and motion review'), std: 'PS.5.1.1 · PS.5.1.3 · PS.5.2.1',
        anim: A5.steps('Physical science review', [
          { t: 'Chemical change → new substance', cap: E('A chemical change makes a <b>new substance</b>; mass is <b>conserved</b>.') },
          { t: 'Heat flows hot → cold', cap: E('Heat moves by conduction, convection and radiation. Metals conduct; foam insulates.') },
          { t: 'Unbalanced force → motion changes', cap: E('Unbalanced forces change motion; friction slows; more mass needs more force.') },
          { t: 'Speed = distance ÷ time', cap: E('<b>Speed = distance ÷ time</b>.') }]),
        hook: 'Can we build and move on Zorion? Matter, heat and forces work the same there!',
        big: E('<b>Physical</b> changes keep the same substance; <b>chemical</b> changes make new ones; <b>mass is conserved</b>. Heat moves from <b>hot to cold</b>; <b>insulators</b> slow it. <b>Unbalanced forces</b> change motion; <b>speed = distance ÷ time</b>.'),
        words: [[E('Conserved'), E('stays the same in total')]],
        watch: E('A lighter result after a reaction usually means a gas escaped.'),
        walk: { prob: E('A Zorion rover goes 90 m in 30 s on smooth rock, then hits sand and slows. Explain.'), steps: [
          { q: E('Speed on smooth rock:'), ch: ['3 m/s', ['2,700 m/s', 'Divide distance by time.', 'What is 90 ÷ 30?'], ['60 m/s', 'Divide, do not subtract.', 'What is 90 ÷ 30?']], ln: '90 ÷ 30 = 3 m/s' },
          { q: E('Why does sand slow it?'), ch: [E('more friction'), [E('less gravity'), 'Gravity does not change on sand.', 'What force acts between surfaces?']], ln: 'More friction' },
          { q: E('Slowing down means the forces are...'), ch: [E('unbalanced'), [E('balanced'), 'Its motion is changing.', 'Is the motion changing?']], ln: 'Unbalanced' }] },
        checks: [
          { id: 'Z4c1', std: 'PS.5.1.1', q: E('Zorion metal turns black and flaky in the air. This is...'), ch: [E('a chemical change'), [E('a physical change'), 'A new substance formed.', 'Like rust?']], hint: E('Like rust') },
          { id: 'Z4c2', std: 'PS.5.1.3', q: E('To keep astronauts warm on cold Zorion, suits should be made of...'), ch: [E('good insulators'), [E('good conductors'), 'Conductors let body heat escape.', 'What keeps heat in?']], hint: E('Keep heat in') },
          { id: 'Z4c3', std: 'PS.5.2.2', q: E('A rock rolls 15 m in 5 s. Speed (m/s)?'), ans: 3, miss: [[75, 'Divide.', 'What is 15 ÷ 5?']], hint: '15 ÷ 5' }],
        can: E('apply matter, heat and motion ideas.'),
        recap: [E('Physical vs chemical; mass conserved'), E('Heat: hot → cold'), E('Forces change motion')] }
    ],
    practice: [
      { id: 'Z8p1', std: 'LS.5.1.1', q: E('Order: which is between tissue and organ system?'), ch: [E('organ'), [E('cell'), 'Cells are smaller than tissues.', 'What are tissues part of?']], hint: E('cell → tissue → ? → system') },
      { id: 'Z8p2', std: 'LS.5.3.2', q: E('A scar from a fall is...'), ch: [E('acquired'), [E('inherited'), 'It came from an injury.', 'Born with it?']], hint: E('From life') },
      { id: 'Z8p3', std: 'LS.5.2.2', q: E('A mushroom is a...'), ch: [E('decomposer'), [E('producer'), 'Mushrooms do not use sunlight to make food.', 'What do they break down?']], hint: E('Breaks down dead things') },
      { id: 'Z8p4', std: 'LS.5.2.3', q: E('If wolves are removed, deer will likely...'), ch: [E('increase'), [E('decrease'), 'Fewer predators.', 'Who eats deer?']], hint: E('Fewer predators') },
      { id: 'Z8p5', std: 'ESS.5.1.4', q: E('Wet clothes dry on a line by...'), ch: [E('evaporation'), [E('condensation'), 'Water is leaving the clothes.', 'Liquid → gas?']], hint: E('Liquid → gas') },
      { id: 'Z8p6', std: 'ESS.5.1.3', q: E('The Gulf Stream makes the NC coast...'), ch: [E('milder in winter'), [E('colder in winter'), 'It carries warm water.', 'Is the current warm or cold?']], hint: E('Warm current') },
      { id: 'Z8p7', std: 'PS.5.1.1', q: E('50 g of sugar dissolves in 100 g of water. Total mass (g)?'), ans: 150, miss: [[100, 'The sugar is still there.', 'Did the sugar disappear?']], hint: '100 + 50' },
      { id: 'Z8p8', std: 'PS.5.2.1', q: E('Forces of 25 N left and 25 N right. The object...'), ch: [E('does not change its motion'), [E('speeds up to the right'), 'The forces are equal.', 'Balanced or unbalanced?']], hint: E('Balanced') }
    ]
  });
})();
