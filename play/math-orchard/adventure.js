'use strict';

// Saved boards contain the actual shuffled pieces, so resuming a half-played
// level does not depend on a particular version of the random generator.
const Adventure = (() => {
  const games = {
    pond:['Pond Hop','Skip counting','Hop in order!'],
    pairs:['Fruit Pairs','Match number facts','Find the matching answer!'],
    hive:['Honey Hunt','Spot multiples','Help the bee fill its hive!'],
    train:['Number Train','Build equations','Load the train!'],
    garden:['Flower Fields','Plant equal rows','Grow a flower patch!'],
    cafe:['Cookie Café','Share equally','A fair share for everyone!'],
    shop:['Farm Shop','Solve money puzzles','Count out your coins!'],
    baskets:['Fruit Baskets','Quick practice','Count the fruit!']
  };
  const tables=[2,5,10,3,4,8,6,9,7,11,12];
  const tricks=[
    'Double a number to multiply by 2.',
    'Count in fives. The totals end in 5 or 0.',
    'Ten groups of a whole number give a total ending in 0.',
    'Double the number, then add one more copy.',
    'Double the number twice.',
    'Double three times. Each double gives twice as much.',
    'Make three groups, then double the total.',
    'Make ten groups and take one group away.',
    'Make five groups, then add two more groups.',
    'Add one more group to ten groups.',
    'Add two more groups to ten groups.'
  ];
  const routes=[
    ['pond','garden','pairs'],['hive','pond','shop'],['garden','pairs','train'],
    ['pond','train','cafe'],['garden','hive','pairs'],['pond','garden','train'],
    ['hive','pairs','shop'],['garden','train','pairs'],['pond','shop','hive'],
    ['pairs','hive','train'],['garden','pond','pairs']
  ];
  const lessons=tables.map((n,i)=>({
    title:`The ${n} times table`, games:routes[i], tip:tricks[i], table:n,
    sample:`3 × ${n} = ${3*n}   ·   ${3*n} ÷ ${n} = 3`
  }));
  lessons.push(
    {title:'Turn facts around',games:['train','garden','pairs'],tip:'Use the same three numbers. A product divided by one factor gives the other.',sample:'6 × 4 = 24   ·   24 ÷ 6 = 4'},
    {title:'Fair shares',games:['cafe','pairs','shop'],tip:'Split a total equally. Multiply to check that every group gets the same amount.',sample:'20 ÷ 5 = 4   ·   5 × 4 = 20'},
    {title:'Leftovers',games:['hive','cafe','shop'],tip:'Share as much as you can. A remainder is smaller than the number you divide by.',sample:'17 ÷ 5 = 3 with 2 left'},
    {title:'Bigger numbers',games:['train','pairs','shop'],tip:'Split the bigger number into tens and ones. Multiply each part and add them.',sample:'13 × 4 = 40 + 12 = 52'},
    {title:'Harvest challenge',games:['garden','train','shop'],tip:'Look for equal groups. Multiply to get the total or divide to find a share.',sample:'12 × 8 = 96   ·   96 ÷ 8 = 12'}
  );

  const levels=8;
  const series=[2,5,3,4,6,8,9,12];
  const range=n=>Array.from({length:n},(_,i)=>i);
  const random=(min,max)=>min+Math.floor(Math.random()*(max-min+1));
  function shuffle(a) {
    const b=a.slice();
    for(let i=b.length-1;i>0;i--){
      const j=random(0,i);
      [b[i],b[j]]=[b[j],b[i]];
    }
    return b;
  }
  function locate(key) {
    const [code,index]=key.split('.');
    const level=Number(index);
    const lesson=code.startsWith('L')?Number(code.slice(1)):-1;
    const id=lesson<0?code:lessons[lesson].games[level];
    return {id,level,lesson};
  }
  function create(key,replay=0) {
    const {id,level,lesson}=locate(key);
    const guided=lesson>=0;
    const step=guided?Math.min(7,Math.floor(lesson*.5)+level):level;
    const table=lessons[lesson]?.table;
    const t=table || (guided || replay ? random(2,Math.min(step+5,12)) : series[step]);
    const b={id,key,level,lesson,replay,step,t,help:0,misses:0,done:false,msg:''};
    const big=lesson===14;
    const factor=random(2,Math.min(12,4+step));
    const divide=lesson===11 || lesson===12 || lesson===15 && level===1 ||
      (lesson!==14 && (guided?level===2:step%2===1));
    switch(id) {
      case 'pond': {
        const len=Math.min(10,4+step), back=step>=4 && step%2===0;
        const start=back?t*len:(step>=3?random(0,12-len):0)*t;
        const line=range(len+1).map(i=>start+(back?-1:1)*i*t);
        const extra=shuffle(range(12*t+1).filter(n=>!line.includes(n))).slice(0,12-line.length);
        Object.assign(b,{line,pads:[start,...shuffle([...line.slice(1),...extra])],at:0,back});
        break;
      }
      case 'pairs': {
        const size=3+Math.min(2,Math.floor(step/3));
        // Mixed facts can have the same value (e.g. 2 × 3 and 18 ÷ 3).
        // Keep the answer tiles distinct, even in the inverse-facts lesson.
        const pool=shuffle(range(big?10:Math.min(12,5+step))).map(n=>big?n+11:n+1);
        const cards=[];
        for(let i=0;i<size;i++){
          const div=lesson===11?i%2===1:divide;
          const n=pool.find(k=>!cards.some(card=>card.value===(div?k:k*t)));
          const a=div?n*t:n;
          cards.push({expr:`${a} ${div?'÷':'×'} ${t}`,value:div?n:n*t});
        }
        const order=shuffle(range(size));
        if(order.every((v,i)=>v===i)) order.push(order.shift());
        Object.assign(b,{cards,order,found:[],pick:-1});
        break;
      }
      case 'hive': {
        const leftover=lesson===13;
        const good=range(12).map(i=>t*(i+1)), bad=range(t*12).filter(n=>n>1 && n%t);
        const size=random(4,6);
        const cells=shuffle([...shuffle(good).slice(0,size),...shuffle(bad).slice(0,10-size)]);
        Object.assign(b,{cells,found:[],leftover});
        break;
      }
      case 'train': {
        const a=big?random(13,24):factor;
        const digits=divide?[a*t,t,a]:[a,t,a*t];
        const fixed=step<2?[0,1]:step<5 || big || table?[1]:[];
        const slots=digits.map((_,i)=>fixed.includes(i)?-2:-1);
        const cargo=digits.filter((_,i)=>slots[i]===-1);
        const options=shuffle(range(Math.max(...digits)+3).filter(v=>v && !digits.includes(v)));
        const cars=shuffle([...cargo,...options.slice(0,step<2?2:3)]);
        Object.assign(b,{digits,cars,slots,fixed,div:divide,focus:slots.indexOf(-1)});
        break;
      }
      case 'garden': {
        const rows=lesson===15?random(7,11):factor, cols=t;
        const h=Math.min(12,Math.max(5,rows+random(1,3)));
        const w=Math.min(12,Math.max(5,cols+random(1,3)));
        Object.assign(b,{rows,cols,w,h,down:0,across:0,div:divide});
        break;
      }
      case 'cafe': {
        const guests=table || random(2,Math.min(5,step+2));
        const share=random(2,Math.min(9,3+step));
        const left=lesson===13 || (!guided && step>=4)?random(1,guests-1):0;
        Object.assign(b,{guests,total:guests*share+left,plates:range(guests).map(()=>0),history:[]});
        break;
      }
      case 'shop': {
        const kind=lesson===13 || !guided && (step===4 || step===7)?'change':divide?'unit':'total';
        const cost=big?random(12,24):kind==='unit'?factor:t;
        const qty=big?random(3,5):kind==='unit'?t:factor;
        const price=qty*cost, cash=price+random(1,cost-1);
        const target=kind==='change'?cash-price:kind==='unit'?cost:price;
        Object.assign(b,{cost,qty,kind,price,cash,target,fruit:random(0,5),paid:[]});
        break;
      }
      default: throw Error('Unknown game');
    }
    return b;
  }

  function goal(b) {
    switch(b.id){
      case 'pond': return `Hop ${b.back?'back':'forward'} by ${b.t}s to ${b.line.at(-1)}.`;
      case 'pairs': return 'Match each fact to its answer.';
      case 'hive': return b.leftover?`Pick numbers that leave a remainder when divided by ${b.t}.`:
        b.step>=3?`Find numbers that divide exactly by ${b.t}.`:`Find every multiple of ${b.t}.`;
      case 'train': return 'Make the train equation true.';
      case 'garden': return b.div ? `Plant ${b.rows*b.cols} flowers in ${b.rows} equal rows.`:
        `Plant ${b.rows} rows of ${b.cols} flowers.`;
      case 'cafe': return `Share ${b.total} cookies fairly among ${b.guests} friends.`;
      case 'shop': {
        const noun=['apples','pears','oranges','strawberries','plums','peaches'][b.fruit];
        if(b.kind==='change') return `Bags cost ${b.cost} coins each. Spend as much of ${b.cash} as you can. Show what’s left.`;
        if(b.kind==='unit') return `${b.qty} ${noun} cost ${b.price} coins. Pay for just one.`;
        return `Buy ${b.qty} ${noun} for ${b.cost} coins each.`;
      }
    }
  }
  function remaining(b) {
    return b.total-b.plates.reduce((a,c)=>a+c,0);
  }
  const sum=coins=>coins.reduce((a,c)=>a+c,0);
  const targets=b=>b.cells.filter(n=>b.leftover ? n%b.t!==0 : n%b.t===0);
  const trainValue=(b,i)=>b.slots[i]===-2?b.digits[i]:b.cars[b.slots[i]];
  function trainOK(b) {
    const [a,c,d]=range(3).map(i=>trainValue(b,i));
    return b.div ? a/c===d : a*c===d;
  }
  const suggested=b=>b.cards.findIndex((v,i)=>!b.found.includes(i));
  function hint(b,full=false) {
    switch(b.id) {
      case 'pond': return full?`${b.line[b.at]} ${b.back?'−':'+'} ${b.t} = ${b.line[b.at+1]}. Hop there!`:
        `Start at ${b.line[b.at]}. ${b.back?'Take away':'Add'} ${b.t} for the next hop.`;
      case 'pairs': {
        const card=b.cards[b.pick<0?suggested(b):b.pick];
        return full?`${card.expr} = ${card.value}. Pair these two cards.`:
          b.pick<0?'Tap a fruit card, then its number.':'Count equal groups or use the opposite operation.';
      }
      case 'hive': {
        const n=targets(b).find(n=>!b.found.includes(n));
        return full?`Pick ${n}. ${n} ÷ ${b.t} is ${Math.floor(n/b.t)}${n%b.t?' with '+n%b.t+' left':' exactly'}.`:
          `Count by ${b.t}s. ${b.leftover?'Pick the numbers you skip.':'Collect the numbers you say.'}`;
      }
      case 'train': return full?`Try ${b.digits[0]} ${b.div?'÷':'×'} ${b.digits[1]} = ${b.digits[2]}.`:
        b.div?'The biggest number goes first. Tap a wagon to unload it.':'Put the product after the equals sign. Tap a wagon to unload it.';
      case 'garden': return full?`Tap row ${b.rows}, column ${b.cols}. ${b.rows} × ${b.cols} = ${b.rows*b.cols}.`:
        'Start at the top left. Count rows down, then flowers across.';
      case 'cafe': {
        const n=Math.floor(b.total/b.guests);
        return full?`Give each friend ${n}. ${b.guests} × ${n} = ${n*b.guests}, with ${b.total%b.guests} left.`:
          'Give one to each friend, then repeat while everyone can get one.';
      }
      case 'shop': {
        if(b.kind==='change') return full?`${b.qty} bags cost ${b.price}. ${b.cash} − ${b.price} = ${b.target}.`:'Count full bags first. Pay only the coins left over.';
        if(b.kind==='unit') return full?`${b.price} ÷ ${b.qty} = ${b.cost} coins for one.`:'Divide the price by the number of fruits.';
        return full?`${b.qty} × ${b.cost} = ${b.target} coins.`:'Add the price once for each piece of fruit.';
      }
    }
  }

  function act(b,action,n) {
    if(b.done) return;
    const win=message=>{b.done=true;b.msg=message};
    const retry=message=>{b.misses++;b.msg=message};
    b.msg='';
    switch(b.id) {
      case 'pond':
        if (n!==b.line[b.at+1]) return retry(hint(b));
        if (++b.at===b.line.length-1) win(`${b.at} hops of ${b.t} cover ${b.at*b.t}!`);
        break;
      case 'pairs':
        if(action==='pick') b.pick=b.pick===n?-1:n;
        else if(b.pick<0) b.msg='Choose a fruit card first.';
        else if(n!==b.pick) retry(`Try ${b.cards[b.pick].expr} again. Find its value.`);
        else {
          b.found.push(n); b.pick=-1;
          if(b.found.length===b.cards.length) win('Every pair matches!');
        }
        break;
      case 'hive':
        if(!targets(b).includes(n)) return retry(b.leftover?`${n} divides evenly by ${b.t}.`:`${n} leaves ${n%b.t} over. Keep looking!`);
        if(!b.found.includes(n)) b.found.push(n);
        if(b.found.length===targets(b).length) win('You found every drop of honey!');
        break;
      case 'train':
        if(action==='seat') {
          b.slots[n]=-1; b.focus=n;
        } else if(action==='load') {
          b.slots[b.focus]=n; b.focus=b.slots.indexOf(-1);
        } else if(action==='reset') {
          b.slots=b.slots.map(v=>v===-2?-2:-1); b.focus=b.slots.indexOf(-1);
        }
        if(!b.slots.includes(-1)) {
          if(trainOK(b)) win('All aboard! The equation is true.');
          else retry('Tap a wagon to change its number.');
        }
        break;
      case 'garden':
        if(action==='rows' || action==='cols') {
          b.down=Math.min(b.h,Math.max(1,b.down+(action==='rows'?n:0)));
          b.across=Math.min(b.w,Math.max(1,b.across+(action==='cols'?n:0)));
        } else if(action==='plant') {
          b.down=Math.floor(n/b.w)+1; b.across=n%b.w+1;
        } else if(action==='check') {
          if(b.down===b.rows && b.across===b.cols) win(`${b.rows} × ${b.cols} = ${b.rows*b.cols} flowers!`);
          else if(b.down!==b.rows) retry(`You need ${b.rows} rows down.`);
          else retry(`Good rows! Try ${b.across>b.cols?'fewer':'more'} flowers in each.`);
        }
        break;
      case 'cafe':
        if(action==='give' && remaining(b)>0) {
          b.plates[n]++; b.history.push(n);
        } else if(action==='each' && remaining(b)>=b.guests) {
          b.plates=b.plates.map(p=>p+1); b.history.push(-1);
        } else if(action==='undo' && b.history.length) {
          const who=b.history.pop();
          if(who<0) b.plates=b.plates.map(p=>p-1);
          else b.plates[who]--;
        } else if(action==='reset') {
          b.plates.fill(0); b.history=[];
        } else if(action==='check') {
          if(!b.plates.every(p=>p===b.plates[0])) retry('Unequal shares. Undo a move or start again.');
          else if(remaining(b)>=b.guests) retry('Everyone can still have one more!');
          else win(`${b.plates[0]} each, with ${remaining(b)} left over!`);
        }
        break;
      case 'shop':
        if(action==='coin' && sum(b.paid)<200) b.paid.push(n);
        if(action==='undo') b.paid.pop();
        if(action==='reset') b.paid=[];
        if(action==='check') {
          const paid=sum(b.paid);
          if(paid===b.target) win(`Exactly ${paid} ${paid===1?'coin':'coins'}!`);
          else retry(paid>b.target?'Too much. Undo a coin and try again.':'A little short. Add more coins.');
        }
        break;
    }
  }
  const keyFor=(i,j)=>`L${i}.${j}`;
  const progress=(a,i)=>range(3).filter(j=>a.completed[keyFor(i,j)]).length;
  const firstOpen=(a,i)=>range(3).find(j=>!a.completed[keyFor(i,j)]);
  const nextLesson=a=>lessons.findIndex((_,i)=>progress(a,i)<3);
  function complete(s,b) {
    const a=s.arc;
    if(!b.done || a.completed[b.key]) return;
    a.completed[b.key]=true;
    s.stars++;
    b.fresh=true;
    const finished=b.lesson>=0 ? progress(a,b.lesson)===3 :
      Object.keys(a.completed).filter(k=>!k.startsWith('L')).length%3===0;
    if(finished && ++s.rounds<10) b.friend=s.rounds;
  }
  return {games,lessons,levels,create,act,goal,hint,targets,remaining,sum,trainValue,locate,keyFor,progress,firstOpen,nextLesson,complete};
})();
if(typeof module!=='undefined') module.exports=Adventure;
