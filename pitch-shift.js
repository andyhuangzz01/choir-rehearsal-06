import createStretch from './stretch-core.js';

// One live, mono stream, downstream of both faders. The media element is
// always the clock. Consume and emit exactly one sample per audio frame.
class ChoirPitch extends AudioWorkletProcessor {
  constructor() {
    super();
    this.shift = 0;
    this.mix = 0;
    this.fadeStep = 1 / (.025 * sampleRate);
    this.warmup = 0;
    this.silence = 0;
    this.port.onmessage = ({data}) => {
      const n = data.semitones;
      if (!this.engine || !Number.isInteger(n) || Math.abs(n) > 6) return;
      if (n && !this.shift && !this.mix) {
        this.engine._reset();
        this.warmup = this.latency;
        // On a cold start, wait for the pitched audio instead of leaking
        // the first syllable in the original key.
        if (!data.playing) this.mix = 1;
      }
      if (n) this.engine._setTransposeSemitones(n, 8000 / sampleRate);
      this.shift = n;
      if (!n) this.warmup = 0;
    };
    createStretch().then(engine => {
      // Stagger the analysis across callbacks on low-power phones.
      engine._configure(1, Math.round(.100 * sampleRate), Math.round(.020 * sampleRate), true);
      this.latency = engine._inputLatency() + engine._outputLatency();
      this.capacity = Math.max(2048, this.latency);
      this.offset = engine._setBuffers(1, this.capacity) / 4;
      this.engine = engine;
      this.heap = new Float32Array(engine.HEAP8.buffer);
      this.port.postMessage({latency: this.latency / sampleRate});
    }).catch(() => this.port.postMessage({error: true}));
  }

  process(inputs, outputs) {
    const input = inputs[0][0], out = outputs[0][0];
    if (!out) return true;
    // Exact bypass, no DSP and no extra latency at original pitch.
    if (!this.engine || (!this.shift && !this.mix)) {
      if (input) out.set(input);
      return true;
    }
    const size = out.length;
    if (size > this.capacity) throw new Error('Audio block too large');
    // Drain the latency and overlaps, then idle while paused or muted.
    let quiet = true;
    if (input) {
      for (let i = 0; i < size; ++i) {
        if (input[i] !== 0) { quiet = false; break; }
      }
    }
    this.silence = quiet ? this.silence + size : 0;
    if (this.silence > 3 * this.latency) {
      this.mix = this.shift ? 1 : 0;
      this.warmup = 0;
      return true;
    }
    const heap = this.heap;
    if (input) heap.set(input, this.offset);
    else heap.fill(0, this.offset, this.offset + size);
    this.engine._process(size, size);
    if (heap.buffer !== this.engine.HEAP8.buffer) this.heap = new Float32Array(this.engine.HEAP8.buffer);
    const data = this.heap, start = this.offset + this.capacity;
    let mix = this.mix;
    for (let i = 0; i < size; ++i) {
      if (this.warmup > 0) this.warmup--;
      else if (this.shift) mix = Math.min(1, mix + this.fadeStep);
      else mix = Math.max(0, mix - this.fadeStep);
      out[i] = mix * data[start + i] + (1 - mix) * (input ? input[i] : 0);
    }
    this.mix = mix;
    return true;
  }
}
registerProcessor('choir-pitch', ChoirPitch);
