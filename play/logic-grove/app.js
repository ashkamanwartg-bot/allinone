'use strict';
const $=id=>document.getElementById(id), $$=s=>[...document.querySelectorAll(s)];
const clone=v=>JSON.parse(JSON.stringify(v)), esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const storageKey='logic-grove.trails.v1';
const prefs={index:0,stars:[],saves:{},music:true,sound:true};
try{Object.assign(prefs,JSON.parse(localStorage.getItem(storageKey)||'{}'))}catch{}
let index,doc,p,k,s,undo=[],selected=-1,tool='',marks=[],drag,zoom=-1,layout,ready=false,timer,saved=true;
const play=$('play'),modal=$('dialog'),bgm=$('bgm');
const label=t=>String(t.id).padStart(2,'0');
const mark=(i)=>prefs.stars.includes(i);
const pathTypes='loop dots cross count trail match rail pearl';
const shadeTypes='light orbit mines fleet mosaic pic';
const partColors=['#90b981','#f5bf6d','#88c5d3','#dd9586'];
const cycle={four:'XO',yin:'xo',binary:'01',rays:'-|'};
function tips(){
 if(k==='loop'||k==='dots')return 'Drag from dot to dot! Tap a line to rub it out.';
 if(k==='pair'||k==='bridge'||k==='domino')return 'Tap a pair to join them!';
 if(p.lines)return 'Drag to draw a path!';
 if(k==='story')return 'Read the clues one by one!';
 if(k==='rect')return 'Tap two opposite corners!';
 if(k==='split')return 'Pick a color and paint!';
 if(kinds(k,shadeTypes)||cycle[k])return 'Tap again to change a tile!';
 return 'Pick a tile, then a '+(kinds(k,'abc region touch')?'letter':'number')+'!';
}
function save(){
 prefs.index=index;prefs.saves[p.key]=s;
 try{localStorage.setItem(storageKey,JSON.stringify(prefs))}catch{saved=false}
}
function notice(text,ms=3300){
 clearTimeout(timer);let box=$('message');box.textContent=text;box.classList.toggle('visible',!!text);
 timer=setTimeout(()=>box.classList.remove('visible'),ms);
}
function controls(){
 $('stars').textContent=prefs.stars.length;
 $('undo').disabled=!undo.length;
 for(let name of ['music','sound']){
   const btn=$(name),desc=name==='sound'?'Harp sounds':'Music';
   btn.innerHTML=icon(name,!prefs[name]);btn.title=desc+(prefs[name]?' on':' off');btn.setAttribute('aria-label',btn.title);btn.setAttribute('aria-pressed',prefs[name]);
 }
}
let ctx,buffer;
bgm.volume=.21;
function unlock(){
 if(!ready){
   ready=true;
   try{
     ctx=new AudioContext();
     if(!($('note').src.startsWith('file:'))){const req=new XMLHttpRequest();
     req.open('GET',$('note').src);
     req.responseType='arraybuffer';req.onload=async()=>{try{buffer=await ctx.decodeAudioData(req.response)}catch{}};req.send();}
   }catch{}
 }
 if(ctx?.state==='suspended')ctx.resume().catch(()=>{});
 if(prefs.music&&bgm.paused&&!document.hidden)bgm.play().catch(()=>{});
}
function pluck(tone=0,volume=.42){
 if(!prefs.sound)return;
 const rate=2**(tone/12);
 if(buffer&&ctx?.state==='running'){
   let src=ctx.createBufferSource(),amp=ctx.createGain();
   src.buffer=buffer;src.playbackRate.value=rate;amp.gain.value=volume;src.connect(amp).connect(ctx.destination);src.start();
 }else{
   const el=$('note').cloneNode();el.preservesPitch=false;el.volume=volume;el.playbackRate=rate;el.play().catch(()=>{});
 }
}
const ping=i=>pluck([0,2,4,7,9,12][Math.abs(i)%6],.32);
document.addEventListener('visibilitychange',()=>{if(document.hidden)bgm.pause();else if(ready)unlock()});
function openPuzzle(i){
 document.body.classList.remove('atHome');
 focusedLine=null;lastMove=-1;$('live').dataset.win='';
 if(modal.open)modal.close();
 notice('');index=(i+levels.length)%levels.length;doc=docs[index];p=doc.p;k=p.kind;
 if(location.hash!==routeFor(index))location.hash=routeFor(index);
 s=clone(prefs.saves[p.key]||p.initial);undo=[];selected=-1;tool=k==='split'?'a':'';marks=[];drag=null;zoom=-1;
 showMode();renderRank();
 $('title').textContent=doc.name;
 $('task').textContent=k==='pic'?'Shade groups to match the numbers. Leave a gap between groups.':doc.rule;
 $('tip').textContent=tips();
 $('card').classList.toggle('complex',!kinds(k,'loop dots'));
 $('card').classList.remove('arrive');void $('card').offsetWidth;$('card').classList.add('arrive');
 draw();controls();rememberMode();window.scrollTo(0,0);
}
function palette(){
 let keys='';
 if(isSeq(p))keys=seq(p.ids.length).map(i=>(i+1).toString(36)).filter(v=>!p.start.includes(v)).join('');
 if(kinds(k,'tower sudoku futo quad cage parity worms overlap'))keys='123456789'.slice(0,k==='overlap'?(p.size):p.n);
 if(kinds(k,'region abc touch'))keys='ABCDEF'.slice(0,k==='abc'?3:p.n);
 if(k==='split')keys='abcd';
 if(!keys)return '';
 let many=keys.length>10;
 return '<div class="palette '+(many?'keys-many':'')+'">'+[...keys,'.'].map(v=>{
   let ink=k==='split'&&v!=='.',text=v==='.'?icon('eraser'):ink?v.toUpperCase():printVal(p,v);
   return '<button aria-label="'+(v==='.'?'Erase':text)+'" class="key '+(many?'many ':'')+(tool===v?'on':'')+'" data-val="'+v+'" '+(ink?'style="background:'+partColors['abcd'.indexOf(v)]+';color:#283719"':'')+'>'+text+'</button>';
 }).join('')+'</div>';
}
function extraControls(){
 if(k==='overlap')return '<div class="palette">'+['All',...p.origins.map((_,i)=>'Grid '+(i+1))].map((v,i)=>'<button data-zoom="'+(i-1)+'" class="tab '+(zoom===i-1?'on':'')+'">'+v+'</button>').join('')+'</div>';
 if(k==='fleet')return '<div class="smallprint">Ship lengths &nbsp; '+(p.n===7?'4 · ':'')+'3 · 3 · 2 · 2 · 1 · 1</div>';
 if(k==='domino')return '<button class="smallprint" data-go="domino">Tiles used &nbsp; '+Object.keys(s).length+' / 28 &nbsp; '+icon('grid')+'</button>';
 if(k==='bridge')return '<div class="smallprint">Tap a pair again for two bridges, then again to clear.</div>';
 return '';
}
function story(){
 return '<div class="story"><ul>'+p.clues.map(c=>'<li>'+c+'</li>').join('')+'</ul>'+p.people.map((name,i)=>'<div class="person"><span>'+name+'</span>'+p.choices.map((c,j)=>{
   let id=i*p.choices.length+j,title=p.field;
   return '<select data-choice="'+id+'" aria-label="'+name+' '+title+'"><option value=".">'+title+'</option>'+c.split(' ').map(v=>'<option '+(s[id]===v?'selected':'')+'>'+v+'</option>').join('')+'</select>';
 }).join('')+'</div>').join('')+'</div>';
}
function boardLayout(){
 let w=p.n,h=p.h,origin=0;
 if(zoom>=0){origin=p.origins[zoom];h=w=p.size}
 let clues=bands(p), pad=clues.length?(k==='pic'?1.63:.72):0,end=clues.length===4?pad:0;
 let cols=w+pad+end,rows=h+pad+end;
 return {w,h,origin,clues,pad,end,cols,rows,
   pos:i=>[pad+.5+(i-origin)%p.n,pad+.5+Math.floor((i-origin)/p.n)],
   id:(x,y)=>origin+x+y*p.n};
}
function cell(i){
 let {n,data:t,start}=p, cls='cell',body='',attr='',name=position(p,i),v=s[i],fixed=p.locked?.includes(i);
 let value=val=>'<span>'+val+'</span>';
 const dot='<span class="dot"></span>';
 if(p.wall.includes(i)){
   if(k==='count'){cls+=' darkcell';body=clue(p,i);name+=' visits '+body}
   else if(k==='trail'||k==='loop'){cls+=' block';body=stone;name+=' rock'}
   else cls+=' gone';
 }else if(p.lines){
   let used=degree(s,i);
   if(used)cls+=' used';
   if(k==='domino'){body=value(t[i]);name+=' '+t[i]}
   else if(k==='bridge'){
     if(p.nodes.includes(i)){body='<span class="badged">'+clue(p,i)+'</span>';name+=' island '+clue(p,i)}
   }else if(k==='pair'||k==='pearl'){
     let dark=k==='pair'?t[i]==='x':p.black.includes(i),light=k==='pair'?t[i]==='o':p.white.includes(i);
     if(dark||light){body='<span class="circle '+(dark?'dark':'')+'"></span>';name+=dark?' dark':' light'}
     else if(k==='pearl')body=dot;
   }else if(k==='match'){
     let j=p.paths.findIndex(a=>ends(a).includes(i));
     if(j>=0){body='<span class="badged" style="color:'+colors[j]+'">'+picture[j]+'</span>';name+=' '+picture[j]}else body=dot;
   }else if((k==='rail'||k==='trail')&&ends(p.paths[0]).includes(i)){
     body='<span class="badged" style="background:#e9b448;color:#543a18;font-size:.7em">'+(i===p.paths[0][0]?'A':'B')+'</span>';name+=' endpoint';
   }else body=dot;
 }else{
   if(fixed)cls+=' given';else if(v!=='.')cls+=' added';
   if(k==='split'||k==='rect'){
     let j=k==='split'?'abcd'.indexOf(v):p.given.indexOf(+v);
     if(v!=='.'){
        const color=k==='split'?partColors[j]:'hsl('+(j*137%360)+' 53% 78%)';
        attr='style="background:'+color+'"';
     }
     if(k==='rect'&&p.given.includes(i))body=value(clue(p,i));
   }else if(kinds(k,shadeTypes)){
     if(fixed){
       if(k==='orbit')body='<span style="color:#497792">◉</span>';
       else if(k==='fleet'){
         if(v==='-'){body='≈';cls+=' water'}
         else if(v==='o'){body='<span class="circle dark"></span>'}
         else body='<span class="piece" style="border-radius:'+({'^':'50% 50% 0 0','v':'0 0 50% 50%','<':'50% 0 0 50%','>':'0 50% 50% 0','+':'3px'})[v]+'"></span>';
       }else{body=value(v);cls+=' darkcell'}
     }else{
       if(k==='light'&&illuminate(p,s,i).some(j=>s[j]==='x'))cls+=' lit';
       if(v==='x'){cls+=' fill';body=k==='light'?icon('bulb'):k==='orbit'?'▲':k==='mines'?'✿':''}
       if(v==='-')body='×';
       if(k==='mosaic'&&p.given.includes(i))body=value(clue(p,i))+(v==='-'?'<small>×</small>':'');
     }
   }else if(k==='yin'){
     if(v!=='.')body='<span class="circle '+(v==='x'?'dark':'')+'"></span>';
   }else if(k==='rays'){
     if(fixed)cls+=' darkcell';
     body=value(v==='-'?'━':v==='|'?'┃':v==='.'?'':v);
   }else{
     if(v!=='.')body=value(printVal(p,v));
     if(k==='parity'&&+t[i]%2===0)cls+=' dim';
     if(k==='arrow')body+='<small>'+angle(p,i)+'</small>';
     if(k==='quad'&&p.quad.includes(i))body+='<b class="mini">'+clue(p,i)+'</b>';
     if(k==='cage'&&p.zones.indexOf(p.zones[i])===i)body+='<b class="sum">'+clue(p,i)+'</b>';
     if(k==='futo')for(let [a,b] of signs(p))if(i===a)body+='<b class="sign '+(b-a===1?'east':'south')+'">'+(t[a]<t[b]?'&lt;':'&gt;')+'</b>';
   }
   name+=(fixed?' given ':' ')+(v==='.'?'blank':answerName(p,v));
 }


 if(selected===i)cls+=' chosen';
 if(marks.includes(i))cls+=' here';
 return '<button class="'+cls+'" '+attr+' data-cell="'+i+'" aria-label="'+esc(name)+'" '+(fixed||p.wall.includes(i)?'aria-disabled="true"':'')+'>'+body+'</button>';
}
function draw(keepFocus=false){
 if(k==='story'){play.innerHTML=story();feedback();return}
 let was=keepFocus?document.activeElement?.dataset?.cell:null;
 layout=boardLayout();
 let {w,h,origin,clues,pad,end,cols,rows,id}=layout, out='';
 let label=(v,x,y,a,b,cl='')=>'<div class="label '+cl+'" style="position:absolute;left:'+x/cols*100+'%;top:'+y/rows*100+'%;width:'+a/cols*100+'%;height:'+b/rows*100+'%">'+v+'</div>';
 if(clues.length){
   for(let x=0;x<w;x++){
     out+=label(String(clues[0][x]).split(' ').join('<br>'),x+pad,0,1,pad,'up');
     if(end)out+=label(clues[2][x],x+pad,h+pad,1,end);
   }
   for(let y=0;y<h;y++){
     out+=label(clues[1][y],0,pad+y,pad,1,'side');
     if(end)out+=label(clues[3][y],w+pad,pad+y,end,1);
   }
 }
 let cells=seq(w*h).map(i=>cell(id(i%w,Math.floor(i/w)))).join('');
 let styles='--cols:'+w+';--rows:'+h+';--aspect:'+cols+'/'+rows+';--unit:'+100/cols+'cqw';
 let board='<div id="board" class="board '+k+(p.lines?' lines':'')+'" style="'+styles+'">'+out+
   '<div class="cells" style="inset:'+pad/rows*100+'% '+end/cols*100+'% '+end/rows*100+'% '+pad/cols*100+'%">'+cells+'</div>'+overlay()+'</div>';
 play.innerHTML=extraControls()+board+palette();feedback();
 if(was!==null)document.querySelector('[data-cell="'+was+'"]')?.focus({preventScroll:true});
}
function overlay(){
 let {w,h,origin,cols,rows,pad,pos,id}=layout, out='';
 const line=([x,y],[a,b],color,width,extra='')=>'<line x1="'+x+'" y1="'+y+'" x2="'+a+'" y2="'+b+'" stroke="'+color+'" stroke-width="'+width+'" '+extra+'/>';
 if(p.lines){
   const con=new Map();
   if(k==='match')p.paths.forEach((l,j)=>ends(l).forEach(i=>walk(i,v=>neighbors(s,v)).forEach(v=>con.set(v,colors[j]))));
   for(let e in s){
     let [i,j]=nums(e), A=pos(i),B=pos(j),color=p.start[e]?'#745931':con.get(i)||'#45854b';
     if(k==='domino'){
       out+='<rect x="'+(A[0]-.43)+'" y="'+(A[1]-.43)+'" width="'+(B[0]-A[0]+.86)+'" height="'+(B[1]-A[1]+.86)+'" rx=".18" fill="'+color+'" fill-opacity=".12" stroke="'+color+'" stroke-width=".07"/>';continue;
     }
     let thickness=k==='pair'||k==='bridge'?.085:.137;
     if(s[e]===2){
       for(let d of [-.09,.09]){let move=pt=>pt.map((v,o)=>v+(A[o]===B[o]?d:0));out+=line(move(A),move(B),color,.065)}
     }else{
       out+=line(A,B,color,thickness);
       if(k==='rail')out+=line(A,B,'#ffebad',.045,'stroke-dasharray=".04 .13"');
     }
   }
 }
 const sudoku=kinds(k,'sudoku parity overlap cage worms'),groups=sudoku||k==='region';
 if(groups||k==='rect'||k==='split'||k==='pic'){
   const m=k==='overlap'?(p.size):p.n,b=p.box||(m===4?2:3),bh=m/b;
   for(let x=0;x<w;x++)for(let y=0;y<h;y++){
     let i=id(x,y);if(p.wall.includes(i))continue;
     for(let [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
       let j=id(x+dx,y+dy),outer=x+dx<0||x+dx>=w||y+dy<0||y+dy>=h||p.wall.includes(j);
       let X=x+pad+(dx===1),Y=y+pad+(dy===1);
       let boundary=outer|| (sudoku?dx?X%b===0:Y%bh===0:k==='region'?p.zones[i]!==p.zones[j]:k==='pic'?dx?X%5===0:Y%5===0:s[i]!==s[j]);
       if(boundary)out+=line([X,Y],[X+Math.abs(dy),Y+Math.abs(dx)],'#706a4d',k==='pic'?.045:.062);
       if(k==='cage'&&(outer||p.zones[i]!==p.zones[j]))out+=line([X-dx*.075,Y-dy*.075],[X+Math.abs(dy)-dx*.075,Y+Math.abs(dx)-dy*.075],'#b47332',.026,'stroke-dasharray=".06 .06"');
     }
   }
 }
 if(k==='worms')p.worms.forEach((l,j)=>{
   for(let x=1;x<l.length;x++)out+=line(pos(l[x-1]),pos(l[x]),colors[j],.11+x*.055,'opacity=".32"');
   let [a,b]=pos(l.at(-1));out+='<circle cx="'+a+'" cy="'+b+'" r=".34" fill="none" stroke="'+colors[j]+'" stroke-width=".06"/>';
 });
 if(drag?.at)out+='<line id="pull" x1="'+pos(selected)[0]+'" y1="'+pos(selected)[1]+'" x2="'+drag.at[0]+'" y2="'+drag.at[1]+'"/>';
 return '<svg class="overlay" viewBox="0 0 '+cols+' '+rows+'" aria-hidden="true">'+out+'</svg>';
}
function commit(before,i){
 lastMove=i;focusedLine=null;undo.push(before);if(undo.length>180)undo.shift();
 marks=[];notice('');ping(+i||0);save();$('undo').disabled=false;
}
// The most lines a dot can hold, so that a third one never starts by accident
const mostLines=i=>k==='cross'?4:k==='match'&&p.paths.some(l=>ends(l).includes(i))?1:2;
const full=i=>kinds(k,pathTypes)&&degree(s,i)>=mostLines(i);
function changeLine(i,j){
 if(i===j||p.wall.includes(i)||p.wall.includes(j))return false;
 let long=k==='pair'||k==='bridge',e=edge(i,j);
 if(long){
   if(!p.nodes.includes(i)||!p.nodes.includes(j))return false;
   let line=straight(p,i,j);if(!line.length||line.slice(1,-1).some(v=>p.nodes.includes(v))){notice('Pick two neighbors in a straight line.');return false}
   if(k==='pair'&&p.data[i]===p.data[j]){notice('Pair a dark moon with a light moon.');return false}
   for(let b of Object.keys(s))if(b!==e){
     let cells=straight(p,...nums(b));
     if(line.some(v=>cells.includes(v)&&(k==='pair'||v!==i&&v!==j))){notice('That line is in the way. Tap its ends to remove it.');return false}
   }
 }else if(!p.around(i).includes(j))return false;
 if(p.start[e]){notice('The brown lines are part of the puzzle.');return false}
 if(!s[e]&&(full(i)||full(j))){notice(mostLines(full(i)?i:j)===1?'A path starts here, so it takes just one line.':'That dot has all its lines. Tap a line to rub it out.');return false}
 if(!s[e]&&k==='domino'&&(degree(s,i)||degree(s,j))){notice('Unpair a tile by tapping its two ends.');return false}
 const before=clone(s);
 if(s[e]&&!(k==='bridge'&&s[e]===1))delete s[e];else s[e]=(s[e]||0)+1;
 commit(before,j);return true;
}
function rectTap(i){
 if(s[i]!=='.'){
   let before=s.slice(),v=s[i];s=s.map(c=>c===v?'.':c);selected=-1;commit(before,i);return;
 }
 if(selected<0){selected=i;ping(i);return}
 let [x,y]=xy(i,p.n),[a,b]=xy(selected,p.n);
 let cells=p.ids.filter(j=>{let [u,v]=xy(j,p.n);return (u-x)*(u-a)<=0&&(v-y)*(v-b)<=0});
 selected=-1;let clues=cells.filter(j=>p.given.includes(j));
 if(clues.length!==1||cells.some(j=>s[j]!=='.')||cells.length!==clue(p,clues[0]))return notice('Use one clue and exactly that many empty squares.');
 let before=s.slice();cells.forEach(j=>s[j]=String(clues[0]));commit(before,i);
}
function put(i,v){
 if(p.locked.includes(i)||i<0||s[i]===v)return;
 let before=s.slice();s[i]=v;commit(before,i);
}
function tap(i,keyboard=false){
 if(i<0||p.wall.includes(i)||p.locked?.includes(i))return;
 if(p.lines){
   if((k==='pair'||k==='bridge')&&!p.nodes.includes(i))return;
   if(selected===i)selected=-1;
   else if(selected<0){selected=i;ping(i)}
   else{
     let changed=changeLine(selected,i);
     selected=(changed&&!kinds(k,pathTypes))?-1:i;
   }
 }else if(k==='rect')rectTap(i);
 else if(k==='split')put(i,s[i]===tool?'.':tool);
 else if(cycle[k]||kinds(k,shadeTypes)){
   let order='.'+(cycle[k]||'x-');put(i,order[(order.indexOf(s[i])+1)%order.length]);
 }else if(tool){put(i,tool);tool='';selected=-1}
 else{selected=selected===i?-1:i;ping(i)}
 draw(keyboard);
}
function choose(v){
 if(k==='split'){tool=v;ping(2)}
 else if(selected>=0){put(selected,v);selected=-1;tool=''}
 else{tool=tool===v?'':v;ping(2)}
 draw();
}
function hit(e){
 let board=$('board');if(!board)return -1;
 let r=board.getBoundingClientRect(),{cols,rows,pad,w,h,id}=layout;
 let x=Math.floor((e.clientX-r.left)*cols/r.width-pad),y=Math.floor((e.clientY-r.top)*rows/r.height-pad);
 return x>=0&&y>=0&&x<w&&y<h?id(x,y):-1;
}
// Drawing works like a pencil. A line joins as the finger nears the next dot and is never rubbed out by drawing
// over it. Going back along the line just drawn takes it back, and a tap on a line rubs it out.
const REACH=.6;   // how far towards the next dot joins it. Over half, so a finger resting between two dots does not flicker
function boardPoint(e){
 const r=$('board').getBoundingClientRect(),{cols,rows}=layout;
 return [(e.clientX-r.left)*cols/r.width,(e.clientY-r.top)*rows/r.height];
}
function lineAt([x,y]){
 return Object.keys(s).find(e=>{
   if(p.start[e])return false;
   const [[a,b],[c,d]]=nums(e).map(layout.pos),along=a===c?Math.abs(y-Math.min(b,d)):Math.abs(x-Math.min(a,c)),off=a===c?Math.abs(x-a):Math.abs(y-b);
   return off<.3&&along>.28&&along<.72&&(a===c?y>Math.min(b,d):x>Math.min(a,c));
 });
}
function rubOut(e){const before=clone(s);delete s[e];commit(before,nums(e)[0])}
function stepTo(j){
 const trail=drag.trail,{i,added}=trail.at(-1);
 if(trail.length>1&&trail.at(-2).i===j){
   if(added){s=undo.pop();lastMove=j;focusedLine=null;ping(j);save();$('undo').disabled=!undo.length;notice('')}
   trail.pop();return true;
 }
 if(s[edge(i,j)]){trail.push({i:j});return true}
 if(!changeLine(i,j))return false;
 trail.push({i:j,added:true});return true;
}
function follow(point){
 for(let n=0;n<3;n++){
   const i=drag.trail.at(-1).i,[a,b]=layout.pos(i),d=[point[0]-a,point[1]-b];
   if(Math.max(Math.abs(d[0]),Math.abs(d[1]))>1.6)return;      // the finger went elsewhere: wait for it to come back
   const back=drag.trail.at(-2)?.i;
   const next=[0,1].filter(o=>Math.abs(d[o])>REACH).sort((o,u)=>Math.abs(d[u])-Math.abs(d[o])).map(o=>i+Math.sign(d[o])*(o?p.n:1)).filter(j=>p.around(i).includes(j)&&!p.wall.includes(j));
   const open=next.find(j=>j===back||s[edge(i,j)]||!full(i)&&!full(j)),j=open??next[0];
   if(j===undefined){drag.stop=-1;return}
   if(drag.stop===j&&open===undefined)return;                  // say it once, not at every small move
   if(!stepTo(j)){drag.stop=j;return}
   drag.stop=-1;drag.moved=true;selected=j;draw();
 }
}
play.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0||!e.target.closest(kinds(k,pathTypes)?'#board':'.cell'))return;   // a line also crosses the gaps between squares
 unlock();let i=hit(e);if(i<0||p.wall.includes(i)||p.locked?.includes(i))return;
 e.preventDefault();play.setPointerCapture(e.pointerId);
 drag={first:i,prev:i,id:e.pointerId,moved:false};
 if(k==='pic'){
   const color={'.':'x','x':'-','-':'.'}[s[i]];
   drag.seen=new Set([i]);drag.color=color;put(i,color);draw();return;
 }
 if(kinds(k,pathTypes)){drag.old=selected;drag.down=drag.at=boardPoint(e);drag.trail=[{i}];drag.stop=-1;selected=i;draw()}
});
function trace(e){
 if(!drag||e.pointerId!==drag.id)return;
 if(k==='pic')return paint(e);
 if(!kinds(k,pathTypes))return;
 // A quick move reports only a few points, so follow the whole way between them
 const [x,y]=drag.at,[u,v]=boardPoint(e),parts=Math.max(1,Math.ceil(Math.max(Math.abs(u-x),Math.abs(v-y))/.2));
 for(let n=1;n<=parts;n++){drag.at=[x+(u-x)*n/parts,y+(v-y)*n/parts];follow(drag.at)}
 $('pull')?.setAttribute('x2',u);$('pull')?.setAttribute('y2',v);
}
play.addEventListener('pointermove',trace);
play.addEventListener('pointerup',e=>{
 if(!drag||e.pointerId!==drag.id)return;
 trace(e);
 let {first,old,moved,down,stop}=drag,i=hit(e);drag=null;
 if(k==='pic')return;
 if(moved||stop>=0){selected=-1;draw();return}
 if(kinds(k,pathTypes)){
   const line=lineAt(down);
   if(line){rubOut(line);selected=-1}
   else if(old===first)selected=-1;
   else{if(old>=0&&!s[edge(old,first)])changeLine(old,first);selected=first;ping(first)}
   draw();return;
 }
 if(i<0)return;
 if(first!==i&&(p.lines||k==='rect'))selected=first;
 tap(i);
});
play.addEventListener('pointercancel',()=>{drag=null;selected=-1;draw()});
play.addEventListener('change',e=>{
 if(e.target.dataset.choice===undefined)return;
 let i=+e.target.dataset.choice,before=s.slice();s[i]=e.target.value;commit(before,i);feedback();
});
document.addEventListener('keydown',e=>{
 if(modal.open||document.body.classList.contains('atHome'))return;
 if(e.ctrlKey&&e.key.toLowerCase()==='z'){e.preventDefault();act('undo');return}
 if(e.key==='Escape'){selected=-1;tool=k==='split'?'a':'';marks=[];draw();return}
 const active=e.target.dataset.cell;
 if(active!==undefined&&e.key.startsWith('Arrow')){
   e.preventDefault();let to=+active+({ArrowLeft:-1,ArrowRight:1,ArrowUp:-p.n,ArrowDown:p.n})[e.key];
   if(p.around(+active).includes(to))document.querySelector('[data-cell="'+to+'"]')?.focus();
 }
 let v=e.key==='Backspace'||e.key==='Delete'?'.':e.key.toUpperCase();
 if(selected>=0&&$$('[data-val]').some(a=>a.dataset.val===v))choose(v);
});
function dialogBox(title,content,style=''){
 modal.className=style;
 modal.innerHTML='<div class="modalHead"><h2 id="dialogTitle">'+title+'</h2><button class="close" data-go="close" aria-label="Close">'+icon('close')+'</button></div>'+content;
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;
}
function openGuide(step=false){
 let advice=step?(k==='pic'&&!solved(p,s)&&pictureHint()||stepAdvice(p,s)):{text:$('live').className==='retry'?$('coach').textContent:doc.hint};
 let detail=specificRule(doc);
 let instruction=k==='pic'?'Tap or drag to shade squares. Tap a shaded square to cross it out and again to clear it. Green numbers match your groups. Tap a number to examine its line.':kinds(k,shadeTypes)?'Tap an empty square to mark it. Tap again to cross it out and once more to clear it.':k==='domino'||k==='pair'||k==='bridge'?'Tap both ends of a pair to connect them. Repeat to change or remove the connection.':p.lines?'Drag between dots or tap each one in order. Go back the way you came to undo. Tap a line to rub it out.':k==='rect'?'Tap opposite corners to make a rectangle. Tap a shape to erase it.':k==='split'?'Pick a color, then tap squares to paint. Tap again to erase.':k==='story'?'Use the menus to try a choice for each friend.':cycle[k]?'Tap a tile to cycle through the choices.':'Select a square and choose a value below the board. Use the eraser to clear it.';
 marks=advice.indices||[];
 if(marks.length&&zoom!==-1)zoom=-1;
 draw();
 dialogBox(step?'One little step':'Ask Pip',
 '<div class="advice"><img src="assets/pip.webp" alt=""><p>'+esc(advice.text)+'</p></div>'+
 '<p class="guideText">'+esc(detail)+'</p><p class="guideText">'+instruction+'</p>'+
 '<div class="row">'+(step?'':'<button class="soft" data-go="step">Show a step</button>')+'<button class="green" data-go="close">'+(step&&marks.length?'See on board':'Got it')+'</button></div>'+
 '<div class="ask"><form id="ask"><input autocomplete="off" spellcheck="false" autocorrect="off" aria-label="Ask Pip about a puzzle" placeholder="Ask about a puzzle or rule…" maxlength="140" required><button class="round" aria-label="Ask">'+icon('right')+'</button></form><div id="answer" aria-live="polite"></div></div>'+
 '<small>'+ref(p)+'</small>','guide');
 $('ask').onsubmit=e=>{
    e.preventDefault();
    let a=reply(e.target.querySelector('input').value.trim(),doc,s);
    marks=a.indices||[];if(marks.length)zoom=-1;draw();
    $('answer').innerHTML=(a.doc?'<b>'+esc(a.doc.name)+'</b>':'')+'<p>'+esc(a.text)+'</p>'+(a.doc?'<small>'+ref(a.doc.p)+'</small><button class="tab" data-index="'+docs.indexOf(a.doc)+'">'+(a.doc===doc?'See board':'Play '+label(a.doc.p))+'</button>':'');
    if(a.doc===doc)$('answer').querySelector('button').onclick=e=>{e.stopPropagation();modal.close()};
    $('answer').scrollIntoView({block:'nearest'});
 };
}
function library(mode='All'){
 const cats=['All','Paths','Numbers','Patterns','Letters','Riddles','Solved'];
 dialogBox(mode==='Solved'?'My stars':byLevel?'All games':'All puzzles','<div class="tracker">'+icon('star')+' <b>'+prefs.stars.length+' / '+levels.length+' stars</b><progress max="'+levels.length+'" value="'+prefs.stars.length+'"></progress></div><label class="search">'+icon('search')+'<input autocomplete="off" spellcheck="false" autocorrect="off" type="search" id="search" aria-label="Search puzzles" placeholder="Puzzle name or number"></label><div class="filters">'+cats.map(c=>'<button data-filter="'+c+'" class="tab">'+c+'</button>').join('')+'</div><div id="results"></div><small>'+(saved?'Progress is saved in this browser.':'Storage is unavailable. Progress will last for this session.')+' <button data-go="about" class="aboutLink">About &amp; privacy</button></small>','library');
 function list(){
    $$('.filters button').forEach(a=>a.classList.toggle('on',a.dataset.filter===mode));
    let result=retrieve($('search').value.trim()).filter(d=>mode==='All'||mode===d.category||mode==='Solved'&&mark(docs.indexOf(d)));
    $('dialogTitle').textContent=mode==='Solved'?'My stars':byLevel?'All games':'All puzzles';
    const grouped=byLevel&&mode!=='Solved'&&!$('search').value.trim().match(/\d/);
    if(grouped)result=[...new Set(result.map(d=>d.p.kind))].map(kind=>docs[games.get(kind)[0]]);
    $('results').innerHTML=result.map(d=>{
      let i=docs.indexOf(d),section=d.p;
      if(grouped){
        const order=series(i),completed=order.filter(mark).length,to=nextOpen(i);
        return '<button class="item gameItem '+(k===section.kind?'current':'')+'" data-index="'+to+'"><b>'+completed+'/20</b><span>'+esc(gameName(i))+'<small>'+(completed===20?'All levels solved':'Level '+(rankOf(to)+1)+' · '+ranks[rankOf(to)])+'</small></span><progress class="miniMeter" value="'+completed+'" max="20"></progress></button>';
      }
      return '<button class="item '+(i===index?'current':'')+'" data-index="'+i+'"><b>'+label(section)+'</b><span>'+esc(d.name)+'<small>'+(byLevel?'Level '+(rankOf(i)+1)+' · '+ranks[rankOf(i)]:section.trail)+' · '+(section.kind==='story'?'Clues':section.n+' × '+section.h)+'</small></span>'+(mark(i)?icon('star'):i===index?icon('right'):'')+'</button>';
    }).join('')||'<p class="noResult">'+(mode==='Solved'?'Solve a puzzle to earn your first star!':'No matches. Try a number or another topic.')+'</p>';
    $('results').scrollTop=0;
 }
 $('search').oninput=list;
 $$('.filters button').forEach(b=>b.onclick=()=>{mode=b.dataset.filter;list()});
 list();
}
function celebrate(){
 const first=!mark(index);if(first)prefs.stars.push(index);
 save();controls();
 [0,4,7,12].forEach((v,i)=>setTimeout(()=>pluck(v,.5),145*i));
 let finish=prefs.stars.length===levels.length;
 renderRank();
 const r=rankOf(index),order=series(index),allDone=order.every(mark);
 let next=byLevel?order[r+1]:undefined;
 if(byLevel&&r===order.length-1)next=order.find(n=>!mark(n));
 const primary=!byLevel?'<button class="green" data-go="next">Next puzzle</button>':
   next!==undefined?'<button class="green" data-index="'+next+'">Level '+(rankOf(next)+1)+' · '+ranks[rankOf(next)]+'</button>':
   '<button class="green" data-go="library">Choose a game</button>';
 const secondary=byLevel&&next===undefined?'<button class="soft" data-go="home">Home</button>':'<button class="soft" data-go="library">'+(byLevel?'All games':'All puzzles')+'</button>';
 dialogBox(finish?'Grove champion!':byLevel&&allDone?'All 20 levels solved!':'You did it!',
    '<div class="bigStar">'+icon('star')+'</div><p>'+esc(doc.name)+' · '+(byLevel?'Level '+(r+1):label(p))+' solved</p>'+
    (byLevel?'<div class="winSteps"><progress value="'+order.filter(mark).length+'" max="20"></progress><b>'+order.filter(mark).length+' / 20</b></div>':'')+
    '<p class="smallprint">'+(first?'You earned a star! ':'')+prefs.stars.length+' of '+levels.length+' stars</p><div class="row">'+secondary+primary+'</div>','win');
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)for(let i=0;i<32;i++){
   let el=document.createElement('i');el.className='confetti';el.style.cssText='left:'+Math.random()*100+'%;background:'+partColors[i%4]+';animation-delay:'+Math.random()*.5+'s';modal.append(el);
 }
}
function check(){
 if(solved(p,s)){celebrate();return}
 if($('live').className==='retry'){pluck(-4);notice($('coach').textContent,4700);return}
 pluck(-4);let feedback='Keep going! A few squares still need a look.';
 if(p.lines)feedback=k==='domino'?'Check that every tile pair is used exactly once.':k==='pair'||k==='match'?'Check that each pair is joined.':k==='rail'||k==='trail'?'Check that your path matches the totals.':k==='bridge'?'Check the island counts and connect every island.':'Look for loose ends and little loops.';
 if(k==='loop'){
  let left=count(p.nodes,i=>degree(s,i)===0);
  feedback=left?left+' more '+(left===1?'dot needs':'dots need')+' a visit. Keep going!':p.nodes.some(i=>degree(s,i)!==2)?'Each dot needs exactly two lines.':'Join the smaller loops into one big loop.';
 }
 if(k==='story')feedback='Check each clue against your choices.';
 if(!p.lines&&!kinds(k,shadeTypes+' abc story')&&s.includes('.'))feedback='You still have empty squares to fill.';
 const mistake=deduction(p,s);
 if(mistake&&/twice|remov|You have marked/.test(mistake.text)){
   marks=mistake.indices;draw();return notice(mistake.text,5500);
 }
 notice(feedback+' Try a hint.',4600);
}
function act(action){
 if(action!=='check'&&action!=='sound')pluck(action==='prev'?-3:4,.32);
 switch(action){
 case 'close':modal.close();break;
 case 'home':home();break;
 case 'pick':pickLevel();break;
 case 'levels':case 'mixed':switchMode(action==='levels');break;
 case 'about':
   dialogBox('For families',
    '<p class="guideText">In Levels, choose a game and try 20 boards from Starter to Expert. Pip starts the early boards for you. Tap the level number to choose another board. Mixed switches games after every puzzle. Stars and saved moves count in both modes. Pip’s hints can show one way through a puzzle. Other solutions can work too.</p>'+
    '<p class="guideText"><b>On this device</b><br>This game stores stars, moves and sound settings in your browser. It uses no ads, accounts or analytics. Searches and questions stay on this device. Please leave names and personal details out of questions.</p>'+
    '<p class="guideText">When you play online, the hosting service handles requests to load the game and may keep technical logs. The downloaded game works offline.</p>'+
    '<p class="guideText">Made with AI assistance, including the illustrations and audio. Nunito and Lilita One are used under the SIL Open Font License.</p>'+
    '<div class="row"><button class="soft" data-go="forget">Clear progress</button><button class="green" data-go="library">Puzzles</button></div>');
   break;
 case 'forget':
   dialogBox('Clear progress?', '<p>This removes all stars and saved puzzles for all 38 games in this browser. You cannot undo it.</p><div class="row"><button class="soft" data-go="about">Cancel</button><button class="green" data-go="clear">Clear all</button></div>');
   break;
 case 'clear':
   prefs.saves={};prefs.stars=[];delete prefs.levelIndex;delete prefs.mixedIndex;openPuzzle(0);notice('Progress cleared.');break;
 case 'library':library();break;
 case 'stars':library('Solved');break;
 case 'next':advance(1);break;
 case 'prev':advance(-1);break;
 case 'undo':lastMove=-1;focusedLine=null;if(undo.length){s=undo.pop();selected=-1;marks=[];save();draw();controls();notice('')}break;
 case 'reset':focusedLine=null;lastMove=-1;if(JSON.stringify(s)!==JSON.stringify(p.initial)){commit(clone(s),1);s=clone(p.initial)}selected=-1;marks=[];save();draw();notice('Board reset. Undo brings your moves back.');break;
 case 'hint':case 'help':openGuide();break;
 case 'step':openGuide(true);break;
 case 'check':check();break;
 case 'music':case 'sound':
   prefs[action]=!prefs[action];save();controls();
   if(action==='music')prefs.music?unlock():bgm.pause();else pluck(7);
   notice($(action).title,1500);break;
 case 'domino':{
   let used=Object.keys(s).map(e=>nums(e).map(i=>p.data[i]).sort().join(''));
   dialogBox('Domino pairs','<p>Use each pair once.</p><div class="domlist">'+seq(7).map(i=>seq(7-i).map(j=>{let key=''+i+(i+j),n=count(used,c=>c===key);return '<span class="'+(n>1?'over':n?'used':'')+'">'+i+' | '+(i+j)+(n>1?' ×'+n:'')+'</span>'}).join('')).join('')+'</div><p class="smallprint">Green pairs are used. Red pairs repeat.</p>');break;
 }
 }
}
document.addEventListener('click',e=>{
 let b=e.target.closest('button');if(!b)return;
 let a=b.dataset;if(a.go!=='music')unlock();
 if(a.go)act(a.go);
 if(a.index!==undefined){if(b.classList.contains('rank')&&+a.index===index){modal.close();return}ping(+a.index);openPuzzle(+a.index)}
 if(a.val)choose(a.val);
 if(a.zoom!==undefined){zoom=+a.zoom;selected=-1;draw()}
 if(a.cell!==undefined&&e.detail===0)tap(+a.cell,true);
});
modal.addEventListener('click',e=>{if(e.target===modal){let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});
$$('[data-i]').forEach(el=>el.innerHTML=icon(el.dataset.i));
$('breeze').innerHTML=seq(34).map(i=>'<i style="left:'+(Math.random()*109)+'%;animation-delay:-'+(Math.random()*21)+'s;animation-duration:'+(10+Math.random()*16)+'s"></i>').join('');
setupRoutes();
routeToPage();
