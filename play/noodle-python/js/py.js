/* The page's side of Python: starts the worker, sends programs, and restarts it if it hangs. */
'use strict';
(() => {
  let w = null, files = null, state = 'off', part = 0, version = '', id = 0, live = null, booting = null, wake = null; const waiting = new Map(), subs = new Set();
  const tell = () => subs.forEach(f => f(state, part));
  const set = (s, p = part) => { state = s; part = p; tell(); };
  async function start() {
    if (!files) { const names = ['noodle_engine.py', 'turtle.py', 'tkinter.py'], texts = await Promise.all(names.map(async n => { const r = await fetch('py/' + n); if (!r.ok) throw new Error('missing ' + n); return r.text(); })); files = Object.fromEntries(names.map((n, i) => [n, texts[i]])); }
    w = new Worker('js/worker.js');
    return new Promise((ok, no) => {
      wake = no;
      w.onerror = e => { set('failed'); no(new Error(e.message || 'worker')); };
      w.onmessage = ({ data: m }) => {
        if (m.t === 'load') return set('loading', m.p);
        if (m.t === 'ready') { version = m.v; pics(); set('ready', 1); return ok(); }
        if (m.t === 'fail') { console.info('Python could not start:', m.why); set('failed'); return no(new Error(m.why)); }
        if (m.t === 'live') return live && live.id === m.id && live.on(m.m);
        const f = waiting.get(m.id); if (f) { waiting.delete(m.id); f(m.r); }
      };
      w.postMessage({ t: 'boot', files });
    });
  }
  const pics = () => w && w.postMessage({ t: 'pics', pics: NB.pics ? NB.pics.sizes() : {} });
  const load = () => { if (state === 'ready') return Promise.resolve(); if (state === 'loading' && booting) return booting; set('loading', .05); booting = start().catch(e => { set('failed'); throw e; }); booting.catch(() => {}); return booting; };
  function restart() { if (w) w.terminate(); w = null; for (const f of waiting.values()) f({ ok: false, msg: '', out: '', steps: [], ops: [], err: { type: 'Never-ending loop', line: 1, what: 'This program was taking too long, so I stopped it.', tip: 'Is there a loop that never ends?', raw: '' } }); waiting.clear(); live = null; state = 'off'; return load(); }
  function send(m, ms) { return new Promise(ok => { const n = ++id; const t = ms && setTimeout(() => { if (waiting.has(n)) restart().catch(() => {}); }, ms); waiting.set(n, r => { clearTimeout(t); ok(r); }); w.postMessage({ ...m, id: n }); }); }
  NB.py = {
    load, on(f) { subs.add(f); f(state, part); return () => subs.delete(f); }, get state() { return state; }, get version() { return version; }, get busy() { return !!live; }, pics,
    async grade(code, task = {}) { await load(); await this.stop(); return send({ t: 'grade', code, task }, 20000); },
    async slow(code, inputs) { await load(); await this.stop(); return send({ t: 'slow', code, inputs }, 20000); },
    /* runs for real; `on` gets each message, and the promise ends when the program does */
    async live(code, on) { await load(); await this.stop(); const n = ++id, p = new Promise(ok => waiting.set(n, r => { if (live && live.id === n) live = null; ok(r); })); live = { id: n, on, end: p }; w.postMessage({ t: "live", code, id: n }); return p; },
    async stop() { if (!live) return; const end = live.end; w.postMessage({ t: 'event', e: { k: 'stop' } }); const slow = setTimeout(() => restart().catch(() => {}), 2500); await end; clearTimeout(slow); },
    event(e) { if (live && w) w.postMessage({ t: 'event', e }); }
  };
})();
