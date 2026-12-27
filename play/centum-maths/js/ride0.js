/* Centum ride: Basics. For a student who has forgotten (or never met) Class 10 and 11. */
(() => {
'use strict';
const { sec, stop, B, Q, N, F, M, S, O, X, Z, RULE, D, near, pi, clamp, C: K } = RK;
sec(0, 'Basics', 'Start here if Class 11 feels far away');

stop('neg', 'Minus numbers', 'Plus walks right. Minus walks left. Two minuses together turn into a plus.', 'Adding a minus is walking left: $5+(-3)=2$. Taking away a minus is walking right: $5-(-3)=8$. Same signs multiply to plus, different signs multiply to minus.', [
  B('Drag the yellow dot, or use the sliders.', [['a', 'Start at', -8, 8, 1, 0], ['b', 'Jump', -8, 8, 1, 2]], [-10, 10, -3, 5], (g, p) => {
    const e = p.a + p.b; g.line(-10, 0, 10, 0, K.K, 5); for (let i = -10; i <= 10; i++) { g.line(i, -0.25, i, 0.25, K.K, 3); if (g.w > 520 || i % 2 === 0) g.text(D.n(i), i, 0, { dy: -1.1, z: 0.95 }); }
    const k = g.c, x0 = g.X(p.a), x1 = g.X(e), y = g.Y(0.3), h = Math.min(g.h * 0.36, Math.abs(x1 - x0) * 0.6 + 26); if (p.b) { k.beginPath(); k.moveTo(x0, y); k.quadraticCurveTo((x0 + x1) / 2, y - h * 1.6, x1, y); g.pen(K.K, 11); k.stroke(); g.pen(p.b > 0 ? K.T : K.P, 7); k.stroke(); } g.dot(p.a, 0, '#fff', 11); g.dot(e, 0.0, K.Y, 15);
    D.big(g, `${D.n(p.a)} ${p.b < 0 ? '−' : '+'} ${Math.abs(p.b)} = ${D.n(e)}`, 0.14, 2.4);
  }, p => [['Start', D.n(p.a)], ['Jump', (p.b > 0 ? '+' : '') + D.n(p.b)], ['Land', D.n(p.a + p.b)]], [
    ['Start at 3 and land on −2.', p => p.a === 3 && p.b === -5, { a: 3, b: -5 }, 'A jump of −5 goes left past zero.'],
    ['Start at −6 and land on 1.', p => p.a === -6 && p.b === 7, { a: -6, b: 7 }, 'From −6 you go right 7 steps.'],
    ['Jump −4 and land on −7.', p => p.b === -4 && p.a === -3, { a: -3, b: -4 }, 'Already below zero, and you went further left.']], { m: (p, x) => { p.b = clamp(Math.round(x) - p.a, -8, 8); } }),
  Q('What is $4-(-3)$?', ['$7$', '$1$', '$-7$', '$-1$'], 'Taking away a minus is the same as adding.'),
  RULE,
  S('Plus or minus answer? Put each one in its box.', ['Plus', 'Minus'], [['$-3\\times-5$', 0], ['$-3\\times5$', 1], ['$(-2)^2$', 0], ['$-2^2$', 1], ['$\\frac{-8}{-2}$', 0], ['$(-1)^3$', 1]], '$-2^2$ means square first, then put the minus. So it is $-4$.'),
  Z(0, 'Add and subtract', 2), Z(0, 'Multiply signs', 2)]);

stop('bal', 'Solve for x', 'Do the same thing to both sides.', 'An equation is a balance. To solve $3x+4=19$, take 4 from both sides, then share both sides into 3 equal parts: $x=5$.', [
  B('The scale shows 3x + 4 = 19. Each box hides the same number.', [['t', 'Take from both sides', 0, 6, 1, 0], ['s', 'Share into', 1, 4, 1, 1, v => v === 1 ? 'no sharing' : v + ' groups']], [-10, 10, -6, 6], (g, p) => {
    const L = 4 - p.t, R = 19 - p.t, tilt = 0, good = L === 0 && p.s === 3; g.poly([[0, 0], [-1, -5], [1, -5]], { fill: K.O, w: 4 }); g.line(-9, tilt, 9, tilt, K.K, 9);
    const bx = i => { const x = -8.2 + i * 1.9; g.poly([[x, 0.3], [x + 1.7, 0.3], [x + 1.7, 2.6], [x, 2.6]], { fill: good && i ? '#EDEBFF' : K.I, w: 4 }); g.text('x', x + 0.85, 1.45, { z: 1.4, c: good && i ? '#8A84D8' : '#fff', halo: 'transparent' }); }; [0, 1, 2].forEach(bx);
    for (let i = 0; i < Math.abs(L); i++) { g.dot(-2.1 + (i % 2) * 0.85, 0.6 + Math.floor(i / 2) * 1.05, L < 0 ? K.P : K.Y, 11); } for (let i = 0; i < R; i++) { const gi = p.s > 1 && R % p.s === 0 ? Math.floor(i / (R / p.s)) : 0; g.dot(1.3 + (i % 5) * 1.1 + (p.s > 1 ? 0 : 0), 0.6 + Math.floor(i / 5) * 1.05, good ? [K.Y, '#FFF3C2', '#FFF3C2'][gi] : p.s > 1 && R % p.s === 0 ? [K.Y, K.T, K.P, K.O][gi] : K.Y, 11); }
    D.big(g, good ? 'x = 5' : `3x ${L ? (L > 0 ? '+ ' : '− ') + Math.abs(L) + ' ' : ''}= ${R}`, 0.12, 2.4); if (p.s > 1 && !good) D.tag(g, L ? 'Clear the loose dots first' : R % p.s || p.s !== 3 ? 'The boxes do not share evenly' : '', 0.5, 0.92, K.o);
  }, p => [['Left', `3x ${4 - p.t < 0 ? '−' : '+'} ${Math.abs(4 - p.t)}`], ['Right', String(19 - p.t)]], [
    ['Leave only boxes on the left.', p => p.t === 4, { t: 4, s: 1 }, 'You took 4 from both sides, so it is still balanced.'],
    ['Now share both sides to find one box.', p => p.t === 4 && p.s === 3, { t: 4, s: 3 }, 'One box is 5. Check: 3 times 5, plus 4, is 19.']]),
  Q('To undo “plus 7” on one side, what do you do?', ['Take 7 from both sides', 'Take 7 from one side', 'Divide both sides by 7'], 'If only one side changes, the scale tips over.'),
  RULE,
  O('Solve $5x-3=17$. Tap the lines in order.', ['$5x-3=17$', '$5x=17+3$', '$5x=20$', '$x=4$'], 'Undo the $-3$ first, then undo the times 5.'),
  Z(0, 'Solve for x', 3)]);

stop('frac', 'Fractions', 'Same size pieces first. Then add the tops.', 'You can only add pieces of the same size. $\\frac12+\\frac13=\\frac36+\\frac26=\\frac56$.', [
  B('The top bar is one half and one third, end to end. Build the same length below.', [['d', 'Cut one whole into', 1, 12, 1, 4], ['n', 'Pieces used', 0, 12, 1, 1]], [0, 1.02, 0, 4], (g, p) => {
    g.poly([[0, 2.5], [0.5, 2.5], [0.5, 3.4], [0, 3.4]], { fill: K.P, w: 4 }); g.poly([[0.5, 2.5], [5 / 6, 2.5], [5 / 6, 3.4], [0.5, 3.4]], { fill: K.T, w: 4 }); g.text('1/2', 0.25, 2.95, { z: 1.7 }); g.text('1/3', 2 / 3, 2.95, { z: 1.7 });
    for (let i = 0; i < p.d; i++) g.poly([[i / p.d, 0.9], [(i + 1) / p.d, 0.9], [(i + 1) / p.d, 1.8], [i / p.d, 1.8]], { fill: i < p.n ? K.Y : '#fff', w: 3 }); g.line(5 / 6, 0.6, 5 / 6, 3.7, K.K, 3, 1); g.line(0.5, 0.6, 0.5, 3.7, K.K, 3, 1); g.text(`${p.n}/${p.d}`, Math.max(0.05, Math.min(p.n, p.d) / p.d / 2), 1.35, { z: 1.7 }); if (near(p.n / p.d, 5 / 6)) D.tag(g, `1/2 + 1/3 = ${p.n}/${p.d}`, 0.5, 0.93, K.Y, 1.4);
  }, p => [['Your bar', `${p.n}/${p.d}`], ['Target', '1/2 + 1/3']], [
    ['Match only the pink half, using sixths.', p => p.d === 6 && p.n === 3, { d: 6, n: 3 }, 'So 1/2 and 3/6 are the same length.'],
    ['Match the whole top bar with equal pieces.', p => p.n * 6 === p.d * 5, { d: 6, n: 5 }, '3 sixths and 2 sixths make 5 sixths.'],
    ['Match it again with twelfths.', p => p.d === 12 && p.n === 10, { d: 12, n: 10 }, '10/12 and 5/6 are the same length.']], { m: (p, x) => { p.n = clamp(Math.round(x * p.d), 0, 12); } }),
  Q('$\\frac14+\\frac12=$', ['$\\frac34$', '$\\frac26$', '$\\frac28$', '$\\frac16$'], 'Turn $\\frac12$ into $\\frac24$. Never add the bottom numbers.'),
  RULE,
  F('$\\frac23+\\frac15=\\frac{@1}{15}+\\frac{@2}{15}=\\frac{@3}{15}$', ['10', '3', '13'], ['5', '2', '8'], 'Multiply top and bottom by the same number.'),
  Z(0, 'Add fractions', 2),
  Q('$\\frac23\\div\\frac45=$', ['$\\frac23\\times\\frac54$', '$\\frac32\\times\\frac45$', '$\\frac23\\times\\frac45$'], 'To divide, turn the second one upside down and multiply.')]);

stop('pow', 'Powers', 'One step right doubles it. One step left halves it. At zero it is 1.', '$x^m\\cdot x^n=x^{m+n}$, $\\ \\frac{x^m}{x^n}=x^{m-n}$, $\\ (x^m)^n=x^{mn}$, $\\ x^0=1$, $\\ x^{-n}=\\frac{1}{x^n}$, $\\ x^{1/2}=\\sqrt x$.', [
  B('Move the power of 2 and watch the tower.', [['n', 'Power', -3, 4, 1, 1]], [-4, 5, -1.5, 17.5], (g, p) => {
    for (let i = -3; i <= 4; i++) { const h = 2 ** i; g.poly([[i - 0.38, 0], [i - 0.38, h], [i + 0.38, h], [i + 0.38, 0]], { fill: i === p.n ? K.Y : '#E9ECFB', w: i === p.n ? 5 : 2.5, c: i === p.n ? K.K : '#9AA0C4' }); g.text(D.n(i), i, 0, { dy: -0.8, z: 1.05 }); } g.text(D.fr(2 ** p.n), p.n, 2 ** p.n, { dy: 1.1, z: 1.6, c: '#2B1FC4' }); D.big(g, `2 to the power ${D.n(p.n)}  =  ${D.fr(2 ** p.n)}`, 0.09, 1.6, K.K, 0.4);
  }, p => [['Power', D.n(p.n)], ['Value', D.fr(2 ** p.n)]], [
    ['Make the tower 8 high.', p => p.n === 3, { n: 3 }, '2 × 2 × 2 = 8.'], ['Make it exactly 1.', p => p.n === 0, { n: 0 }, 'Power 0 gives 1, not 0.'], ['Make it one quarter.', p => p.n === -2, { n: -2 }, 'A minus power means 1 divided by.']], { m: (p, x) => { p.n = clamp(Math.round(x), -3, 4); } }),
  Q('Guess: $2^3\\times2^4$ is', ['$2^7$', '$2^{12}$', '$4^7$', '$4^{12}$'], 'Three 2s and four more 2s make seven 2s.'),
  RULE,
  M('Match the equal ones.', [['$x^{-2}$', '$\\frac{1}{x^2}$'], ['$x^{1/2}$', '$\\sqrt x$'], ['$x^0$', '$1$'], ['$\\frac{1}{\\sqrt x}$', '$x^{-1/2}$'], ['$x\\sqrt x$', '$x^{3/2}$']], 'You will need this for every derivative and every integral.'),
  Z(0, 'Powers', 3)]);

stop('quad', 'Quadratics', 'Middle: add and change the sign. End: multiply.', 'If the roots are $a$ and $b$, the equation is $x^2-(a+b)x+ab=0$. To solve one, find two numbers with that sum and that product.', [
  B('Drag the two dots where the curve crosses the line.', [['a', 'First root', -5, 5, 1, -1], ['b', 'Second root', -5, 5, 1, 3]], [-6, 6, -14, 14], (g, p) => {
    D.ax(g, { grid: 1, gridy: 4, xt: [-4, -2, 2, 4] }); g.plot(x => (x - p.a) * (x - p.b), -6, 6, K.I, { w: 7 }); g.dot(p.a, 0, K.P, 13); g.dot(p.b, 0, K.T, 13); const s = -(p.a + p.b), q = p.a * p.b; D.big(g, `x² ${s ? (s > 0 ? '+ ' : '− ') + (Math.abs(s) === 1 ? '' : Math.abs(s)) + 'x ' : ''}${q ? (q > 0 ? '+ ' : '− ') + Math.abs(q) : ''} = 0`, 0.92, 1.8);
  }, p => [['Sum of roots', D.n(p.a + p.b)], ['Product', D.n(p.a * p.b)]], [
    ['Cross the axis at 2 and −3.', p => [p.a, p.b].sort((x, y) => x - y).join() === '-3,2', { a: -3, b: 2 }, 'Sum −1, product −6.'], ['Make the sum 1 and the product −12.', p => p.a + p.b === 1 && p.a * p.b === -12, { a: -3, b: 4 }, 'Only 4 and −3 do both jobs.'], ['Make the curve touch the axis at just one place.', p => p.a === p.b, { a: 2, b: 2 }, 'Equal roots: the curve only touches.']],
    { gr: (p, x) => Math.abs(x - p.a) <= Math.abs(x - p.b) ? 'a' : 'b', m: (p, x, y, h) => { p[h] = clamp(Math.round(x), -5, 5); } }),
  Q('For $x^2-7x+12=0$, the two numbers must', ['add to 7 and multiply to 12', 'add to 12 and multiply to 7', 'add to $-7$ and multiply to 12'], 'They are 3 and 4. The sign of the middle changes.'),
  RULE,
  Z(0, 'Roots of a quadratic', 2), Z(0, 'Expand', 2),
  F('$x=\\frac{-b\\pm\\sqrt{@1-@2}}{@3}$', ['b^2', '4ac', '2a'], ['4b', 'ac', 'a', '2ac'], 'This works for every quadratic, also when the numbers are ugly.'),
  S('Look at $b^2-4ac$. What are the roots?', ['Two different', 'Equal', 'Not real'], [['$b^2-4ac=9$', 0], ['$b^2-4ac=0$', 1], ['$b^2-4ac=-4$', 2], ['$x^2+4=0$', 2], ['$x^2-6x+9=0$', 1], ['$x^2-5=0$', 0]])]);

stop('trig', 'sin, cos and tan', 'cos goes across. sin goes up. tan is up over across.', 'On a circle of radius 1, the point at angle $\\theta$ is $(\\cos\\theta,\\sin\\theta)$, and $\\tan\\theta=\\frac{\\sin\\theta}{\\cos\\theta}$. Always $\\sin^2\\theta+\\cos^2\\theta=1$.', [
  B('Drag the dot round the circle of radius 1.', [['t', 'Angle', 0, 360, 15, 60, v => D.n(v) + '°']], [-1.5, 1.5, -1.25, 1.25, { eq: 1 }], (g, p) => {
    const a = p.t * pi / 180, x = Math.cos(a), y = Math.sin(a); D.ax(g, { grid: 0.5, xl: '', yl: '' }); g.circ(0, 0, 1, { w: 5 }); g.line(0, 0, x, y, K.K, 5); D.arc(g, 0, 0, 0.22, 0, a || 0.001); g.line(0, 0, x, 0, K.T, 10); g.line(x, 0, x, y, K.P, 10); g.dot(x, y, K.Y, 13); if (Math.abs(x) > 0.1) g.text('cos', x / 2, 0, { dy: y >= 0 ? -0.9 : 0.9, z: 1.3, c: '#0B6B60' }); if (Math.abs(y) > 0.1) g.text('sin', x, y / 2, { dx: x >= 0 ? 1.4 : -1.4, z: 1.3, c: '#B3124F' });
  }, p => { const a = p.t * pi / 180, c = Math.cos(a), s = Math.sin(a); return [['sin', D.n(s)], ['cos', D.n(c)], ['tan', Math.abs(c) < 1e-9 ? 'none' : D.n(s / c)]]; }, [
    ['Make sin equal ½ in the first quarter.', p => p.t === 30, { t: 30 }, 'Height ½ happens at 30°.'], ['Make tan equal 1 with both sin and cos minus.', p => p.t === 225, { t: 225 }, 'Minus over minus is plus.'], ['Make cos 0 and sin −1.', p => p.t === 270, { t: 270 }, 'At the bottom there is no distance across.'], ['Make cos −½ in the top half.', p => p.t === 120, { t: 120 }, '120° is a mirror of 60°.']],
    { m: (p, x, y) => { let d = Math.round(Math.atan2(y, x) * 12 / pi) * 15; p.t = d < 0 ? d + 360 : d; } }),
  Q('In which quarter are both sin and tan minus?', ['The fourth', 'The second', 'The third', 'The first'], 'In the fourth quarter cos is plus and sin is minus.'),
  RULE,
  Z(0, 'Special angles', 3),
  M('Match the partners.', [['$1+\\tan^2\\theta$', '$\\sec^2\\theta$'], ['$1+\\cot^2\\theta$', '$\\mathrm{cosec}^2\\theta$'], ['$\\frac{1}{\\cos\\theta}$', '$\\sec\\theta$'], ['$1-\\sin^2\\theta$', '$\\cos^2\\theta$'], ['$2\\sin\\theta\\cos\\theta$', '$\\sin2\\theta$']]),
  Q('$\\cos(90^\\circ-\\theta)=$', ['$\\sin\\theta$', '$-\\sin\\theta$', '$\\cos\\theta$'], 'Across and up change places when you turn the triangle.'),
  F('$180^\\circ=@1$, so $60^\\circ=@2$ and $45^\\circ=@3$ radians', ['\\pi', '\\frac{\\pi}{3}', '\\frac{\\pi}{4}'], ['2\\pi', '\\frac{\\pi}{6}', '\\frac{\\pi}{2}'], 'Class 12 writes angles in radians.')]);

stop('slope', 'Slope of a line', 'Slope is rise over run. Turn a right angle: flip it and change the sign.', 'The slope is $m=\\frac{y_2-y_1}{x_2-x_1}$. A line through $(x_1,y_1)$ is $y-y_1=m(x-x_1)$. Perpendicular lines have $m_1m_2=-1$.', [
  B('Change the slope and the height of the line.', [['m', 'Slope', -4, 4, 0.5, 1], ['c', 'Crosses y-axis at', -4, 4, 1, 1]], [-6, 6, -5, 5, { eq: 1 }], (g, p) => {
    D.ax(g, { xt: [-4, 4], yt: [-4, 4] }); g.line(-6, -12, 6, 12, '#8A90B8', 4, 1); g.plot(x => p.m * x + p.c, -9, 9, K.I, { w: 7 }); g.poly([[0, p.c], [1, p.c], [1, p.c + p.m]], { fill: K.Y, a: 0.8, w: 4 }); g.text('1', 0.5, p.c, { dy: p.m >= 0 ? -0.8 : 0.8, z: 1.2 }); g.text(D.n(p.m), 1, p.c + p.m / 2, { dx: 1.2, z: 1.5, c: '#B3124F' }); g.dot(0, p.c, K.P, 11);
  }, p => [['Line', `y = ${D.n(p.m)}x ${p.c < 0 ? '−' : '+'} ${Math.abs(p.c)}`], ['Dashed line', 'slope 2']], [
    ['Go up 2 for each 1 across, and cross at −1.', p => p.m === 2 && p.c === -1, { m: 2, c: -1 }, 'Same slope as the dashed line, so they are parallel.'], ['Make the line flat.', p => p.m === 0, { m: 0, c: 2 }, 'Slope 0. This is the key to every highest and lowest point.'], ['Make it cross the dashed line at a right angle.', p => p.m === -0.5, { m: -0.5, c: 1 }, '2 times −½ is −1.']], { m: (p, x, y) => { if (Math.abs(x) < 0.7) p.c = clamp(Math.round(y), -4, 4); else p.m = clamp((y - p.c) / x, -4, 4); } }),
  Q('A tangent has slope 3. The normal (at a right angle to it) has slope', ['$-\\frac13$', '$\\frac13$', '$-3$', '$3$'], 'Flip it and change the sign.'),
  RULE,
  F('Through $(1,2)$ and $(4,8)$: $\\ m=\\frac{8-@1}{4-@2}=@3$', ['2', '1', '2'], ['4', '8', '3'], 'Subtract in the same order, top and bottom.'),
  Q('The line through $(3,1)$ with slope 2 is', ['$y-1=2(x-3)$', '$y-3=2(x-1)$', '$y+1=2(x+3)$', '$y=2x+1$'], 'Put the point in: both sides become 0.'),
  N('Find the slope of the line $2x+4y=7$.', -0.5, [['Get $y$ alone', '$y=-\\frac24x+\\frac74$'], ['Read the slope', '$-\\frac12$']])]);

stop('dtab', 'Derivative', 'The derivative is the slope of the curve right there.', '$\\frac{d}{dx}x^n=nx^{n-1}$: bring the power down, then make it one less. $f\'(x)$ is the slope of the tangent at $x$.', [
  B('Slide along the curve y = x². The pink line just touches it.', [['x', 'Position x', -3, 3, 0.25, 1]], [-4, 4, -1.5, 9], (g, p) => {
    D.ax(g, { xt: [-3, -2, -1, 1, 2, 3], gridy: 2 }); g.plot(x => x * x, -4, 4, K.I, { w: 7 }); D.tan(g, p.x, p.x * p.x, 2 * p.x, 1.5); g.dot(p.x, p.x * p.x, K.Y, 12); D.tag(g, `slope = ${D.n(2 * p.x)}`, 0.5, 0.08, K.Y, 1.5);
  }, p => [['x', D.n(p.x)], ['Slope', D.n(2 * p.x)]], [
    ['Find where the slope is 4.', p => p.x === 2, { x: 2 }, 'x is 2 and the slope is 4.'], ['Find where the curve is flat.', p => p.x === 0, { x: 0 }, 'Slope 0 at the lowest point.'], ['Find where the slope is −3.', p => p.x === -1.5, { x: -1.5 }, 'x is −1.5 and the slope is −3. See the pattern?']], { m: (p, x) => { p.x = clamp(x, -3, 3); }, pi: p => (p.x + 3) / 6 }),
  Q('For $y=x^2$, the slope at any $x$ is', ['$2x$', '$x^2$', '$x+2$', '$2$'], 'At 2 it was 4, at $-1.5$ it was $-3$. Always double.'),
  RULE,
  Z(0, 'Derivative of a power', 2), Z(0, 'Slope at a point', 1),
  M('These you must know by heart. Match each with its derivative.', [['$\\sin x$', '$\\cos x$'], ['$\\cos x$', '$-\\sin x$'], ['$e^x$', '$e^x$'], ['$\\log x$', '$\\frac1x$'], ['$\\tan x$', '$\\sec^2x$']]),
  Z(0, 'Derivatives to know', 3)]);

stop('rules', 'Chain and product rule', 'Chain: outside, then times the inside. Product: take turns.', 'Chain rule: $\\frac{d}{dx}f(g(x))=f\'(g(x))\\cdot g\'(x)$. Product rule: $(uv)\'=u\'v+uv\'$. Quotient rule: $\\left(\\frac uv\\right)\'=\\frac{vu\'-uv\'}{v^2}$.', [
  B('The curve is y = sin(kx). Squeeze it and watch the slope at the start.', [['k', 'k', 1, 5, 1, 1], ['x', 'Position', 0, 24, 1, 6, v => v + ' × π/24']], [-0.2, pi, -1.7, 1.7], (g, p) => {
    const x = p.x * pi / 24, m = p.k * Math.cos(p.k * x), y = Math.sin(p.k * x); D.ax(g, { grid: 0.5, xt: [[pi / 2, 'π/2'], [pi, 'π']] }); g.plot(Math.sin, 0, pi, '#9AA0C4', { dash: 1, w: 4 }); g.plot(t => Math.sin(p.k * t), 0, pi, K.I, { w: 7 }); D.tan(g, x, y, m, 0.45); g.dot(x, y, K.Y, 12); D.tag(g, `slope = ${p.k} × cos(${p.k}x) = ${D.n(m)}`, 0.55, 0.07, K.Y, 1.3);
  }, p => [['k', p.k], ['Slope here', D.n(p.k * Math.cos(p.k * p.x * pi / 24))]], [
    ['Go to the start and make the slope 4.', p => p.x === 0 && p.k === 4, { x: 0, k: 4 }, 'Squeezed 4 times, so 4 times as steep.'], ['Set k = 2 and find a slope of −2.', p => p.k === 2 && p.x === 12, { k: 2, x: 12 }, 'The 2 inside came out in front.']], { m: (p, x) => { p.x = clamp(Math.round(x * 24 / pi), 0, 24); } }),
  Q('$\\frac{d}{dx}\\sin5x=$', ['$5\\cos5x$', '$\\cos5x$', '$5\\cos x$', '$-5\\cos5x$'], 'Outside: sin becomes cos. Inside: $5x$ gives 5.'),
  RULE,
  Z(0, 'Inside and outside', 3),
  F('$\\frac{d}{dx}(x^2\\sin x)=@1\\sin x+x^2@2$', ['2x', '\\cos x'], ['x', '-\\cos x', '2'], 'First one changes, then the second one changes.'),
  Z(0, 'Product rule', 2),
  F('$\\frac{d}{dx}\\left(\\frac{x}{x+1}\\right)=\\frac{(x+1)@1-x@2}{(x+1)^{@3}}=\\frac{1}{(x+1)^2}$', ['(1)', '(1)', '2'], ['(x)', '3'], 'Bottom first in the quotient rule.')]);

stop('integ', 'Integral', 'Undo the slope. Then top minus bottom gives the area.', '$\\int x^n\\,dx=\\frac{x^{n+1}}{n+1}+C$: power up by one, then divide by it. $\\int_a^bf(x)\\,dx=F(b)-F(a)$ is the area under the curve.', [
  B('The yellow part is the area under y = 2x between two walls.', [['a', 'Left wall', 0, 4, 0.5, 0], ['b', 'Right wall', 0, 4, 0.5, 1]], [-0.4, 4.6, -1, 9], (g, p) => {
    const a = Math.min(p.a, p.b), b = Math.max(p.a, p.b); D.ax(g, { xt: [1, 2, 3, 4], yt: [2, 4, 6, 8] }); g.area(x => 2 * x, () => 0, a, b); g.plot(x => 2 * x, 0, 4.5, K.I, { w: 7 }); g.line(p.a, 0, p.a, Math.max(2 * p.a, 0.3), K.T, 7); g.line(p.b, 0, p.b, Math.max(2 * p.b, 0.3), K.P, 7); D.big(g, `area = ${D.n(b * b)} − ${D.n(a * a)} = ${D.n(b * b - a * a)}`, 0.1, 1.6, '#2B1FC4', 0.42);
  }, p => [['Area', D.n(Math.abs(p.b ** 2 - p.a ** 2))]], [
    ['Start the left wall at 0 and make the area 9.', p => p.a === 0 && p.b === 3, { a: 0, b: 3 }, 'A triangle 3 wide and 6 high: area 9, which is 3².'], ['Left wall at 1. Make the area 8.', p => p.a === 1 && p.b === 3, { a: 1, b: 3 }, '9 minus 1 is 8.'], ['Make an area of 7 with whole numbers.', p => p.a === 3 && p.b === 4, { a: 3, b: 4 }, '16 minus 9 is 7.']], { gr: (p, x) => Math.abs(x - p.a) < Math.abs(x - p.b) ? 'a' : 'b', m: (p, x, y, h) => { p[h] = clamp(x, 0, 4); } }),
  Q('The area up to $b$ was $b^2$. How does $b^2$ connect to $y=2x$?', ['Its derivative is $2x$', 'Its double is $2x$', 'It does not'], 'Integration undoes differentiation.'),
  RULE,
  Z(0, 'Integral of a power', 2),
  M('Match each integral.', [['$\\int\\cos x\\,dx$', '$\\sin x$'], ['$\\int\\sin x\\,dx$', '$-\\cos x$'], ['$\\int\\frac1x\\,dx$', '$\\log|x|$'], ['$\\int e^x\\,dx$', '$e^x$'], ['$\\int\\sec^2x\\,dx$', '$\\tan x$']], 'Add $+C$ when there are no limits.'),
  Z(0, 'Area with limits', 2),
  F('$\\int e^{3x}dx=\\frac{e^{3x}}{@1}$, $\\ \\int\\cos2x\\,dx=\\frac{\\sin2x}{@2}$, $\\ \\int\\frac{dx}{1+x^2}=@3$', ['3', '2', '\\tan^{-1}x'], ['e', '\\log(1+x^2)', '1'], 'Divide by the number inside. Check by differentiating.')]);

stop('matm', 'Matrices', 'Row walks across, column walks down. Multiply and add.', 'Entry (row $i$, column $j$) of $AB$ is row $i$ of $A$ times column $j$ of $B$. $\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix}=ad-bc$.', [
  B('Pick a row of A and a column of B.', [['i', 'Row of A', 1, 2, 1, 1], ['j', 'Column of B', 1, 2, 1, 1]], [0, 1, 0, 1], (g, p) => {
    const A = [[1, 2], [3, 4]], Bm = [[2, 0], [1, 5]], i = p.i - 1, j = p.j - 1, v = A[i][0] * Bm[0][j] + A[i][1] * Bm[1][j]; D.mat(g, A, 0.2, 0.36, 0.1, { hl: r => r === i ? K.p : 0 }); D.mat(g, Bm, 0.5, 0.36, 0.1, { hl: (r, c) => c === j ? K.t : 0 }); g.put('=', g.w * 0.65, g.h * 0.36, { z: 2 }); D.mat(g, [0, 1].map(r => [0, 1].map(c => r === i && c === j ? v : '')), 0.82, 0.36, 0.1, { hl: (r, c) => r === i && c === j ? K.Y : 0 }); g.put('A', g.w * 0.2, g.h * 0.1, { z: 1.5, pop: 1 }); g.put('B', g.w * 0.5, g.h * 0.1, { z: 1.5, pop: 1 }); g.put('AB', g.w * 0.82, g.h * 0.1, { z: 1.5, pop: 1 });
    D.big(g, `${A[i][0]}×${Bm[0][j]} + ${A[i][1]}×${Bm[1][j]} = ${v}`, 0.8, 2.2);
  }, p => [['Cell', `row ${p.i}, column ${p.j}`]], [
    ['Light up the cell made by row 2 and column 1.', p => p.i === 2 && p.j === 1, { i: 2, j: 1 }, '3 times 2, plus 4 times 1, is 10.'], ['Find the cell that is 20.', p => p.i === 2 && p.j === 2, { i: 2, j: 2 }, '3 times 0, plus 4 times 5.'], ['Find the cell that is 4.', p => p.i === 1 && p.j === 1, { i: 1, j: 1 }, '1 times 2, plus 2 times 1.']]),
  Q('Can a $2\\times3$ matrix multiply a $3\\times4$ matrix?', ['Yes, and the answer is $2\\times4$', 'Yes, and the answer is $3\\times3$', 'No'], 'The two inside numbers must match. The outside ones give the size.'),
  RULE,
  Z(0, 'Row times column', 2), Z(0, 'Two by two determinant', 3),
  F('$\\begin{bmatrix}1&2\\\\3&4\\end{bmatrix}^T=\\begin{bmatrix}1&@1\\\\@2&4\\end{bmatrix}$ and $I=\\begin{bmatrix}@3&@4\\\\0&1\\end{bmatrix}$', ['3', '2', '1', '0'], ['4', '5'], 'Transpose: rows become columns. $I$ works like the number 1.')]);

stop('vec', 'Vectors', 'A vector is an arrow. Dot product zero means a right angle.', '$\\vec a=x\\hat i+y\\hat j+z\\hat k$ has length $|\\vec a|=\\sqrt{x^2+y^2+z^2}$. $\\vec a\\cdot\\vec b=x_1x_2+y_1y_2+z_1z_2=|\\vec a||\\vec b|\\cos\\theta$.', [
  B('Drag the tip of the pink arrow. The blue arrow stays at 3i + j.', [['x', 'i part', -5, 5, 1, 2], ['y', 'j part', -5, 5, 1, 2]], [-6, 6, -5.6, 5.6, { eq: 1 }], (g, p) => {
    D.ax(g, { xl: 'i', yl: 'j' }); g.poly([[0, 0], [p.x, 0], [p.x, p.y]], { fill: K.Y, a: 0.45, w: 2.5 }); g.arrow(0, 0, 3, 1, K.I, 8); g.arrow(0, 0, p.x, p.y, K.P, 8); const d = 3 * p.x + p.y; if (!d && (p.x || p.y)) { const u = Math.hypot(p.x, p.y), a = [p.x / u * 0.6, p.y / u * 0.6], b = [3 / 10 ** 0.5 * 0.6, 1 / 10 ** 0.5 * 0.6]; g.poly([a, [a[0] + b[0], a[1] + b[1]], b], { close: false, w: 4 }); } g.text(`${D.n(p.x)}i ${p.y < 0 ? '−' : '+'} ${Math.abs(p.y)}j`, p.x, p.y, { dy: p.y >= 0 ? 1.1 : -1.1, z: 1.4, c: '#B3124F' });
  }, p => [['Length', `√${p.x ** 2 + p.y ** 2} = ${D.n(Math.hypot(p.x, p.y))}`], ['Dot with blue', D.n(3 * p.x + p.y)]], [
    ['Make the pink arrow exactly 5 long.', p => p.x ** 2 + p.y ** 2 === 25, { x: 3, y: 4 }, 'Pythagoras: 9 + 16 = 25.'], ['Make the dot product 0, but not with a zero arrow.', p => 3 * p.x + p.y === 0 && p.x !== 0, { x: -1, y: 3 }, 'Look at the corner: a right angle.'], ['Make the dot product less than −8.', p => 3 * p.x + p.y < -8, { x: -3, y: -2 }, 'The arrows point away from each other, so it is minus.']], { m: (p, x, y) => { p.x = clamp(Math.round(x), -5, 5); p.y = clamp(Math.round(y), -5, 5); } }),
  Q('$\\hat i\\cdot\\hat j=$', ['$0$', '$1$', '$\\hat k$', '$-1$'], '$\\hat i$ and $\\hat j$ are at a right angle.'),
  RULE,
  Z(0, 'Dot product', 2), Z(0, 'Length of a vector', 2),
  F('From $A(1,2,3)$ to $B(4,2,7)$: $\\ \\overrightarrow{AB}=@1\\hat i+@2\\hat j+@3\\hat k$', ['3', '0', '4'], ['5', '10', '-3'], 'End minus start.'),
  Q('A unit vector along $2\\hat i+\\hat j+2\\hat k$ is', ['$\\frac{2\\hat i+\\hat j+2\\hat k}{3}$', '$\\frac{2\\hat i+\\hat j+2\\hat k}{5}$', '$\\frac{2\\hat i+\\hat j+2\\hat k}{9}$'], 'Divide by the length. The length is $\\sqrt{4+1+4}=3$.')]);
})();
