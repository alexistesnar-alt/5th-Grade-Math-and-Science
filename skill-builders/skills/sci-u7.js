/* Skill Builders · Science Unit 7 · Forces and Motion (NC PS.5.2.1, PS.5.2.2) · © 2026 Alexis Tesnar */
(function () {
  var E = SB.E, A5 = SB.A5, D = SB.D, C = SB.C, F1 = 'PS.5.2.1', F2 = 'PS.5.2.2', F3 = 'PS.5.2.2', F4 = 'PS.5.2.1';
  function dtGraph() {
    var G = D.grid({ min: 0, max: 10, size: 250, x: 80, y: 20 }), P = G.P, s = G.svg, frames = [];
    function seg(pts, id, col) { var d = ''; pts.forEach(function (p, i) { var q = P(p[0], p[1]); d += (i ? ' L' : 'M') + q[0] + ',' + q[1]; }); return D.path(d, { c: col, w: 4, id: id, hide: true }); }
    s += seg([[0, 0], [4, 8]], 'a', C.blue) + seg([[4, 8], [7, 8]], 'b', C.orange) + seg([[7, 8], [9, 10]], 'c', C.green);
    s += D.txt(210, 298, 'Time (s)', { s: 13 }) + D.txt(40, 150, 'Distance (m)', { s: 13, a: 'middle', style: 'transform:rotate(-90deg);transform-box:fill-box;transform-origin:center' });
    s += D.txt(500, 70, 'Steep = fast', { s: 15, c: C.blue, id: 't1', hide: true }) + D.txt(500, 110, 'Flat = stopped', { s: 15, c: C.orange, id: 't2', hide: true }) + D.txt(500, 150, 'Less steep = slower', { s: 15, c: C.green, id: 't3', hide: true });
    frames.push({ cap: E('A <b>distance-time graph</b>: time goes across, distance from the start goes up.'), set: {} });
    frames.push({ cap: E('From 0 to 4 s, the skater goes 8 m. A <b>steep</b> line means <b>fast</b>: 2 m each second.'), set: { a: { o: 1 }, t1: { o: 1 } } });
    frames.push({ cap: E('From 4 to 7 s, the line is <b>flat</b>: distance does not change, so the skater is <b>stopped</b>.'), set: { b: { o: 1 }, t2: { o: 1 } } });
    frames.push({ cap: E('From 7 to 9 s, a <b>gentler</b> slope: moving again, but <b>slower</b>.'), set: { c: { o: 1 }, t3: { o: 1 } } });
    return { w: 660, h: 310, svg: s, title: 'Distance-time graph', frames: frames };
  }
  SB.unit({
    n: 'sci-u7', label: 'Science Unit 7', title: E('Forces and Motion'), std: 'PS.5.2.1 · PS.5.2.2', std0: F1, sendUnit: 'Science 7',
    lessons: [
      { id: 'FM1', from: [1, 2], prac: ['M7p1', 'M7p2'], title: E('Balanced and unbalanced forces'), std: F4, anim: A5.forces('Forces on a box', 20, 50),
        hook: 'A skater stops suddenly. Something pushed or pulled. That something is a force!',
        big: E('A <b>force</b> is a <b>push or pull</b>. Forces have a <b>size</b> and a <b>direction</b>. <b>Balanced</b> forces are equal and opposite: no change in motion. <b>Unbalanced</b> forces change motion: an object starts, stops, speeds up, slows down or turns.'),
        words: [[E('Force'), E('a push or a pull')], [E('Newton (N)'), E('the unit for force')], [E('Net force'), E('the total force after combining all forces')]],
        watch: E('An object at rest can have forces on it. They are just balanced.'),
        walk: { prob: E('Two teams pull a rope: 300 N left, 250 N right. What happens?'), steps: [
          { q: E('Are the forces balanced?'), ch: [E('no'), [E('yes'), '300 and 250 are not equal.', 'Are the numbers equal?']], ln: 'Unbalanced' },
          { q: E('Net force:'), ch: ['50 N', ['550 N', 'Opposite directions: subtract.', 'Are they pulling the same way?'], ['300 N', 'Combine both forces.', 'What is 300 − 250?']], ln: '300 − 250 = 50 N' },
          { q: E('The rope moves...'), ch: [E('left'), [E('right'), 'The bigger force wins.', 'Which side is stronger?']], ln: '50 N to the left' }] },
        checks: [
          { id: 'FM1c1', std: F4, q: E('A book rests on a table. The forces on it are...'), ch: [E('balanced'), [E('unbalanced'), 'It is not moving or changing.', 'Is its motion changing?']], hint: E('No change in motion') },
          { id: 'FM1c2', std: F4, q: E('40 N right and 15 N left. Net force (N)?'), ans: 25, miss: [[55, 'Opposite directions: subtract.', 'What is 40 − 15?']], hint: '40 − 15' },
          { id: 'FM1c3', std: F4, q: E('Which shows unbalanced forces?'), ch: [E('a ball speeding up down a hill'), [E('a lamp sitting on a desk'), 'The lamp is not changing motion.', 'Which is changing speed?'], [E('a tug-of-war that is tied'), 'Tied means equal.', 'Which is changing speed?']], hint: E('Changing motion') }],
        can: E('tell balanced forces from unbalanced forces.'),
        recap: [E('Force = push or pull'), E('Balanced: no change'), E('Unbalanced: motion changes')] },

      { id: 'FM2', from: [3, 4, 5], prac: ['M7p3', 'M7p4'], title: E('Friction, gravity and mass'), std: F1,
        anim: A5.chain('Forces that change motion', [
          { e: '🌍', t: 'Gravity', sub: 'pulls down', cap: E('<b>Gravity</b> pulls everything toward Earth’s center.') },
          { e: '🧱', t: 'Friction', sub: 'slows things', cap: E('<b>Friction</b> acts between surfaces that rub. It <b>slows</b> things down. Rough surfaces have more.') },
          { e: '🪨', t: 'Mass', sub: 'harder to move', cap: E('More <b>mass</b> means it takes <b>more force</b> to start, stop or turn it.') }]),
        hook: 'Why does a skateboard roll farther on smooth concrete than on grass?',
        big: E('<b>Gravity</b> pulls objects toward Earth. <b>Friction</b> opposes motion between surfaces; <b>rough</b> surfaces make more friction than <b>smooth</b> ones. Objects with <b>more mass</b> need <b>more force</b> to change their motion.'),
        words: [[E('Friction'), E('a force that slows rubbing surfaces')], [E('Gravity'), E('a pull toward Earth')], [E('Mass'), E('the amount of matter')]],
        watch: E('Friction is not always bad: it lets your shoes grip and brakes work.'),
        walk: { prob: E('Two identical carts roll down the same ramp onto carpet and onto tile. Which goes farther?'), steps: [
          { q: E('Which surface has more friction?'), ch: [E('carpet'), [E('tile'), 'Tile is smooth.', 'Which is rougher?']], ln: 'Carpet: more friction' },
          { q: E('More friction makes the cart...'), ch: [E('slow down sooner'), [E('speed up'), 'Friction works against motion.', 'Does friction help or slow?']], ln: 'Slows sooner' },
          { q: E('Which cart goes farther?'), ch: [E('the one on tile'), [E('the one on carpet'), 'Carpet slows it more.', 'Which has less friction?']], ln: 'Tile cart goes farther' }] },
        checks: [
          { id: 'FM2c1', std: F1, q: E('Which force pulls a ball back down after you throw it up?'), ch: [E('gravity'), [E('friction'), 'Friction slows; gravity pulls down.', 'What pulls toward Earth?']], hint: E('Toward Earth') },
          { id: 'FM2c2', std: F1, q: E('Which is easier to push and stop?'), ch: [E('an empty cart'), [E('a full cart'), 'More mass needs more force.', 'Which has less mass?']], hint: E('Less mass') },
          { id: 'FM2c3', std: F1, q: E('Why do sneakers have bumpy soles?'), ch: [E('more friction for grip'), [E('less friction to slide'), 'You do not want to slip.', 'Do you want more grip or less?']], hint: E('Grip') }],
        can: E('explain how gravity, friction and mass affect motion.'),
        recap: [E('Gravity pulls down'), E('Friction slows'), E('More mass, more force needed')] },

      { id: 'FM3', from: [6, 7], prac: ['M7p5', 'M7p6'], title: E('Speed'), std: F2,
        anim: A5.steps('Speed = distance ÷ time', [
          { t: 'Skater A: 60 m in 10 s', cap: E('Skater A goes 60 meters in 10 seconds.') },
          { t: 'Speed = distance ÷ time', cap: E('<b>Speed</b> tells how far something goes in a unit of time.') },
          { t: '60 ÷ 10 = 6 m/s', cap: E('6 meters <b>each second</b>: 6 m/s.') },
          { t: 'Skater B: 50 m in 5 s → 10 m/s (faster)', cap: E('Skater B: 50 ÷ 5 = 10 m/s. B is <b>faster</b>.') }]),
        hook: 'Who is faster? You need two measurements to know for sure!',
        big: E('<b>Speed = distance ÷ time</b>. Units combine: meters per second (m/s), miles per hour (mph). To compare speeds fairly, compare <b>distance in the same amount of time</b>.'),
        words: [[E('Speed'), E('distance traveled per unit of time')], [E('Position'), E('where something is')], [E('Motion'), E('a change in position over time')]],
        watch: E('Going farther does not always mean faster. Check the time too!'),
        walk: { prob: E('A bike goes 45 m in 9 s. A scooter goes 40 m in 10 s. Which is faster?'), steps: [
          { q: E('Bike speed:'), ch: ['5 m/s', ['54 m/s', 'Divide, do not add.', 'What is 45 ÷ 9?'], ['36 m/s', 'Divide: 45 ÷ 9.', 'Is it − or ÷?']], ln: '45 ÷ 9 = 5 m/s' },
          { q: E('Scooter speed:'), ch: ['4 m/s', ['400 m/s', 'Divide: 40 ÷ 10.', 'What is 40 ÷ 10?'], ['30 m/s', 'Divide, do not subtract.', 'What is 40 ÷ 10?']], ln: '40 ÷ 10 = 4 m/s' },
          { q: E('Faster:'), ch: [E('the bike'), [E('the scooter'), '5 m/s > 4 m/s.', 'Which speed is greater?']], ln: 'Bike' }] },
        checks: [
          { id: 'FM3c1', std: F2, q: E('A runner goes 100 m in 20 s. Speed (m/s)?'), ans: 5, miss: [[2000, 'Divide distance by time.', 'What is 100 ÷ 20?'], [80, 'Divide, do not subtract.', 'What is 100 ÷ 20?']], hint: '100 ÷ 20' },
          { id: 'FM3c2', std: F2, q: E('A car goes 60 miles in 1 hour. Its speed is...'), ch: ['60 mph', ['60 miles', 'Speed needs a time unit too.', 'Miles per what?'], ['1 hour', 'That is the time.', 'What is distance ÷ time?']], hint: E('miles per hour') },
          { id: 'FM3c3', std: F2, q: E('Which two measurements do you need for speed?'), ch: [E('distance and time'), [E('mass and time'), 'Mass is not part of speed.', 'Speed = ? ÷ ?'], [E('distance and mass'), 'Mass is not part of speed.', 'Speed = ? ÷ ?']], hint: E('d ÷ t') }],
        can: E('calculate and compare speeds.'),
        recap: [E('Speed = distance ÷ time'), E('Units: m/s, mph'), E('Compare using the same time')] },

      { id: 'FM4', from: [8, 9, 10, 11, 12], prac: ['M7p7', 'M7p8'], title: E('Motion graphs'), std: F3, anim: dtGraph(),
        hook: 'A graph can tell the whole story of a skateboard ride, if you know how to read it!',
        big: E('On a <b>distance-time graph</b>: a <b>steeper</b> line means <b>faster</b> motion, a <b>flat</b> line means the object is <b>stopped</b>, and a <b>less steep</b> line means <b>slower</b>. You can read the distance at any time from the graph.'),
        words: [[E('Slope'), E('how steep a line is')], [E('Distance-time graph'), E('shows how far something has gone over time')]],
        watch: E('A flat line on a distance-time graph does <b>not</b> mean moving at a steady speed. It means stopped.'),
        walk: { prob: E('A graph: 0 m at 0 s, 20 m at 4 s, 20 m at 6 s, 30 m at 10 s. Describe the motion.'), steps: [
          { q: E('From 0 to 4 s, speed is...'), ch: ['5 m/s', ['20 m/s', '20 m in 4 s: divide.', 'What is 20 ÷ 4?'], ['4 m/s', 'Divide distance by time.', 'What is 20 ÷ 4?']], ln: '20 ÷ 4 = 5 m/s' },
          { q: E('From 4 to 6 s, the object is...'), ch: [E('stopped'), [E('moving fast'), 'The distance stays at 20 m.', 'Does the distance change?']], ln: 'Flat: stopped' },
          { q: E('From 6 to 10 s, it moves...'), ch: [E('slower than at first'), [E('faster than at first'), '10 m in 4 s = 2.5 m/s, less than 5 m/s.', 'What is 10 ÷ 4?']], ln: '10 ÷ 4 = 2.5 m/s: slower' }] },
        checks: [
          { id: 'FM4c1', std: F3, q: E('A flat line on a distance-time graph means...'), ch: [E('stopped'), [E('fastest'), 'Fast is steep.', 'Does the distance change?'], [E('going backward'), 'Backward would go down.', 'Does the distance change?']], hint: E('No change in distance') },
          { id: 'FM4c2', std: F3, q: E('Line A is steeper than line B. Which object is faster?'), ch: ['A', ['B', 'Steeper means more distance each second.', 'Which line climbs faster?']], hint: E('Steeper = faster') },
          { id: 'FM4c3', std: F3, q: E('A graph shows 0 m at 0 s and 24 m at 8 s in a straight line. Speed (m/s)?'), ans: 3, miss: [[192, 'Divide distance by time.', 'What is 24 ÷ 8?']], hint: '24 ÷ 8' }],
        can: E('read motion from a distance-time graph.'),
        recap: [E('Steep = fast'), E('Flat = stopped'), E('Speed = change in distance ÷ change in time')] }
    ],
    practice: [
      { id: 'M7p1', std: F4, q: E('A push of 10 N left and 10 N right. The box...'), ch: [E('does not start moving'), [E('moves left'), 'The forces are balanced.', 'Are they equal?']], hint: E('Balanced') },
      { id: 'M7p2', std: F4, q: E('Pushes of 30 N and 20 N, both to the right. Net force (N)?'), ans: 50, miss: [[10, 'Same direction: add.', 'Are they pushing the same way?']], hint: '30 + 20' },
      { id: 'M7p3', std: F1, q: E('A puck slides farthest on...'), ch: [E('ice'), [E('sand'), 'Sand has lots of friction.', 'Which is smoothest?'], [E('grass'), 'Grass has lots of friction.', 'Which is smoothest?']], hint: E('Least friction') },
      { id: 'M7p4', std: F1, q: E('A bowling ball and a soccer ball get the same push. Which speeds up less?'), ch: [E('the bowling ball'), [E('the soccer ball'), 'More mass changes motion less.', 'Which has more mass?']], hint: E('More mass') },
      { id: 'M7p5', std: F2, q: E('A turtle goes 12 m in 6 minutes. Speed in m per minute?'), ans: 2, miss: [[72, 'Divide.', 'What is 12 ÷ 6?']], hint: '12 ÷ 6' },
      { id: 'M7p6', std: F2, q: E('Who is faster: Ana (30 m in 6 s) or Ben (32 m in 8 s)?'), ch: ['Ana', ['Ben', 'Ana: 5 m/s, Ben: 4 m/s.', 'What is 30 ÷ 6? 32 ÷ 8?']], hint: E('Find each speed') },
      { id: 'M7p7', std: F3, q: E('On a distance-time graph, the line goes up steadily. The object is...'), ch: [E('moving at a steady speed'), [E('stopped'), 'Stopped would be flat.', 'Is the distance changing?']], hint: E('Steady slope') },
      { id: 'M7p8', std: F3, q: E('A skater is at 10 m at 2 s and 10 m at 5 s. From 2 to 5 s the skater...'), ch: [E('is stopped'), [E('is speeding up'), 'The distance did not change.', 'Did the distance change?']], hint: E('Same distance') }
    ]
  });
})();
