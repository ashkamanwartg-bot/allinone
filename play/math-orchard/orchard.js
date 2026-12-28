'use strict';

// A fact is g equal baskets, n items in each. A table number fixes n for
// multiplication and the divisor g for division.
const Orchard = (() => {
  const foods = ['apples', 'pears', 'oranges', 'strawberries', 'plums', 'peaches'];
  const singular = ['apple', 'pear', 'orange', 'strawberry', 'plum', 'peach'];
  const modes = {mul:'Multiply', div:'Divide', mix:'Mixed'};
  const friends = ['Pip’s bluebird', 'Bumblebee', 'Bunny', 'Squirrel', 'Ladybird', 'Frog', 'Bear', 'Owl', 'Chick', 'Panda'];
  const levels = ['Starter', 'Growing', 'Challenge'];
  const kinds = ['count','build','story','gap','recall'];
  const first = {
    mul: [[3,4],[3,2],[4,5],[2,4],[3,5]],
    div: [[3,4],[2,3],[5,4],[4,2],[5,3]],
    mix: [[4,2],[4,3],[3,5],[2,5],[3,4]]
  };

  function initial() {
    return {sound:true, motion:true, read:false, mode:'mul', table:0, level:-1, friend:0,
      stars:0, rounds:0, games:{}, stats:{}};
  }

  function key(s) { return [s.mode, s.table, s.level].join('/'); }
  function stats(s) {
    return s.stats[key(s)] ??= {rounds:0, level:0, review:[]};
  }
  function difficulty(s) { return s.level < 0 ? stats(s).level : s.level; }

  function shuffled(items) {
    const a = items.slice();
    for(let i=a.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [a[i],a[j]]=[a[j],a[i]];
    }
    return a;
  }
  const fact = q => [q.op,q.g,q.n].join('/');
  function answer({g,n,op,kind}) {
    if(kind === 'gap') return op === 'mul' ? n : g;
    return op === 'mul' ? g*n : n;
  }
  function options(q) {
    const a=answer(q);
    const product=q.op==='mul' && q.kind!=='gap';
    const steps=product ? [q.n, q.g, 1, 2, 3] : [1,2,3,4];
    const choices=[...new Set(shuffled(steps.flatMap(d=>[a-d, a+d]))
      .filter(v=>v>0 && v <= (product ? 144 : 12)))];
    return shuffled([a,...choices.slice(0,3)]);
  }
  function question(g,n,op,i,fruit) {
    const q={g,n,op,kind:kinds[i],fruit};
    q.choices = options(q);
    return q;
  }
  function round(s) {
    const log=stats(s), level=difficulty(s), questions=[];
    const preset=log.rounds===0 && !s.table && level===0;
    const fruit=shuffled([0,1,2,3,4,5]);
    const high=[5,10,12][level];
    const mode=s.mode;
    for (let i=0; i<5; i++) {
      const op=mode==='mix' ? (i+log.rounds)%2 ? 'div' : 'mul' : mode;
      let pair;
      if (preset) {
        pair=first[mode][i];
      } else {
        const limit = i===1 ? 4 : high; // keep the hands-on task short
        const pool=[];
        for (let g=1;g<=12;g++) for (let n=1;n<=12;n++) {
          const target=op==='mul'?n:g, other=op==='mul'?g:n;
          if (s.table ? target!==s.table : target<2 || target>high || target>limit) continue;
          if (other>limit || (other===1 && !s.table)) continue;
          if (i!==1 && !s.table && level>0 && Math.max(g,n)<(level===1 ? 6 : 8)) continue;
          pool.push([g,n]);
        }
        const unused=([g,n])=>!questions.some(q=>q.g===g && q.n===n && q.op===op);
        const retry=log.review.map(v=>v.split('/')).filter(([m])=>m===op)
          .map(([,g,n])=>[Number(g),Number(n)]).find(unused);
        const candidates=shuffled(pool);
        pair=retry && (i===0 || i===3) ? retry : candidates.find(unused) || candidates[0];
      }
      const q=question(...pair,op,i,preset?i:fruit[i]);
      if (q.kind==='story') q.story=log.rounds%3;
      if (preset && i===0 && mode==='mul') q.choices=[8,10,12,16];
      questions.push(q);
    }
    return {questions, solved:0, clean:0, index:0, turn:turn(), done:false};
  }
  function turn() {
    return {placed:[], counted:[], tried:[], help:0, typed:'', assisted:false, feedback:''};
  }
  function game(s) { return s.games[key(s)] ??= round(s); }
  function solve(s) {
    const r=game(s), q=r.questions[r.index], log=stats(s);
    if (r.solved>r.index) return;
    const id=fact(q);
    log.review=log.review.filter(v=>v!==id);
    if (r.turn.assisted) log.review.push(id);
    else r.clean++;
    r.solved++;
    s.stars++;
    if (r.solved===5) {
      log.rounds++;
      s.rounds++;
      r.reward=s.rounds<friends.length ? s.rounds : 0;
      if (s.level===-1) {
        if (r.clean>=4) log.level=Math.min(2,log.level+1);
        if (r.clean<=1) log.level=Math.max(0,log.level-1);
      }
    }
  }
  function next(s) {
    const r=game(s);
    if (r.done) s.games[key(s)]=round(s);
    else if (r.solved>r.index) {
      if (r.solved===5) r.done=true;
      else { r.index++; r.turn=turn(); }
    }
  }
  function count(q,n) { return `${n} ${n===1?singular[q.fruit]:foods[q.fruit]}`; }
  function baskets(n) { return n===1 ? '1 basket' : `${n} baskets`; }
  function packed(q,t) {
    return Array.from({length:q.g},(_,i)=>t.placed.filter(v=>v===i).length);
  }
  function full(q,t) { return packed(q,t).every(n=>n===q.n); }
  function title(q,building) {
    const {g,n,fruit,op,kind}=q, mul=op==='mul';
    if(building) return mul ? `Put ${count(q,n)} in each basket.` : `Share ${count(q,g*n)} equally.`;
    if(kind==='gap') return mul ? `${count(q,g*n)} in ${baskets(g)}. How many in each?` :
      `${count(q,g*n)}, ${n} in each basket. How many baskets?`;
    if(kind==='recall') return 'Can you solve this one?';
    if(kind==='story') {
      if(g===1) return `Pip puts ${count(q,n)} in one basket. How many are in it?`;
      if(q.story===1) return mul ? `${g} friends each pick ${count(q,n)}. How many do they pick together?` :
        `${g} friends share ${count(q,g*n)} fairly. How many does each friend get?`;
      if(q.story===2) return mul ? `Each pie needs ${count(q,n)}. How many ${foods[fruit]} for ${g} pies?` :
        `Pip uses ${count(q,g*n)} to make ${g} equal pies. How many ${foods[fruit]} per pie?`;
      return mul ? `Pip packs ${count(q,n)} in each of ${baskets(g)}. How many ${foods[fruit]} in all?` :
        `Pip shares ${count(q,g*n)} equally between ${baskets(g)}. How many in each?`;
    }
    return mul ? `How many ${foods[fruit]} in all?` : `How many ${foods[fruit]} in each basket?`;
  }
  function explain({g,n,op,kind}) {
    const product = g*n;
    if (op==='div' && kind==='gap') return `${baskets(g)} × ${n} each = ${product} in all.`;
    if (op==='mul' && kind!=='gap') return `${g} ${g===1?'group':'groups'} of ${n} ${g===1?'makes':'make'} ${product}.`;
    return `${product} ÷ ${g} gives ${n} in each basket.`;
  }
  function equation(q,blank) {
    const {g,n,op,kind}=q, gap=kind==='gap';
    return [op==='mul'?g:g*n, op==='mul'?'×':'÷',gap?blank:op==='mul'?n:g, '=', gap?(op==='mul'?g*n:n):blank];
  }
  return {initial, modes, levels, friends, foods, key, stats, game, difficulty, next, solve, answer,
    packed, full, count, baskets, title, explain, equation, fact};
})();
if(typeof module!=='undefined') module.exports=Orchard;
