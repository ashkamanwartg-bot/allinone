"""A turtle for the browser. Same commands as Python's own turtle module.

Every move is written down as a short list, and js/stage.js plays the lists back:
  l  line      id x0 y0 x1 y1 colour|'' width code-line
  r  turn      id heading code-line
  b/f  begin and end of a filled shape     d  dot     w  writing     s  stamp
  c  clear     v  show or hide     g  background     p  speed     n  colour     z  size
"""
import math
import noodle_engine as E

_mode = 1.0
_count = 0
_default = None
_screen = None


def _start():
    global _mode, _count, _default, _screen
    _mode, _count, _default, _screen = 1.0, 0, None, None


def _op(*a):
    if len(E.S.ops) > 20000:
        raise E.TooLong('lines', E.here())
    E.S.ops.append(list(a))


class TurtleGraphicsError(Exception):
    pass


class Vec2D(tuple):
    def __repr__(self):
        return '(%.2f,%.2f)' % self


def _css(c):
    if len(c) == 1:
        c = c[0]
    if isinstance(c, str):
        if c.startswith('#') and len(c) in (4, 7):
            return c
        if c.lower().replace(' ', '') in E.COLOURS:
            return c.lower().replace(' ', '')
        raise TurtleGraphicsError(f'bad color string: {c}')
    if len(c) != 3 or not all(isinstance(v, (int, float)) and 0 <= v <= _mode for v in c):
        raise TurtleGraphicsError(f'bad color sequence: {c}')
    return '#%02x%02x%02x' % tuple(round(v * 255 / _mode) for v in c)


def _num(v):
    if not isinstance(v, (int, float)):
        raise TypeError(f"unsupported operand type(s) for *: 'Vec2D' and '{type(v).__name__}'" if not isinstance(v, str)
                        else "'str' object cannot be interpreted as an integer")
    return v


class Turtle:
    def __init__(self, shape='turtle', visible=True):
        global _count
        _count += 1
        self._id, self._x, self._y, self._h = _count, 0.0, 0.0, 0.0
        self._down, self._pen, self._fill, self._w = True, 'black', 'black', 1
        self._path, self._fid, self._seen, self._speed = None, 0, visible, 3
        _op('new', self._id)
        if not visible:
            self.hideturtle()

    # moving
    def _to(self, x, y):
        x, y = float(x), float(y)
        _op('l', self._id, round(self._x, 3), round(self._y, 3), round(x, 3), round(y, 3), self._pen if self._down else '', self._w, E.here())
        self._x, self._y = x, y
        if self._path is not None:
            self._path.append([round(x, 3), round(y, 3)])

    def forward(self, distance):
        a = math.radians(self._h)
        self._to(self._x + _num(distance) * math.cos(a), self._y + distance * math.sin(a))
    fd = forward

    def backward(self, distance):
        self.forward(-_num(distance))
    back = bk = backward

    def left(self, angle):
        self._h = (self._h + _num(angle)) % 360
        _op('r', self._id, round(self._h, 3), round(angle, 3), E.here())
    lt = left

    def right(self, angle):
        self.left(-_num(angle))
    rt = right

    def setheading(self, to_angle):
        self._h = _num(to_angle) % 360
        _op('r', self._id, round(self._h, 3), 0, E.here())
    seth = setheading

    def goto(self, x, y=None):
        if y is None:
            x, y = x
        self._to(x, y)
    setpos = setposition = goto

    def setx(self, x):
        self._to(x, self._y)

    def sety(self, y):
        self._to(self._x, y)

    def home(self):
        self._to(0, 0)
        self.setheading(0)

    def circle(self, radius, extent=None, steps=None):
        _num(radius)
        extent = 360 if extent is None else extent
        steps = steps or 1 + int(min(11 + abs(radius) / 6, 59) * abs(extent) / 360)
        w = extent / steps
        side = 2 * radius * math.sin(math.radians(w / 2))
        turn = w if radius > 0 else -w
        side = abs(side)
        self._h = (self._h + turn / 2) % 360
        for _ in range(steps):
            self.forward(side)
            self._h = (self._h + turn) % 360
            _op('r', self._id, round(self._h, 3), 0, E.here())
        self._h = (self._h - turn / 2) % 360
        _op('r', self._id, round(self._h, 3), 0, E.here())

    # pen
    def penup(self):
        self._down = False
    up = pu = penup

    def pendown(self):
        self._down = True
    down = pd = pendown

    def isdown(self):
        return self._down

    def pensize(self, width=None):
        if width is None:
            return self._w
        self._w = _num(width)
    width = pensize

    def pencolor(self, *c):
        if not c:
            return self._pen
        self._pen = _css(c)
        _op('n', self._id, self._pen, self._fill)

    def fillcolor(self, *c):
        if not c:
            return self._fill
        self._fill = _css(c)
        _op('n', self._id, self._pen, self._fill)

    def color(self, *c):
        if not c:
            return self._pen, self._fill
        if len(c) == 2:
            self._pen, self._fill = _css(c[:1]), _css(c[1:])
        else:
            self._pen = self._fill = _css(c)
        _op('n', self._id, self._pen, self._fill)

    def begin_fill(self):
        self._path = [[round(self._x, 3), round(self._y, 3)]]
        self._fid += 1
        _op('b', self._id, self._fid)

    def end_fill(self):
        if self._path:
            _op('f', self._id, self._fid, self._path, self._fill)
        self._path = None

    def dot(self, size=None, *color):
        if isinstance(size, str):
            size, color = None, (size,)
        _op('d', self._id, round(self._x, 3), round(self._y, 3), size or max(self._w + 4, 2 * self._w), _css(color) if color else self._pen, E.here())

    def write(self, arg, move=False, align='left', font=('Arial', 8, 'normal')):
        _op('w', self._id, round(self._x, 3), round(self._y, 3), str(arg), self._pen, font[1] if len(font) > 1 else 8, align, E.here())

    def stamp(self):
        _op('s', self._id)
        return len(E.S.ops)

    def clear(self):
        _op('c', self._id)

    def reset(self):
        self._x = self._y = self._h = 0.0
        self._down, self._pen, self._fill, self._w, self._path = True, 'black', 'black', 1, None
        _op('c', self._id)
        _op('l', self._id, 0, 0, 0, 0, '', 1, E.here())
        _op('r', self._id, 0, 0, E.here())
        _op('n', self._id, 'black', 'black')

    # looks
    def speed(self, speed=None):
        if speed is None:
            return self._speed
        self._speed = {'fastest': 0, 'fast': 10, 'normal': 6, 'slow': 3, 'slowest': 1}.get(speed, speed)
        _op('p', self._id, self._speed)

    def hideturtle(self):
        self._seen = False
        _op('v', self._id, 0)
    ht = hideturtle

    def showturtle(self):
        self._seen = True
        _op('v', self._id, 1)
    st = showturtle

    def isvisible(self):
        return self._seen

    def shape(self, name=None):
        return 'turtle'

    def shapesize(self, a=None, b=None, c=None):
        if a is not None:
            _op('z', self._id, a)
    turtlesize = shapesize

    # asking
    def position(self):
        return Vec2D((round(self._x, 2) + 0.0, round(self._y, 2) + 0.0))
    pos = position

    def xcor(self):
        return round(self._x, 2) + 0.0

    def ycor(self):
        return round(self._y, 2) + 0.0

    def heading(self):
        return round(self._h, 2)

    def _xy(self, x, y):
        return (x._x, x._y) if isinstance(x, Turtle) else x if y is None else (x, y)

    def distance(self, x, y=None):
        x, y = self._xy(x, y)
        return math.hypot(x - self._x, y - self._y)

    def towards(self, x, y=None):
        x, y = self._xy(x, y)
        return math.degrees(math.atan2(y - self._y, x - self._x)) % 360

    def getscreen(self):
        return Screen()


Pen = RawTurtle = Turtle


class _Screen:
    def bgcolor(self, *c):
        if c:
            _op('g', _css(c))

    def colormode(self, m=None):
        global _mode
        if m is None:
            return _mode
        _mode = float(m)

    def title(self, *_): pass
    def setup(self, *_, **__): pass
    def screensize(self, *_, **__): pass
    def tracer(self, *_, **__): pass
    def update(self): pass
    def listen(self, *_): pass
    def mainloop(self): pass
    def exitonclick(self): pass
    def bye(self): pass


def Screen():
    global _screen
    _screen = _screen or _Screen()
    return _screen


def getturtle():
    global _default
    _default = _default or Turtle()
    return _default


getpen = getturtle


def _share(name):
    def f(*a, **k):
        return getattr(getturtle(), name)(*a, **k)
    f.__name__ = name
    return f


for _n in [n for n in vars(Turtle) if not n.startswith('_') and n != 'getscreen']:
    globals()[_n] = _share(_n)
for _n in ('bgcolor', 'colormode', 'title', 'setup', 'tracer', 'update', 'listen', 'mainloop', 'exitonclick', 'bye', 'screensize'):
    globals()[_n] = (lambda n: lambda *a, **k: getattr(Screen(), n)(*a, **k))(_n)
done = mainloop  # noqa: F821
