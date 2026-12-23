// Small helpers shared by the questions, the labs and the pages. No page elements are touched here, so the tests can run it.
globalThis.MC ??= {};
MC.random = Math.random;
MC.rnd = (a, b) => a + Math.floor(MC.random() * (b - a + 1));
MC.pick = list => list[MC.rnd(0, list.length - 1)];
MC.shuffle = list => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = MC.rnd(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
MC.gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
MC.nz = (a, b) => { let n = 0; while (!n) n = MC.rnd(a, b); return n; };          // any whole number but 0

// ---------- writing maths ----------
MC.n = x => (x < 0 ? "−" : "") + Math.abs(x).toLocaleString("en-US", { maximumFractionDigits: 6 });
MC.low = (p, q) => { const g = MC.gcd(p, q) * (q < 0 ? -1 : 1); return [p / g || 0, q / g]; };
MC.frac = (p, q = 1) => { [p, q] = MC.low(p, q); return q === 1 ? MC.n(p) : `${p < 0 ? "−" : ""}<span class="fr" role="math" aria-label="${Math.abs(p)} over ${q}"><i>${Math.abs(p)}</i><i>${q}</i></span>`; };
MC.pow = (b, e) => `${b}<sup>${typeof e === "number" ? MC.n(e) : e}</sup>`;
MC.xp = (v, e) => e === 0 ? "" : e === 1 ? v : MC.pow(v, e);
MC.rad = n => `<span class="rad" role="math" aria-label="square root of ${String(n).replace(/<[^>]+>/g, "")}">√<span>${n}</span></span>`;
MC.crad = (c, n) => n === 1 ? MC.n(c) : (c === 1 ? "" : c === -1 ? "−" : MC.n(c)) + MC.rad(n);
MC.pt = (x, y) => `(${MC.n(x)}, ${MC.n(y)})`;
MC.plus = k => k === 0 ? "" : k > 0 ? ` + ${MC.n(k)}` : ` − ${MC.n(-k)}`;
MC.mx = (p, q = 1, v = "x") => { [p, q] = MC.low(p, q); return p === 0 ? "" : q === 1 && Math.abs(p) === 1 ? (p < 0 ? "−" : "") + v : MC.frac(p, q) + v; };
MC.rule = (p, q, b) => "y = " + (p === 0 ? MC.n(b) : MC.mx(p, q) + MC.plus(b));
MC.inside = h => h === 0 ? "x" : h > 0 ? `x − ${h}` : `x + ${-h}`;                 // the x − h part
MC.lead = a => a === 1 ? "" : a === -1 ? "−" : MC.n(a);
MC.vrule = (a, h, k) => `y = ${MC.lead(a)}|${MC.inside(h)}|${MC.plus(k)}`;
MC.srule = (a, h, k) => `y = ${MC.lead(a)}${MC.rad(MC.inside(h))}${MC.plus(k)}`;
MC.simp = n => { let out = 1, r = n; for (let f = 2; f * f <= r; f++) while (r % (f * f) === 0) { r /= f * f; out *= f; } return [out, r]; };   // √n = out√r

// "−3/4", "1,200" and "2.5" all become numbers. Anything else is NaN.
MC.num = s => {
  const t = String(s).replace(/[−–]/g, "-").replace(/[,\s$]/g, ""), m = /^(-?\d*\.?\d+)(?:\/(-?\d*\.?\d+))?$/.exec(t);
  return m ? (m[2] === undefined ? +m[1] : +m[2] ? m[1] / m[2] : NaN) : NaN;
};
MC.same = (a, b) => Math.abs(a - b) < 1e-9;

// ---------- questions ----------
// typed answer    MC.Q("3 + 4?", 7, {...}) or MC.Q("...", [{ pre: "m =", a: 2 }, { pre: "b =", a: 5 }], {...})
// choices         MC.P("Which?", [["the right one"], ["a wrong one", "why it is wrong"], ...], {...})
// a toy to set    MC.B("Graph it", "zip", { cfg, state, goal, blind }, {...})
// small steps     MC.STEPS("Work it out", [["Ask", 7, "hint"], ["Ask", [["right"], ["wrong", "why"]], "hint"]], {...})
// sort, match     MC.SORT(ask, bins, [[card, bin, why]], {...}), MC.MATCH(ask, [[left, right, why]], {...})
// put in order    MC.ORDER(ask, [first, second, ...], why, {...})
// find a mistake  MC.GOOF(ask, [[line, why it is fine]], bad, why, {...})
// extras: hint, work (the worked solution), see(answer) → a picture (no answer yet = the picture clue), vis, wrong ({ answer: message }), check (values => message)
MC.Q = (ask, a, more = {}) => ({ kind: "fields", ask, fields: Array.isArray(a) ? a : [{ a }], ...more });
MC.P = (ask, opts, more = {}) => ({ kind: "pick", ask, opts: MC.shuffle(opts.map(([t, why, v], i) => ({ t, why, v, ok: i === 0 }))), ...more });
MC.B = (ask, toy, spec, more = {}) => ({ kind: "build", ask, toy, blind: true, ...spec, ...more });
// graph questions are set on a toy: a line on the zipline, |x| on the V, √x on the ramp
MC.G = (ask, t, more = {}) => t.type === "line" ? MC.B(ask, "zip", { goal: { p: t.p, q: t.q, b: t.b }, state: { b: 0, u: 0, r: 2 }, show: MC.rule(t.p, t.q, t.b) }, more) : MC.B(ask, t.type === "abs" ? "vee" : "ramp", { goal: { a: t.a, h: t.h, k: t.k }, show: (t.type === "abs" ? MC.vrule : MC.srule)(t.a, t.h, t.k) }, more);
MC.STEPS = (ask, parts, more = {}) => ({ kind: "steps", ask, parts: parts.map(([t, a, hint, x = {}]) => ({ hint, ...(Array.isArray(a) && Array.isArray(a[0]) ? MC.P(t, a, x) : MC.Q(t, a, x)) })), ...more });
MC.SORT = (ask, bins, cards, more = {}) => ({ kind: "sort", ask, bins, cards: MC.shuffle(cards.map(([t, to, why]) => ({ t, to, why }))), ...more });
MC.MATCH = (ask, pairs, more = {}) => ({ kind: "match", ask, bins: pairs.map(p => p[0]), cards: MC.shuffle(pairs.map(([, t, why], to) => ({ t, to, why }))), ...more });
MC.ORDER = (ask, items, why, more = {}) => ({ kind: "order", ask, bins: items.map((_, i) => i + 1), cards: MC.shuffle(items.map((t, to) => ({ t, to, why }))), ...more });
MC.GOOF = (ask, lines, bad, why, more = {}) => ({ kind: "goof", ask, lines: lines.map(l => Array.isArray(l) ? l : [l, "Work it out again: this line is correct."]), bad, why, ...more });
// the right answer in words, for the teacher view and the worked solutions
// a decimal that never ends is shown as a fraction
MC.tidy = v => { if (MC.same(Math.round(v * 1e4) / 1e4, v)) return MC.n(v); for (let q = 3; q < 100; q++) if (Math.abs(v * q - Math.round(v * q)) < 1e-7) return MC.frac(Math.round(v * q), q); return MC.n(+v.toFixed(2)); };
MC.answer = q => q.kind === "fields" ? q.fields.map(f => `${f.pre ? f.pre + " " : ""}${f.show ?? (Number.isInteger(f.a) || !f.q ? MC.tidy(f.a) : MC.frac(Math.round(f.a * f.q), f.q))}${f.post ? " " + f.post : ""}`).join(", ") : q.kind === "pick" ? q.opts.find(o => o.ok).t : q.kind === "build" ? q.show || Object.entries(q.goal).map(([k, v]) => `${k} = ${MC.n(v)}`).join(", ") : q.kind === "steps" ? q.parts.map(MC.answer).join("; ") : q.kind === "sort" ? q.bins.map((b, i) => `${b}: ${q.cards.filter(c => c.to === i).map(c => c.t).join(", ")}`).join("; ") : q.kind === "match" ? q.bins.map((b, i) => `${b} → ${q.cards.find(c => c.to === i).t}`).join("; ") : q.kind === "order" ? q.bins.map((_, i) => q.cards.find(c => c.to === i).t).join(", then ") : `Line ${q.bad + 1}: ${q.lines[q.bad][0]}`;

// ---------- graph paper as an SVG string ----------
MC.paper = ({ x = [-6, 6], y = [-6, 6], w = 360, step = 1, ystep = step, num = 2, ynum = num, label = "" }) => {
  const pad = 14, low0 = y[0] < 0 ? pad : 30, left = x[0] < 0 ? pad : 30, h = Math.round((w - left - pad) * ((y[1] - y[0]) / ystep) / ((x[1] - x[0]) / step)) + pad + low0;
  const X = v => left + (v - x[0]) / (x[1] - x[0]) * (w - left - pad), Y = v => h - low0 - (v - y[0]) / (y[1] - y[0]) * (h - pad - low0), f = v => +v.toFixed(1);
  let grid = "", nums = "";
  const ax = Math.min(Math.max(0, x[0]), x[1]), ay = Math.min(Math.max(0, y[0]), y[1]);
  for (let v = x[0]; v <= x[1] + 1e-9; v += step) { grid += `<path d="M${f(X(v))} ${pad}V${h - low0}"/>`; if (Math.abs(v) > 1e-9 && Math.round(v / step) % num === 0) nums += `<text x="${f(X(v))}" y="${f(Y(ay) + 14)}" text-anchor="middle">${MC.n(v)}</text>`; }
  for (let v = y[0]; v <= y[1] + 1e-9; v += ystep) { grid += `<path d="M${left} ${f(Y(v))}H${w - pad}"/>`; if (Math.abs(v) > 1e-9 && Math.round(v / ystep) % ynum === 0) nums += `<text x="${f(X(ax) - 5)}" y="${f(Y(v) + 4)}" text-anchor="end">${MC.n(v)}</text>`; }
  const id = "c" + Math.floor(Math.random() * 1e9);
  const curve = (fn, cls = "curve", extra = "") => {
    let d = "", on = false; const N = 240, top = y[1] + (y[1] - y[0]), low = y[0] - (y[1] - y[0]);
    for (let i = 0; i <= N; i++) { const v = x[0] + (x[1] - x[0]) * i / N, t = fn(v); if (Number.isFinite(t) && t < top && t > low) { d += `${on ? "L" : "M"}${f(X(v))} ${f(Y(t))}`; on = true; } else on = false; }
    return `<path class="${cls}" clip-path="url(#${id})" d="${d}" ${extra}/>`;
  };
  const upright = (v, cls = "curve") => `<path class="${cls}" d="M${f(X(v))} ${pad}V${h - low0}"/>`;
  const dot = (a, b, cls = "", t = "") => `<circle class="dot ${cls}" cx="${f(X(a))}" cy="${f(Y(b))}" r="7"/>${t ? `<text class="tag" x="${f(X(a) + (X(a) > w - 90 ? -10 : 10))}" y="${f(Y(b) < 34 ? Y(b) + 22 : Y(b) - 11)}" text-anchor="${X(a) > w - 90 ? "end" : "start"}">${t}</text>` : ""}`;
  const base = `<defs><clipPath id="${id}"><rect x="${left}" y="${pad}" width="${w - left - pad}" height="${h - pad - low0}"/></clipPath></defs><rect class="sheet" x="1" y="1" width="${w - 2}" height="${h - 2}" rx="12"/><g class="grid">${grid}</g><path class="axis" d="M${f(X(ax))} ${pad}V${h - low0}M${left} ${f(Y(ay))}H${w - pad}"/><g class="nums">${nums}</g>`;
  return { w, h, X, Y, x, y, step, ystep, curve, upright, dot, base, svg: inner => `<svg class="paper" style="--r:${(w / h).toFixed(3)}" viewBox="0 0 ${w} ${h}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>${base}${inner}</svg>` };
};
// a line on graph paper with some marked points
MC.linePic = (p, q, b, pts = [], opt = {}) => { const g = MC.paper({ label: `A line on a grid${pts.length ? " through " + pts.map(a => `(${a[0]}, ${a[1]})`).join(" and ") : ""}`, ...opt }); return g.svg(g.curve(x => p / q * x + b) + pts.map(a => g.dot(a[0], a[1], "", opt.tags === false ? "" : MC.pt(...a))).join("")); };
MC.table = (heads, rows) => `<table class="tbl"><tbody>${rows.map((r, i) => `<tr><th scope="row">${heads[i]}</th>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;

// ---------- words ----------
MC.su = v => String(v).replace(/-/g, "−").replace(/[0-9−+x]/g, d => ({ "−": "⁻", "+": "⁺", x: "ˣ" })[d] || "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]);     // 12 → ¹², for SVG text
MC.esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
// HTML to one line of plain text: fractions as 2/3, roots as √12, powers as x³. The teacher view stores and shows only this.
MC.plain = html => {
  let s = String(html).replace(/<svg.*?<\/svg>/gs, " ").replace(/<table.*?<\/table>/gs, t => " " + [...t.matchAll(/<tr>(.*?)<\/tr>/gs)].map(r => r[1].replace(/<\/t[hd]>/g, ", ").replace(/<[^>]+>/g, "").replace(/, $/, "")).join("; ") + " "), was;
  do { was = s; s = s.replace(/<span class="rad"[^>]*>√<span>([^<]*)<\/span><\/span>/g, (_, a) => /^[\dA-Za-z]+$/.test(a) ? "√" + a : `√(${a})`).replace(/<span class="fr[^>]*><i>([^<]*)<\/i><i>([^<]*)<\/i><\/span>/g, (_, a, b) => /^[\dA-Za-z.,]+$/.test(a + b) ? `${a}/${b}` : `(${a})/(${b})`).replace(/<sup>([^<]*)<\/sup>/g, (_, e) => /^[\d−+x]+$/.test(e) ? MC.su(e) : `^(${e})`); } while (s !== was);
  return s.replace(/<br>/g, " ").replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
};
// the same line, ready to be read aloud
MC.aloud = html => MC.plain(html.replace(/<\/(b|p|div|li|h\d)>/g, "$& ")).replace(/√\(?([^)\s]+)\)?/g, "the square root of $1").replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹⁻ˣ]+)/g, e => " to the power " + [...e].map(c => ({ "⁻": "minus ", "ˣ": "x" })[c] ?? "⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c)).join("") + " ").replace(/(\d|\))\/(\d|\()/g, "$1 over $2").replace(/÷/g, " divided by ").replace(/×|·/g, " times ").replace(/−/g, " minus ").replace(/\+/g, " plus ").replace(/=/g, " equals ").replace(/\|([^|]+)\|/g, " the absolute value of $1 ").replace(/≥/g, " is at least ").replace(/≤/g, " is at most ").replace(/\$([\d,.]+)/g, "$1 dollars").replace(/\s+/g, " ");
MC.wait = ms => new Promise(r => MC.FAST ? r() : setTimeout(r, ms));
MC.calm = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
MC.el = html => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };
// k items made by make(i), no two with the same key
MC.some = (k, make, key = x => x[0]) => { const out = [], seen = new Set(); for (let t = 0; out.length < k && t < 4000; t++) { const x = make(out.length), id = [].concat(key(x)).map(String); if (id.some(v => seen.has(v))) continue; id.forEach(v => seen.add(v)); out.push(x); } if (out.length < k) throw Error("could not make enough items"); return out; };
