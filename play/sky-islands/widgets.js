/* Sky Islands: draws the pictures and the things a child can touch.
   scene(s) is a still picture (also printed). input(box, q, change) is something to play with;
   it returns { get() } : the child's answer, or null when there is nothing to check yet. */
window.SKYW = (() => {
  "use strict";
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");

  // ---------- Tiko the owl ----------
  const tiko = (mood = "happy") => `<svg class="tiko ${mood}" viewBox="0 0 120 130" aria-hidden="true">
<ellipse cx="60" cy="122" rx="34" ry="6" fill="#000" opacity=".15"/>
<path d="M22 34 18 8l24 14M98 34l4-26-24 14" fill="#7C5CDB" stroke="#2A1F55" stroke-width="4" stroke-linejoin="round"/>
<ellipse cx="60" cy="68" rx="44" ry="50" fill="#8E6FEA" stroke="#2A1F55" stroke-width="4"/>
<ellipse cx="60" cy="86" rx="28" ry="28" fill="#FFE9B8"/>
<path d="M45 82q5 6 10 0M65 82q5 6 10 0M55 96q5 6 10 0" fill="none" stroke="#E3B765" stroke-width="3" stroke-linecap="round"/>
<g class="wing l"><path d="M20 62q-16 20 4 40 8-18 4-38z" fill="#7C5CDB" stroke="#2A1F55" stroke-width="4" stroke-linejoin="round"/></g>
<g class="wing r"><path d="M100 62q16 20-4 40-8-18-4-38z" fill="#7C5CDB" stroke="#2A1F55" stroke-width="4" stroke-linejoin="round"/></g>
<circle cx="43" cy="50" r="17" fill="#fff" stroke="#2A1F55" stroke-width="4"/><circle cx="77" cy="50" r="17" fill="#fff" stroke="#2A1F55" stroke-width="4"/>
<g class="eyes"><circle cx="45" cy="51" r="8" fill="#2A1F55"/><circle cx="75" cy="51" r="8" fill="#2A1F55"/><circle cx="48" cy="48" r="3" fill="#fff"/><circle cx="78" cy="48" r="3" fill="#fff"/></g>
<path d="m52 62 8 12 8-12z" fill="#FFA52C" stroke="#2A1F55" stroke-width="3" stroke-linejoin="round"/>
<path d="M46 118v5m6-5v5m16-5v5m6-5v5" stroke="#FFA52C" stroke-width="5" stroke-linecap="round"/></svg>`;

  // ---------- shapes ----------
  function shape(name, rot = 0) {
    const poly = n => times(n, i => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / n + (n === 4 ? Math.PI / 4 : 0); return `${(50 + 42 * Math.cos(a)).toFixed(1)},${(50 + 42 * Math.sin(a)).toFixed(1)} `; });
    const odd = { oval: `<ellipse cx="50" cy="50" rx="44" ry="28"/>`, trapezium: `<polygon points="28,24 72,24 94,76 6,76"/>`, rhombus: `<polygon points="50,4 80,50 50,96 20,50"/>`,
      thin: `<polygon points="10,80 94,80 76,14"/>`, corner: `<polygon points="14,12 14,86 90,86"/>`, semicircle: `<path d="M8 66a42 42 0 0 1 84 0z"/>`, long: `<rect x="34" y="4" width="32" height="92"/>`, arrow: `<polygon points="8,36 52,36 52,14 94,50 52,86 52,64 8,64"/>` }[name];
    const body = odd ? odd : name === "circle" ? `<circle cx="50" cy="50" r="38"/>` : name === "rectangle" ? `<rect x="10" y="26" width="80" height="48"/>` : `<polygon points="${poly({ triangle: 3, square: 4, pentagon: 5, hexagon: 6 }[name])}"/>`;
    return `<svg class="shape" viewBox="-8 -8 116 116" role="img" aria-label="a shape"><g transform="rotate(${rot} 50 50)" fill="#FF8FB6" stroke="#2A1F55" stroke-width="5" stroke-linejoin="round">${body}</g></svg>`;
  }
  function solid(name) {
    const S = `stroke="#2A1F55" stroke-width="3.5" stroke-linejoin="round"`;
    const body = {
      cube: `<path d="M20 36h46v46H20z" fill="#57B8FF" ${S}/><path d="m20 36 16-18h46L66 36z" fill="#A9DBFF" ${S}/><path d="m66 36 16-18v46L66 82z" fill="#2F8FD6" ${S}/>`,
      cuboid: `<path d="M8 46h62v34H8z" fill="#FF9D5C" ${S}/><path d="m8 46 18-18h66L70 46z" fill="#FFC79E" ${S}/><path d="m70 46 22-18v34L70 80z" fill="#D9722F" ${S}/>`,
      sphere: `<circle cx="50" cy="50" r="38" fill="#FF6E8F" ${S}/><ellipse cx="38" cy="36" rx="13" ry="9" fill="#fff" opacity=".6"/>`,
      cylinder: `<path d="M22 24v52c0 8 13 13 28 13s28-5 28-13V24" fill="#5FD39A" ${S}/><ellipse cx="50" cy="24" rx="28" ry="12" fill="#A8EBC8" ${S}/>`,
      cone: `<path d="M50 10 20 76c4 8 16 12 30 12s26-4 30-12z" fill="#C79BFF" ${S}/><path d="M20 76c4-8 16-11 30-11s26 3 30 11" fill="none" stroke="#2A1F55" stroke-width="2" stroke-dasharray="5 5"/>`
    }[name];
    return `<svg class="shape" viewBox="0 0 100 100" role="img" aria-label="a solid shape">${body}</svg>`;
  }
  function figure(fig, a, b) {
    const S = `fill="#BFE6FF" stroke="#2A1F55" stroke-width="4" stroke-linejoin="round"`;
    if (fig === "sq") return `<svg class="figure" viewBox="-4 -4 ${a * 50 + 8} ${b * 50 + 8}">${times(a * b, i => `<rect x="${(i % a) * 50}" y="${Math.floor(i / a) * 50}" width="50" height="50" ${S}/>`)}</svg>`;
    if (fig === "strip") return `<svg class="figure" viewBox="-4 -4 ${a * 56 + 8} 68">${times(a, i => `<rect x="${i * 56}" y="0" width="56" height="60" ${S}/>`)}</svg>`;
    // a triangle cut by `a` lines from the top
    return `<svg class="figure" viewBox="0 0 208 158"><path d="M104 8 8 150h192z" ${S}/>${times(a, i => `<path d="M104 8 ${8 + ((i + 1) * 192) / (a + 1)} 150" stroke="#2A1F55" stroke-width="4"/>`)}</svg>`;
  }
  function clockFace(h, m) {
    const hand = (deg, len, w, c) => `<line x1="60" y1="60" x2="${(60 + len * Math.sin((deg * Math.PI) / 180)).toFixed(1)}" y2="${(60 - len * Math.cos((deg * Math.PI) / 180)).toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
    return `<svg class="clock" viewBox="0 0 120 120" role="img" aria-label="a clock"><circle cx="60" cy="63" r="56" fill="#2A1F55" opacity=".2"/><circle cx="60" cy="60" r="56" fill="#fff" stroke="#2A1F55" stroke-width="5"/>
${times(12, i => { const a = ((i + 1) * Math.PI) / 6; return `<text x="${(60 + 43 * Math.sin(a)).toFixed(1)}" y="${(64 - 43 * Math.cos(a)).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="800" fill="#2A1F55">${i + 1}</text>`; })}
${hand((h % 12) * 30 + m / 2, 24, 7, "#FF4F8B")}${hand(m * 6, 37, 4.5, "#2A1F55")}<circle cx="60" cy="60" r="5" fill="#2A1F55"/></svg>`;
  }
  const coin = (v, unit = "$") => unit === "c" ? `<span class="coin silver s${v}">${v}c</span>` : v <= 2 ? `<span class="coin gold g${v}">$${v}</span>` : `<span class="note n${v}">$${v}</span>`;
  const rod = () => `<i class="rod">${times(10, () => "<b></b>")}</i>`;
  const cube = () => `<i class="unit"></i>`;

  const frame = (n, { b = 0, size = 10, cross = 0 } = {}) => `<div class="frames">${times(size / 10, f => `<div class="frame">${times(10, i => {
    const at = f * 10 + i;
    return `<span class="${at < n ? "full" : at < n + b ? "second" : ""}${cross && at >= n - cross && at < n ? " gone" : ""}"></span>`;
  })}</div>`)}</div>`;

  const things = (e, n, { cross = 0, layout = "row", delay = 0 } = {}) => {
    const one = i => `<button type="button" class="thing${i >= n - cross ? " gone" : ""}" style="--i:${i + delay}${layout === "scatter" ? `;--dx:${((i * 37) % 11) - 5}px;--dy:${((i * 53) % 23) - 11}px` : ""}" tabindex="-1">${e}</button>`;
    if (layout === "tens") return `<div class="things tens"><div class="ten">${times(Math.min(10, n), one)}</div>${n > 10 ? `<div class="ten">${times(n - 10, i => one(i + 10))}</div>` : ""}</div>`;
    return `<div class="things ${layout}">${times(n, one)}</div>`;
  };

  // ---------- still pictures ----------
  function scene(s) {
    if (!s) return "";
    switch (s.t) {
      case "objects": return things(s.e, s.n, s);
      case "groups": return `<div class="groups${s.pair ? " stack" : ""}"><div class="group">${things(s.a[0], s.a[1], { cross: s.crossA || 0 })}</div>${s.b ? `${s.plus ? `<span class="op">${s.mirror ? "🪞" : "+"}</span>` : ""}<div class="group">${things(s.b[0], s.b[1], { delay: s.a[1] })}</div>` : ""}</div>`;
      case "frame": return frame(s.n, s);
      case "row": return `<div class="tiles">${s.items.map((v, i) => `<span class="tile${v === null ? " ask" : ""}" style="--i:${i}">${v === null ? "?" : esc(v)}</span>`).join("")}</div>`;
      case "beads": return `<div class="tiles beads">${s.items.map((v, i) => `<span style="--i:${i}">${v}</span>`).join("")}<span class="ask" style="--i:${s.items.length}">?</span></div>`;
      case "queue": return `<div class="queue">${s.from === "left" ? "<span>🚩</span>" : ""}${s.items.map((v, i) => `<span class="${i === s.mark ? "me" : ""}" style="--i:${i}">${v}</span>`).join("")}${s.from === "right" ? "<span>🚩</span>" : ""}</div>${s.mark !== undefined ? `<p class="cap">The ringed child. The line starts on the left.</p>` : ""}`;
      case "bond": {
        const c = (v, x, y, big) => `<circle cx="${x}" cy="${y}" r="${big ? 36 : 30}" fill="${v === null ? "#FFE36E" : "#fff"}" stroke="#2A1F55" stroke-width="4"/><text x="${x}" y="${y + 10}" text-anchor="middle" font-size="30" font-weight="800" fill="#2A1F55">${v === null ? "?" : v}</text>`;
        const dots = (n, x) => s.dots && n !== null ? times(n, i => `<circle cx="${x - (n - 1) * 7 + i * 14}" cy="188" r="5.5" fill="#FF4F8B"/>`) : "";
        return `<svg class="bond" viewBox="0 0 240 ${s.dots ? 200 : 170}"><path d="M120 44 55 128M120 44l65 84" stroke="#2A1F55" stroke-width="5"/>${c(s.w, 120, 44, true)}${c(s.a, 55, 132)}${c(s.b, 185, 132)}${dots(s.a, 55)}${dots(s.b, 185)}</svg>`;
      }
      case "line": return `<div class="line still">${times(s.max + 1, i => `<span class="pad${i === s.from || i === s.to ? " on" : ""}${i > s.from && i <= s.to ? " hop" : ""}">${!s.show || s.show.includes(i) ? i * (s.step || 1) : ""}</span>`)}</div>`;
      case "blocks": return `<div class="blocks">${times(s.tens, rod)}${s.add ? `<span class="op">+</span>${times(s.add, rod)}` : ""}<span class="units">${times(s.ones, cube)}</span></div>`;
      case "shape": return shape(s.shape, s.rot);
      case "grid": return `<div class="chartbit">${s.cells.map(v => `<span class="${v === null ? "ask" : ""}">${v === null ? "?" : v}</span>`).join("")}</div>`;
      case "posgrid": return `<div class="chartbit pics">${s.items.map(v => `<span>${v}</span>`).join("")}</div>`;
      case "ruler": {
        const W = 34;
        return `<svg class="ruler" viewBox="-14 0 ${12 * W + 28} ${s.bars.length * 56 + 34}">${s.bars.map(([e, from, to], i) => `<rect x="${from * W}" y="${i * 56 + 8}" width="${(to - from) * W}" height="40" rx="14" fill="${i ? "#7FD6FF" : "#FFB347"}" stroke="#2A1F55" stroke-width="3"/><text x="${((from + to) / 2) * W}" y="${i * 56 + 38}" text-anchor="middle" font-size="28">${e}</text>`).join("")}
<g transform="translate(0 ${s.bars.length * 56 + 6})">${times(12, i => `<rect x="${i * W}" y="0" width="${W}" height="10" fill="${i % 2 ? "#fff" : "#C9B3FF"}" stroke="#2A1F55" stroke-width="1.5"/>`)}${times(13, i => `<text x="${i * W}" y="26" text-anchor="middle" font-size="13" font-weight="800">${i}</text>`)}</g></svg>`;
      }
      case "pans": return `<div class="pans">${s.list.map(p => `<div class="balance" style="--tilt:${p.down === "l" ? -11 : 11}deg"><div class="beam"><span>${p.l}</span><span>${p.r}</span></div><i class="post"></i></div>`).join("")}</div>`;
      case "clock": return clockFace(s.h, s.m);
      case "coins": return `<div class="coins">${s.list.map(v => coin(v, s.unit)).join("")}</div>`;
      case "graph": return `<div class="graph">${s.rows.map(([e, name, n]) => `<div><b>${esc(name)}</b><span>${times(n, () => `<i>${e}</i>`)}</span></div>`).join("")}</div>`;
      case "eqs": return `<div class="eqs">${s.lines.map(l => `<p>${esc(l)}</p>`).join("")}</div>`;
      case "pyramid": return `<div class="pyramid">${s.rows.map(r => `<div>${r.map(v => `<span class="${v === null ? "ask" : ""}">${v === null ? "?" : v}</span>`).join("")}</div>`).join("")}</div>`;
      case "figure": return figure(s.fig, s.a, s.b);
      case "bar": return `<div class="barmodel"><div class="whole">${s.whole === null ? "?" : s.whole}</div><div class="parts">${s.parts.map(v => `<span style="flex:${v === null ? 4 : Math.max(2, v)}">${v === null ? "?" : v}</span>`).join("")}</div></div>`;
      default: return extra[s.t] ? extra[s.t](s) : "";
    }
  }
  const extra = {};

  // ---------- things to play with ----------
  const INPUTS = {
    choice(box, q, change) {
      let value = null;
      const face = o => o.pic ? scene(o.pic) + (o.t ? `<small>${esc(o.t)}</small>` : "") : o.shape ? shape(o.shape, o.rot) : o.solid ? solid(o.solid) + (o.t ? `<small>${esc(o.t)}</small>` : "") : esc(o.t);
      box.innerHTML = `<div class="options${q.options.some(o => o.t.length > 6) ? " wide" : ""}${q.options.some(o => o.pic) ? " pics" : ""}${q.cols ? " cal" : ""}"${q.cols ? ` style="--cols:${q.cols}"` : ""}>${q.options.map((o, i) => `<button type="button" class="opt" style="--i:${i}" aria-pressed="false" aria-label="${esc(o.say || o.t)}">${face(o)}</button>`).join("")}</div>`;
      const buttons = [...box.querySelectorAll(".opt")];
      buttons.forEach((b, i) => b.addEventListener("click", () => {
        value = q.options[i].v;
        buttons.forEach(x => x.setAttribute("aria-pressed", x === b));
        change(q.options[i].say || q.options[i].t);
      }));
      return { get: () => value, reveal: () => buttons[q.options.findIndex(o => o.v === q.answer)]?.classList.add("answer") };
    },
    frame(box, q, change) {
      const cells = q.cells, on = new Set(Array.from({ length: q.preset || 0 }, (_, i) => i));
      box.innerHTML = `<div class="frames play">${times(cells / 10, f => `<div class="frame">${times(10, i => `<button type="button" data-i="${f * 10 + i}" aria-label="Box ${f * 10 + i + 1}" class="${on.has(f * 10 + i) ? "full" : ""}"></button>`)}</div>`)}</div><p class="count" aria-live="polite">${on.size}</p>`;
      box.querySelector(".frames").addEventListener("click", e => {
        const b = e.target.closest("button");
        if (!b || +b.dataset.i < (q.preset || 0)) return;
        const i = +b.dataset.i;
        on.has(i) ? on.delete(i) : on.add(i);
        b.classList.toggle("second", on.has(i));
        box.querySelector(".count").textContent = on.size;
        change(on.size, cells === 10 ? `${on.size} and ${10 - on.size} make 10` : on.size > 10 ? `10 and ${on.size - 10} make ${on.size}` : `${on.size}`);
      });
      return { get: () => on.size || null };
    },
    line(box, q, change) {
      let at = q.start, value = null;
      box.innerHTML = `<div class="line">${times(q.max + 1, i => `<button type="button" class="pad" data-n="${i}" aria-label="Mark ${i + 1}">${!q.show || q.show.includes(i) ? i * (q.step || 1) : ""}</button>`)}<span class="frog" aria-hidden="true">🐸</span></div>`;
      const line = box.querySelector(".line"), frog = box.querySelector(".frog"), pads = [...box.querySelectorAll(".pad")];
      const place = n => { const p = pads[n]; frog.style.left = p.offsetLeft + p.offsetWidth / 2 + "px"; frog.style.top = p.offsetTop + "px"; };
      const paint = n => pads.forEach((p, i) => { p.classList.toggle("start", i === q.start); p.classList.toggle("on", i === n && n !== q.start); });
      paint(at);
      requestAnimationFrame(() => place(at));
      const watch = new ResizeObserver(() => line.isConnected ? place(at) : watch.disconnect());
      watch.observe(line);
      line.addEventListener("click", e => {
        const p = e.target.closest(".pad");
        if (!p) return;
        at = value = +p.dataset.n;
        place(at); paint(at);
        frog.classList.remove("jump"); void frog.offsetWidth; frog.classList.add("jump");
        const d = at - q.start;
        change(at, q.plain ? "" : d >= 0 ? `${q.start} + ${d} = ${at}` : `${q.start} − ${-d} = ${at}`);
      });
      return { get: () => value, reveal: () => { place(q.answer); paint(q.answer); } };
    },
    order(box, q, change) {
      const picked = [], face = v => esc(q.labels?.[v] ?? v);
      const words = q.tiles.some(v => String(q.labels?.[v] ?? v).length > 4);
      box.innerHTML = `<div class="slots${words ? " words" : ""}">${q.tiles.map(() => `<span></span>`).join("")}</div><div class="options${words ? " wide" : ""}">${q.tiles.map((v, i) => `<button type="button" class="opt" data-i="${i}">${face(v)}</button>`).join("")}</div>`;
      const slots = [...box.querySelectorAll(".slots span")], buttons = [...box.querySelectorAll(".opt")];
      const paint = () => {
        slots.forEach((s, i) => { s.innerHTML = i < picked.length ? face(q.tiles[picked[i]]) : ""; s.classList.toggle("full", i < picked.length); });
        buttons.forEach((x, i) => x.classList.toggle("used", picked.includes(i)));
        change(picked.map(i => q.tiles[i]).join(", "));
      };
      buttons.forEach((x, i) => x.addEventListener("click", () => { const at = picked.indexOf(i); at < 0 ? picked.push(i) : picked.splice(at, 1); paint(); }));
      return {
        get: () => picked.length === q.tiles.length ? picked.map(i => q.tiles[i]).join(",") : null,
        reset: () => { picked.length = 0; paint(); },
        reveal: () => { picked.splice(0, picked.length, ...q.answer.split(",").map(v => q.tiles.findIndex(x => String(x) === v))); paint(); }
      };
    },
    build(box, q, change) {
      let t = 0, o = 0;
      box.innerHTML = `<div class="build"><div><h3>Tens</h3><div class="pile tensp"></div><p><button type="button" data-d="-10" aria-label="Take away a ten">−</button><button type="button" data-d="10" aria-label="Add a ten">+</button></p></div>
<div><h3>Ones</h3><div class="pile onesp"></div><p><button type="button" data-d="-1" aria-label="Take away a one">−</button><button type="button" data-d="1" aria-label="Add a one">+</button></p></div></div><p class="count" aria-live="polite">0</p>`;
      box.addEventListener("click", e => {
        const d = +e.target.closest("button[data-d]")?.dataset.d;
        if (!d) return;
        if (Math.abs(d) === 10) t = Math.min(12, Math.max(0, t + d / 10)); else o = Math.min(19, Math.max(0, o + d));
        box.querySelector(".tensp").innerHTML = times(t, rod);
        box.querySelector(".onesp").innerHTML = times(o, cube);
        box.querySelector(".count").textContent = 10 * t + o;
        change(10 * t + o, `${t} tens and ${o} ones make ${10 * t + o}`);
      });
      return { get: () => 10 * t + o || null };
    },
    scale(box, q, change) {
      let added = 0;
      const left = q.left.reduce((a, b) => a + b, 0);
      const stack = (n, cls) => times(n, () => `<i class="unit ${cls}"></i>`);
      box.innerHTML = `<div class="balance big"><div class="beam"><span class="pan">${q.left.map((n, i) => stack(n, i ? "b" : "")).join("")}</span><span class="pan"></span></div><i class="post"></i></div>
<div class="row"><button type="button" class="round" data-d="-1" aria-label="Take a block off">−</button><span class="sum"></span><button type="button" class="round" data-d="1" aria-label="Put a block on">+</button></div>`;
      const paint = () => {
        const right = q.right + added;
        box.querySelector(".balance").style.setProperty("--tilt", Math.max(-13, Math.min(13, (right - left) * 3.5)) + "deg");
        box.querySelectorAll(".pan")[1].innerHTML = stack(q.right, "") + stack(added, "new");
        box.querySelector(".sum").textContent = `${q.left.join(" + ")} ${left === right ? "=" : left > right ? ">" : "<"} ${right}`;
      };
      paint();
      box.addEventListener("click", e => {
        const d = +e.target.closest("button[data-d]")?.dataset.d;
        if (!d) return;
        added = Math.min(20, Math.max(0, added + d));
        paint();
        change(added, q.right + added === left ? "Balanced!" : "");
      });
      return { get: () => added || null };
    },
    clock(box, q, change) {
      let h = 12, m = 0, touched = false;
      box.innerHTML = `<div class="face">${clockFace(h, m)}</div><p class="count" aria-live="polite">12 o'clock</p><div class="row"><button type="button" class="chunk" data-a="back">◀ hour</button><button type="button" class="chunk" data-a="half">half past</button><button type="button" class="chunk" data-a="next">hour ▶</button></div>`;
      box.addEventListener("click", e => {
        const a = e.target.closest("button[data-a]")?.dataset.a;
        if (!a) return;
        if (a === "next") h = h % 12 + 1; else if (a === "back") h = (h + 10) % 12 + 1; else m = m ? 0 : 30;
        touched = true;
        const words = m ? `half past ${h}` : `${h} o'clock`;
        box.querySelector(".face").innerHTML = clockFace(h, m);
        box.querySelector(".count").textContent = words;
        change(words, words);
      });
      return { get: () => touched ? `${h}:${m ? "30" : "00"}` : null };
    },
    coins(box, q, change) {
      const unit = q.unit || "$", values = q.values || [1, 2, 5, 10], tray = [];
      const total = () => tray.reduce((x, y) => x + y, 0), show = n => unit === "c" ? n + "c" : "$" + n;
      box.innerHTML = `<div class="tray" aria-label="Money you are paying"></div><p class="count" aria-live="polite">${show(0)}</p><div class="row">${values.map(v => `<button type="button" class="pick" data-v="${v}" aria-label="Add ${show(v)}">${coin(v, unit)}</button>`).join("")}</div>`;
      box.addEventListener("click", e => {
        const add = e.target.closest(".pick"), off = e.target.closest(".tray button");
        if (add && tray.length < 24) tray.push(+add.dataset.v);
        else if (off) tray.splice(+off.dataset.i, 1);
        else return;
        box.querySelector(".tray").innerHTML = tray.map((v, i) => `<button type="button" data-i="${i}" aria-label="Take back ${show(v)}">${coin(v, unit)}</button>`).join("");
        box.querySelector(".count").textContent = show(total());
        change(total(), "");
      });
      // when the question asks for the fewest, the number of pieces counts too
      return { get: () => tray.length ? (q.fewest ? `${total()}/${tray.length}` : total()) : null };
    },
    sudoku(box, q, change) {
      const g = [...q.grid];
      box.innerHTML = `<p class="cap">Tap an empty square to change its picture: ${q.marks.join(" ")}</p><div class="sudoku">${g.map((v, i) => `<button type="button" data-i="${i}" ${v >= 0 ? "disabled" : ""} aria-label="Square ${i + 1}">${v >= 0 ? q.marks[v] : ""}</button>`).join("")}</div>`;
      box.querySelector(".sudoku").addEventListener("click", e => {
        const b = e.target.closest("button:not(:disabled)");
        if (!b) return;
        const i = +b.dataset.i;
        g[i] = g[i] === 3 ? -1 : g[i] + 1;
        b.textContent = g[i] < 0 ? "" : q.marks[g[i]];
        change("");
      });
      return { get: () => g.includes(-1) ? null : g.join(""), reveal: () => box.querySelectorAll(".sudoku button").forEach((b, i) => { b.textContent = q.marks[+q.answer[i]]; }) };
    }
  };

  function input(box, q, change = () => {}) {
    const el = document.createElement("div");
    el.className = "input k-" + q.k;
    box.append(el);
    return INPUTS[q.k](el, q, change);
  }

  return { esc, scene, input, tiko, shape, solid, clockFace, coin, frame, things, times, addScene: more => Object.assign(extra, more), addInput: more => Object.assign(INPUTS, more) };
})();
