/* Tough Nuts. Short names for building questions, shared by the three lesson files.
   Every question has: ask (what the child reads), a way to answer, ans, hint, why (the worked answer, one step a line).
   Coconuts also have crack: the same problem in small steps. trap says what probably happened when a certain wrong number is typed. */
(function (root) {
  'use strict';
  const TN = root.TN, M = TN.M = {};
  M.N = (ask, ans, pic, hint, why, o) => ({ mode: 'num', ask, ans, pic, hint, why: [].concat(why), ...o });
  M.K = (r, ask, right, wrongs, pic, hint, why, o) => { const l = [...new Set(wrongs.map(String))].filter(x => x !== String(right)).slice(0, 3), opts = o && o.keep ? o.keep.map(String) : r.shuffle([String(right), ...l]); return { mode: 'pick', ask, opts, ans: opts.indexOf(String(right)), pic, hint, why: [].concat(why), ...o }; };
  M.T = (ask, items, ans, hint, why, o) => ({ mode: 'tap', ask, items, ans, hint, why: [].concat(why), ...o });
  M.F = (ask, cells, tiles, ans, hint, why, o) => ({ mode: 'fill', ask, cells, tiles, ans, hint, why: [].concat(why), ...o });
  M.SIGN = (r, ask, a, b, va, vb, hint, why, o) => M.K(r, ask, va > vb ? '>' : va < vb ? '<' : '=', [], o && o.pic || TN.P.scale(a, b, 0), hint, why, { keep: ['<', '=', '>'], sign: [a, b], ...o });
  M.A = ['Fox', 'Frog', 'Owl', 'Duck', 'Mouse', 'Bear'];
  M.two = r => r.some(M.A, 2);
  M.pl = (n, one, many) => n + ' ' + (n === 1 ? one : many || one + 's');
  const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'], TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  M.word = n => n < 20 ? ONES[n] : n < 100 ? TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : '') : ONES[Math.floor(n / 100)] + ' hundred' + (n % 100 ? ' ' + M.word(n % 100) : '');
  M.nth = n => ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth'][n];
  M.chapter = (name, topic, words, les) => { const n = TN.CH.length + 1; TN.CH.push({ n, name, topic, words, les: les.map((l, i) => ({ ...l, id: n + '.' + (i + 1), ch: n })) }); };
})(typeof window !== 'undefined' ? window : globalThis);
