/* Centum: videos. A Watch button beside every stop and question, one player for all of them, and the video page.
   The list is in content/videos.txt. The videos stay on YouTube and belong to their makers. Nothing loads from YouTube until a button is pressed. */
(() => {
'use strict';
const { $, $$, esc, T, au, CHAPTERS } = C, V = window.VIEWS = window.VIEWS || {}, { S: LES, Q: SUM, C: CHN, X: EXR } = window.VID, HOST = 'https://www.youtube-nocookie.com';
const mm = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`, base = id => String(id).split('~')[0];
/* which stop explains a question */
let AT; const stopOf = id => { if (!AT) { AT = {}; for (const k in window.TOPICS) window.TOPICS[k].forEach(q => AT[q] = k); } return AT[base(id)]; };
const quest = id => BANK.PB[id] || BANK.MQ[id], refOf = id => BANK.PB[id] ? BANK.PB[id].ref : `Exercise ${EXR[id.split('.')[0]]}, Q${id.split('.')[1]}`, stopT = id => { const s = window.RIDEKIT && RIDEKIT.find(id); return s ? s.t : ''; };
/* one clip: v YouTube id, s seconds, c channel, t title, out = plays only on YouTube, k = what it is */
const clip = (a, t, k, id) => ({ v: a[0], s: a[1], c: CHN[a[2]], t, out: a[3] === 1, k, id });
const sum = id => { id = base(id); return SUM[id] ? clip(SUM[id], /^12\./.test(id) ? `Exercise ${EXR[12]}: all 20 one-marks` : refOf(id), 'q', id) : null; };
const lessons = st => (LES[st] || []).map(a => clip(a, a[3], 's', st));
/* what a button opens */
const listFor = (kind, id) => {
  if (kind === 's') { const qs = (window.TOPICS[id] || []).map(sum).filter(x => x && !x.out && !/^12\./.test(x.id)).sort((a, b) => (quest(b.id).m || 1) - (quest(a.id).m || 1)).slice(0, 14); return { h: stopT(id), first: lessons(id), more: qs, moreT: 'See it used in' }; }
  const q = sum(id), st = stopOf(id); return { h: '', first: q ? [q] : [], more: st ? lessons(st) : [], moreT: 'Learn the idea' };
};
const has = (kind, id) => kind === 's' ? !!LES[id] : !!(SUM[base(id)] || LES[stopOf(id)]);
const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" fill="currentColor"/></svg>';
/* small = icon with one word; the text says honestly whether it is the same question or only the same idea */
const btn = (kind, id, o = {}) => { if (!has(kind, id)) return ''; const same = kind === 'q' && SUM[base(id)], t = o.t || (kind === 's' ? 'Video' : same ? 'Watch it solved' : 'Watch the idea'); return `<button type="button" class="btn vid ${o.cls || 'small'}" data-vk="${kind}" data-vid="${esc(base(id))}" aria-label="${esc(kind === 's' ? 'Watch a video about ' + stopT(id) : t + ' on video')}">${PLAY}<span>${t}</span></button>`; };

/* ---------- the player ---------- */
let box = null, cur = null, t0 = 0, pushed = false, wasQ = null, heard = false, secs = 0, lastT = 0;
const said = c => c === 'Alex Maths' ? 'Working written in English' : c === 'Hiba maths' ? 'Teacher speaks Tamil' : 'In English';
const chip = (x, i, g) => `<button type="button" class="vchip" data-g="${g}" data-i="${i}">${PLAY}<span>${esc(x.k === 'q' && quest(x.id).m ? `${quest(x.id).m} marks: ` : '')}${esc(x.t)}<small>${mm(x.s)}</small></span></button>`;
const note = () => { if (!cur || secs < 15) return; const L = C.S.log, s = Math.min(3600, Math.round(secs)); L.push({ t: Date.now(), k: 'video', id: cur.x.id, ch: parseInt(cur.x.id) || 0, v: cur.x.t, len: s }); C.save(); };
const say = h => { const m = $('.vmsg', box); m.innerHTML = h; m.hidden = !h; };
const yt = x => `https://www.youtube.com/watch?v=${x.v}`;
const show = (x, L) => {
  note(); secs = 0; lastT = 0; cur = { x, L }; heard = false; delete box.dataset.end; const F = $('.vframe', box); F.innerHTML = ''; say('');
  $('.vh', box).textContent = x.t; $('.vs', box).textContent = [x.k === 'q' ? 'Solved step by step' : 'The idea', x.c, mm(x.s), said(x.c)].join(' · '); $('.vout', box).href = yt(x);
  $$('.vchip', box).forEach(b => b.setAttribute('aria-pressed', L[b.dataset.g][+b.dataset.i] === x));
  if (!navigator.onLine) { say('<b>You are offline.</b> Videos need the internet. Everything else in the lesson still works.'); return; }
  if (x.out) { say(`<b>This one plays on YouTube.</b> Its teacher does not let it play inside other sites.<a class="btn go" href="${yt(x)}" target="_blank" rel="noopener">Open it on YouTube</a>`); return; }
  /* always a new frame: changing the address of an old one would fill the Back button */
  const f = document.createElement('iframe'); f.title = 'Video: ' + x.t; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; f.referrerPolicy = 'strict-origin-when-cross-origin';
  f.src = `${HOST}/embed/${x.v}?autoplay=1&rel=0&playsinline=1&enablejsapi=1&hl=en&origin=${encodeURIComponent(location.origin)}`;
  const hello = () => { try { f.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 1, channel: 'widget' }), HOST); } catch (e) { /* frame already gone */ } };
  f.onload = () => { hello(); [300, 900, 1800].forEach(t => setTimeout(() => f.isConnected && !heard && hello(), t)); }; F.append(f);
};
addEventListener('message', e => {
  if (e.origin !== HOST || !cur || !box.open || $('iframe', box)?.contentWindow !== e.source) return; let d; try { d = JSON.parse(e.data); } catch (x) { return; } heard = true;
  if (d.event === 'onError') { $('.vframe', box).innerHTML = ''; say(`<b>This video will not play here.</b> It may have moved.<a class="btn go" href="${yt(cur.x)}" target="_blank" rel="noopener">Try it on YouTube</a>`); return; }
  const i = d.info; if (!i || typeof i !== 'object') return;
  if (typeof i.currentTime === 'number') { const dt = i.currentTime - lastT; if (dt > 0 && dt < 5) secs += dt; lastT = i.currentTime; }
  if (i.playerState === 0 && !box.dataset.end) { box.dataset.end = 1; say(cur.x.k === 'q' ? '<b>Now you.</b> Close the video and write the whole answer from memory.<button type="button" class="btn go" data-x>Back to the question</button>' : '<b>Now you.</b> Say the rule in one line. Then go back and use it.<button type="button" class="btn go" data-x>Back to the lesson</button>'); }
  if (i.playerState === 1) { delete box.dataset.end; say(''); }
});
const make = () => {
  box = document.createElement('dialog'); box.id = 'vbox'; box.setAttribute('aria-labelledby', 'vh');
  box.innerHTML = `<div class="vtop"><div><h2 class="vh" id="vh"></h2><p class="vs"></p></div><a class="btn small vout" target="_blank" rel="noopener">YouTube ↗</a><button type="button" class="btn small vx" data-x aria-label="Close the video">✕</button></div><div class="vscr"><div class="vframe"></div><div class="vmsg" role="status" hidden></div></div><div class="vbot"></div>`;
  document.body.append(box);
  box.addEventListener('click', e => { if (e.target === box || e.target.closest('[data-x]')) { box.close(); return; } const b = e.target.closest('.vchip'); if (b && cur) show(cur.L[b.dataset.g][+b.dataset.i], cur.L); });
  box.addEventListener('keydown', e => { e.stopPropagation(); });   /* the lesson behind must not hear the keys */
  box.addEventListener('close', () => { note(); cur = null; $('.vframe', box).innerHTML = ''; document.body.classList.remove('vopen'); au.exam(wasQ); if (pushed) { pushed = false; history.back(); } });
};
/* the phone's Back button closes the video, not the lesson */
addEventListener('popstate', () => { if (box && box.open && pushed) { pushed = false; box.close(); } });
addEventListener('hashchange', () => { if (box && box.open) { pushed = false; box.close(); } });
const open = (kind, id, at) => {
  if (!box) make(); if (box.open) return; const L = listFor(kind, id), all = { a: L.first, b: L.more }, x = at || L.first[0] || L.more[0]; if (!x) return;
  const many = L.first.length > 1, bot = $('.vbot', box); bot.innerHTML = `<p class="vtip"><b>Pause often.</b> Write each line before the teacher does.</p>${many || L.more.length ? `<div class="vrow">${L.first.length && (many || L.more.length) ? L.first.map((y, i) => chip(y, i, 'a')).join('') : ''}${L.more.length ? `<b class="grp">${L.moreT}</b>${L.more.map((y, i) => chip(y, i, 'b')).join('')}` : ''}</div>` : ''}`;
  C.hush(); wasQ = au.isQuiet(); au.exam(true); document.body.classList.add('vopen'); box.showModal(); history.pushState({ vid: 1 }, ''); pushed = true; show(x, all); $('.vx', box).focus({ preventScroll: true });
};
document.addEventListener('click', e => { const b = e.target.closest('[data-vid]'); if (b) { e.preventDefault(); open(b.dataset.vk, b.dataset.vid); } });

/* ---------- the video page: every lesson and every solved question of a chapter, and a search over all ---------- */
const words = s => C.plain(s).toLowerCase(), marksOf = q => q.m || 1;
let IDX; const index = () => IDX = IDX || Object.keys(SUM).map(id => ({ id, ref: refOf(id), k: (refOf(id) + ' ' + words(quest(id).q)).toLowerCase().replace(/\s+/g, ' ') }));
const item = id => { const q = quest(id), v = SUM[id]; return `<li><button type="button" class="vq" data-vk="q" data-vid="${id}"><span class="vp">${PLAY}</span><span class="vt"><b>${esc(refOf(id))}</b> <em>${marksOf(q)} ${marksOf(q) === 1 ? 'mark' : 'marks'}${v[3] === 1 ? ', on YouTube' : ''} · ${mm(v[1])}</em><span class="vqt">${T(q.q, { nofig: 1 })}</span></span></button></li>`; };
V.videos = (el, arg) => {
  const n = window.RIDE.map(s => s.n), ch = n.includes(+arg) && arg !== undefined ? +arg : 1, sec = window.RIDE.find(s => s.n === ch), seen = () => new Set(C.S.log.filter(l => l.k === 'video').map(l => l.id));
  const ids = Object.keys(SUM).filter(id => parseInt(id) === ch), by = m => ids.filter(id => marksOf(quest(id)) === m && !/^12\./.test(id)), done = seen();
  el.innerHTML = `<section class="page videos"><h1 class="pow">Video lessons</h1><p class="lead">Watch an idea, or watch a textbook question being solved. Try the question first. You will remember more.</p>
<form class="vfind" role="search"><label for="vf">Find a question</label><input id="vf" type="search" autocomplete="off" placeholder="Example 3.12, or a word like bridge"></form><div id="vres" aria-live="polite"></div>
<div id="vall"><nav class="picks wrap" aria-label="Chapters">${n.map(c => `<a class="pk ${c === ch ? 'on' : ''}" href="#/videos/${c}" ${c === ch ? 'aria-current="page"' : ''} aria-label="${c ? 'Chapter ' + c + ': ' + esc(CHAPTERS[c][0]) : 'Basics'}">${c || '★'}</a>`).join('')}</nav>
<h2>${ch ? `Chapter ${ch}: ${esc(CHAPTERS[ch][0])}` : 'Basics from earlier classes'}</h2><h3>Learn the idea</h3><ol class="vles">${sec.stops.filter(s => LES[s.id]).map(s => { const L = lessons(s.id); return `<li class="${done.has(s.id) ? 'ok' : ''}"><button type="button" class="vq" data-vk="s" data-vid="${s.id}"><span class="vp">${PLAY}</span><span class="vt"><b>${esc(s.t)}</b><em>${esc(L[0].c)} · ${mm(L[0].s)}</em></span></button><a href="#/ride/${s.id}">Try it yourself</a></li>`; }).join('')}</ol>
${ch ? [5, 3, 2].map(m => by(m).length ? `<h3>${m}-mark questions, solved</h3><ol class="vlist">${by(m).map(item).join('')}</ol>` : '').join('') + (ch === 12 ? `<h3>One-marks</h3><ol class="vlist"><li><button type="button" class="vq" data-vk="q" data-vid="12.1"><span class="vp">${PLAY}</span><span class="vt"><b>Exercise 12.3</b> <em>all 20 one-marks · ${mm(SUM['12.1'][1])}</em></span></button></li></ol>` : `<h3>One-marks, solved</h3><ol class="vlist">${by(1).map(item).join('')}</ol>`) : ''}</div>
<p class="note">These videos belong to their makers and play from YouTube. A video can change or be removed by its owner. The lessons in this app work without them.</p></section>`;
  const f = $('#vf', el), res = $('#vres', el), all = $('#vall', el); let tm; const go = () => { const w = f.value.toLowerCase().trim().split(/\s+/).filter(Boolean); if (!w.length || w.join('').length < 2) { res.innerHTML = ''; all.hidden = false; return; }
    /* a number must match whole: 3.1 is not 3.12 */
    const re = w.map(x => new RegExp((/^[\d.]+$/.test(x) ? '(^|[^\\d.])' : '') + x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + (/^[\d.]+$/.test(x) ? '(?![\\d]|\\.\\d)' : ''))), hit = index().filter(i => re.every(r => r.test(i.k))); all.hidden = true; res.innerHTML = `<h2>${hit.length ? `${hit.length} ${hit.length === 1 ? 'video' : 'videos'}${hit.length > 40 ? '. Showing the first 40' : ''}` : 'No video for that yet'}</h2>${hit.length ? `<ol class="vlist">${hit.slice(0, 40).map(i => item(i.id)).join('')}</ol>` : '<p>Try the number from the textbook, like <b>Example 5.33</b> or <b>10.11</b>. Or try one word from the question.</p>'}`; };
  f.oninput = () => { clearTimeout(tm); tm = setTimeout(go, 160); }; $('.vfind', el).onsubmit = e => { e.preventDefault(); go(); };
  return { end() { clearTimeout(tm); } };
};
window.WATCH = { btn, has, open, sum, lessons, stopOf, listFor, now: () => cur };
})();
