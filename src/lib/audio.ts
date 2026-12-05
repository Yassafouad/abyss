"use client";

type AudioConfig = {
  enabled: boolean;
  ambientVolume: number;
  interfaceVolume: number;
};

class AbyssAudio {
  private context: AudioContext | null = null;
  private master: GainNode | null = null;
  private ambientBus: GainNode | null = null;
  private interfaceBus: GainNode | null = null;
  private ambientSource: AudioBufferSourceNode | null = null;
  private droneNodes: OscillatorNode[] = [];
  private bubbleTimer: ReturnType<typeof setTimeout> | null = null;
  private config: AudioConfig = {
    enabled: false,
    ambientVolume: 0.4,
    interfaceVolume: 0.55,
  };

  get isRunning() {
    return this.context?.state === "running";
  }

  configure(config: Partial<AudioConfig>) {
    this.config = { ...this.config, ...config };
    if (!this.context || !this.master || !this.ambientBus || !this.interfaceBus) return;
    const now = this.context.currentTime;
    this.master.gain.setTargetAtTime(this.config.enabled ? 1 : 0, now, 0.3);
    this.ambientBus.gain.setTargetAtTime(
      this.config.enabled ? this.config.ambientVolume * 0.5 : 0,
      now,
      0.25,
    );
    this.interfaceBus.gain.setTargetAtTime(
      this.config.enabled ? this.config.interfaceVolume : 0,
      now,
      0.1,
    );
    if (this.config.enabled) {
      this.scheduleBubble();
    } else {
      this.clearBubbleTimer();
    }
  }

  async ensureStarted(): Promise<void> {
    if (typeof window === "undefined") return;
    if (!this.context) {
      this.createGraph();
    }
    if (this.context?.state === "suspended") {
      await this.context.resume();
    }
    this.configure(this.config);
  }

  private createGraph() {
    const AudioContextConstructor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioContextConstructor) return;

    this.context = new AudioContextConstructor();
    const ctx = this.context;
    this.master = ctx.createGain();
    this.master.gain.value = this.config.enabled ? 1 : 0;
    this.master.connect(ctx.destination);

    this.ambientBus = ctx.createGain();
    this.interfaceBus = ctx.createGain();
    this.ambientBus.gain.value = this.config.enabled ? this.config.ambientVolume * 0.5 : 0;
    this.interfaceBus.gain.value = this.config.enabled ? this.config.interfaceVolume : 0;
    this.ambientBus.connect(this.master);
    this.interfaceBus.connect(this.master);

    // Deep, slow ocean pressure: filtered noise plus quiet harmonic drones.
    const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 6, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < data.length; i += 1) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.015 * white) / 1.015;
      data[i] = last * 3.5;
    }
    const source = ctx.createBufferSource();
    source.buffer = noiseBuffer;
    source.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 420;
    filter.Q.value = 0.5;
    const noiseGain = ctx.createGain();
    noiseGain.gain.value = 0.14;
    source.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(this.ambientBus);
    source.start();
    this.ambientSource = source;

    const frequencies = [48, 72.4, 96.8];
    frequencies.forEach((frequency, index) => {
      const oscillator = ctx.createOscillator();
      oscillator.type = index === 1 ? "triangle" : "sine";
      oscillator.frequency.value = frequency;
      const gain = ctx.createGain();
      gain.gain.value = index === 0 ? 0.022 : 0.008;
      oscillator.connect(gain);
      gain.connect(this.ambientBus as GainNode);
      oscillator.start();
      this.droneNodes.push(oscillator);

      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.035 + index * 0.012;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 0.004;
      lfo.connect(lfoGain);
      lfoGain.connect(gain.gain);
      lfo.start();
      this.droneNodes.push(lfo);
    });
  }

  private scheduleBubble() {
    if (this.bubbleTimer || !this.config.enabled) return;
    const delay = 7_000 + Math.random() * 11_000;
    this.bubbleTimer = setTimeout(() => {
      this.bubbleTimer = null;
      if (this.config.enabled) {
        this.playBubble();
        this.scheduleBubble();
      }
    }, delay);
  }

  private clearBubbleTimer() {
    if (this.bubbleTimer) {
      clearTimeout(this.bubbleTimer);
      this.bubbleTimer = null;
    }
  }

  private playBubble() {
    if (!this.context || !this.ambientBus) return;
    const now = this.context.currentTime;
    const oscillator = this.context.createOscillator();
    const gain = this.context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(180 + Math.random() * 160, now);
    oscillator.frequency.exponentialRampToValueAtTime(70, now + 0.22);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.025, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
    oscillator.connect(gain);
    gain.connect(this.ambientBus);
    oscillator.start(now);
    oscillator.stop(now + 0.32);
  }

  private tone(
    frequency: number,
    duration: number,
    gainValue: number,
    delay = 0,
    type: OscillatorType = "sine",
  ) {
    if (!this.context || !this.interfaceBus || !this.config.enabled) return;
    const start = this.context.currentTime + delay;
    const oscillator = this.context.createOscillator();
    const gain = this.context.createGain();
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(gainValue, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gain);
    gain.connect(this.interfaceBus);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.03);
  }

  playInterface() {
    this.tone(520, 0.1, 0.035);
    this.tone(760, 0.08, 0.018, 0.045);
  }

  playDiscovery() {
    [523.25, 659.25, 783.99, 1046.5].forEach((frequency, index) => {
      this.tone(frequency, 0.55, 0.045, index * 0.11);
    });
  }

  playCorrect() {
    [523.25, 783.99].forEach((frequency, index) => {
      this.tone(frequency, 0.35, 0.04, index * 0.1);
    });
  }

  playIncorrect() {
    this.tone(220, 0.35, 0.035, 0, "triangle");
    this.tone(185, 0.45, 0.025, 0.12, "triangle");
  }

  playAchievement() {
    [392, 523.25, 659.25, 1046.5].forEach((frequency, index) => {
      this.tone(frequency, 0.7, 0.04, index * 0.13);
    });
  }

  dispose() {
    this.clearBubbleTimer();
    this.droneNodes.forEach((node) => {
      try {
        node.stop();
      } catch {
        // Node may already be stopped.
      }
    });
    this.droneNodes = [];
    try {
      this.ambientSource?.stop();
    } catch {
      // Node may already be stopped.
    }
    this.ambientSource = null;
    void this.context?.close();
    this.context = null;
  }
}

export const abyssAudio = new AbyssAudio();

export const playInterface = () => abyssAudio.playInterface();
export const playDiscovery = () => abyssAudio.playDiscovery();
export const playCorrect = () => abyssAudio.playCorrect();
export const playIncorrect = () => abyssAudio.playIncorrect();
export const playAchievement = () => abyssAudio.playAchievement();
