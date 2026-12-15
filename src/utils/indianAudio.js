/**
 * Traditional Indian Instrumental Web Audio Engine (Raag Mohanam / Bhupali)
 * ---------------------------------------------------------------------------
 * Generates a warm tanpura drone paired with soft veena/santoor plucks and
 * gentle bansuri-inspired tones via the Web Audio API.
 * Attempts immediate playback on open and syncs via AudioContext `statechange`
 * so any browser-enforced first-gesture unlock starts audio cleanly.
 */

const SA = 146.83; // D3 - warm, meditative pitch
const SCALE_RATIOS = [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3, 2, 9 / 4, 5 / 2, 3];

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
    this.inputBus = null;
    this.droneNodes = [];
    this.schedulerTimer = null;
    this.isPlaying = false;
    this.wantsPlay = false;
    this.phraseIndex = 0;
    this.noteIndex = 0;
    this.listeners = new Set();
  }

  subscribe(listener) {
    this.listeners.add(listener);
    listener(this.isPlaying);
    return () => this.listeners.delete(listener);
  }

  _notify() {
    for (const listener of this.listeners) {
      listener(this.isPlaying);
    }
  }

  _createImpulseResponse(ctx, seconds = 2.2, decay = 2.6) {
    const rate = ctx.sampleRate;
    const length = Math.floor(rate * seconds);
    const impulse = ctx.createBuffer(2, length, rate);

    for (let ch = 0; ch < 2; ch += 1) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < length; i += 1) {
        const env = Math.pow(1 - i / length, decay);
        data[i] = (Math.random() * 2 - 1) * env * 0.42;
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

    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-16, ctx.currentTime);
    compressor.knee.setValueAtTime(18, ctx.currentTime);
    compressor.ratio.setValueAtTime(3, ctx.currentTime);

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = "lowpass";
    lowpass.frequency.setValueAtTime(2800, ctx.currentTime);
    lowpass.Q.setValueAtTime(0.6, ctx.currentTime);

    const convolver = ctx.createConvolver();
    convolver.buffer = this._createImpulseResponse(ctx);

    const dryGain = ctx.createGain();
    dryGain.gain.setValueAtTime(0.75, ctx.currentTime);

    const wetGain = ctx.createGain();
    wetGain.gain.setValueAtTime(0.4, ctx.currentTime);

    lowpass.connect(dryGain);
    lowpass.connect(convolver);
    convolver.connect(wetGain);

    dryGain.connect(masterGain);
    wetGain.connect(masterGain);
    masterGain.connect(compressor);
    compressor.connect(ctx.destination);

    ctx.onstatechange = () => {
      if (ctx.state === "running" && this.wantsPlay && !this.isPlaying) {
        this._beginPlayback();
      } else if (ctx.state !== "running" && this.isPlaying) {
        this.isPlaying = false;
        this._notify();
      }
    };

    this.ctx = ctx;
    this.masterGain = masterGain;
    this.inputBus = lowpass;
  }

  _startTanpuraDrone() {
    if (!this.ctx || this.droneNodes.length > 0) return;
    const now = this.ctx.currentTime;

    const droneSpecs = [
      { freq: SA * 1.5, gain: 0.075, type: "triangle" },
      { freq: SA * 2, gain: 0.095, type: "sine" },
      { freq: SA * 2 * 1.0025, gain: 0.055, type: "triangle" },
      { freq: SA, gain: 0.1, type: "sine" },
    ];

    droneSpecs.forEach((spec, idx) => {
      const osc = this.ctx.createOscillator();
      osc.type = spec.type;
      osc.frequency.setValueAtTime(spec.freq, now);

      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(spec.freq * 2.8, now);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(spec.gain, now);

      const lfo = this.ctx.createOscillator();
      lfo.type = "sine";
      lfo.frequency.setValueAtTime(0.14 + idx * 0.045, now);

      const lfoGain = this.ctx.createGain();
      lfoGain.gain.setValueAtTime(spec.gain * 0.3, now);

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
    filter.frequency.setValueAtTime(freq * 4.8, startTime);
    filter.frequency.exponentialRampToValueAtTime(
      Math.max(260, freq * 1.5),
      startTime + duration
    );

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(0.22, startTime + 0.03);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    const harmGain = this.ctx.createGain();
    harmGain.gain.setValueAtTime(0.32, startTime);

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

  _playBansuriBreath(freq, startTime, duration = 2.7) {
    if (!this.ctx || !this.inputBus) return;

    const osc = this.ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq * 0.96, startTime);
    osc.frequency.exponentialRampToValueAtTime(freq, startTime + 0.2);

    const vibrato = this.ctx.createOscillator();
    vibrato.frequency.setValueAtTime(4.2, startTime);
    const vibGain = this.ctx.createGain();
    vibGain.gain.setValueAtTime(2.6, startTime);
    vibrato.connect(vibGain);
    vibGain.connect(osc.frequency);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(0.11, startTime + 0.4);
    env.gain.linearRampToValueAtTime(0.08, startTime + duration * 0.65);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(env);
    env.connect(this.inputBus);

    osc.start(startTime);
    vibrato.start(startTime);
    osc.stop(startTime + duration + 0.05);
    vibrato.stop(startTime + duration + 0.05);
  }

  _scheduleNextNote() {
    if (!this.isPlaying || !this.ctx || this.ctx.state !== "running") return;

    const phrase = PHRASES[this.phraseIndex % PHRASES.length];
    const ratioIdx = phrase[this.noteIndex % phrase.length];
    const freq = SA * 2 * SCALE_RATIOS[ratioIdx];
    const now = this.ctx.currentTime + 0.04;

    this._playVeenaPluck(freq, now, 2.3);

    if (this.noteIndex % 3 === 0) {
      this._playBansuriBreath(freq, now + 0.1, 2.7);
    }

    this.noteIndex += 1;
    let delayMs = 920 + (this.noteIndex % 2 === 0 ? 220 : 0);

    if (this.noteIndex >= phrase.length) {
      this.noteIndex = 0;
      this.phraseIndex += 1;
      delayMs = 1900;
    }

    this.schedulerTimer = window.setTimeout(() => {
      this._scheduleNextNote();
    }, delayMs);
  }

  _beginPlayback() {
    if (!this.ctx || this.isPlaying || !this.wantsPlay) return;
    if (this.ctx.state !== "running") return;

    this.isPlaying = true;
    const now = this.ctx.currentTime;
    this._startTanpuraDrone();

    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(
      Math.max(0.0001, this.masterGain.gain.value),
      now
    );
    this.masterGain.gain.linearRampToValueAtTime(0.85, now + 0.65);

    this._scheduleNextNote();
    this._notify();
  }

  /**
   * Synchronously initiates AudioContext + resume() within the caller's
   * activation frame so Safari and Chrome treat it as a valid user gesture.
   */
  start() {
    this.wantsPlay = true;
    this._setupContext();
    if (!this.ctx) return Promise.resolve(false);

    if (this.ctx.state === "running") {
      this._beginPlayback();
      return Promise.resolve(true);
    }

    return this.ctx
      .resume()
      .then(() => {
        if (this.ctx && this.ctx.state === "running" && this.wantsPlay) {
          this._beginPlayback();
          return true;
        }
        return false;
      })
      .catch(() => false);
  }

  stop() {
    this.wantsPlay = false;

    if (this.schedulerTimer) {
      window.clearTimeout(this.schedulerTimer);
      this.schedulerTimer = null;
    }

    if (!this.ctx) {
      this.isPlaying = false;
      this._notify();
      return;
    }

    this.isPlaying = false;
    this._notify();

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
    this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.55);

    window.setTimeout(() => {
      if (!this.isPlaying && !this.wantsPlay) {
        this._stopTanpuraDrone();
      }
    }, 600);
  }
}

export const indianAudio = new IndianInstrumentalEngine();
