const worlds=[
 {title:'Double Trouble!',term:'Knight fork',hero:'knight',mark:'N',hook:'Two bullies stole my beat! Can you scare them both in one hop?',goal:'Move the white knight to attack the black king and rook in one hop.',short:'Attack both the king and rook.',free:'Jump two squares along a row or column, then one across. Try different landings.',metric:'targets',idea:'A fork attacks two pieces at once. The king must escape the check, leaving the rook behind.',clue:'Count two squares in one direction, then one across. Look for two L shapes from the landing.',reason:'The king is in check and the rook is also attacked.',falsehood:'The knight attacks along an entire row.',misread:'Counting diagonal steps or seeing only one target.',next:'Trace an L from each target and find where they meet.'},
 {title:'Hold Still!',term:'Absolute pin',hero:'rook',mark:'R',hook:'That knight keeps stealing my headphones. Can you freeze it in place?',goal:'Slide the white rook so the black knight sits between it and the black king on one clear line.',short:'Trap the knight in line with its king.',free:'Slide the rook straight. Count how many of the two rivals line up, knight first.',metric:'in line',idea:'The knight blocks a rook’s line to its king. Moving the knight would expose the king to check, so no knight jump is legal.',clue:'Trace a line from the king through the knight. Reach the far side with your rook.',reason:'A jump would leave the king in check.',falsehood:'A knight cannot jump over a rook.',misread:'Lining up the king first or leaving another blocker in the line.',next:'Trace the order rook, knight, king on a clear row or file.'},
 {title:'No Way Out!',term:'Checkmate',hero:'rook',mark:'R',hook:'The king wants an encore. Can you end the show in just one move?',goal:'Slide the white rook to attack the king with no safe escape, block or capture.',short:'Give check with no legal reply.',free:'Slide straight and count the king’s safe moves. Can you attack it when the count is zero?',metric:'escapes',idea:'Checkmate means the king is attacked and no legal reply exists. Even zero escapes is not enough without a check.',clue:'Follow the edge beside the king. Give check from far enough away that the king cannot take the rook.',reason:'The king is in check and no reply saves it.',falsehood:'The king has no moves, so check is optional.',misread:'Counting escapes without checking for an attack or a legal reply.',next:'Check the attack, each exit, captures and blocks in that order.'}
]
const stageNames=['Story','Explore','Predict','Watch','Together','Solo','The rule','Practice','Make','Complete']
const forms=['Move','Match','Build','Sort','Spot the slip','Explain','Rewind','Sequence','Sort','Rewind','Sequence','Explain']
const levelName=i=>['Easy','Medium','Hard'][Math.floor((i-5)/4)]
const notation=['N = knight, K = king, + = check, × = capture.','R = rook. Trace the line from rook to knight to king.','R = rook, # = checkmate.']
function proof(q){
 const {w,p,from,to}=q,k=at(p,'k'),n=at(p,'n'),r=at(p,'r')
 if(w===0)return 'N'+to+'+ checks '+k+' and attacks '+r+'. '+(q.reply?'After K'+q.reply+', N×'+r+' takes the rook.':'Both pieces are under attack.')
 if(w===1)return 'R'+to+' lines up '+to+' – '+n+' – '+k+'. A jump from '+n+' would expose '+k+' to check.'
 const b=moved(p,from,to),king=at(p,'K')
 const shut=squares.filter(a=>dist(a,k)===1&&!straight(a,to)).map(a=>a+(p[a]==='p'?' (pawn)':dist(a,king)===1?' (king)':' (covered)'))
 return 'R'+to+'# covers the line through '+k+'. Other exits are closed'+(shut.length?' at '+shut.join(', '):'')+'. No block or capture saves the king.'
}
function facts(q){
 let {p,w,to,from}=q,b=moved(p,from,to),k=at(p,'k'),r=at(p,'r'),n=at(p,'n')
 return [
  ['Which piece must escape first?','The king','The rook',k,'The king is in check. Saving the rook can wait.'],
  ['Which piece shields the king?','The knight','The rook',n,'The knight is the only blocker.'],
  ['What makes this the last move?','Check and no legal reply','No empty squares anywhere',k,'Check every neighbouring square and every possible block or capture.']
 ][w]
}
function describe(q,a){
 const {p,w,from}=q, b=moved(p,from,a),n=targets(b,w,a).length,k=at(p,'k')
 if(w===0)return n+' of 2 targets'
 if(w===1)return n+' of 2 in line'
 return n+' safe king move'+(n===1?'':'s')+(new Chess(fen(b,'b')).inCheck()?' · check':' · no check')
}
function lesson(q,stage,i,boss=false){
 const {w,from,to,decoy,p,falseStart}=q,L=worlds[w],k=at(p,'k'),n=at(p,'n'),r=at(p,'r')
 
 const choose=(prompt,correct,wrong,hint,square=to,after=false)=>({type:'choice',prompt,correct,options:(x(square)+y(square)+i)%2?[correct,wrong]:[wrong,correct],hint,square,after})
 const move={type:'move',prompt:L.goal,correct:to,square:to,hint:L.clue}
 const tap=(prompt,correct,hint)=>({type:'tap',prompt,correct,square:correct,hint})
 const finish={...move,prompt:'Now move the '+L.hero+'. '+L.short}
 const mark=tap(['Tap the black rook you want to win.','Tap the knight that must shield its king.','Tap the king you need to trap.'][w],[r,n,k][w],['Find the black castle tower.','Look for the black horse.','Find the dark piece with a gold crown.'][w])
 const why=choose(['Why must Black leave the rook?','Why can’t the knight jump?','Why does the game end?'][w],L.reason,L.falsehood,L.idea,[k,n,k][w],true)
 const reverse={...tap('The last move landed on '+to+'. Which ring shows a possible starting square?',from,L.hero==='knight'?'Trace an L backwards.':'Trace a straight, clear line backwards.'),reverse:true,rings:[falseStart,from]}
 const options=[to,decoy].sort()
 const match={...move,prompt:'Match the '+L.hero+' to the right ring. '+L.short,rings:options}
 if(stage===2){
  const proposed=(y(to)+x(from))%2?to:decoy,yes=proposed===to
  return [{...choose('Predict the move to '+proposed+'. Would it '+['attack both targets','freeze the knight','end the game'][w]+'?',yes?'Yes':'No',yes?'No':'Yes',L.clue,proposed),test:proposed,rings:[proposed]},
  {...move,correct:proposed,square:proposed,prompt:'Test your prediction. Move the '+L.hero+' to '+proposed+'.',test:proposed,rings:[proposed]},...(!yes?[{...finish,prompt:'That move fell short. Reset complete! '+L.goal}]:[])]
 }
 if(stage===4)return [mark,{...match,prompt:'Good eye! Now choose a ring for your '+L.hero+'. '+L.short}]
 if(stage!==7)return [move]
 const form=boss?['Explain','Rewind','Sequence','Sort','Spot the slip','Explain'][bossIndex]:forms[i-5]
 if(form==='Match')return [mark,match]
 if(form==='Build')return [{...move,type:'build',prompt:'Place the spare '+L.hero+' on a square it can reach from '+from+'. '+L.short}]
 if(form==='Sort')return [...options.map(a=>({...choose('Sort the move to '+a+'. '+L.short,a===to?'Works':'Falls short',a===to?'Falls short':'Works',L.clue,a),sample:a,rings:[a]})),finish]
 if(form==='Spot the slip')return [{...tap('Tempo says both rings work. Tap the wrong landing. '+L.short,decoy,L.clue),rings:options},finish]
 if(form==='Explain')return [move,why]
 if(form==='Rewind')return [reverse,finish]
 if(form==='Sequence'){
  if(w===0)return [move,{type:'take',after:true,prompt:'The king escaped to '+q.reply+'. Take the other target with your knight.',correct:r,square:r,hint:'Find the rook at the end of an L from '+to+'.'}]
  const f=facts(q)
  const last={...tap(w===1?'Tap the king that a knight jump would expose.':'Tap the piece giving check.',w===1?k:to,w===1?'Look beyond the knight.':'Trace the attack back from the king.'),after:true}
  return [mark,finish,choose(f[0],f[1],f[2],f[4],f[3],true),last]
 }
 return [move]
}
function solution(q,stage,i,bossNumber=-1){
 const old=bossIndex
 if(bossNumber>=0)bossIndex=bossNumber
 const seq=lesson(q,stage,i,bossNumber>=0)
 bossIndex=old
 return seq.map(s=>s.type==='choice'?s.prompt+' '+s.correct:s.type==='move'||s.type==='build'?q.from+' → '+s.correct:s.type==='take'?q.to+' × '+s.correct:'Tap '+s.correct).join(' · ')+'. '+proof(q)
}
