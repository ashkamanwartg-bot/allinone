import {speakText} from './math.js'
import {read,save} from './progress.js'
export const audio=read('mix',v=>['beat','fx','voice'].every(k=>v[k]>=0&&v[k]<=1))||{mute:false,beat:.14,fx:.65,voice:.85}
let synth,ctx,started=false,metronome,playing,duck=false,streak=0
const scale=[261.63,293.66,329.63,392,440]
export function update(){save('mix',audio);if(audio.mute)quiet()}
export function init(){
 if(audio.mute)return
 if(!started){
 try{if(window.Tone){
 Tone.start().catch(()=>{});synth=new Tone.PolySynth(Tone.Synth,{oscillator:{type:'sine'},envelope:{attack:.006,decay:.17,sustain:.13,release:.24}}).toDestination()
 }}catch{synth=null}
 try{ctx=window.Tone?.getContext?.().rawContext||new AudioContext();started=true}catch{}
 }
 if(ctx?.state==='suspended')ctx.resume().catch(()=>{})
 if(!metronome)metronome=setInterval(()=>{if(!document.hidden&&document.querySelector('.lesson')&&!playing&&!audio.mute&&audio.beat>0)sound(65.41,.13,audio.beat*(duck?.06:.35),true)},750)
}
function sound(freq,len,vol,wood=false){
 if(audio.mute||!started||!vol||document.hidden)return
 try{
 if(!wood&&synth){synth.triggerAttackRelease(freq,len,undefined,vol*.58);return}
 const osc=ctx.createOscillator(),g=ctx.createGain(),at=ctx.currentTime
 osc.type=wood?'triangle':'sine';osc.frequency.setValueAtTime(freq,at)
 if(wood)osc.frequency.exponentialRampToValueAtTime(freq*.52,at+len)
 g.gain.setValueAtTime(.0001,at);g.gain.linearRampToValueAtTime(vol*.5,at+.006);g.gain.exponentialRampToValueAtTime(.0001,at+len+.06)
 osc.connect(g).connect(ctx.destination);osc.start(at);osc.stop(at+len+.08)
 }catch{}
}
export function ring(i=0){sound(scale[i%5]*(i>=5?2:1),.23,audio.fx)}
export function verdict(ok){if(ok)ring(streak++%5);else{streak=0;sound(270,.055,audio.fx*.45,true)}}
export function speak(text){
 if(!window.speechSynthesis||audio.mute)return
 speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(speakText(text))
 u.lang='en-US';u.volume=Number(audio.voice);u.rate=.85;u.onstart=()=>duck=true;u.onend=u.onerror=()=>duck=false
 speechSynthesis.speak(u)
}
export function loop(parts,show){
 if(playing){stopLoop();return}
 const start=performance.now();let last=-1
 playing=setInterval(()=>{
 const t=(performance.now()-start)/3000,pos=t%1
 let edge=0,i=parts.findIndex(([a,b])=>(edge+=a/b)>pos)
 if(i!==last){ring([0,2,4][i]||0);last=i}
 show(pos)
 },22)
}
export function stopLoop(){clearInterval(playing);playing=null}
export function quiet(){stopLoop();window.speechSynthesis?.cancel();duck=false;try{synth?.releaseAll()}catch{}}
