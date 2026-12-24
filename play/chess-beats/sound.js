// Position, distance and target count become musical gestures.
const audio=(()=>{
 const settings={mute:false,effects:true,music:false,voice:false}
 let ready=false,starting,kalimba,marimba,xylo,wood,drum,pad,kick,beat,fxBus,musicBus,bar=0
 const pent=[0,2,4,7,9], hz=n=>261.625565*2**((pent[n%5]+12*Math.floor(n/5))/12)
 const soft=(type,decay,level,bus)=>new Tone.PolySynth(Tone.Synth,{volume:level,oscillator:{type},envelope:{attack:.004,decay,sustain:0,release:.12}}).connect(bus)
 async function start(){
  if(ready)return
  if(starting)return starting
  starting=(async()=>{
   if(!window.Tone)await new Promise((resolve,reject)=>{
    const js=document.createElement('script');js.src='assets/Tone.js';js.onload=resolve;js.onerror=reject;document.head.append(js)
   })
   await Tone.start()
   fxBus=new Tone.Gain(1).toDestination()
   musicBus=new Tone.Gain(0).toDestination()
   kalimba=soft('triangle',.38,-19,fxBus)
   marimba=soft('sine',.24,-13,fxBus)
   xylo=soft('sine',.55,-18,fxBus)
   wood=soft('triangle',.045,-18,fxBus)
   drum=new Tone.MembraneSynth({pitchDecay:.035,octaves:1.6,volume:-18,envelope:{attack:.003,decay:.24,sustain:0,release:.1}}).connect(fxBus)
   pad=soft('sine',2.8,-28,musicBus)
   kick=new Tone.MembraneSynth({pitchDecay:.04,octaves:2,volume:-27}).connect(musicBus)
   ready=true;sync()
  })()
  return starting
 }
 function pulse(){
  const f=hz([0,3,4,1][Math.floor(bar/4)%4])/2
  if(bar%2===0)kick.triggerAttackRelease(60,.22)
  if(bar%4===0)pad.triggerAttackRelease([f,f*1.5,f*2],2.6)
  else if(bar%2===1)pad.triggerAttackRelease(f*(bar%4===1?3:4),.35)
  bar++
 }
 function sync(){
  if(settings.mute||!settings.voice)stop()
  if(!ready)return
  const play=settings.music&&!settings.mute
  fxBus.gain.rampTo(settings.effects&&!settings.mute?1:0,.025)
  musicBus.gain.rampTo(play?1:0,.05)
  if(play&&!beat){pulse();beat=setInterval(pulse,780)}
  if(!play&&beat){clearInterval(beat);beat=null}
 }
 function toggle(k){settings[k]=!settings[k];if(k!=='mute'&&settings[k])settings.mute=false;sync();start()}
 function play(fn){if(!settings.mute&&settings.effects)start().then(()=>{if(ready&&!settings.mute&&settings.effects)fn(Tone.now())})}
 function touch(n=0){play(t=>kalimba.triggerAttackRelease(hz(n),.22,t))}
 function move(a,b,n,win=false){
  play(t=>{
   const count=jump(a,b)?3:Math.max(1,dist(a,b)),base=y(b)-1
   for(let i=0;i<count;i++)marimba.triggerAttackRelease(hz(base+i),.15,t+i*.076)
   const end=t+count*.076
   wood.triggerAttackRelease(410,.055,end)
   for(let i=0;i<n;i++)xylo.triggerAttackRelease(hz(base+3*i),.34,end+.08+i*.145)
   if(win)xylo.triggerAttackRelease([hz(base),hz(base)*1.5,hz(base)*2],.46,end+.28)
  })
 }
 let last=-1
 function miss(){play(t=>{if(t>last+.12){last=t;drum.triggerAttackRelease(82,.19,t)}})}
 function win(n){play(t=>{for(let i=0;i<Math.min(3+n,8);i++)kalimba.triggerAttackRelease(hz(2+i),.32,t+.5+i*.108)})}
 function key(n){play(t=>[marimba,kalimba,xylo][n%3].triggerAttackRelease(hz(n+2),.46,t))}
 const canTalk='speechSynthesis' in window&&'SpeechSynthesisUtterance' in window
 let speechID=0
 function stop(){speechID++;if(canTalk)speechSynthesis.cancel()}
 function read(message,once=false){
  if(!canTalk||settings.mute||!once&&!settings.voice)return
  stop()
  const id=speechID,u=new SpeechSynthesisUtterance(message.replace(/\b([a-h])([1-8])\b/g,(_,f,r)=>f.toUpperCase()+' '+r))
  const en=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang))
  u.voice=en.find(v=>/Samantha|Aria|Jenny|Zira|Serena|Veena|Google UK English Female/i.test(v.name))||en[0]||null
  u.lang=u.voice?.lang||'en-US';u.rate=.92;u.pitch=1.07
  u.onerror=()=>{if(id===speechID&&typeof notice==='function')notice('No speech voice available. You can read the instruction on the card.')}
  speechSynthesis.speak(u)
 }
 for(const name of ['pointerdown','keydown'])document.addEventListener(name,()=>start(),{once:true})
 return {settings,toggle,start,touch,move,win,miss,key,read,stop,canTalk}
})()
