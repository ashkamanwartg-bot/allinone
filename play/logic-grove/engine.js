const seq=n=>Array.from({length:n},(_,i)=>i), flat=s=>s.replace(/\s/g,''), sum=a=>a.reduce((x,y)=>x+y,0);
const edge=(a,b)=>a<b?a+'-'+b:b+'-'+a;
const xy=(i,n)=>[i%n,Math.floor(i/n)];
function paths(str,n){
  return (str.replace(/ (?=[udlr])/g,'').match(/\d+[udlr]+/g)||[]).map(t=>{
    let i=parseInt(t); return [i,...[...t.replace(/\d+/,'')].map(l=>i+=({u:-n,d:n,r:1,l:-1})[l])];
  });
}
function segments(paths){
  return paths.flatMap(path=>path.slice(1).map((v,i)=>edge(path[i],v)));
}
const nums=s=>s.split('-').map(Number), unique=a=>[...new Set(a)];
function decode(p){
 const {kind:k,rows,route,given:g,fixed:f}=p;
 if(k==='story'){p.target=p.answers;p.start=p.answers.map(()=>'.'); return p;}
 const n=p.n=rows?rows.split(' ')[0].length:p.n, h=p.h=rows?rows.split(' ').length:n;
 const ids=p.ids=seq(n*h), s=rows?flat(rows):'.'.repeat(n*h);
 const R=p.R=seq(h).map(y=>seq(n).map(x=>y*n+x)), C=p.C=seq(n).map(x=>R.map(row=>row[x]));
 p.around=(i,diag=false)=>ids.filter(j=>i!==j&&Math.abs(i%n-j%n)<=1&&Math.abs((i/n|0)-(j/n|0))<=1&&(diag||i%n===j%n||(i/n|0)===(j/n|0)));
 p.zones=flat(p.zones||'');
 p.tiles=flat(p.tiles||'');
 p.wall=ids.filter(i=>s[i]==='#');
 p.data=s;
 p.lines=!!route||!!p.pairs||!!p.tiles;
 if(p.lines){
   p.target={};p.start={};
   let pairs=p.pairs||(k==='bridge'?route:'');
   if(pairs) for(let e of pairs.split(' ')){
     let [ab,w]=e.split(':');p.target[edge(...nums(ab))]=+w||1;
   }else if(p.tiles){
     for(let i of ids){let j=p.tiles.indexOf(p.tiles[i]); if(i!==j)p.target[edge(i,j)]=1;}
   }else{
     p.paths=paths(route,n);
     for(let e of segments(p.paths))p.target[e]=1;
   }
   p.nodes=unique(Object.keys(p.target).flatMap(nums));
   if(k==='loop')p.wall=ids.filter(i=>!p.nodes.includes(i));
   if(k==='trail')p.wall=p.rocks;
   if(k==='count')p.wall=p.counts;
   if(k==='domino'||Array.isArray(f)){
     let fixed=k==='domino'?g:f;
     for(let e of Object.keys(p.target))if(nums(e).some(i=>fixed.includes(i)))p.start[e]=1;
   }else if(f)for(let e of segments(paths(f,n)))p.start[e]=1;
 }else{
   p.target=[...s];p.start=[...((typeof g==='string'&&g)?flat(g):'.'.repeat(s.length))];
   if(['orbit','rays','light'].includes(k))p.start=[...s.replace(/[x|\-]/g,'.')];
   if(k==='mines')p.target=p.target.map((v,i)=>v==='.'?p.start[i]:v);
   if(k==='fleet')p.target=p.target.map((v,i)=>p.start[i]==='.'?v:p.start[i]);
   p.wall.forEach(i=>p.start[i]='#');
   p.locked=ids.filter(i=>p.start[i]!=='.');
 }
 return p;
}
levels.forEach(decode);

const kinds=(k,s)=>s.split(' ').includes(k);
const count=(a,f)=>a.filter(f).length;
const neighbors=(state,i)=>Object.keys(state).map(nums).filter(pair=>pair.includes(i)).map(pair=>pair.find(v=>v!==i));
const degree=(state,i)=>sum(neighbors(state,i).map(j=>state[edge(i,j)]));
const same=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);
const ends=a=>[a[0],a.at(-1)];
const number=v=>parseInt(v,36);
const isSeq=p=>kinds(p.kind,'snake diagonal arrow');
const printVal=(p,v)=>isSeq(p)&&v!=='.'?String(number(v)):v;
function walk(i,next){
 let seen=new Set([i]); for(let j of seen)for(let k of next(j))seen.add(k);
 return [...seen];
}
function straight(p,i,j){
 let [x,y]=xy(i,p.n),[a,b]=xy(j,p.n);
 if(i===j||x!==a&&y!==b)return [];
 let step=Math.sign(j-i)*(y===b?1:p.n);
 return seq((j-i)/step+1).map(k=>i+k*step);
}
function visible(line){
 let top=0;return count(line,v=>{if(+v>top){top=+v;return true;}return false});
}
function group(p,i,s=p.data){return p.ids.filter(j=>s[i]===s[j])}
function clue(p,i){
 let {kind:k,around,data:s,n}=p;
 if(k==='mosaic')return count([i,...around(i,true)],j=>s[j]==='x');
 if(k==='count')return count(around(i,true),j=>p.nodes.includes(j));
 if(k==='rect')return group(p,i).length;
 if(k==='cage')return sum(group(p,i,p.zones).map(j=>+s[j]));
 if(k==='quad')return [i,i+1,i+n,i+n+1].map(j=>s[j]).sort().join('');
 if(k==='bridge')return degree(p.target,i);
}
function bands(p,s=p.data){
 let {kind:k,R,C}=p, list=line=>line.map(i=>s[i]), first=a=>a.find(v=>v!=='.');
 if(k==='abc'||k==='tower'){
   const get=l=>k==='abc'?first(list(l)):visible(list(l));
   return [C.map(get),R.map(get),C.map(l=>get(l.slice().reverse())),R.map(l=>get(l.slice().reverse()))];
 }
 if(k==='pic'){
  const runs=l=>(list(l).join('').match(/x+/g)||['']).map(v=>v.length).join(' ');
  return [C.map(runs),R.map(runs)];
 }
 if(kinds(k,'orbit fleet rail trail')){
  const get=l=>count(l,i=>p.lines?(s===p.data?p.nodes.includes(i):degree(s,i)>0):s[i]==='x'||'^<>vo+'.includes(s[i]));
  return [C.map(get),R.map(get)];
 }
 return [];
}
function angle(p,i,s=p.data){
 let j=s.indexOf((number(s[i])+1).toString(36));
 if(j<0)return '';
 let [x,y]=xy(i,p.n),[a,b]=xy(j,p.n);
 if(x!==a&&y!==b&&Math.abs(y-b)!==Math.abs(x-a))return '?';
 return '↖↑↗←·→↙↓↘'[4+Math.sign(a-x)+3*Math.sign(b-y)];
}
function signs(p){
 return p.signs==='all'?p.ids.flatMap(i=>p.around(i).filter(j=>j>i).map(j=>[i,j])):
   p.signs.split(' ').map(t=>[parseInt(t),parseInt(t)+(t.endsWith('r')?1:p.n)]);
}
function illuminate(p,s,i){
 let out=[];
 for(let d of [-1,1,-p.n,p.n]){
   for(let j=i+d;p.around(j-d).includes(j)&&p.start[j]==='.';j+=d)out.push(j);
 }
 return out;
}
function lineCheck(p,s){
 const {kind:k,ids,n,wall,data:board,nodes,paths:a}=p, adj=i=>neighbors(s,i);
 let used=ids.filter(i=>adj(i).length), seen=new Set();
 if(!used.length||Object.keys(p.start).some(e=>s[e]!==1))return false;
 for(let e in s){
   let [i,j]=nums(e);
   if(!ids.includes(i)||!ids.includes(j)||wall.includes(i)||wall.includes(j))return false;
   if(k==='pair'||k==='bridge'){
     let l=straight(p,i,j);
     if(!l.length||!nodes.includes(i)||!nodes.includes(j)||s[e]>2)return false;
     for(let v of l.slice(1,-1)){if(seen.has(v)||nodes.includes(v))return false;seen.add(v)}
   }else if(!p.around(i).includes(j))return false;
 }
 if(k==='bridge')return nodes.every(i=>degree(s,i)===clue(p,i))&&walk(nodes[0],adj).length===nodes.length;
 if(k==='pair')return nodes.every(i=>adj(i).length===1&&board[adj(i)[0]]!==board[i]);
 if(k==='domino'){
   let keys=Object.keys(s).map(e=>nums(e).map(i=>board[i]).sort().join(''));
   return ids.every(i=>adj(i).length===1)&&unique(keys).length===28;
 }
 if(k==='match'){
   for(let path of a){
     let [i,j]=ends(path), cells=walk(i,adj);
     if(!cells.includes(j)||cells.some(v=>adj(v).length!==((v===i||v===j)?1:2)||seen.has(v)))return false;
     cells.forEach(v=>seen.add(v));
   }
   return used.length===seen.size;
 }
 let open=k==='rail'||k==='trail', tips=open?ends(a[0]):[];
 if(open&&(!tips.every(i=>used.includes(i))||!same(bands(p).flat(),bands(p,s).flat())))return false;
 if(kinds(k,'loop dots cross')&&used.length!==nodes.length)return false;
 if(used.some(i=>adj(i).length!==(tips.includes(i)?1:2)&&!(k==='cross'&&adj(i).length===4)))return false;
 if(k==='cross'){
   if(p.fixed.some(i=>adj(i).length!==neighbors(p.target,i).length))return false;
   let i=0,j=adj(0)[0];
   while(!seen.has(edge(i,j))){
     seen.add(edge(i,j));
     let options=adj(j);
     [i,j]=[j,options.length===4?2*j-i:options.find(v=>v!==i)];
   }
   return seen.size===Object.keys(s).length;
 }
 if(walk(used[0],adj).length!==used.length)return false;
 if(k==='count')return wall.every(i=>count(p.around(i,true),j=>used.includes(j))===clue(p,i));
 if(k==='pearl'){
   const turn=i=>sum(adj(i))!==2*i;
   return p.white.every(i=>used.includes(i)&&!turn(i)&&adj(i).some(turn))&&p.black.every(i=>used.includes(i)&&turn(i)&&!adj(i).some(turn));
 }
 return true;
}
function rotatedShapes(p,cells){
 let points=cells.map(i=>xy(i,p.n));
 return seq(4).map(()=>{
   points=points.map(([x,y])=>[-y,x]);
   const X=Math.min(...points.map(a=>a[0])),Y=Math.min(...points.map(a=>a[1]));
   return points.map(([x,y])=>[x-X,y-Y].join(',')).sort().join(' ');
 });
}
function squareCheck(p,s){
 const {kind:k,n,h,ids,data:t,around,locked,R,C,wall}=p;
 if(k==='story')return same(p.target,s);
 if(locked.some(i=>p.start[i]!==s[i]))return false;
 const all=[...R,...C], full=!s.includes('.'), sameBands=()=>same(bands(p).flat(),bands(p,s).flat());
 const noRepeat=l=>unique(l.map(i=>s[i])).length===l.length;
 const X=i=>s[i]==='x';
 const marked=i=>X(i)||'o^v<>+'.includes(s[i]);
 const contiguous=l=>!!l.length&&walk(l[0],i=>around(i).filter(j=>l.includes(j))).length===l.length;
 if(k==='mines')return locked.every(i=>count(around(i,true),X)===+s[i]);
 if(k==='mosaic')return p.given.every(i=>count([i,...around(i,true)],X)===clue(p,i));
 if(k==='pic')return sameBands();
 if(k==='orbit'){
    if(!sameBands()||ids.some(i=>X(i)&&around(i,true).some(X)))return false;
    // Adjacent campsites can share the same candidate square. Find a one-to-one pairing.
    const assign=(l,used)=>!l.length||around(l[0]).some(i=>X(i)&&!used.includes(i)&&assign(l.slice(1),used.concat(i)));
    return assign(locked,[]);
 }
 if(k==='fleet'){
   if(!sameBands())return false;
   let fleet=[],seen=new Set();
   for(let i of ids.filter(marked)){
     if(around(i,true).some(j=>marked(j)&&!around(i).includes(j)))return false;
     let d=around(i).filter(marked), delta=d[0]-i;
     if(s[i]==='o'&&d.length||s[i]==='+'&&d.length!==2||'^<>v'.includes(s[i])&&(d.length!==1||delta!==({'^':n,'<':1,'>':-1,v:-n})[s[i]]))return false;
     if(!seen.has(i)){let l=walk(i,j=>around(j).filter(marked));fleet.push(l.length);l.forEach(j=>seen.add(j))}
   }
   return fleet.sort().join('')===(n===7?'1122334':'112233');
 }
 if(k==='light')return ids.every(i=>locked.includes(i)?count(around(i),X)===+s[i]:X(i)?!illuminate(p,s,i).some(X):illuminate(p,s,i).some(X));
 if(k==='rays')return full&&locked.every(i=>{
   let total=0;
   for(let d of [-1,1,n,-n])for(let j=i+d;around(j-d).includes(j)&&s[j]===(Math.abs(d)===1?'-':'|');j+=d)total++;
   return total===+s[i];
 });
 if(k==='abc')return all.every(l=>l.map(i=>s[i]).filter(v=>v!=='.').sort().join('')==='ABC')&&sameBands();
 if(!full)return false;
 if(k==='rect'||k==='split'){
    let groups=unique(s.filter(v=>v!=='#')).map(v=>ids.filter(i=>s[i]===v));
    if(k==='split'){
      let options=rotatedShapes(p,groups[0]);
      return groups.length===4&&groups.every(l=>contiguous(l)&&options.includes(rotatedShapes(p,l)[0]));
    }
    return groups.length===p.given.length&&groups.every(l=>{
      let marks=l.filter(i=>p.given.includes(i));
      return marks.length===1&&l.length===clue(p,marks[0])&&contiguous(l)&&unique(l.map(i=>i%n)).length*unique(l.map(i=>i/n|0)).length===l.length;
    });
 }
 if(k==='yin')return ['o','x'].every(v=>contiguous(ids.filter(i=>s[i]===v)))&&ids.every(i=>i%n===n-1||i>=n*(h-1)||unique([i,i+1,i+n,i+n+1].map(j=>s[j])).length>1);
 if(k==='four'||k==='binary'){
    if(k==='binary'&&all.some(l=>count(l,i=>s[i]==='1')!==n/2))return false;
    return ids.every(i=>(k==='four'?[1,n,n+1,n-1]:[1,n]).every(d=>!seq(k==='four'?4:3).every(x=>s[i+d*x]===s[i]&&(x===0||around(i+d*(x-1),true).includes(i+d*x)))));
 }
 if(isSeq(p))return noRepeat(ids)&&ids.every(i=>{
    if(k==='arrow')return angle(p,i,s.join(''))===angle(p,i);
    return number(s[i])===ids.length||around(i,k==='diagonal').some(j=>number(s[j])===number(s[i])+1);
 });
 if(k!=='overlap'&&!all.every(noRepeat))return false;
 if(k==='touch')return ids.every(i=>around(i,true).every(j=>s[i]!==s[j]));
 if(k==='tower')return sameBands();
 if(k==='region')return ids.every(i=>noRepeat(group(p,i,p.zones)));
 if(k==='futo')return signs(p).every(([i,j])=>(s[i]<s[j])===(t[i]<t[j]));
 if(k==='quad')return p.quad.every(i=>[i,i+1,i+n,i+n+1].map(j=>s[j]).sort().join('')===clue(p,i));
 if(k==='parity'&&ids.some(i=>s[i]%2!==t[i]%2))return false;
 if(k==='worms'&&!p.worms.every(l=>l.every((j,x)=>!x||+s[j]===+s[l[x-1]]+1)))return false;
 if(k==='cage'&&!ids.every(i=>{let l=group(p,i,p.zones);return noRepeat(l)&&sum(l.map(j=>+s[j]))===clue(p,i)}))return false;
 let m=p.origins?p.size:n,w=p.box||(m===4?2:3),b=m/w;
 return (p.origins||[0]).every(o=>seq(m).every(x=>noRepeat(seq(m).map(y=>o+x*n+y))&&noRepeat(seq(m).map(y=>o+y*n+x))&&
   noRepeat(seq(m).map(y=>o+(Math.floor(x/b)*b+Math.floor(y/w))*n+x%b*w+y%w))));
}
function solved(p,state){return p.lines?lineCheck(p,state):squareCheck(p,state)}

// A practice board starts with editable worked examples. Keep the puzzle's
// printed givens separate, so reset, undo and rule checks retain their meaning.
function preparePractice(p){
 const k=p.kind,t=p.practice;
 const initial=p.initial=Array.isArray(p.start)?p.start.slice():{...p.start};
 if(k==='story'){
    if(t===0)initial[0]=p.target[0];
    p.work=p.answers.length-(t===0?1:0);
    p.challenge=t===undefined?[4.5,8.5,13.5,15.5][(p.id-1)/38|0]:t;
    return;
 }
 const plots=k==='rect';
 const moves=plots?p.given.slice():p.lines?Object.keys(p.target).filter(e=>!p.start[e]):p.ids.filter(i=>p.start[i]!==p.target[i]);
 const capacity=moves.length;
 // An edge, an entire plot or one cell counts as one decision. Choose
 // examples deterministically so the same link opens the same board everywhere.
 if(t!==undefined){
    let seed=p.id*8971;
    for(let i=moves.length-1;i>0;i--){
       seed=seed*16807%2147483647;
       const j=seed%(i+1);[moves[i],moves[j]]=[moves[j],moves[i]];
    }
    const fraction=[0,.18,.33,.47,.46,.54,.61,.68,.62,.69,.76,.82,.81,.87,.93,.97][t];
    let remaining=t===0?1:Math.min(capacity,Math.max(t<4?t+1:3,Math.round(capacity*fraction)));
    while(moves.length>remaining){
       const i=moves.pop();
       if(plots)group(p,i).forEach(j=>initial[j]=String(i));
       else initial[i]=p.target[i];
    }
    // In the first shading games, mark known empty spaces too.
    if(t<4&&kinds(k,'light mines orbit pic fleet mosaic')){
       let blanks=p.ids.filter(i=>p.target[i]==='.'&&initial[i]==='.');
       for(let i of blanks.slice(0,Math.ceil(blanks.length*(1-t/4))))initial[i]='-';
    }
 }
 p.work=moves.length;
 p.worked=capacity-p.work;
 // Blend the number of decisions with board area, clue density and how
 // much of the solution is supplied. Relative comparisons stay within a game.
 p.challenge=p.work+.15*capacity+.055*p.ids.length+3*p.work/capacity;
}
levels.forEach(preparePractice);
