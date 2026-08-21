// Web Audio API generator for subtle ambient fashion lounge & runway soundscape
class AmbientSoundEngine {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private masterGain: GainNode | null = null;
  private intervalId: number | null = null;

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.start();
      return true;
    }
  }

  public getStatus(): boolean {
    return this.isPlaying;
  }

  public start() {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.08, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);

      // Create warm low drone
      const droneOsc = this.ctx.createOscillator();
      const droneFilter = this.ctx.createBiquadFilter();
      droneFilter.type = 'lowpass';
      droneFilter.frequency.setValueAtTime(220, this.ctx.currentTime);

      droneOsc.type = 'sine';
      droneOsc.frequency.setValueAtTime(55, this.ctx.currentTime); // A1 note
      droneOsc.connect(droneFilter);
      droneFilter.connect(this.masterGain);
      droneOsc.start();

      // Subtle melodic chords
      const notes = [220, 277.18, 329.63, 440, 493.88]; // A Major / Ethereal Pentatonic
      this.intervalId = window.setInterval(() => {
        if (!this.ctx || !this.masterGain) return;
        const osc = this.ctx.createOscillator();
        const noteGain = this.ctx.createGain();
        const note = notes[Math.floor(Math.random() * notes.length)];

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(note, this.ctx.currentTime);

        noteGain.gain.setValueAtTime(0, this.ctx.currentTime);
        noteGain.gain.linearRampToValueAtTime(0.03, this.ctx.currentTime + 1.2);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 4.5);

        osc.connect(noteGain);
        noteGain.connect(this.masterGain);

        osc.start();
        osc.stop(this.ctx.currentTime + 5.0);
      }, 3200);

      this.isPlaying = true;
    } catch {
      this.isPlaying = false;
    }
  }

  public stop() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    if (this.ctx) {
      this.ctx.suspend();
    }
    this.isPlaying = false;
  }
}

export const ambientSound = new AmbientSoundEngine();
