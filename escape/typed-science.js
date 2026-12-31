/* Morning work science: every answer is typed. (c) 2026 Alexis Tesnar. All rights reserved.
   A question that names both choices (more or fewer, yes or no) is marked two: students must get two in a row, and a miss brings a new one.
   One line = [question, answer | other right ways to say it, close but wrong words, hint]. The words students need are on the review card they read first. */
(function (root) {
  'use strict';
  var B = {
    web: [
      ['Grass → mouse → owl. The energy in this food chain comes first from the ___.', 'sun|sunlight|the sun', 'grass|mouse|owl|moon|soil', 'It is not a living thing. Plants use it to make food.'],
      ['A sickness kills most of the mice in a field. Soon there will be ___ owls. (more or fewer)', 'fewer|less|not as many', 'more', 'Owls eat mice. What happens when food runs out?'],
      ['A plant makes its own food from sunlight. We call it a ___.', 'producer|producers', 'consumer|decomposer|plant|predator', 'It produces food.'],
      ['A deer gets its energy by eating plants. We call it a ___.', 'consumer|herbivore|primary consumer|plant eater', 'producer|decomposer|predator', 'It does not make food. It consumes food.'],
      ['In a food web, an arrow goes from the rabbit to the fox. It shows which way the ___ moves.', 'energy|food energy', 'rabbit|fox|animal', 'The fox gets it when it eats the rabbit.']],
    dec: [
      ['Mushrooms on a dead log break it down. Mushrooms are a kind of ___.', 'decomposer|decomposers|fungus|fungi', 'producer|consumer|plant', 'They make dead things decompose.'],
      ['Decomposers break down dead things and put ___ back into the soil.', 'nutrients|nutrient|minerals', 'energy|water|sunlight|seeds', 'Plant roots take these in to grow.'],
      ['With no decomposers, dead leaves on the forest floor would pile ___.', 'up', 'down|away', 'The pile would get taller and taller.'],
      ['Fungi and ___ are the two biggest groups of decomposers. One group is too small to see.', 'bacteria|bacterium|germs|microbes', 'plants|worms|insects|viruses', 'Tiny living things. Some of them can make you sick, but most help.'],
      ['Rocks, water and air are part of a pond ecosystem, but they are not living. We call them ___.', 'abiotic|nonliving|non living|abiotic factors', 'biotic|living', 'Biotic means living. Add one letter to the front.']],
    inh: [
      ['A boy has green eyes, just like his mother. His eye color is an ___ trait.', 'inherited|genetic|inherited trait', 'acquired|learned', 'It was passed down from a parent.'],
      ['Traits are passed from parents to offspring in their ___.', 'genes|gene|DNA', 'food|blood|jeans pants', 'It is a short word. It sounds the same as blue pants.'],
      ['Offspring get a mix of genes from how many parents?', '2|two|both|both parents', '1|one|3|three', 'Think of a puppy. Who gives it genes?'],
      ['A cat has orange stripes and a scar. Which one did it inherit?', 'stripes|orange stripes|the orange stripes|orange fur|striped fur', 'scar', 'It was born with one of them.'],
      ['Two purple flowers make seeds. One new plant has white flowers. The parents carried a hidden ___ for white.', 'gene|genes|trait|traits', 'flower|seed|color', 'It is passed from parent to offspring, and sometimes you can not see it.']],
    acq: [
      ['A knight gets a scar on his arm. A scar is an ___ trait.', 'acquired|acquired trait', 'inherited|learned|genetic', 'It happened during his life. He was not born with it.'],
      ['A spider spins a perfect web the very first time. No one taught it. This is an ___.', 'instinct|instincts|instinctive behavior', 'learned|acquired|skill|learned behavior', 'It is born knowing how.'],
      ['A dog sits when you say its name. It practiced for weeks. This is a ___ behavior.', 'learned|taught|trained', 'inherited|instinct|instinctive', 'It came from practice.'],
      ['A man lifts weights and gets strong arms. Will his baby be born with strong arms because of that? (yes or no)', 'no|nope', 'yes', 'Is a trait you get during life passed on in genes?'],
      ['Flowers grew short in a dry garden. Their seeds grew tall in a wet garden. Being short came from too little ___, not from genes.', 'water|rain|moisture', 'sun|soil|sunlight|food', 'What was the first garden missing?']],
    sys: [
      ['A diver breathes in. Her ___ take the oxygen in.', 'lungs|lung|respiratory system', 'heart|stomach|brain|nose', 'You have two of them in your chest.'],
      ['Which system carries oxygen to every cell in your body? The ___ system.', 'circulatory|circulatory system|cardiovascular|circulation', 'respiratory|digestive|nervous|skeletal|muscular', 'It uses the heart and the blood.'],
      ['You touch a hot pipe and pull back fast. The ___ system sent the message.', 'nervous|nervous system|nerve', 'digestive|respiratory|circulatory|skeletal|muscular', 'It uses the brain and nerves.'],
      ['Which system breaks food into nutrients? The ___ system.', 'digestive|digestive system|digestion', 'respiratory|circulatory|nervous|skeletal', 'It uses the stomach and intestines.'],
      ['When you breathe out, your lungs let out carbon ___.', 'dioxide|carbon dioxide|CO2', 'monoxide|oxygen|water', 'Its short name ends with a 2.']],
    team: [
      ['How do muscles move a bone? Do they push it or pull it?', 'pull|pulls|pull it|they pull', 'push|pushes', 'A muscle gets shorter when it works.'],
      ['Which bones protect your heart and lungs? Your ___.', 'ribs|rib|rib cage|ribcage', 'skull|spine|legs|jaw', 'You can feel them on the side of your chest.'],
      ['A diver swims fast. Her heart and lungs speed up because her muscles need more ___.', 'oxygen|air|O2', 'carbon dioxide|bones|sleep', 'It is the gas you breathe in.'],
      ['Your body could not stand up without this system. The ___ system.', 'skeletal|skeletal system|skeleton', 'muscular|nervous|digestive|respiratory|circulatory', 'It is made of bones.'],
      ['Your muscles get their food from the digestive system. What carries it there?', 'blood|the blood|bloodstream|circulatory system|blood vessels|heart', 'bones|air|lungs|nerves', 'It is red and your heart pumps it.']],
    cyc: [
      ['The sun heats the ocean and some water turns into a gas. This is called ___.', 'evaporation|evaporate|evaporating|evaporates', 'condensation|precipitation|transpiration', 'It is what happens when a puddle dries up.'],
      ['Water vapor cools and turns into tiny drops. This is called ___.', 'condensation|condense|condensing|condenses', 'evaporation|precipitation', 'It is why a cold glass gets wet on the outside.'],
      ['Rain, snow, sleet and hail are all kinds of ___.', 'precipitation|precipitate', 'condensation|evaporation|clouds|weather', 'It is water that falls from a cloud.'],
      ['The water cycle gets its energy from the ___.', 'sun|sunlight|heat from the sun', 'moon|ocean|wind|cloud', 'It heats the water.'],
      ['A cloud is not made of smoke. It is made of tiny drops of ___.', 'water|liquid water|water and ice|ice', 'smoke|cotton|vapor|gas', 'It falls on you when the drops get big.']],
    air: [
      ['Which tool measures air pressure?', 'barometer|a barometer', 'thermometer|anemometer|rain gauge|wind vane', 'It is on the review card. It starts with b.'],
      ['The barometer is falling fast. Will the weather get stormy or clear?', 'stormy|storm|storms|rainy|bad', 'clear|calm|sunny|nice', 'Falling pressure means low pressure is coming.'],
      ['Clear, calm weather usually comes with ___ pressure. (high or low)', 'high|high pressure', 'low|low pressure', 'The air is sinking, so clouds can not form.'],
      ['Is the air pressure lower at the beach or on top of a mountain?', 'mountain|on top of a mountain|top of a mountain|mountaintop|the mountain', 'beach', 'Where is there less air above you?'],
      ['Warm air is lighter than cool air. So warm air will ___. (rise or sink)', 'rise|rises|go up', 'sink|sinks|fall|go down', 'Think of a hot air balloon.']],
    chg: [
      ['A tiny insect from another country is killing our hemlock trees. It is an ___ species.', 'invasive|invasive species|invading', 'native|endangered|producer', 'It invaded a place where it does not belong.'],
      ['The hemlock trees by a stream die, so there is less shade. The water gets ___. (warmer or cooler)', 'warmer|warm|hotter', 'cooler|colder|cool|cold', 'More sun hits the water now.'],
      ['Brook trout need cold water. The stream gets warmer each year. Soon there will be ___ trout. (more or fewer)', 'fewer|less|not as many', 'more', 'Is their home getting better or worse for them?'],
      ['All the wolves leave a forest. Wolves eat deer. At first, there will be ___ deer. (more or fewer)', 'more', 'fewer|less', 'Nothing is eating the deer now.'],
      ['Bees disappear from a meadow. Without bees, many plants can not make ___.', 'seeds|seed|fruit|new plants', 'honey|leaves|food|sunlight', 'New plants grow from these.']],
    ene: [
      ['In a forest, which group has the MOST living things? Producers, plant eaters, or predators?', 'producers|producer|plants', 'predators|plant eaters|consumers', 'Energy is lost at each step. Which group is at the first step?'],
      ['A field has many mice but only a few hawks. That is because ___ is lost at each step of a food chain.', 'energy|some energy|food energy', 'water|food web|air', 'It starts with the sun.'],
      ['Grass → grasshopper → frog → snake. Which one gets the LEAST energy from the sun?', 'snake|the snake', 'grass|grasshopper|frog', 'Some is lost at every step. Who is last?'],
      ['Grass → grasshopper → frog → snake. Which one is the producer?', 'grass|the grass', 'grasshopper|frog|snake', 'Which one makes its own food?'],
      ['An animal that hunts and eats other animals is called a ___.', 'predator|predators|carnivore', 'prey|producer|decomposer|herbivore', 'A bobcat and a hawk are both this.']],
    wc: [
      ['It snowed in Asheville this morning. Is that weather or climate?', 'weather', 'climate', 'It tells about one day.'],
      ['Summers in North Carolina are usually hot and humid. Is that weather or climate?', 'climate', 'weather', 'It tells what is usual, year after year.'],
      ['A warm city has one very cold day. Did its climate change? (yes or no)', 'no|nope', 'yes', 'Climate is the pattern over many years.'],
      ['To find the climate of a town, scientists study its weather data for many ___.', 'years|year|decades', 'days|hours|weeks|minutes', 'They need about 30 of them.'],
      ['The usual weather of a place over many years is called its ___.', 'climate', 'weather|forecast|season', 'It is the other word on the review card title.']],
    tool: [
      ['The cups on this tool spin in the wind. It measures wind ___.', 'speed|wind speed|how fast', 'direction|temperature|rain', 'Faster wind makes the cups spin faster.'],
      ['Which tool shows the direction the wind comes from? A wind ___.', 'vane|wind vane|weather vane|vein|vain|sock|wind sock', 'gauge|meter|anemometer', 'You may see one shaped like a rooster on a barn.'],
      ['Which tool measures temperature?', 'thermometer|a thermometer', 'barometer|anemometer|rain gauge|wind vane', 'You use one when you have a fever.'],
      ['A storm is over Tennessee, just west of us. In the United States, weather usually moves toward the ___.', 'east|eastward', 'west|north|south', 'The jet stream pushes it from the west.'],
      ['You want to know how much it rained last night. You check the rain ___.', 'gauge|rain gauge|gage|guage', 'vane|meter|barometer|coat', 'It looks like a tube with numbers on the side.']],
    org: [
      ['All living things are made of tiny ___.', 'cells|cell', 'tissues|organs|bones|muscles', 'You need a microscope to see them.'],
      ['Cells that work together make ___.', 'tissue|tissues', 'organ|system|cells', 'It is also the name of something you use when you sneeze.'],
      ['The stomach is made of many tissues that work together. The stomach is an ___.', 'organ|organs', 'cell|tissue|organism|organ system', 'The heart, the brain and the lungs are also this.'],
      ['The heart, blood and blood vessels work together. They make an organ ___.', 'system|organ system', 'tissue|cell|organ', 'It is the biggest step on the review card.'],
      ['Cell → tissue → organ → organ system. Which one is the smallest?', 'cell|cells|the cell', 'tissue|organ|organ system', 'It comes first in the list.']],
    beh: [
      ['A duckling swims the first day it goes in water. Is this an instinct or a learned behavior?', 'instinct|an instinct', 'learned|learned behavior', 'Did anyone teach it?'],
      ['An elephant paints with a brush at the carnival. Is this an instinct or a learned behavior?', 'learned|learned behavior|a learned behavior', 'instinct', 'Do wild elephants paint?'],
      ['A tiger cub watches its mother hunt. Later it hunts the same way. The cub ___ how to hunt.', 'learned|learns|learnt|was taught', 'was born knowing|inherited', 'It watched and practiced.'],
      ['A baby sea turtle crawls to the ocean right after it hatches. This behavior is an ___.', 'instinct|instinctive behavior', 'learned|acquired|learned behavior', 'It was born knowing.'],
      ['You want to test if nest building is an instinct. You raise a bird all alone. If it still builds a nest, no one ___ it.', 'taught|showed|trained|teached', 'helped|fed|saw', 'It could not learn from another bird.']],
    sky: [
      ['At noon the barometer is falling and the wind gets stronger. Should you go inside or stay outside?', 'inside|go inside|indoors', 'outside|stay outside', 'A storm may be coming.'],
      ['You ride to the top of a tall mountain. The air pressure around you gets ___. (higher or lower)', 'lower|low|less', 'higher|high|more', 'There is less air above you.'],
      ['Skies are often clear when the pressure is high, because the air is ___. (rising or sinking)', 'sinking|sink|sinks|going down', 'rising|rise|going up', 'Clouds need air that goes up.'],
      ['Air moves from high pressure to low pressure. We feel this moving air as ___.', 'wind|the wind|a breeze|breeze', 'rain|heat|pressure|cloud', 'It can move a flag or a kite.'],
      ['Clouds, wind and rain usually come with ___ pressure. (high or low)', 'low|low pressure', 'high|high pressure', 'The barometer falls before a storm.']],
    pat: [
      ['Asheville is in the mountains. Wilmington is at the coast. Which city is usually cooler?', 'asheville|ashville', 'wilmington', 'Air is cooler high up.'],
      ['It is warm all year near the ___, because sunlight is strong and direct there.', 'equator|the equator', 'north pole|south pole|mountains|moon', 'It is the line around the middle of Earth.'],
      ['A town had one very rainy week. Its climate is usually dry. Did the climate change? (yes or no)', 'no|nope', 'yes', 'One week is weather.'],
      ['Scientists look for ___ in weather data to predict what will happen next. (It means something that repeats.)', 'patterns|pattern|trends', 'tools|storms|clouds', 'Red, blue, red, blue is one of these.'],
      ['Rain and temperature data for the last 30 years shows a place’s ___.', 'climate', 'weather|forecast', 'It is about many years, not one day.']],
    front: [
      ['On a weather map you see a blue line with triangles. It is a ___ front.', 'cold|cold front', 'warm|warm front', 'What does the color blue make you think of?'],
      ['On a weather map you see a red line with half circles. It is a ___ front.', 'warm|warm front', 'cold|cold front', 'What does the color red make you think of?'],
      ['A cold front brings storms. After it passes, the air gets ___. (warmer or cooler)', 'cooler|colder|cool|cold', 'warmer|warm|hotter', 'What kind of air is moving in?'],
      ['It rains lightly all day. The next day is warmer. A ___ front passed through.', 'warm|warm front', 'cold|cold front', 'What kind of air came in behind it?'],
      ['At a front, warm air gets pushed ___. Then it cools and makes clouds.', 'up|upward|higher', 'down|away|sideways', 'Warm air is lighter than cold air.']],
    mass: [
      ['A huge body of air that is alike all through is called an air ___.', 'mass|air mass', 'front|pressure|cloud', 'Science people also use this word for how much matter is in something.'],
      ['Air sits over northern Canada for many days. Will that air be warm or cold?', 'cold|cool|freezing', 'warm|hot', 'What is it like in the far north?'],
      ['Air that forms over the ocean is moist, because water ___ into it.', 'evaporates|evaporate|evaporated|evaporation', 'condenses|falls|rains', 'It is how a puddle dries up.'],
      ['Air from the Gulf moves into North Carolina. It is warm. Is it moist or dry?', 'moist|wet|humid|damp', 'dry', 'The Gulf is full of water.'],
      ['Two different air masses meet. The line between them is called a ___.', 'front|a front', 'mass|border|cloud|climate', 'It can be warm or cold.']],
    cloud: [
      ['Moist air rises and ___. Then the water vapor turns into tiny drops. (warms or cools)', 'cools|cool|gets cooler|cools down|gets colder', 'warms|warm|heats', 'It gets colder as you go higher.'],
      ['Air hits the side of a mountain. The mountain makes the air go ___.', 'up|upward|higher|rise', 'down|away|back', 'It can not go through the rock.'],
      ['Low, thick, puffy clouds form fast. What may come soon? Heavy ___.', 'rain|storms|storm|heavy rain|rainfall|showers', 'sun|snowfall|fog|wind', 'Look at the review card: it goes with a cold front.'],
      ['High, wispy clouds get thicker and lower all day. A ___ front may be coming. (warm or cold)', 'warm|warm front', 'cold|cold front', 'This change is slow, like steady rain.'],
      ['In a cloud, water vapor turns into tiny ___ of water.', 'drops|droplets|drop|droplet', 'rocks|gases|waves', 'They are very small and round.']],
    cast: [
      ['A big H on a weather map means high ___.', 'pressure|high pressure|air pressure', 'heat|temperature|wind|humidity', 'A barometer measures it.'],
      ['A big H is over your town. Will the sky be clear or stormy?', 'clear|sunny|clear and sunny', 'stormy|rainy|cloudy', 'Air sinks under the H.'],
      ['A prediction about the weather that uses data is called a ___.', 'forecast|a forecast|weather forecast', 'front|climate|guess|map', 'You hear it on the news. It tells about tomorrow.'],
      ['In the United States, weather usually moves from west to ___.', 'east', 'west|north|south', 'It goes across to the other side.'],
      ['Which tool takes pictures of clouds from high above Earth?', 'satellite|a satellite|weather satellite', 'rain gauge|thermometer|balloon|barometer', 'It goes around Earth in space.']]
  };
  var out = {}; for (var k in B) out[k] = B[k].map(function (r) { var ok = r[1].split('|'); return { c: k, q: r[0], a: ok[0], ok: ok.slice(1), no: r[2].split('|'), h: r[3], two: /\(\w+ or \w+\)|\w or \w[^.]*\?/.test(r[0]) }; });
  root.TYPED_SCIENCE = out; if (root.ESCAPE_DATA) for (var id in root.ESCAPE_DATA.list) root.ESCAPE_DATA.list[id].rooms.forEach(function (R) { if (R.cards) R.sci = [].concat.apply([], Object.keys(R.cards).map(function (c) { return out[c]; })); });
  if (typeof module !== 'undefined' && module.exports) module.exports = out;
})(typeof window !== 'undefined' ? window : {});
