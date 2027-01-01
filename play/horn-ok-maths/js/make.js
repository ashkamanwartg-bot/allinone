/* Horn OK Maths. Short names for building questions, shared by the stop files.
   Every question has: ask (what the child reads), a way to answer, ans, hint, why (the worked answer, one step a line).
   trap says what probably happened when a certain wrong number is typed. steps breaks a hard question into small ones. */
(function (root) {
  'use strict';
  const HO = root.HO, M = HO.M = {}, l = x => [].concat(x);
  M.N = (ask, ans, pic, hint, why, o) => ({ mode: 'num', ask, ans, pic, hint, why: l(why), ...o });
  /* pick one. keep: fixed order of choices */
  M.K = (r, ask, right, wrongs, pic, hint, why, o) => { const w = [...new Set(wrongs.map(String))].filter(x => x !== String(right)).slice(0, 3), opts = o && o.keep ? o.keep.map(String) : r.shuffle([String(right), ...w]); return { mode: 'pick', ask, opts, ans: opts.indexOf(String(right)), pic, hint, why: l(why), ...o }; };
  /* pick a picture: list of [name, svg], the first is right */
  M.KP = (r, ask, list, hint, why, o) => { const s = r.shuffle(list); return { mode: 'pick', ask, opts: s.map(x => x[1]), names: s.map(x => x[0]), ans: s.indexOf(list[0]), hint, why: l(why), ...o }; };
  M.T = (ask, items, ans, hint, why, o) => ({ mode: 'tap', ask, items: items.map(String), ans, hint, why: l(why), ...o });
  M.F = (ask, cells, tiles, ans, hint, why, o) => ({ mode: 'fill', ask, cells: cells.map(r => r.map(String)), tiles: tiles.map(String), ans: ans.map(String), hint, why: l(why), ...o });
  M.S = (ask, zones, items, ans, hint, why, o) => ({ mode: 'sort', ask, zones, items: items.map(String), ans, hint, why: l(why), ...o });
  M.L = (ask, lo, hi, start, ans, hint, why, o) => ({ mode: 'line', ask, lo, hi, start, ans, hint, why: l(why), ...o });
  M.B = (ask, ans, hint, why, o) => ({ mode: 'blocks', ask, ans, hint, why: l(why), ...o });
  M.PAY = (ask, target, ans, hint, why, o) => ({ mode: 'pay', ask, target, ans, hint, why: l(why), ...o });
  M.SHARE = (ask, total, plates, kind, hint, why, o) => ({ mode: 'share', ask, total, plates, kind, ans: total / plates, hint, why: l(why), ...o });
  M.ARR = (ask, ans, kind, hint, why, o) => ({ mode: 'array', ask, ans, kind, hint, why: l(why), ...o });
  M.BARS = (ask, cats, ans, pic, hint, why, o) => ({ mode: 'bars', ask, cats, ans, pic, hint, why: l(why), ...o });
  M.DOTS = (ask, w, h, ans, hint, why, o) => ({ mode: 'dots', ask, w, h, ans, hint, why: l(why), ...o });
  M.FIT = (ask, kind, ans, hint, why, o) => ({ mode: 'fit', ask, kind, ans, hint, why: l(why), ...o });
  M.CLK = (ask, h, m, hint, why, o) => ({ mode: 'clock', ask, ans: [h, m], hint, why: l(why), ...o });
  /* match: pairs of [left, right] */
  M.MATCH = (r, ask, pairs, hint, why, o) => { const ord = r.shuffle(pairs.map((_, i) => i)); return { mode: 'match', ask, left: pairs.map(p => String(p[0])), right: ord.map(i => String(pairs[i][1])), ans: pairs.map((_, i) => ord.indexOf(i)), hint, why: l(why), ...o }; };
  M.SIGN = (r, ask, a, b, va, vb, hint, why, o) => M.K(r, ask, va > vb ? '>' : va < vb ? '<' : '=', [], HO.P.versus(a, b), hint, why, { keep: ['<', '=', '>'], sign: [a, b], ...o });

  M.KIDS = ['Asha', 'Kabir', 'Meera', 'Rohan', 'Zoya', 'Imran', 'Tara', 'Joy'];
  M.two = r => r.some(M.KIDS, 2);
  M.pl = (n, one, many) => n + ' ' + (n === 1 ? one : many || one + 's');
  const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'], TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  M.word = n => n < 20 ? ONES[n] : n < 100 ? TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : '') : 'one hundred';
  M.nth = n => n + (n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th');
  M.t = n => Math.floor(n / 10); M.o = n => n % 10; M.swap = n => n % 10 * 10 + Math.floor(n / 10);
  M.stop = (name, topic, plan, words, things, les) => { const n = HO.CH.length + 1; HO.CH.push({ n, name, topic, plan, words, things, les: les.map((x, i) => ({ ...x, id: n + '.' + (i + 1), ch: n })) }); };
})(typeof window !== 'undefined' ? window : globalThis);
