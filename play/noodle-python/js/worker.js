/* Real Python, away from the page, so a runaway loop can never freeze the screen. */
'use strict';
const CDN = 'https://cdn.jsdelivr.net/pyodide/v0.29.3/full/';
let E = null;
const post = m => postMessage(m);
async function boot(files) {
  try {
    importScripts(CDN + 'pyodide.js');
    post({ t: 'load', p: .15 });
    const py = await loadPyodide({ indexURL: CDN });
    post({ t: 'load', p: .8 });
    py.FS.mkdirTree('/noodle');
    for (const [name, text] of Object.entries(files)) py.FS.writeFile('/noodle/' + name, text);
    py.runPython("import sys\nsys.path.insert(0, '/noodle')");
    E = py.pyimport('noodle_engine');
    E.grade_json('import turtle, tkinter, random\nprint(1)', '{}');
    post({ t: 'ready', v: py.runPython('sys.version.split()[0]') });
  } catch (e) { post({ t: 'fail', why: String(e && e.message || e) }); }
}
onmessage = async ({ data: m }) => {
  if (m.t === 'boot') return boot(m.files);
  if (!E) return;
  try {
    if (m.t === 'pics') { E.set_images(JSON.stringify(m.pics)); return; }
    if (m.t === 'event') { E.on_event(JSON.stringify(m.e)); return; }
    if (m.t === 'grade') post({ id: m.id, r: JSON.parse(E.grade_json(m.code, JSON.stringify(m.task))) });
    if (m.t === 'slow') post({ id: m.id, r: JSON.parse(E.slow_json(m.code, JSON.stringify(m.inputs || []))) });
    if (m.t === 'live') { const r = await E.run_live(m.code, s => post({ t: 'live', id: m.id, m: JSON.parse(s) })); post({ id: m.id, r: JSON.parse(r) }); }
  } catch (e) { post({ id: m.id, r: { ok: false, msg: '', out: '', steps: [], ops: [], err: { type: 'Problem', line: 1, what: 'Something went wrong while running this.', tip: 'Try running it again.', raw: String(e && e.message || e).split('\n').slice(-2)[0] } } }); }
};
