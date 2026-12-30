/* Skill Builders · Science Unit 3 · Ecosystems (NC LS.5.2.1, LS.5.2.2, LS.5.2.3) · © 2026 Alexis Tesnar */
(function () {
  var E = SB.E, A5 = SB.A5, L1 = 'LS.5.2.1', L2 = 'LS.5.2.2', L3 = 'LS.5.2.3';
  SB.unit({
    n: 'sci-u3', label: 'Science Unit 3', title: E('Ecosystems'), std: 'LS.5.2.1 · LS.5.2.2 · LS.5.2.3', std0: L2, sendUnit: 'Science 3',
    lessons: [
      { id: 'E1', from: [1, 2, 3, 4, 5], prac: ['E3p1', 'E3p2'], title: E('Living and nonliving parts'), std: L1,
        anim: A5.sort2('Parts of an ecosystem', 'Biotic (living)', 'Abiotic (nonliving)', [
          { side: 0, e: '🐺', t: 'wolf', cap: E('A wolf is alive: <b>biotic</b>.') },
          { side: 1, e: '☀️', t: 'sunlight', cap: E('Sunlight is not alive: <b>abiotic</b>.') },
          { side: 0, e: '🌲', t: 'pine tree', cap: E('Plants are living: <b>biotic</b>.') },
          { side: 1, e: '💧', t: 'water', cap: E('Water is <b>abiotic</b>.') },
          { side: 1, e: '🪨', t: 'soil and rocks', cap: E('Soil, rocks, air and temperature are <b>abiotic</b> too.') }]),
        hook: 'An ecosystem is everything in one place, the living and the nonliving, working together.',
        big: E('An <b>ecosystem</b> is all the living things (<b>biotic</b>) and nonliving things (<b>abiotic</b>) in an area and how they <b>interact</b>. Living things depend on abiotic factors like sunlight, water, air and soil, and on each other.'),
        words: [[E('Ecosystem'), E('living and nonliving things interacting in an area')], [E('Biotic'), E('living or once living')], [E('Abiotic'), E('never living: water, rock, sunlight')]],
        watch: E('A dead log was once alive, so it is <b>biotic</b>.'),
        walk: { prob: E('In a pond: frogs, water, algae, sunlight, mud. Which are biotic?'), steps: [
          { q: E('Frogs and algae are...'), ch: [E('biotic'), [E('abiotic'), 'They are alive.', 'Do they grow and reproduce?']], ln: 'Biotic: frogs, algae' },
          { q: E('Water, sunlight and mud are...'), ch: [E('abiotic'), [E('biotic'), 'They were never alive.', 'Do they grow and reproduce?']], ln: 'Abiotic: water, sunlight, mud' },
          { q: E('How do algae depend on an abiotic factor?'), ch: [E('They need sunlight to make food'), [E('They eat frogs'), 'Algae are plant-like producers.', 'What do producers need?']], ln: 'Interaction: algae + sunlight' }] },
        checks: [
          { id: 'E1c1', std: L1, q: E('Which is abiotic?'), ch: [E('temperature'), [E('a mushroom'), 'Mushrooms are living.', 'Which was never alive?'], [E('a fallen leaf'), 'It was once alive.', 'Which was never alive?']], hint: E('Never alive') },
          { id: 'E1c2', std: L1, q: E('Which is biotic?'), ch: [E('a beetle'), [E('rain'), 'Rain is water: abiotic.', 'Which is alive?'], [E('a rock'), 'Rocks were never alive.', 'Which is alive?']], hint: E('Alive') },
          { id: 'E1c3', std: L1, q: E('If a river dried up, the fish would...'), ch: [E('die or move'), [E('not be affected'), 'Fish need water to live.', 'What abiotic factor do fish need?']], hint: E('Living things need abiotic factors.') }],
        can: E('identify biotic and abiotic parts of an ecosystem.'),
        recap: [E('Biotic: living or once living'), E('Abiotic: never living'), E('They interact')] },

      { id: 'E2', from: [6, 7, 8, 9], prac: ['E3p3', 'E3p4'], title: E('Land and water ecosystems'), std: L1,
        anim: A5.chain('Kinds of ecosystems', [
          { e: '🌲', t: 'Terrestrial', sub: 'forest, desert, grassland', cap: E('<b>Terrestrial</b> ecosystems are on land: forests, deserts, grasslands.') },
          { e: '🏞️', t: 'Freshwater', sub: 'pond, lake, river', cap: E('<b>Freshwater</b> ecosystems have little salt: ponds, lakes, rivers.') },
          { e: '🌊', t: 'Saltwater', sub: 'ocean, coral reef', cap: E('<b>Saltwater</b> (marine) ecosystems: oceans and coral reefs.') },
          { e: '🦆', t: 'Estuary', sub: 'river meets ocean', cap: E('An <b>estuary</b> is where fresh river water meets salty ocean water, like NC’s sounds.') }]),
        hook: 'North Carolina has mountains, rivers and ocean. That means lots of different ecosystems!',
        big: E('Ecosystems can be <b>terrestrial</b> (land) or <b>aquatic</b> (water). Aquatic ones are <b>freshwater</b> or <b>saltwater</b>. Each has its own abiotic conditions, so different organisms are <b>adapted</b> to live there.'),
        words: [[E('Terrestrial'), E('on land')], [E('Aquatic'), E('in water')], [E('Adaptation'), E('a trait that helps an organism survive where it lives')]],
        watch: E('Most freshwater fish cannot live in the ocean. Salt matters!'),
        walk: { prob: E('A cactus has thick stems that store water. Which ecosystem does it fit?'), steps: [
          { q: E('Storing water helps where water is...'), ch: [E('scarce'), [E('everywhere'), 'Storing water helps when there is little.', 'Why save water?']], ln: 'Little water' },
          { q: E('So the cactus lives in a...'), ch: [E('desert'), [E('coral reef'), 'A reef is underwater.', 'Which has little water?'], [E('pond'), 'A pond is full of water.', 'Which has little water?']], ln: 'Desert (terrestrial)' },
          { q: E('A thick stem for storing water is an...'), ch: [E('adaptation'), [E('abiotic factor'), 'The stem is part of a living thing.', 'What do we call a helpful trait?']], ln: 'Adaptation' }] },
        checks: [
          { id: 'E2c1', std: L1, q: E('A lake is a...'), ch: [E('freshwater ecosystem'), [E('saltwater ecosystem'), 'Lakes have very little salt.', 'Is lake water salty?'], [E('terrestrial ecosystem'), 'A lake is water, not land.', 'Is it land or water?']], hint: E('Not salty') },
          { id: 'E2c2', std: L1, q: E('Which ecosystem has the most salt?'), ch: [E('ocean'), [E('river'), 'Rivers are freshwater.', 'Where is the water salty?'], [E('forest'), 'Forests are on land.', 'Where is the water salty?']], hint: E('Marine') },
          { id: 'E2c3', std: L1, q: E('Webbed feet help a duck...'), ch: [E('swim'), [E('climb trees'), 'Webbed feet push water.', 'Where do ducks spend time?']], hint: E('Adaptation for water') }],
        can: E('compare land and water ecosystems.'),
        recap: [E('Terrestrial = land'), E('Aquatic = fresh or salt water'), E('Adaptations fit the place')] },

      { id: 'E3', from: [10, 11, 12], prac: ['E3p5', 'E3p6'], title: E('Food chains and webs'), std: L2,
        anim: A5.chain('A food chain', [
          { e: '☀️', t: 'Sun', sub: 'energy source', cap: E('Energy starts with the <b>sun</b>.') },
          { e: '🌿', t: 'Grass', sub: 'producer', cap: E('<b>Producers</b> (plants) make their own food from sunlight.') },
          { e: '🐇', t: 'Rabbit', sub: 'herbivore', cap: E('A <b>consumer</b> eats the plant. A rabbit is a herbivore.') },
          { e: '🦊', t: 'Fox', sub: 'carnivore', cap: E('A fox eats the rabbit: another consumer.') },
          { e: '🍄', t: 'Decomposers', sub: 'break down', cap: E('<b>Decomposers</b> (fungi, bacteria, worms) break down dead things and return nutrients to the soil.') }]),
        hook: 'Who eats whom? Follow the energy from the sun to the fox!',
        big: E('<b>Producers</b> make food using sunlight. <b>Consumers</b> eat other organisms (herbivores eat plants, carnivores eat animals, omnivores eat both). <b>Decomposers</b> break down dead material. Arrows in a food chain show the direction <b>energy flows</b>. A <b>food web</b> is many connected chains.'),
        words: [[E('Producer'), E('makes its own food (plants)')], [E('Consumer'), E('eats other living things')], [E('Decomposer'), E('breaks down dead things')]],
        watch: E('The arrow points <b>to the eater</b>: grass → rabbit means the rabbit eats the grass.'),
        walk: { prob: E('Food chain: algae → small fish → heron. Classify each.'), steps: [
          { q: E('Algae are...'), ch: [E('producers'), [E('consumers'), 'Algae make food from sunlight.', 'Do algae eat other things?']], ln: 'Algae: producer' },
          { q: E('The arrow algae → small fish means...'), ch: [E('the fish eats the algae'), [E('the algae eat the fish'), 'Arrows point to the eater.', 'Where does the energy go?']], ln: 'Energy flows to the fish' },
          { q: E('If herons disappeared, small fish would probably...'), ch: [E('increase'), [E('decrease'), 'Fewer predators means more survive.', 'Who eats the fish?']], ln: 'Fish increase' }] },
        checks: [
          { id: 'E3c1', std: L2, q: E('Which is a producer?'), ch: [E('oak tree'), [E('deer'), 'Deer eat plants.', 'Which makes its own food?'], [E('mushroom'), 'Mushrooms are decomposers.', 'Which uses sunlight to make food?']], hint: E('Uses sunlight') },
          { id: 'E3c2', std: L2, q: E('What do decomposers do?'), ch: [E('break down dead things and return nutrients'), [E('make their own food from sunlight and water'), 'That is producers.', 'What happens to dead leaves?'], [E('hunt and eat other live animals every day'), 'That is predators.', 'What breaks down dead things?']], hint: E('Recyclers') },
          { id: 'E3c3', std: L2, q: E('A bear eats berries and fish. It is an...'), ch: [E('omnivore'), [E('herbivore'), 'It eats animals too.', 'Plants AND animals?'], [E('producer'), 'Bears eat food.', 'Does a bear make its own food?']], hint: E('Plants and animals') }],
        can: E('describe roles and energy flow in food chains and webs.'),
        recap: [E('Sun → producer → consumers'), E('Decomposers recycle'), E('Arrows point to the eater')] },

      { id: 'E4', from: [13, 14], prac: ['E3p7', 'E3p8'], title: E('When an ecosystem changes'), std: L3,
        anim: A5.chain('One change, many effects', [
          { e: '🐺', t: 'Wolves removed', cap: E('People remove the wolves from a park.') },
          { e: '🦌', t: 'Elk increase', cap: E('With no predator, <b>elk numbers grow</b>.') },
          { e: '🌱', t: 'Plants eaten', cap: E('Elk eat too many young trees and plants.') },
          { e: '🦫', t: 'Others suffer', cap: E('Beavers and birds lose food and homes. <b>One change spreads through the web.</b>') }]),
        hook: 'What happens when one animal disappears? Everything connected to it changes too!',
        big: E('Organisms in an ecosystem are <b>interdependent</b>: they depend on each other. A change to one part (a new animal, a drought, pollution, people building) can cause <b>changes in other populations</b>. Some changes are natural; some are caused by humans.'),
        words: [[E('Population'), E('all of one kind of organism in an area')], [E('Interdependent'), E('depending on each other')], [E('Invasive species'), E('a new organism that harms an ecosystem')]],
        watch: E('Follow the arrows both ways: a change affects what an animal eats <b>and</b> what eats it.'),
        walk: { prob: E('A drought kills much of the grass in a grassland. What happens?'), steps: [
          { q: E('Animals that eat grass (rabbits) will...'), ch: [E('decrease'), [E('increase'), 'Less food means fewer survive.', 'What do rabbits eat?']], ln: 'Rabbits decrease' },
          { q: E('Foxes that eat rabbits will...'), ch: [E('decrease'), [E('increase'), 'Fewer rabbits means less food for foxes.', 'What do foxes eat?']], ln: 'Foxes decrease' },
          { q: E('A drought is a change in a...'), ch: [E('abiotic factor (water)'), [E('biotic factor'), 'Water is nonliving.', 'Is rain alive?']], ln: 'Abiotic change → biotic effects' }] },
        checks: [
          { id: 'E4c1', std: L3, q: E('If all the frogs in a pond died, the insects they eat would...'), ch: [E('increase'), [E('decrease'), 'Fewer predators means more insects.', 'Who eats the insects?']], hint: E('Fewer predators') },
          { id: 'E4c2', std: L3, q: E('Which is a human-caused change?'), ch: [E('building a parking lot over a field'), [E('lightning that starts a forest fire'), 'Lightning is natural.', 'Which did people do?'], [E('a hurricane that floods a field'), 'Hurricanes are natural.', 'Which did people do?']], hint: E('People did it') },
          { id: 'E4c3', std: L3, q: E('Why can a new invasive species cause problems?'), ch: [E('It competes with native organisms for food and space'), [E('It makes the weather change'), 'Species do not change the weather.', 'What do organisms compete for?']], hint: E('Competition') }],
        can: E('predict how changes affect an ecosystem.'),
        recap: [E('Organisms depend on each other'), E('One change spreads'), E('Natural or human causes')] }
    ],
    practice: [
      { id: 'E3p1', std: L1, q: E('Air is...'), ch: [E('abiotic'), [E('biotic'), 'Air is not alive.', 'Was it ever alive?']], hint: E('Never alive') },
      { id: 'E3p2', std: L1, q: E('An ecosystem includes...'), ch: [E('living and nonliving things'), [E('animals, but no plants'), 'Plants, water and soil are part of it too.', 'What else is there?'], [E('plants, but no animals'), 'Animals and abiotic factors too.', 'What else is there?']], hint: E('Everything in an area') },
      { id: 'E3p3', std: L1, q: E('A coral reef is a...'), ch: [E('saltwater ecosystem'), [E('freshwater ecosystem'), 'Reefs are in the ocean.', 'Is ocean water salty?']], hint: E('Ocean') },
      { id: 'E3p4', std: L1, q: E('Thick fur helps a polar bear survive the cold. This is an...'), ch: [E('adaptation'), [E('acquired trait'), 'It is inherited and helps it survive.', 'What do we call a helpful trait?']], hint: E('Helps survive') },
      { id: 'E3p5', std: L2, q: E('In grass → grasshopper → bird, the grasshopper is a...'), ch: [E('consumer'), [E('producer'), 'It eats grass.', 'Does it make its own food?'], [E('decomposer'), 'It eats living grass.', 'Does it break down dead things?']], hint: E('It eats') },
      { id: 'E3p6', std: L2, q: E('Where does the energy in a food chain start?'), ch: [E('the sun'), [E('the soil'), 'Plants use sunlight.', 'What do producers use?'], [E('the top predator'), 'Predators get energy last.', 'What do producers use?']], hint: E('Producers use it') },
      { id: 'E3p7', std: L3, q: E('Many hawks move into an area. The mouse population will likely...'), ch: [E('decrease'), [E('increase'), 'More predators eat more mice.', 'Who eats mice?']], hint: E('More predators') },
      { id: 'E3p8', std: L3, q: E('Polluted water kills the algae in a lake. Small fish that eat algae will...'), ch: [E('decrease'), [E('increase'), 'Less food means fewer fish.', 'What do they eat?']], hint: E('Less food') }
    ]
  });
})();
