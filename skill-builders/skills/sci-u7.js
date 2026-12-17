/* Skill Builders · Science Unit 7 · Forces and Motion (NC 5.P.1.1, 5.P.1.2, 5.P.1.3, 5.P.1.4) · © 2026 Alexis Tesnar */
(function () {
  var E = SB.E, A5 = SB.A5, D = SB.D, C = SB.C, F1 = '5.P.1.1', F2 = '5.P.1.2', F3 = '5.P.1.3', F4 = '5.P.1.4';
  function dtGraph() {
    var G = D.grid({ min: 0, max: 10, size: 250, x: 80, y: 20 }), P = G.P, s = G.svg, frames = [];
    function seg(pts, id, col) { var d = ''; pts.forEach(function (p, i) { var q = P(p[0], p[1]); d += (i ? ' L' : 'M') + q[0] + ',' + q[1]; }); return D.path(d, { c: col, w: 4, id: id, hide: true }); }
    s += seg([[0, 0], [4, 8]], 'a', C.blue) + seg([[4, 8], [7, 8]], 'b', C.orange) + seg([[7, 8], [9, 10]], 'c', C.green);
    s += D.txt(210, 298, 'Time (s)', { s: 13 }) + D.txt(40, 150, 'Distance (m)', { s: 13, a: 'middle', style: 'transform:rotate(-90deg);transform-box:fill-box;transform-origin:center' });
    s += D.txt(500, 70, 'Steep = fast', { s: 15, c: C.blue, id: 't1', hide: true }) + D.txt(500, 110, 'Flat = stopped', { s: 15, c: C.orange, id: 't2', hide: true }) + D.txt(500, 150, 'Less steep = slower', { s: 15, c: C.green, id: 't3', hide: true });
    frames.push({ cap: E('A <b>distance-time graph</b>: time goes across, distance from the start goes up.', 'Una <b>gráfica distancia-tiempo</b>.'), set: {} });
    frames.push({ cap: E('From 0 to 4 s, the skater goes 8 m. A <b>steep</b> line means <b>fast</b>: 2 m each second.', 'Una línea <b>empinada</b> = <b>rápido</b>.'), set: { a: { o: 1 }, t1: { o: 1 } } });
    frames.push({ cap: E('From 4 to 7 s, the line is <b>flat</b>: distance does not change, so the skater is <b>stopped</b>.', 'Línea <b>plana</b> = <b>detenido</b>.'), set: { b: { o: 1 }, t2: { o: 1 } } });
    frames.push({ cap: E('From 7 to 9 s, a <b>gentler</b> slope: moving again, but <b>slower</b>.', 'Menos empinada = <b>más lento</b>.'), set: { c: { o: 1 }, t3: { o: 1 } } });
    return { w: 660, h: 310, svg: s, title: 'Distance-time graph', frames: frames };
  }
  SB.unit({
    n: 'sci-u7', label: 'Science Unit 7', title: E('Forces and Motion', 'Fuerzas y movimiento'), std: '5.P.1.1 · 2 · 3 · 4', std0: F1, sendUnit: 'Science 7',
    lessons: [
      { id: 'FM1', from: [1, 2], prac: ['M7p1', 'M7p2'], title: E('Balanced and unbalanced forces', 'Fuerzas equilibradas y no equilibradas'), std: F4, anim: A5.forces('Forces on a box', 20, 50),
        hook: 'A skater stops suddenly. Something pushed or pulled. That something is a force!',
        big: E('A <b>force</b> is a <b>push or pull</b>. Forces have a <b>size</b> and a <b>direction</b>. <b>Balanced</b> forces are equal and opposite: no change in motion. <b>Unbalanced</b> forces change motion: an object starts, stops, speeds up, slows down or turns.', 'Una <b>fuerza</b> es un <b>empuje o jalón</b>. Fuerzas <b>equilibradas</b>: no cambia el movimiento. <b>No equilibradas</b>: cambia el movimiento.'),
        words: [[E('Force', 'Fuerza'), E('a push or a pull', 'un empuje o un jalón')], [E('Newton (N)', 'Newton (N)'), E('the unit for force', 'la unidad de fuerza')], [E('Net force', 'Fuerza neta'), E('the total force after combining all forces', 'la fuerza total')]],
        watch: E('An object at rest can have forces on it. They are just balanced.', 'Un objeto quieto puede tener fuerzas equilibradas.'),
        walk: { prob: E('Two teams pull a rope: 300 N left, 250 N right. What happens?', 'Dos equipos jalan: 300 N a la izquierda, 250 N a la derecha. ¿Qué pasa?'), steps: [
          { q: E('Are the forces balanced?', '¿Están equilibradas?'), ch: [E('no', 'no'), [E('yes', 'sí'), '300 and 250 are not equal.', 'Are the numbers equal?']], ln: 'Unbalanced' },
          { q: E('Net force:', 'Fuerza neta:'), ch: ['50 N', ['550 N', 'Opposite directions: subtract.', 'Are they pulling the same way?'], ['300 N', 'Combine both forces.', 'What is 300 − 250?']], ln: '300 − 250 = 50 N' },
          { q: E('The rope moves...', 'La cuerda se mueve...'), ch: [E('left', 'a la izquierda'), [E('right', 'a la derecha'), 'The bigger force wins.', 'Which side is stronger?']], ln: '50 N to the left' }] },
        checks: [
          { id: 'FM1c1', std: F4, q: E('A book rests on a table. The forces on it are...', 'Un libro en una mesa. Las fuerzas son...'), ch: [E('balanced', 'equilibradas'), [E('unbalanced', 'no equilibradas'), 'It is not moving or changing.', 'Is its motion changing?']], hint: E('No change in motion', 'Sin cambio') },
          { id: 'FM1c2', std: F4, q: E('40 N right and 15 N left. Net force (N)?', '40 N a la derecha y 15 N a la izquierda. ¿Fuerza neta (N)?'), ans: 25, miss: [[55, 'Opposite directions: subtract.', 'What is 40 − 15?']], hint: '40 − 15' },
          { id: 'FM1c3', std: F4, q: E('Which shows unbalanced forces?', '¿Cuál muestra fuerzas no equilibradas?'), ch: [E('a ball speeding up down a hill', 'una pelota acelerando cuesta abajo'), [E('a lamp sitting on a desk', 'una lámpara en un escritorio'), 'The lamp is not changing motion.', 'Which is changing speed?'], [E('a tug-of-war that is tied', 'un jalón empatado'), 'Tied means equal.', 'Which is changing speed?']], hint: E('Changing motion', 'Movimiento que cambia') }],
        can: E('tell balanced forces from unbalanced forces.', 'distinguir fuerzas equilibradas.'),
        recap: [E('Force = push or pull', 'Fuerza = empuje o jalón'), E('Balanced: no change', 'Equilibradas: sin cambio'), E('Unbalanced: motion changes', 'No equilibradas: cambia')] },

      { id: 'FM2', from: [3, 4, 5], prac: ['M7p3', 'M7p4'], title: E('Friction, gravity and mass', 'Fricción, gravedad y masa'), std: F1,
        anim: A5.chain('Forces that change motion', [
          { e: '🌍', t: 'Gravity', sub: 'pulls down', cap: E('<b>Gravity</b> pulls everything toward Earth’s center.', 'La <b>gravedad</b> jala hacia la Tierra.') },
          { e: '🧱', t: 'Friction', sub: 'slows things', cap: E('<b>Friction</b> acts between surfaces that rub. It <b>slows</b> things down. Rough surfaces have more.', 'La <b>fricción</b> <b>frena</b>. Las superficies ásperas tienen más.') },
          { e: '🪨', t: 'Mass', sub: 'harder to move', cap: E('More <b>mass</b> means it takes <b>more force</b> to start, stop or turn it.', 'Más <b>masa</b> = más <b>fuerza</b> para moverlo.') }]),
        hook: 'Why does a skateboard roll farther on smooth concrete than on grass?',
        big: E('<b>Gravity</b> pulls objects toward Earth. <b>Friction</b> opposes motion between surfaces; <b>rough</b> surfaces make more friction than <b>smooth</b> ones. Objects with <b>more mass</b> need <b>more force</b> to change their motion.', 'La <b>gravedad</b> jala hacia la Tierra. La <b>fricción</b> se opone al movimiento. Más <b>masa</b> necesita más <b>fuerza</b>.'),
        words: [[E('Friction', 'Fricción'), E('a force that slows rubbing surfaces', 'fuerza que frena superficies que rozan')], [E('Gravity', 'Gravedad'), E('a pull toward Earth', 'un jalón hacia la Tierra')], [E('Mass', 'Masa'), E('the amount of matter', 'la cantidad de materia')]],
        watch: E('Friction is not always bad: it lets your shoes grip and brakes work.', 'La fricción ayuda a frenar y a no resbalar.'),
        walk: { prob: E('Two identical carts roll down the same ramp onto carpet and onto tile. Which goes farther?', 'Dos carritos iguales bajan la misma rampa a alfombra y a loseta. ¿Cuál llega más lejos?'), steps: [
          { q: E('Which surface has more friction?', '¿Qué superficie tiene más fricción?'), ch: [E('carpet', 'alfombra'), [E('tile', 'loseta'), 'Tile is smooth.', 'Which is rougher?']], ln: 'Carpet: more friction' },
          { q: E('More friction makes the cart...', 'Más fricción hace que el carrito...'), ch: [E('slow down sooner', 'frene antes'), [E('speed up', 'acelere'), 'Friction works against motion.', 'Does friction help or slow?']], ln: 'Slows sooner' },
          { q: E('Which cart goes farther?', '¿Cuál llega más lejos?'), ch: [E('the one on tile', 'el de la loseta'), [E('the one on carpet', 'el de la alfombra'), 'Carpet slows it more.', 'Which has less friction?']], ln: 'Tile cart goes farther' }] },
        checks: [
          { id: 'FM2c1', std: F1, q: E('Which force pulls a ball back down after you throw it up?', '¿Qué fuerza baja la pelota cuando la lanzas?'), ch: [E('gravity', 'gravedad'), [E('friction', 'fricción'), 'Friction slows; gravity pulls down.', 'What pulls toward Earth?']], hint: E('Toward Earth', 'Hacia la Tierra') },
          { id: 'FM2c2', std: F1, q: E('Which is easier to push and stop?', '¿Cuál es más fácil de empujar y detener?'), ch: [E('an empty cart', 'un carrito vacío'), [E('a full cart', 'un carrito lleno'), 'More mass needs more force.', 'Which has less mass?']], hint: E('Less mass', 'Menos masa') },
          { id: 'FM2c3', std: F1, q: E('Why do sneakers have bumpy soles?', '¿Por qué los tenis tienen suela con relieve?'), ch: [E('more friction for grip', 'más fricción para agarrar'), [E('less friction to slide', 'menos fricción para resbalar'), 'You do not want to slip.', 'Do you want more grip or less?']], hint: E('Grip', 'Agarre') }],
        can: E('explain how gravity, friction and mass affect motion.', 'explicar cómo la gravedad, la fricción y la masa afectan el movimiento.'),
        recap: [E('Gravity pulls down', 'La gravedad jala hacia abajo'), E('Friction slows', 'La fricción frena'), E('More mass, more force needed', 'Más masa, más fuerza')] },

      { id: 'FM3', from: [6, 7], prac: ['M7p5', 'M7p6'], title: E('Speed', 'Rapidez'), std: F2,
        anim: A5.steps('Speed = distance ÷ time', [
          { t: 'Skater A: 60 m in 10 s', cap: E('Skater A goes 60 meters in 10 seconds.', 'La patinadora A recorre 60 m en 10 s.') },
          { t: 'Speed = distance ÷ time', cap: E('<b>Speed</b> tells how far something goes in a unit of time.', 'La <b>rapidez</b> dice qué tan lejos va en un tiempo.') },
          { t: '60 ÷ 10 = 6 m/s', cap: E('6 meters <b>each second</b>: 6 m/s.', '6 metros <b>por segundo</b>.') },
          { t: 'Skater B: 50 m in 5 s → 10 m/s (faster)', cap: E('Skater B: 50 ÷ 5 = 10 m/s. B is <b>faster</b>.', 'B: 10 m/s. B es <b>más rápido</b>.') }]),
        hook: 'Who is faster? You need two measurements to know for sure!',
        big: E('<b>Speed = distance ÷ time</b>. Units combine: meters per second (m/s), miles per hour (mph). To compare speeds fairly, compare <b>distance in the same amount of time</b>.', '<b>Rapidez = distancia ÷ tiempo</b>. Unidades: metros por segundo (m/s).'),
        words: [[E('Speed', 'Rapidez'), E('distance traveled per unit of time', 'distancia por unidad de tiempo')], [E('Position', 'Posición'), E('where something is', 'dónde está algo')], [E('Motion', 'Movimiento'), E('a change in position over time', 'cambio de posición con el tiempo')]],
        watch: E('Going farther does not always mean faster. Check the time too!', 'Ir más lejos no siempre es más rápido.'),
        walk: { prob: E('A bike goes 45 m in 9 s. A scooter goes 40 m in 10 s. Which is faster?', 'Una bici: 45 m en 9 s. Un scooter: 40 m en 10 s. ¿Cuál es más rápido?'), steps: [
          { q: E('Bike speed:', 'Rapidez de la bici:'), ch: ['5 m/s', ['54 m/s', 'Divide, do not add.', 'What is 45 ÷ 9?'], ['36 m/s', 'Divide: 45 ÷ 9.', 'Is it − or ÷?']], ln: '45 ÷ 9 = 5 m/s' },
          { q: E('Scooter speed:', 'Rapidez del scooter:'), ch: ['4 m/s', ['400 m/s', 'Divide: 40 ÷ 10.', 'What is 40 ÷ 10?'], ['30 m/s', 'Divide, do not subtract.', 'What is 40 ÷ 10?']], ln: '40 ÷ 10 = 4 m/s' },
          { q: E('Faster:', 'Más rápido:'), ch: [E('the bike', 'la bici'), [E('the scooter', 'el scooter'), '5 m/s > 4 m/s.', 'Which speed is greater?']], ln: 'Bike' }] },
        checks: [
          { id: 'FM3c1', std: F2, q: E('A runner goes 100 m in 20 s. Speed (m/s)?', 'Un corredor: 100 m en 20 s. ¿Rapidez (m/s)?'), ans: 5, miss: [[2000, 'Divide distance by time.', 'What is 100 ÷ 20?'], [80, 'Divide, do not subtract.', 'What is 100 ÷ 20?']], hint: '100 ÷ 20' },
          { id: 'FM3c2', std: F2, q: E('A car goes 60 miles in 1 hour. Its speed is...', 'Un carro: 60 millas en 1 hora. Su rapidez es...'), ch: ['60 mph', ['60 miles', 'Speed needs a time unit too.', 'Miles per what?'], ['1 hour', 'That is the time.', 'What is distance ÷ time?']], hint: E('miles per hour', 'millas por hora') },
          { id: 'FM3c3', std: F2, q: E('Which two measurements do you need for speed?', '¿Qué dos medidas necesitas?'), ch: [E('distance and time', 'distancia y tiempo'), [E('mass and time', 'masa y tiempo'), 'Mass is not part of speed.', 'Speed = ? ÷ ?'], [E('distance and mass', 'distancia y masa'), 'Mass is not part of speed.', 'Speed = ? ÷ ?']], hint: E('d ÷ t', 'd ÷ t') }],
        can: E('calculate and compare speeds.', 'calcular y comparar rapidez.'),
        recap: [E('Speed = distance ÷ time', 'Rapidez = distancia ÷ tiempo'), E('Units: m/s, mph', 'Unidades: m/s, mph'), E('Compare using the same time', 'Compara en el mismo tiempo')] },

      { id: 'FM4', from: [8, 9, 10, 11, 12], prac: ['M7p7', 'M7p8'], title: E('Motion graphs', 'Gráficas de movimiento'), std: F3, anim: dtGraph(),
        hook: 'A graph can tell the whole story of a skateboard ride, if you know how to read it!',
        big: E('On a <b>distance-time graph</b>: a <b>steeper</b> line means <b>faster</b> motion, a <b>flat</b> line means the object is <b>stopped</b>, and a <b>less steep</b> line means <b>slower</b>. You can read the distance at any time from the graph.', 'En una <b>gráfica distancia-tiempo</b>: más <b>empinada</b> = más <b>rápido</b>; <b>plana</b> = <b>detenido</b>.'),
        words: [[E('Slope', 'Pendiente'), E('how steep a line is', 'qué tan empinada es la línea')], [E('Distance-time graph', 'Gráfica distancia-tiempo'), E('shows how far something has gone over time', 'muestra la distancia en el tiempo')]],
        watch: E('A flat line on a distance-time graph does <b>not</b> mean moving at a steady speed. It means stopped.', 'Una línea plana significa <b>detenido</b>.'),
        walk: { prob: E('A graph: 0 m at 0 s, 20 m at 4 s, 20 m at 6 s, 30 m at 10 s. Describe the motion.', 'Gráfica: 0 m a 0 s, 20 m a 4 s, 20 m a 6 s, 30 m a 10 s. Describe.'), steps: [
          { q: E('From 0 to 4 s, speed is...', 'De 0 a 4 s, la rapidez es...'), ch: ['5 m/s', ['20 m/s', '20 m in 4 s: divide.', 'What is 20 ÷ 4?'], ['4 m/s', 'Divide distance by time.', 'What is 20 ÷ 4?']], ln: '20 ÷ 4 = 5 m/s' },
          { q: E('From 4 to 6 s, the object is...', 'De 4 a 6 s, el objeto está...'), ch: [E('stopped', 'detenido'), [E('moving fast', 'moviéndose rápido'), 'The distance stays at 20 m.', 'Does the distance change?']], ln: 'Flat: stopped' },
          { q: E('From 6 to 10 s, it moves...', 'De 6 a 10 s, se mueve...'), ch: [E('slower than at first', 'más lento que al principio'), [E('faster than at first', 'más rápido que al principio'), '10 m in 4 s = 2.5 m/s, less than 5 m/s.', 'What is 10 ÷ 4?']], ln: '10 ÷ 4 = 2.5 m/s: slower' }] },
        checks: [
          { id: 'FM4c1', std: F3, q: E('A flat line on a distance-time graph means...', 'Una línea plana significa...'), ch: [E('stopped', 'detenido'), [E('fastest', 'más rápido'), 'Fast is steep.', 'Does the distance change?'], [E('going backward', 'retrocede'), 'Backward would go down.', 'Does the distance change?']], hint: E('No change in distance', 'La distancia no cambia') },
          { id: 'FM4c2', std: F3, q: E('Line A is steeper than line B. Which object is faster?', 'La línea A es más empinada que la B. ¿Cuál es más rápido?'), ch: ['A', ['B', 'Steeper means more distance each second.', 'Which line climbs faster?']], hint: E('Steeper = faster', 'Más empinada = más rápido') },
          { id: 'FM4c3', std: F3, q: E('A graph shows 0 m at 0 s and 24 m at 8 s in a straight line. Speed (m/s)?', 'De 0 m a 0 s hasta 24 m a 8 s en línea recta. ¿Rapidez (m/s)?'), ans: 3, miss: [[192, 'Divide distance by time.', 'What is 24 ÷ 8?']], hint: '24 ÷ 8' }],
        can: E('read motion from a distance-time graph.', 'leer el movimiento en una gráfica.'),
        recap: [E('Steep = fast', 'Empinada = rápido'), E('Flat = stopped', 'Plana = detenido'), E('Speed = change in distance ÷ change in time', 'Rapidez = cambio de distancia ÷ tiempo')] }
    ],
    practice: [
      { id: 'M7p1', std: F4, q: E('A push of 10 N left and 10 N right. The box...', 'Empuje de 10 N a cada lado. La caja...'), ch: [E('does not start moving', 'no empieza a moverse'), [E('moves left', 'va a la izquierda'), 'The forces are balanced.', 'Are they equal?']], hint: E('Balanced', 'Equilibradas') },
      { id: 'M7p2', std: F4, q: E('Pushes of 30 N and 20 N, both to the right. Net force (N)?', 'Empujes de 30 N y 20 N, ambos a la derecha. ¿Fuerza neta (N)?'), ans: 50, miss: [[10, 'Same direction: add.', 'Are they pushing the same way?']], hint: '30 + 20' },
      { id: 'M7p3', std: F1, q: E('A puck slides farthest on...', 'Un disco se desliza más lejos sobre...'), ch: [E('ice', 'hielo'), [E('sand', 'arena'), 'Sand has lots of friction.', 'Which is smoothest?'], [E('grass', 'pasto'), 'Grass has lots of friction.', 'Which is smoothest?']], hint: E('Least friction', 'Menos fricción') },
      { id: 'M7p4', std: F1, q: E('A bowling ball and a soccer ball get the same push. Which speeds up less?', 'Una bola de boliche y un balón reciben el mismo empuje. ¿Cuál acelera menos?'), ch: [E('the bowling ball', 'la bola de boliche'), [E('the soccer ball', 'el balón'), 'More mass changes motion less.', 'Which has more mass?']], hint: E('More mass', 'Más masa') },
      { id: 'M7p5', std: F2, q: E('A turtle goes 12 m in 6 minutes. Speed in m per minute?', 'Una tortuga: 12 m en 6 minutos. ¿Rapidez en m por minuto?'), ans: 2, miss: [[72, 'Divide.', 'What is 12 ÷ 6?']], hint: '12 ÷ 6' },
      { id: 'M7p6', std: F2, q: E('Who is faster: Ana (30 m in 6 s) or Ben (32 m in 8 s)?', '¿Quién es más rápido: Ana (30 m en 6 s) o Ben (32 m en 8 s)?'), ch: ['Ana', ['Ben', 'Ana: 5 m/s, Ben: 4 m/s.', 'What is 30 ÷ 6? 32 ÷ 8?']], hint: E('Find each speed', 'Halla cada rapidez') },
      { id: 'M7p7', std: F3, q: E('On a distance-time graph, the line goes up steadily. The object is...', 'La línea sube de forma constante. El objeto...'), ch: [E('moving at a steady speed', 'se mueve a rapidez constante'), [E('stopped', 'está detenido'), 'Stopped would be flat.', 'Is the distance changing?']], hint: E('Steady slope', 'Pendiente constante') },
      { id: 'M7p8', std: F3, q: E('A skater is at 10 m at 2 s and 10 m at 5 s. From 2 to 5 s the skater...', 'Una patinadora está en 10 m a los 2 s y a los 5 s. De 2 a 5 s...'), ch: [E('is stopped', 'está detenida'), [E('is speeding up', 'acelera'), 'The distance did not change.', 'Did the distance change?']], hint: E('Same distance', 'Misma distancia') }
    ]
  });
})();
