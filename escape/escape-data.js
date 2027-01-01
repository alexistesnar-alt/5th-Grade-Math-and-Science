/* Morning Escapes: the stories, rooms and science questions.
   (c) 2026 Alexis Tesnar. All rights reserved. Original stories and art.
   Math problems come from ../arcade/unit-math.js with new numbers every time.
   math: [unit, skill, level 0-2]   note: what the review card teaches   Test: node _tools/escape/test_escape.js */
(function (root) {
  'use strict';
  /* what each math skill's review card says (an example with other numbers is added by the game) */
  var NOTE = {
    'u1.layers': 'Volume tells how many unit cubes fill a box. Count the cubes in one layer. Then multiply by the number of layers.',
    'u1.lwh': 'Volume = length × width × height. Multiply two of the numbers first. Then multiply by the last one.',
    'u1.base': 'The area of the base is one flat layer. Multiply it by the height to fill the whole box.',
    'u1.missing': 'To find a missing side, multiply the two sides you know. Then ask: that number times what makes the volume?',
    'u1.combined': 'Two boxes together? Find the volume of each box by itself. Then add the two volumes.',
    'u1a.paren': 'Do the part inside the parentheses first. Then finish the rest.',
    'u1a.noparen': 'No parentheses? Do × and ÷ before + and −.',
    'u2.mixed': 'Divide the top by the bottom. That is the whole number. What is left over goes on top of the same bottom number. To go back: whole number × bottom, then add the top.',
    'u2.share': 'A fraction is a division problem. Things to share go on top. The number of people goes on the bottom.',
    'u2.ofnum': '“Of” means multiply. Split the number into equal groups (the bottom). Then take that many groups (the top).',
    'u2.fxw': 'Whole number × fraction: multiply the whole number by the top. Keep the same bottom.',
    'u3.fxf': 'Fraction × fraction: multiply top × top. Then multiply bottom × bottom.',
    'u3.wxm': 'Whole number × mixed number: multiply the whole part. Multiply the fraction part. Then add the two answers.',
    'u3.wdu': 'Whole number ÷ unit fraction: how many small pieces are in 1 whole? Multiply that by the number of wholes.',
    'u3.udw': 'Unit fraction ÷ whole number: the piece gets cut into even smaller pieces. Multiply the bottom number by the whole number.',
    'u4.est': 'To estimate, round each number first. Then multiply the easy numbers.',
    'u4.mult': 'Break one number into tens and ones. Multiply by each part. Then add the two products.',
    'u4.div': 'Take out easy groups, like 10 groups at a time. Subtract. Keep going until nothing is left. Then add up your groups.',
    'u4.story': 'Divide first. Then read the question again. What does the remainder mean in this story?',
    'u4.two': 'Two-step problem: do the multiplying first. Then add or subtract to finish.'
  };

  var D = {};

  /* ============================ 1. THE MIDNIGHT MUSEUM ============================ */
  D.museum = {
    title: 'The Midnight Museum', tag: 'Locked in after dark', color: '#e3b65b', file: 'midnight-museum.html',
    story: ['The field trip bus left without you.', 'It is midnight. The doors are locked, the lights are off, and something in the Dinosaur Hall just moved.', 'Search each hall. Find four numbers. Open the next door before the museum wakes up.'],
    win: ['The last lock clicks and the big front doors swing open.', 'Cold air. Streetlights. Behind you, every statue is back in its place, as if nothing happened.', 'Almost nothing. The knight is waving.'],
    item: ['Bone Key', 'Glass Eye', 'Gold Scarab', 'Torn Map', 'Crown Jewel'],
    shadow: 'Something is walking in the dark.', beast: 'knight', box: 'fuse box',
    chase: { name: 'The Long Hallway', text: 'The front doors unlock at sunrise. The knight is right behind you. Every right answer lets you run. Stay ahead until the sun comes up!', clock: 'Sunrise in', open: 'The sun is up! One more right answer gets you out.', caught: 'A cold metal hand grabs your backpack. You wiggle free and hide behind a statue.' },
    rooms: [
      { name: 'Dinosaur Hall', scene: 'dino', props: ['trex', 'fossil', 'nest', 'plaque'], lock: 'match', topic: 'Volume',
        intro: 'A huge skeleton stands over you. Its head was facing the other way a minute ago.',
        math: [['u1', 'layers', 1], ['u1', 'lwh', 0], ['u1', 'base', 1], ['u1', 'missing', 0]] },
      { name: 'Wild Animal Hall', scene: 'wild', props: ['owl', 'log', 'tank', 'bugs'], lock: 'sort', topic: 'Ecosystems',
        intro: 'Glass eyes shine in your flashlight. The owl blinks. Stuffed owls do not blink.',
        sort: { bins: ['Living (biotic)', 'Nonliving (abiotic)'], a: ['Moss on a log', 'A barred owl', 'Bacteria in the soil', 'A pine tree', 'A mushroom'], b: ['Sunlight', 'Rocks in a creek', 'Air temperature', 'Rain', 'Sand'] },
        cards: { web: ['Food webs', 'Energy starts with the sun. <b>Producers</b> (plants) use sunlight to make food. <b>Consumers</b> get energy by eating plants or animals. Arrows in a food web point to the one that gets the energy.'],
          dec: ['Decomposers', '<b>Decomposers</b> are fungi, bacteria and some worms. They break down dead things and put nutrients back into the soil. Plants use those nutrients to grow.'] },
        sci: [
          { c: 'web', q: 'In the food chain grass → mouse → owl, where does the owl’s energy come from first?', a: 'The sun, through the grass', d: ['The soil under the grass', 'The air the owl breathes', 'The other owls near it'], h: 'Go back to the start of the chain. What do plants use to make food?' },
          { c: 'web', q: 'A sickness kills most of the mice in a field. What will most likely happen to the owls?', a: 'There will be fewer owls, because they lose food', d: ['There will be more owls, because they have more room', 'The owls will start to make food from sunlight', 'Nothing, because owls do not need other animals'], h: 'What do the owls eat?' },
          { c: 'web', q: 'What does the arrow from the rabbit to the fox mean in a food web?', a: 'Energy moves from the rabbit to the fox', d: ['The rabbit is running after the fox', 'The rabbit eats the fox for energy', 'The rabbit is much bigger than the fox'], h: 'The arrow points to the one that eats.' },
          { c: 'web', q: 'Which one is a producer?', a: 'A blackberry bush', d: ['A black bear', 'A bracket mushroom', 'A barred owl'], h: 'A producer makes its own food from sunlight.' },
          { c: 'web', q: 'Why is a deer called a consumer?', a: 'It gets energy by eating other living things', d: ['It makes its own food out of sunlight', 'It breaks down dead leaves in the soil', 'It gives all of its energy to the sun'], h: 'Does a deer make its food, or does it eat?' },
          { c: 'dec', q: 'A log rots on the forest floor. What are the mushrooms on it doing?', a: 'Breaking it down and returning nutrients to the soil', d: ['Making food from sunlight, the way green plants do', 'Protecting it so that it will last for many years', 'Turning it back into a living tree with new leaves'], h: 'Mushrooms are fungi. What job do fungi have?' },
          { c: 'dec', q: 'What would happen to a forest with no decomposers?', a: 'Dead plants and animals would pile up', d: ['Dead plants and animals would come alive', 'The trees would get too many nutrients', 'The sun would stop shining on the leaves'], h: 'Who cleans up dead things in the forest?' },
          { c: 'dec', q: 'Which group is made of only decomposers?', a: 'Fungi and bacteria', d: ['Hawks and foxes', 'Grass and oak trees', 'Rabbits and deer'], h: 'Look for living things that break down dead matter.' },
          { c: 'dec', q: 'How do decomposers help plants?', a: 'They put nutrients into the soil for roots to use', d: ['They bring sunlight down to the lowest leaves', 'They eat the insects that land on the leaves', 'They keep the plants warm all winter long'], h: 'Think about what roots take in from the soil.' },
          { c: 'web', q: 'Which part of a pond ecosystem is nonliving (abiotic)?', a: 'The water temperature', d: ['The algae on the rocks', 'The bacteria in the mud', 'The eggs of a frog'], h: 'Which one was never alive?' }
        ] },
      { name: 'Hall of Pharaohs', scene: 'egypt', props: ['sarcophagus', 'scarab', 'tablet', 'torch'], lock: 'mirror', topic: 'Order of operations and big multiplication',
        intro: 'Torches light themselves. The lid of the stone coffin is open. It was closed on the map.',
        math: [['u1a', 'noparen', 1], ['u1a', 'paren', 1], ['u4', 'est', 0], ['u4', 'mult', 1]] },
      { name: 'Portrait Gallery', scene: 'gallery', props: ['portraitA', 'knight', 'clock', 'portraitB'], lock: 'up', topic: 'Traits',
        intro: 'The painted eyes follow you. Every face on this wall has the same crooked smile.',
        sort: { bins: ['Inherited', 'Acquired or learned'], a: ['Brown eyes', 'Spots on a leopard', 'The shape of a leaf', 'Straight or curly hair at birth', 'The color of a flower’s petals'], b: ['A scar on a knee', 'Riding a bike', 'A dog that shakes hands', 'A sunburn', 'Speaking two languages'] },
        cards: { inh: ['Inherited traits', 'An <b>inherited trait</b> is passed from parents to offspring in their genes. Eye color, fur color and flower color are inherited. Offspring get a mix from both parents, so brothers and sisters are not all the same. Sometimes a parent carries a gene that you cannot see.'],
          acq: ['Acquired and learned', 'An <b>acquired trait</b> happens during life, like a scar. It is not passed on. A <b>learned behavior</b> is taught or practiced. An <b>instinct</b> is a behavior an animal is born knowing.'] },
        sci: [
          { c: 'inh', q: 'The boy in the painting has the same green eyes as his mother. How did he get them?', a: 'He inherited them in his genes', d: ['He learned them from his mother', 'He got them by eating green food', 'He picked them when he was born'], h: 'Eye color is passed down from parents.' },
          { c: 'inh', q: 'Two puppies have the same parents, but they do not look the same. Why?', a: 'Each got a different mix of genes from the parents', d: ['Each one ate a different food after it was born', 'Each one learned how to be a different color', 'Each one got genes from only one of the parents'], h: 'Offspring get some genes from each parent.' },
          { c: 'inh', q: 'Which trait did this cat inherit from its parents?', a: 'Orange striped fur', d: ['A scar on its left ear', 'A trick it does for food', 'A red collar with a bell'], h: 'Which one was in its genes before it was born?' },
          { c: 'inh', q: 'A plant with purple flowers and a plant with purple flowers make seeds. Some new plants have white flowers. What does this show?', a: 'A trait can be hidden in the parents and still be passed on', d: ['The new plants chose a color that was not the same as purple', 'Flower color is learned from other plants in the same garden', 'The seeds did not get any genes from either one of the parents'], h: 'The white color had to come from the parents’ genes.' },
          { c: 'acq', q: 'The knight has a scar on his arm. Will his children be born with the same scar?', a: 'No, a scar is acquired during life', d: ['Yes, a scar is passed on in genes', 'Yes, if the scar is on his arm', 'No, only mothers can pass on a scar'], h: 'Did the scar come from his genes, or did it happen to him?' },
          { c: 'acq', q: 'Which is a learned behavior?', a: 'A dog sits when it hears its name', d: ['A spider spins its very first web', 'A baby turtle crawls to the ocean', 'A baby bird opens its mouth for food'], h: 'Which one takes teaching or practice?' },
          { c: 'acq', q: 'A spider spins a perfect web the first time it tries. No one taught it. What is this called?', a: 'An instinct', d: ['A learned skill', 'An acquired trait', 'A lucky guess'], h: 'The spider was born knowing how.' },
          { c: 'acq', q: 'Which trait is acquired?', a: 'Strong arms from lifting', d: ['Curly hair like Grandma’s', 'Brown eyes like Dad’s', 'Freckles like Mom’s'], h: 'Which one happens because of what a person does?' },
          { c: 'inh', q: 'A scientist wants to know if fur color is inherited in mice. What should she compare?', a: 'The fur color of parents and their offspring', d: ['The size of the cage and the size of the food', 'The number of mice that she saw on each day', 'The sounds the mice make at night and at noon'], h: 'Inherited means passed from parents to offspring.' },
          { c: 'acq', q: 'A flower garden gets very little water, so the plants stay short. Their seeds grow tall in a wet garden. Why?', a: 'Being short came from the dry soil, not from genes', d: ['Being short is a trait that seeds learn from the soil', 'The seeds got new genes from the water in the garden', 'The seeds decided to grow taller than their parents'], h: 'Was “short” in the genes, or did the place cause it?' }
        ] },
      { name: 'The Vault', scene: 'vault', props: ['safe', 'crown', 'globe', 'camera'], lock: 'oddeven', topic: 'Division and remainders',
        intro: 'The last door is steel. Far behind you, heavy feet start to run.',
        math: [['u4', 'div', 0], ['u4', 'story', 1], ['u1', 'combined', 1], ['u4', 'two', 1]] }
    ]
  };

  /* ============================ 2. STATION 13 ============================ */
  D.sub = {
    title: 'Station 13', tag: 'Trapped under the ocean', color: '#53d3d1', file: 'station-13.html',
    story: ['Station 13 sits on the ocean floor. The crew left in a hurry. No one said why.', 'Now the power is failing, water is coming in, and a giant eye just passed the window.', 'Fix each room. Find four numbers. Reach the escape pod before the lights go out for good.'],
    win: ['The pod shoots up through black water, then blue, then sunlight.', 'You made it to the top. Far below, Station 13 goes dark.', 'Then one light in the window blinks back on.'],
    item: ['Captain’s Badge', 'Air Tank', 'Red Fuse', 'Storm Chart', 'Pod Key'],
    shadow: 'Something is inside the station.', beast: 'squid', box: 'power panel',
    chase: { name: 'The Long Way Up', text: 'The pod has to rise slowly to be safe. The giant squid is right below you. Every right answer gives you a boost. Stay ahead until you reach the top!', clock: 'Surface in', open: 'You can see sunlight! One more right answer gets you out.', caught: 'A long arm wraps around the pod and squeezes. You flash the lights, and it lets go.' },
    rooms: [
      { name: 'Control Room', scene: 'control', props: ['radar', 'periscope', 'wheel', 'chart'], lock: 'mirror', topic: 'Fractions of a number and mixed numbers',
        intro: 'Red lights flash. The radar shows one dot. It is as long as the whole station.',
        math: [['u2', 'ofnum', 0], ['u2', 'share', 1], ['u2', 'fxw', 1], ['u2', 'mixed', 1]] },
      { name: 'Medical Bay', scene: 'med', props: ['xray', 'airtank', 'monitor', 'cabinet'], lock: 'match', topic: 'Body systems',
        intro: 'The bed is still warm. The heart monitor is beeping, but no one is plugged in.',
        sort: { bins: ['Digestive system', 'Respiratory system'], a: ['Stomach', 'Small intestine', 'Large intestine', 'Breaks down food', 'Takes in nutrients'], b: ['Lungs', 'Windpipe (trachea)', 'Takes in oxygen', 'Lets out carbon dioxide', 'Fills with air'] },
        cards: { sys: ['Body systems', 'Each system has a job. <b>Respiratory</b>: lungs bring in oxygen and let out carbon dioxide. <b>Circulatory</b>: the heart pumps blood to every cell. <b>Digestive</b>: breaks food into nutrients. <b>Nervous</b>: the brain sends messages.'],
          team: ['Systems work together', '<b>Bones</b> hold up the body and protect organs. <b>Muscles</b> pull on bones to move them. When you work hard, muscles need more oxygen, so the lungs and heart both speed up.'] },
        sci: [
          { c: 'sys', q: 'A diver breathes from an air tank. Which system takes the oxygen in?', a: 'Respiratory system', d: ['Digestive system', 'Skeletal system', 'Muscular system'], h: 'Which system has the lungs?' },
          { c: 'sys', q: 'Oxygen is in the diver’s lungs. How does it get to her legs?', a: 'Blood carries it through the circulatory system', d: ['Nerves carry it through the nervous system', 'Food carries it through the digestive system', 'Bones carry it through the skeletal system'], h: 'What does the heart pump?' },
          { c: 'sys', q: 'Where do most nutrients from food go into the blood?', a: 'In the small intestine', d: ['In the lungs and nose', 'In the bones of the leg', 'In the spinal cord'], h: 'It is a long tube after the stomach.' },
          { c: 'sys', q: 'You touch a hot pipe and pull your hand back fast. Which system sent the message?', a: 'Nervous system', d: ['Digestive system', 'Skeletal system', 'Respiratory system'], h: 'Which system has the brain and nerves?' },
          { c: 'sys', q: 'What gas do your lungs send out of the body when you breathe out?', a: 'Carbon dioxide', d: ['Only oxygen', 'Hydrogen gas', 'Helium gas'], h: 'The body makes this gas as waste.' },
          { c: 'team', q: 'A diver swims away fast. Why do her heart AND her lungs speed up?', a: 'Her muscles need more oxygen, and blood has to bring it', d: ['Her bones need more food, and the lungs have to make it', 'Her stomach is full, so the heart has to push the food out', 'Her brain is asleep, so the other organs have to wake it up'], h: 'What do working muscles need more of?' },
          { c: 'team', q: 'How do muscles move a bone?', a: 'They get shorter and pull on it', d: ['They get longer and push on it', 'They fill with air and lift it', 'They melt and flow around it'], h: 'Muscles can only do one of these: push or pull.' },
          { c: 'team', q: 'Which bones protect the heart and lungs?', a: 'The ribs', d: ['The skull', 'The thigh', 'The jaw'], h: 'They make a cage around your chest.' },
          { c: 'team', q: 'The diver ate breakfast. Which two systems work together to bring its energy to her muscles?', a: 'Digestive and circulatory', d: ['Skeletal and nervous', 'Respiratory and skeletal', 'Muscular and skeletal'], h: 'One breaks down the food. One carries the nutrients.' },
          { c: 'team', q: 'What would happen to your body with no skeletal system?', a: 'It could not stand up or keep its shape', d: ['It could not taste or smell any food', 'It could not send messages to the brain', 'It could not break food into nutrients'], h: 'What do bones do for you all day?' }
        ] },
      { name: 'Engine Room', scene: 'engine', props: ['engine', 'gauge', 'valve', 'toolbox'], lock: 'sort', topic: 'Big multiplication',
        intro: 'Water is up to your ankles. Something knocks on the outside of the wall. Three times.',
        math: [['u4', 'mult', 0], ['u4', 'est', 1], ['u4', 'mult', 1], ['u4', 'two', 0]] },
      { name: 'Watch Room', scene: 'watch', props: ['squid', 'barometer', 'jar', 'map'], lock: 'up', topic: 'Water cycle and air pressure',
        intro: 'The window is as wide as a bus. The eye behind it is almost as big.',
        sort: { bins: ['Evaporation', 'Condensation'], a: ['A puddle dries up in the sun', 'Wet hair dries', 'Liquid turns into gas', 'Ocean water rises as vapor', 'A wet towel dries on a line'], b: ['Fog forms over a lake', 'Drops form on a cold glass', 'Gas turns into liquid', 'A cloud forms in cool air', 'A bathroom mirror gets foggy'] },
        cards: { cyc: ['Water cycle', 'The sun heats water. <b>Evaporation</b>: liquid water turns into water vapor (a gas). <b>Condensation</b>: vapor cools and turns into tiny drops, which make clouds and fog. <b>Precipitation</b>: rain, snow, sleet or hail falls.'],
          air: ['Air pressure', '<b>Air pressure</b> is the push of the air above us. A <b>barometer</b> measures it. High or rising pressure usually brings clear, calm weather. Low or falling pressure usually brings clouds, wind and rain.'] },
        sci: [
          { c: 'cyc', q: 'The sun heats the ocean and some water turns into a gas. What is this called?', a: 'Evaporation', d: ['Precipitation', 'Condensation', 'Transportation'], h: 'Liquid turns into gas.' },
          { c: 'cyc', q: 'Water drops form on the cold window. Where did they come from?', a: 'Water vapor in the warm air cooled down', d: ['The glass melted a little and dripped', 'The ocean leaked through the solid glass', 'The cold window made brand-new water'], h: 'Think about what happens when vapor touches something cold.' },
          { c: 'cyc', q: 'What are clouds made of?', a: 'Tiny drops of water or bits of ice', d: ['Smoke that comes up from the land', 'Big puffs of cotton and warm air', 'Empty space with nothing inside'], h: 'What does water vapor turn into when it cools?' },
          { c: 'cyc', q: 'What gives the water cycle its energy?', a: 'Heat from the sun', d: ['Light from the moon', 'Salt in the ocean', 'Waves on the beach'], h: 'What warms the water so that it can evaporate?' },
          { c: 'cyc', q: 'Put the steps in order, starting with a puddle on a hot day.', a: 'evaporation → condensation → precipitation', d: ['precipitation → evaporation → condensation', 'condensation → evaporation → precipitation', 'evaporation → precipitation → condensation'], h: 'The water goes up as a gas, forms a cloud, and then falls.' },
          { c: 'air', q: 'The barometer is falling fast. What should the crew get ready for?', a: 'Clouds, wind and rain', d: ['Clear and calm skies', 'A long, sunny week', 'No change at all'], h: 'Falling pressure means low pressure is coming.' },
          { c: 'air', q: 'What does a barometer measure?', a: 'Air pressure', d: ['Wind direction', 'Rainfall', 'Temperature'], h: 'It tells how hard the air is pushing.' },
          { c: 'air', q: 'What kind of weather does high pressure usually bring?', a: 'Clear and calm', d: ['Windy and wet', 'Stormy and dark', 'Foggy and snowy'], h: 'High pressure pushes air down, so clouds do not form well.' },
          { c: 'air', q: 'Where is the air pressure lowest?', a: 'At the top of a tall mountain', d: ['On a beach next to the ocean', 'At the bottom of a deep valley', 'In a field at sea level'], h: 'Where is there the least air above you?' },
          { c: 'air', q: 'Why does warm air rise?', a: 'It is lighter than the cool air around it', d: ['It is heavier than the cool air around it', 'It is pulled up by the light of the moon', 'It is full of ice that floats like a cork'], h: 'A hot-air balloon goes up for the same reason.' }
        ] },
      { name: 'Escape Pod Bay', scene: 'pod', props: ['pod', 'suit', 'locker', 'crate'], lock: 'oddeven', topic: 'Division and remainders',
        intro: 'There is one pod left. The wall behind you bends inward and groans.',
        math: [['u4', 'div', 1], ['u4', 'story', 0], ['u2', 'ofnum', 1], ['u4', 'story', 1]] }
    ]
  };

  /* ============================ 3. THE LAST TRAIN ============================ */
  D.train = {
    title: 'The Last Train', tag: 'It has no driver', color: '#c58bff', file: 'last-train.html',
    story: ['The 12:13 train is not on any schedule. You got on anyway.', 'There is no driver. There are no stops. The other riders have not moved since you sat down.', 'Search each car. Find four numbers. Reach the engine and stop the train before the bridge.'],
    win: ['You pull the brake. Metal screams. The train stops one inch from the broken bridge.', 'You jump down onto the grass and look back.', 'There is no train. There are no tracks. Only a ticket in your hand, stamped with today’s date.'],
    item: ['Old Ticket', 'Silver Spoon', 'Brass Lantern', 'Black Feather', 'Brake Handle'],
    shadow: 'One of the riders is not in its seat.', beast: 'chef', box: 'light box',
    chase: { name: 'Across the Roof', text: 'The brakes need time to build up steam. The ghost chef is right behind you on the roof. Every right answer lets you run. Stay ahead until the brakes are ready!', clock: 'Brakes ready in', open: 'The brakes are ready! One more right answer gets you out.', caught: 'Cold fingers close on your sleeve. You slide under a pipe and slip away.' },
    rooms: [
      { name: 'Passenger Car', scene: 'seats', props: ['rider', 'suitcase', 'lantern', 'ticket'], lock: 'sort', topic: 'Multiplying fractions',
        intro: 'Every rider has a ticket. Every ticket has your name on it.',
        math: [['u3', 'fxf', 0], ['u2', 'fxw', 0], ['u3', 'fxf', 1], ['u3', 'wxm', 0]] },
      { name: 'Dining Car', scene: 'dining', props: ['table', 'menu', 'chef', 'cart'], lock: 'mirror', topic: 'Ecosystems and change',
        intro: 'Dinner is still hot. The forks are floating a little.',
        sort: { bins: ['Producer', 'Consumer'], a: ['Hemlock tree', 'Grass', 'Blackberry bush', 'Algae in a pond', 'Wildflower'], b: ['Black bear', 'Brook trout', 'Grasshopper', 'Red-tailed hawk', 'White-tailed deer'] },
        cards: { chg: ['When an ecosystem changes', 'Living things in an ecosystem need each other. If one kind goes away, others lose food or shelter. An <b>invasive species</b> comes from somewhere else and harms the living things that were there.'],
          ene: ['Energy steps', 'Energy is lost at each step of a food chain. That is why an ecosystem has many <b>producers</b>, fewer plant eaters, and only a few top <b>predators</b>.'] },
        sci: [
          { c: 'chg', q: 'A tiny insect from another country is killing hemlock trees in our mountains. What is the insect?', a: 'An invasive species', d: ['A producer', 'A decomposer', 'A native species'], h: 'It came from somewhere else, and it does harm.' },
          { c: 'chg', q: 'The hemlock trees by a stream die. What happens to the stream?', a: 'It gets warmer, because it has less shade', d: ['It gets colder, because it has more shade', 'It turns salty, because the trees are gone', 'It stays the same, because trees do nothing'], h: 'What did the trees block?' },
          { c: 'chg', q: 'Brook trout need cold water. The stream gets warmer each year. What will most likely happen?', a: 'Fewer trout will live there', d: ['More trout will live there', 'The trout will eat the trees', 'The trout will like the heat'], h: 'Are the trout still getting what they need?' },
          { c: 'chg', q: 'All the wolves leave a forest. The deer have no predator now. What happens next?', a: 'More deer, and then fewer plants', d: ['Fewer deer, and then more plants', 'More deer, and then more wolves', 'No change in deer or in plants'], h: 'More deer means more eating. What do deer eat?' },
          { c: 'chg', q: 'Which change to an ecosystem is caused by people?', a: 'Paving a field to make a parking lot', d: ['A hurricane that floods a salt marsh', 'Lightning that starts a forest fire', 'A dry summer with almost no rain'], h: 'Three of these are nature. One is not.' },
          { c: 'chg', q: 'Bees disappear from a meadow. Why does that hurt the plants?', a: 'Many plants need bees to make seeds', d: ['Many plants eat bees to get energy', 'Bees give all of the plants sunlight', 'Bees keep the soil from getting wet'], h: 'What do bees carry from flower to flower?' },
          { c: 'ene', q: 'In a forest, which group should have the MOST living things?', a: 'Producers, like grass and trees', d: ['Top predators, like bobcats', 'Plant eaters, like rabbits', 'Meat eaters, like snakes'], h: 'Which group is at the start of the food chain?' },
          { c: 'ene', q: 'Why are there only a few hawks in a big field?', a: 'Little energy is left at the top of the food chain', d: ['Hawks make their own food, so they need no space', 'Hawks are at the start of the food chain with plants', 'Energy gets bigger with every step, so hawks get tired'], h: 'Energy is lost at every step.' },
          { c: 'ene', q: 'In grass → grasshopper → frog → snake, which gets the LEAST of the energy from the sun?', a: 'The snake', d: ['The grass', 'The frog', 'The grasshopper'], h: 'Energy is lost at each step. Who is last?' },
          { c: 'ene', q: 'Which one could live in an ecosystem that had only sunlight, air, water and soil?', a: 'An oak tree', d: ['A gray fox', 'A wild turkey', 'A garter snake'], h: 'Which one makes its own food?' }
        ] },
      { name: 'Baggage Car', scene: 'baggage', props: ['trunk', 'cage', 'barrel', 'mannequin'], lock: 'match', topic: 'Dividing with unit fractions',
        intro: 'A trunk is breathing. In. Out. The tag on it says DO NOT WAKE.',
        math: [['u3', 'wdu', 0], ['u3', 'udw', 0], ['u3', 'wdu', 1], ['u3', 'udw', 1]] },
      { name: 'Storm Car', scene: 'storm', props: ['raven', 'vane', 'radio', 'scope'], lock: 'up', topic: 'Weather and climate',
        intro: 'This car has no roof. Lightning shows shapes running beside the train. They are keeping up.',
        sort: { bins: ['Weather', 'Climate'], a: ['It is raining right now', 'Tonight will be windy', 'Monday was foggy', 'A storm hits at 3 o’clock', 'It is 40°F this morning'], b: ['Winters here are usually cold', 'Deserts get little rain each year', 'July is usually our hottest month', 'The coast is mild most winters', 'It rains here most springs'] },
        cards: { wc: ['Weather or climate?', '<b>Weather</b> is what the air is like at one place on one day. <b>Climate</b> is the usual weather of a place over many years.'],
          tool: ['Weather tools and patterns', 'A <b>thermometer</b> measures temperature. A <b>rain gauge</b> measures rain. An <b>anemometer</b> measures wind speed. A <b>wind vane</b> shows wind direction. The <b>jet stream</b> pushes our weather from west to east. The warm <b>Gulf Stream</b> keeps our coast milder.'] },
        sci: [
          { c: 'wc', q: 'Which sentence is about climate?', a: 'Summers in North Carolina are usually hot and humid.', d: ['It is raining hard on the train tracks this evening.', 'The wind blew at 20 miles per hour on Monday.', 'Tomorrow morning will be foggy near the river.'], h: 'Climate is the usual weather over many years.' },
          { c: 'wc', q: 'Which sentence is about weather?', a: 'It snowed in Asheville this morning.', d: ['Deserts are dry nearly all of the time.', 'Winters in Alaska are usually very cold.', 'Rainforests get a lot of rain each year.'], h: 'Weather is what is happening at one time.' },
          { c: 'wc', q: 'A warm city has one very cold day. Did its climate change?', a: 'No, one day does not change the usual pattern', d: ['Yes, climate is the weather on the coldest day', 'Yes, a city gets a new climate every single day', 'No, a warm city can never have any cold weather'], h: 'Climate is a pattern over many years.' },
          { c: 'wc', q: 'How would a scientist find out the climate of a town?', a: 'Study many years of its weather data', d: ['Look out the window for one minute', 'Measure the rain on one stormy day', 'Ask what the weather is right now'], h: 'One day is not enough.' },
          { c: 'tool', q: 'The cups on the roof spin faster and faster. What does this tool measure?', a: 'Wind speed', d: ['Rainfall', 'Air temperature', 'Wind direction'], h: 'The tool with spinning cups is an anemometer.' },
          { c: 'tool', q: 'Which tool shows the direction the wind comes from?', a: 'Wind vane', d: ['Rain gauge', 'Barometer', 'Thermometer'], h: 'It is an arrow that turns on a roof.' },
          { c: 'tool', q: 'A storm is over Tennessee, just west of us. Where will it most likely go next?', a: 'East, toward North Carolina', d: ['West, toward the Pacific Ocean', 'South, toward the equator', 'It will stay there all year'], h: 'The jet stream moves our weather. Which way does it blow?' },
          { c: 'tool', q: 'Why does the coast of North Carolina have milder winters than places far inland?', a: 'The warm Gulf Stream flows near the coast', d: ['The coast is much closer to the sun', 'The mountains send heat to the coast', 'The sand on the coast makes its own heat'], h: 'Think about the warm water that moves along our coast.' },
          { c: 'tool', q: 'You want to know how much rain fell last night. Which tool do you check?', a: 'Rain gauge', d: ['Wind vane', 'Anemometer', 'Thermometer'], h: 'It looks like a tube with marks on it.' },
          { c: 'wc', q: 'Mountains are usually cooler than the coast in the same state. What is this an example of?', a: 'A climate pattern', d: ['One day of weather', 'A weather tool', 'A sudden storm'], h: 'The word “usually” is a clue.' }
        ] },
      { name: 'The Engine', scene: 'loco', props: ['firebox', 'lever', 'whistle', 'pressure'], lock: 'oddeven', topic: 'Long division and two-step problems',
        intro: 'The fire burns blue. Through the front window, you see where the bridge stops.',
        math: [['u4', 'div', 1], ['u4', 'two', 1], ['u4', 'story', 1], ['u4', 'mult', 1]] }
    ]
  };

  /* ============================ 4. SCAVENGER HUNT: NIGHTMARE CARNIVAL ============================
     Solve a problem to unlock a riddle. The riddle names one hidden thing. Find it in the scene. */
  D.fair = {
    title: 'Nightmare Carnival', tag: 'A scavenger hunt', color: '#ff8fa8', file: 'nightmare-carnival.html', hunt: true,
    story: ['The carnival closed one hundred years ago. Tonight the lights came back on.', 'A note is stuck to the gate: “Find twenty lost things before dawn, or stay with us forever. Signed, the Ringmaster.”', 'Solve each problem to unlock a riddle. Then find what the riddle is about.'],
    win: ['The sun comes up. One by one, the lights go out.', 'The tents are gone. The rides are gone. You are standing in an empty field with a bag full of old things.', 'There is one more thing in the bag. It is a ticket for next year.'],
    item: ['Torn Ticket', 'Tiger Whistle', 'Silver Mask', 'Storm Glass', 'Ringmaster’s Glove'],
    shadow: 'Someone is hiding behind the tent.', beast: 'ringmaster', who: 'The Ringmaster', exit: 'gate', box: 'light box',
    chase: { name: 'Run for the Gate', text: 'The gate opens at dawn. The Ringmaster wants his things back, and he is right behind you. Every right answer lets you run. Stay ahead until the sun comes up!', clock: 'Dawn in', open: 'It is dawn! One more right answer gets you out.', caught: 'A white glove taps your shoulder. You duck under a rope and get away.' },
    rooms: [
      { name: 'The Front Gate', scene: 'gate', topic: 'Big multiplication',
        intro: 'Music plays, but nobody is here. The ticket booth is warm, as if someone just left.', note: 'Welcome. I have been waiting for you.',
        math: [['u4', 'mult', 0], ['u4', 'est', 0], ['u4', 'mult', 1], ['u4', 'two', 0]] },
      { name: 'Animal Tent', scene: 'animals', topic: 'Body systems and animal behavior',
        intro: 'The cages are open. Big wet paw prints go in a circle around you.', note: 'Do not run. They like it when you run.',
        sort: { bins: ['Instinct (born knowing)', 'Learned behavior'], a: ['A spider spins its first web', 'A baby sea turtle crawls to the ocean', 'A bird flies south for the winter', 'A newborn puppy drinks milk', 'A salmon swims back to its stream'], b: ['A dog sits when you say “sit”', 'A seal balances a ball', 'A child reads a book', 'A parrot says “hello”', 'A horse walks when a rider clicks'] },
        cards: { org: ['From cells to systems', 'Living things are made of <b>cells</b>. Cells that work together make <b>tissue</b>. Tissues make an <b>organ</b>, like the heart. Organs that work together make an <b>organ system</b>.'],
          beh: ['Instinct or learned?', 'An <b>instinct</b> is a behavior that an animal is born with. No one teaches it. A <b>learned behavior</b> comes from practice, or from watching others.'] },
        sci: [
          { c: 'org', q: 'Which list goes from smallest to largest?', a: 'cell → tissue → organ → organ system', d: ['tissue → cell → organ system → organ', 'organ → organ system → cell → tissue', 'organ system → organ → tissue → cell'], h: 'Start with the tiny part that all living things are made of.' },
          { c: 'org', q: 'The stomach is made of many kinds of tissue that work together. What is the stomach?', a: 'An organ', d: ['A cell', 'A tissue', 'An organism'], h: 'Tissues that work together make one of these.' },
          { c: 'org', q: 'The heart, blood and blood vessels work together. What do they make?', a: 'An organ system', d: ['A single cell', 'A kind of tissue', 'One organ'], h: 'Is it one part, or many parts that work together?' },
          { c: 'org', q: 'What are all living things made of?', a: 'Cells', d: ['Bones', 'Muscles', 'Leaves'], h: 'You need a microscope to see most of them.' },
          { c: 'org', q: 'An acrobat swings by her arms. Which two systems work together to move her arms?', a: 'Muscular and skeletal', d: ['Digestive and respiratory', 'Skeletal and digestive', 'Digestive and muscular'], h: 'One pulls. One gets pulled.' },
          { c: 'beh', q: 'A tiger cub hides in tall grass and watches its mother hunt. Later it hunts the same way. What kind of behavior is this?', a: 'Learned, because it watched its mother', d: ['Instinct, because no one showed it how', 'Inherited, because it has stripes like her', 'Instinct, because all cubs hunt at birth'], h: 'How did the cub find out what to do?' },
          { c: 'beh', q: 'Which is an instinct?', a: 'A duckling swims the first day it goes in water', d: ['A dog catches a flying disc after weeks of practice', 'A parrot copies the sound of a ringing phone', 'A cat comes running when it hears the food can open'], h: 'Look for the one that needed no practice.' },
          { c: 'beh', q: 'An elephant paints with a brush at the carnival. How did it most likely get this skill?', a: 'A trainer taught it with practice', d: ['It was born knowing how to paint', 'It got the skill in its genes', 'It got the skill from its food'], h: 'Do wild elephants paint with brushes?' },
          { c: 'beh', q: 'How could you test if a bird’s nest building is an instinct?', a: 'See if a bird raised alone builds a nest', d: ['Count how many eggs are in each of the nests', 'Measure how tall the tree with the nest is', 'Ask people which color of nest looks best'], h: 'If no one can teach the bird, and it still does it, what does that show?' },
          { c: 'beh', q: 'Why is an instinct helpful to a baby animal?', a: 'It can do what it needs without being taught', d: ['It can learn new tricks much faster than adults', 'It can change its color any time that it wants', 'It can live for years without any food or water'], h: 'Think about a baby animal that is all alone.' }
        ] },
      { name: 'Hall of Mirrors', scene: 'mirrors', topic: 'Fractions',
        intro: 'There are ten of you in the glass. Nine of them move when you move.', note: 'One of these is not your reflection.',
        math: [['u2', 'ofnum', 1], ['u3', 'fxf', 0], ['u3', 'wdu', 0], ['u2', 'share', 0]] },
      { name: 'The Ferris Wheel', scene: 'wheel', topic: 'Weather, climate and air pressure',
        intro: 'The wheel turns by itself. At the very top, one seat is not empty.', note: 'I can see you from up here.',
        sort: { bins: ['Low pressure', 'High pressure'], a: ['Clouds and rain', 'Strong wind and a storm', 'The barometer is falling', 'Air is rising', 'Bring an umbrella'], b: ['Clear blue sky', 'Calm and sunny', 'The barometer is rising', 'Air is sinking', 'Good day for a picnic'] },
        cards: { sky: ['Reading the sky', 'A <b>falling barometer</b> means low pressure is coming, with clouds, wind and rain. A <b>rising barometer</b> means high pressure is coming, with clear, calm weather. Air rises in low pressure. Air sinks in high pressure.'],
          pat: ['Patterns over time', 'Scientists collect weather data for many years to find a place’s <b>climate</b>. Places near the ocean, high in the mountains, or near the equator have different climates.'] },
        sci: [
          { c: 'sky', q: 'At noon the barometer is falling and the wind is getting stronger. What is the best plan?', a: 'Go inside, because a storm may be coming', d: ['Stay outside, because the sky will clear up', 'Fly a kite, because the wind will stop soon', 'Plan a picnic, because it will be calm'], h: 'What does a falling barometer tell you?' },
          { c: 'sky', q: 'You ride to the top of a tall mountain. What happens to the air pressure around you?', a: 'It gets lower', d: ['It gets higher', 'It stays the same', 'It disappears'], h: 'Is there more air above you or less?' },
          { c: 'sky', q: 'Why are skies often clear when the pressure is high?', a: 'Sinking air keeps clouds from forming', d: ['Rising air makes clouds melt in the heat', 'The sun gets closer to the Earth that day', 'The wind blows all the clouds out to space'], h: 'Which way does the air move in high pressure?' },
          { c: 'sky', q: 'A balloon is tied shut. You let the air out. Why does the air rush out?', a: 'The pressure inside is higher than outside', d: ['The pressure inside is lower than outside', 'The air inside is colder than the ice', 'The balloon pulls in air from the room'], h: 'Air moves from high pressure to low pressure.' },
          { c: 'sky', q: 'What makes wind?', a: 'Air moving from high pressure to low pressure', d: ['Trees moving their branches back and forth', 'Clouds pushing on the land under them', 'The moon pulling on the air at night'], h: 'Think about a big difference in air pressure.' },
          { c: 'pat', q: 'Which data would best show the climate of Asheville?', a: 'Rain and temperature for the last 30 years', d: ['The high temperature for this afternoon', 'How much rain fell in one big storm', 'A photo of the clouds from last night'], h: 'Climate is a pattern over a long time.' },
          { c: 'pat', q: 'Why is it warm all year near the equator?', a: 'It gets strong, direct sunlight all year', d: ['It is always closer to the moon', 'It has no clouds and no rain at all', 'It is higher than all the mountains'], h: 'How does the sunlight hit the equator?' },
          { c: 'pat', q: 'Asheville is in the mountains. Wilmington is at the coast. Why is Asheville usually cooler?', a: 'Air is cooler high up in the mountains', d: ['Asheville is much farther from the sun', 'Mountains do not get any sunlight', 'The ocean pulls the heat out of Asheville'], h: 'What happens to the temperature as you go up?' },
          { c: 'pat', q: 'A town had one very rainy week. Its climate is usually dry. What is true?', a: 'The weather was wet, but the climate is still dry', d: ['The climate changed to wet because of that week', 'The weather and the climate are the same thing', 'The town does not have a climate of its own'], h: 'One week is short. Climate is many years.' },
          { c: 'pat', q: 'What do scientists do to predict the weather?', a: 'Collect data and look for patterns', d: ['Guess which day looks the nicest', 'Pick the same weather as last year', 'Wait until the storm has passed'], h: 'What do they do with all of their weather tools?' }
        ] },
      { name: 'The Big Top', scene: 'bigtop', topic: 'Division and remainders',
        intro: 'A spotlight snaps on. An empty chair is in the ring. Your name is on it.', note: 'Look behind you.',
        math: [['u4', 'div', 0], ['u4', 'story', 0], ['u4', 'div', 1], ['u4', 'story', 1]] }
    ]
  };
  /* ============================ 5. THE HOUSE ON HOLLOW HILL (scavenger hunt) ============================ */
  D.house = {
    title: 'The House on Hollow Hill', tag: 'A scavenger hunt', color: '#a9e3c0', file: 'hollow-hill.html', hunt: true,
    story: ['Nobody has lived on Hollow Hill for one hundred years. Tonight there is a candle in the window.', 'A letter was in your backpack this morning: “I lost twenty things in this house. Find them before sunrise, or stay and look forever. Signed, the Gray Lady.”', 'Solve each problem to unlock a riddle. Then find what the riddle is about.'],
    win: ['The sun comes up. The candle in the window goes out.', 'You run down the hill and look back. The windows are broken. The door is nailed shut. It has been shut for one hundred years.', 'So who said “thank you”?'],
    item: ['Iron Nail', 'Page Thirteen', 'Bent Spoon', 'Music Box', 'Cellar Bell'],
    shadow: 'Something moved behind you.', beast: 'lady', who: 'The Gray Lady', exit: 'door', box: 'fuse box',
    tune: [392, 0, 466, 0, 587, 0, 554, 466, 392, 0, 0, 0, 370, 0, 466, 0, 554, 0, 587, 466, 392, 0, 0, 0],
    chase: { name: 'Run Down the Hill', text: 'You have all twenty things, but the Gray Lady does not want you to leave. She is right behind you. Every right answer lets you run. Stay ahead until the sun comes up!', clock: 'Sunrise in', open: 'The sun is up! One more right answer gets you out.', caught: 'Cold fingers touch your backpack. You jump behind a stone and she floats past.' },
    rooms: [
      { name: 'The Front Yard', scene: 'yard', topic: 'Big multiplication',
        intro: 'The gate shuts behind you. The fog is thick, and there are fresh footprints that stop in the middle of the grass.', note: 'You came. Nobody ever comes.',
        math: [['u4', 'mult', 0], ['u4', 'est', 0], ['u4', 'mult', 1], ['u4', 'two', 0]] },
      { name: 'The Library', scene: 'library', topic: 'Fronts and air masses',
        intro: 'Every book is about the weather. One of them is open, and the page turns by itself.', note: 'Read quietly. She is listening.',
        sort: { bins: ['Cold front', 'Warm front'], a: ['Blue line with triangles', 'Storms and heavy rain', 'Warm air gets pushed up fast', 'Cooler, clear weather comes after', 'Cold air moves in'], b: ['Red line with half circles', 'Light, steady rain', 'Warm air slides up slowly', 'Warmer weather comes after', 'Warm air moves in'] },
        cards: { front: ['Fronts', 'A <b>front</b> is the line where two air masses meet. At a <b>cold front</b>, cold air pushes warm air up fast. That brings storms, then cooler weather. At a <b>warm front</b>, warm air slides up over cold air. That brings light, steady rain, then warmer weather.'],
          mass: ['Air masses', 'An <b>air mass</b> is a huge body of air. It gets its temperature and moisture from the place where it forms. The north is cold and the south is warm. Over water is moist and over land is dry.'] },
        sci: [
          { c: 'front', q: 'On a weather map you see a blue line with triangles on it. What is it?', a: 'A cold front', d: ['A warm front', 'High pressure', 'An air mass'], h: 'Look at the color. What does blue make you think of?' },
          { c: 'front', q: 'A cold front is moving toward your town. What will most likely happen?', a: 'Storms, and then cooler air', d: ['Light rain, and then warmer air', 'No change in the weather at all', 'Warm, dry air for the whole month'], h: 'The air behind this front is not warm.' },
          { c: 'front', q: 'Why does rain often fall at a front?', a: 'Warm, moist air is pushed up and cools', d: ['Cold, dry air sinks and then gets warmer', 'The ground pulls the water from the clouds', 'The sun heats the rain until it drops down'], h: 'What happens to water vapor when it goes up high?' },
          { c: 'front', q: 'It rains lightly all day. The next day is warmer. What most likely passed through?', a: 'A warm front', d: ['A cold front', 'A hurricane', 'A tornado'], h: 'Look at the temperature on the next day.' },
          { c: 'front', q: 'The temperature falls 20 degrees in two hours, and the wind changes direction. What is the best claim?', a: 'A cold front passed through', d: ['A warm front passed through', 'The climate of the town changed', 'The barometer stopped working'], h: 'What kind of air moved in?' },
          { c: 'mass', q: 'What is an air mass?', a: 'A huge body of air that is alike all through', d: ['A small cloud that floats over one house only', 'A strong wind that spins around in a circle', 'A tool that scientists use to weigh the air'], h: 'It can be bigger than a whole state.' },
          { c: 'mass', q: 'Air sits over the land in northern Canada for many days. What will that air be like?', a: 'Cold and dry', d: ['Warm and dry', 'Cold and moist', 'Warm and moist'], h: 'Is it north or south? Is it over land or water?' },
          { c: 'mass', q: 'Air from the Gulf moves into North Carolina. What will it most likely bring?', a: 'Warm, moist air', d: ['Cold, dry air', 'Cold, moist air', 'Warm, dry air'], h: 'The Gulf is south of us, and it is full of water.' },
          { c: 'mass', q: 'Why is air that forms over the ocean moist?', a: 'Water evaporates into the air', d: ['Fish breathe water into the air', 'The ocean is always very cold', 'Sand soaks up all the dry air'], h: 'Think about the water cycle.' },
          { c: 'mass', q: 'Two different air masses meet. What forms between them?', a: 'A front', d: ['A season', 'A climate', 'A river'], h: 'It is a line on a weather map.' }
        ] },
      { name: 'The Kitchen', scene: 'kitchen', topic: 'Fractions',
        intro: 'The stove is hot. Green soup bubbles in a pot, and the table is set for two.', note: 'Sit. Eat. Stay.',
        math: [['u2', 'ofnum', 1], ['u3', 'fxf', 0], ['u3', 'wdu', 0], ['u2', 'share', 0]] },
      { name: 'The Attic', scene: 'attic', topic: 'Clouds and forecasting',
        intro: 'Old chairs are covered with white sheets. You count four sheets. Then you count five.', note: 'One of us is breathing.',
        sort: { bins: ['Clear weather', 'Wet weather'], a: ['A big H on the map', 'Air is sinking', 'The barometer is rising', 'No clouds in the sky', 'A 0% chance of rain'], b: ['A big L on the map', 'Moist air is rising', 'A cold front is close', 'Thick, dark clouds', 'A 90% chance of rain'] },
        cards: { cloud: ['How clouds form', 'Moist air <b>rises</b> and <b>cools</b>. The water vapor turns into tiny drops. That is a cloud. High, <b>wispy</b> clouds that get thicker can mean a warm front. Low, <b>thick, puffy</b> clouds that form fast can mean a cold front and heavy rain.'],
          cast: ['Making a forecast', 'A <b>forecast</b> is a prediction that uses data. On a map, <b>H</b> is high pressure and <b>L</b> is low pressure. In the United States, weather usually moves from <b>west to east</b>. Meteorologists use maps, radar, balloons and satellites.'] },
        sci: [
          { c: 'cloud', q: 'What has to happen for a cloud to form?', a: 'Water vapor cools and turns into drops', d: ['Water drops heat up and turn into vapor', 'Smoke from the ground freezes into ice', 'Wind blows dust up until it turns white'], h: 'Think about condensation.' },
          { c: 'cloud', q: 'Which of these makes air rise?', a: 'A mountain in its way', d: ['A high pressure system', 'A clear and calm night', 'A barometer on the wall'], h: 'The wind hits it and has nowhere else to go.' },
          { c: 'cloud', q: 'Low, thick, puffy clouds form fast in the afternoon. What is the best prediction?', a: 'Heavy rain may come soon', d: ['It will be clear all week', 'Light snow fell yesterday', 'The air will get very dry'], h: 'These clouds often come with a cold front.' },
          { c: 'cloud', q: 'High, wispy clouds get thicker and lower all day. What may be coming?', a: 'A warm front with steady rain', d: ['A week of clear and sunny skies', 'A dry spell with no clouds at all', 'A high pressure system with sun'], h: 'The clouds are growing, not going away.' },
          { c: 'cloud', q: 'Why are there often clouds over the Smoky Mountains?', a: 'Moist air rises over them and cools', d: ['The trees burn and make smoke there', 'The mountains are made of cold ice', 'The sun does not shine on mountains'], h: 'What happens to air when it reaches a mountain?' },
          { c: 'cast', q: 'What does a big H on a weather map mean?', a: 'High pressure and clear skies', d: ['Heavy rain with very strong winds', 'Hot air with thunder and lightning', 'A hurricane that is getting close'], h: 'Air is sinking there.' },
          { c: 'cast', q: 'A cold front is just west of Asheville today. What should the forecast for tomorrow say?', a: 'Rain is likely', d: ['It will stay the same', 'The front will go west', 'There will be no clouds'], h: 'Which way does weather usually move?' },
          { c: 'cast', q: 'City A is 28°F with a 70% chance of rain or snow. City B is 10°F with a 0% chance. Which city will most likely get snow?', a: 'City A, because it is cold and wet', d: ['City B, because it is the coldest', 'Both, because both are below 32°F', 'Neither one, because it is too cold'], h: 'Snow needs two things.' },
          { c: 'cast', q: 'Why do meteorologists change their forecasts?', a: 'New data comes in', d: ['They like to guess', 'The map is a secret', 'People ask them to'], h: 'What do they check again and again?' },
          { c: 'cast', q: 'Which tool shows clouds from high above Earth?', a: 'A satellite', d: ['A rain gauge', 'A wind vane', 'A thermometer'], h: 'It is not on the ground.' }
        ] },
      { name: 'The Cellar', scene: 'cellar', topic: 'Division and remainders',
        intro: 'The stairs are gone. Water drips. Someone is humming the same song as the music box.', note: 'I have been down here the whole time.',
        math: [['u4', 'div', 0], ['u4', 'story', 0], ['u4', 'div', 1], ['u4', 'story', 1]] }
    ]
  };
  /* the lost things: each riddle fits only one of them */
  var THINGS = {
    key: 'I open locked doors, but I have no hands.', candle: 'I am tall when I am new and short when I am old.', comb: 'I have many teeth, but I never bite.', map: 'I have cities and rivers, but no people and no water.',
    umbrella: 'I go up when the rain comes down.', mirror: 'Look at me, and you will see yourself.', book: 'I have a spine, but no bones. Open me and read.', hourglass: 'I use falling sand to tell the time.',
    anchor: 'I am heavy metal. Sailors drop me so the ship will not float away.', feather: 'I am light. A bird dropped me.', bell: 'Shake me, and I ring.', boot: 'I have a tongue, but I cannot talk. I go on your foot.',
    glove: 'I have five fingers, but I am not alive.', balloon: 'I float on a string. One poke, and I am gone.', ticket: 'You need me to get on a ride.', magnet: 'I pull on iron and steel without touching them.',
    compass: 'My needle always points north.', camera: 'I have one glass eye, and I save what I see.', guitar: 'Pluck my strings, and I will play a song.', drum: 'Hit me with two sticks to hear me boom.',
    snake: 'I have no legs. I hiss.', spider: 'I have eight legs, and I spin a web.', bat: 'I have wings, but no feathers. I sleep upside down.', skull: 'I am bone. My job was to protect a brain.',
    egg: 'I have a shell with no door. Something yellow is inside.', mushroom: 'I am a decomposer. I grow on old logs.', leaf: 'I am part of a producer. I use sunlight to make food.', thermometer: 'My red line goes up when it gets hot.',
    apple: 'I am a sweet red fruit on a stick.', popcorn: 'I was a hard, small seed. Heat made me jump.', lock: 'I keep things shut until the right key turns in me.', mask: 'Wear me, and no one will know who you are.',
    coin: 'I have a head and a tail, but no body. You can spend me.', horseshoe: 'I am nailed to a hoof. Some people say I am lucky.', crown: 'I sit on the head of a king or a queen.', whistle: 'Blow into me, and I scream.',
    broom: 'I have bristles and a long stick. I sweep the floor.', teacup: 'Hold me by my one handle and take a hot sip.', pumpkin: 'I am round and orange. Carve a face in me.', scissors: 'I have two blades and two finger holes. I cut paper.',
    dice: 'I have six sides and lots of dots. Roll me.', envelope: 'I carry a letter through the mail.', watch: 'I tell the time with two hands and a chain.', button: 'I have four holes. I hold your shirt closed.'
  };

  root.ESCAPE_DATA = { list: D, note: NOTE, things: THINGS };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.ESCAPE_DATA;
})(typeof window !== 'undefined' ? window : globalThis);
