/* Centum ride: chapters 1 to 3 (matrices, complex numbers, equations) */
(() => {
'use strict';
const { sec, stop, B, Q, N, F, M, S, O, X, Z, P, W, RULE, D, near, pi, clamp, C: K } = RK, yn = v => v ? 'yes' : 'no', deg = pi / 180;
const mm = (A, B2) => A.map(r => B2[0].map((_, j) => r.reduce((s, v, k) => s + v * B2[k][j], 0)));

/* ==================== 1 ==================== */
sec(1, 'Matrices', '');
stop('det', 'What a determinant measures', 'The determinant is the area. Area zero means no inverse.', '$\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix}=ad-bc$ is the area made by the two rows. If $|A|=0$, $A$ is singular and has no inverse.', [
  B('Drag the tip of the pink arrow. The arrows are the two rows of the matrix.', [['c', 'Second row, first number', -4, 5, 1, 0], ['d', 'Second row, second number', -4, 5, 1, 2]], [-5, 9, -4.5, 6.5, { eq: 1 }], (g, p) => {
    const v = 3 * p.d - p.c; D.ax(g, { xl: '', yl: '' }); g.poly([[0, 0], [3, 1], [3 + p.c, 1 + p.d], [p.c, p.d]], { fill: v > 0 ? K.Y : K.P, a: 0.55, w: 3 }); g.arrow(0, 0, 3, 1, K.I, 8); g.arrow(0, 0, p.c, p.d, K.P, 8); D.mat(g, [[3, 1], [p.c, p.d]], 0.13, 0.17, 0.085, { c: i => i ? '#B3124F' : '#2B1FC4' }); D.tag(g, `area = 3×${D.n(p.d)} − 1×${D.n(p.c)} = ${D.n(v)}`, 0.6, 0.07, v ? K.Y : K.p, 1.3);
  }, p => [['Determinant', D.n(3 * p.d - p.c)]], [
    ['Make the determinant 8.', p => 3 * p.d - p.c === 8, { c: 1, d: 3 }, 'The two rows now cover an area of 8.'], ['Squash it flat: determinant 0, but keep a real arrow.', p => 3 * p.d === p.c && p.c !== 0, { c: 3, d: 1 }, 'The rows lie on one line. There is no area, so no inverse.'], ['Now make it −5.', p => 3 * p.d - p.c === -5, { c: 2, d: -1 }, 'The pink arrow moved to the other side, so the sign turned.']], { m: (p, x, y) => { p.c = clamp(Math.round(x), -4, 5); p.d = clamp(Math.round(y), -4, 5); } }),
  Q('Two rows of a matrix are the same. Its determinant is', ['$0$', '$1$', 'equal to the row', '$-1$'], 'Both arrows lie on top of each other. No area.'),
  RULE,
  F('$\\begin{vmatrix}4&3\\\\2&5\\end{vmatrix}=@1-@2=@3$', ['20', '6', '14'], ['12', '10', '26'], 'Main diagonal first.'),
  Z(1, 'Singular matrix', 2),
  X('In a $3\\times3$ determinant some places carry a minus sign. Tap them all.', [['+', '?', '+'], ['?', '+', '?'], ['+', '?', '+']], ['0,1', '1,0', '1,2', '2,1'], 'A chessboard that starts with plus.'),
  N('Find $\\begin{vmatrix}2&0&1\\\\1&3&0\\\\0&1&4\\end{vmatrix}$', 25, [['Use the first row', '$2(12-0)-0+1(1-0)$'], ['Add', '$24+1=25$']]),
  Q('If $|A|=0$, the matrix is called', ['singular', 'symmetric', 'square', 'orthogonal'], 'Singular means it has no inverse.')]);

stop('inv', 'Inverse of a 2 by 2', 'Swap the corners, change the other two signs, divide by the determinant.', '$A^{-1}=\\frac{1}{|A|}\\,\\text{adj}\\,A$. For $A=\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix}$: $\\ A^{-1}=\\frac{1}{ad-bc}\\begin{bmatrix}d&-b\\\\-c&a\\end{bmatrix}$. Then $AA^{-1}=I$.', [
  B('Build a partner for A so that the product becomes 1 on the diagonal and 0 elsewhere.', [['s', 'Swap the corners', 0, 1, 1, 0, yn], ['n', 'Change the other signs', 0, 1, 1, 0, yn], ['k', 'Divide by', 1, 4, 1, 1]], [0, 1, 0, 1], (g, p) => {
    const A = [[4, 2], [1, 1]], T0 = [[p.s ? 1 : 4, p.n ? -2 : 2], [p.n ? -1 : 1, p.s ? 4 : 1]].map(r => r.map(v => v / p.k)), R = mm(A, T0); D.mat(g, A, 0.17, 0.4, 0.105, { hl: (i, j) => i === j ? K.t : 0 }); D.mat(g, T0.map(r => r.map(D.fr)), 0.49, 0.4, 0.105, { hl: (i, j) => i === j ? (p.s ? K.Y : K.y) : (p.n ? K.P : K.p) }); g.put('=', g.w * 0.66, g.h * 0.4, { z: 2 }); D.mat(g, R.map(r => r.map(D.fr)), 0.83, 0.4, 0.105, { hl: (i, j) => near(R[i][j], i === j ? 1 : 0) ? K.Y : 0 }); g.put('A', g.w * 0.17, g.h * 0.13, { z: 1.5, pop: 1 }); g.put('partner', g.w * 0.49, g.h * 0.13, { z: 1.5, pop: 1 }); g.put('product', g.w * 0.83, g.h * 0.13, { z: 1.5, pop: 1 });
    D.big(g, near(R[0][0], 1) && near(R[1][0], 0) && near(R[0][1], 0) ? 'That is the identity matrix I' : `|A| = 4×1 − 2×1 = 2`, 0.8, 1.7);
  }, p => [['Determinant of A', '2']], [
    ['Make the two empty corners of the product 0.', p => p.s === 1 && p.n === 1, { s: 1, n: 1, k: 1 }, 'Swap and change signs. This is called the adjoint.'], ['Now make the product exactly 1, 0, 0, 1.', p => p.s === 1 && p.n === 1 && p.k === 2, { s: 1, n: 1, k: 2 }, 'You divided by the determinant. That is the inverse.']]),
  Q('Why must $|A|$ not be 0?', ['We divide by it', 'The matrix would be empty', 'The signs would not change'], 'You cannot divide by 0, so a singular matrix has no inverse.'),
  RULE,
  F('$A=\\begin{bmatrix}5&3\\\\2&2\\end{bmatrix}$, $\\ A^{-1}=\\frac{1}{@1}\\begin{bmatrix}@2&-3\\\\@3&@4\\end{bmatrix}$', ['4', '2', '-2', '5'], ['16', '3', '-5'], 'Check: multiply them and you get $I$.'),
  Z(1, 'Inverse of a 2 by 2', 2), Z(1, 'Inverse from an equation', 1),
  O('Inverse of a $3\\times3$ matrix. Tap the steps in order.', ['Find $|A|$ and check it is not 0', 'Find the cofactor of every number', 'Turn rows into columns: this is $\\text{adj}\\,A$', 'Divide every number by $|A|$'], 'Cofactors, transpose, divide.'),
  P('1.4'), W('invadj')]);

stop('scale', 'Rules for |A|, adj and inverse', 'Every row gives one more factor.', 'For order $n$: $|\\lambda A|=\\lambda^n|A|$, $\\ |\\text{adj}A|=|A|^{n-1}$, $\\ \\text{adj}(\\text{adj}A)=|A|^{n-2}A$, $\\ (AB)^{-1}=B^{-1}A^{-1}$.', [
  B('Multiply every row by λ. Count how many copies of the first block fit.', [['n', 'Order n', 2, 3, 1, 2], ['k', 'Multiply by λ', 1, 4, 1, 1]], [-1.2, 5.2, -0.6, 5.8, { eq: 1 }], (g, p) => {
    const t = 0.5, l = 0.45; if (p.n === 2) { for (let i = 0; i < p.k; i++) for (let j = 0; j < p.k; j++) g.poly([[i + 0.4, j], [i + 1.4, j], [i + 1.4, j + 1], [i + 0.4, j + 1]], { fill: i + j ? K.y : K.Y, w: 4 }); }
    else for (let y = p.k - 1; y >= 0; y--) for (let x = 0; x < p.k; x++) for (let z = 0; z < p.k; z++) { if (y && z < p.k - 1 && x < p.k - 1) continue; const o = (a, b, c) => { const q = [(x + a) * 0.95 + (y + b) * 0.42 - 0.6, (z + c) * 0.95 + (y + b) * 0.36]; return q; }, f = !x && !y && !z; g.poly([o(0, 0, 0), o(1, 0, 0), o(1, 0, 1), o(0, 0, 1)], { fill: f ? K.Y : K.y, w: 3 }); g.poly([o(0, 0, 1), o(1, 0, 1), o(1, 1, 1), o(0, 1, 1)], { fill: '#fff', w: 3 }); g.poly([o(1, 0, 0), o(1, 1, 0), o(1, 1, 1), o(1, 0, 1)], { fill: K.o, w: 3 }); }
    D.big(g, `|${p.k}A| = ${p.k}${p.n === 2 ? '²' : '³'} |A| = ${p.k ** p.n} |A|`, 0.07, 1.8);
  }, p => [['Copies', String(p.k ** p.n)]], [
    ['Order 2. Make |λA| = 9|A|.', p => p.n === 2 && p.k === 3, { n: 2, k: 3 }, '3 times in each of 2 rows: 9.'], ['Order 3. Make |λA| = 8|A|.', p => p.n === 3 && p.k === 2, { n: 3, k: 2 }, '2 × 2 × 2 = 8.'], ['Order 3. Reach 64|A|.', p => p.n === 3 && p.k === 4, { n: 3, k: 4 }, '4 cubed is 64.']]),
  Q('$A$ is of order 3 and $|A|=5$. Then $|2A|=$', ['$40$', '$10$', '$20$', '$30$'], '$2^3\\times5$.'),
  RULE,
  M('Match for a matrix of order 3.', [['$|\\text{adj}A|$', '$|A|^2$'], ['$|A^{-1}|$', '$\\frac{1}{|A|}$'], ['$A(\\text{adj}A)$', '$|A|\\,I$'], ['$(AB)^{-1}$', '$B^{-1}A^{-1}$'], ['$(A^T)^{-1}$', '$(A^{-1})^T$']], 'Shoes and socks: to undo two things, undo the last one first.'),
  Z(1, 'Determinant of the adjoint', 2), Z(1, 'Adjoint of the adjoint', 1), Z(1, 'Product rules', 1), P('1.1'), P('1.3'), W('adjpos')]);

stop('rank', 'Rank', 'Rank counts the rows that say something new.', 'Use row operations to make a staircase of zeros. The number of rows that are not all zero is the rank, $\\rho(A)$.', [
  B('Take copies of one row away from another. Make zeros.', [['p', 'Row 2 − ? × Row 1', 0, 4, 1, 0], ['q', 'Row 3 − ? × Row 1', 0, 4, 1, 0], ['r', 'Row 3 − ? × new Row 2', 0, 3, 1, 0]], [0, 1, 0, 1], (g, p) => {
    const a = [1, 2, 3], b = [2, 5, 7].map((v, i) => v - p.p * a[i]), c = [3, 7, 10].map((v, i) => v - p.q * a[i] - p.r * b[i]), A = [a, b, c]; D.mat(g, A, 0.5, 0.46, 0.15, { hl: (i, j) => A[i][j] === 0 ? K.Y : i === 0 ? K.i : 0 }); const z = A.filter(r => r.some(v => v)).length; D.big(g, `${z} rows are not all zero`, 0.93, 1.6); D.big(g, 'Yellow marks the zeros', 0.06, 1.2, K.K);
  }, () => [], [
    ['Make the first number of row 2 zero.', p => p.p === 2, { p: 2 }, 'Row 2 minus 2 times row 1.'], ['Make the first number of row 3 zero too.', p => p.p === 2 && p.q === 3, { p: 2, q: 3 }, 'Look: rows 2 and 3 are now the same.'], ['Make row 3 vanish.', p => p.p === 2 && p.q === 3 && p.r === 1, { p: 2, q: 3, r: 1 }, 'Row 3 was a mix of the others. The rank is 2.']]),
  Q('A staircase matrix has 3 rows and the last one is all zeros. Its rank is', ['at most 2', 'always 3', '0'], 'Only rows with something in them count.'),
  RULE,
  S('What is the rank?', ['1', '2'], [['$\\begin{bmatrix}1&2\\\\2&4\\end{bmatrix}$', 0], ['$\\begin{bmatrix}1&2\\\\3&4\\end{bmatrix}$', 1], ['$\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}$', 1], ['$\\begin{bmatrix}3&6&9\\\\1&2&3\\end{bmatrix}$', 0], ['$\\begin{bmatrix}5&5\\\\5&5\\end{bmatrix}$', 0]], 'If one row is a copy of the other, it adds nothing.'),
  Z(1, 'Rank of a matrix', 2), P('1.18'), W('rank32')]);

stop('minv', 'Solve with the inverse', 'AX = B, so X = A inverse times B. The order matters.', 'Write the equations as $AX=B$. If $|A|\\ne0$, then $X=A^{-1}B$. $A^{-1}$ stands in front of $B$, never behind it.', [
  B('Drag the dot until both equations are true: 2x + y = 7 and x − y = 2.', [['x', 'x', -2, 6, 1, 0], ['y', 'y', -2, 6, 1, 0]], [-3, 7, -3, 7.4, { eq: 1 }], (g, p) => {
    D.ax(g, { xt: [2, 4, 6], yt: [2, 4, 6] }); g.plot(x => 7 - 2 * x, -1, 6, K.I, { w: 6 }); g.plot(x => x - 2, -2, 7, K.T, { w: 6 }); g.line(p.x, 0, p.x, p.y, K.K, 2, 1); g.line(0, p.y, p.x, p.y, K.K, 2, 1); const a = 2 * p.x + p.y === 7, b = p.x - p.y === 2; g.dot(p.x, p.y, a && b ? K.Y : K.P, 15); D.tag(g, `2x + y = ${D.n(2 * p.x + p.y)}`, 0.13, 0.06, a ? K.Y : '#fff', 1.15); D.tag(g, `x − y = ${D.n(p.x - p.y)}`, 0.13, 0.2, b ? K.Y : '#fff', 1.15);
  }, p => [['x', D.n(p.x)], ['y', D.n(p.y)]], [
    ['Stand anywhere on the blue line.', p => 2 * p.x + p.y === 7 && p.x !== 3, { x: 2, y: 3 }, 'Every point of the line makes 2x + y = 7.'], ['Now make both equations true.', p => p.x === 3 && p.y === 1, { x: 3, y: 1 }, 'Only one point does both jobs. The matrix method finds it without a picture.']], { m: (p, x, y) => { p.x = clamp(Math.round(x), -2, 6); p.y = clamp(Math.round(y), -2, 6); } }),
  Q('In $AX=B$, which one is the matrix of plain numbers in front of $x$ and $y$?', ['$A$', '$X$', '$B$'], '$X$ holds the unknowns and $B$ holds the right side.'),
  RULE,
  F('$2x+y=7,\\ x-y=2$: $\\ \\begin{bmatrix}2&1\\\\@1&@2\\end{bmatrix}\\begin{bmatrix}x\\\\y\\end{bmatrix}=\\begin{bmatrix}@3\\\\@4\\end{bmatrix}$', ['1', '-1', '7', '2'], ['0', '3'], 'Read the numbers row by row.'),
  O('Put the solution in order.', ['$AX=B$', '$|A|=-2-1=-3$', '$A^{-1}=-\\frac13\\begin{bmatrix}-1&-1\\\\-1&2\\end{bmatrix}$', '$X=A^{-1}B$', '$X=-\\frac13\\begin{bmatrix}-9\\\\-3\\end{bmatrix}$', '$x=3,\\ y=1$'], 'Write the last line as $x=\\ ,\\ y=\\ $ to earn the final mark.'),
  P('1.12'), W('inv22')]);

stop('cram', 'Cramer’s rule', 'For each letter, put the answers in its own column.', '$x=\\frac{\\Delta_x}{\\Delta},\\ y=\\frac{\\Delta_y}{\\Delta},\\ z=\\frac{\\Delta_z}{\\Delta}$. $\\Delta$ uses the numbers in front of the letters. It must not be 0.', [
  B('The system is x + 2y = 8 and 3x + y = 9. Drop the answers 8, 9 into a column.', [['c', 'Answers go into', 0, 2, 1, 0, v => ['no column', 'x column', 'y column'][v]]], [0, 1, 0, 1], (g, p) => {
    const A = [[1, 2], [3, 1]].map((r, i) => r.map((v, j) => j === p.c - 1 ? [8, 9][i] : v)), d = A[0][0] * A[1][1] - A[0][1] * A[1][0], nm = ['Δ', 'Δx', 'Δy'][p.c]; D.mat(g, A, 0.36, 0.42, 0.17, { hl: (i, j) => j === p.c - 1 ? K.Y : j ? K.t : K.p }); D.mat(g, [[8], [9]], 0.78, 0.42, 0.17, { hl: () => p.c ? K.y : K.Y }); g.put(nm, g.w * 0.36, g.h * 0.09, { z: 1.9, pop: 1 }); g.put('answers', g.w * 0.78, g.h * 0.09, { z: 1.4, pop: 1 }); D.big(g, `${nm} = ${A[0][0]}×${A[1][1]} − ${A[0][1]}×${A[1][0]} = ${D.n(d)}${p.c ? `,   ${'xy'[p.c - 1]} = ${D.n(d)} ÷ −5 = ${D.n(d / -5)}` : ''}`, 0.88, 1.7);
  }, p => [['Δ', '−5'], ['Δx', '−10'], ['Δy', '−15']].slice(0, p.c + 1), [
    ['Build the determinant that finds x.', p => p.c === 1, { c: 1 }, 'x = −10 ÷ −5 = 2.'], ['Build the one that finds y.', p => p.c === 2, { c: 2 }, 'y = −15 ÷ −5 = 3.']], { fr: (p, d) => { p.c = clamp(p.c + d / 90, 0, 2); } }),
  Q('To find $z$, which column do you replace?', ['The third', 'The first', 'The last row'], 'Each letter has its own column.'),
  RULE,
  F('$2x-y=3,\\ x+4y=6$: $\\ \\Delta=\\begin{vmatrix}2&-1\\\\1&4\\end{vmatrix}=@1$, $\\ \\Delta_x=\\begin{vmatrix}@2&-1\\\\@3&4\\end{vmatrix}=@4$', ['9', '3', '6', '18'], ['7', '2', '12'], 'So $x=\\frac{18}{9}=2$.'),
  Z(1, 'Cramer with two letters', 2), P('1.19'), Z(1, 'Three equations', 1), W('cramer3')]);

stop('cons', 'None, one or endless answers', 'Same rank and full: one. Same rank but short: endless. Different rank: none.', 'Compare $\\rho(A)$ with $\\rho([A|B])$. Not equal: no solution. Equal and $=$ number of letters: exactly one. Equal but smaller: infinitely many.', [
  B('The blue line is fixed. Move the pink line and watch where they meet.', [['m', 'Slope of the pink line', -2, 2, 0.5, 0], ['c', 'Height of the pink line', -3, 4, 1, 1]], [-5, 5, -4.4, 5, { eq: 1 }], (g, p) => {
    D.ax(g); g.plot(x => x + 2, -7, 7, K.I, { w: 10 }); g.plot(x => p.m * x + p.c, -9, 9, K.P, { w: 5 }); const s = p.m === 1 ? (p.c === 2 ? 2 : 0) : 1; if (s === 1) { const x = (p.c - 2) / (1 - p.m); g.dot(x, x + 2, K.Y, 15); } D.tag(g, ['They never meet: no solution', 'One meeting point: one solution', 'Same line: endless solutions'][s], 0.5, 0.94, [K.p, K.Y, K.t][s], 1.3);
  }, p => { const s = p.m === 1 ? (p.c === 2 ? 2 : 0) : 1; return [['Rank of A', s === 1 ? '2' : '1'], ['Rank of [A|B]', s === 2 ? '1' : '2']]; }, [
    ['Make a system with no solution.', p => p.m === 1 && p.c !== 2, { m: 1, c: -1 }, 'Parallel lines. The ranks are 1 and 2, not equal.'], ['Make endless solutions.', p => p.m === 1 && p.c === 2, { m: 1, c: 2 }, 'Both equations say the same thing. Both ranks are 1.'], ['Make them meet at exactly (0, 2).', p => p.c === 2 && p.m !== 1, { m: -1, c: 2 }, 'One solution. Both ranks are 2.']], { m: (p, x, y) => { if (Math.abs(x) < 0.8) p.c = clamp(Math.round(y), -3, 4); else p.m = clamp((y - p.c) / x, -2, 2); } }),
  Q('$\\rho(A)=2$ and $\\rho([A|B])=3$. The system has', ['no solution', 'one solution', 'endless solutions'], 'A row like $0\\ 0\\ 0\\ |\\ 5$ says $0=5$. Impossible.'),
  RULE,
  S('Three letters $x,y,z$. How many solutions?', ['None', 'One', 'Endless'], [['ranks 3 and 3', 1], ['ranks 2 and 3', 0], ['ranks 2 and 2', 2], ['ranks 1 and 1', 2], ['ranks 1 and 2', 0]], 'With endless answers you use $3-\\rho$ free letters, like $z=t$.'),
  Z(1, 'How many solutions?', 1), Z(1, 'Non-trivial solution', 1),
  Q('$AX=0$ always has the answer', ['$X=0$', 'no answer', '$X=A$'], 'It is called the trivial solution. Others exist only if $|A|=0$.'),
  P('1.21'), P('1.23'), W('lammu')]);

/* ==================== 2 ==================== */
sec(2, 'Complex numbers', '');
stop('ipow', 'Powers of i', 'Each i is a quarter turn. Four turns bring you home.', '$i^2=-1,\\ i^3=-i,\\ i^4=1$, then it repeats. Divide the power by 4 and use what is left. Four in a row add to 0.', [
  B('Multiply 1 by i again and again.', [['n', 'Power of i', 0, 12, 1, 1]], [-1.6, 1.6, -1.35, 1.35, { eq: 1 }], (g, p) => {
    D.ax(g, { grid: 0.5, xl: 'real', yl: 'imaginary' }); g.circ(0, 0, 1, { w: 3, c: '#9AA0C4' }); for (let i = 0; i < p.n; i++) { const r = 0.32 + 0.045 * i; D.arc(g, 0, 0, r, i * pi / 2, (i + 1) * pi / 2, i % 4 === 3 ? K.T : K.O, 5); } const a = p.n * pi / 2; [['1', 0], ['i', 1], ['−1', 2], ['−i', 3]].forEach(([s, k]) => { const x = Math.cos(k * pi / 2), y = Math.sin(k * pi / 2), on = p.n % 4 === k; g.dot(x, y, on ? K.Y : '#fff', on ? 24 : 16); g.text(s, x, y, { z: on ? 1.3 : 1, halo: 'transparent' }); }); g.arrow(0, 0, Math.cos(a) * 0.8, Math.sin(a) * 0.8, K.I, 7); D.tag(g, `i to the power ${p.n} = ${['1', 'i', '−1', '−i'][p.n % 4]}`, 0.2, 0.07, K.Y, 1.35);
  }, p => [['Left over after ÷ 4', String(p.n % 4)]], [
    ['Turn until you land on −1.', p => p.n % 4 === 2, { n: 2 }, 'Two quarter turns make a half turn.'], ['Land on i again, with a power bigger than 4.', p => p.n % 4 === 1 && p.n > 4, { n: 5 }, 'Power 5 and power 1 land in the same place.'], ['Find a power above 8 that gives −i.', p => p.n === 11, { n: 11 }, '11 divided by 4 leaves 3.']], { fr: (p, d) => { p.n = clamp(p.n + d / 40, 0, 12); } }),
  Q('$i+i^2+i^3+i^4=$', ['$0$', '$1$', '$i$', '$4i$'], 'Four arrows in four directions cancel out.'),
  RULE,
  Z(2, 'Power of i', 2), Z(2, 'Sum of powers of i', 1), P('2.1'), P('2.2'), W('sumi12')]);

stop('zadd', 'A number with two parts', 'Real part goes across. Imaginary part goes up.', '$z=x+iy$ is the point $(x,y)$. Its conjugate is $\\bar z=x-iy$, a mirror image. $z+\\bar z=2x$, $\\ z-\\bar z=2iy$, $\\ z\\bar z=x^2+y^2=|z|^2$.', [
  B('Drag z. Its mirror image follows.', [['x', 'Real part', -4, 4, 1, 2], ['y', 'Imaginary part', -4, 4, 1, 3]], [-5, 5, -4.8, 4.8, { eq: 1 }], (g, p) => {
    D.ax(g, { xl: 'real', yl: 'imaginary' }); g.line(p.x, p.y, p.x, -p.y, K.O, 4, 1); g.arrow(0, 0, p.x, -p.y, K.T, 6); g.arrow(0, 0, p.x, p.y, K.P, 8); g.text(`z = ${D.cx(p.x, p.y)}`, p.x, p.y, { dy: p.y >= 0 ? 1.2 : -1.2, z: 1.4, c: '#B3124F' }); if (p.y) g.text(`mirror = ${D.cx(p.x, -p.y)}`, p.x, -p.y, { dy: p.y >= 0 ? -1.2 : 1.2, z: 1.2, c: '#0B6B60' });
  }, p => [['z + mirror', D.n(2 * p.x)], ['z × mirror', String(p.x ** 2 + p.y ** 2)]], [
    ['Make z and its mirror the same.', p => p.y === 0, { x: 3, y: 0 }, 'A real number is its own conjugate.'], ['Make z + mirror equal 0, but keep z away from 0.', p => p.x === 0 && p.y !== 0, { x: 0, y: 3 }, 'Purely imaginary: it lives on the upright line.'], ['Make z × mirror equal 25.', p => p.x ** 2 + p.y ** 2 === 25, { x: 3, y: 4 }, '9 + 16 = 25. The i has gone.']], { m: (p, x, y) => { p.x = clamp(Math.round(x), -4, 4); p.y = clamp(Math.round(y), -4, 4); } }),
  Q('$(2+3i)+(4-5i)=$', ['$6-2i$', '$6+8i$', '$-2+8i$', '$4i$'], 'Real with real, $i$ with $i$.'),
  RULE,
  Z(2, 'Multiply', 2),
  M('Let $z=x+iy$. Match.', [['$z+\\bar z$', '$2x$'], ['$z-\\bar z$', '$2iy$'], ['$z\\bar z$', '$x^2+y^2$'], ['$\\overline{(\\bar z)}$', '$z$'], ['$|z|$', '$\\sqrt{x^2+y^2}$']]),
  F('$\\frac{1}{z}=\\frac{\\bar z}{z\\bar z}=\\frac{x@1iy}{@2}$', ['-', 'x^2+y^2'], ['+', 'x^2-y^2', 'x+y'], 'Multiply top and bottom by the mirror image to clear $i$ from the bottom.'),
  P('2.4'), W('rez')]);

stop('zmul', 'Multiply means turn and stretch', 'Multiply the lengths. Add the angles.', '$|z_1z_2|=|z_1||z_2|$ and $\\arg(z_1z_2)=\\arg z_1+\\arg z_2$. To divide, multiply top and bottom by the conjugate of the bottom.', [
  B('The blue arrow is multiplied by a number w. Choose the length and angle of w.', [['r', 'Length of w', 0.5, 2, 0.5, 1], ['t', 'Angle of w', -180, 180, 15, 30, v => D.n(v) + '°']], [-5, 5, -4.7, 4.7, { eq: 1 }], (g, p) => {
    const t = p.t * deg, x = p.r * (2 * Math.cos(t) - Math.sin(t)), y = p.r * (2 * Math.sin(t) + Math.cos(t)), a0 = Math.atan2(1, 2); D.ax(g, { xl: 'real', yl: 'imaginary' }); D.arc(g, 0, 0, 1.1, a0, a0 + t || a0 + 0.001, K.O, 6); g.arrow(0, 0, 2, 1, K.I, 7); g.arrow(0, 0, x, y, K.P, 9); g.text('2 + i', 2, 1, { dy: -1, z: 1.2, c: '#2B1FC4' }); g.text(D.cx(x, y), x, y, { dy: y >= 0 ? 1.1 : -1.1, z: 1.35, c: '#B3124F' });
  }, p => [['Length ×', D.n(p.r)], ['Turned by', D.n(p.t) + '°']], [
    ['Turn it a quarter turn, same length.', p => p.r === 1 && p.t === 90, { r: 1, t: 90 }, 'That is multiplying by i. 2 + i becomes −1 + 2i.'], ['Point it the opposite way and make it twice as long.', p => p.r === 2 && Math.abs(p.t) === 180, { r: 2, t: 180 }, 'That is multiplying by −2.'], ['Half as long, a quarter turn clockwise.', p => p.r === 0.5 && p.t === -90, { r: 0.5, t: -90 }, 'That is multiplying by −i/2.']], { m: (p, x, y) => { let d = (Math.atan2(y, x) - Math.atan2(1, 2)) / deg; if (d > 180) d -= 360; if (d < -180) d += 360; p.t = d; p.r = clamp(Math.hypot(x, y) / Math.sqrt(5), 0.5, 2); } }),
  Q('$|z_1|=3$ and $|z_2|=4$. Then $|z_1z_2|=$', ['$12$', '$7$', '$5$', '$1$'], 'Lengths multiply.'),
  RULE,
  F('$\\frac{3+4i}{1+2i}=\\frac{(3+4i)(1@12i)}{@2}=\\frac{11-2i}{5}$', ['-', '5'], ['+', '-3', '3'], 'Bottom: $1^2+2^2=5$.'),
  Z(2, 'Divide', 2), Z(2, 'Modulus of a quotient', 1), P('2.5'), W('zinv')]);

stop('dist', 'Biggest and smallest distance', 'Straight through the centre: add for the biggest, subtract for the smallest.', '$|z-a|$ is the distance from $z$ to $a$. $\\ \\big||z_1|-|z_2|\\big|\\le|z_1+z_2|\\le|z_1|+|z_2|$.', [
  B('z runs on the circle |z| = 2. The string measures |z + 3 + 4i|, the distance to −3 − 4i.', [['t', 'Position of z', 0, 359, 1, 170, v => v + '°']], [-6, 4, -5, 3.2, { eq: 1 }], (g, p) => {
    const x = 2 * Math.cos(p.t * deg), y = 2 * Math.sin(p.t * deg), d = Math.hypot(x + 3, y + 4); D.ax(g, { xl: '', yl: '' }); g.line(-3.9, -5.2, 2.4, 3.2, '#9AA0C4', 3, 1); g.circ(0, 0, 2, { w: 5 }); g.line(-3, -4, x, y, K.O, 7); g.dot(-3, -4, K.T, 13); g.text('−3 − 4i', -3, -4, { dy: -1.1, z: 1.2 }); g.dot(x, y, K.P, 15); g.text('z', x, y, { dx: 1.1, dy: 0.7, z: 1.5 }); D.tag(g, `distance = ${D.n(d)}`, 0.24, 0.08, K.Y, 1.4);
  }, p => [['|z|', '2'], ['|3 + 4i|', '5']], [
    ['Make the string as long as you can.', p => Math.hypot(2 * Math.cos(p.t * deg) + 3, 2 * Math.sin(p.t * deg) + 4) > 6.998, { t: 53 }, 'Longest: 5 + 2 = 7.'], ['Make it as short as you can.', p => Math.hypot(2 * Math.cos(p.t * deg) + 3, 2 * Math.sin(p.t * deg) + 4) < 3.003, { t: 233 }, 'Shortest: 5 − 2 = 3.']], { m: (p, x, y) => { const d = Math.atan2(y, x) / deg; p.t = d < 0 ? d + 359.99 : d; } }),
  Q('If $|z|=1$, the biggest value of $|z+3|$ is', ['$4$', '$3$', '$2$', '$10$'], '$3+1$.'),
  RULE,
  Z(2, 'Modulus', 1), Z(2, 'Biggest distance', 2), P('2.7'), W('bound37'),
  F('Square root of $a+ib$: $\\ \\pm\\left(\\sqrt{\\frac{|z|+@1}{2}}+i\\frac{b}{|b|}\\sqrt{\\frac{|z|-@2}{2}}\\right)$', ['a', 'a'], ['b', 'z'], 'For $6-8i$: $|z|=10$, so $\\pm(\\sqrt8-i\\sqrt2)$.'),
  Z(2, 'Square root', 1)]);

stop('locus', 'An equation draws a path', 'Same distance from two posts: a straight line. Fixed distance from one post: a circle.', '$|z-a|=r$ is a circle, centre $a$, radius $r$. $|z-a|=|z-b|$ is the line halfway between $a$ and $b$. In the exam put $z=x+iy$ and simplify.', [
  B('Post A stands at 1 and post B at −i. Drag z.', [['x', 'x', -4, 4, 1, 2], ['y', 'y', -4, 4, 1, 3]], [-5, 5, -4.7, 4.7, { eq: 1 }], (g, p) => {
    D.ax(g); const a = Math.hypot(p.x - 1, p.y), b = Math.hypot(p.x, p.y + 1), e = near(a, b); if (e) g.line(-5, 5, 5, -5, K.Y, 9); g.line(p.x, p.y, 1, 0, K.I, 6); g.line(p.x, p.y, 0, -1, K.T, 6); g.dot(1, 0, K.I, 13); g.text('A', 1, 0, { dy: 1.1, z: 1.4 }); g.dot(0, -1, K.T, 13); g.text('B', 0, -1, { dx: -1.1, z: 1.4 }); g.dot(p.x, p.y, K.P, 15); D.tag(g, `to A: ${D.n(a)}    to B: ${D.n(b)}`, 0.5, 0.06, e ? K.Y : '#fff', 1.3);
  }, p => [['|z − 1|', D.n(Math.hypot(p.x - 1, p.y))], ['|z + i|', D.n(Math.hypot(p.x, p.y + 1))]], [
    ['Stand equally far from both posts, not at 0.', p => p.x === -p.y && p.x !== 0, { x: 2, y: -2 }, 'Here x + y = 0.'], ['Find another such place on the other side.', p => p.x === -p.y && p.x < 0, { x: -3, y: 3 }, 'All these places make the line x + y = 0.'], ['Stand exactly 3 away from post A.', p => near(Math.hypot(p.x - 1, p.y), 3), { x: 4, y: 0 }, 'All such places make a circle around A.']], { m: (p, x, y) => { p.x = clamp(Math.round(x), -4, 4); p.y = clamp(Math.round(y), -4, 4); } }),
  Q('$|z-2|=|z+2|$ is', ['the upright line $x=0$', 'the flat line $y=0$', 'a circle of radius 2'], 'Halfway between 2 and $-2$.'),
  RULE,
  S('Circle or line?', ['Circle', 'Line'], [['$|z-3i|=2$', 0], ['$|z-1|=|z-i|$', 1], ['$|z|=5$', 0], ['$\\text{Re}(z)=4$', 1], ['$z\\bar z=9$', 0], ['$\\text{Im}(z)=\\text{Re}(z)$', 1]]),
  Z(2, 'Circle on the plane', 2), P('2.15'), P('2.14'), W('locus')]);

stop('arg', 'Length and angle', 'Every z has a length r and an angle θ. Look at the quarter first.', '$z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, with $r=|z|$ and $\\tan\\alpha=\\left|\\frac yx\\right|$. Then $\\theta=\\alpha,\\ \\pi-\\alpha,\\ \\alpha-\\pi,\\ -\\alpha$ in quarters 1, 2, 3, 4.', [
  B('Drag z and read its angle. It always stays between −180° and 180°.', [['x', 'x', -4, 4, 1, 3], ['y', 'y', -4, 4, 1, 1]], [-5, 5, -4.7, 4.7, { eq: 1 }], (g, p) => {
    const t = Math.atan2(p.y, p.x), r = Math.hypot(p.x, p.y); D.ax(g, { xl: 'real', yl: 'imaginary' }); if (r) { D.arc(g, 0, 0, 1.2, 0, t || 0.001, K.O, 7); g.arrow(0, 0, p.x, p.y, K.P, 9); g.text(D.n(Math.round(t / deg)) + '°', 1.9 * Math.cos(t / 2), 1.9 * Math.sin(t / 2), { z: 1.5, c: '#A34400' }); } g.text(D.cx(p.x, p.y), p.x, p.y, { dy: p.y >= 0 ? 1.1 : -1.1, z: 1.35, c: '#B3124F' });
  }, p => [['Length r', D.n(Math.hypot(p.x, p.y))], ['Angle', D.n(Math.round(Math.atan2(p.y, p.x) / deg)) + '°']], [
    ['Make the angle 45°.', p => p.x === p.y && p.x > 0, { x: 2, y: 2 }, 'Equal parts give π/4.'], ['Make the angle 135°.', p => p.x === -p.y && p.y > 0, { x: -2, y: 2 }, 'Second quarter: π − π/4.'], ['Make the angle −90°.', p => p.x === 0 && p.y < 0, { x: 0, y: -3 }, 'Straight down, so −π/2.'], ['Make the angle −135°.', p => p.x === p.y && p.x < 0, { x: -3, y: -3 }, 'Third quarter: π/4 − π.']], { m: (p, x, y) => { p.x = clamp(Math.round(x), -4, 4); p.y = clamp(Math.round(y), -4, 4); } }),
  Q('$z=-1+i\\sqrt3$ lies in quarter 2 and $\\alpha=\\frac\\pi3$. Its angle is', ['$\\frac{2\\pi}{3}$', '$\\frac\\pi3$', '$-\\frac\\pi3$', '$-\\frac{2\\pi}{3}$'], '$\\pi-\\frac\\pi3$.'),
  RULE,
  Z(2, 'Principal argument', 2),
  M('Match the point with its angle.', [['$5$', '$0$'], ['$3i$', '$\\frac\\pi2$'], ['$-2$', '$\\pi$'], ['$1-i$', '$-\\frac\\pi4$'], ['$-1-i$', '$-\\frac{3\\pi}{4}$']]),
  P('2.16'), W('euler')]);

stop('dem', 'De Moivre', 'Raise to a power: multiply the angle.', '$(\\cos\\theta+i\\sin\\theta)^n=\\cos n\\theta+i\\sin n\\theta$. Watch out: $\\sin\\theta+i\\cos\\theta=\\cos(\\tfrac\\pi2-\\theta)+i\\sin(\\tfrac\\pi2-\\theta)$.', [
  B('One step turns by θ. Take n steps round the circle.', [['t', 'One step θ', 10, 120, 10, 40, v => v + '°'], ['n', 'Steps n', 1, 12, 1, 2]], [-1.6, 1.6, -1.35, 1.35, { eq: 1 }], (g, p) => {
    D.ax(g, { grid: 0.5, xl: '', yl: '' }); g.circ(0, 0, 1, { w: 4, c: '#9AA0C4' }); for (let i = 0; i < p.n; i++) { D.arc(g, 0, 0, 1, i * p.t * deg, (i + 1) * p.t * deg, i % 2 ? K.T : K.O, 9); } for (let i = 1; i <= p.n; i++) g.dot(Math.cos(i * p.t * deg), Math.sin(i * p.t * deg), i === p.n ? K.Y : '#fff', i === p.n ? 17 : 10); g.arrow(0, 0, Math.cos(p.n * p.t * deg) * 0.9, Math.sin(p.n * p.t * deg) * 0.9, K.I, 7); D.tag(g, `${p.n} × ${p.t}° = ${p.n * p.t}°`, 0.2, 0.07, K.Y, 1.5);
  }, p => [['Total angle', p.n * p.t + '°'], ['Lands on', `${D.n(Math.cos(p.n * p.t * deg))}, ${D.n(Math.sin(p.n * p.t * deg))}`]], [
    ['Use steps of 30° and land on i (the top).', p => p.t === 30 && p.n === 3, { t: 30, n: 3 }, '3 × 30° = 90°, so the cube is i.'], ['Use steps of 60° and land on −1.', p => p.t === 60 && (p.n === 3 || p.n === 9), { t: 60, n: 3 }, '3 × 60° = 180°.'], ['Go round and stop exactly at 1 with 5 or more steps.', p => p.n >= 5 && (p.n * p.t) % 360 === 0, { t: 60, n: 6 }, 'A whole number of full turns brings you back to 1.']]),
  Q('$\\left(\\cos\\frac\\pi6+i\\sin\\frac\\pi6\\right)^{12}=$', ['$1$', '$-1$', '$i$', '$12$'], '$12\\times\\frac\\pi6=2\\pi$, a full turn.'),
  RULE,
  Z(2, 'De Moivre', 2),
  F('$\\frac{1+i}{1-i}=\\frac{(1+i)^2}{@1}=\\frac{@2}{2}=@3$', ['2', '2i', 'i'], ['0', '1', '-i'], 'This one appears again and again. Know it: $\\frac{1+i}{1-i}=i$.'),
  P('2.17'), P('2.24'), W('cubediff')]);

stop('roots', 'Roots make a polygon', 'n roots, spread evenly. They always add to 0.', 'The $n$ roots of 1 sit at angles $\\frac{2k\\pi}{n}$. For $n=3$ they are $1,\\omega,\\omega^2$ with $1+\\omega+\\omega^2=0$ and $\\omega^3=1$.', [
  B('These are all the answers of zⁿ = 1.', [['n', 'n', 2, 8, 1, 5], ['k', 'Walk to root number', 0, 7, 1, 1]], [-1.7, 1.7, -1.4, 1.4, { eq: 1 }], (g, p) => {
    D.ax(g, { grid: 0.5, xl: '', yl: '' }); g.circ(0, 0, 1, { w: 3, c: '#9AA0C4' }); const P0 = Array.from({ length: p.n }, (_, i) => [Math.cos(2 * pi * i / p.n), Math.sin(2 * pi * i / p.n)]); g.poly(P0, { fill: K.y, a: 0.7, w: 5 }); const k = p.k % p.n; P0.forEach((q, i) => g.dot(q[0], q[1], i === k ? K.P : K.Y, i === k ? 18 : 12)); D.arc(g, 0, 0, 0.35, 0, 2 * pi * k / p.n || 0.001, K.O, 6); g.line(0, 0, P0[k][0], P0[k][1], K.P, 5); if (p.n === 3) ['1', 'ω', 'ω²'].forEach((s, i) => g.text(s, P0[i][0] * 1.25, P0[i][1] * 1.25, { z: 1.7 })); D.tag(g, `angle = ${D.n(360 * k / p.n)}°`, 0.17, 0.07, K.Y, 1.35);
  }, p => [['Roots', String(p.n)], ['Between them', D.n(360 / p.n) + '°']], [
    ['Make a square.', p => p.n === 4, { n: 4, k: 1 }, 'z⁴ = 1 gives 1, i, −1, −i.'], ['Make the triangle and walk to ω².', p => p.n === 3 && p.k % 3 === 2, { n: 3, k: 2 }, 'ω² sits at 240°.'], ['Now one more step, back to 1.', p => p.n === 3 && p.k % 3 === 0, { n: 3, k: 3 }, 'So ω³ = 1.']]),
  Q('$1+\\omega=$', ['$-\\omega^2$', '$\\omega^2$', '$0$', '$2\\omega$'], 'Because $1+\\omega+\\omega^2=0$.'),
  RULE,
  Z(2, 'Cube roots of unity', 2),
  F('To solve $z^3=-8i=8(\\cos@1+i\\sin@1)$: length $\\sqrt[3]8=@2$, and add $@3$ to the angle before dividing by 3.', ['\\tfrac{3\\pi}{2}', '2', '2k\\pi'], ['\\tfrac{\\pi}{2}', '8', 'k\\pi'], 'Use $k=0,1,2$.'),
  P('2.19'), P('2.21'), W('z38i')]);

/* ==================== 3 ==================== */
sec(3, 'Theory of equations', '');
stop('vieta', 'Roots and coefficients', 'Signs go minus, plus, minus.', 'For $x^3+bx^2+cx+d=0$ with roots $\\alpha,\\beta,\\gamma$: sum $=-b$, sum of pairs $=c$, product $=-d$. If the first number is $a$, divide by $a$.', [
  B('Move the three roots. Watch the numbers in the equation.', [['a', 'Root 1', -4, 4, 1, -2], ['b', 'Root 2', -4, 4, 1, 1], ['c', 'Root 3', -4, 4, 1, 3]], [-5, 5, -32, 32], (g, p) => {
    const s = p.a + p.b + p.c, q = p.a * p.b + p.b * p.c + p.a * p.c, r = p.a * p.b * p.c; D.ax(g, { gridy: 8, xt: [-4, -2, 2, 4] }); g.plot(x => (x - p.a) * (x - p.b) * (x - p.c), -5, 5, K.I, { w: 7 }); [[p.a, K.P], [p.b, K.T], [p.c, K.O]].forEach(([x, c]) => g.dot(x, 0, c, 13)); const t = (v, z) => v ? ` ${v < 0 ? '−' : '+'} ${Math.abs(v) === 1 && z ? '' : Math.abs(v)}${z}` : ''; D.big(g, `x³${t(-s, 'x²')}${t(q, 'x')}${t(-r, '')} = 0`, 0.93, 1.8);
  }, p => [['Sum', D.n(p.a + p.b + p.c)], ['Pairs', D.n(p.a * p.b + p.b * p.c + p.a * p.c)], ['Product', D.n(p.a * p.b * p.c)]], [
    ['Make the x² term vanish, without using 0 or equal roots.', p => p.a + p.b + p.c === 0 && p.a * p.b * p.c !== 0 && new Set([p.a, p.b, p.c]).size === 3, { a: -3, b: 1, c: 2 }, 'The sum of the roots is 0, so there is no x² term.'], ['Make the last number of the equation −6 (product 6).', p => p.a * p.b * p.c === 6, { a: 1, b: 2, c: 3 }, 'The last number is the product with its sign changed.'], ['Make the roots 1, 2 and 4.', p => [p.a, p.b, p.c].sort().join() === '1,2,4', { a: 1, b: 2, c: 4 }, 'x³ − 7x² + 14x − 8. Sum 7, pairs 14, product 8.']], { gr: (p, x) => ['a', 'b', 'c'].reduce((m, k) => Math.abs(p[k] - x) < Math.abs(p[m] - x) ? k : m, 'a'), m: (p, x, y, h) => { p[h] = clamp(Math.round(x), -4, 4); } }),
  Q('For $x^3-5x^2+3x+7=0$ the sum of the roots is', ['$5$', '$-5$', '$3$', '$7$'], 'Change the sign of the $x^2$ number.'),
  RULE,
  Z(3, 'Sum or product of roots', 2), Z(3, 'Build the equation', 1), Z(3, 'Symmetric sums', 2),
  F('$\\frac1\\alpha+\\frac1\\beta=\\frac{@1}{@2}$ and $\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-@3$', ['\\alpha+\\beta', '\\alpha\\beta', '2\\alpha\\beta'], ['\\alpha-\\beta', '\\alpha\\beta^2'], 'Write everything with the sum and the product.'),
  P('3.4'), W('alpha2')]);

stop('disc', 'How many real roots?', 'b² − 4ac: plus gives two, zero gives one, minus gives none.', 'For $ax^2+bx+c=0$, $\\Delta=b^2-4ac$. $\\Delta>0$: two real roots. $\\Delta=0$: equal roots. $\\Delta<0$: no real roots.', [
  B('The curve is y = x² + bx + c.', [['b', 'b', -6, 6, 1, 2], ['c', 'c', -4, 10, 1, -2]], [-6, 6, -7, 12], (g, p) => {
    const d = p.b * p.b - 4 * p.c; D.ax(g, { gridy: 2 }); g.plot(x => x * x + p.b * x + p.c, -6, 6, K.I, { w: 7 }); if (d >= 0) { [-1, 1].forEach(s => g.dot((-p.b + s * Math.sqrt(d)) / 2, 0, K.Y, 13)); } D.tag(g, `b² − 4c = ${p.b * p.b} − ${p.c < 0 ? '(' + D.n(4 * p.c) + ')' : 4 * p.c} = ${D.n(d)}`, 0.5, 0.93, d > 0 ? K.Y : d ? K.p : K.t, 1.4);
  }, p => { const d = p.b * p.b - 4 * p.c; return [['Real roots', d > 0 ? 'two' : d ? 'none' : 'equal']]; }, [
    ['Lift the curve off the axis: no real roots.', p => p.b * p.b < 4 * p.c, { b: 2, c: 4 }, 'b² − 4c is minus, so there is no real square root.'], ['Make it just touch the axis, with b = 4.', p => p.b === 4 && p.c === 4, { b: 4, c: 4 }, '16 − 16 = 0. Both roots are −2.'], ['Touch the axis on the right side.', p => p.b * p.b === 4 * p.c && p.b < 0, { b: -6, c: 9 }, 'x² − 6x + 9 = (x − 3)².']], { fr: (p, d) => { p.b = clamp(p.b - d / 45, -6, 6); } }),
  Q('$x^2+kx+25=0$ has equal roots when $k=$', ['$\\pm10$', '$\\pm5$', '$25$', '$\\pm100$'], '$k^2=4\\times25$.'),
  RULE,
  Z(3, 'Equal roots', 2),
  O('$x^2+2(k+2)x+9k=0$ has equal roots. Find $k$. Tap in order.', ['$\\Delta=0$', '$4(k+2)^2-4(9k)=0$', '$k^2+4k+4-9k=0$', '$k^2-5k+4=0$', '$k=1$ or $k=4$']),
  P('3.6'), W('equalk')]);

stop('pair', 'Roots with a partner', 'Complex roots come in pairs. So do surds.', 'If all coefficients are real and $a+ib$ is a root, so is $a-ib$. If all are rational and $p+\\sqrt q$ is a root, so is $p-\\sqrt q$.', [
  B('The curve is y = (x − p)² + q. The small picture shows where its two roots live.', [['p', 'p', -3, 3, 1, 0], ['q', 'q', -4, 4, 1, -1]], [-6, 6, -5, 9, { box: [0, 0, 0.56, 1] }], (g, p) => {
    D.ax(g, { gridy: 2, xl: '', yl: '' }); g.plot(x => (x - p.p) ** 2 + p.q, -6, 6, K.I, { w: 6 }); if (p.q <= 0) [-1, 1].forEach(s => g.dot(p.p + s * Math.sqrt(-p.q), 0, K.Y, 11)); g.view(-5.4, 5.4, -4, 4, { eq: 1, box: [0.58, 0.1, 1, 1] }); D.ax(g, { xl: 'real', yl: 'imaginary' }); const r = Math.sqrt(Math.abs(p.q)); (p.q <= 0 ? [[p.p - r, 0], [p.p + r, 0]] : [[p.p, r], [p.p, -r]]).forEach(q => g.dot(q[0], q[1], K.P, 13)); const s = p.q > 0 ? `${D.n(p.p)} ± ${r === 1 ? '' : Number.isInteger(r) ? r : '√' + p.q}i` : p.q ? `${D.n(p.p)} ± ${Number.isInteger(r) ? r : '√' + -p.q}` : `${D.n(p.p)}, ${D.n(p.p)}`; D.tag(g, `roots: ${s}`, 0.78, 0.08, K.Y, 1.3);
  }, p => [['Equation', `x² ${-2 * p.p < 0 ? '−' : '+'} ${Math.abs(2 * p.p)}x ${p.p * p.p + p.q < 0 ? '−' : '+'} ${Math.abs(p.p * p.p + p.q)}`]], [
    ['Make the roots 2 + i and 2 − i.', p => p.p === 2 && p.q === 1, { p: 2, q: 1 }, 'The curve floats above the axis. The roots left the real line as a pair.'], ['Make the roots 1 ± √3.', p => p.p === 1 && p.q === -3, { p: 1, q: -3 }, 'Again a pair, one on each side of 1.'], ['Make the roots ± 2i.', p => p.p === 0 && p.q === 4, { p: 0, q: 4 }, 'x² + 4 = 0.']]),
  Q('Real coefficients. One root is $3-2i$. Another root must be', ['$3+2i$', '$-3+2i$', '$2-3i$', '$-3-2i$'], 'Only the sign of $i$ changes.'),
  RULE,
  Z(3, 'Partner root', 2),
  F('Roots $2\\pm\\sqrt3$: sum $=@1$, product $=4-3=@2$. Equation: $x^2-@1x+@2=0$', ['4', '1'], ['2\\sqrt3', '7'], 'Short and safe: sum, product, equation.'),
  Q('Lowest degree with rational coefficients and root $\\sqrt2+\\sqrt3$ is', ['$4$', '$2$', '$3$', '$1$'], 'Partners: $\\pm\\sqrt2\\pm\\sqrt3$. That makes four.'),
  P('3.3'), W('minpoly')]);

stop('fac', 'Find one root, then divide', 'Add the coefficients. Zero? Then 1 is a root.', 'If the coefficients add to 0, $x=1$ is a root. If odd and even places add to the same, $x=-1$ is a root. Then divide and solve the smaller equation.', [
  B('Hunt for the roots of x³ − 3x² − 33x + 35. The bar shows the value at x.', [['x', 'Try x', -7, 9, 1, -2]], [-8, 10, -190, 150], (g, p) => {
    const f = x => x ** 3 - 3 * x * x - 33 * x + 35, v = f(p.x); D.ax(g, { grid: 2, gridy: 50, xt: [-5, 1, 7] }); g.plot(f, -8, 10, '#9AA0C4', { dash: 1, w: 4 }); g.line(p.x, 0, p.x, v, v ? K.P : K.Y, 12); g.dot(p.x, v, v ? K.P : K.Y, 15); D.tag(g, v ? `value = ${D.n(v)}` : `${D.n(p.x)} is a root!`, 0.5, 0.07, v ? '#fff' : K.Y, 1.6);
  }, p => [['x', D.n(p.x)], ['Value', D.n(p.x ** 3 - 3 * p.x * p.x - 33 * p.x + 35)]], [
    ['1 − 3 − 33 + 35 = 0. Which root does that give?', p => p.x === 1, { x: 1 }, 'Putting x = 1 just adds the coefficients.'], ['The rest is x² − 2x − 35. Find its positive root.', p => p.x === 7, { x: 7 }, '7 works.'], ['Find the last one. The three roots add to 3.', p => p.x === -5, { x: -5 }, '1 + 7 − 5 = 3.']], { m: (p, x) => { p.x = clamp(Math.round(x), -7, 9); } }),
  Q('$2x^3+11x^2-9x-18=0$: here $2-9=-7$ and $11-18=-7$. So a root is', ['$-1$', '$1$', '$2$', '$0$'], 'Odd places and even places give the same total.'),
  RULE,
  X('Divide $x^3-3x^2-33x+35$ by $x-1$. The bottom row is $1,\\ -2,\\ -35,\\ 0$. Tap the remainder.', [[1, -2, -35, 0]], ['0,3'], 'Remainder 0 proves that 1 is a root. The rest is $x^2-2x-35$.'),
  Z(3, 'Which root is easy?', 2), Z(3, 'Two known roots', 1), Z(3, 'Roots in A.P.', 1), Z(3, 'Multiply the roots', 1), P('3.5'), W('sumzero')]);

stop('recip', 'Equations that read the same both ways', 'If r is a root, so is 1/r. Use y = x + 1/x.', 'In a reciprocal equation the coefficients read the same backwards. Divide by $x^2$ and put $y=x+\\frac1x$, so $x^2+\\frac{1}{x^2}=y^2-2$.', [
  B('One root is r. Its partner is always 1/r.', [['r', 'r (in quarters)', 1, 16, 1, 6, v => D.fr(v / 4)]], [-0.3, 4.4, -1.4, 5.4], (g, p) => {
    const r = p.r / 4; g.line(0, 0, 4.3, 0, K.K, 4); [0, 1, 2, 3, 4].forEach(i => { g.line(i, -0.12, i, 0.12, K.K, 3); g.text(String(i), i, 0, { dy: -1.1, z: 1.1 }); }); g.line(1, 0, 1, 1.7, '#9AA0C4', 3, 1); g.circ((r + 1 / r) / 2, 0, Math.abs(r - 1 / r) / 2, { ry: 1.1, t0: 0, t1: pi, c: K.O, w: 5 }); g.dot(1 / r, 0, K.T, 15); g.dot(r, 0, K.P, 17); g.text('r', r, 0, { dy: 1.4, z: 1.5, c: '#B3124F' }); if (p.r !== 4) g.text('1/r', 1 / r, 0, { dy: 1.4, z: 1.5, c: '#0B6B60' });
    D.big(g, `y = ${D.fr(r)} + ${D.fr(1 / r)} = ${D.n(r + 1 / r)}`, 0.13, 2);
  }, p => [['r', D.fr(p.r / 4)], ['1/r', D.fr(4 / p.r)], ['y', D.n(p.r / 4 + 4 / p.r)]], [
    ['Make y = 2.5.', p => p.r === 8 || p.r === 2, { r: 8 }, '2 and ½ are partners.'], ['Make the two partners meet.', p => p.r === 4, { r: 4 }, 'At 1 both are the same and y = 2, the smallest value.'], ['Find r bigger than 3 with y = 4.25.', p => p.r === 16, { r: 16 }, '4 and ¼.']], { m: (p, x) => { p.r = clamp(Math.round(x * 4), 1, 16); } }),
  Q('Which equation is reciprocal?', ['$6x^4-5x^3-38x^2-5x+6=0$', '$6x^4-5x^3+x-1=0$', '$x^4+2x^3+3x^2+4x+5=0$'], 'Read the coefficients backwards.'),
  RULE,
  O('Solve $6x^4-35x^3+62x^2-35x+6=0$. Order the steps.', ['Divide by $x^2$', '$6\\left(x^2+\\frac{1}{x^2}\\right)-35\\left(x+\\frac1x\\right)+62=0$', 'Put $y=x+\\frac1x$', '$6(y^2-2)-35y+62=0$', '$y=\\frac52$ or $y=\\frac{10}{3}$', '$x=2,\\frac12,3,\\frac13$']),
  Z(3, 'Reciprocal equation', 1), Z(3, 'Fourth degree by substitution', 2), W('recip3'), W('partly')]);

stop('desc', 'Count the sign changes', 'Count the flips from plus to minus. That is the most positive roots you can have.', 'Descartes: the number of positive roots is the number of sign changes in $P(x)$, or less by 2, 4, and so on. For negative roots count in $P(-x)$.', [
  B('Choose the sign of each term and count the flips.', [['a', 'x³ sign', 0, 1, 1, 1, v => v ? '+' : '−'], ['b', 'x² sign', 0, 1, 1, 1, v => v ? '+' : '−'], ['c', 'x sign', 0, 1, 1, 1, v => v ? '+' : '−'], ['d', 'last sign', 0, 1, 1, 0, v => v ? '+' : '−']], [0, 4, 0, 3], (g, p) => {
    const s = [p.a, p.b, p.c, p.d], T0 = ['2x³', '5x²', '4x', '3']; let n = 0; s.forEach((v, i) => { g.poly([[i + 0.1, 1], [i + 0.9, 1], [i + 0.9, 1.9], [i + 0.1, 1.9]], { fill: v ? K.t : K.p, w: 5 }); g.text((v ? '+' : '−') + T0[i], i + 0.5, 1.45, { z: 1.9, halo: 'transparent' }); if (i && s[i - 1] !== v) { n++; g.circ(i, 2.1, 0.32, { ry: 0.45, t0: 0, t1: pi, c: K.O, w: 7 }); g.text('flip', i, 2.62, { z: 1.2, c: '#A34400' }); } }); D.big(g, `${n} ${n === 1 ? 'flip' : 'flips'}`, 0.85, 2.2);
  }, p => [['Sign changes', String([p.a, p.b, p.c, p.d].reduce((n, v, i, z) => n + (i && z[i - 1] !== v ? 1 : 0), 0))]], [
    ['Make 3 flips.', p => p.a !== p.b && p.b !== p.c && p.c !== p.d, { a: 1, b: 0, c: 1, d: 0 }, 'At most 3 positive roots. It could also be 1.'], ['Make no flips at all.', p => p.a === p.b && p.b === p.c && p.c === p.d, { a: 1, b: 1, c: 1, d: 1 }, 'No positive root is possible.'], ['Make exactly 2 flips.', p => [p.a, p.b, p.c, p.d].reduce((n, v, i, z) => n + (i && z[i - 1] !== v ? 1 : 0), 0) === 2, { a: 1, b: 0, c: 1, d: 1 }, '2 positive roots or none.']]),
  Q('$x^5+x^3+x+7$ has how many positive roots?', ['None', 'One', 'Three', 'Five'], 'No sign change at all.'),
  RULE,
  F('$P(x)=x^3-x^2-2x+5$, so $P(-x)=@1x^3-x^2@22x+5$', ['-', '+'], ['+', '-'], 'Odd powers change sign. Even powers stay.'),
  Z(3, 'Descartes rule', 2), P('3.9'), P('3.10'), P('3.8')]);
})();
