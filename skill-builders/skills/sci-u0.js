/* Skill Builders · Science Launch · Thinking Like a Scientist (science and engineering practices) · © 2026 Alexis Tesnar */
(function () {
  var E = SB.E, A5 = SB.A5, P = 'Science practices';
  SB.unit({
    n: 'sci-u0', num: '0', label: 'Science · Launch', title: E('Thinking Like a Scientist'), std: P, std0: P, sendUnit: 'Science 0',
    lessons: [
      { id: 'S01', from: [1, 2], prac: ['S0p1', 'S0p2'], title: E('Observe and infer'), std: P,
        anim: A5.sort2('Observation or inference?', 'Observation (senses)', 'Inference (a guess)', [
          { side: 0, e: '👀', t: 'The grass is wet.', cap: E('“The grass is wet.” You can <b>see and feel</b> it: an <b>observation</b>.') },
          { side: 1, e: '💭', t: 'It rained last night.', cap: E('“It rained last night.” You did not see it. It is an <b>inference</b>: a reasoned guess.') },
          { side: 0, e: '👂', t: 'The dog is barking.', cap: E('You can <b>hear</b> it: an <b>observation</b>.') },
          { side: 1, e: '💭', t: 'Someone is at the door.', cap: E('A guess that explains the barking: an <b>inference</b>.') }]),
        hook: 'Scientists notice things, then make smart guesses. Let’s learn the difference!',
        big: E('An <b>observation</b> is what you notice with your <b>senses</b> (see, hear, touch, smell) or a tool. An <b>inference</b> is an explanation you make <b>from</b> observations. Scientists use <b>evidence</b> to back up their ideas.'),
        words: [[E('Observation'), E('something you notice with your senses')], [E('Inference'), E('an explanation based on what you observed')], [E('Evidence'), E('facts or data that support an idea')]],
        watch: E('If you could not see, hear, touch, smell or measure it, it is not an observation.'),
        walk: { prob: E('A cookie jar is empty and there are crumbs on Max’s shirt. What can we say?'), steps: [
          { q: E('Which is an observation?'), ch: [E('There are crumbs on Max’s shirt.'), [E('Max ate the cookies.'), 'No one saw Max eat them.', 'What can you actually see?']], ln: 'Observe: crumbs, empty jar' },
          { q: E('Which is an inference?'), ch: [E('Max probably ate the cookies.'), [E('The jar is empty.'), 'You can see that: it is an observation.', 'Which one is a guess?']], ln: 'Infer: Max ate them' },
          { q: E('What evidence supports the inference?'), ch: [E('The crumbs on his shirt'), [E('Max likes soccer'), 'That has nothing to do with cookies.', 'Which fact connects Max to the cookies?']], ln: 'Evidence: crumbs' }] },
        checks: [
          { id: 'S01c1', std: P, q: E('Which is an observation?'), ch: [E('The leaf is 6 cm long.'), [E('The tree is sick.'), 'That is an idea about why.', 'Which can you measure?'], [E('A bird will build a nest here.'), 'That is a prediction.', 'Which can you observe right now?']], hint: E('Senses or tools') },
          { id: 'S01c2', std: P, q: E('The sidewalk is wet. Which is an inference?'), ch: [E('Someone watered the plants.'), [E('The sidewalk is wet.'), 'You can see that.', 'Which one explains it?'], [E('The sidewalk is gray.'), 'You can see that.', 'Which one explains the water?']], hint: E('An explanation') },
          { id: 'S01c3', std: P, q: E('What makes a scientist’s idea strong?'), ch: [E('Evidence'), [E('Saying it loudly'), 'Science needs proof.', 'What backs up an idea?'], [E('Lots of people liking it'), 'Popular is not the same as true.', 'What backs up an idea?']], hint: E('Data and observations') }],
        can: E('tell observations from inferences and use evidence.'),
        recap: [E('Observation: senses or tools'), E('Inference: explanation from observations'), E('Back it up with evidence')] },

      { id: 'S02', from: [3], prac: ['S0p3', 'S0p4'], title: E('A fair test'), std: P,
        anim: A5.chain('Investigation steps', [
          { e: '❓', t: 'Question', cap: E('Start with a <b>question</b>: How many drops of water fit on a penny?') },
          { e: '💡', t: 'Prediction', cap: E('Make a <b>prediction</b>: about 20 drops.') },
          { e: '🧪', t: 'Fair test', sub: 'change 1 thing', cap: E('Test it fairly: change <b>only one</b> thing (like soapy vs plain water). Keep everything else the same.') },
          { e: '📊', t: 'Data', cap: E('Record the <b>data</b>. Repeat trials.') },
          { e: '✅', t: 'Conclusion', cap: E('Make a <b>conclusion</b> from the evidence.') }]),
        hook: 'How do scientists make sure a test is fair? They change just one thing at a time!',
        big: E('In a <b>fair test</b>, you change <b>one variable</b> (the one you test) and keep <b>everything else the same</b> (the controlled variables). You measure what happens. Doing <b>more trials</b> makes results more reliable.'),
        words: [[E('Variable'), E('something that can change in a test')], [E('Controlled variables'), E('things kept the same')], [E('Trial'), E('one run of a test')]],
        watch: E('If you change two things at once, you cannot tell which one caused the result.'),
        walk: { prob: E('Does soap change how many drops fit on a penny?'), steps: [
          { q: E('What should you change?'), ch: [E('Plain water vs soapy water'), [E('The kind of coin and the water'), 'Change only ONE thing.', 'What is the question about?']], ln: 'Change: soap' },
          { q: E('What should stay the same?'), ch: [E('Same penny, same dropper, same height'), [E('Nothing; change it all'), 'Then the test is not fair.', 'Why keep things the same?']], ln: 'Keep the same: penny, dropper, height' },
          { q: E('How can you make the results more reliable?'), ch: [E('Do 3 trials of each'), [E('Do 1 trial and stop'), 'One try could be a fluke.', 'What if one drop was too big?']], ln: 'Repeat trials' }] },
        checks: [
          { id: 'S02c1', std: P, q: E('Testing if sunlight helps plants grow. What changes?'), ch: [E('the amount of sunlight'), [E('the kind of plant AND the light'), 'Only one thing changes.', 'What is the question about?'], [E('the amount of water'), 'Water should stay the same.', 'What is being tested?']], hint: E('What is the question about?') },
          { id: 'S02c2', std: P, q: E('Why do scientists repeat trials?'), ch: [E('To make the results more reliable'), [E('Because the first was boring'), 'Repeating checks for mistakes and flukes.', 'What if one trial was off?'], [E('To change the question'), 'The question stays the same.', 'What does repeating show?']], hint: E('Flukes') },
          { id: 'S02c3', std: P, q: E('Which test is NOT fair?'), ch: [E('Rubber and plastic balls dropped from two different heights'), [E('Rubber and plastic balls dropped from the same height'), 'Same height keeps it fair.', 'Which changes two things?'], [E('Rubber and plastic balls dropped three times from one height'), 'More trials helps.', 'Which changes two things?']], hint: E('Look for two changes.') }],
        can: E('plan a fair test.'),
        recap: [E('Change one variable'), E('Keep the rest the same'), E('Repeat and record')] },

      { id: 'S03', from: [4], prac: ['S0p5', 'S0p6'], title: E('Scientific sketches and data'), std: P,
        anim: A5.chain('A good science sketch', [
          { e: '✏️', t: 'Draw what you see', cap: E('Draw what you <b>really see</b>, not what you imagine.') },
          { e: '🏷️', t: 'Label parts', cap: E('<b>Label</b> the parts with lines.') },
          { e: '📏', t: 'Add size', cap: E('Add <b>measurements</b> or a scale.') },
          { e: '📝', t: 'Title + date', cap: E('Give it a <b>title and date</b>.') }]),
        hook: 'Scientists draw to record what they see. It is not about art, it is about details!',
        big: E('A <b>scientific sketch</b> shows <b>exactly what you observe</b>, with <b>labels</b>, <b>measurements</b>, a <b>title</b> and the <b>date</b>. Data can also go in a <b>table</b> so it is easy to compare.'),
        words: [[E('Label'), E('a word naming a part')], [E('Data table'), E('rows and columns to organize data')]],
        watch: E('Leave out decorations. Add details that help others understand.'),
        walk: { prob: E('You sketch a leaf for science. What belongs in it?'), steps: [
          { q: E('Draw:'), ch: [E('the real shape and veins you see'), [E('a smiley face on the leaf'), 'Draw only what is really there.', 'Is that on the real leaf?']], ln: 'Real details' },
          { q: E('Add:'), ch: [E('labels and the length (7 cm)'), [E('glitter'), 'Decorations do not help.', 'What helps others learn from it?']], ln: 'Labels + size' },
          { q: E('Finish with:'), ch: [E('a title and date'), [E('nothing'), 'Others need to know what and when.', 'How will you know when you drew it?']], ln: 'Title + date' }] },
        checks: [
          { id: 'S03c1', std: P, q: E('Which helps a scientific sketch most?'), ch: [E('Labels and measurements'), [E('Bright colors everywhere'), 'Color only helps if it is real.', 'What helps others learn?'], [E('A cool border'), 'Borders do not add information.', 'What adds information?']], hint: E('Information') },
          { id: 'S03c2', std: P, q: E('Why put data in a table?'), ch: [E('It is organized and easy to compare'), [E('Tables look fancy'), 'The reason is to organize.', 'How does a table help?']], hint: E('Organize') },
          { id: 'S03c3', std: P, q: E('Trials: 22, 24, 23 drops. About how many drops fit?'), ans: 23, miss: [[69, 'That is the total. Find the typical value.', 'Which number is in the middle?']], hint: E('The middle value') }],
        can: E('make a scientific sketch and organize data.'),
        recap: [E('Draw what is real'), E('Label and measure'), E('Title, date, table')] }
    ],
    practice: [
      { id: 'S0p1', std: P, q: E('“The soup smells like garlic.” This is...'), ch: [E('an observation'), [E('an inference'), 'You use your sense of smell.', 'Which sense is used?']], hint: E('Senses?') },
      { id: 'S0p2', std: P, q: E('“The soup has garlic in it.” This is...'), ch: [E('an inference'), [E('an observation'), 'You did not see the garlic; you guessed from the smell.', 'Did you see it?']], hint: E('A guess from the smell') },
      { id: 'S0p3', std: P, q: E('Testing which paper towel holds the most water. What stays the same?'), ch: [E('the amount of water'), [E('the brand of towel'), 'The brand is what you test.', 'What is being compared?']], hint: E('Not the thing you test') },
      { id: 'S0p4', std: P, q: E('A good investigation starts with...'), ch: [E('a question'), [E('a conclusion'), 'Conclusions come at the end.', 'What comes first?']], hint: E('First step') },
      { id: 'S0p5', std: P, q: E('Which belongs in a scientific sketch?'), ch: [E('the date'), [E('stickers'), 'Decorations do not belong.', 'What gives information?']], hint: E('Information') },
      { id: 'S0p6', std: P, q: E('Plant heights: 4 cm, 6 cm, 8 cm. How much taller is the tallest than the shortest (cm)?'), ans: 4, miss: [[18, 'Subtract to compare: 8 − 4.', 'What is 8 − 4?']], hint: '8 − 4' }
    ]
  });
})();
