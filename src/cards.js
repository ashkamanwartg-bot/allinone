/* Shared by the page builder and the browser, so cards look the same in both. */
window.LF = (() => {
  const SUBJECTS = { maths: "Maths", coding: "Coding", logic: "Logic", science: "Science", english: "English", hindi: "Hindi", chess: "Chess", typing: "Typing" };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const plural = n => `${n} app${n === 1 ? "" : "s"}`;
  const gradeText = ([a, b]) => a === 1 && b === 12 ? "All grades" : a === b ? `Grade ${a}` : `Grades ${a}–${b}`;

  const card = (a, number) => `<li class="card ${a.subject}">
<a class="open" href="${esc(a.page)}" data-app="${a.id}"><span class="pic"><img src="/assets/thumbs/${a.id}.webp" alt="" width="480" height="300" loading="lazy" decoding="async" data-title="${esc(a.title)}"></span>
<span class="title">${number ? number + ". " : ""}${esc(a.title)}</span><span class="about">${esc(a.about)}</span><span class="meta">${gradeText(a.grades)}${a.laptop ? " · Best on a computer" : ""}</span></a>
<button type="button" class="btn copy" data-copy="${a.id}" aria-label="Copy link to ${esc(a.title)}">Copy link</button><button type="button" class="btn pick" data-pick="${a.id}">+ Add to list</button></li>`;
  const cards = (apps, numbered) => `<ul class="cards">${apps.map((a, i) => card(a, numbered ? i + 1 : 0)).join("\n")}</ul>`;

  const topicsOf = apps => window.TOPICS_IN_ORDER.filter(t => apps.some(a => a.topic === t));

  /* What a child learned in an app, as it reads inside a sentence. */
  const LEARNED = { "Warm-ups and mixed practice": "maths", "Abacus": "the abacus", "Patterns": "number patterns", "Class 12 exam practice": "Class 12 maths", "Olympiad and contests": "contest maths",
    "Logic puzzles": "logic", "Clues and deduction": "logic", "Paths, loops and bridges": "logic", "Number puzzles": "logic", "Picture and planning puzzles": "logic", "Rubik's Cube": "the Rubik's Cube",
    "First steps in coding": "coding", "Scratch": "Scratch coding", "Python": "Python", "Computer science and algorithms": "computer science", "AI and machine learning": "how AI works", "Vocabulary": "new words", "Hindi": "Hindi" };
  const learned = a => LEARNED[a.topic] || a.topic.toLowerCase();

  /* Apps under topic headings, the best ones first and the older ones after them under their own heading. `pages` maps a topic to its own page, when it has one. */
  function groups(apps, options) {
    const best = apps.filter(a => !a.older), older = apps.filter(a => a.older);
    if (!best.length || !older.length) return byTopic(apps, options);
    return `${byTopic(best, options)}\n<div class="more-apps"><h2 class="more-title">More games to practise with</h2>\n${byTopic(older, options)}</div>`;
  }
  function byTopic(apps, { mixed, pages = {} } = {}) {
    return topicsOf(apps).map(topic => {
      const members = apps.filter(a => a.topic === topic);
      const subject = SUBJECTS[members[0].subject];
      const name = esc(mixed && topic !== subject ? `${subject}: ${topic}` : topic);
      return `<section class="topic"><h2>${pages[topic] ? `<a href="${pages[topic]}">${name}</a>` : name}</h2>${cards(members)}</section>`;
    }).join("\n");
  }
  return { SUBJECTS, esc, slug, plural, gradeText, cards, groups, topicsOf, learned };
})();
