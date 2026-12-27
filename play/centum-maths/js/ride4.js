/* Centum ride: chapters 10 to 12 (differential equations, probability, discrete mathematics) */
(() => {
'use strict';
const { sec, stop, B, Q, N, F, M, S, O, X, Z, P, W, RULE, D, near, pi, clamp, nCr, C: K } = RK;
const yn = v => v ? 'T' : 'F', on = v => v ? 'on' : 'off';

/* ==================== 10 ==================== */
sec(10, 'Differential equations', '');
stop('ode', 'An equation about slopes', 'Order: the highest derivative. Degree: its power, after clearing roots and fractions.', 'A differential equation tells the slope at every point. Order = highest derivative. Degree = power of that derivative when the equation is a polynomial in derivatives. If a derivative sits inside sin, e or log, the degree is not defined.', [
  B('Each little line shows the slope dy/dx = x ÷ 2. Drop the ball and see where it must roll.', [['y', 'Start height at x = 0', -3, 3, 0.5, 0]], [-4.4, 4.4, -3.6, 5, { eq: 1 }], (g, p) => {
    D.ax(g, { xt: [-4, 4], yt: [-2, 2, 4] }); D.field(g, x => x / 2, -4, 4, -3.4, 4.8, 12, 11); g.plot(x => x * x / 4 + p.y, -4.4, 4.4, K.P, { w: 8 }); g.dot(0, p.y, K.Y, 16); g.dot(2, 3, K.T, 14); g.text('A', 2, 3, { dx: 1.1, z: 1.5 }); D.tag(g, `y = x²/4 ${p.y < 0 ? '−' : '+'} ${Math.abs(p.y)}`, 0.5, 0.95, '#fff', 1.5);
  }, p => [['C', D.n(p.y)], ['Height at x = 2', D.n(1 + p.y)]], [
    ['Make the path go through point A (2, 3).', p => p.y === 2, { y: 2 }, 'y = x²/4 + 2. One extra fact fixes the constant C.'], ['Make the path pass through (2, 0).', p => p.y === -1, { y: -1 }, 'Same slopes, another member of the family.']], { m: (p, x, y) => { p.y = clamp(y - x * x / 4, -3, 3); } }),
  Q('The order of $\\frac{d^2y}{dx^2}+\\left(\\frac{dy}{dx}\\right)^5=x$ is', ['$2$', '$5$', '$1$', '$7$'], 'Order looks at the derivative, not at the power.'),
  RULE,
  X('Tap the highest derivative.', [['$\\left(\\frac{dy}{dx}\\right)^4$', '$\\left(\\frac{d^3y}{dx^3}\\right)^2$', '$\\frac{d^2y}{dx^2}$', '$y^5$']], ['0,1'], 'Order 3, and its power is 2, so degree 2.'),
  Z(10, 'Order and degree', 2), P('10.1'), P('10.12'),
  Q('The degree of $\\frac{dy}{dx}=\\sin\\left(\\frac{d^2y}{dx^2}\\right)$ is', ['not defined', '$1$', '$2$', '$0$'], 'A derivative inside sin is not a polynomial.'),
  W('orderdeg')]);

stop('form', 'Build the equation of a family', 'Count the constants. Differentiate that many times. Get rid of them.', 'A family with $n$ constants gives an equation of order $n$. The general solution of order $n$ has $n$ constants, a particular solution has none.', [
  B('All lines y = mx through the origin. Turn the line and compare two numbers.', [['m', 'm', -3, 3, 0.5, 1], ['x', 'x', 1, 4, 0.5, 2]], [-5, 5, -4.4, 4.4, { eq: 1 }], (g, p) => {
    D.ax(g); for (let k = -3; k <= 3; k++) g.line(-5, -5 * k, 5, 5 * k, '#D7DBEE', 3); g.plot(x => p.m * x, -6, 6, K.I, { w: 7 }); const x = p.x, y = p.m * x; g.poly([[0, 0], [x, 0], [x, y]], { fill: K.y, a: 0.7, w: 3 }); g.dot(x, clamp(y, -4.3, 4.3), K.P, 14); D.tag(g, `y ÷ x = ${D.n(y)} ÷ ${D.n(x)} = ${D.n(p.m)}    slope = ${D.n(p.m)}`, 0.5, 0.95, K.Y, 1.3);
  }, p => [['y/x', D.n(p.m)], ['dy/dx', D.n(p.m)]], [
    ['Set m = −0.5. Compare y ÷ x with the slope.', p => p.m === -0.5, { m: -0.5, x: 2 }, 'Both are −0.5.'], ['Try m = 1 with x = 4. Still the same?', p => p.m === 1 && p.x === 4, { m: 1, x: 4 }, 'Always the same: dy/dx = y/x. The m has gone, and this is the equation of the whole family.']], { m: (p, x, y) => { if (Math.abs(x) > 0.5) p.m = clamp(y / x, -3, 3); } }),
  Q('$y=Ae^x+Be^{-x}$ has two constants. Its equation has order', ['$2$', '$1$', '$4$', '$0$'], 'Two constants, two derivatives.'),
  RULE,
  O('Find the equation of $y=Ae^x+Be^{-x}$.', ['$y=Ae^x+Be^{-x}$', '$y\'=Ae^x-Be^{-x}$', '$y\'\'=Ae^x+Be^{-x}$', '$y\'\'=y$', '$\\frac{d^2y}{dx^2}-y=0$']),
  Z(10, 'How many constants?', 1), Z(10, 'Equation of a family', 2), P('10.5'), P('10.4'), P('10.20'), W('linesorigin'), W('e8x')]);

stop('sep', 'Separate the letters', 'All y with dy, all x with dx. Then integrate both sides.', '$\\frac{dy}{dx}=f(x)g(y)$ becomes $\\int\\frac{dy}{g(y)}=\\int f(x)\\,dx+C$. Write only one $C$.', [
  B('Each line has slope −x ÷ y. Find the paths.', [['r', 'Start at (r, 0)', 1, 4, 0.5, 1.5], ['t', 'Walk', 0, 360, 15, 60, v => v + '°']], [-5.4, 5.4, -4.6, 4.6, { eq: 1 }], (g, p) => {
    D.ax(g); D.field(g, (x, y) => Math.abs(y) < 1e-9 ? (Math.abs(x) < 1e-9 ? 0 : Infinity) : -x / y, -4.8, 4.8, -4.2, 4.2, 12, 10); D.arc(g, 0, 0, p.r, 0, p.t * pi / 180 || 0.001, K.P, 10); g.dot(p.r * Math.cos(p.t * pi / 180), p.r * Math.sin(p.t * pi / 180), K.Y, 15); g.dot(0, 3, K.T, 12); g.text('(0, 3)', 0, 3, { dx: 2, z: 1.2 }); D.tag(g, `x² + y² = ${D.n(p.r * p.r)}`, 0.5, 0.95, '#fff', 1.6);
  }, p => [['C', D.n(p.r * p.r)]], [
    ['Walk all the way round.', p => p.t === 360, { r: 1.5, t: 360 }, 'A circle! y dy = −x dx gives x² + y² = C.'], ['Choose the path through (0, 3).', p => p.r === 3, { r: 3, t: 90 }, '0 + 9 = C, so x² + y² = 9.']], { m: (p, x, y) => { p.r = clamp(Math.hypot(x, y), 1, 4); } }),
  Q('Separate $\\frac{dy}{dx}=\\frac{1+y^2}{1+x^2}$.', ['$\\frac{dy}{1+y^2}=\\frac{dx}{1+x^2}$', '$(1+y^2)dy=(1+x^2)dx$', '$\\frac{dy}{1+x^2}=\\frac{dx}{1+y^2}$'], '$y$ on the left, $x$ on the right.'),
  RULE,
  S('Can you separate it?', ['Yes', 'No, another method'], [['$\\frac{dy}{dx}=xy$', 0], ['$\\frac{dy}{dx}=x+y$', 1], ['$\\frac{dy}{dx}=e^{x+y}$', 0], ['$\\frac{dy}{dx}=\\frac{y}{x}+1$', 1], ['$\\frac{dy}{dx}=\\sqrt{\\frac{1-y^2}{1-x^2}}$', 0]], '$e^{x+y}=e^x\\cdot e^y$, so it can be split.'),
  Z(10, 'Separate and integrate', 2), Z(10, 'Simple growth equation', 1), P('10.14'), P('10.16'), W('sepsqrt'), W('atanxy')]);

stop('homo', 'Same slope along every ray', 'Only y/x matters? Put y = vx.', 'If $\\frac{dy}{dx}=F\\left(\\frac yx\\right)$, put $y=vx$, so $\\frac{dy}{dx}=v+x\\frac{dv}{dx}$. Then separate $v$ and $x$.', [
  B('Slopes for dy/dx = y/x + 1. Walk along a ray y = vx.', [['v', 'Ray v', -2, 2, 0.5, 1], ['x', 'x', 0.5, 4, 0.5, 1]], [-0.6, 5, -4.4, 4.4], (g, p) => {
    D.ax(g, { xt: [1, 2, 3, 4], yt: [-2, 2] }); D.field(g, (x, y) => y / x + 1, 0.5, 4.8, -4, 4, 10, 11); g.line(0, 0, 5, 5 * p.v, K.T, 6, 1); [1, 2, 3, 4].forEach(x => { const y = x * p.v; if (Math.abs(y) < 4.5) D.tan(g, x, y, p.v + 1, 0.42, K.P, 9); }); const y = p.x * p.v; g.dot(p.x, clamp(y, -4.3, 4.3), K.Y, 13); D.tag(g, `y/x = ${D.n(p.v)}   slope = ${D.n(p.v + 1)}`, 0.5, 0.95, K.Y, 1.4);
  }, p => [['v = y/x', D.n(p.v)], ['Slope', D.n(p.v + 1)]], [
    ['Stay on the ray v = 1 and go to x = 4. Does the slope change?', p => p.v === 1 && p.x === 4, { v: 1, x: 4 }, 'No. All along one ray the slope is the same.'], ['Find the ray where all slopes are 0.', p => p.v === -1, { v: -1, x: 2 }, 'v = −1 gives −1 + 1 = 0.']], { m: (p, x, y) => { p.x = clamp(x, 0.5, 4); p.v = clamp(y / Math.max(0.3, x), -2, 2); } }),
  Q('$y=vx$. Then $\\frac{dy}{dx}=$', ['$v+x\\frac{dv}{dx}$', '$v$', '$x\\frac{dv}{dx}$', '$\\frac{dv}{dx}$'], 'Product rule: $v$ also changes.'),
  RULE,
  O('Solve $\\frac{dy}{dx}=\\frac{xy}{x^2+y^2}$.', ['Put $y=vx$', '$v+x\\frac{dv}{dx}=\\frac{v}{1+v^2}$', '$x\\frac{dv}{dx}=\\frac{-v^3}{1+v^2}$', '$\\int\\frac{1+v^2}{v^3}dv=-\\int\\frac{dx}{x}$', 'Integrate and put $v=\\frac yx$ back']),
  Z(10, 'Homogeneous equation', 2), P('10.17'), W('homx0'), W('hom3y')]);

stop('lin', 'The magic multiplier', 'Multiply by e to the ∫P. The left side becomes one derivative.', 'For $\\frac{dy}{dx}+Py=Q$: integrating factor $I.F.=e^{\\int P\\,dx}$, and $y\\cdot(I.F.)=\\int Q\\,(I.F.)\\,dx+C$. The number in front of $\\frac{dy}{dx}$ must be 1.', [
  B('Paths of dy/dx + y = 2. Start at different heights.', [['y', 'Start height', -2, 5, 0.5, 5]], [-0.4, 5.4, -2.6, 5.4], (g, p) => {
    D.ax(g, { xt: [1, 2, 3, 4, 5], yt: [2] }); D.field(g, (x, y) => 2 - y, 0.2, 5.2, -2.2, 5, 12, 10); g.line(0, 2, 5.4, 2, K.T, 5, 1); [-2, 0, 4].forEach(c => g.plot(x => 2 + (c - 2) * Math.exp(-x), 0, 5.4, '#9AA0C4', { w: 3, dash: 1 })); g.plot(x => 2 + (p.y - 2) * Math.exp(-x), 0, 5.4, K.P, { w: 8 }); g.dot(0, p.y, K.Y, 15); D.tag(g, `y = 2 ${p.y < 2 ? '−' : '+'} ${Math.abs(p.y - 2)}e⁻ˣ`, 0.6, 0.95, '#fff', 1.6);
  }, p => [['C', D.n(p.y - 2)]], [
    ['Find the start that gives a perfectly flat path.', p => p.y === 2, { y: 2 }, 'C = 0. Then y = 2 all the time.'], ['Start at −1.', p => p.y === -1, { y: -1 }, 'It climbs towards 2. Every path ends near 2, whatever C is.']], { m: (p, x, y) => { p.y = clamp(2 + (y - 2) * Math.exp(Math.max(0, x)), -2, 5); } }),
  Q('In $\\frac{dy}{dx}+\\frac yx=\\sin x$, $P$ is', ['$\\frac1x$', '$\\sin x$', '$x$', '$y$'], '$P$ is what multiplies $y$.'),
  RULE,
  M('Match $P$ with the integrating factor.', [['$P=\\frac1x$', '$x$'], ['$P=\\tan x$', '$\\sec x$'], ['$P=\\cot x$', '$\\sin x$'], ['$P=2$', '$e^{2x}$'], ['$P=-\\frac1x$', '$\\frac1x$']], '$e^{\\log x}=x$ does most of the work.'),
  Z(10, 'Integrating factor', 2), Z(10, 'Linear equation', 1), P('10.9'), P('10.18'), P('10.21'),
  O('Solve $\\cos x\\frac{dy}{dx}+y\\sin x=1$.', ['Divide by $\\cos x$', '$\\frac{dy}{dx}+y\\tan x=\\sec x$', '$I.F.=e^{\\int\\tan x\\,dx}=\\sec x$', '$y\\sec x=\\int\\sec^2x\\,dx+C$', '$y\\sec x=\\tan x+C$']),
  W('linear1'), W('lin1x')]);

stop('grow', 'Growth and decay', 'Rate proportional to the amount: always y = C e^kt.', '$\\frac{dA}{dt}=kA$ gives $A=Ce^{kt}$. First fact gives $C$, second fact gives $e^k$. In equal times it is multiplied by the same number.', [
  B('Bacteria. 50 at the start. They multiply by the same number every hour.', [['m', 'Times each hour', 1, 3, 0.5, 1.5], ['t', 'Hours', 0, 5, 1, 2]], [-0.6, 5.6, -60, 900], (g, p) => {
    const f = t => 50 * p.m ** t; g.axes({ grid: 1, gridy: 100, xt: [1, 2, 3, 4, 5], yt: [200, 400, 800], xl: 'hours' }); g.plot(f, 0, 5.6, K.I, { w: 7 }); for (let i = 0; i <= 5; i++) { const y = f(i); if (y < 1100) g.poly([[i - 0.22, 0], [i - 0.22, y], [i + 0.22, y], [i + 0.22, 0]], { fill: i === p.t ? K.Y : K.y, w: i === p.t ? 5 : 2 }); } g.dot(p.t, Math.min(f(p.t), 880), K.P, 13); D.tag(g, `50 × ${D.n(p.m)}${['⁰', '¹', '²', '³', '⁴', '⁵'][p.t]} = ${D.n(f(p.t))}`, 0.36, 0.08, '#fff', 1.6);
  }, p => [['Now', D.n(50 * p.m ** p.t)], ['Next hour', '× ' + D.n(p.m)]], [
    ['Double every hour. How many after 4 hours?', p => p.m === 2 && p.t === 4, { m: 2, t: 4 }, '50, 100, 200, 400, 800.'], ['Reach 450 after 2 hours.', p => p.m === 3 && p.t === 2, { m: 3, t: 2 }, '3 times 3 is 9, and 9 × 50 = 450.'], ['Make it stay the same for ever.', p => p.m === 1, { m: 1, t: 5 }, 'k = 0: no growth.']], { m: (p, x) => { p.t = clamp(Math.round(x), 0, 5); } }),
  Q('It triples in 5 hours. After 10 hours it is', ['9 times as big', '6 times as big', '3 times as big', '15 times as big'], 'Triple, then triple again.'),
  RULE,
  Z(10, 'Bacteria grow', 2), P('10.22'), P('10.23'),
  F('Triples in 5 hours: $\\ A=A_0e^{kt},\\ 3=e^{@1k}$. After 10 hours $A=A_0(e^{5k})^{@2}=@3A_0$', ['5', '2', '9'], ['10', '3', '6'], 'You never need $k$ itself.'),
  W('triple'), W('radio')]);

stop('cool', 'Cooling and mixing', 'Cooling: the gap to the room shrinks. Tank: rate in minus rate out.', 'Newton: $\\frac{dT}{dt}=k(T-S)$, so $T=S+Ce^{kt}$. Tank: $\\frac{dx}{dt}=$ (what comes in) $-$ (what goes out).', [
  B('Tea at 100° stands in a room. The gap to the room shrinks by the same factor every 5 minutes.', [['s', 'Room temperature', 0, 40, 5, 25], ['t', 'Minutes', 0, 30, 5, 0]], [-2, 32, -8, 112], (g, p) => {
    const T0 = t => p.s + (100 - p.s) * (11 / 15) ** (t / 5); g.axes({ grid: 5, gridy: 20, xt: [10, 20, 30], yt: [50, 100], xl: 'minutes' }); g.line(0, p.s, 32, p.s, K.T, 5, 1); g.text('room', 28, p.s, { dy: 0.9, z: 1.1, c: '#0B6B60' }); g.plot(T0, 0, 32, K.P, { w: 8 }); g.line(p.t, p.s, p.t, T0(p.t), K.O, 9); g.dot(p.t, T0(p.t), K.Y, 15); g.text(`gap ${D.n(T0(p.t) - p.s)}`, p.t, (T0(p.t) + p.s) / 2, { dx: 2.6, z: 1.3, c: '#A34400' }); D.tag(g, `T = ${D.n(T0(p.t))}°`, 0.7, 0.08, '#fff', 1.7);
  }, p => { const a = (100 - p.s) * (11 / 15) ** (p.t / 5); return [['Gap', D.n(a)], ['Temperature', D.n(p.s + a) + '°']]; }, [
    ['Room at 25°. Read the tea after 5 minutes.', p => p.s === 25 && p.t === 5, { s: 25, t: 5 }, '80°. The gap went from 75 to 55, that is × 11/15.'], ['Now read it after 10 minutes.', p => p.s === 25 && p.t === 10, { s: 25, t: 10 }, 'Gap 55 × 11/15 = 40.33, so 65.33°. Exactly this comes in the exam.']], { m: (p, x) => { p.t = clamp(Math.round(x / 5) * 5, 0, 30); } }),
  Q('$T=S+Ce^{kt}$ with $S=25$ and $T(0)=100$. Then $C=$', ['$75$', '$100$', '$125$', '$25$'], 'The first gap: $100-25$.'),
  RULE,
  Z(10, 'Cooling', 2), Z(10, 'Tank of salt water', 1), W('kitchen'),
  O('A tank holds 50 litres of pure water. Brine with 2 g per litre flows in at 3 l/min and the mix flows out at 3 l/min.', ['In: $2\\times3=6$ g/min', 'Out: $\\frac{x}{50}\\times3$ g/min', '$\\frac{dx}{dt}=6-\\frac{3x}{50}$', '$\\frac{dx}{dt}=-\\frac{3}{50}(x-100)$', '$x=100+Ce^{-3t/50}$', '$x(0)=0$ gives $C=-100$']),
  W('bank')]);

/* ==================== 11 ==================== */
sec(11, 'Probability', '');
const COINS = Array.from({ length: 8 }, (_, i) => [i >> 2 & 1, i >> 1 & 1, i & 1]);
stop('rv', 'Turn results into numbers', 'A random variable gives every result a number. Then count.', 'A random variable $X$ is a function from the sample space to the numbers. $P(X=k)=\\frac{\\text{results with }X=k}{\\text{all results}}$.', [
  B('Three coins. X = number of heads. Choose a value and see who belongs to it.', [['k', 'X =', 0, 3, 1, 0]], [0, 8, 0, 6], (g, p) => {
    COINS.forEach((c, i) => { const x = (i % 4) * 2 + 1, y = 4.6 - Math.floor(i / 4) * 2.3, n = c.reduce((a, b) => a + b, 0), hit = n === p.k; g.poly([[x - 0.93, y - 0.85], [x + 0.93, y - 0.85], [x + 0.93, y + 0.95], [x - 0.93, y + 0.95]], { fill: hit ? K.Y : '#F1F3FC', w: hit ? 5 : 2.5 }); c.forEach((v, j) => { g.dot(x - 0.56 + j * 0.56, y + 0.2, v ? K.O : '#fff', 13); g.text(v ? 'H' : 'T', x - 0.56 + j * 0.56, y + 0.2, { z: 0.95, halo: 'transparent' }); }); g.text(String(n), x, y - 0.5, { z: 1.1, halo: 'transparent' }); }); D.big(g, `P(X = ${p.k}) = ${nCr(3, p.k)}/8`, 0.93, 1.9);
  }, p => [['How many', String(nCr(3, p.k))]], [
    ['Find the value that belongs to exactly one result with only heads.', p => p.k === 3, { k: 3 }, 'HHH. P(X = 3) = 1/8.'], ['Find a value that three results share.', p => p.k === 1 || p.k === 2, { k: 2 }, 'HHT, HTH, THH. P(X = 2) = 3/8.']], { m: (p, x, y) => { const i = clamp(Math.floor(x / 2), 0, 3) + (y > 3.4 ? 0 : 4); p.k = COINS[i].reduce((a, b) => a + b, 0); } }),
  Q('Which one is a discrete random variable?', ['Number of cars in a queue', 'Time spent waiting', 'Height of a student'], 'You can count cars: 0, 1, 2, …'),
  RULE,
  S('Discrete or continuous?', ['Discrete', 'Continuous'], [['Number of phone calls in an hour', 0], ['Weight of a mango', 1], ['Number of heads in 10 tosses', 0], ['Time to run 100 m', 1], ['Number of late parcels', 0]], 'Count it or measure it.'),
  F('Three coins: $\\ P(X=0)=\\frac18,\\ P(X=1)=\\frac{@1}{8},\\ P(X=2)=\\frac{@2}{8},\\ P(X=3)=\\frac{@3}{8}$', ['3', '3', '1'], ['2', '4'], 'They add to 1.'),
  P('11.15'), P('11.6'), W('coins3')]);

stop('pmf', 'Probabilities add to 1', 'All bars together make 1. Use it to find k.', 'For a probability mass function: every $f(x)\\ge0$ and $\\sum f(x)=1$.', [
  B('The bars are k, 2k, 3k and 4k. Choose k.', [['k', 'k', 0, 0.2, 0.01, 0.05]], [0.2, 6.6, -0.12, 1.12], (g, p) => {
    const v = [1, 2, 3, 4].map(i => i * p.k), C0 = [K.Y, K.T, K.P, K.I]; g.line(0.4, 0, 6.5, 0, K.K, 4); v.forEach((h, i) => { g.poly([[i + 0.65, 0], [i + 0.65, h], [i + 1.35, h], [i + 1.35, 0]], { fill: C0[i], w: 4 }); g.text(`${i + 1}k`.replace('1k', 'k'), i + 1, 0, { dy: -0.9, z: 1.15 }); g.text(D.n(h), i + 1, h, { dy: 0.8, z: 1.05 }); }); let y = 0; v.forEach((h, i) => { g.poly([[5.5, y], [5.5, y + h], [6.3, y + h], [6.3, y]], { fill: C0[i], w: 4 }); y += h; }); g.line(5.2, 1, 6.6, 1, K.K, 5, 1); g.text('1', 5.05, 1, { z: 1.4 }); D.tag(g, `total = ${D.n(y)}`, 0.4, 0.07, near(y, 1, 1e-6) ? K.Y : y > 1 ? K.p : '#fff', 1.6);
  }, p => [['Total', D.n(10 * p.k)]], [
    ['Fill the tall bar exactly up to 1.', p => near(p.k, 0.1), { k: 0.1 }, '10k = 1, so k = 0.1.'], ['Now try k = 0.15. Why is it not allowed?', p => near(p.k, 0.15), { k: 0.15 }, 'The total is 1.5. Probabilities can never add to more than 1.']], { m: (p, x, y) => { p.k = clamp(y / Math.max(1, Math.round(x)), 0, 0.2); } }),
  Q('$f(x)=k,\\ 3k,\\ 4k$ for $x=1,2,3$. Then $k=$', ['$\\frac18$', '$\\frac17$', '$1$', '$8$'], '$8k=1$.'),
  RULE,
  Z(11, 'Find k in a table', 2), Z(11, 'Counting heads', 2), P('11.17'), P('11.14'),
  F('With $k=\\frac{1}{30}$ and $f=k,2k,6k,5k,6k,10k$: $\\ P(2<X<6)=@1+@2+6k=\\frac{@3}{30}$', ['6k', '5k', '17'], ['2k', '10k', '19'], '$<$ leaves out 2 and 6. $\\le$ would keep them.'),
  W('pmf30')]);

stop('pdf', 'When you measure: area is chance', 'Area under the curve is 1. A single point has chance 0.', 'For a density: $f(x)\\ge0$ and $\\int_{-\\infty}^{\\infty}f(x)\\,dx=1$. $P(a<X<b)=\\int_a^bf(x)\\,dx$, and $P(X=a)=0$.', [
  B('The density is f(x) = kx from 0 to 4. Set k first, then the two walls.', [['k', 'k (in sixteenths)', 0, 4, 1, 1, v => v + '/16'], ['a', 'From', 0, 4, 1, 0], ['b', 'To', 0, 4, 1, 4]], [-0.4, 4.8, -0.12, 1.1], (g, p) => {
    const k = p.k / 16, a = Math.min(p.a, p.b), b = Math.max(p.a, p.b), f = x => k * x; g.axes({ grid: 1, gridy: 0.25, xt: [1, 2, 3, 4], yt: [0.5, 1] }); g.area(f, () => 0, 0, 4, K.i, 0.9); g.area(f, () => 0, a, b, K.Y, 0.95); g.plot(f, 0, 4, K.I, { w: 7 }); g.line(4, 0, 4, 4 * k, K.I, 5); g.line(p.a, 0, p.a, Math.max(0.05, f(p.a)), K.T, 8); g.line(p.b, 0, p.b, Math.max(0.05, f(p.b)), K.P, 8); D.tag(g, `whole area = ${D.n(8 * k)}`, 0.28, 0.07, near(8 * k, 1) ? K.Y : K.p, 1.35); D.tag(g, `yellow = ${D.fr((b * b - a * a) * k / 2)}`, 0.28, 0.2, '#fff', 1.35);
  }, p => { const v = Math.abs(p.b ** 2 - p.a ** 2) * p.k / 32; return [['P(a < X < b)', D.fr(v)]]; }, [
    ['Choose k so that the whole area is 1.', p => p.k === 2, { k: 2 }, 'k = 2/16 = 1/8, because k × 16/2 = 1.'], ['Keep that k. Find P(X < 2).', p => p.k === 2 && Math.min(p.a, p.b) === 0 && Math.max(p.a, p.b) === 2, { k: 2, a: 0, b: 2 }, 'Only 1/4. Small values are rare here.'], ['Bring both walls together at 3.', p => p.a === 3 && p.b === 3, { k: 2, a: 3, b: 3 }, 'No area. P(X = 3) = 0.']]),
  Q('$f(x)=\\frac{1}{12}$ for $a<x<b$. Which $a,b$ fit?', ['$0$ and $12$', '$5$ and $16$', '$7$ and $18$', '$0$ and $1$'], 'The width must be 12.'),
  RULE,
  Z(11, 'Find k in a density', 2), P('11.7'), P('11.16'), W('cx2'),
  F('$f(x)=Cx^2$ on $1<x<4$: $\\ C\\left[\\frac{x^3}{3}\\right]_1^4=@1C=1$, so $C=@2$', ['21', '\\frac{1}{21}'], ['63', '\\frac{1}{63}', '16'], '$\\frac{64-1}{3}=21$.')]);

stop('cdf', 'The running total', 'F collects everything up to x. It climbs from 0 to 1.', '$F(x)=P(X\\le x)$. Discrete: a staircase, and each jump is $f(x)$. Continuous: $F(x)=\\int_{-\\infty}^xf(t)\\,dt$ and $f(x)=F\'(x)$. $P(a<X\\le b)=F(b)-F(a)$.', [
  B('A die shows 1 on one face, 3 on two faces and 5 on three faces. Slide x.', [['x', 'x', 0, 7, 0.5, 0]], [-0.6, 7.4, -0.2, 1.25], (g, p) => {
    const F0 = x => x < 1 ? 0 : x < 3 ? 1 / 6 : x < 5 ? 0.5 : 1, v = F0(p.x); g.axes({ grid: 1, gridy: 1 / 6, xt: [1, 3, 5, 7], yt: [[1 / 6, '1/6'], [0.5, '1/2'], [1, '1']] }); [[0, 1, 0], [1, 3, 1 / 6], [3, 5, 0.5], [5, 7.4, 1]].forEach(([a, b, y]) => { if (p.x >= a) g.line(a, y, Math.min(b, p.x), y, K.I, 10); if (p.x >= a && a) { g.line(a, y, a, F0(a - 0.1), K.P, 6, 1); g.dot(a, y, K.I, 9); } }); g.dot(p.x, v, K.Y, 15); D.tag(g, `F(${D.n(p.x)}) = ${D.fr(v)}`, 0.32, 0.08, '#fff', 1.7);
  }, p => { const v = p.x < 1 ? 0 : p.x < 3 ? 1 / 6 : p.x < 5 ? 0.5 : 1; return [['P(X ≤ x)', D.fr(v)]]; }, [
    ['Slide to the biggest jump.', p => p.x === 5, { x: 5 }, 'The jump at 5 is ½: three of the six faces.'], ['Find F(4).', p => p.x === 4, { x: 4 }, 'Nothing new between 3 and 5, so F(4) = F(3) = ½.'], ['Go so far that F is 1 and stays 1.', p => p.x > 5, { x: 6.5 }, 'Everything has been collected.']], { m: (p, x) => { p.x = clamp(x, 0, 7); } }),
  Q('$F(3)=0.7$ and $F(2)=0.4$. Then $P(X=3)=$ for a discrete $X$ on $1,2,3,4$', ['$0.3$', '$0.7$', '$1.1$', '$0.28$'], 'The size of the jump.'),
  RULE,
  Z(11, 'Use the distribution function', 3),
  F('$F(x)=\\frac{x-1}{4}$ for $1\\le x\\le5$. Then $f(x)=@1$ and $P(2<X<4)=\\frac34-@2=@3$', ['\\frac14', '\\frac14', '\\frac12'], ['\\frac{1}{5}', '1', '\\frac34'], 'Slope of $F$ is $f$.'),
  W('die135'), W('gammapdf')]);

stop('mean', 'The mean is the balance point', 'Mean: value times chance, add. Variance: mean of squares minus square of mean.', '$E(X)=\\sum x f(x)$ or $\\int xf(x)\\,dx$. $\\text{Var}(X)=E(X^2)-[E(X)]^2$. $\\ E(aX+b)=aE(X)+b$, $\\ \\text{Var}(aX+b)=a^2\\text{Var}(X)$.', [
  B('Weights 0.1, 0.2, 0.3, 0.4 sit at 1, 2, 3, 4. Find the balance point.', [['m', 'Pivot', 1, 4, 0.25, 1.5]], [0.2, 4.8, -1.9, 2.6], (g, p) => {
    const w = [0.1, 0.2, 0.3, 0.4], t = clamp((3 - p.m) * 0.16, -0.3, 0.3), at = (x, h) => [p.m + (x - p.m) + h * t * 0.25, -(x - p.m) * t + h]; g.poly([[p.m, -0.05], [p.m - 0.28, -1.2], [p.m + 0.28, -1.2]], { fill: K.O, w: 4 }); g.line(0.2, -1.2, 4.8, -1.2, K.K, 4); g.line(...at(0.6, 0), ...at(4.4, 0), K.K, 10); w.forEach((h, i) => { const x = i + 1; g.poly([at(x - 0.3, 0), at(x - 0.3, h * 4.4), at(x + 0.3, h * 4.4), at(x + 0.3, 0)], { fill: [K.y, K.Y, K.T, K.P][i], w: 4 }); g.text(D.n(h), ...at(x, h * 4.4 + 0.02), { dy: 0.8, z: 1.1 }); g.text(String(x), ...at(x, 0), { dy: -0.9, z: 1.1 }); }); D.tag(g, p.m === 3 ? 'Balanced at 3' : p.m < 3 ? 'It tips to the right' : 'It tips to the left', 0.32, 0.08, p.m === 3 ? K.Y : '#fff', 1.5);
  }, p => [['Σ x·f(x)', '3']], [
    ['Balance the beam.', p => p.m === 3, { m: 3 }, '1×0.1 + 2×0.2 + 3×0.3 + 4×0.4 = 3. That is E(X).']], { m: (p, x) => { p.m = clamp(x, 1, 4); } }),
  Q('$E(X)=5$. Then $E(2X+1)=$', ['$11$', '$10$', '$6$', '$20$'], 'Stretch, then move: $2\\times5+1$.'),
  RULE,
  Z(11, 'Mean from a table', 1), Z(11, 'Variance from a table', 2), Z(11, 'Mean of a density', 1), Z(11, 'Change of scale', 2),
  F('$\\text{Var}(X)=4$. $\\ \\text{Var}(X+7)=@1$ and $\\text{Var}(3X)=@2$', ['4', '36'], ['11', '12'], 'Moving changes nothing. Stretching by 3 gives 9 times.'),
  P('11.11'), P('11.18'), W('varlin'), W('mean2x'), W('mu7')]);

stop('bin', 'Binomial: many equal tries', 'Choose who wins, times wins, times losses. Mean np, variance npq.', '$P(X=x)=\\binom nx p^xq^{n-x}$ with $q=1-p$. Mean $=np$, variance $=npq$. At least one: $1-q^n$.', [
  B('n tries, each with chance p. The bars show how many wins to expect.', [['n', 'Tries n', 1, 12, 1, 6], ['p', 'Chance p', 0.1, 0.9, 0.1, 0.5]], [-0.9, 12.9, -0.07, 0.68], (g, p) => {
    const f = k => nCr(p.n, k) * p.p ** k * (1 - p.p) ** (p.n - k), m = p.n * p.p; g.line(-0.8, 0, 12.8, 0, K.K, 4); for (let k = 0; k <= p.n; k++) { const h = f(k); g.poly([[k - 0.4, 0], [k - 0.4, h], [k + 0.4, h], [k + 0.4, 0]], { fill: Math.abs(k - m) < 0.51 ? K.Y : K.t, w: 3 }); if (g.w > 500 || k % 2 === 0) g.text(String(k), k, 0, { dy: -0.9, z: 1 }); } g.line(m, 0, m, 0.56, K.P, 5, 1); g.text('mean', m, 0.58, { z: 1.2, c: '#B3124F' }); D.tag(g, `np = ${D.n(m)}   npq = ${D.n(m * (1 - p.p))}`, 0.74, 0.07, '#fff', 1.35);
  }, p => [['Mean', D.n(p.n * p.p)], ['Variance', D.n(p.n * p.p * (1 - p.p))], ['P(X = 0)', D.n((1 - p.p) ** p.n)]], [
    ['Make mean 6 and variance 2.4, as in the exam question.', p => near(p.n * p.p, 6) && near(p.n * p.p * (1 - p.p), 2.4), { n: 10, p: 0.6 }, 'q = 2.4 ÷ 6 = 0.4, p = 0.6, n = 10.'], ['With 12 tries, make 9.6 wins the mean.', p => p.n === 12 && near(p.p, 0.8), { n: 12, p: 0.8 }, 'The hill moves right and gets narrower.'], ['Make the hill perfectly symmetric with 8 tries.', p => p.n === 8 && near(p.p, 0.5), { n: 8, p: 0.5 }, 'p = ½ treats wins and losses the same.']]),
  Q('Mean $6$, variance $2.4$. First find $q$:', ['$\\frac{2.4}{6}=0.4$', '$\\frac{6}{2.4}=2.5$', '$6-2.4=3.6$'], '$\\frac{npq}{np}=q$.'),
  RULE,
  Z(11, 'Fair coin binomial', 1), Z(11, 'Mean and variance to n', 1), Z(11, 'At least one', 2), Z(11, 'Equal probabilities', 1), P('11.5'), P('11.12'), P('11.19'),
  F('1 parcel in 5 is late, 6 are sent. $\\ P(\\text{none late})=\\left(@1\\right)^{@2}$, $\\ P(\\text{at least one})=@3-\\left(\\frac45\\right)^6$', ['\\tfrac45', '6', '1'], ['\\tfrac15', '5', '0']),
  W('bin613'), W('parcels')]);

/* ==================== 12 ==================== */
sec(12, 'Discrete mathematics', '');
stop('bin2', 'A machine for two numbers', 'Closed: the answer never leaves the set.', 'A binary operation $*$ on $S$ takes two members of $S$ and gives one member of $S$, always. This is the closure property.', [
  B('The machine works out a − b. The set is N = {1, 2, 3, …}. Try to break it.', [['a', 'a', 1, 9, 1, 7], ['b', 'b', 1, 9, 1, 3]], [0, 10, 0, 6], (g, p) => {
    const v = p.a - p.b, ok = v >= 1; g.dot(1.4, 4.3, K.T, 34); g.text(String(p.a), 1.4, 4.3, { z: 2, halo: 'transparent' }); g.dot(1.4, 1.9, K.P, 34); g.text(String(p.b), 1.4, 1.9, { z: 2, halo: 'transparent' }); g.arrow(2.2, 4.1, 3.4, 3.5, K.O, 7); g.arrow(2.2, 2.1, 3.4, 2.7, K.O, 7); g.poly([[3.6, 1.9], [6.3, 1.9], [6.3, 4.3], [3.6, 4.3]], { fill: K.Y, w: 6 }); g.text('a − b', 4.95, 3.1, { z: 2, halo: 'transparent' }); g.arrow(6.5, 3.1, 7.6, 3.1, K.O, 7); g.dot(8.7, 3.1, ok ? K.T : K.P, 38); g.text(D.n(v), 8.7, 3.1, { z: 2.1, halo: 'transparent' }); D.tag(g, ok ? 'still in N' : 'OUT! Not in N', 0.5, 0.92, ok ? K.t : K.p, 1.7);
  }, p => [['Result', D.n(p.a - p.b)]], [
    ['Find a pair that throws the answer out of N.', p => p.a <= p.b, { a: 3, b: 7 }, 'One bad pair is enough: minus is not a binary operation on N.'], ['Find a pair that gives exactly 0.', p => p.a === p.b, { a: 5, b: 5 }, '0 is not in N either.']]),
  Q('On which set is $a-b$ a binary operation?', ['$\\mathbb Z$', '$\\mathbb N$', 'the positive rationals'], 'All whole numbers, also minus ones and 0.'),
  RULE,
  S('Is it a binary operation on $\\mathbb N$?', ['Yes', 'No'], [['$a+b$', 0], ['$a\\times b$', 0], ['$a\\div b$', 1], ['$a^b$', 0], ['$\\frac{a+b}{2}$', 1], ['$\\min(a,b)$', 0]]),
  Z(12, 'Use the operation', 2), P('12.2'), P('12.3'), P('12.5'), W('star7')]);

stop('iden', 'Identity and inverse', 'Identity changes nothing. Inverse brings you back to the identity.', 'Identity $e$: $a*e=a=e*a$. Inverse $a\'$: $a*a\'=e$. Put the rule in and solve. Show $a*b=b*a$ (commutative) and $a*(b*c)=(a*b)*c$ (associative).', [
  B('The rule is a * b = a + b − 3. Look for special numbers.', [['a', 'a', -2, 8, 1, 5], ['b', 'b', -2, 8, 1, 6]], [-6, 14, -2.4, 6], (g, p) => {
    const v = p.a + p.b - 3; g.line(-6, 0, 14, 0, K.K, 5); for (let i = -6; i <= 14; i++) { g.line(i, -0.18, i, 0.18, K.K, 3); if (i % 2 === 0) g.text(D.n(i), i, 0, { dy: -1.1, z: 1 }); } g.dot(p.a, 0, K.T, 15); g.text('a', p.a, 0, { dy: 2.1, z: 1.5, c: '#0B6B60' }); if (v !== p.a) g.arrow(p.a, 0.95, v, 0.95, K.O, 7); g.dot(v, 0, K.Y, 17); D.big(g, `${D.n(p.a)} * ${D.n(p.b)} = ${D.n(p.a)} ${p.b < 0 ? '−' : '+'} ${Math.abs(p.b)} − 3 = ${D.n(v)}`, 0.14, 2); D.tag(g, v === p.a ? 'Nothing changed!' : v === 3 ? 'Back at the identity 3' : `moved by ${D.n(v - p.a)}`, 0.5, 0.36, v === p.a || v === 3 ? K.Y : '#fff', 1.4);
  }, p => [['a * b', D.n(p.a + p.b - 3)]], [
    ['Find the b that never changes a.', p => p.b === 3, { a: 5, b: 3 }, 'b = 3: a + 3 − 3 = a. So e = 3.'], ['Take a = 5. Find the b that brings you back to e = 3.', p => p.a === 5 && p.b === 1, { a: 5, b: 1 }, '5 + 1 − 3 = 3. So 1 is the inverse of 5.'], ['Take a = 8. Find its inverse.', p => p.a === 8 && p.b === -2, { a: 8, b: -2 }, 'In general the inverse is 6 − a.']]),
  Q('$a*b=a+b+ab$. The identity is', ['$0$', '$1$', '$-1$', 'none'], '$a+e+ae=a$ gives $e(1+a)=0$.'),
  RULE,
  Z(12, 'Identity element', 2), Z(12, 'Inverse element', 2), P('12.6'),
  O('Find the identity of $x*y=x+y-xy$.', ['Let $x*e=x$', '$x+e-xe=x$', '$e(1-x)=0$', '$e=0$ because $x\\ne1$', 'Check $0*x=x$ too']),
  W('findm'), W('qminus1')]);

stop('mod', 'Clock arithmetic', 'Go round the clock. Keep only what is left over.', '$a+_nb$ and $a\\times_nb$: work out as usual, divide by $n$, keep the remainder. The table shows every property at one look.', [
  B('A clock with 5 hours. Start at a and walk b steps.', [['a', 'a', 0, 4, 1, 2], ['b', 'b', 0, 4, 1, 1]], [-1.7, 1.7, -1.5, 1.5, { eq: 1 }], (g, p) => {
    const at = i => [Math.sin(2 * pi * i / 5), Math.cos(2 * pi * i / 5)], r = (p.a + p.b) % 5; g.circ(0, 0, 1, { w: 6, fill: K.y, a: 0.6 }); for (let i = 0; i < p.b; i++) { const t0 = pi / 2 - 2 * pi * (p.a + i) / 5, t1 = pi / 2 - 2 * pi * (p.a + i + 1) / 5; g.circ(0, 0, 1, { t0: t1, t1: t0, c: K.P, w: 12 }); } for (let i = 0; i < 5; i++) { const [x, y] = at(i); g.dot(x, y, i === r ? K.Y : i === p.a ? K.T : '#fff', 24); g.text(String(i), x, y, { z: 1.6, halo: 'transparent' }); } D.big(g, `${p.a} +₅ ${p.b} = ${r}`, 0.5, 1.8);
  }, p => [['a + b', String(p.a + p.b)], ['Left over', String((p.a + p.b) % 5)]], [
    ['Start at 3 and land on 1.', p => p.a === 3 && p.b === 3, { a: 3, b: 3 }, '3 + 3 = 6, and 6 leaves 1.'], ['Start at 2 and land on 0.', p => p.a === 2 && p.b === 3, { a: 2, b: 3 }, '3 is the inverse of 2, because 0 is the identity.'], ['Start at 4 and land on 0.', p => p.a === 4 && p.b === 1, { a: 4, b: 1 }, '4 and 1 are partners too.']], { m: (p, x, y) => { const t = Math.round((pi / 2 - Math.atan2(y, x)) * 5 / 2 / pi); p.b = ((t - p.a) % 5 + 10) % 5; } }),
  Q('$4\\times_53=$', ['$2$', '$12$', '$7$', '$0$'], '$12=2\\times5+2$.'),
  RULE,
  Z(12, 'Clock arithmetic', 3), Z(12, 'Inverse in mod multiplication', 1),
  X('The table of $\\times_5$. Tap every place where the answer is 1.', [[1, 2, 3, 4], [2, 4, 1, 3], [3, 1, 4, 2], [4, 3, 2, 1]], ['0,0', '1,2', '2,1', '3,3'], 'Every row has a 1, so everybody has an inverse: 1 with 1, 2 with 3, 4 with 4.', ['×1', '×2', '×3', '×4']),
  W('mod5')]);

stop('gate', 'True and false', 'AND: both. OR: at least one. NOT: flip.', '$p\\land q$ is T only when both are T. $p\\lor q$ is F only when both are F. $\\neg p$ flips. With $n$ statements the table has $2^n$ rows.', [
  B('Two switches p and q, and one lamp. Choose the gate.', [['p', 'p', 0, 1, 1, 1, on], ['q', 'q', 0, 1, 1, 0, on], ['g', 'Gate', 0, 2, 1, 0, v => ['AND', 'OR', 'p AND NOT q'][v]]], [0, 1, 0, 1], (g, p) => {
    const v = [p.p && p.q, p.p || p.q, p.p && !p.q][p.g] ? 1 : 0, u = Math.min(g.h * 0.11, g.w * 0.07), k = g.c, X0 = g.w * 0.5, Y0 = g.h * 0.45; g.pen(K.K, 8); k.beginPath(); k.moveTo(g.w * 0.16, g.h * 0.27); k.lineTo(X0, Y0 - u * 0.5); k.moveTo(g.w * 0.16, g.h * 0.63); k.lineTo(X0, Y0 + u * 0.5); k.moveTo(X0, Y0); k.lineTo(g.w * 0.84, Y0); k.stroke(); D.lamp(g, p.p, 0.15, 0.27, u); D.lamp(g, p.q, 0.15, 0.63, u); g.put('p', g.w * 0.15 - u * 1.5, g.h * 0.27, { z: 1.7 }); g.put('q', g.w * 0.15 - u * 1.5, g.h * 0.63, { z: 1.7 }); k.beginPath(); k.roundRect(X0 - u * 1.7, Y0 - u * 1.1, u * 3.4, u * 2.2, 14); k.fillStyle = K.O; g.pen(K.K, 6); k.fill(); k.stroke(); g.put(['AND', 'OR', 'p ∧ ¬q'][p.g], X0, Y0, { z: u / g.f * 0.78, halo: 'transparent', pop: p.g < 2 }); D.lamp(g, v, 0.84, 0.45, u * 1.35); D.big(g, `${yn(p.p)} ${['∧', '∨', '∧ ¬'][p.g]} ${yn(p.q)}  =  ${yn(v)}`, 0.9, 2);
  }, p => [['p', yn(p.p)], ['q', yn(p.q)]], [
    ['Light the lamp with AND.', p => p.g === 0 && p.p && p.q, { g: 0, p: 1, q: 1 }, 'Only T, T works.'], ['Keep the lamp dark with OR.', p => p.g === 1 && !p.p && !p.q, { g: 1, p: 0, q: 0 }, 'Only F, F is dark.'], ['Light the lamp with p AND NOT q.', p => p.g === 2 && p.p && !p.q, { g: 2, p: 1, q: 0 }, 'NOT flips q first.']]),
  Q('How many rows for $p,q,r$?', ['$8$', '$6$', '$3$', '$9$'], '$2\\times2\\times2$.'),
  RULE,
  X('$p\\lor\\neg q$ for the rows TT, TF, FT, FF. Tap the only F.', [['T', 'T', 'F', 'T']], ['0,2'], '$p$ is F and $\\neg q$ is F: both false.', ['TT', 'TF', 'FT', 'FF']),
  Z(12, 'Rows of a truth table', 1), Z(12, 'True or false?', 2), P('12.10'), P('12.13'), P('12.14'),
  Q('Which one is a statement?', ['$7+2<10$', 'Please open the door!', 'What time is it?', '$x+2=5$'], 'It must be clearly true or false.'),
  Z(12, 'Boolean matrices', 2), W('boolean')]);

stop('impl', 'If … then: a promise', 'A promise is broken only when p is true and q is false.', '$p\\to q$ is F only for T, F. Converse $q\\to p$, inverse $\\neg p\\to\\neg q$, contrapositive $\\neg q\\to\\neg p$. Only the contrapositive says the same as $p\\to q$.', [
  B('“If it rains (p), I bring an umbrella (q).” When have I lied?', [['p', 'It rains', 0, 1, 1, 0, v => v ? 'yes' : 'no'], ['q', 'Umbrella', 0, 1, 1, 1, v => v ? 'yes' : 'no']], [0, 10, 0, 7], (g, p) => {
    const lie = p.p && !p.q; g.poly([[0, 0], [10, 0], [10, 7], [0, 7]], { fill: p.p ? '#C9D2F2' : '#FFF6D6', c: null }); if (p.p) for (let i = 0; i < 34; i++) { const x = (i * 37 % 100) / 10, y = 1.4 + (i * 53 % 52) / 10; g.line(x, y, x - 0.15, y - 0.4, K.I, 4); } else { g.dot(8.4, 5.6, K.Y, 34); } g.line(0, 0.8, 10, 0.8, K.K, 5); const X0 = 4.2; g.line(X0, 0.8, X0, 2.2, K.K, 9); g.poly([[X0 - 0.6, 1.5], [X0 + 0.6, 1.5], [X0 + 0.45, 3], [X0 - 0.45, 3]], { fill: K.P, w: 4 }); g.dot(X0, 3.55, '#FFD9B8', 20); if (p.q) { g.line(X0 + 0.8, 2.2, X0 + 0.8, 5, K.K, 6); g.circ(X0 + 0.8, 4.6, 1.7, { ry: 1.2, t0: 0, t1: pi, fill: K.T, w: 5 }); g.line(X0 - 0.9, 4.6, X0 + 2.5, 4.6, K.K, 5); } D.tag(g, lie ? 'p → q is F: the promise is broken' : 'p → q is T: no lie', 0.5, 0.07, lie ? K.p : K.t, 1.4); D.tag(g, `p = ${yn(p.p)}   q = ${yn(p.q)}`, 0.5, 0.95, '#fff', 1.4);
  }, p => [['p → q', yn(!(p.p && !p.q))]], [
    ['Break the promise.', p => p.p && !p.q, { p: 1, q: 0 }, 'Rain and no umbrella. The only F row.'], ['No rain and no umbrella. Is it a lie?', p => !p.p && !p.q, { p: 0, q: 0 }, 'No. I promised nothing for dry days, so it is T.'], ['Umbrella on a sunny day?', p => !p.p && p.q, { p: 0, q: 1 }, 'Still no lie. T.']]),
  Q('$p\\to q$ means the same as', ['$\\neg p\\lor q$', '$p\\land q$', '$q\\to p$', '$\\neg p\\land q$'], 'Either it does not rain, or I have the umbrella.'),
  RULE,
  M('Start from $p\\to q$.', [['Converse', '$q\\to p$'], ['Inverse', '$\\neg p\\to\\neg q$'], ['Contrapositive', '$\\neg q\\to\\neg p$'], ['Same meaning', '$\\neg p\\lor q$']]),
  Z(12, 'Converse and friends', 2), P('12.11'), P('12.12'), P('12.8'), W('converse'), W('notequiv')]);

stop('equiv', 'Same table, same meaning', 'Same last column: equivalent. All T: tautology. All F: contradiction.', 'Two statements are equivalent when their last columns match. De Morgan: $\\neg(p\\land q)\\equiv\\neg p\\lor\\neg q$. Dual: change $\\land$ with $\\lor$ and T with F, leave $\\neg$ alone.', [
  B('Lamp 1 shows ¬(p ∧ q). Build lamp 2 so that it always agrees.', [['p', 'p', 0, 1, 1, 1, on], ['q', 'q', 0, 1, 1, 0, on], ['c', 'Lamp 2', 0, 2, 1, 0, v => ['¬p ∧ ¬q', '¬p ∨ ¬q', 'p ∨ q'][v]]], [0, 1, 0, 1], (g, p) => {
    const L = [[1, 1], [1, 0], [0, 1], [0, 0]], f = [(a, b) => !a && !b, (a, b) => !a || !b, (a, b) => a || b][p.c], u = Math.min(g.h * 0.062, g.w * 0.045), all = L.every(([a, b]) => !!f(a, b) === !(a && b)); g.put('p', g.w * 0.14, g.h * 0.1, { z: 1.6 }); g.put('q', g.w * 0.28, g.h * 0.1, { z: 1.6 }); g.put('¬(p ∧ q)', g.w * 0.52, g.h * 0.1, { z: 1.4 }); g.put(['¬p ∧ ¬q', '¬p ∨ ¬q', 'p ∨ q'][p.c], g.w * 0.8, g.h * 0.1, { z: 1.4, c: '#2B1FC4' }); L.forEach(([a, b], i) => { const y = 0.25 + i * 0.165, k = g.c; if (a === p.p && b === p.q) { k.beginPath(); k.roundRect(g.w * 0.04, g.h * (y - 0.078), g.w * 0.92, g.h * 0.156, 12); k.fillStyle = K.y; k.fill(); } g.put(yn(a), g.w * 0.14, g.h * y, { z: 1.6, halo: 'transparent' }); g.put(yn(b), g.w * 0.28, g.h * y, { z: 1.6, halo: 'transparent' }); D.lamp(g, !(a && b), 0.52, y, u); D.lamp(g, f(a, b) ? 1 : 0, 0.8, y, u); }); D.tag(g, all ? 'All four rows agree: equivalent' : 'The columns do not agree', 0.5, 0.94, all ? K.Y : K.p, 1.4);
  }, () => [], [
    ['Choose lamp 2 so that every row agrees.', p => p.c === 1, { c: 1 }, 'De Morgan: NOT turns AND into OR.'], ['Highlight the row where both lamps are dark.', p => p.c === 1 && p.p && p.q, { c: 1, p: 1, q: 1 }, 'Only T, T.']]),
  Q('$p\\lor\\neg p$ is', ['a tautology', 'a contradiction', 'a contingency'], 'One of the two is always true.'),
  RULE,
  S('Which type?', ['Tautology', 'Contradiction', 'Contingency'], [['$p\\lor\\neg p$', 0], ['$p\\land\\neg p$', 1], ['$p\\to q$', 2], ['last column T T T T', 0], ['last column F F F F', 1], ['last column T F T T', 2]]),
  Z(12, 'Count the T', 1), Z(12, 'Which type of statement?', 1), Z(12, 'Find the equivalent statement', 2), Z(12, 'Dual of a statement', 1), P('12.17'), P('12.18'), P('12.15'),
  W('impl'), W('distr')]);
})();
