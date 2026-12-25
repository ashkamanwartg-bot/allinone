/* Small DOM/UI helpers shared by screens. */

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/** Create an element from an HTML string (first element). */
export function h(html) {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

export const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const STRANDS = {
  number: { label: 'Number & Algebra', color: '#F59E0B', soft: '#FEF3C7' },
  measurement: { label: 'Measurement', color: '#06B6D4', soft: '#CFFAFE' },
  space: { label: 'Space & Geometry', color: '#8B5CF6', soft: '#EDE9FE' },
  statistics: { label: 'Statistics & Chance', color: '#EC4899', soft: '#FCE7F3' },
  problem: { label: 'Problem Solving', color: '#10B981', soft: '#D1FAE5' }
};

export const levelStars = (n) => (n <= 3 ? 3 : n <= 7 ? 4 : 5);

export function starRow(earned, max = 3, cls = '') {
  let s = '';
  for (let i = 0; i < max; i += 1) s += `<span class="star ${i < earned ? 'is-on' : ''}">★</span>`;
  return `<span class="star-row ${cls}" aria-label="${earned} of ${max} stars">${s}</span>`;
}

export function stripHtml(html) {
  const d = document.createElement('div');
  d.innerHTML = html;
  d.querySelectorAll('svg, .v-svg').forEach((n) => n.remove());
  return (d.textContent || '').replace(/\s+/g, ' ').trim();
}

/* ---------- read aloud ---------- */
let voice = null;
function pickVoice() {
  const voices = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
  voice =
    voices.find((v) => /en-AU/i.test(v.lang)) ||
    voices.find((v) => /en-GB/i.test(v.lang) && /natural|google|libby|sonia/i.test(v.name)) ||
    voices.find((v) => /^en/i.test(v.lang)) ||
    null;
}
if ('speechSynthesis' in window) {
  pickVoice();
  window.speechSynthesis.onvoiceschanged = pickVoice;
}

export function speak(text) {
  if (!('speechSynthesis' in window) || !text) return;
  try {
    window.speechSynthesis.cancel();
    const clean = String(text)
      .replace(/<[^>]+>/g, ' ')
      .replace(/\?/g, '?')
      .replace(/★/g, ' star ')
      .replace(/\s+/g, ' ')
      .trim();
    const u = new SpeechSynthesisUtterance(clean);
    u.rate = 0.92;
    u.pitch = 1.05;
    if (voice) u.voice = voice;
    window.speechSynthesis.speak(u);
  } catch (_) { /* speech unavailable */ }
}

export function stopSpeech() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
}

/* ---------- Pip the platypus coach ---------- */
export function pip(mood = 'happy', size = 72) {
  const eyes = {
    happy: '<circle cx="35" cy="44" r="6" fill="#fff" stroke="#1F2937" stroke-width="2.5"/><circle cx="36" cy="44" r="2.8" fill="#1F2937"/><circle cx="57" cy="44" r="6" fill="#fff" stroke="#1F2937" stroke-width="2.5"/><circle cx="58" cy="44" r="2.8" fill="#1F2937"/>',
    win: '<path d="M29 45 Q35 37 41 45" fill="none" stroke="#1F2937" stroke-width="3.2" stroke-linecap="round"/><path d="M51 45 Q57 37 63 45" fill="none" stroke="#1F2937" stroke-width="3.2" stroke-linecap="round"/>',
    think: '<circle cx="35" cy="44" r="6" fill="#fff" stroke="#1F2937" stroke-width="2.5"/><circle cx="35" cy="41.5" r="2.6" fill="#1F2937"/><circle cx="57" cy="44" r="6" fill="#fff" stroke="#1F2937" stroke-width="2.5"/><circle cx="57" cy="41.5" r="2.6" fill="#1F2937"/><path d="M50 33 Q57 30 63 33" fill="none" stroke="#1F2937" stroke-width="2.5" stroke-linecap="round"/>'
  }[mood] || '';
  const mouth = mood === 'win' ? '<path d="M36 61 Q46 70 56 61" fill="none" stroke="#1F2937" stroke-width="2.8" stroke-linecap="round"/>' : '<path d="M38 62 Q46 66 54 62" fill="none" stroke="#1F2937" stroke-width="2.6" stroke-linecap="round"/>';
  return `<svg class="pip pip-${mood}" viewBox="0 0 92 92" width="${size}" height="${size}" aria-hidden="true"><rect x="19" y="20" width="54" height="62" rx="26" fill="#0D9488" stroke="#1F2937" stroke-width="3.4"/><ellipse cx="46" cy="73" rx="17" ry="11" fill="#FEF3C7" stroke="#1F2937" stroke-width="2.2"/><rect x="27" y="17" width="17" height="12" rx="6" fill="#22D3EE" stroke="#1F2937" stroke-width="2.4"/><rect x="48" y="17" width="17" height="12" rx="6" fill="#22D3EE" stroke="#1F2937" stroke-width="2.4"/>${eyes}<rect x="27" y="51" width="38" height="18" rx="9" fill="#F59E0B" stroke="#1F2937" stroke-width="3"/>${mouth}</svg>`;
}

/* ---------- celebration ---------- */
export function confetti(calm = false) {
  if (calm || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const canvas = $('#fxCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const colors = ['#FACC15', '#22D3EE', '#FB7185', '#A3E635', '#C084FC'];
  const parts = Array.from({ length: 70 }, () => ({
    x: canvas.width / 2 + (Math.random() - 0.5) * 240,
    y: canvas.height * 0.45,
    vx: (Math.random() - 0.5) * 14,
    vy: -7 - Math.random() * 9,
    s: 7 + Math.random() * 7,
    r: Math.random() * 6,
    vr: (Math.random() - 0.5) * 0.3,
    c: colors[Math.floor(Math.random() * colors.length)],
    life: 1
  }));
  const step = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    parts.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.35;
      p.r += p.vr;
      p.life -= 0.014;
      if (p.life <= 0) return;
      alive = true;
      ctx.save();
      ctx.globalAlpha = p.life;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.r);
      ctx.fillStyle = p.c;
      ctx.strokeStyle = '#1F2937';
      ctx.lineWidth = 1.6;
      ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s);
      ctx.strokeRect(-p.s / 2, -p.s / 2, p.s, p.s);
      ctx.restore();
    });
    if (alive) requestAnimationFrame(step);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  };
  requestAnimationFrame(step);
}

export function toast(msg) {
  const t = $('#toast');
  if (!t) return;
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => { t.hidden = true; }, 2600);
}
