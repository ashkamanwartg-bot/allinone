// A disposable worker isolates each run from the editor and lets Stop interrupt loops.
// The lesson and playground both use this runner, including when opened from file://.
function pythonWorker() {
  let input, outputLength = 0, program;
  const drawing = [];
  const tell = (type, value) => postMessage({ type, value });

  function turtleModule() {
    const turtle = {};
    function command(name, types) {
      // Skulpt escapes names such as "goto" that conflict with JS keywords.
      turtle[Sk.fixReserved(name)] = new Sk.builtin.func(function (...args) {
        Sk.builtin.pyCheckArgsLen(name, args.length, types.length, types.length);
        const values = args.map((arg, i) => {
          const value = Sk.ffi.remapToJs(arg);
          if (types[i] === 's') {
            if (typeof value !== 'string' || !/^(#[\da-f]{3,8}|[a-z]{1,28})$/i.test(value)) {
              throw new Sk.builtin.ValueError('Use a color name like "blue" or a hex color');
            }
          } else if (typeof value !== 'number' || !Number.isFinite(value) || Math.abs(value) > 10000) {
            throw new Sk.builtin.ValueError('Use a number between -10000 and 10000');
          }
          return value;
        });
        if (drawing.length >= 1800) throw new Sk.builtin.ValueError('Try a smaller drawing loop');
        drawing.push([name, ...values]);
        return Sk.builtin.none.none$;
      });
    }
    for (const name of ['forward', 'backward', 'right', 'left', 'pensize', 'circle', 'dot', 'setheading']) command(name, 'n');
    for (const name of ['penup', 'pendown', 'home', 'hideturtle', 'showturtle', 'clear']) command(name, '');
    command('goto', 'nn');
    command('color', 's');
    command('bgcolor', 's');
    return turtle;
  }
  // The built-in turtle uses the DOM. This version records a small command list instead.
  self.makeTurtle = turtleModule;
  Sk.builtinFiles.files['src/lib/turtle.js'] = 'var $builtinmodule = self.makeTurtle;';
  const modules = /^(src\/builtin\/sys|src\/lib\/(math|random|turtle|string|re|itertools|collections|operator|array|time))\.(py|js)$/;
  Sk.configure({
    __future__: Sk.python3,
    read(path) {
      const file = Sk.builtinFiles.files[path];
      if (!modules.test(path) || !file) throw new Error('Module unavailable');
      return file;
    },
    output(chunk) {
      outputLength += chunk.length;
      if (outputLength > 12000) throw new Sk.builtin.ValueError('Too much output. Try a shorter loop');
      tell('print', chunk);
    },
    inputfunTakesPrompt: true,
    inputfun(prompt) {
      return new Promise(resolve => {
        input = resolve;
        tell('input', prompt);
      });
    }
  });
  self.onmessage = async ({ data }) => {
    if (data.type === 'answer') {
      if (input) input(data.value);
      input = null;
      return;
    }
    try {
      if (data.type === 'call') {
        const {name, args} = data.value;
        const fn = program.$d[Sk.fixReserved(name)];
        if (!fn) throw new Error('Check the name of the function ' + name);
        const answer = await Sk.misceval.asyncToPromise(() =>
          Sk.misceval.callsimOrSuspend(fn, ...args.map(x => Sk.ffi.remapToPy(x))));
        tell('reply', Sk.ffi.remapToJs(answer));
      } else {
        program = await Sk.misceval.asyncToPromise(() => Sk.importMainWithBody('<stdin>', false, data.value, true));
        tell(data.type === 'live' ? 'ready' : 'done', drawing);
      }
    } catch (error) {
      tell('error', String(error).slice(0, 600));
    }
  };
}

const workerFile = URL.createObjectURL(new Blob([
  '(', loadPython.toString(), ').call(self);\n(',
  loadLibrary.toString(), ').call(self);\n(',
  pythonWorker.toString(), ')();'
], {type: 'text/javascript'}));

function runPython(source, callback, live = false) {
  const worker = new Worker(workerFile);
  let timeout;
  function stop() {
    clearTimeout(timeout);
    worker.terminate();
  }
  function report(type, value) {
    if (['input','ready','reply'].includes(type)) clearTimeout(timeout);
    if (type === 'done' || type === 'error') stop();
    callback(type, value);
  }
  function send(type, value) {
    timeout = setTimeout(() => report('error', 'Time limit reached. Check if a loop keeps repeating.'), 5500);
    worker.postMessage({ type, value });
  }
  worker.onmessage = e => report(e.data.type, e.data.value);
  worker.onerror = () => report('error', 'Python could not start. Try opening PyQuest in another browser.');
  send(live ? 'live' : 'start', source);
  return { stop, answer: value => send('answer', value), call: (name, args) => send('call', {name, args}) };
}

// Simulate the pen, measure its path, then fit the drawing in the output panel.
function paint(canvas, commands, limit = commands.length) {
  const c = canvas.getContext('2d');
  let x = 0, y = 0, angle = 0, down = true, visible = true;
  let bg = 'white', ink = '#6439d5', size = 3, shapes = [];
  const rad = Math.PI / 180;
  function move(nx, ny) {
    if (down) shapes.push({ x, y, nx, ny, size, ink });
    x = nx;
    y = ny;
  }
  let stage;
  for (const [index, [name, a, b]] of commands.entries()) {
    if(index===limit) stage = {x,y,angle,length:shapes.length};
    switch (name) {
      case 'forward': case 'backward': {
        const distance = name === 'forward' ? a : -a;
        move(x + distance * Math.cos(angle), y + distance * Math.sin(angle));
        break;
      }
      case 'right': angle += a * rad; break;
      case 'left': angle -= a * rad; break;
      case 'setheading': angle = -a * rad; break;
      case 'goto': move(a, -b); break;
      case 'home': move(0, 0); angle = 0; break;
      case 'penup': down = false; break;
      case 'pendown': down = true; break;
      case 'pensize': size = Math.max(1, Math.min(64, a)); break;
      case 'bgcolor': bg = a; break;
      case 'color': ink = a; break;
      case 'clear': shapes = []; break;
      case 'showturtle': visible = true; break;
      case 'hideturtle': visible = false; break;
      case 'circle': if (down) shapes.push({
        x: x + a * Math.sin(angle), y: y - a * Math.cos(angle), r: Math.abs(a), ink, size
      }); break;
      case 'dot': shapes.push({ x, y, r: Math.abs(a)/2, ink, size: 0 }); break;
    }
  }
  const xs = [x], ys = [y];
  shapes.forEach(s => {
    const margin = (s.r || 0) + s.size / 2;
    xs.push(s.x - margin, s.x + margin, s.nx ?? s.x);
    ys.push(s.y - margin, s.y + margin, s.ny ?? s.y);
  });
  const minX = Math.min(...xs), minY = Math.min(...ys);
  const width = Math.max(...xs) - minX, height = Math.max(...ys) - minY;
  const scale = Math.min(3, (canvas.width - 84) / width, (canvas.height - 84) / height);
  c.save();
  c.fillStyle = bg;
  c.fillRect(0, 0, canvas.width, canvas.height);
  c.translate((canvas.width - width * scale) / 2, (canvas.height - height * scale) / 2);
  c.scale(scale, scale);
  c.translate(-minX, -minY);
  if(stage) {
    ({x,y,angle}=stage);
    shapes=shapes.slice(0,stage.length);
    visible=true;
  }
  c.lineCap = 'round';
  for (const s of shapes) {
    c.strokeStyle = c.fillStyle = s.ink;
    c.lineWidth = Math.max(s.size, 1 / scale);
    c.beginPath();
    if ('r' in s) c.arc(s.x, s.y, s.r, 0, 2 * Math.PI);
    else { c.moveTo(s.x, s.y); c.lineTo(s.nx, s.ny); }
    if (s.size) c.stroke();
    else c.fill();
  }
  if (visible) {
    c.translate(x, y);
    c.rotate(angle);
    c.scale(2 / scale, 2 / scale);
    c.beginPath();
    c.moveTo(11, 0);
    c.lineTo(-8, -8);
    c.lineTo(-5, 0);
    c.lineTo(-8, 8);
    c.closePath();
    c.fillStyle = '#8bec69';
    c.strokeStyle = '#191b36';
    c.lineWidth = 2;
    c.fill();
    c.stroke();
  }
  c.restore();
}
