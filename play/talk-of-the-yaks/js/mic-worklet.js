/* Runs on the audio thread: hands the microphone samples to the page in small blocks. Nothing is sent anywhere. */
class Tap extends AudioWorkletProcessor {
  constructor() { super(); this.b = new Float32Array(1024); this.n = 0; }
  process(inputs) { const x = inputs[0] && inputs[0][0]; if (x) for (let i = 0; i < x.length; i++) { this.b[this.n++] = x[i]; if (this.n === 1024) { this.port.postMessage(this.b, [this.b.buffer]); this.b = new Float32Array(1024); this.n = 0; } } return true; }
}
registerProcessor('yak-tap', Tap);
