/**
 * Traditional Indian Instrumental Web Audio Engine (Raag Mohanam / Bhupali)
 * ---------------------------------------------------------------------------
 * Generates a gentle, auspicious tanpura drone paired with soft veena/santoor
 * plucks and warm bansuri-inspired tones entirely via the Web Audio API.
 * Starts strictly on user gesture and cleans up gracefully on toggle/unmount.
 */

// Pentatonic auspicious frequencies rooted at D#3 / D3 (Sa = 146.83 Hz - D3)
// Mohanam / Bhupali intervals: Sa (1), Re2 (9/8), Ga3 (5/4), Pa (3/2), Dha2 (5/3), Sa' (2)
const SA = 146.83; // D3 - warm, meditative pitch
const SCALE_RATIOS = [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3, 2, 9 / 4, 5 / 2, 3];

// Gentle traditional melodic phrases (indices into SCALE_RATIOS)
const PHRASES = [
  [0, 1, 2, 3, 4, 5, 4, 3, 2, 1, 0],
  [2, 3, 4, 5, 6, 5, 4, 3, 2, 3, 1, 0],
  [5, 4, 3, 2, 3, 4, 2, 1, 0],
  [0, 2, 3, 5, 4, 3, 4, 2, 1, 0],
];

class IndianInstrumentalEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.reverbNode = null;
    this.droneNodes = [];
    this.schedulerTimer = null;
    this.isPlaying = false;
    this.phraseIndex = 0;
    this.noteIndex = 0;
  }

  _createImpulseResponse(ctx, seconds = 2.6, decay = 2.4) {
    const rate = ctx.sampleRate;
    const length = Math.floor(rate * seconds);
    const impulse = ctx.createBuffer(2, length, rate);

    for (let ch = 0; ch < 2; ch += 1) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < length; i += 1) {
        const env = Math.pow(1 - i / length, decay);
        data[i] = (Math.random() * 2 - 1) * env * 0.45;
      }
    }
    return impulse;
  }

  _setupContext() {
    if (this.ctx) return;

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = "lowpass";
    lowpass.frequency.setValueAtTime(2400, ctx.currentTime);
    lowpass.Q.setValueAtTime(0.7, ctx.currentTime);

    const convolver = ctx.createConvolver();
    convolver.buffer = this._createImpulseResponse(ctx);

    const dryGain = ctx.createGain();
    dryGain.gain.setValueAtTime(0.65, ctx.currentTime);

    const wetGain = ctx.createGain();
    wetGain.gain.setValueAtTime(0.45, ctx.currentTime);

    lowpass.connect(dryGain);
    lowpass.connect(convolver);
    convolver.connect(wetGain);

    dryGain.connect(masterGain);
    wetGain.connect(masterGain);
    masterGain.connect(ctx.destination);

    this.ctx = ctx;
    this.masterGain = masterGain;
    this.inputBus = lowpass;
  }

  _startTanpuraDrone() {
    if (!this.ctx || this.droneNodes.length > 0) return;
    const now = this.ctx.currentTime;

    // Pa (G3/A3), Sa (D4), Sa (D4 detuned), Sa_low (D3)
    const droneSpecs = [
      { freq: SA * 1.5, gain: 0.045, type: "triangle" },
      { freq: SA * 2, gain: 0.055, type: "sine" },
      { freq: SA * 2 * 1.0025, gain: 0.032, type: "triangle" },
      { freq: SA, gain: 0.06, type: "sine" },
    ];

    droneSpecs.forEach((spec, idx) => {
      const osc = this.ctx.createOscillator();
      osc.type = spec.type;
      osc.frequency.setValueAtTime(spec.freq, now);

      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(spec.freq * 2.6, now);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(spec.gain, now);

      // Gentle breathing LFO to mimic plucked tanpura shimmer
      const lfo = this.ctx.createOscillator();
      lfo.type = "sine";
      lfo.frequency.setValueAtTime(0.14 + idx * 0.045, now);

      const lfoGain = this.ctx.createGain();
      lfoGain.gain.setValueAtTime(spec.gain * 0.35, now);

      lfo.connect(lfoGain);
      lfoGain.connect(gain.gain);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.inputBus);

      osc.start(now);
      lfo.start(now);

      this.droneNodes.push(osc, lfo);
    });
  }

  _stopTanpuraDrone() {
    this.droneNodes.forEach((node) => {
      try {
        node.stop();
        node.disconnect();
      } catch {
        // Ignore already-stopped nodes
      }
    });
    this.droneNodes = [];
  }

  _playVeenaPluck(freq, startTime, duration = 2.2) {
    if (!this.ctx || !this.inputBus) return;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    osc1.type = "triangle";
    osc2.type = "sine";

    osc1.frequency.setValueAtTime(freq, startTime);
    osc2.frequency.setValueAtTime(freq * 2, startTime);

    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(freq * 4.5, startTime);
    filter.frequency.exponentialRampToValueAtTime(
      Math.max(240, freq * 1.4),
      startTime + duration
    );

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(0.11, startTime + 0.035);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    const harmGain = this.ctx.createGain();
    harmGain.gain.setValueAtTime(0.28, startTime);

    osc1.connect(filter);
    osc2.connect(harmGain);
    harmGain.connect(filter);
    filter.connect(env);
    env.connect(this.inputBus);

    osc1.start(startTime);
    osc2.start(startTime);
    osc1.stop(startTime + duration + 0.05);
    osc2.stop(startTime + duration + 0.05);
  }

  _playBansuriBreath(freq, startTime, duration = 2.8) {
    if (!this.ctx || !this.inputBus) return;

    const osc = this.ctx.createOscillator();
    osc.type = "sine";
    // Subtle gamaka glide up into the note
    osc.frequency.setValueAtTime(freq * 0.96, startTime);
    osc.frequency.exponentialRampToValueAtTime(freq, startTime + 0.22);

    const vibrato = this.ctx.createOscillator();
    vibrato.frequency.setValueAtTime(4.2, startTime);
    const vibGain = this.ctx.createGain();
    vibGain.gain.setValueAtTime(2.5, startTime);
    vibrato.connect(vibGain);
    vibGain.connect(osc.frequency);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(0.055, startTime + 0.45);
    env.gain.linearRampToValueAtTime(0.04, startTime + duration * 0.65);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(env);
    env.connect(this.inputBus);

    osc.start(startTime);
    vibrato.start(startTime);
    osc.stop(startTime + duration + 0.05);
    vibrato.stop(startTime + duration + 0.05);
  }

  _scheduleNextNote() {
    if (!this.isPlaying || !this.ctx) return;

    const phrase = PHRASES[this.phraseIndex % PHRASES.length];
    const ratioIdx = phrase[this.noteIndex % phrase.length];
    const freq = SA * 2 * SCALE_RATIOS[ratioIdx];
    const now = this.ctx.currentTime + 0.06;

    this._playVeenaPluck(freq, now, 2.3);

    // Every 3rd note, add a soft bansuri breath counter-tone
    if (this.noteIndex % 3 === 0) {
      this._playBansuriBreath(freq, now + 0.12, 2.7);
    }

    this.noteIndex += 1;
    let delayMs = 950 + (this.noteIndex % 2 === 0 ? 250 : 0);

    if (this.noteIndex >= phrase.length) {
      this.noteIndex = 0;
      this.phraseIndex += 1;
      delayMs = 2100; // Peaceful pause between phrases
    }

    this.schedulerTimer = window.setTimeout(() => {
      this._scheduleNextNote();
    }, delayMs);
  }

  async start() {
    this._setupContext();
    if (!this.ctx) return false;

    if (this.ctx.state === "suspended") {
      try {
        await Promise.race([
          this.ctx.resume(),
          new Promise((resolve) => window.setTimeout(resolve, 120)),
        ]);
      } catch {
        return false;
      }
    }

    if (this.ctx.state !== "running") {
      return false;
    }

    if (this.isPlaying) return true;
    this.isPlaying = true;

    const now = this.ctx.currentTime;
    this._startTanpuraDrone();
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(
      Math.max(0.0001, this.masterGain.gain.value),
      now
    );
    this.masterGain.gain.linearRampToValueAtTime(0.55, now + 1.4);

    this._scheduleNextNote();
    return true;
  }

  stop() {
    if (!this.ctx || !this.isPlaying) return;
    this.isPlaying = false;

    if (this.schedulerTimer) {
      window.clearTimeout(this.schedulerTimer);
      this.schedulerTimer = null;
    }

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
    this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.7);

    window.setTimeout(() => {
      if (!this.isPlaying) {
        this._stopTanpuraDrone();
      }
    }, 750);
  }
}

export const indianAudio = new IndianInstrumentalEngine();
