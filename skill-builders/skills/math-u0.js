/* Skill Builders · Math Launch · Data and Graphs (NC.5.MD.2) · © 2026 Alexis Tesnar */
(function () {
  var E = SB.E, A5 = SB.A5, D = SB.D, C = SB.C, S = 'NC.5.MD.2';
  function linePlot() {
    var nl = D.nl({ x0: 90, x1: 570, y: 200, lo: 0, hi: 2, step: 1, minor: 0.25, lab: function (v) { return String(v); } }), X = nl.X, s = nl.svg, frames = [], data = [0.25, 0.5, 0.5, 1, 1, 1, 1.25, 1.5, 2], cnt = {};
    [0.25, 0.75, 1.25, 1.75].forEach(function (v) { s += D.txt(X(v), 225, v === 0.25 || v === 1.25 ? (v === 0.25 ? '1/4' : '1 1/4') : (v === 0.75 ? '3/4' : '1 3/4'), { s: 11, w: 500, c: C.gray }); });
    [0.5, 1.5].forEach(function (v) { s += D.txt(X(v), 225, v === 0.5 ? '1/2' : '1 1/2', { s: 11, w: 500, c: C.gray }); });
    s += D.txt(330, 40, 'Rainfall in inches', { s: 16 });
    var ids = [];
    data.forEach(function (v, i) { cnt[v] = (cnt[v] || 0) + 1; s += D.txt(X(v), 192 - cnt[v] * 22, '×', { s: 22, c: C.blue, id: 'x' + i, hide: true }); ids.push('x' + i); });
    frames.push({ cap: E('A <b>line plot</b> has a number line. Here it shows fourths from 0 to 2.', 'Un <b>diagrama de puntos</b> tiene una recta numérica en cuartos.'), set: {} });
    var half = {}; ids.slice(0, 5).forEach(function (i) { half[i] = { o: 1 }; });
    frames.push({ cap: E('Put an <b>×</b> above the number for each piece of data.', 'Pon una <b>×</b> sobre el número por cada dato.'), set: half });
    var all = {}; ids.forEach(function (i) { all[i] = { o: 1 }; });
    frames.push({ cap: E('Now count: <b>1 inch</b> has the most ×s (2). 9 days in all.', 'Cuenta: <b>1 pulgada</b> tiene más ×. 9 días en total.'), set: all });
    return { w: 660, h: 240, svg: s, title: 'Line plot', frames: frames };
  }
  function lineGraph() {
    var G = D.grid({ min: 0, max: 8, size: 240, x: 110, y: 20 }), P = G.P, s = G.svg, frames = [], pts = [[1, 2], [2, 3], [3, 5], [4, 6], [5, 6], [6, 7]], d = '';
    pts.forEach(function (p, i) { var q = P(p[0], p[1]); s += D.circ(q[0], q[1], 6, { fill: C.blue, id: 'p' + i, hide: true }); d += (i ? ' L' : 'M') + q[0] + ',' + q[1]; });
    s += D.path(d, { c: C.blue, w: 3, id: 'ln', hide: true });
    s += D.txt(230, 300, 'Week', { s: 13 }) + D.txt(60, 140, 'Inches', { s: 13 });
    s += D.txt(500, 90, 'A plant grows', { s: 15, id: 't', hide: true });
    var a = {}; pts.forEach(function (p, i) { a['p' + i] = { o: 1 }; });
    frames.push({ cap: E('A <b>line graph</b> shows how something <b>changes over time</b>. Time goes across.', 'Una <b>gráfica lineal</b> muestra cómo algo <b>cambia con el tiempo</b>.'), set: {} });
    a.t = { o: 1 };
    frames.push({ cap: E('Plot a point for each week: the plant’s height.', 'Marca un punto por semana: la altura de la planta.'), set: a });
    frames.push({ cap: E('Connect the points. The line goes <b>up</b>, so the plant is growing. A flat part means no change.', 'Une los puntos. La línea <b>sube</b>: la planta crece. Una parte plana: no cambia.'), set: { ln: { o: 1 } } });
    return { w: 660, h: 310, svg: s, title: 'Line graph', frames: frames };
  }
  SB.unit({
    n: 'math-u0', num: '0', label: 'Math · Launch', title: E('Data and Graphs', 'Datos y gráficas'), std: S, std0: S, sendUnit: 'Math 0',
    lessons: [
      { id: 'D1', from: [1], prac: ['D0p1', 'D0p2'], title: E('Kinds of data', 'Tipos de datos'), std: S,
        anim: A5.sort2('Two kinds of data', 'Numbers (numerical)', 'Words (categorical)', [
          { side: 0, t: 'Height: 52 inches', cap: E('Height is measured with numbers: <b>numerical</b>.', 'La altura se mide con números: <b>numérico</b>.') },
          { side: 1, t: 'Favorite color: blue', cap: E('Favorite color is a word, a category: <b>categorical</b>.', 'Color favorito es una palabra: <b>categórico</b>.') },
          { side: 0, t: 'Rainfall: 1 1/4 in', cap: E('Rainfall is a measurement: <b>numerical</b>.', 'La lluvia es una medida: <b>numérico</b>.') },
          { side: 1, t: 'Pet: dog', cap: E('Type of pet is a category: <b>categorical</b>.', 'Tipo de mascota: <b>categórico</b>.') }]),
        hook: 'Data is information we collect. Some data is numbers, and some data is words!',
        big: E('<b>Numerical data</b> are numbers you can measure or count (heights, times). <b>Categorical data</b> are groups or words (colors, pets). Numerical data go on a <b>line plot</b> or <b>line graph</b>.', 'Los <b>datos numéricos</b> son números que mides o cuentas. Los <b>datos categóricos</b> son grupos o palabras.'),
        words: [[E('Data', 'Datos'), E('information collected to answer a question', 'información para responder una pregunta')], [E('Numerical', 'Numérico'), E('data that are numbers', 'datos que son números')], [E('Categorical', 'Categórico'), E('data that are groups or names', 'datos que son grupos o nombres')]],
        watch: E('A number used as a <b>name</b> (like a jersey number) is categorical.', 'Un número que es un <b>nombre</b> (como en una camiseta) es categórico.'),
        walk: { prob: E('Is “How many minutes did you read last night?” numerical or categorical?', '¿“Cuántos minutos leíste anoche” es numérico o categórico?'), steps: [
          { q: E('What kind of answer will people give?', '¿Qué tipo de respuesta darán?'), ch: [E('A number of minutes', 'Un número de minutos'), [E('A book title', 'Un título de libro'), 'The question asks HOW MANY minutes.', 'What does “how many” ask for?'], [E('Yes or no', 'Sí o no'), 'It asks for an amount, not yes or no.', 'What will the answers look like?']], ln: 'Answers: 20, 35, 15, ...' },
          { q: E('So the data are...', 'Entonces los datos son...'), ch: [E('numerical', 'numéricos'), [E('categorical', 'categóricos'), 'Minutes are counted with numbers.', 'Can you put minutes on a number line?']], ln: 'Numerical data' },
          { q: E('Which display fits best?', '¿Qué gráfica es mejor?'), ch: [E('A line plot', 'Un diagrama de puntos'), [E('A list of names', 'Una lista de nombres'), 'Names do not show how the numbers spread out.', 'Which display uses a number line?']], ln: 'Show it on a line plot' }] },
        checks: [
          { id: 'D1c1', std: S, q: E('“What is your favorite sport?” gives what kind of data?', '“¿Cuál es tu deporte favorito?” da datos...'), ch: [E('categorical', 'categóricos'), [E('numerical', 'numéricos'), 'Sports are names, not numbers.', 'Is “soccer” a number?']], hint: E('Are the answers words or numbers?', '¿Las respuestas son palabras o números?') },
          { id: 'D1c2', std: S, q: E('Which question gives numerical data?', '¿Qué pregunta da datos numéricos?'), ch: [E('How tall is your plant?', '¿Qué altura tiene tu planta?'), [E('What color is your plant pot?', '¿De qué color es tu maceta?'), 'Color is a category.', 'Which answer is a measurement?'], [E('What kind of plant is it?', '¿Qué tipo de planta es?'), 'A kind of plant is a name.', 'Which answer can you measure?']], hint: E('Look for a measurement.', 'Busca una medida.') },
          { id: 'D1c3', std: S, q: E('Is a jersey number (like 23) numerical or categorical?', '¿El número de una camiseta (como 23) es numérico o categórico?'), ch: [E('categorical', 'categórico'), [E('numerical', 'numérico'), 'It is a name for a player. You would not add jersey numbers.', 'Does 23 measure anything?']], hint: E('Does the number measure or count something?', '¿El número mide o cuenta algo?') }],
        can: E('tell numerical data from categorical data.', 'distinguir datos numéricos de categóricos.'),
        recap: [E('Numbers you measure or count: numerical', 'Números que mides o cuentas: numérico'), E('Names or groups: categorical', 'Nombres o grupos: categórico')] },

      { id: 'D2', from: [2], prac: ['D0p3', 'D0p4'], title: E('Line plots with fractions', 'Diagramas de puntos con fracciones'), std: S, anim: linePlot(),
        hook: 'A line plot shows where all your data land. Let’s build one!',
        big: E('A <b>line plot</b> has a number line marked in fractions (like fourths). Put one <b>×</b> above the number for each data value. Then you can find the <b>most common</b> value, the <b>least</b> and the <b>greatest</b>, and the <b>total</b>.', 'Un <b>diagrama de puntos</b> tiene una recta numérica con fracciones. Pon una <b>×</b> por cada dato.'),
        words: [[E('Line plot', 'Diagrama de puntos'), E('a number line with × marks for data', 'una recta numérica con × para los datos')]],
        watch: E('Count the ×s, not the numbers on the line.', 'Cuenta las ×, no los números de la recta.'),
        walk: { prob: E('Water in 4 cups: 1/4, 1/2, 1/2, 3/4 cup. Pour it all into one jug. How much water?', 'Agua en 4 vasos: 1/4, 1/2, 1/2, 3/4 taza. ¿Cuánta agua en total?'), steps: [
          { q: E('Write all four in fourths.', 'Escribe los cuatro en cuartos.'), ch: ['1/4, 2/4, 2/4, 3/4', ['1/4, 1/4, 1/4, 3/4', '1/2 is the same as 2/4.', 'How many fourths make one half?'], ['1/4, 2/4, 3/4', 'There are two cups with 1/2. Count both.', 'How many values are there?']], ln: '1/4 + 2/4 + 2/4 + 3/4' },
          { q: E('Add the fourths.', 'Suma los cuartos.'), ch: ['8/4', ['8/16', 'Add the tops. The size of the pieces (fourths) stays the same.', 'Do the denominators change when you add?'], ['7/4', 'Check: 1 + 2 + 2 + 3 = 8.', 'What is 1 + 2 + 2 + 3?']], ln: '8/4' },
          { q: E('8/4 = ?', '8/4 = ?'), ch: ['2 cups', ['4 cups', '8 ÷ 4 = 2.', 'How many groups of 4 fourths?'], ['8 cups', 'Fourths are smaller than whole cups.', 'How many fourths make 1 cup?']], ln: '8/4 = 2 cups' }] },
        checks: [
          { id: 'D2c1', std: S, q: E('On a line plot, 1/2 has 3 ×s and 1 has 2 ×s. How many data values are there at those two numbers?', 'En un diagrama, 1/2 tiene 3 × y 1 tiene 2 ×. ¿Cuántos datos hay en esos dos números?'), ans: 5, miss: [[2, 'That is the count at 1 only. Add both.', 'What is 3 + 2?']], hint: '3 + 2' },
          { id: 'D2c2', std: S, q: E('Data: 1/4, 1/4, 3/4. What is the total?', 'Datos: 1/4, 1/4, 3/4. ¿Total?'), ch: ['5/4', ['5/12', 'Add the tops only. Keep fourths.', 'Is the answer in fourths?'], ['3/4', 'Add all three values.', 'What is 1 + 1 + 3?']], hint: E('1/4 + 1/4 + 3/4', '1/4 + 1/4 + 3/4') },
          { id: 'D2c3', std: S, q: E('The longest pencil is 6 1/2 in. The shortest is 4 in. What is the difference?', 'El lápiz más largo mide 6 1/2 pulg y el más corto, 4. ¿Diferencia?'), ch: ['2 1/2 in', ['10 1/2 in', 'Difference means subtract.', 'What is 6 1/2 − 4?'], ['2 in', 'Do not drop the 1/2.', 'What is left after 6 − 4?']], hint: E('6 1/2 − 4', '6 1/2 − 4') }],
        can: E('make and read a line plot with fractions.', 'hacer y leer un diagrama de puntos con fracciones.'),
        recap: [E('Mark the number line in fractions', 'Marca la recta en fracciones'), E('One × for each value', 'Una × por cada dato'), E('Count, compare and add', 'Cuenta, compara y suma')] },

      { id: 'D3', from: [3], prac: ['D0p5', 'D0p6'], title: E('Line graphs', 'Gráficas lineales'), std: S, anim: lineGraph(),
        hook: 'How does something change from day to day? A line graph can show us!',
        big: E('A <b>line graph</b> shows data that <b>change over time</b>. Time goes along the bottom. Points are joined by lines. <b>Up</b> means increasing, <b>down</b> means decreasing, <b>flat</b> means no change.', 'Una <b>gráfica lineal</b> muestra datos que <b>cambian con el tiempo</b>. <b>Sube</b>: aumenta. <b>Baja</b>: disminuye. <b>Plana</b>: no cambia.'),
        words: [[E('Line graph', 'Gráfica lineal'), E('points joined by lines to show change', 'puntos unidos para mostrar cambio')], [E('Axis', 'Eje'), E('the number line along the side or bottom', 'la recta numérica del lado o de abajo')]],
        watch: E('Read the <b>scale</b>. Each grid line may stand for 2, 5 or 10.', 'Lee la <b>escala</b>. Cada línea puede valer 2, 5 o 10.'),
        walk: { prob: E('Temperatures: 8 AM 50°, 10 AM 56°, noon 62°, 2 PM 62°, 4 PM 58°. When did it stay the same?', 'Temperaturas: 8 AM 50°, 10 AM 56°, mediodía 62°, 2 PM 62°, 4 PM 58°. ¿Cuándo no cambió?'), steps: [
          { q: E('What goes along the bottom axis?', '¿Qué va en el eje de abajo?'), ch: [E('The times', 'Las horas'), [E('The temperatures', 'Las temperaturas'), 'Time goes across. The temperature goes up the side.', 'What is changing over time?']], ln: 'Bottom: time; side: temperature' },
          { q: E('Where is the line flat?', '¿Dónde está plana la línea?'), ch: [E('From noon to 2 PM', 'De mediodía a 2 PM'), [E('From 8 AM to 10 AM', 'De 8 a 10 AM'), 'It went from 50° to 56°: up.', 'Which two times have the same temperature?'], [E('From 2 PM to 4 PM', 'De 2 a 4 PM'), 'It went from 62° to 58°: down.', 'Find two times with equal temperatures.']], ln: 'Noon 62°, 2 PM 62°' },
          { q: E('How much did it drop from 2 PM to 4 PM?', '¿Cuánto bajó de 2 a 4 PM?'), ch: ['4°', ['58°', '58° is the temperature, not the change.', 'What is 62 − 58?'], ['12°', '62 − 50 = 12 is the rise in the morning.', 'What is 62 − 58?']], ln: '62 − 58 = 4°' }] },
        checks: [
          { id: 'D3c1', std: S, q: E('A line graph goes down from Monday to Tuesday. What happened?', 'Una gráfica baja de lunes a martes. ¿Qué pasó?'), ch: [E('The amount decreased', 'La cantidad disminuyó'), [E('The amount increased', 'La cantidad aumentó'), 'Going up means increasing.', 'Which way did the line go?'], [E('Nothing changed', 'Nada cambió'), 'A flat line means no change.', 'Was the line flat?']], hint: E('Down = less', 'Baja = menos') },
          { id: 'D3c2', std: S, q: E('A plant was 3 cm in week 1 and 9 cm in week 4. How much did it grow?', 'Una planta medía 3 cm en la semana 1 y 9 cm en la semana 4. ¿Cuánto creció?'), ans: 6, miss: [[12, 'Growth is the difference: subtract.', 'What is 9 − 3?']], hint: '9 − 3' },
          { id: 'D3c3', std: S, q: E('Which data belong on a line graph?', '¿Qué datos van en una gráfica lineal?'), ch: [E('A puppy’s weight each month', 'El peso de un perrito cada mes'), [E('Favorite ice cream flavors', 'Sabores de helado favoritos'), 'Flavors are categories, not change over time.', 'Which one changes over time?'], [E('Eye colors in class', 'Colores de ojos'), 'Eye color is a category.', 'Which one is measured again and again over time?']], hint: E('Look for change over time.', 'Busca un cambio en el tiempo.') }],
        can: E('read a line graph and describe how data change.', 'leer una gráfica lineal y describir el cambio.'),
        recap: [E('Time goes along the bottom', 'El tiempo va abajo'), E('Up = increase, down = decrease, flat = same', 'Sube = aumenta, baja = disminuye, plana = igual'), E('Subtract to find the change', 'Resta para hallar el cambio')] }
    ],
    practice: [
      { id: 'D0p1', std: S, q: E('“How many pets do you have?” gives what kind of data?', '“¿Cuántas mascotas tienes?” da datos...'), ch: [E('numerical', 'numéricos'), [E('categorical', 'categóricos'), 'The answers are counts.', 'Are the answers numbers?']], hint: E('Is it a count?', '¿Es un conteo?') },
      { id: 'D0p2', std: S, q: E('“What month is your birthday?” gives what kind of data?', '“¿En qué mes es tu cumpleaños?” da datos...'), ch: [E('categorical', 'categóricos'), [E('numerical', 'numéricos'), 'Months are names.', 'Is “May” a measurement?']], hint: E('Names or numbers?', '¿Nombres o números?') },
      { id: 'D0p3', std: S, q: E('Line plot: 1/8 has 2 ×s, 3/8 has 4 ×s, 5/8 has 1 ×. How many data values in all?', '1/8 tiene 2 ×, 3/8 tiene 4 × y 5/8 tiene 1 ×. ¿Cuántos datos en total?'), ans: 7, miss: [[3, 'That counts the numbers. Count the ×s.', 'What is 2 + 4 + 1?']], hint: '2 + 4 + 1' },
      { id: 'D0p4', std: S, q: E('Data: 1/2, 1/2, 1/4, 3/4 lb. What is the total weight?', 'Datos: 1/2, 1/2, 1/4, 3/4 lb. ¿Peso total?'), ch: ['2 lb', ['2/4 lb', 'Change halves to fourths: 2/4 + 2/4 + 1/4 + 3/4.', 'How many fourths in all?'], ['1 3/4 lb', 'Check: 2 + 2 + 1 + 3 = 8 fourths.', 'What is 8/4?']], hint: E('8 fourths', '8 cuartos') },
      { id: 'D0p5', std: S, q: E('A line graph is flat from 3 PM to 5 PM. What does that mean?', 'Una gráfica es plana de 3 a 5 PM. ¿Qué significa?'), ch: [E('It did not change', 'No cambió'), [E('It went up', 'Subió'), 'Up would make the line climb.', 'What does flat mean?'], [E('It went down', 'Bajó'), 'Down would make the line drop.', 'What does flat mean?']], hint: E('Flat = same', 'Plana = igual') },
      { id: 'D0p6', std: S, q: E('Savings: Jan $10, Feb $15, Mar $25. How much more in March than in January?', 'Ahorros: enero $10, feb $15, marzo $25. ¿Cuánto más en marzo que en enero?'), ans: 15, miss: [[35, 'That adds them. Subtract to compare.', 'What is 25 − 10?']], hint: '25 − 10' }
    ]
  });
})();
