'use strict';
// New movement languages share the same animated board and command editor.
const headings=['U','R','D','L'];
function cmdName(d){return direction[d]?.[2]||({'<':'turn left','>':'turn right',F:'forward'})[d]||d;}
function cmdIcon(d,long=false){
 if(direction[d])return arrow(d);
 if(d==='A'||d==='B')return long?'<b>'+d+'</b><span>'+[...game.level.macros[d]].map(arrow).join('')+'</span>':d;
 return '<span class="turn-symbol">'+({'<':'↶','>':'↷',F:'↑'})[d]+'</span>'+(long?'<small>'+({'<':'Turn left','>':'Turn right',F:'Forward'})[d]+'</small>':'');
}
const moveLimit=g=>g.level.limit||(g.i===4?g.steps.length:g.i===23?12:g.i>=18?42:20);
const commands=i=>i===23?['A','B']:i===18?['<','F','>']:['L','U','D','R'];
function expand(g){
 return g.steps.flatMap((d,k)=>[...(g.level.macros?.[d]||d)].map(m=>({k,m})));
}
function motionStep(l,p,f,m){
 if(m==='<'||m==='>')return {to:p,face:f+(m==='>'?1:-1),turn:true};
 const dir=m==='F'?headings[(f%4+4)%4]:m;
 return {...follow(l.map,p,dir),dir,face:f};
}
async function runAdvanced(){
 const g=game,{level:l,i}=g,token=session;
 g.position=startPoint(l.map);g.face=l.face;g.wrong=-1;
 lock(true);setBoard();controls();
 const blocks=document.querySelectorAll('.block'),tiles=document.querySelectorAll('.tile'),n=l.map.length;
 const at=p=>p[0]*n+p[1];
 const painted=new Set([at(g.position)]);
 const board=l.map.join('');
 const plan=expand(g);
 await pause(170);
 for(const [index,{k,m}] of plan.entries()){
   if(token!==session)return;
   blocks.forEach((b,h)=>b.classList.toggle('active',h===k));
   const move=motionStep(l,g.position,g.face,m);
   if(move.blocked){
     g.wrong=k;lock(false);controls();$('.walker').classList.add('bump');
     tell((i===23?'Group ':'Step ')+(k+1)+(i===21?' left the picture.':' ran off the trail.')+' Tap that block to remove it.','error');return;
   }
   const old=at(g.position);
   g.position=move.to;g.face=move.face;
   painted.add(at(g.position));
   tiles[old].classList.add('visited');
   if(i===21)tiles[at(g.position)].classList.add('visited');
   if(i===19&&move.kind==='*')tiles[at(g.position)].classList.add('picked');
   place();
   tell((i===23?'Group '+g.steps[k]:'Step '+(index+1))+' · '+(move.turn?cmdName(m):'Move '+direction[move.dir][2])+'.','doing');
   await pause(plan.length>12?410:530);
 }
 if(token!==session)return;
 const left=[...board].filter((c,k)=>(i===21?c!=='#':c==='*')&&!painted.has(k)).length;
 if(left===0&&(i===21||cellAt(l.map,g.position)==='F'))return win(g.world.reason);
 lock(false);controls();
 tell(left?left+' '+(i===21?'unpainted squares':'stars')+' left. Add moves or change your path.':'Try adding moves to reach the flag.','clue');
}
const addresses=n=>Array.from({length:n*n},(_,k)=>'ABCDE'[k%n]+(Math.floor(k/n)+1));
const circuit=(l,bits)=>l.rule.every(rule=>rule.split('|').some(c=>bits['ABCD'.indexOf(c.at(-1))]===(c[0]==='!'?'0':'1')));
const jarScore=l=>l.changes.reduce((v,c)=>v+(c[0]===l.jar?Number(c.slice(1)):0),l.jar==='A'?l.a:l.b);
const matchAgent=(l,a)=>a.every((v,k)=>v===l.target[k]);
function bridge(l,j){
 const tracks=Array.from({length:l.n*l.n},()=>[]),solution=[];
 let index=(l.n-1)*l.n;
 for(const letter of l.path){
   const d=headings.indexOf(letter);
   tracks[index].push(d);
   index+= [-l.n,1,l.n,-1][d];
   tracks[index].push((d+2)%4);
 }
 const turns=tracks.map((p,k)=>p.length?(k*3+j+1)%4:0);
 turns[(l.n-1)*l.n]=1;
 return {tracks,end:index,turns};
}
function reachable(l,data){
 const {n}=l,{tracks,turns}=data;
 const links=tracks.map((p,k)=>p.map(d=>(d+turns[k])%4));
 const seen=new Set([(n-1)*n]);
 for(const cell of seen)for(const d of links[cell]){
   if(d===1&&cell%n===n-1||d===3&&cell%n===0)continue;
   const next=cell+[-n,1,n,-1][d];
   if(links[next]?.includes((d+2)%4))seen.add(next);
 }
 return seen;
}
function beginChallenge(){
 const g=game,{level:l,i,j}=g;
 g.data={bits:l.lights,order:l.nums?.slice(),line:l.line?.slice(0,l.line.length-l.arrivals),value:l.begin,
   painted:new Set(),clock:0,ready:false,history:[],...(l.path?bridge(l,j):{})};
 drawChallenge();
}
const item=(val,contents,cls='',label='',extra='')=>`<button class="tap ${cls}" data-choice="${val}" ${label?'aria-label="'+label+'"':''} ${extra}>${contents}</button>`;
const band=(content,cls='')=>'<div class="band '+cls+'">'+content+'</div>';
const tileGrid=(n,html,cls='')=>`<div class="tile-grid ${cls}" style="--cols:${n}">${html}</div>`;
const tokenIcon=k=>icon(['gem','heart','sun','moon'][k]);
const tokenName=k=>['gem','heart','sun','moon'][k];
const pack=n=>'<span class="package color'+n+'">'+tokenIcon(n)+'</span>';
const keys=l=>band([...l.key].map((c,n)=>'<span class="keypair">'+c+' = '+icon(symbols[n])+'</span>').join(''),'encode-key');
const expectedPaint=(i,l)=>l.rows.map(s=>i===7?[...s].reverse().join(''):s).join('');
const sortNums=l=>l.nums.slice().sort((a,b)=>l.down?b-a:a-b);
function cluePicture(agent){
 const [a,b,c]=agent;
 return `<span class="agent tone${a}">${c?'<span class="hat"></span>':''}<span class="eyes"></span><span class="tag">${tokenIcon(b)}</span></span>`;
}
function drawChallenge(){
 const {i,j,level:l,data:d,answer:a,complete}=game;
 let board='',bar='',under='';
 const reset=action('clear',icon('again')+'Reset','flat');
 const undo=action('back',icon('undo')+'Undo','flat',!d.history.length&&!a.length);
 const check=action('verify',icon('check')+'Check','primary');
 const rank=a.length;
 if(i===6||i===7){
   const n=l.rows[0].length,orig=l.rows.join('');
   const inputs=Array.from(orig,(_,k)=>item(k,'','pixel '+(d.painted.has(k)?'filled':'')+(d.error===k?' miss':''),'Row '+(Math.floor(k/n)+1)+', column '+(k%n+1),'aria-pressed="'+d.painted.has(k)+'"')).join('');
   const grid=tileGrid(n,inputs,'drawing');
   if(i===6){
     board='<div class="binary-lines">'+l.rows.map((row,y)=>band([...row].map((c,x)=>'<span class="digit '+(d.error===y*n+x?'miss':'')+'">'+c+'</span>').join(''))).join('')+'</div>'+grid;
   }else{
     board=tileGrid(n,[...orig].map(c=>'<span class="pixel '+(c==='1'?'filled':'')+'"></span>').join(''),'model')+'<div class="mirror-line"></div>'+grid;
   }
   board=band(board,'twins');
   bar=band(reset+check);
 }else if(i===8){
   const spots=addresses(l.n);
   let grid='<span></span>'+[...'ABCDE'.slice(0,l.n)].map(c=>'<b>'+c+'</b>').join('');
   spots.forEach((cell,k)=>{
     if(k%l.n===0)grid+='<b>'+(1+Math.floor(k/l.n))+'</b>';
     grid+=item(cell,a.includes(cell)?icon('star'):'','coordinate '+(d.error===cell?'miss':''),cell,a.includes(cell)?'disabled':'');
   });
   board=tileGrid(l.n+1,grid,'treasure');
   bar=band(l.targets.map((t,k)=>'<span class="address '+(k===rank?'current':k<rank?'done':'')+'">'+t+'</span>').join(''));
 }else if(i===9){
   board=band([0,1,2,3].map(k=>item(k,tokenIcon(k),'lamp color'+k,tokenName(k))).join(''),'lamps');
   bar=band(l.seq.map((_,k)=>'<span class="peg">'+(a[k]===undefined?'?':tokenIcon(a[k]))+'</span>').join(''));
   under=action('watch',icon('play')+(d.ready?'Watch again':'Watch'),'primary');
 }else if(i===10){
   const [col,pic,hat]=l.target;
   const labels= [colors[col]+' coat',tokenName(pic)+' badge',hat?'Wears a hat':'No hat'];
   if(l.negative)labels[1]='No '+tokenName(l.suspects.find(s=>s[1]!==pic)[1])+' badge';
   const clues=band(labels.slice(0,Math.min(j+1,3)).map((name,k)=>'<span class="keypair">'+(k===0?'<i class="dot tone'+col+'"></i>':k===1&&!l.negative?tokenIcon(pic):'')+name+'</span>').join(''),'clues');
   board=clues+band(l.suspects.map((s,k)=>item(k,cluePicture(s),'suspect '+(d.error===k?'miss':''),colors[s[0]]+' coat, '+tokenName(s[1])+' badge, '+(s[2]?'hat':'no hat'))).join(''),'suspects');
   bar='<p>Find one agent who matches every clue.</p>';
 }else if(i===11){
   board=keys(l)+band([...l.word].map((c,k)=>'<div class="code-slot">'+c+'<span class="peg '+(rank===k?'current':'')+'">'+(a[k]===undefined?'?':icon(symbols[a[k]]))+'</span></div>').join(''));
   bar=band([...l.key].map((c,k)=>item(k,icon(symbols[k]),'symbol-key',symbols[k],rank===l.word.length?'disabled':'')).join(''));
   under=band(undo+action('verify',icon('check')+'Check','primary',rank!==l.word.length));
 }else if(i===12||i===13){
   const pile=i===13;
   const waiting=l.line.slice(rank+d.line.length);
   board=band('<b>'+(pile?'Top':'Front')+'</b>'+band((pile?[...d.line].reverse():d.line).map(pack).join(''),pile?'tower':'queue'),pile?'pile':'line')+
     (waiting.length?band('Arriving next '+waiting.map(pack).join(''),'waiting'):'');
   bar=band([0,1,2,3].map(k=>item(k,pack(k),'pack-key',tokenName(k))).join(''))+band('Sent '+rank+' of '+l.line.length,'readout');
 }else if(i===14){
   board='<h3>'+(l.down?'Big to small':'Small to big')+'</h3>'+band(l.nums.map(v=>item(v,icon('gem')+'<b>'+v+'</b>','jewel '+(d.error===v?'miss':''),'Gem '+v,a.includes(v)?'disabled':'')).join(''),'jewels');
   bar=band(sortNums(l).map((v,k)=>'<span class="peg">'+(a[k]||'?')+'</span>').join(''),'sorted');
 }else if(i===15){
   board=band(d.order.map((v,k)=>'<div class="orb">'+v+'</div>'+(k<d.order.length-1?item(k,'⇄','swap','Swap '+v+' with '+d.order[k+1]):'')).join(''),'bubbles').replace('class="band bubbles"','class="band bubbles" style="--bubble-count:'+d.order.length+'"').replace(/data-choice="(\d+)"/g,(_,n)=>'data-choice="'+n+'" style="--place:'+(+n+1)+'"');
   bar=band(undo+reset+check);
 }else if(i===16){
   const ready=circuit(l,d.bits);
   const phrase=l.rule.map(rule=>rule.includes('|')?'('+rule.replace('|',' or ')+') on':rule.at(-1)+(rule.startsWith('!')?' off':' on')).join(' AND ');
   board='<div class="bulb '+(ready?'lit':'')+'">'+icon('light')+'</div><h3>'+phrase+'</h3>';
   bar=band([...d.bits].map((v,k)=>item(k,'ABCD'[k]+'<span class="switch"></span><small>'+(v==='1'?'On':'Off')+'</small>','lever','','aria-checked="'+(v==='1')+'" role="switch"')).join(''));
   under=check;
 }else if(i===17){
   board=band('<span>Now<b>'+d.value+'</b></span>'+icon('settings')+'<span>Target<b>'+l.goal+'</b></span>','machine')+band('Moves left · '+(l.limit-rank),'readout');
   bar=band(['+1','−1','Double'].map((v,k)=>item(k,v,'gear','',rank>=l.limit?'disabled':'')).join(''));
   under=band(undo+reset);
 }else if(i===20){
   const connected=reachable(l,d);
   const html=d.tracks.map((p,k)=>{
     if(!p.length)return '<span class="rock">'+icon('tree')+'</span>';
     const lines=p.map(side=>'<i style="--angle:'+side*90+'deg"></i>').join('');
     return item(k,'<span class="track" style="--turn:'+d.turns[k]*90+'deg">'+lines+'</span>'+(k===d.end?icon('flag'):k===(l.n-1)*l.n?'<span class="start-pin"></span>':''),
       'bridge '+(connected.has(k)?'linked':''),'Turn row '+(Math.floor(k/l.n)+1)+', column '+(k%l.n+1)+', '+p.map(t=>direction[headings[(t+d.turns[k])%4]][2]).join(' and '));
   }).join('');
   board=tileGrid(l.n,html,'crossing');bar=band(reset+check);
 }else if(i===22){
   board=band('<span class="jar">A<b>'+l.a+'</b></span>'+(l.b?'<span class="jar">B<b>'+l.b+'</b></span>':''),'jars')+
     band(l.changes.map((c,k)=>'<span class="change '+(c[0]==='A'?'jarA':'jarB')+'" style="--beat:'+k*.55+'s">'+c[0]+' '+c.slice(1)+'</span>').join(''),'changes');
   bar='<h3>How many in jar '+l.jar+' now?</h3>'+band([0,1,2,3,4,5,6,7,8,9].map(k=>item(k,k,'number '+(d.error===k?'miss':''))).join(''),'numbers');
 }
 if(complete)return;
 $('#board').innerHTML=board;$('#controls').innerHTML=bar+(under?'<div class="under">'+under+'</div>':'');
}

