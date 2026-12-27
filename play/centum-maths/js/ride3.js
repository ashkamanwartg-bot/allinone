/* Centum ride: chapters 7 to 9 (applications of derivatives, differentials, integration) */
(() => {
'use strict';
const { sec, stop, B, Q, N, F, M, S, O, X, Z, P, W, RULE, D, near, pi, clamp, fact, C: K } = RK, deg = pi / 180;

/* ==================== 7 ==================== */
sec(7, 'Using derivatives', '');
stop('rate', 'How fast is it changing?', 'Write the equation, differentiate with time, then put the numbers in.', 'Differentiate both sides with respect to $t$: $x^2$ becomes $2x\\frac{dx}{dt}$. Put the values in only after differentiating. A minus rate means it is getting smaller.', [
  B('A 17 m ladder. Its foot slides away at 5 m per second. Move the foot.', [['x', 'Foot from the wall', 1, 16.5, 0.5, 4]], [-3, 19, -1.5, 18, { eq: 1 }], (g, p) => {
    const y = Math.sqrt(289 - p.x ** 2), v = 5 * p.x / y; g.poly([[-3, -1.5], [0, -1.5], [0, 18], [-3, 18]], { fill: K.o, w: 4 }); g.line(0, 0, 19, 0, K.K, 6); g.line(p.x, 0, 0, y, K.K, 16); g.line(p.x, 0, 0, y, K.Y, 10); g.arrow(p.x, 0.6, p.x + 2.5, 0.6, K.T, 8); g.arrow(0.8, y, 0.8, y - Math.min(v * 0.5, y), K.P, 9); g.text('5 m/s', p.x + 1.5, 0.6, { dy: 1.2, z: 1.2, c: '#0B6B60' }); g.text(`${D.n(v)} m/s`, 0.8, y, { dx: 2.6, dy: 0.4, z: 1.5, c: '#B3124F' }); g.text('17', p.x / 2, y / 2, { dx: 1.2, dy: 0.7, z: 1.3 });
  }, p => { const y = Math.sqrt(289 - p.x ** 2); return [['x', D.n(p.x)], ['y', D.n(y)], ['dy/dt', D.n(-5 * p.x / y)]]; }, [
    ['Put the foot 8 m from the wall.', p => p.x === 8, { x: 8 }, 'Then y = 15 and the top falls at 8/3 = 2.67 m/s.'], ['Find where the top falls exactly as fast as the foot moves, about 5 m/s.', p => p.x === 12, { x: 12 }, 'When x and y are equal, both speeds are the same.'], ['Make the top fall faster than 15 m/s.', p => 5 * p.x / Math.sqrt(289 - p.x ** 2) > 15, { x: 16.5 }, 'Near the ground it races down.']], { m: (p, x) => { p.x = clamp(x, 1, 16.5); } }),
  Q('$x^2+y^2=289$. Differentiate with respect to time.', ['$2x\\frac{dx}{dt}+2y\\frac{dy}{dt}=0$', '$2x+2y=0$', '$2x\\frac{dx}{dt}+2y\\frac{dy}{dt}=289$'], 'Every letter brings its own rate. The constant gives 0.'),
  RULE,
  O('Ripples: the radius grows at 2 cm/s. How fast is the area growing when $r=5$?', ['$A=\\pi r^2$', '$\\frac{dA}{dt}=2\\pi r\\frac{dr}{dt}$', '$r=5,\\ \\frac{dr}{dt}=2$', '$\\frac{dA}{dt}=20\\pi$ sq. cm/s'], 'Equation, differentiate, put in, unit.'),
  Z(7, 'Stone thrown up', 2), Z(7, 'Growing cube', 2), P('7.1'), P('7.4'), W('ripple'), W('ladder')]);

stop('tang', 'Tangent and normal', 'Slope from the derivative. Normal: flip it and change the sign.', 'At $(x_1,y_1)$: $m=\\frac{dy}{dx}$. Tangent $y-y_1=m(x-x_1)$. Normal $y-y_1=-\\frac1m(x-x_1)$. Flat tangent: $m=0$. Upright tangent: $\\frac{dx}{dy}=0$.', [
  B('The curve is y = x³ − 3x² + x − 2. Slide the point along it.', [['x', 'x', -1, 3, 0.25, 1]], [-3, 5, -8, 4], (g, p) => {
    const f = x => x ** 3 - 3 * x * x + x - 2, m = 3 * p.x ** 2 - 6 * p.x + 1, y = f(p.x); D.ax(g, { xt: [-2, 2, 4], gridy: 2 }); g.plot(f, -3, 5, K.I, { w: 7 }); g.line(-3, -3, 4, 4, '#9AA0C4', 4, 1); D.tan(g, p.x, y, m, 1.6, K.P, 7); if (m) D.tan(g, p.x, y, -1 / m * (g.sx / g.sy) ** 2, 1, K.T, 5); g.dot(p.x, y, K.Y, 13); D.tag(g, `slope = ${D.n(m)}`, 0.8, 0.94, m === 1 ? K.Y : '#fff', 1.5);
  }, p => [['Point', `(${D.n(p.x)}, ${D.n(p.x ** 3 - 3 * p.x ** 2 + p.x - 2)})`], ['Slope', D.n(3 * p.x ** 2 - 6 * p.x + 1)]], [
    ['Find a point where the pink tangent is parallel to the dashed line y = x.', p => p.x === 0 || p.x === 2, { x: 0 }, 'Slope 1 at (0, −2).'], ['There is one more such point. Find it.', p => p.x === 2, { x: 2 }, '3x² − 6x + 1 = 1 gives x = 0 and x = 2. The other point is (2, −4).'], ['Find where the slope is the smallest.', p => p.x === 1, { x: 1 }, 'Slope −2 at x = 1, halfway between.']], { m: (p, x) => { p.x = clamp(x, -1, 3); } }),
  Q('The slope of the tangent is $\\frac23$. The slope of the normal is', ['$-\\frac32$', '$\\frac32$', '$-\\frac23$', '$\\frac23$'], 'Flip and change the sign.'),
  RULE,
  Z(7, 'Slope of a tangent', 1), Z(7, 'Equation of a tangent', 2), Z(7, 'Slope of a normal', 1), P('7.7'), P('7.8'),
  F('For $x=7\\cos t,\\ y=2\\sin t$: $\\ \\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}=\\frac{@1}{@2}$', ['2\\cos t', '-7\\sin t'], ['-2\\cos t', '7\\sin t'], 'Differentiate each with $t$, then divide.'),
  W('tan12'), W('tnparam')]);

stop('meet', 'Angle between two curves', 'Angle between curves = angle between their tangents.', '$\\tan\\theta=\\left|\\frac{m_1-m_2}{1+m_1m_2}\\right|$. If $m_1m_2=-1$ they cross at a right angle (orthogonally). If $m_1=m_2$ they touch.', [
  B('Blue is y = x². Slide the pink copy y = (x − s)² and look where they cross.', [['s', 's', 0, 4, 0.5, 2]], [-1.6, 4.6, -0.6, 5], (g, p) => {
    const x = p.s / 2, y = x * x, m1 = 2 * x, m2 = -2 * x; D.ax(g, { xt: [1, 2, 3, 4] }); g.plot(t => t * t, -2, 5, K.I, { w: 7 }); g.plot(t => (t - p.s) ** 2, -2, 7, K.P, { w: 6 }); D.tan(g, x, y, m1, 1, K.K, 5); D.tan(g, x, y, m2, 1, K.K, 5); g.dot(x, y, K.Y, 14); const a = 1 + m1 * m2, an = Math.abs(a) < 1e-9 ? 90 : Math.atan(Math.abs((m1 - m2) / a)) / deg; D.tag(g, `slopes ${D.n(m1)} and ${D.n(m2)}:  angle ${D.n(Math.round(an * 10) / 10)}°`, 0.5, 0.94, '#fff', 1.35);
  }, p => [['m₁ × m₂', D.n(-p.s * p.s)]], [
    ['Make them cross at a right angle.', p => p.s === 1, { s: 1 }, 'Slopes 1 and −1: their product is −1.'], ['Set s = 3, like the exam question.', p => p.s === 3, { s: 3 }, 'Slopes 3 and −3: tan θ = |6 / (1 − 9)| = 3/4.'], ['Make the two curves the same.', p => p.s === 0, { s: 0 }, 'Same slopes, angle 0.']], { m: (p, x) => { p.s = clamp(x, 0, 4); } }),
  Q('First step for the angle between $y=x^2$ and $x=y^2$?', ['Find where they meet', 'Differentiate twice', 'Add the equations'], 'The angle is measured at a meeting point.'),
  RULE,
  O('Angle between $y=x^2$ and $x=y^2$ at $(1,1)$.', ['They meet at $(0,0)$ and $(1,1)$', '$m_1=2x=2$', '$2y\\frac{dy}{dx}=1$, so $m_2=\\frac12$', '$\\tan\\theta=\\left|\\frac{2-\\frac12}{1+1}\\right|=\\frac34$', '$\\theta=\\tan^{-1}\\frac34$'], 'At $(0,0)$ one tangent is flat and one is upright: $\\frac\\pi2$.'),
  N('Two tangents have slopes $3$ and $-2$. Find $\\tan\\theta$.', 1, [['Formula', '$\\left|\\frac{3-(-2)}{1+3(-2)}\\right|$'], ['Work it out', '$\\left|\\frac{5}{-5}\\right|=1$']], 'So the angle is $45^\\circ$.'),
  P('7.9'), W('anglecurves'), W('ortho')]);

stop('rolle', 'Rolle and the mean value', 'Somewhere on the way, your speed equals your average speed.', 'Lagrange: if $f$ is continuous on $[a,b]$ and differentiable in $(a,b)$, some $c$ has $f\'(c)=\\frac{f(b)-f(a)}{b-a}$. Rolle: if also $f(a)=f(b)$, then $f\'(c)=0$.', [
  B('The dashed line joins the two ends. Slide c until the tangent is parallel to it.', [['b', 'Right end b', 3, 6, 1, 6], ['c', 'c', 0, 6, 0.25, 1]], [-0.6, 6.8, -1, 11.6], (g, p) => {
    const f = x => 6 * x - x * x, m = 6 - 2 * p.c, k = f(p.b) / p.b, ok = near(m, k); D.ax(g, { xt: [1, 2, 3, 4, 5, 6], gridy: 2 }); g.plot(f, 0, 6, K.I, { w: 7 }); g.line(0, 0, p.b, f(p.b), K.T, 6, 1); g.dot(0, 0, K.T, 12); g.dot(p.b, f(p.b), K.T, 12); D.tan(g, p.c, f(p.c), m, 1.4, ok ? K.Y : K.P, 9); g.dot(p.c, f(p.c), ok ? K.Y : K.P, 13); D.tag(g, `chord ${D.n(k)}   tangent ${D.n(m)}`, 0.5, 0.06, ok ? K.Y : '#fff', 1.4);
  }, p => [['(f(b) − f(a)) ÷ (b − a)', D.n(6 - p.b)], ['f′(c)', D.n(6 - 2 * p.c)]], [
    ['Keep b = 6, where both ends are equally high. Find c.', p => p.b === 6 && p.c === 3, { b: 6, c: 3 }, 'Flat chord, flat tangent. That is Rolle.'], ['Now set b = 4 and find c.', p => p.b === 4 && p.c === 2, { b: 4, c: 2 }, 'Chord slope 2 and tangent slope 2. That is Lagrange.'], ['Set b = 5 and find c.', p => p.b === 5 && p.c === 2.5, { b: 5, c: 2.5 }, 'For a parabola, c is always in the middle.']], { m: (p, x) => { p.c = clamp(x, 0, 6); } }),
  Q('Rolle’s theorem does not work for $f(x)=|x|$ on $[-1,1]$ because', ['it has a sharp corner at 0', 'the ends are not equal', 'it is never 0'], 'A corner has no single tangent, so it is not differentiable there.'),
  RULE,
  Z(7, "Rolle's theorem", 2), Z(7, 'Mean value theorem', 2), P('7.12'), P('7.13'),
  O('Write a full Rolle answer for $f(x)=x^2-6x$ on $[0,6]$.', ['$f$ is a polynomial, so it is continuous on $[0,6]$ and differentiable in $(0,6)$', '$f(0)=0=f(6)$', 'So there is $c$ with $f\'(c)=0$', '$2c-6=0$', '$c=3\\in(0,6)$'], 'The conditions carry marks. Never skip them.'),
  W('lmvt')]);

stop('taylor', 'Taylor and Maclaurin', 'More terms, longer hug.', '$f(x)=f(a)+\\frac{f\'(a)}{1!}(x-a)+\\frac{f\'\'(a)}{2!}(x-a)^2+\\cdots$. With $a=0$ it is Maclaurin’s series.', [
  B('The blue curve is sin x. The pink one uses only powers of x. Add terms.', [['n', 'Number of terms', 1, 5, 1, 1]], [-7, 7, -2.6, 2.6], (g, p) => {
    D.ax(g, { grid: 1, xt: [[-pi, '−π'], [pi, 'π'], [-2 * pi, '−2π'], [2 * pi, '2π']] }); g.plot(Math.sin, -7, 7, K.I, { w: 9 }); const t = x => { let s = 0; for (let k = 0; k < p.n; k++) s += (-1) ** k * x ** (2 * k + 1) / fact(2 * k + 1); return s; }; g.plot(t, -7, 7, K.P, { w: 6 }); D.big(g, ['x', 'x − x³/3!', 'x − x³/3! + x⁵/5!', 'x − x³/3! + x⁵/5! − x⁷/7!', 'x − x³/3! + x⁵/5! − x⁷/7! + x⁹/9!'][p.n - 1], 0.94, 1.5, '#B3124F');
  }, p => { let s = 0; for (let k = 0; k < p.n; k++) s += (-1) ** k * 3 ** (2 * k + 1) / fact(2 * k + 1); return [['At x = 3', s.toFixed(3).replace('-', '−')], ['sin 3', '0.141']]; }, [
    ['Use two terms.', p => p.n === 2, { n: 2 }, 'x − x³/3! bends down like the sine.'], ['Get so close at x = 3 that the first two decimals fit.', p => p.n === 5, { n: 5 }, 'Five terms give 0.145. The curves lie on top of each other there.']], { fr: (p, d) => { p.n = clamp(p.n + d / 90, 1, 5); } }),
  Q('The Maclaurin series of $e^x$ starts with', ['$1+x+\\frac{x^2}{2!}$', '$x-\\frac{x^3}{3!}$', '$1-\\frac{x^2}{2!}$', '$x+\\frac{x^2}{2}$'], 'All derivatives of $e^x$ at 0 are 1.'),
  RULE,
  M('Match function and series.', [['$\\sin x$', '$x-\\frac{x^3}{3!}+\\cdots$'], ['$\\cos x$', '$1-\\frac{x^2}{2!}+\\cdots$'], ['$e^x$', '$1+x+\\frac{x^2}{2!}+\\cdots$'], ['$\\log(1+x)$', '$x-\\frac{x^2}{2}+\\frac{x^3}{3}-\\cdots$']]),
  F('Expand $f(x)=x^2-3x+2$ about 1: $\\ f(1)=@1,\\ f\'(1)=@2,\\ f\'\'(1)=@3$', ['0', '-1', '2'], ['1', '3', '-3'], 'So $f(x)=-(x-1)+(x-1)^2$.'),
  W('taylor')]);

stop('lhop', 'Limits that look like 0/0', '0 over 0? Differentiate top and bottom, each alone.', 'l’Hôpital: if you get $\\frac00$ or $\\frac\\infty\\infty$, $\\lim\\frac{f}{g}=\\lim\\frac{f\'}{g\'}$. Turn $0\\times\\infty$ and $\\infty-\\infty$ into a fraction first. For powers take $\\log$.', [
  B('Top: sin 3x. Bottom: x. Both reach 0 together. Zoom in.', [['z', 'Zoom', 0, 8, 1, 0]], (g, p) => { const w = 2 / 2 ** p.z; g.view(-w * 0.15, w, -0.35 * w, 2 * w, { box: [0, 0.1, 1, 1] }); }, (g, p) => {
    const w = 2 / 2 ** p.z, x = w * 0.6; D.ax(g, { grid: w / 4, xl: '', yl: '' }); g.plot(t => Math.sin(3 * t), 0, w, K.P, { w: 8 }); g.plot(t => t, 0, w, K.T, { w: 8 }); g.line(x, 0, x, Math.sin(3 * x), K.P, 5); g.line(x, 0, x, x, K.T, 9); g.text('top', x, Math.sin(3 * x), { dy: 0.6, dx: -1.8, z: 1.3, c: '#B3124F' }); g.text('bottom', x, x / 2, { dx: 2.2, z: 1.3, c: '#0B6B60' }); D.big(g, `top ÷ bottom = ${(Math.sin(3 * x) / x).toFixed(3).replace('-', '−')}`, 0.05, 1.7);
  }, p => { const x = 1.2 / 2 ** p.z; return [['x', x.toFixed(4)], ['Ratio', (Math.sin(3 * x) / x).toFixed(3).replace('-', '−')]]; }, [
    ['Zoom in until the ratio settles near one number.', p => p.z >= 6, { z: 7 }, 'It settles at 3. Up close both curves are straight, so only their slopes matter: 3 and 1.']]),
  Q('$\\lim\\limits_{x\\to0}\\frac{\\sin5x}{x}=$', ['$5$', '$1$', '$0$', '$\\frac15$'], 'Slopes at 0: 5 and 1.'),
  RULE,
  S('Which form is it?', ['0/0', '∞/∞', '0 × ∞', 'Not a problem'], [['$\\frac{1-\\cos x}{x^2},\\ x\\to0$', 0], ['$\\frac{x}{e^x},\\ x\\to\\infty$', 1], ['$x\\log x,\\ x\\to0^+$', 2], ['$\\frac{x^2-1}{x+2},\\ x\\to1$', 3], ['$\\frac{\\log x}{x-1},\\ x\\to1$', 0]], 'Always check the form first. The rule works only for the first two.'),
  F('$\\lim\\limits_{x\\to0}\\frac{1-\\cos x}{x^2}=\\lim\\frac{@1}{2x}=\\lim\\frac{@2}{2}=@3$', ['\\sin x', '\\cos x', '\\tfrac12'], ['-\\sin x', '1', '0'], 'Two times $\\frac00$, so use the rule two times.'),
  N('$\\lim\\limits_{x\\to1}\\frac{x^2-3x+2}{x^2-4x+3}=$ ?', 0.5, [['Form', '$\\frac00$'], ['Differentiate', '$\\frac{2x-3}{2x-4}$'], ['Put $x=1$', '$\\frac{-1}{-2}=\\frac12$']]),
  P('7.10'), W('cosx2'), W('sinx1')]);

stop('mono', 'Climbing and falling', 'Slope plus: climbing. Slope minus: falling. Slope zero: stop and look.', '$f\'>0$: increasing. $f\'<0$: decreasing. If $f\'$ goes $+$ to $-$ at $c$: local maximum. If $-$ to $+$: local minimum.', [
  B('Drive over the hills. The curve is y = 4x³ + 3x² − 6x + 1.', [['x', 'x', -1.75, 1.25, 0.25, -1.75]], [-2, 1.5, -5, 8.4], (g, p) => {
    const f = x => 4 * x ** 3 + 3 * x * x - 6 * x + 1, d = x => 12 * x * x + 6 * x - 6, m = d(p.x), t = Math.atan(m * g.sy / g.sx), k = g.c, X0 = g.X(p.x), Y0 = g.Y(f(p.x)); D.ax(g, { xt: [-1, [0.5, '½'], 1], gridy: 2 }); g.plot(f, -2, -1, K.T, { w: 9 }); g.plot(f, -1, 0.5, K.P, { w: 9 }); g.plot(f, 0.5, 1.5, K.T, { w: 9 }); k.save(); k.translate(X0, Y0); k.rotate(-t); const s = g.f * 1.1; k.fillStyle = K.Y; g.pen(K.K, 4); k.beginPath(); k.roundRect(-s * 1.2, -s * 1.7, s * 2.4, s * 1.2, 8); k.fill(); k.stroke(); k.fillStyle = K.K; for (const q of [-0.7, 0.7]) { k.beginPath(); k.arc(q * s, -s * 0.38, s * 0.36, 0, 7); k.fill(); } k.restore();
    D.tag(g, m > 0 ? 'climbing: slope +' : m < 0 ? 'falling: slope −' : 'flat: slope 0', 0.62, 0.94, m > 0 ? K.t : m < 0 ? K.p : K.Y, 1.4);
  }, p => [['Height', D.n(4 * p.x ** 3 + 3 * p.x ** 2 - 6 * p.x + 1)], ['Slope', D.n(12 * p.x ** 2 + 6 * p.x - 6)]], [
    ['Stop on top of the hill.', p => p.x === -1, { x: -1 }, 'Climbing before, falling after: local maximum, height 6.'], ['Stop at the bottom of the valley.', p => p.x === 0.5, { x: 0.5 }, 'Falling before, climbing after: local minimum, height −0.75.'], ['Find any place where you are falling.', p => p.x > -1 && p.x < 0.5, { x: 0 }, 'Everywhere between −1 and ½ the slope is minus.']], { m: (p, x) => { p.x = clamp(x, -1.75, 1.25); } }),
  Q('$f\'(x)=(x-1)(x-4)$. Where is $f$ falling?', ['between 1 and 4', 'before 1', 'after 4', 'everywhere'], 'Only there the two brackets have different signs.'),
  RULE,
  O('Find intervals and turning points. Tap the method in order.', ['Find $f\'(x)$', 'Solve $f\'(x)=0$', 'Mark these points on a number line', 'Test the sign of $f\'$ in each gap', 'Name increasing, decreasing, maximum, minimum'], 'Make a small table. Examiners love it.'),
  Z(7, 'Decreasing interval', 2), Z(7, 'Local maximum value', 2), P('7.11'), P('7.16'), W('incr'), W('logxx')]);

stop('bend', 'Smile or frown', 'f″ plus: a smile. f″ minus: a frown. It changes at the inflection point.', '$f\'\'>0$: concave up. $f\'\'<0$: concave down. A point of inflection needs $f\'\'$ to change its sign. Second derivative test: $f\'(c)=0,\\ f\'\'(c)<0$ is a maximum, $f\'\'(c)>0$ a minimum.', [
  B('The curve is y = x³ − 3x² + 3. Slide the bowl along.', [['x', 'x', -1, 3, 0.25, -0.5]], [-1.6, 3.6, -3, 5], (g, p) => {
    const f = x => x ** 3 - 3 * x * x + 3, m = 3 * p.x ** 2 - 6 * p.x, s = 6 * p.x - 6; D.ax(g, { xt: [-1, 1, 2, 3] }); g.plot(f, -1.6, 1, K.P, { w: 9 }); g.plot(f, 1, 3.6, K.T, { w: 9 }); const L = []; for (let i = -10; i <= 10; i++) { const h = i * 0.055; L.push([p.x + h, f(p.x) + m * h + s * h * h / 2]); } g.poly(L, { close: false, c: K.K, w: 15 }); g.poly(L, { close: false, c: K.Y, w: 10 }); g.dot(p.x, f(p.x), '#fff', 10); D.tag(g, s > 0 ? 'f″ is plus: smile' : s < 0 ? 'f″ is minus: frown' : 'f″ = 0 and it changes', 0.6, 0.06, s > 0 ? K.t : s < 0 ? K.p : K.Y, 1.4);
  }, p => [['f′', D.n(3 * p.x ** 2 - 6 * p.x)], ['f″', D.n(6 * p.x - 6)]], [
    ['Find the point where a frown turns into a smile.', p => p.x === 1, { x: 1 }, 'The point of inflection: f″ = 6x − 6 = 0 at x = 1.'], ['Find a flat place inside the frown.', p => p.x === 0, { x: 0 }, 'f′ = 0 and f″ = −6: a maximum.'], ['Find the flat place inside the smile.', p => p.x === 2, { x: 2 }, 'f′ = 0 and f″ = 6: a minimum.']], { m: (p, x) => { p.x = clamp(x, -1, 3); } }),
  Q('$y=x^4$ has $f\'\'(0)=0$. Is $x=0$ a point of inflection?', ['No, $f\'\'$ does not change sign', 'Yes, always', 'Yes, because it is flat'], '$12x^2$ is plus on both sides. It smiles everywhere.'),
  RULE,
  Z(7, 'Point of inflection', 2), P('7.19'), P('7.20'),
  S('What is at $x=c$?', ['Maximum', 'Minimum', 'Cannot tell yet'], [['$f\'(c)=0,\\ f\'\'(c)=-4$', 0], ['$f\'(c)=0,\\ f\'\'(c)=7$', 1], ['$f\'(c)=0,\\ f\'\'(c)=0$', 2], ['$f\'$ goes $+$ to $-$', 0], ['$f\'$ goes $-$ to $+$', 1]]),
  W('fullcubic')]);

stop('opti', 'The best possible', 'One formula with one letter. Then slope zero.', 'Write what you want as a function of one variable. Solve $f\'(x)=0$. Check with $f\'\'$. Answer the question that was asked, with its unit.', [
  B('Fold a box from a 12 by 12 sheet. Cut a square of side x from each corner.', [['x', 'Cut x', 0.5, 5.5, 0.5, 4.5]], (g) => { g.view(0, 12, 0, 12, { eq: 1, box: [0, 0.05, 0.46, 0.95] }); }, (g, p) => {
    const x = p.x, v = x * (12 - 2 * x) ** 2; g.poly([[0, 0], [12, 0], [12, 12], [0, 12]], { fill: K.y, w: 4 }); [[0, 0], [12 - x, 0], [0, 12 - x], [12 - x, 12 - x]].forEach(([a, b]) => g.poly([[a, b], [a + x, b], [a + x, b + x], [a, b + x]], { fill: K.P, w: 4 })); g.poly([[x, x], [12 - x, x], [12 - x, 12 - x], [x, 12 - x]], { fill: K.Y, w: 3, dash: 1 }); g.text(D.n(12 - 2 * x), 6, x, { dy: 1, z: 1.3 }); g.view(0, 6, 0, 140, { box: [0.5, 0.05, 1, 0.95] }); g.axes({ grid: 1, gridy: 20, xt: [2, 4, 6], yt: [64, 128], xl: 'x', yl: 'volume' }); g.plot(t => t * (12 - 2 * t) ** 2, 0, 6, K.I, { w: 6 }); g.line(x, 0, x, v, K.P, 4, 1); g.dot(x, v, K.Y, 14); g.text(D.n(v), x, v, { dy: 1.3, z: 1.5, c: '#2B1FC4' });
  }, p => [['Volume', D.n(p.x * (12 - 2 * p.x) ** 2)]], [
    ['Find the cut that makes the biggest box.', p => p.x === 2, { x: 2 }, 'x = 2 gives volume 128. On the graph the slope is 0 there.'], ['Make a box of volume exactly 100.', p => p.x === 1, { x: 1 }, '1 × 10 × 10 = 100. Not the best use of the sheet.']], { m: (p, x) => { if (x > 0 && x < 6) p.x = clamp(x, 0.5, 5.5); } }),
  Q('$V=x(12-2x)^2$. To find the best $x$ solve', ['$V\'(x)=0$', '$V(x)=0$', '$V\'\'(x)=0$'], 'At the top the slope is zero.'),
  RULE,
  O('Two positive numbers add to 12. Make their product as big as possible.', ['Numbers $x$ and $12-x$', '$P=12x-x^2$', '$P\'=12-2x=0$', '$x=6$', '$P\'\'=-2<0$, so it is a maximum', 'The numbers are 6 and 6']),
  Z(7, 'Best rectangle', 2), P('7.18'), P('7.14'), W('sum12'), W('page24')]);

stop('asym', 'Asymptotes and sketching', 'Same power on top: divide the leaders. One more on top: a slanting line.', 'Upright: the bottom is 0. Flat: limit as $x\\to\\pm\\infty$. If the top has one power more, divide: the quotient is the slant asymptote.', [
  B('The curve is y = (3x² + c) / (x² − 4). Travel along it.', [['x', 'x', -20, 20, 0.5, 5], ['c', 'c', -8, 8, 1, 2]], (g, p) => { const a = Math.max(9, Math.abs(p.x) * 1.12); g.view(-a, a, -7, 12); }, (g, p) => {
    const f = x => (3 * x * x + p.c) / (x * x - 4), a = Math.max(9, Math.abs(p.x) * 1.12), y = f(p.x); D.ax(g, { grid: a > 12 ? 5 : 2, xt: [-2, 2] }); g.line(-a, 3, a, 3, K.T, 6, 1); g.line(-2, -7, -2, 12, K.O, 6, 1); g.line(2, -7, 2, 12, K.O, 6, 1); g.plot(f, -a, -2.02, K.I, { w: 7, n: 500 }); g.plot(f, -1.98, 1.98, K.I, { w: 7, n: 500 }); g.plot(f, 2.02, a, K.I, { w: 7, n: 500 }); if (Number.isFinite(y)) g.dot(p.x, clamp(y, -7, 12), K.Y, 14); D.tag(g, Number.isFinite(y) ? `y = ${y.toFixed(3).replace('-', '−')}` : 'no value here', 0.5, 0.95, '#fff', 1.4);
  }, p => { const y = (3 * p.x * p.x + p.c) / (p.x * p.x - 4); return [['x', D.n(p.x)], ['y', Number.isFinite(y) ? y.toFixed(3).replace('-', '−') : 'none']]; }, [
    ['Go far out until y is closer than 0.05 to its flat line.', p => Math.abs((3 * p.x * p.x + p.c) / (p.x * p.x - 4) - 3) < 0.05, { x: 20, c: 2 }, 'y goes to 3 = 3x² ÷ x². That is the horizontal asymptote.'], ['Find a place where the curve has no value.', p => Math.abs(p.x) === 2, { x: 2, c: 2 }, 'The bottom x² − 4 is 0. Vertical asymptote.']], { m: (p, x) => { p.x = clamp(x, -20, 20); } }),
  Q('$y=\\frac{x^2-6x+7}{x+5}$ has', ['a slant asymptote', 'a flat asymptote', 'no asymptote'], 'The top has one power more than the bottom.'),
  RULE,
  Z(7, 'Horizontal asymptote', 2),
  F('$\\frac{x^2-6x+7}{x+5}=x@1+\\frac{@2}{x+5}$, so the slant asymptote is $y=x@1$', ['-11', '62'], ['+1', '-6', '7'], '$(x+5)(x-11)=x^2-6x-55$, and $-55+62=7$.'),
  O('Sketch a curve: tap the checklist in order.', ['Domain', 'Where it cuts the axes', 'Critical points, up and down', 'Concavity and inflection', 'Asymptotes', 'Draw and mark everything']),
  W('slant'), W('sketchlog')]);

/* ==================== 8 ==================== */
sec(8, 'Differentials', '');
stop('dif', 'dy: follow the tangent', 'Stay on the tangent for a small step. It is almost the curve.', '$dy=f\'(x)\\,dx$. Linear approximation: $f(x)\\approx f(x_0)+f\'(x_0)(x-x_0)$.', [
  B('The curve is y = √x. Start at 9 and take a step h.', [['h', 'Step h', -5, 7, 0.5, 5]], [3, 17, 1.6, 4.4], (g, p) => {
    const x = 9 + p.h, y = 3 + p.h / 6, r = Math.sqrt(x); g.axes({ grid: 1, gridy: 0.5, xt: [4, 9, 16], x: 1, y: 0 }); g.plot(Math.sqrt, 3, 17, K.I, { w: 7 }); g.line(3, 2, 17, 3 + 8 / 6, K.P, 6); g.dot(9, 3, K.K, 9); g.line(x, r, x, y, K.O, 12); g.dot(x, r, K.I, 11); g.dot(x, y, K.P, 11); g.text('error', x, (r + y) / 2, { dx: 2, z: 1.1, c: '#A34400' }); D.tag(g, `√${D.n(x)} ≈ 3 ${p.h < 0 ? '−' : '+'} ${Math.abs(p.h)} × 1/6 = ${y.toFixed(3)}`, 0.5, 0.07, '#fff', 1.4);
  }, p => [['Real', Math.sqrt(9 + p.h).toFixed(3)], ['Tangent', (3 + p.h / 6).toFixed(3)], ['Error', (3 + p.h / 6 - Math.sqrt(9 + p.h)).toFixed(3)]], [
    ['Estimate √9.5 with the tangent.', p => p.h === 0.5, { h: 0.5 }, '3 + 0.5/6 = 3.083. The error is about 0.001.'], ['Make the error bigger than 0.15.', p => 3 + p.h / 6 - Math.sqrt(9 + p.h) > 0.15, { h: 7 }, 'A big step leaves the curve far behind. Use small steps only.'], ['Estimate √8.', p => p.h === -1, { h: -1 }, '3 − 1/6 = 2.833. The real value is 2.828.']], { m: (p, x) => { p.h = clamp(x - 9, -5, 7); } }),
  Q('To estimate $\\sqrt[3]{123}$ start from', ['$125$', '$100$', '$123$', '$120$'], '$5^3=125$ is close and easy.'),
  RULE,
  Z(8, 'Find dy', 2),
  F('$\\sqrt[3]{123}$: $\\ x_0=@1,\\ dx=@2,\\ f\'(x_0)=\\frac{1}{3\\times25}=@3$', ['125', '-2', '\\tfrac{1}{75}'], ['123', '2', '\\tfrac{1}{25}'], '$5-\\frac{2}{75}=4.973$.'),
  Z(8, 'Square root by tangent', 2), P('8.11'), P('8.13'), W('root15'), W('dfx')]);

stop('err', 'Errors', 'Relative error: divide by the value. Percentage: times 100.', 'Absolute error $=|$actual $-$ approximate$|$. Relative error $=\\frac{\\text{absolute}}{\\text{actual}}$. Percentage error $=$ relative $\\times100$. For $y=x^n$ the percentage error is multiplied by $n$.', [
  B('A square plate has side 10. The side is measured with a small error e.', [['e', 'Error in the side', 0, 1, 0.1, 0.8]], [-1, 14.5, -1, 11.8, { eq: 1 }], (g, p) => {
    const e = p.e * 1.6; g.poly([[0, 0], [9, 0], [9, 9], [0, 9]], { fill: K.y, w: 4 }); if (e) { g.poly([[9, 0], [9 + e, 0], [9 + e, 9], [9, 9]], { fill: K.P, w: 3 }); g.poly([[0, 9], [9, 9], [9, 9 + e], [0, 9 + e]], { fill: K.P, w: 3 }); g.poly([[9, 9], [9 + e, 9], [9 + e, 9 + e], [9, 9 + e]], { fill: K.O, w: 3 }); } g.text('100', 4.5, 4.5, { z: 2.4 }); g.text(`2 × 10 × ${D.n(p.e)}`, 4.5, 9 + e / 2, { z: 1.2 }); g.text(`e² = ${D.n(p.e ** 2)}`, 9 + e, 9 + e / 2, { dx: 2.6, z: 1.15, c: '#A34400' });
  }, p => [['Real extra', D.n(20 * p.e + p.e ** 2)], ['dA = 2x·e', D.n(20 * p.e)], ['Percent', D.n(20 * p.e) + '%']], [
    ['Make the pink strips add exactly 6 to the area (dA = 6).', p => near(p.e, 0.3), { e: 0.3 }, 'dA = 2 × 10 × 0.3 = 6. The tiny orange corner is 0.09, so we ignore it.'], ['The side is 1% wrong. How wrong is the area?', p => near(p.e, 0.1), { e: 0.1 }, '2%. For x² the percentage doubles.']], { m: (p, x) => { p.e = clamp((x - 9) / 1.6, 0, 1); } }),
  Q('The radius of a sphere is 1% too big. Its volume is about', ['3% too big', '1% too big', '9% too big'], '$V$ has $r^3$, so times 3.'),
  RULE,
  F('$r=10,\\ dr=0.02$: $\\ dA=2\\pi r\\,dr=@1\\pi$, relative error $=\\frac{0.4\\pi}{100\\pi}=@2$, percentage $=@3$', ['0.4', '0.004', '0.4\\%'], ['0.2', '0.04', '4\\%']),
  Z(8, 'Percentage error', 1), Z(8, 'Error in a circle', 1), Z(8, 'Error in a sphere', 1), P('8.1'), P('8.2'), W('plate'), W('pendulum')]);

stop('part', 'Partial derivatives', 'Move one letter. Freeze the other.', '$\\frac{\\partial f}{\\partial x}$: treat $y$ as a number. $\\frac{\\partial f}{\\partial y}$: treat $x$ as a number. For smooth functions $f_{xy}=f_{yx}$. Harmonic: $f_{xx}+f_{yy}=0$.', [
  B('A hill z = 9 − x² − y². Walk along x with y frozen.', [['x', 'x', -2, 2, 0.5, -1], ['y', 'y (frozen)', -2, 2, 0.5, 0]], [-4.6, 4.6, -2.6, 5.6, { eq: 1 }], (g, p) => {
    const T0 = 0.6, L = 0.5, h = (x, y) => (9 - x * x - y * y) * 0.5, pt = (x, y) => [x * 1.4, y * 1.4, h(x, y)]; D.floor(g, 3, T0, L); for (let i = -4; i <= 4; i++) { const a = [], b = []; for (let j = -8; j <= 8; j++) { a.push(D.p3(pt(i / 2, j / 4), T0, L)); b.push(D.p3(pt(j / 4, i / 2), T0, L)); } g.poly(a, { close: false, c: '#4B3BFF66', w: 2.5 }); g.poly(b, { close: false, c: '#4B3BFF66', w: 2.5 }); } const c = []; for (let j = -8; j <= 8; j++) c.push(D.p3(pt(j / 4, p.y), T0, L)); g.poly(c, { close: false, c: K.K, w: 12 }); g.poly(c, { close: false, c: K.T, w: 8 }); const m = -2 * p.x * 0.5, q = u => [(p.x + u) * 1.4, p.y * 1.4, h(p.x, p.y) + m * u]; D.l3(g, q(-0.9), q(0.9), K.P, 9, 0, T0, L); g.dot(...D.p3(pt(p.x, p.y), T0, L), K.Y, 14); D.tag(g, `slope along x = −2x = ${D.n(-2 * p.x)}`, 0.5, 0.95, K.Y, 1.4);
  }, p => [['∂z/∂x', D.n(-2 * p.x)], ['∂z/∂y', D.n(-2 * p.y)]], [
    ['Find where the walk along x is flat, with y = 1.', p => p.x === 0 && p.y === 1, { x: 0, y: 1 }, '∂z/∂x = 0 at x = 0. y had no say in it.'], ['Make the slope along x equal −3.', p => p.x === 1.5, { x: 1.5, y: 1 }, '−2 × 1.5 = −3.'], ['Make both partial derivatives 0.', p => !p.x && !p.y, { x: 0, y: 0 }, 'The top of the hill.']]),
  Q('$f=x^2y^3$. $\\frac{\\partial f}{\\partial x}=$', ['$2xy^3$', '$3x^2y^2$', '$6xy^2$', '$2x$'], '$y^3$ stays, like a number.'),
  RULE,
  Z(8, 'Partial derivative', 2), Z(8, 'Mixed partial derivative', 2),
  M('$f(x,y)=e^{xy}$. Match.', [['$f_x$', '$ye^{xy}$'], ['$f_y$', '$xe^{xy}$'], ['$f_{xy}$', '$(1+xy)e^{xy}$'], ['$f_{xx}$', '$y^2e^{xy}$']]),
  P('8.3'), P('8.5'), Z(8, 'Make it harmonic', 1), W('fxtan'), W('logsum')]);

stop('chain', 'Chain rule with two roads', 'Follow every road down to t. Multiply along a road, add the roads.', 'If $w=f(x,y)$ and $x,y$ depend on $t$: $\\frac{dw}{dt}=\\frac{\\partial w}{\\partial x}\\frac{dx}{dt}+\\frac{\\partial w}{\\partial y}\\frac{dy}{dt}$.', [
  B('w = x²y with x = 2t and y = t + 1, at t = 1. Open the roads one by one.', [['a', 'Road through x', 0, 1, 1, 0, v => v ? 'open' : 'closed'], ['b', 'Road through y', 0, 1, 1, 0, v => v ? 'open' : 'closed']], [0, 10, 0, 10], (g, p) => {
    const e = (x1, y1, x2, y2, on, c, s, dx) => { g.line(x1, y1, x2, y2, K.K, on ? 18 : 8); g.line(x1, y1, x2, y2, on ? c : '#D7DBEE', on ? 12 : 4); g.text(s, (x1 + x2) / 2, (y1 + y2) / 2, { dx, z: 1.35, c: on ? K.K : '#6B7090' }); }; e(5, 8.6, 2.4, 5, p.a, K.T, '2xy = 8', -2.6); e(2.4, 5, 5, 1.4, p.a, K.T, 'dx/dt = 2', -2.8); e(5, 8.6, 7.6, 5, p.b, K.P, 'x² = 4', 2.4); e(7.6, 5, 5, 1.4, p.b, K.P, 'dy/dt = 1', 2.8); [[5, 8.6, 'w', K.Y], [2.4, 5, 'x', K.t], [7.6, 5, 'y', K.p], [5, 1.4, 't', K.o]].forEach(([x, y, s, c]) => { g.dot(x, y, c, 26); g.text(s, x, y, { z: 1.7, halo: 'transparent' }); }); D.big(g, p.a && p.b ? '16 + 4 = 20' : p.a ? '8 × 2 = 16' : p.b ? '4 × 1 = 4' : 'dw/dt = ?', 0.52, 1.6);
  }, p => [['Sum so far', String((p.a ? 16 : 0) + (p.b ? 4 : 0))]], [
    ['Open only the road through x.', p => p.a && !p.b, { a: 1, b: 0 }, 'Multiply along the road: 8 × 2 = 16.'], ['Now open every road from w to t.', p => p.a && p.b, { a: 1, b: 1 }, 'Add the roads: 16 + 4 = 20.']]),
  Q('$w=f(x,y,z)$ and all three depend on $t$. How many roads?', ['3', '1', '2', '9'], 'One road for each letter in the middle.'),
  RULE,
  F('$u=x^2y,\\ x=e^t,\\ y=\\sin t$: $\\ \\frac{du}{dt}=@1\\cdot e^t+@2\\cdot@3$', ['2xy', 'x^2', '\\cos t'], ['2x', 'y', '\\sin t'], 'At the end write $x$ and $y$ with $t$.'),
  Z(8, 'Chain rule', 2), P('8.10'), W('dudt')]);

stop('euler', 'Homogeneous functions', 'Zoom by λ. The whole thing grows by λ to the power n.', '$f(\\lambda x,\\lambda y)=\\lambda^nf(x,y)$ means homogeneous of degree $n$. Euler: $x\\frac{\\partial f}{\\partial x}+y\\frac{\\partial f}{\\partial y}=nf$.', [
  B('f = x² + xy at the point (2, 1). Zoom the point and watch f.', [['l', 'λ', 1, 4, 1, 1]], [-0.5, 9.5, -0.6, 6.4, { eq: 1 }], (g, p) => {
    D.ax(g); g.line(0, 0, 9.4, 4.7, '#9AA0C4', 4, 1); const x = 2 * p.l, y = p.l; g.poly([[0, 0], [x, 0], [x, x > 6.3 ? 6.3 : x], [0, x > 6.3 ? 6.3 : x]], { fill: K.y, a: 0.5, w: 2 }); g.poly([[0, 0], [x, 0], [x, y], [0, y]], { fill: K.T, a: 0.5, w: 3 }); g.dot(x, y, K.P, 15); g.text(`(${x}, ${y})`, x, y, { dy: 1.3, z: 1.4 }); D.big(g, `f = ${x}² + ${x}×${y} = ${x * x + x * y} ${p.l === 1 ? '' : ` = ${p.l}² × 6`}`, 0.94, 1.6);
  }, p => [['f', String(6 * p.l * p.l)], ['Bigger by', '× ' + p.l * p.l]], [
    ['Make f exactly 9 times as big.', p => p.l === 3, { l: 3 }, 'λ = 3 and 3² = 9, so the degree is 2.'], ['Make f = 24.', p => p.l === 2, { l: 2 }, '4 times 6.']], { m: (p, x) => { p.l = clamp(Math.round(x / 2), 1, 4); } }),
  Q('The degree of $\\frac{x^3+y^3}{x+y}$ is', ['$2$', '$3$', '$4$', '$1$'], '3 on top, 1 below.'),
  RULE,
  Z(8, 'Degree of a homogeneous function', 3),
  F('$u=\\sin^{-1}\\left(\\frac{x+y}{\\sqrt x+\\sqrt y}\\right)$: $\\ \\sin u$ has degree $@1$. Euler on $f=\\sin u$: $\\ x u_x+y u_y=@2\\tan u$', ['\\tfrac12', '\\tfrac12'], ['1', '2'], 'Work with $f=\\sin u$, then divide by $\\cos u$.'),
  Q('Which one is not homogeneous?', ['$x^2+y$', '$x^2+xy$', '$\\frac xy$', '$\\sqrt{x^2+y^2}$'], 'Powers 2 and 1 do not match.'),
  W('euler32'), W('homog1')]);

/* ==================== 9 ==================== */
sec(9, 'Integration', '');
stop('strip', 'Add up thin strips', 'Many thin strips make the area.', '$\\int_a^bf(x)\\,dx=\\lim\\limits_{n\\to\\infty}\\sum f(x_i)\\,\\Delta x=F(b)-F(a)$. Below the axis the integral counts as minus.', [
  B('The area under y = x² from 0 to 3. Use more strips.', [['n', 'Strips', 1, 60, 1, 3]], [-0.4, 3.6, -1.2, 10.4], (g, p) => {
    D.ax(g, { xt: [1, 2, 3], gridy: 2 }); const h = 3 / p.n; let s = 0; for (let i = 0; i < p.n; i++) { const x = (i + 1) * h; s += h * x * x; g.poly([[x - h, 0], [x - h, x * x], [x, x * x], [x, 0]], { fill: i % 2 ? K.Y : K.y, w: p.n > 25 ? 1 : 3 }); } g.plot(x => x * x, 0, 3.4, K.I, { w: 7 }); D.tag(g, `strips: ${s.toFixed(2)}    real area: 9`, 0.42, 0.08, s < 9.5 ? K.Y : '#fff', 1.4);
  }, p => { let s = 0; for (let i = 1; i <= p.n; i++) s += (3 / p.n) ** 3 * i * i; return [['Sum', s.toFixed(2)], ['Too much by', (s - 9).toFixed(2)]]; }, [
    ['Get the total below 10.', p => { let s = 0; for (let i = 1; i <= p.n; i++) s += (3 / p.n) ** 3 * i * i; return s < 10; }, { n: 16 }, 'Thinner strips, smaller mistake.'], ['Get closer than 0.3 to the real area.', p => { let s = 0; for (let i = 1; i <= p.n; i++) s += (3 / p.n) ** 3 * i * i; return s < 9.3; }, { n: 50 }, 'With endless strips the total is exactly 9 = 3³/3.']], { fr: (p, d) => { p.n = clamp(p.n + d / 8, 1, 60); } }),
  Q('$\\int_0^3x^2dx=$', ['$\\left[\\frac{x^3}{3}\\right]_0^3=9$', '$[2x]_0^3=6$', '$\\left[x^3\\right]_0^3=27$'], 'Undo the derivative, then top minus bottom.'),
  RULE,
  Z(9, 'Power rule with limits', 2),
  F('$\\int_0^1f(x)\\,dx=\\lim\\limits_{n\\to\\infty}\\frac{@1}{n}\\sum\\limits_{r=1}^nf\\left(\\frac{@2}{n}\\right)$', ['1', 'r'], ['n', '2'], 'Width of a strip times its height.'),
  P('9.2'), P('9.7')]);

stop('sym', 'Fold it in the middle', 'Odd cancels to 0. Even doubles.', 'On $[-a,a]$: if $f(-x)=-f(x)$ (odd) the integral is $0$. If $f(-x)=f(x)$ (even) it is $2\\int_0^a f(x)\\,dx$.', [
  B('Choose a function and fold the page at 0.', [['f', 'Function', 0, 3, 1, 0, v => ['x³', 'x²', 'sin x', 'cos x'][v]], ['u', 'Fold', 0, 10, 1, 0]], [-2.2, 2.2, -2.4, 2.4], (g, p) => {
    const f = [x => x ** 3 / 3, x => x * x / 2, Math.sin, Math.cos][p.f], a = 1.5, k = Math.cos(p.u / 10 * pi); D.ax(g, { grid: 0.5, xt: [[-a, '−a'], [a, 'a']] }); g.area(x => Math.max(0, f(x)), () => 0, 0, a, K.Y, 0.75); g.area(() => 0, x => Math.min(0, f(x)), 0, a, K.P, 0.75); const L = [], up = p.f === 1 || p.f === 3; for (let i = 0; i <= 60; i++) { const x = -a * i / 60; L.push([x * k, f(x)]); } g.poly([...L, [-a * k, 0], [0, 0]], { fill: up ? K.T : K.P, a: 0.65, w: 3 }); g.plot(f, 0, a, K.I, { w: 7 }); D.tag(g, up ? 'Even: the halves match, so double one' : 'Odd: plus and minus cancel, so 0', 0.5, 0.94, up ? K.t : K.p, 1.3);
  }, p => [['Total', p.f === 0 || p.f === 2 ? '0' : 'twice one half']], [
    ['Fold x³ completely. Do the two halves cancel?', p => p.f === 0 && p.u === 10, { f: 0, u: 10 }, 'One half is above and one below. Total 0.'], ['Fold cos x completely.', p => p.f === 3 && p.u === 10, { f: 3, u: 10 }, 'Both halves lie above. Total: twice one half.']]),
  Q('$\\int_{-2}^{2}x^5\\,dx=$', ['$0$', '$\\frac{64}{3}$', '$2\\int_0^2x^5dx$', '$32$'], '$x^5$ is odd.'),
  RULE,
  S('Odd or even?', ['Odd', 'Even', 'Neither'], [['$x\\cos x$', 0], ['$\\sin^2x\\cos x$', 1], ['$x^3\\sin x$', 1], ['$\\tan x$', 0], ['$x^2+x$', 2], ['$e^{-|x|}$', 1]], 'Put $-x$ in and compare.'),
  Z(9, 'Odd or even?', 1), Z(9, 'Odd part disappears', 2), P('9.4'), P('9.6'), W('gsin')]);

stop('king', 'Turn the page around', 'Replace x by a + b − x. Add. Halve.', '$\\int_a^bf(x)\\,dx=\\int_a^bf(a+b-x)\\,dx$. Call the integral $I$, write it in both ways, add: often $2I=\\int_a^b1\\,dx=b-a$.', [
  B('Blue is √x ÷ (√x + √(5 − x)) from 2 to 3. Pink is its mirror image. Add them.', [['x', 'x', 2, 3, 0.05, 2.2]], [1.85, 3.15, -0.2, 1.3], (g, p) => {
    const f = x => Math.sqrt(x) / (Math.sqrt(x) + Math.sqrt(5 - x)); g.axes({ grid: 0.25, xt: [2, [2.5, '2.5'], 3], y: 0 }); g.poly([[2, 0], [3, 0], [3, 1], [2, 1]], { fill: K.y, a: 0.5, w: 4 }); g.area(f, () => 0, 2, 3, K.I, 0.35); g.plot(f, 2, 3, K.I, { w: 7 }); g.plot(x => f(5 - x), 2, 3, K.P, { w: 6 }); const a = f(p.x); g.line(p.x, 0, p.x, a, K.I, 14); g.line(p.x, a, p.x, 1, K.P, 14); g.text(a.toFixed(2), p.x, a / 2, { dx: -1.8, z: 1.3, c: '#2B1FC4' }); g.text((1 - a).toFixed(2), p.x, (1 + a) / 2, { dx: -1.8, z: 1.3, c: '#B3124F' }); D.big(g, `${a.toFixed(2)} + ${(1 - a).toFixed(2)} = 1`, 0.07, 1.8);
  }, p => { const a = Math.sqrt(p.x) / (Math.sqrt(p.x) + Math.sqrt(5 - p.x)); return [['f(x)', a.toFixed(3)], ['f(5 − x)', (1 - a).toFixed(3)]]; }, [
    ['Go to the place where both curves meet.', p => near(p.x, 2.5), { x: 2.5 }, 'In the middle both are ½.'], ['Go to the right end. Is the sum still 1?', p => p.x === 3, { x: 3 }, 'Always 1. So blue fills half of a 1 by 1 square: I = ½.']], { m: (p, x) => { p.x = clamp(x, 2, 3); } }),
  Q('$\\int_0^{\\pi/2}\\frac{\\sin x}{\\sin x+\\cos x}dx=$', ['$\\frac\\pi4$', '$\\frac\\pi2$', '$1$', '$0$'], 'Half of the length $\\frac\\pi2$.'),
  RULE,
  O('$I=\\int_2^3\\frac{\\sqrt x}{\\sqrt{5-x}+\\sqrt x}dx$. Tap in order.', ['Replace $x$ by $2+3-x=5-x$', '$I=\\int_2^3\\frac{\\sqrt{5-x}}{\\sqrt x+\\sqrt{5-x}}dx$', 'Add: $2I=\\int_2^3\\frac{\\sqrt x+\\sqrt{5-x}}{\\sqrt x+\\sqrt{5-x}}dx$', '$2I=\\int_2^31\\,dx=1$', '$I=\\frac12$']),
  Z(9, 'Mirror property', 2), P('9.10'), W('root5x'), W('sqrttan'), W('logtan')]);

stop('atan', 'The arc tangent form', 'Number squared plus x squared: think tan inverse.', '$\\int\\frac{dx}{a^2+x^2}=\\frac1a\\tan^{-1}\\frac xa$, $\\ \\int\\frac{dx}{\\sqrt{a^2-x^2}}=\\sin^{-1}\\frac xa$. Improper: put $\\tan^{-1}\\infty=\\frac\\pi2$.', [
  B('The area under y = 1/(1 + x²) from 0 to b. Move the wall.', [['b', 'b', 0, 30, 0.5, 2]], (g, p) => { const w = Math.max(6, p.b * 1.1); g.view(-w * 0.06, w, -0.16, 1.25); }, (g, p) => {
    const w = Math.max(6, p.b * 1.1), f = x => 1 / (1 + x * x); g.axes({ grid: w > 12 ? 5 : 1, gridy: 0.5, yt: [1], xl: 'x' }); g.area(f, () => 0, 0, p.b, K.Y, 0.85); g.plot(f, 0, w, K.I, { w: 7 }); g.line(p.b, 0, p.b, Math.max(0.12, f(p.b)), K.P, 8); g.text(`b = ${D.n(p.b)}`, p.b, 0, { dy: -0.9, z: 1.15 }); D.tag(g, `area = ${Math.atan(p.b).toFixed(3)}    π/2 = 1.571`, 0.55, 0.12, '#fff', 1.4);
  }, p => [['tan⁻¹ b', Math.atan(p.b).toFixed(3)]], [
    ['Make the area π/4 = 0.785.', p => p.b === 1, { b: 1 }, 'tan⁻¹ 1 = π/4.'], ['Push the wall so far that the area passes 1.53.', p => Math.atan(p.b) > 1.53, { b: 28 }, 'It creeps up to π/2 and never passes it. An endless area can be finite.']], { m: (p, x) => { p.b = clamp(x, 0, 30); } }),
  Q('$\\int_0^2\\frac{dx}{4+x^2}=$', ['$\\frac\\pi8$', '$\\frac\\pi4$', '$\\frac\\pi2$', '$\\frac12$'], '$\\frac12\\tan^{-1}1$.'),
  RULE,
  Z(9, 'Inverse tangent form', 2), P('9.1'), P('9.15'),
  F('$\\int_0^{\\pi/2}\\frac{dx}{1+5\\cos^2x}$: divide by $@1$, then put $t=@2$. It becomes $\\int_0^{\\infty}\\frac{dt}{@3}$', ['\\cos^2x', '\\tan x', '6+t^2'], ['\\sin^2x', '\\cos x', '1+5t^2'], '$\\sec^2x=1+\\tan^2x$ makes $1+t^2+5=6+t^2$.'),
  W('improper'), W('cos5')]);

stop('wallis', 'Powers of sine: walk down by twos', 'Walk down by twos. Even power ends with π/2, odd power ends with 1.', '$\\int_0^{\\pi/2}\\sin^nx\\,dx=\\frac{n-1}{n}\\cdot\\frac{n-3}{n-2}\\cdots$, ending in $\\frac12\\cdot\\frac\\pi2$ for even $n$ and $\\frac23\\cdot1$ for odd $n$. The same for $\\cos^nx$.', [
  B('The area under y = sinⁿ x from 0 to π/2.', [['n', 'n', 1, 10, 1, 1]], [-0.08, pi / 2 + 0.1, -0.14, 1.25], (g, p) => {
    const f = x => Math.sin(x) ** p.n; g.axes({ grid: 0.25, xt: [[pi / 4, 'π/4'], [pi / 2, 'π/2']], yt: [1] }); g.plot(Math.sin, 0, pi / 2, '#9AA0C4', { dash: 1, w: 3 }); g.area(f, () => 0, 0, pi / 2, p.n % 2 ? K.T : K.Y, 0.75); g.plot(f, 0, pi / 2, K.I, { w: 7 }); let v = p.n % 2 ? 1 : pi / 2, s = []; for (let k = p.n; k > 1; k -= 2) { v *= (k - 1) / k; s.push(`${k - 1}/${k}`); } s.push(p.n % 2 ? '1' : 'π/2'); D.big(g, s.join(' × '), 0.07, 1.7); D.tag(g, `area = ${v.toFixed(3)}`, 0.3, 0.3, '#fff', 1.4);
  }, p => [['Kind', p.n % 2 ? 'odd' : 'even']], [
    ['Show the power whose answer is 3/4 × 1/2 × π/2.', p => p.n === 4, { n: 4 }, 'sin⁴: starts with 3/4 and ends with π/2.'], ['Show the power whose answer is 4/5 × 2/3 × 1.', p => p.n === 5, { n: 5 }, 'sin⁵: odd, so no π.'], ['Go to the exam favourite, power 10.', p => p.n === 10, { n: 10 }, '9/10 × 7/8 × 5/6 × 3/4 × 1/2 × π/2.']], { fr: (p, d) => { p.n = clamp(p.n + d / 45, 1, 10); } }),
  Q('Which answer has a $\\pi$ in it?', ['$\\int_0^{\\pi/2}\\cos^6x\\,dx$', '$\\int_0^{\\pi/2}\\cos^7x\\,dx$', '$\\int_0^{\\pi/2}\\sin^3x\\,dx$'], 'Only even powers end with $\\frac\\pi2$.'),
  RULE,
  F('$\\int_0^{\\pi/2}\\sin^6x\\,dx=\\frac{@1}{6}\\cdot\\frac{3}{@2}\\cdot\\frac12\\cdot@3$', ['5', '4', '\\frac\\pi2'], ['6', '3', '1']),
  Z(9, 'Reduction formula', 2), P('9.12'), P('9.13'), W('sin10')]);

stop('gamma', 'Gamma and beta', 'Power n: write n factorial. Divide by a, one time more than the power.', '$\\int_0^\\infty x^ne^{-ax}dx=\\frac{n!}{a^{n+1}}$, $\\ \\Gamma(n+1)=n!$. $\\ \\int_0^1x^m(1-x)^ndx=\\frac{m!\\,n!}{(m+n+1)!}$.', [
  B('The area under y = xⁿ e⁻ˣ, all the way to infinity.', [['n', 'n', 0, 5, 1, 1]], (g, p) => { const mx = p.n ? (p.n / Math.E) ** p.n : 1; g.view(-0.9, 15, -0.12 * mx, 1.3 * mx); }, (g, p) => {
    const f = x => x ** p.n * Math.exp(-x); g.axes({ grid: 2, gridy: (p.n ? (p.n / Math.E) ** p.n : 1) / 3, xt: [5, 10] }); g.area(f, () => 0, 0, 15, K.Y, 0.85); g.plot(f, 0, 15, K.I, { w: 7 }); g.line(p.n, 0, p.n, f(p.n), K.P, 4, 1); D.big(g, `area = ${p.n > 1 ? Array.from({ length: p.n }, (_, i) => p.n - i).join(' × ') + ' = ' : ''}${fact(p.n)}`, 0.12, 2);
  }, p => [['n!', String(fact(p.n))]], [
    ['Make the area 6.', p => p.n === 3, { n: 3 }, '3! = 6.'], ['Make the area 120.', p => p.n === 5, { n: 5 }, '5! = 120.'], ['Which n also gives area 1, besides 1?', p => p.n === 0, { n: 0 }, '0! = 1.']], { fr: (p, d) => { p.n = clamp(p.n + d / 70, 0, 5); } }),
  Q('$\\int_0^\\infty x^3e^{-2x}dx=$', ['$\\frac{3!}{2^4}$', '$\\frac{3!}{2^3}$', '$\\frac{4!}{2^3}$', '$3!$'], 'One more than the power: $2^{4}$.'),
  RULE,
  Z(9, 'Gamma form', 2), Z(9, 'Beta form', 2), P('9.9'), P('9.14'), P('9.11'), W('beta23'), W('gammaproof')]);

stop('area', 'Area between curves', 'Top minus bottom. Limits where they meet.', 'Area $=\\int_a^b(\\text{top}-\\text{bottom})\\,dx$, or $\\int(\\text{right}-\\text{left})\\,dy$. Always draw, find the meeting points, then integrate.', [
  B('The line y = 2x + 5 and the curve y = x² − 2x. Slide one strip.', [['x', 'Strip at x', -2, 6, 0.5, 0]], [-3.4, 7.4, -3, 19], (g, p) => {
    const l = x => 2 * x + 5, c = x => x * x - 2 * x; D.ax(g, { xt: [-1, 5], gridy: 4 }); g.area(l, c, -1, 5, K.y, 0.9); g.plot(c, -3.4, 7.4, K.I, { w: 7 }); g.plot(l, -3.4, 7.4, K.T, { w: 7 }); const h = l(p.x) - c(p.x), w = 0.22; if (h > 0) g.poly([[p.x - w, c(p.x)], [p.x + w, c(p.x)], [p.x + w, l(p.x)], [p.x - w, l(p.x)]], { fill: K.P, w: 4 }); else g.line(p.x, c(p.x), p.x, l(p.x), K.O, 5, 1); D.tag(g, h > 0 ? `strip = ${D.n(l(p.x))} − ${c(p.x) < 0 ? '(' + D.n(c(p.x)) + ')' : D.n(c(p.x))} = ${D.n(h)}` : h ? 'outside the region' : 'they meet here', 0.5, 0.06, h > 0 ? '#fff' : K.Y, 1.35);
  }, p => [['Line', D.n(2 * p.x + 5)], ['Curve', D.n(p.x ** 2 - 2 * p.x)]], [
    ['Find the left meeting point.', p => p.x === -1, { x: -1 }, 'x² − 4x − 5 = 0 gives −1 …'], ['Find the right meeting point.', p => p.x === 5, { x: 5 }, '… and 5. These are the limits.'], ['Find the longest strip.', p => p.x === 2, { x: 2 }, '9 − 0 = 9. Adding all strips gives the area 36.']], { m: (p, x) => { p.x = clamp(x, -2, 6); } }),
  Q('The area between them is', ['$\\int_{-1}^5(2x+5-x^2+2x)\\,dx$', '$\\int_{-1}^5(x^2-2x)\\,dx$', '$\\int_0^5(2x+5)\\,dx$'], 'Top (line) minus bottom (curve).'),
  RULE,
  Z(9, 'Arch above the axis', 1), Z(9, 'Parabola and line', 1), Z(9, 'Parabola and latus rectum', 1), P('9.8'),
  F('Area of $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$ is $\\ @1\\int_0^a\\frac ba\\sqrt{a^2-x^2}\\,dx=@2$', ['4', '\\pi ab'], ['2', '\\pi a^2'], 'Four equal quarters.'),
  W('area36'), W('areaellipse')]);

stop('vol', 'Spin it into a solid', 'Each strip spins into a coin: π y² dx.', 'About the $x$-axis: $V=\\pi\\int_a^by^2\\,dx$. About the $y$-axis: $V=\\pi\\int_c^dx^2\\,dy$.', [
  B('Spin the region under y = √x round the x-axis.', [['u', 'Spin', 0, 360, 15, 0, v => v + '°'], ['x', 'Coin at x', 0.5, 4, 0.5, 2]], [-1, 5.4, -2.9, 2.9, { eq: 1 }], (g, p) => {
    const f = Math.sqrt, u = p.u * deg; g.line(-1, 0, 5.4, 0, K.K, 4); const n = Math.max(1, Math.round(p.u / 15)); for (let i = n; i >= 0; i--) { const a = i * 15 * deg; if (a > u + 1e-9) continue; const c = Math.cos(a), L = []; for (let j = 0; j <= 30; j++) L.push([j * 4 / 30 + 0.22 * f(j * 4 / 30) * Math.sin(a), f(j * 4 / 30) * c]); g.poly([...L, [4, 0], [0, 0]], { fill: i === 0 ? K.Y : K.y, a: i === 0 ? 0.85 : 0.22, w: i % 6 === 0 ? 3 : 1 }); } if (p.u === 360) g.circ(4, 0, 0.44, { ry: 2, fill: K.Y, a: 0.9, w: 5 }); g.plot(f, 0, 4, K.I, { w: 7 }); const y = f(p.x); if (p.u >= 180) g.circ(p.x, 0, 0.22 * y, { ry: y, fill: K.P, a: 0.85, w: 4 }); g.line(p.x, 0, p.x, y, K.P, 9); D.tag(g, `coin: π × ${D.n(p.x)}    whole: 8π`, 0.5, 0.94, '#fff', 1.4);
  }, p => [['Radius y', D.n(Math.sqrt(p.x))], ['π y²', D.n(p.x) + 'π']], [
    ['Spin it all the way round.', p => p.u === 360, { u: 360, x: 2 }, 'A solid bowl. Its volume is π∫x dx from 0 to 4 = 8π.'], ['Move to the coin whose area is 4π.', p => p.x === 4, { u: 360, x: 4 }, 'The last coin has radius √4 = 2.']], { m: (p, x) => { p.x = clamp(x, 0.5, 4); } }),
  Q('Spin $y=\\sqrt{a^2-x^2}$ round the $x$-axis. You get', ['a sphere', 'a cone', 'a cylinder'], 'Half a circle turns into a ball.'),
  RULE,
  O('Volume of a sphere of radius $a$.', ['$y^2=a^2-x^2$', '$V=\\pi\\int_{-a}^a(a^2-x^2)\\,dx$', '$=2\\pi\\int_0^a(a^2-x^2)\\,dx$', '$=2\\pi\\left[a^2x-\\frac{x^3}{3}\\right]_0^a$', '$=\\frac43\\pi a^3$']),
  Z(9, 'Volume of revolution', 2), P('9.16'), W('volsphere')]);
})();
