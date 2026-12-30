// Short, user-triggered instrument gestures. No background playback.
let synth,ctx,muted=localStorage.getItem('wv.quiet')==='yes'
function ring(event='tap',part=0){
 if(muted)return
 const tones={tap:[523.25],choice:[659.25],right:[659.25,987.77],finish:[523.25,659.25,783.99,1046.5],again:[392,329.63],hint:[880,659.25],key:[440+part*55],open:[392,587.33]}[event]
 const type=['sine','triangle','sine'][part%3]
 try{
 if(window.Tone&&Tone.PolySynth){
   if(!synth){
     Tone.start().catch(()=>{})
     synth=[new Tone.PolySynth(Tone.FMSynth,{harmonicity:3.01,modulationIndex:2.1,volume:-15,envelope:{attack:.003,decay:.22,sustain:.03,release:.26},modulationEnvelope:{attack:.005,decay:.09,sustain:0,release:.1}}).toDestination(),
     new Tone.PolySynth(Tone.Synth,{oscillator:{type:'triangle'},volume:-17,envelope:{attack:.002,decay:.12,sustain:.02,release:.18}}).toDestination(),
     new Tone.PolySynth(Tone.FMSynth,{harmonicity:2,modulationIndex:.6,volume:-16,envelope:{attack:.028,decay:.28,sustain:.06,release:.32}}).toDestination()]
   }
   tones.forEach((hz,i)=>synth[part%3].triggerAttackRelease(hz,.17,Tone.now()+i*.105,.7));return
 }
 }catch{}
 try{
 ctx??=new (window.AudioContext||window.webkitAudioContext)()
 if(ctx.state==='suspended')ctx.resume()
 tones.forEach((hz,i)=>{let t=ctx.currentTime+i*.105
 for(let j of [1,2,3]){
 let wave=ctx.createOscillator(),g=ctx.createGain();wave.type=type;wave.frequency.value=hz*j
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.085/(j*j),t+(part===2?.024:.004));g.gain.exponentialRampToValueAtTime(.0001,t+[.4,.24,.55][part%3]/Math.sqrt(j));wave.connect(g).connect(ctx.destination);wave.start(t);wave.stop(t+.6)
 }})
 }catch{}
}
