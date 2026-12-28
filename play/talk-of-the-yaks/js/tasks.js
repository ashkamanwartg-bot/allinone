/* The pause: ten kinds of task (3 easy, 4 medium, 3 hard), eight sentences each. All sentences are our own.
   Sentence marks are explained in core.js. "why" is the reason shown after an answer and on the teacher page. */
(function (root) {
  const Y = root.Y || require('./core.js');
  const T = [];
  const add = (id, lv, name, ask, hint, items) => T.push({ id, lv, name, ask, hint, items });
  /* words a silence should never cut apart, picked the same way every time for the same seed */
  const bad = (s, n, r) => { const ok = []; for (let i = 0; i <= s.last; i++) if (!s.good.includes(i) && !s.fair.includes(i)) ok.push(i); return Y.shuffle(ok, r).slice(0, n).sort((a, b) => a - b); };
  Y.badSlots = bad;

  /* ---------- easy ---------- */
  add('surprise', 0, 'Before the surprise', 'Put one silence just before the surprise.', 'Which words would make the hall gasp? Stop right before them.', [
    { t: "My grandfather's secret talent is | beatboxing", why: 'The hall waits for the talent. Then it gets "beatboxing".' },
    { t: 'We looked under the bed / and found | a sleeping goat', why: 'Nobody expects a goat, so give them a second to wonder.' },
    { t: 'The winner of the cooking contest / is | my six year old cousin', why: 'Everyone wants to know who won. Make them wait for it.' },
    { t: 'I practise every day / and now I can play the piano | with my toes', why: 'Playing the piano is normal. The toes are the surprise.' },
    { t: 'The new teacher arrived on | a camel', why: 'A bus, a bike, a car? The silence lets them guess.' },
    { t: 'Inside the old clock / we found | a map', why: 'The silence lets the hall look inside the clock with you.' },
    { t: 'Our dog has finally learned to open | the fridge', why: 'They guess "the door". You give them "the fridge".' },
    { t: 'There is one thing / my sister is afraid of | butterflies', why: 'The hall starts guessing spiders and ghosts. Then: butterflies.' }]);
  add('hum', 0, 'Find the hum', 'One of these gaps is not silent. Play the line, then tap the gap where the Drone hums.', 'Play it again and watch the gaps. The one with the hum shakes.', [
    { t: 'Good morning / my name is Ravi / and this is | my pet snail', why: 'A silent gap sounds sure. A hum sounds lost.' },
    { t: 'Last summer / we took a boat / to an island | with no people', why: 'Without the hum, each gap sounds like you meant it.' },
    { t: 'First you boil the water / then you add the rice / and then | you wait', why: 'Close your mouth in a gap and the hum cannot get out.' },
    { t: 'I used to hate the dark / but one night / I saw | a thousand fireflies', why: 'The hum fills the space where the hall should be wondering.' },
    { t: 'Our school has a garden / it has one tree / and that tree is | older than the school', why: 'Silence tells the hall that something good is coming.' },
    { t: 'This is a coin / this is a nail / and with a lemon they make | a battery', why: 'A hum here would spoil the best part of the talk.' },
    { t: 'My brother is tall / my sister is taller / and my grandmother | beats them both at basketball', why: 'Silent gaps let the hall count: brother, sister, grandmother.' },
    { t: 'The bell rang / the doors opened / and in walked | the mayor', why: 'The hall should hear the doors, not a hum.' }]);
  add('version', 0, 'Which would you say?', 'Three ways to say one line. Tap each to hear it, then choose the best.', 'Read all three. In which one does the silence come right before the important words?', [
    { t: 'The most dangerous animal in this room is | the one holding the scissors', why: 'The silence makes the hall look around the room first.' },
    { t: 'After forty years at sea / the captain was still afraid of | fish', why: 'They expect storms or sharks. The gap sets up "fish".' },
    { t: 'I can describe my cooking in one word | smoky', why: 'You promised one word. Let them wait for it.' },
    { t: 'Our robot can do everything except | stop', why: 'One small word carries the whole joke, so it needs space.' },
    { t: 'The treasure was hidden all along in | the school kitchen', why: 'The place is the news. Hold it back for a second.' },
    { t: 'My little cousin counted every star in the sky / and got to | nine', why: 'The hall thinks of a huge number. Then it hears nine.' },
    { t: 'We held a two hour meeting about | why our meetings are too long', why: 'The silence comes just before the funny part.' },
    { t: 'She opened the letter / read it twice / and | laughed', why: 'Would she cry? Would she shout? Let them wonder.' }]);

  /* ---------- medium ---------- */
  add('land', 1, 'Let it land', 'Speech has no full stops. Put one silence where the big idea ends, so it can sink in.', 'Find the first complete thought. The silence goes after its last word.', [
    { t: 'The pond is dying | we can still save it', why: '"The pond is dying" is heavy news. Give people time to feel it.' },
    { t: 'Only one in three of these seeds will grow | that is enough for a forest', why: 'The number is hard to take in at full speed.' },
    { t: 'Nobody in the room was laughing at me | I only thought they were', why: 'The first thought is complete. Let it settle before you turn it around.' },
    { t: 'We lost every match last year | this year we have a plan', why: 'Losing every match needs a moment. Then the plan sounds stronger.' },
    { t: 'The library closes on Friday | after that there is nowhere to sit and read', why: 'The hall needs a second to understand what "closes" means.' },
    { t: 'You are never too young to start | I was six', why: 'Let the idea land, then prove it.' },
    { t: 'This bottle will last for hundreds of years | I will use it for ten minutes', why: 'The silence lets people picture hundreds of years.' },
    { t: 'My grandmother never learned to read | she taught me how to listen', why: 'Rushing past the first part would waste it.' }]);
  add('long', 1, 'How long?', 'The place is right. Choose how long the silence should be.', 'Half a second is a quick breath. One second builds a surprise. Three seconds gives people time to think or remember.', [
    { t: 'We need tents | ropes and a torch', len: .5, why: 'It is a list. A quick breath is enough.' },
    { t: 'And the prize goes to | Meera', len: 1, why: 'One second builds it up. After three, people start to shuffle.' },
    { t: 'Close your eyes and picture your favourite place | now tell me what you can smell', len: 3, why: 'You asked them to imagine something. That takes time.' },
    { t: 'My bag has a book | a pencil and a very old sandwich', len: .5, why: 'Items in a list only need a quick breath between them.' },
    { t: 'Think of a time when you were completely lost | how did it feel', len: 3, why: 'People have to search their memory before they can answer.' },
    { t: 'The box was full of | bees', len: 1, why: 'Long enough to wonder, short enough to stay exciting.' },
    { t: 'We sang | we danced and we ate too much cake', len: .5, why: 'Three quick things in a row. Keep the list moving.' },
    { t: 'What would you do with one extra hour every day | I would learn to juggle', len: 3, why: 'You asked a real question, so let them answer it in their heads.' }]);
  add('meaning', 1, 'Change the meaning', 'Same words, new meaning. Place silences so that:', 'Say it slowly in your head. Which words belong together for this meaning?', [
    { t: 'The robot said Zara is broken', want: 'The robot is the broken one.', must: [1, 3], may: [], why: 'Now Zara is the one talking: "The robot," said Zara, "is broken."' },
    { t: 'No more pudding please', want: 'You want another bowl of pudding.', must: [0], may: [2], why: '"No" now stands alone, and "more pudding, please" is a request.' },
    { t: 'I bought chocolate milk and biscuits', want: 'You bought three things.', must: [2], may: [1, 3], why: 'The gap splits chocolate from milk: chocolate, milk, and biscuits.' },
    { t: 'We need twenty five kilo sacks', want: 'You need 20 sacks. Each one weighs 5 kilos.', must: [2], may: [1], why: 'Twenty, then five kilo sacks. That is 100 kilos in all.' },
    { t: 'We need twenty five kilo sacks', want: 'You need 25 sacks. Each one weighs 1 kilo.', must: [3], may: [1], why: 'Twenty five, then kilo sacks. That is 25 kilos in all.' },
    { t: 'Shall we paint Maya', want: 'Maya is helping you paint.', must: [2], may: [], why: 'The gap turns Maya into the person you are talking to, not the thing you paint.' },
    { t: 'The cat thought Dad was asleep on the sofa', want: 'The cat was the one asleep.', must: [1, 3], may: [5], why: 'Now "thought Dad" is tucked inside: the cat, thought Dad, was asleep.' },
    { t: 'We invited the old teachers and students', want: 'Only the teachers are old.', must: [4], may: [1], why: 'The gap keeps "old" with the teachers and away from the students.' }]);
  add('many', 1, 'Too many stops', 'This speaker stops everywhere. Tap a silence to close it. Keep the two that help.', 'Read the words on each side of a gap. If they belong together, close it.', [
    { t: 'Every morning a heron lands on our roof | and every morning it steals | my newspaper', why: 'One silence ends the first idea. The other sets up the stolen thing.' },
    { t: 'I was not afraid of the stage | I was afraid of | the microphone', why: 'The first lets the idea land. The second builds up the surprise.' },
    { t: 'The shop sells only one thing | and that thing is | odd socks', why: 'Two silences make the hall wait twice for the socks.' },
    { t: 'We planted a hundred seeds | a week later we had | one very proud tomato', why: 'Let the hundred sink in, then hold back the one.' },
    { t: 'I trained for a whole year | and on the big day | it rained', why: 'Each silence closes a step of the story.' },
    { t: 'The map said turn left | the goat said | turn right', why: 'One gap between the two speakers, one before the punchline.' },
    { t: 'My uncle built a boat in his garden | it is beautiful | it does not fit through the gate', why: 'Three short facts. Each one needs to land before the next.' },
    { t: 'You can borrow my bike | you can borrow my ball | you cannot borrow my sandwich', why: 'Three equal parts. The silences keep the beat.' }]);

  /* ---------- hard ---------- */
  add('joke', 2, 'Land the joke', 'One silence, right place and right length. Make the last part funny.', 'Cover the end of the line with your hand. Where does the joke start? How long can you make them wait?', [
    { t: 'My dog ate my homework / and the teacher gave him | a B plus', len: 1, why: 'The joke is the mark, so the silence sits right before it.' },
    { t: 'I asked my phone for the meaning of life / it thought for a while / and then it said | low battery', len: 1, why: 'The hall waits for wisdom. It gets "low battery".' },
    { t: 'My grandmother joined a gym / she goes every day / she says the chairs are | excellent', len: 1, why: 'Stopping after "gym" or "day" gives nothing away. The joke is in the last word.' },
    { t: 'I set six alarms to wake up early / and this morning all six of them | woke my neighbour', len: 1, why: 'They expect "woke me". Hold it, then turn it.' },
    { t: 'Our team has a secret weapon / he is fast he is fearless / and he is | always late', len: 1, why: 'Two good things, a silence, then the bad one.' },
    { t: 'I finally tidied my room / I found two books four spoons / and | my brother', len: 1, why: 'The list sounds normal until the last item.' },
    { t: 'The recipe said stir gently for an hour / after five minutes / I had learned to | order pizza', len: 1, why: 'The silence makes them think you learned to cook.' },
    { t: 'My sister says she is not bossy / she says she has just been | in charge since she was two', len: 1, why: 'Wait before the excuse, because the excuse is the joke.' }]);
  add('three', 2, 'Only three', 'A whole speech and only three silences. Spend them well.', 'Skip the small breaths. Find the moment the speech was written for, and stop there first.', [
    { t: 'Last year our street had forty trees / today / it has thirty one / nobody planned it / nobody even noticed ! I did', key: 'before "I did"', does: 'It builds up the last words', why: 'The speech turns on "I did". Without a silence it slips past.' },
    { t: 'This river gave us water / it gave us fish / it gave us a place to swim / we gave it plastic ! this Sunday / we are giving something back', key: 'after "plastic"', does: 'It lets a hard truth sink in', why: '"We gave it plastic" should sting a little before you go on.' },
    { t: 'I was nine / the stage was huge / my knees were shaking / I opened my mouth / and out came ! nothing', key: 'before "nothing"', does: 'It builds up the last words', why: 'A silence before "nothing" lets the hall hear the nothing.' },
    { t: 'Our library has six thousand books / it has two chairs ! this term / I am asking for one small thing / more chairs', key: 'after "two chairs"', does: 'It lets a hard truth sink in', why: 'Six thousand and two. People need a second to compare them.' },
    { t: 'A turtle does not hurry / it does not worry about the others / it just keeps walking / and do you know what happens ! it gets there', key: 'after "what happens"', does: 'It gives people time to answer in their heads', why: 'You asked a question. Wait for the hall to answer it.' },
    { t: 'My grandfather fixed radios / he never threw one away / he used to say / a broken thing is only ! a puzzle', key: 'before "a puzzle"', does: 'It builds up the last words', why: 'His idea is in the last two words. Hold them back.' },
    { t: 'Every plate of food we throw away / was grown by someone / carried by someone / cooked by someone ! tonight / please finish what is on your plate', key: 'after "cooked by someone"', does: 'It lets a hard truth sink in', why: 'Three people worked for that plate. Let the hall think of them.' },
    { t: 'They said this game was not for girls / we trained before school / we trained after school / and on Saturday ! we won', key: 'before "we won"', does: 'It builds up the last words', why: 'Everything before it was work. The silence makes the win bigger.' }]);
  add('repair', 2, 'Repair the speech', 'Every silence here is in the wrong place. Drag each one to where it belongs.', 'Say the line with no gaps first. Where do the thoughts end? Where does a surprise begin?', [
    { t: 'The lights went out | the music stopped | and somebody shouted | happy birthday', why: 'Two silences end the scary parts. The last one hides the surprise.' },
    { t: 'I looked for my glasses everywhere | I looked for an hour | they were | on my head', why: 'Let the search feel long, then hold back where they were.' },
    { t: 'The bridge is old | the bridge is weak | and four hundred children | cross it every day', why: 'Each fact lands alone, and the last one matters most.' },
    { t: 'We asked for a playground | we got a car park | so we are asking again', why: 'Asked, got, asking again. Three thoughts, two silences.' },
    { t: 'The ice cream van comes at four | the queue starts at three | I start at | two', why: 'The numbers count down, and the silence before "two" wins the joke.' },
    { t: 'I was told to speak up | so I did | now I am told to sit down', why: 'Three short steps. The gaps let people hear how unfair it is.' },
    { t: 'The forest was silent | then a twig snapped | and behind us stood | a very small deer', why: 'The silences build the fear. The deer lets it go.' },
    { t: 'Some people are born brave | I was not | I practised', why: 'Three short thoughts, each stronger with space around it.' }]);

  Y.tasks = T; Y.task = id => T.find(t => t.id === id);
  Y.lines = [
    { t: 'I opened my lunchbox and inside it was | a frog' },
    { t: 'My sister has one superpower | she never loses a sock' },
    { t: 'I looked behind the curtain and there stood | my grandmother' },
    { t: 'I have only one rule about cake | never share the last piece' }];

  /* one playable task: which sentence, where the silences start, and how to judge an answer */
  Y.make = (id, i, seed = 1) => {
    const T0 = Y.task(id), it = T0.items[i % T0.items.length], s = Y.parse(it.t), r = Y.rng(seed * 97 + i * 13 + id.length * 7), q = { id, i: i % T0.items.length, seed, lv: T0.lv, name: T0.name, ask: T0.ask, hint: T0.hint, why: it.why, s, it, gaps: {}, max: 1, kind: 'place' };
    if (id === 'hum') { q.kind = 'hum'; const g = [...s.fair, ...s.good].sort((a, b) => a - b); g.forEach(k => { q.gaps[k] = .8; }); q.um = g[Math.floor(r() * g.length)]; q.answer = [q.um]; }
    else if (id === 'version') { q.kind = 'pick'; const w = bad(s, 1, r); q.opts = Y.shuffle([{ g: [], ok: false }, { g: w, ok: false }, { g: s.good, ok: true }], r); q.answer = s.good; }
    else if (id === 'long') { q.kind = 'long'; q.gaps[s.good[0]] = 0; q.answer = s.good; q.len = it.len; }
    else if (id === 'meaning') { q.want = it.want; q.max = 2; q.answer = it.must; }
    else if (id === 'many') { q.kind = 'close'; q.answer = s.good; [...bad(s, 3, r), ...s.good].forEach(k => { q.gaps[k] = .7; }); }
    else if (id === 'joke') { q.answer = s.good; q.len = it.len; q.needLen = true; }
    else if (id === 'three') { q.max = 3; const f = s.fair.filter(k => Math.abs(k - s.key) > 2), pick = [f[Math.floor(f.length / 2)], f[f.length - 1] > s.key ? f.find(k => k > s.key) : f[0]].filter((k, n, a) => k != null && a.indexOf(k) === n); for (const k of f) if (pick.length < 2 && !pick.includes(k)) pick.push(k); q.answer = [...pick, s.key].sort((a, b) => a - b); q.reasons = Y.shuffle([it.does, ...['It covers a forgotten word', 'It makes the speech longer']], r); q.does = it.does; }
    else if (id === 'repair') { q.answer = s.good; q.max = s.good.length; q.fixed = true; bad(s, s.good.length, r).forEach(k => { q.gaps[k] = .8; }); }
    else q.answer = s.good;
    return q;
  };
  const cut = (s, k) => `"${s.words[k]}" and "${s.words[k + 1]}"`;
  /* judge an answer: { ok, say } where say is one useful sentence */
  Y.judge = (q, a) => {
    const s = q.s, got = Object.keys(a.gaps || {}).map(Number).sort((x, y) => x - y);
    if (q.kind === 'hum') return a.slot === q.um ? { ok: true } : { ok: false, say: 'That gap is truly silent. The hum is in another one.' };
    if (q.kind === 'pick') { const o = q.opts[a.pick]; return o.ok ? { ok: true } : { ok: false, say: o.g.length ? `That silence cuts ${cut(s, o.g[0])} apart.` : 'No silence at all. The best part rushes past.' }; }
    if (q.kind === 'long') return a.len === q.len ? { ok: true } : { ok: false, say: a.len > q.len ? (q.len === .5 ? 'Too long for a quick list. The yaks think you forgot the next word.' : 'Too long. The yaks started to look at each other.') : (q.len === 3 ? 'Too short. They are still thinking about what you asked.' : 'Too short. Nobody had time to wonder.') };
    if (q.kind === 'close') { const lost = q.answer.filter(k => !got.includes(k)), extra = got.filter(k => !q.answer.includes(k)); if (lost.length) return { ok: false, say: `You closed a good one, after "${s.words[lost[0]]}". Tap there to open it again.` }; return extra.length ? { ok: false, say: `One still cuts ${cut(s, extra[0])} apart.` } : { ok: true }; }
    if (!got.length) return { ok: false, say: 'There is no silence yet. Tap a space between two words.' };
    if (q.id === 'meaning') { const no = got.filter(k => !q.answer.includes(k) && !q.it.may.includes(k)), miss = q.answer.filter(k => !got.includes(k)); if (!no.length && !miss.length) return { ok: true }; return { ok: false, say: no.length ? `With a gap after "${s.words[no[0]]}", it does not mean that yet.` : got.length ? 'Half way there. It needs one more silence.' : 'Not yet.' }; }
    if (q.id === 'three') { const no = got.filter(k => !s.good.includes(k) && !s.fair.includes(k)); if (no.length) return { ok: false, say: `One silence cuts ${cut(s, no[0])} apart.` }; if (got.length < 3) return { ok: false, say: `You have ${3 - got.length} more to spend.` }; return got.includes(s.key) ? { ok: true } : { ok: false, say: 'Good breathing places. But the biggest moment still rushes past.' }; }
    if (q.id === 'repair') { const right = got.filter(k => q.answer.includes(k)).length; if (right === q.answer.length) return { ok: true }; const no = got.find(k => !q.answer.includes(k)); return { ok: false, say: `${right} of ${q.answer.length} in place. Look at the gap after "${s.words[no]}".` }; }
    const k = got[0];
    if (!s.good.includes(k)) { if (s.fair.includes(k)) return { ok: false, say: 'A natural breath, but the important words come later.' }; return { ok: false, say: k > s.good[0] ? 'Too late. The important words have already started.' : `That cuts ${cut(s, k)} apart.` }; }
    if (q.needLen && a.len !== q.len) return { ok: false, say: a.len > q.len ? 'Right place, but too long. The joke goes cold.' : 'Right place, but too short. Let them guess first.' };
    return { ok: true };
  };
  /* the answer in words, for the learner and the teacher page */
  Y.answer = q => q.kind === 'hum' ? `The hum is after "${q.s.words[q.um]}".` : q.kind === 'long' ? `${Y.sec(q.len)[0].toUpperCase() + Y.sec(q.len).slice(1)}.` : Y.marked(q.s.words, q.answer) + (q.needLen ? ' (one second)' : '');
  Y.ORDER = ['surprise', 'hum', 'version', 'land', 'long', 'meaning', 'many', 'joke', 'three', 'repair'];
  if (typeof module !== 'undefined') module.exports = Y;
})(typeof window !== 'undefined' ? window : globalThis);
