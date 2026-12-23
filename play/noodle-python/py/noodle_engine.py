"""Use Your Noodle: runs a learner's program.

The same file runs in the browser (Pyodide, inside a Web Worker) and in ordinary
Python (tools/build.py), so every answer in the course is worked out by the code
that will mark it.

Three ways to run a program:
  live    in real time, drawing and asking for input as it goes
  grade   silently and fast, with scripted input and key presses, then a check
  slow    records what every line did, for the slow-motion view

A browser cannot pause a Python program in the middle of input() or time.sleep().
So calls that wait are rewritten to `await`, and so is every function that uses one.
"""
import ast
import asyncio
import builtins
import inspect
import json
import random
import re
import sys
import time as real_time
import types

FILE = 'your code'
WAITING = {'input', 'sleep', 'update', 'update_idletasks', 'mainloop'}
MAX_LINES = 400_000       # lines Python may run without a pause
MAX_TEXT = 12_000         # characters a program may print

COLOURS = set('''aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue blueviolet brown
burlywood cadetblue chartreuse chocolate coral cornflowerblue cornsilk crimson cyan darkblue darkcyan darkgoldenrod darkgray
darkgreen darkgrey darkkhaki darkmagenta darkolivegreen darkorange darkorchid darkred darksalmon darkseagreen darkslateblue
darkslategray darkturquoise darkviolet deeppink deepskyblue dimgray dimgrey dodgerblue firebrick floralwhite forestgreen
fuchsia gainsboro ghostwhite gold goldenrod gray green greenyellow grey honeydew hotpink indianred indigo ivory khaki
lavender lavenderblush lawngreen lemonchiffon lightblue lightcoral lightcyan lightgoldenrodyellow lightgray lightgreen
lightgrey lightpink lightsalmon lightseagreen lightskyblue lightslategray lightsteelblue lightyellow lime limegreen linen
magenta maroon mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen mediumslateblue mediumspringgreen
mediumturquoise mediumvioletred midnightblue mintcream mistyrose moccasin navajowhite navy oldlace olive olivedrab orange
orangered orchid palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff peru pink plum powderblue purple
red rosybrown royalblue saddlebrown salmon sandybrown seagreen seashell sienna silver skyblue slateblue slategray snow
springgreen steelblue tan teal thistle tomato turquoise violet wheat white whitesmoke yellow yellowgreen'''.split())


class StopRun(BaseException):
    """The program was stopped on purpose."""


class TooLong(BaseException):
    """The program ran or printed for too long."""

    def __init__(self, kind, line=None):
        super().__init__(kind)
        self.kind, self.line = kind, line


class CheckFail(Exception):
    pass


class Pause:
    """What input(), sleep() and update() hand back. Awaiting it lets the page catch up."""

    def __init__(self, kind, data=None):
        self.kind, self.data = kind, data

    def __await__(self):
        return (yield self)


class Session:
    def __init__(self, mode='grade', send=None, inputs=(), frames=90, events=(), images=None):
        self.mode, self.send = mode, send
        self.inputs, self.max_frames = list(inputs), frames
        self.events = sorted((list(e) for e in events), key=lambda e: e[0])
        self.images = IMAGES if images is None else images
        self.text, self.fresh, self.size, self.typed = [], [], 0, []
        self.ops, self.sent = [], 0
        self.tk_ops, self.canvases, self.root = [], [], None
        self.queue, self.bindings, self.commands, self.timers = [], {}, {}, []
        self.frame, self.clock, self.budget = 0, 0.0, MAX_LINES
        self.stopped, self.last_flush, self.steps, self.answer = False, 0.0, None, None
        self.ended = None                     # the frame when the program's last line was done

    # ----- printing -----
    def write(self, s):
        self.size += len(s)
        if self.size > MAX_TEXT:
            raise TooLong('text', here())
        self.text.append(s)
        self.fresh.append(s)
        return len(s)

    def flush(self, force=True):
        if self.mode != 'live' or not self.send:
            return
        now = real_time.monotonic()
        if not force and now - self.last_flush < .012:
            return
        self.last_flush = now
        if self.fresh:
            self.send({'t': 'out', 's': ''.join(self.fresh)})
            self.fresh = []
        if self.sent < len(self.ops):
            self.send({'t': 'turtle', 'ops': self.ops[self.sent:]})
            self.sent = len(self.ops)
        for c in self.canvases:
            c._flush()
        if self.tk_ops:
            self.send({'t': 'tk', 'ops': self.tk_ops})
            self.tk_ops = []

    def now(self):
        return real_time.monotonic() if self.mode == 'live' else self.clock

    # ----- events and timers -----
    def fire(self, e):
        keys = {'P': [f'P:{e.get("key")}', 'P:*'], 'R': [f'R:{e.get("key")}', 'R:*'], 'B': ['B:1', 'B:*'],
                'U': ['U:1', 'U:*'], 'M': ['M:*'], 'D': ['D:*', 'M:*']}.get(e['k'], [])
        if e['k'] == 'C':
            f = self.commands.get(e['id'])
            if f:
                drive(f())
            return
        for k in keys:
            for f in list(self.bindings.get(k, [])):
                drive(f(Event(e)))

    def pump(self):
        """One turn of the window: deal with waiting key presses, clicks and timers."""
        self.frame += 1
        if self.mode != 'live':
            self.clock += .016
            while self.events and self.events[0][0] <= self.frame:
                self.fire(self.events.pop(0)[1])
        while self.queue:
            self.fire(self.queue.pop(0))
        due = [t for t in self.timers if t[0] <= self.now()]
        for t in due:
            self.timers.remove(t)
            drive(t[1](*t[2]))
        if self.stopped or (self.mode != 'live' and self.frame >= self.max_frames):
            raise StopRun()

    # ----- waiting, without real time -----
    def quick(self, p):
        self.budget = MAX_LINES
        if p.kind == 'input':
            self.write(p.data)
            self.typed.append(len(self.text) - 1)
            if not self.inputs:
                if self.mode == 'live':
                    raise RuntimeError('input() cannot be used inside __init__ here')
                raise StopRun()
            a = str(self.inputs.pop(0))
            self.write(a + '\n')
            self.typed.append(len(self.text) - 1)
            return a
        if p.kind == 'sleep':
            self.clock += float(p.data)
            if self.mode != 'live':
                self.frame += 0 if self.root else 1
                if self.frame > 5000:
                    raise StopRun()
        if p.kind == 'loop':
            while True:
                self.pump()
        return None

    # ----- waiting, for real -----
    async def wait(self, p):
        self.budget = MAX_LINES
        if self.stopped:
            raise StopRun()
        if p.kind == 'input':
            self.flush()
            self.answer = asyncio.get_running_loop().create_future()
            self.send({'t': 'ask', 'prompt': p.data})
            a = await self.answer
            self.answer = None
            if self.stopped or a is None:
                raise StopRun()
            self.budget = MAX_LINES
            return a
        if p.kind == 'sleep':
            self.flush()
            left = min(float(p.data), 30)
            while left > .25:                      # long naps are cut up so Stop works straight away
                await asyncio.sleep(.2)
                left -= .2
                if self.stopped:
                    raise StopRun()
            await asyncio.sleep(max(left, .001))
        elif p.kind == 'frame':
            self.flush(force=False)
            await asyncio.sleep(0)
        elif p.kind == 'loop':
            while True:
                self.pump()
                self.budget = MAX_LINES
                self.flush()
                await asyncio.sleep(.016)
        if self.stopped:
            raise StopRun()
        return None


IMAGES = {}            # picture name -> [width, height]
S = Session()


class Event:
    def __init__(self, e):
        self.keysym = self.char = e.get('key', '')
        self.x, self.y, self.num, self.type = e.get('x', 0), e.get('y', 0), 1, e['k']


class Writer:
    def write(self, s):
        return S.write(s)

    def flush(self):
        pass


def here():
    f = sys._getframe(1)
    while f:
        if f.f_code.co_filename == FILE:
            return f.f_lineno
        f = f.f_back
    return None


# ---------- calls that wait ----------
def drive(x):
    """Finish a waiting call straight away, for places where Python cannot await."""
    if isinstance(x, Pause):
        return S.quick(x)
    if not inspect.iscoroutine(x):
        return x
    val = None
    while True:
        try:
            p = x.send(val)
        except StopIteration as e:
            return e.value
        val = S.quick(p)


async def drive_live(coro):
    val = None
    while True:
        try:
            p = coro.send(val)
        except StopIteration as e:
            return e.value
        val = await S.wait(p)


async def maybe(x):
    return (await x) if inspect.isawaitable(x) else x


def called(node):
    f = node.func
    return f.id if isinstance(f, ast.Name) else f.attr if isinstance(f, ast.Attribute) else None


def own_nodes(fn):
    """Everything inside a function, but not inside functions nested in it."""
    todo = list(fn.body)
    while todo:
        n = todo.pop()
        yield n
        if not isinstance(n, (ast.FunctionDef, ast.Lambda, ast.ClassDef)):
            todo.extend(ast.iter_child_nodes(n))


class Asyncify(ast.NodeTransformer):
    def __init__(self, tree):
        fns = [n for n in ast.walk(tree) if isinstance(n, ast.FunctionDef) and not n.name.startswith('__')
               and not n.decorator_list and not any(isinstance(x, (ast.Yield, ast.YieldFrom)) for x in own_nodes(n))]
        self.slow, grew = set(), True
        while grew:
            grew = False
            for f in fns:
                if f.name not in self.slow and any(isinstance(n, ast.Call) and called(n) in WAITING | self.slow for n in own_nodes(f)):
                    self.slow.add(f.name)
                    grew = True
        self.ok, self.fns = True, set(map(id, fns))

    def inside(self, node, ok):
        was, self.ok = self.ok, ok
        self.generic_visit(node)
        self.ok = was
        return node

    def visit_FunctionDef(self, node):
        slow = node.name in self.slow and id(node) in self.fns
        self.inside(node, slow)
        if not slow:
            return node
        return ast.copy_location(ast.AsyncFunctionDef(**{k: getattr(node, k, None) for k in node._fields}), node)

    def visit_ClassDef(self, node):
        return self.inside(node, False)

    def visit_Lambda(self, node):
        return self.inside(node, False)

    def visit_GeneratorExp(self, node):
        return self.inside(node, False)

    def visit_Call(self, node):
        self.generic_visit(node)
        name = called(node)
        if name not in WAITING and name not in self.slow:
            return node
        wrap = ast.Call(ast.Name('__maybe__' if self.ok else '__drive__', ast.Load()), [node], [])
        return ast.copy_location(ast.fix_missing_locations(ast.copy_location(ast.Await(wrap), node)) if self.ok else wrap, node)


def build(src):
    tree = ast.parse(src, FILE)
    if any(isinstance(n, ast.Call) and called(n) in WAITING for n in ast.walk(tree)):
        tree = ast.fix_missing_locations(Asyncify(tree).visit(tree))
    return compile(tree, FILE, 'exec', flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT)


# ---------- watching the lines go by ----------
def tracer(frame, event, arg):
    return watch if frame.f_code.co_filename == FILE else None


def watch(frame, event, arg):
    if event == 'line':
        S.budget -= 1
        if S.budget < 0:
            raise TooLong('lines', frame.f_lineno)
    return watch


def show(v):
    if type(v).__module__ == '__main__' and not isinstance(v, type):
        parts = [f'{k}={short(x)}' for k, x in vars(v).items()][:5]
        return f'{type(v).__name__}({", ".join(parts)})'
    return short(v)


def short(v):
    if type(v).__module__ in ('turtle', 'tkinter'):
        return f'a {type(v).__name__}'
    if type(v).__module__ == '__main__':
        return f'a {type(v).__name__}'
    r = repr(v)
    return r if len(r) < 58 else r[:55] + '...'


def frames(frame):
    out = []
    while frame and frame.f_code.co_filename == FILE:
        top = frame.f_code.co_name == '<module>'
        vs = [[k, show(v)] for k, v in frame.f_locals.items()
              if not k.startswith('_') and not isinstance(v, (types.ModuleType, types.FunctionType, type)) and not callable(v)]
        out.append({'n': 'main' if top else frame.f_code.co_name, 'v': vs})
        frame = frame.f_back
        while frame and frame.f_code.co_filename != FILE:
            frame = frame.f_back
    return out[::-1]


def record(limit):
    def on_line(frame, event, arg):
        if event == 'line':
            if len(S.steps) >= limit:
                raise StopRun()
            S.steps.append({'l': frame.f_lineno, 'f': frames(frame), 'o': S.size, 'p': len(S.ops)})
        return on_line
    return lambda frame, event, arg: on_line if frame.f_code.co_filename == FILE else None


# ---------- running ----------
def fake_time():
    m = types.ModuleType('time')
    m.__dict__.update({k: v for k, v in real_time.__dict__.items() if not k.startswith('__')})
    m.sleep = lambda s: Pause('sleep', check_number(s))
    if S.mode != 'live':
        m.time = m.monotonic = m.perf_counter = lambda: 1_800_000_000 + S.clock
    return m


def check_number(s):
    if not isinstance(s, (int, float)):
        raise TypeError(f"'{type(s).__name__}' object cannot be interpreted as a number of seconds")
    return s


def namespace():
    b = dict(builtins.__dict__)
    b['input'] = lambda prompt='': Pause('input', str(prompt))
    b['__maybe__'], b['__drive__'] = maybe, drive
    return {'__name__': '__main__', '__builtins__': b}


class Sandbox:
    """Swaps in our turtle, tkinter, time and printer, and puts everything back afterwards."""

    def __init__(self, session, trace):
        self.session, self.trace = session, trace

    def __enter__(self):
        global S
        self.before, S = S, self.session
        import turtle
        import tkinter
        turtle._start()
        tkinter._start()
        self.old = sys.stdout, sys.modules.get('time'), sys.gettrace()
        sys.stdout, sys.modules['time'] = Writer(), fake_time()
        sys.settrace(self.trace)
        return self

    def __exit__(self, *_):
        global S
        S = self.before
        sys.settrace(self.old[2])
        sys.stdout, sys.modules['time'] = self.old[0], self.old[1]


def run_quick(src, session, trace=tracer):
    """Run without real time. Returns (names, error)."""
    ns, err = namespace(), None
    try:
        code = build(src)
        with Sandbox(session, trace):
            try:
                x = eval(code, ns)
                drive(x)
                session.ended = session.frame
                while session.root and not session.root._gone and (session.bindings or session.commands or session.timers or session.events):
                    session.pump()
            except (StopRun, SystemExit):
                pass
    except (Exception, TooLong) as e:
        err = explain(e, src)
    return ns, err


async def run_live(src, send, images=None):
    out = lambda m: send(json.dumps(m))
    s = Session('live', out, images=images)
    ns, err = namespace(), None
    try:
        code = build(src)
        box = Sandbox(s, tracer)
        with box:
            try:
                x = eval(code, ns)
                if inspect.iscoroutine(x):
                    await drive_live(x)
                if s.root and not s.root._gone and (s.bindings or s.commands or s.timers):
                    s.flush()
                    s.send({'t': 'open'})
                    await s.wait(Pause('loop'))
            except (StopRun, SystemExit):
                pass
    except (Exception, TooLong) as e:
        err = explain(e, src)
    s.flush()
    return json.dumps({'err': err, 'window': bool(s.root)})


def on_event(text):
    e = json.loads(text)
    if e['k'] == 'stop':
        S.stopped = True
        if S.answer and not S.answer.done():
            S.answer.set_result(None)
    elif e['k'] == 'input':
        if S.answer and not S.answer.done():
            S.answer.set_result(e['value'])
    elif len(S.queue) < 60:
        S.queue.append(e)


def slow(src, limit=260, inputs=()):
    s = Session('slow', inputs=inputs, frames=8)
    s.steps = []
    random.seed(7)
    ns, err = run_quick(src, s, record(limit))
    last = [[k, show(v)] for k, v in ns.items() if not k.startswith('_') and not callable(v) and not isinstance(v, types.ModuleType)]
    s.steps.append({'l': 0, 'f': [{'n': 'main', 'v': last}], 'o': s.size, 'p': len(s.ops)})
    return {'steps': s.steps, 'out': ''.join(s.text), 'ops': s.ops, 'err': err, 'cut': len(s.steps) > limit}


# ---------- marking ----------
class Look:
    """What a check can ask about a finished program."""

    def __init__(self, src, ns, s):
        self.src, self.ns, self.s = src, ns, s
        self.tree = ast.parse(src)
        self.out = ''.join(s.text)
        self.said = ''.join(t for i, t in enumerate(s.text) if i not in s.typed)      # without questions and typed answers
        self.lines = [x.rstrip() for x in self.out.rstrip('\n').split('\n')] if self.out.strip() else []

    def uses(self, *kinds):
        return any(type(n).__name__ in kinds for n in ast.walk(self.tree))

    def count(self, kind):
        return sum(type(n).__name__ == kind for n in ast.walk(self.tree))

    def calls(self, name):
        return sum(isinstance(n, ast.Call) and called(n) == name for n in ast.walk(self.tree))

    def path(self):
        return [o for o in self.s.ops if o[0] == 'l' and o[6]]

    def fills(self):
        return [o for o in self.s.ops if o[0] == 'f']

    def shut(self):
        """Did the drawn line come back to where it started?"""
        p = self.path()
        return bool(p) and abs(p[0][2] - p[-1][4]) + abs(p[0][3] - p[-1][5]) < 2

    def shapes(self, kind=None):
        return [i for c in self.s.canvases for i in c._items.values() if kind in (None, i['type'])]

    def env(self):
        def need(ok, msg):
            if not ok:
                raise CheckFail(msg)
        e = {k: getattr(self, k) for k in ('uses', 'count', 'calls', 'path', 'fills', 'shut', 'shapes', 'out', 'said', 'lines', 'ns', 'src')}
        return e | {'need': need, 'val': lambda n, d=None: self.ns.get(n, d), 'ops': self.s.ops, 'frame': self.s.frame, 'ended': self.s.ended,
                    'words': self.out.lower(), 'S': self.s, 'drive': drive, 'again': again}


def again(src, inputs=(), events=(), frames=90, seed=7):
    """Run a program a second time in another situation, from inside a check."""
    s = Session(inputs=inputs, frames=frames, events=events)
    random.seed(seed)
    ns, err = run_quick(src, s)
    if err:
        raise CheckFail(f'With another try, Python stopped at line {err["line"]}. {err["what"]}')
    return types.SimpleNamespace(**Look(src, ns, s).env())


def same_text(want, got):
    a, b = [[x.rstrip() for x in t.rstrip().split('\n')] for t in (want, got)]
    if a == b:
        return None
    if not got.strip():
        return 'Nothing was printed yet.'
    for i, w in enumerate(a):
        if i >= len(b):
            return f'Line {i + 1} should say "{w}". Yours stopped after {len(b)} line{"s" * (len(b) != 1)}.'
        if w != b[i]:
            if w.lower() == b[i].lower():
                return f'So close! Check the capital letters in line {i + 1}: "{w}".'
            if w.replace(' ', '') == b[i].replace(' ', ''):
                return f'So close! Check the spaces in line {i + 1}: "{w}".'
            return f'Line {i + 1} should say "{w}". Yours says "{b[i]}".'
    return f'You printed {len(b)} lines, but the goal has {len(a)}.'


def grade(src, task):
    s = Session(inputs=task.get('inputs', ()), frames=task.get('frames', 90), events=task.get('events', ()))
    random.seed(task.get('seed', 7))
    ns, err = run_quick(src, s)
    res = {'ok': False, 'msg': '', 'err': err, 'out': ''.join(s.text)}
    if err:
        return res
    if task.get('out') is not None:
        res['msg'] = same_text(task['out'], res['out']) or ''
        if res['msg']:
            return res
    if task.get('check'):
        try:
            with Sandbox(s, None):
                keep, s.max_frames, s.budget = s.max_frames, 10 ** 9, MAX_LINES
                exec(compile(task['check'], 'check', 'exec'), Look(src, ns, s).env())
                s.max_frames = keep
        except CheckFail as e:
            res['msg'] = str(e)
            return res
        except (Exception, StopRun, TooLong) as e:
            res['msg'] = 'Your program runs, but it does not do the job yet. Read the goal once more.'
            res['why'] = f'{type(e).__name__}: {e}'
            return res
    res['ok'] = True
    return res


def set_images(text):
    IMAGES.clear()
    IMAGES.update(json.loads(text))


def grade_json(src, task):
    return json.dumps(grade(src, json.loads(task)))


def slow_json(src, inputs='[]'):
    return json.dumps(slow(src, inputs=json.loads(inputs)))


# ---------- errors in plain words ----------
def near(word, names):
    import difflib
    m = difflib.get_close_matches(word, names, 1, .6)
    return m[0] if m else None


def user_line(e):
    line, tb = None, e.__traceback__
    while tb:
        if tb.tb_frame.f_code.co_filename == FILE:
            line = tb.tb_lineno
        tb = tb.tb_next
    return line


def explain(e, src):
    rows = src.split('\n')
    if isinstance(e, TooLong):
        line = e.line or 1
        if e.kind == 'text':
            what, tip = 'Your program printed so much that I stopped it.', 'Is something printing inside a loop that never ends?'
        else:
            what, tip = 'This loop was still going after thousands of turns, so I stopped it.', 'What inside the loop will make it end?'
        return {'type': 'Never-ending loop', 'line': line, 'what': what, 'tip': tip, 'raw': ''}
    kind, msg = type(e).__name__, str(e.args[0]) if e.args else ''
    line = e.lineno if isinstance(e, SyntaxError) else user_line(e)
    text = rows[line - 1] if line and line <= len(rows) else ''
    what, tip = 'Python got stuck here.', 'Read this line slowly, one piece at a time.'
    q = re.findall(r"'([^']*)'", msg)
    if isinstance(e, TabError):
        what, tip = 'This line mixes tabs and spaces.', 'Use the indent buttons, so every step is 4 spaces.'
    elif isinstance(e, IndentationError):
        if 'expected an indented block' in msg:
            above = re.search(r'line (\d+)', msg)
            n = above and int(above[1])
            what = f'Line {n} ends with a colon, so the next line belongs inside it.' if n else 'This line should sit inside the block above.'
            tip = 'Push this line in by 4 spaces.'
        elif 'unexpected indent' in msg:
            what, tip = 'This line is pushed in, but no line above it opened a block.', 'Pull it back to the left. Only go in after a colon.'
        else:
            what, tip = 'This line does not line up with any line above it.', 'Move it so its start matches the block it belongs to.'
    elif isinstance(e, SyntaxError):
        if "expected ':'" in msg:
            what, tip = 'A colon is missing at the end of this line.', 'Lines that start with if, for, while, def or class end with a colon.'
        elif 'was never closed' in msg:
            what, tip = f'The bracket {q[0] if q else "("} was opened but never closed.', 'Count the brackets. Each opening one needs a partner.'
        elif 'unterminated' in msg:
            what, tip = 'This string has a quote at one end only.', 'Put the same kind of quote at both ends.'
        elif 'unmatched' in msg or 'does not match' in msg:
            what, tip = 'There is a closing bracket with no matching partner.', 'Check that every bracket has a partner of the same shape.'
        elif 'cannot assign to' in msg:
            what, tip = 'The name must be on the left of the = sign.', 'Swap the two sides. For example: bowls = 4.'
        elif 'Maybe you meant' in msg and '==' in msg:
            what, tip = 'One = puts a value in a name. It cannot ask a question.', 'To ask "are these equal?", use two: ==.'
        elif 'Perhaps you forgot a comma' in msg:
            what, tip = 'Two things sit side by side with nothing between them.', 'Is a comma, a + or a quote missing?'
        elif 'Missing parentheses' in msg:
            what, tip = 'print needs brackets around what it prints.', "Write it like this: print('hello')."
        elif re.match(r'\s*\d+\w*\s*=', text) or 'invalid decimal literal' in msg:
            what, tip = 'A name cannot start with a number.', 'Begin the name with a letter.'
        else:
            what, tip = 'Python cannot read this line.', 'Look for a missing quote, bracket, comma or colon. It may be at the end of the line above.'
    elif isinstance(e, UnboundLocalError):
        what, tip = f"The function uses {q[0] if q else 'a name'} before giving it a value.", 'Names made inside a function are separate from names outside. Pass the value in.'
    elif isinstance(e, NameError):
        n = q[0] if q else 'this name'
        known = set(re.findall(r'[A-Za-z_]\w*', src)) - {n} | {'print', 'range', 'input', 'len', 'True', 'False', 'None', 'int', 'str'}
        m = near(n, known)
        what = f'Python does not know the name {n}.'
        tip = f'Did you mean {m}? Spelling and capitals must match.' if m else 'If it is meant to be words, put quotes around it. If it is a name, give it a value on an earlier line.'
    elif isinstance(e, ZeroDivisionError):
        what, tip = 'This line divides by zero, and nobody can do that.', 'Which number after the / turned into 0?'
    elif isinstance(e, ModuleNotFoundError):
        n = q[0] if q else 'that module'
        m = near(n, ['turtle', 'random', 'time', 'math', 'tkinter', 'sys', 'copy', 'keyword'])
        what, tip = f'Python has no module called {n}.', f'Did you mean {m}?' if m else 'Check the spelling after the word import.'
    elif isinstance(e, ImportError):
        what, tip = f"That module has nothing called {q[0] if q else 'that'}.", 'Check the spelling and the capital letters.'
    elif isinstance(e, AttributeError):
        m = near(q[1], [w for w in re.findall(r'\w+', src) if w != q[1]] + COMMON) if len(q) > 1 else None
        what = f"A {q[0]} has nothing called {q[1]}." if len(q) > 1 else 'That thing does not have what comes after the dot.'
        tip = f'Did you mean {m}?' if m else 'Check the word after the dot.'
        if 'NoneType' in msg:
            what, tip = 'This name holds None, which means nothing at all.', 'Did the line that made it forget to return something?'
    elif isinstance(e, IndexError):
        what, tip = 'There is no item at that position.', 'Counting starts at 0, so the last position is one less than the length.'
    elif isinstance(e, KeyError):
        what, tip = f'The dictionary has no key {msg if msg.startswith(chr(39)) else repr(e.args[0])}.', 'Check the spelling of the key, and the capitals.'
    elif isinstance(e, ValueError) and 'invalid literal for int' in msg:
        what, tip = f'int() cannot turn {q[0]!r} into a whole number.' if q else 'int() was given something that is not a number.', 'Give int() digits only.'
    elif isinstance(e, TypeError):
        if 'can only concatenate str' in msg or ('unsupported operand' in msg and 'str' in msg):
            what, tip = 'This line mixes words and numbers in one sum.', 'Use str() to turn the number into text, or int() to turn the text into a number.'
        elif 'can only concatenate list' in msg:
            what, tip = 'A list can only be added to another list.', 'Put square brackets around the new item, or use append().'
        elif 'not supported between' in msg:
            what, tip = 'Python cannot compare words with numbers.', 'Use int() to turn the text into a number first.'
        elif 'missing' in msg and 'argument' in msg:
            what, tip = f'{q[0] if q and "(" not in msg.split("missing")[0] else msg.split("(")[0].split(".")[-1]}() was not given everything it needs.', f'It is still waiting for: {", ".join(re.findall(chr(39) + "([a-z_0-9]+)" + chr(39), msg)) or "one more value"}.'
        elif 'positional argument' in msg:
            what, tip = 'This function was given more values than it has places for.', 'Count the names in the def line. If it is inside a class, is self missing?'
        elif 'not callable' in msg:
            what, tip = 'Round brackets mean "do this", but this is not something Python can do.', 'For a position in a list, use square brackets. Is an operator such as * missing?'
        elif 'does not support item assignment' in msg:
            what, tip = f"A {q[0] if q else 'tuple'} cannot be changed after it is made.", 'Use a list if you need to change items.'
        elif 'cannot be interpreted as an integer' in msg:
            what, tip = 'Python needs a whole number here.', 'If the number is inside quotes, use int() on it.'
        else:
            what, tip = 'This line uses the wrong kind of value.', 'Is it a string where Python needs a number, or the other way round?'
    elif kind == 'TurtleGraphicsError':
        n = msg.split(': ', 1)[-1]
        m = near(n, COLOURS)
        what, tip = f'The turtle has no colour called {n}.', f'Did you mean {m}?' if m else "Try a plain one, like 'red', 'gold' or 'skyblue'."
    elif kind == 'TclError':
        m = near(q[0] if q else msg.split('"')[1], COLOURS) if 'color name' in msg else None
        what = msg[:1].upper() + msg[1:] + '.'
        tip = f'Did you mean {m}?' if m else 'Count the numbers in the brackets.' if 'numbers' in msg else 'Check the spelling inside the quotes.'
    elif isinstance(e, RecursionError):
        what, tip = 'A function kept calling itself and never stopped.', 'Give it a way to finish.'
    raw = f'{kind}: {e.args[0]!r}' if kind == 'KeyError' and e.args else f'{kind}: {msg}'
    return {'type': kind, 'line': line or 1, 'what': what, 'tip': tip, 'raw': raw}


COMMON = ['append', 'remove', 'insert', 'forward', 'backward', 'left', 'right', 'upper', 'lower', 'pack', 'move', 'coords',
          'create_rectangle', 'create_oval', 'create_line', 'create_text', 'create_polygon', 'create_image', 'itemconfig',
          'begin_fill', 'end_fill', 'color', 'circle', 'penup', 'pendown', 'randint', 'choice', 'shuffle', 'sleep', 'update', 'bind_all']
