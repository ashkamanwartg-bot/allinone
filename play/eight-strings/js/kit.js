/* Eight Strings — small helpers for writing chapters. A mission holds a sprite's whole script, so most missions are "last time, plus this". */
(function (root) {
  'use strict';
  const BC = root.BC; BC.CH = BC.CH || [];
  const settle = s => { let i; while ((i = s.indexOf('~')) >= 0) { let d = 0, j = i + 1; for (; j < s.length; j++) { const c = s[j]; if ('(['.includes(c) || (c === '<' && s[j + 1] !== ' ')) d++; else if (')]'.includes(c) || (c === '>' && s[j - 1] !== ' ')) { if (!d) break; d--; } } s = s.slice(0, i) + s.slice(j); } return s; };
  /* the script as it stands once a mission is finished: markers, notes and old values gone */
  const keep = t => t.replace(/^\n+|\s+$/g, '').split('\n').filter(r => r[0] !== '-' || !r.trim()).map(r => r.trim() ? '  ' + settle(r.slice(2).split(/\s+\|\s*/)[0]) : '').join('\n');
  /* next(last, [how, words, lines, nth], …): the last script plus changes. how = after | before | swap | end; words = how an old line begins */
  const trim = s => s.replace(/^\n+|\s+$/g, '');
  const next = (t, ...ops) => {
    const L = keep(t).split('\n').map(r => ({ r, old: 1 }));
    ops.forEach(([how, at, lines, nth = 1]) => {
      if (how === 'end') { L.push({ r: '\n' + trim(at) }); return; }
      let n = nth; const i = L.findIndex(x => x.old && x.r.trim().startsWith(at) && !--n); if (i < 0) throw new Error('No line begins with: ' + at + '\n' + t);
      L.splice(how === 'before' ? i : how === 'swap' ? i : i + 1, how === 'swap' ? 1 : 0, { r: trim(lines) });
    });
    return L.map(x => x.r).join('\n');
  };
  const put = (t, at, lines, o = {}) => next(t, [o.before ? 'before' : 'after', at, lines, o.nth || 1]), edit = (t, at, line, o = {}) => next(t, ['swap', at, line, o.nth || 1]);
  const more = (t, lines) => keep(t) + '\n\n' + lines.replace(/^\n+|\s+$/g, '');
  const S = (name, costumes, x, y, o) => Object.assign({ name, costumes, x, y }, o);
  BC.kit = { keep, next, put, edit, more, S };
})(typeof window !== 'undefined' ? window : globalThis);
