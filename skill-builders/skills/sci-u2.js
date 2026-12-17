/* Skill Builders · Science Unit 2 · Traits and Heredity (NC LS.5.3.1, LS.5.3.2) · © 2026 Alexis Tesnar */
(function () {
  var E = SB.E, A5 = SB.A5, H1 = 'LS.5.3.2', H2 = 'LS.5.3.2', I1 = 'LS.5.3.1';
  SB.unit({
    n: 'sci-u2', label: 'Science Unit 2', title: E('Traits and Heredity', 'Rasgos y herencia'), std: 'LS.5.3.1 · LS.5.3.2', std0: H1, sendUnit: 'Science 2',
    lessons: [
      { id: 'T1', from: [1, 2, 3, 5, 9], prac: ['T2p1', 'T2p2'], title: E('Inherited or acquired?', '¿Heredado o adquirido?'), std: H1,
        anim: A5.sort2('Two kinds of traits', 'Inherited (from parents)', 'Acquired (from life)', [
          { side: 0, e: '🐕', t: 'fur color', cap: E('Fur color comes from the parents: <b>inherited</b>.', 'El color del pelo viene de los padres: <b>heredado</b>.') },
          { side: 1, e: '🩹', t: 'a scar', cap: E('A scar comes from an injury: <b>acquired</b>.', 'Una cicatriz viene de una herida: <b>adquirido</b>.') },
          { side: 0, e: '👁️', t: 'eye color', cap: E('Eye color is <b>inherited</b>.', 'El color de ojos es <b>heredado</b>.') },
          { side: 1, e: '✂️', t: 'short haircut', cap: E('A haircut is <b>acquired</b>: it happened after birth.', 'Un corte de pelo es <b>adquirido</b>.') }]),
        hook: 'Why do puppies look like their parents, but a puppy’s scar does not get passed on?',
        big: E('An <b>inherited trait</b> is passed from parents to offspring (eye color, fur color, ear shape). An <b>acquired trait</b> comes from the environment or experiences during life (a scar, muscles from exercise, dyed hair). Acquired traits are <b>not</b> passed to offspring.', 'Un <b>rasgo heredado</b> pasa de padres a hijos. Un <b>rasgo adquirido</b> viene del ambiente o la experiencia y <b>no</b> se hereda.'),
        words: [[E('Trait', 'Rasgo'), E('a feature of a living thing', 'una característica de un ser vivo')], [E('Inherited', 'Heredado'), E('passed from parents', 'pasado de los padres')], [E('Acquired', 'Adquirido'), E('gained during life', 'ganado durante la vida')]],
        watch: E('If you got it <b>after</b> birth from something that happened, it is acquired.', 'Si lo obtuviste <b>después</b> de nacer por algo que pasó, es adquirido.'),
        walk: { prob: E('A dog has brown fur and a torn ear from a fight. Sort the traits.', 'Un perro tiene pelo café y una oreja rota por una pelea. Clasifica.'), steps: [
          { q: E('Brown fur is...', 'El pelo café es...'), ch: [E('inherited', 'heredado'), [E('acquired', 'adquirido'), 'The dog was born with it from its parents.', 'Did something happen to make the fur brown?']], ln: 'Brown fur: inherited' },
          { q: E('A torn ear is...', 'La oreja rota es...'), ch: [E('acquired', 'adquirida'), [E('inherited', 'heredada'), 'It came from a fight.', 'Was the dog born with it?']], ln: 'Torn ear: acquired' },
          { q: E('Will its puppies have torn ears?', '¿Sus cachorros tendrán la oreja rota?'), ch: [E('no', 'no'), [E('yes', 'sí'), 'Acquired traits are not passed on.', 'Can an injury be inherited?']], ln: 'Acquired traits are not inherited' }] },
        checks: [
          { id: 'T1c1', std: H1, q: E('Which is an inherited trait?', '¿Cuál es un rasgo heredado?'), ch: [E('freckles', 'pecas'), [E('a broken arm', 'un brazo roto'), 'That came from an accident.', 'Which were you born with?'], [E('pierced ears', 'orejas perforadas'), 'That was done after birth.', 'Which comes from parents?']], hint: E('From parents', 'De los padres') },
          { id: 'T1c2', std: H1, q: E('Strong muscles from lifting weights are...', 'Músculos fuertes por levantar pesas son...'), ch: [E('acquired', 'adquiridos'), [E('inherited', 'heredados'), 'They came from exercise.', 'Did exercise cause it?']], hint: E('From exercise', 'Por ejercicio') },
          { id: 'T1c3', std: H2, q: E('A cat with a short tail from an accident has kittens. Their tails will most likely be...', 'Una gata con la cola corta por un accidente tiene gatitos. Sus colas serán...'), ch: [E('normal length', 'de largo normal'), [E('short, like the mother’s', 'cortas como la de la madre'), 'The short tail was acquired.', 'Are acquired traits passed on?']], hint: E('Acquired traits are not passed on.', 'Lo adquirido no se hereda.') }],
        can: E('tell inherited traits from acquired traits.', 'distinguir rasgos heredados y adquiridos.'),
        recap: [E('Inherited: from parents', 'Heredado: de los padres'), E('Acquired: from life', 'Adquirido: de la vida'), E('Only inherited traits pass on', 'Solo lo heredado se pasa')] },

      { id: 'T2', from: [4], prac: ['T2p3', 'T2p4'], title: E('Instinct or learned?', '¿Instinto o aprendido?'), std: I1,
        anim: A5.sort2('Behaviors', 'Instinct (born knowing)', 'Learned (taught or practiced)', [
          { side: 0, e: '🕷️', t: 'spider spins a web', cap: E('Spiders spin webs without lessons: <b>instinct</b>.', 'Las arañas tejen sin aprender: <b>instinto</b>.') },
          { side: 1, e: '🐕', t: 'dog sits on command', cap: E('A dog learns to sit from training: <b>learned</b>.', 'Un perro aprende a sentarse: <b>aprendido</b>.') },
          { side: 0, e: '🐦', t: 'birds fly south', cap: E('Migration is an <b>instinct</b>.', 'Migrar es <b>instinto</b>.') },
          { side: 1, e: '🚲', t: 'riding a bike', cap: E('Riding a bike takes practice: <b>learned</b>.', 'Andar en bicicleta se <b>aprende</b>.') }]),
        hook: 'A baby turtle runs to the ocean all by itself. Who taught it? Nobody!',
        big: E('An <b>instinct</b> is a behavior an animal is <b>born knowing</b> how to do (it is inherited). A <b>learned behavior</b> comes from <b>experience, practice or being taught</b>. Many animals use both.', 'Un <b>instinto</b> es un comportamiento con el que se <b>nace</b>. Un <b>comportamiento aprendido</b> viene de la <b>experiencia o enseñanza</b>.'),
        words: [[E('Instinct', 'Instinto'), E('a behavior an animal is born with', 'un comportamiento con el que se nace')], [E('Learned behavior', 'Comportamiento aprendido'), E('a behavior gained by experience', 'un comportamiento por experiencia')]],
        watch: E('Ask: could the animal do it the very first time with no help? Then it is instinct.', 'Pregunta: ¿lo puede hacer la primera vez sin ayuda?'),
        walk: { prob: E('A baby bird opens its mouth for food. Later it learns which berries taste bad. Sort them.', 'Un pajarito abre el pico para comer. Después aprende qué bayas saben mal. Clasifica.'), steps: [
          { q: E('Opening its mouth for food:', 'Abrir el pico:'), ch: [E('instinct', 'instinto'), [E('learned', 'aprendido'), 'It did it the first time with no teaching.', 'Did anyone teach it?']], ln: 'instinct' },
          { q: E('Avoiding bad berries:', 'Evitar bayas malas:'), ch: [E('learned', 'aprendido'), [E('instinct', 'instinto'), 'It learned from experience (tasting).', 'Did it know before trying?']], ln: 'learned' },
          { q: E('Which is passed from parents?', '¿Cuál viene de los padres?'), ch: [E('the instinct', 'el instinto'), [E('the learned behavior', 'lo aprendido'), 'Learned behaviors come from experience.', 'Which is inherited?']], ln: 'Instincts are inherited' }] },
        checks: [
          { id: 'T2c1', std: I1, q: E('A newborn baby crying when hungry is...', 'Un bebé que llora con hambre es...'), ch: [E('an instinct', 'un instinto'), [E('learned', 'aprendido'), 'Babies do it from birth.', 'Did someone teach it?']], hint: E('From birth', 'Desde que nace') },
          { id: 'T2c2', std: I1, q: E('Which is a learned behavior?', '¿Cuál es aprendido?'), ch: [E('a parrot saying “hello”', 'un loro que dice “hola”'), [E('a bear hibernating', 'un oso que hiberna'), 'Bears hibernate by instinct.', 'Which needs practice?'], [E('a fish swimming', 'un pez que nada'), 'Fish swim from birth.', 'Which needs practice?']], hint: E('Practice or teaching', 'Práctica o enseñanza') },
          { id: 'T2c3', std: I1, q: E('Instincts help animals because...', 'Los instintos ayudan porque...'), ch: [E('they can survive without being taught', 'sobreviven sin que les enseñen'), [E('they make animals smarter', 'los hacen más listos'), 'Instincts are automatic, not about being smart.', 'What if no parent is around?']], hint: E('No teacher needed', 'No necesitan maestro') }],
        can: E('tell instincts from learned behaviors.', 'distinguir instintos de comportamientos aprendidos.'),
        recap: [E('Instinct: born knowing', 'Instinto: nace sabiendo'), E('Learned: experience or teaching', 'Aprendido: experiencia'), E('Instincts are inherited', 'Los instintos se heredan')] },

      { id: 'T3', from: [6, 7, 8, 10, 11], prac: ['T2p5', 'T2p6'], title: E('Parents and offspring', 'Padres e hijos'), std: H2,
        anim: A5.chain('Traits through generations', [
          { e: '🐕', t: 'Parent 1', sub: 'black fur', cap: E('One parent has black fur.', 'Un padre tiene pelo negro.') },
          { e: '🐕‍🦺', t: 'Parent 2', sub: 'brown fur', cap: E('The other parent has brown fur.', 'El otro tiene pelo café.') },
          { e: '🐶', t: 'Puppies', sub: 'mix of traits', cap: E('Each puppy gets <b>half its traits</b> from each parent, so puppies look <b>similar</b> but not identical.', 'Cada cachorro recibe <b>la mitad</b> de cada padre: se parecen pero no son iguales.') },
          { e: '🐾', t: 'Grandpups', sub: 'traits can skip', cap: E('A trait can <b>skip a generation</b> and show up again later.', 'Un rasgo puede <b>saltar una generación</b>.') }]),
        hook: 'Puppies in one litter look alike, but not exactly the same. Why?',
        big: E('Offspring get traits from <b>both parents</b>, so they are <b>similar</b> to their parents but <b>not exactly the same</b>. Siblings can look different because they get different <b>combinations</b>. Gregor <b>Mendel</b> studied pea plants and found that traits follow patterns.', 'Los hijos reciben rasgos de <b>los dos padres</b>: se parecen pero <b>no son idénticos</b>. <b>Mendel</b> estudió chícharos y encontró patrones.'),
        words: [[E('Offspring', 'Descendencia'), E('the young of a living thing', 'las crías de un ser vivo')], [E('Generation', 'Generación'), E('one step in a family line', 'un paso en la familia')], [E('Heredity', 'Herencia'), E('passing traits from parents to offspring', 'pasar rasgos de padres a hijos')]],
        watch: E('Offspring are not copies of one parent. They get a mix.', 'Los hijos no son copias de un padre: reciben una mezcla.'),
        walk: { prob: E('Two tall pea plants have offspring. One offspring is short. How?', 'Dos plantas altas tienen descendencia. Una es baja. ¿Cómo?'), steps: [
          { q: E('Where do the offspring’s traits come from?', '¿De dónde vienen los rasgos?'), ch: [E('both parents', 'los dos padres'), [E('only the mother', 'solo la madre'), 'Both parents pass on traits.', 'How many parents?']], ln: 'Traits from both parents' },
          { q: E('Can a parent carry a trait it does not show?', '¿Un padre puede llevar un rasgo que no muestra?'), ch: [E('yes, it can be hidden', 'sí, puede estar escondido'), [E('no, never', 'no, nunca'), 'Mendel showed traits can hide and reappear.', 'Can a trait skip a generation?']], ln: 'Hidden trait' },
          { q: E('So the short offspring...', 'Entonces la planta baja...'), ch: [E('got a hidden short trait from both parents', 'recibió el rasgo escondido de los dos'), [E('acquired shortness from the weather', 'se hizo baja por el clima'), 'The question is about inherited height.', 'Where do inherited traits come from?']], ln: 'Traits can skip generations' }] },
        checks: [
          { id: 'T3c1', std: H2, q: E('Why do siblings look different?', '¿Por qué los hermanos se ven diferentes?'), ch: [E('They get different mixes of traits from their parents', 'Reciben mezclas diferentes de rasgos'), [E('They have different parents', 'Tienen padres diferentes'), 'Siblings have the same parents.', 'What is different, then?']], hint: E('Different combinations', 'Combinaciones diferentes') },
          { id: 'T3c2', std: H2, q: E('Which scientist studied pea plants to learn about heredity?', '¿Qué científico estudió chícharos?'), ch: ['Mendel', ['Newton', 'Newton studied forces and motion.', 'Who is the father of genetics?'], ['Darwin', 'Darwin studied how species change.', 'Who studied peas?']], hint: E('Father of genetics', 'Padre de la genética') },
          { id: 'T3c3', std: H2, q: E('Offspring are usually...', 'Los hijos suelen ser...'), ch: [E('similar to parents, but not identical', 'parecidos a los padres, pero no idénticos'), [E('exact copies of one parent', 'copias exactas de un padre'), 'They get traits from both.', 'How many parents give traits?'], [E('totally different from parents', 'totalmente diferentes'), 'They share many traits.', 'Do puppies look like dogs?']], hint: E('A mix', 'Una mezcla') }],
        can: E('explain how offspring get traits from parents.', 'explicar cómo los hijos reciben rasgos.'),
        recap: [E('Traits come from both parents', 'Rasgos de los dos padres'), E('Similar, not identical', 'Parecidos, no idénticos'), E('Traits can skip a generation', 'Pueden saltar una generación')] }
    ],
    practice: [
      { id: 'T2p1', std: H1, q: E('Curly hair you were born with is...', 'El pelo rizado con el que naciste es...'), ch: [E('inherited', 'heredado'), [E('acquired', 'adquirido'), 'You were born with it.', 'From parents or from life?']], hint: E('Born with it', 'Naciste con él') },
      { id: 'T2p2', std: H1, q: E('Speaking Spanish is...', 'Hablar español es...'), ch: [E('learned', 'aprendido'), [E('inherited', 'heredado'), 'Languages are learned from people around you.', 'Were you born speaking?']], hint: E('Taught', 'Enseñado') },
      { id: 'T2p3', std: I1, q: E('A spider spinning its first web is...', 'Una araña tejiendo su primera telaraña es...'), ch: [E('instinct', 'instinto'), [E('learned', 'aprendido'), 'No one teaches spiders.', 'Did it practice?']], hint: E('No lessons', 'Sin lecciones') },
      { id: 'T2p4', std: I1, q: E('A dolphin doing tricks at an aquarium is...', 'Un delfín haciendo trucos es...'), ch: [E('learned', 'aprendido'), [E('instinct', 'instinto'), 'Trainers taught it.', 'Was it trained?']], hint: E('Training', 'Entrenamiento') },
      { id: 'T2p5', std: H2, q: E('Two brown rabbits have a white baby. This shows...', 'Dos conejos cafés tienen un bebé blanco. Esto muestra que...'), ch: [E('a trait can be hidden in parents', 'un rasgo puede estar escondido'), [E('the baby acquired white fur', 'el bebé adquirió el pelo blanco'), 'Fur color is inherited.', 'Can a trait hide?']], hint: E('Hidden traits', 'Rasgos escondidos') },
      { id: 'T2p6', std: H2, q: E('Heredity means...', 'Herencia significa...'), ch: [E('passing traits from parents to offspring', 'pasar rasgos de padres a hijos'), [E('learning from parents', 'aprender de los padres'), 'Learning is not heredity.', 'What is passed in the body?']], hint: E('Passing on traits', 'Pasar rasgos') }
    ]
  });
})();
