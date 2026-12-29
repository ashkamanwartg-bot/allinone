import {board,mix,rng} from './logic.js'
const stations=[
['Glasswater','A ferry bell rings twice across the fog.','tide clock','harbor chart','brass telescope','ferry pass','dock gate','diving medal','shell brooch','silver compass','harbor pilot','ferry inspector'],
['Kite Hill','The last funicular sways above the rooftops.','wind vane','summit map','signal kite','summit pass','cable car door','climbing trophy','copper whistle','weather diary','cable operator','tower keeper'],
['Lark Arcade','The shopping arcade is shuttered except for a tiny toy shop.','music box','toy blueprint','porcelain fox','arcade permit','shop hatch','clockwork horse','jade marble','puppet crown','toy designer','watch repairer'],
['Copper Vale','A row of empty ore carts rattles in the wind.','mining lamp','tunnel plan','quartz geode','quarry pass','mine lift','gold nugget','iron key','silver ingot','mine surveyor','union secretary'],
['Violet Pier','The carousel lights flicker through a bank of sea mist.','carousel bell','pier plan','painted seahorse','ride token','mirror maze door','crystal swan','prize rosette','fortune wheel','fairground boss','pier accountant'],
['Northlight','Aurora lights shimmer on the roof of the observatory.','star clock','lunar sketch','glass prism','night pass','dome shutter','meteorite','comet pin','star atlas','astronomer','telescope maker'],
['Mossgate','A misting pipe hisses inside the glasshouse.','rain gauge','garden design','orchid cutting','garden pass','hothouse door','rare seed pod','amber beetle','pressed fern','botanist','garden curator'],
['Sable Stage','The curtain has fallen. A single work light still burns.','stage gong','costume sketch','painted mask','balcony ticket','stage door','silver baton','velvet glove','opening score','conductor','playwright'],
['Frostmarket','The ice festival has shut its gates for the night.','ice lantern','ice maze map','carved stag','market license','cold room door','glass snowflake','blue scarf','festival seal','ice sculptor','winter games judge'],
['Paperbridge','The printing presses fall silent one by one.','press timer','cover design','lead type tray','print permit','archive door','first edition','ink stamp','signed manuscript','city editor','bookbinder']
]
const leads=['A silent minute','The reversed proof','Under glass','Counterfeit','After the lock','An empty stand','Lost property','The wrong delivery']
const schemes=[
 [o=>`The station’s ${o} has vanished. Its display was opened with a travel pass. A pressure strip caught the exact minute.`,o=>`A parcel tag in the left-luggage drawer leads to the ${o}, wrapped in a folded timetable.`],
 [o=>`Someone replaced the original ${o} with a mirror image. The copy desk recorded the swap to the minute.`,o=>`A backwards signature on a second print gives the trick away. The real ${o} is safe under the press.`],
 [o=>`A collector’s ${o} disappeared from a sealed exhibit. The glass logged one opening during check-in.`,o=>`A glint behind a loose panel reveals the missing ${o}. The thief had planned to collect it tomorrow.`],
 [o=>`A forged ${o} slipped through the barrier. The reader saved the time of the scan, but the name was lost.`,o=>`A ticket punch with a chipped tooth made the uneven holes in the forged ${o}. The barrier has a new lock tonight.`],
 [o=>`Someone unlocked the ${o} after closing. The bolt and the ticket reader share a clock. One entry turned the bolt.`,o=>`A fresh scratch reveals a hidden latch on the ${o}. A shortcut to the platform caused the whole alarm.`],
 [o=>`The ${o} was taken from its stand during a blackout. A battery-powered scale saved the minute its weight dropped.`,o=>`The guard finds the ${o} in a hollow bench just as the departure whistle sounds.`],
 [o=>`An unsigned note asks for the owner of a ${o}. A photo shows it falling from a coat at the gate. Only the time is legible.`,o=>`A careful look reveals an initial stitched inside the coat. The ${o} goes straight back to its owner.`],
 [o=>`The ${o} is on the wrong train. A traveler switched the address labels at the gate. A platform camera captured the minute.`,o=>`Two labels peeled apart at the corners. A quick call puts the ${o} on the correct train.`],
]
export const cast='Ada Lio Noor Tess Ivo Max Kit Rhea Finn Wren Zia Eli Mara Nico June Paz Otto Bea Lark Ori Sol Eve Remy Taj Pia Joy Lin Lou Ezra Uma'.split(' ')
export const badges=['Sun','Leaf','Moon','Star','Wave','Bolt']
export function short(id){
 let district=id%10,row=Math.floor(id/10),[place,setting,...items]=stations[district],thing=items[row]
 return {id,place,setting,thing,title:row<8?thing.replace(/^./,s=>s.toUpperCase()):leads[row]+' at '+place,episode:leads[row],dark:row>7}
}
export function dossier(id){
 const info=short(id),r=rng(697*id+83),n=id<20?3:id<60?4:5,people=mix(cast,r).slice(0,n),tokens=mix(badges,r).slice(0,n),target=Math.floor(r()*n)
 const {answer,clues}=board(id,n),row=Math.floor(id/10),first=Math.floor(r()*48)+4
 let eventMinute=target
 for(let j=0;j<n;j++){
  if(!clues.some(([kind,who,time])=>kind==='at'&&who<n&&time===eventMinute))break
  eventMinute=(eventMinute+1)%n
 }
 const times=Array.from({length:n},(_,i)=>'11:'+String(first+i).padStart(2,'0'))
 const labels=people.concat(tokens.map(s=>'the '+s+' ticket'))
 const [event,ending]=schemes[row].map(fn=>fn(info.thing))
 return {...info,n,people,tokens,target:eventMinute,answer,clues,times,labels,event,ending}
}