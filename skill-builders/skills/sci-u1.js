/* Skill Builders · Science Unit 1 · The Human Body (NC LS.5.1.1, LS.5.1.2) · © 2026 Alexis Tesnar */
(function () {
  var E = SB.E, A5 = SB.A5, L1 = 'LS.5.1.1', L2 = 'LS.5.1.2';
  SB.unit({
    n: 'sci-u1', label: 'Science Unit 1', title: E('The Human Body'), std: 'LS.5.1.1 · LS.5.1.2', std0: L2, sendUnit: 'Science 1',
    lessons: [
      { id: 'B1', from: [1, 2, 3, 4, 5, 6, 16], prac: ['B1p1', 'B1p2'], title: E('Cells to systems'), std: L1,
        anim: A5.levels('Levels of the body', [
          { e: '🔬', t: 'Cell: the smallest living unit', cap: E('<b>Cells</b> are the building blocks of all living things.') },
          { e: '🧱', t: 'Tissue: cells working together', cap: E('Similar cells work together to make a <b>tissue</b> (like muscle tissue).') },
          { e: '🫀', t: 'Organ: tissues working together', cap: E('Different tissues make an <b>organ</b>, like the heart.') },
          { e: '🔁', t: 'Organ system: organs working together', cap: E('Organs work together in an <b>organ system</b>, like the circulatory system.') },
          { e: '🧍', t: 'Organism: the whole living thing', cap: E('All the systems together make an <b>organism</b>: you!') }]),
        hook: 'Your body is built like a team: small parts make bigger parts that make you!',
        big: E('The body is organized in levels: <b>cells → tissues → organs → organ systems → organism</b>. Each level is made of the one before it, and they all <b>work together</b> to keep you alive.'),
        words: [[E('Cell'), E('the smallest unit of life')], [E('Organ'), E('a body part with a job, like the lungs')], [E('Organ system'), E('organs that work together')]],
        watch: E('A tissue is not an organ. Organs are made of several tissues.'),
        walk: { prob: E('Put these in order from smallest to biggest: organ, cell, organism, tissue, system.'), steps: [
          { q: E('Smallest:'), ch: [E('cell'), [E('tissue'), 'Tissues are made of cells.', 'What are tissues made of?'], [E('organ'), 'Organs are made of tissues.', 'What is the building block of life?']], ln: 'cell' },
          { q: E('Next two:'), ch: [E('tissue, organ'), [E('organ, tissue'), 'Tissues build organs.', 'Which is made of the other?']], ln: 'cell → tissue → organ' },
          { q: E('Last two:'), ch: [E('organ system, organism'), [E('organism, organ system'), 'The organism is the whole body.', 'Which is the whole living thing?']], ln: '→ organ system → organism' }] },
        checks: [
          { id: 'B1c1', std: L1, q: E('The heart is an example of...'), ch: [E('an organ'), [E('a cell'), 'The heart is made of many cells.', 'Is it big or tiny?'], [E('an organism'), 'An organism is a whole living thing.', 'Is the heart a whole living thing?']], hint: E('A body part with a job') },
          { id: 'B1c2', std: L1, q: E('What are tissues made of?'), ch: [E('cells'), [E('organs'), 'Organs are made of tissues, not the other way.', 'What is smaller than a tissue?']], hint: E('Smaller level') },
          { id: 'B1c3', std: L2, q: E('Why do organ systems need each other?'), ch: [E('Each does a job the others need'), [E('They do the same job'), 'Each system has a different job.', 'Does the stomach pump blood?']], hint: E('Teamwork') }],
        can: E('describe the levels of the body.'),
        recap: [E('Cell → tissue → organ'), E('→ organ system → organism'), E('All levels work together')] },

      { id: 'B2', from: [7, 8, 9], prac: ['B1p3', 'B1p4'], title: E('Bones, muscles and nerves'), std: L2,
        anim: A5.chain('How you move', [
          { e: '🧠', t: 'Brain', sub: 'sends a message', cap: E('Your <b>brain</b> decides to move and sends a message.') },
          { e: '⚡', t: 'Nerves', sub: 'carry it', cap: E('<b>Nerves</b> carry the message fast, like wires.') },
          { e: '💪', t: 'Muscles', sub: 'pull', cap: E('<b>Muscles</b> contract and <b>pull</b> on bones.') },
          { e: '🦴', t: 'Bones', sub: 'move at joints', cap: E('<b>Bones</b> move at the <b>joints</b>. The skeleton also supports and protects you.') }]),
        hook: 'How do you kick a ball? Three systems team up in a split second!',
        big: E('The <b>skeletal system</b> (bones) supports and protects the body. The <b>muscular system</b> moves bones by <b>pulling</b>. The <b>nervous system</b> (brain, spinal cord, nerves) sends the messages that control everything.'),
        words: [[E('Joint'), E('where two bones meet and move')], [E('Nerve'), E('carries messages to and from the brain')], [E('Reflex'), E('a fast action you do not think about, like blinking')]],
        watch: E('Muscles can only <b>pull</b>, not push. That is why they work in pairs.'),
        walk: { prob: E('You touch a hot pan and pull your hand away. What happens?'), steps: [
          { q: E('What senses the heat?'), ch: [E('Nerves in the skin'), [E('Bones in the hand'), 'Bones do not sense things.', 'Which system senses?']], ln: 'Nerves sense heat' },
          { q: E('What moves the hand?'), ch: [E('Muscles pulling on bones'), [E('Bones pushing on muscles'), 'Muscles do the pulling.', 'Which tissue can contract?']], ln: 'Muscles pull bones' },
          { q: E('This fast, automatic action is a...'), ch: [E('reflex'), [E('habit'), 'A habit is learned over time.', 'Did you have to think?']], ln: 'Reflex: protects you' }] },
        checks: [
          { id: 'B2c1', std: L2, q: E('Which system protects the brain and heart?'), ch: [E('skeletal'), [E('digestive'), 'Digestion breaks down food.', 'What is hard and protective?'], [E('muscular'), 'Muscles move; the skull and ribs protect.', 'What are the skull and ribs?']], hint: E('Skull and ribs') },
          { id: 'B2c2', std: L2, q: E('Muscles move bones by...'), ch: [E('pulling'), [E('pushing'), 'Muscles can only pull.', 'What does a muscle do when it contracts?']], hint: E('Contract = shorten') },
          { id: 'B2c3', std: L2, q: E('Which part of the nervous system is the control center?'), ch: [E('brain'), [E('nerves'), 'Nerves carry messages.', 'Where are decisions made?'], [E('muscles'), 'Muscles are a different system.', 'Where are decisions made?']], hint: E('In your head') }],
        can: E('explain how bones, muscles and nerves work together.'),
        recap: [E('Brain sends, nerves carry'), E('Muscles pull'), E('Bones support and move')] },

      { id: 'B3', from: [10, 11, 12], prac: ['B1p5', 'B1p6'], title: E('Breathing and the heart'), std: L2,
        anim: A5.cycle('Oxygen trip', [
          { e: '🌬️', t: 'Lungs take in O₂', c: '#1D4ED8', cap: E('You breathe in. The <b>lungs</b> take <b>oxygen</b> from the air.') },
          { e: '🫀', t: 'Heart pumps', c: '#B42318', cap: E('Oxygen goes into the blood. The <b>heart</b> pumps it.') },
          { e: '💪', t: 'Cells use O₂', c: '#15803D', cap: E('Blood vessels carry oxygen to every <b>cell</b> for energy.') },
          { e: '💨', t: 'Breathe out CO₂', c: '#5B6475', cap: E('Cells make <b>carbon dioxide</b>. Blood brings it back to the lungs, and you breathe it out.') }]),
        hook: 'Every breath and every heartbeat is part of one big delivery system!',
        big: E('The <b>respiratory system</b> (lungs) brings in <b>oxygen</b> and removes <b>carbon dioxide</b>. The <b>circulatory system</b> (heart, blood, blood vessels) carries oxygen and nutrients to every cell. When you exercise, you breathe faster and your heart beats faster.'),
        words: [[E('Oxygen'), E('a gas in air your cells need')], [E('Blood vessels'), E('tubes that carry blood')], [E('Pulse'), E('heartbeats you can feel')]],
        watch: E('The heart does not make oxygen. It <b>pumps</b> blood that carries it.'),
        walk: { prob: E('After running, your heart rate goes up. Why?'), steps: [
          { q: E('What do working muscles need more of?'), ch: [E('oxygen'), [E('carbon dioxide'), 'Muscles make carbon dioxide. They do not need more of it.', 'What do cells use for energy?']], ln: 'More oxygen' },
          { q: E('How does the body get it to them faster?'), ch: [E('The heart pumps faster'), [E('The bones grow'), 'Bones do not deliver oxygen.', 'What moves blood?']], ln: 'Heart pumps faster' },
          { q: E('And breathing?'), ch: [E('It gets faster too'), [E('It stops'), 'You need more air, not less.', 'Where does oxygen come from?']], ln: 'Lungs + heart work together' }] },
        checks: [
          { id: 'B3c1', std: L2, q: E('Which organ moves oxygen from the air into the blood?'), ch: [E('lungs'), [E('stomach'), 'The stomach digests food.', 'Where does air go?'], [E('brain'), 'The brain controls, it does not take in air.', 'Where does air go?']], hint: E('Breathing') },
          { id: 'B3c2', std: L2, q: E('What is the job of the circulatory system?'), ch: [E('carry oxygen and nutrients to cells'), [E('break down food into nutrients'), 'That is digestion.', 'What does blood do?'], [E('hold up the body and protect it'), 'That is the skeleton.', 'What does blood do?']], hint: E('Blood delivers') },
          { id: 'B3c3', std: L2, q: E('What gas do you breathe out more of?'), ch: [E('carbon dioxide'), [E('oxygen'), 'Cells use oxygen up.', 'What waste gas do cells make?']], hint: E('Waste gas') }],
        can: E('explain how the lungs and heart work together.'),
        recap: [E('Lungs: oxygen in, CO₂ out'), E('Heart pumps blood'), E('Exercise: both speed up')] },

      { id: 'B4', from: [13, 14, 15, 17], prac: ['B1p7', 'B1p8'], title: E('Digestion'), std: L2,
        anim: A5.chain('The path of food', [
          { e: '👄', t: 'Mouth', sub: 'chew + saliva', cap: E('The <b>mouth</b> chews food. Saliva starts breaking it down.') },
          { e: '⬇️', t: 'Esophagus', sub: 'tube down', cap: E('The <b>esophagus</b> squeezes food down to the stomach.') },
          { e: '🫃', t: 'Stomach', sub: 'mix + acid', cap: E('The <b>stomach</b> mixes food with acid.') },
          { e: '〰️', t: 'Small intestine', sub: 'nutrients to blood', cap: E('The <b>small intestine</b> moves nutrients into the <b>blood</b>.') },
          { e: '🚽', t: 'Large intestine', sub: 'water + waste', cap: E('The <b>large intestine</b> takes back water and removes waste.') }]),
        hook: 'Where does your lunch go? It takes a long trip through your body!',
        big: E('The <b>digestive system</b> breaks food into <b>nutrients</b>. The small intestine passes them to the <b>circulatory system</b>, which carries them to every cell. Cells use nutrients and oxygen for <b>energy</b>.'),
        words: [[E('Nutrients'), E('parts of food the body uses')], [E('Digestion'), E('breaking food down')]],
        watch: E('Most nutrients are absorbed in the <b>small</b> intestine, not the stomach.'),
        walk: { prob: E('How does energy from a sandwich reach your leg muscles?'), steps: [
          { q: E('First, the sandwich is...'), ch: [E('broken down by the digestive system'), [E('pumped by the heart'), 'Food goes to the digestive system first.', 'Where does food go first?']], ln: 'Digested into nutrients' },
          { q: E('Nutrients enter the blood in the...'), ch: [E('small intestine'), [E('food tube'), 'The esophagus is just a tube.', 'Which part absorbs nutrients?'], [E('stomach acid'), 'The mouth starts digestion.', 'Which part absorbs?']], ln: 'Small intestine → blood' },
          { q: E('Then the nutrients travel by...'), ch: [E('the circulatory system'), [E('the skeletal system'), 'Bones do not carry nutrients.', 'What carries things through the body?']], ln: 'Blood → leg muscles' }] },
        checks: [
          { id: 'B4c1', std: L2, q: E('Where are most nutrients absorbed?'), ch: [E('small intestine'), [E('stomach'), 'The stomach mixes. The small intestine absorbs.', 'Which part passes nutrients to the blood?'], [E('large intestine'), 'It takes back water.', 'Which part absorbs nutrients?']], hint: E('Long and thin') },
          { id: 'B4c2', std: L2, q: E('Which two systems work together to feed your cells?'), ch: [E('digestive and circulatory'), [E('skeletal and muscular'), 'Those help you move.', 'Which breaks down food, and which carries it?'], [E('nervous and skeletal'), 'Those control and support.', 'Which breaks down food?']], hint: E('Break down + carry') },
          { id: 'B4c3', std: L2, q: E('What is the first step of digestion?'), ch: [E('chewing in the mouth'), [E('acid in the stomach'), 'Food reaches the mouth first.', 'Where does food enter?']], hint: E('Where food enters') }],
        can: E('trace food through the digestive system.'),
        recap: [E('Mouth → esophagus → stomach'), E('→ small intestine (nutrients) → large intestine'), E('Blood carries nutrients to cells')] }
    ],
    practice: [
      { id: 'B1p1', std: L1, q: E('Which is the largest level?'), ch: [E('organism'), [E('organ'), 'Many organs work together to make something bigger.', 'Which is the whole living thing?'], [E('tissue'), 'Tissues are small.', 'Which is the whole living thing?']], hint: E('The whole body') },
      { id: 'B1p2', std: L1, q: E('Muscle tissue is made of...'), ch: [E('muscle cells'), [E('organs'), 'Tissues are made of cells.', 'What is smaller than tissue?']], hint: E('Smaller level') },
      { id: 'B1p3', std: L2, q: E('Where two bones meet and move is a...'), ch: [E('joint'), [E('nerve'), 'Nerves carry messages.', 'What lets your knee bend?']], hint: E('Knee, elbow') },
      { id: 'B1p4', std: L2, q: E('Blinking when something flies at your eye is a...'), ch: [E('reflex'), [E('learned skill'), 'You do it without thinking.', 'Did you plan it?']], hint: E('Automatic') },
      { id: 'B1p5', std: L2, q: E('Which organ pumps blood?'), ch: [E('heart'), [E('lungs'), 'Lungs handle air.', 'What beats?']], hint: E('It beats') },
      { id: 'B1p6', std: L2, q: E('Resting pulse 70, after jumping 110. How many more beats per minute?'), ans: 40, miss: [[180, 'Subtract to compare.', 'What is 110 − 70?']], hint: '110 − 70' },
      { id: 'B1p7', std: L2, q: E('Which organ mixes food with acid?'), ch: [E('stomach'), [E('small intestine'), 'The small intestine absorbs.', 'Which organ churns food?']], hint: E('Churns food') },
      { id: 'B1p8', std: L2, q: E('If the digestive system stopped working, cells would lack...'), ch: [E('nutrients'), [E('bones'), 'Bones are part of the skeleton.', 'What does digestion provide?']], hint: E('From food') }
    ]
  });
})();
