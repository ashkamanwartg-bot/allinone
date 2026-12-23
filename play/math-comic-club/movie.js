// Animated proofs. A movie is a list of frames; every shape has a name, and a shape that keeps its name glides to its
// new place in the next frame. R block, C circle, T words, L line.
(() => {
  const K = "#1B1B2F";
  MC.S = {
    R: (id, x, y, w, h, fill = "#FFC83D", o = 1) => ({ id, k: "r", v: [x, y, w, h, o], fill }), C: (id, x, y, r, fill = "#E0A04E", o = 1) => ({ id, k: "c", v: [x, y, r, o], fill }),
    T: (id, x, y, text, size = 34, fill = K, o = 1) => ({ id, k: "t", v: [x, y, size, o], text, fill }), L: (id, a, b, c, d, fill = K, w = 5, o = 1) => ({ id, k: "l", v: [a, b, c, d, w, o], fill }),
  };
  const draw = (s, v) => { const f = x => +x.toFixed(1), o = v.at(-1); if (o <= .01) return ""; return s.k === "r" ? `<g opacity="${f(o)}"><rect x="${f(v[0] + 6)}" y="${f(v[1] + 6)}" width="${f(Math.max(0, v[2]))}" height="${f(Math.max(0, v[3]))}" rx="6" fill="${K}"/><rect x="${f(v[0])}" y="${f(v[1])}" width="${f(Math.max(0, v[2]))}" height="${f(Math.max(0, v[3]))}" rx="6" fill="${s.fill}" stroke="${K}" stroke-width="4"/></g>` : s.k === "c" ? `<circle cx="${f(v[0])}" cy="${f(v[1])}" r="${f(Math.max(0, v[2]))}" fill="${s.fill}" stroke="${K}" stroke-width="4" opacity="${f(o)}"/>` : s.k === "l" ? `<path d="M${f(v[0])} ${f(v[1])}L${f(v[2])} ${f(v[3])}" stroke="${s.fill}" stroke-width="${f(v[4])}" stroke-linecap="round" opacity="${f(o)}"/>` : `<text x="${f(v[0])}" y="${f(v[1])}" font-size="${f(v[2])}" fill="${s.fill}" opacity="${f(o)}" text-anchor="middle">${s.text}</text>`; };
  MC.movie = (frames, { size = [800, 420], onframe } = {}) => {
    const el = MC.el(`<div class="movie"><svg viewBox="0 0 ${size.join(" ")}" role="img"></svg><p class="cap" aria-live="polite"></p><div class="reel"><button type="button" class="btn back">Back</button><span class="frames"></span><button type="button" class="btn on">Next</button></div></div>`), svg = el.querySelector("svg"), cap = el.querySelector(".cap"), [back, on] = el.querySelectorAll("button"); let i = -1, run = 0;
    const show = to => {
      const from = frames[i]?.s || [], next = frames[to].s, mine = ++run, t0 = performance.now(), ms = MC.calm() || MC.FAST || i < 0 ? 0 : 900, ids = new Map(from.map(s => [s.id, s])); i = to;
      cap.innerHTML = frames[to].cap; svg.setAttribute("aria-label", MC.plain(frames[to].cap)); el.querySelector(".frames").textContent = `${to + 1} of ${frames.length}`; back.disabled = !to; on.textContent = to === frames.length - 1 ? "Play it again" : "Next"; onframe?.(to, frames.length);
      const gone = from.filter(s => !next.some(n => n.id === s.id)), tick = now => { if (mine !== run || !el.isConnected && ms) return; const p = ms ? Math.min(1, (now - t0) / ms) : 1, e = p < .5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2; svg.innerHTML = [...gone.map(s => p < 1 ? draw(s, [...s.v.slice(0, -1), s.v.at(-1) * (1 - e)]) : ""), ...next.map(s => { const a = ids.get(s.id); return draw(s, a && a.k === s.k ? s.v.map((v, k) => a.v[k] + (v - a.v[k]) * e) : [...s.v.slice(0, -1), s.v.at(-1) * e]); })].join(""); if (p < 1) requestAnimationFrame(tick); }; tick(t0);
    };
    back.onclick = () => show(i - 1); on.onclick = () => { MC.sound?.touch(i + 3); show(i === frames.length - 1 ? 0 : i + 1); }; show(0); return el;
  };
})();
