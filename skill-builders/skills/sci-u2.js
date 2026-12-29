/* Skill Builders · Science Unit 2 · Traits and Heredity (NC LS.5.3.1, LS.5.3.2) · © 2026 Alexis Tesnar */
(function () {
  var E = SB.E, A5 = SB.A5, H1 = 'LS.5.3.2', H2 = 'LS.5.3.2', I1 = 'LS.5.3.1';
  SB.unit({
    n: 'sci-u2', label: 'Science Unit 2', title: E('Traits and Heredity'), std: 'LS.5.3.1 · LS.5.3.2', std0: H1, sendUnit: 'Science 2',
    lessons: [
      { id: 'T1', from: [1, 2, 3, 5, 9], prac: ['T2p1', 'T2p2'], title: E('Inherited or acquired?'), std: H1,
        anim: A5.sort2('Two kinds of traits', 'Inherited (from parents)', 'Acquired (from life)', [
          { side: 0, e: '🐕', t: 'fur color', cap: E('Fur color comes from the parents: <b>inherited</b>.') },
          { side: 1, e: '🩹', t: 'a scar', cap: E('A scar comes from an injury: <b>acquired</b>.') },
          { side: 0, e: '👁️', t: 'eye color', cap: E('Eye color is <b>inherited</b>.') },
          { side: 1, e: '✂️', t: 'short haircut', cap: E('A haircut is <b>acquired</b>: it happened after birth.') }]),
        hook: 'Why do puppies look like their parents, but a puppy’s scar does not get passed on?',
        big: E('An <b>inherited trait</b> is passed from parents to offspring (eye color, fur color, ear shape). An <b>acquired trait</b> comes from the environment or experiences during life (a scar, muscles from exercise, dyed hair). Acquired traits are <b>not</b> passed to offspring.'),
        words: [[E('Trait'), E('a feature of a living thing')], [E('Inherited'), E('passed from parents')], [E('Acquired'), E('gained during life')]],
        watch: E('If you got it <b>after</b> birth from something that happened, it is acquired.'),
        walk: { prob: E('A dog has brown fur and a torn ear from a fight. Sort the traits.'), steps: [
          { q: E('Brown fur is...'), ch: [E('inherited'), [E('acquired'), 'The dog was born with it from its parents.', 'Did something happen to make the fur brown?']], ln: 'Brown fur: inherited' },
          { q: E('A torn ear is...'), ch: [E('acquired'), [E('inherited'), 'It came from a fight.', 'Was the dog born with it?']], ln: 'Torn ear: acquired' },
          { q: E('Will its puppies have torn ears?'), ch: [E('no'), [E('yes'), 'Acquired traits are not passed on.', 'Can an injury be inherited?']], ln: 'Acquired traits are not inherited' }] },
        checks: [
          { id: 'T1c1', std: H1, q: E('Which is an inherited trait?'), ch: [E('freckles'), [E('a broken arm'), 'That came from an accident.', 'Which were you born with?'], [E('pierced ears'), 'That was done after birth.', 'Which comes from parents?']], hint: E('From parents') },
          { id: 'T1c2', std: H1, q: E('Strong muscles from lifting weights are...'), ch: [E('acquired'), [E('inherited'), 'They came from exercise.', 'Did exercise cause it?']], hint: E('From exercise') },
          { id: 'T1c3', std: H2, q: E('A cat with a short tail from an accident has kittens. Their tails will most likely be...'), ch: [E('normal length'), [E('short, like the mother’s'), 'The short tail was acquired.', 'Are acquired traits passed on?']], hint: E('Acquired traits are not passed on.') }],
        can: E('tell inherited traits from acquired traits.'),
        recap: [E('Inherited: from parents'), E('Acquired: from life'), E('Only inherited traits pass on')] },

      { id: 'T2', from: [4], prac: ['T2p3', 'T2p4'], title: E('Instinct or learned?'), std: I1,
        anim: A5.sort2('Behaviors', 'Instinct (born knowing)', 'Learned (taught or practiced)', [
          { side: 0, e: '🕷️', t: 'spider spins a web', cap: E('Spiders spin webs without lessons: <b>instinct</b>.') },
          { side: 1, e: '🐕', t: 'dog sits on command', cap: E('A dog learns to sit from training: <b>learned</b>.') },
          { side: 0, e: '🐦', t: 'birds fly south', cap: E('Migration is an <b>instinct</b>.') },
          { side: 1, e: '🚲', t: 'riding a bike', cap: E('Riding a bike takes practice: <b>learned</b>.') }]),
        hook: 'A baby turtle runs to the ocean all by itself. Who taught it? Nobody!',
        big: E('An <b>instinct</b> is a behavior an animal is <b>born knowing</b> how to do (it is inherited). A <b>learned behavior</b> comes from <b>experience, practice or being taught</b>. Many animals use both.'),
        words: [[E('Instinct'), E('a behavior an animal is born with')], [E('Learned behavior'), E('a behavior gained by experience')]],
        watch: E('Ask: could the animal do it the very first time with no help? Then it is instinct.'),
        walk: { prob: E('A baby bird opens its mouth for food. Later it learns which berries taste bad. Sort them.'), steps: [
          { q: E('Opening its mouth for food:'), ch: [E('instinct'), [E('learned'), 'It did it the first time with no teaching.', 'Did anyone teach it?']], ln: 'instinct' },
          { q: E('Avoiding bad berries:'), ch: [E('learned'), [E('instinct'), 'It had to taste one first.', 'Did it know before trying?']], ln: 'learned' },
          { q: E('Which is passed from parents?'), ch: [E('the instinct'), [E('the learned behavior'), 'Learned behaviors come from experience.', 'Which is inherited?']], ln: 'Instincts are inherited' }] },
        checks: [
          { id: 'T2c1', std: I1, q: E('A newborn baby crying when hungry is...'), ch: [E('an instinct'), [E('learned'), 'Babies do it from birth.', 'Did someone teach it?']], hint: E('From birth') },
          { id: 'T2c2', std: I1, q: E('Which is a learned behavior?'), ch: [E('a parrot saying “hello”'), [E('a bear hibernating'), 'Bears hibernate by instinct.', 'Which needs practice?'], [E('a fish swimming'), 'Fish swim from birth.', 'Which needs practice?']], hint: E('Practice or teaching') },
          { id: 'T2c3', std: I1, q: E('Instincts help animals because...'), ch: [E('they can survive without being taught'), [E('they make animals smarter'), 'Instincts are automatic, not about being smart.', 'What if no parent is around?']], hint: E('No teacher needed') }],
        can: E('tell instincts from learned behaviors.'),
        recap: [E('Instinct: born knowing'), E('Learned: experience or teaching'), E('Instincts are inherited')] },

      { id: 'T3', from: [6, 7, 8, 10, 11], prac: ['T2p5', 'T2p6'], title: E('Parents and offspring'), std: H2,
        anim: A5.chain('Traits through generations', [
          { e: '🐕', t: 'Parent 1', sub: 'black fur', cap: E('One parent has black fur.') },
          { e: '🐕‍🦺', t: 'Parent 2', sub: 'brown fur', cap: E('The other parent has brown fur.') },
          { e: '🐶', t: 'Puppies', sub: 'mix of traits', cap: E('Each puppy gets <b>half its traits</b> from each parent, so puppies look <b>similar</b> but not identical.') },
          { e: '🐾', t: 'Grandpups', sub: 'traits can skip', cap: E('A trait can <b>skip a generation</b> and show up again later.') }]),
        hook: 'Puppies in one litter look alike, but not exactly the same. Why?',
        big: E('Offspring get traits from <b>both parents</b>, so they are <b>similar</b> to their parents but <b>not exactly the same</b>. Siblings can look different because they get different <b>combinations</b>. Gregor <b>Mendel</b> studied pea plants and found that traits follow patterns.'),
        words: [[E('Offspring'), E('the young of a living thing')], [E('Generation'), E('one step in a family line')], [E('Heredity'), E('passing traits from parents to offspring')]],
        watch: E('Offspring are not copies of one parent. They get a mix.'),
        walk: { prob: E('Two tall pea plants have offspring. One offspring is short. How?'), steps: [
          { q: E('Where do the offspring’s traits come from?'), ch: [E('both parents'), [E('only the mother'), 'Traits do not come from the mother only.', 'How many parents?']], ln: 'Traits from both parents' },
          { q: E('Can a parent carry a trait it does not show?'), ch: [E('yes, it can be hidden'), [E('no, never'), 'Mendel showed traits can hide and reappear.', 'Can a trait skip a generation?']], ln: 'Hidden trait' },
          { q: E('So the short offspring...'), ch: [E('got a hidden short trait from both parents'), [E('acquired shortness from the weather'), 'The question is about inherited height.', 'Where do inherited traits come from?']], ln: 'Traits can skip generations' }] },
        checks: [
          { id: 'T3c1', std: H2, q: E('Why do siblings look different?'), ch: [E('They get different mixes of traits from their parents'), [E('They have different parents'), 'Siblings have the same parents.', 'What is different, then?']], hint: E('Different combinations') },
          { id: 'T3c2', std: H2, q: E('Which scientist studied pea plants to learn about heredity?'), ch: ['Mendel', ['Newton', 'Newton studied forces and motion.', 'Who is the father of genetics?'], ['Darwin', 'Darwin studied how species change.', 'Who studied peas?']], hint: E('Father of genetics') },
          { id: 'T3c3', std: H2, q: E('Offspring are usually...'), ch: [E('similar to parents, but not identical'), [E('exact copies of one parent'), 'They get traits from both.', 'How many parents give traits?'], [E('totally different from parents'), 'They share many traits.', 'Do puppies look like dogs?']], hint: E('A mix') }],
        can: E('explain how offspring get traits from parents.'),
        recap: [E('Traits come from both parents'), E('Similar, not identical'), E('Traits can skip a generation')] }
    ],
    practice: [
      { id: 'T2p1', std: H1, q: E('Curly hair you were born with is...'), ch: [E('inherited'), [E('acquired'), 'You were born with it.', 'From parents or from life?']], hint: E('Born with it') },
      { id: 'T2p2', std: H1, q: E('Speaking Spanish is...'), ch: [E('learned'), [E('inherited'), 'Babies are not born knowing a language.', 'Were you born speaking?']], hint: E('Taught') },
      { id: 'T2p3', std: I1, q: E('A spider spinning its first web is...'), ch: [E('instinct'), [E('learned'), 'No one teaches spiders.', 'Did it practice?']], hint: E('No lessons') },
      { id: 'T2p4', std: I1, q: E('A dolphin doing tricks at an aquarium is...'), ch: [E('learned'), [E('instinct'), 'Trainers taught it.', 'Was it trained?']], hint: E('Training') },
      { id: 'T2p5', std: H2, q: E('Two brown rabbits have a white baby. This shows...'), ch: [E('a trait can be hidden in parents'), [E('the baby acquired white fur'), 'Fur color is inherited.', 'Can a trait hide?']], hint: E('Hidden traits') },
      { id: 'T2p6', std: H2, q: E('Heredity means...'), ch: [E('passing traits from parents to offspring'), [E('learning from parents'), 'Learning is not heredity.', 'What is passed in the body?']], hint: E('Passing on traits') }
    ]
  });
})();
