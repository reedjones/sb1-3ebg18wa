export class AudioController {
  private context: AudioContext | null = null;
  private masterGain: GainNode | null = null;

  initialize() {
    if (!this.context) {
      this.context = new AudioContext();
      this.masterGain = this.context.createGain();
      this.masterGain.gain.value = 0.15;
      this.masterGain.connect(this.context.destination);
    }
  }

  playClick() {
    if (!this.context || !this.masterGain) return;

    const osc = this.context.createOscillator();
    const gain = this.context.createGain();

    osc.type = 'sine';
    osc.frequency.value = 200;

    gain.gain.value = 0;
    gain.gain.linearRampToValueAtTime(0.08, this.context.currentTime + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.001, this.context.currentTime + 0.08);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(this.context.currentTime);
    osc.stop(this.context.currentTime + 0.08);
  }

  playTone(frequency: number = 300, duration: number = 0.2) {
    if (!this.context || !this.masterGain) return;

    const osc = this.context.createOscillator();
    const gain = this.context.createGain();

    osc.type = 'triangle';
    osc.frequency.value = frequency;

    gain.gain.value = 0;
    gain.gain.linearRampToValueAtTime(0.12, this.context.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, this.context.currentTime + duration);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(this.context.currentTime);
    osc.stop(this.context.currentTime + duration);
  }

  playSweep(startFreq: number = 200, endFreq: number = 600, duration: number = 0.4) {
    if (!this.context || !this.masterGain) return;

    const osc = this.context.createOscillator();
    const gain = this.context.createGain();
    const filter = this.context.createBiquadFilter();

    osc.type = 'sine';
    osc.frequency.value = startFreq;
    osc.frequency.linearRampToValueAtTime(endFreq, this.context.currentTime + duration);

    filter.type = 'lowpass';
    filter.frequency.value = 400;
    filter.frequency.linearRampToValueAtTime(1200, this.context.currentTime + duration);

    gain.gain.value = 0;
    gain.gain.linearRampToValueAtTime(0.1, this.context.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, this.context.currentTime + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(this.context.currentTime);
    osc.stop(this.context.currentTime + duration);
  }

  playDrone(frequency: number = 150, duration: number = 1.5) {
    if (!this.context || !this.masterGain) return;

    const osc = this.context.createOscillator();
    const gain = this.context.createGain();

    osc.type = 'triangle';
    osc.frequency.value = frequency;

    gain.gain.value = 0;
    gain.gain.linearRampToValueAtTime(0.08, this.context.currentTime + 0.3);
    gain.gain.linearRampToValueAtTime(0.08, this.context.currentTime + duration - 0.4);
    gain.gain.exponentialRampToValueAtTime(0.001, this.context.currentTime + duration);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(this.context.currentTime);
    osc.stop(this.context.currentTime + duration);
  }

  playBreath() {
    if (!this.context || !this.masterGain) return;

    const bufferSize = this.context.sampleRate * 0.3;
    const buffer = this.context.createBuffer(1, bufferSize, this.context.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.03;
    }

    const source = this.context.createBufferSource();
    const filter = this.context.createBiquadFilter();
    const gain = this.context.createGain();

    source.buffer = buffer;
    filter.type = 'bandpass';
    filter.frequency.value = 800;
    filter.Q.value = 2;

    gain.gain.value = 0;
    gain.gain.linearRampToValueAtTime(0.15, this.context.currentTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, this.context.currentTime + 0.3);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    source.start(this.context.currentTime);
  }

  playPulse() {
    if (!this.context || !this.masterGain) return;

    const osc = this.context.createOscillator();
    const gain = this.context.createGain();

    osc.type = 'sine';
    osc.frequency.value = 100;

    gain.gain.value = 0;
    gain.gain.linearRampToValueAtTime(0.15, this.context.currentTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, this.context.currentTime + 0.15);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(this.context.currentTime);
    osc.stop(this.context.currentTime + 0.15);
  }

  resume() {
    if (this.context?.state === 'suspended') {
      this.context.resume();
    }
  }
}

export const audioController = new AudioController();
