// Small musical sounds for taps, right answers, hints and stars. Nothing plays while the learner is speaking.
const Sound=(()=>{
  let ctx,out,on=safeRead('sound',true);
  const scale=[523.25,587.33,659.25,783.99,880,1046.5];
  let step=0;
  function ready(){
    if(!on)return false;
    try{
      if(!ctx){ctx=new (window.AudioContext||window.webkitAudioContext)();out=ctx.createGain();out.gain.value=.22;out.connect(ctx.destination)}
      if(ctx.state==='suspended')ctx.resume();
      return true;
    }catch{return false}
  }
  function note(freq,at=0,len=.45,vol=1,type='sine'){
    const t=ctx.currentTime+at,g=ctx.createGain();
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.008);g.gain.exponentialRampToValueAtTime(.001,t+len);g.connect(out);
    [[1,1],[3,.18]].forEach(([m,v])=>{const o=ctx.createOscillator(),k=ctx.createGain();o.type=type;o.frequency.value=freq*m;k.gain.value=v;o.connect(k);k.connect(g);o.start(t);o.stop(t+len+.05)});
  }
  return{
    get on(){return on},
    toggle(){on=!on;save('sound',on);if(on)this.right();return on},
    tap(){if(ready())note(scale[step++%scale.length]/2,0,.25,.5)},
    hint(){if(ready()){note(329.63,0,.3,.5);note(293.66,.13,.4,.5)}},
    right(){if(ready())[523.25,659.25,783.99].forEach((f,i)=>note(f,i*.08,.6,.7))},
    star(){if(ready())[523.25,659.25,783.99,1046.5].forEach((f,i)=>note(f,i*.09,.7,.75))},
    level(){if(ready()){[392,523.25,659.25,783.99,1046.5,1318.5].forEach((f,i)=>note(f,i*.1,.9,.7));[523.25,659.25,783.99].forEach(f=>note(f,.7,1.6,.45))}},
    spin(n){if(ready())note(scale[n%scale.length],0,.18,.5)}
  };
})();
