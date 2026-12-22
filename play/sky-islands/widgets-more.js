/* Sky Islands: more pictures, and more things to do with a finger. */
(() => {
  "use strict";
  const W = window.SKYW, { esc, times, things, coin } = W;
  const INK = "#2A1F55";

  // bundles of five, as a child draws them
  const tally = n => {
    const bundle = k => `<svg class="tally" viewBox="0 0 ${k === 5 ? 52 : k * 11 + 6} 44" aria-hidden="true">${times(Math.min(k, 4), i => `<path d="M${8 + i * 10} 5v34" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`)}${k === 5 ? `<path d="M2 33 48 11" stroke="#FF4F8B" stroke-width="4" stroke-linecap="round"/>` : ""}</svg>`;
    return `<span class="tallies" role="img" aria-label="${n} tally marks">${times(Math.floor(n / 5), () => bundle(5))}${n % 5 ? bundle(n % 5) : ""}</span>`;
  };

  W.addScene({
    bags: s => `<div class="bags">${s.groups.flatMap(([size, count]) => Array.from({ length: count }, () => `<span class="bag" style="--c:${size === 10 ? 5 : size === 5 ? 3 : 2}">${times(size, () => `<i>${s.e}</i>`)}<b>${size}</b></span>`)).join("")}${s.loose ? `<span class="loose">${times(s.loose, () => `<i>${s.e}</i>`)}</span>` : ""}</div>`,
    tally: s => tally(s.n),
    tallytable: s => `<table class="mini">${s.rows.map(([e, name, n]) => `<tr><th>${e} ${esc(name)}</th><td>${tally(n)}</td></tr>`).join("")}</table>`,
    list: s => `<div class="chips-list">${s.items.map(x => `<span>${x}</span>`).join("")}</div>`,
    heap: s => `<div class="heap">${s.items.map((x, i) => `<span style="--i:${i};--r:${((i * 47) % 31) - 15}deg">${x}</span>`).join("")}</div>`,
    plates: s => `<div class="plates still">${s.counts.map(n => `<span class="plate">${times(n, () => `<i>${s.e}</i>`)}</span>`).join("")}</div>${s.pile ? `<div class="pile-of">${times(s.pile, () => `<i>${s.e}</i>`)}</div>` : ""}`,
    array: s => `<div class="array" style="--cols:${s.cols}">${times(s.rows * s.cols, () => `<i>${s.e}</i>`)}</div>`,
    towers: s => `<div class="towers">${s.list.map(([name, n], k) => `<div><span class="tower c${k}">${times(n, () => "<i></i>")}</span><b>${esc(name)}</b></div>`).join("")}</div>`,
    bus: s => `<div class="busstop"><div class="bus"><div class="seats">${times(s.on, () => "<i>🧒</i>")}</div><span class="wheel"></span><span class="wheel"></span></div>${s.stops.map((t, i) => `<p class="stop"><b>Stop ${i + 1}:</b> ${esc(t)}</p>`).join("")}</div>`,
    goods: s => `<div class="goods">${s.items.map(([e, name, price]) => `<span><i>${e}</i>${esc(name)}<b>$${price}</b></span>`).join("")}</div>`,
    units: s => {
      // good: end to end from the start. gap, overlap and late are the three usual mistakes
      const step = s.mode === "gap" ? 44 : s.mode === "overlap" ? 24 : 34, from = s.mode === "late" ? 44 : 10, len = s.len * 34;
      return `<svg class="ruler" viewBox="0 0 ${len + 120} 96" role="img" aria-label="an object measured with blocks"><rect x="10" y="10" width="${len}" height="32" rx="14" fill="#FFB347" stroke="${INK}" stroke-width="3"/><text x="${10 + len / 2}" y="34" text-anchor="middle" font-size="24">${s.e}</text>
${times(s.mode === "gap" ? Math.max(2, Math.floor(len / 44)) : s.mode === "overlap" ? Math.ceil(len / 24) : s.mode === "late" ? s.len - 1 : s.len, i => `<rect x="${from + i * step}" y="52" width="34" height="34" rx="5" fill="#8CCBFF" fill-opacity=".85" stroke="${INK}" stroke-width="2.5"/>`)}</svg>`;
    },
    cups: s => `<div class="cups">${s.list.map(([label, w, h, level]) => `<div><span class="cup" style="width:${w}px;height:${h}px"><i style="height:${level}%"></i></span><b>${esc(label)}</b></div>`).join("")}</div>`,
    dots: s => `<div class="dotsteps">${s.counts.map((n, i) => `<div><span>${n === null ? "?" : times(n, () => "<i></i>")}</span><b>${i + 1}</b></div>`).join("")}</div>`,
    calendar: s => `<div class="calendar"><b>${esc(s.title)}</b><div>${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(d => `<em>${d}</em>`).join("")}${times(s.start, () => "<span></span>")}${times(s.days, i => `<span class="${i + 1 === s.mark ? "mark" : ""}">${i + 1}</span>`)}</div></div>`,
    field: s => `<div class="field" style="--cols:${s.size}">${times(s.size * s.size, i => { const key = `${Math.floor(i / s.size)},${i % s.size}`; return `<span>${s.cells[key] || ""}</span>`; })}</div>`,
    frac: s => `<svg class="shape frac" viewBox="0 0 100 100" role="img" aria-label="a shape cut into parts">${(() => {
      const line = `stroke="${INK}" stroke-width="3"`, fill = i => i < s.shade ? "#FF8FB6" : "#fff";
      if (s.cut === "halfsquare") return `<rect x="6" y="6" width="44" height="88" fill="${fill(0)}" ${line}/><rect x="50" y="6" width="44" height="88" fill="${fill(1)}" ${line}/>`;
      if (s.cut === "unequal") return `<rect x="6" y="6" width="24" height="88" fill="${fill(0)}" ${line}/><rect x="30" y="6" width="64" height="88" fill="${fill(1)}" ${line}/>`;
      if (s.cut === "halfcircle") return `<path d="M50 6a44 44 0 0 0 0 88z" fill="${fill(0)}" ${line}/><path d="M50 6a44 44 0 0 1 0 88z" fill="${fill(1)}" ${line}/>`;
      if (s.cut === "quarters") return times(4, i => `<rect x="${6 + (i % 2) * 44}" y="${6 + Math.floor(i / 2) * 44}" width="44" height="44" fill="${fill(i)}" ${line}/>`);
      if (s.cut === "quartercircle") return ["M50 50V6a44 44 0 0 1 44 44z", "M50 50h44a44 44 0 0 1-44 44z", "M50 50v44A44 44 0 0 1 6 50z", "M50 50H6A44 44 0 0 1 50 6z"].map((d, i) => `<path d="${d}" fill="${fill(i)}" ${line}/>`).join("");
      // four strips of different widths: not quarters
      return [[6, 12], [18, 34], [52, 16], [68, 26]].map(([x, w], i) => `<rect x="${x}" y="6" width="${w}" height="88" fill="${fill(i)}" ${line}/>`).join("");
    })()}</svg>`,
    cubes: s => {
      // isometric blocks: rows go back, each number is how high that stack is
      const U = 26, H = 26, rows = s.heights.length, cols = s.heights[0].length, out = [];
      const tops = s.heights.flatMap((row, r) => row.map((n, c) => (c + r) * (U / 2) - n * H)), top = Math.min(...tops) + 110 + H - U / 2 - 4;
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) for (let z = 0; z < s.heights[r][c]; z++) {
        const x = (c - r) * U + rows * U, y = (c + r) * (U / 2) - z * H + 110;
        out.push(`<g stroke="${INK}" stroke-width="2" stroke-linejoin="round"><path d="M${x} ${y}l${U} ${U / 2}v${H}l${-U} ${-U / 2}z" fill="#4AA3E8"/><path d="M${x + U * 2} ${y}l${-U} ${U / 2}v${H}l${U} ${-U / 2}z" fill="#2F7FC0"/><path d="M${x} ${y}l${U} ${-U / 2} ${U} ${U / 2} ${-U} ${U / 2}z" fill="#BFE6FF"/></g>`);
      }
      return `<svg class="cubes" viewBox="${U - 2} ${top} ${(rows + cols) * U + 4} ${110 + (rows + cols - 2) * (U / 2) + H + U / 2 + 4 - top}" role="img" aria-label="a tower of blocks">${out.join("")}</svg>`;
    },
    mirror: s => `<div class="mirror" style="--cols:${s.cols}">${times(s.cols * s.rows, i => `<span class="${s.on.includes(i) ? "on" : ""}${i % s.cols === s.cols / 2 ? " edge" : ""}"></span>`)}</div>`,
    magic: s => `<div class="chartbit">${s.cells.map(v => `<span class="${v === null ? "ask" : ""}">${v === null ? "?" : v}</span>`).join("")}</div><p class="cap">Every row, column and diagonal makes ${s.sum}.</p>`,
    compass: s => `<div class="facing"><span style="transform:rotate(${s.at * 90}deg)">⬆️</span><small>You are facing this way</small></div>`,
    picture: s => `<div class="bigpic">${s.e}</div>`,
    solid: s => W.solid(s.solid),
    shapes: s => `<div class="shaperow">${s.list.map((n, i) => W.shape(n, s.turns?.[i] || 0)).join("")}</div>`,
    route: s => `<div class="field" style="--cols:${s.size}">${times(s.size * s.size, i => `<span>${s.cells[`${Math.floor(i / s.size)},${i % s.size}`] || ""}</span>`)}</div>${s.arrows ? `<p class="route">${s.arrows}</p>` : ""}`
  });

  W.addInput({
    // type the number: nothing to guess from
    keypad(box, q, change) {
      let text = "";
      box.innerHTML = `<div class="typedrow"><output class="typed" aria-live="polite">?</output><button type="button" class="rub" data-k="⌫" aria-label="Rub out">⌫</button></div><div class="keys">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(k => `<button type="button" data-k="${k}">${k}</button>`).join("")}</div>`;
      const show = () => { box.querySelector(".typed").textContent = text || "?"; change(text); };
      const press = k => { if (k === "⌫") text = text.slice(0, -1); else if (text.length < 4) text = String(Number(text + k)); show(); };
      box.addEventListener("click", e => { const b = e.target.closest("button[data-k]"); if (b) press(b.dataset.k); });
      const keys = e => {
        if (!box.isConnected) return removeEventListener("keydown", keys);
        if (/^\d$/.test(e.key)) press(e.key); else if (e.key === "Backspace") press("⌫");
      };
      addEventListener("keydown", keys);
      return { get: () => text === "" ? null : Number(text), reset: () => { text = ""; show(); }, reveal: () => { text = String(q.answer); show(); } };
    },
    // tap every one that fits
    pick(box, q, change) {
      const on = new Set();
      box.innerHTML = `${q.mirror ? "" : `<p class="cap">Tap all that fit, then check.</p>`}<div class="picks${q.mirror ? " mirror" : ""}" style="--cols:${q.cols || 4}">${q.items.map((it, i) => `<button type="button" data-i="${i}" aria-pressed="false" class="${it.cls || ""}" aria-label="${esc(it.say || `Item ${i + 1}`)}" ${it.fixed ? "disabled" : ""}>${it.shape ? W.shape(it.shape, it.rot) : it.html ?? ""}</button>`).join("")}</div>`;
      const buttons = [...box.querySelectorAll(".picks button")];
      buttons.forEach((b, i) => b.addEventListener("click", () => {
        on.has(i) ? on.delete(i) : on.add(i);
        b.setAttribute("aria-pressed", on.has(i));
        change(on.size);
      }));
      const get = () => on.size ? [...on].sort((a, b) => a - b).join(",") : null;
      return { get, reveal: () => { const right = q.answer.split(",").map(Number); buttons.forEach((b, i) => { b.setAttribute("aria-pressed", right.includes(i)); b.classList.toggle("answer", right.includes(i)); }); } };
    },
    // deal the pile onto plates, one at a time
    share(box, q, change) {
      const counts = Array(q.plates).fill(0);
      const left = () => q.total - counts.reduce((a, b) => a + b, 0);
      box.innerHTML = `<div class="pile-of"></div><div class="plates">${counts.map((_, i) => `<div><button type="button" class="plate" data-p="${i}" aria-label="Put one on plate ${i + 1}"></button><span class="n">0</span><button type="button" class="minus" data-m="${i}" aria-label="Take one off plate ${i + 1}">−</button></div>`).join("")}</div>`;
      const paint = () => {
        box.querySelector(".pile-of").innerHTML = left() ? times(left(), () => `<i>${q.e}</i>`) : "<em>All shared out!</em>";
        box.querySelectorAll(".plate").forEach((p, i) => { p.innerHTML = times(counts[i], () => `<i>${q.e}</i>`); });
        box.querySelectorAll(".n").forEach((n, i) => { n.textContent = counts[i]; });
      };
      paint();
      box.addEventListener("click", e => {
        const add = e.target.closest("[data-p]"), off = e.target.closest("[data-m]");
        if (add && left()) counts[+add.dataset.p]++;
        else if (off && counts[+off.dataset.m]) counts[+off.dataset.m]--;
        else return;
        paint();
        change(left(), "");
      });
      return { get: () => left() ? null : counts.join(","), reveal: () => { q.answer.split(",").forEach((n, i) => { counts[i] = +n; }); paint(); } };
    },
    // lay equal blocks end to end under the object
    measure(box, q, change) {
      let n = 0;
      const start = q.from || 0;
      box.innerHTML = `<div class="measure" style="--len:${q.len};--from:${start}"><span class="object">${q.e}</span><span class="track"></span></div><p class="count" aria-live="polite">0 blocks</p><div class="row"><button type="button" class="round" data-d="-1" aria-label="Take a block away">−</button><button type="button" class="round" data-d="1" aria-label="Add a block">+</button></div>`;
      box.addEventListener("click", e => {
        const d = +e.target.closest("button[data-d]")?.dataset.d;
        if (!d) return;
        n = Math.min(14, Math.max(0, n + d));
        box.querySelector(".track").innerHTML = times(n, () => "<i></i>");
        box.querySelector(".count").textContent = `${n} block${n === 1 ? "" : "s"}`;
        change(n, `${n} block${n === 1 ? "" : "s"}`);
      });
      return { get: () => n || null };
    },
    tally(box, q, change) {
      let n = 0;
      box.innerHTML = `<div class="tallybox">${tally(0)}</div><p class="count" aria-live="polite">0</p><div class="row"><button type="button" class="round" data-d="-1" aria-label="Rub out a mark">−</button><button type="button" class="round" data-d="1" aria-label="Make a mark">+</button></div>`;
      box.addEventListener("click", e => {
        const d = +e.target.closest("button[data-d]")?.dataset.d;
        if (!d) return;
        n = Math.min(40, Math.max(0, n + d));
        box.querySelector(".tallybox").innerHTML = tally(n);
        box.querySelector(".count").textContent = n;
        change(n, `${n}`);
      });
      return { get: () => n || null };
    },
    // one column for each kind, one picture for each thing
    graph(box, q, change) {
      const counts = q.cats.map(() => 0);
      box.innerHTML = `<div class="columns">${q.cats.map(([e, name], i) => `<div><span class="column"></span><b>${e}</b><small>${esc(name)}</small><p><button type="button" data-c="${i}" data-d="-1" aria-label="One less ${esc(name)}">−</button><button type="button" data-c="${i}" data-d="1" aria-label="One more ${esc(name)}">+</button></p></div>`).join("")}</div>`;
      const paint = () => box.querySelectorAll(".column").forEach((c, i) => { c.innerHTML = times(counts[i], () => `<i>${q.cats[i][0]}</i>`); });
      box.addEventListener("click", e => {
        const b = e.target.closest("button[data-c]");
        if (!b) return;
        counts[+b.dataset.c] = Math.min(12, Math.max(0, counts[+b.dataset.c] + +b.dataset.d));
        paint();
        change(counts.join(","), "");
      });
      return { get: () => counts.some(Boolean) ? counts.join(",") : null, reveal: () => { q.answer.split(",").forEach((n, i) => { counts[i] = +n; }); paint(); } };
    },
    // colour the next part of a pattern
    paint(box, q, change) {
      const slots = Array(q.blanks).fill(null);
      box.innerHTML = `<div class="tiles beads">${q.shown.map(v => `<span>${v === null ? "" : v}</span>`).join("")}${slots.map((_, i) => `<button type="button" class="blank" data-s="${i}" aria-label="Empty space ${i + 1}"></button>`).join("")}</div><div class="palette">${q.colours.map((c, i) => `<button type="button" data-c="${i}" aria-label="${esc(q.names?.[i] || "choice " + (i + 1))}">${c}</button>`).join("")}</div>`;
      const paint = () => { box.querySelectorAll(".blank").forEach((b, i) => { b.textContent = slots[i] ?? ""; }); change(slots.filter(Boolean).length); };
      box.addEventListener("click", e => {
        const c = e.target.closest("[data-c]"), s = e.target.closest("[data-s]");
        if (c) { const at = slots.indexOf(null); if (at >= 0) slots[at] = q.colours[+c.dataset.c]; }
        else if (s) slots[+s.dataset.s] = null;
        else return;
        paint();
      });
      return { get: () => slots.includes(null) ? null : slots.join(""), reset: () => { slots.fill(null); paint(); }, reveal: () => { box.querySelectorAll(".blank").forEach((b, i) => { b.textContent = q.next[i]; }); } };
    },
    // drive the kangaroo around the paddock
    move(box, q, change) {
      let [r, c] = q.start, moved = 0;
      const rocks = new Set((q.rocks || []).map(String));
      box.innerHTML = `<div class="field" style="--cols:${q.size}"></div><div class="arrows">${[["⬅️", "left", 0, -1], ["⬆️", "up", -1, 0], ["⬇️", "down", 1, 0], ["➡️", "right", 0, 1]].map(([i, name, dr, dc]) => `<button type="button" data-r="${dr}" data-c="${dc}" aria-label="${name}">${i}</button>`).join("")}<button type="button" data-again aria-label="Start again">↺</button></div>`;
      const paint = () => {
        box.querySelector(".field").innerHTML = times(q.size * q.size, i => {
          const rr = Math.floor(i / q.size), cc = i % q.size, key = `${rr},${cc}`, me = rr === r && cc === c;
          return `<span class="${me ? "me" : ""}">${me ? "🦘" : rocks.has(key) ? "🪨" : q.cells?.[key] || (q.goal && key === String(q.goal) ? "⭐" : "")}</span>`;
        });
      };
      paint();
      box.addEventListener("click", e => {
        const b = e.target.closest(".arrows button");
        if (!b) return;
        if (b.hasAttribute("data-again")) { [r, c] = q.start; moved = 0; }
        else {
          const nr = r + +b.dataset.r, nc = c + +b.dataset.c;
          if (nr < 0 || nr >= q.size || nc < 0 || nc >= q.size || rocks.has(`${nr},${nc}`)) { box.querySelector(".field").classList.remove("bump"); void box.offsetWidth; box.querySelector(".field").classList.add("bump"); return; }
          r = nr; c = nc; moved++;
        }
        paint();
        change(moved, "");
      });
      return { get: () => moved ? `${r},${c}` : null, reset: () => { [r, c] = q.start; moved = 0; paint(); }, reveal: () => { [r, c] = q.answer.split(",").map(Number); paint(); } };
    }
  });
  W.tally = tally;
})();
