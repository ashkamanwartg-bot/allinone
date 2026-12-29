// Each picture line has at most ten cells. Enumerate legal runs once per clue.
const masks=new Map();
function pictureLine(line,clueText){
 const key=line.length+':'+clueText;
 const value=mask=>(mask.match(/x+/g)||['']).map(a=>a.length).join(' ');
 if(!masks.has(key)){
   const choices=[''];
   for(let i=0;i<line.length;i++)choices.splice(0,choices.length,...choices.flatMap(t=>[t+'.',t+'x']));
   masks.set(key,choices.filter(a=>value(a)===clueText));
 }
 const actual=line.map(i=>s[i]==='x'?'x':'.').join('');
 const possible=masks.get(key).filter(m=>line.every((i,j)=>s[i]==='.'||(s[i]==='x')===(m[j]==='x')));
 const forced=line.filter((i,j)=>s[i]==='.'&&possible.length&&possible.every(m=>m[j]===possible[0][j]));
 return {state:!possible.length?-1:value(actual)===clueText?1:0,forced,possible,actual:value(actual)};
}
let focusedLine=null,lastMove=-1;
function explainPicture(lineInfo,show=false){
 const {line,name,goal,state,forced,possible,actual}=lineInfo;
 let message;
 if(state<0)message=name+' needs '+goal+'. Your groups read '+actual+'. Try undoing a mark or a cross.';
 else if(state>0)message=name+' matches '+goal+'! Leave the other squares empty.';
 else if(show&&forced.length){
   const i=forced.find(i=>possible[0][line.indexOf(i)]==='x')??forced[0];
   const v=possible[0][line.indexOf(i)]==='x';
   message=name+' needs '+goal+'. '+(possible.length===1?'Only one pattern fits.':'All '+possible.length+' patterns agree here.')+' '+(v?'Shade ':'Cross out ')+position(p,i)+'.';
   return {text:message,indices:[i]};
 }else message=name+' needs '+goal.split(' ').join(', then ')+'. '+(goal.includes(' ')?'Leave at least one gap between groups.':'Keep the group together.');
 return {text:message,indices:line};
}
function pictureLines(){
 const clues=bands(p);
 return [p.C,p.R].flatMap((lines,b)=>lines.map((line,i)=>{
   const goal=clues[b][i],name=(b?'Row ':'Column ')+(i+1);
   return {line,name,goal,...pictureLine(line,goal)};
 }));
}
function pictureHint(){
 const lines=pictureLines(),focus=lines[focusedLine];
 const a=lines.find(l=>l.state<0)||(focus?.state===0&&focus.forced.length?focus:null)||
  lines.filter(l=>!l.state&&l.forced.length).sort((a,b)=>b.forced.length-a.forced.length)[0];
 return a?explainPicture(a,true):null;
}
function feedback(){
 const cells=new Map($$('#play [data-cell]').map(el=>[+el.dataset.cell,el]));
 let total=0,done=0,warning='',unit='clues',note='',highlight='';
 const labelEls=$$('#play .label');
 const style=(el,status)=>{
    if(!el)return;
    el.classList.toggle('fits',status>0);
    el.classList.toggle('conflict',status<0);
 };
 const markLine=(line,status)=>line.forEach(i=>style(cells.get(i),status));
 const track=(status,why)=>{
   total++;if(status>0)done++;
   if(status<0&&!warning)warning=why;
   return status;
 };
 const full=l=>l.every(i=>s[i]!=='.'), filled=l=>l.filter(i=>s[i]!=='.');
 const limit=(n,goal)=>n>goal?-1:n===goal?1:0;
 const tipsFor={pic:'Tap a number for a clue. Drag to paint a group.',loop:'Each dot needs two paths. Connect them all in a single loop.',story:'Try a choice. A check means that it fits all the clues.',split:'Make four equal pieces. You can turn them to match.'};
 if(k==='pic'){
   const lines=pictureLines();
   lines.forEach((info,i)=>{
     const status=track(info.state,info.state<0?explainPicture(info).text:'');
     const el=labelEls[i];style(el,status);
     el.dataset.line=i;el.setAttribute('role','button');el.tabIndex=0;
     el.setAttribute('aria-label',info.name+' needs '+info.goal+(status>0?', matched':status<0?', check marks':''));
     if(status>0&&info.line.includes(lastMove))highlight=info.name+' matches '+info.goal+'!';
   });
   if(focusedLine!==null){
     const info=lines[focusedLine];
     info.line.forEach(i=>cells.get(i)?.classList.add('inLine'));
     labelEls[focusedLine].classList.add('examined');
     note=explainPicture(info).text;
   }
 }else if(k==='story'){
   unit='choices';
   play.querySelectorAll('select').forEach((el,i)=>{
     const ok=track(s[i]==='.'?0:s[i]===p.answers[i]?1:-1,'Check the clues about '+p.people[i]+'. Try another choice.');
     style(el.closest('.person'),ok);el.setAttribute('aria-invalid',ok<0?'true':'false');
   });
 }else if(kinds(k,'light mosaic mines count')){
   for(const i of k==='mosaic'?p.given:k==='count'?p.wall:p.locked){
     const near=k==='mosaic'?[i,...p.around(i,true)]:p.around(i,k!=='light').filter(j=>k==='count'?!p.wall.includes(j):!p.locked.includes(j));
     const need=k==='count'||k==='mosaic'?clue(p,i):+s[i], got=count(near,j=>k==='count'?degree(s,j)>0:s[j]==='x');
     const status=k!=='count'&&got+count(near,j=>s[j]==='.')<need?-1:limit(got,need);
     style(cells.get(i),track(status,'The '+need+' at '+position(p,i)+' has '+got+'. Check the marks nearby.'));
   }
   if(k==='light')for(const i of p.ids)if(s[i]==='x'&&illuminate(p,s,i).some(j=>s[j]==='x')){
      warning='Two lanterns face each other. Move one out of the light.';style(cells.get(i),-1);
   }
 }else if(kinds(k,'abc tower orbit fleet rail trail')){
   const targets=bands(p),actual=bands(p,s);
   let j=0;
   [p.C,p.R].forEach((lines,b)=>lines.forEach((l,x)=>{
     const name=(b?'Row ':'Column ')+(x+1);
     for(const side of targets.length===4?[b,b+2]:[b]){
       const target=targets[side][x],v=actual[side][x];
       let status=limit(v,target),why=name+' has '+v+' but needs '+target+'.';
       if(k==='abc'||k==='tower'){
         const a=filled(l),dup=unique(a.map(i=>s[i])).length<a.length;
         status=dup?-1:a.length<(k==='abc'?3:p.n)?0:v===target?1:-1;
         if(dup)why='A symbol repeats in '+name.toLowerCase()+'.';
       }
       style(labelEls[j++],track(status,why));
     }
   }));
   if(k==='orbit'||k==='fleet')for(const i of p.ids)if(s[i]==='x'&&p.around(i,true).some(j=>s[j]==='x'&&(k==='orbit'||!p.around(i).includes(j)))){
     warning=k==='orbit'?'Tents need a gap, even at corners.':'Boats must not touch diagonally.';style(cells.get(i),-1);
   }
 }else if(kinds(k,'loop dots cross pair domino bridge pearl match')){
   const used=new Set(),dominoes=new Map();
   if(k==='domino')for(let e of Object.keys(s)){
      let pair=nums(e).map(i=>p.data[i]).sort().join('');
      if(dominoes.has(pair)){warning='You already used the '+pair.split('').join(' and ')+' domino.';nums(e).concat(nums(dominoes.get(pair))).forEach(i=>used.add(i))}
      dominoes.set(pair,e);
   }
   unit=({bridge:'islands',pearl:'pearls',match:'pairs',domino:'tiles',pair:'moons'})[k]||'dots';
   if(k==='match'){
      const tips=p.paths.flatMap(ends);
      for(const path of p.paths){
         const [i,j]=ends(path),a=walk(i,v=>neighbors(s,v));
         const bad=a.some(v=>tips.includes(v)?v!==i&&v!==j||degree(s,v)>1:degree(s,v)>2);
         const status=track(bad?-1:a.includes(j)?1:0,'Join only matching symbols. Keep the paths separate.');
         markLine([i,j],status);
      }
   }else{
     const group=k==='pearl'?[...p.white,...p.black]:p.nodes;
     for(let i of group){
       const need=k==='bridge'?clue(p,i):kinds(k,'pair domino')?1:2,got=degree(s,i);
       let status=used.has(i)?-1:k==='cross'&&got>=3?Number(got===4):limit(got,need);
       if(k==='pearl'&&got===2&&(sum(neighbors(s,i))===2*i)!==p.white.includes(i))status=-1;
       style(cells.get(i),track(status,k==='pearl'?'Turn at dark pearls. Go straight through light ones.':'At '+position(p,i)+' you need '+need+'. You have '+got+'.'));
     }
     if(kinds(k,'loop dots')&&!warning){
       const left=new Set(group.filter(i=>degree(s,i)));
       while(left.size){
          const path=walk(left.values().next().value,v=>neighbors(s,v));path.forEach(i=>left.delete(i));
          if(path.length<group.length&&path.every(i=>degree(s,i)===2)){
            markLine(path,-1);warning='A little loop closed too soon. Open one side so the path can reach the other dots.';break;
          }
       }
     }
   }
 }else if(isSeq(p)){
   unit='steps';
   for(let m=1;m<p.ids.length;m++){
     let a=s.indexOf(m.toString(36)),b=s.indexOf((m+1).toString(36));
     const bad=s.lastIndexOf(m.toString(36))!==a||s.lastIndexOf((m+1).toString(36))!==b;
     const ok=a>=0&&b>=0&&(k==='arrow'?angle(p,a,s.join(''))===angle(p,a):p.around(a,k==='diagonal').includes(b));
     const status=track(bad?-1:a<0||b<0?0:ok?1:-1,bad?'Use each number just once.':'Check how '+m+' connects to '+(m+1)+'.');
     if(status)markLine([a,b],status);
   }
 }else if(k==='rect'||k==='split'){
   const size=(p.ids.length-p.wall.length)/4;
   unit=k==='rect'?'plots':'pieces';total=k==='rect'?p.given.length:4;
   for(const v of unique(s).filter(v=>v!=='#'&&v!=='.')){
     const l=p.ids.filter(i=>s[i]===v);
     if(k==='rect'||l.length===size)done++;
     if(k==='split'&&l.length>size){warning='Each color needs exactly '+size+' squares.';markLine(l,-1)}
   }
 }else if(k==='rays'){
   for(const i of p.locked){
     let n=0,mayGrow=false;
     for(const d of [1,-1,p.n,-p.n])for(let j=i+d;p.around(j-d).includes(j);j+=d){
        if(s[j]==='.')mayGrow=true;
        if(s[j]!== (Math.abs(d)===1?'-':'|'))break;
        n++;
     }
     style(cells.get(i),track(n<+s[i]&&!mayGrow?-1:limit(n,+s[i]),'The beam at '+position(p,i)+' reaches '+n+' squares. It needs '+s[i]+'.'));
   }
 }else{
   unit='lines';
   const lines=k==='overlap'?p.origins.flatMap(o=>seq(p.size).flatMap(x=>[seq(p.size).map(y=>o+p.n*x+y),seq(p.size).map(y=>o+x+p.n*y)])):[...p.R,...p.C];
   const errors=new Set(),bad=(l,msg)=>{l.forEach(i=>errors.add(i));warning=warning||msg};
   const repeats=l=>filled(l).filter(i=>l.some(j=>i!==j&&s[j]===s[i]));
   const checkRepeat=l=>{const dup=repeats(l);if(dup.length)bad(dup,'Use '+s[dup[0]]+' only once in this group.')};
   if(kinds(k,'sudoku parity worms cage overlap')){
      const m=p.size||p.n,w=p.box||3,h=m/w;
      for(const o of p.origins||[0])for(let x=0;x<m;x+=w)for(let y=0;y<m;y+=h)
         checkRepeat(seq(m).map(i=>o+x+i%w+(y+Math.floor(i/w))*p.n));
   }
   if(k==='region'||k==='cage')for(const v of unique([...p.zones])){
     const l=p.ids.filter(i=>p.zones[i]===v);checkRepeat(l);
     if(k==='cage'){
        const n=sum(filled(l).map(i=>+s[i])),goal=clue(p,l[0]);
        if(n>goal||full(l)&&n!==goal)bad(l,'This group adds up to '+n+'. It needs '+goal+'.');
     }
   }
   for(let i of filled(p.ids)){
     if(k==='parity'&&+s[i]%2!==+p.data[i]%2)bad([i],'Use even numbers on green and odd on cream.');
     if(k==='touch')for(const j of p.around(i,true))if(s[i]===s[j])bad([i,j],'Matching letters must not touch.');
     if(k==='yin'&&i%p.n<p.n-1&&i+p.n<p.ids.length){
        const l=[i,i+1,i+p.n,i+p.n+1];if(l.every(j=>s[j]===s[i]))bad(l,'Mix both colors in each 2 × 2 square.');
     }
     if(k==='binary'||k==='four')for(let d of k==='four'?[1,p.n,p.n-1,p.n+1]:[1,p.n]){
        const l=seq(k==='four'?4:3).map(j=>i+j*d);
        if(l.every((j,x)=>s[j]===s[i]&&(!x||p.around(j-d,true).includes(j))))bad(l,'Break up the streak of '+l.length+' identical marks.');
     }
   }
   if(k==='worms')for(const l of p.worms)l.slice(1).forEach((j,x)=>{if(full([l[x],j])&&+s[j]!==+s[l[x]]+1)bad([l[x],j],'Count up by one along the caterpillar.')});
   if(k==='futo')for(let [i,j] of signs(p))if(full([i,j])&&(s[i]<s[j])!==(p.data[i]<p.data[j]))bad([i,j],'The wide end faces the bigger number.');
   if(k==='quad')for(const i of p.quad){
     const l=[i,i+1,i+p.n,i+p.n+1],goal=clue(p,i);
     if(filled(l).some(j=>count(l,v=>s[v]===s[j])>count([...goal],v=>v===s[j])))bad(l,'These four squares need '+goal.split('').join(', ')+'.');
   }
   for(const l of lines){
     if(!kinds(k,'yin four binary'))checkRepeat(l);
     if(k==='binary'&&['0','1'].some(v=>count(l,i=>s[i]===v)>p.n/2))bad(l,'A line needs equal numbers of zeros and ones.');
   }
   for(const l of lines){
     let state=track(l.some(i=>errors.has(i))?-1:full(l)?1:0,warning);
     if(state>0)markLine(l,1);
   }
   markLine([...errors],-1);
 }
 const win=solved(p,s),mode=win?'won':warning?'retry':done?'making':'start';
 if(win){done=total;warning=''}
 if(lastMove>=0&&!warning&&!win&&done===total)note='The counts fit. Check the other rules with Pip.';
 const starter=p.worked&&p.practice<8&&JSON.stringify(s)===JSON.stringify(p.initial);
 const prompt=starter?(p.lines?(p.work===1?'Finish the last link. Tap both ends.':'Pip started the lines. Add the missing links!'):k==='rect'?'Pip planted some plots. Finish the garden!':k==='split'?'Complete the colored pieces.':kinds(k,shadeTypes)?'Pip marked a few squares. Find the rest.':'Pip started this board. Fill the gaps!'):'';
 const msg=win?'Everything fits! Collect your star.':note||warning||highlight||prompt||(done?'Nice work! Keep going.':tipsFor[k]||tips());
 const status=$('live');
 status.className=mode;
 $('meter').style.width=100*done/Math.max(1,total)+'%';
 $('amount').textContent=(warning?'! ':done?'✓ ':'')+done+' / '+total+' '+unit;
 if($('coach').textContent!==msg)$('coach').textContent=msg;
 $('checkLabel').textContent=win?'Finish':'Check';
 $('card').classList.toggle('finished',win);
 $('tip').textContent=win?'You found it!':warning?'Let’s fix this together!':marks.length?'Try the glowing squares!':starter?'I started this one!':k==='pic'?'Green clues match!':done?'You’re on your way!':'Tap me for a tip!';
 if(win&&ready&&!status.dataset.win)pluck(12,.35);
 status.dataset.win=win?'yes':'';
}

function preview(kind){
 const palette={pic:'#dcecbc',loop:'#ffdf91',sudoku:'#bde1e7',story:'#ffd5ba'};
 let out='';
 const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
 const tile=(x,y,w,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+w+'" rx="'+w*.18+'" fill="'+c+'"/>';
 const txt=(x,y,t,c,n)=>'<text text-anchor="middle" x="'+x+'" y="'+y+'" fill="'+c+'" font-family="Lilita" font-size="'+n+'">'+t+'</text>';
 if(kind==='pic'){
   const heart=['0110110','1111111','1111111','0111110','0011100','0001000'];
   heart.forEach((line,y)=>[...line].forEach((v,x)=>out+=tile(31+x*15,11+y*15,13,+v?(x<3&&y<2?'#f68b66':'#da593f'):'#fffce4')));
   out+=txt(16,38,'7','#486334',15)+txt(16,68,'5','#486334',15)+txt(16,84,'3','#486334',15);
 }else if(kind==='loop'){
   out='<path d="M37 19 H121 V88 H79 V53 H37 Z" fill="none" stroke="#537d39" stroke-width="10" stroke-linejoin="round"/>';
   for(let x of [37,79,121])for(let y of [19,53,88])out+=dot(x,y,10,'#426b38')+dot(x,y,5,'#ffffda');
   out+='<g transform="translate(17 66) scale(.54)">'+stone.replace('<svg','<svg width="76" height="72"')+'</g>';
 }else if(kind==='sudoku'){
   [...'1 43 4 1 2 4 31 '].forEach((v,i)=>{
      const x=31+i%4*25,y=6+(i>>2)*25;
      out+=tile(x,y,22,i===9?'#f9b754':v===' '?'#86babe':'#fff8db')+txt(x+11,y+17,v,'#366075',18);
   });
 }else{
   out='<path d="M43 56 Q49 2 80 11 Q113 5 119 56" fill="none" stroke="#96512d" stroke-width="7"/>'+
   dot(58,50,17,'#cf4e30')+dot(105,48,17,'#7b4e82')+dot(82,46,18,'#99b738')+
   '<path d="M76 32Q66 9 51 15Q56 31 76 32 M83 29Q86 8 103 14Q96 28 83 29" fill="#537836"/>'+
   '<path d="M29 51H131L118 90Q116 98 106 98H54Q44 98 42 90Z" fill="#e19a46" stroke="#9e592c" stroke-width="4"/><path d="M32 57H128M41 73H118M47 86H113" stroke="#ffcb71" stroke-width="6"/>'+
   dot(121,29,21,'#fff9da')+txt(121,40,'?','#90432e',32);
 }
 return '<div class="sample" style="background:'+palette[kind]+'"><svg viewBox="0 0 160 110" aria-hidden="true">'+out+'</svg></div>';
}
// Each mode uses the existing puzzle ids so stars and in-progress boards are shared.
const tiers=['Starter','Easy','Medium','Hard','Expert'];
const ranks=tiers.flatMap(name=>Array(4).fill(name));
const games=new Map();
levels.forEach((level,i)=>{
 if(!games.has(level.kind))games.set(level.kind,[]);
 games.get(level.kind).push(i);
});
for(const order of games.values())order.sort((a,b)=>levels[a].challenge-levels[b].challenge||a-b);
let byLevel=true;
const series=i=>games.get(levels[i].kind);
const rankOf=i=>series(i).indexOf(i);
const nextOpen=i=>series(i).find(j=>!mark(j))??series(i)[0];
const gameName=i=>levels[i].kind==='story'?'Forest Riddles':docs[i].name;
const routeFor=i=>byLevel?'#level-'+levels[i].kind+'-'+(rankOf(i)+1):'#puzzle-'+levels[i].id;
function showMode(){
 const name=byLevel?'All games':'All puzzles';
 $('library').querySelector('span').textContent=name;
 $('library').setAttribute('aria-label',name);
 document.body.classList.toggle('byLevel',byLevel);
 for(const b of $$('#modes button'))b.setAttribute('aria-pressed',(b.dataset.go==='levels')===byLevel);
}
function switchMode(levelMode){
 if(levelMode===byLevel)return;
 byLevel=levelMode;
 if(document.body.classList.contains('atHome'))home();
 else{
   showMode();renderRank();rememberMode();
   location.hash=routeFor(index);
   notice(byLevel?gameName(index)+' · Level '+(rankOf(index)+1):'Mixed · Puzzle '+p.id);
 }
}
function rememberMode(){
 if(byLevel)prefs.levelIndex=index;
 else prefs.mixedIndex=index;
 save();
}
function renderRank(){
 const rank=rankOf(index),order=series(index);
 const prev=document.querySelector('.titlebar [data-go=prev]'),next=document.querySelector('.titlebar [data-go=next]');
 prev.disabled=byLevel&&rank===0;
 next.disabled=byLevel&&rank===order.length-1;
 prev.setAttribute('aria-label',byLevel?'Previous level':'Previous puzzle');
 next.setAttribute('aria-label',byLevel?'Next level':'Next puzzle');
 $('badge').innerHTML=byLevel?'<button id="levelPicker" class="rank" data-go="pick" aria-label="Choose level, level '+(rank+1)+' of 20, '+ranks[rank]+'">'+icon('grid')+' Level '+(rank+1)+' / 20 · '+ranks[rank]+'</button>':sprig+'<span>PUZZLE '+label(p)+'</span>'+sprig;
}
function pickLevel(){
 const order=series(index);
 let html='<div class="tracker">'+icon('star')+' '+order.filter(mark).length+' of 20 solved</div>';
 for(let i=0;i<tiers.length;i++){
    html+='<div class="levelRow"><b>'+tiers[i]+'</b>'+order.slice(i*4,i*4+4).map((n,j)=>{
       const number=i*4+j+1;
       return '<button class="rank'+(mark(n)?' earned':'')+'" data-index="'+n+'" aria-pressed="'+(n===index)+'" aria-label="Level '+number+', '+tiers[i]+(mark(n)?', solved':'')+'">'+number+(mark(n)?icon('star'):'')+'</button>';
    }).join('')+'</div>';
 }
 dialogBox(esc(gameName(index)),html+'<p class="smallprint">Choose any level. A star means you solved it.</p>','levelMap');
}
function advance(delta){
 const i=byLevel?series(index)[rankOf(index)+delta]:index+delta;
 if(i!==undefined)openPuzzle(i);
}
function home(){
 if(modal.open)modal.close();
 document.body.classList.add('atHome');notice('');drag=null;
 showMode();
 document.querySelector('.welcome h1').textContent=byLevel?'Pick a game!':'Pick a puzzle!';
 document.querySelector('.welcome p').textContent=byLevel?'20 levels per game. Start with a little help!':'Try a different game with every puzzle.';
 const features=byLevel?[[0,''],[1,''],[16,''],[2,'']]:[[92,'Paint a pattern'],[0,'Connect the dots'],[1,'Fill the grid'],[2,'Solve a riddle']];
 $('curated').innerHTML=features.map(([i,hint])=>{
    const j=byLevel?nextOpen(i):i,won=byLevel?series(i).every(mark):mark(i);
    const subtitle=byLevel?(won?'All 20 solved!':'Level '+(rankOf(j)+1)+' · '+ranks[rankOf(j)]):hint;
    const ribbon=byLevel&&i===0&&!series(i).some(mark)?'<small class="starter">Start here</small>':'';
    return '<button class="feature" data-index="'+j+'">'+preview(levels[i].kind)+'<strong>'+(byLevel?gameName(i):docs[i].name)+'</strong><span>'+subtitle+'</span>'+ribbon+(won?icon('star'):'')+'</button>';
 }).join('');
 $('explore').textContent=byLevel?'Explore all 38 games':'Explore all 760 puzzles';
 let last=byLevel?prefs.levelIndex:prefs.mixedIndex??prefs.index;
 const cont=$('resume');
 cont.hidden=!levels[last]||!prefs.saves[levels[last].key];
 if(!cont.hidden){
    if(byLevel&&mark(last)&&series(last).some(j=>!mark(j)))last=series(last).slice(rankOf(last)+1).find(j=>!mark(j))??nextOpen(last);
    cont.dataset.index=last;
    cont.textContent=byLevel?'Continue · '+gameName(last)+' '+(rankOf(last)+1):'Continue · '+docs[last].name;
 }
 $('totalStars').textContent=prefs.stars.length+' / '+levels.length+' stars';
 controls();window.scrollTo(0,0);
 const link=byLevel?'#levels':'#mixed';
 if(location.hash!==link&&(location.hash||!byLevel))location.hash=link;
}
function routeToPage(){
 const single=location.hash.match(/^#puzzle-(\d+)$/);
 const track=location.hash.match(/^#level-([a-z]+)-([1-9]|1[0-9]|20)$/);
 const target=track?games.get(track[1])?.[+track[2]-1]:single?+single[1]-1:undefined;
 const was=byLevel;
 byLevel=location.hash!=='#mixed'&&!single;
 if(levels[target]){
    if(!p||index!==target||document.body.classList.contains('atHome'))openPuzzle(target);
    else if(was!==byLevel){showMode();renderRank();rememberMode()}
 }else home();
}
function setupRoutes(){
window.addEventListener('hashchange',routeToPage);
play.addEventListener('click',e=>{
 const el=e.target.closest('[data-line]');if(!el)return;
 focusedLine=focusedLine===+el.dataset.line?null:+el.dataset.line;
 marks=[];lastMove=-1;draw();
 if(e.detail===0)play.querySelector('[data-line="'+el.dataset.line+'"]')?.focus({preventScroll:true});
});
play.addEventListener('keydown',e=>{
 if(e.target.dataset.line!==undefined&&['Enter',' '].includes(e.key)){e.preventDefault();e.target.click()}
});
}
function paint(e){
 const j=hit(e);
 if(j<0||j===drag.prev||drag.seen.has(j))return;
 const path=straight(p,drag.prev,j);
 for(const i of (path.length?path.slice(1):[j])){
   drag.seen.add(i);
   if(drag.color!==s[i]){s[i]=drag.color;lastMove=i;ping(i)}
 }
 drag.prev=j;save();draw();
}
