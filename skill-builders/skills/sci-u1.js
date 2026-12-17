/* Skill Builders · Science Unit 1 · The Human Body (NC LS.5.1.1, LS.5.1.2) · © 2026 Alexis Tesnar */
(function () {
  var E = SB.E, A5 = SB.A5, L1 = 'LS.5.1.1', L2 = 'LS.5.1.2';
  SB.unit({
    n: 'sci-u1', label: 'Science Unit 1', title: E('The Human Body', 'El cuerpo humano'), std: 'LS.5.1.1 · LS.5.1.2', std0: L2, sendUnit: 'Science 1',
    lessons: [
      { id: 'B1', from: [1, 2, 3, 4, 5, 6, 16], prac: ['B1p1', 'B1p2'], title: E('Cells to systems', 'De células a sistemas'), std: L1,
        anim: A5.levels('Levels of the body', [
          { e: '🔬', t: 'Cell: the smallest living unit', cap: E('<b>Cells</b> are the building blocks of all living things.', 'Las <b>células</b> son los bloques de los seres vivos.') },
          { e: '🧱', t: 'Tissue: cells working together', cap: E('Similar cells work together to make a <b>tissue</b> (like muscle tissue).', 'Células parecidas forman un <b>tejido</b>.') },
          { e: '🫀', t: 'Organ: tissues working together', cap: E('Different tissues make an <b>organ</b>, like the heart.', 'Varios tejidos forman un <b>órgano</b>, como el corazón.') },
          { e: '🔁', t: 'Organ system: organs working together', cap: E('Organs work together in an <b>organ system</b>, like the circulatory system.', 'Los órganos forman un <b>sistema</b>.') },
          { e: '🧍', t: 'Organism: the whole living thing', cap: E('All the systems together make an <b>organism</b>: you!', 'Todos los sistemas forman un <b>organismo</b>: ¡tú!') }]),
        hook: 'Your body is built like a team: small parts make bigger parts that make you!',
        big: E('The body is organized in levels: <b>cells → tissues → organs → organ systems → organism</b>. Each level is made of the one before it, and they all <b>work together</b> to keep you alive.', 'El cuerpo se organiza en niveles: <b>células → tejidos → órganos → sistemas → organismo</b>.'),
        words: [[E('Cell', 'Célula'), E('the smallest unit of life', 'la unidad más pequeña de la vida')], [E('Organ', 'Órgano'), E('a body part with a job, like the lungs', 'una parte del cuerpo con un trabajo')], [E('Organ system', 'Sistema de órganos'), E('organs that work together', 'órganos que trabajan juntos')]],
        watch: E('A tissue is not an organ. Organs are made of several tissues.', 'Un tejido no es un órgano.'),
        walk: { prob: E('Put these in order from smallest to biggest: organ, cell, organism, tissue, system.', 'Ordena del más pequeño al más grande: órgano, célula, organismo, tejido, sistema.'), steps: [
          { q: E('Smallest:', 'El más pequeño:'), ch: [E('cell', 'célula'), [E('tissue', 'tejido'), 'Tissues are made of cells.', 'What are tissues made of?'], [E('organ', 'órgano'), 'Organs are made of tissues.', 'What is the building block of life?']], ln: 'cell' },
          { q: E('Next two:', 'Los dos siguientes:'), ch: [E('tissue, organ', 'tejido, órgano'), [E('organ, tissue', 'órgano, tejido'), 'Tissues build organs.', 'Which is made of the other?']], ln: 'cell → tissue → organ' },
          { q: E('Last two:', 'Los dos últimos:'), ch: [E('organ system, organism', 'sistema, organismo'), [E('organism, organ system', 'organismo, sistema'), 'The organism is the whole body.', 'Which is the whole living thing?']], ln: '→ organ system → organism' }] },
        checks: [
          { id: 'B1c1', std: L1, q: E('The heart is an example of...', 'El corazón es un ejemplo de...'), ch: [E('an organ', 'un órgano'), [E('a cell', 'una célula'), 'The heart is made of many cells.', 'Is it big or tiny?'], [E('an organism', 'un organismo'), 'An organism is a whole living thing.', 'Is the heart a whole living thing?']], hint: E('A body part with a job', 'Parte del cuerpo con un trabajo') },
          { id: 'B1c2', std: L1, q: E('What are tissues made of?', '¿De qué están hechos los tejidos?'), ch: [E('cells', 'células'), [E('organs', 'órganos'), 'Organs are made of tissues, not the other way.', 'What is smaller than a tissue?']], hint: E('Smaller level', 'Nivel más pequeño') },
          { id: 'B1c3', std: L2, q: E('Why do organ systems need each other?', '¿Por qué los sistemas se necesitan?'), ch: [E('Each does a job the others need', 'Cada uno hace un trabajo que los otros necesitan'), [E('They do the same job', 'Hacen el mismo trabajo'), 'Each system has a different job.', 'Does the stomach pump blood?']], hint: E('Teamwork', 'Trabajo en equipo') }],
        can: E('describe the levels of the body.', 'describir los niveles del cuerpo.'),
        recap: [E('Cell → tissue → organ', 'Célula → tejido → órgano'), E('→ organ system → organism', '→ sistema → organismo'), E('All levels work together', 'Todos trabajan juntos')] },

      { id: 'B2', from: [7, 8, 9], prac: ['B1p3', 'B1p4'], title: E('Bones, muscles and nerves', 'Huesos, músculos y nervios'), std: L2,
        anim: A5.chain('How you move', [
          { e: '🧠', t: 'Brain', sub: 'sends a message', cap: E('Your <b>brain</b> decides to move and sends a message.', 'El <b>cerebro</b> manda un mensaje.') },
          { e: '⚡', t: 'Nerves', sub: 'carry it', cap: E('<b>Nerves</b> carry the message fast, like wires.', 'Los <b>nervios</b> llevan el mensaje.') },
          { e: '💪', t: 'Muscles', sub: 'pull', cap: E('<b>Muscles</b> contract and <b>pull</b> on bones.', 'Los <b>músculos</b> se contraen y <b>jalan</b>.') },
          { e: '🦴', t: 'Bones', sub: 'move at joints', cap: E('<b>Bones</b> move at the <b>joints</b>. The skeleton also supports and protects you.', 'Los <b>huesos</b> se mueven en las <b>articulaciones</b>.') }]),
        hook: 'How do you kick a ball? Three systems team up in a split second!',
        big: E('The <b>skeletal system</b> (bones) supports and protects the body. The <b>muscular system</b> moves bones by <b>pulling</b>. The <b>nervous system</b> (brain, spinal cord, nerves) sends the messages that control everything.', 'El <b>sistema óseo</b> sostiene y protege. El <b>muscular</b> mueve los huesos <b>jalando</b>. El <b>nervioso</b> manda los mensajes.'),
        words: [[E('Joint', 'Articulación'), E('where two bones meet and move', 'donde se unen dos huesos')], [E('Nerve', 'Nervio'), E('carries messages to and from the brain', 'lleva mensajes al cerebro y desde él')], [E('Reflex', 'Reflejo'), E('a fast action you do not think about, like blinking', 'una acción rápida sin pensar')]],
        watch: E('Muscles can only <b>pull</b>, not push. That is why they work in pairs.', 'Los músculos solo <b>jalan</b>; trabajan en pares.'),
        walk: { prob: E('You touch a hot pan and pull your hand away. What happens?', 'Tocas una olla caliente y quitas la mano. ¿Qué pasa?'), steps: [
          { q: E('What senses the heat?', '¿Qué siente el calor?'), ch: [E('Nerves in the skin', 'Nervios de la piel'), [E('Bones in the hand', 'Huesos de la mano'), 'Bones do not sense things.', 'Which system senses?']], ln: 'Nerves sense heat' },
          { q: E('What moves the hand?', '¿Qué mueve la mano?'), ch: [E('Muscles pulling on bones', 'Músculos que jalan los huesos'), [E('Bones pushing on muscles', 'Huesos que empujan músculos'), 'Muscles do the pulling.', 'Which tissue can contract?']], ln: 'Muscles pull bones' },
          { q: E('This fast, automatic action is a...', 'Esta acción rápida y automática es un...'), ch: [E('reflex', 'reflejo'), [E('habit', 'hábito'), 'A habit is learned over time.', 'Did you have to think?']], ln: 'Reflex: protects you' }] },
        checks: [
          { id: 'B2c1', std: L2, q: E('Which system protects the brain and heart?', '¿Qué sistema protege el cerebro y el corazón?'), ch: [E('skeletal', 'óseo'), [E('digestive', 'digestivo'), 'Digestion breaks down food.', 'What is hard and protective?'], [E('muscular', 'muscular'), 'Muscles move; the skull and ribs protect.', 'What are the skull and ribs?']], hint: E('Skull and ribs', 'Cráneo y costillas') },
          { id: 'B2c2', std: L2, q: E('Muscles move bones by...', 'Los músculos mueven los huesos al...'), ch: [E('pulling', 'jalar'), [E('pushing', 'empujar'), 'Muscles can only pull.', 'What does a muscle do when it contracts?']], hint: E('Contract = shorten', 'Contraer = acortar') },
          { id: 'B2c3', std: L2, q: E('Which part of the nervous system is the control center?', '¿Qué parte del sistema nervioso es el centro de control?'), ch: [E('brain', 'cerebro'), [E('nerves', 'nervios'), 'Nerves carry messages.', 'Where are decisions made?'], [E('muscles', 'músculos'), 'Muscles are a different system.', 'Where are decisions made?']], hint: E('In your head', 'En tu cabeza') }],
        can: E('explain how bones, muscles and nerves work together.', 'explicar cómo trabajan huesos, músculos y nervios.'),
        recap: [E('Brain sends, nerves carry', 'El cerebro manda, los nervios llevan'), E('Muscles pull', 'Los músculos jalan'), E('Bones support and move', 'Los huesos sostienen y se mueven')] },

      { id: 'B3', from: [10, 11, 12], prac: ['B1p5', 'B1p6'], title: E('Breathing and the heart', 'La respiración y el corazón'), std: L2,
        anim: A5.cycle('Oxygen trip', [
          { e: '🌬️', t: 'Lungs take in O₂', c: '#1D4ED8', cap: E('You breathe in. The <b>lungs</b> take <b>oxygen</b> from the air.', 'Los <b>pulmones</b> toman <b>oxígeno</b>.') },
          { e: '🫀', t: 'Heart pumps', c: '#B42318', cap: E('Oxygen goes into the blood. The <b>heart</b> pumps it.', 'El <b>corazón</b> bombea la sangre.') },
          { e: '💪', t: 'Cells use O₂', c: '#15803D', cap: E('Blood vessels carry oxygen to every <b>cell</b> for energy.', 'La sangre lleva oxígeno a las <b>células</b>.') },
          { e: '💨', t: 'Breathe out CO₂', c: '#5B6475', cap: E('Cells make <b>carbon dioxide</b>. Blood brings it back to the lungs, and you breathe it out.', 'Exhalas el <b>dióxido de carbono</b>.') }]),
        hook: 'Every breath and every heartbeat is part of one big delivery system!',
        big: E('The <b>respiratory system</b> (lungs) brings in <b>oxygen</b> and removes <b>carbon dioxide</b>. The <b>circulatory system</b> (heart, blood, blood vessels) carries oxygen and nutrients to every cell. When you exercise, you breathe faster and your heart beats faster.', 'El <b>sistema respiratorio</b> trae <b>oxígeno</b>. El <b>circulatorio</b> lo lleva a cada célula. Al hacer ejercicio respiras y late tu corazón más rápido.'),
        words: [[E('Oxygen', 'Oxígeno'), E('a gas in air your cells need', 'un gas del aire que necesitan las células')], [E('Blood vessels', 'Vasos sanguíneos'), E('tubes that carry blood', 'tubos que llevan la sangre')], [E('Pulse', 'Pulso'), E('heartbeats you can feel', 'los latidos que puedes sentir')]],
        watch: E('The heart does not make oxygen. It <b>pumps</b> blood that carries it.', 'El corazón no hace oxígeno; <b>bombea</b> la sangre.'),
        walk: { prob: E('After running, your heart rate goes up. Why?', 'Después de correr, tu pulso sube. ¿Por qué?'), steps: [
          { q: E('What do working muscles need more of?', '¿Qué necesitan más los músculos?'), ch: [E('oxygen', 'oxígeno'), [E('carbon dioxide', 'dióxido de carbono'), 'Muscles make CO₂; they need oxygen.', 'What do cells use for energy?']], ln: 'More oxygen' },
          { q: E('How does the body get it to them faster?', '¿Cómo lo lleva más rápido?'), ch: [E('The heart pumps faster', 'El corazón bombea más rápido'), [E('The bones grow', 'Los huesos crecen'), 'Bones do not deliver oxygen.', 'What moves blood?']], ln: 'Heart pumps faster' },
          { q: E('And breathing?', '¿Y la respiración?'), ch: [E('It gets faster too', 'También se acelera'), [E('It stops', 'Se detiene'), 'You need more air, not less.', 'Where does oxygen come from?']], ln: 'Lungs + heart work together' }] },
        checks: [
          { id: 'B3c1', std: L2, q: E('Which organ moves oxygen from the air into the blood?', '¿Qué órgano pasa el oxígeno del aire a la sangre?'), ch: [E('lungs', 'pulmones'), [E('stomach', 'estómago'), 'The stomach digests food.', 'Where does air go?'], [E('brain', 'cerebro'), 'The brain controls, it does not take in air.', 'Where does air go?']], hint: E('Breathing', 'Respirar') },
          { id: 'B3c2', std: L2, q: E('What is the job of the circulatory system?', '¿Cuál es el trabajo del sistema circulatorio?'), ch: [E('carry oxygen and nutrients to cells', 'llevar oxígeno y nutrientes a las células'), [E('break down food', 'descomponer la comida'), 'That is digestion.', 'What does blood do?'], [E('hold up the body', 'sostener el cuerpo'), 'That is the skeleton.', 'What does blood do?']], hint: E('Blood delivers', 'La sangre reparte') },
          { id: 'B3c3', std: L2, q: E('What gas do you breathe out more of?', '¿Qué gas exhalas más?'), ch: [E('carbon dioxide', 'dióxido de carbono'), [E('oxygen', 'oxígeno'), 'Cells use oxygen up.', 'What waste gas do cells make?']], hint: E('Waste gas', 'Gas de desecho') }],
        can: E('explain how the lungs and heart work together.', 'explicar cómo trabajan juntos pulmones y corazón.'),
        recap: [E('Lungs: oxygen in, CO₂ out', 'Pulmones: entra oxígeno, sale CO₂'), E('Heart pumps blood', 'El corazón bombea'), E('Exercise: both speed up', 'Ejercicio: ambos aceleran')] },

      { id: 'B4', from: [13, 14, 15, 17], prac: ['B1p7', 'B1p8'], title: E('Digestion', 'La digestión'), std: L2,
        anim: A5.chain('The path of food', [
          { e: '👄', t: 'Mouth', sub: 'chew + saliva', cap: E('The <b>mouth</b> chews food. Saliva starts breaking it down.', 'La <b>boca</b> mastica; la saliva empieza a descomponer.') },
          { e: '⬇️', t: 'Esophagus', sub: 'tube down', cap: E('The <b>esophagus</b> squeezes food down to the stomach.', 'El <b>esófago</b> baja la comida.') },
          { e: '🫃', t: 'Stomach', sub: 'mix + acid', cap: E('The <b>stomach</b> mixes food with acid.', 'El <b>estómago</b> mezcla con ácido.') },
          { e: '〰️', t: 'Small intestine', sub: 'nutrients to blood', cap: E('The <b>small intestine</b> moves nutrients into the <b>blood</b>.', 'El <b>intestino delgado</b> pasa los nutrientes a la <b>sangre</b>.') },
          { e: '🚽', t: 'Large intestine', sub: 'water + waste', cap: E('The <b>large intestine</b> takes back water and removes waste.', 'El <b>intestino grueso</b> absorbe agua.') }]),
        hook: 'Where does your lunch go? It takes a long trip through your body!',
        big: E('The <b>digestive system</b> breaks food into <b>nutrients</b>. The small intestine passes them to the <b>circulatory system</b>, which carries them to every cell. Cells use nutrients and oxygen for <b>energy</b>.', 'El <b>sistema digestivo</b> descompone la comida en <b>nutrientes</b>. La sangre los lleva a las células para dar <b>energía</b>.'),
        words: [[E('Nutrients', 'Nutrientes'), E('parts of food the body uses', 'partes de la comida que usa el cuerpo')], [E('Digestion', 'Digestión'), E('breaking food down', 'descomponer la comida')]],
        watch: E('Most nutrients are absorbed in the <b>small</b> intestine, not the stomach.', 'Casi todos los nutrientes se absorben en el intestino <b>delgado</b>.'),
        walk: { prob: E('How does energy from a sandwich reach your leg muscles?', '¿Cómo llega la energía de un sándwich a los músculos de la pierna?'), steps: [
          { q: E('First, the sandwich is...', 'Primero, el sándwich...'), ch: [E('broken down by the digestive system', 'lo descompone el sistema digestivo'), [E('pumped by the heart', 'lo bombea el corazón'), 'Food goes to the digestive system first.', 'Where does food go first?']], ln: 'Digested into nutrients' },
          { q: E('Nutrients enter the blood in the...', 'Los nutrientes entran a la sangre en el...'), ch: [E('small intestine', 'intestino delgado'), [E('esophagus', 'esófago'), 'The esophagus is just a tube.', 'Which part absorbs nutrients?'], [E('mouth', 'boca'), 'The mouth starts digestion.', 'Which part absorbs?']], ln: 'Small intestine → blood' },
          { q: E('Then the nutrients travel by...', 'Luego viajan por...'), ch: [E('the circulatory system', 'el sistema circulatorio'), [E('the skeletal system', 'el sistema óseo'), 'Bones do not carry nutrients.', 'What carries things through the body?']], ln: 'Blood → leg muscles' }] },
        checks: [
          { id: 'B4c1', std: L2, q: E('Where are most nutrients absorbed?', '¿Dónde se absorben casi todos los nutrientes?'), ch: [E('small intestine', 'intestino delgado'), [E('stomach', 'estómago'), 'The stomach mixes. The small intestine absorbs.', 'Which part passes nutrients to the blood?'], [E('large intestine', 'intestino grueso'), 'It takes back water.', 'Which part absorbs nutrients?']], hint: E('Long and thin', 'Largo y delgado') },
          { id: 'B4c2', std: L2, q: E('Which two systems work together to feed your cells?', '¿Qué dos sistemas alimentan a tus células?'), ch: [E('digestive and circulatory', 'digestivo y circulatorio'), [E('skeletal and muscular', 'óseo y muscular'), 'Those help you move.', 'Which breaks down food, and which carries it?'], [E('nervous and skeletal', 'nervioso y óseo'), 'Those control and support.', 'Which breaks down food?']], hint: E('Break down + carry', 'Descomponer + llevar') },
          { id: 'B4c3', std: L2, q: E('What is the first step of digestion?', '¿Cuál es el primer paso de la digestión?'), ch: [E('chewing in the mouth', 'masticar en la boca'), [E('acid in the stomach', 'ácido en el estómago'), 'Food reaches the mouth first.', 'Where does food enter?']], hint: E('Where food enters', 'Por donde entra') }],
        can: E('trace food through the digestive system.', 'seguir la comida por el sistema digestivo.'),
        recap: [E('Mouth → esophagus → stomach', 'Boca → esófago → estómago'), E('→ small intestine (nutrients) → large intestine', '→ intestino delgado → grueso'), E('Blood carries nutrients to cells', 'La sangre lleva los nutrientes')] }
    ],
    practice: [
      { id: 'B1p1', std: L1, q: E('Which is the largest level?', '¿Cuál es el nivel más grande?'), ch: [E('organism', 'organismo'), [E('organ', 'órgano'), 'Many organs make one organism.', 'Which is the whole living thing?'], [E('tissue', 'tejido'), 'Tissues are small.', 'Which is the whole living thing?']], hint: E('The whole body', 'El cuerpo entero') },
      { id: 'B1p2', std: L1, q: E('Muscle tissue is made of...', 'El tejido muscular está hecho de...'), ch: [E('muscle cells', 'células musculares'), [E('organs', 'órganos'), 'Tissues are made of cells.', 'What is smaller than tissue?']], hint: E('Smaller level', 'Nivel menor') },
      { id: 'B1p3', std: L2, q: E('Where two bones meet and move is a...', 'Donde dos huesos se unen y se mueven es una...'), ch: [E('joint', 'articulación'), [E('nerve', 'nervio'), 'Nerves carry messages.', 'What lets your knee bend?']], hint: E('Knee, elbow', 'Rodilla, codo') },
      { id: 'B1p4', std: L2, q: E('Blinking when something flies at your eye is a...', 'Parpadear cuando algo va a tu ojo es un...'), ch: [E('reflex', 'reflejo'), [E('learned skill', 'habilidad aprendida'), 'You do it without thinking.', 'Did you plan it?']], hint: E('Automatic', 'Automático') },
      { id: 'B1p5', std: L2, q: E('Which organ pumps blood?', '¿Qué órgano bombea la sangre?'), ch: [E('heart', 'corazón'), [E('lungs', 'pulmones'), 'Lungs handle air.', 'What beats?']], hint: E('It beats', 'Late') },
      { id: 'B1p6', std: L2, q: E('Resting pulse 70, after jumping 110. How many more beats per minute?', 'Pulso en reposo 70, después de saltar 110. ¿Cuántos más por minuto?'), ans: 40, miss: [[180, 'Subtract to compare.', 'What is 110 − 70?']], hint: '110 − 70' },
      { id: 'B1p7', std: L2, q: E('Which organ mixes food with acid?', '¿Qué órgano mezcla la comida con ácido?'), ch: [E('stomach', 'estómago'), [E('small intestine', 'intestino delgado'), 'The small intestine absorbs.', 'Which organ churns food?']], hint: E('Churns food', 'Revuelve la comida') },
      { id: 'B1p8', std: L2, q: E('If the digestive system stopped working, cells would lack...', 'Si el sistema digestivo dejara de funcionar, a las células les faltarían...'), ch: [E('nutrients', 'nutrientes'), [E('bones', 'huesos'), 'Bones are part of the skeleton.', 'What does digestion provide?']], hint: E('From food', 'De la comida') }
    ]
  });
})();
