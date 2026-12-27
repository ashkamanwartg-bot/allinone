/* Centum ride: chapters 4 to 6 (inverse trigonometry, conics, vectors) */
(() => {
'use strict';
const { sec, stop, B, Q, N, F, M, S, O, X, Z, P, W, RULE, D, near, pi, clamp, dot, cr, C: K } = RK, deg = pi / 180;
const dg = v => D.n(v) + '°';

/* ==================== 4 ==================== */
sec(4, 'Inverse trigonometry', '');
stop('undo', 'Undoing sine', 'sin⁻¹ always answers between −90° and 90°.', '$\\sin^{-1}x$ asks: which angle between $-\\frac\\pi2$ and $\\frac\\pi2$ has sine $x$? So $\\sin^{-1}(\\sin\\theta)=\\theta$ only when $\\theta$ is already in that window.', [
  B('Move the angle. The button sin⁻¹ sends back only an angle from the yellow window.', [['x', 'Angle θ', -270, 270, 15, 45, dg]], [-285, 285, -1.7, 1.7], (g, p) => {
    const s = Math.sin(p.x * deg), b = Math.round(Math.asin(clamp(s, -1, 1)) / deg); g.poly([[-90, -1.7], [90, -1.7], [90, 1.7], [-90, 1.7]], { fill: K.y, a: 0.75, c: null }); D.ax(g, { grid: 90, gridy: 1, xl: 'θ', yl: 'sin', xt: [[-180, '−180°'], [-90, '−90°'], [90, '90°'], [180, '180°']] }); g.plot(x => Math.sin(x * deg), -285, 285, K.I, { w: 7 }); g.line(p.x, s, b, s, K.O, 6, 1); g.line(b, s, b, 0, K.T, 6); g.dot(b, 0, K.T, 14); g.dot(p.x, s, K.P, 14); D.tag(g, `sin⁻¹(sin ${dg(p.x)}) = ${dg(b)}`, 0.5, 0.94, b === p.x ? K.Y : K.p, 1.4);
  }, p => [['θ', dg(p.x)], ['sin θ', D.n(Math.sin(p.x * deg))]], [
    ['Stay outside the yellow window but get the answer 30°.', p => Math.abs(p.x) > 90 && near(Math.sin(p.x * deg), 0.5, 1e-9), { x: 150 }, 'sin 150° = ½, but the button answers 30°.'], ['Get the answer −60° from outside the window.', p => Math.abs(p.x) > 90 && near(Math.sin(p.x * deg), -Math.sqrt(3) / 2, 1e-9), { x: 240 }, 'Same height, different angle.'], ['Find an angle that comes back unchanged and has sine −½.', p => p.x === -30, { x: -30 }, 'Inside the window it comes back unchanged.']], { m: (p, x) => { p.x = clamp(x, -270, 270); } }),
  Q('$\\sin^{-1}\\left(\\sin\\frac{2\\pi}{3}\\right)=$', ['$\\frac\\pi3$', '$\\frac{2\\pi}{3}$', '$-\\frac\\pi3$', '$\\frac\\pi6$'], '$120^\\circ$ is outside the window. $60^\\circ$ has the same sine.'),
  RULE,
  Z(4, 'Undo with care', 3), P('4.1'),
  F('$5$ radians is outside the window. $\\sin5=\\sin(5-@1)$, so $\\sin^{-1}[\\sin5]=@2$', ['2\\pi', '5-2\\pi'], ['\\pi', '5', '5-\\pi'], 'Turn by full circles until you are inside.'),
  W('sin5')]);

stop('win', 'Three windows', 'sin and tan look right. cos looks up.', '$\\sin^{-1}$: $\\left[-\\frac\\pi2,\\frac\\pi2\\right]$. $\\ \\cos^{-1}$: $[0,\\pi]$. $\\ \\tan^{-1}$: $\\left(-\\frac\\pi2,\\frac\\pi2\\right)$. A minus inside: $\\sin^{-1}(-x)=-\\sin^{-1}x$, but $\\cos^{-1}(-x)=\\pi-\\cos^{-1}x$.', [
  B('Choose a button, then an angle inside its yellow arc.', [['f', 'Button', 0, 2, 1, 0, v => ['sin⁻¹', 'cos⁻¹', 'tan⁻¹'][v]], ['t', 'Angle', -180, 180, 15, 30, dg]], [-1.6, 1.6, -1.35, 1.35, { eq: 1 }], (g, p) => {
    const w = p.f === 1 ? [0, pi] : [-pi / 2, pi / 2], t = p.t * deg, x = Math.cos(t), y = Math.sin(t), ok = t >= w[0] - 1e-9 && t <= w[1] + 1e-9 && !(p.f === 2 && Math.abs(p.t) === 90); D.ax(g, { grid: 0.5, xl: '', yl: '' }); g.circ(0, 0, 1, { w: 4, c: '#9AA0C4' }); D.arc(g, 0, 0, 1, w[0], w[1], K.K, 18); D.arc(g, 0, 0, 1, w[0], w[1], K.Y, 13); g.line(0, 0, x, y, ok ? K.I : K.P, 7); if (p.f === 1) g.line(0, 0, x, 0, K.T, 9); else if (p.f === 0) g.line(x, 0, x, y, K.T, 9); g.dot(x, y, ok ? K.I : K.P, 14);
    const v = p.f === 0 ? y : p.f === 1 ? x : y / x; D.tag(g, ok ? `${['sin⁻¹', 'cos⁻¹', 'tan⁻¹'][p.f]}(${D.n(v)}) = ${dg(p.t)}` : 'Outside the yellow arc', 0.2, 0.07, ok ? K.Y : K.p, 1.3);
  }, p => { const t = p.t * deg; return [['Value', p.f === 0 ? D.n(Math.sin(t)) : p.f === 1 ? D.n(Math.cos(t)) : Math.abs(p.t) === 90 ? 'none' : D.n(Math.tan(t))]]; }, [
    ['Show sin⁻¹(−½).', p => p.f === 0 && p.t === -30, { f: 0, t: -30 }, 'The sine window reaches down, so the answer is −30°.'], ['Show cos⁻¹(−½).', p => p.f === 1 && p.t === 120, { f: 1, t: 120 }, 'The cosine window goes over the top, so the answer is 120°.'], ['Show tan⁻¹(−1).', p => p.f === 2 && p.t === -45, { f: 2, t: -45 }, 'Like sine, tan answers with a minus angle.']], { m: (p, x, y) => { p.t = clamp(Math.round(Math.atan2(y, x) / deg / 15) * 15, -180, 180); } }),
  Q('$\\cos^{-1}\\left(-\\frac{\\sqrt3}{2}\\right)=$', ['$\\frac{5\\pi}{6}$', '$-\\frac\\pi6$', '$\\frac\\pi6$', '$-\\frac{5\\pi}{6}$'], '$\\pi-\\frac\\pi6$. The cos button never gives a minus angle.'),
  RULE,
  Z(4, 'Principal value', 3),
  M('Match each function with its range.', [['$\\sin^{-1}x$', '$\\left[-\\frac\\pi2,\\frac\\pi2\\right]$'], ['$\\cos^{-1}x$', '$[0,\\pi]$'], ['$\\tan^{-1}x$', '$\\left(-\\frac\\pi2,\\frac\\pi2\\right)$'], ['$\\cot^{-1}x$', '$(0,\\pi)$']]),
  Z(4, 'Amplitude and period', 1), W('atanr3')]);

stop('dom', 'Which numbers may go in?', 'The inside must stay between −1 and 1.', 'For $\\sin^{-1}(\\ldots)$ and $\\cos^{-1}(\\ldots)$ write $-1\\le\\ldots\\le1$ and solve for $x$. $\\tan^{-1}$ accepts every number.', [
  B('The gate sin⁻¹ lets a number in only if it lies between −1 and 1. Inside is 2x − 3.', [['x', 'x', -1, 4, 0.25, 0]], [-6, 6, 0, 6], (g, p) => {
    const v = 2 * p.x - 3, ok = v >= -1 && v <= 1; g.poly([[-1, 0.7], [1, 0.7], [1, 2.4], [-1, 2.4]], { fill: K.y, w: 4 }); g.line(-6, 1.4, 6, 1.4, K.K, 4); for (let i = -5; i <= 5; i++) { g.line(i, 1.25, i, 1.55, K.K, 3); g.text(D.n(i), i, 1.4, { dy: -1.2, z: 1 }); } g.dot(clamp(v, -5.8, 5.8), 1.4, ok ? K.T : K.P, 17); g.text(`2×${D.n(p.x)} − 3 = ${D.n(v)}`, 0, 4.3, { z: 2.2, c: '#2B1FC4' }); D.tag(g, ok ? 'The gate opens' : 'The gate stays shut', 0.5, 0.52, ok ? K.t : K.p, 1.4);
  }, p => [['x', D.n(p.x)], ['Inside', D.n(2 * p.x - 3)]], [
    ['Find the smallest x that gets in.', p => p.x === 1, { x: 1 }, '2x − 3 = −1 gives x = 1.'], ['Find the biggest x that gets in.', p => p.x === 2, { x: 2 }, '2x − 3 = 1 gives x = 2. The domain is [1, 2].']], { m: (p, x) => { p.x = clamp((x + 3) / 2, -1, 4); } }),
  Q('To find the domain of $\\sin^{-1}(3x+1)$, start with', ['$-1\\le3x+1\\le1$', '$3x+1\\ge0$', '$-1\\le x\\le1$', '$3x+1=0$'], 'Trap the inside, not $x$.'),
  RULE,
  O('Find the domain of $\\sin^{-1}(2-3x^2)$. Tap in order.', ['$-1\\le2-3x^2\\le1$', '$-3\\le-3x^2\\le-1$', '$\\frac13\\le x^2\\le1$', '$\\frac{1}{\\sqrt3}\\le|x|\\le1$'], 'Dividing by a minus number turns the signs round.'),
  Z(4, 'Domain', 2), P('4.8'), P('4.11'), W('domcos')]);

stop('tri', 'Draw the triangle', 'Turn the inverse into a triangle, then read off what you need.', '$\\sin^{-1}\\frac35$ is an angle with opposite 3 and hypotenuse 5. The third side is 4, so $\\cos$ of it is $\\frac45$ and $\\tan$ is $\\frac34$.', [
  B('Change the two short sides of the triangle.', [['a', 'Across', 1, 12, 1, 9], ['b', 'Up', 1, 12, 1, 4]], [-1.5, 14, -1.6, 12.6, { eq: 1 }], (g, p) => {
    const h = Math.hypot(p.a, p.b); g.poly([[0, 0], [p.a, 0], [p.a, p.b]], { fill: K.y, w: 6 }); D.sq(g, p.a, 0, 0.7, -1, 1); D.arc(g, 0, 0, Math.min(2, p.a * 0.5), 0, Math.atan2(p.b, p.a), K.O, 6); g.text(String(p.a), p.a / 2, 0, { dy: -1, z: 1.6, c: '#0B6B60' }); g.text(String(p.b), p.a, p.b / 2, { dx: 1.1, z: 1.6, c: '#B3124F' }); g.text(Number.isInteger(h) ? String(h) : '√' + (p.a ** 2 + p.b ** 2), p.a / 2, p.b / 2, { dx: -1.2, dy: 1, z: 1.6, c: '#2B1FC4' }); g.dot(p.a, p.b, K.P, 12);
  }, p => { const h = Math.hypot(p.a, p.b), f = (x) => Number.isInteger(h) ? `${x}/${h}` : D.n(x / h); return [['sin', f(p.b)], ['cos', f(p.a)], ['tan', `${p.b}/${p.a}`]]; }, [
    ['Draw the angle tan⁻¹(3/4) with whole sides.', p => p.b * 4 === p.a * 3, { a: 4, b: 3 }, 'So sin(tan⁻¹ ¾) = 3/5.'], ['Draw sin⁻¹(5/13).', p => p.b === 5 && p.a === 12, { a: 12, b: 5 }, 'So cos(sin⁻¹ 5/13) = 12/13.'], ['Draw tan⁻¹(1).', p => p.a === p.b, { a: 7, b: 7 }, 'Equal sides: 45°.']], { m: (p, x, y) => { p.a = clamp(Math.round(x), 1, 12); p.b = clamp(Math.round(y), 1, 12); } }),
  Q('$\\sin\\left(\\cos^{-1}\\frac45\\right)=$', ['$\\frac35$', '$\\frac45$', '$\\frac34$', '$\\frac54$'], 'Sides 3, 4, 5.'),
  RULE,
  Z(4, 'Draw the triangle', 3),
  F('$\\sin(\\tan^{-1}x)$: opposite $x$, adjacent $1$, hypotenuse $@1$. Answer: $\\frac{@2}{\\sqrt{1+x^2}}$', ['\\sqrt{1+x^2}', 'x'], ['1', '\\sqrt{1-x^2}'], 'Works with letters too.'),
  P('4.20'), P('4.9'), W('cotsec')]);

stop('co', 'Partners that make 90°', 'The two sharp angles of a right triangle always share 90°.', '$\\sin^{-1}x+\\cos^{-1}x=\\frac\\pi2$, $\\ \\tan^{-1}x+\\cot^{-1}x=\\frac\\pi2$, $\\ \\sec^{-1}x+\\text{cosec}^{-1}x=\\frac\\pi2$.', [
  B('The bar is cut into sin⁻¹x and cos⁻¹x. Slide the cut.', [['a', 'sin⁻¹x', -90, 90, 5, 20, dg]], [-100, 190, 0, 5], (g, p) => {
    const x = Math.sin(p.a * deg); g.line(0, 0.7, 0, 4.2, K.K, 3, 1); g.line(90, 0.7, 90, 4.2, K.K, 3, 1); g.text('0°', 0, 0.7, { dy: -0.8, z: 1.1 }); g.text('90°', 90, 0.7, { dy: -0.8, z: 1.1 }); const bar = (a, b, y, c, s) => { if (a === b) return; g.poly([[a, y], [b, y], [b, y + 1], [a, y + 1]], { fill: c, w: 4 }); g.text(s, (a + b) / 2, y + 0.5, { z: 1.25 }); }; bar(Math.min(0, p.a), Math.max(0, p.a), 2.4, K.T, `sin⁻¹x = ${dg(p.a)}`); bar(p.a, 90, 1.15, K.P, `cos⁻¹x = ${dg(90 - p.a)}`); D.big(g, `x = ${D.n(x)}    ${dg(p.a)} + ${dg(90 - p.a)} = 90°`, 0.12, 1.7);
  }, p => [['x', D.n(Math.sin(p.a * deg))]], [
    ['Make both parts equal.', p => p.a === 45, { a: 45 }, 'Both are 45° when x = 1/√2.'], ['Make sin⁻¹x = −30°. Look at the partner.', p => p.a === -30, { a: -30 }, 'cos⁻¹x is 120°. Still 90° together.'], ['Make cos⁻¹x = 0.', p => p.a === 90, { a: 90 }, 'x = 1. The sine part takes everything.']], { m: (p, x) => { p.a = clamp(x, -90, 90); } }),
  Q('If $\\cot^{-1}x=\\frac{2\\pi}{5}$, then $\\tan^{-1}x=$', ['$\\frac{\\pi}{10}$', '$\\frac{3\\pi}{5}$', '$\\frac{2\\pi}{5}$', '$\\frac\\pi5$'], '$\\frac\\pi2-\\frac{2\\pi}{5}$.'),
  RULE,
  Z(4, 'Sum to a right angle', 2), Z(4, 'Swap sine for cosine', 2), P('4.2'), P('4.7'),
  O('Solve $\\sin^{-1}x-\\cos^{-1}x=\\frac\\pi6$. Tap in order.', ['$\\cos^{-1}x=\\frac\\pi2-\\sin^{-1}x$', '$2\\sin^{-1}x-\\frac\\pi2=\\frac\\pi6$', '$\\sin^{-1}x=\\frac\\pi3$', '$x=\\frac{\\sqrt3}{2}$']),
  P('4.6')]);

stop('atsum', 'Add two inverse tangents', 'Sum on top. One minus product below.', '$\\tan^{-1}x+\\tan^{-1}y=\\tan^{-1}\\frac{x+y}{1-xy}$ when $xy<1$. And $2\\tan^{-1}x=\\tan^{-1}\\frac{2x}{1-x^2}$ for $|x|<1$.', [
  B('Two ramps are stacked: slope 1/p, then slope 1/q on top of it.', [['p', 'p', 1, 8, 1, 4], ['q', 'q', 1, 8, 1, 4]], [-0.3, 1.5, -0.12, 1.12, { eq: 1 }], (g, p) => {
    const a = Math.atan(1 / p.p), b = Math.atan(1 / p.q), L = 1.35; g.line(0, 0, 1.45, 0, K.K, 5); g.poly([[0, 0], [L, 0], [L * Math.cos(a), L * Math.sin(a)]], { fill: K.T, a: 0.6, w: 4 }); g.poly([[0, 0], [L * Math.cos(a), L * Math.sin(a)], [L * Math.cos(a + b), L * Math.sin(a + b)]], { fill: K.P, a: 0.6, w: 4 }); g.line(0, 0, 1.1, 1.1, K.K, 3, 1); g.text('45°', 1.05, 1.05, { dx: -1.4, z: 1.2 }); g.text(`tan⁻¹(1/${p.p})`, 0.9 * Math.cos(a / 2), 0.9 * Math.sin(a / 2), { z: 1.15 }); g.text(`tan⁻¹(1/${p.q})`, 0.9 * Math.cos(a + b / 2), 0.9 * Math.sin(a + b / 2), { z: 1.15 }); D.tag(g, `total = ${D.n(Math.round((a + b) / deg * 10) / 10)}°`, 0.16, 0.08, near(a + b, pi / 4) ? K.Y : '#fff', 1.4);
  }, p => [['(x + y) ÷ (1 − xy)', p.p * p.q === 1 ? 'no value' : `${p.p + p.q}/${p.p * p.q - 1}`]], [
    ['Use p = 2 and find q so that the total is exactly 45°.', p => p.p === 2 && p.q === 3, { p: 2, q: 3 }, '(2 + 3) / (6 − 1) = 1, and tan 45° = 1.'], ['Make a total of 90°.', p => p.p === 1 && p.q === 1, { p: 1, q: 1 }, '1 − xy = 0, so there is no tan. That is 90°.']]),
  Q('$\\tan^{-1}\\frac12+\\tan^{-1}\\frac13=$', ['$\\frac\\pi4$', '$\\tan^{-1}\\frac56$', '$\\frac\\pi2$', '$\\tan^{-1}\\frac25$'], 'Never just add the fractions.'),
  RULE,
  F('$\\tan^{-1}\\frac14+\\tan^{-1}\\frac29=\\tan^{-1}\\frac{\\frac14+\\frac29}{1-\\frac14\\cdot\\frac29}=\\tan^{-1}\\frac{17/36}{@1/36}=\\tan^{-1}@2$', ['34', '\\frac12'], ['38', '2', '\\frac14'], 'The 36 cancels.'),
  Z(4, 'Add two inverse tangents', 2), Z(4, 'Angle sum with triangles', 1), Z(4, 'Double angle', 1), P('4.10'), W('atan211'), W('solveatan')]);

/* ==================== 5 ==================== */
sec(5, 'Conics', '');
stop('circ', 'The circle', 'Halve and change the sign for the centre. Then find r.', '$(x-h)^2+(y-k)^2=r^2$. From $x^2+y^2+2gx+2fy+c=0$: centre $(-g,-f)$, radius $\\sqrt{g^2+f^2-c}$.', [
  B('Drag the centre. Use the slider for the radius.', [['h', 'Centre x', -4, 4, 1, 0], ['k', 'Centre y', -3, 3, 1, 1], ['r', 'Radius', 1, 5, 1, 2]], [-8, 8, -6, 6, { eq: 1 }], (g, p) => {
    D.ax(g, { xt: [-4, 4], yt: [-4, 4] }); g.circ(p.h, p.k, p.r, { fill: K.t, a: 0.55, w: 7, c: K.I }); g.line(p.h, p.k, p.h + p.r, p.k, K.O, 6); g.dot(p.h, p.k, K.P, 13); g.dot(0, 0, '#fff', 8); const t = (v, s) => v ? ` ${v < 0 ? '−' : '+'} ${Math.abs(v)}${s}` : ''; D.big(g, `x² + y²${t(-2 * p.h, 'x')}${t(-2 * p.k, 'y')}${t(p.h ** 2 + p.k ** 2 - p.r ** 2, '')} = 0`, 0.94, 1.7);
  }, p => [['Centre', `(${D.n(p.h)}, ${D.n(p.k)})`], ['Radius', String(p.r)]], [
    ['Centre (2, −1) and radius 3.', p => p.h === 2 && p.k === -1 && p.r === 3, { h: 2, k: -1, r: 3 }, 'In the equation the numbers are −4x and +2y: doubled, with the sign changed.'], ['Make the circle pass exactly through the origin.', p => p.h ** 2 + p.k ** 2 === p.r ** 2, { h: 4, k: 3, r: 5 }, 'Now the last number is gone. Put (0, 0) in: 0 = 0.'], ['Make it touch the x-axis, with centre 3 up.', p => p.k === 3 && p.r === 3, { h: 1, k: 3, r: 3 }, 'Touching the x-axis means radius = height of the centre.']], { m: (p, x, y) => { p.h = clamp(Math.round(x), -4, 4); p.k = clamp(Math.round(y), -3, 3); } }),
  Q('The centre of $x^2+y^2+6x-4y+4=0$ is', ['$(-3,2)$', '$(3,-2)$', '$(6,-4)$', '$(-6,4)$'], 'Half of 6 is 3, change the sign.'),
  RULE,
  F('$x^2+y^2+6x-4y+4=0$: $\\ r=\\sqrt{@1+@2-4}=@3$', ['9', '4', '3'], ['36', '16', '6']),
  Z(5, 'Centre and radius', 2), Z(5, 'Inside, on or outside?', 1), P('5.5'), P('5.9'), W('circ5')]);

stop('tang', 'A line that just touches', 'Distance from the centre to the line = radius.', '$y=mx+c$ touches $x^2+y^2=a^2$ when $c^2=a^2(1+m^2)$. Parabola $y^2=4ax$: $c=\\frac am$. Ellipse: $c^2=a^2m^2+b^2$. Hyperbola: $c^2=a^2m^2-b^2$.', [
  B('The circle has radius 4. Move the line y = mx + c.', [['m', 'm', -1.5, 1.5, 0.25, 0], ['c', 'c', -7, 7, 0.5, 1]], [-9, 9, -7, 7, { eq: 1 }], (g, p) => {
    const d = Math.abs(p.c) / Math.hypot(1, p.m), t = near(p.c ** 2, 16 * (1 + p.m ** 2), 0.02); D.ax(g, { xt: [-4, 4] }); g.circ(0, 0, 4, { w: 7, c: K.I, fill: K.i, a: 0.4 }); g.plot(x => p.m * x + p.c, -10, 10, t ? K.T : K.P, { w: 7 }); const fx = -p.m * p.c / (1 + p.m ** 2), fy = p.c / (1 + p.m ** 2); g.line(0, 0, fx, fy, K.O, 6); g.dot(fx, fy, t ? K.Y : '#fff', 12); g.dot(0, 0, K.K, 6); D.tag(g, t ? 'It touches!' : d < 4 ? 'It cuts in two places' : 'It misses', 0.5, 0.94, t ? K.Y : '#fff', 1.4);
  }, p => [['c²', D.n(p.c ** 2)], ['16(1 + m²)', D.n(16 * (1 + p.m ** 2))]], [
    ['Make a flat line touch the circle.', p => p.m === 0 && Math.abs(p.c) === 4, { m: 0, c: 4 }, 'c² = 16.'], ['Set m = 0.75 and touch it again.', p => p.m === 0.75 && Math.abs(p.c) === 5, { m: 0.75, c: 5 }, 'c² = 25 and 16(1 + 9/16) = 25. Equal.'], ['Make the line miss the circle completely.', p => p.c ** 2 > 16 * (1 + p.m ** 2) + 0.1, { m: 0.5, c: 7 }, 'c² is too big, so the line is too far away.']], { m: (p, x, y) => { if (Math.abs(x) < 2) p.c = clamp(y, -7, 7); else p.m = clamp((y - p.c) / x, -1.5, 1.5); } }),
  Q('$y=mx+c$ touches $x^2+y^2=9$ and $m=0$. Then $c=$', ['$\\pm3$', '$\\pm9$', '$0$', '$3$ only'], 'A flat line can touch at the top or at the bottom.'),
  RULE,
  Z(5, 'Tangent to a circle', 2), Z(5, 'Tangent to an ellipse', 1),
  M('Match the touching condition for $y=mx+c$.', [['$x^2+y^2=a^2$', '$c^2=a^2(1+m^2)$'], ['$y^2=4ax$', '$c=\\frac am$'], ['$\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$', '$c^2=a^2m^2+b^2$'], ['$\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1$', '$c^2=a^2m^2-b^2$']]),
  P('5.24'), W('tan4x'), W('tanell')]);

stop('para', 'The parabola', 'Same distance to the focus and to the directrix.', '$y^2=4ax$ opens right: focus $(a,0)$, directrix $x=-a$, latus rectum $4a$. $y^2=-4ax$ opens left, $x^2=4ay$ up, $x^2=-4ay$ down.', [
  B('Drag the pink point along the curve. Slide a to move the focus.', [['a', 'a', 0.5, 3, 0.5, 1], ['t', 'Point height', -6, 6, 0.5, 3]], [-4, 11, -6.6, 6.6, { eq: 1 }], (g, p) => {
    const x = p.t * p.t / 4 / p.a; D.ax(g); g.plot(v => Math.sqrt(4 * p.a * Math.max(0, v)), 0, 12, K.I, { w: 7, n: 400 }); g.plot(v => -Math.sqrt(4 * p.a * Math.max(0, v)), 0, 12, K.I, { w: 7, n: 400 }); g.line(-p.a, -6.6, -p.a, 6.6, K.T, 7); g.line(p.a, -2 * p.a, p.a, 2 * p.a, K.O, 4, 1); if (x < 11.5) { g.line(-p.a, p.t, x, p.t, K.T, 6); g.line(x, p.t, p.a, 0, K.P, 6); g.dot(x, p.t, '#fff', 13); } g.dot(p.a, 0, K.Y, 14); g.text('focus', p.a, 0, { dy: -1.3, z: 1.15 }); D.big(g, `y² = ${D.n(4 * p.a)}x`, 0.07, 2, '#2B1FC4', 0.7);
  }, p => { const x = p.t * p.t / 4 / p.a; return [['To focus', D.n(x + p.a)], ['To directrix', D.n(x + p.a)], ['Latus rectum', D.n(4 * p.a)]]; }, [
    ['Put the focus at (2, 0).', p => p.a === 2, { a: 2, t: 4 }, 'So 4a = 8 and the equation is y² = 8x.'], ['Make the latus rectum 6 long.', p => p.a === 1.5, { a: 1.5, t: 3 }, 'The orange line through the focus is 4a long.'], ['Make y² = 4x and find a point 5 away from the focus.', p => p.a === 1 && Math.abs(p.t) === 4, { a: 1, t: 4 }, 'At (4, 4): 4 + 1 = 5 to the directrix, and 5 to the focus.']], { m: (p, x, y) => { p.t = clamp(y, -6, 6); } }),
  Q('$x^2=-12y$ opens', ['down', 'up', 'left', 'right'], 'The letter with power 1 gives the axis, the minus gives the direction.'),
  RULE,
  M('Match equation and focus.', [['$y^2=8x$', '$(2,0)$'], ['$y^2=-8x$', '$(-2,0)$'], ['$x^2=8y$', '$(0,2)$'], ['$x^2=-8y$', '$(0,-2)$']]),
  Z(5, 'Focus of a parabola', 2), P('5.12'), P('5.21'), W('parvertex')]);

stop('shift', 'Move the parabola', 'Complete the square first. Then read the vertex.', '$(y-k)^2=4a(x-h)$ has vertex $(h,k)$. Everything else is measured from the vertex.', [
  B('Match the moving parabola to each description.', [['h', 'Vertex x', -4, 4, 1, 0], ['k', 'Vertex y', -3, 3, 1, 0], ['a', 'a', -2, 2, 1, 1]], [-9, 9, -6.6, 6.6, { eq: 1 }], (g, p) => {
    D.ax(g, { xt: [-4, 4], yt: [-4, 4] }); if (p.a) { const L = []; for (let y = -7; y <= 13; y += 0.2) L.push([(y - 3) ** 2 / 4 / p.a + p.h, y - 3 + p.k]); g.poly(L, { close: false, c: K.K, w: 11 }); g.poly(L, { close: false, c: K.I, w: 7 }); g.line(p.h - p.a, -6.6, p.h - p.a, 6.6, K.T, 5, 1); g.dot(p.h + p.a, p.k, K.Y, 13); } g.dot(p.h, p.k, K.P, 13); const f = (v, s) => v ? `(${s} ${v > 0 ? '−' : '+'} ${Math.abs(v)})` : s; D.tag(g, `${f(p.k, 'y')}² = ${D.n(4 * p.a)}${f(p.h, 'x')}`, 0.5, 0.94, '#fff', 1.6);
  }, p => [['Vertex', `(${D.n(p.h)}, ${D.n(p.k)})`], ['Focus', `(${D.n(p.h + p.a)}, ${D.n(p.k)})`], ['Directrix', `x = ${D.n(p.h - p.a)}`]], [
    ['Vertex (2, 1), open to the left, a = 2 in size.', p => p.h === 2 && p.k === 1 && p.a === -2, { h: 2, k: 1, a: -2 }, '(y − 1)² = −8(x − 2).'], ['Focus at (0, −2) and directrix x = −2.', p => p.k === -2 && p.h === -1 && p.a === 1, { h: -1, k: -2, a: 1 }, 'The vertex sits halfway between focus and directrix.']], { m: (p, x, y) => { p.h = clamp(Math.round(x), -4, 4); p.k = clamp(Math.round(y), -3, 3); } }),
  Q('In $y^2-4y-8x+12=0$, which terms go together first?', ['$y^2-4y$', '$y^2-8x$', '$-4y+12$'], 'Square of $y$ and the $y$ term make a complete square.'),
  RULE,
  O('Find the vertex of $y^2-4y-8x+12=0$.', ['$y^2-4y=8x-12$', '$y^2-4y+4=8x-12+4$', '$(y-2)^2=8x-8$', '$(y-2)^2=8(x-1)$', 'Vertex $(1,2)$, $a=2$'], 'Focus is $(3,2)$ and the directrix is $x=-1$.'),
  F('$x^2-2x+8y+17=0$: $\\ (x-@1)^2=-8(y+@2)$', ['1', '2'], ['8', '16'], 'Vertex $(1,-2)$. It opens down.'),
  Q('$(x+1)^2=4(y-3)$ has vertex', ['$(-1,3)$', '$(1,-3)$', '$(3,-1)$', '$(-1,-3)$'], 'What makes each bracket 0?'),
  W('parfocus'), W('tnpar')]);

stop('elli', 'The ellipse', 'Two pins and a string. The two strings always add to 2a.', '$\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$ with $a>b$: $c^2=a^2-b^2$, $e=\\frac ca<1$, foci $(\\pm c,0)$, latus rectum $\\frac{2b^2}{a}$.', [
  B('Pull the ellipse with a and b. Yellow dots are the pins (foci).', [['a', 'a (half the width)', 3, 6, 1, 5], ['b', 'b (half the height)', 1, 6, 1, 3], ['t', 'Pencil', 0, 355, 5, 60, dg]], [-7.4, 7.4, -6.3, 6.3, { eq: 1 }], (g, p) => {
    const c = Math.sqrt(Math.abs(p.a ** 2 - p.b ** 2)), v = p.b > p.a, f = v ? [0, c] : [c, 0], x = p.a * Math.cos(p.t * deg), y = p.b * Math.sin(p.t * deg); D.ax(g); g.circ(0, 0, p.a, { ry: p.b, w: 7, c: K.I, fill: K.i, a: 0.35 }); g.line(f[0], f[1], x, y, K.P, 6); g.line(-f[0], -f[1], x, y, K.T, 6); g.dot(...f, K.Y, 13); g.dot(-f[0], -f[1], K.Y, 13); g.dot(x, y, '#fff', 13); D.tag(g, `string: ${D.n(Math.hypot(x - f[0], y - f[1]))} + ${D.n(Math.hypot(x + f[0], y + f[1]))} = ${2 * Math.max(p.a, p.b)}`, 0.5, 0.95, K.Y, 1.35);
  }, p => { const A = Math.max(p.a, p.b), c = Math.sqrt(Math.abs(p.a ** 2 - p.b ** 2)); return [['c', D.n(c)], ['e', D.n(c / A)]]; }, [
    ['Use a = 5 and put the pins 3 from the centre.', p => p.a === 5 && p.b === 4, { a: 5, b: 4 }, '25 − 16 = 9, so c = 3 and e = 0.6.'], ['Bring both pins to the centre.', p => p.a === p.b, { a: 4, b: 4 }, 'e = 0. The ellipse has become a circle.'], ['Make the pins stand one above the other.', p => p.b > p.a, { a: 3, b: 5 }, 'The bigger number is now under y².']]),
  Q('For $\\frac{x^2}{25}+\\frac{y^2}{16}=1$, a point on the curve has $PF_1+PF_2=$', ['$10$', '$9$', '$8$', '$41$'], '$2a=2\\times5$.'),
  RULE,
  F('$\\frac{x^2}{25}+\\frac{y^2}{9}=1$: $\\ c=\\sqrt{25-9}=@1$, $\\ e=\\frac{@2}{@3}$, latus rectum $=\\frac{2\\times9}{5}=@4$', ['4', '4', '5', '\\frac{18}{5}'], ['3', '\\frac{9}{5}', '16']),
  Z(5, 'Eccentricity', 1), Z(5, 'Foci of an ellipse', 2), Z(5, 'Latus rectum', 1), P('5.8'), P('5.19'), W('ell216')]);

stop('hyp', 'The hyperbola and the family', 'Ellipse: c² = a² − b². Hyperbola: c² = a² + b².', '$\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1$: $c^2=a^2+b^2$, $e=\\frac ca>1$, asymptotes $y=\\pm\\frac bax$, and $|PF_1-PF_2|=2a$.', [
  B('One number, e, makes the whole family. Change it slowly.', [['e', 'Eccentricity e', 0, 2, 0.1, 0.5]], [-6, 6, -4.6, 4.6, { eq: 1 }], (g, p) => {
    D.ax(g, { xl: '', yl: '' }); const L = 1.6, e = p.e; g.dot(0, 0, K.Y, 13); g.text('focus', 0, 0, { dy: -1.3, z: 1.1 }); if (e) g.line(-L / e < -6 ? -6 : -L / e, -4.6, -L / e < -6 ? -6 : -L / e, 4.6, K.T, 6, 1); let seg0 = []; const all = []; for (let i = 0; i <= 720; i++) { const t = i * pi / 360, d = 1 - e * Math.cos(t), r = L / d; if (d <= 0.02 || r > 14) { if (seg0.length) all.push(seg0); seg0 = []; continue; } seg0.push([r * Math.cos(t), r * Math.sin(t)]); } all.push(seg0); if (e > 1) { const s = []; for (let i = 0; i <= 720; i++) { const t = i * pi / 360, d = 1 - e * Math.cos(t), r = L / d; if (d < -0.02 && r > -14) s.push([r * Math.cos(t), r * Math.sin(t)]); } s.sort((a, b) => a[1] - b[1]); all.push(s); } all.forEach(s => { if (s.length > 2) { g.poly(s, { close: false, c: K.K, w: 11 }); g.poly(s, { close: false, c: e === 1 ? K.P : e < 1 ? K.I : K.O, w: 7 }); } }); D.tag(g, e === 0 ? 'circle' : e < 1 ? 'ellipse' : e === 1 ? 'parabola' : 'hyperbola', 0.5, 0.07, e === 1 ? K.p : e < 1 ? K.i : K.o, 1.7);
  }, p => [['e', D.n(p.e)]], [
    ['Make a perfect circle.', p => p.e === 0, { e: 0 }, 'e = 0.'], ['Find the one value that gives a parabola.', p => p.e === 1, { e: 1 }, 'Exactly e = 1.'], ['Tear it into two pieces.', p => p.e > 1.2, { e: 1.6 }, 'e bigger than 1 gives a hyperbola.']], { fr: (p, d) => { p.e = clamp(p.e + d / 200, 0, 2); } }),
  Q('Which one is a hyperbola?', ['$4x^2-9y^2=36$', '$4x^2+9y^2=36$', '$x^2+y^2=36$', '$y^2=36x$'], 'Two squares with opposite signs.'),
  RULE,
  S('Sort them.', ['Circle', 'Ellipse', 'Parabola', 'Hyperbola'], [['$x^2+y^2=16$', 0], ['$y^2=16x$', 2], ['$\\frac{x^2}{16}+\\frac{y^2}{9}=1$', 1], ['$\\frac{x^2}{16}-\\frac{y^2}{9}=1$', 3], ['$3x^2+3y^2=12$', 0], ['$x^2+4x=8y$', 2]]),
  Z(5, 'Name the conic', 2), P('5.2'), P('5.14'), W('conic18')]);

stop('real', 'Bridges, dishes and planets', 'Put the vertex at the origin. One known point gives you a.', 'Draw it, put the vertex at $(0,0)$, write $x^2=-4ay$ (arch) or $x^2=4ay$ (dish), put in one point to find $4a$, then answer the question.', [
  B('This arch is 10 m high in the middle and 30 m wide. Drive the lorry through.', [['x', 'Distance from the middle', 0, 15, 0.5, 14], ['h', 'Lorry height', 2, 9, 1, 5]], [-17, 17, -1.8, 12.5, { eq: 1 }], (g, p) => {
    const f = x => 10 - x * x * 10 / 225, ok = p.h <= f(p.x) + 1e-9; g.poly([[-17, 0], [17, 0], [17, -1.8], [-17, -1.8]], { fill: '#D7DBEE', w: 3 }); g.area(f, () => 0, -15, 15, K.y, 0.7); g.plot(f, -15, 15, K.O, { w: 10 }); g.line(p.x, 0, p.x, f(p.x), K.K, 3, 1); g.poly([[p.x - 4, 0.5], [p.x, 0.5], [p.x, p.h], [p.x - 4, p.h]], { fill: ok ? K.T : K.P, w: 5 }); g.dot(p.x - 3.2, 0.5, K.K, 8); g.dot(p.x - 0.8, 0.5, K.K, 8); g.dot(p.x, f(p.x), K.I, 12); D.tag(g, `arch here: ${D.n(f(p.x))} m`, 0.5, 0.05, '#fff', 1.4); D.tag(g, ok ? 'It fits' : 'CRUNCH!', 0.5, 0.95, ok ? K.t : K.p, 1.6);
  }, p => [['y = −x²/22.5', D.n(-p.x * p.x / 22.5)], ['Height', D.n(10 - p.x * p.x / 22.5) + ' m']], [
    ['Find how high the arch is 6 m from the middle.', p => p.x === 6, { x: 6, h: 5 }, '10 − 36/22.5 = 8.4 m.'], ['Get a 9 m lorry under the arch.', p => p.h === 9 && 9 <= 10 - p.x * p.x / 22.5, { x: 2, h: 9 }, 'It has to stay close to the middle.']], { m: (p, x) => { p.x = clamp(Math.abs(x), 0, 15); } }),
  Q('An arch with its highest point at the origin has the equation', ['$x^2=-4ay$', '$x^2=4ay$', '$y^2=4ax$', '$y^2=-4ax$'], 'It opens down.'),
  RULE,
  O('An arch is 10 m high and 30 m wide. How high is it 6 m from the centre?', ['Vertex $(0,0)$: $\\ x^2=-4ay$', 'Point $(15,-10)$: $\\ 225=40a$', '$4a=22.5$', '$x=6$: $\\ y=-\\frac{36}{22.5}=-1.6$', 'Height $=10-1.6=8.4$ m'], 'The picture earns marks too. Always draw it.'),
  Z(5, 'Bridge arch', 2), Z(5, 'Searchlight', 1), P('5.18'), W('bridge'), W('earth')]);

/* ==================== 6 ==================== */
sec(6, 'Vectors', '');
stop('dotp', 'Dot product: how much along?', 'Dot is the shadow times the length. Right angle: dot is 0.', '$\\vec a\\cdot\\vec b=|\\vec a||\\vec b|\\cos\\theta$. Work done $=\\vec F\\cdot\\vec d$. $\\vec a\\perp\\vec b$ means $\\vec a\\cdot\\vec b=0$.', [
  B('Pull the box with force F. Only the part along the floor does work.', [['t', 'Angle of the rope', 0, 180, 15, 45, dg], ['f', 'Force', 1, 6, 1, 4]], [-7, 7, -1.6, 7, { eq: 1 }], (g, p) => {
    const x = p.f * Math.cos(p.t * deg), y = p.f * Math.sin(p.t * deg); g.line(-7, 0, 7, 0, K.K, 6); g.poly([[-0.8, 0], [0.8, 0], [0.8, 1.3], [-0.8, 1.3]], { fill: K.o, w: 5 }); g.line(0, 0.65, x, 0.65, K.T, 14); g.line(x, 0.65, x, y + 0.65, '#9AA0C4', 3, 1); g.arrow(0, 0.65, x, y + 0.65, K.P, 9); g.arrow(0, -0.8, 5, -0.8, K.I, 7); g.text('d = 5', 5, -0.8, { dx: 1.6, z: 1.3, c: '#2B1FC4' }); D.big(g, `work = ${p.f} × 5 × cos ${dg(p.t)} = ${D.n(5 * x)}`, 0.07, 1.7);
  }, p => [['Shadow on the floor', D.n(p.f * Math.cos(p.t * deg))], ['F · d', D.n(5 * p.f * Math.cos(p.t * deg))]], [
    ['Do no work at all.', p => p.t === 90, { t: 90, f: 4 }, 'Pulling straight up moves nothing along the floor.'], ['Pull with force 4 and do work 10.', p => p.f === 4 && p.t === 60, { t: 60, f: 4 }, '4 × 5 × ½ = 10.'], ['Do work −15.', p => near(5 * p.f * Math.cos(p.t * deg), -15), { t: 120, f: 6 }, 'Pulling backwards: the shadow points the other way.']], { m: (p, x, y) => { p.t = clamp(Math.round(Math.atan2(Math.max(0, y - 0.65), x) / deg / 15) * 15, 0, 180); p.f = clamp(Math.round(Math.hypot(x, y - 0.65)), 1, 6); } }),
  Q('$\\vec a\\cdot\\vec b=0$ for two arrows that are not zero means', ['they are perpendicular', 'they are parallel', 'they are equal'], 'No shadow at all.'),
  RULE,
  Z(6, 'Perpendicular vectors', 2), Z(6, 'Work done', 2),
  F('Angle between $\\hat i+\\hat j$ and $\\hat i$: $\\ \\cos\\theta=\\frac{@1}{\\sqrt2\\times1}$, so $\\theta=@2$', ['1', '45^\\circ'], ['2', '60^\\circ', '0']),
  P('6.15')]);

stop('proof', 'The proof that comes every year', 'cos wants the dot. sin wants the cross.', '$\\hat a=\\cos\\alpha\\,\\hat i+\\sin\\alpha\\,\\hat j$ and $\\hat b=\\cos\\beta\\,\\hat i+\\sin\\beta\\,\\hat j$. Dot gives $\\cos(\\alpha-\\beta)$, cross gives $\\sin(\\alpha-\\beta)$. For a plus sign put $\\hat b$ below the axis: $\\cos\\beta\\,\\hat i-\\sin\\beta\\,\\hat j$.', [
  B('Two arrows of length 1. Turn them.', [['a', 'α', 0, 180, 15, 75, dg], ['b', 'β', 0, 180, 15, 30, dg]], [-1.6, 1.6, -0.35, 1.45, { eq: 1 }], (g, p) => {
    const a = p.a * deg, b = p.b * deg, A = [Math.cos(a), Math.sin(a)], b1 = [Math.cos(b), Math.sin(b)]; g.line(-1.6, 0, 1.6, 0, K.K, 3); g.line(0, -0.3, 0, 1.4, K.K, 3); g.circ(0, 0, 1, { t0: 0, t1: pi, w: 3, c: '#9AA0C4' }); g.poly([[0, 0], b1, [A[0] + b1[0], A[1] + b1[1]], A], { fill: K.y, a: 0.7, w: 2.5 }); D.arc(g, 0, 0, 0.42, b, a, K.O, 7); g.arrow(0, 0, ...b1, K.T, 8); g.arrow(0, 0, ...A, K.P, 8); g.text('a', A[0] * 1.13, A[1] * 1.13, { z: 1.5, c: '#B3124F' }); g.text('b', b1[0] * 1.13, b1[1] * 1.13, { z: 1.5, c: '#0B6B60' }); D.big(g, `α − β = ${dg(p.a - p.b)}`, 0.94, 1.6, K.K);
  }, p => [['Dot', D.n(Math.cos((p.a - p.b) * deg))], ['Cross', D.n(Math.sin((p.b - p.a) * deg))]], [
    ['Make the dot product 0.', p => Math.abs(p.a - p.b) === 90, { a: 120, b: 30 }, 'α − β = 90° and cos 90° = 0.'], ['Make the dot product ½.', p => Math.abs(p.a - p.b) === 60, { a: 105, b: 45 }, 'Only the angle between them matters: cos 60° = ½.'], ['Make the yellow area disappear.', p => Math.abs(p.a - p.b) % 180 === 0, { a: 60, b: 60 }, 'The area is the cross product, and sin 0° = 0.']], { gr: (p, x, y) => { const t = Math.atan2(y, x) / deg; return Math.abs(t - p.a) < Math.abs(t - p.b) ? 'a' : 'b'; }, m: (p, x, y, h) => { p[h] = clamp(Math.round(Math.atan2(Math.max(0, y), x) / deg / 15) * 15, 0, 180); } }),
  Q('To prove a formula for $\\sin(\\alpha+\\beta)$ use', ['the cross product', 'the dot product', 'the triple product'], '$|\\hat b\\times\\hat a|=\\sin(\\ldots)$.'),
  RULE,
  O('Prove $\\cos(\\alpha-\\beta)=\\cos\\alpha\\cos\\beta+\\sin\\alpha\\sin\\beta$.', ['Draw the circle and mark $\\hat a$ at angle $\\alpha$, $\\hat b$ at angle $\\beta$', '$\\hat a=\\cos\\alpha\\,\\hat i+\\sin\\alpha\\,\\hat j,\\ \\hat b=\\cos\\beta\\,\\hat i+\\sin\\beta\\,\\hat j$', 'By definition $\\hat a\\cdot\\hat b=|\\hat a||\\hat b|\\cos(\\alpha-\\beta)=\\cos(\\alpha-\\beta)$', 'By components $\\hat a\\cdot\\hat b=\\cos\\alpha\\cos\\beta+\\sin\\alpha\\sin\\beta$', 'Both are the same, so the formula is proved'], 'Two ways to find the same thing. That is the whole proof.'),
  F('For $\\sin(\\alpha+\\beta)$: $\\ \\hat a=\\cos\\alpha\\,\\hat i+\\sin\\alpha\\,\\hat j,\\ \\ \\hat b=@1\\,\\hat i@2\\,\\hat j$', ['\\cos\\beta', '-\\sin\\beta'], ['\\sin\\beta', '+\\sin\\beta'], '$\\hat b$ lies below the axis, so the angle between them is $\\alpha+\\beta$.'),
  M('Which product for which proof?', [['$\\cos(\\alpha+\\beta)$', 'dot, $\\hat b$ below'], ['$\\cos(\\alpha-\\beta)$', 'dot, both above'], ['$\\sin(\\alpha+\\beta)$', 'cross, $\\hat b$ below'], ['$\\sin(\\alpha-\\beta)$', 'cross, both above']], 'One of these four was asked in every paper we looked at, 2020 to 2026.'),
  W('cosminus'), W('sinminus')]);

stop('cross', 'Cross product: how much area?', 'Cross is the area. It points straight out of both arrows.', '$\\vec a\\times\\vec b=\\begin{vmatrix}\\hat i&\\hat j&\\hat k\\\\a_1&a_2&a_3\\\\b_1&b_2&b_3\\end{vmatrix}$, $|\\vec a\\times\\vec b|=|\\vec a||\\vec b|\\sin\\theta$. Torque $=\\vec r\\times\\vec F$.', [
  B('Open the angle between a (length 3) and b (length 4). The orange arrow is a × b.', [['t', 'Angle', 0, 180, 15, 45, dg]], [-4.6, 5.6, -2, 6.6, { eq: 1 }], (g, p) => {
    const t = p.t * deg, a = [3, 0, 0], b = [4 * Math.cos(t), 4 * Math.sin(t), 0], n = 12 * Math.sin(t), tl = 0.55; D.floor(g, 4, 0.3, tl); D.f3(g, [[0, 0, 0], a, [a[0] + b[0], b[1], 0], b], K.Y, 0.75, 0.3, tl); D.a3(g, [0, 0, 0], a, K.I, 8, 0.3, tl); D.a3(g, [0, 0, 0], b, K.P, 8, 0.3, tl); if (n > 0.1) D.a3(g, [0, 0, 0], [0, 0, n * 0.55], K.O, 9, 0.3, tl); D.tag(g, `area = 3 × 4 × sin ${dg(p.t)} = ${D.n(n)}`, 0.5, 0.94, K.Y, 1.4);
  }, p => [['|a × b|', D.n(12 * Math.sin(p.t * deg))]], [
    ['Make the biggest area.', p => p.t === 90, { t: 90 }, 'At a right angle: 3 × 4 = 12.'], ['Make the area exactly 6.', p => p.t === 30 || p.t === 150, { t: 30 }, 'sin 30° = ½.'], ['Make the cross product vanish.', p => p.t % 180 === 0, { t: 180 }, 'Parallel arrows make no area.']], { fr: (p, d) => { p.t = clamp(p.t + d / 3, 0, 180); } }),
  Q('$\\hat i\\times\\hat j=$', ['$\\hat k$', '$-\\hat k$', '$0$', '$1$'], 'Go round $i,j,k$. Backwards gives a minus.'),
  RULE,
  F('$\\begin{vmatrix}\\hat i&\\hat j&\\hat k\\\\1&2&0\\\\0&1&3\\end{vmatrix}=@1\\hat i@2\\hat j+@3\\hat k$', ['6', '-3', '1'], ['+3', '5', '2'], 'The middle one always gets a minus.'),
  Q('$\\vec a\\times\\vec b$ compared with $\\vec b\\times\\vec a$:', ['same length, opposite direction', 'exactly the same', 'always zero'], 'So order matters.'),
  Z(6, 'Vector triple product', 1), P('6.4'), P('6.13')]);

stop('stp', 'Triple product: a box', 'Volume of the box. Flat box means coplanar.', '$[\\vec a,\\vec b,\\vec c]=\\vec a\\cdot(\\vec b\\times\\vec c)$ is the determinant of the three rows. $=0$ means the three vectors lie in one plane.', [
  B('Lift or lower the third edge of the box.', [['z', 'Height of c', -3, 4, 1, 2], ['x', 'Lean of c', -2, 2, 1, 0]], [-4.5, 6.2, -3, 6.4, { eq: 1 }], (g, p) => {
    const a = [3, 0, 0], b = [0, 2, 0], c = [p.x, 0, p.z], ad = (...v) => v.reduce((s, q) => s.map((k, i) => k + q[i]), [0, 0, 0]), T0 = 0.45, L = 0.5; D.floor(g, 4, T0, L); const f = (P0, col) => D.f3(g, P0, col, 0.55, T0, L); f([[0, 0, 0], a, ad(a, b), b], K.Y); if (p.z) { f([b, ad(a, b), ad(a, b, c), ad(b, c)], K.t); f([[0, 0, 0], b, ad(b, c), c], K.t); f([a, ad(a, b), ad(a, b, c), ad(a, c)], K.o); f([[0, 0, 0], a, ad(a, c), c], K.o); f([c, ad(a, c), ad(a, b, c), ad(b, c)], K.y); } D.a3(g, [0, 0, 0], a, K.I, 8, T0, L); D.a3(g, [0, 0, 0], b, K.T, 8, T0, L); if (p.z || p.x) D.a3(g, [0, 0, 0], c, K.P, 9, T0, L); D.tag(g, `volume = 3 × 2 × ${D.n(p.z)} = ${D.n(6 * p.z)}`, 0.5, 0.95, p.z ? K.Y : K.p, 1.4);
  }, p => [['[a, b, c]', D.n(6 * p.z)]], [
    ['Make a volume of 18.', p => p.z === 3, { z: 3, x: 0 }, 'Base area 6 times height 3.'], ['Lean it over without changing the volume of 18.', p => p.z === 3 && p.x !== 0, { z: 3, x: 2 }, 'Leaning changes the shape, not the volume.'], ['Flatten the box.', p => p.z === 0, { z: 0, x: 2 }, 'Volume 0: all three arrows are in one plane. Coplanar.']], { m: (p, x, y) => { p.z = clamp(Math.round(y), -3, 4); } }),
  Q('Two of the three vectors are parallel. The volume is', ['$0$', '$1$', 'the biggest possible'], 'The base has no area.'),
  RULE,
  Z(6, 'Volume of a box', 2), Z(6, 'Make them coplanar', 2), P('6.1'), P('6.5'), W('vol3'), W('stpabc')]);

stop('line', 'A line in space', 'Stand at a point, walk along a direction.', '$\\vec r=\\vec a+t\\,\\vec b$ or $\\frac{x-x_1}{b_1}=\\frac{y-y_1}{b_2}=\\frac{z-z_1}{b_3}$. The numbers below are the direction. Meeting the $xy$-plane means $z=0$.', [
  B('The dot walks along r = (1, 2, 3) + t(1, 0, −1).', [['t', 't', -2, 5, 0.5, 0]], [-4.5, 6, -3, 6.2, { eq: 1 }], (g, p) => {
    const T0 = 0.5, L = 0.45, at = t => [1 + t, 2, 3 - t], q = at(p.t); D.floor(g, 4, T0, L); D.a3(g, [0, 0, 0], [4.6, 0, 0], '#9AA0C4', 3, T0, L); D.a3(g, [0, 0, 0], [0, 4.6, 0], '#9AA0C4', 3, T0, L); D.a3(g, [0, 0, 0], [0, 0, 4.6], '#9AA0C4', 3, T0, L); g.text('x', ...D.p3([4.9, 0, 0], T0, L)); g.text('y', ...D.p3([0, 4.9, 0], T0, L)); g.text('z', ...D.p3([0, 0, 4.9], T0, L)); D.l3(g, at(-2.5), at(5.4), K.I, 6, 0, T0, L); D.l3(g, q, [q[0], q[1], 0], K.K, 3, 1, T0, L); g.dot(...D.p3([1, 2, 3], T0, L), '#fff', 10); g.dot(...D.p3(q, T0, L), q[2] ? K.P : K.Y, 16); D.big(g, `(${D.n(q[0])}, ${q[1]}, ${D.n(q[2])})`, 0.93, 2);
  }, p => [['t', D.n(p.t)], ['Height z', D.n(3 - p.t)]], [
    ['Walk until the dot stands on the floor (z = 0).', p => p.t === 3, { t: 3 }, '3 − t = 0 gives t = 3. The line meets the floor at (4, 2, 0).'], ['Go to the place where x = 0.', p => p.t === -1, { t: -1 }, '1 + t = 0 gives t = −1. That is the yz-plane.']], { fr: (p, d) => { p.t = clamp(p.t + d / 60, -2, 5); } }),
  Q('$\\frac{x-3}{2}=\\frac{y+1}{4}=\\frac{z}{5}$ passes through', ['$(3,-1,0)$', '$(-3,1,0)$', '$(2,4,5)$', '$(3,1,5)$'], 'What makes each top 0?'),
  RULE,
  F('Through $(6,7,4)$ and $(8,4,9)$: $\\ \\frac{x-6}{@1}=\\frac{y-7}{@2}=\\frac{z-4}{@3}$', ['2', '-3', '5'], ['3', '14', '13'], 'Second point minus first point.'),
  Z(6, 'Where the line crosses', 2), P('6.18'), P('6.22'), W('linecuts')]);

stop('ang', 'Angles between lines and planes', 'Line with line: cos. Line with plane: sin.', 'Two lines or two planes: $\\cos\\theta=\\frac{|\\vec b_1\\cdot\\vec b_2|}{|\\vec b_1||\\vec b_2|}$. A line and a plane: $\\sin\\theta=\\frac{|\\vec b\\cdot\\vec n|}{|\\vec b||\\vec n|}$, because $\\vec n$ stands up from the plane.', [
  B('Tilt the pole over the floor. n is the normal of the floor.', [['t', 'Angle with the floor', 0, 90, 15, 30, dg]], [-4.6, 5.4, -2, 5.4, { eq: 1 }], (g, p) => {
    const t = p.t * deg, T0 = 0.35, L = 0.35, b = [4 * Math.cos(t), 0, 4 * Math.sin(t)]; D.floor(g, 4, T0, L); D.f3(g, [[-4, -4, 0], [4, -4, 0], [4, 4, 0], [-4, 4, 0]], K.t, 0.35, T0, L); D.l3(g, [0, 0, 0], [4, 0, 0], K.K, 3, 1, T0, L); D.a3(g, [0, 0, 0], [0, 0, 4], K.O, 8, T0, L); g.text('n', ...D.p3([0, 0, 4.5], T0, L), { z: 1.5 }); D.a3(g, [0, 0, 0], b, K.P, 9, T0, L); g.text('b', ...D.p3(b.map(v => v * 1.12), T0, L), { z: 1.5, c: '#B3124F' }); const A = []; for (let i = 0; i <= 20; i++) { const u = t * i / 20; A.push(D.p3([1.4 * Math.cos(u), 0, 1.4 * Math.sin(u)], T0, L)); } g.poly(A, { close: false, c: K.I, w: 6 }); D.tag(g, `with the floor: ${dg(p.t)}     with n: ${dg(90 - p.t)}`, 0.5, 0.94, '#fff', 1.35);
  }, p => [['b · n for unit arrows', D.n(Math.sin(p.t * deg))]], [
    ['Make the pole stand exactly along n.', p => p.t === 90, { t: 90 }, 'b is parallel to n, so the pole is perpendicular to the plane.'], ['Lay the pole flat on the plane.', p => p.t === 0, { t: 0 }, 'Now b · n = 0: the line is parallel to the plane.'], ['Make b · n equal ½.', p => p.t === 30, { t: 30 }, 'sin 30° = ½. The dot with n gives the sine.']], { m: (p, x, y) => { p.t = clamp(Math.round(Math.atan2(Math.max(0, y), Math.max(0.01, x)) / deg / 15) * 15, 0, 90); } }),
  Q('A line lies in or parallel to a plane when', ['$\\vec b\\cdot\\vec n=0$', '$\\vec b\\times\\vec n=\\vec0$', '$\\vec b=\\vec n$'], 'The direction has no part along the normal.'),
  RULE,
  Z(6, 'Angle: line and plane', 2), P('6.17'), P('6.24'),
  F('$\\frac{x-5}{5m+2}=\\frac{2-y}{5}=\\frac{1-z}{-1}$ has direction $(5m+2,\\ @1,\\ @2)$', ['-5', '1'], ['5', '-1'], 'First write every top as letter minus number.'),
  W('perpm'), W('axes')]);

stop('plane', 'Planes and distances', 'The numbers in front of x, y, z are the normal.', 'The plane $ax+by+cz=d$ has normal $(a,b,c)$. Distance from $(x_1,y_1,z_1)$: $\\frac{|ax_1+by_1+cz_1-d|}{\\sqrt{a^2+b^2+c^2}}$. Parallel planes: $\\frac{|d_1-d_2|}{\\sqrt{a^2+b^2+c^2}}$.', [
  B('The plane is x + 2y + 2z = d. Slide it along its normal.', [['d', 'd', -9, 12, 3, 3]], [-5, 6, -4.2, 6, { eq: 1 }], (g, p) => {
    const T0 = 0.5, L = 0.35, n = [1 / 3, 2 / 3, 2 / 3], k = p.d / 3, c = n.map(v => v * k), u = [2 / 3, 1 / 3, -2 / 3], w = [-2 / 3, 2 / 3, -1 / 3], q = (a, b) => c.map((v, i) => v + a * u[i] * 2.6 + b * w[i] * 2.6); D.floor(g, 4, T0, L); D.f3(g, [q(-1, -1), q(1, -1), q(1, 1), q(-1, 1)], K.Y, 0.6, T0, L); D.l3(g, [0, 0, 0], c, K.P, 9, 0, T0, L); D.a3(g, c, c.map((v, i) => v + n[i] * 1.8), K.O, 8, T0, L); g.dot(...D.p3([0, 0, 0], T0, L), K.I, 13); g.text('origin', ...D.p3([0, 0, 0], T0, L), { dy: -1.3, z: 1.1 }); D.tag(g, `distance = |${D.n(p.d)}| ÷ 3 = ${D.n(Math.abs(k))}`, 0.5, 0.95, K.Y, 1.4);
  }, p => [['Plane', `x + 2y + 2z = ${D.n(p.d)}`], ['√(1 + 4 + 4)', '3']], [
    ['Push the plane through the origin.', p => p.d === 0, { d: 0 }, 'd = 0: the origin fits the equation.'], ['Move it 4 away from the origin.', p => Math.abs(p.d) === 12, { d: 12 }, '12 ÷ 3 = 4.'], ['Put it 2 away, on the other side.', p => p.d === -6, { d: -6 }, '|−6| ÷ 3 = 2.']], { fr: (p, d) => { p.d = clamp(p.d + d / 18, -9, 12); } }),
  Q('The normal of $2x-y+3z=7$ is', ['$2\\hat i-\\hat j+3\\hat k$', '$2\\hat i+\\hat j+3\\hat k$', '$7\\hat i$', '$\\hat i+\\hat j+\\hat k$'], 'Just read the numbers.'),
  RULE,
  Z(6, 'Distance from the origin', 1), Z(6, 'Plane from a normal', 1), Z(6, 'Parallel planes', 2), P('6.19'), P('6.20'), P('6.23'), W('plane7')]);

stop('through', 'Plane through points and directions', 'Two directions inside the plane: cross them to get the normal.', 'Point $\\vec a$, directions $\\vec b,\\vec c$: $\\vec r=\\vec a+s\\vec b+t\\vec c$, or $(\\vec r-\\vec a)\\cdot(\\vec b\\times\\vec c)=0$, or $\\begin{vmatrix}x-x_1&y-y_1&z-z_1\\\\b_1&b_2&b_3\\\\c_1&c_2&c_3\\end{vmatrix}=0$.', [
  B('Start at A. Walk s steps along b and t steps along c. You can reach every point of the plane.', [['s', 's', -1, 3, 1, 0], ['t', 't', -1, 3, 1, 0]], [-3.6, 7, -3.4, 6, { eq: 1 }], (g, p) => {
    const T0 = 0.5, L = 0.5, a = [0, -1, 0.5], b = [1.5, 0.2, 0.3], c = [-0.2, 1.4, 0.5], at = (s, t) => a.map((v, i) => v + s * b[i] + t * c[i]), q = at(p.s, p.t), m = at(p.s, 0); D.f3(g, [at(-1.3, -1.3), at(3.3, -1.3), at(3.3, 3.3), at(-1.3, 3.3)], K.y, 0.8, T0, L); for (let i = -1; i <= 3; i++) { D.l3(g, at(i, -1.3), at(i, 3.3), '#14163A33', 2, 0, T0, L); D.l3(g, at(-1.3, i), at(3.3, i), '#14163A33', 2, 0, T0, L); } D.a3(g, a, at(1, 0), K.I, 6, T0, L); D.a3(g, a, at(0, 1), K.T, 6, T0, L); if (p.s) D.l3(g, a, m, K.I, 11, 0, T0, L); if (p.t) D.l3(g, m, q, K.T, 11, 0, T0, L); g.dot(...D.p3(a, T0, L), '#fff', 12); g.text('A', ...D.p3(a, T0, L), { dx: -1.1, z: 1.4 }); g.dot(...D.p3(at(2, 3), T0, L), K.Y, 13); g.text('P', ...D.p3(at(2, 3), T0, L), { dy: 1.2, z: 1.4 }); g.dot(...D.p3(at(3, -1), T0, L), K.O, 13); g.text('R', ...D.p3(at(3, -1), T0, L), { dy: -1.2, z: 1.4 }); g.dot(...D.p3(q, T0, L), K.P, 12); const k1 = v => Math.abs(v) === 1 ? '' : Math.abs(v); D.tag(g, `r = a ${p.s < 0 ? '−' : '+'} ${k1(p.s)}b ${p.t < 0 ? '−' : '+'} ${k1(p.t)}c`, 0.5, 0.95, '#fff', 1.6);
  }, p => [['s', D.n(p.s)], ['t', D.n(p.t)]], [
    ['Reach the yellow point P.', p => p.s === 2 && p.t === 3, { s: 2, t: 3 }, 'P = a + 2b + 3c.'], ['Reach the orange point R.', p => p.s === 3 && p.t === -1, { s: 3, t: -1 }, 'R = a + 3b − c. That is the parametric form of a plane.']]),
  Q('A plane contains $\\vec b$ and $\\vec c$. Its normal is', ['$\\vec b\\times\\vec c$', '$\\vec b+\\vec c$', '$\\vec b\\cdot\\vec c$'], 'It must be perpendicular to both.'),
  RULE,
  S('Three kinds of question. Where do the two directions come from?', ['Use differences of points', 'Use the given lines', 'Use the given normals'], [['Through three points', 0], ['Through two points, parallel to a line: first direction', 0], ['Contains one line, parallel to another', 1], ['Perpendicular to two planes', 2], ['Through a point, parallel to two lines', 1]], 'A normal of a perpendicular plane lies inside our plane.'),
  O('Plane through $A$, parallel to $\\vec b$ and $\\vec c$. Order the steps.', ['Write $\\vec a,\\ \\vec b,\\ \\vec c$', 'Find $\\vec b\\times\\vec c$', '$(\\vec r-\\vec a)\\cdot(\\vec b\\times\\vec c)=0$', 'Put $\\vec r=x\\hat i+y\\hat j+z\\hat k$', 'Simplify to $ax+by+cz=d$', 'Check with the point $A$']),
  Z(6, 'Plane with two directions', 2), W('planetwo'), W('planecont')]);

stop('skew', 'Shortest distance', 'The shortest bridge is perpendicular to both lines.', 'Skew lines: $\\delta=\\frac{|(\\vec c-\\vec a)\\cdot(\\vec b\\times\\vec d)|}{|\\vec b\\times\\vec d|}$. If the top is 0, the lines meet. Parallel lines: $\\frac{|(\\vec c-\\vec a)\\times\\vec b|}{|\\vec b|}$.', [
  B('Two roads that never meet: one on the ground, one on a flyover 3 above. Slide the ends of the bridge.', [['s', 'On the ground road', -3, 3, 0.5, 2.5], ['t', 'On the flyover', -3, 3, 0.5, -2]], [-5, 5.4, -3, 6, { eq: 1 }], (g, p) => {
    const T0 = 0.5, L = 0.45, a = [p.s, 0, 0], b = [0.6 * p.t, p.t, 3], d = Math.hypot(a[0] - b[0], b[1], 3), ok = !p.s && !p.t; D.floor(g, 3, T0, L); D.l3(g, [-3.6, 0, 0], [3.6, 0, 0], K.I, 9, 0, T0, L); D.l3(g, [-2.1, -3.5, 3], [2.1, 3.5, 3], K.T, 9, 0, T0, L); D.l3(g, a, b, ok ? K.Y : K.P, 9, 0, T0, L); g.dot(...D.p3(a, T0, L), K.I, 13); g.dot(...D.p3(b, T0, L), K.T, 13); D.tag(g, `bridge = ${D.n(d)}`, 0.5, 0.94, ok ? K.Y : '#fff', 1.6);
  }, p => [['Bridge', D.n(Math.hypot(p.s - 0.6 * p.t, p.t, 3))]], [
    ['Make the bridge as short as possible.', p => !p.s && !p.t, { s: 0, t: 0 }, 'Length 3, standing at a right angle to both roads.'], ['Now make it longer than 5.', p => Math.hypot(p.s - 0.6 * p.t, p.t, 3) > 5, { s: 3, t: -3 }, 'Any other bridge is longer.']]),
  Q('If $(\\vec c-\\vec a)\\cdot(\\vec b\\times\\vec d)=0$, two lines that are not parallel', ['meet', 'are skew', 'are 1 apart'], 'Shortest distance 0 means they touch.'),
  RULE,
  O('Show that two lines are skew and find the distance.', ['Read $\\vec a,\\vec b$ from line 1 and $\\vec c,\\vec d$ from line 2', '$\\vec b$ is not a multiple of $\\vec d$, so not parallel', 'Find $\\vec b\\times\\vec d$', 'Find $(\\vec c-\\vec a)\\cdot(\\vec b\\times\\vec d)$. Not 0, so skew', 'Divide by $|\\vec b\\times\\vec d|$']),
  Z(6, 'Shortest distance', 2), W('skew')]);
})();
