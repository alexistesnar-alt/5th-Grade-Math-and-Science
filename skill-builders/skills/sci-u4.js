/* Skill Builders · Science Unit 4 · Water, Weather and Climate (NC ESS.5.1.1, ESS.5.1.2, ESS.5.1.3, ESS.5.1.4) · © 2026 Alexis Tesnar */
(function () {
  var E = SB.E, A5 = SB.A5, P1 = 'ESS.5.1.4', W1 = 'ESS.5.1.1', W2 = 'ESS.5.1.2', W3 = 'ESS.5.1.3';
  SB.unit({
    n: 'sci-u4', label: 'Science Unit 4', title: E('Water, Weather and Climate', 'Agua, tiempo y clima'), std: 'ESS.5.1.1 · 1.2 · 1.3 · 1.4', std0: P1, sendUnit: 'Science 4',
    lessons: [
      { id: 'W1', from: [1, 2, 3, 4, 5], prac: ['W4p1', 'W4p2'], title: E('The water cycle', 'El ciclo del agua'), std: P1,
        anim: A5.cycle('The water cycle', [
          { e: '☀️', t: 'Evaporation', c: '#C2410C', cap: E('The sun heats water. Liquid water becomes <b>water vapor</b> (a gas): <b>evaporation</b>.', 'El sol calienta el agua y se vuelve <b>vapor</b>: <b>evaporación</b>.') },
          { e: '☁️', t: 'Condensation', c: '#1D4ED8', cap: E('High up, vapor cools and turns into tiny droplets: <b>condensation</b>. Clouds and fog form.', 'El vapor se enfría y forma gotitas: <b>condensación</b>.') },
          { e: '🌧️', t: 'Precipitation', c: '#0F766E', cap: E('Droplets join and fall as rain, snow, sleet or hail: <b>precipitation</b>.', 'Las gotas caen: <b>precipitación</b>.') },
          { e: '🏞️', t: 'Collection', c: '#15803D', cap: E('Water <b>collects</b> in oceans, lakes, rivers and underground. Then the cycle repeats.', 'El agua se <b>acumula</b> y el ciclo se repite.') }]),
        hook: 'The fog in the Smoky Mountains is water that has been on an amazing trip!',
        big: E('The <b>sun</b> powers the water cycle. Water <b>evaporates</b> (liquid → gas), <b>condenses</b> (gas → liquid droplets in clouds and fog), falls as <b>precipitation</b>, and <b>collects</b>. Heating makes water evaporate; cooling makes it condense.', 'El <b>sol</b> mueve el ciclo del agua: <b>evaporación</b>, <b>condensación</b>, <b>precipitación</b> y <b>acumulación</b>.'),
        words: [[E('Evaporation', 'Evaporación'), E('liquid water changing to water vapor', 'el agua líquida se vuelve vapor')], [E('Condensation', 'Condensación'), E('water vapor cooling into liquid drops', 'el vapor se enfría y forma gotas')], [E('Precipitation', 'Precipitación'), E('water falling from clouds', 'agua que cae de las nubes')]],
        watch: E('Water drops on a cold glass come from the air (condensation), not from inside the glass.', 'Las gotas en un vaso frío vienen del aire.'),
        walk: { prob: E('Where does the water in mountain fog come from?', '¿De dónde viene el agua de la niebla?'), steps: [
          { q: E('First, water from lakes and plants...', 'Primero, el agua de lagos y plantas...'), ch: [E('evaporates into the air', 'se evapora al aire'), [E('freezes', 'se congela'), 'Freezing is liquid to solid.', 'How does water get into the air?']], ln: 'Evaporation' },
          { q: E('When the vapor cools near the mountain, it...', 'Cuando el vapor se enfría, se...'), ch: [E('condenses into tiny droplets', 'condensa en gotitas'), [E('evaporates again', 'evapora otra vez'), 'Cooling does the opposite of evaporating.', 'What does cooling do to vapor?']], ln: 'Condensation' },
          { q: E('Fog is...', 'La niebla es...'), ch: [E('a cloud near the ground', 'una nube cerca del suelo'), [E('smoke', 'humo'), 'It is made of water droplets.', 'What are clouds made of?']], ln: 'Fog = cloud at ground level' }] },
        checks: [
          { id: 'W1c1', std: P1, q: E('What powers the water cycle?', '¿Qué mueve el ciclo del agua?'), ch: [E('the sun', 'el sol'), [E('the moon', 'la luna'), 'The moon pulls tides, but heat comes from the sun.', 'What heats water?'], [E('wind', 'el viento'), 'Wind helps, but the energy comes from the sun.', 'What heats water?']], hint: E('Heat', 'Calor') },
          { id: 'W1c2', std: P1, q: E('A puddle disappears on a sunny day. This is...', 'Un charco desaparece en un día soleado. Es...'), ch: [E('evaporation', 'evaporación'), [E('condensation', 'condensación'), 'Condensation makes drops appear.', 'Did the water go into the air?'], [E('precipitation', 'precipitación'), 'That is water falling.', 'Did water go up or come down?']], hint: E('Liquid → gas', 'Líquido → gas') },
          { id: 'W1c3', std: P1, q: E('Rain, snow and hail are all...', 'La lluvia, la nieve y el granizo son...'), ch: [E('precipitation', 'precipitación'), [E('evaporation', 'evaporación'), 'They fall from clouds.', 'What is water falling called?']], hint: E('Falling water', 'Agua que cae') }],
        can: E('describe the water cycle.', 'describir el ciclo del agua.'),
        recap: [E('Evaporation: heat, liquid → gas', 'Evaporación: calor'), E('Condensation: cooling, gas → droplets', 'Condensación: enfriar'), E('Precipitation, then collection', 'Precipitación y acumulación')] },

      { id: 'W2', from: [6, 7], prac: ['W4p3', 'W4p4'], title: E('Weather or climate?', '¿Tiempo o clima?'), std: W1,
        anim: A5.sort2('Weather or climate?', 'Weather (today)', 'Climate (many years)', [
          { side: 0, e: '🌧️', t: 'It is raining now.', cap: E('“It is raining now.” Right now: <b>weather</b>.', '“Está lloviendo.” Ahora: <b>tiempo</b>.') },
          { side: 1, e: '🌴', t: 'Florida winters are mild.', cap: E('A pattern over many years: <b>climate</b>.', 'Un patrón de muchos años: <b>clima</b>.') },
          { side: 0, e: '🌡️', t: 'High of 75°F tomorrow.', cap: E('A forecast for one day: <b>weather</b>.', 'Pronóstico de un día: <b>tiempo</b>.') },
          { side: 1, e: '🏜️', t: 'Deserts get little rain.', cap: E('Average conditions over years: <b>climate</b>.', 'Condiciones promedio: <b>clima</b>.') }]),
        hook: 'Is a snowy day in Raleigh weather or climate? Let’s find out!',
        big: E('<b>Weather</b> is the condition of the air at a <b>certain time and place</b>: temperature, precipitation, wind, clouds. <b>Climate</b> is the <b>average weather</b> of a place over <b>many years</b>. Weather changes day to day; climate changes very slowly.', 'El <b>tiempo</b> es cómo está el aire <b>ahora</b>. El <b>clima</b> es el <b>promedio</b> de muchos años.'),
        words: [[E('Weather', 'Tiempo'), E('conditions now: hot, rainy, windy', 'condiciones de ahora')], [E('Climate', 'Clima'), E('average weather over many years', 'el tiempo promedio de muchos años')], [E('Season', 'Estación'), E('a part of the year with typical weather', 'una parte del año')]],
        watch: E('One cold day does not change a place’s climate.', 'Un día frío no cambia el clima.'),
        walk: { prob: E('“North Carolina summers are usually hot and humid.” Weather or climate?', '“Los veranos de Carolina del Norte suelen ser calurosos.” ¿Tiempo o clima?'), steps: [
          { q: E('Is it about one day or many years?', '¿Un día o muchos años?'), ch: [E('many years', 'muchos años'), [E('one day', 'un día'), '“Usually” means a pattern.', 'What does “usually” tell you?']], ln: 'A pattern over years' },
          { q: E('So it is...', 'Entonces es...'), ch: [E('climate', 'clima'), [E('weather', 'tiempo'), 'Weather is one time and place.', 'Is it about right now?']], ln: 'Climate' },
          { q: E('Which would be weather?', '¿Cuál sería tiempo?'), ch: [E('“It is 95°F in Raleigh today.”', '“Hoy hace 95°F en Raleigh.”'), [E('“Raleigh summers average 89°F.”', '“El promedio de verano es 89°F.”'), 'An average is climate.', 'Which is about one day?']], ln: 'Weather: today' }] },
        checks: [
          { id: 'W2c1', std: W1, q: E('“There is a thunderstorm this afternoon.” This is...', '“Hay tormenta esta tarde.” Esto es...'), ch: [E('weather', 'tiempo'), [E('climate', 'clima'), 'It is about this afternoon.', 'Now or many years?']], hint: E('Right now', 'Ahora') },
          { id: 'W2c2', std: W1, q: E('Climate describes...', 'El clima describe...'), ch: [E('average weather over many years', 'el tiempo promedio de muchos años'), [E('the weather today', 'el tiempo de hoy'), 'That is weather.', 'How long a time?']], hint: E('Long time', 'Mucho tiempo') },
          { id: 'W2c3', std: W1, q: E('Places near the ocean usually have...', 'Los lugares cerca del mar suelen tener...'), ch: [E('milder temperatures', 'temperaturas más suaves'), [E('more extreme temperatures', 'temperaturas más extremas'), 'Water heats and cools slowly, so it keeps temperatures steady.', 'Does the ocean change temperature fast?']], hint: E('Water changes slowly', 'El agua cambia despacio') }],
        can: E('tell weather from climate.', 'distinguir tiempo y clima.'),
        recap: [E('Weather: now', 'Tiempo: ahora'), E('Climate: years', 'Clima: años'), E('Oceans make climate milder', 'El mar suaviza el clima')] },

      { id: 'W3', from: [8, 9, 10, 11, 12, 13, 14], prac: ['W4p5', 'W4p6'], title: E('Predicting the weather', 'Pronosticar el tiempo'), std: W2,
        anim: A5.chain('Clues to the weather', [
          { e: '⬇️', t: 'Pressure falls', sub: 'barometer', cap: E('<b>Falling</b> air pressure often means clouds and <b>stormy</b> weather are coming.', 'La presión que <b>baja</b> anuncia <b>tormentas</b>.') },
          { e: '⬆️', t: 'Pressure rises', sub: 'barometer', cap: E('<b>Rising</b> pressure usually means <b>clear, fair</b> weather.', 'La presión que <b>sube</b>: tiempo <b>despejado</b>.') },
          { e: '⛅', t: 'Cumulus', sub: 'puffy: fair', cap: E('Puffy white <b>cumulus</b> clouds: fair weather (tall dark ones can bring storms).', '<b>Cúmulos</b>: buen tiempo.') },
          { e: '🌫️', t: 'Stratus', sub: 'gray layers', cap: E('Flat gray <b>stratus</b> layers: drizzle or light rain.', '<b>Estratos</b>: llovizna.') },
          { e: '🪶', t: 'Cirrus', sub: 'wispy, high', cap: E('Thin wispy <b>cirrus</b> high up: weather may change soon.', '<b>Cirros</b>: el tiempo puede cambiar.') }]),
        hook: 'Meteorologists are weather detectives. They use clues like air pressure and clouds!',
        big: E('Forecasters use <b>tools and clues</b>: a <b>barometer</b> (air pressure), <b>thermometer</b> (temperature), <b>anemometer</b> (wind speed), <b>rain gauge</b>, and <b>cloud types</b>. <b>Low pressure</b> usually brings clouds and rain; <b>high pressure</b> brings clear skies. When <b>air masses</b> meet at a <b>front</b>, the weather changes.', 'Se usan <b>barómetro</b>, <b>termómetro</b>, <b>anemómetro</b>, <b>pluviómetro</b> y las <b>nubes</b>. <b>Baja presión</b>: lluvia. <b>Alta presión</b>: despejado.'),
        words: [[E('Air pressure', 'Presión del aire'), E('the weight of air pushing down', 'el peso del aire que empuja')], [E('Front', 'Frente'), E('where two air masses meet', 'donde se juntan dos masas de aire')], [E('Meteorologist', 'Meteorólogo'), E('a scientist who studies weather', 'científico del tiempo')]],
        watch: E('A barometer measures pressure, not temperature.', 'El barómetro mide presión, no temperatura.'),
        walk: { prob: E('The barometer is dropping and thick gray clouds are moving in. Forecast?', 'El barómetro baja y llegan nubes grises. ¿Pronóstico?'), steps: [
          { q: E('Falling pressure means...', 'La presión que baja significa...'), ch: [E('stormy weather may come', 'puede venir tormenta'), [E('clear skies', 'cielo despejado'), 'Clear skies come with rising pressure.', 'Which way is it moving?']], ln: 'Low pressure → clouds, rain' },
          { q: E('Thick gray clouds add evidence for...', 'Nubes grises indican...'), ch: [E('rain', 'lluvia'), [E('sunshine', 'sol'), 'Gray layers block the sun and bring rain.', 'What do gray clouds bring?']], ln: 'Clouds → rain' },
          { q: E('Best forecast:', 'Mejor pronóstico:'), ch: [E('Rain is likely. Bring an umbrella.', 'Probable lluvia. Lleva paraguas.'), [E('Sunny all day', 'Soleado todo el día'), 'Both clues point to rain.', 'What do the clues say?']], ln: 'Rain likely' }] },
        checks: [
          { id: 'W3c1', std: W2, q: E('Which tool measures wind speed?', '¿Qué mide la velocidad del viento?'), ch: [E('anemometer', 'anemómetro'), [E('barometer', 'barómetro'), 'A barometer measures air pressure.', 'Which one spins in the wind?'], [E('thermometer', 'termómetro'), 'That measures temperature.', 'Which one spins?']], hint: E('It spins', 'Gira') },
          { id: 'W3c2', std: W2, q: E('Rising air pressure usually means...', 'Presión que sube significa...'), ch: [E('fair, clear weather', 'tiempo bueno y despejado'), [E('a storm is coming', 'viene tormenta'), 'Storms come with falling pressure.', 'Which way is it going?']], hint: E('High = clear', 'Alta = despejado') },
          { id: 'W3c3', std: W2, q: E('Where two air masses meet is called a...', 'Donde se juntan dos masas de aire es un...'), ch: [E('front', 'frente'), [E('climate', 'clima'), 'Climate is long-term weather.', 'What is the boundary called?'], [E('cycle', 'ciclo'), 'A cycle repeats.', 'What is the boundary called?']], hint: E('Weather changes there', 'Allí cambia el tiempo') }],
        can: E('use air pressure, clouds and tools to predict weather.', 'pronosticar el tiempo con presión, nubes e instrumentos.'),
        recap: [E('Low pressure → rain', 'Baja presión → lluvia'), E('High pressure → clear', 'Alta presión → despejado'), E('Clouds and fronts are clues', 'Nubes y frentes son pistas')] },

      { id: 'W4', from: [15, 16], prac: ['W4p7', 'W4p8'], title: E('The Gulf Stream and global patterns', 'La Corriente del Golfo'), std: W3,
        anim: A5.chain('How the Gulf Stream warms NC', [
          { e: '🌴', t: 'Gulf of Mexico', sub: 'warm water', cap: E('Warm water starts near the Gulf of Mexico and the Caribbean.', 'El agua caliente empieza en el Golfo de México.') },
          { e: '➡️', t: 'Gulf Stream', sub: 'ocean current', cap: E('The <b>Gulf Stream</b> is an <b>ocean current</b> that carries that warm water north.', 'La <b>Corriente del Golfo</b> lleva agua caliente al norte.') },
          { e: '🏖️', t: 'NC coast', sub: 'milder, wetter', cap: E('It passes near the <b>NC coast</b>, warming the air and adding moisture: milder winters, and fuel for storms.', 'Pasa cerca de la <b>costa de Carolina del Norte</b>: inviernos suaves.') },
          { e: '🌬️', t: 'Jet stream', sub: 'high winds', cap: E('High above, the <b>jet stream</b> steers weather systems from <b>west to east</b> across the U.S.', 'La <b>corriente en chorro</b> mueve el tiempo de <b>oeste a este</b>.') }]),
        hook: 'A river inside the ocean helps decide North Carolina’s weather. Really!',
        big: E('<b>Ocean currents</b> like the <b>Gulf Stream</b> move warm or cold water around the Earth and affect the weather and climate of nearby land. The <b>jet stream</b>, fast winds high in the sky, moves weather across the U.S. mostly from <b>west to east</b>.', 'Las <b>corrientes oceánicas</b> como la <b>Corriente del Golfo</b> afectan el clima. La <b>corriente en chorro</b> mueve el tiempo de <b>oeste a este</b>.'),
        words: [[E('Ocean current', 'Corriente oceánica'), E('a river of moving water in the ocean', 'un río de agua en el océano')], [E('Jet stream', 'Corriente en chorro'), E('fast winds high in the atmosphere', 'vientos rápidos muy altos')]],
        watch: E('In the U.S., weather usually moves from <b>west to east</b>, so look west to see what is coming.', 'El tiempo suele venir del <b>oeste</b>.'),
        walk: { prob: E('Why are winters on the NC coast milder than in the NC mountains?', '¿Por qué los inviernos son más suaves en la costa que en las montañas?'), steps: [
          { q: E('What flows near the NC coast?', '¿Qué fluye cerca de la costa?'), ch: [E('the warm Gulf Stream', 'la cálida Corriente del Golfo'), [E('a cold current from the Arctic', 'una corriente fría del Ártico'), 'The Gulf Stream is warm.', 'Where does the Gulf Stream come from?']], ln: 'Warm Gulf Stream' },
          { q: E('Warm water does what to the air above it?', '¿Qué hace el agua caliente al aire?'), ch: [E('warms it', 'lo calienta'), [E('cools it', 'lo enfría'), 'Warm water gives off heat.', 'Which way does heat move?']], ln: 'Warms the air' },
          { q: E('The mountains are colder also because they are...', 'Las montañas son más frías también por estar...'), ch: [E('higher up', 'más altas'), [E('closer to the ocean', 'más cerca del mar'), 'They are far from the ocean.', 'What changes as you go up a mountain?']], ln: 'Higher elevation = colder' }] },
        checks: [
          { id: 'W4c1', std: W3, q: E('The Gulf Stream is a...', 'La Corriente del Golfo es...'), ch: [E('warm ocean current', 'una corriente oceánica cálida'), [E('cold wind', 'un viento frío'), 'It is water, and it is warm.', 'Is it in the ocean?'], [E('river on land', 'un río en tierra'), 'It is in the ocean.', 'Where does it flow?']], hint: E('In the Atlantic', 'En el Atlántico') },
          { id: 'W4c2', std: W3, q: E('Weather in the U.S. usually moves...', 'El tiempo en EE. UU. se mueve...'), ch: [E('west to east', 'de oeste a este'), [E('east to west', 'de este a oeste'), 'The jet stream blows from the west.', 'Which way does the jet stream blow?']], hint: E('Jet stream', 'Corriente en chorro') },
          { id: 'W4c3', std: W3, q: E('A storm is over Tennessee (west of NC). It will most likely...', 'Hay una tormenta en Tennessee (al oeste). Probablemente...'), ch: [E('move toward NC', 'irá hacia Carolina del Norte'), [E('move away from NC', 'se alejará'), 'Weather moves west to east.', 'Which way is NC from Tennessee?']], hint: E('West to east', 'Oeste a este') }],
        can: E('explain how ocean currents and the jet stream affect weather.', 'explicar cómo afectan las corrientes y la corriente en chorro.'),
        recap: [E('Gulf Stream warms the coast', 'La Corriente del Golfo calienta la costa'), E('Jet stream moves weather west → east', 'La corriente en chorro mueve el tiempo'), E('Elevation and water affect climate', 'La altura y el agua afectan el clima')] }
    ],
    practice: [
      { id: 'W4p1', std: P1, q: E('Water drops form on a cold glass. This is...', 'Gotas en un vaso frío. Es...'), ch: [E('condensation', 'condensación'), [E('evaporation', 'evaporación'), 'Water is coming OUT of the air.', 'Is vapor turning to liquid?']], hint: E('Gas → liquid', 'Gas → líquido') },
      { id: 'W4p2', std: P1, q: E('What makes water vapor condense into clouds?', '¿Qué hace que el vapor se condense?'), ch: [E('cooling', 'enfriarse'), [E('heating', 'calentarse'), 'Heating makes water evaporate.', 'What happens high in the sky?']], hint: E('Colder up high', 'Más frío arriba') },
      { id: 'W4p3', std: W1, q: E('“It snowed 3 inches last night.” This is...', '“Nevó 3 pulgadas anoche.” Es...'), ch: [E('weather', 'tiempo'), [E('climate', 'clima'), 'It is about one night.', 'One time or many years?']], hint: E('One time', 'Una vez') },
      { id: 'W4p4', std: W1, q: E('Which describes climate?', '¿Cuál describe el clima?'), ch: [E('Seattle is rainy most of the year.', 'Seattle es lluvioso casi todo el año.'), [E('It is windy right now.', 'Hace viento ahora.'), 'That is right now.', 'Which is a long pattern?']], hint: E('Pattern', 'Patrón') },
      { id: 'W4p5', std: W2, q: E('Which tool measures air pressure?', '¿Qué mide la presión del aire?'), ch: [E('barometer', 'barómetro'), [E('rain gauge', 'pluviómetro'), 'That measures rain.', 'Which one shows pressure?']], hint: E('Baro = pressure', 'Baro = presión') },
      { id: 'W4p6', std: W2, q: E('Thin, wispy clouds high in the sky are...', 'Nubes delgadas y altas son...'), ch: [E('cirrus', 'cirros'), [E('cumulus', 'cúmulos'), 'Cumulus are puffy.', 'Which are wispy?'], [E('stratus', 'estratos'), 'Stratus are flat gray layers.', 'Which are wispy?']], hint: E('Like feathers', 'Como plumas') },
      { id: 'W4p7', std: W3, q: E('Ocean currents move...', 'Las corrientes oceánicas mueven...'), ch: [E('warm and cold water around Earth', 'agua cálida y fría por la Tierra'), [E('only sand', 'solo arena'), 'They move water and heat.', 'What do they carry?']], hint: E('Water and heat', 'Agua y calor') },
      { id: 'W4p8', std: W3, q: E('Why does the NC coast get milder winters than the mountains?', '¿Por qué la costa tiene inviernos más suaves?'), ch: [E('the warm Gulf Stream and lower elevation', 'la Corriente del Golfo y menor altura'), [E('the coast is closer to the North Pole', 'la costa está más cerca del Polo Norte'), 'It is not farther north.', 'What warm water is nearby?']], hint: E('Warm current', 'Corriente cálida') }
    ]
  });
})();
