#!/usr/bin/env python3
"""Unit projects (Dec 16, 2026): one project page per math and science unit, in the IM "Putting It All Together" /
BCS STEM-challenge spirit. Writes projects/index.html and projects/<id>.html, and puts a Project card on each unit page
(replacing the old "Add links here" placeholders). Rerunnable:  python3 _tools/content/projects.py
Each page: the big question, what you will make, steps with check-off boxes (saved on the device), a planning space that
saves on the device, what to turn in, and a 3-level rubric in student words."""
import os, re, json, html

ROOT = os.path.normpath(os.path.join(os.path.dirname(__file__), '..', '..'))

P = []
def proj(id, subj, unit, title, q, make, steps, turnin, rubric, stds, link=None, linktext=None):
    P.append(dict(id=id, subj=subj, unit=unit, title=title, q=q, make=make, steps=steps, turnin=turnin, rubric=rubric, stds=stds, link=link, linktext=linktext))

R3 = lambda a, b, c: [('Getting there', a), ('Got it', b), ('Wow', c)]
# ---------------- math ----------------
proj('math-u0', 'math', 'Launch', 'Our Class in Data', 'What is one thing you want to know about our class, and what does the data say?',
     'A survey of the class, a data table, and the right kind of graph (bar graph, line plot or line graph) with a sentence about what you found.',
     ['Write one question to ask the class (categorical, like favorite season, OR numerical, like minutes of reading).', 'Ask at least 15 people and record the answers in a table.', 'Pick the graph that fits your data. Draw it with a title, labels and a scale.', 'Write 3 sentences: what the graph shows, what surprised you, one new question.'],
     'Your table, your graph and your 3 sentences.', R3('My graph has data but is missing a label or the scale is uneven.', 'My graph has a title, labels and an even scale, and it matches my data.', 'My graph is clear AND my sentences use numbers from the graph to make a point.'), ['NC.5.MD.2'], '../math/unit0/lesson-1.html', 'Launch lessons')
proj('math-u1', 'math', 'Unit 1', 'Design a Box', 'How can you design a box with exactly the volume a company needs?',
     'A box design for a toy company: the box must hold exactly 120 cubic inches. Show two different boxes that work and pick the best one.',
     ['Find at least 3 sets of whole-number sides (length, width, height) that multiply to 120.', 'Draw two of your boxes as nets or 3-D sketches with the sides labeled.', 'Compare them: which uses less cardboard (smaller surface area)? Which stacks better?', 'Write a letter to the company telling them which box to make and why.'],
     'Your side lengths, two drawings and your letter.', R3('I found one box that works.', 'I found 3 boxes with the right volume and explained which is best.', 'I compared cardboard needed and explained my choice with numbers.'), ['NC.5.MD.4', 'NC.5.MD.5'], '../lab/index.html', 'Volume Builder game')
proj('math-u1a', 'math', 'Mini-Unit', 'Expression Puzzles for a Friend', 'Can you write expressions whose answers change when the parentheses move?',
     'A puzzle card set: 6 expressions where moving the parentheses changes the answer, with an answer key.',
     ['Write 6 expressions using + − × ÷ and parentheses, like (3 + 4) × 2 and 3 + (4 × 2).', 'Find the value of each one two ways: with the parentheses where you put them, and with no parentheses.', 'Write a word problem for 2 of your expressions.', 'Trade with a partner. Check each other’s keys.'],
     'Your 6 expressions, both values for each, 2 word problems and your partner’s check.', R3('I wrote expressions, but some values are wrong.', 'All 6 values are right and the parentheses change the answer.', 'My word problems match my expressions exactly.'), ['NC.5.OA.2'], '../arcade/order-of-ops-race.html', 'Order of Ops Race')
proj('math-u2', 'math', 'Unit 2', 'Fair Shares Party', 'How do you share food fairly when the numbers do not divide evenly?',
     'A party plan for 8 friends: share 5 pizzas, 3 pans of brownies and 6 juice bottles equally. Show each share as a fraction and a picture.',
     ['For each food, write the division (like 5 ÷ 8) and the fraction each friend gets.', 'Draw a picture that proves one of your answers.', 'Now 2 more friends come (10 friends). Redo the shares. What changed?', 'Write a shopping list: how much of each food would give every friend exactly 1 whole?'],
     'Your three divisions, your picture, the 10-friend shares and the shopping list.', R3('I wrote fractions for sharing but one is upside down or unsimplified.', 'Every share is a correct fraction and my picture proves one.', 'I explained how the shares changed with 10 friends using the fractions.'), ['NC.5.NF.3', 'NC.5.NF.4'], '../math/unit2/lesson-4.html', 'Equal Shares lesson')
proj('math-u3', 'math', 'Unit 3', 'Recipe Remix', 'How do you change a recipe for a bigger or smaller group?',
     'A remixed recipe: pick a recipe with at least 5 fraction amounts. Make it for half the people AND for 3 times the people. Then a fraction-division question about serving sizes.',
     ['Write the original recipe with every amount as a fraction or mixed number.', 'Multiply every amount by 1/2. Show your work for 3 of them with a picture or the rule.', 'Multiply every amount by 3. Change improper fractions to mixed numbers.', 'Serving question: if the recipe makes 2 cups and a serving is 1/4 cup, how many servings? Show 2 ÷ 1/4.'],
     'The three versions of the recipe, your work for 3 amounts, and the serving question.', R3('I changed the recipe but some products are wrong.', 'All amounts are right in both versions and my work shows the rule.', 'My serving question is right AND I explained why dividing by 1/4 gives a bigger number.'), ['NC.5.NF.4', 'NC.5.NF.7'], '../math/unit3/lesson-16.html', 'Recipes and Fractions lesson')
proj('math-u4', 'math', 'Unit 4', 'Field Trip Planner', 'What will our field trip cost, and how many buses do we need?',
     'A budget for a field trip for 128 students and 12 adults: buses that hold 46, tickets that cost $14 each, and lunches in packs of 24.',
     ['How many buses? Show the division and explain what the remainder means.', 'Total ticket cost: multiply with the standard algorithm AND check with an estimate.', 'How many lunch packs? What happens to the leftover lunches?', 'If the school has $2,500, is there enough? How much is left or how much more is needed?'],
     'Your four answers with the work shown and a one-paragraph plan.', R3('I did the problems but a remainder or a product is off.', 'All four answers are right and I said what each remainder means.', 'My estimate checks my multiplication and my plan explains the budget clearly.'), ['NC.5.NBT.5', 'NC.5.NBT.6'], '../math/unit4/lesson-13.html', 'What Does the Remainder Mean?')
proj('math-u5', 'math', 'Unit 5', 'Shopping with Decimals', 'Can you spend close to $20 without going over?',
     'A shopping cart from a pretend store list (prices like $3.49, $0.75, $12.20): fill it as close to $20.00 as you can, then compare, round and find change.',
     ['Pick at least 5 items. Add the prices with the decimal points lined up.', 'How close to $20 are you? Subtract to find the change from $20.', 'Round each price to the nearest dollar and add. How far is the estimate from the real total?', 'Buy 3 of your cheapest item. Multiply the decimal and add it to your cart.'],
     'Your cart with the total, the change, the estimate and the 3-pack math.', R3('My total has a decimal point in the wrong place somewhere.', 'My total, change and estimate are all right.', 'I explained why the estimate was high or low AND found the cart closest to $20.'), ['NC.5.NBT.3', 'NC.5.NBT.7'], '../arcade/decimal-dash.html', 'Decimal Dash')
proj('math-u6', 'math', 'Unit 6', 'Fraction Garden', 'Can you plan a garden where the parts add up to exactly one whole?',
     'A garden plan: a rectangle split into at least 4 parts with different denominators (like 1/2, 1/4, 1/8, 1/8) that add to 1, plus the area of two garden beds with fraction side lengths.',
     ['Draw your garden and label each part with a fraction. Show that the fractions add to 1 with a common denominator.', 'Two beds have fraction side lengths (like 3/4 yard by 1/2 yard). Find each area.', 'The tomato bed is 1/3 of the garden and the pepper bed is 1/4. How much bigger is the tomato bed? Subtract.', 'Write a sentence about which bed is biggest and how you know.'],
     'Your labeled drawing, the addition to 1, the two areas, and the subtraction.', R3('My parts do not add to exactly 1.', 'My parts add to 1 and both areas are right.', 'I used common denominators correctly everywhere and explained my comparison.'), ['NC.5.NF.1', 'NC.5.NF.4'], '../math/unit6/lesson-8.html', 'Area with Fraction Sides')
proj('math-u7', 'math', 'Unit 7', 'Coordinate Treasure Map', 'Can a partner find your treasure using only coordinates and shape clues?',
     'Make a treasure map on a coordinate grid. Hide a shape: a rectangle, a square or a rhombus. Write the clues as ordered pairs. Add a two-rule pattern that leads to the treasure.',
     ['Draw a 10 by 10 grid. Plot a quadrilateral and list its 4 corners as ordered pairs. Name the shape and give 2 properties.', 'Write a two-rule pattern (like x: add 1, y: add 2). List 4 points and plot them.', 'Hide the treasure at a point on your pattern. Write the clue as a rule, not a point.', 'Trade maps. Find your partner’s treasure and check their shape name.'],
     'Your map, the ordered pairs, the shape name with properties, the pattern and your partner’s answer.', R3('Some of my ordered pairs are flipped (y, x).', 'All my points are plotted right and my shape name fits its properties.', 'My pattern clue leads exactly to the treasure and I checked a partner’s map.'), ['NC.5.G.1', 'NC.5.G.3', 'NC.5.OA.3'], '../arcade/coordinate-quest.html', 'Coordinate Quest')
proj('math-u7a', 'math', 'Mini-Unit', 'Measurement Olympics', 'Who jumped farthest, in inches, feet AND centimeters?',
     'A measurement record sheet: measure 4 events (standing jump, paper-airplane flight, breath hold, water pour) and convert each one to a bigger and a smaller unit.',
     ['Measure each event. Record the number and the unit you used.', 'Convert each length to inches, feet and yards (or centimeters and meters). Show the multiplication or division.', 'Convert the breath-hold time to seconds AND minutes as a decimal.', 'Make a table and circle the winning number for each event.'],
     'Your table with every conversion shown.', R3('I measured, but a conversion went the wrong way (multiplied instead of divided).', 'Every conversion is right with the work shown.', 'I used decimals or fractions correctly for the leftover parts.'), ['NC.5.MD.1'], '../math/unit7a/lesson-1.html', 'Customary Conversions')
proj('math-u8', 'math', 'Unit 8', 'Run a Lemonade Stand', 'Can you plan a lemonade stand that makes money, using every kind of math from this year?',
     'Make a business plan. Scale up a recipe with fractions. Find costs with decimals. Find the volume of the cooler. Make a price table with two rules. Draw a line graph of sales.',
     ['Recipe: 1 batch uses 3/4 cup sugar and 1 1/2 cups lemon juice. Scale it to 6 batches.', 'Costs: lemons $0.45 each (you need 24), sugar $2.79, cups $3.50. Find the total.', 'Cooler: a 12 in × 10 in × 14 in cooler. What is its volume? Will 1,500 cubic inches of ice fit?', 'Prices: Rule A = cups sold (add 1), Rule B = money (add $0.75). Make a table for 5 cups and plot the points.', 'Pretend sales for 5 days: make a line graph and write 2 sentences about the trend.'],
     'All five parts, labeled, in a folder or poster.', R3('I did most parts but two have mistakes.', 'All five parts are right and labeled.', 'My plan is right AND I wrote how much profit I would make.'), ['NC.5.NF.4', 'NC.5.NBT.7', 'NC.5.MD.5', 'NC.5.OA.3', 'NC.5.MD.2'], '../math/unit8/lesson-6.html', 'Multi-Step Problems')
# ---------------- science ----------------
proj('sci-u0', 'science', 'Unit 0', 'I Am a Scientist', 'What kind of scientist could you be, and what would you investigate?',
     'A scientist profile: a sketch of yourself as a scientist, one question you would investigate, and a mini investigation (Drops on a Penny) written up like a real scientist.',
     ['Draw yourself doing science. Label where you are, what tools you use, and 3 habits of a good scientist.', 'Write one question you really want to answer and a prediction.', 'Do the Drops on a Penny test 3 times. Record the data in a table.', 'Write a conclusion that uses your numbers.'],
     'Your sketch, your question and prediction, your data table and your conclusion.', R3('My sketch has few labels and my data has one trial.', 'My sketch is labeled, I did 3 trials, and my conclusion uses the data.', 'I explained why repeating the test matters and what I would change next time.'), ['SEP'], '../lab/index.html', 'Virtual Science Lab')
proj('sci-u1', 'science', 'Unit 1', 'Build an Athlete', 'What do the body systems do, one second at a time, while an athlete runs a race?',
     'A "second-by-second" poster or slideshow: follow one breath and one heartbeat through the body during a 100-meter race, showing how 4 systems work together.',
     ['Pick an athlete and a 10-second moment. List what the respiratory, circulatory, muscular and skeletal systems are doing.', 'Draw the path of oxygen: nose → lungs → blood → heart → muscles. Label each organ.', 'Measure your own pulse resting and after 1 minute of jumping jacks. Record both.', 'Explain in 4 sentences why the heart and lungs speed up together.'],
     'Your poster or slides, your pulse data and your explanation.', R3('I named the systems but mixed up some organs.', 'My oxygen path is right and I explained why heart and lungs work together.', 'I used my pulse data as evidence in my explanation.'), ['LS.5.1.1', 'LS.5.1.2'], '../lab/body-systems.html', 'Body Systems lab')
proj('sci-u2', 'science', 'Unit 2', 'Puppy Family Tree', 'Which traits came from the parents, and which did the puppies pick up on their own?',
     'A family tree for a litter of puppies (or any animal): sort 10 traits into inherited and acquired, and 6 behaviors into instinct and learned, with evidence.',
     ['Draw two parent dogs and 4 puppies. Give each puppy a mix of the parents’ traits (fur color, ear shape, size).', 'List 10 traits. Sort them: inherited or acquired. Explain 2 of your choices.', 'List 6 behaviors. Sort them: instinct or learned. Explain 2.', 'One puppy has a scar. Will its puppies have the scar? Explain.'],
     'Your family tree drawing, both sorted lists with explanations, and the scar answer.', R3('I sorted most traits but confused learned and instinct.', 'All my traits and behaviors are sorted right with reasons.', 'My puppies show a real mix of parent traits and I explained why siblings differ.'), ['LS.5.3.1', 'LS.5.3.2'], '../lab/traits-sort.html', 'Traits Sort lab')
proj('sci-u3', 'science', 'Unit 3', 'Save the Hemlocks', 'What happens to a mountain forest when the hemlocks die, and what could people do?',
     'A CER poster (Claim, Evidence, Reasoning) about the Gray Ghosts, with a food web and data from the Ecosystem Balance lab.',
     ['Run the Ecosystem Balance lab with hemlocks at 100%, then at 20%. Record the stream temperature, insects, trout and otters for 6 seasons.', 'Draw the forest food web with the Sun, producers, consumers and decomposers. Add arrows the right way.', 'Write your claim: "When hemlocks die, …" Then give 3 pieces of evidence from your data.', 'Reasoning: explain HOW each change caused the next one. End with one idea to help.'],
     'Your data table, food web, and CER poster.', R3('I have a claim but my evidence is not from data.', 'My claim is supported by 3 pieces of data and my food web arrows are right.', 'My reasoning connects every link in the chain and my idea to help is realistic.'), ['LS.5.2.1', 'LS.5.2.2', 'LS.5.2.3'], '../lab/ecosystem-balance.html', 'Ecosystem Balance lab')
proj('sci-u4', 'science', 'Unit 4', 'Be the Weather Forecaster', 'Can you predict tomorrow’s weather from today’s data?',
     'A 3-day forecast for Asheville made from pretend weather data (temperature, pressure, wind, humidity, clouds) plus a water-cycle diagram that explains the fog.',
     ['Draw the water cycle with the Sun, evaporation, condensation, precipitation and collection. Explain where mountain fog comes from.', 'Read the data card your teacher gives you (or make one up): pressure falling, wind from the south, clouds growing. Which front is coming?', 'Write a 3-day forecast with temperatures and a weather word for each day. Say which air mass arrives.', 'Explain the difference between your forecast (weather) and what Asheville is usually like in that month (climate).'],
     'Your water cycle diagram, your forecast and your weather-vs-climate paragraph.', R3('My diagram is missing a step or my forecast ignores the pressure clue.', 'My diagram is complete and my forecast matches the clues (front and air mass).', 'I explained the fog with the water cycle and used weather AND climate correctly.'), ['ESS.5.1.1', 'ESS.5.1.2', 'ESS.5.1.3', 'ESS.5.1.4'], '../lab/fronts.html', 'Fronts and Air Masses lab')
proj('sci-u5', 'science', 'Unit 5', 'Mystery Change Detective', 'Physical or chemical? Prove it with evidence, and show that no matter was lost.',
     'A detective case file for 6 changes from the Change Lab, each with evidence, a verdict, and a before-and-after mass explanation.',
     ['Run 6 changes in the Change Lab, 3 in a closed jar and 3 in an open jar. Record the signs you see and the mass before and after.', 'For each change write: Verdict (physical or chemical) and the evidence that proves it.', 'Pick one open-jar change where the mass went down. Where did the matter go? Pick one where it went up. Where did the extra come from?', 'Write the rule for matter in your own words, with a picture of a balance.'],
     'Your 6 case files, the two mass explanations and your rule.', R3('I named the changes but my evidence is just a guess.', 'All 6 verdicts are right with real evidence and my mass answers are right.', 'I explained conservation of matter clearly: it moved, it was not destroyed.'), ['PS.5.1.1', 'PS.5.1.2'], '../lab/change-lab.html', 'Change Lab')
proj('sci-u6', 'science', 'Unit 6', 'Design a Cooler', 'Which materials keep an ice cube frozen the longest, and why?',
     'A cooler design: test 3 materials in the Heat Lab, pick the best insulator, and draw a cooler that uses it, with a label for every design choice.',
     ['Test at least 3 wrappings in the Heat Lab. Record how long the ice lasts with each.', 'Sort your materials: conductors or insulators. Explain how you know.', 'Draw your cooler. Label: outside material, inside material, lid, and why each one is there.', 'Explain which way heat moves (into or out of the cooler) and how your design slows it.'],
     'Your data table, your sorted list, your labeled drawing and your heat explanation.', R3('I tested materials but my cooler uses a conductor on the outside.', 'I picked the best insulator from my data and my drawing is labeled.', 'I explained heat flow from warm to cool and why trapped air helps.'), ['PS.5.1.3'], '../lab/heat-lab.html', 'Heat Lab')
proj('sci-u7', 'science', 'Unit 7', 'Skateboard Motion Mystery', 'Can you tell the story of a skater’s ride from a distance–time graph?',
     'Tell a motion story. Make a ride in the Motion Grapher. Record the data and draw the graph. Then write the story the graph tells. Name the force that caused each change.',
     ['In the Motion Grapher, make a ride with at least 3 speed changes (fast, stop, slow). Record the table.', 'Draw the distance–time graph on paper with labels.', 'Write the story: what the skater did each part, and which force (push, gravity, friction) caused it.', 'Find the speed for two parts: distance ÷ time. Which part was fastest and how do you know from the graph?'],
     'Your data table, graph, story and two speed calculations.', R3('My graph has the right shape but my speeds are mixed up.', 'My graph matches my data and my story names a force for each change.', 'My speeds are right with units and I explained steepness = speed.'), ['PS.5.2.1', 'PS.5.2.2'], '../lab/motion-grapher.html', 'Motion Grapher')
proj('sci-u8', 'science', 'Unit 8', 'Can We Live on Zorion?', 'Could humans survive on a new planet? Use everything you learned this year to decide.',
     'Write a final report for a pretend space agency. Make one page for each science unit: body systems, traits, ecosystems, weather, matter, heat and motion. End with a YES or NO and your evidence.',
     ['For each unit, write one question a scientist would ask about Zorion and what evidence would answer it.', 'Design a Zorion ecosystem with producers, consumers and decomposers that could feed humans.', 'Describe Zorion’s weather and climate and one weather tool you would pack.', 'Test a Zorion material: is a change physical or chemical? Is it a conductor or insulator?', 'Write your final decision with 3 pieces of evidence.'],
     'Your 7 pages and the final decision.', R3('I wrote about some units but skipped others.', 'I covered every unit with a sensible question and evidence.', 'My ecosystem, weather and materials pages connect to my final decision.'), ['All 5th grade science standards'], '../science/unit8/lesson-8.html', 'Final Report lesson')

CSS = """
.pj-q{border-left:5px solid var(--gold-line);background:#FFF8E1;border-radius:0 10px 10px 0;padding:14px 18px;font:600 19px/1.4 var(--serif);color:var(--navy);margin:0 0 18px}
.pj-grid{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:16px;align-items:start}
@media (max-width:820px){.pj-grid{grid-template-columns:1fr}}
.pj-card{background:#fff;border:1px solid var(--line);border-radius:12px;padding:18px 20px}
.pj-card h2{margin:0 0 10px;font:600 20px var(--serif);color:var(--navy)}
.pj-steps{list-style:none;margin:0;padding:0}.pj-steps li{display:grid;grid-template-columns:28px 1fr;gap:10px;align-items:start;padding:10px 0;border-top:1px solid var(--line)}
.pj-steps li:first-child{border-top:0}.pj-steps input{width:22px;height:22px;margin-top:2px;accent-color:#15803D}.pj-steps label{font-size:16px;cursor:pointer}.pj-steps li.done label{color:var(--muted);text-decoration:line-through}
.pj-plan textarea{width:100%;min-height:150px;font:15px/1.5 var(--sans);padding:12px;border:1.5px solid var(--line-2);border-radius:10px;resize:vertical}.pj-plan .saved{font-size:13px;color:var(--muted);min-height:18px;margin-top:4px}
.rub{width:100%;border-collapse:collapse;font-size:14.5px}.rub th,.rub td{border:1px solid var(--line);padding:10px;vertical-align:top;text-align:left}.rub th{background:#F2F3F6;font:700 13px var(--sans);letter-spacing:.06em;text-transform:uppercase;color:var(--navy)}
.pj-prog{font:600 14px var(--sans);color:var(--gold-text);margin:0 0 8px}
"""

def page(p):
    subj = 'Math' if p['subj'] == 'math' else 'Science'
    unit_href = '../' + p['subj'] + '/' + p['id'].replace('math-', '').replace('sci-', '').replace('u', 'unit') + '.html'
    steps = ''.join('<li><input type="checkbox" id="s' + str(i) + '" data-k="' + str(i) + '"><label for="s' + str(i) + '">' + s + '</label></li>' for i, s in enumerate(p['steps']))
    rub = ''.join('<tr><th>' + lvl + '</th><td>' + txt + '</td></tr>' for lvl, txt in p['rubric'])
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"><meta name="robots" content="noai, noimageai"><meta name="copyright" content="© 2026 Alexis Tesnar. All rights reserved.">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{html.escape(p['title'])} — {subj} {html.escape(p['unit'])} Project — Ms. Tesnar's 5th Grade</title>
<link href="../fonts/fonts.css" rel="stylesheet">
<link rel="stylesheet" href="../site.css">
<script src="../brand.js"></script>
<style>{CSS}</style>
</head>
<body>
<script src="../site-bar.js"></script>
<div class="page-wrap">
<a href="{unit_href}" class="back-link">← {subj} {html.escape(p['unit'])}</a>
<div class="page-hdr"><span class="eyebrow">{subj} · {html.escape(p['unit'])} · Project</span><h1>{html.escape(p['title'])}</h1><p>{html.escape(p['make'])}</p><p class="stds">{' · '.join(p['stds'])}</p></div>
<div class="pj-q">Big question: {html.escape(p['q'])}</div>
<div class="pj-grid">
  <div>
    <div class="pj-card"><div class="pj-prog" id="prog"></div><h2>Steps</h2><p style="margin:0 0 6px;color:var(--muted);font-size:14.5px">Check off each step when it is done. Your checks save on this device.</p><ol class="pj-steps" id="steps">{steps}</ol></div>
    <div class="pj-card pj-plan" style="margin-top:16px"><h2>My plan and notes</h2><textarea id="plan" placeholder="Write your ideas, your numbers and your questions here…"></textarea><div class="saved" id="saved"></div></div>
  </div>
  <div>
    <div class="pj-card"><h2>What to turn in</h2><p style="margin:0">{html.escape(p['turnin'])}</p></div>
    <div class="pj-card" style="margin-top:16px"><h2>How it will be scored</h2><table class="rub">{rub}</table></div>
    {('<a class="feature-card" style="margin-top:16px" href="' + p['link'] + '"><div><div class="ft">' + html.escape(p['linktext']) + '</div><div class="fd">A tool for this project</div></div><span class="kind">Open</span></a>') if p['link'] else ''}
  </div>
</div>
</div>
<div class="site-footer">© 2026 Alexis Tesnar. All rights reserved.</div>
<script>
(function () {{
  var K = 'g5proj:{p['id']}', st = {{}}; try {{ st = JSON.parse(localStorage.getItem(K) || '{{}}'); }} catch (e) {{}}
  function save() {{ try {{ localStorage.setItem(K, JSON.stringify(st)); }} catch (e) {{}} }}
  var boxes = document.querySelectorAll('#steps input'), prog = document.getElementById('prog');
  function draw() {{ var n = 0; boxes.forEach(function (b) {{ b.checked = !!st['s' + b.dataset.k]; b.parentNode.classList.toggle('done', b.checked); if (b.checked) n++; }}); prog.textContent = n === boxes.length ? '✓ All ' + n + ' steps done' : n + ' of ' + boxes.length + ' steps done'; }}
  boxes.forEach(function (b) {{ b.addEventListener('change', function () {{ st['s' + b.dataset.k] = b.checked; save(); draw(); }}); }});
  var ta = document.getElementById('plan'), sv = document.getElementById('saved'), t; ta.value = st.plan || '';
  ta.addEventListener('input', function () {{ clearTimeout(t); t = setTimeout(function () {{ st.plan = ta.value; save(); sv.textContent = 'Saved on this device.'; }}, 400); }});
  draw();
}})();
</script>
</body>
</html>
"""

def main():
    d = os.path.join(ROOT, 'projects'); os.makedirs(d, exist_ok=True)
    for p in P: open(os.path.join(d, p['id'] + '.html'), 'w', encoding='utf-8').write(page(p))
    cards = lambda subj: ''.join('<a href="' + p['id'] + '.html" class="unit-card"><div class="unit-num">' + html.escape(p['unit']) + '</div><span class="unit-card-title">' + html.escape(p['title']) + '</span><div class="unit-desc">' + html.escape(p['q']) + '</div><span class="unit-std">' + ' · '.join(p['stds']) + '</span></a>' for p in P if p['subj'] == subj)
    open(os.path.join(d, 'index.html'), 'w', encoding='utf-8').write(f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"><meta name="robots" content="noai, noimageai"><meta name="copyright" content="© 2026 Alexis Tesnar. All rights reserved.">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Unit Projects — Ms. Tesnar's 5th Grade</title>
<link href="../fonts/fonts.css" rel="stylesheet">
<link rel="stylesheet" href="../site.css">
<script src="../brand.js"></script>
</head>
<body>
<script src="../site-bar.js"></script>
<div class="page-wrap wide">
<div class="page-hdr"><span class="eyebrow">Projects</span><h1>Unit Projects</h1><p>One big project for every unit. Each one has a big question, steps you can check off, a place to plan, and the rubric so you know what "Wow" looks like.</p></div>
<div class="section-label">Math projects</div><div class="units-grid">{cards('math')}</div>
<div class="section-label">Science projects</div><div class="units-grid">{cards('science')}</div>
</div>
<div class="site-footer">© 2026 Alexis Tesnar. All rights reserved.</div>
</body>
</html>
""")
    # unit pages: a Project card; replace the placeholder "Add links here" cards
    for p in P:
        f = os.path.join(ROOT, p['subj'], p['id'].replace('math-', '').replace('sci-', '').replace('u', 'unit') + '.html')
        if not os.path.exists(f): print('no unit page', f); continue
        s = open(f, encoding='utf-8').read()
        s = re.sub(r'<!--project-->.*?<!--/project-->\n?', '', s, flags=re.S)
        s = re.sub(r'<a href="#" class="feature-card"><div><div class="ft">Lesson notes</div>.*?</a>\n?', '', s)
        s = re.sub(r'<a href="#" class="feature-card"><div><div class="ft">Homework</div>.*?</a>\n?', '', s)
        s = s.replace('<div class="section-label">Notes and Homework</div>\n', '')
        card = '<!--project--><div class="section-label">Unit Project</div><a href="../projects/' + p['id'] + '.html" class="feature-card" data-new="2026-12-16"><div><div class="ft">Project: ' + html.escape(p['title']) + '</div><div class="fd">' + html.escape(p['q']) + '</div></div><span class="kind">Project</span></a><!--/project-->\n'
        m = re.search(r'<div class="section-label">(Practice and Play|Notes, Labs and Practice)</div>', s)
        if m: s = s[:m.start()] + card + s[m.start():]
        else: s = s.replace('</div>\n<div class="site-footer">', card + '</div>\n<div class="site-footer">', 1)
        open(f, 'w', encoding='utf-8').write(s)
    print(len(P), 'project pages')

if __name__ == '__main__': main()
