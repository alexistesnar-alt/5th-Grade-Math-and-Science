/* Skill Builders · Science Unit 4 · Water, Weather and Climate (NC ESS.5.1.1, ESS.5.1.2, ESS.5.1.3, ESS.5.1.4) · © 2026 Alexis Tesnar */
(function () {
  var E = SB.E, A5 = SB.A5, P1 = 'ESS.5.1.4', W1 = 'ESS.5.1.1', W2 = 'ESS.5.1.2', W3 = 'ESS.5.1.3';
  SB.unit({
    n: 'sci-u4', label: 'Science Unit 4', title: E('Water, Weather and Climate'), std: 'ESS.5.1.1 · 1.2 · 1.3 · 1.4', std0: P1, sendUnit: 'Science 4',
    lessons: [
      { id: 'W1', from: [1, 2, 3, 4, 5], prac: ['W4p1', 'W4p2'], title: E('The water cycle'), std: P1,
        anim: A5.cycle('The water cycle', [
          { e: '☀️', t: 'Evaporation', c: '#C2410C', cap: E('The sun heats water. Liquid water becomes <b>water vapor</b> (a gas): <b>evaporation</b>.') },
          { e: '☁️', t: 'Condensation', c: '#1D4ED8', cap: E('High up, vapor cools and turns into tiny droplets: <b>condensation</b>. Clouds and fog form.') },
          { e: '🌧️', t: 'Precipitation', c: '#0F766E', cap: E('Droplets join and fall as rain, snow, sleet or hail: <b>precipitation</b>.') },
          { e: '🏞️', t: 'Collection', c: '#15803D', cap: E('Water <b>collects</b> in oceans, lakes, rivers and underground. Then the cycle repeats.') }]),
        hook: 'The fog in the Smoky Mountains is water that has been on an amazing trip!',
        big: E('The <b>sun</b> powers the water cycle. Water <b>evaporates</b> (liquid → gas), <b>condenses</b> (gas → liquid droplets in clouds and fog), falls as <b>precipitation</b>, and <b>collects</b>. Heating makes water evaporate; cooling makes it condense.'),
        words: [[E('Evaporation'), E('liquid water changing to water vapor')], [E('Condensation'), E('water vapor cooling into liquid drops')], [E('Precipitation'), E('water falling from clouds')]],
        watch: E('Water drops on a cold glass come from the air (condensation), not from inside the glass.'),
        walk: { prob: E('Where does the water in mountain fog come from?'), steps: [
          { q: E('First, water from lakes and plants...'), ch: [E('evaporates into the air'), [E('freezes'), 'Freezing is liquid to solid.', 'How does water get into the air?']], ln: 'Evaporation' },
          { q: E('When the vapor cools near the mountain, it...'), ch: [E('condenses into tiny droplets'), [E('evaporates again'), 'Cooling does the opposite of evaporating.', 'What does cooling do to vapor?']], ln: 'Condensation' },
          { q: E('Fog is...'), ch: [E('a cloud near the ground'), [E('smoke'), 'It is made of water droplets.', 'What are clouds made of?']], ln: 'Fog = cloud at ground level' }] },
        checks: [
          { id: 'W1c1', std: P1, q: E('What powers the water cycle?'), ch: [E('the sun'), [E('the moon'), 'The moon pulls tides, but heat comes from the sun.', 'What heats water?'], [E('wind'), 'Wind helps, but the energy comes from the sun.', 'What heats water?']], hint: E('Heat') },
          { id: 'W1c2', std: P1, q: E('A puddle disappears on a sunny day. This is...'), ch: [E('evaporation'), [E('condensation'), 'Condensation makes drops appear.', 'Did the water go into the air?'], [E('precipitation'), 'That is water falling.', 'Did water go up or come down?']], hint: E('Liquid → gas') },
          { id: 'W1c3', std: P1, q: E('Rain, snow and hail are all...'), ch: [E('precipitation'), [E('evaporation'), 'They fall from clouds.', 'What is water falling called?']], hint: E('Falling water') }],
        can: E('describe the water cycle.'),
        recap: [E('Evaporation: heat, liquid → gas'), E('Condensation: cooling, gas → droplets'), E('Precipitation, then collection')] },

      { id: 'W2', from: [6, 7], prac: ['W4p3', 'W4p4'], title: E('Weather or climate?'), std: W1,
        anim: A5.sort2('Weather or climate?', 'Weather (today)', 'Climate (many years)', [
          { side: 0, e: '🌧️', t: 'It is raining now.', cap: E('“It is raining now.” Right now: <b>weather</b>.') },
          { side: 1, e: '🌴', t: 'Florida winters are mild.', cap: E('A pattern over many years: <b>climate</b>.') },
          { side: 0, e: '🌡️', t: 'High of 75°F tomorrow.', cap: E('A forecast for one day: <b>weather</b>.') },
          { side: 1, e: '🏜️', t: 'Deserts get little rain.', cap: E('Average conditions over years: <b>climate</b>.') }]),
        hook: 'Is a snowy day in Raleigh weather or climate? Let’s find out!',
        big: E('<b>Weather</b> is the condition of the air at a <b>certain time and place</b>: temperature, precipitation, wind, clouds. <b>Climate</b> is the <b>average weather</b> of a place over <b>many years</b>. Weather changes day to day; climate changes very slowly.'),
        words: [[E('Weather'), E('conditions now: hot, rainy, windy')], [E('Climate'), E('average weather over many years')], [E('Season'), E('a part of the year with typical weather')]],
        watch: E('One cold day does not change a place’s climate.'),
        walk: { prob: E('“North Carolina summers are usually hot and humid.” Weather or climate?'), steps: [
          { q: E('Is it about one day or many years?'), ch: [E('many years'), [E('one day'), '“Usually” means a pattern.', 'What does “usually” tell you?']], ln: 'A pattern over years' },
          { q: E('So it is...'), ch: [E('climate'), [E('weather'), 'Weather is one time and place.', 'Is it about right now?']], ln: 'Climate' },
          { q: E('Which would be weather?'), ch: [E('“It is 95°F in Raleigh today.”'), [E('“Raleigh summers average 89°F.”'), 'An average is climate.', 'Which is about one day?']], ln: 'Weather: today' }] },
        checks: [
          { id: 'W2c1', std: W1, q: E('“There is a thunderstorm this afternoon.” This is...'), ch: [E('weather'), [E('climate'), 'It is about this afternoon.', 'Now or many years?']], hint: E('Right now') },
          { id: 'W2c2', std: W1, q: E('Climate describes...'), ch: [E('average weather over many years'), [E('the weather today'), 'That is weather.', 'How long a time?']], hint: E('Long time') },
          { id: 'W2c3', std: W1, q: E('Places near the ocean usually have...'), ch: [E('milder temperatures'), [E('more extreme temperatures'), 'Water heats and cools slowly, so it keeps temperatures steady.', 'Does the ocean change temperature fast?']], hint: E('Water changes slowly') }],
        can: E('tell weather from climate.'),
        recap: [E('Weather: now'), E('Climate: years'), E('Oceans make climate milder')] },

      { id: 'W3', from: [8, 9, 10, 11, 12, 13, 14], prac: ['W4p5', 'W4p6'], title: E('Predicting the weather'), std: W2,
        anim: A5.chain('Clues to the weather', [
          { e: '⬇️', t: 'Pressure falls', sub: 'barometer', cap: E('<b>Falling</b> air pressure often means clouds and <b>stormy</b> weather are coming.') },
          { e: '⬆️', t: 'Pressure rises', sub: 'barometer', cap: E('<b>Rising</b> pressure usually means <b>clear, fair</b> weather.') },
          { e: '⛅', t: 'Cumulus', sub: 'puffy: fair', cap: E('Puffy white <b>cumulus</b> clouds: fair weather (tall dark ones can bring storms).') },
          { e: '🌫️', t: 'Stratus', sub: 'gray layers', cap: E('Flat gray <b>stratus</b> layers: drizzle or light rain.') },
          { e: '🪶', t: 'Cirrus', sub: 'wispy, high', cap: E('Thin wispy <b>cirrus</b> high up: weather may change soon.') }]),
        hook: 'Meteorologists are weather detectives. They use clues like air pressure and clouds!',
        big: E('Forecasters use <b>tools and clues</b>: a <b>barometer</b> (air pressure), <b>thermometer</b> (temperature), <b>anemometer</b> (wind speed), <b>rain gauge</b>, and <b>cloud types</b>. <b>Low pressure</b> usually brings clouds and rain; <b>high pressure</b> brings clear skies. When <b>air masses</b> meet at a <b>front</b>, the weather changes.'),
        words: [[E('Air pressure'), E('the weight of air pushing down')], [E('Front'), E('where two air masses meet')], [E('Meteorologist'), E('a scientist who studies weather')]],
        watch: E('A barometer measures pressure, not temperature.'),
        walk: { prob: E('The barometer is dropping and thick gray clouds are moving in. Forecast?'), steps: [
          { q: E('Falling pressure means...'), ch: [E('stormy weather may come'), [E('clear skies'), 'Clear skies come with rising pressure.', 'Which way is it moving?']], ln: 'Low pressure → clouds, rain' },
          { q: E('Thick gray clouds add evidence for...'), ch: [E('rain'), [E('sunshine'), 'Gray layers block the sun.', 'What do gray clouds bring?']], ln: 'Clouds → rain' },
          { q: E('Best forecast:'), ch: [E('Rain is likely. Bring an umbrella.'), [E('Sunny all day'), 'Both clues point to rain.', 'What do the clues say?']], ln: 'Rain likely' }] },
        checks: [
          { id: 'W3c1', std: W2, q: E('Which tool measures wind speed?'), ch: [E('anemometer'), [E('barometer'), 'A barometer measures air pressure.', 'Which one spins in the wind?'], [E('thermometer'), 'That measures temperature.', 'Which one spins?']], hint: E('It spins') },
          { id: 'W3c2', std: W2, q: E('Rising air pressure usually means...'), ch: [E('fair, clear weather'), [E('a storm is coming'), 'Storms come with falling pressure.', 'Which way is it going?']], hint: E('High = clear') },
          { id: 'W3c3', std: W2, q: E('Where two air masses meet is called a...'), ch: [E('front'), [E('climate'), 'Climate is long-term weather.', 'What is the boundary called?'], [E('cycle'), 'A cycle repeats.', 'What is the boundary called?']], hint: E('Weather changes there') }],
        can: E('use air pressure, clouds and tools to predict weather.'),
        recap: [E('Low pressure → rain'), E('High pressure → clear'), E('Clouds and fronts are clues')] },

      { id: 'W4', from: [15, 16], prac: ['W4p7', 'W4p8'], title: E('The Gulf Stream and global patterns'), std: W3,
        anim: A5.chain('How the Gulf Stream warms NC', [
          { e: '🌴', t: 'Gulf of Mexico', sub: 'warm water', cap: E('Warm water starts near the Gulf of Mexico and the Caribbean.') },
          { e: '➡️', t: 'Gulf Stream', sub: 'ocean current', cap: E('The <b>Gulf Stream</b> is an <b>ocean current</b> that carries that warm water north.') },
          { e: '🏖️', t: 'NC coast', sub: 'milder, wetter', cap: E('It passes near the <b>NC coast</b>, warming the air and adding moisture: milder winters, and fuel for storms.') },
          { e: '🌬️', t: 'Jet stream', sub: 'high winds', cap: E('High above, the <b>jet stream</b> steers weather systems from <b>west to east</b> across the U.S.') }]),
        hook: 'A river inside the ocean helps decide North Carolina’s weather. Really!',
        big: E('<b>Ocean currents</b> like the <b>Gulf Stream</b> move warm or cold water around the Earth and affect the weather and climate of nearby land. The <b>jet stream</b>, fast winds high in the sky, moves weather across the U.S. mostly from <b>west to east</b>.'),
        words: [[E('Ocean current'), E('a river of moving water in the ocean')], [E('Jet stream'), E('fast winds high in the atmosphere')]],
        watch: E('In the U.S., weather usually moves from <b>west to east</b>, so look west to see what is coming.'),
        walk: { prob: E('Why are winters on the NC coast milder than in the NC mountains?'), steps: [
          { q: E('What flows near the NC coast?'), ch: [E('the warm Gulf Stream'), [E('a cold current from the Arctic'), 'The Gulf Stream is warm.', 'Where does the Gulf Stream come from?']], ln: 'Warm Gulf Stream' },
          { q: E('Warm water does what to the air above it?'), ch: [E('warms it'), [E('cools it'), 'Warm water gives off heat.', 'Which way does heat move?']], ln: 'Warms the air' },
          { q: E('The mountains are colder also because they are...'), ch: [E('higher up'), [E('closer to the ocean'), 'They are far from the ocean.', 'What changes as you go up a mountain?']], ln: 'Higher elevation = colder' }] },
        checks: [
          { id: 'W4c1', std: W3, q: E('The Gulf Stream is a...'), ch: [E('warm ocean current'), [E('cold wind'), 'It is water, and it is warm.', 'Is it in the ocean?'], [E('river on land'), 'It is in the ocean.', 'Where does it flow?']], hint: E('In the Atlantic') },
          { id: 'W4c2', std: W3, q: E('Weather in the U.S. usually moves...'), ch: [E('west to east'), [E('east to west'), 'The jet stream blows from the west.', 'Which way does the jet stream blow?']], hint: E('Jet stream') },
          { id: 'W4c3', std: W3, q: E('A storm is over Tennessee (west of NC). It will most likely...'), ch: [E('move toward NC'), [E('move away from NC'), 'Weather moves west to east.', 'Which way is NC from Tennessee?']], hint: E('West to east') }],
        can: E('explain how ocean currents and the jet stream affect weather.'),
        recap: [E('Gulf Stream warms the coast'), E('Jet stream moves weather west → east'), E('Elevation and water affect climate')] }
    ],
    practice: [
      { id: 'W4p1', std: P1, q: E('Water drops form on a cold glass. This is...'), ch: [E('condensation'), [E('evaporation'), 'Water is coming OUT of the air.', 'Is vapor turning to liquid?']], hint: E('Gas → liquid') },
      { id: 'W4p2', std: P1, q: E('What makes water vapor condense into clouds?'), ch: [E('cooling'), [E('heating'), 'Heating makes water evaporate.', 'What happens high in the sky?']], hint: E('Colder up high') },
      { id: 'W4p3', std: W1, q: E('“It snowed 3 inches last night.” This is...'), ch: [E('weather'), [E('climate'), 'It is about one night.', 'One time or many years?']], hint: E('One time') },
      { id: 'W4p4', std: W1, q: E('Which describes climate?'), ch: [E('Seattle is rainy most of the year.'), [E('It is windy right now.'), 'That is right now.', 'Which is a long pattern?']], hint: E('Pattern') },
      { id: 'W4p5', std: W2, q: E('Which tool measures air pressure?'), ch: [E('barometer'), [E('rain gauge'), 'That measures rain.', 'Which one shows pressure?']], hint: E('Baro = pressure') },
      { id: 'W4p6', std: W2, q: E('Thin, wispy clouds high in the sky are...'), ch: [E('cirrus'), [E('cumulus'), 'Cumulus are puffy.', 'Which are wispy?'], [E('stratus'), 'Stratus are flat gray layers.', 'Which are wispy?']], hint: E('Like feathers') },
      { id: 'W4p7', std: W3, q: E('Ocean currents move...'), ch: [E('warm and cold water around Earth'), [E('only sand'), 'They move water and heat.', 'What do they carry?']], hint: E('Water and heat') },
      { id: 'W4p8', std: W3, q: E('Why does the NC coast get milder winters than the mountains?'), ch: [E('the warm Gulf Stream and lower elevation'), [E('the coast is closer to the North Pole'), 'It is not farther north.', 'What warm water is nearby?']], hint: E('Warm current') }
    ]
  });
})();
