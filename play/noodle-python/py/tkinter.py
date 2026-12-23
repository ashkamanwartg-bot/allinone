"""The parts of tkinter this course uses, drawn in the browser by js/stage.js.

Same commands as Python's own tkinter: a window, a canvas with shapes, text and
pictures, buttons, labels, key presses, mouse clicks and timers.
"""
import sys
import types
import noodle_engine as E

LEFT, RIGHT, TOP, BOTTOM, BOTH, X, Y, YES, NO, END = 'left', 'right', 'top', 'bottom', 'both', 'x', 'y', 1, 0, 'end'
N, S, E_, W, NW, NE, SW, SE, CENTER = 'n', 's', 'e', 'w', 'nw', 'ne', 'sw', 'se', 'center'
ARC, CHORD, PIESLICE, NORMAL, HIDDEN, DISABLED, ROUND = 'arc', 'chord', 'pieslice', 'normal', 'hidden', 'disabled', 'round'
_count = 0


def _start():
    global _count
    _count = 0


def _id():
    global _count
    _count += 1
    return _count


class TclError(Exception):
    pass


def _colour(c):
    if c in ('', None):
        return ''
    if not isinstance(c, str) or not (c.startswith('#') and len(c) in (4, 7, 10, 13) or c.lower().replace(' ', '') in E.COLOURS):
        raise TclError(f'unknown color name "{c}"')
    return c.lower().replace(' ', '')


def _binding(seq):
    """'<KeyPress-Left>' -> 'P:Left'"""
    if not (seq.startswith('<') and seq.endswith('>')):
        return 'P:' + seq
    parts = seq[1:-1].split('-')
    head, tail = parts[0], parts[-1] if len(parts) > 1 else '*'
    if head in ('KeyPress', 'Key'):
        return 'P:' + tail
    if head == 'KeyRelease':
        return 'R:' + tail
    if head in ('Button', 'ButtonPress') or head.isdigit():
        return 'B:' + (tail if head[0] == 'B' else head)
    if head == 'ButtonRelease':
        return 'U:' + tail
    if seq == '<Motion>':
        return 'M:*'
    if seq == '<B1-Motion>':
        return 'D:*'
    if len(parts) == 1 and head[0].isalpha():
        return 'P:' + head
    raise TclError(f'bad event type or keysym "{seq}"')


class Misc:
    def bind(self, sequence, func, add=None):
        E.S.bindings.setdefault(_binding(sequence), []).append(func)
        E.S.tk_ops.append(['key', _binding(sequence)])

    def bind_all(self, sequence, func, add=None):
        E.S.bindings[_binding(sequence)] = [func]
        E.S.tk_ops.append(['key', _binding(sequence)])

    def unbind_all(self, sequence):
        E.S.bindings.pop(_binding(sequence), None)
    unbind = unbind_all

    def update(self):
        if E.S.root and E.S.root._gone:
            raise E.StopRun()
        E.S.pump()
        return E.Pause('frame')

    def update_idletasks(self):
        return None

    def mainloop(self, n=0):
        return E.Pause('loop')

    def after(self, ms, func=None, *args):
        if func is None:
            return E.Pause('sleep', ms / 1000)
        t = [E.S.now() + ms / 1000, func, args]
        E.S.timers.append(t)
        return t

    def after_cancel(self, t):
        if t in E.S.timers:
            E.S.timers.remove(t)

    def focus_set(self): pass
    focus = focus_force = focus_set


class Tk(Misc):
    def __init__(self):
        self._gone = False
        E.S.root = self
        E.S.tk_ops.append(['win'])

    def title(self, text=''):
        E.S.tk_ops.append(['title', str(text)])

    def destroy(self):
        self._gone = True
    quit = destroy

    def configure(self, **k):
        if 'bg' in k or 'background' in k:
            E.S.tk_ops.append(['bg', _colour(k.get('bg', k.get('background')))])
    config = configure

    def resizable(self, *a, **k): pass
    def wm_attributes(self, *a, **k): pass
    attributes = wm_attributes
    def geometry(self, *a): pass
    def protocol(self, *a): pass
    def iconbitmap(self, *a): pass


class Widget(Misc):
    _kind = 'label'

    def __init__(self, master=None, **k):
        if E.S.root is None:
            Tk()
        self._id, self._o, self._shown = _id(), {}, False
        self.configure(**k)

    def configure(self, **k):
        for a, b in k.items():
            if a in ('fg', 'bg', 'foreground', 'background'):
                k[a] = _colour(b)
        if 'command' in k:
            E.S.commands[self._id] = k.pop('command')
        self._o.update(k)
        self._show()
    config = configure

    def __setitem__(self, a, b):
        self.configure(**{a: b})

    def _show(self):
        if self._shown:
            E.S.tk_ops.append(['wd', self._id, self._kind, {a: str(b) for a, b in self._o.items()}])

    def pack(self, **k):
        self._shown = True
        self._show()

    def grid(self, **k):
        self.pack()

    def place(self, **k):
        self.pack()

    def destroy(self):
        E.S.tk_ops.append(['wx', self._id])


class Label(Widget):
    pass


class Button(Widget):
    _kind = 'button'

    def invoke(self):
        E.S.fire({'k': 'C', 'id': self._id})


class PhotoImage:
    def __init__(self, name=None, file=None, **k):
        if file is None:
            raise TclError('PhotoImage needs a file name, like file="momo-left-1.png"')
        self.name = str(file).replace('\\', '/').split('/')[-1]
        if self.name not in E.S.images:
            raise TclError(f'couldn\'t open "{file}": no such picture')
        self._w, self._h = E.S.images[self.name][:2]

    def width(self):
        return self._w

    def height(self):
        return self._h


_ALIAS = {'background': 'bg', 'foreground': 'fg'}
_COLOURS = {'fill', 'outline', 'bg', 'fg'}


def _flat(a):
    out = []
    for v in a:
        out.extend(_flat(v)) if isinstance(v, (list, tuple)) else out.append(v)
    return out


class Canvas(Misc):
    def __init__(self, master=None, width=300, height=200, **k):
        if E.S.root is None:
            Tk()
        self._cid, self._w, self._h = _id(), int(width), int(height)
        self._bg = _colour(k.get('bg', k.get('background', 'white')))
        self._items, self._next, self._dirty, self._moved, self._shown = {}, 1, set(), set(), False
        E.S.canvases.append(self)

    def pack(self, **k):
        if not self._shown:
            self._shown = True
            E.S.tk_ops.append(['cv', self._cid, self._w, self._h, self._bg])
    grid = place = pack

    def configure(self, **k):
        self._bg = _colour(k.get('bg', k.get('background', self._bg)))
        self._w, self._h = int(k.get('width', self._w)), int(k.get('height', self._h))
        E.S.tk_ops.append(['cv', self._cid, self._w, self._h, self._bg])
    config = configure

    def winfo_width(self):
        return self._w

    def winfo_height(self):
        return self._h

    def winfo_reqwidth(self):
        return self._w
    winfo_reqheight = winfo_height

    # making things
    def _new(self, kind, coords, opts):
        xy = _flat(coords)
        for v in xy:
            if not isinstance(v, (int, float)):
                raise TclError(f'bad screen distance "{v}"')
        need = {'line': 4, 'rectangle': 4, 'oval': 4, 'arc': 4, 'polygon': 6, 'text': 2, 'image': 2}[kind]
        if len(xy) < need:
            raise TclError(f'a {kind} needs at least {need} numbers, but it got {len(xy)}')
        i, self._next = self._next, self._next + 1
        self._items[i] = {'type': kind, 'coords': [float(v) for v in xy], 'opts': self._opts(opts), 'tags': _flat([opts.get('tags', opts.get('tag', ()))])}
        self._dirty.add(i)
        return i

    def _opts(self, opts):
        o = {}
        for a, b in opts.items():
            a = _ALIAS.get(a, a)
            if a in ('tags', 'tag'):
                continue
            if a in _COLOURS:
                b = _colour(b)
            elif a == 'image':
                if not isinstance(b, PhotoImage):
                    raise TclError(f'image "{b}" doesn\'t exist')
                b = b.name
            elif a == 'font':
                b = b.split() if isinstance(b, str) else [str(v) for v in b]
            elif not isinstance(b, (int, float, str)):
                b = str(b)
            o[a] = b
        return o

    def create_line(self, *xy, **k): return self._new('line', xy, k)
    def create_rectangle(self, *xy, **k): return self._new('rectangle', xy, k)
    def create_oval(self, *xy, **k): return self._new('oval', xy, k)
    def create_arc(self, *xy, **k): return self._new('arc', xy, k)
    def create_polygon(self, *xy, **k): return self._new('polygon', xy, k)
    def create_text(self, *xy, **k): return self._new('text', xy, k)
    def create_image(self, *xy, **k): return self._new('image', xy, k)

    # changing things
    def _find(self, who):
        if who == 'all':
            return list(self._items)
        if isinstance(who, str) and not who.isdigit():
            return [i for i, v in self._items.items() if who in v['tags']]
        return [int(who)] if int(who) in self._items else []

    def move(self, who, x, y):
        for i in self._find(who):
            c = self._items[i]['coords']
            for n in range(len(c)):
                c[n] += y if n % 2 else x
            self._moved.add(i)

    def moveto(self, who, x, y):
        for i in self._find(who):
            c = self._items[i]['coords']
            self.move(i, x - min(c[::2]), y - min(c[1::2]))

    def coords(self, who, *xy):
        found = self._find(who)
        if xy:
            for i in found:
                self._items[i]['coords'] = [float(v) for v in _flat(xy)]
                self._moved.add(i)
            return None
        return list(self._items[found[0]]['coords']) if found else []

    def itemconfig(self, who, **k):
        for i in self._find(who):
            self._items[i]['opts'].update(self._opts(k))
            self._dirty.add(i)
    itemconfigure = itemconfig

    def itemcget(self, who, option):
        f = self._find(who)
        return self._items[f[0]]['opts'].get(option, '') if f else ''

    def delete(self, *who):
        for w in who:
            for i in self._find(w):
                del self._items[i]
                self._dirty.discard(i)
                self._moved.discard(i)
                E.S.tk_ops.append(['del', self._cid, i])

    def tag_raise(self, who, above=None):
        for i in self._find(who):
            self._items[i] = self._items.pop(i)
        self._order()
    lift = tag_raise

    def tag_lower(self, who, below=None):
        low = {i: self._items.pop(i) for i in self._find(who)}
        self._items = {**low, **self._items}
        self._order()

    def _order(self):
        self._flush()
        E.S.tk_ops.append(['z', self._cid, list(self._items)])

    def find_withtag(self, who):
        return tuple(self._find(who))

    def find_all(self):
        return tuple(self._items)

    def bbox(self, who):
        f = self._find(who)
        if not f:
            return None
        it = self._items[f[0]]
        c = it['coords']
        if it['type'] == 'image' and it['opts'].get('image') in E.S.images:
            w, h = E.S.images[it['opts']['image']][:2]
            a = it['opts'].get('anchor', 'center')
            x, y = (c[0], c[1]) if a == 'nw' else (c[0] - w / 2, c[1] - h / 2)
            return int(x), int(y), int(x + w), int(y + h)
        return int(min(c[::2])), int(min(c[1::2])), int(max(c[::2])), int(max(c[1::2]))

    def find_overlapping(self, x1, y1, x2, y2):
        out = []
        for i in self._items:
            b = self.bbox(i)
            if b and b[0] <= x2 and b[2] >= x1 and b[1] <= y2 and b[3] >= y1:
                out.append(i)
        return tuple(out)

    def _flush(self):
        for i in sorted(self._dirty):
            v = self._items[i]
            E.S.tk_ops.append(['it', self._cid, i, v['type'], [round(c, 2) for c in v['coords']], v['opts']])
        for i in self._moved - self._dirty:
            E.S.tk_ops.append(['co', self._cid, i, [round(c, 2) for c in self._items[i]['coords']]])
        self._dirty, self._moved = set(), set()


def mainloop(n=0):
    return E.Pause('loop')


messagebox = types.ModuleType('tkinter.messagebox')
messagebox.showinfo = messagebox.showwarning = messagebox.showerror = lambda title='', message='', **k: E.S.tk_ops.append(['note', str(title), str(message)])
colorchooser = types.ModuleType('tkinter.colorchooser')
colorchooser.askcolor = lambda *a, **k: ((255, 90, 54), '#ff5a36')
sys.modules['tkinter.messagebox'], sys.modules['tkinter.colorchooser'] = messagebox, colorchooser
__path__ = []
__all__ = ['Tk', 'Canvas', 'Button', 'Label', 'PhotoImage', 'TclError', 'mainloop', 'LEFT', 'RIGHT', 'TOP', 'BOTTOM', 'BOTH',
           'X', 'Y', 'YES', 'NO', 'END', 'N', 'S', 'W', 'NW', 'NE', 'SW', 'SE', 'CENTER', 'ARC', 'CHORD', 'PIESLICE',
           'NORMAL', 'HIDDEN', 'DISABLED', 'ROUND', 'messagebox', 'colorchooser']
