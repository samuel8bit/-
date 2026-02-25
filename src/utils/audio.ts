class AudioController {
  private ctx: AudioContext | null = null;
  private isPlayingBgm = false;
  private bgmTimeout: number | null = null;

  init() {
    if (!this.ctx) {
      this.ctx = new (
        window.AudioContext || (window as any).webkitAudioContext
      )();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  playBGM() {
    if (!this.ctx) this.init();
    if (this.isPlayingBgm) return;
    this.isPlayingBgm = true;

    const playNote = (freq: number, time: number, duration: number) => {
      if (!this.ctx || !this.isPlayingBgm) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.value = freq;

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      gain.gain.setValueAtTime(0, time);
      gain.gain.linearRampToValueAtTime(0.05, time + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

      osc.start(time);
      osc.stop(time + duration);
    };

    const melody = [
      { f: 523.25, d: 0.15 }, // C5
      { f: 659.25, d: 0.15 }, // E5
      { f: 783.99, d: 0.3 }, // G5
      { f: 659.25, d: 0.15 }, // E5
      { f: 523.25, d: 0.15 }, // C5
      { f: 783.99, d: 0.3 }, // G5
      { f: 880.0, d: 0.15 }, // A5
      { f: 783.99, d: 0.15 }, // G5
      { f: 659.25, d: 0.15 }, // E5
      { f: 523.25, d: 0.15 }, // C5
      { f: 587.33, d: 0.3 }, // D5
      { f: 0, d: 0.15 }, // Rest
    ];

    let startTime = this.ctx!.currentTime + 0.1;

    const schedule = () => {
      if (!this.isPlayingBgm) return;
      let time = startTime;
      for (let i = 0; i < melody.length; i++) {
        if (melody[i].f > 0) {
          playNote(melody[i].f, time, melody[i].d * 0.8);
        }
        time += melody[i].d;
      }
      startTime = time;
      this.bgmTimeout = window.setTimeout(
        schedule,
        (startTime - this.ctx!.currentTime - 0.5) * 1000,
      );
    };
    schedule();
  }

  stopBGM() {
    this.isPlayingBgm = false;
    if (this.bgmTimeout) {
      clearTimeout(this.bgmTimeout);
      this.bgmTimeout = null;
    }
  }

  playCoin() {
    if (!this.ctx) this.init();
    const t = this.ctx!.currentTime;
    const osc = this.ctx!.createOscillator();
    const gain = this.ctx!.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(987.77, t); // B5
    osc.frequency.setValueAtTime(1318.51, t + 0.1); // E6

    osc.connect(gain);
    gain.connect(this.ctx!.destination);

    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.1, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.3);

    osc.start(t);
    osc.stop(t + 0.3);
  }

  playBomb() {
    if (!this.ctx) this.init();
    const t = this.ctx!.currentTime;
    const osc = this.ctx!.createOscillator();
    const gain = this.ctx!.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(150, t);
    osc.frequency.exponentialRampToValueAtTime(40, t + 0.3);

    osc.connect(gain);
    gain.connect(this.ctx!.destination);

    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.1, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.3);

    osc.start(t);
    osc.stop(t + 0.3);
  }

  playWin() {
    if (!this.ctx) this.init();
    const t = this.ctx!.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      osc.type = "square";
      osc.frequency.value = freq;

      osc.connect(gain);
      gain.connect(this.ctx!.destination);

      const time = t + i * 0.1;
      gain.gain.setValueAtTime(0, time);
      gain.gain.linearRampToValueAtTime(0.05, time + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.3);

      osc.start(time);
      osc.stop(time + 0.3);
    });
  }
}

export const audio = new AudioController();
