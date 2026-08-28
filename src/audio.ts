class AudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isPlaying = false;
  private interval: number | null = null;
  private melodyInterval: number | null = null;

  public init() {
    if (this.ctx) return;
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    this.ctx = new AudioContextClass();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0;
    this.masterGain.connect(this.ctx.destination);
    
    this.masterGain.gain.linearRampToValueAtTime(0.4, this.ctx.currentTime + 1);
  }

  private playPluck(freq: number, type: OscillatorType, vol: number = 0.05) {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = type;
    osc.frequency.value = freq;

    gain.gain.setValueAtTime(0, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(vol, this.ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.5);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.6);
  }

  public playPop() {
    this.init();
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
    this.playPluck(800 + Math.random() * 200, 'sine', 0.06);
  }

  public playSparkle() {
    this.init();
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
    this.playPluck(1200 + Math.random() * 400, 'triangle', 0.04);
    setTimeout(() => this.playPluck(1600 + Math.random() * 200, 'triangle', 0.03), 100);
  }

  public startBGM() {
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.init();

    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    const scale = [523.25, 587.33, 659.25, 783.99, 880.00]; // C5, D5, E5, G5, A5
    
    const playCuteMelody = () => {
      if (!this.isPlaying) return;
      const freq = scale[Math.floor(Math.random() * scale.length)];
      this.playPluck(freq, 'sine', 0.02);
      
      if (Math.random() > 0.6) {
        setTimeout(() => {
          if (this.isPlaying) this.playPluck(scale[Math.floor(Math.random() * scale.length)], 'sine', 0.015);
        }, 200);
      }
      
      this.melodyInterval = window.setTimeout(playCuteMelody, Math.random() * 1000 + 800);
    };
    
    playCuteMelody();
  }

  public playSuccess() {
    if (!this.ctx || !this.masterGain) return;
    const notes = [523.25, 659.25, 783.99, 1046.50]; 
    notes.forEach((freq, i) => {
      setTimeout(() => {
        this.playPluck(freq, 'triangle', 0.06);
      }, i * 150);
    });
  }

  public stop() {
    this.isPlaying = false;
    if (this.interval) clearTimeout(this.interval);
    if (this.melodyInterval) clearTimeout(this.melodyInterval);
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 1);
    }
  }
}

export const audio = new AudioEngine();
