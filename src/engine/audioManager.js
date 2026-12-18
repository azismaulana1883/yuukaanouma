// Audio Manager for Umapyoi Densetsu (2021) BGM + Procedural Web Audio Race SFX

class RaceAudioManager {
  constructor() {
    this.bgm = null;
    this.audioCtx = null;
    this.volume = 0.55;
    this.muted = false;
    this.customUrl = null;
    this.defaultPath = '/audio/umapyoi-densetsu-2021.mp3';
    this.hasBgmFile = false;
    this.tensionInterval = null;
    this.isFinalStretch = false;
  }

  ensureContext() {
    if (!this.audioCtx && typeof window !== 'undefined') {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) this.audioCtx = new Ctx();
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => {});
    }
    return this.audioCtx;
  }

  initBgm(srcUrl) {
    if (this.bgm) {
      this.bgm.pause();
      this.bgm = null;
    }
    const url = srcUrl || this.customUrl || this.defaultPath;
    const audio = new Audio(url);
    audio.loop = true;
    audio.volume = this.muted ? 0 : this.volume;
    audio.addEventListener('canplaythrough', () => {
      this.hasBgmFile = true;
    });
    audio.addEventListener('error', () => {
      this.hasBgmFile = false;
    });
    this.bgm = audio;
    return audio;
  }

  setCustomAudioFile(file) {
    if (this.customUrl) {
      URL.revokeObjectURL(this.customUrl);
    }
    this.customUrl = URL.createObjectURL(file);
    this.hasBgmFile = true;
    this.initBgm(this.customUrl);
    return file.name;
  }

  playBgm() {
    this.stopFinalStretchTension();
    if (!this.bgm) this.initBgm();
    if (this.bgm) {
      this.bgm.currentTime = 0;
      this.bgm.playbackRate = 1.0;
      this.bgm.volume = this.muted ? 0 : this.volume;
      this.bgm.play().catch(() => {
        // Autoplay or missing file handled gracefully
      });
    }
  }

  stopBgm() {
    this.stopFinalStretchTension();
    if (this.bgm) {
      this.bgm.pause();
      this.bgm.playbackRate = 1.0;
    }
  }

  // Final 100m (~progress >= 0.85): tense rhythmic heartbeat/percussion + faster BGM tempo
  startFinalStretchTension() {
    if (this.isFinalStretch) return;
    this.isFinalStretch = true;

    if (this.bgm) {
      this.bgm.playbackRate = 1.12;
    }

    const pulseBeat = () => {
      if (this.muted || !this.isFinalStretch) return;
      const ctx = this.ensureContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      // Double heartbeat / timpani thump
      [0, 0.14].forEach((offset, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(idx === 0 ? 92 : 76, now + offset);
        osc.frequency.exponentialRampToValueAtTime(38, now + offset + 0.12);
        gain.gain.setValueAtTime(0.24 * this.volume, now + offset);
        gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.14);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + offset);
        osc.stop(now + offset + 0.15);
      });

      // Tense high-hat / snare tick
      const tick = ctx.createOscillator();
      const tickGain = ctx.createGain();
      tick.type = 'triangle';
      tick.frequency.setValueAtTime(660, now + 0.24);
      tickGain.gain.setValueAtTime(0.07 * this.volume, now + 0.24);
      tickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
      tick.connect(tickGain);
      tickGain.connect(ctx.destination);
      tick.start(now + 0.24);
      tick.stop(now + 0.31);
    };

    pulseBeat();
    this.tensionInterval = setInterval(pulseBeat, 440);
  }

  stopFinalStretchTension() {
    this.isFinalStretch = false;
    if (this.tensionInterval) {
      clearInterval(this.tensionInterval);
      this.tensionInterval = null;
    }
    if (this.bgm) {
      this.bgm.playbackRate = 1.0;
    }
  }

  setVolume(val) {
    this.volume = val;
    if (this.bgm) {
      this.bgm.volume = this.muted ? 0 : this.volume;
    }
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.bgm) {
      this.bgm.volume = this.muted ? 0 : this.volume;
    }
  }

  // Procedural SFX: Starting Gate Bell
  playGateBell() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    [880, 1320].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.04);
      gain.gain.setValueAtTime(0.22 * this.volume, now + idx * 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.04);
      osc.stop(now + 0.6);
    });
  }

  // Procedural SFX: Skill Activation Chime
  playSkillChime(isGold = false) {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = isGold ? [587.33, 783.99, 1046.5] : [523.25, 659.25];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.06);
      gain.gain.setValueAtTime(0.11 * this.volume, now + i * 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.06);
      osc.stop(now + i * 0.06 + 0.28);
    });
  }

  // Procedural SFX: Finish Line Fanfare
  playFinishFanfare() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.09);
      gain.gain.setValueAtTime(0.16 * this.volume, now + i * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.09 + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.09);
      osc.stop(now + i * 0.09 + 0.48);
    });
  }
}

export const audioManager = new RaceAudioManager();
