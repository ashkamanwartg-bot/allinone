/* Eight Strings — "Ask Pluck". The best notes are found here, in the page.
   When the app is started with server.py, a language model on the same computer also answers, using those notes and a private index of the book. */
(function () {
  'use strict';
  const BC = window.BC, h = BC.h, snd = BC.snd; let status = null;
  const server = () => status = status || (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? fetch('api/status').then(r => r.ok ? r.json() : null).catch(() => null) : Promise.resolve(null));
  /* what is on the screen right now, so “why does this not work?” can be answered */
  function facts(here) {
    const m = /^c([1-8])(?:\.(\d+))?$/.exec(here); if (!m) return { text: '', part: null, tips: ['What makes a game good?', 'What is a variable?', 'How do I make gravity?', 'I have no idea for a game'] }; const ch = BC.CH[m[1] - 1], list = BC.scenes(ch), s = list[BC.store.ch(ch.id).at || 0], T = BC.now && BC.now.test, out = [`The learner is making the game ${ch.title} (${ch.idea}).`]; let tips = [];
    if (s.kind === 'build' && /^m/.test(s.id)) { const mi = ch.missions[+s.id.slice(1)]; out.push(`Building step: “${mi.name}”. Goal: ${mi.goal}`); if (T && T.ed && T.ed.scripts.length) out.push(`The script of ${T.ed.sprite} so far:\n${T.ed.scripts.map(x => BC.listing(x)).join('\n\n')}`.slice(0, 700)); if (T && T.F && T.F.said) out.push(`The coach has just said: ${T.F.said.map(BC.plain).join(' ')}`); tips = [`Why do we need “${mi.name.toLowerCase()}”?`, 'What does this script do?', 'What should I look for next?']; }
    else if (s.kind === 'quiz' || s.kind === 'bug') { out.push('The learner is answering a puzzle. Do NOT give the answer. Give one thinking tip only.'); tips = ['Give me a thinking tip', 'How do I read a script?', `What does “${ch.words[0][0]}” mean?`]; } else tips = [ch.hook.wonder, `What does “${ch.words[0][0]}” mean?`, `What does “${ch.words[1][0]}” mean?`]; return { text: out.join('\n'), part: ch.id, topic: ch.title, tips };
  }
  BC.ask = here => {
    const F = facts(here), chat = h('div', { class: 'chat', 'aria-live': 'polite' }), input = h('input', { type: 'text', maxlength: 200, placeholder: 'Type a question', 'aria-label': 'Your question', autocomplete: 'off' }), info = h('p', { class: 'src' }); let turn = 0;
    const d = BC.dialog('Ask Pluck', h('div', { class: 'askp' }, h('form', { class: 'ask-f', on: { submit: e => { e.preventDefault(); const q = input.value.trim(); if (q) ask(q); } } }, input, h('button', { class: 'btn go' }, 'Ask')), h('div', { class: 'chips' }, ...F.tips.map(t => h('button', { type: 'button', class: 'btn small', on: { click: () => ask(t) } }, t))), chat, info), { cls: 'askdlg', closed: () => { turn++; snd.hush(); } });
    server().then(s => { info.textContent = s && s.model ? `Pluck answers with this app’s notes${s.book ? ' and an index of the book' : ''}. Everything stays on this computer.` : 'Pluck answers from the notes in this app.'; }); if (innerWidth >= 900) input.focus();
    const card = n => h('article', { class: 'note' }, h('h3', {}, n.t), h('p', { html: BC.rich(n.x) }), n.go ? h('button', { type: 'button', class: 'btn small', on: { click: () => { d.close(); BC.go(n.go); } } }, n.go === 'words' ? 'Spell it' : n.go === 'studio' ? 'Open My Studio' : 'Go there') : null);
    /* some words need a person, not a snail */
    const WORRY = /\b(hurt(ing)? (myself|me)|kill myself|suicid\w*|want to die|hits? me|hitting me|touch(es|ed|ing) me|scared of (my|him|her|them)|bull(y|ied|ying))\b/i;
    async function ask(q) {
      if (WORRY.test(q)) { turn++; input.value = ''; const t = 'That sounds important. Please talk to a grown-up you trust today, like a parent or a teacher. You do not have to sort it out alone.'; chat.replaceChildren(h('p', { class: 'mine' }, q), h('p', { class: 'say pl' }, t)); snd.speak(t, { force: true }); return; }
      const me = ++turn; snd.tap(4); input.value = ''; const hits = BC.find(q), top = hits[0] && hits[0].n; chat.replaceChildren(h('p', { class: 'mine' }, q)); const s = await server(); if (me !== turn) return;
      if (!s || !s.model) { if (!top) { chat.append(h('p', { class: 'say pl' }, 'I do not know that one yet. I know about games and Scratch blocks. Try words like loop, clone, score or gravity.')); return; } hits.forEach(x => chat.append(card(x.n))); snd.speak(BC.plain(`${top.t} ${top.x}`)); return; }
      const zu = BC.pluckEl(), tx = h('p', { class: 'big' }, h('span', { class: 'dots3', 'aria-label': 'Thinking' }, h('i'), h('i'), h('i'))), src = h('p', { class: 'src' }); zu.set('think'); chat.append(h('div', { class: 'coach' }, h('span', { class: 'zu-b' }, zu), h('div', { class: 'say' }, tx, src)), ...hits.slice(0, 2).map(x => card(x.n))); let text = '', pages = '';
      try {
        const r = await fetch('api/ask', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ q, facts: F.text, part: F.part, topic: F.topic || '', notes: hits.map(x => `${x.n.t} ${BC.plain(x.n.x)}`) }) }), rd = r.body.getReader(), dec = new TextDecoder(); let buf = '';
        for (;;) { const { value, done } = await rd.read(); if (done || me !== turn) break; buf += dec.decode(value, { stream: true }); let i; while ((i = buf.indexOf('\n')) >= 0) { const e = JSON.parse(buf.slice(0, i)); buf = buf.slice(i + 1); if (e.pages && e.pages.length) pages = e.pages.join(', '); if (e.t) { text += e.t; tx.innerHTML = BC.rich(text); } if (e.thin && top) text = ''; } }
      } catch (e) { /* the helper stopped: the notes below still answer */ }
      if (me !== turn) return; if (!text) { text = top ? BC.plain(top.x) : 'I do not know that one yet. Try words like loop, clone, score or gravity.'; tx.innerHTML = BC.rich(text); pages = ''; } zu.set('happy'); src.textContent = pages ? `Looked up in the book: page ${pages}` : ''; src.hidden = !pages; snd.speak(BC.plain(text));
    }
    return { ask, chat };
  };
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) setTimeout(server, 2500);
})();
