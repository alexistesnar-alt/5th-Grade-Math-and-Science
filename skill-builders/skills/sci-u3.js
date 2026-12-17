/* Skill Builders · Science Unit 3 · Ecosystems (NC LS.5.2.1, LS.5.2.2, LS.5.2.3) · © 2026 Alexis Tesnar */
(function () {
  var E = SB.E, A5 = SB.A5, L1 = 'LS.5.2.1', L2 = 'LS.5.2.2', L3 = 'LS.5.2.3';
  SB.unit({
    n: 'sci-u3', label: 'Science Unit 3', title: E('Ecosystems', 'Ecosistemas'), std: 'LS.5.2.1 · LS.5.2.2 · LS.5.2.3', std0: L2, sendUnit: 'Science 3',
    lessons: [
      { id: 'E1', from: [1, 2, 3, 4, 5], prac: ['E3p1', 'E3p2'], title: E('Living and nonliving parts', 'Partes vivas y no vivas'), std: L1,
        anim: A5.sort2('Parts of an ecosystem', 'Biotic (living)', 'Abiotic (nonliving)', [
          { side: 0, e: '🐺', t: 'wolf', cap: E('A wolf is alive: <b>biotic</b>.', 'Un lobo está vivo: <b>biótico</b>.') },
          { side: 1, e: '☀️', t: 'sunlight', cap: E('Sunlight is not alive: <b>abiotic</b>.', 'La luz del sol no está viva: <b>abiótico</b>.') },
          { side: 0, e: '🌲', t: 'pine tree', cap: E('Plants are living: <b>biotic</b>.', 'Las plantas viven: <b>biótico</b>.') },
          { side: 1, e: '💧', t: 'water', cap: E('Water is <b>abiotic</b>.', 'El agua es <b>abiótica</b>.') },
          { side: 1, e: '🪨', t: 'soil and rocks', cap: E('Soil, rocks, air and temperature are <b>abiotic</b> too.', 'El suelo, las rocas, el aire son <b>abióticos</b>.') }]),
        hook: 'An ecosystem is everything in one place, the living and the nonliving, working together.',
        big: E('An <b>ecosystem</b> is all the living things (<b>biotic</b>) and nonliving things (<b>abiotic</b>) in an area and how they <b>interact</b>. Living things depend on abiotic factors like sunlight, water, air and soil, and on each other.', 'Un <b>ecosistema</b> son todos los seres vivos (<b>bióticos</b>) y no vivos (<b>abióticos</b>) de un lugar y cómo <b>interactúan</b>.'),
        words: [[E('Ecosystem', 'Ecosistema'), E('living and nonliving things interacting in an area', 'seres vivos y no vivos que interactúan')], [E('Biotic', 'Biótico'), E('living or once living', 'vivo o que estuvo vivo')], [E('Abiotic', 'Abiótico'), E('never living: water, rock, sunlight', 'nunca vivo: agua, roca, sol')]],
        watch: E('A dead log was once alive, so it is <b>biotic</b>.', 'Un tronco muerto estuvo vivo: es <b>biótico</b>.'),
        walk: { prob: E('In a pond: frogs, water, algae, sunlight, mud. Which are biotic?', 'En un estanque: ranas, agua, algas, sol, lodo. ¿Cuáles son bióticos?'), steps: [
          { q: E('Frogs and algae are...', 'Las ranas y las algas son...'), ch: [E('biotic', 'bióticas'), [E('abiotic', 'abióticas'), 'They are alive.', 'Do they grow and reproduce?']], ln: 'Biotic: frogs, algae' },
          { q: E('Water, sunlight and mud are...', 'El agua, el sol y el lodo son...'), ch: [E('abiotic', 'abióticos'), [E('biotic', 'bióticos'), 'They were never alive.', 'Do they grow and reproduce?']], ln: 'Abiotic: water, sunlight, mud' },
          { q: E('How do algae depend on an abiotic factor?', '¿Cómo dependen las algas de algo abiótico?'), ch: [E('They need sunlight to make food', 'Necesitan sol para hacer alimento'), [E('They eat frogs', 'Comen ranas'), 'Algae are plant-like producers.', 'What do producers need?']], ln: 'Interaction: algae + sunlight' }] },
        checks: [
          { id: 'E1c1', std: L1, q: E('Which is abiotic?', '¿Cuál es abiótico?'), ch: [E('temperature', 'la temperatura'), [E('a mushroom', 'un hongo'), 'Mushrooms are living.', 'Which was never alive?'], [E('a fallen leaf', 'una hoja caída'), 'It was once alive.', 'Which was never alive?']], hint: E('Never alive', 'Nunca estuvo vivo') },
          { id: 'E1c2', std: L1, q: E('Which is biotic?', '¿Cuál es biótico?'), ch: [E('a beetle', 'un escarabajo'), [E('rain', 'la lluvia'), 'Rain is water: abiotic.', 'Which is alive?'], [E('a rock', 'una roca'), 'Rocks were never alive.', 'Which is alive?']], hint: E('Alive', 'Vivo') },
          { id: 'E1c3', std: L1, q: E('If a river dried up, the fish would...', 'Si un río se secara, los peces...'), ch: [E('die or move', 'morirían o se irían'), [E('not be affected', 'no se afectarían'), 'Fish need water to live.', 'What abiotic factor do fish need?']], hint: E('Living things need abiotic factors.', 'Los seres vivos necesitan lo abiótico.') }],
        can: E('identify biotic and abiotic parts of an ecosystem.', 'identificar partes bióticas y abióticas.'),
        recap: [E('Biotic: living or once living', 'Biótico: vivo o estuvo vivo'), E('Abiotic: never living', 'Abiótico: nunca vivo'), E('They interact', 'Interactúan')] },

      { id: 'E2', from: [6, 7, 8, 9], prac: ['E3p3', 'E3p4'], title: E('Land and water ecosystems', 'Ecosistemas de tierra y agua'), std: L1,
        anim: A5.chain('Kinds of ecosystems', [
          { e: '🌲', t: 'Terrestrial', sub: 'forest, desert, grassland', cap: E('<b>Terrestrial</b> ecosystems are on land: forests, deserts, grasslands.', '<b>Terrestres</b>: en la tierra.') },
          { e: '🏞️', t: 'Freshwater', sub: 'pond, lake, river', cap: E('<b>Freshwater</b> ecosystems have little salt: ponds, lakes, rivers.', '<b>Agua dulce</b>: estanques, lagos, ríos.') },
          { e: '🌊', t: 'Saltwater', sub: 'ocean, coral reef', cap: E('<b>Saltwater</b> (marine) ecosystems: oceans and coral reefs.', '<b>Agua salada</b>: océanos y arrecifes.') },
          { e: '🦆', t: 'Estuary', sub: 'river meets ocean', cap: E('An <b>estuary</b> is where fresh river water meets salty ocean water, like NC’s sounds.', 'Un <b>estuario</b>: donde el río se une al mar.') }]),
        hook: 'North Carolina has mountains, rivers and ocean. That means lots of different ecosystems!',
        big: E('Ecosystems can be <b>terrestrial</b> (land) or <b>aquatic</b> (water). Aquatic ones are <b>freshwater</b> or <b>saltwater</b>. Each has its own abiotic conditions, so different organisms are <b>adapted</b> to live there.', 'Los ecosistemas son <b>terrestres</b> o <b>acuáticos</b> (agua dulce o salada). Cada uno tiene seres vivos <b>adaptados</b> a sus condiciones.'),
        words: [[E('Terrestrial', 'Terrestre'), E('on land', 'en la tierra')], [E('Aquatic', 'Acuático'), E('in water', 'en el agua')], [E('Adaptation', 'Adaptación'), E('a trait that helps an organism survive where it lives', 'un rasgo que ayuda a sobrevivir')]],
        watch: E('Most freshwater fish cannot live in the ocean. Salt matters!', 'La mayoría de los peces de agua dulce no viven en el mar.'),
        walk: { prob: E('A cactus has thick stems that store water. Which ecosystem does it fit?', 'Un cactus guarda agua en sus tallos. ¿A qué ecosistema pertenece?'), steps: [
          { q: E('Storing water helps where water is...', 'Guardar agua ayuda donde el agua es...'), ch: [E('scarce', 'escasa'), [E('everywhere', 'abundante'), 'Storing water helps when there is little.', 'Why save water?']], ln: 'Little water' },
          { q: E('So the cactus lives in a...', 'Entonces el cactus vive en un...'), ch: [E('desert', 'desierto'), [E('coral reef', 'arrecife'), 'A reef is underwater.', 'Which has little water?'], [E('pond', 'estanque'), 'A pond is full of water.', 'Which has little water?']], ln: 'Desert (terrestrial)' },
          { q: E('A thick stem for storing water is an...', 'Un tallo grueso para guardar agua es una...'), ch: [E('adaptation', 'adaptación'), [E('abiotic factor', 'factor abiótico'), 'The stem is part of a living thing.', 'What do we call a helpful trait?']], ln: 'Adaptation' }] },
        checks: [
          { id: 'E2c1', std: L1, q: E('A lake is a...', 'Un lago es un ecosistema...'), ch: [E('freshwater ecosystem', 'de agua dulce'), [E('saltwater ecosystem', 'de agua salada'), 'Lakes have very little salt.', 'Is lake water salty?'], [E('terrestrial ecosystem', 'terrestre'), 'A lake is water, not land.', 'Is it land or water?']], hint: E('Not salty', 'No salado') },
          { id: 'E2c2', std: L1, q: E('Which ecosystem has the most salt?', '¿Cuál tiene más sal?'), ch: [E('ocean', 'el océano'), [E('river', 'el río'), 'Rivers are freshwater.', 'Where is the water salty?'], [E('forest', 'el bosque'), 'Forests are on land.', 'Where is the water salty?']], hint: E('Marine', 'Marino') },
          { id: 'E2c3', std: L1, q: E('Webbed feet help a duck...', 'Las patas palmeadas ayudan a un pato a...'), ch: [E('swim', 'nadar'), [E('climb trees', 'trepar árboles'), 'Webbed feet push water.', 'Where do ducks spend time?']], hint: E('Adaptation for water', 'Adaptación para el agua') }],
        can: E('compare land and water ecosystems.', 'comparar ecosistemas de tierra y agua.'),
        recap: [E('Terrestrial = land', 'Terrestre = tierra'), E('Aquatic = fresh or salt water', 'Acuático = dulce o salada'), E('Adaptations fit the place', 'Adaptaciones según el lugar')] },

      { id: 'E3', from: [10, 11, 12], prac: ['E3p5', 'E3p6'], title: E('Food chains and webs', 'Cadenas y redes alimentarias'), std: L2,
        anim: A5.chain('A food chain', [
          { e: '☀️', t: 'Sun', sub: 'energy source', cap: E('Energy starts with the <b>sun</b>.', 'La energía empieza con el <b>sol</b>.') },
          { e: '🌿', t: 'Grass', sub: 'producer', cap: E('<b>Producers</b> (plants) make their own food from sunlight.', 'Los <b>productores</b> hacen su alimento.') },
          { e: '🐇', t: 'Rabbit', sub: 'herbivore', cap: E('A <b>consumer</b> eats the plant. A rabbit is a herbivore.', 'Un <b>consumidor</b> come la planta.') },
          { e: '🦊', t: 'Fox', sub: 'carnivore', cap: E('A fox eats the rabbit: another consumer.', 'El zorro come al conejo.') },
          { e: '🍄', t: 'Decomposers', sub: 'break down', cap: E('<b>Decomposers</b> (fungi, bacteria, worms) break down dead things and return nutrients to the soil.', 'Los <b>descomponedores</b> devuelven nutrientes al suelo.') }]),
        hook: 'Who eats whom? Follow the energy from the sun to the fox!',
        big: E('<b>Producers</b> make food using sunlight. <b>Consumers</b> eat other organisms (herbivores eat plants, carnivores eat animals, omnivores eat both). <b>Decomposers</b> break down dead material. Arrows in a food chain show the direction <b>energy flows</b>. A <b>food web</b> is many connected chains.', '<b>Productores</b> hacen alimento con el sol. <b>Consumidores</b> comen otros seres. <b>Descomponedores</b> descomponen lo muerto. Las flechas muestran hacia dónde va la <b>energía</b>.'),
        words: [[E('Producer', 'Productor'), E('makes its own food (plants)', 'hace su propio alimento')], [E('Consumer', 'Consumidor'), E('eats other living things', 'come otros seres vivos')], [E('Decomposer', 'Descomponedor'), E('breaks down dead things', 'descompone lo muerto')]],
        watch: E('The arrow points <b>to the eater</b>: grass → rabbit means the rabbit eats the grass.', 'La flecha apunta <b>al que come</b>.'),
        walk: { prob: E('Food chain: algae → small fish → heron. Classify each.', 'Cadena: algas → pez pequeño → garza. Clasifica.'), steps: [
          { q: E('Algae are...', 'Las algas son...'), ch: [E('producers', 'productoras'), [E('consumers', 'consumidoras'), 'Algae make food from sunlight.', 'Do algae eat other things?']], ln: 'Algae: producer' },
          { q: E('The arrow algae → small fish means...', 'La flecha algas → pez significa...'), ch: [E('the fish eats the algae', 'el pez come algas'), [E('the algae eat the fish', 'las algas comen peces'), 'Arrows point to the eater.', 'Where does the energy go?']], ln: 'Energy flows to the fish' },
          { q: E('If herons disappeared, small fish would probably...', 'Si las garzas desaparecieran, los peces pequeños...'), ch: [E('increase', 'aumentarían'), [E('decrease', 'disminuirían'), 'Fewer predators means more survive.', 'Who eats the fish?']], ln: 'Fish increase' }] },
        checks: [
          { id: 'E3c1', std: L2, q: E('Which is a producer?', '¿Cuál es un productor?'), ch: [E('oak tree', 'roble'), [E('deer', 'venado'), 'Deer eat plants.', 'Which makes its own food?'], [E('mushroom', 'hongo'), 'Mushrooms are decomposers.', 'Which uses sunlight to make food?']], hint: E('Uses sunlight', 'Usa la luz del sol') },
          { id: 'E3c2', std: L2, q: E('What do decomposers do?', '¿Qué hacen los descomponedores?'), ch: [E('break down dead things and return nutrients', 'descomponen lo muerto y devuelven nutrientes'), [E('make food from sunlight', 'hacen alimento con el sol'), 'That is producers.', 'What happens to dead leaves?'], [E('hunt other animals', 'cazan animales'), 'That is predators.', 'What breaks down dead things?']], hint: E('Recyclers', 'Recicladores') },
          { id: 'E3c3', std: L2, q: E('A bear eats berries and fish. It is an...', 'Un oso come bayas y peces. Es un...'), ch: [E('omnivore', 'omnívoro'), [E('herbivore', 'herbívoro'), 'It eats animals too.', 'Plants AND animals?'], [E('producer', 'productor'), 'Bears eat food.', 'Does a bear make its own food?']], hint: E('Plants and animals', 'Plantas y animales') }],
        can: E('describe roles and energy flow in food chains and webs.', 'describir cadenas y redes alimentarias.'),
        recap: [E('Sun → producer → consumers', 'Sol → productor → consumidores'), E('Decomposers recycle', 'Los descomponedores reciclan'), E('Arrows point to the eater', 'Las flechas apuntan al que come')] },

      { id: 'E4', from: [13, 14], prac: ['E3p7', 'E3p8'], title: E('When an ecosystem changes', 'Cuando cambia un ecosistema'), std: L3,
        anim: A5.chain('One change, many effects', [
          { e: '🐺', t: 'Wolves removed', cap: E('People remove the wolves from a park.', 'Se quitan los lobos de un parque.') },
          { e: '🦌', t: 'Elk increase', cap: E('With no predator, <b>elk numbers grow</b>.', 'Sin depredador, <b>aumentan los alces</b>.') },
          { e: '🌱', t: 'Plants eaten', cap: E('Elk eat too many young trees and plants.', 'Los alces comen demasiadas plantas.') },
          { e: '🦫', t: 'Others suffer', cap: E('Beavers and birds lose food and homes. <b>One change spreads through the web.</b>', '<b>Un cambio afecta a toda la red.</b>') }]),
        hook: 'What happens when one animal disappears? Everything connected to it changes too!',
        big: E('Organisms in an ecosystem are <b>interdependent</b>: they depend on each other. A change to one part (a new animal, a drought, pollution, people building) can cause <b>changes in other populations</b>. Some changes are natural; some are caused by humans.', 'Los seres de un ecosistema son <b>interdependientes</b>. Un cambio en una parte puede cambiar <b>otras poblaciones</b>.'),
        words: [[E('Population', 'Población'), E('all of one kind of organism in an area', 'todos los de una especie en un lugar')], [E('Interdependent', 'Interdependiente'), E('depending on each other', 'que dependen unos de otros')], [E('Invasive species', 'Especie invasora'), E('a new organism that harms an ecosystem', 'un ser nuevo que daña el ecosistema')]],
        watch: E('Follow the arrows both ways: a change affects what an animal eats <b>and</b> what eats it.', 'El cambio afecta lo que come <b>y</b> lo que se lo come.'),
        walk: { prob: E('A drought kills much of the grass in a grassland. What happens?', 'Una sequía mata mucho pasto. ¿Qué pasa?'), steps: [
          { q: E('Animals that eat grass (rabbits) will...', 'Los que comen pasto (conejos)...'), ch: [E('decrease', 'disminuyen'), [E('increase', 'aumentan'), 'Less food means fewer survive.', 'What do rabbits eat?']], ln: 'Rabbits decrease' },
          { q: E('Foxes that eat rabbits will...', 'Los zorros que comen conejos...'), ch: [E('decrease', 'disminuyen'), [E('increase', 'aumentan'), 'Fewer rabbits means less food for foxes.', 'What do foxes eat?']], ln: 'Foxes decrease' },
          { q: E('A drought is a change in a...', 'Una sequía es un cambio...'), ch: [E('abiotic factor (water)', 'abiótico (agua)'), [E('biotic factor', 'biótico'), 'Water is nonliving.', 'Is rain alive?']], ln: 'Abiotic change → biotic effects' }] },
        checks: [
          { id: 'E4c1', std: L3, q: E('If all the frogs in a pond died, the insects they eat would...', 'Si murieran todas las ranas, los insectos...'), ch: [E('increase', 'aumentarían'), [E('decrease', 'disminuirían'), 'Fewer predators means more insects.', 'Who eats the insects?']], hint: E('Fewer predators', 'Menos depredadores') },
          { id: 'E4c2', std: L3, q: E('Which is a human-caused change?', '¿Cuál es un cambio causado por personas?'), ch: [E('building a parking lot over a field', 'construir un estacionamiento'), [E('a lightning fire', 'un incendio por rayo'), 'Lightning is natural.', 'Which did people do?'], [E('a hurricane', 'un huracán'), 'Hurricanes are natural.', 'Which did people do?']], hint: E('People did it', 'Lo hicieron personas') },
          { id: 'E4c3', std: L3, q: E('Why can a new invasive species cause problems?', '¿Por qué una especie invasora causa problemas?'), ch: [E('It competes with native organisms for food and space', 'Compite con los nativos por comida y espacio'), [E('It makes the weather change', 'Cambia el clima'), 'Species do not change the weather.', 'What do organisms compete for?']], hint: E('Competition', 'Competencia') }],
        can: E('predict how changes affect an ecosystem.', 'predecir efectos de cambios en un ecosistema.'),
        recap: [E('Organisms depend on each other', 'Dependen unos de otros'), E('One change spreads', 'Un cambio se extiende'), E('Natural or human causes', 'Causas naturales o humanas')] }
    ],
    practice: [
      { id: 'E3p1', std: L1, q: E('Air is...', 'El aire es...'), ch: [E('abiotic', 'abiótico'), [E('biotic', 'biótico'), 'Air is not alive.', 'Was it ever alive?']], hint: E('Never alive', 'Nunca vivo') },
      { id: 'E3p2', std: L1, q: E('An ecosystem includes...', 'Un ecosistema incluye...'), ch: [E('living and nonliving things', 'seres vivos y no vivos'), [E('only animals', 'solo animales'), 'Plants, water and soil are part of it too.', 'What else is there?'], [E('only plants', 'solo plantas'), 'Animals and abiotic factors too.', 'What else is there?']], hint: E('Everything in an area', 'Todo en un lugar') },
      { id: 'E3p3', std: L1, q: E('A coral reef is a...', 'Un arrecife de coral es...'), ch: [E('saltwater ecosystem', 'de agua salada'), [E('freshwater ecosystem', 'de agua dulce'), 'Reefs are in the ocean.', 'Is ocean water salty?']], hint: E('Ocean', 'Océano') },
      { id: 'E3p4', std: L1, q: E('Thick fur helps a polar bear survive the cold. This is an...', 'El pelo grueso ayuda al oso polar. Es una...'), ch: [E('adaptation', 'adaptación'), [E('acquired trait', 'rasgo adquirido'), 'It is inherited and helps it survive.', 'What do we call a helpful trait?']], hint: E('Helps survive', 'Ayuda a sobrevivir') },
      { id: 'E3p5', std: L2, q: E('In grass → grasshopper → bird, the grasshopper is a...', 'En pasto → saltamontes → pájaro, el saltamontes es...'), ch: [E('consumer', 'consumidor'), [E('producer', 'productor'), 'It eats grass.', 'Does it make its own food?'], [E('decomposer', 'descomponedor'), 'It eats living grass.', 'Does it break down dead things?']], hint: E('It eats', 'Come') },
      { id: 'E3p6', std: L2, q: E('Where does the energy in a food chain start?', '¿Dónde empieza la energía?'), ch: [E('the sun', 'el sol'), [E('the soil', 'el suelo'), 'Plants use sunlight.', 'What do producers use?'], [E('the top predator', 'el depredador'), 'Predators get energy last.', 'What do producers use?']], hint: E('Producers use it', 'La usan los productores') },
      { id: 'E3p7', std: L3, q: E('Many hawks move into an area. The mouse population will likely...', 'Llegan muchos halcones. Los ratones...'), ch: [E('decrease', 'disminuirán'), [E('increase', 'aumentarán'), 'More predators eat more mice.', 'Who eats mice?']], hint: E('More predators', 'Más depredadores') },
      { id: 'E3p8', std: L3, q: E('Polluted water kills the algae in a lake. Small fish that eat algae will...', 'El agua contaminada mata las algas. Los peces que las comen...'), ch: [E('decrease', 'disminuirán'), [E('increase', 'aumentarán'), 'Less food means fewer fish.', 'What do they eat?']], hint: E('Less food', 'Menos comida') }
    ]
  });
})();
